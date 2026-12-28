import json,urllib.request,urllib.parse,time,sys
UA={"User-Agent":"media-research/1.0"}
out=open("../cache/openverse.jsonl","a")
for spec in sys.argv[1:]:
    st,q=spec.split("|")
    u="https://api.openverse.org/v1/images/?"+urllib.parse.urlencode(dict(q=q,license="by,by-sa,cc0,pdm",page_size=20))
    try: d=json.load(urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=30))
    except Exception as e: print("ERR",q,e); time.sleep(10); continue
    print("==",st,q,d.get("result_count"),flush=True)
    for r in d.get("results",[]):
        w,h=r.get("width") or 0,r.get("height") or 0
        if w<1000 or w<h*1.15: continue
        r2=dict(st=st,title=r.get("title"),url=r["url"],page=r.get("foreign_landing_url"),author=r.get("creator"),lic=(r["license"]+" "+(r.get("license_version") or "")).strip(),w=w,h=h,src=r.get("source"),thumb=r.get("thumbnail"))
        out.write(json.dumps(r2)+"\n"); print(r2["src"],w,h,r2["lic"],"|",(r2["title"] or "")[:70],"|",r2["author"])
    time.sleep(3.5)
