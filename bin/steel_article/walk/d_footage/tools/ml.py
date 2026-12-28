import json,urllib.request,urllib.parse,time,re
UA={"User-Agent":"media-research/1.0"}
def j(u):
    for i in range(3):
        try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=30))
        except Exception as e: print("ERR",e,flush=True); time.sleep(12)
    return {}
pages=[("de","Torpedopfannenwagen"),("de","LD-Verfahren"),("de","Stranggießen"),("de","Sekundärmetallurgie"),("de","Warmwalzwerk"),("de","Coil"),("de","Pfannenofen"),("de","Kokerei"),("de","Hüttenwerk"),("en","Basic oxygen steelmaking"),("en","Torpedo car"),("en","Continuous casting"),("de","Konverter (Metallurgie)"),("de","Roheisen"),("de","Walzwerk"),("en","Rolling (metalworking)")]
for lang,t in pages:
    d=j(f"https://{lang}.wikipedia.org/api/rest_v1/page/media-list/"+urllib.parse.quote(t.replace(" ","_"),safe=""))
    names=[i["title"] for i in d.get("items",[]) if i.get("title") and re.search(r"\.(jpe?g|webm|ogv)$",i["title"],re.I)]
    print("##",lang,t,"::"," ; ".join(n.split(":",1)[1] for n in names),flush=True)
    time.sleep(2)
