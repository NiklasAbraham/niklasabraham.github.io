#!/usr/bin/env python3
"""Plots of the part "Who skis" (prose/70_who.md), same style and output as plots.py. Data: notes/data/who_*.csv, sources in notes/81 to 84.
    python3 plots_who.py [name ...]      SKI_PLOTS=<folder> writes previews there; each function names its source"""
import csv, sys
import numpy as np
from plots import H, OUT, an, plt, save
from maps import Laea, polys, geodata
P_ = {}
def plot(f): P_[f.__name__] = f; return f
def who(f, **w): return [r for r in csv.DictReader(open(H / f"notes/data/who_{f}.csv", encoding="utf-8")) if all(r[k] == v for k, v in w.items())]
def pct(a, vals, step=20): a.set_yticks(vals, [f"{v} %" for v in vals])

@plot
def who_map():  # v: Vanat 2022 country sheets, nominal participation (own estimate of the author from national sources)
    from matplotlib.patches import PathPatch; from matplotlib.path import Path as MP
    from shapely.geometry import box as bx
    V = dict(VANAT); P = Laea(15, 52); f, a = plt.subplots(figsize=(11, 8.6)); a.set_facecolor("#eceff4"); B = [0, 3, 6, 11, 16, 25, 40]; C = ["#ffffff", "#e3e7ee", "#c5ccd8", "#97a3b8", "#5b6b8a", "#04204b"]
    clip = bx(-32, 28, 90, 78); al = {"Czech Republic": "Czechia", "Republic of Serbia": "Serbia", "Macedonia": "North Macedonia"}; miss = set(V)
    for p, g in geodata.natural_earth("admin_0_countries", "50m"):
        n = p.get("NAME_LONG") or p.get("ADMIN") or p.get("NAME"); n = al.get(n, n); n = "Russia" if n.startswith("Russian") else n; v = V.get(n); miss.discard(n)
        k = next((i for i in range(6) if v is not None and v < B[i + 1]), None)
        for q in polys(g):
            if not q.intersects(clip): continue
            c0 = q.centroid; crimea = n == "Russia" and 32 < c0.x < 36.7 and 44 < c0.y < 46.4; k = 0 if crimea else next((i for i in range(6) if v is not None and v < B[i + 1]), None)  # Crimea belongs to Ukraine
            for q2 in polys(q.intersection(clip)):
                c = np.asarray(q2.exterior.coords)[:, :2]; x, y = P(c[:, 0], c[:, 1]); a.add_patch(PathPatch(MP(np.c_[x, y]), fc=C[k] if k is not None else "#ffffff", ec="#7f8aa0" if k is not None else "#cfd6e2", hatch=None if k is not None else "////", hatch_linewidth=.5, lw=.6, zorder=1 + (k is not None)))
    print("not on the map:", miss)
    for n, lo, la, dx, dy in (("Switzerland", 8.2, 46.8, 0, 0), ("Austria", 14.2, 47.5, 0, 0), ("Liechtenstein", 9.55, 47.15, 0, 0), ("Norway", 9.2, 61.3, 0, 0), ("Sweden", 15.5, 62.5, 0, 0), ("Finland", 26, 63, 0, 0), ("Czechia", 15.3, 49.8, 0, 0), ("Slovakia", 19.4, 48.7, 0, 0), ("Germany", 10.3, 51.2, 0, 0), ("France", 2.4, 46.8, 0, 0), ("Italy", 12.6, 42.7, 0, 0), ("Slovenia", 14.8, 46.1, 0, 0), ("Poland", 19.3, 52.2, 0, 0), ("Spain", -3.7, 40.3, 0, 0), ("Portugal", -8.1, 39.6, 0, 0), ("United Kingdom", -1.4, 52.6, 0, 0), ("Denmark", 9.3, 56, 0, 0), ("Belgium", 4.6, 50.6, 0, 0), ("Netherlands", 5.6, 52.2, 0, 0), ("Hungary", 19.3, 47.1, 0, 0), ("Romania", 25, 45.9, 0, 0), ("Bulgaria", 25.2, 42.7, 0, 0), ("Greece", 22, 39.4, 0, 0), ("Serbia", 20.8, 44.2, 0, 0), ("Ukraine", 31, 49.2, 0, 0), ("Turkey", 34, 39, 0, 0), ("Iceland", -18.5, 64.9, 0, 0), ("Latvia", 25.5, 56.9, 0, 0), ("Lithuania", 23.9, 55.3, 0, 0), ("Estonia", 25.8, 58.7, 0, 0), ("Belarus", 28, 53.5, 0, 0), ("Russia", 40, 56, 0, 0), ("Croatia", 16.4, 45.35, 0, 0), ("North Macedonia", 21.7, 41.6, 0, 0), ("Montenegro", 19.25, 42.8, 0, 0)):
        if n in ("Liechtenstein",) or n not in V: continue
        x, y = P(lo, la); an.num(a, x, y, f"{V[n]:.0f}", ha="center", size=11 if V[n] > 16 else 9.4, color="white" if V[n] >= 16 else an.INK, weight="bold")
    a.set_xlim(-2150, 2850); a.set_ylim(-1900, 2150); a.set_aspect("equal"); a.set_xticks([]); a.set_yticks([]); [s.set_color("#cfd6e2") for s in a.spines.values()]
    for i, t in enumerate(("under 3 %", "3 to 5 %", "6 to 10 %", "11 to 15 %", "16 to 24 %", "25 % or more", "no number")): y = 1330 - i * 105; an.Block(a, -2070, y, -1960, y + 70, "white", depth=4, zorder=6); a.add_patch(plt.Rectangle((-2070, y), 110, 70, fc=C[i] if i < 6 else "#ffffff", ec="#7f8aa0" if i < 6 else "#cfd6e2", hatch=None if i < 6 else "////", hatch_linewidth=.5, lw=.7, zorder=7)); an.name(a, -1910, y + 35, t, size=9.6, color=an.TEXT, weight=500, halo=True)
    an.save(f, OUT / "who_map.webp", dpi=170)
VANAT = {"Austria": 34, "Switzerland": 35, "Liechtenstein": 36, "Finland": 23, "Norway": 22, "Czechia": 21, "Andorra": 20, "Germany": 18, "Slovakia": 18, "Sweden": 18, "Iceland": 18, "Slovenia": 14, "France": 13, "Poland": 13, "Italy": 12, "Denmark": 12, "Netherlands": 12, "Belgium": 11, "United Kingdom": 10, "Latvia": 10, "Montenegro": 10, "North Macedonia": 7, "Hungary": 6, "Spain": 5, "Bulgaria": 5, "Croatia": 5, "Bosnia and Herzegovina": 5, "Estonia": 5, "Lithuania": 5, "Romania": 4, "Serbia": 3, "Kosovo": 3, "Georgia": 3, "Russia": 3, "Greece": 2, "Portugal": 2, "Ukraine": 2, "Belarus": 2, "Armenia": 2, "Turkey": 1, "Albania": 1, "Azerbaijan": 1, "Kazakhstan": 1}

@plot
def who_twocounts():  # v: Vanat 2022 against the latest national survey of each country (a, f, n)
    D = [("Austria", 34, 38, "2017, now and then in winter"), ("Switzerland, 2019", 35, 34.9, "went skiing"), ("Switzerland, 2025", 35, 23.3, "went skiing, new method"), ("Norway", 22, 21.1, "2024, with ski touring"), ("Sweden", 18, 19, "2021, past 12 months"), ("France", 13, 11, "2020, past 12 months"), ("Finland", 23, 11.2, "2019 to 2021, past 12 months"), ("Denmark", 12, 4, "2024, regularly, with roller skis"), ("Spain", 5, 2.8, "2024/25, all winter sports")]
    f, a = an.figure(8.8, 4.5); an.rows(a, [d[0] for d in D]); n = len(D); a.set_xlim(0, 56)
    for i, (t, v, s, w) in enumerate(D): y = n - 1 - i; a.plot([v, s], [y, y], color=an.EDGE, lw=1.3, zorder=3); an.dot(a, v, y, "white", 13 if abs(v - s) < .5 else 9); an.dot(a, s, y, "navy", 8 if abs(v - s) < .5 else 9); an.name(a, max(v, s), y, w, dx=12, size=9, color=an.TEXT, weight=500)
    an.ruler(a, range(0, 41, 10), [f"{v} %" for v in range(0, 41, 10)]); an.unit(a, "Share of the population that skis"); save(f, "who_twocounts")

@plot
def who_can():  # n: LVVI (Finland), CBOS and GUS (Poland), STEM/MARK (Czechia); a: Austrian survey October 2025; f: Ipsos 2020
    D = [("Austria", 71, "have done it", 32, "plan to this winter"), ("Finland", 70.1, "can ski downhill", 11.2, "did in the past year"), ("France", 68, "can or have tried", 19, "at least once every winter"), ("Czechia", 44, "did it regularly once", 30, "still do"), ("Poland", 30, "say they can ski", 4.4, "did in the past year")]
    f, a = an.figure(8.8, 4.6); a.set_xlim(0, 100); n = len(D); an.rows(a, [d[0] for d in D], 0)
    for i, (t, u, ut, v, vt) in enumerate(D):
        y = n - 1 - i; an.Block(a, 0, y + .02, u, y + .32, "plain", depth=5); an.Block(a, 0, y - .34, v, y - .04, "navy", depth=5, zorder=3.1)
        q = an.num(a, u, y + .18, f"{u:.0f} %", dx=11); an.name(a, u, y + .18, ut, dx=42, size=9.2, color=an.TEXT, weight=500); an.num(a, v, y - .18, f"{v:.0f} %", dx=11); an.name(a, v, y - .18, vt, dx=42 if v >= 9.5 else 35, size=9.2, color=an.INK, weight=500)
    an.unit(a, "Share of the people asked"); save(f, "who_can")

@plot
def who_trend():  # a: Sport Schweiz 2008 to 2026, light 2022, Spectra 1987 to 2017; n: SSB 05777 09100 13372, LVVI, Friluftsliv; f: EHD
    f, a = an.figure(8.8, 5); a.set_xlim(1986, 2026); a.set_ylim(0, 60); pct(a, range(0, 61, 10)); a.set_xticks(range(1990, 2026, 5)); an.slab(a)
    S = {"Austria": ({1987: 53, 1993: 53, 2000: 39, 2003: 45, 2009: 43, 2011: 34, 2014: 36, 2017: 38}, "slate", "full"), "Switzerland": ({2007: 26.6, 2013: 35.4, 2019: 34.9, 2025: 23.3}, "navy", "full"), "Norway": ({2001: 20, 2004: 22, 2007: 20, 2011: 24, 2014: 22, 2017: 21, 2020: 20, 2021: 18.4, 2024: 21.1}, "slate", "open"), "Finland": ({1999: 15, 2009.5: 13.8, 2020: 11.2}, "dash", "open"), "Spain": ({2015: 5.1, 2020.7: 2.6, 2022: 3.3, 2025: 2.8}, "dash", "full")}
    for t, (d, k, o) in S.items():
        if t == "Switzerland": Y = list(d); an.line(a, Y[:3], [d[y] for y in Y[:3]], k, dots=o, last=None); an.line(a, Y[2:], [d[y] for y in Y[2:]], k, dots=o, last=None, ls=(0, (1.2, 1.8)))
        else: an.line(a, list(d), list(d.values()), k, dots=o, last=None)
        y = list(d)[-1]; an.name(a, y, d[y], t, dx={"Austria": 9, "Norway": 40, "Switzerland": 28, "Spain": 28}.get(t, 16), dy={"Norway": -4, "Switzerland": 7}.get(t, 0), color=an.INK if k == "navy" else an.TEXT)
    an.unit(a, "Share of people who ski, each country by its own question"); save(f, "who_trend")

@plot
def who_age():  # a: Sport Schweiz 2008 A4, 2020 A1; n: SSB 09100 and 13372, LVVI 1998-2000 and 2019-21
    D = [("Norway", "2011", "2024", ["16–24", "25–44", "45–66", "67+"], [50, 35, 15, 1], [43.9, 28, 16.7, 2.3]), ("Finland", "1999", "2020", ["15–24", "25–44", "45–64", "65–74"], [29.1, 19.5, 8, .6], [23.3, 13.6, 10.1, 3.2]), ("Switzerland", "2007", "2019", ["15–29", "30–44", "45–59", "60+"], [22, 35, 32, 14], [39.2, 41.2, 42.2, 19.6])]
    f, X = plt.subplots(1, 3, figsize=(9.8, 3.7), sharey=True, gridspec_kw=dict(wspace=.12))
    for a, (t, y0, y1, g, u, v) in zip(X, D):
        a.set_xlim(-.55, 3.65); a.set_ylim(0, 66); a.set_yticks([]); x = np.arange(4); an.columns(a, x - .2, u, "plain", width=.34, depth=4); an.columns(a, x + .2, v, "navy", width=.34, depth=4); [s.set_visible(False) for k, s in a.spines.items() if k != "bottom"]; a.set_xticks(x, g, fontsize=9)
        for i in range(4): an.num(a, i - .2, u[i], f"{u[i]:.0f}", 1, 9, ha="center", size=8.8, color=an.TEXT); an.num(a, i + .2, v[i], f"{v[i]:.0f}", 2, 9, ha="center", size=8.8)
        an.name(a, 0, 1.0, t, xycoords="axes fraction", size=11.5, va="bottom"); an.name(a, 0, .985, f"light {y0}, dark {y1}", xycoords="axes fraction", size=9, color=an.TEXT, weight=500, va="top")
    save(f, "who_age")

@plot
def who_days():  # a: Sport Schweiz 2020 T3, AT survey October 2025 F2a; n: Friluftsliv 2021 (skiers = 19 %), LVVI 2019-21 (classes 1-5, 6-15, >15)
    D = [("Switzerland, 2019", 30, 59, 11), ("Austria, plans for 2025/26", 46, 49, 6), ("Sweden, 2021", 63, 26, 11), ("Finland, 2019 to 2021", 70.6, 23.5, 5.9)]
    f, a = an.figure(8.8, 3.3); an.rows(a, [d[0] for d in D]); a.set_xlim(0, 104)
    for i, (t, u, v, w) in enumerate(D):
        y = 3 - i; s = u + v + w; p, q = u / s * 100, (u + v) / s * 100; an.Block(a, 0, y - .27, 100, y + .27, depth=5, parts=[(p, "white"), (q, "mid"), (100, "navy")]); an.num(a, p / 2, y, f"{u:.0f} %", ha="center"); an.num(a, (p + q) / 2, y, f"{v:.0f} %", ha="center"); an.num(a, (q + 100) / 2, y, f"{w:.0f}", ha="center", color="white")
    an.key(a, [("white", "up to 5 days a year"), ("mid", "6 to 20 days (Finland 6 to 15)"), ("navy", "more")], y=-.1); save(f, "who_days")

@plot
def who_makes():  # own calculation from Sport Schweiz 2020 T3: class middles 3, 8, 15, 32, 75 days
    s = np.array([30, 37, 22, 10, 1.]); d = np.array([3, 8, 15, 32, 75.]); w = s * d / (s * d).sum() * 100; s = s / s.sum() * 100; print("mean days", (s * d).sum() / 100, "share of days", w.round(1))
    f, a = an.figure(8.8, 2.6); an.rows(a, ["of the skiers", "of the days"]); a.set_xlim(0, 104); K = ["white", "diag", "mid", "navy"]; g = lambda z: [z[0], z[1], z[2], z[3] + z[4]]
    for y, z in ((1, g(s)), (0, g(w))):
        c = np.cumsum(z); an.Block(a, 0, y - .27, 100, y + .27, depth=5, parts=list(zip(c, K))); [an.num(a, c[i] - z[i] / 2, y, f"{z[i]:.0f} %", ha="center", color="white" if i == 3 else an.INK, halo=i == 1) for i in range(4)]
    an.key(a, [("white", "1 to 5 days"), ("diag", "6 to 10"), ("mid", "11 to 20"), ("navy", "more than 20")], y=-.13); save(f, "who_makes")

@plot
def who_trips():  # n: Ski Club of Great Britain, May reviews 2023/2024; STEM/MARK 2025 Q18 Q21
    f, X = plt.subplots(1, 2, figsize=(9.8, 3.5), gridspec_kw=dict(wspace=.12))
    for a, t, u, L, v in ((X[0], "British skiers", "ski holidays in the winter 2023/24", ["none", "1", "2", "3", "4", "more"], [6, 42, 31, 14, 4, 3]), (X[1], "Czech skiers", "outings to the snow in their own country, per year", ["1", "2", "3", "4 or 5", "6+"], [30, 26, 16, 16, 12])):
        x = range(len(v)); a.set_xlim(-.6, len(v) - .35); a.set_ylim(0, 53); a.set_yticks([]); an.columns(a, x, v, ["navy" if l == "1" else "plain" for l in L], width=.56, depth=5); a.set_xticks(x, L); [s.set_visible(False) for k, s in a.spines.items() if k != "bottom"]; [an.num(a, i, q, f"{q} %", 2, 10, ha="center") for i, q in enumerate(v)]
        an.name(a, 0, 1.03, t, xycoords="axes fraction", size=11.5, va="bottom"); an.name(a, 0, 1.015, u, xycoords="axes fraction", size=9.2, color=an.TEXT, weight=500, va="top")
    save(f, "who_trips")

@plot
def who_money():  # a: Sport Schweiz 2020 A1, Spectra 2017; n: CzechTourism 2026, SSB 14410 2024, CBOS 2013; f: CREDOC 2023
    D = [("Switzerland, 2019", "went skiing", ["5,000 fr", "9,000", "over"], [18.2, 36, 52.7]), ("Austria, 2017", "ski now and then", ["1,500 €", "3,000", "over"], [16, 42, 52]), ("Czechia, 2026", "in the last 3 years, all kinds", ["below", "average", "above"], [27, 44, 61]), ("Norway, 2024, children", "quarter of parents' income", ["lowest", "2nd", "3rd", "highest"], [41.5, 52.7, 62.3, 77.4]), ("Poland, 2013", "can ski, złoty per head", ["500", "750", "1,000", "1,500", "over"], [14, 25, 29, 31, 43]), ("France, 2023", "winter holiday in the mountains", ["1,350 €", "1,900", "2,900", "over"], [6, 7, 11, 17])]
    f, X = plt.subplots(2, 3, figsize=(9.8, 6.2), gridspec_kw=dict(wspace=.1, hspace=.55))
    for a, (t, u, L, v) in zip(X.flat, D):
        n = len(v); x = range(n); a.set_xlim(-.6, n - .3); a.set_ylim(0, 98); a.set_yticks([]); an.columns(a, x, v, ["plain"] * (n - 1) + ["navy"], width=.58, depth=5); a.set_xticks(x, L, fontsize=8.8); [s.set_visible(False) for k, s in a.spines.items() if k != "bottom"]; [an.num(a, i, q, f"{q:.0f} %", 2, 10, ha="center", size=9.6) for i, q in enumerate(v)]
        an.name(a, 0, 1.02, t, xycoords="axes fraction", size=11, va="bottom"); an.name(a, 0, 1.0, u, xycoords="axes fraction", size=9, color=an.TEXT, weight=500, va="top")
    save(f, "who_money")

@plot
def who_school():  # v: Austrian school survey; J+S camps
    f, X = plt.subplots(1, 2, figsize=(9.8, 3.4), gridspec_kw=dict(wspace=.16))
    for a, t, d, top in ((X[0], "Austria: pupils on a multi-day winter sports event", {1999: 171.056, 2002: 152.766, 2005: 149.407, 2010: 133.343, 2018: 109.426}, 200), (X[1], "Switzerland: in school snow camps with state support", {2014: 92.281, 2015: 94.739, 2016: 94.809, 2017: 96.572, 2018: 98.127, 2019: 101.062, 2020: 92.836}, 200)):
        Y = list(d); a.set_ylim(0, top); a.set_xlim(Y[0] - 1, Y[-1] + 1); a.set_yticks([0, 50, 100, 150]); a.set_yticklabels(["0", "50,000", "100,000", "150,000"] if a is X[0] else [""] * 4); a.set_xticks(Y if len(Y) < 6 else Y[::2], [f"{y % 100:02d}/{(y + 1) % 100:02d}" for y in Y] if len(Y) < 6 else None); an.slab(a); k = len(Y) - 1 if a is X[0] else len(Y); an.line(a, Y[:k], [d[y] for y in Y[:k]], "navy", dots="full", last=None)
        if a is X[0]: an.line(a, Y[-2:], [d[y] for y in Y[-2:]], "navy", dots="full", last=None, ls=(0, (1.2, 1.8))); an.name(a, Y[-1], d[Y[-1]], "other categories", dx=0, dy=-28, size=9, ha="right", color=an.TEXT, weight=500)  # the survey of 2018/19 counts in other categories
        for y in (Y[0], Y[-1]): an.num(a, y, d[y], f"{d[y]:,.0f},000".replace(",000,000", ",000"), 0, 13 if y == Y[0] else -14, ha="left" if y == Y[0] else "right", halo=True)
        an.unit(a, t)
    save(f, "who_school")

@plot
def who_stop():  # v: Swiss panel 2016, p. 53
    D = [("Too expensive overall", 51.3, 32), ("Equipment too expensive", 39.5, 17.1), ("Lost interest", 29.9, 17.1), ("Lift ticket too expensive", 28, 25.3), ("Do not ski well enough", 25, 5.3), ("Too crowded", 22.7, 21.3), ("Cold or wet", 21.1, 9.3), ("Health", 19.7, 46.7), ("Nobody to go with", 11.8, 18.7)]
    f, a = an.figure(8.8, 5.2); an.rows(a, [d[0] for d in D]); n = len(D); a.set_xlim(0, 62)
    for i, (t, u, v) in enumerate(D): y = n - 1 - i; a.plot([u, v], [y, y], color=an.EDGE, lw=1.3, zorder=3); an.dot(a, u, y, "navy", 9); an.dot(a, v, y, "white", 9); an.num(a, u, y, f"{u:.0f}", 10 if u > v else -10, 0, ha="left" if u > v else "right"); an.num(a, v, y, f"{v:.0f}", -10 if u > v else 10, 0, ha="right" if u > v else "left", color=an.TEXT)
    an.ruler(a, range(0, 61, 20), [f"{v} %" for v in range(0, 61, 20)]); an.key(a, [("navy", "stopped before 21"), ("white", "stopped after 40")], y=-.13); save(f, "who_stop")

@plot
def who_holiday():  # a: NIT / Österreich Werbung, winter potential 2026/27 (aw27), residents aged 18 to 75
    D = [("Switzerland", [10, 21, 12, 32, 25]), ("Austria", [7, 17, 12, 31, 34]), ("Germany", [4, 12, 13, 21, 50])]; K = ["navy", "slate", "mid", "diag", "white"]
    f, a = an.figure(8.8, 3); an.rows(a, [d[0] for d in D]); a.set_xlim(0, 104)
    for i, (t, v) in enumerate(D):
        z = np.array(v) / sum(v) * 100; c = np.cumsum(z); an.Block(a, 0, 2 - i - .28, 100, 2 - i + .28, depth=5, parts=list(zip(c, K))); [an.num(a, c[j] - z[j] / 2, 2 - i, f"{v[j]}" + (" %" if v[j] > 9 else ""), ha="center", color="white" if j < 2 else an.INK, halo=j == 3) for j in range(5)]
    an.key(a, [("navy", "several times a year"), ("slate", "once a year"), ("mid", "every few years"), ("diag", "used to"), ("white", "never")], y=-.13); save(f, "who_holiday")

@plot
def who_cost():  # v: Post Office Ski Resort Report 2025/26 (cost), cheapest and dearest of each country among 30 resorts
    D = [("Passo Tonale, Italy", 1797), ("Bansko, Bulgaria", 2093), ("Kranjska Gora, Slovenia", 2117), ("Beitostølen, Norway", 2179), ("Pyhä, Finland", 2404), ("Arinsal, Andorra", 2441), ("Cervinia, Italy", 2682), ("La Toussuire, France", 2716), ("Rauris, Austria", 2727), ("Les Arcs, France", 3567), ("Saalbach, Austria", 4060)]
    f, a = an.figure(8.8, 5.2); an.rows(a, [d[0] for d in D]); n = len(D); a.set_xlim(0, 4700)
    for i, (t, v) in enumerate(D): y = n - 1 - i; an.Block(a, 0, y - .27, v, y + .27, "navy" if i in (0, n - 1) else "plain", depth=5); an.num(a, v, y, f"£{v:,}", dx=11)
    an.unit(a, "A family of four, six days on snow, winter 2025/26, without bed and journey"); save(f, "who_cost")

if __name__ == "__main__":
    an.use()
    for n in sys.argv[1:] or P_: P_[n]()
