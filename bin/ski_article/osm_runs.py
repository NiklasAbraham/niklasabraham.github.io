#!/usr/bin/env python3
"""Downhill runs of OpenSkiMap -> cache/hyps.json: km of run per 50 m of height and country, all and with a snowmaking tag; cache/area_heights.json: length-weighted height quantiles per ski area. About 40 s."""
import json, math
from collections import defaultdict
from pathlib import Path
S = Path.home() / ".cache/ski_article/openskimap"; H = Path(__file__).resolve().parent
hy, sm = defaultdict(lambda: defaultdict(float)), defaultdict(lambda: defaultdict(float)); ar = defaultdict(lambda: defaultdict(float)); info = {}; steep = defaultdict(lambda: defaultdict(list)); n = 0
try: import orjson; loads = orjson.loads
except ImportError: loads = json.loads
for ln in open(S / "runs.geojson", "rb"):
    if b'"downhill"' not in ln or not ln.startswith(b'{"geometry"'): continue
    q = loads(ln.rstrip().rstrip(b",")); p = q["properties"]
    if "downhill" not in (p.get("uses") or []) or p.get("status") not in ("operating", None) or p.get("grooming") == "backcountry" or p.get("difficulty") == "freeride": continue
    e = p.get("elevationProfile"); pl = p.get("places") or []
    if not e or not pl or q["geometry"]["type"] != "LineString": continue
    cc = pl[0]["iso3166_1Alpha2"]; h, d = e["heights"], e["resolution"] / 1000; n += 1
    for a, b in zip(h, h[1:]):
        k = int((a + b) / 2 // 50 * 50); hy[cc][k] += d
        if p.get("snowmaking"): sm[cc][k] += d
        for s in p.get("skiAreas") or []: ar[s["properties"]["id"]][k] += d
    for s in p.get("skiAreas") or []: info[s["properties"]["id"]] = (s["properties"]["name"], cc)
    if len(h) > 4 and p.get("difficulty"): steep[cc][p["difficulty"]].append(round((max(h) - min(h)) / (d * 1000 * (len(h) - 1)) * 100, 1))
(H / "cache/hyps.json").write_text(json.dumps(dict(all=hy, snow=sm)))
def qu(t, u):
    s, c = sum(t.values()), 0
    for k in sorted(t):
        c += t[k]
        if c >= u * s: return k + 25
(H / "cache/area_heights.json").write_text(json.dumps({i: dict(name=info[i][0], cc=info[i][1], km=round(sum(t.values()), 1), q10=qu(t, .1), q50=qu(t, .5), q90=qu(t, .9)) for i, t in ar.items()}, ensure_ascii=False))
import statistics as st
print(n, "runs")
for c in "AT CH FR IT DE ES NO SE SI SK CZ PL BG RO".split():
    t = hy[c]; s = sum(t.values()); print(c, round(s), "km; median height", qu(t, .5), "; below 1500 m", f"{sum(v for k, v in t.items() if k < 1500) / s:.0%}", "; snowmaking tag", f"{sum(sm[c].values()) / s:.0%}", {k: st.median(v) for k, v in steep[c].items() if len(v) > 30})
