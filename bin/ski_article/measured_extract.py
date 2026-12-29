#!/usr/bin/env python3
"""OpenSkiMap dump of 29 Dec 2026 -> ~/.cache/ski_article/measured/{runs,lifts,areas}.pkl, one row per downhill run, lift and area (about a minute, one core).
Gradients come from the 25 m elevation profile of the dump: mean = drop over length; g100 = steepest stretch of 100 m, g200 of 200 m. Direction = sum of the downhill steps of the run (east, north), so it is the way the run descends."""
import json, math, pickle, sys
from pathlib import Path
import numpy as np
try: import orjson; loads = orjson.loads
except ImportError: loads = json.loads
S = Path.home() / ".cache/ski_article/openskimap"; O = Path.home() / ".cache/ski_article/measured"
def feats(f, need=b""):
    for ln in open(S / f, "rb"):
        if ln.startswith(b'{"geometry"') and need in ln: yield loads(ln.rstrip().rstrip(b","))
def cc(p): q = p.get("places") or []; return (q[0]["iso3166_1Alpha2"], q[0]["iso3166_2"]) if q else (None, None)
def ids(p): return [s["properties"]["id"] for s in p.get("skiAreas") or []]
def runs():
    out = []
    for q in feats("runs.geojson", b'"downhill"'):
        p = q["properties"]
        if "downhill" not in (p.get("uses") or []) or q["geometry"]["type"] != "LineString": continue
        c = np.array([(x[0], x[1], x[2] if len(x) > 2 else np.nan) for x in q["geometry"]["coordinates"]], float); e = p.get("elevationProfile")
        if len(c) < 2: continue
        kx = 111320 * math.cos(math.radians(c[0, 1])); dx, dy = np.diff(c[:, 0]) * kx, np.diff(c[:, 1]) * 110950; L = np.hypot(dx, dy); r = dict(id=p["id"], name=p.get("name"), ref=p.get("ref"), cc=cc(p)[0], reg=cc(p)[1], lon=c[:, 0].mean(), lat=c[:, 1].mean(), dif=p.get("difficulty"), conv=p.get("difficultyConvention"), groom=p.get("grooming"), status=p.get("status"), snow=p.get("snowmaking"), lit=p.get("lit"), glad=p.get("gladed"), uses=p.get("uses"), areas=ids(p), an=[s["properties"]["name"] for s in p.get("skiAreas") or []], len=float(L.sum()))
        if e and len(e["heights"]) > 1:
            z, d = np.array(e["heights"], float), e["resolution"]; r.update(top=z.max(), bot=z.min(), drop=float(z.max() - z.min()), res=d, n=len(z))
            for w in (100, 200):
                k = max(1, round(w / d)); r[f"g{w}"] = float(np.abs(z[k:] - z[:-k]).max() / (k * d) * 100) if len(z) > k else np.nan
            g = np.abs(np.diff(z)) / d * 100; r["hist"] = np.bincount(np.clip(g // 5, 0, 24).astype(int), minlength=25) * d
        dz = np.diff(c[:, 2]); ok = np.isfinite(dz) & (L > 0); s = -np.sign(dz[ok]); r["e"], r["nn"] = float((dx[ok] * s).sum()), float((dy[ok] * s).sum())
        # length by direction of descent, 16 compass sectors, over steps of the simplified line of about 75 m
        cum = np.r_[0, np.cumsum(L)]; m = max(1, int(cum[-1] // 75)); t = np.linspace(0, cum[-1], m + 1); X, Y, Z = (np.interp(t, cum, v) for v in (np.r_[0, np.cumsum(dx)], np.r_[0, np.cumsum(dy)], np.nan_to_num(c[:, 2])))
        a, b, h = np.diff(X), np.diff(Y), np.diff(Z); sg = -np.sign(h); az = (np.degrees(np.arctan2(a * sg, b * sg)) + 360) % 360; w = np.hypot(a, b); st = np.abs(h) / np.maximum(w, 1) > .08
        r["rose"] = np.bincount(((az[st] + 11.25) // 22.5).astype(int) % 16, w[st], minlength=16) if st.any() else np.zeros(16); r["ends"] = c.astype(np.float64); out.append(r)
    return out
def lifts():
    out = []
    for q in feats("lifts.geojson"):
        p, g = q["properties"], q["geometry"]; c = g["coordinates"]; c = [x for y in c for x in y] if g["type"] == "MultiLineString" else c
        c = np.array([(x[0], x[1], x[2] if len(x) > 2 else np.nan) for x in c], float); kx = 111320 * math.cos(math.radians(c[0, 1])); L = np.hypot(np.diff(c[:, 0]) * kx, np.diff(c[:, 1]) * 110950).sum()
        out.append(dict(id=p["id"], name=p["name"], type=p["liftType"], status=p["status"], cc=cc(p)[0], reg=cc(p)[1], lon=c[:, 0].mean(), lat=c[:, 1].mean(), len=float(L), top=np.nanmax(c[:, 2]) if np.isfinite(c[:, 2]).any() else np.nan, bot=np.nanmin(c[:, 2]) if np.isfinite(c[:, 2]).any() else np.nan, cap=p["capacity"], occ=p["occupancy"], dur=p["duration"], det=p["detachable"], bub=p["bubble"], heat=p["heating"], start=p["startDate"], areas=ids(p), act=sorted({a for s in p.get("skiAreas") or [] for a in s["properties"].get("activities") or []}), an=[s["properties"]["name"] for s in p.get("skiAreas") or []], a=c[0], b=c[-1]))
    return out
def areas():
    out = []
    for q in feats("ski_areas.geojson"):
        p = q["properties"]; st = p.get("statistics") or {}; g = q["geometry"]["coordinates"]
        while isinstance(g[0], list): g = np.array(g[0] if isinstance(g[0][0], list) else g, dtype=object); g = list(np.mean([x[:2] for x in g], 0)) if not isinstance(g[0][0], list) else list(g)
        out.append(dict(id=p["id"], name=p["name"], act=p["activities"] or [], status=p["status"], cc=cc(p)[0], reg=cc(p)[1], lon=g[0], lat=g[1], st=st, src=p.get("sources")))
    return out
if __name__ == "__main__":
    O.mkdir(exist_ok=True)
    for n in sys.argv[1:] or ("runs", "lifts", "areas"): q = globals()[n](); pickle.dump(q, open(O / f"{n}.pkl", "wb")); print(n, len(q))
