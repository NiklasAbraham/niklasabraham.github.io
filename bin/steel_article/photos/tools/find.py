import sys,os,json,io
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from c import *
tag=sys.argv[1]; qs=sys.argv[2:]
items=[]; store=json.load(open(ROOT+'/thumbs/store.json')) if os.path.exists(ROOT+'/thumbs/store.json') else {}
n=0
for q in qs:
    res=search(q,n=int(os.environ.get('N','8')),minw=int(os.environ.get('MINW','1500')))
    print('##',q,len(res))
    for x in res:
        key=f'{tag}{n}'; n+=1; store[key]=x
        try: im=Image.open(io.BytesIO(get(x['thumb']))); 
        except Exception as e: im=None
        print(key,x['t'][5:90],f"{x['w']}x{x['h']}",x['lic'])
        items.append(((f"{key} {x['w']}x{x['h']} {x['lic']}",x['t'][5:45]),im))
json.dump(store,open(ROOT+'/thumbs/store.json','w'))
if items: sheet(items,f'{ROOT}/thumbs/{tag}.png',cols=6)
