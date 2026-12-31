"""Layout of the whole graph for graph.js: nested circle packing (sector > group > subsidiary > plant) and the place on the map.
usage: python3 05_layout.py [--csv DIR]   reads assets/industry-article/graph.json (or the CSVs), writes layout.json (drawing) and graph_detail.json (facts for the panel)."""
import json,csv,glob,sys,math,os,re
import numpy as np
from collections import defaultdict,Counter
A='../../assets/industry-article/'
def load():
  if '--csv' in sys.argv:
    d=sys.argv[sys.argv.index('--csv')+1]; N=[];E=[]
    for f in sorted(glob.glob(d+'/*_nodes.csv')): N+=list(csv.DictReader(open(f)))
    for f in sorted(glob.glob(d+'/*_edges.csv')): E+=list(csv.DictReader(open(f)))
    return N,E
  g=json.load(open(A+'graph.json'))
  if os.path.exists(A+'graph-rest.json'):
    q=json.load(open(A+'graph-rest.json')); g['nodes']+=q['nodes']; g['edges']+=q['edges']
  def rows(x,cols):
    if isinstance(x,dict):  # columns
      k=list(x); return [dict(zip(k,r)) for r in zip(*x.values())]
    if x and isinstance(x[0],list): return [dict(zip(cols,r)) for r in x]
    return x
  return rows(g['nodes'],g.get('node_cols') or g.get('nodes_cols')),rows(g['edges'],g.get('edge_cols') or g.get('edges_cols'))
def num(v):
  try:
    v=float(v); return None if v!=v else (int(v) if v==int(v) else round(v,3))
  except (TypeError,ValueError): return None
N,E=load(); by={}
for n in N:
  n={k:(v if v not in ('',None) else None) for k,v in n.items()}
  if n.get('id') and n['id'] not in by: by[n['id']]=n
E=[e for e in E if e['source'] in by and e['target'] in by and e['source']!=e['target']]
# links that are out of date in the open data (sold long ago): not drawn, reported to part a
OLD={('org:brenntag','org:stinnes')}
print('left out as out of date:',[(e['source'],e['target']) for e in E if (e['source'],e['target']) in OLD]); E=[e for e in E if (e['source'],e['target']) not in OLD]
ids=list(by); ORG=('group','company'); OWN=lambda t:t.startswith('owner_')
secname={i[7:]:by[i]['name'] for i in ids if by[i]['type']=='sector'}
def secof(n):
  s=n.get('sector')
  if not s: return None
  s=re.split(r'[;|,]',s)[0].strip().removeprefix('sector:')
  return s or None
par={}
def up(a,b):
  if a==b or a in par or by[a]['type'] in('state','sector','region') or by[b]['type'] in('state','sector','region'): return
  c=b
  while c in par:
    c=par[c]
    if c==a: return
  par[a]=b
for e in E:
  if e['type'] in('subsidiary_of','site_of'): up(e['source'],e['target'])
for e in E:
  if e['type']=='owns' and by[e['source']]['type'] in ORG and by[e['target']]['type'] in ORG and (num(e.get('value')) or 0)>50: up(e['target'],e['source'])
owns={(e['source'],e['target']) for e in E if e['type']=='owns'}
for i in ids:  # the parent field alone, unless an ownership link says the opposite
  p=by[i].get('parent')
  if p in by and by[p]['type'] in ORG:
    if (i,p) in owns: print('parent field against an owns edge:',i,'->',p); continue
    up(i,p)
owned=defaultdict(set)
for e in E:
  if e['type'] in('owns','invested_in'): owned[e['source']].add(e['target'])
single=set()
for i in ids:
  if len(owned[i])==1 and (OWN(by[i]['type']) or (by[i]['type'] in ORG and i not in par and secof(by[i])=='holding')):
    t=next(iter(owned[i])); up(i,t); single.add(i)
kids=defaultdict(list)
for a,b in par.items(): kids[b].append(a)
def root(i):
  while i in par: i=par[i]
  return i
R={i:root(i) for i in ids}
members=defaultdict(list)
for i in ids: members[R[i]].append(i)
BIG=dict(cars=('Cars and their suppliers','automotive automotive-supplier'),machinery=('Machinery','machinery'),electrical=('Electrical, chips, optics','electrical electrical-and-electronics energy-technology semiconductors optics electronics appliances'),
 chem=('Chemicals and health','chemicals pharma pharmaceuticals pharma-and-medical medical medical-technology health-and-care health-care healthcare'),steel=('Steel and metals','steel metals steel-and-metals'),
 air=('Aircraft, ships, rail, defence','aerospace defence shipbuilding rail rail-vehicles-ships-aircraft'),move=('Transport and logistics','transport-and-logistics logistics aviation transport trains'),energy=('Energy and water','energy energy-and-water'),
 build=('Building','building-materials construction construction-and-property building-materials-glass-paper'),trade=('Shops and wholesale','retail retail-and-wholesale wholesale'),food=('Food and drink','food-and-drink food'),
 money=('Banks and insurers','banking insurance finance'),bits=('Software, telecoms, media','software software-and-telecoms telecoms media'))
S2C={x:k for k,(_,v) in BIG.items() for x in v.split()}
def clus(r):
  c=clus0(r)
  if c.startswith('_'): return c
  if c in S2C: return S2C[c]
  if c=='holding':
    q=Counter(S2C[secof(by[m])] for m in [*members[r],*owned[r]] if secof(by[m]) in S2C); return q.most_common(1)[0][0] if q else '_none'
  return '_other'
def clus0(r):
  t=by[r]['type']
  if t in('state','region'): return '_states'
  if t=='sector': return '_sector'
  if t=='startup': return '_startups'
  s=secof(by[r])
  if s: return s
  c=Counter(secof(by[m]) for m in members[r] if secof(by[m]))
  if not c and OWN(t):
    c=Counter(secof(by[m]) for m in owned[r] if secof(by[m]))
    if len(owned[r])>=4 or t=='owner_fund': return '_owners'
  return c.most_common(1)[0][0] if c else '_none'
def rad(n):
  e=num(n.get('employees')) or 0; t=n['type']
  b=dict(group=4.5,company=3,site=2,startup=2.4).get(t,4)
  return b+(0.03 if t!='site' else .016)*math.sqrt(e)
def place(items,gap,asp=1.0,first=None,pull=None):
  """items: [(key,r)] big first; greedy: nearest free place to the centre. returns {key:(x,y)}, radius"""
  P=np.zeros((0,3)); out={}
  if first is not None: P=np.array([[0,0,first]])
  live=np.ones(len(P),bool); pr=None
  for k,(key,r) in enumerate(items):
    if len(P)==0: out[key]=(0.,0.); P=np.array([[0,0,r]]); live=np.ones(1,bool); continue
    if pr is not None and r<pr*.6: live[:]=True; pr=r  # much smaller now: gaps count again
    pr=pr or r
    # candidates: rings around every placed circle (the 40 nearest the rim are enough)
    a=np.linspace(0,2*math.pi,28,endpoint=False)+k*.7
    ia=np.flatnonzero(live); Q=P[ia]
    d=(Q[:,2]+r+gap)[:,None]; C=np.stack([(Q[:,0][:,None]+d*np.cos(a)).ravel(),(Q[:,1][:,None]+d*np.sin(a)).ravel()],1)
    tgt=np.array(pull(key,out)) if pull else np.zeros(2)
    s=np.hypot(C[:,0]/asp,C[:,1])+(0.35*np.hypot(*(C-tgt).T) if pull else 0)
    ok=np.ones(len(C),bool)
    for q in range(0,len(P),400):
      B=P[q:q+400]; ok&=((C[:,0][:,None]-B[:,0])**2+(C[:,1][:,None]-B[:,1])**2>=(B[:,2]+r+gap*.98)**2).all(1)
    live[ia[~ok.reshape(-1,28).any(1)]]=False; live=np.append(live,True)
    if ok.any(): j=int(np.where(ok,s,9e9).argmin()); out[key]=tuple(C[j]); P=np.vstack([P,[*C[j],r]])
    else: out[key]=(float((P[:,0]+P[:,2]).max())+r+gap,0.); P=np.vstack([P,[*out[key],r]])
  return out,float((np.hypot(P[:,0],P[:,1])+P[:,2]).max())
def pack(i):
  """-> {id:(x,y)} relative to i, radius of the whole disc"""
  r=rad(by[i]); ks=[(k,)+pack(k) for k in kids[i]]
  if not ks: return {i:(0.,0.)},r
  ks.sort(key=lambda q:-q[2]); o,Rr=place([(k,q) for k,_,q in ks],1.6,first=r+1.5); pos={i:(0.,0.)}
  for k,p,_ in ks:
    x,y=o[k]
    for m,(a,b) in p.items(): pos[m]=(a+x,b+y)
  cs=np.array([[0,0,r]]+[[*o[k],q] for k,_,q in ks]); c=np.zeros(2)  # centre of the smallest circle around all, by small steps
  for t in range(1,400):
    d=np.hypot(cs[:,0]-c[0],cs[:,1]-c[1])+cs[:,2]; f=cs[int(d.argmax())]; c+=(f[:2]-c)/(t+1)
  Rr=float((np.hypot(cs[:,0]-c[0],cs[:,1]-c[1])+cs[:,2]).max())+1
  return {m:(a-c[0],b-c[1]) for m,(a,b) in pos.items()},Rr
sys.setrecursionlimit(9999)
PK={r:pack(r) for r in members}
C=defaultdict(list)
for r in members: C[clus(r)].append(r)
cof={r:c for c in C for r in C[c]}
X=defaultdict(Counter)
for e in E:
  if e['type'] in('makes','founded_in','located_in','flows_to'): continue
  a,b=R[e['source']],R[e['target']]
  if a!=b: X[a][b]+=1; X[b][a]+=1
cp={}; cr={}
C.pop('_sector',None)
for c,rs in C.items():
  rs.sort(key=lambda r:-PK[r][1])
  if c=='_startups':  # thousands of equal dots: a sunflower, the larger ones inside
    o={};area=-(PK[rs[0]][1]+1.1)**2
    for k,r in enumerate(rs): area+=(PK[r][1]+1.1)**2; q=1.02*math.sqrt(area+(PK[rs[0]][1]+1.1)**2*(k>0)); o[r]=(q*math.cos(k*2.39996),q*math.sin(k*2.39996))
    cp[c]=o; cr[c]=q+4; continue
  def pull(k,out):
    q=[out[t] for t in X[k] if t in out]; return np.mean(q,0) if q else (0,0)
  o,rr=place([(r,PK[r][1]) for r in rs],3.5,pull=pull); cp[c]=o; cr[c]=rr
W=defaultdict(Counter)
for a in X:
  for b,v in X[a].items():
    if a in cof and b in cof: W[cof[a]][cof[b]]+=v
def pullc(k,out):
  q=[(out[t],math.sqrt(v)) for t,v in W[k].items() if t in out]; s=sum(w for _,w in q)
  return (sum(p[0]*w for p,w in q)/s,sum(p[1]*w for p,w in q)/s) if s else (0,0)
order=sorted([c for c in cr if c!='_states'],key=lambda c:-cr[c]); 
if '_states' in cr: order.append('_states')
O,_=place([(c,cr[c]) for c in order],16,asp=1.3,pull=pullc)
O2,_=place([(c,cr[c]) for c in order],16,asp=.62,pull=pullc)  # portrait, for a phone
pos={}
for c,o in cp.items():
  for r,(x,y) in o.items():
    for m,(a,b) in PK[r][0].items(): pos[m]=(a+x+O[c][0],b+y+O[c][1])
LAB=dict(_startups='Start-ups',_owners='Funds and investors',_other='Services and other goods',_none='Branch not recorded',_states='The states')
cl=[dict(k=c,name=LAB.get(c) or BIG[c][0],x=round(O[c][0],1),y=round(O[c][1],1),px=round(O2[c][0],1),py=round(O2[c][1],1),r=round(cr[c],1),n=sum(len(members[r]) for r in C[c])) for c in order]
for i in ids:
  if by[i]['type']=='sector':
    c=S2C.get(i[7:],'_startups' if i[7:].startswith('startup') else '_other'); c=c if c in O else order[0]; pos[i]=(O[c][0],O[c][1]-cr[c]); cof[i]=c
xs=[p[0] for p in pos.values()]; ys=[p[1] for p in pos.values()]
# map
K=math.cos(math.radians(51.2)); mp=lambda lo,la:((lo-10.45)*K*100,(51.2-la)*100)
SP=dict(BW=(48.55,9.0),BY=(48.95,11.45),BE=(52.52,13.4),BB=(51.95,13.75),HB=(53.08,8.8),HH=(53.55,10.0),HE=(50.6,9.0),MV=(53.75,12.6),NI=(52.75,9.1),NW=(51.5,7.5),RP=(49.95,7.35),SL=(49.38,6.95),SN=(51.05,13.35),ST=(51.95,11.7),SH=(54.2,9.75),TH=(50.9,11.0))
for s_,(a,b) in SP.items():
  if 'state:'+s_ in by: by['state:'+s_].update(lat=a,lon=b,state=s_)
for i in ids:  # the open data gives the foundation's Berlin office; its seat is Stuttgart
  if by[i]['name']=='Robert Bosch Stiftung' and (num(by[i].get('lat')) or 0)>52: by[i].update(lat=48.78,lon=9.2,place='Stuttgart',state='BW')
same=defaultdict(list)
for i in ids:
  n=by[i]; la,lo=num(n.get('lat')),num(n.get('lon'))
  if la is None or lo is None or n['type'] in('sector',): continue
  same[(round(la,2),round(lo,2))].append((i,la,lo))
M={}
for k,v in same.items():
  v.sort(key=lambda q:-rad(by[q[0]]))
  for j,(i,la,lo) in enumerate(v):
    x,y=mp(lo,la); ab=not(47.2<la<55.1 and 5.8<lo<15.1); d=math.hypot(x/1.0,y/1.25)
    if ab and by[i].get('state') in (None,''): f=400/max(d,1); f=min(1,f); x,y=x*f,y*f
    q=1.9*math.sqrt(j); t=j*2.39996; M[i]=(round(x+q*math.cos(t),1),round(y+q*math.sin(t),1))
def rdp(p,e):
  if len(p)<3: return p
  a,b=np.array(p[0]),np.array(p[-1]); q=np.array(p); d=b-a; L=np.hypot(*d)
  h=np.abs(d[0]*(q[:,1]-a[1])-d[1]*(q[:,0]-a[0]))/L if L>1e-9 else np.hypot(*(q-a).T); j=int(h.argmax())
  return rdp(p[:j+1],e)[:-1]+rdp(p[j:],e) if h[j]>e else [p[0],p[-1]]
geo=[]
gf='cache/f/de_states.json'
if not os.path.exists(gf):
  g=json.load(open(os.path.expanduser('~/code/ConceptsPlots/900_data/maps/ne_10m_admin_1_states_provinces.geojson')))
  json.dump([f for f in g['features'] if f['properties'].get('iso_a2')=='DE'],open(gf,'w'))
for f in json.load(open(gf)):
  g=f['geometry']; ps=g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]; rs=[]
  for p in ps:
    for r in p:
      q=[mp(*c[:2]) for c in r]
      if max(a for a,_ in q)-min(a for a,_ in q)<4: continue
      h=len(q)//2; q=rdp(q[:h+1],.6)[:-1]+rdp(q[h:],.6); rs.append([round(v,1) for c in q for v in c])
  geo.append([f['properties']['iso_3166_2'][3:],rs])
T=sorted({by[i]['type'] for i in ids}); S=[c['k'] for c in cl]; ST=sorted({by[i].get('state') or '' for i in ids}); ET=sorted({e['type'] for e in E}); ix={i:k for k,i in enumerate(ids)}
SE=sorted({secof(by[i]) or '' for i in ids}|{(secof(by[R[i]]) or '') for i in ids})
def sec(i):
  while True:
    s=secof(by[i])
    if s or i not in par: return s or ''
    i=par[i]
g0=lambda v:0 if v is None else v
L=dict(ids=ids,name=[(by[i]['name'] or i)+(f" (until {num(by[i]['ended'])})" if num(by[i].get('ended')) else '') for i in ids],type=[T.index(by[i]['type']) for i in ids],types=T,state=[ST.index(by[i].get('state') or '') for i in ids],states=ST,
 sector=[SE.index(sec(i)) for i in ids],sectors=[[s,secname.get(s) or s.replace('-',' ').capitalize()] for s in SE],par=[ix[par[i]] if i in par and i not in single else -1 for i in ids],
 emp=[g0(num(by[i].get('employees'))) for i in ids],r=[round(rad(by[i]),1) for i in ids],x=[round(pos[i][0]) if abs(pos[i][0])>1e4 else round(pos[i][0],1) for i in ids],y=[round(pos[i][1],1) for i in ids],
 mx=[M[i][0] if i in M else None for i in ids],my=[M[i][1] if i in M else None for i in ids],etypes=ET,
 e=[[ix[e['source']],ix[e['target']],ET.index(e['type']),num(e.get('value')),*([1] if re.search('vote',e.get('note') or '',re.I) and not re.search('capital',e.get('note') or '',re.I) else [])] for e in E],clusters=cl,discs=[[ix[r],round(PK[r][1]+1.5,1),round(-PK[r][0][r][0],1),round(-PK[r][0][r][1],1)] for r in members if len(members[r])>2 and r in cof],
 c=[order.index(cof[R[i]]) for i in ids],box=[min(xs),min(ys),max(xs),max(ys)],geo=geo)
F=['place','founded','ended','revenue_eur_m','year','wikidata','lei','note','src']
src={}
import yaml
for f in sorted(glob.glob('refs/*.yml')):
  try:
    for r in yaml.safe_load(open(f)) or []: src[r['key']]=[r.get('short') or r.get('pub') or r['key'],r.get('url') or '']
  except Exception as x: print('refs',f,str(x)[:80])
used={k for z in [n.get('src') for n in by.values()]+[e.get('src') for e in E] for k in re.split(r'[\s;,|]+',z or '')}
D=dict(src={k:v for k,v in src.items() if k in used},cols=F,n=[[ (num(by[i].get(f)) if f in('founded','ended','revenue_eur_m','year') and num(by[i].get(f)) is not None else by[i].get(f)) or 0 for f in F] for i in ids],e=[[e.get('unit') or 0,e.get('year') or 0,e.get('note') or 0,e.get('src') or 0] for e in E])
for f,d in(('layout.json',L),('graph_detail.json',D)):
  s=json.dumps(d,ensure_ascii=False,separators=(',',':')); open(A+f+'.tmp','w').write(s); os.replace(A+f+'.tmp',A+f); print(f,len(s)//1000,'KB')
big=sorted(members,key=lambda r:-PK[r][1])[:12]; print([(r,round(PK[r][1]),len(members[r])) for r in big])
print(len(ids),'nodes',len(E),'edges',{c['name']:(c['n'],c['r']) for c in cl},Counter(secof(by[r]) for r in C['_other']),[round(v) for v in L['box']])
