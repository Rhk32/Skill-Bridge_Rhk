# scenes.py renderdir gradeddir [scene...]: writes the four pictures of every scene above the pages.
# Rendered before with bridge.py 1600 720 36 <renderdir>/<scene> <scene> 0, and with CITY=on and frame 71 into the same folder; graded with grade.py.
# page-x-dim: before the light has passed; page-x: after it; page-x-depth: distance of every point (log, 3 to 3500 m); page-x-air: white is sky, grey is water. scenes.js reads them.
import os,sys,json,numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
from grade import load
src,g=sys.argv[1:3]; out=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../prototype/art'); NEAR,FAR=3,3500
for v in (sys.argv[3:] or 'explore sectors plans industry gaps plan impact'.split()):
    def save(im,n,**k): p=f'{out}/page-{v}{n}.webp'; im.save(p,method=6,**k); print(v+n,os.path.getsize(p)//1024,'KB')
    save(Image.open(f'{g}/{v}/f0000.png').convert('RGB'),'-dim',quality=72); save(Image.open(f'{g}/{v}/f0071.png').convert('RGB'),'',quality=74)
    j=json.load(open(f'{src}/{v}/f0071.json')); _,z,_=load(f'{src}/{v}/f0071.exr'); H,W=z.shape; M=np.array(j['m']); L=36/j['lens']
    px,py=np.meshgrid((np.arange(W)+.5)/W-.5,.5-(np.arange(H)+.5)/H); high=j['cam'][2]+(px*L*M[2,0]+py*L*H/W*M[2,1]-M[2,2])*np.minimum(z,1e5)
    d=np.log(np.clip(z,NEAR,FAR)/NEAR)/np.log(FAR/NEAR); air=np.maximum(gaussian_filter((np.abs(high)<.6).astype(np.float32),.8)*.5,gaussian_filter((z>1e6).astype(np.float32),.6))
    grey=lambda a:Image.fromarray((np.clip(a,0,1)*255+.5).astype(np.uint8))
    save(grey(d),'-depth',quality=88); save(grey(air).resize((W//2,H//2),Image.BOX),'-air',quality=70)
