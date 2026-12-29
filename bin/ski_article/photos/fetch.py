#!/usr/bin/env python3
"""Fetches named files from Wikimedia Commons into candidates.json: fetch.py <file with "group|File title" lines>. Same licences and folder as find.py."""
import json, re, sys, time, urllib.parse, urllib.request, urllib.error
from pathlib import Path
P = Path(__file__).resolve().parent; UA = {"User-Agent": "photo-search-script/1.0 (static article build)"}
def get(u):
    for i in range(5):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=40).read()
        except urllib.error.HTTPError as e:
            if e.code != 429: raise
            time.sleep(8 * (i + 1))
f = P / "candidates.json"
for ln in open(sys.argv[1], encoding="utf-8"):
    if "|" not in ln: continue
    group, t = ln.strip().split("|", 1); C = json.loads(f.read_text()); 
    if any(c["title"] == t.replace("_", " ") for c in C): continue
    r = json.loads(get("https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(dict(action="query", format="json", titles="File:" + t, prop="imageinfo", iiprop="url|extmetadata|size", iiurlwidth=1280)))); p = list(r["query"]["pages"].values())[0]
    if "imageinfo" not in p: print("missing", t); continue
    i = p["imageinfo"][0]; m = i["extmetadata"]; g = lambda x: re.sub(r"\s+", " ", re.sub("<[^>]+>", "", m.get(x, {}).get("value", ""))).strip(); lic = g("LicenseShortName")
    if not re.match(r"(CC0|Public domain|CC BY(-SA)? [\d.]+)", lic): print("licence", lic, t); continue
    ident = f"{group}_{sum(c['group'] == group for c in C):02d}"; (P / f"cache/{ident}.jpg").write_bytes(get(i.get("thumburl") or i["url"])); time.sleep(1)
    C.append(dict(id=ident, group=group, file=f"cache/{ident}.jpg", title=p["title"][5:], author=g("Artist"), licence=lic, licence_url=g("LicenseUrl"), page=i["descriptionurl"], desc=g("ImageDescription")[:300], date=g("DateTimeOriginal")[:20])); f.write_text(json.dumps(C, ensure_ascii=False, indent=1)); print(ident, t[:80], "|", lic)
