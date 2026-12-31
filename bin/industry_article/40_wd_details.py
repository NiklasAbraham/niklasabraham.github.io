# names, descriptions, types, industries of the ids found, from the Wikidata query service in batches
import urllib.request,urllib.parse,urllib.error,json,time
D='/home/niklas/code/niklasabraham.github.io/bin/industry_article/cache/d/'
def q(s):
    r=urllib.request.Request('https://query.wikidata.org/sparql',data=urllib.parse.urlencode({'query':s}).encode(),headers={'User-Agent':'research-graph/1.0 (python-urllib)','Accept':'application/sparql-results+json'})
    for i in range(6):
        try: return json.load(urllib.request.urlopen(r,timeout=70))['results']['bindings']
        except urllib.error.HTTPError as e: w=int(e.headers.get('retry-after') or 8); print('ERR',e.code,w,flush=True); time.sleep(min(w,60))
        except Exception as e: print('ERR',str(e)[:80],flush=True); time.sleep(5)
    return []
w=json.load(open(D+'wd.json')); rec={r['id']:r for r in w}; L=list(rec)
Q={'txt':'{?c rdfs:label ?v BIND("label" AS ?k)} UNION {?c schema:description ?v BIND("desc" AS ?k)} FILTER(LANG(?v)="en"||LANG(?v)="de")',
'rel':'VALUES (?p ?k){(wdt:P31 "typ")(wdt:P127 "owner")(wdt:P749 "owner")(wdt:P1056 "prod")(wdt:P1454 "form")(wdt:P452 "ind")} ?c ?p ?o. ?o rdfs:label ?v FILTER(LANG(?v)="en")',
'val':'VALUES (?p ?k){(wdt:P1128 "emp")(wdt:P1278 "lei")(wdt:P2088 "cb")(wdt:P576 "end")(wikibase:sitelinks "wiki")} ?c ?p ?v'}
for k,p in Q.items():
    for i in range(0,len(L),400):
        n=0
        for r in q('SELECT ?c ?k ?v WHERE{VALUES ?c{'+' '.join('wd:'+x for x in L[i:i+400])+'} '+p+'}'):
            a=rec[r['c']['value'].split('/')[-1]].setdefault('_'+r['k']['value'],[]); v=r['v']['value']; l=r['v'].get('xml:lang')
            a.append([l,v] if k=='txt' else v); n+=1
        print(k,i,n,flush=True); time.sleep(1)
    json.dump(w,open(D+'wdd.json','w'),ensure_ascii=False)
print('done')
