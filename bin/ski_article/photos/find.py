#!/usr/bin/env python3
"""Searches Wikimedia Commons: find.py <group> "<query>" [n] -> photos/cache/<group>_NN.jpg (1200 px) and photos/candidates.json. Only CC0, public domain, CC BY, CC BY-SA."""
import json, re, sys, time, urllib.parse, urllib.request
from pathlib import Path
P = Path(__file__).resolve().parent; (P / "cache").mkdir(exist_ok=True); UA = {"User-Agent": "photo-search-script/1.0 (static article build)"}
def get(u):
    for i in range(4):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=40).read()
        except urllib.error.HTTPError as e:
            if e.code != 429: raise
            time.sleep(12 * (i + 1))
    raise RuntimeError("429")
group, q, n = sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 6
f = P / "candidates.json"; C = json.loads(f.read_text()) if f.exists() else []; have = {c["page"] for c in C}; k = sum(c["group"] == group for c in C)
for t in range(6):
    r = json.loads(get("https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(dict(action="query", format="json", generator="search", gsrsearch=q + " filetype:bitmap", gsrnamespace=6, gsrlimit=n * 3, prop="imageinfo", iiprop="url|extmetadata|size", iiurlwidth=1280))))
    if "error" not in r: break
    time.sleep(10)
if "query" not in r: print(group, "no result", str(r)[:200])
for p in sorted(r.get("query", {}).get("pages", {}).values(), key=lambda p: p["index"]):
    i = p["imageinfo"][0]; m = i["extmetadata"]; g = lambda x: re.sub(r"\s+", " ", re.sub("<[^>]+>", "", m.get(x, {}).get("value", ""))).strip(); lic = g("LicenseShortName")
    if not re.match(r"(CC0|Public domain|CC BY(-SA)? [\d.]+)", lic) or i["descriptionurl"] in have or i["width"] < 900: continue
    ident = f"{group}_{k:02d}"; k += 1; (P / f"cache/{ident}.jpg").write_bytes(get(i.get("thumburl") or i["url"])); time.sleep(1.2)
    C.append(dict(id=ident, group=group, file=f"cache/{ident}.jpg", title=p["title"][5:], author=g("Artist"), licence=lic, licence_url=g("LicenseUrl"), page=i["descriptionurl"], desc=g("ImageDescription")[:300], date=g("DateTimeOriginal")[:20])); n -= 1; f.write_text(json.dumps(C, ensure_ascii=False, indent=1)); print(ident, p["title"][5:90], "|", lic)
    if not n: break
f.write_text(json.dumps(C, ensure_ascii=False, indent=1))
