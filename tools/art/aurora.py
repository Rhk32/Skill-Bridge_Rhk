# aurora.py srcdir gradeddir dstdir wide|tall : the northern lights of prototype/bridge.js, drawn into the opening film. The last picture is second 0 of the page.
import sys,json,glob,os,numpy as np
from PIL import Image
def step(a,b,x): x=np.clip((x-a)/(b-a),0,1); return x*x*(3-2*x)
def rnd(n): v=np.sin(n*12.9898)*43758.5453; return v-np.floor(v)
def soft(x): i=np.floor(x); f=x-i; return rnd(i)+(rnd(i+1)-rnd(i))*f*f*(3-2*f)
def mix(a,b,k): return a+(b-a)*k[...,None]
def aurora(d,time):
    e=np.arcsin(np.clip(d[...,2],-1,1)); a=np.arctan2(d[...,0],d[...,1]); total=0
    for n in range(3):
        w=a*(2.4+n*.8)+n*2.1; fold=.060*np.sin(w+time*.06*(1+n*.3))+.030*np.sin(w*2.7-time*.09+n)+.012*np.sin(w*6.1+time*.14)
        h=e-(.150+n*.085+fold); tall=.085+.090*soft(a*5+time*.08+n*9+40)
        rays=.42+.38*soft(a*34+fold*46+time*.16+n*17+90)+.20*soft(a*97+fold*90-time*.22+n*31+200)
        part=step(.12,.75,soft(a*2.6-time*.045+n*5.3+20))
        glow=step(-.016,.022,h)*np.exp(-np.maximum(h,0)/tall)*rays*(.25+.75*part)*(1-n*.22)
        c=mix(mix(np.array([.16,.95,.52]),np.array([.10,.66,.78]),step(.02,.14,h)),np.array([.62,.30,.92]),step(.10,.30,h)); total=total+c*glow[...,None]
    return total*step(.02,.12,e)[...,None]
def over(image,j,air,time,port):
    p=np.asarray(image.convert('RGB')).astype(np.float64)/255; H,W=p.shape[:2]; x,y=np.meshgrid((np.arange(W)+.5)/W,1-(np.arange(H)+.5)/H)
    d=np.stack([(x-.5)*36/j['lens'],(y-.5)*36*H/W/j['lens'],-np.ones_like(x)],-1)@np.array(j['m'])[:3,:3].T; d/=np.linalg.norm(d,axis=-1,keepdims=True)
    calm=np.full_like(x,.70) if port else .40+.60*step(.36,.60,x)
    p=p+aurora(d,time)*.66*(air*calm)[...,None]*(1-p); return Image.fromarray((np.clip(p,0,1)*255+.5).astype(np.uint8))
def one(a):
    f,g,dst,port,last=a; n=os.path.basename(f)[:-5]; from grade import load; from scipy.ndimage import gaussian_filter
    z=load(f[:-5]+'.exr')[1]; k=int(n[1:]); over(Image.open(f'{g}/{n}.png'),json.load(open(f)),gaussian_filter((z>1e6).astype(np.float32),.6),(k-last)/30,port).save(f'{dst}/{n}.png',compress_level=1)
if __name__=='__main__':
    from concurrent.futures import ProcessPoolExecutor
    src,g,dst,view=sys.argv[1:5]; os.makedirs(dst,exist_ok=True); fs=sorted(glob.glob(src+'/f*.json')); last=int(os.path.basename(fs[-1])[1:5])
    with ProcessPoolExecutor(4) as e: list(e.map(one,[(f,g,dst,view=='tall',last) for f in fs]))
