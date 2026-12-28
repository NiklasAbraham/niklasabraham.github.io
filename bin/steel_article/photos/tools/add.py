# usage: add.py < entries  ; line: key|id|group|station|rank|year|place|crop|what   (key = store key or "File:...")
import sys,os,json,io
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from c import *
store=json.load(open(ROOT+'/thumbs/store.json'))
cj=ROOT+'/candidates.json'
C=json.load(open(cj)) if os.path.exists(cj) else []
for line in sys.stdin:
    if not line.strip(): continue
    key,i,group,station,rank,year,place,crop,what=line.rstrip('\n').split('|',8)
    title=key if key.startswith('File:') else store[key]['t']
    title='File:'+title.split(':',1)[1]
    try:
        d=api(titles=title,iiurlwidth=1920,**IIP)
        x=info(d['query']['pages'].values())[0]
        if not ok(x['lic']): print('LICENCE',i,x['lic']); continue
        data=get(x['thumb'] if x['w']>1920 else x['url'])
        im=Image.open(io.BytesIO(data)); im.load()
        rel=f'cache/{i}.jpg' if im.format=='JPEG' else f'cache/{i}.{im.format.lower()}'
        open(ROOT+'/'+rel,'wb').write(data)
    except Exception as e: print('FAIL',i,e); continue
    lu=x['licurl'] or ('https://creativecommons.org/publicdomain/mark/1.0/' if 'public' in x['lic'].lower() else '')
    C=[c for c in C if c['id']!=i]
    C.append(dict(id=i,group=group,station=station,file=rel,width=im.width,height=im.height,title=title[5:],author=x['author'] or x['credit'],year=year or x['date'],licence=x['lic'],licence_url=lu,page=x['page'],seen=what,place=place,rank=int(rank),crop=crop))
    C.sort(key=lambda c:c['id'])
    json.dump(C,open(cj,'w'),indent=1,ensure_ascii=False)
    print('ok',i,im.width,im.height,x['lic'],'|',x['author'][:40],'|',x['date'][:25],'|',x['desc'][:220])
