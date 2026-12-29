#!/usr/bin/env python3
"""Snow model against two published studies: Steiger and Scott 2020 (Austria: 80 days natural and 119 with guns in 1981-2010) and Francois et al. 2023 (share of areas at very high risk per region; same yardstick, winters among the worst fifth of the reference)."""
import csv, json, sys
import numpy as np, snow as s
from collections import defaultdict
from validate_regions import reg
W = s.load(); A, zc = s.sites()
if __name__ == "__main__":
    A = [a for a in A if a["km"] >= 1 and reg(a)]; R = np.array([reg(a) for a in A]); c = np.array([a["c"] for a in A]); z = np.array([a["q"][1] for a in A], float); k = s.amp([a["lon"] for a in A], [a["lat"] for a in A]); at = R == "Alps-Austria"
    X = {(g, u): s.run(c, z, k, g, u, W, zc)[..., 0] for g in (.3, .75, 2.) for u in (False, True)}
    print("Austria natural / guns, climate of 1981-2010:", X[.75, False][at].mean().round(), X[.75, True][at].mean().round(), "(study 80 / 119)   +2:", X[2., False][at].mean().round(), X[2., True][at].mean().round())
    F = defaultdict(dict)
    for r in csv.DictReader(open(s.H / "notes/data/francois2023_counts.csv")): F[r["region"]][r["warming_c"], r["snowmaking_fraction_pct"]] = int(r["very_high_risk_resorts"]) / int(r["resorts"])
    P = []
    for r in F:
        m = R == r
        if m.sum() < 3: print("--", r, m.sum()); continue
        def risk(u): q = np.quantile(X[.3, u][m], .2, axis=1)[:, None]; return ((X[2., u][m] <= q).mean(1) >= .5).mean()
        P.append((risk(False), F[r]["2", "0"])); print(f"{r:38s}{m.sum():5d}  natural model {P[-1][0]:.0%} study {F[r]['2', '0']:.0%} | days now-ish natural {np.median(X[.75, False][m]):.0f} guns {np.median(X[.75, True][m]):.0f} | +2: {np.median(X[2., False][m]):.0f} {np.median(X[2., True][m]):.0f} | study guns50 {F[r]['2', '50']:.0%}")
    print("correlation", np.corrcoef(np.array(P).T)[0, 1].round(2))
