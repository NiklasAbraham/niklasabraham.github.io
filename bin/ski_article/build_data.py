#!/usr/bin/env python3
"""Data of the interactive charts -> assets/ski-article/ski.json: outline of Europe, the risk table of Francois et al. 2023 (notes/data/francois2023_counts.csv), winter snow depth of six stations."""
import csv, json, sys
from pathlib import Path
import numpy as np
H = Path(__file__).resolve().parent; D = H / "notes/data"; sys.path.insert(0, str(H)); from maps import Laea, polys, geodata
from shapely.geometry import box as bx
R = lambda f: list(csv.DictReader(open(D / f, encoding="utf-8")))
P = Laea(12, 52); X0, Y0, X1, Y1 = -1950, -1900, 2350, 2200; W = 760; k = W / (X1 - X0); xy = lambda lo, la: (lambda q: (round((float(q[0]) - X0) * k, 1), round((Y1 - float(q[1])) * k, 1)))(P(lo, la))
land = []
for p, g in geodata.natural_earth("admin_0_countries", "50m"):
    for q in polys(g):
        if not q.intersects(bx(-30, 30, 65, 75)): continue
        for s in polys(q.intersection(bx(-30, 30, 65, 75))):
            c = np.asarray(s.simplify(.04).exterior.coords)[:, :2]; u, v = P(c[:, 0], c[:, 1]); a, b = (u - X0) * k, (Y1 - v) * k
            if a.max() < 0 or b.max() < 0 or a.min() > W or b.min() > (Y1 - Y0) * k or len(c) < 6: continue
            land.append("M" + "L".join(f"{m:.1f} {n:.1f}" for m, n in zip(np.clip(a, -20, W + 20), np.clip(b, -20, (Y1 - Y0) * k + 20))) + "Z")
# region -> name in the figure, place of the marker, short label place
REG = {"Nordic mountains": ("Nordic mountains", 13.5, 63.6), "British Isles": ("Scotland and Britain", -4.2, 56.8), "Central European middle mountains 1": ("Belgian and German uplands", 8.6, 51.2), "Central European middle mountains 2": ("Czech uplands and borders", 15.2, 50.2), "Carpathians": ("Carpathians", 22.5, 48.2),
       "French/Swiss middle mountains": ("Jura, Vosges, Massif Central", 3.6, 46.9), "Pyrenees": ("Pyrenees", .6, 42.5), "Iberian mountains": ("Iberian mountains", -4.5, 40.6), "Apennines": ("Apennines", 13.6, 42.2), "Balkans/Southeast Europe": ("Balkans", 21.8, 42.6), "Turkey": ("Turkey", 36, 39.4), "Western Mediterranean islands": ("Corsica, Sardinia, Sicily", 9.2, 41.2),
       "Alps-France": ("French Alps", 6.0, 44.9), "Alps-Switzerland": ("Swiss Alps", 7.9, 46.7), "Alps-Germany": ("German Alps", 10.9, 48.2), "Alps-Austria": ("Austrian Alps", 13.6, 47.3), "Alps-Italy": ("Italian Alps", 10.8, 45.6), "Alps-Slovenia": ("Slovenian Alps", 15.0, 45.8)}
risk = []
for q, (n, lo, la) in REG.items():
    r = [x for x in R("francois2023_counts.csv") if x["region"] == q]; N = int(r[0]["resorts"]); f = {(x["snowmaking_fraction_pct"], x["warming_c"]): int(x["very_high_risk_resorts"]) for x in r}
    x, y = xy(lo, la); risk.append(dict(n=n, x=x, y=y, N=N, alp=q.startswith("Alps"), r={s: [f[(s, w)] for w in ("1.5", "2", "3", "4")] for s in ("0", "25", "50")}))
tot = sum(q["N"] for q in risk); print("resorts", tot, {s: [round(sum(q["r"][s][i] for q in risk) / tot * 100, 1) for i in range(4)] for s in ("0", "25", "50")}); assert tot == 2234
st = {}
for r in R("snow_depth_stations.csv"):
    if r["elevation_m"] in ("2501", "2956"): continue  # Säntis and Zugspitze: wind and moved gauges make summits unfit for a trend
    r["station"] = r["station"].split("/")[0]; st.setdefault(r["station"], dict(m=int(r["elevation_m"]), y=[], d=[])); st[r["station"]]["y"].append(int(r["winter"][:4]) + 1); st[r["station"]]["d"].append(round(float(r["mean_depth_cm_DJF"]), 1))
for s, q in st.items(): print(s, q["m"], q["y"][0], q["y"][-1], "first 30:", round(np.mean(q["d"][:30])), "1961-90:", round(np.mean([d for y, d in zip(q["y"], q["d"]) if 1961 <= y <= 1990])), "last 20:", round(np.mean(q["d"][-20:])))
O = H.parents[1] / "assets/ski-article/ski.json"; O.write_text(json.dumps(dict(map=dict(w=W, h=round((Y1 - Y0) * k), land="".join(land)), risk=risk, stations=st), ensure_ascii=False, separators=(",", ":"))); print(O.stat().st_size // 1024, "KB")
