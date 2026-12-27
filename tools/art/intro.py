# The bridge builds itself: towers rise, cables run out, the road flies in block by block. usage: intro.py W H spp outdir wide|tall [step [first]]
# The last frame is the same picture as frame 71 of bridge.py, so the page can go on from it. Then: grade.py outdir dstdir, intro_pack.sh
import sys,os
A=sys.argv[1:]; step=int(A[5]) if len(A)>5 else 1; first=int(A[6]) if len(A)>6 else 0
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'bridge.py')).read(); sys.argv=['x']+A[:5]+['71']
exec(src[:src.index('import time, json')])
FPS=30; N=114; END=(N-1)/FPS
p0,*_=pose(71); cam1=co.location.copy(); aim=Vector(CAMS[VIEW][1]); fwd=(aim-cam1).normalized(); right=fwd.cross(Vector((0,0,1))).normalized(); up=right.cross(fwd)
out3=lambda x:1-(1-clamp(x))**3
wave=tuple(WAVE.inputs['Location'].default_value); city=CITYV.outputs[0].default_value
towers=[o for o in S.objects if o.name.startswith('tower')]; towers.sort(key=lambda o:min(v.co.y for v in o.data.vertices))
old=D.objects['cables']; S.collection.objects.unlink(old); pieces=[]
for sx in (-1,1):
    x=sx*(HW+.1)
    for i in range(ny0,ny1+1):
        y=i*SEG; m=M(); ys=[max(-SIDE,min(SPAN+SIDE,y-SEG/2+q*SEG/4)) for q in range(5)]; ys=sorted(set(ys))
        if len(ys)>1: m.tube([(x,q,cable(q)) for q in ys],.42,ORANGE,10); m.tube([(x+.5,q,cable(q)+1.35) for q in ys],.05,DARK,4)
        z=cable(max(-SIDE,min(SPAN+SIDE,y)))
        if min(abs(y),abs(y-SPAN))>=5 and z-DECK>=3 and -SIDE<=y<=SPAN+SIDE:
            for dx in (-.22,.22): m.tube([(x+dx,y,DECK-.3),(x+dx,y,z)],.07,DARK,5)
            m.box((x,y,z),(1.3,.9,1.3),ORANGE)
        if m.v: pieces.append((y,add('piece',m.mesh('piece',True))))
home=[(i,o,Vector((0,i*SEG,DECK)),r1,r2,r3) for i,o,r1,r2,r3 in segs]; order={i:k for k,(i,*_) in enumerate(home)}; n=len(home)
due=lambda i:1.05+2.05*(order[i]/(n-1))**.8        # when block i is in its place
lampE={o.name:5200 for _,o,_ in lamps}; endL=lamp.location.copy()
def at(t):
    k=out3(t/END); co.location=cam1+(1-k)*(right*34-Vector((0,0,20))-fwd*16); look=aim+(1-k)*Vector((14,-30,6)); co.rotation_euler=(look-co.location).to_track_quat('-Z','Y').to_euler()
    for j,o in enumerate(towers): o.location.z=-122*(1-out3((t-.18*j)/1.05))
    for y,o in pieces: o.hide_render=t<.75+1.0*abs(y)/378
    for i,o,h,r1,r2,r3 in home:
        x=clamp((t-due(i)+.95)/.95); e=x*x*(3-2*x)*.35+out3(x)*.65; o.hide_render=x<=0
        side=-1 if i%5==2 else 1; a=cam1+fwd*(34+14*r3)+right*side*(38+16*r1)+up*(-26+30*r2); b=h+Vector((side*26*(r1+.3),-20,34+26*r2))
        o.location=a*(1-e)**2+b*2*e*(1-e)+h*e*e; w=(1-e)**1.3; o.rotation_euler=(w*(r2-.5)*7,w*(r3-.5)*7,w*(r1-.5)*5)
        g=ss(0,.12,t-due(i)); flash=math.exp(-((t-due(i)-.05)/.13)**2)
        if i in EDGE: EDGE[i].node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=4.5*g+26*flash
        if i in HEAD: HEAD[i].node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=45*g
    for i,o,q in lamps: q.energy=5200*ss(0,.12,t-due(i)) if i in order else 0
    for y,q in flood: q.energy=330000*ss(due(int(y/SEG)),due(int(y/SEG))+.5,t)
    CITYV.outputs[0].default_value=mix(.7,city,ss(.6,END-.2,t)); WAVE.inputs['Location'].default_value=(wave[0]-(END-t)*.5,wave[1]-(END-t)*1.2,wave[2]-(END-t)*.1)
    s=ss(END-.75,END-.1,t); lamp.scale=(s,s,s); lamp.location=endL; pl.energy=85000*s
    return s
import json,time
for f in range(first,N,step):
    fn=f'{OUT}/f{f:04d}'
    if os.path.exists(fn+'.json'): continue
    s=at(f/FPS); bpy.context.view_layer.update(); S.render.filepath=fn+'.exr'; t0=time.time(); bpy.ops.render.render(write_still=True)
    json.dump(dict(lens=cam.lens,cam=list(co.location),sel=p0 and 0,saz=0,t=0,s=ss(.6,END-.2,f/FPS),m=[list(r) for r in co.matrix_world]),open(fn+'.json','w')); print('FRAME',f,round(time.time()-t0,1),flush=True)
