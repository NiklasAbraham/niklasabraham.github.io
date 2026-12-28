import sys,json,urllib.request,urllib.parse,time,re
API="https://commons.wikimedia.org/w/api.php"
UA={"User-Agent":"media-research/1.0"}
def get(p):
    p.update(format="json",formatversion="2",maxlag="5")
    for i in range(5):
        try:
            d=json.load(urllib.request.urlopen(urllib.request.Request(API+"?"+urllib.parse.urlencode(p),headers=UA),timeout=40))
            if "error" not in d: return d
            print("apierr",d["error"].get("code"),flush=True)
        except Exception as e:
            print("ERR",e,flush=True)
        time.sleep(20*(i+1))
    return {}
def strip(s): return re.sub(r"\s+"," ",re.sub(r"<[^>]+>","",s or "")).strip()
def members(cat):
    cont={}; files=[]; subs=[]
    while True:
        d=get(dict(action="query",list="categorymembers",cmtitle="Category:"+cat,cmlimit=500,cmtype="file|subcat",**cont))
        for m in d.get("query",{}).get("categorymembers",[]):
            (subs if m["ns"]==14 else files).append(m["title"])
        time.sleep(1.2)
        if "continue" in d and len(files)<1500: cont=d["continue"]
        else: return files,subs
seen=set(); vids={}; allf={}
roots=sys.argv[2:]; depth=int(sys.argv[1])
queue=[(c,0) for c in roots]
n=0
while queue and n<350:
    c,k=queue.pop(0)
    if c in seen: continue
    seen.add(c); n+=1
    f,s=members(c)
    v=[x for x in f if re.search(r"\.(webm|ogv|ogg|mpg|mpeg)$",x,re.I)]
    for x in v:
        if x not in vids: vids[x]=c; print("V",c,"|",x[5:],flush=True)
    print("C",k,c,len(f),len(v),len(s),flush=True)
    for x in f: allf.setdefault(c,[]).append(x)
    json.dump(allf,open("../cache/files_%s.json"%roots[0].replace(" ","_"),"w"))
    if k<depth:
        queue+= [(x[9:],k+1) for x in s]
