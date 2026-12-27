# pack.py view(wide|tall) srcdir gradeddir gradedcity.png (frame 71 with CITY=on) : art/bridge-<view>.bin + poster
import sys,json,io,glob,struct,os,numpy as np,OpenEXR
from PIL import Image
view,src,g,on=sys.argv[1:5]; out=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../prototype/art'); os.makedirs(out,exist_ok=True)
Q=int(os.environ.get('Q',50)); fr=sorted(int(f[-8:-4]) for f in glob.glob(g+'/f*.png')); J={f:json.load(open(f'{src}/f{f:04d}.json')) for f in fr}
W,H=Image.open(f'{g}/f0071.png').size
order=[]; 
for st in (16,8,4,2,1):
    for f in fr:
        if (f%st==0 or f==71) and f not in order: order.append(f)
def webp(im,**k): b=io.BytesIO(); im.save(b,'webp',method=6,**k); return b.getvalue()
ch={}
with OpenEXR.File(f'{src}/f0071.exr',separate_channels=True) as f:
    for p in f.parts:
        for k,c in p.channels.items(): ch[k]=np.asarray(c.pixels,np.float32)
def get(s): return next(v for k,v in ch.items() if k.endswith(s))
z=get('Depth.Z' if any(k.endswith('Depth.Z') for k in ch) else 'Depth.V'); N=np.stack([get('Normal.'+c) for c in 'XYZ'],-1); alb=np.stack([get('Diffuse Color.'+c) if any(k.endswith('Diffuse Color.'+c) for k in ch) else get('DiffCol.'+c) for c in 'RGB'],-1)
M=np.array(J[71]['m'])[:3,:3]; n=N@M; n/=np.maximum(np.linalg.norm(n,axis=-1,keepdims=True),1e-6); R=(30,3500)
d=np.log(np.clip(z,*R)/R[0])/np.log(R[1]/R[0]); nd=np.dstack([n[...,0]*.5+.5,n[...,1]*.5+.5,d]); s=2
sub=lambda a:a[s//2::s,s//2::s]
nd=Image.fromarray((np.clip(nd,0,1)*255+.5).astype(np.uint8)); al=Image.fromarray((np.clip(sub(alb),0,1)*255+.5).astype(np.uint8))
F=[]; B=[]
def add(b,**k): F.append(dict(size=len(b),**k)); B.append(b)
for f in order[:6]: add(webp(Image.open(f'{g}/f{f:04d}.png').convert('RGB'),quality=Q),frame=f,s=f/71)
from scipy.ndimage import gaussian_filter
from aurora import over
rgb=lambda p:np.asarray(Image.open(p).convert('RGB')).astype(np.float32)
win=np.clip(rgb(on)-rgb(f'{g}/f0071.png')-3,0,255); air=gaussian_filter((z>1e6).astype(np.float32),.6)      # the lights of the city alone; the open sky
px,py=np.meshgrid((np.arange(W)+.5)/W-.5,.5-(np.arange(H)+.5)/H); L=36/J[71]['lens']; high=J[71]['cam'][2]+(px*L*M[2,0]+py*L*H/W*M[2,1]-M[2,2])*np.minimum(z,1e5)
air2=np.maximum(gaussian_filter((np.abs(high)<.6).astype(np.float32),.8)*.5,air)      # one picture: white is sky, grey is water
add(webp(nd,quality=92),kind='nd'); add(webp(al,quality=70),kind='al'); add(webp(Image.fromarray(win.astype(np.uint8)),quality=68),kind='win'); add(webp(Image.fromarray((air2*255).astype(np.uint8)).convert('RGB'),quality=70),kind='air')
for f in order[6:]: add(webp(Image.open(f'{g}/f{f:04d}.png').convert('RGB'),quality=Q),frame=f,s=f/71)
j=J[71]; T=M.T.reshape(-1)
idx=dict(ratio=W/H,files=F,stops=[q[:2] for q in j['stops']],path=[[f/71,*J[f]['at'][:2]] for f in fr],cam=dict(at=j['cam'],turn=[float(x) for x in T],fov=[36/j['lens'],36*H/W/j['lens']],range=R))
h=json.dumps(idx,separators=(',',':')).encode(); open(f'{out}/bridge-{view}.bin','wb').write(struct.pack('<I',len(h))+h+b''.join(B))
over(Image.open(f'{g}/f0000.png'),J[0],air,0,view=='tall').save(f'{out}/bridge-{view}.webp',quality=62,method=6)
print(view,len(fr),'frames',os.path.getsize(f'{out}/bridge-{view}.bin')//1024,'KB; poster',os.path.getsize(f'{out}/bridge-{view}.webp')//1024,'KB; nd',F[6]['size']//1024,F[7]['size']//1024)
