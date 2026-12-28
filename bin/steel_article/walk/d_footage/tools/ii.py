import json,urllib.request,urllib.parse,time,re,sys
UA={"User-Agent":"media-research/1.0"}
def strip(s): return re.sub(r"\s+"," ",re.sub(r"<[^>]+>","",s or "")).strip()
def query(titles,width=1920):
    p=dict(action="query",format="json",formatversion="2",titles="|".join("File:"+t for t in titles),prop="imageinfo",iiprop="url|size|extmetadata",iiurlwidth=width)
    for i in range(8):
        try: return json.load(urllib.request.urlopen(urllib.request.Request("https://commons.wikimedia.org/w/api.php?"+urllib.parse.urlencode(p),headers=UA),timeout=30))
        except Exception as e: print("ERR",e,flush=True); time.sleep(15)
res=json.load(open("../cache/ii.json")) if __import__("os").path.exists("../cache/ii.json") else {}
d=query([t.replace("_"," ") for t in sys.argv[1:]])
for pg in d["query"]["pages"]:
    if "imageinfo" not in pg: print("MISSING",pg["title"]); continue
    v=pg["imageinfo"][0]; m=v.get("extmetadata",{}); g=lambda k:strip(m.get(k,{}).get("value",""))
    t=pg["title"][5:]
    res[t]=dict(w=v["width"],h=v["height"],lic=g("LicenseShortName"),author=g("Artist")[:90],date=g("DateTimeOriginal")[:20],desc=g("ImageDescription")[:300],thumb=v.get("thumburl"),page=v.get("descriptionurl"))
    print(t,"|",v["width"],v["height"],"|",res[t]["lic"],"|",res[t]["author"][:30],"|",res[t]["date"][:10],"|",res[t]["desc"][:130])
json.dump(res,open("../cache/ii.json","w"),ensure_ascii=False,indent=1)
