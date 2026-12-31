"""Synthetic sample in the format of GRAPH.md, only for building graph.js before the real data exists. Writes cache/f/sample/*.csv. Never shipped."""
import csv,random,os
random.seed(4); D='cache/f/sample'; os.makedirs(D,exist_ok=True)
ST=dict(BW=(48.66,9.35),BY=(48.95,11.4),BE=(52.52,13.4),BB=(52.4,13.0),HB=(53.08,8.8),HH=(53.55,10.0),HE=(50.6,9.0),MV=(53.7,12.5),NI=(52.6,9.2),NW=(51.45,7.4),RP=(49.9,7.4),SL=(49.4,7.0),SN=(51.05,13.3),ST=(51.95,11.7),SH=(54.2,9.8),TH=(50.9,11.0))
SEC=['vehicles','machinery','chemicals','pharma','electrical','steel','food','aerospace','building-materials','energy','software','medical']
N=[];E=[]
def n(**k): N.append(k)
def e(s,t,ty,**k): E.append(dict(source=s,target=t,type=ty,src='Asample',**k))
for s,(a,b) in ST.items(): n(id='state:'+s,type='state',name=s,state=s,lat=a,lon=b)
for s in SEC: n(id='sector:'+s,type='sector',name=s.title())
G=[]
for i in range(150):
  s=random.choice(list(ST)); sec=random.choice(SEC); g=f'org:group-{i}'; G.append(g); la,lo=ST[s]
  n(id=g,type='group',name=f'Gruppe {i} AG',state=s,place='X',lat=la,lon=lo,employees=int(10**random.uniform(3,5.7)),sector=sec,src='Asample',founded=random.randint(1840,1990),revenue_eur_m=random.randint(100,90000),year=2025)
  if random.random()<.6:
    t=random.choice(['owner_family','owner_foundation','owner_state','owner_fund']); o=f'own:o-{i}'; n(id=o,type=t,name=f'Eigner {i}'); e(o,g,'owns',value=random.randint(20,100),unit='%',year=2025)
  e(g,'sector:'+sec,'makes')
  for j in range(int(random.paretovariate(1)*2)%40):
    c=f'org:sub-{i}-{j}'; s=random.choice(list(ST)); la,lo=ST[s]
    n(id=c,type='company',name=f'Tochter {i}.{j} GmbH',parent=g,state=s,lat=la+random.gauss(0,.3),lon=lo+random.gauss(0,.4),sector=sec); e(c,g,'subsidiary_of',value=100,unit='%')
    for k in range(random.randint(0,3)):
      p=f'site:sub-{i}-{j}-{k}'; n(id=p,type='site',name=f'Werk {i}.{j}.{k}',parent=c,state=s,lat=la+random.gauss(0,.3),lon=lo+random.gauss(0,.4),employees=random.randint(50,9000)); e(p,c,'site_of'); e(p,'sector:'+sec,'makes',note='parts')
for i in range(300):
  s=random.choice(['BE','BE','BY','BY','NW','HH','BW','SN']); la,lo=ST[s]; q=f'su:s-{i}'; n(id=q,type='startup',name=f'Startup {i}',state=s,lat=la,lon=lo,founded=random.randint(2012,2026),sector=random.choice(SEC)); e(q,'state:'+s,'founded_in')
  if random.random()<.3: e(random.choice(G),q,'invested_in')
  if random.random()<.1: e(random.choice(G),q,'acquired')
n(id='own:blackrock',type='owner_fund',name='BlackRock')
for g in random.sample(G,30): e('own:blackrock',g,'owns',value=round(random.uniform(3,8),1),unit='%')
for _ in range(120): a,b=random.sample(G,2); e(a,b,random.choice(['partner_of','supplies']))
for a in ST:
  for b in random.sample(list(ST),5):
    if a!=b: e('state:'+a,'state:'+b,'flows_to',value=random.randint(100,9000),unit='kt',year=2024)
for f,rows,c in (('nodes',N,'id,type,name,parent,state,place,lat,lon,founded,ended,employees,revenue_eur_m,year,sector,wikidata,lei,note,src'),('edges',E,'source,target,type,value,unit,year,note,src')):
  w=csv.DictWriter(open(f'{D}/a_{f}.csv','w'),c.split(',')); w.writeheader(); w.writerows(rows)
print(len(N),len(E))
