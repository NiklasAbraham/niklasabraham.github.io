import urllib.request,urllib.parse,json,re,time
D='/home/niklas/code/niklasabraham.github.io/bin/industry_article/cache/d/'
N='Celonis|Neura Robotics|Parloa|Staffbase|Agile Robots|Flink (Lieferdienst)|OroraTech|Customcells|Taxfix|Sennder|Forto|Grover (Unternehmen)|Amboss (Unternehmen)|Ineratec|Quantum Systems|Proxima Fusion|Focused Energy|CMBLU Energy|Moss (Unternehmen)|Planqc|Cylib|IQM Quantum Computers|Agile Robots|Navvis|Franka Emika|Wandelbots|EGO Mobile|Northvolt|Volocopter|Tier Mobility|Wefox|Mytaxi|Enpal|Personio|Black Forest Labs|Helsing (Unternehmen)|Sono Motors|Immatics|Relayr|Urban Sports Club|Rocket Internet|Lieferando|Lampenwelt|SellerX|Razor Group|DeepL|ARX Robotics|Tytan Technologies'.split('|')
o={}
for i in range(0,len(N),20):
    u='https://de.wikipedia.org/w/api.php?'+urllib.parse.urlencode(dict(action='query',prop='extracts',exintro=1,explaintext=1,exlimit=20,redirects=1,format='json',titles='|'.join(N[i:i+20])))
    for k in range(5):
        try:
            j=json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'research-graph/1.0'}),timeout=40)); break
        except Exception as e: print(e,flush=True); time.sleep(16); j={}
    for p in j.get('query',{}).get('pages',{}).values(): o[p['title']]=p.get('extract','')
for k,v in o.items(): print(k,'##',re.sub(r'\s+',' ',v)[:330])
