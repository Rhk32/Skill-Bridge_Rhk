import glob,os,sys,numpy as np
from PIL import Image
out=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../prototype/art')
def soft(i):   # the shadow fades out before the edge of the picture
    a=np.asarray(i.convert('RGBA')).astype(np.float32); n=a.shape[0]; y,x=np.mgrid[0:n,0:n]/(n-1)*2-1; r=np.maximum(np.abs(x),np.abs(y)); e=np.clip((1-np.hypot(x*.92,(y-.25)*1.05))/.45,0,1); e=e*e*(3-2*e)
    dark=np.clip(1-a[...,:3].max(-1)/26,0,1)*np.clip((250-a[...,3])/70,0,1); a[...,3]*=(1-dark)+dark*e*.8; edge=np.clip((1-r)/.04,0,1); a[...,3]*=edge; return Image.fromarray(a.astype(np.uint8))
if len(sys.argv)<2:
    t=0
    for f in glob.glob('ob/*-*.png'):
        n=os.path.basename(f).rsplit('-',1)[0]; i=soft(Image.open(f)).resize((288,288),3); i.save(f'{out}/{n}.webp',quality=80,method=6); t+=os.path.getsize(f'{out}/{n}.webp')
    print('stills',t//1024,'KB')
else:
    from concurrent.futures import ProcessPoolExecutor
    Q=320; ROW=8; SIDES=60   # the same numbers are in prototype/art.js
    def one(n):
        fs=[f'tn/{n}-{k:02d}.png' for k in range(SIDES)]
        if not all(map(os.path.exists,fs)): return n,0
        s=Image.new('RGBA',(Q*ROW,Q*-(-SIDES//ROW)))
        for k,f in enumerate(fs): s.paste(soft(Image.open(f)).resize((Q,Q),3),(k%ROW*Q,k//ROW*Q))
        p=f'{out}/{n}-turn.webp'; s.save(p,quality=62,alpha_quality=80,method=5); return n,os.path.getsize(p)//1024
    ns=sorted({os.path.basename(f).rsplit('-',1)[0] for f in glob.glob('tn/*.png')})
    with ProcessPoolExecutor(4) as e: print(list(e.map(one,ns)))
