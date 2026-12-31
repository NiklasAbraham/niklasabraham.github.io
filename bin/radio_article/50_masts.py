"""Big German broadcasting sites: coordinates, mast height and the strongest FM / DAB / DVB-T2 carrier, read from German Wikipedia (CC BY-SA)."""
import json,re,urllib.request,urllib.parse,sys,time
S="""Sender Langenberg|Sender Wendelstein|Sender Brocken|Sender Donnersberg|Sender Ochsenkopf|Sender Hornisgrinde|Sendeanlagen auf dem Großen Feldberg|Sender Hoher Meißner|Sender Biedenkopf|Sender Hardberg|Sender Inselsberg|Sender Teutoburger Wald|Sender Steinkimmen|Sender Torfhaus|Sender Dannenberg|Sender Bungsberg|Sender Flensburg|Sender Helpterberg|Sender Marlow|Sender Schwerin|Berliner Fernsehturm|Sender Scholzplatz|Sender Calau|Sender Wiederau|Fernsehturm Dresden|Sender Geyer|Sender Löbau|Sender Dequede|Sender Grünten|Sender Kreuzberg|Sender Dillberg|Sender Brotjacklriegel|Sender Hohe Linie|Sender Bamberg|Sender Raichberg|Sender Aalen|Sender Waldenburg|Sender Witthoh|Sender Blauen|Sender Freiburg-Lehen|Sender Feldberg|Sender Göttelborner Höhe|Sender Haardtkopf|Sender Linz am Rhein|Sender Koblenz|Sender Eifel|Sender Nordhelle|Sender Münster|Sender Kleve|Sender Bonn|Sender Olsberg|Sender Ederkopf|Sender Aachen-Stolberg|Sender Aurich|Sender Lingen|Sender Visselhövede|Sender Hamburg-Moorfleet|Sender Rimberg|Sender Würzberg|Sender Ulm-Ermingen|Sender Potzberg|Sender Kettrichhof|Olympiaturm|Sender Hoher Bogen|Sender Büttelberg|Sender Pfaffenberg|Sender Casekow|Sender Pritzwalk|Sender Belzig|Sender Garz|Sender Röbel|Sender Ronshausen|Sender Hohe Warte|Sender Keula|Sender Stuttgart-Degerloch|Fernsehturm Stuttgart|Sender Heidelstein|Sender Minden|Sender Bielstein|Sender Cuxhaven|Sender Heide|Sender Kiel|Sender Lübeck|Sender Niebüll|Sender Rosengarten|Fernmeldeturm Kulpenberg|Sender Wittenberg|Sender Remda|Sender Sonneberg|Sender Saalfeld|Sender Gera|Sender Weida""".split('|')
def api(ts):
    u='https://de.wikipedia.org/w/api.php?'+urllib.parse.urlencode(dict(action='query',prop='revisions|coordinates',rvprop='content',rvslots='main',redirects=1,titles='|'.join(ts),format='json',colimit='max'))
    for k in range(12):
        try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'longread-research/1.0 (generic)'}),timeout=60))['query']['pages'].values()
        except urllib.error.HTTPError as e: print(e.code,file=sys.stderr);time.sleep(10+8*k)
out=[]
for i in range(0,len(S),20):
    for p in api(S[i:i+20]):
        if 'revisions' not in p: print('miss',p['title'],file=sys.stderr);continue
        t=p['revisions'][0]['slots']['main']['*'];c=(p.get('coordinates') or [{}])[0]
        out.append(dict(t=p['title'],lat=c.get('lat'),lon=c.get('lon'),w=t))
    time.sleep(3)
json.dump(out,open('mastwiki.json','w'),ensure_ascii=False)
print(len(out),[o['t'] for o in out if not o['lat']])
