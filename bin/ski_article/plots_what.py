#!/usr/bin/env python3
"""Plots of the sections on what people ski (prose/72_what.md), same style and output as plots_who.py. Data: notes/data/what_*.csv and who_*.csv, sources in notes/98 and 81 to 84.
    python3 plots_what.py [name ...]      SKI_PLOTS=<folder> writes previews there; each function names its source"""
import csv, sys
import numpy as np
from plots import H, OUT, an, plt, save
from maps import Laea, polys, geodata
P_ = {}
def plot(f): P_[f.__name__] = f; return f
def tab(f): return list(csv.DictReader(open(H / f"notes/data/what_{f}.csv", encoding="utf-8")))
def bare(a, keep="bottom"): [s.set_visible(False) for k, s in a.spines.items() if k != keep]
def head(a, t, u, y=1.03, s=11.2): an.name(a, 0, y, t, xycoords="axes fraction", size=s, va="bottom"); an.name(a, 0, y - .015, u, xycoords="axes fraction", size=9, color=an.TEXT, weight=500, va="top")

@plot
def what_mix():  # n: 13372, LVVI, Friluftsliv 2018, CzechTourism; a: m26, Spectra 2025; f: ENPPS; q: SIA summits, Leisure White Paper 2026
    D = [("Norway", "2024, 16+", 21.1, None, 33.6, None), ("Finland", "2019 to 2021, 15 to 80", 11.2, 3.8, 29.7, None), ("Sweden", "2018, 16+", 23.8, 4.6, 22.3, None), ("Czechia", "last three years, 2026", 27, 8, 23, 3), ("Austria", "plans, winter 2025/26", 32, 5, 13, 8), ("Switzerland", "2025, 15+", 23.3, 3.6, 4.6, 3.7), ("France", "2020, 15+", 11, 1.4, 1.7, 1), ("United States", "2024/25, 6+", 4.2, 3.1, 1.9, None), ("Japan", "2025, 15 to 79", 2.3, 1.3, None, None)]
    f, X = plt.subplots(1, 4, figsize=(9.8, 6.4), sharey=True, gridspec_kw=dict(wspace=.1, left=.2)); n = len(D)
    for j, (a, t) in enumerate(zip(X, ("Downhill skiing", "Snowboard", "Cross-country", "Ski touring"))):
        a.set_xlim(0, 46); a.set_ylim(-.6, n - .3); a.set_xticks([]); bare(a, "left"); a.spines["left"].set_color(an.RULE); a.tick_params(axis="y", length=0); an.name(a, 0, 1.015, t, xycoords="axes fraction", size=11, va="bottom")
        for i, d in enumerate(D):
            y = n - 1 - i; v = d[2 + j]
            if v is None: an.name(a, 0, y, "with downhill" if d[0] == "Norway" and j != 2 else "not asked", dx=7, size=8.6, color=an.PALE, weight=500); continue
            top = v == max(q or 0 for q in d[2:]); an.Block(a, 0, y - .26, v, y + .26, "navy" if top else "plain", depth=5); an.num(a, v, y, f"{v:.0f}" if v >= 9.5 or isinstance(v, int) else f"{v:.1f}", dx=10, size=9.6)
    X[0].set_yticks([]); [(an.name(X[0], 0, n - 1 - i, d[0], dx=-10, dy=6, ha="right", size=10.4), an.name(X[0], 0, n - 1 - i, d[1], dx=-10, dy=-7, ha="right", size=8.4, color=an.TEXT, weight=500)) for i, d in enumerate(D)]
    save(f, "what_mix")

@plot
def what_nordic():  # n: SSB 13372 (2024), LVVI 2019-21
    D = [("Norway, 2024", ["16–24", "25–44", "45–66", "67+"], [37.4, 38.1, 37, 18.1], [43.9, 28, 16.7, 2.3]), ("Finland, 2019 to 2021", ["15–24", "25–44", "45–64", "65–74"], [24.6, 30.3, 32.6, 31], [23.3, 13.6, 10.1, 3.2])]
    f, X = plt.subplots(1, 2, figsize=(9.4, 4.1), sharey=True, gridspec_kw=dict(wspace=.1))
    for a, (t, g, u, v) in zip(X, D):
        x = np.arange(4); a.set_xlim(-.25, 3.35); a.set_ylim(0, 52); a.set_xticks(x, g); a.set_yticks([0, 20, 40], ["0", "20 %", "40 %"]); an.slab(a, depth=7); an.line(a, x, u, "slate", dots="open", last=None); an.line(a, x, v, "navy", dots="full", last=None)
        for i in range(4): hi = u[i] > v[i] and v[i] > 5; an.num(a, i, u[i], f"{u[i]:.0f}", 0, 12 if u[i] > v[i] else -14, ha="center", size=9.4, color=an.TEXT); an.num(a, i, v[i], f"{v[i]:.0f}", 0, -14 if hi else 12, ha="center", size=9.4)
        an.name(a, 0, 1.03, t, xycoords="axes fraction", size=11.2, va="bottom")
    an.key(X[0], [("white", "cross-country"), ("navy", "downhill (in Norway with snowboard and touring)")], y=-.16); save(f, "what_nordic")

@plot
def what_profile():  # a: m08 T5.1, m26 T6.1: mean age and share of women, people who name the sport
    D = [("Downhill skiing", (44, 48), (45, 48), 23.3), ("Snowboard", (26, 45), (35, 46), 3.6), ("Cross-country", (50, 49), (51, 50), 4.6), ("Ski touring", None, (48, 36), 3.7), ("Snowshoes", None, (55, 56), 2.0), ("Sledging", None, (40, 49), 2.1)]
    f, a = an.figure(8.8, 5.2); a.set_xlim(23, 60); a.set_ylim(31, 61); a.set_xticks(range(25, 61, 5)); a.set_yticks(range(35, 61, 5), [f"{v} %" for v in range(35, 61, 5)]); an.slab(a); a.plot([23, 60], [50, 50], color=an.PALE, lw=1.1, ls=(0, (4, 3)), zorder=2); an.name(a, 24, 50, "as many women as men", dy=9, size=9, color=an.TEXT, weight=500)
    L = {"Downhill skiing": (0, -22, "center"), "Snowboard": (0, 17, "center"), "Cross-country": (0, 16, "center"), "Ski touring": (12, 0, "left"), "Snowshoes": (0, 15, "center"), "Sledging": (0, -16, "center")}
    for t, o, p, s in D:
        if o and abs(o[0] - p[0]) > 3: a.annotate("", p, o, arrowprops=dict(arrowstyle="-", color=an.EDGE, lw=1.3), zorder=3); an.dot(a, *o, "white", 9); an.name(a, *o, "2007", dy=-15, ha="center", size=9, color=an.TEXT, weight=500)
        an.dot(a, *p, "navy" if t == "Snowboard" else "mid", 6 + 3.4 * s ** .5); dx, dy, ha = L[t]; an.name(a, *p, t, dx=dx, dy=dy, ha=ha, size=10.4)
    a.set_xlabel("average age, years"); an.unit(a, "Share of women"); save(f, "what_profile")

@plot
def what_japan():  # q: ares, after the Leisure White Papers
    R = tab("japan"); Y = [int(r["year"]) for r in R]; s = [int(r["ski_10k"]) / 100 for r in R]; b = [int(r["snowboard_10k"] or 0) / 100 for r in R]
    f, a = an.figure(9.8, 4.6); a.set_xlim(1981, 2023); a.set_ylim(0, 21); a.set_yticks([0, 5, 10, 15, 20]); a.set_xticks(range(1985, 2022, 5)); an.slab(a, depth=5)
    for y, u, v in zip(Y, s, b): an.Block(a, y - .36, 0, y + .36, u + v, "plain", depth=3, parts=[(u, "mid"), (u + v, "navy")] if v else [(u, "mid")], along="y")
    a.plot([2008.52] * 2, [0, 16.4], color=an.INK, lw=1.1, ls=(0, (4, 3)), zorder=8); an.name(a, 2008.9, 15.7, "from here asked online", size=9.2, color=an.TEXT, weight=500)
    an.num(a, 1993, 18.6, "18.6", 1, 10, ha="center"); an.num(a, 2021, 2.8, "2.8", 6, 11, ha="center", size=9.4); an.num(a, 1998, 18, "18.0", 1, 10, ha="center")
    an.key(a, [("mid", "skiing"), ("navy", "snowboard, counted since 1997")], y=-.12); an.unit(a, "Million people in Japan, at least once in the year"); save(f, "what_japan")

@plot
def what_board():  # own shares: snowboard / (snowboard + alpine). q: ares; n: nl-cbs; f: jrep. Right: n: fi-ski
    R = tab("japan"); J = {int(r["year"]): int(r["snowboard_10k"]) / (int(r["snowboard_10k"]) + int(r["ski_10k"])) * 100 for r in R if r["snowboard_10k"]}
    N, I = {}, {}
    for r in csv.DictReader(open(H / "notes/data/who_north_east.csv")):
        if r["survey"] == "CVO 37282" or "CVO" in r["survey"] and "principal" in r["activity_definition"]:
            if r["group"] in ("Alpine skiing", "Snowboarding") and "principal" in r["activity_definition"]: N.setdefault(int(r["fieldwork_year"][:4]) + 1, {})[r["group"]] = float(r["value"])
    for r in csv.DictReader(open(H / "notes/data/who_south.csv")):
        if "JFC" in r["survey"] and r["activity_definition"] == "Primary discipline" and r["group"] in ("Alpine skiing", "Snowboard"): I.setdefault(int(r["fieldwork_year"][:4]) + 1, {}).setdefault(r["group"], float(r["value"]))
    N = {y: d["Snowboarding"] / (d["Snowboarding"] + d["Alpine skiing"]) * 100 for y, d in sorted(N.items()) if len(d) == 2}; I = {y: d["Snowboard"] / (d["Snowboard"] + d["Alpine skiing"]) * 100 for y, d in sorted(I.items()) if len(d) == 2}; I.pop(2027, 0)
    print({k: round(v) for k, v in J.items()}, {k: round(v) for k, v in N.items()}, {k: round(v) for k, v in I.items()})
    f, (a, b) = plt.subplots(1, 2, figsize=(10.4, 4.5), gridspec_kw=dict(wspace=.2, width_ratios=[1.55, 1])); a.set_xlim(1994, 2027); a.set_ylim(0, 50); a.set_yticks(range(0, 51, 10), [f"{v} %" for v in range(0, 51, 10)]); a.set_xticks(range(1995, 2026, 5)); an.slab(a, depth=7)
    an.line(a, list(J), list(J.values()), "navy", last=None); an.line(a, list(N), list(N.values()), "slate", last=None); S = [y for y in I if y != 2021]; an.line(a, S, [I[y] for y in S], "dash", last=None); an.name(a, 2009, 42, "Japan", dx=4, dy=8, color=an.INK); an.name(a, 1999.5, 2, "the Netherlands", dx=8, dy=2, color=an.TEXT, size=9.6); an.name(a, 2021, 20, "Italy", dx=4, dy=13, color=an.TEXT)
    head(a, "Boards among boards and downhill skis", "people, holidays or regulars, by country", 1.12)
    g = ["15–24", "25–44", "45–64"]; V = [("1999", [13.4, 2.6, .4], "white"), ("2010", [14.5, 5.9, .8], "mid"), ("2020", [9.9, 6.3, 1.5], "navy")]; x = np.arange(3); b.set_xlim(-.5, 2.65); b.set_ylim(0, 18.5); b.set_yticks([]); bare(b); b.set_xticks(x, g)
    for k, (t, v, c) in enumerate(V): an.columns(b, x + (k - 1) * .27, v, c, width=.23, depth=4); [an.num(b, i + (k - 1) * .27, q, f"{q:.1f}", 2 - 3 * (k == 0), 9, ha="center", size=8) for i, q in enumerate(v)]
    head(b, "Finland: who snowboards", "percent of each age group", 1.12); an.key(b, [(c, t) for t, _, c in V], y=-.14); save(f, "what_board")

@plot
def what_italy():  # f: jrep and older issues, JFC Osservatorio: regulars by main discipline, thousand
    S = {}
    for r in csv.DictReader(open(H / "notes/data/who_south.csv")):
        if "JFC" in r["survey"] and r["activity_definition"] == "Primary discipline": S.setdefault(r["group"], {}).setdefault(int(r["fieldwork_year"][:4]) + 1, float(r["value"]) / 1000)
    f, a = an.figure(8.8, 4.8); a.set_xlim(2010.4, 2026.5); a.set_ylim(0, 640); a.set_yticks(range(0, 601, 200)); a.set_xticks(range(2012, 2027, 2)); an.slab(a)
    for g, t, k, dy in (("Snowboard", "Snowboard", "slate", 0), ("Snowshoeing", "Snowshoes", "pale", 0), ("Cross-country skiing", "Cross-country", "dash", 0), ("Ski mountaineering", "Ski touring", "navy", 0)):
        d = {y: v for y, v in S[g].items() if y <= 2026}; Y = sorted(d); print(t, d[Y[0]], d[Y[-1]]); i = Y.index(2020); an.line(a, Y[:i + 1], [d[y] for y in Y[:i + 1]], k, last=None); an.line(a, Y[i + 1:], [d[y] for y in Y[i + 1:]], k, last=None); an.num(a, Y[0], d[Y[0]], f"{d[Y[0]]:.0f}", 2, -11 if g.startswith("Cross") else 11, size=9.4, ha="center"); an.num(a, Y[-1], d[Y[-1]], f"{d[Y[-1]] + .01:.0f}", 24, 0, size=9.8); an.name(a, Y[-1], d[Y[-1]], t, dx=52, dy=0, size=10, color=an.INK if k == "navy" else an.TEXT)
    an.unit(a, "Thousand Italians who do it regularly, by main sport"); save(f, "what_italy")

SWE = {}
@plot
def what_regions():  # n: se21a, F2 by county, about 300 answers each; a: a98, Mikrozensus 1998, both sexes
    for r in csv.DictReader(open(H / "notes/data/who_north_east.csv")):
        if r["country"] == "Sweden" and r["breakdown"] == "region" and "Downhill" in r["activity_definition"]: SWE[{"Örebro": "Orebro"}.get(r["group"], r["group"])] = float(r["value"])
    AUT = {"Burgenland": 23.2, "Kärnten": 44.4, "Niederösterreich": 36.3, "Oberösterreich": 39.6, "Salzburg": 49.6, "Steiermark": 45.9, "Tirol": 50.2, "Vorarlberg": 40, "Wien": 28.8}
    from matplotlib.patches import PathPatch; from matplotlib.path import Path as MP
    C = ["#ffffff", "#e3e7ee", "#c5ccd8", "#8e9bb3", "#04204b"]; f, X = plt.subplots(1, 2, figsize=(10.4, 6.4), gridspec_kw=dict(width_ratios=[1.1, 1.62], wspace=.04))
    for a, cty, V, B, P, box, t, u in ((X[0], "Sweden", SWE, [0, 12, 18, 22, 30, 99], Laea(16.5, 62.5), (-560, -830, 400, 790), "Sweden, 2021", "downhill skiing in the past 12 months"), (X[1], "Austria", AUT, [0, 25, 35, 42, 48, 99], Laea(13.4, 47.6), (-310, -190, 345, 190), "Austria, 1998", "skis regularly or now and then")):
        for p, g in geodata.natural_earth("admin_1_states_provinces", "10m"):
            if p.get("admin") != cty: continue
            v = V[p["name"]]; k = next(i for i in range(5) if v < B[i + 1]); big = max(polys(g), key=lambda q: q.area)
            for q in polys(g):
                if q.area < .02: continue
                c = np.asarray(q.exterior.coords)[:, :2]; x, y = P(c[:, 0], c[:, 1]); a.add_patch(PathPatch(MP(np.c_[x, y]), fc=C[k], ec="#7f8aa0", lw=.7))
            r = big.representative_point(); x, y = P(r.x, r.y); lx, ly = {"Wien": (54, 26), "Stockholm": (22, 4), "Uppsala": (4, 5), "Gotland": (17, 0), "Södermanland": (3, -3), "Halland": (-18, -2), "Blekinge": (6, -13), "Kärnten": (4, 0), "Niederösterreich": (-14, 6), "Västmanland": (0, 2)}.get(p["name"], (0, 0))
            out = p["name"] in ("Wien", "Stockholm", "Gotland", "Halland", "Blekinge"); an.num(a, x, y, f"{v:.0f}", dx=lx, dy=ly, ha="center", size=10.5 if cty == "Austria" else 9, color="white" if k == 4 and not out else an.INK, weight="bold")
            if cty == "Austria": an.name(a, x, y, {"Wien": "Vienna", "Tirol": "Tyrol", "Kärnten": "Carinthia", "Steiermark": "Styria", "Niederösterreich": "Lower Austria", "Oberösterreich": "Upper Austria"}.get(p["name"], p["name"]), dx=lx, dy=ly - 13, ha="center", size=8.4, weight=500, color="white" if k == 4 else an.INK, halo=k != 4)
            if p["name"] == "Wien": a.annotate("", (x, y), (40, 20), textcoords="offset points", arrowprops=dict(arrowstyle="-", color=an.EDGE, lw=.9, shrinkA=0, shrinkB=0), zorder=6)
        a.set_xlim(box[0], box[2]); a.set_ylim(box[1], box[3]); a.set_aspect("equal"); a.set_xticks([]); a.set_yticks([]); bare(a, None)
    for a, t, u, y in ((X[0], "Sweden, 2021", "percent, downhill skiing\nin the past 12 months", .97), (X[1], "Austria, 1998", "percent, skis regularly or now and then", .97)): an.name(a, 0, y, t, xycoords="axes fraction", size=11.4, va="bottom"); an.name(a, 0, y - .01, u, xycoords="axes fraction", size=9, color=an.TEXT, weight=500, va="top")
    save(f, "what_regions")

@plot
def what_origin():  # n: SSB 13378, 14411, se21a; a: f20
    D = [("Norway, downhill", "16 and older, 2024", 13.9, 22.8), ("Norway, cross-country", "16 and older, 2024", 18.5, 37.1), ("Norway, downhill", "children of 6 to 15, 2024", 41, 60.4), ("Norway, cross-country", "children of 6 to 15, 2024", 54.4, 76.7), ("Sweden, downhill", "16 and older, 2021", 14, 21), ("Switzerland, downhill", "15 and older, 2019", 25.2, 36.9)]
    f, a = an.figure(8.8, 4.8); n = len(D); an.rows(a, [""] * n); a.set_xlim(0, 84)
    for i, (t, w, u, v) in enumerate(D): y = n - 1 - i; a.plot([u, v], [y, y], color=an.EDGE, lw=1.4, zorder=3); an.dot(a, u, y, "white", 10); an.dot(a, v, y, "navy", 10); an.num(a, u, y, f"{u:.0f}", -10, 0, ha="right", color=an.TEXT); an.num(a, v, y, f"{v:.0f}", 10, 0); an.name(a, 0, y, t, dx=-10, dy=6, ha="right", size=10.2); an.name(a, 0, y, w, dx=-10, dy=-7, ha="right", size=8.5, color=an.TEXT, weight=500)
    an.ruler(a, range(0, 81, 20), [f"{v} %" for v in range(0, 81, 20)]); an.key(a, [("white", "born abroad, in Switzerland: without a Swiss passport"), ("navy", "everybody else")], y=-.13); save(f, "what_origin")

SPOT = {"US": (-14.4, 2.2), "CA": (-13.6, 7.2), "CL": (-13, -4.6), "AR": (-11.2, -4.6), "GB": (-7.4, 3.6), "NO": (-4, 7.4), "SE": (-1.9, 7.6), "FI": (0, 7.4), "DK": (-4.2, 5.6), "NL": (-4.7, 3.7), "BE": (-5, 2), "DE": (-1.8, 3.2), "PL": (2.2, 4), "CZ": (2, 1.7), "SK": (3.9, 1.7), "FR": (-5.6, -.2), "CH": (-2.8, 0), "AT": (-.6, 0), "IT": (-1.8, -2.7), "ES": (-6.3, -3.3), "HU": (2.2, 0), "RO": (3.8, 0), "UA": (5.4, 2.9), "RU": (6, 6.2), "TR": (4.7, -2.4), "IR": (6.8, -1.8), "CN": (9.9, 2.2), "KR": (13, 3), "JP": (15.9, 3.2), "AU": (13.8, -4.4), "NZ": (15.6, -5)}
NM = {"US": "United States", "CA": "Canada", "CL": "Chile", "AR": "Argentina", "GB": "United\nKingdom", "NO": "Norway", "SE": "Sweden", "FI": "Finland", "DE": "Germany", "PL": "Poland", "CZ": "Czechia", "FR": "France", "CH": "Switz.", "AT": "Austria", "IT": "Italy", "ES": "Spain", "RU": "Russia", "CN": "China", "KR": "S. Korea", "JP": "Japan", "AU": "Australia", "NZ": "New\nZealand", "TR": "Turkey", "IR": "Iran", "NL": "NL", "BE": "BE", "DK": "DK", "SK": "SK", "HU": "HU", "RO": "RO", "UA": "Ukraine", "BY": "", "IS": ""}
@plot
def what_world():  # q: v22, country sheets, notes/data/what_world.csv (written from the pdf)
    D = [r for r in tab("world") if r["iso"] in SPOT]; print("on the map", sum(int(r["skiers"]) for r in D) / 1e6, "of", sum(int(r["skiers"]) for r in tab("world")) / 1e6)
    s = np.array([(int(r["skiers"]) / 1e6) ** .5 for r in D]); q = np.array([SPOT[r["iso"]] for r in D], float); o = q.copy()
    for it in range(4000):  # push overlapping squares apart along the smaller overlap, pull gently home
        m = 0
        for i in range(len(D)):
            for j in range(i):
                d = q[i] - q[j]; g = (s[i] + s[j]) / 2 + .3 - abs(d)
                if (g > 0).all(): k = int(g[1] < g[0]); h = g[k] / 2 * (1 if d[k] >= 0 else -1) * .5; w = s[j] ** 2 / (s[i] ** 2 + s[j] ** 2); q[i, k] += 2 * h * w; q[j, k] -= 2 * h * (1 - w); m = max(m, g[k])
        if it < 2500: q += (o - q) * .004
        elif m < .01: break
    f, a = plt.subplots(figsize=(11, 6.6)); B = [0, 3, 6, 11, 16, 25, 40]; C = ["white", "#e3e7ee", "#c5ccd8", "#97a3b8", "#5b6b8a", "#04204b"]; a.set_xlim(-17.3, 18); a.set_ylim(-7, 10.4); a.set_aspect("equal"); a.set_xticks([]); a.set_yticks([]); bare(a, None)
    for r, z, (x, y) in sorted(zip(D, s, q), key=lambda t: -t[2][1]):
        v = float(r["share_published"]); k = next(i for i in range(6) if v < B[i + 1]); h = z / 2; an.Block(a, x - h, y - h, x + h, y + h, "plain", depth=4, front=C[k], zorder=3 - y * .01); w = "white" if k >= 4 else an.INK; t = NM[r["iso"]]; n = int(r["skiers"]) / 1e6
        if z < 1.6: t = {"Czechia": "CZ", "Sweden": "SE", "Spain": "ES", "South\nKorea": "Korea", "Norway": "NO", "Finland": "FI", "Turkey": "TR", "Iran": "IR", "Argentina": "AR", "Chile": "CL", "Australia": "AU", "New\nZealand": "NZ", "Ukraine": "UA"}.get(t, t)
        if z > .95: L = max(map(len, t.split("\n"))); two = "\n" in t; u = min(14, 22 * z * .8 / (.7 * L), 9.4 if two else 99, z * 7); w_ = min(12.5, z * 6.3); an.name(a, x, y, t, dy=w_ * .72, ha="center", size=u, color=w, linespacing=1.02, zorder=9); an.num(a, x, y, f"{v:.0f} %", dy=-u * (1.25 if two else .78), ha="center", size=w_, color=w, zorder=9)
        else: an.name(a, x, y, t, ha="center", size=8 if z > .7 else 7, color=w, zorder=9)
    for i, t in enumerate(("under 3 %", "3 to 5 %", "6 to 10 %", "11 to 15 %", "16 to 24 %", "25 % or more")): x = -17 + i * 4.8; an.Block(a, x, 9.3, x + .8, 9.9, "plain", depth=3, front=C[i]); an.name(a, x + 1.15, 9.6, t, size=9.4, color=an.TEXT, weight=500)
    an.Block(a, -8.2, -6.4, -7.2, -5.4, "white", depth=3); an.name(a, -6.7, -5.9, "one million people", size=9.4, color=an.TEXT, weight=500); an.save(f, OUT / "what_world.webp", dpi=170)

@plot
def what_swiss():  # q: bfs, hotel nights, cantons of Graubünden and Valais, November to April
    R = [r for r in tab("nights") if r["destination"].startswith("Grau")]; g = lambda w: {r["origin"]: int(r["nights_thousand"]) for r in R if r["winter"] == w}; u, v = g("2005/06"), g("2025/26"); print(u, v)
    D = [("DE", "Germany"), ("UK", "United Kingdom"), ("BE", "Belgium"), ("NL", "Netherlands"), ("IT", "Italy"), ("FR", "France"), ("US", "United States"), ("PL", "Poland")]
    f, a = an.figure(8.8, 4.7); n = len(D); an.rows(a, [d[1] for d in D]); a.set_xlim(0, 1260)
    for i, (k, t) in enumerate(D): y = n - 1 - i; x, z = u[k], v[k]; a.plot([x, z], [y, y], color=an.EDGE, lw=1.4, zorder=3); an.dot(a, x, y, "white", 9.5); an.dot(a, z, y, "navy", 9.5); L = x < z; x > 50 and an.num(a, x, y, f"{x:,}", -10 if L else 10, 0, ha="right" if L else "left", color=an.TEXT); an.num(a, z, y, f"{z:,}" if x > 50 else f"{z}, from {x}", 10 if L else -10, 0, ha="left" if L else "right")
    an.ruler(a, range(0, 1201, 300), text="thousand nights in hotels, November to April"); an.key(a, [("white", "winter 2005/06"), ("navy", "winter 2025/26")], y=-.27); save(f, "what_swiss")

if __name__ == "__main__":
    an.use()
    for n in sys.argv[1:] or P_: P_[n]()
