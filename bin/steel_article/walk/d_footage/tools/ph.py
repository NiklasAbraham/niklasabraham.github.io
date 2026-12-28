import sys,json,time
exec(open("search.py").read().split("typ=sys.argv[1]")[0])
out=open("../cache/photos.jsonl","a")
for spec in sys.argv[1:]:
    st,kind,q=spec.split("|",2)
    p=dict(action="query",prop="imageinfo",iiprop="url|size|extmetadata|mime",iiurlwidth=1920,gsrnamespace=6,gcmtype="file")
    if kind=="c": p.update(generator="categorymembers",gcmtitle="Category:"+q,gcmlimit=80); del p["gsrnamespace"]
    else: p.pop("gcmtype"); p.update(generator="search",gsrsearch="filetype:bitmap "+q,gsrlimit=40)
    d=get(p)
    pages=sorted(d.get("query",{}).get("pages",[]),key=lambda x:x.get("index",0))
    if "error" in d: print("err",q,d["error"].get("code"))
    n=0
    for pg in pages:
        ii=(pg.get("imageinfo") or [None])[0]
        if not ii or ii.get("width",0)<1600 or ii.get("width",0)<ii.get("height",0)*1.15: continue
        m=ii.get("extmetadata",{}); g=lambda k:strip(m.get(k,{}).get("value",""))
        lic=g("LicenseShortName")
        if "NC" in lic or "ND" in lic or not lic: continue
        out.write(json.dumps(dict(st=st,q=q,title=pg["title"],w=ii["width"],h=ii["height"],lic=lic,author=g("Artist")[:80],date=g("DateTimeOriginal")[:20],desc=g("ImageDescription")[:200],thumb=ii.get("thumburl"),page=ii.get("descriptionurl")))+"\n"); n+=1
    out.flush(); print(st,q,len(pages),n,flush=True)
    time.sleep(7)
