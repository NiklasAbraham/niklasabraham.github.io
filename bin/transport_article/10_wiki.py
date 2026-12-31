import urllib.request,urllib.parse,json,time,os,sys
T=sys.argv[1].split('|'); lang=sys.argv[2] if len(sys.argv)>2 else 'de'
for t in T:
    for k in range(4):
        try:
            u=f"https://{lang}.wikipedia.org/w/api.php?"+urllib.parse.urlencode(dict(action='query',prop='extracts',explaintext=1,redirects=1,titles=t,format='json'))
            d=json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'rail-notes/1.0'}),timeout=40))
            p=list(d['query']['pages'].values())[0]; x=p.get('extract','')
            open('w_'+t.replace(' ','_')+'.txt','w').write(x); print(t,'->',p['title'],len(x)); break
        except Exception as e: time.sleep(6)
    time.sleep(2.5)
