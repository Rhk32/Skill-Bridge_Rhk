# SkillBridge bridge. usage: bridge.py W H spp outdir view frame...   frame 0..NF-1 = how far the light has moved; view = wide | tall
import bpy, math, random, sys, os
from mathutils import Vector, Matrix, noise
a=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else sys.argv[1:]
W,H,SPP=int(a[0]),int(a[1]),int(a[2]); OUT=a[3]; VIEW=a[4]; FR=a[5:]
NF=72
CITY=os.environ.get('CITY','off')=='on'   # the city sleeps until the light stands at the fifth step; pack.py lays the lights of one picture with CITY=on over it
bpy.ops.wm.read_factory_settings(use_empty=True); S=bpy.context.scene; D=bpy.data
random.seed(7)
def clamp(x,a=0,b=1): return max(a,min(b,x))
def ss(a,b,x): x=clamp((x-a)/(b-a)); return x*x*(3-2*x)
def mix(a,b,t): return a+(b-a)*t
# ---------- materials
def mat(name,col,rough=.5,metal=0,emit=None,es=0,bump=0,bscale=8,grime=0,rvar=0,rs=.4,coat=0):
    m=D.materials.new(name); m.use_nodes=True; n=m.node_tree.nodes; l=m.node_tree.links; b=n['Principled BSDF']
    b.inputs['Base Color'].default_value=(*col,1); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal; b.inputs['Coat Weight'].default_value=coat
    if emit: b.inputs['Emission Color'].default_value=(*emit,1); b.inputs['Emission Strength'].default_value=es
    if bump or grime or rvar:
        g=n.new('ShaderNodeNewGeometry')
        t=n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=bscale; t.inputs['Detail'].default_value=6; l.new(g.outputs['Position'],t.inputs['Vector'])
        if bump: u=n.new('ShaderNodeBump'); u.inputs['Strength'].default_value=bump; u.inputs['Distance'].default_value=.05; l.new(t.outputs[0],u.inputs['Height']); l.new(u.outputs[0],b.inputs['Normal'])
        t2=n.new('ShaderNodeTexNoise'); t2.inputs['Scale'].default_value=rs; t2.inputs['Detail'].default_value=8; t2.inputs['Roughness'].default_value=.65; l.new(g.outputs['Position'],t2.inputs['Vector'])
        if grime:
            r=n.new('ShaderNodeMapRange'); r.inputs[1].default_value=.35; r.inputs[2].default_value=.7; r.inputs[3].default_value=1-grime; r.inputs[4].default_value=1.1; l.new(t2.outputs[0],r.inputs[0])
            x=n.new('ShaderNodeVectorMath'); x.operation='SCALE'; x.inputs[0].default_value=col; l.new(r.outputs[0],x.inputs['Scale']); l.new(x.outputs[0],b.inputs['Base Color'])
        if rvar:
            r=n.new('ShaderNodeMapRange'); r.inputs[1].default_value=.38; r.inputs[2].default_value=.62; r.inputs[3].default_value=max(.03,rough-rvar); r.inputs[4].default_value=min(1,rough+rvar); l.new(t2.outputs[0],r.inputs[0]); l.new(r.outputs[0],b.inputs['Roughness'])
    return m
ORANGE=mat('steel',(.74,.135,.030),.42,.25,grime=.45,rvar=.15,rs=.25,bump=.12,bscale=3)
DARK=mat('dark',(.035,.037,.042),.4,.7,grime=.3,rs=.5)
ROAD=mat('road',(.030,.031,.034),.34,0,bump=.5,bscale=9,rvar=.27,rs=.16,grime=.35)
PAINT=mat('paint',(.72,.70,.64),.5,grime=.4,rs=1.2)
CONC=mat('conc',(.20,.195,.185),.85,grime=.45,rs=.12,bump=.6,bscale=.6)
LAMP=mat('lamp',(1,.8,.5),.5,emit=(1,.62,.27),es=40)
SEAM=mat('seam',(1,.4,.1),.5,emit=(1,.27,.05),es=0)
ROCK=mat('rock',(.055,.052,.05),.9,grime=.5,rs=.02,bump=1,bscale=.25)
FAR=mat('far',(.03,.035,.045),.95)
# ---------- mesh helper
class M:
    def __init__(s): s.v=[]; s.f=[]; s.m=[]; s.mats=[]
    def mi(s,m):
        if m not in s.mats: s.mats.append(m)
        return s.mats.index(m)
    def box(s,c,d,m,R=None):
        i=len(s.v); x,y,z=[q/2 for q in d]
        for p in [(-x,-y,-z),(x,-y,-z),(x,y,-z),(-x,y,-z),(-x,-y,z),(x,-y,z),(x,y,z),(-x,y,z)]:
            p=Vector(p); p=(R@p if R else p); s.v.append(p+Vector(c))
        for q in [(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]: s.f.append([i+k for k in q]); s.m.append(s.mi(m))
    def beam(s,p,q,w,h,m):
        p,q=Vector(p),Vector(q); d=q-p; R=d.to_track_quat('Y','Z').to_matrix(); s.box((p+q)/2,(w,d.length,h),m,R)
    def tube(s,pts,r,m,k=8):
        i=len(s.v); n=len(pts); mi=s.mi(m)
        for j,p in enumerate(pts):
            d=(Vector(pts[min(j+1,n-1)])-Vector(pts[max(j-1,0)])).normalized(); u=d.cross(Vector((1,0,0))).normalized(); w=d.cross(u)
            for t in range(k): an=2*math.pi*t/k; s.v.append(Vector(p)+u*math.cos(an)*r+w*math.sin(an)*r)
        for j in range(n-1):
            for t in range(k): s.f.append([i+j*k+t,i+j*k+(t+1)%k,i+(j+1)*k+(t+1)%k,i+(j+1)*k+t]); s.m.append(mi)
    def mesh(s,name,smooth=False):
        me=D.meshes.new(name); me.from_pydata(s.v,[],s.f); [me.materials.append(m) for m in s.mats]
        me.polygons.foreach_set('material_index',s.m); 
        if smooth: me.polygons.foreach_set('use_smooth',[True]*len(s.f))
        me.update(); return me
def add(name,me,loc=(0,0,0),bevel=0):
    o=D.objects.new(name,me); o.location=loc; S.collection.objects.link(o)
    if bevel: b=o.modifiers.new('b','BEVEL'); b.width=bevel; b.segments=2; b.limit_method='ANGLE'
    return o
# ---------- bridge numbers (metres)
DECK=26; TOP=104; SPAN=280; SIDE=98; SEG=14; HW=11      # HW = half width to cable
def cable(y):
    if y<0: t=-y/SIDE; return mix(TOP-4,DECK+3,t)-16*t*(1-t)*.55
    if y>SPAN: t=(y-SPAN)/SIDE; return mix(TOP-4,DECK+3,t)-16*t*(1-t)*.55
    t=(y/SPAN-.5)*2; return mix(DECK+8,TOP-4,t*t)
# deck segment
def segment(lamp):
    s=M(); L=SEG-.25
    s.box((0,0,-.35),(2*HW-1.6,L,.7),DARK); s.box((0,0,.03),(15.4,L,.1),ROAD)
    for x in (-8.75,8.75): s.box((x,0,.2),(2.1,L,.34),CONC)
    for x in (-7.4,7.4): s.box((x,0,.085),(.16,L,.02),PAINT)
    for x in (-.17,.17): s.box((x,0,.085),(.13,L,.02),PAINT)
    for y in (-SEG/4,SEG/4):
        for x in (-3.7,3.7): s.box((x,y-1.7,.085),(.15,3.2,.02),PAINT)
    for sx in (-1,1):
        x=sx*(HW-.55)
        # truss
        s.box((x,0,-.5),(.6,L,.6),ORANGE); s.box((x,0,-6.2),(.6,L,.6),ORANGE)
        n=2
        for k in range(n):
            y0=-L/2+k*L/n; y1=y0+L/n; ym=(y0+y1)/2
            s.beam((x,y0+.2,-6.1),(x,ym,-.6),.34,.34,ORANGE); s.beam((x,ym,-.6),(x,y1-.2,-6.1),.34,.34,ORANGE); s.box((x,y0+.25,-3.3),(.4,.4,5.6),ORANGE)
        # railing
        x=sx*9.75
        s.box((x,0,1.52),(.16,L,.13),ORANGE); s.box((x,0,.62),(.08,L,.08),ORANGE)
        for k in range(28): s.box((x,-L/2+(k+.5)*L/28,1.02),(.045,.045,.95),ORANGE)
        for k in range(5): s.box((x,-L/2+.1+k*(L-.2)/4,.95),(.16,.16,1.2),ORANGE)
        s.box((sx*(HW-.2),0,-.55),(.9,.9,1.2),ORANGE)
        s.box((sx*7.62,0,.42),(.05,L,.05),SEAM)
    for k in range(3): s.box((0,-L/2+.4+k*(L-.8)/2,-6.2),(2*HW-1.4,.4,.4),ORANGE); s.box((0,-L/2+.4+k*(L-.8)/2,-1),(2*HW-1.4,.45,.7),ORANGE)
    s.beam((-HW+1,-L/2,-6.2),(HW-1,L/2,-6.2),.3,.3,ORANGE)
    if lamp:
        for sx in (-1,1):
            x=sx*9.35; s.box((x,0,4.6),(.17,.17,9),DARK); s.box((x-sx*1.1,0,9.1),(2.4,.13,.13),DARK); s.box((x-sx*1.95,0,9.0),(.95,.34,.12),DARK); s.box((x-sx*1.95,0,8.92),(.8,.24,.05),LAMP)
    return s.mesh('seg%d'%lamp)
G0,G1=segment(0),segment(1)
segs=[]
ny0=-int(SIDE/SEG); ny1=int((SPAN+SIDE)/SEG)
for i in range(ny0,ny1+3):
    o=add('s%d'%i,G1 if i%2==0 else G0,(0,i*SEG,DECK)); segs.append((i,o,random.random(),random.random(),random.random()))
# towers
def tower(y):
    s=M()
    for sx in (-1,1):
        x=sx*(HW+1.2); z=2
        for (h,w,d) in [(DECK+4,5.6,8.4),(24,4.9,7.2),(20,4.2,6.2),(TOP-2-DECK-4-44,3.6,5.2)]:
            s.box((x,y,z+h/2),(w,d,h),ORANGE)
            for k in (-1,0,1): s.box((x,y+k*d*.3,z+h/2),(w+.5,d*.14,h-1.5),ORANGE)   # flutes
            s.box((x,y,z+h-.4),(w+1,d+1,.9),ORANGE); z+=h
        s.box((x,y,z+1.2),(3.2,6,2.4),ORANGE); s.box((x,y,z+3),(.7,.7,1.4),SIG)
    for z,h in [(DECK+28,5.2),(DECK+50,4.6),(DECK+69,3.8),(DECK-9,4.5)]:
        s.box((0,y,z),(2*HW+2,3.2,h),ORANGE); s.box((0,y,z+h/2),(2*HW+2,4.1,.6),ORANGE); s.box((0,y,z-h/2),(2*HW+2,4.1,.6),ORANGE)
        for k in range(-4,5): s.box((k*2.1,y,z),(.5,3.8,h-.8),ORANGE)
        for sx in (-1,1): s.box((sx*(HW-2.4),y,z-h/2-1.4),(2.4,2.6,2.6),ORANGE)
    for sx in (-1,1): s.box((sx*(HW+1.2),y,0),(17,24,8),CONC)
    s.box((0,y,1),(2*HW+14,17,5),CONC)
    return add('tower',s.mesh('tower'),bevel=.09)
SIG=mat('sig',(1,.1,.05),emit=(1,.08,.03),es=25)
tower(0); tower(SPAN)
c=M()
for sx in (-1,1):
    x=sx*(HW+.1)
    c.tube([(x,y,cable(y)) for y in range(-SIDE,SPAN+SIDE+1,4)],.42,ORANGE,10)
    for i in range(ny0,ny1+1):
        y=i*SEG
        if min(abs(y),abs(y-SPAN))<5: continue
        z=cable(y)
        if z-DECK<3: continue
        for dx in (-.22,.22): c.tube([(x+dx,y,DECK-.3),(x+dx,y,z)],.07,DARK,5)
        c.box((x,y,z),(1.3,.9,1.3),ORANGE)
    # hand lines on the main cable
    c.tube([(x+.5,y,cable(y)+1.35) for y in range(-SIDE,SPAN+SIDE+1,4)],.05,DARK,4)
add('cables',c.mesh('cables',True))
# anchor blocks
for y in (-SIDE-16,SPAN+SIDE+16):
    s=M(); s.box((0,y,DECK/2-4),(44,34,DECK-3),CONC); 
    for sx in (-1,1): s.box((sx*(HW+3),y,DECK+3),(8,24,9),CONC)
    add('anchor',s.mesh('anc'),bevel=.3)
# ---------- water
me=D.meshes.new('w'); R=9000; me.from_pydata([(-R,-R,0),(R,-R,0),(R,R,0),(-R,R,0)],[],[(0,1,2,3)]); w=add('water',me)
wm=D.materials.new('water'); wm.use_nodes=True; n=wm.node_tree.nodes; l=wm.node_tree.links; b=n['Principled BSDF']; me.materials.append(wm)
b.inputs['Base Color'].default_value=(.006,.012,.016,1); b.inputs['Roughness'].default_value=.07; b.inputs['IOR'].default_value=1.33
g=n.new('ShaderNodeNewGeometry'); mp=n.new('ShaderNodeMapping'); l.new(g.outputs['Position'],mp.inputs['Vector']); WAVE=mp
prev=None
for sc,st,dist in [(.018,.55,3.2),(.09,.6,.8),(.42,.45,.16)]:
    t=n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=sc; t.inputs['Detail'].default_value=5; l.new(mp.outputs[0],t.inputs['Vector'])
    u=n.new('ShaderNodeBump'); u.inputs['Strength'].default_value=st; u.inputs['Distance'].default_value=dist; l.new(t.outputs[0],u.inputs['Height'])
    if prev: l.new(prev.outputs[0],u.inputs['Normal'])
    prev=u
l.new(prev.outputs[0],b.inputs['Normal'])
# ---------- land
def land(name,x0,x1,y0,y1,nx,ny,fn,m):
    v=[];f=[]
    for j in range(ny+1):
        for i in range(nx+1):
            x=mix(x0,x1,i/nx); y=mix(y0,y1,j/ny); v.append((x,y,fn(x,y)))
    for j in range(ny):
        for i in range(nx): k=j*(nx+1)+i; f.append((k,k+1,k+nx+2,k+nx+1))
    me=D.meshes.new(name); me.from_pydata(v,[],f); me.materials.append(m); me.polygons.foreach_set('use_smooth',[True]*len(f)); add(name,me)
fb=lambda x,y,s,o=6: noise.fractal(Vector((x*s,y*s,3.1)),1,2,o)
land('near',-900,900,-900,-90,160,90,lambda x,y: -14+ (36+18*fb(x,y,.006)+ .12*abs(x)*(1+.4*fb(x,y,.004)))*ss(-100,-150-14*fb(x,0,.02),y) *(1 if abs(x)>30 else .8),ROCK)
CY=SPAN+SIDE
land('shore',-2600,2600,CY-10,CY+2200,120,60,lambda x,y: -8+ (22+6*fb(x,y,.005))*ss(CY-4,CY+40+30*fb(x,0,.006),y),ROCK)
def ridge(y0,h,s,off):
    land('ridge',-9000,9000,y0,y0+2600,260,26,lambda x,y: -20+h*(.35+.75*abs(fb(x+off,y,s,7)))*math.sin(math.pi*clamp((y-y0)/2600))*(.55+.6*ss(500,4200,abs(x-300))),FAR)
ridge(3600,900,.00055,0); ridge(5600,1500,.0004,4000)
# ---------- city, windows are a shader
def tower_mat():
    m=D.materials.new('glass'); m.use_nodes=True; n=m.node_tree.nodes; l=m.node_tree.links; b=n['Principled BSDF']
    b.inputs['Base Color'].default_value=(.03,.036,.046,1); b.inputs['Metallic'].default_value=.55; b.inputs['Roughness'].default_value=.16
    g=n.new('ShaderNodeNewGeometry'); sp=n.new('ShaderNodeSeparateXYZ'); l.new(g.outputs['Position'],sp.inputs[0]); ns=n.new('ShaderNodeSeparateXYZ'); l.new(g.outputs['Normal'],ns.inputs[0])
    def mth(op,a,bb=None,c=None):
        q=n.new('ShaderNodeMath'); q.operation=op
        for i,x in enumerate((a,bb,c)):
            if x is None: continue
            if isinstance(x,(int,float)): q.inputs[i].default_value=x
            else: l.new(x,q.inputs[i])
        return q.outputs[0]
    hor=mth('ADD',sp.outputs[0],sp.outputs[1]); u=mth('DIVIDE',hor,2.3); v=mth('DIVIDE',sp.outputs[2],2.7)
    fu,fv=mth('FRACT',u),mth('FRACT',v)
    win=mth('MULTIPLY',mth('MULTIPLY',mth('GREATER_THAN',fu,.14),mth('LESS_THAN',fu,.86)),mth('MULTIPLY',mth('GREATER_THAN',fv,.22),mth('LESS_THAN',fv,.8)))
    side=mth('LESS_THAN',mth('ABSOLUTE',ns.outputs[2]),.5); win=mth('MULTIPLY',win,side)
    for sock,frame,pane in (('Roughness',.55,.12),('Metallic',.1,.7)): l.new(mth('ADD',frame,mth('MULTIPLY',win,pane-frame)),b.inputs[sock])   # the unlit panes shine a little, the walls between them do not
    wall=n.new('ShaderNodeValToRGB'); wall.color_ramp.elements[0].color=(.105,.11,.12,1); wall.color_ramp.elements[1].color=(.022,.028,.040,1); l.new(win,wall.inputs[0]); l.new(wall.outputs[0],b.inputs['Base Color'])
    cx=n.new('ShaderNodeCombineXYZ'); l.new(mth('FLOOR',u),cx.inputs[0]); l.new(mth('FLOOR',v),cx.inputs[1]); oi=n.new('ShaderNodeObjectInfo'); l.new(mth('MULTIPLY',oi.outputs['Random'],91.7),cx.inputs[2])
    wn=n.new('ShaderNodeTexWhiteNoise'); l.new(cx.outputs[0],wn.inputs['Vector']); r=wn.outputs[0]
    cf=n.new('ShaderNodeCombineXYZ'); l.new(mth('FLOOR',v),cf.inputs[1]); l.new(mth('MULTIPLY',oi.outputs['Random'],37.1),cf.inputs[2]); wf=n.new('ShaderNodeTexWhiteNoise'); l.new(cf.outputs[0],wf.inputs['Vector'])
    lit=mth('GREATER_THAN',mth('ADD',mth('MULTIPLY',r,.72),mth('MULTIPLY',wf.outputs[0],.28)),.72)
    e=mth('MULTIPLY',mth('MULTIPLY',win,lit),mth('ADD',mth('POWER',r,3),.12))
    k=n.new('ShaderNodeValue'); k.name='CITY'; k.outputs[0].default_value=6; l.new(mth('MULTIPLY',e,k.outputs[0]),b.inputs['Emission Strength'])
    cr=n.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].color=(1,.50,.17,1); cr.color_ramp.elements[1].color=(.75,.86,1,1); cr.color_ramp.elements.new(.7).color=(1,.72,.40,1); cr.color_ramp.elements.new(.45).color=(1,.58,.24,1)
    l.new(wn.outputs[1],cr.inputs[0]); l.new(cr.outputs[0],b.inputs['Emission Color'])
    return m,k
GL,CITYV=tower_mat()
CSIG=mat('citysig',(1,.1,.05),emit=(1,.08,.03),es=25 if CITY else 0)
CLAMP=mat('citylamp',(1,.8,.5),.5,emit=(1,.62,.27),es=40 if CITY else 0)
random.seed(21)
for k in range(620):
    x=random.gauss(0,1)*780; y=CY+70+random.random()**1.3*1700
    if abs(x)<24 and y<CY+900: x=math.copysign(30+random.random()*30,x or 1)
    core=math.exp(-((x-60)/420)**2-((y-CY-520)/520)**2)
    h=14+random.random()*30+core*random.random()**1.6*230; w1=18+random.random()*20+core*12; w2=18+random.random()*20+core*12
    if y<CY+200: h=min(h,28+abs(x)*.22)
    s=M(); s.box((0,0,h/2),(w1,w2,h),GL)
    if h>80:
        s.box((0,0,h*1.04),(w1*.7,w2*.7,h*.09),GL)
        if random.random()<.5: s.box((0,0,h*1.13),(w1*.4,w2*.4,h*.1),GL); s.box((0,0,h*1.24),(.9,.9,h*.16),DARK); s.box((0,0,h*1.32),(1.7,1.7,1.7),CSIG)
        for q in range(-1,2): s.box((q*w1*.33,-w2/2-.3,h/2),(.6,.7,h),DARK)
    o=add('b',s.mesh('b'),(x,y,12)); o.rotation_euler[2]=random.choice((0,0,.08,-.12,.3))
# avenue into the city: road + lamps
s=M(); s.box((0,CY+560,DECK-.4),(20,1100,.8),ROAD); 
for sx in (-1,1):
    s.box((sx*7.4,CY+560,DECK+.02),(.16,1100,.03),PAINT); s.box((sx*9.8,CY+560,DECK+.6),(.4,1100,1.2),CONC)
    for q in range(0,26): y=CY+26+q*42; s.box((sx*9.3,y,DECK+4.6),(.17,.17,9),DARK); s.box((sx*8.2,y,DECK+9.1),(2.4,.13,.13),DARK); s.box((sx*7.4,y,DECK+8.95),(.9,.28,.06),CLAMP)
for q in range(20): s.box((0,CY+30+q*55,DECK/2),(12,4,DECK),CONC)
add('avenue',s.mesh('ave'))
# ---------- sky
wd=D.worlds.new('w'); S.world=wd; wd.use_nodes=True; n=wd.node_tree.nodes; l=wd.node_tree.links; n.clear()
import numpy as np
def sky_images():
    from scipy.ndimage import gaussian_filter, map_coordinates
    HH,WW=1024,2048; el=(np.arange(HH)+.5)/HH*math.pi-math.pi/2; az=(np.arange(WW)+.5)/WW*2*math.pi-math.pi
    AZ,EL=np.meshgrid(az,el)     # equirect: u=.5 is +Y? handled by mapping below
    rng=np.random.default_rng(5); n0=2048; k=np.fft.fftfreq(n0)*n0; KX,KY=np.meshgrid(k,k); kk=np.sqrt((KX*1.0)**2+(KY*2.6)**2); kk[0,0]=1
    f=np.fft.ifft2(np.fft.fft2(rng.standard_normal((n0,n0)))*kk**-1.75*(kk>1.5)).real; f=(f-f.mean())/f.std()
    e=np.clip(EL,.012,None); r=1/np.tan(e+.05); px=np.sin(AZ)*r; py=np.cos(AZ)*r
    c=map_coordinates(f,[(py*120+300)%n0,(px*120+900)%n0],order=1,mode='wrap'); c=np.clip((c-.15)/1.6,0,1)**1.1*np.clip(EL/.09,0,1)*(1-.5*np.clip(EL/1.2,0,1))
    c=np.where(EL>0,c,0)
    return AZ,EL,c.astype(np.float32)
AZ,EL,CL=sky_images()
def lerp3(stops,x):
    xs=[s[0] for s in stops]; return np.stack([np.interp(x,xs,[s[1][i] for s in stops]) for i in range(3)],-1)
def sky(t,sel,saz):   # t: 0 night, 1 golden morning
    e=np.degrees(EL)
    night=lerp3([(-90,(.004,.006,.010)),(0,(.030,.034,.060)),(8,(.016,.022,.046)),(35,(.006,.010,.026)),(90,(.003,.005,.015))],e)
    dawn=lerp3([(-90,(.05,.04,.04)),(-1,(.50,.27,.17)),(2,(.66,.36,.21)),(8,(.52,.31,.27)),(18,(.27,.23,.31)),(38,(.10,.14,.27)),(90,(.04,.075,.18))],e)
    cosd=np.sin(EL)*math.sin(sel)+np.cos(EL)*math.cos(sel)*np.cos(AZ-saz); ang=np.degrees(np.arccos(np.clip(cosd,-1,1)))
    base=night*(1-t)+dawn*t
    glow=(np.exp(-ang/5.5)[...,None]*np.array([2.6,1.25,.45])+np.exp(-ang/20)[...,None]*np.array([.75,.33,.14]))*t**.8*(EL>-.05)[...,None]
    hz=np.exp(-np.abs(e)/5)[...,None]*np.exp(-(np.degrees(np.abs(AZ-saz))/55)**2)[...,None]*np.array([.42,.17,.07])*ss(0,.5,t)
    cl=CL[...,None]; lit=np.array([.95,.46,.27])*(.25+1.7*np.exp(-ang/22)[...,None])*t + np.array([.030,.034,.052])*(1-t)
    col=(base+glow+hz)*(1-.62*cl)+lit*cl*.75
    disc=(1/(1+np.exp((ang-.62)*14)))[...,None]*np.array([90,52,22])*ss(.12,.5,t)*(EL>0)[...,None]
    rng=np.random.default_rng(3); st=(rng.random(EL.shape)>.9993)*rng.random(EL.shape)**3*1.1*(1-t)**3*np.clip(EL/.2,0,1)*(1-CL)
    return (col+disc+st[...,None]).astype(np.float32)
img=D.images.new('sky',2048,1024,float_buffer=True,alpha=False); img.colorspace_settings.name='Linear Rec.709' if 'Linear Rec.709' in [i.identifier for i in img.colorspace_settings.bl_rna.properties['name'].enum_items] else 'Non-Color'
tc=n.new('ShaderNodeTexCoord'); mpp=n.new('ShaderNodeMapping'); env=n.new('ShaderNodeTexEnvironment'); env.image=img; bg=n.new('ShaderNodeBackground'); ow=n.new('ShaderNodeOutputWorld')
l.new(tc.outputs['Generated'],mpp.inputs[0]); mpp.inputs['Rotation'].default_value=(0,0,0); l.new(mpp.outputs[0],env.inputs[0]); l.new(env.outputs[0],bg.inputs[0]); l.new(bg.outputs[0],ow.inputs[0])
# blender equirect: u=.5 looks along -Y?  direction (x,y): u = atan2(y,-x)/2pi+.5  -> rotate so image centre is +Y
mpp.inputs['Rotation'].default_value=(0,0,math.radians(90))
# ---------- lights
sl=D.lights.new('sun','SUN'); sl.angle=.012; sun=D.objects.new('sun',sl); S.collection.objects.link(sun)
lamps=[]
for i in range(-8,28,2):
    for sx in (-1,1):
        q=D.lights.new('L','SPOT'); q.energy=2400; q.color=(1,.60,.28); q.spot_size=2.3; q.spot_blend=.8; q.shadow_soft_size=.3; o=D.objects.new('L',q); o.location=(sx*7.4,i*SEG,DECK+8.7); S.collection.objects.link(o); lamps.append((i,o,q))
# ---------- the light you move: a glass ball with a bright core inside three brass rings
BRASS=mat('brass',(.75,.42,.14),.22,1,grime=.2,rs=2)
CORE=mat('core',(1,.7,.4),emit=(1,.55,.2),es=60)
LX=0; lamp=D.objects.new('lantern',None); S.collection.objects.link(lamp); rings=[]
bpy.ops.mesh.primitive_uv_sphere_add(segments=48,ring_count=24,radius=1.15); q=bpy.context.object; q.data.materials.append(CORE); q.parent=lamp; [setattr(p,'use_smooth',True) for p in q.data.polygons]
for r0,th in ((2.5,.13),(2.95,.11),(3.4,.15)):
    bpy.ops.mesh.primitive_torus_add(major_radius=r0,minor_radius=th,major_segments=96,minor_segments=12); q=bpy.context.object; q.data.materials.append(BRASS); q.parent=lamp; [setattr(p,'use_smooth',True) for p in q.data.polygons]; rings.append(q)
pl=D.lights.new('pl','POINT'); pl.energy=85000; pl.color=(1,.60,.27); pl.shadow_soft_size=1.2; po=D.objects.new('pl',pl); S.collection.objects.link(po); po.parent=lamp; po.location=(0,0,-4.3)
flood=[]
for y in (0,SPAN):
    for sx in (-1,1):
        for sy in (-1,1):
            q=D.lights.new('F','SPOT'); q.color=(1,.52,.22); q.spot_size=1.0; q.spot_blend=.9; q.shadow_soft_size=.6; o=D.objects.new('F',q); o.location=(sx*(HW+7),y+sy*17,DECK-2); o.rotation_euler=(Vector((sx*(HW+1),y,DECK+52))-o.location).to_track_quat('-Z','Y').to_euler(); S.collection.objects.link(o); flood.append((y,q))
# ---------- camera
cam=D.cameras.new('c'); cam.sensor_width=36; cam.sensor_fit='HORIZONTAL'; cam.clip_end=20000; cam.clip_start=.1; co=D.objects.new('c',cam); S.collection.objects.link(co); S.camera=co
CAMS=dict(wide=((104,-124,52),(-94,150,62),22),tall=((50,-112,60),(-6,120,50),22),
    # the scenes above the other pages: two pictures each, before (frame 0) and after (frame 71) the light has passed
    explore=((190,-40,150),(20,190,30),26),sectors=((-96,250,52),(70,420,58),24),plans=((2.6,-74,30.4),(-21,40,49),23),industry=((-66,206,74),(-34,520,60),26),
    gaps=((72,70,44),(-4,196,24),24),plan=((-62,-46,9),(8,70,62),20),impact=((-9,-64,128),(-52,170,24),24))
def where(P):       # even steps on screen, not in metres, so the light never seems to crawl or jump
    if VIEW not in ('wide','tall'): return mix(-66,SPAN+SIDE-10,P)
    if not hasattr(where,'t'):
        bpy.context.view_layer.update(); inv=co.matrix_world.inverted(); T=[]
        for k in range(301):
            y=mix(-66,SPAN+SIDE-10,k/300); q=inv@Vector((0,y,DECK+6)); T.append((y,-q.x/q.z*2.2,-q.y/q.z))
        L=[0]
        for a_,b_ in zip(T,T[1:]): L.append(L[-1]+math.hypot(a_[1]-b_[1],a_[2]-b_[2]))
        where.t=[(.68*l_/L[-1]+.32*k/300,T[k][0]) for k,l_ in enumerate(L)]
    return float(np.interp(P,[q[0] for q in where.t],[q[1] for q in where.t]))
def pose(fr):
    P=fr/(NF-1); p,look,cam.lens=CAMS[VIEW]; p,look=Vector(p),Vector(look)
    co.location=p; co.rotation_euler=(look-p).to_track_quat('-Z','Y').to_euler()
    ly=where(P) if VIEW in ('wide','tall') or P else -170; lamp.location=(LX,ly,DECK+6.6+.5*math.sin(P*25))
    for k,q in enumerate(rings): q.rotation_euler=(P*(14-5*k)+k,P*(9+4*k)+k*1.3,k)
    if fr==int(FR[0]) or not getattr(pose,'done',0):
        img.pixels.foreach_set(np.concatenate([sky_blue(),np.ones((1024,2048,1),np.float32)],-1).ravel()); img.update(); pose.done=1
    d=Vector((.62,-.55,.42)).normalized(); sun.rotation_euler=d.to_track_quat('Z','Y').to_euler(); sl.angle=.25; sl.energy=.62; sl.color=(.50,.66,1)
    CITYV.outputs[0].default_value=3.6 if CITY else 0
    on=lambda y: ss(-6,10,ly-y)
    for i,o,q in lamps:
        o.location.z=DECK+8.7; q.energy=5200*on(i*SEG); q.spot_size=2.5
    # lamp heads: one material per lamp so that each switches on alone
    for i,m in HEAD.items(): m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=45*on(i*SEG)
    for y,q in flood: q.energy=330000*ss(-10,34,ly-y)
    for i,o,r1,r2,r3 in segs:
        y=i*SEG; k=1 if i<=-5 else 1-ss(0,1,(y-ly-16-10*r1)/(78+34*r2)); miss=1-k
        o.location=(miss*(r1-.5)*30, y+miss*(6+r3*14), DECK-miss*miss*(9+15*r2)+miss*(r3-.35)*9); o.rotation_euler=(miss*(r2-.5)*1.3,miss*(r3-.5)*1.7,miss*(r1-.5)*.9)
    for i,m in EDGE.items():
        y=i*SEG; m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=.0+4.5*on(y)+16*math.exp(-((y-ly-14)/16)**2)
    WAVE.inputs['Location'].default_value=(fr*.12,fr*.3,fr*.02)
    return p,0,0,0,P
HEAD={};EDGE={}
for i,o,*_ in segs:
    o.data=o.data.copy()
    for k,m in enumerate(o.data.materials):
        if m.name.startswith('seam'): EDGE[i]=m.copy(); o.data.materials[k]=EDGE[i]
        if m.name.startswith('lamp'): HEAD[i]=m.copy(); o.data.materials[k]=HEAD[i]
def sky_blue():
    e=np.degrees(EL); d=np.degrees(AZ-math.radians(-12)); warm=np.exp(-(d/70)**2)[...,None]
    c=lerp3([(-90,(.02,.03,.045)),(0,(.10,.15,.20)),(6,(.085,.14,.21)),(20,(.045,.085,.155)),(45,(.018,.04,.09)),(90,(.008,.02,.055))],e)
    c=c+np.exp(-np.abs(e)/7)[...,None]*warm*np.array([.24,.115,.06])
    cl=CL[...,None]; c=c*(1-.55*cl)+cl*(np.array([.11,.13,.17])+np.exp(-np.abs(e)/16)[...,None]*warm*np.array([.24,.10,.07]))*.8
    rng=np.random.default_rng(3); st=(rng.random(EL.shape)>.9995)*rng.random(EL.shape)**3*.5*np.clip((EL-.25)/.4,0,1)*(1-CL)
    return (c+st[...,None]).astype(np.float32)
# ---------- render settings
S.render.engine='CYCLES'; C=S.cycles; C.device='CPU'; C.samples=SPP; C.use_adaptive_sampling=True; C.adaptive_threshold=.03; C.use_denoising=True; C.denoiser='OPENIMAGEDENOISE'; C.max_bounces=5; C.diffuse_bounces=2; C.glossy_bounces=4; C.transmission_bounces=0; C.sample_clamp_indirect=4; C.caustics_reflective=False; C.caustics_refractive=False; C.use_light_tree=True
S.render.use_persistent_data=True; S.render.resolution_x=W; S.render.resolution_y=H; S.render.resolution_percentage=100
VL=S.view_layers[0]; VL.use_pass_z=True; VL.use_pass_position=True; VL.use_pass_normal=True; VL.use_pass_diffuse_color=True
try: S.render.image_settings.media_type='MULTI_LAYER_IMAGE'
except Exception as e: print(e)
S.render.image_settings.file_format='OPEN_EXR_MULTILAYER'; S.render.image_settings.color_depth='16'; S.render.image_settings.exr_codec='ZIP'
S.render.threads_mode='AUTO'
import time, json
from bpy_extras.object_utils import world_to_camera_view as wcv
proj=lambda p:[round(q,5) for q in wcv(S,co,Vector(p))]
for f in FR:
    f=int(f); fn=f'{OUT}/f{f:04d}'
    if os.path.exists(fn+'.json'): continue
    t0=time.time(); p,sel,saz,t,s=pose(f); S.render.filepath=fn+'.exr'; bpy.ops.render.render(write_still=True)
    json.dump(dict(lens=cam.lens,cam=list(p),sel=sel,saz=saz,t=t,s=s,m=[list(r) for r in co.matrix_world],ly=lamp.location.y,lz=lamp.location.z,stops=[proj((0,where(k/4*.94+.03),DECK+6)) for k in range(5)],at=proj(lamp.location)),open(fn+'.json','w')); print('FRAME',f,round(time.time()-t0,1),flush=True)
