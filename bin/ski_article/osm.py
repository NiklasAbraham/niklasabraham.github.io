#!/usr/bin/env python3
"""OpenSkiMap dump (ODbL) -> cache/areas.json (one row per operating downhill area) and cache/lifts.json, printed sums. Source files in ~/.cache/ski_article/openskimap."""
import json, sys
from collections import Counter, defaultdict
from pathlib import Path
S = Path.home() / ".cache/ski_article/openskimap"; H = Path(__file__).resolve().parent
def rows(f):
    with open(S / f) as fh:
        for ln in fh:
            if ln.startswith('{"geometry"'): yield json.loads(ln.rstrip().rstrip(","))
def mid(g):
    c = g["coordinates"]
    while isinstance(c[0], list):
        if not isinstance(c[0][0], list): return [sum(p[0] for p in c) / len(c), sum(p[1] for p in c) / len(c)]
        c = c[0]
    return c[:2]
out = []
for q in rows("ski_areas.geojson"):
    p = q["properties"]
    if "downhill" not in (p["activities"] or []) or p["status"] not in ("operating", None): continue
    st = p.get("statistics") or {}; L = st.get("lifts") or {}; R = ((st.get("runs") or {}).get("byActivity") or {}).get("downhill", {}).get("byDifficulty", {})
    lon, lat = mid(q["geometry"]); pl = p["places"][0] if p["places"] else {}
    out.append(dict(id=p["id"], name=p["name"], cc=pl.get("iso3166_1Alpha2"), reg=pl.get("iso3166_2"), lon=round(lon, 4), lat=round(lat, 4), lo=st.get("minElevation"), hi=st.get("maxElevation"), nlift=sum(v["count"] for v in (L.get("byType") or {}).values()), km=round(sum(v["lengthInKm"] for v in R.values()), 2), snow=round(sum(v["snowmakingLengthInKm"] for v in R.values()), 2)))
(H / "cache/areas.json").write_text(json.dumps(out, ensure_ascii=False))
A = [a for a in out if a["nlift"]]; print(len(out), "areas,", len(A), "with a lift"); c = Counter(a["cc"] for a in A); km = defaultdict(float); lk = Counter()
for a in A: km[a["cc"]] += a["km"]; lk[a["cc"]] += a["nlift"]
for k, n in c.most_common(32): print(k, n, "areas", lk[k], "lifts", round(km[k]), "km")
