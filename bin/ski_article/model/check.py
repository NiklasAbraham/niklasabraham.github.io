#!/usr/bin/env python3
"""Snow model against measured mean snow depth of December to February (Arosa, Davos, Feldberg, Oberstdorf), winter by winter."""
import csv, itertools, sys
import numpy as np
import snow as s
W = s.load(); T, R, S = W[0], W[1], W[2]; q = np.load(s.M / "cells.npz"); zc = q["z"]; ST = dict(Arosa=(9.679, 46.793, 1878), Davos=(9.843, 46.813, 1594), Feldberg=(8.004, 47.875, 1486), Oberstdorf=(10.276, 47.398, 806))
D = {}
for r in csv.DictReader(open(s.H / "notes/data/snow_depth_stations.csv")): D.setdefault(r["station"].split("/")[0].split()[0], {})[int(r["winter"][:4])] = float(r["mean_depth_cm_DJF"])
print({k: len(v) for k, v in D.items()}); n = [k for k in ST if k in D]; c = np.array([np.argmin(np.hypot(q["lat"] - ST[k][1], (q["lon"] - ST[k][0]) * .68)) for k in n]); z = np.array([ST[k][2] for k in n], float); print("cell heights", zc[c].round())
for k, i in zip(n, c): m = T[S[-10] + 61:S[-10] + 151, i]; print(k, "DJF T at height (mean of winters)", np.mean([T[a + 61:a + 151, i].mean() for a in S]).round(1), "-> ", (np.mean([T[a + 61:a + 151, i].mean() for a in S]) - 4.7 * (ST[k][2] - zc[i]) / 1000).round(1), "precip DJF mm", np.mean([R[a + 61:a + 151, i].sum() for a in S]).round())
def test(**o):
    res = s.many(T, R, S, W[3], W[4], W[5], c, z, zc[c], np.zeros(len(c)), np.zeros(30), False, np.array([{**s.P, **o}[u] for u in ("catch", "ddf0", "ddf1", "sdT", "tw", "sdW", "rate", "base", "keep", "cap", "need")]), {**s.P, **o}["pgrad"])
    out = []
    for i, k in enumerate(n): y = [w for w in range(30) if 1995 + w in D[k]]; m = np.array([res[i, w, 4] for w in y]); d = np.array([D[k][1995 + w] for w in y]); out.append((k, round(float(m.mean() / 2.7)), round(float(d.mean())), round(float(np.corrcoef(m, d)[0, 1]), 2), round(float(np.median(res[i, :, 0])))))
    return out
print(*test(), sep="\n")
print("\nloss of mean depth DJF, 1961-90 -> winters 1995/96-2024/25: measured | model with that climate removed")
P_ = np.array([s.P[u] for u in ("catch", "ddf0", "ddf1", "sdT", "tw", "sdW", "rate", "base", "keep", "cap", "need")]); k = s.amp([ST[u][0] for u in n], [ST[u][1] for u in n]); f = lambda k, dg: s.many(T, R, S, W[3], W[4], W[5], c, z, zc[c], k, dg, False, P_, s.P["pgrad"])[..., 4].mean(1)
now = f(k, np.zeros(30)); 
for kk in (k, k * .75): old = f(kk, np.array([.3 - s.gw(y + 1) for y in range(1995, 2025)])); print("amplification", kk.round(2), *[(u, f"{np.mean([D[u][y] for y in range(1995, 2025) if y in D[u]]) / np.mean([D[u][y] for y in range(1961, 1990) if y in D[u]]) - 1:+.0%}", f"{now[i] / old[i] - 1:+.0%}") for i, u in enumerate(n)], sep="  ")
