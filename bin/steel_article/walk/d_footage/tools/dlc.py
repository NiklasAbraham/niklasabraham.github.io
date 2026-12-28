import json,urllib.request,time,re
UA={"User-Agent":"media-research/1.0"}
d=json.load(open("../vinfo.json"))
names={"Vicart":"c_vicart","East Chicago":"c_eastchi","Выпуск":"c_tap","Nieuwe":"c_nl1967","Inland":"c_inland"}
for pg in d["query"]["pages"]:
    n=[v for k,v in names.items() if k in pg["title"]][0]
    ders=pg["videoinfo"][0]["derivatives"]
    w=[x for x in ders if x.get("transcodekey","").startswith("480p")] or [x for x in ders if x.get("transcodekey","").startswith("360p")]
    for i in range(6):
        try:
            open(n+".video","wb").write(urllib.request.urlopen(urllib.request.Request(w[0]["src"],headers=UA),timeout=120).read()); print("ok",n,flush=True); break
        except Exception as e: print("ERR",n,e,flush=True); time.sleep(25)
    time.sleep(8)
