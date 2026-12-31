# Companies founded in Germany 2006 and later, from Wikidata through the QLever endpoint of Freiburg University
import urllib.request,urllib.parse,json,time,collections
D='/home/niklas/code/niklasabraham.github.io/bin/industry_article/cache/d/'
PF='''PREFIX wd: <http://www.wikidata.org/entity/> PREFIX wdt: <http://www.wikidata.org/prop/direct/> PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#> PREFIX schema: <http://schema.org/> PREFIX xsd: <http://www.w3.org/2001/XMLSchema#> '''
def q(s):
    for u in ('https://qlever.dev/api/wikidata','https://qlever.cs.uni-freiburg.de/api/wikidata'):
        try:
            r=urllib.request.Request(u,data=urllib.parse.urlencode({'query':PF+s}).encode(),headers={'User-Agent':'research-graph/1.0','Accept':'application/sparql-results+json'})
            return json.load(urllib.request.urlopen(r,timeout=120))['results']['bindings']
        except Exception as e: print('ERR',u,str(e)[:90],getattr(e,'read',lambda:b'')()[:300],flush=True)
    return []
B='?c wdt:P571 ?f; wdt:P17 wd:Q183; wdt:P31/wdt:P279* wd:Q4830453 . FILTER(YEAR(?f)>=2006) '
rec={}
for r in q('SELECT ?c (MIN(YEAR(?f)) AS ?y) WHERE {'+B+'} GROUP BY ?c'):
    i=r['c']['value'].split('/')[-1]; rec[i]={'id':i,'y':int(float(r['y']['value']))}
print(len(rec),flush=True)
P=dict(end='?c wdt:P576 ?v',hq='?c wdt:P159 ?h. ?h rdfs:label ?v FILTER(LANG(?v)="de")',xy='?c wdt:P159 ?h. ?h wdt:P625 ?v',loc='?c wdt:P740 ?h. ?h rdfs:label ?v FILTER(LANG(?v)="de")',ind='?c wdt:P452 ?h. ?h rdfs:label ?v FILTER(LANG(?v)="en")',typ='?c wdt:P31 ?h. ?h rdfs:label ?v FILTER(LANG(?v)="en")',de='?c rdfs:label ?v FILTER(LANG(?v)="de")',en='?c rdfs:label ?v FILTER(LANG(?v)="en")',dd='?c schema:description ?v FILTER(LANG(?v)="de")',dn='?c schema:description ?v FILTER(LANG(?v)="en")',prod='?c wdt:P1056 ?h. ?h rdfs:label ?v FILTER(LANG(?v)="en")',owner='?c wdt:P127|wdt:P749 ?h. ?h rdfs:label ?v FILTER(LANG(?v)="en")',emp='?c wdt:P1128 ?v',lei='?c wdt:P1278 ?v')
for k,p in P.items():
    n=0
    for r in q('SELECT DISTINCT ?c ?v WHERE {'+B+p+'}'):
        i=r['c']['value'].split('/')[-1]
        if i in rec: rec[i].setdefault(k,[]).append(r['v']['value']); n+=1
    print(k,n,flush=True); time.sleep(1)
json.dump(list(rec.values()),open(D+'wd.json','w'),ensure_ascii=False)
