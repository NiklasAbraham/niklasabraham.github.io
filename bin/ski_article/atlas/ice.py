# The ray marcher behind the atlas of crystals: used by atlas.py, which holds the scenes; not run by itself
# Needs numba, scipy and Pillow (~/.cache/ski_article/venv/bin/python). Maps are read from ~/.cache/ski_article/crystal or $SKI_ATLAS, written there by maps.mjs
# Drawing ice: signed distance fields, marched in numba. One light, one ramp, thin navy lines where depth or direction breaks.
import numpy as np, math
from numba import njit, prange
from scipy import ndimage as nd
import os; from pathlib import Path
H=Path(os.environ.get('SKI_ATLAS') or Path.home()/'.cache/ski_article/crystal'); R0=260; NN=2*R0+1; M=700  # map raster
def load_map(k):
    a=np.fromfile(H/f'map_{k}.bin',np.float32).reshape(NN,NN)
    y,x=np.mgrid[0:M,0:M]; x=(x-(M-1)/2)/((M-1)/2)*R0*.9; y=(y-(M-1)/2)/((M-1)/2)*R0*.9; j=y/.8660254; i=x-j/2
    m=nd.map_coordinates((a>0)*1.,[i+R0,j+R0],order=1); z=nd.map_coordinates(a,[i+R0,j+R0],order=1)
    m=nd.gaussian_filter(m,.8); ins=m>.5; d=(nd.distance_transform_edt(~ins)-nd.distance_transform_edt(ins))
    zz=np.where(ins,z,0); w=nd.gaussian_filter(ins*1.,1.2); zz=nd.gaussian_filter(zz,1.2)/np.maximum(w,.05)
    return nd.gaussian_filter(d,.7).astype(np.float32)*2/M*1.0, zz.astype(np.float32)
@njit(cache=True,fastmath=True)
def bil(a,x,y):
    n=a.shape[0]; u=(x*.5+.5)*(n-1); v=(y*.5+.5)*(n-1)
    u=min(max(u,0.),n-1.001); v=min(max(v,0.),n-1.001); i=int(v); j=int(u); f=v-i; g=u-j
    return (a[i,j]*(1-g)+a[i,j+1]*g)*(1-f)+(a[i+1,j]*(1-g)+a[i+1,j+1]*g)*f
@njit(cache=True,fastmath=True)
def hexd(x,y,tri):
    # distance measure to the six faces; tri>0 pulls three of them in
    a=abs(y); b=abs(.8660254*x+.5*y); c=abs(.8660254*x-.5*y)
    if tri==0: return max(a,b,c)
    q0=y if y>0 else -y+tri; q1=(.8660254*x-.5*y); q1=q1 if q1>0 else -q1+tri; q2=(-.8660254*x-.5*y); q2=q2 if q2>0 else -q2+tri
    return max(q0,q1,q2)
@njit(cache=True,fastmath=True)
def prim(t,p,x,y,z,D,Z):
    if t==1:  # hexagonal frustum r0 (z=-h) .. r1 (z=+h), p: r0 r1 h round tri steps amp
        h=p[2]; u=(z+h)/(2*h); u=min(1.,max(0.,u))
        r=p[0]+(p[1]-p[0])*u
        if p[5]>0: q=u*p[5]; r+=p[6]*((q-math.floor(q))-.5)
        q=hexd(x,y,p[4])-r+p[3]; w=abs(z)-h+p[3]
        s=1./math.sqrt(1+((p[1]-p[0])/(2*h))**2); q*=s
        o=math.sqrt(max(q,0.)**2+max(w,0.)**2)
        return min(max(q,w),0.)+o-p[3]
    if t==2:  # ellipsoid rx ry rz, p3 bump, p4 freq
        l=math.sqrt((x/p[0])**2+(y/p[1])**2+(z/p[2])**2); m=min(p[0],p[1],p[2])
        d=(l-1)*m
        if p[3]>0 and d<.2: d+=p[3]*math.sin(x*p[4]+1.3)*math.sin(y*p[4]+.7)*math.sin(z*p[4]+2.1)
        return d
    if t==3:  # rounded cone along z, half length h=p2, radii p0,p1
        u=min(1.,max(0.,(z+p[2])/(2*p[2]))); r=p[0]+(p[1]-p[0])*u; w=max(abs(z)-p[2],0.)
        return math.sqrt(x*x+y*y+w*w)-r
    if t==4:  # plate from the growth model: p0 map, p1 scale, p2 base thickness, p3 relief, p4 which arms (0 all, 1 half, 2 other half), p5 dish
        s=p[1]; k=int(p[0]); u=x/s; v=y/s; q=abs(u)
        if abs(v)>q: q=abs(v)
        if q>.98: d=.02*s+(q-.98)*s
        else: d=bil(D[k],u,v)*s
        if p[4]==3: d=max(d,(.10-u)*s*.9,(abs(v)-.42*u-.02)*s*.9)
        elif p[4]>0:
            a=math.atan2(v,u); e=math.cos(3*a+(0. if p[4]==1 else math.pi)); rr=math.sqrt(u*u+v*v); d=max(d,(-e*rr*.33-.0+.03)*s) if rr>.06 else d
        z-=p[5]*(u*u+v*v)*s
        if d>.04*s: 
            w=abs(z)-p[2]; return math.sqrt(d*d+max(w,0.)**2)
        th=p[2]+p[3]*min(1.6,max(0.,bil(Z[k],min(.99,max(-.99,u)),min(.99,max(-.99,v))))-.6)
        w=abs(z)-max(th,p[2]*.4)
        return min(max(d,w),0.)+math.sqrt(max(d,0.)**2+max(w,0.)**2)
    if t==5:  # wedge blade along z: half width p0 (foot) .. p1 (top), half length p2, thickness p3, ribs p4
        u=min(1.,max(0.,(z+p[2])/(2*p[2]))); q=u*p[4]; q-=math.floor(q); ww=p[0]+(p[1]-p[0])*u+.018*(q-.5); th=p[3]*(.55+.6*u)*(1+.55*(abs(q-.5)-.25))
        a=abs(x)-ww; b=abs(y)-th; c=abs(z)-p[2]+.32*max(0.,abs(x)-.45*ww)*(1 if z>0 else 0)
        return (min(max(a,b,c),0.)+math.sqrt(max(a,0.)**2+max(b,0.)**2+max(c,0.)**2))*.8
    return 1e3
@njit(cache=True,fastmath=True)
def scene(x,y,z,T,Q,C,A,OP,KK,BR,D,Z):
    f=1e3
    for n in range(T.shape[0]):
        dx=x-C[n,0]; dy=y-C[n,1]; dz=z-C[n,2]
        if BR[n]>0:
            g=math.sqrt(dx*dx+dy*dy+dz*dz)-BR[n]
            if OP[n]==0 and g>.12:
                if g<f: f=min(f,g)
                continue
            if OP[n]==1 and g>.05: continue
        a=Q[n]; u=a[0,0]*dx+a[1,0]*dy+a[2,0]*dz; v=a[0,1]*dx+a[1,1]*dy+a[2,1]*dz; w=a[0,2]*dx+a[1,2]*dy+a[2,2]*dz
        d=prim(T[n],A[n],u,v,w,D,Z)
        if OP[n]==0:
            k=KK[n]
            if k>0:
                e=max(k-abs(f-d),0.)/k; f=min(f,d)-e*e*k*.25
            else: f=min(f,d)
        else: f=max(f,-d)
    return f
@njit(cache=True,fastmath=True,parallel=False)
def march(N,cam,size,T,Q,C,A,OP,KK,BR,D,Z,floor):
    dep=np.full((N,N),1e3); nor=np.zeros((N,N,3)); ao=np.ones((N,N)); shd=np.zeros((N,N)); thick=np.zeros((N,N))
    r=cam[0]; u=cam[1]; v=cam[2]  # right, up, towards the viewer
    for i in range(N):
        for j in range(N):
            a=(j+.5-N/2)/(N/2)*size; b=-(i+.5-N/2)/(N/2)*size; t=0.; hit=False
            ox=r[0]*a+u[0]*b+v[0]*3; oy=r[1]*a+u[1]*b+v[1]*3; oz=r[2]*a+u[2]*b+v[2]*3
            for s in range(260):
                d=scene(ox-v[0]*t,oy-v[1]*t,oz-v[2]*t,T,Q,C,A,OP,KK,BR,D,Z)
                if d<.0012: hit=True; break
                t+=max(d*.72,.0008)
                if t>6: break
            if hit:
                x=ox-v[0]*t; y=oy-v[1]*t; z=oz-v[2]*t; dep[i,j]=t; h=.004
                q=(scene(x+h,y,z,T,Q,C,A,OP,KK,BR,D,Z)-scene(x-h,y,z,T,Q,C,A,OP,KK,BR,D,Z),scene(x,y+h,z,T,Q,C,A,OP,KK,BR,D,Z)-scene(x,y-h,z,T,Q,C,A,OP,KK,BR,D,Z),scene(x,y,z+h,T,Q,C,A,OP,KK,BR,D,Z)-scene(x,y,z-h,T,Q,C,A,OP,KK,BR,D,Z))
                l=math.sqrt(q[0]**2+q[1]**2+q[2]**2)+1e-9; nx=q[0]/l; ny=q[1]/l; nz=q[2]/l; nor[i,j,0]=nx; nor[i,j,1]=ny; nor[i,j,2]=nz; o=0.
                for s in range(1,6): e=.03*s*s**.4; o+=max(0.,e-scene(x+nx*e,y+ny*e,z+nz*e,T,Q,C,A,OP,KK,BR,D,Z))/e*(.55**s)
                ao[i,j]=max(0.,1-1.15*o)
                g=.02
                for s in range(14):
                    if scene(x-v[0]*g,y-v[1]*g,z-v[2]*g,T,Q,C,A,OP,KK,BR,D,Z)<0: thick[i,j]+=.03
                    g+=.03
            if floor>-50 and v[2]>.05:
                tt=(oz-floor)/v[2]; x=ox-v[0]*tt; y=oy-v[1]*tt
                if tt<dep[i,j]: 
                    s_=0.
                    for s in range(1,7): e=.07*s; s_+=max(0.,e-scene(x-.25*e,y+.12*e,floor+e,T,Q,C,A,OP,KK,BR,D,Z))/e*(.7**s)
                    shd[i,j]=s_
    return dep,nor,ao,shd,thick
def rot(ax,ay,az):
    a,b,c=np.radians([ax,ay,az]); X=np.array([[1,0,0],[0,math.cos(a),-math.sin(a)],[0,math.sin(a),math.cos(a)]]); Y=np.array([[math.cos(b),0,math.sin(b)],[0,1,0],[-math.sin(b),0,math.cos(b)]]); Zz=np.array([[math.cos(c),-math.sin(c),0],[math.sin(c),math.cos(c),0],[0,0,1]]); return Zz@Y@X
def along(d,spin=0):
    d=np.asarray(d,float); d/=np.linalg.norm(d); h=np.array([0,0,1.]) if abs(d[2])<.9 else np.array([1.,0,0]); u=np.cross(h,d); u/=np.linalg.norm(u); w=np.cross(d,u); return np.stack([u,w,d],1)@rot(0,0,spin)
class S:
    def __init__(s): s.p=[]
    def add(s,t,a,at=(0,0,0),q=None,op=0,k=0.,br=0.): s.p.append((t,np.eye(3) if q is None else q,at,list(a)+[0]*(8-len(a)),op,k,br)); return s
    def hexa(s,r0,r1,h,at=(0,0,0),q=None,rd=.012,tri=0,steps=0,amp=0,**k): return s.add(1,[r0,r1,h,rd,tri,steps,amp],at,q,**k)
    def ball(s,r,at,bump=0,fr=10,sq=(1,1,1),q=None,k=0.): return s.add(2,[r*sq[0],r*sq[1],r*sq[2],bump,fr],at,q,k=k,br=r*max(sq)+bump)
    def rod(s,a,b,r0,r1=None,k=0.):
        a,b=np.array(a,float),np.array(b,float); l=np.linalg.norm(b-a); return s.add(3,[r0,r0 if r1 is None else r1,l/2],(a+b)/2,along(b-a),k=k,br=l/2+max(r0,r1 or 0))
    def plate(s,m,sc,th,rel,at=(0,0,0),q=None,arms=0,dish=0,**k): return s.add(4,[m,sc,th,rel,arms,dish],at,q,**k)
RAMP=np.array([[70,86,122],[120,136,168],[165,178,202],[204,213,227],[232,237,244],[252,253,255]],float)
def render(sc,maps=(),az=-90,el=50,size=1.12,N=640,ss=2,floor=None,light=(-.55,.45,.95),roll=0,lines=1.):
    P=sc.p; T=np.array([p[0] for p in P]); Q=np.array([p[1] for p in P],float); C=np.array([p[2] for p in P],float); A=np.array([p[3] for p in P],float); OP=np.array([p[4] for p in P]); K=np.array([p[5] for p in P],float); B=np.array([p[6] for p in P],float)
    dz=[load_map(m) for m in maps] or [(np.ones((2,2),np.float32),np.ones((2,2),np.float32))]; D=np.stack([d for d,_ in dz]); Z=np.stack([z for _,z in dz])
    a,e=np.radians([az,el]); v=np.array([math.cos(a)*math.cos(e),math.sin(a)*math.cos(e),math.sin(e)]); r=np.array([-math.sin(a),math.cos(a),0]); u=np.cross(v,r)
    n=N*ss; dep,nor,ao,shd,th=march(n,np.stack([r,u,v]),size,T,Q,C,A,OP,K,B,D,Z,-99. if floor is None else floor)
    L=r*light[0]+u*light[1]+v*light[2]*.75+np.array([0,0,.35]); L/=np.linalg.norm(L); lam=np.clip((nor@L),-1,1); hit=dep<100
    hv=L+v; hv/=np.linalg.norm(hv); spec=np.clip(nor@hv,0,1)**60
    s=.30+.62*np.clip(lam,0,1)-.10*np.clip(-lam,0,1); s=s*(.42+.58*ao)+.10*spec-.10*np.clip(th/.42,0,1)*.6
    s=np.clip(s,0,1); x=s*5; i=np.minimum(x.astype(int),4); f=(x-i)[...,None]; col=RAMP[i]*(1-f)+RAMP[i+1]*f
    # lines: jumps of depth (strong) and of direction (fine)
    px=2*size/n; q=max(1,round(ss*.8)); dd=np.minimum(dep,9.); J=np.zeros((n,n)); E=np.zeros((n,n))
    for ax in (0,1):
        for sg in (q,-q):
            o=np.roll(dd,sg,ax); J=np.maximum(J,(np.abs(o-dd)>.035+px*8)&(dd<o)); 
        a_=np.roll(nor,q,ax); b_=np.roll(nor,-q,ax); hh=np.roll(hit,q,ax)&np.roll(hit,-q,ax); E=np.maximum(E,np.where(hh,np.clip((1-(a_*b_).sum(-1)-.10)/.5,0,1),0))
    ink=np.array([22,36,72.]); E=nd.gaussian_filter(E,.6)*hit
    w=np.where(hit,1.,0.); bg=np.array([255,255,255.])[None,None]-np.clip(nd.gaussian_filter(shd,ss*3.),0,1.2)[...,None]*np.array([62,54,38.])
    im=np.where(hit[...,None],col,bg); im=im*(1-.42*lines*E[...,None])+ink*.42*lines*E[...,None]; j=J*.85; im=im*(1-j[...,None])+ink*j[...,None]
    im=im.reshape(N,ss,N,ss,3).mean((1,3)); return np.clip(im,0,255).astype(np.uint8)
