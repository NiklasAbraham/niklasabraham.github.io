import sys,json,urllib.request,urllib.parse,time
UA={"User-Agent":"media-research/1.0"}
def s(q):
    u="https://archive.org/advancedsearch.php?"+urllib.parse.urlencode([("q",q),("rows","100"),("output","json")]+[("fl[]",f) for f in "identifier title year licenseurl collection color".split()])
    d=json.load(urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=60))
    for x in d["response"]["docs"]:
        c=str(x.get("collection"))
        print(x["identifier"],"|",str(x.get("title"))[:90],"|",x.get("year"),"|",(x.get("licenseurl") or "")[-25:],"|",x.get("color"),"|",",".join(k for k in ("prelinger","FedFlix","usgovfilms") if k in c))
def files(i):
    d=json.load(urllib.request.urlopen(urllib.request.Request("https://archive.org/metadata/"+i,headers=UA),timeout=60))
    m=d["metadata"]; print("##",i,"|",m.get("title"),"|",m.get("date") or m.get("year"),"|",m.get("licenseurl"),"|",m.get("color"),"|",m.get("sponsor") or m.get("creator"))
    print("  ",str(m.get("rights",""))[:200],"|",str(m.get("description",""))[:600])
    for f in d["files"]:
        if f["name"].lower().endswith((".mp4",".mpg",".mpeg",".mov",".ogv",".avi")): print("   ",f["name"],f.get("format"),int(f.get("size",0))//10**6,"MB",f.get("width"),f.get("height"),f.get("length"))
if sys.argv[1]=="s":
    for q in sys.argv[2:]: print("===",q); s(q); time.sleep(1)
else:
    for i in sys.argv[2:]: files(i); time.sleep(1)
