import json,urllib.request,urllib.parse,time,re
UA={"User-Agent":"media-research/1.0"}
pages={"en":["Steelmaking","Blast furnace","Coke (fuel)","Sintering","Torpedo car","Basic oxygen steelmaking","Continuous casting","Hot rolling","Rolling (metalworking)","Electric arc furnace","Steel mill","Ladle (metallurgy)","Ironworks","Pig iron"],"de":["Hochofen","Kokerei","Walzwerk","Stranggießen","Sinteranlage","Torpedopfannenwagen","LD-Verfahren","Stahlwerk","Warmwalzen","Lichtbogenofen","Hüttenwerk","Sekundärmetallurgie"],"nl":["Hoogoven","Staal","Cokesfabriek"],"fr":["Haut fourneau","Aciérie","Laminoir","Coulée continue","Cokerie"],"ja":["高炉","製鉄所","圧延","連続鋳造","転炉"],"ru":["Доменная печь","Прокатный стан","Кислородный конвертер","Непрерывная разливка стали"],"zh":["炼钢","高炉","轧钢"],"cs":["Vysoká pec"],"pl":["Walcownia","Wielki piec"]}
seen=set()
for lang,l in pages.items():
    for i in range(0,len(l),10):
        p=dict(action="query",format="json",formatversion="2",titles="|".join(l[i:i+10]),prop="images",imlimit=500,redirects=1)
        try: d=json.load(urllib.request.urlopen(urllib.request.Request(f"https://{lang}.wikipedia.org/w/api.php?"+urllib.parse.urlencode(p),headers=UA),timeout=30))
        except Exception as e: print("ERR",lang,e); continue
        for pg in d["query"]["pages"]:
            for im in pg.get("images",[]):
                t=im["title"].split(":",1)[1]
                if re.search(r"\.(webm|ogv|mpg)$",t,re.I) and t not in seen: seen.add(t); print(lang,pg["title"],"|",t,flush=True)
        time.sleep(1.5)
