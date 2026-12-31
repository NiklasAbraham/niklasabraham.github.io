# Draws the kinds of crystals, one PNG each: `~/.cache/ski_article/venv/bin/python atlas.py 1040 [folder] [name,name]`, after maps.mjs
# The folder is `final` in the cache folder of ice.py unless given. Then pack.py
import sys,time; from ice import *; from PIL import Image
rnd=np.random.default_rng(7)
X=(1,0,0)
def tilt(d,sp=0): return along(d,sp)
K={}
def kind(f): K[f.__name__[2:]]=f; return f
PL=dict(el=58,az=-90)
CO=dict(el=24,az=-90)
D1=(.82,.42,.40)  # long crystals lie obliquely, one end towards the viewer
D1=(.80,-.45,.40)
def plates(m,**k): return lambda: (S().plate(0,1.08,.02,.03,**k),[m],PL)
for n,m in dict(plate='plate',sector='sector',broad='broad',simplestar='dendrite',dendrite='fern',fern='star',ends='ends',ext='ext',ornate='orn',split='star2').items(): K[n]=plates(m)
K['plate']=lambda:(S().plate(0,1.9,.05,.03),['plate'],PL)
@kind
def k_twelve(): return S().plate(0,1.08,.018,.026).plate(1,1.02,.018,.026,at=(0,0,-.085),q=rot(0,0,30)).hexa(.10,.10,.05,at=(0,0,-.045)),['ends','star2'],PL
@kind
def k_double(): return S().plate(0,1.0,.018,.03,at=(0,0,.09)).plate(1,1.35,.03,.02,at=(0,0,-.11)).hexa(.13,.13,.12,at=(0,0,-.01)),['orn','plate'],dict(el=42,az=-90)
@kind
def k_split(): return S().plate(0,1.08,.018,.03,at=(0,0,.05),arms=1).plate(0,1.08,.018,.03,at=(0,0,-.07),arms=2).hexa(.11,.11,.07),['ends'],dict(el=46,az=-90)
@kind
def k_triangle(): return S().hexa(.86,.86,.05,tri=.36,at=(0,0,0),rd=.012).hexa(.62,.62,.016,tri=.27,at=(0,0,.055),rd=.006).hexa(.34,.34,.014,tri=.15,at=(0,0,.075),rd=.006),[],PL
def col(s,L,r,d,at=(0,0,0),hollow=0,sp=10,br=0):
    q=tilt(d,sp); d=np.array(d,float)/np.linalg.norm(d); s.hexa(r,r,L,at=at,q=q)
    if hollow:
        for e in (1,-1): c=np.array(at)+d*e*(L-hollow/2+.01); s.hexa(r*.12 if e>0 else r*.78,r*.78 if e>0 else r*.12,hollow/2+.01,at=tuple(c),q=q,op=1,rd=.004)
    return s
@kind
def k_column(): return col(S(),.72,.30,D1),[],CO
@kind
def k_hollow(): return col(S(),.72,.32,D1,hollow=.55),[],CO
@kind
def k_needle(): return col(S(),1.02,.055,D1),[],CO
@kind
def k_needles():
    s=S()
    for y,o,r in ((0,0,.05),(.10,.12,.042),(-.09,-.1,.045),(.045,-.16,.036),(-.03,.17,.034)): 
        d=np.array(D1)/np.linalg.norm(D1); p=np.cross(d,[0,0,1]); p/=np.linalg.norm(p); u=np.cross(p,d); c=d*o+p*y+u*(.05*((y*70)%2-1)); s.hexa(r,r*.7,.78,at=tuple(c),q=tilt(d,10),rd=.01,k=.03)
    return s,[],CO
@kind
def k_sheath():
    s=S(); d=np.array(D1)/np.linalg.norm(D1); q=tilt(D1,10); s.hexa(.15,.15,.98,q=q)
    for e in (1,-1): s.hexa(.02 if e>0 else .125,.125 if e>0 else .02,.42,at=tuple(d*e*.57),q=q,op=1,rd=.004)
    return s,[],CO
@kind
def k_cross():
    s=S(); 
    for d,L,r in (((.8,-.45,.3),.95,.055),((-.7,-.35,.55),.8,.05),((.15,-.55,.8),.62,.05)): col(s,L,r,d)
    return s,[],CO
CAPD=(.78,-.55,.30)
@kind
def k_capped():
    s=S(); d=np.array(CAPD)/np.linalg.norm(CAPD); col(s,.50,.17,CAPD)
    for e in (1,-1): s.plate(0,1.05 if e>0 else 1.0,.035,.02,at=tuple(d*e*.52),q=tilt(d*e,10))
    return s,['plate2'],CO
@kind
def k_cappedstar():
    s=S(); d=np.array(CAPD)/np.linalg.norm(CAPD); col(s,.40,.10,CAPD)
    for e in (1,-1): s.plate(0,.80,.022,.02,at=tuple(d*e*.42),q=tilt(d*e,10))
    return s,['star2'],CO
@kind
def k_multicap():
    s=S(); d=np.array(CAPD)/np.linalg.norm(CAPD); col(s,.80,.10,CAPD)
    for e,r in ((.82,.42),(.5,.24),(.28,.3),(-.05,.2),(-.42,.33),(-.82,.46)): s.hexa(r,r,.028,at=tuple(d*e),q=tilt(d,10),rd=.008)
    return s,[],CO
def bullet(s,d,L=.62,r=.15,hollow=.3,start=.05):
    d=np.array(d,float); d/=np.linalg.norm(d); q=tilt(d,10); t=.26*L; s.hexa(.012,r,t/2,at=tuple(d*(start+t/2)),q=q,rd=.004); s.hexa(r,r,(L-t)/2+.004,at=tuple(d*(start+t+(L-t)/2)),q=q)
    if hollow: s.hexa(.02,r*.75,hollow/2+.01,at=tuple(d*(start+L-hollow/2+.015)),q=q,op=1,rd=.004)
@kind
def k_bullet():
    s=S(); q=tilt(D1,10); d=np.array(D1)/np.linalg.norm(D1); bullet(s,D1,1.55,.27,.55,-.8); return s,[],CO
@kind
def k_rosette():
    s=S()
    for d,L in (((1,-.35,.12),.9),((-.9,-.45,.2),.86),((.2,-.62,.9),.86),((-.25,.6,.75),.8),((.35,-.75,-.75),.78),((-.45,.2,-.9),.8),((.75,.7,.25),.75)): bullet(s,d,L,.145,.34)
    s.ball(.13,(0,0,0))
    return s,[],CO
@kind
def k_cup():
    s=S(); d=(.25,-.42,.9); q=tilt(d,10); s.hexa(.20,.62,.46,q=q); s.hexa(.07,.54,.45,at=tuple(np.array(d)/np.linalg.norm(d)*.06),q=q,op=1,rd=.004); return s,[],dict(el=30,az=-90)
@kind
def k_scroll():
    s=S(); q=tilt(D1,10); d=np.array(D1)/np.linalg.norm(D1); s.hexa(.34,.34,.66,q=q); s.hexa(.26,.26,.60,at=tuple(d*.12),q=q,op=1,rd=.004); s.hexa(.17,.17,.56,at=tuple(d*.05),q=q); s.hexa(.10,.10,.5,at=tuple(d*.2),q=q,op=1,rd=.004); u=q[:,0]; s.hexa(.12,.12,.7,at=tuple(d*.12+q[:,0]*.33+q[:,1]*.10),q=q,op=1,rd=.004); return s,[],CO
@kind
def k_radiating():
    s=S(); 
    for ax,az_,sc in ((62,0,.95),(62,60,.9),(62,120,.95),(12,0,.92)): s.plate(0,sc,.016,.022,q=rot(ax,0,az_))
    return s,['star2'],dict(el=38,az=-78)
@kind
def k_side():
    s=S()
    for a,t,sc,c in ((68,10,.62,(-.3,0,.12)),(56,75,.55,(.32,-.1,.1)),(75,130,.6,(.02,.2,.2)),(28,20,.56,(.1,-.18,-.24)),(60,205,.5,(-.42,-.22,-.16))): s.plate(0,sc*1.12,.022,.014,at=c,q=rot(a,0,t))
    return s,['plate2'],dict(el=34,az=-80)
def rime(s,maps,n,sc,r=(.018,.036),top=.05,both=True,seed=3):
    g=np.random.default_rng(seed); d,_=load_map(maps[0]); k=0
    while k<n:
        x,y=g.uniform(-1,1,2)
        if bil(d,x,y)>-.008: continue
        q=g.uniform(*r); s.ball(q,(x*sc,y*sc,top*(.7+.5*g.random())),k=.012); k+=1
    return s
@kind
def k_rimed(): return rime(S().plate(0,1.08,.02,.03),['ends'],330,1.08),['ends'],PL
def cluster(s,f,n,r,seed,k=.02):
    g=np.random.default_rng(seed)
    for _ in range(n):
        v=g.normal(size=3); v/=np.linalg.norm(v); c=f(v)*(.90+.14*g.random()); s.ball(g.uniform(*r),tuple(c),k=k)
    return s
@kind
def k_denserime(): 
    s=S().plate(0,1.05,.05,.05); g=np.random.default_rng(5); 
    rime(s,['broad'],420,1.05,(.03,.065),.09,seed=5); rime(s,['broad'],160,.8,(.05,.08),.16,seed=6); return s,['broad'],PL
@kind
def k_graupel():
    s=S().ball(.58,(0,0,0),.05,6,(1,1,.92)); cluster(s,lambda v:v*np.array([.60,.60,.55]),420,(.05,.10),4); return s,[],dict(el=28,az=-90)
@kind
def k_cone():
    s=S().add(3,[.56,.10,.42],(0,0,.05),k=.05); g=np.random.default_rng(9)
    for i in range(560):
        if i<240:
            v=g.normal(size=3); v/=np.linalg.norm(v); v[2]=-abs(v[2]); c=np.array([0,0,-.37])+v*.575
        else:
            u=g.random()**.9; a=g.uniform(0,2*np.pi); r=.58*(1-u)+.12*u; c=(r*math.cos(a),r*math.sin(a),-.37+.88*u)
        s.ball(g.uniform(.045,.095),tuple(c),k=.02)
    return s,[],dict(el=16,az=-90)
@kind
def k_pellet(): return S().ball(.62,(0,0,0),.018,5,(1,1,.96)).add(2,[.12,.12,.2,0,1],(.34,-.38,.44),op=1).rod((.42,-.1,.4),(.62,-.16,.62),.12,.03,k=.12).ball(.16,(-.5,-.2,.35),k=.1),[],dict(el=24,az=-90)
@kind
def k_flake():
    s=S(); g=np.random.default_rng(12)
    for i in range(24):
        v=np.clip(g.normal(size=3),-1.3,1.3)*np.array([.36,.30,.30]); s.plate(i%4,g.uniform(.34,.5),.012,.014,at=tuple(v),q=rot(g.uniform(-60,60),g.uniform(-50,50),g.uniform(0,60)),br=.55)
    return s,['ends','star2','fern','broad'],dict(el=26,az=-90)
@kind
def k_fragments():
    s=S(); g=np.random.default_rng(3)
    for i,(x,y,t,m,sc,ar) in enumerate(((-.52,.42,20,0,.95,3),(.45,.50,200,1,.95,3),(-.50,-.42,150,1,.9,3),(.55,-.35,-35,0,.9,3),(.0,.02,80,2,.8,3),(-.02,-.72,5,2,.72,3),(.02,.78,170,3,.7,3))):
        q=rot(g.uniform(-14,14),g.uniform(-14,14),t); s.plate(m,sc,.022,.03,at=tuple(np.array([x,y,0])-q@np.array([.52*sc,0,0])),q=q,arms=ar)
    return s,['ends','star2','fern','plate2'],PL
@kind
def k_rounded():
    s=S(); g=np.random.default_rng(21)
    for i,(x,y,z,r) in enumerate([(-.46,.06,0,.29),(.02,-.24,-.02,.33),(.45,.12,.02,.31),(-.02,.36,.04,.27),(-.46,-.46,-.04,.22),(.50,-.44,-.05,.20),(.02,.06,.40,.25)]): s.ball(r,(x,y,z),.012,7,tuple(g.uniform(.86,1.1,3)),rot(*g.uniform(0,90,3)),k=.05)
    return s,[],dict(el=32,az=-90)
@kind
def k_sintered():
    s=S(); P=[(-.72,.05,-.1,.22),(-.36,-.12,.12,.24),(.02,.05,.0,.25),(.36,-.14,.16,.22),(.70,.06,.0,.23),(.05,-.05,.46,.21),(-.32,.18,-.36,.23),(.36,.2,-.36,.24),(0.02,-.2,-.50,.2)]
    for i,(x,y,z,r) in enumerate(P): s.ball(r,(x,y,z),.006,6,k=.17)
    for a,b in ((0,1),(1,2),(2,3),(3,4),(1,5),(3,5),(0,6),(2,6),(2,7),(4,7),(6,8),(7,8)): s.rod(P[a][:3],P[b][:3],.085,k=.13)
    return s,[],dict(el=22,az=-90)
@kind
def k_faceted():
    s=S(); g=np.random.default_rng(8)
    for x,y,z,r,h in ((-.44,-.1,0,.32,.22),(.16,-.30,-.04,.30,.26),(.50,.18,.05,.30,.17),(-.05,.34,.06,.32,.2),(.02,.0,.42,.25,.2),(-.55,.42,-.02,.2,.18)): s.hexa(r,r*.86,h,at=(x,y,z),q=rot(*g.uniform(-38,38,2),g.uniform(0,60)),rd=.03,steps=3,amp=.02,k=.015)
    return s,[],dict(el=34,az=-90)
@kind
def k_depthhoar():
    s=S(); d=(.20,-.60,.66); u=np.array(d)/np.linalg.norm(d); q=tilt(d,12); s.hexa(.20,.74,.56,q=q,steps=9,amp=.045,rd=.01); s.hexa(.06,.66,.54,at=tuple(u*.09),q=q,op=1,rd=.004,steps=9,amp=.05); return s,[],dict(el=22,az=-90)
@kind
def k_dhchain():
    s=S()
    for i,(z,r,x,a) in enumerate(((.62,.17,-.05,4),(.30,.27,.0,-6),(-.12,.38,.04,5))): 
        q=rot(180+a,a,10+i*9); c=(x,0,z); s.hexa(r*.30,r,r*.72,at=c,q=q,steps=6,amp=.028,rd=.008); s.hexa(r*.12,r*.88,r*.70,at=(x,0,z-.055),q=q,op=1,rd=.004,steps=6,amp=.03)
    for x,y,r,a in ((.52,.12,.24,-8),(-.52,.1,.27,9)): 
        q=rot(180+a,a,25); s.hexa(r*.3,r,r*.8,at=(x,y,-.34),q=q,steps=5,amp=.028,rd=.008); s.hexa(r*.1,r*.87,r*.78,at=(x,y,-.39),q=q,op=1,rd=.004)
    return s,[],dict(el=-16,az=-90,light=(-.5,.1,1.1))
@kind
def k_surfacehoar():
    s=S(); g=np.random.default_rng(4); s.ball(.9,(0,.15,-1.45),.02,8,(1.2,1,.8))
    for x,y,h_,a,tw in ((-.52,.1,.62,-16,8),(-.2,-.08,.98,-5,-14),(.16,.05,1.12,4,10),(.50,-.02,.80,15,-8),(.0,-.32,.52,2,30),(.76,.2,.5,24,0),(-.82,.2,.42,-26,0)):
        q=rot(0,a,0)@rot(90+tw*.4,0,0)@rot(0,0,90); b=np.array([x*.8,y,-.72]); up=q[:,0]
        # a wedge-shaped plate, narrow foot, striated
        F=np.stack([q[:,1],q[:,2],q[:,0]],1)
        s.add(5,[.05*h_,.36*h_,h_/2,.016,8],tuple(b+up*h_/2),F)
    return s,[],dict(el=14,az=-90)
@kind
def k_melt():
    s=S(); g=np.random.default_rng(17); P=[(-.42,-.02,-.12,.30),(.10,-.22,-.16,.33),(.52,.12,-.1,.27),(-.12,.30,-.08,.31),(-.14,-.02,.30,.28),(.32,.06,.30,.26),(-.62,.32,-.18,.2),(.10,.0,.62,.2),(.55,-.32,-.2,.18)]
    for x,y,z,r in P: s.ball(r,(x,y,z),0,1,k=.11)
    return s,[],dict(el=26,az=-90)
@kind
def k_crust():
    s=S(); g=np.random.default_rng(31)
    for i in range(-2,3):
        for j in range(-2,3):
            x=i*.27+(j%2)*.13+g.uniform(-.04,.04); y=j*.25+g.uniform(-.04,.04); s.ball(g.uniform(.15,.19),(x,y,g.uniform(-.03,.03)),k=.13)
            if g.random()<.7: s.ball(g.uniform(.12,.17),(x+.1,y,-.24+g.uniform(-.03,.03)),k=.12)
    return s,[],dict(el=34,az=-90)
@kind
def k_drop(): return S().ball(.6,(0,0,0)),[],dict(el=24,az=-90)
if __name__=='__main__':
    N=int(sys.argv[1]); out=Path(sys.argv[2]) if len(sys.argv)>2 else H/'final'; out.mkdir(parents=True,exist_ok=True); want=sys.argv[3].split(',') if len(sys.argv)>3 else list(K)
    for k in want:
        t=time.time(); sc,mp,cam=K[k](); cam=dict(cam); im=render(sc,mp,N=N,size=1.14,**cam); Image.fromarray(im).save(out/f'{k}.png'); print(k,round(time.time()-t,1),flush=True)
