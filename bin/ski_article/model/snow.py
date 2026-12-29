#!/usr/bin/env python3
"""Snow model of the skiing long read: daily weather (weather.py) + run heights (OpenSkiMap) -> days of skiing per ski area and winter, with and without snowmaking, at a given level of global warming.
    snow.py areas     -> ~/.cache/ski_article/model/areas_out.npz + cache/model_areas.json        snow.py alps -> alps_out.npz (every weather cell of the Alps at 18 heights)
Each of the 30 winters 1995/96 to 2024/25 is kept with its own weather and moved to the target level: + k(region) * (target - global warming in that year)."""
import json, sys
from pathlib import Path
import numpy as np
from numba import njit
H = Path(__file__).resolve().parents[1]; M = Path.home() / ".cache/ski_article/model"
GWL = {1961: .3, 1995: .70, 2000: .82, 2005: .93, 2010: 1.03, 2015: 1.13, 2020: 1.27, 2025: 1.37}  # human-induced warming since 1850-1900 (IGCC 2025: 1.37, now +0.27 per decade)
gw = lambda y: np.interp(y, list(GWL), list(GWL.values()))
TODAY, TEN = 2027, 2037  # winters 2026/27 and 2036/37, named by their second half
LAPSE = {10: 5.6, 11: 5.0, 12: 4.4, 1: 4.5, 2: 5.3, 3: 6.0, 4: 6.3}  # K per km, Alps (Rolland 2003)
DOWN = {10: 5.0, 11: 3.5, 12: 2.2, 1: 2.2, 2: 3.2, 3: 5.0, 4: 5.8}  # below the height of the weather cell: valleys hold cold air in winter
P = dict(catch=1.4, pgrad=.20, ddf0=1.5, ddf1=4.5, sdT=2.0, tw=-4.0, sdW=2.6, rate=1.6, base=150., keep=250., cap=500., need=100.)
@njit(cache=True)
def phi(x): return .5 * (1 + np.tanh(.7988 * x * (1 + .04417 * x * x)))
@njit(cache=True)
def winter(T, R, mo, doy, dT, pf, gun, catch, d0, d1, sd, twl, sdw, rate, base, keep, cap, need, out):
    """one winter from 1 October to 30 April. out: skiable days 1 Dec to 15 Apr, holiday days 22 Dec to 4 Jan, natural snowfall, made snow, mean pack DJF, hours below -4 wet bulb 1 Nov to 24 Dec"""
    s = 0.; made = 0.; days = 0; xm = 0; nat = 0.; pk = 0.; n = 0; cold = 0.
    for i in range(T.shape[0]):
        t = T[i] + dT[i]; r = R[i]
        if t != t: t = 0.
        if r != r: r = 0.
        f = min(1., max(0., (2. - t) / 2.)); sf = r * pf * f * catch; s += sf
        d = doy[i]  # days since 1 October
        if d >= 31: nat += sf
        if gun and 31 <= d < 151 and made < cap:
            w = t - (1.55 + .08 * t if t > -14 else .4); h = 24 * phi((twl - w) / sdw)
            goal = base if d < 81 else keep
            if s < goal: q = min(h * rate, goal - s, cap - made); s += q; made += q
        if 31 <= d < 85: cold += 24 * phi((twl - (t - (1.55 + .08 * t if t > -14 else .4))) / sdw)
        z = t / sd; pos = sd * (.39894 * np.exp(-.5 * z * z) + z * phi(z)); g = d0 + (d1 - d0) * min(1., max(0., (d - 61) / 135.))
        s = max(0., s - g * pos)
        if 61 <= d < 197:
            if s >= need: days += 1
            if 82 <= d < 96 and s >= need: xm += 1
        if 61 <= d < 151: pk += s; n += 1
    out[0] = days; out[1] = xm; out[2] = nat; out[3] = made; out[4] = pk / n; out[5] = cold
@njit(cache=True)
def many(T, R, S, mo, doy, lap, c, z, zc, k, dg, gun, p, pgrad):
    """T, R [day, cell]; S [winter] start index, 212 days; c cell, z height, zc cell height, k warming per degree, dg [winter] global shift -> [site, winter, 5]"""
    o = np.zeros((len(c), len(S), 6), np.float32); b = np.zeros(6); dT = np.zeros(212); Ta = np.zeros(212); Ra = np.zeros(212)
    for a in range(len(c)):
        dz = (z[a] - zc[a]) / 1000.; pf = min(1.6, max(.7, 1 + pgrad * dz))
        for w in range(len(S)):
            for i in range(212): j = S[w] + i; Ta[i] = T[j, c[a]]; Ra[i] = R[j, c[a]]; dT[i] = -(lap[j, 0] if dz > 0 else lap[j, 1]) * dz + k[a] * dg[w]
            winter(Ta, Ra, mo, doy, dT, pf, gun, p[0], p[1], p[2], p[3], p[4], p[5], p[6], p[7], p[8], p[9], p[10], b); o[a, w] = b
    return o
def mend(R, S):
    """a cell whose winter precipitation drops to under 45 % of what its 12 neighbours suggest had a silent gauge: that winter gets the neighbours' mean"""
    q = np.load(M / "cells.npz"); X = np.stack([np.nansum(R[a + 31:a + 212], 0) for a in S]); r = X / np.maximum(np.median(X, 0), 1); xy = np.c_[q["lon"] * np.cos(np.radians(q["lat"])), q["lat"]]
    from scipy.spatial import cKDTree
    d, nb = cKDTree(xy).query(xy, 13); near = d[:, 1:] < .6; w = near / np.maximum(near.sum(1), 1)[:, None]; ref = (r[:, nb[:, 1:]] * w).sum(2); bad = (r < .45 * ref) & (near.sum(1) >= 3)
    for y, c in zip(*np.where(bad)): a = slice(S[y], S[y] + 212); g = nb[c, 1:][near[c]]; g = g[~bad[y, g]]; R[a, c] = np.nanmean(R[a][:, g] / np.maximum(np.median(X[:, g], 0), 1), 1) * np.median(X[:, c]) if len(g) else R[a, c]
    print("mended", bad.sum(), "of", bad.size, "cell winters"); return R
def load():
    D = np.concatenate([np.load(M / f"days_{q}.npy") for q in ("1995-2010", "2011-2025")]); T, R = [np.concatenate([np.load(M / f"{v}_{q}.npy") for q in ("1995-2010", "2011-2025")]) for v in ("tg", "rr")]
    S = np.array([np.searchsorted(D, np.datetime64(f"{y}-10-01")) for y in range(1995, 2025)]); R = mend(R, S); mon = D.astype("M8[M]").astype(int) % 12 + 1; lap = np.array([(LAPSE[m], DOWN[m]) for m in mon]); doy = np.arange(212); return T, R, S, mon, doy, lap
def amp(lon, lat, cc=None):
    """winter warming (November to April) per degree of global warming, smooth between regions"""
    C = [(-4, 56, .8), (0, 42.5, 1.05), (-4, 38, 1.05), (3, 46, 1.15), (10, 46.8, 1.3), (14, 42, 1.1), (10, 51, 1.2), (20, 49, 1.4), (24, 46, 1.35), (23, 42, 1.2), (36, 39, 1.2), (9, 61, 1.5), (18, 66, 1.8), (26, 66, 2.0), (26, 58, 1.75), (-19, 65, 1.1), (40, 55, 1.7), (43, 43, 1.25)]
    lon, lat = np.asarray(lon, float), np.asarray(lat, float); W = [1 / (((lon - a) * np.cos(np.radians(lat))) ** 2 + (lat - b) ** 2 + 2) ** 1.5 for a, b, _ in C]; return sum(w * q[2] for w, q in zip(W, C)) / sum(W)
def run(c, z, k, g, gun, W, zc, **o):
    T, R, S, mon, doy, lap = W; p = {**P, **o}; dg = np.array([g - gw(y + 1) for y in range(1995, 2025)]); return many(T, R, S, mon, doy, lap, c, np.asarray(z, float), zc[c], np.asarray(k, float), dg, gun, np.array([p[q] for q in ("catch", "ddf0", "ddf1", "sdT", "tw", "sdW", "rate", "base", "keep", "cap", "need")]), p["pgrad"])
def sites():
    q = np.load(M / "cells.npz"); h = json.load(open(H / "cache/area_heights.json")); out = []
    sys.path.insert(0, str(H)); from_pass = {"Dolomiti Superski", "Ski amadé", "Les Trois Vallées", "Les Portes du Soleil", "Paradiski", "Evasion Mont Blanc", "Espace Haute Maurienne Vanoise", "Espace Diamant", "Espace Lumière"}
    for a in json.load(open(H / "cache/areas.json")):
        if not a["nlift"] or a["name"] in from_pass or not (34 < a["lat"] < 71.6 and -25 < a["lon"] < 45.5): continue
        d = np.hypot(q["lat"] - a["lat"], (q["lon"] - a["lon"]) * np.cos(np.radians(a["lat"]))); i = int(np.argmin(d))
        if d[i] > .35: continue
        e = h.get(a["id"]); 
        if e and e["km"] >= .3: a["q"] = [e["q10"], e["q50"], e["q90"]]
        elif a["lo"] is not None and a["hi"] is not None: a["q"] = [a["lo"] + (a["hi"] - a["lo"]) * u for u in (.1, .5, .9)]
        else: continue
        a["c"] = i; out.append(a)
    return out, q["z"]
G = dict(ref=.3, now=1.41, ten=1.68, slow=1.41 + .2, fast=1.41 + .4, mid=2.05)  # 1961-90; winters 2026/27 and 2036/37; ten years at 0.2 and 0.4 per decade; about 2050 at today's pace
if __name__ == "__main__":
    import time; t0 = time.time(); W = load(); names = sys.argv[2].split(",")
    if sys.argv[1] == "areas":
        A, zc = sites(); c = np.array([a["c"] for a in A]); z = np.array([a["q"][1] for a in A], float); k = amp([a["lon"] for a in A], [a["lat"] for a in A])
        for n in names: np.savez_compressed(M / f"areas_{n}.npz", nat=run(c, z, k, G[n], False, W, zc), gun=run(c, z, k, G[n], True, W, zc))
        (H / "cache/model_areas.json").write_text(json.dumps([dict(a, k=round(float(q), 2)) for a, q in zip(A, k)], ensure_ascii=False)); print(len(A), "areas")
    else:
        q = np.load(M / "cells.npz"); i = np.where((q["lat"] > 43.3) & (q["lat"] < 48.7) & (q["lon"] > 4.5) & (q["lon"] < 16.7))[0]; Z = np.arange(300, 3301, 250); c = np.repeat(i, len(Z)); z = np.tile(Z, len(i)).astype(float); k = amp(q["lon"][c], q["lat"][c])
        for n in names: o = run(c, z, k, G[n], False, W, q["z"]).reshape(len(i), len(Z), 30, 6); np.savez_compressed(M / f"alps_{n}.npz", rel=(o[..., 0] >= 100).mean(2), days=np.median(o[..., 0], 2), nat=o[..., 2].mean(2), cold=o[..., 5].mean(2), Z=Z, lat=q["lat"][i], lon=q["lon"][i])
    print(names, round(time.time() - t0), "s")
