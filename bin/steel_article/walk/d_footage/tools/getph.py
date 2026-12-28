import json,urllib.request,time,sys
UA={"User-Agent":"media-research/1.0"}
res=json.load(open("../cache/ii.json"))
want=dict(a.split("=",1) for a in sys.argv[1:])
for k,prefix in want.items():
    t=[x for x in res if x.startswith(prefix)][0]
    import os
    if os.path.exists(f"../cache/dl/p_{k}.jpg"): continue
    for i in range(4):
        try: open(f"../cache/dl/p_{k}.jpg","wb").write(urllib.request.urlopen(urllib.request.Request(res[t]["thumb"],headers=UA),timeout=60).read()); print("ok",k,flush=True); break
        except Exception as e: print("ERR",k,e,flush=True); time.sleep(15)
    time.sleep(3)
