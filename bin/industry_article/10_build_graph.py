#!/usr/bin/env python3
"""Merges graph/<L>_nodes.csv and <L>_edges.csv of all parts -> cache/graph.sqlite, assets/industry-article/graph.json (core), graph-rest.json (the rest, if any),
graph-numbers.json and cache/merge_report.txt. Doubles: same id, Wikidata item, LEI or normalised name become one node; a hand-checked part (b to f) wins over the wide base (a)."""
import csv,json,re,sqlite3,collections,unicodedata,pathlib
H=pathlib.Path(__file__).parent; G=H/'graph'; O=H.parents[1]/'assets/industry-article'; O.mkdir(exist_ok=True)
F='id,type,name,parent,state,place,lat,lon,founded,ended,employees,revenue_eur_m,year,sector,wikidata,lei,note,src'.split(',')
EF='source,target,type,value,unit,year,note,src'.split(',')
rep=[]; say=lambda *a:rep.append(' '.join(map(str,a)))
num=lambda v:(lambda f:int(f) if f==int(f) else f)(float(v)) if re.fullmatch(r'-?\d+(\.\d+)?([eE]\d+)?',v or '') else v
order=[l for l in 'bcefad' if (G/f'{l}_nodes.csv').exists()]
def rd(p): return [{k:(v or '').strip() for k,v in r.items() if k} for r in csv.DictReader(open(p,encoding='utf-8'))] if p.exists() else []
def norm(n):
    n=re.sub(r'\(.*?\)','',n).lower().replace('ä','ae').replace('ö','oe').replace('ü','ue').replace('ß','ss').replace('&','')
    n=unicodedata.normalize('NFKD',n).encode('ascii','ignore').decode(); n=re.sub(r'\b(ag|se|gmbh|kgaa|kg|co|ev|eg|mbh|group|gruppe|holding|the)\b\.?',' ',n)
    return re.sub('[^a-z0-9]','',n)
SAME={('e','org:porsche'):'org:porsche-ag'}      # looked at by hand
APART={('b','org:aldi-sued'),('a','org:mercedes-benz'),('a','org:vattenfall-stockholm')}   # similar name, different node
def km(a,b):
    import math
    try: x,y,u,v=float(a['lat']),float(a['lon']),float(b['lat']),float(b['lon'])
    except ValueError: return 999
    return math.hypot((x-u)*111.2,(y-v)*111.2*math.cos(math.radians(x)))
def root(p):
    s=set()
    while p in N and p not in s: s.add(p); q=N[p]['parent']; p=A.get(q,q)
    return p
def same_site(r):      # one plant under two ids: same group, and the same place name or less than 1.5 km apart
    R0=root(A.get(r['parent'],r['parent'])); pl=T2(r['place'])
    c=[n for n in N.values() if n['type']=='site' and root(n['parent'])==R0 and R0]
    e=[n for n in c if pl and pl==T2(n['place'])]
    if len(e)==1: return e[0]['id']
    e=[n for n in c if pl and (T2(n['place']).endswith(pl) or pl.endswith(T2(n['place']))) and km(r,n)<12]
    if len(e)==1: return e[0]['id']
    e=[n for n in c if km(r,n)<1.5]
    return e[0]['id'] if len(e)==1 else None
T2=lambda p:re.sub('[^a-z]','',unicodedata.normalize('NFKD',p.lower().replace('ä','ae').replace('ö','oe').replace('ü','ue').replace('ß','ss')).encode('ascii','ignore').decode())
N={};A={};by={'w':{},'l':{},'n':{}};per=collections.Counter();dbl=collections.Counter()
fam=lambda i:'org' if i[:3] in('org','su:') else i.split(':')[0]
for l in order:
    for r in sorted(rd(G/f'{l}_nodes.csv'),key=lambda r:r.get('type')=='site'):
        i=r.get('id','')
        if not i or ':' not in i or i.startswith('state:') and i in N: continue
        r={k:r.get(k,'') for k in F}; per[l]+=1; r['sector']=r['sector'].replace('sector:','')
        t=None
        if (l,i) in SAME and SAME[l,i] in N: t=SAME[l,i]
        elif i in N: t=i
        elif (l,i) in APART: pass
        elif r['type']=='site' and l!='c': t=same_site(r)
        elif fam(i) in('org','own'):
            for k,v in(('w',r['wikidata']),('l',r['lei']),('n',fam(i)+norm(r['name']))):
                if v and len(v)>4 and v in by[k] and fam(by[k][v])==fam(i): 
                    if k=='n' and r['wikidata'] and N[by[k][v]]['wikidata'] and r['wikidata']!=N[by[k][v]]['wikidata'] and N[by[k][v]]['_p']==l: continue
                    t=by[k][v]; break
        if t:
            A[i]=t; m=N[t]
            if m['_p']!=l: dbl[m['_p']+'+'+l]+=1; m['_parts'].add(l)
            if t!=i: say('double',l,i,'->',t)
            size=m['employees'] or m['revenue_eur_m']
            for k in F:
                if k in('id','type','name','src','note','parent') or k in('employees','revenue_eur_m','year') and size: continue
                if not m[k] and r[k]: m[k]=r[k]
            if r['src'] and r['src'] not in m['src'].split(' '): m['src']=(m['src']+' '+r['src']).strip()
            if not m['parent']: m['parent']=r['parent']
            if l=='d' and m['_p']=='a' and r['type']=='startup' and (num(r['founded'] or '0') or 0)>=2005 and not m['parent']: m['type']='startup'
        else: r['_p']=l; r['_parts']={l}; N[i]=r; t=A[i]=i
        for k,v in(('w',r['wikidata']),('l',r['lei']),('n',fam(i)+norm(r['name']))):
            if v and len(v)>4: by[k].setdefault(v,t)
for n in N.values():
    p=A.get(n['parent'],''); 
    if n['parent'] and not p: say('parent missing',n['_p'],n['id'],n['parent'])
    n['parent']=p if p!=n['id'] else ''
E={};miss=collections.Counter();hand=set()
for l in order:
    for r in rd(G/f'{l}_edges.csv'):
        a,b=A.get(r['source'],r['source']),A.get(r['target'],r['target'])
        for x in(a,b):
            if x not in N: miss[(l,x)]+=1
        if a not in N or b not in N or a==b: continue
        o=(b,a) if r['type']=='owns' else (a,b)
        if l=='a' and (o in hand or (o[1],o[0]) in hand): continue
        if l=='a' and r['type'] in('owns','subsidiary_of') and N[o[0]]['_p']!='a' and any(h[0]==o[0] for h in hand): continue   # owner side already checked by hand
        if l!='a' and r['type'] in('owns','subsidiary_of','site_of'): hand.add(o)
        k=(a,b,r['type'],r.get('unit',''),'votes' if 'votes' in r.get('note','') else '',r.get('note','') if r['type'] in('makes','supplies','flows_to','invested_in') else '',r.get('year','') if r['type']=='flows_to' else '')
        if k not in E: E[k]={**{f:r.get(f,'') for f in EF},'source':a,'target':b}
for n in N.values():   # a parent column without an edge becomes one
    if n['parent']:
        t='site_of' if n['id'].startswith('site:') else 'subsidiary_of'
        n['_pe']=t
have={(k[0],k[1]) if k[2]!='owns' else (k[1],k[0]) for k in E if k[2] in('owns','subsidiary_of','site_of')}
for n in N.values():
    if n['parent'] and (n['id'],n['parent']) not in have:
        if n['_p']!='a' and N[n['parent']]: E[(n['id'],n['parent'],n['_pe'],'','','','')]={**dict.fromkeys(EF,''),'source':n['id'],'target':n['parent'],'type':n['_pe'],'src':n['src'].split(' ')[0]}
        elif n['_p']=='a': n['parent']=''
for (l,x),c in miss.items(): say('edge end missing',l,x,c)
def out(n):
    o={k:(num(n[k]) if k in('lat','lon','founded','ended','employees','revenue_eur_m','year') else n[k]) for k in F if n[k]!=''}
    if n['_parts']<={'a'}: o['base']=1
    if len(o.get('note',''))>90: o['note']=o['note'][:88]+'…'
    return o
deg=collections.Counter(x for e in E.values() for x in(e['source'],e['target']))
for i in [i for i,n in N.items() if n['type'].startswith('owner') and not deg[i]]: del N[i]
def iscore(n):
    if n['_parts']-{'a'}: return not(n['type']=='startup' and deg[n['id']]==0)
    if n['type'] in('state','sector'): return True
    return not n['ended'] and ((num(n['employees'] or '0') or 0)>=1000) 
C={i for i,n in N.items() if iscore(n)}
for e in E.values():      # owners and parents of the core belong to it
    c,p=(e['target'],e['source']) if e['type']=='owns' else (e['source'],e['target'])
    if e['type'] in('owns','subsidiary_of') and c in C and N[c]['type']!='startup' and not N[p]['ended']: C.add(p)
eo=lambda e:{k:(num(e[k]) if k in('value','year') else e[k]) for k in EF if e[k]!=''}
kids=collections.Counter(); 
def dump(f,ns,es,x={}):
    s=json.dumps({'meta':x,'nodes':[out(n) for n in ns],'edges':[eo(e) for e in es]},ensure_ascii=False,separators=(',',':')); t=O/(f+'.tmp'); t.write_text(s); t.replace(O/f); return round(len(s.encode())/1e6,2)
S={}
for l in order:
    for y in (H/'refs').glob('*.yml'):
        for m in re.finditer(r'key:\s*"?(\w+)"?\s*,\s*short:\s*"([^"]*)"',y.read_text()): S[m[1]]=m[2]
core=[n for n in N.values() if n['id'] in C]; rest=[n for n in N.values() if n['id'] not in C]
ce=[e for e in E.values() if e['source'] in C and e['target'] in C]; re_=[e for e in E.values() if not(e['source'] in C and e['target'] in C)]
used={k for n in N.values() for k in n['src'].split()}|{e['src'] for e in E.values()}
meta={'date':'2026-12-31','parts':order,'sources':{k:S[k] for k in sorted(used) if k in S},'alias':{k:v for k,v in A.items() if k!=v and k[:3]!='sta' and v in C},'rest':'graph-rest.json','thresholds':'core: 1,000+ employees in the group or company, every hand-checked node, and their owners'}
z1=dump('graph.json',core,ce,meta); z2=dump('graph-rest.json',rest,re_)
act=[n for n in N.values() if n['type'] in('group','company') and n['state'] and not n['ended']]; em=lambda n:num(n['employees'] or '0') or 0
st={s:[sum(1 for n in act if n['state']==s and em(n)>=t) for t in(250,1000)] for s in 'BW BY BE BB HB HH HE MV NI NW RP SL SN ST SH TH'.split()}
J={'nodes':len(N),'edges':len(E),'core_nodes':len(core),'core_edges':len(ce),'types':collections.Counter(n['type'] for n in N.values()),'edge_types':collections.Counter(e['type'] for e in E.values()),
 'per_part':per,'doubles':dbl,'size_mb':[z1,z2],'german_companies':len(act),'ge250':sum(em(n)>=250 for n in act),'ge1000':sum(em(n)>=1000 for n in act),'ge5000':sum(em(n)>=5000 for n in act),'no_employees':sum(not n['employees'] for n in act),
 'no_owner':sum(1 for n in act if em(n)>=1000 and not any(True for _ in())),'states':st}
own={e['target'] if e['type']=='owns' else e['source'] for e in E.values() if e['type'] in('owns','subsidiary_of')}
J['ge1000_with_owner']=sum(1 for n in act if em(n)>=1000 and n['id'] in own); del J['no_owner']
J['unlinked']=sum(1 for i in N if not deg[i])
(O/'graph-numbers.json').write_text(json.dumps(J,ensure_ascii=False))
db=H/'cache/graph.sqlite'; [q.unlink() for q in (H/'cache').glob('graph.sqlite*')]; c=sqlite3.connect(db)
c.execute(f"create table nodes({','.join(F)},part)"); c.executemany(f"insert into nodes values({','.join('?'*(len(F)+1))})",[[n[k] for k in F]+[''.join(sorted(n['_parts']))] for n in N.values()])
c.execute(f"create table edges({','.join(EF)})"); c.executemany(f"insert into edges values({','.join('?'*len(EF))})",[[e[k] for k in EF] for e in E.values()])
for t,f in(('gleif_entities','gleif_de.csv'),('gleif_relations','gleif_rel.csv')):
    p=H/'cache'/f
    if p.exists():
        r=csv.reader(open(p)); h=next(r); c.execute(f"create table {t}({','.join(h)})"); c.executemany(f"insert into {t} values({','.join('?'*len(h))})",r)
c.commit(); (H/'cache/merge_report.txt').write_text('\n'.join(rep))
print(json.dumps(J,ensure_ascii=False)); print(len(rep),'lines in cache/merge_report.txt')
