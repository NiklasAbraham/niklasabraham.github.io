import sys,json,urllib.request,urllib.parse,time,re
API="https://commons.wikimedia.org/w/api.php"
UA={"User-Agent":"media-research/1.0"}
def get(p):
    p.update(format="json",formatversion="2")
    for i in range(4):
        try:
            return json.load(urllib.request.urlopen(urllib.request.Request(API+"?"+urllib.parse.urlencode(p),headers=UA),timeout=40))
        except Exception as e:
            time.sleep(5*(i+1)); err=e
    print("ERR",err); return {}
def strip(s): return re.sub(r"<[^>]+>","",s or "").strip()
def search(q,typ="video",n=30):
    d=get(dict(action="query",generator="search",gsrsearch=f"filetype:{typ} {q}",gsrnamespace=6,gsrlimit=n,prop="imageinfo",iiprop="url|size|extmetadata|mime"))
    if "error" in d or "warnings" in d: print(str(d.get("error") or d.get("warnings"))[:300])
    for pg in sorted(d.get("query",{}).get("pages",[]),key=lambda x:x.get("index",0)):
        ii=pg["imageinfo"][0]; m=ii.get("extmetadata",{})
        print(f'{pg["title"][5:]} | {ii.get("width")}x{ii.get("height")} {int(ii.get("duration",0) or 0)}s | {m.get("LicenseShortName",{}).get("value","?")} | {strip(m.get("Artist",{}).get("value",""))[:30]} | {strip(m.get("DateTimeOriginal",{}).get("value",""))[:12]}')
typ=sys.argv[1]; n=int(sys.argv[2])
for q in sys.argv[3:]:
    print("=== ",q); search(q,typ,n); time.sleep(1)
