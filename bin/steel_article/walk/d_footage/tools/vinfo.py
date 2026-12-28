import json,urllib.request,urllib.parse,time,re,sys
UA={"User-Agent":"media-research/1.0"}
titles=["File:"+t for t in sys.argv[1:]]
p=dict(action="query",format="json",formatversion="2",titles="|".join(titles),prop="videoinfo",viprop="url|size|extmetadata|derivatives")
for i in range(8):
    try:
        d=json.load(urllib.request.urlopen(urllib.request.Request("https://commons.wikimedia.org/w/api.php?"+urllib.parse.urlencode(p),headers=UA),timeout=30)); break
    except Exception as e: print("ERR",e); time.sleep(20)
json.dump(d,open("../cache/vinfo.json","w"))
for pg in d["query"]["pages"]:
    v=pg.get("videoinfo",[{}])[0]; m=v.get("extmetadata",{})
    g=lambda k:re.sub(r"<[^>]+>","",m.get(k,{}).get("value",""))[:200]
    print(pg["title"],"|",v.get("width"),v.get("height"),v.get("duration"),"|",g("LicenseShortName"),"|",g("Artist"),"|",g("DateTimeOriginal"),"|",g("ImageDescription"),"|",v.get("descriptionurl"))
    for x in v.get("derivatives",[]): print("    ",x.get("transcodekey"),x.get("width"),x.get("src"))
