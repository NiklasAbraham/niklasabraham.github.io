"""Telecom cables under the sea from OpenStreetMap (ODbL, Overpass query in cache/e/osmcab.json, 31 Dec 2026) -> assets/radio-article/cables.json"""
import json,math,os
R=os.path.dirname(os.path.abspath(__file__));d=json.load(open(R+'/cache/e/osmcab.json'))['elements']
OLD=('TAT','PTAT','CANTAT','SEA ME WE2','I2i-old','umbilical','ARIANE 2','AMERICAS 2')
def rdp(p,e):
    if len(p)<3:return p
    a,b=p[0],p[-1];dx,dy=b[0]-a[0],b[1]-a[1];n=math.hypot(dx,dy) or 1e-9
    k,m=max(((i,abs((q[0]-a[0])*dy-(q[1]-a[1])*dx)/n) for i,q in enumerate(p[1:-1],1)),key=lambda t:t[1])
    return [a,b] if m<e else rdp(p[:k+1],e)[:-1]+rdp(p[k:],e)
def L(g):
    s=0
    for a,b in zip(g,g[1:]):
        x=math.radians(b[0]-a[0])*math.cos(math.radians((a[1]+b[1])/2));s+=6371*math.hypot(x,math.radians(b[1]-a[1]))
    return s
out=[];tot=0
for e in d:
    t=e['tags'];n=t.get('name','')
    if any(n.startswith(o) or o in n for o in OLD) or t.get('disused')=='yes' or t.get('abandoned')=='yes':continue
    g=[(q['lon'],q['lat']) for q in e['geometry']]
    km=L(g)
    if km<15:continue
    tot+=km;out.append([n,round(km),[round(v,2) for q in rdp(g,0.05) for v in q]])
out.sort(key=lambda o:-o[1])
os.makedirs(R+'/../../assets/radio-article',exist_ok=True)
json.dump(out,open(R+'/../../assets/radio-article/cables.json','w'),ensure_ascii=False,separators=(',',':'))
print(len(out),round(tot),os.path.getsize(R+'/../../assets/radio-article/cables.json'))
