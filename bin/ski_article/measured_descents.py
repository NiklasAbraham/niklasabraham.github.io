#!/usr/bin/env python3
"""The greatest descent without a lift on mapped runs, per connected ski area -> ~/.cache/ski_article/measured/descents.pkl (13 s). Runs of measured_extract.py are joined where points lie within 20 m, only downhill moves along a run count (flat bits and small rises inside a run are kept);
the best pair of start and end is the one with the greatest difference in height, the way between them the shortest one. No walking and no lift in between."""
import pickle, collections as C, numpy as np
from pathlib import Path
O = Path.home() / ".cache/ski_article/measured"; R = pickle.load(open(O / "runs.pkl", "rb"))
import heapq
# greatest descent without a lift, following mapped runs downhill; run ends joined to any point of another run within ~20 m
D=[r for r in R if r["groom"]!="backcountry" and r["dif"]!="freeride" and "drop" in r and r["areas"]]
F=[]
from math import cos,radians
by=C.defaultdict(list)
for r in D: by[r["areas"][0]].append(r)
# merge areas sharing runs -> use areas lists union
par={}
def find(x):
  while par.setdefault(x,x)!=x: par[x]=par[par[x]]; x=par[x]
  return x
for r in D:
  for a in r["areas"][1:]: par[find(a)]=find(r["areas"][0])
G=C.defaultdict(list)
for r in D: G[find(r["areas"][0])].append(r)
out=[]
for k,S in G.items():
  if max(r["top"] for r in S)-min(r["bot"] for r in S)<900: continue
  node={};pts=[];edges=C.defaultdict(list); kx=111320*cos(radians(S[0]["lat"])); cell=C.defaultdict(list)
  def nid(p):
    x,y=p[0]*kx,p[1]*110950; c=(int(x//25),int(y//25))
    for i in(-1,0,1):
      for j in(-1,0,1):
        for m in cell[c[0]+i,c[1]+j]:
          if (pts[m][0]-x)**2+(pts[m][1]-y)**2<20**2: return m
    pts.append((x,y,p[2],p[0],p[1])); cell[c].append(len(pts)-1); return len(pts)-1
  for r in S:
    e=r["ends"]; ids=[nid(p) for p in e]
    dn=e[0,2]>=e[-1,2]
    for a,b in zip(ids,ids[1:]):
      if a==b: continue
      if not dn: a,b=b,a
      d=np.hypot(pts[a][0]-pts[b][0],pts[a][1]-pts[b][1]); edges[a].append((b,d,r))
  # best final altitude reachable; allow small uphill: do DFS relaxation from each start: reach[a]=min z reachable
  z=np.array([p[2] for p in pts]); low=z.copy(); arg=[-1]*len(pts)
  rev=C.defaultdict(list)
  for a,v in edges.items():
    for b,d,r in v: rev[b].append((a,d))
  # process by ascending z: dijkstra-like, lowest first
  h=[(z[i],i,i) for i in range(len(pts))]; heapq.heapify(h); done={}
  while h:
    lo,i,src=heapq.heappop(h)
    if i in done: continue
    done[i]=(lo,src)
    for a,d in rev[i]:
      if a not in done: heapq.heappush(h,(lo,a,src))
  best=max(range(len(pts)),key=lambda i:z[i]-done[i][0]); lo,src=done[best]
  # shortest path best->src
  dist={best:0};prev={};h=[(0,best)]
  while h:
    d,i=heapq.heappop(h)
    if i==src: break
    if d>dist[i]: continue
    for b,l,r in edges[i]:
      if d+l<dist.get(b,1e18): dist[b]=d+l; prev[b]=i; heapq.heappush(h,(d+l,b))
  path=[src]
  while path[-1]!=best: path.append(prev[path[-1]])
  path=path[::-1]
  nm=C.Counter(n for r in S for n in r["an"] if n).most_common(3)
  out.append(dict(names=nm,cc=S[0]["cc"],drop=z[best]-lo,top=z[best],bot=lo,km=dist[src]/1000,prof=[(0 if i==0 else 0,*pts[p][2:5]) for i,p in enumerate(path)]))
out.sort(key=lambda o:-o["drop"]); pickle.dump(out,open(O/"descents.pkl","wb"))
for o in out[:45]: print(round(o["drop"]),round(o["top"]),round(o["bot"]),f'{o["km"]:.1f} km',o["cc"],o["names"])
print(C.Counter(o["cc"] for o in out if o["drop"]>=1500))
