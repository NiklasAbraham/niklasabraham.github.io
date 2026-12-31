import json,re,time,urllib.request,os
D='/home/niklas/code/niklasabraham.github.io/bin/industry_article/cache/d/'
P=[]
for i in range(1,12): P+=json.load(open(D+f'ht{i}.json'))
for x in P:
    if x['lang']!='de': continue
    f=D+'hp/'+str(x['id'])+'.html'
    if os.path.exists(f): continue
    try: open(f,'wb').write(urllib.request.urlopen(urllib.request.Request(x['link'],headers={'User-Agent':'Mozilla/5.0'}),timeout=40).read())
    except Exception as e: print(x['link'],e,flush=True)
    time.sleep(.25)
print('done')
