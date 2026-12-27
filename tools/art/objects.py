# Realistic sector objects. objects.py outdir size spp frames ids...   frames: "still" or "turn"
import bpy, math, random, sys, os, time
from mathutils import Vector, Matrix, Euler
a=sys.argv[1:]; OUT,SZ,SPP,MODE=a[0],int(a[1]),int(a[2]),a[3]; IDS=a[4:]; D=bpy.data; pi=math.pi
GROUP=dict(data='data-science data-engineering ai-ml llm-engineering ai-automation',security='web-pentesting cybersecurity soc-forensics',systems='cloud networking database embedded',creative='ui-ux graphic-design video-editing',business='digital-marketing product')
HUE=dict(software=(1,.16,.03),data=(.04,.18,1),security=(.02,.75,.32),systems=(.26,.10,1),creative=(1,.05,.27),business=(1,.42,.02))
def lin(h): return tuple((int(h[i:i+2],16)/255)**2.2 for i in (0,2,4))
def build(name):
    global S,MT,ROOT,A
    bpy.ops.wm.read_factory_settings(use_empty=True); S=bpy.context.scene; MT={}; random.seed(4)
    g=next((k for k,v in GROUP.items() if name in v.split()),'software'); A=HUE[g]
    ROOT=D.objects.new('root',None); S.collection.objects.link(ROOT)
    MODELS[name](); studio()
def M(n):
    if n in MT: return MT[n]
    m=D.materials.new(n); m.use_nodes=True; t=m.node_tree; b=t.nodes['Principled BSDF']; I=b.inputs
    def s(c,r,me=0,coat=0,**k):
        I['Base Color'].default_value=(*c,1); I['Roughness'].default_value=r; I['Metallic'].default_value=me; I['Coat Weight'].default_value=coat; I['Coat Roughness'].default_value=.08
    mc=tuple(x*.8+.004 for x in A)
    P={'graphite':((.028,.030,.035),.38,.6),'black':((.008,.008,.010),.28,0,.6),'steel':((.56,.57,.59),.22,1),'dark':((.13,.135,.15),.3,1),'white':((.78,.77,.74),.34,0,.3),'paint':(mc,.30,0,.8),'anod':(tuple(x*.8+.02 for x in A),.27,1),'brass':((.80,.50,.20),.2,1),'rubber':((.016,.016,.018),.75),'gold':((.95,.62,.22),.16,1),'pcb':(tuple(x*.10+.004 for x in A),.35,0,.6),'screen':((.004,.005,.008),.08,0,1),'wood':((.33,.17,.075),.45),'copper':((.85,.36,.17),.2,1),'paper':((.8,.78,.73),.8),'concrete':((.33,.32,.31),.85)}
    if n in P: s(*P[n])
    elif n=='glass' or n=='tint':
        s((1,1,1) if n=='glass' else tuple(.45+.55*x for x in A),.04 if n=='glass' else .07); I['Transmission Weight'].default_value=1; I['IOR'].default_value=1.45
    elif n=='frost': s((.9,.93,1),.38); I['Transmission Weight'].default_value=.85; I['Subsurface Weight'].default_value=.2
    elif n.startswith('glow'):       # glow, glow2 (soft), glowW (white), glowG, glowR
        c={'glowW':(1,.9,.78),'glowG':(.1,1,.4),'glowR':(1,.08,.05),'glowY':(1,.6,.12)}.get(n,A); s(c,.4); I['Emission Color'].default_value=(*c,1); I['Emission Strength'].default_value=dict(glow=2.7,glow2=.9,glowW=1.7).get(n,2.6)
    elif n.startswith('#'): s(lin(n[1:]),.42,0,.5)
    if n in ('dark','steel','anod'):  # brushed look
        x=t.nodes.new('ShaderNodeTexNoise'); x.inputs['Scale'].default_value=9; x.inputs['Detail'].default_value=8; mp=t.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(1,1,30); tc=t.nodes.new('ShaderNodeTexCoord'); r=t.nodes.new('ShaderNodeMapRange'); r.inputs[3].default_value=I['Roughness'].default_value-.05; r.inputs[4].default_value=I['Roughness'].default_value+.13
        t.links.new(tc.outputs['Object'],mp.inputs[0]); t.links.new(mp.outputs[0],x.inputs[0]); t.links.new(x.outputs[0],r.inputs[0]); t.links.new(r.outputs[0],I['Roughness'])
    MT[n]=m; return m
def fin(o,m,at,rot,parent,bev=0,seg=3,smooth=True):
    if m: o.data.materials.append(M(m))
    o.location=at; o.rotation_euler=rot; o.parent=parent or ROOT
    if bev: b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=seg; b.limit_method='ANGLE'; b.harden_normals=False
    if smooth:
        for p in o.data.polygons: p.use_smooth=True
        w=o.modifiers.new('w','WEIGHTED_NORMAL') if bev else None
    return o
def box(w,d,h,m,at=(0,0,0),rot=(0,0,0),r=.03,p=None,seg=3):
    bpy.ops.mesh.primitive_cube_add(size=1); o=bpy.context.object; o.scale=(w,d,h); bpy.ops.object.transform_apply(scale=True); return fin(o,m,at,rot,p,min(r,.49*min(w,d,h)),seg)
def cyl(r,h,m,at=(0,0,0),rot=(0,0,0),b=.02,p=None,n=64,r2=None):
    if r2 is None: bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=h,vertices=n)
    else: bpy.ops.mesh.primitive_cone_add(radius1=r,radius2=r2,depth=h,vertices=n)
    return fin(bpy.context.object,m,at,rot,p,min(b,.45*h))
def ball(r,m,at=(0,0,0),p=None,sc=(1,1,1)):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r,segments=48,ring_count=24); o=bpy.context.object; o.scale=sc; return fin(o,m,at,(0,0,0),p)
def tor(R,r,m,at=(0,0,0),rot=(0,0,0),p=None):
    bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,major_segments=72,minor_segments=16); return fin(bpy.context.object,m,at,rot,p)
def rod(p,q,r,m,par=None):
    p,q=Vector(p),Vector(q); d=q-p; o=cyl(r,d.length,m,(p+q)/2,(0,0,0),0,par,24); o.rotation_euler=d.to_track_quat('Z','Y').to_euler(); return o
def wire(pts,r,m,par=None):
    c=D.curves.new('c','CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=4; s=c.splines.new('BEZIER'); s.bezier_points.add(len(pts)-1)
    for b,q in zip(s.bezier_points,pts): b.co=q; b.handle_left_type=b.handle_right_type='AUTO'
    c.materials.append(M(m)); o=D.objects.new('w',c); S.collection.objects.link(o); o.parent=par or ROOT; return o
def shape(pts,h,m,at=(0,0,0),rot=(0,0,0),bev=.03,p=None):   # flat outline, thick in z
    import bmesh; me=D.meshes.new('s'); bm=bmesh.new(); f=bm.faces.new([bm.verts.new((x,y,-h/2)) for x,y in pts]); r=bmesh.ops.extrude_face_region(bm,geom=[f]); bmesh.ops.translate(bm,vec=(0,0,h),verts=[v for v in r['geom'] if isinstance(v,bmesh.types.BMVert)]); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); o=D.objects.new('s',me); S.collection.objects.link(o); return fin(o,m,at,rot,p,bev)
def turn(prof,m,at=(0,0,0),rot=(0,0,0),p=None,n=72):
    v=[(r*math.cos(2*pi*i/n),r*math.sin(2*pi*i/n),z) for r,z in prof for i in range(n)]; f=[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(len(prof)-1) for i in range(n)]
    me=D.meshes.new('t'); me.from_pydata(v,[],f); me.update(); o=D.objects.new('t',me); S.collection.objects.link(o); fin(o,m,at,rot,p); e=o.modifiers.new('e','EDGE_SPLIT'); e.split_angle=.6; return o
def grp(at=(0,0,0),rot=(0,0,0),p=None,sc=1): o=D.objects.new('g',None); S.collection.objects.link(o); o.location=at; o.rotation_euler=rot; o.scale=(sc,)*3; o.parent=p or ROOT; return o
F=(pi/2,0,0)     # stand a flat shape up, facing the camera (-Y)
def code(p,x,z,w,rows,y,sz=.05,gap=.105):   # lines of code as glowing strips
    for i in range(rows):
        q=x+[0,.12,.24,.24,.12,.24,.12,0][i%8]
        while q<x+w-.12:
            l=random.uniform(.08,.34); l=min(l,x+w-q); box(l,.008,sz,random.choice(['glow','glowW','glow2','glowW','glow2']),(q+l/2,y,z-i*gap),r=.003,p=p,seg=1); q+=l+.05
            if random.random()<.34: break
def laptop(p,scr=True):
    box(2.3,1.55,.09,'dark',(0,0,0),r=.045,p=p); box(2.02,.72,.012,'black',(0,.2,.047),r=.005,p=p)
    for j in range(5):
        for i in range(13): box(.132,.115,.03,'graphite',(-.915+i*.1525,.46-j*.135,.058),r=.012,p=p,seg=2)
    box(.78,.44,.01,'graphite',(0,-.46,.046),r=.004,p=p)
    l=grp((0,.76,.05),(-.26,0,0),p); box(2.3,.06,1.5,'dark',(0,0,.75),r=.028,p=l); box(2.2,.012,1.4,'screen',(0,-.034,.75),r=.005,p=l); return l
def rack(p,z,w=1.7,d=1.35,h=.36,on='glow'):
    box(w,d,h,'dark',(0,0,z),r=.03,p=p); box(w-.08,.03,h-.08,'black',(0,-d/2-.005,z),r=.01,p=p)
    for i in range(4): box(.27,.03,h-.15,'graphite',(-w/2+.27+i*.31,-d/2-.025,z),r=.015,p=p); box(.012,.012,h-.2,'steel',(-w/2+.38+i*.31,-d/2-.045,z),r=.003,p=p)
    for i in range(3): cyl(.024,.02,[on,'glowW',on][i],(w/2-.13-i*.075,-d/2-.025,z+.05),F,.004,p,16)
    box(.2,.012,.02,on,(w/2-.2,-d/2-.025,z-.07),r=.004,p=p)
MODELS={}
def model(f): MODELS[f.__name__.replace('_','-')]=f; return f
@model
def software_engineer(): l=laptop(grp((0,-.25,-.75))); code(l,-.95,1.3,1.7,11,-.045)
@model
def frontend():
    g=grp((0,0,.18)); box(2.6,.09,1.6,'dark',(0,0,0),r=.05,p=g); box(2.5,.012,1.5,'screen',(0,-.05,0),r=.004,p=g)
    box(.5,.05,.55,'steel',(0,.05,-1),r=.02,p=g); box(1,.62,.04,'steel',(0,0,-1.27),r=.02,p=g)
    box(2.36,.02,.13,'glow2',(0,-.062,.63),r=.008,p=g); box(.62,.03,1.1,'graphite',(-.87,-.065,-.07),r=.012,p=g)
    for i in range(5): box(.4,.01,.05,'glowW' if i==1 else 'dark',(-.9,-.085,.33-i*.17),r=.004,p=g)
    box(1.62,.04,.5,'glow',(.34,-.1,.22),r=.03,p=g); 
    for i in range(3): box(.49,.05,.42,['white','anod','white'][i],(-.22+i*.56,-.13,-.36),r=.03,p=g)
    shape([(0,0),(0,-.5),(.12,-.39),(.2,-.56),(.28,-.52),(.2,-.355),(.36,-.35)],.05,'white',(.62,-.42,.18),F,.012,g)
@model
def backend():
    for i in range(4): rack(ROOT,-.78+i*.46)
    for x in (-.93,.93): box(.08,1.42,1.98,'graphite',(x,0,-.08),r=.02)
@model
def fullstack():
    g=grp((0,-.05,-.98)); rack(g,0,1.9,1.4,.34); rack(g,.42,1.9,1.4,.34); l=laptop(grp((0,.0,.68),(0,0,0),g,.8)); code(l,-.95,1.3,1.7,10,-.045)
@model
def mobile():
    g=grp((0,0,0),(-.16,0,0)); box(1.22,.13,2.46,'dark',(0,0,0),r=.062,p=g,seg=6); box(1.12,.012,2.36,'screen',(0,-.066,0),r=.005,p=g); box(.3,.012,.07,'black',(0,-.076,1.05),r=.005,p=g)
    cs=['glow','glowW','glow2','white','glow','glowY','glow2','glowW','white','glow2','glow','glowW']
    for i in range(12): box(.23,.035,.23,cs[i],(-.36+(i%3)*.36,-.1,.62-(i//3)*.36),r=.055,p=g,seg=4)
    box(.98,.03,.28,'graphite',(0,-.09,-.96),r=.03,p=g); box(.34,.01,.03,'glowW',(0,-.085,-1.13),r=.004,p=g); box(.02,.06,.3,'steel',(.62,0,.35),r=.008,p=g)
@model
def game():
    g=grp((0,0,.05),(-.5,0,0)); 
    b=ball(1,'graphite',(0,0,.1),g,(1.12,.36,.62)); 
    for s in (-1,1):
        o=ball(1,'graphite',(s*.98,.03,-.26),g,(.42,.34,.82)); o.rotation_euler=(0,-s*.34,0); cyl(.27,.1,'black',(s*.42,-.33,-.14),F,.03,g); cyl(.045,.16,'dark',(s*.42,-.42,-.14),F,.01,g); cyl(.19,.07,'rubber',(s*.42,-.5,-.14),F,.03,g); tor(.265,.018,'glow',(s*.42,-.385,-.14),F,g); box(.44,.16,.12,'dark',(s*.78,-.02,.62),(0,s*.3,0),.05,g)
    for w,h in ((.42,.14),(.14,.42)): box(w,.1,h,'black',(-.86,-.3,.2),r=.03,p=g)
    for (x,z),c in zip(((0,.17),(.17,0),(-.17,0),(0,-.17)),('glowY','glowR','glow2','glowG')): cyl(.085,.08,c,(.86+x,-.31,.2+z),F,.02,g)
    box(.3,.04,.06,'glowW',(0,-.35,.36),r=.02,p=g)
def lens(g,R=.8,at=(0,0,0)):
    tor(R,.075,'steel',at,F,g); tor(R,.05,'anod',(at[0],at[1]-.07,at[2]),F,g); ball(R-.02,'glass',at,g,(1,.09,1))
@model
def qa():
    g=grp((-.12,-.35,.22),(0,.6,0)); lens(g,.78); cyl(.07,.3,'steel',(0,0,-.95),p=g); cyl(.105,.95,'wood',(0,0,-1.52),p=g,b=.05)
    g=grp((-.1,.25,-.0)); box(1.9,.08,1.9,'pcb',(0,0,0),r=.03,p=g)
    for i in range(5):
        for j in range(5): box(.2,.06,.2,'glowR' if (i,j)==(1,3) else random.choice(['graphite','dark','graphite','glow2']),(-.72+i*.36,-.07,-.72+j*.36),r=.02,p=g)
@model
def blockchain():
    for i in range(3):
        g=grp((-1.05+i*1.05,0,-.42+i*.42),(.2,.0,.5)); box(.7,.7,.7,'glass',r=.05,p=g); box(.4,.4,.4,['anod','glow','anod'][i],r=.03,p=g)
        for sx in (-1,1):
            for sy in (-1,1): rod((sx*.35,sy*.35,-.35),(sx*.35,sy*.35,.35),.022,'steel',g); rod((sx*.35,-.35,sy*.35),(sx*.35,.35,sy*.35),.022,'steel',g); rod((-.35,sx*.35,sy*.35),(.35,sx*.35,sy*.35),.022,'steel',g)
    for i in range(2): 
        for k in (-1,0,1): o=tor(.13,.036,'steel',(-.52+i*1.05+k*.13,-.02,-.21+i*.42+k*.055),(pi/2 if k%2 else 0,-.4,0)); o.scale=(1.35,1,1)
@model
def data_science():
    box(2.7,1.3,.12,'graphite',(0,0,-1),r=.04); hs=[.5,.85,.7,1.2,1.75]; P=[]
    for i,h in enumerate(hs): x=-1+i*.5; box(.34,.42,h,'tint' if i<4 else 'glow',(x,.12,-.94+h/2),r=.03); box(.36,.44,.05,'anod',(x,.12,-.91),r=.015); P.append((x,-.38,-.72+h*.98+[.1,.25,.05,.2,.12][i]))
    for p,q in zip(P,P[1:]): rod(p,q,.022,'steel')
    for p in P: ball(.075,'brass',p)
@model
def data_engineering():
    for x,m,h in ((-.95,'steel',1.5),(.95,'anod',1.5)):
        cyl(.5,h,m,(x,.1,-.1),b=.12); 
        for z in (-.55,.0,.5): tor(.503,.022,'graphite',(x,.1,-.1+z))
        box(.1,.05,.95,'black',(x,-.41,-.1),r=.02); box(.055,.03,.62 if x>0 else .34,'glow',(x,-.44,-.24 if x<0 else -.12),r=.012)
        for s in (-1,1): cyl(.05,.35,'graphite',(x+s*.3,.1,-1))
    wire([(-.95,.1,.7),(-.95,.1,1.05),(-.5,.1,1.12),(.5,.1,1.12),(.95,.1,1.05),(.95,.1,.7)],.085,'steel'); wire([(-.5,-.05,-.6),(-.1,-.05,-.6),(.1,-.05,-.35),(.45,-.05,-.35)],.075,'copper')
    cyl(.13,.24,'brass',(0,.1,1.12),(0,pi/2,0)); rod((0,.1,1.1),(0,-.25,1.1),.03,'steel'); tor(.19,.03,'glowR' if 0 else 'paint',(0,-.26,1.1),F); 
    for k in range(3): rod((0,-.26,1.1),(.19*math.cos(k*2.1),-.26,1.1+.19*math.sin(k*2.1)),.018,'paint')
@model
def ai_ml():
    L=[(-1.1,[-.65,0,.65]),(-.05,[-.98,-.33,.33,.98]),(1.05,[-.38,.38])]
    for i,(x,zs) in enumerate(L):
        for j,z in enumerate(zs):
            y=.25*math.sin(i*2+j*1.7); L[i][1][j]=(z,y)
    for i,(x,ns) in enumerate(L):
        for z,y in ns:
            ball(.215,'glass',(x,y,z)); ball(.1,'glow' if i else 'glowW',(x,y,z)); 
            if i<2:
                for z2,y2 in L[i+1][1]: d=(Vector((L[i+1][0],y2,z2))-Vector((x,y,z))).normalized()*.2; rod(Vector((x,y,z))+d,Vector((L[i+1][0],y2,z2))-d,.017,'steel')
@model
def llm_engineering():
    def bub(w,h,at,m,flip,sc=1):
        g=grp(at); box(w,.34,h,m,r=.16,p=g,seg=8); s=-1 if flip else 1; shape([(0,0),(s*.42,0),(0,-.36)],.26,m,(-s*w*.33,0,-h/2+.05),F,.03,g); return g
    g=bub(1.95,1.15,(-.18,.1,.42),'graphite',0)
    for i,w in enumerate((1.4,1.15,.75)): box(w,.03,.085,['glowW','glow','glow2'][i],(-.72+w/2,-.19,.26-i*.25),r=.014,p=g)
    g=bub(1.25,.74,(.62,-.3,-.62),'tint',1)
    for i in range(3): ball(.095,'glowW',(-.3+i*.3,-.03,0),g)
@model
def ai_automation():       # robot arm
    cyl(.62,.16,'graphite',(0,0,-1.1),b=.04); cyl(.44,.3,'paint',(0,0,-.88),b=.05); tor(.45,.02,'glow',(0,0,-.98))
    def joint(p,r=.2): cyl(r,.56,'graphite',p,F,.04); cyl(r*.66,.62,'steel',p,F,.03); cyl(r*.3,.65,'glow',p,F,.01)
    A0,B0,C0=Vector((0,0,-.55)),Vector((-.52,0,.52)),Vector((.62,0,.86))
    for y in (-.17,.17): o=rod(A0+Vector((0,y,0)),B0+Vector((0,y,0)),.115,'paint')
    rod(B0,C0,.13,'paint'); rod(B0+Vector((.1,-.2,.16)),C0+Vector((-.2,-.12,.12)),.028,'steel'); joint(A0,.25); joint(B0); joint(C0,.16)
    W=Vector((.86,0,.32)); rod(C0,W,.085,'steel'); cyl(.13,.12,'graphite',W); 
    for s in (-1,1): box(.05,.13,.2,'dark',W+Vector((s*.15,0,-.14)),(0,-s*.4,0),.015); box(.05,.13,.22,'dark',W+Vector((s*.17,0,-.31)),(0,s*.25,0),.015)
    box(.24,.24,.24,'glow',W+Vector((0,0,-.4)),(0,0,.3),.03); wire([(-.1,.3,-.7),(-.6,.38,0),(-.35,.32,.75),(.4,.25,1.05)],.03,'rubber')
def padlock(g,open_=0):
    box(1.35,.5,1.1,'dark',(0,0,-.4),r=.13,p=g,seg=6); box(1.13,.52,.88,'anod',(0,0,-.4),r=.1,p=g,seg=6); z=.12+open_; pts=[(-.42,0,-.05),(-.42,0,.35),(-.3,0,.66),(0,0,.79),(.3,0,.66),(.42,0,.35),(.42,0,.12 if open_ else -.05)]; wire([(x,y,q+z) for x,y,q in pts],.1,'steel',g)
    cyl(.17,.05,'graphite',(0,-.26,-.34),F,.01,g); cyl(.075,.06,'black',(0,-.275,-.31),F,.005,g); box(.06,.06,.2,'black',(0,-.275,-.42),r=.01,p=g); tor(.175,.015,'glow',(0,-.285,-.34),F,g)
@model
def web_pentesting():
    padlock(grp((-.2,.1,.1),(0,-.08,0)),.24); g=grp((.62,-.55,-.62),(0,.5,0)); tor(.27,.06,'brass',(0,0,.32),F,g); cyl(.055,.85,'brass',(0,0,-.35),p=g)
    for i,l in enumerate((.2,.13,.18)): box(l,.05,.075,'brass',(l/2+.03,0,-.74+i*.12),r=.01,p=g)
@model
def cybersecurity():
    s=[(0,1.12),(.45,.95),(.95,.86),(.97,.2),(.84,-.28),(.52,-.78),(0,-1.16)]; s=s+[(-x,y) for x,y in s[1:-1]][::-1]; sc=lambda k:[(x*k,y*k) for x,y in s][::-1]
    shape(sc(1.08),.26,'steel',(0,.06,0),F,.07); shape(sc(.95),.3,'graphite',(0,-.0,0),F,.04); shape(sc(.80),.3,'anod',(0,-.06,0),F,.05)
    wire([(x*.87,-.165,y*.87) for x,y in s+[s[0]]],.018,'glow'); shape([(-.42,.02),(-.27,.17),(-.09,-.01),(.32,.42),(.47,.27),(-.09,-.32)],.14,'white',(0,-.24,-.02),F,.025)
    for x,y in [(0,1.02),(.83,.72),(-.83,.72),(.68,-.45),(-.68,-.45)]: cyl(.05,.06,'brass',(x*1.0,-.12,y*1.0),F,.015)
@model
def soc_forensics():
    g=grp((0,0,-.05),(-.95,0,0)); cyl(1.2,.24,'dark',(0,0,0),F,.05,g,96); cyl(1.05,.25,'screen',(0,-.02,0),F,.01,g,96)
    for r in (.98,.68,.36): tor(r,.009,'glow',(0,-.155,0),F,g)
    for k in range(2): box(1.96,.008,.012,'glow2',(0,-.152,0),(0,k*pi/2,0),.002,g)
    import bmesh
    for i in range(16):
        a0=.5+i*.035; m='glow2' if i<9 else 'glow'; box(.98,.006,.02 if i<9 else .035,m,(.49*math.cos(a0),-.158,.49*math.sin(a0)),(0,-a0,0),.002,g)
    for x,z,c in ((.35,.62,'glowR'),(-.55,.28,'glowY'),(-.2,-.62,'glowW'),(.62,-.3,'glow')): ball(.055,c,(x,-.19,z),g)
    for k in range(12): cyl(.035,.03,'steel',(1.125*math.cos(k*pi/6),-.125,1.125*math.sin(k*pi/6)),F,.008,g,20)
@model
def cloud():
    g=grp((0,0,.5))
    bpy.ops.object.metaball_add(type='BALL',radius=.8,location=(0,0,.1)); mb=bpy.context.object; mb.data.resolution=.06; mb.data.render_resolution=.035
    for x,y,z,r in ((-.66,0,-.08,.62),(.68,.02,-.06,.64),(.3,-.05,.3,.62),(-.25,.03,.2,.6),(1.05,0,-.16,.42),(-1.02,0,-.18,.42)): e=mb.data.elements.new(); e.co=(x,y,z); e.radius=r
    mb.data.materials.append(M('frost')); mb.parent=g
    for i,(x,z) in enumerate(((-.5,0),(0,.12),(.5,.02))): ball(.13,'glow',(x,.0,z),g)
    rack(ROOT,-.95,1.9,1.1,.32)
    for x in (-.55,0,.55): rod((x,0,-.75),(x,0,.32),.022,'steel'); ball(.05,'glow',(x,0,-.32+x*.3))
@model
def networking():
    g=grp((0,0,-.62)); box(2.2,1.2,.34,'graphite',r=.09,p=g,seg=5); box(1.9,.03,.12,'black',(0,-.6,0),r=.012,p=g)
    for i in range(6): cyl(.026,.03,'glow' if i%3 else 'glowW',(-.75+i*.14,-.62,0),F,.004,g,16)
    for x in (-.92,-.32,.32,.92): cyl(.05,.12,'steel',(x,.5,.2),p=g); o=box(.1,.05,1.3,'black',(x,.5+.03,.86),(-.06,x*.14,0),.024,g)
    for r in (.3,.52,.74): 
        pts=[(r*math.sin(t),-.1,r*math.cos(t)+.42) for t in [(-.8+k*.2) for k in range(9)]]; wire(pts,.03,'glow',g)
    ball(.08,'glow',(0,-.1,.42),g); wire([(.6,-.62,0),(.75,-1,-.05),(1.2,-1,.02),(1.45,-.7,-.1)],.04,'paint',g)
@model
def database():
    for i in range(3):
        z=.72-i*.72; cyl(.98,.52,'dark',(0,0,z),b=.07,n=96); cyl(.955,.56,'graphite',(0,0,z),b=.02,n=96); tor(.985,.02,'glow',(0,0,z-.17))
        for k in range(5): cyl(.03,.03,'glowW' if (i+k)%3 else 'glow',(.98*math.sin(-.3+k*.13),-.98*math.cos(-.3+k*.13),z+.05),F,.006,n=16)
    cyl(.72,.03,'steel',(0,0,.99),b=.01,n=96); cyl(.2,.05,'brass',(0,0,1.0),b=.01)
    for x in (-1,1): box(.09,.2,2.1,'steel',(x*1.02,.0,0),r=.03)
@model
def embedded():
    g=grp((0,0,-.1),(-.55,0,0),None,.98); g.rotation_euler=(.0,0,0); box(2.4,2.4,.1,'pcb',(0,0,-.3),r=.03,p=g)
    box(1,1,.13,'black',(0,0,-.17),r=.03,p=g); box(.74,.74,.06,'steel',(0,0,-.09),r=.02,p=g); box(.3,.3,.012,'glow',(0,0,-.055),r=.004,p=g)
    for s in range(4):
        q=grp((0,0,0),(0,0,s*pi/2),g)
        for i in range(8): box(.05,.16,.025,'gold',(-.42+i*.12,-.56,-.235),r=.006,p=q)
        for i in range(6): 
            x=-.36+i*.144; e=1.12; wire([(x,-.64,-.247),(x,-.8,-.247),(x+(i-2.5)*.1,-.95,-.247),(x+(i-2.5)*.1,-e,-.247)],.013,'glow2' if i%3 else 'gold',q)
        cyl(.07,.02,'gold',(1.08,-1.08,-.245),p=q)
    for x,y in ((-.9,.62),(-.68,.86),(-.93,.92)): cyl(.1,.32,'anod',(x,y,-.09),b=.02,p=g); cyl(.09,.01,'steel',(x,y,.075),p=g)
    for i in range(4): box(.11,.2,.08,'copper' if i%2 else 'white',(.55+i*.16,.9,-.21),r=.015,p=g)
    box(.5,.4,.26,'steel',(.88,-.72,-.13),r=.02,p=g); box(.36,.05,.14,'black',(.88,-.925,-.13),r=.01,p=g); box(.3,.3,.1,'black',(-.85,-.8,-.2),r=.015,p=g)
@model
def ui_ux():
    g=grp((0,.1,-.15),(-1.05,0,0)); box(2.5,.12,1.8,'dark',r=.055,p=g,seg=5); box(2.36,.012,1.66,'screen',(0,-.062,0),r=.005,p=g)
    box(.62,.02,1.4,'graphite',(-.78,-.075,0),r=.008,p=g); 
    for i in range(4): box(.4,.01,.06,'glowW' if i==0 else 'dark',(-.78,-.09,.5-i*.2),r=.004,p=g)
    box(1.35,.03,.62,'glow',(.32,-.08,.36),r=.012,p=g); box(.64,.03,.55,'white',(-.03,-.08,-.35),r=.012,p=g); box(.64,.03,.55,'glow2',(.68,-.08,-.35),r=.012,p=g); cyl(.12,.03,'glowW',(-.03,-.1,-.3),F,.01,g)
    p=grp((.95,-.75,.35),(.35,.55,.2)); cyl(.062,1.5,'white',(0,0,.2),b=.02,p=p); cyl(.062,.2,'steel',(0,0,-.64),p=p,r2=.016) ; p.children[-1].rotation_euler=(pi,0,0); cyl(.064,.05,'anod',(0,0,.78),p=p)
@model
def graphic_design():
    cs=['#ff5a1f','#f5b100','#12a873','#2f6bff','#7a5cff','#f2468f']
    for i,c in enumerate(cs):
        g=grp((-.25,.1+i*.045,-.95),(0,-.62+i*.27,0)); box(.52,.035,1.9,c,(0,0,.95),r=.014,p=g); box(.44,.012,.36,'paper',(0,-.02,.28),r=.004,p=g); box(.3,.006,.03,'black',(0,-.028,.34),r=.002,p=g); box(.2,.006,.03,'black',(-.05,-.028,.26),r=.002,p=g)
    cyl(.07,.24,'brass',(-.25,.18,-.86),F,.02)
    p=grp((.72,-.55,-.1),(.15,.45,0)); cyl(.1,1.35,'paint',(0,0,.35),p=p,n=6,b=.012); cyl(.1,.3,'wood',(0,0,-.475),(pi,0,0),0,p,48,.03); cyl(.03,.09,'black',(0,0,-.665),(pi,0,0),0,p,24,.004); cyl(.104,.16,'steel',(0,0,1.1),p=p); cyl(.1,.16,'#f2a0b4',(0,0,1.25),p=p,b=.04)
@model
def video_editing():
    g=grp((.1,0,.05),(0,0,.5)); box(1.25,.9,1.05,'graphite',(0,0,0),r=.07,p=g,seg=5); box(.05,.7,.8,'black',(.63,0,0),r=.02,p=g)
    for x,r,m,h in ((-.72,.42,'dark',.2),(-.93,.38,'anod',.12),(-1.08,.42,'dark',.24),(-1.24,.46,'black',.14)): cyl(r,h,m,(x,0,0),(0,pi/2,0),.02,g,96)
    ball(.36,'glass',(-1.27,0,0),g,(.35,1,1)); tor(.4,.02,'glow',(-1.31,0,0),(0,pi/2,0),g); ball(.2,'glow2',(-1.12,0,0),g,(.2,1,1))
    for k in range(18): box(.1,.03,.03,'rubber',(-1.08,.43*math.cos(k*pi/9),.43*math.sin(k*pi/9)),(k*pi/9,0,0),.006,g)
    box(.9,.1,.1,'dark',(0,0,.78),r=.04,p=g); 
    for x in (-.36,.36): box(.1,.1,.26,'dark',(x,0,.64),r=.03,p=g)
    cyl(.05,.05,'glowR',(-.45,-.47,.36),F,.01,g); box(.6,.03,.4,'screen',(.1,-.455,-.05),r=.01,p=g)
    for i in range(7): box(.045,.02,.08+.16*abs(math.sin(i*1.3+.6)),'glow',(-.1+i*.068,-.475,-.05),r=.008,p=g)
    for a0 in (0,2.1,4.2): rod((0,0,-.52),(.62*math.cos(a0),.62*math.sin(a0),-1.15),.045,'steel',g)
@model
def digital_marketing():
    g=grp((-.1,0,.12),(0,-.32,.45)); prof=[(.2,-.5),(.24,-.45),(.27,-.1),(.36,.3),(.56,.7),(.86,1.02),(.93,1.06),(.93,1.1),(.86,1.1),(.52,.76),(.3,.3),(.2,-.1),(.0,-.1)]
    turn(prof,'paint',(0,0,0),(0,-pi/2,0),g); cyl(.31,.5,'graphite',(.62,0,0),(0,pi/2,0),.06,g); tor(.9,.045,'steel',(-1.07,0,0),(0,pi/2,0),g); tor(.3,.02,'glow',(.4,0,0),(0,pi/2,0),g); ball(.16,'steel',(-.1,0,0),g)
    box(.2,.17,.72,'graphite',(.5,0,-.52),(0,-.2,0),.06,g); box(.07,.1,.24,'glow',(.4,0,-.4),(0,-.2,0),.02,g)
    for i,r in enumerate((.5,.78,1.06)): 
        pts=[(-1.15-r*math.cos(t)*.62,0,r*math.sin(t)) for t in [(-.6+k*.2) for k in range(7)]]; wire(pts,.026,['glow','glow','glow2'][i],g)
@model
def product():
    box(2.7,.1,1.9,'white',(0,.1,.08),r=.04); box(2.78,.06,1.98,'dark',(0,.14,.08),r=.03)
    for x in (-1.1,1.1): rod((x,.18,1),(x*1.05,.3,-1.2),.035,'steel')
    cs=[['#f5b100','#ff7a3d','#f5b100'],['#2f6bff','#f5b100'],['#12a873']]
    for i,col in enumerate(cs):
        box(.7,.02,.07,'black',(-.85+i*.85,.04,.86),r=.008)
        for j,c in enumerate(col): 
            r=random.uniform(-.05,.05); box(.56,.02,.44,c,(-.85+i*.85,.03,.46-j*.52),(random.uniform(-.06,0),r,0),.006); box(.34,.008,.025,'black',(-.88+i*.85,.012,.52-j*.52),(0,r,0),.002); box(.24,.008,.025,'black',(-.93+i*.85,.012,.44-j*.52),(0,r,0),.002); ball(.04,'steel',(-.85+i*.85,.0,.62-j*.52))
@model
def target():
    g=grp((0,.1,.05)); cyl(1.18,.2,'graphite',(0,.03,0),F,.05,g,96)
    for i,(r,m) in enumerate(((1.08,'white'),(.86,'paint'),(.64,'white'),(.42,'paint'),(.2,'glow'))): cyl(r,.2,m,(0,-.0-i*.018,0),F,.008,g,96)
    d=grp((0,-.12,0),(.5,0,.42)); cyl(.02,.5,'steel',(0,0,0),F,0,d); 
    rod((0,-.0,0),(0,-.35,0),.016,'steel',d); rod((0,-.3,0),(0,-.85,0),.05,'brass',d); rod((0,-.8,0),(0,-1.2,0),.022,'black',d)
    for k in range(3): shape([(0,0),(.17,.05),(.17,.3),(0,.36)],.012,'paint',(0,-1.06,0),(0,k*2.09,0),.003,d); d.children[-1].rotation_euler=Euler((pi,k*2.09,0))
@model
def steps():
    for i in range(6):
        h=.2+i*.32; x=-1.2+i*.48; box(.47,1.1,h,'concrete',(x,0,-1.1+h/2),r=.012); box(.4,.03,.025,'glow',(x,-.52,-1.1+h-.05),r=.008); 
    box(.47,1.1,.03,'anod',(1.2,0,.72),r=.01); rod((1.2,.2,.7),(1.2,.2,1.5),.022,'steel'); shape([(0,0),(.52,-.13),(0,-.28)],.02,'paint',(1.22,.2,1.47),F,.004)
    for x,y,z in ((-1.2,-.48,-.86),(1.2,-.48,.76)): rod((x,y,z-.02),(x,y,z+.45),.018,'steel')
    rod((-1.2,-.48,-.43),(1.2,-.48,1.19),.024,'brass'); 
    for i in range(1,5): x=-1.2+i*.48; rod((x,-.48,-1.1+.2+i*.32),(x,-.48,-.43+i*.324),.012,'steel')
    ball(.11,'glow',(-.24,0,.17))
@model
def blocks():        # a compass: which way to go
    g=grp((0,0,-.05),(-.75,0,0)); cyl(1.16,.3,'brass',(0,0,0),F,.06,g,96); cyl(1.02,.32,'black',(0,-.02,0),F,.01,g,96); tor(1.08,.05,'brass',(0,-.17,0),F,g)
    for k in range(24): r=.92; a0=k*pi/12; box(.018,.01,.12 if k%6 else .2,'glowW' if k%6 else 'glow',(r*math.sin(a0),-.185,r*math.cos(a0)),(0,a0,0),.003,g)
    n=grp((0,-.24,0),(0,.62,0),g)
    for s,m in ((1,'paint'),(-1,'steel')): shape([(-.12,0),(.12,0),(0,s*.78)][::s],.04,m,(0,0,0),F,.008,n)
    cyl(.07,.1,'brass',(0,-.25,0),F,.02,g); ball(1.02,'glass',(0,-.2,0),g,(1,.14,1)); tor(.17,.045,'brass',(0,0,1.36),(0,0,0),g); g.children[-1].rotation_euler=F
def studio():
    S.render.engine='CYCLES'; C=S.cycles; C.samples=SPP; C.use_adaptive_sampling=True; C.adaptive_threshold=.03; C.use_denoising=True; C.max_bounces=9; C.transmission_bounces=8; C.glossy_bounces=4; C.diffuse_bounces=2; C.sample_clamp_indirect=6; C.caustics_reflective=C.caustics_refractive=False
    S.render.film_transparent=True; S.render.use_persistent_data=True; S.render.resolution_x=S.render.resolution_y=SZ; S.render.image_settings.file_format='PNG'; S.render.image_settings.color_mode='RGBA'; S.view_settings.view_transform='AgX'; S.view_settings.look='AgX - Punchy'; S.view_settings.exposure=.45
    w=D.worlds.new('w'); S.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.35,.42,.55,1); w.node_tree.nodes['Background'].inputs[1].default_value=.35
    def area(at,e,sz,col,szy=None):
        l=D.lights.new('a','AREA'); l.energy=e; l.color=col; l.size=sz
        if szy: l.shape='RECTANGLE'; l.size_y=szy
        o=D.objects.new('a',l); o.location=at; o.rotation_euler=(-Vector(at)).to_track_quat('-Z','Y').to_euler(); S.collection.objects.link(o)
    area((-3.6,-4.2,5),420,2.6,(1,.93,.85)); area((4.6,.8,2.4),420,.7,(1,.78,.6),4); area((-4.2,2.8,1.6),380,.8,(.62,.78,1),4); area((.5,-5.5,-.6),60,3,(1,1,1)); area((0,2.5,4.6),220,2.4,(1,.95,.9))
    bpy.ops.mesh.primitive_plane_add(size=30,location=(0,0,-1.32)); f=bpy.context.object; f.is_shadow_catcher=True
    c=D.cameras.new('c'); c.lens=88; o=D.objects.new('c',c); o.location=(0,-9.2,2.9); o.rotation_euler=(Vector((0,0,-.08))-o.location).to_track_quat('-Z','Y').to_euler(); S.collection.objects.link(o); S.camera=o
N=60     # views in a full turn; view 0 is the front, the same as the still
if __name__=='__main__':
    ids=IDS or list(MODELS); step=int(os.environ.get('STEP',1))     # STEP=15 gives four quick views of each object for a check
    for n in ids:
        t0=time.time(); build(n)
        for f in ([0] if MODE=='still' else range(0,N,step)):
            p=f'{OUT}/{n}-{f:02d}.png'
            if os.path.exists(p): continue
            ROOT.rotation_euler[2]=.38+2*pi*f/N
            S.render.filepath=p; bpy.ops.render.render(write_still=True)
        print('OBJ',n,round(time.time()-t0,1),flush=True)
