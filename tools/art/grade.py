# grade.py srcdir dstdir [frames]: mist, bloom, tone, grain -> png
import OpenEXR, numpy as np, json, sys, os, glob
from scipy.ndimage import gaussian_filter, zoom
from PIL import Image
from concurrent.futures import ProcessPoolExecutor
if __name__=='__main__': src,dst=sys.argv[1:3]; os.makedirs(dst,exist_ok=True)
def load(fn):
    ch={}
    with OpenEXR.File(fn,separate_channels=True) as f:
        for p in f.parts:
            for k,c in p.channels.items(): ch[k]=np.asarray(c.pixels,np.float32)
    g=lambda s:next(v for k,v in ch.items() if k.endswith(s))
    rgb=np.stack([g('Combined.'+c) for c in 'RGB'],-1); return rgb,g('Depth.Z' if any(k.endswith('Depth.Z') for k in ch) else 'Depth.V'),ch
def ss(a,b,x): x=np.clip((x-a)/(b-a),0,1); return x*x*(3-2*x)
def aces(x):
    a=np.array([[.59719,.35458,.04823],[.076,.90834,.01566],[.0284,.13383,.83777]]); b=np.array([[1.60475,-.53108,-.07367],[-.10208,1.10813,-.00605],[-.00327,-.07276,1.07602]])
    v=x@a.T; v=(v*(v+.0245786)-.000090537)/(v*(.983729*v+.4329510)+.238081); return np.clip(v@b.T,0,1)
def one(j):
    n=os.path.basename(j)[:-5]; out=f'{dst}/{n}.png'
    if os.path.exists(out) or not os.path.exists(j[:-5]+'.exr'): return
    m=json.load(open(j)); rgb,z,ch=load(j[:-5]+'.exr'); H,W=z.shape
    M=np.array(m['m']); cam=np.array(m['cam']); t=m['t']; s=m['s']
    lens=m.get('lens',24); px,py=np.meshgrid((np.arange(W)+.5)/W-.5,.5-(np.arange(H)+.5)/H)
    d=np.stack([px*36/lens,py*36*H/W/lens,-np.ones_like(px)],-1)@M[:3,:3].T; L=np.linalg.norm(d,axis=-1); dn=d/L[...,None]
    dist=np.minimum(z*L,9000)
    # height mist: density a*exp(-h/b) integrated along the ray, plus a thin even haze
    def layer(a,b):
        hz=dn[...,2]; k=np.where(np.abs(hz)<1e-4,1e-4,hz)/b; q=a*np.exp(-cam[2]/b)*(1-np.exp(-np.clip(k*dist,-30,30)))/k; return np.clip(q,0,50)
    od=layer(.0026,11)+layer(.00036,240); od=np.where(z>1e6,np.minimum(od,.9)*.55,od)
    fog=(1-np.exp(-od))[...,None]
    sd=np.array([np.sin(m['saz'])*np.cos(m['sel']),np.cos(m['saz'])*np.cos(m['sel']),np.sin(m['sel'])]); ang=np.degrees(np.arccos(np.clip(dn@sd,-1,1)))[...,None]
    az=np.degrees(np.arctan2(dn[...,0],dn[...,1]))[...,None]; fc=np.array([.060,.118,.172])+np.exp(-((az+12)/60)**2)*np.array([.15,.085,.052])*(1+.8*s)
    x=rgb*(1-fog)+fc*fog
    x=np.nan_to_num(x); x=np.clip(x,0,60)
    # bloom + a soft anamorphic streak from the hottest pixels
    sm=x[:H//2*2,:W//2*2].reshape(H//2,2,W//2,2,3).mean((1,3)); hot=np.clip(sm-1.1,0,18); u=W/1280/2
    bl=sum(w*np.stack([gaussian_filter(hot[...,c],r*u) for c in range(3)],-1) for r,w in ((4,.10),(14,.07),(48,.055),(130,.04)))
    st=np.stack([gaussian_filter(np.clip(sm[...,c]-4,0,30),(1.1*u,190*u)) for c in range(3)],-1)*.018*np.array([1,.72,.5])
    b=bl+st; x[:H//2*2,:W//2*2]+=np.repeat(np.repeat(b,2,0),2,1)
    ex=1.9
    y=aces(x*ex*1.05); y=np.where(y<=.0031308,12.92*y,1.055*np.power(np.maximum(y,1e-6),1/2.4)-.055)
    lum=y.mean(-1,keepdims=True); y=lum+(y-lum)*1.16; y=y+(np.array([-.008,.0,.016])*(1-lum)**3)      # cool shadows
    v=1-.34*np.clip((px[...,None]*1.25)**2+(py[...,None]*1.15)**2,0,1)**1.1*1.6; y=y*v
    y+=np.random.default_rng(1).normal(0,.0045,y.shape[:2])[...,None]
    Image.fromarray((np.clip(y,0,1)*255+.5).astype(np.uint8)).save(out,compress_level=1)
if __name__=='__main__':
    js=sorted(glob.glob(src+'/f*.json')); 
    if len(sys.argv)>3: js=[j for j in js if int(os.path.basename(j)[1:5]) in map(int,sys.argv[3:])]
    with ProcessPoolExecutor(4) as e: list(e.map(one,js))
