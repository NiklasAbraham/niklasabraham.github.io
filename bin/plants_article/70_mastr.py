"""Units from the public view of the Marktstammdatenregister (BNetzA) -> cache/70/mastr_<name>.json (list of compact rows)."""
import json,urllib.parse,urllib.request,sys,time
B='https://www.marktstammdatenregister.de/MaStR/Einheit/EinheitJson/GetErweiterteOeffentlicheEinheitStromerzeugung'
def get(f,page,size):
    q=urllib.parse.urlencode({'sort':'','page':page,'pageSize':size,'group':'','filter':f})
    r=urllib.request.Request(B+'?'+q,headers={'User-Agent':'Mozilla/5.0'})
    for k in range(3):
        try: return json.load(urllib.request.urlopen(r,timeout=110))
        except Exception as e: print('retry',e,flush=True); time.sleep(3)
    raise SystemExit('failed')
def run(name,f,size=5000):
    out=[];p=1
    while True:
        d=get(f,p,size); out+=d['Data']; print(name,p,len(out),d['Total'],flush=True)
        if p==1 and '-v' in sys.argv: print(json.dumps(d['Data'][0],ensure_ascii=False)[:3500])
        if len(out)>=d['Total'] or not d['Data']: break
        p+=1
    keep=['MaStRNummer','EinheitName','EnergietraegerName','Nettonennleistung','Bruttoleistung','Breitengrad','Laengengrad','Plz','Ort','StandortAnonymisiert','LokationMastrNr','WindAnLandOderSeeBezeichnung','StromspeichertechnologieBezeichnung','Gemeinde','Landkreis','Bundesland','InbetriebnahmeDatum','AnlagenbetreiberName','AnlagenbetreiberPersonenArt','BetriebsStatusName','WindparkName','HerstellerWindenergieanlageBezeichnung','Nabenhoehe','Rotordurchmesser','NutzbareSpeicherkapazitaet']
    json.dump([{k:r.get(k) for k in keep} for r in out],open(f'cache/70/mastr_{name}.json','w'),ensure_ascii=False)
S="Betriebs-Status~eq~'35'"
J={'big':f"Nettonennleistung der Einheit~gt~'10000'~and~{S}",'wind':f"Energieträger~eq~'2497'~and~{S}",'solar1':f"Energieträger~eq~'2495'~and~Nettonennleistung der Einheit~gt~'999'~and~{S}"}
if __name__=='__main__': 
    for n in sys.argv[1].split(','): run(n,J[n])
