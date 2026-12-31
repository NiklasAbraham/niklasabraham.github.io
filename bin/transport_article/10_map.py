"""OSM main and branch lines of Germany -> assets/transport-article/10_net.json (speed class, electrified). ODbL."""
import json,math,sys
D=json.load(open('cache/rails/osm_rail.json'))['elements']
import collections
cnt=collections.Counter(); seg=collections.defaultdict(list); km=collections.Counter()
def dist(a,b):
    return math.hypot((a[0]-b[0])*111.32*math.cos(math.radians(a[1])),(a[1]-b[1])*110.57)
def sp(t):
    v=[]
    for k in('maxspeed','maxspeed:forward','maxspeed:backward'):
        try:v.append(int(t[k].split(';')[0]))
        except Exception:pass
    return max(v) if v else None
seen=set()
for w in D:
    if w['type']!='way':continue
    t=w['tags']; g=[(p['lon'],p['lat']) for p in w['geometry']]
    if t.get('gauge','1435').split(';')[0]!='1435':continue
    v=sp(t); e=1 if t.get('electrified')=='contact_line' else 0
    c=0 if v is None else 1 if v<=80 else 2 if v<=120 else 3 if v<=160 else 4 if v<=230 else 5
    L=sum(dist(a,b) for a,b in zip(g,g[1:])); km['all']+=L; km[('v',c)]+=L; km[('e',e)]+=L
    if t.get('voltage')=='15000':km['15kV']+=L
    if t.get('railway:lzb')=='yes':km['lzb']+=L
    if t.get('railway:etcs')not in(None,'no'):km['etcs']+=L
    # drop the parallel second track: skip segments whose rounded grid cell run is already drawn
    ref=t.get('ref','')
    seg[(c,e,ref)].append(g)
print(km)
def simp(P,tol):
    if len(P)<3:return P
    a,b=P[0],P[-1];cx=math.cos(math.radians(a[1]));dx=(b[0]-a[0])*cx;dy=b[1]-a[1];n=math.hypot(dx,dy) or 1e-12
    m,i=max((abs(((p[0]-a[0])*cx*dy-(p[1]-a[1])*dx)/n),i) for i,p in enumerate(P[1:-1],1))
    if n<1e-9: m,i=max((math.hypot((p[0]-a[0])*cx,p[1]-a[1]),i) for i,p in enumerate(P[1:-1],1))
    return simp(P[:i+1],tol)[:-1]+simp(P[i:],tol) if m>tol else [a,b]
sys.setrecursionlimit(9999)
out=[];used={}
for (c,e,ref),W in sorted(seg.items(),key=lambda x:-x[0][0]):
    # join ways end to end
    ends=collections.defaultdict(list)
    for i,g in enumerate(W):ends[g[0]].append(i);ends[g[-1]].append(i)
    free=set(range(len(W)))
    while free:
        i=free.pop();P=list(W[i])
        for side in(1,0):
            while True:
                q=P[-1] if side else P[0]
                n=[j for j in ends[q] if j in free]
                if not n:break
                j=n[0];free.discard(j);g=W[j]
                if side:P+= (g if g[0]==q else g[::-1])[1:]
                else:P=(g if g[-1]==q else g[::-1])[:-1]+P
        # split into runs of cells not yet covered (about 150 m) by another chain
        cid=len(out)+len(used);run=[]
        dens=[P[0]]
        for a,b in zip(P,P[1:]):
            n=max(1,int(dist(a,b)/.25))
            dens+=[(a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n) for k in range(1,n+1)]
        runs=[];mine=set()
        for p in dens:
            k=(round(p[0]*380),round(p[1]*600))
            hit=any((k[0]+x,k[1]+y) in used for x in(-1,0,1) for y in(-1,0,1))
            mine.add(k)
            if hit:
                if len(run)>0 and run:runs.append(run+[p])
                run=[]
            else:run.append(p)
        if len(run)>1:runs.append(run)
        for k in mine:used[k]=1
        for r in runs:
            if sum(dist(a,b) for a,b in zip(r,r[1:]))<0.5:continue
            r=simp(r,.0028);o=[];lx=ly=0
            for x,y in r:
                X,Y=round(x*1000),round(y*1000);o+=[X-lx,Y-ly];lx,ly=X,Y
            out.append([c,e,o])
rk=collections.Counter()
json.dump({'src':'OpenStreetMap contributors, ODbL, 31 Dec 2026','l':out},open('../../assets/transport-article/10_net.json','w'),separators=(',',':'))
import os;print(len(out),os.path.getsize('../../assets/transport-article/10_net.json'))
for c,e,o in out:
    x=y=0;pp=None
    for i in range(0,len(o),2):
        x+=o[i];y+=o[i+1];p=(x/1000,y/1000)
        if pp:d=dist(pp,p);rk['v',c]+=d;rk['e',e]+=d
        pp=p
print({str(k):round(v) for k,v in rk.items()})
