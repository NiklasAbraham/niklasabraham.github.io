import json,sys,urllib.parse,urllib.request,time
for c in sys.argv[1:]:
    try: r=json.loads(urllib.request.urlopen(urllib.request.Request("https://commons.wikimedia.org/w/api.php?"+urllib.parse.urlencode(dict(action="query",format="json",list="categorymembers",cmtitle="Category:"+c,cmlimit=60,cmtype="file|subcat")),headers={"User-Agent":"photo-search-script/1.0 (static article build)"}),timeout=20).read()); print("##",c,"|"," ; ".join(x["title"].replace("File:","") for x in r["query"]["categorymembers"])[:2300])
    except Exception as e: print("##",c,e)
    time.sleep(.4)
