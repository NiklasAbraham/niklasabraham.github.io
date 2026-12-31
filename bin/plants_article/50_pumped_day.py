"""One real day of German pumped storage and day-ahead price, from SMARD (Bundesnetzagentur), CC BY 4.0.
4169 = day-ahead price DE-LU, 4070 = generation pumped storage, 4387 = consumption pumped storage. Quarter hours."""
import json,sys,urllib.request as U,datetime as D,zoneinfo
z=zoneinfo.ZoneInfo('Europe/Berlin'); B='https://www.smard.de/app/chart_data'
def get(u): return json.load(U.urlopen(U.Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=60))
def series(f,reg,a,b):
    out={}
    for ts in get(f'{B}/{f}/{reg}/index_quarterhour.json')['timestamps']:
        if a-8*864e5<=ts<=b:
            for t,v in get(f'{B}/{f}/{reg}/{f}_{reg}_quarterhour_{ts}.json')['series']:
                if a<=t<b and v is not None: out[t]=v
    return out
def ms(s): return int(D.datetime.fromisoformat(s).replace(tzinfo=z).timestamp()*1000)
if __name__=='__main__':
    a,b=ms(sys.argv[1]),ms(sys.argv[2])
    p=series(4169,'DE-LU',a,b); g=series(4070,'DE',a,b); c=series(4387,'DE',a,b)
    if len(sys.argv)>3:
        T=sorted(p); json.dump({'day':sys.argv[1],'price':[p[t] for t in T],'gen':[round(g[t]*4) for t in T],'pump':[round(c[t]*4) for t in T]},open(sys.argv[3],'w'))
        print(len(T),sum(g[t] for t in T)/1000,sum(c[t] for t in T)/1000,min(p.values()),max(p.values())); sys.exit()
    d={}
    for t in p: d.setdefault(D.datetime.fromtimestamp(t/1000,z).date(),[]).append(t)
    r=[(round(max(p[t] for t in T)-min(p[t] for t in T)),str(k),k.strftime('%a'),min(p[t] for t in T),max(p[t] for t in T),round(sum(c.get(t,0) for t in T)/1000,1),round(sum(g.get(t,0) for t in T)/1000,1),round(max(c.get(t,0) for t in T)*4),round(max(g.get(t,0) for t in T)*4)) for k,T in d.items()]
    for x in sorted(r,reverse=True)[:16]: print(x)
