import urllib.request,urllib.parse,sys,time,os
Q=dict(
base='''SELECT ?i ?iLabel ?emp ?lei ?cls WHERE{?i wdt:P1128 ?emp. FILTER(?emp>=1000) ?i wdt:P17 wd:Q183. OPTIONAL{?i wdt:P1278 ?lei} OPTIONAL{?i wdt:P31 ?cls} SERVICE wikibase:label{bd:serviceParam wikibase:language "de,en"}}''',
company='''SELECT ?i ?iLabel ?lei ?inc ?end ?hq ?c WHERE{VALUES ?t{wd:Q4830453 wd:Q6881511 wd:Q783794 wd:Q891723 wd:Q270791 wd:Q778575 wd:Q18388277 wd:Q161726 wd:Q167037 wd:Q219577 wd:Q43229x} ?i wdt:P31 ?t; wdt:P17 wd:Q183. OPTIONAL{?i wdt:P1278 ?lei} OPTIONAL{?i wdt:P571 ?inc} OPTIONAL{?i wdt:P576 ?end} OPTIONAL{?i wdt:P159 ?hq. ?hq wdt:P625 ?c} SERVICE wikibase:label{bd:serviceParam wikibase:language "de,en"}}'''.replace(' wd:Q43229x',''),
emp='''SELECT ?i ?v ?d WHERE{?i wdt:P17 wd:Q183; p:P1128 ?s. ?s ps:P1128 ?v. OPTIONAL{?s pq:P585 ?d}}''',
rev='''SELECT ?i ?v ?d ?u WHERE{?i wdt:P17 wd:Q183; p:P2139 ?s. ?s psv:P2139 ?n. ?n wikibase:quantityAmount ?v; wikibase:quantityUnit ?u. OPTIONAL{?s pq:P585 ?d}}''',
parent='''SELECT ?i ?iLabel ?p ?pLabel ?pc WHERE{?i wdt:P17 wd:Q183; wdt:P749 ?p. OPTIONAL{?p wdt:P17 ?pc} SERVICE wikibase:label{bd:serviceParam wikibase:language "de,en"}}''',
subs='''SELECT ?p ?pLabel ?i ?iLabel ?ic WHERE{?p wdt:P17 wd:Q183; wdt:P355 ?i. OPTIONAL{?i wdt:P17 ?ic} SERVICE wikibase:label{bd:serviceParam wikibase:language "de,en"}}''',
owned='''SELECT ?i ?iLabel ?p ?pLabel ?q ?pc ?end WHERE{?i wdt:P17 wd:Q183; wdt:P31/wdt:P279* wd:Q4830453; p:P127 ?s. ?s ps:P127 ?p. OPTIONAL{?s pq:P1107 ?q} OPTIONAL{?s pq:P582 ?end} OPTIONAL{?p wdt:P17 ?pc} SERVICE wikibase:label{bd:serviceParam wikibase:language "de,en"}}''',
industry='''SELECT ?i ?x ?xLabel WHERE{?i wdt:P17 wd:Q183; wdt:P452 ?x. SERVICE wikibase:label{bd:serviceParam wikibase:language "en,de"}}''',
hqstate='''SELECT ?i ?hq ?hqLabel ?c ?iso WHERE{?i wdt:P17 wd:Q183; wdt:P159 ?hq. ?hq wdt:P625 ?c. OPTIONAL{?hq wdt:P131* ?s. ?s wdt:P300 ?iso. FILTER(STRSTARTS(?iso,"DE-"))} SERVICE wikibase:label{bd:serviceParam wikibase:language "de,en"}}''',
)
for k in sys.argv[1:] or Q:
  f=f'cache/wd/{k}.csv'
  if os.path.exists(f): continue
  for t in range(3):
    try:
      r=urllib.request.Request('https://query.wikidata.org/sparql',urllib.parse.urlencode({'query':Q[k]}).encode(),{'Accept':'text/csv','User-Agent':'research-graph/1.0 (python-urllib)'})
      d=urllib.request.urlopen(r,timeout=90).read()
      if b'TimeoutException' in d: raise Exception('timeout inside')
      open(f,'wb').write(d); print(k,d.count(b'\n'),flush=True); break
    except Exception as e: print(k,'ERR',str(e)[:100],flush=True); time.sleep(8)
  time.sleep(2)
