"""The Monopolies Commission's 100 largest firms (Bundestag paper 21/7150, table 1.1) against the graph."""
import re,json,sqlite3,csv
from pathlib import Path
H=Path(__file__).parent; P=H/'cache/top100.json'
if Path('/tmp/src/mk.txt').exists():
    t=open('/tmp/src/mk.txt').read(); i=t.index('Tabelle 1.1: Die gr'); top=[]; bad=[]
    for l in t[i:i+60000].split('\n'):
        m=re.match(r'\s{0,14}(\d{1,3})\s*[^\w\s]?\s+(\S.*?)\s{2,}([\d.]+)\**\s+(?:([^\d\s]?\s?[\d.,]+|\S+)\s+)?([\d.]+)\**\s+([A-Z].*)$',l)
        if m and int(m[1])==len(top)+1: top.append([int(m[1]),m[2].strip(),int(m[3].replace('.','')),int(m[5].replace('.','')),m[6]])
        elif re.match(r'\s{0,14}%d\s'%(len(top)+1),l): bad.append(l[:140])
        if len(top)==100: break
    P.write_text(json.dumps(top,ensure_ascii=False)); print(len(top),bad)
top=json.loads(P.read_text())
c=sqlite3.connect(H/'cache/graph.sqlite')
import importlib.util
norm=lambda n:re.sub('[^a-z0-9]','',re.sub(r'\b(ag|se|gmbh|kgaa|kg|co|group|gruppe|holding|deutschland|europe|konzern|werke|gesellschaft)\b\.?',' ',re.sub(r'\(.*','',n).lower().replace('ä','ae').replace('ö','oe').replace('ü','ue').replace('ß','ss')))
N={}
for i,n,ty in c.execute("select id,name,type from nodes where type in('group','company','startup','owner_fund','owner_foundation') order by part desc"): N.setdefault(norm(n),(i,n)); N.setdefault(norm(i[4:].replace('-',' ')),(i,n))
HAND={}
f=H/'top100_hand.csv'
if f.exists(): HAND={r[0]:r[1] for r in csv.reader(open(f))}
ids={r[0] for r in c.execute('select id from nodes')}
hit={};no=[]
for r in top:
    k=norm(r[1]); g=HAND.get(str(r[0])) or (N.get(k) or [None])[0]
    if g in ids: hit[r[0]]=g
    else: no.append(r[:2])
own={x for x,in c.execute("select target from edges where type='owns' union select source from edges where type='subsidiary_of'")}
site={x for x,in c.execute("select parent from nodes where type='site'")}|{x for x,in c.execute("select n.parent from nodes n join nodes s on s.parent=n.id where s.type='site'")}
J=dict(n=len(top),hit=len(hit),owner=sum(g in own for g in hit.values()),sites=sum(g in site for g in hit.values()),emp=sum(r[3] for r in top),value=sum(r[2] for r in top))
json.dump(dict(**J,rows=[[*r,hit.get(r[0],''),int(hit.get(r[0]) in own),int(hit.get(r[0]) in site)] for r in top]),open(H.parents[1]/'assets/industry-article/top100.json','w'),ensure_ascii=False)
print(J); print(no); print([(r[0],r[1],hit.get(r[0])) for r in top if norm(r[1])!=norm(hit.get(r[0],'')[4:].replace('-',' ')) and r[0] in hit])
