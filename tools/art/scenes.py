# scenes.py gradeddir: writes the two pictures of every scene above the pages. Rendered before with bridge.py 1600 720 40 <dir>/<scene> <scene> 0 71 and graded with grade.py.
import os,sys
from PIL import Image
out=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../prototype/art')
for v in 'explore sectors plans industry gaps plan impact'.split():
    for f,n in ((0,'-dim'),(71,'')):
        p=f'{out}/page-{v}{n}.webp'; Image.open(f'{sys.argv[1]}/{v}/f{f:04d}.png').convert('RGB').save(p,quality=74,method=6); print(v+n,os.path.getsize(p)//1024,'KB')
