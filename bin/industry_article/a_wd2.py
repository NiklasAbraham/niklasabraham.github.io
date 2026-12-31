# details of the candidates: every German Wikidata item with 250+ employees (latest value) or 50 m EUR+ revenue, and its parents and owners
import csv,collections,urllib.request,urllib.parse,time,concurrent.futures as cf
q=lambda s:s.rsplit('/',1)[-1]
def rd(k): return list(csv.DictReader(open(f'cache/wd/{k}.csv')))
def latest(k):
    o={}
    for r in rd(k):
        if k=='rev' and q(r['u'])!='Q4916': continue
        try:v=float(r['v'])
        except: continue
        y=r['d'][:4]; i=q(r['i'])
        if i not in o or y>o[i][1] or (y==o[i][1] and v>o[i][0]): o[i]=(v,y)
    return o
if __name__=='__main__':
    E,R=latest('emp'),latest('rev')
    big={i for i,(v,y) in E.items() if v>=250}|{i for i,(v,y) in R.items() if v>=5e7}|{q(r['i']) for r in rd('base')}
    ids=set(big)
    for k in('parent','owned'):
        for r in rd(k):
            if q(r['i']) in big: ids.add(q(r['p']))
    for r in rd('subs'):
        if q(r['i']) in big: ids.add(q(r['p']))
    for r in rd('subs'):
        if q(r['p']) in big and r['ic'].endswith('/Q183'): ids.add(q(r['i']))
    ids=sorted(i for i in ids if i[0]=='Q'); print(len(big),len(ids),flush=True)
    P='''SELECT ?i ?iLabel ?en ?inc ?end ?hqLabel ?c ?iso ?lei ?biz ?country ?inds ?cls WHERE{VALUES ?i{%s}
 OPTIONAL{?i rdfs:label ?en FILTER(LANG(?en)="en")} OPTIONAL{?i wdt:P571 ?inc} OPTIONAL{?i wdt:P576 ?end} OPTIONAL{?i wdt:P1278 ?lei} OPTIONAL{?i wdt:P17/wdt:P297 ?country} OPTIONAL{?i wdt:P31 ?cls}
 OPTIONAL{?i wdt:P159 ?hq. OPTIONAL{?hq wdt:P625 ?c} OPTIONAL{?hq wdt:P131* ?s. ?s wdt:P300 ?iso. ?s wdt:P31 wd:Q1221156}}
 BIND(EXISTS{?i wdt:P31/wdt:P279* wd:Q4830453} AS ?biz)
 SERVICE wikibase:label{bd:serviceParam wikibase:language "de,en,mul"}}'''.replace(' ?inds','')
    def go(b):
        for t in range(5):
            try:
                r=urllib.request.Request('https://query.wikidata.org/sparql',urllib.parse.urlencode({'query':P%' '.join('wd:'+x for x in b)}).encode(),{'Accept':'text/csv','User-Agent':'research-graph/1.0 (python-urllib)'})
                d=urllib.request.urlopen(r,timeout=70).read().decode()
                if 'TimeoutException' not in d: return d.splitlines()
            except Exception as e: print(str(e)[:60],flush=True); time.sleep(5*(t+1))
        print('LOST',len(b)); return ['']
    B=[ids[k:k+150] for k in range(0,len(ids),150)]; out=[]
    with cf.ThreadPoolExecutor(3) as ex:
        for l in ex.map(go,B):
            if not out: out=l[:1]
            out+=l[1:]
    open('cache/wd/detail.csv','w').write('\n'.join(out)); print(len(out))
