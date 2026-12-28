#!/usr/bin/env python3
"""Second round of data figures (27 Dec 2026), drawn from notes/data/*.csv -> assets/steel-article/media/r2_*.webp. Style: bin/energy_article/style.py.
    python3 bin/steel_article/plots_r2.py [timeline heat first bloom output fuel speeds process world hours deaths times passes clocks concast eafheat things usegdp life jobs companies energy sizes]
Every figure names its source keys (note prefix : ref key) in the docstring; values come from the CSVs unless said otherwise."""
import csv, importlib.util, math, pathlib, sys
import numpy as np
H = pathlib.Path(__file__).resolve().parent
sp = importlib.util.spec_from_file_location("st", H.parent / "energy_article" / "style.py"); s = importlib.util.module_from_spec(sp); sp.loader.exec_module(s)
s.OUT = H.parents[1] / "assets" / "steel-article" / "media"
plt, INK, INK2, MUTED, RULE, BLUE, WARM, TEAL, VIOLET, GOLD, HOT = s.plt, s.INK, s.INK2, s.MUTED, s.RULE, s.BLUE, s.WARM, s.TEAL, s.VIOLET, "#C99A1E", "#E8792F"
from matplotlib.patches import Rectangle, Polygon, Circle, FancyBboxPatch

def D(name): return list(csv.DictReader(open(H / "notes/data" / f"{name}.csv")))
def F(v): return float(v) if v not in ("", None) else None
def save(f, n): s.save(f, f"r2_{n}.webp")
def bare(a, *sides):
    for q in sides or ("left", "bottom"): a.spines[q].set_visible(False)

# ---------------------------------------------------------------- history
def timeline():
    """h: metal_timeline.csv; s: met chin hist lorrb un ld; i: hms cow; the time axis is stretched towards the present"""
    K = [(-8600, 0), (-3500, 1.7), (-1000, 4.1), (1, 5.4), (1000, 6.5), (1500, 7.5), (1700, 8.6), (1800, 9.7), (1900, 11.3), (1960, 12.3), (2030, 13.2)]; X = lambda y: float(np.interp(y, *zip(*K)))
    f, a = plt.subplots(figsize=(12.4, 8.2)); L = ["Copper and bronze", "Iron, never melted", "Steel by skill", "Liquid iron", "Steel by the tonne"]; C = [GOLD, INK2, VIOLET, WARM, BLUE]
    for i, (n, c) in enumerate(zip(L, C)): a.axhspan(3.5 - i, 4.5 - i, color=c, alpha=.055, lw=0); a.text(.05, 4.44 - i, n, color=c, weight="bold", fontsize=12.5, va="top")
    # lane, year, text, height in the lane (0 bottom .. 1 top), side
    E = [(0, -7850, "hammered copper, Çayönü\n8200–7500 BCE", .5, "r"), (0, -4700, "smelted copper, Balkans\n5000–4400 BCE", .16, "r"), (0, -1500, "Great Orme mine, Wales\n1600–1400 BCE", .74, "r"), (0, -1300, "Uluburun wreck: 10 t copper, 1 t tin\nabout 1300 BCE", .3, "r"),
         (1, -3200, "beads from a meteorite, Gerzeh\nabout 3200 BCE", .5, "r"), (1, -1850, "smelted iron, Anatolia\n20th–18th century BCE", .16, "r"), (1, -925, "smelting site Tell Hammeh, Jordan\n1000–850 BCE", .76, "r"), (1, 395, "Delhi pillar, over 6 t\nabout 400", .3, "r"), (1, 1663, "Catalan forge, air from falling water\n17th century", .6, "r"),
         (2, -1000, "quenched knives, Cyprus\n11th–10th century BCE", .5, "r"), (2, 850, "wind furnaces, Sri Lanka\n7th–11th century", .16, "l"), (2, 1000, "crucible steel, Merv\n9th–10th century", .76, "r"), (2, 1601, "bars baked in charcoal\nNuremberg, 1601", .3, "r"), (2, 1742, "Huntsman's crucible steel\nSheffield, 1740s", .76, "r"),
         (3, -480, "cast iron, Jiangsu\nearly 5th century BCE", .5, "r"), (3, 31, "water-driven bellows\nabout 31 CE", .16, "r"), (3, 1200, "Lapphyttan, Sweden\n12th century", .76, "r"), (3, 1543, "iron cannon, the Weald\n1543", .16, "r"), (3, 1709, "smelting with coke\n1709", .5, "r"), (3, 1828, "hot blast\n1828", .16, "r"), (3, 2025, "14,000 t a day\nfrom one furnace", .76, "l"),
         (4, 1856, "Bessemer's converter\n1856", .82, "l"), (4, 1878, "phosphorus solved\n1878", .5, "l"), (4, 1868, "open hearth\n1860s", .16, "l"), (4, 1900, "arc furnace\n1900", .5, "r"), (4, 1952, "oxygen, 1952", .82, "l"), (4, 2025, "1,849 million t\n2025", .16, "l")]
    for k, y, tx, dy, sd in E: yy = 3.5 - k + dy; a.plot(X(y), yy, "o", color=C[k], ms=8, zorder=4, mec="white", mew=1); a.text(X(y) + (-.11 if sd == "l" else .11), yy, tx, fontsize=9.6, va="center", ha="right" if sd == "l" else "left", linespacing=1.18)
    T = [-8000, -3500, -2000, -1000, 1, 1000, 1500, 1700, 1800, 1900, 1950, 2000]; a.set_xticks([X(q) for q in T], [f"{-q} BCE" if q < 0 else str(q) if q > 1 else "1 CE" for q in T], fontsize=9.4); a.set_xlim(0, 13.3); a.set_ylim(-.5, 4.5); a.set_yticks([]); bare(a, "left"); a.tick_params(length=3)
    for q in T: a.axvline(X(q), color="white", lw=1.2, zorder=0)
    save(f, "timeline")

def heat():
    """h: temperatures_reached.csv (bo ty sa si2 fe); s:aef (1147 °C); i:hms (Huntsman 1600); p:book (flame 1,900-2,300)"""
    f, a = plt.subplots(figsize=(9.6, 4.5)); R = [("Six blowpipes, small crucible", 1000, 1100, GOLD), ("Lever bellows, crucible", 1200, 1300, GOLD), ("Bloomery, above the nozzle", 800, 1000, INK2), ("Bloomery, hot spot at the nozzle", 1450, 1650, INK2), ("Huntsman's coke furnace, 1740s", 1590, 1610, VIOLET), ("Modern blast furnace, at the nozzles", 1900, 2300, WARM)]
    for i, (n, lo, hi, c) in enumerate(R[::-1]): a.barh(i, hi - lo, left=lo, height=.5, color=c); a.text(hi + 14, i, f"about {(lo + hi) // 2:,}" if hi - lo < 30 else f"{lo:,}–{hi:,}", va="center", weight="semibold", fontsize=10, bbox=dict(facecolor="white", edgecolor="none", pad=1.2), zorder=5)
    a.set_yticks(range(len(R)), [r[0] for r in R[::-1]], fontsize=10.5, color=INK); a.tick_params(left=False); a.set_xlim(700, 2480); a.set_ylim(-.6, 6.75)
    for x, t, c, h in ((1085, "copper melts\n1,085 °C", GOLD, "right"), (1147, "iron with 4.3 % carbon\nmelts, 1,147 °C", WARM, "left"), (1538, "pure iron melts\n1,538 °C", BLUE, "left")): a.axvline(x, color=c, lw=1.6, ls=(0, (4, 3)), zorder=0, ymax=.9); a.text(x + (8 if h == "left" else -8), 6.55, t, color=c, weight="bold", fontsize=9.6, ha=h, va="top")
    a.set_xlabel("°C"); bare(a, "left"); s.grid(a, "x"); save(f, "heat")

def first():
    """h: first_iron_by_region.csv"""
    R = [("Central Anatolia, objects with slag traces", -2000, -1701, 0), ("Uttar Pradesh, India", -1800, -1000, 0), ("Cyprus and the Levant", -1200, -1000, 0), ("Central Greece", -1100, -1051, 0), ("Northern and central Italy", -1000, -750, 0), ("Central Europe (Hallstatt)", -800, -450, 0), ("Britain", -800, -700, 2), ("Burkina Faso (Douroula)", -800, -701, 0), ("Xinjiang, north-west China", -800, -701, 0), ("Central Nigeria (Nok)", -700, -601, 0), ("Jiangsu, China: cast iron", -500, -401, 0), ("Tamil Nadu, India", -3345, -2953, 1), ("Oboui, Central African Republic", -2300, -1900, 1)]
    f, a = plt.subplots(figsize=(9.6, 4.9)); n = len(R)
    for i, (t, lo, hi, d) in enumerate(R):
        y = n - 1 - i - (.6 if d == 1 else 0)
        if d == 1: a.barh(y, hi - lo, left=lo, height=.56, facecolor="white", edgecolor=WARM, hatch="////", lw=1.2)
        elif d == 2: a.plot([lo, -430], [y, y], color=BLUE, lw=3); a.plot(lo, y, "|", color=BLUE, ms=15, mew=3); a.plot(-430, y, ">", color=BLUE, ms=7)
        else: a.barh(y, hi - lo, left=lo, height=.56, color=TEAL if "China" in t else BLUE)
        a.text(lo - 35 if d != 1 else hi + 35, y, t, ha="right" if d != 1 else "left", va="center", fontsize=10)
    a.text(-3345, 1.0, "early dates in dispute", color=WARM, weight="bold", fontsize=10); a.axvline(-1200, color=MUTED, lw=1, ls=":"); a.text(-1215, n - .15, "end of the Bronze Age palaces", fontsize=9, color=MUTED, ha="right", va="center")
    a.set_yticks([]); a.set_xlim(-3500, -350); a.set_ylim(-1.2, n + .3); a.set_xticks([-3000, -2500, -2000, -1500, -1000, -500], ["3000 BCE", "2500", "2000", "1500", "1000", "500 BCE"]); bare(a, "left"); s.grid(a, "x"); save(f, "first")

def bloom():
    """h:sa smelt 26 (table 3) and the whole-chain model for 5 kg of bars (table 4)"""
    f, (a, b) = plt.subplots(1, 2, figsize=(10.6, 3.7), width_ratios=(1.35, 1)); R = [("Ore into the furnace", 40.9, MUTED), ("Iron contained in it", 23.7, INK2), ("Bloom, slag beaten out", 13.5, WARM), ("Billet, after forging", 8.55, WARM), ("Finished bars", 4.95, BLUE)]
    for i, (n, v, c) in enumerate(R[::-1]): a.barh(i, v, color=c, height=.62); a.text(v + .5, i, f"{v:g} kg", va="center", weight="semibold")
    a.set_yticks(range(5), [r[0] for r in R[::-1]], color=INK, fontsize=10.5); a.tick_params(left=False); a.set_xlim(0, 48); a.set_xlabel("One smelt in a rebuilt shaft furnace, kg"); s.grid(a, "x")
    Q = [("Ore, wood and charcoal", 50, INK2), ("Smelting", 16.5, WARM), ("Forging to a billet", 18.8, TEAL), ("Forging to bars", 30, BLUE)]
    for i, (n, v, c) in enumerate(Q[::-1]): b.barh(i, v, color=c, height=.62); b.text(v + .8, i, f"{v:g} h", va="center", weight="semibold")
    b.set_yticks(range(4), [q[0] for q in Q[::-1]], color=INK, fontsize=10.5); b.tick_params(left=False); b.set_xlim(0, 60); b.set_xlabel("Hours of work for 5 kg of bars: 115 in all"); s.grid(b, "x"); f.tight_layout(w_pad=2.4); save(f, "bloom")

def output():
    """h:lpe; d: bf_size.csv (weald jp ifn shan); d:haer (US averages 1880, 1900, ton not stated); o:schw; i:co Willey 1776 (more than 20 t a week)"""
    P = [(1250, .1, "Lapphyttan, Sweden, about 0.1 t", (10, -9), "left", "center"), (1555, .762, "Panningridge, 0.8 t", (-9, 3), "right", "center"), (1745, 1.42, "Waldron, 1.4 t", (-9, 3), "right", "center"), (1776, 2.9, "Willey, with a steam engine, 3 t", (-9, 5), "right", "center"), (1880, 25.2, "average US furnace, 25 t", (-9, 4), "right", "center"), (1903, 150, "Yawata, Japan, 150 t", (-9, 4), "right", "center"), (1973, 1148, "average West German\nfurnace, 1,150 t", (-10, 6), "right", "center"), (2025, 14000, "Shagang 4, China\n14,000 t", (-10, 0), "right", "center")]
    f, a = plt.subplots(figsize=(9.6, 4.6)); x, y = zip(*[(p[0], p[1]) for p in P]); a.plot(x, y, color=WARM, lw=2, alpha=.45); a.plot(x, y, "o", color=WARM, ms=8, mec="white", mew=1)
    for u, v, t, o, ha, va in P: a.annotate(t, (u, v), o, textcoords="offset points", ha=ha, va=va, fontsize=10, linespacing=1.15)
    a.set_yscale("log"); a.set_ylim(.05, 40000); a.set_xlim(1200, 2045); a.set_yticks([.1, 1, 10, 100, 1000, 10000], ["0.1", "1", "10", "100", "1,000", "10,000"]); a.minorticks_off(); a.set_ylabel("Tonnes of iron from one furnace per day"); s.grid(a); save(f, "output")

def fuel():
    """i: coal_or_coke_per_ton_iron.csv (co cly jp); d: bf_fuel_rate.csv (haer jp yrb fra gas2)"""
    f, (a, b) = plt.subplots(1, 2, figsize=(11, 4.1), width_ratios=(1.35, 1)); P = [(1721, 3700, "Coalbrookdale\n3,700", (-2, -28), "left"), (1829, 3631, "Clyde, cold blast\n3,630", (-6, 9), "right"), (1830, 2321, "Clyde, hot blast\n2,320", (-7, -4), "right"), (1856, 1500, "Pennsylvania\n1,500", (-5, -26), "right"), (1901, 1700, "Japan\n1,700", (6, 7), "left"), (1934, 1020, "", (0, 0), "left"), (1950, 912, "", (0, 0), "left"), (1960, 834, "West Germany\n834", (3, 15), "left"), (1970, 559, "", (0, 0), "left"), (2021, 362, "Germany\n362", (-2, 9), "center")]
    x, y = zip(*[(p[0], p[1]) for p in P]); a.plot(x, y, color=INK2, lw=2, alpha=.5); a.plot(x, y, "o", color=INK2, ms=7, mec="white", mew=1)
    for u, v, t, o, ha in P: a.annotate(t, (u, v), o, textcoords="offset points", ha=ha, fontsize=9.6, linespacing=1.15) if t else None
    a.set_ylim(0, 4400); a.set_xlim(1705, 2040); a.set_ylabel("kg of coke per tonne of iron"); s.grid(a); a.set_title("Three centuries, single works and countries")
    R = [(1960, 834, 0, 0), (1965, 672, 8, 0), (1970, 559, 50, 0), (1976, 482, 62, 0), (2010, 348.1, 10.8, 137.8), (2016, 348, 1.25, 177.5), (2021, 361.6, 1.05, 191.9)]; k = np.arange(len(R)); c, o, p = (np.array([r[i] for r in R]) for i in (1, 2, 3))
    b.bar(k, c, color=INK2, width=.7); b.bar(k, o, bottom=c, color=GOLD, width=.7); b.bar(k, p, bottom=c + o, color=WARM, width=.7)
    for i, r in enumerate(R): b.text(i, sum(r[1:]) + 14, f"{sum(r[1:]):.0f}", ha="center", weight="semibold", fontsize=9.6)
    b.text(0, 400, "coke", color="white", weight="bold", ha="center"); b.text(2.0, 660, "oil", color=GOLD, weight="bold", ha="center"); b.text(5, 625, "injected coal", color=WARM, weight="bold", ha="center"); b.set_xticks(k, [r[0] for r in R]); b.set_ylim(0, 940); b.set_title("Germany, kg per tonne of iron"); s.grid(b); f.tight_layout(w_pad=2); save(f, "fuel")

def speeds():
    """i: steelmaking_heat_time.csv (fitch ch); q:cip (232 t in 33.7 min), q:energy (165 t in 41 min)"""
    R = [("Four crucibles, 1917", .0454, VIOLET, "0.18 t in 4 hours"), ("Puddling furnace, 1908", .125, INK2, "a quarter of a tonne in 2 hours"), ("Open hearth, 1917", 5.67, TEAL, "45 t in 8 hours"), ("Bessemer converter, 1917", 40.8, WARM, "14 t every 20 minutes"), ("Electric furnace, Türkiye, 2020", 241, BLUE, "165 t in 41 minutes"), ("Oxygen converter, 2009", 413, WARM, "232 t in 34 minutes")]
    f, a = plt.subplots(figsize=(9.8, 3.7))
    for i, (n, v, c, t) in enumerate(R[::-1]): a.barh(i, v - .02, left=.02, color=c, height=.62); a.text(v * 1.13, i, (f"{v:.0f}" if v > 20 else f"{v:.1f}" if v > 1 else f"{v:.2f}".rstrip("0")) + " t/h", va="center", weight="bold", fontsize=10); a.text(.0235, i, t, va="center", color="white", fontsize=9.2) if v > 3 else a.text(v * 2.8, i, t, va="center", color=MUTED, fontsize=9.2)
    a.set_xscale("log"); a.set_xlim(.02, 1500); a.set_yticks(range(6), [r[0] for r in R[::-1]], color=INK, fontsize=10.5); a.tick_params(left=False); a.set_xticks([.1, 1, 10, 100, 1000], ["0.1", "1", "10", "100", "1,000"]); a.minorticks_off(); a.set_xlabel("Tonnes of metal per hour from one furnace (logarithmic)"); s.grid(a, "x"); save(f, "speeds")

def process():
    """i: us_steel_by_process.csv (c75 c68 c73); d: process_share.csv (un yrb y1980 ... ws26)"""
    f, (a, b) = plt.subplots(1, 2, figsize=(11.2, 4.1), sharey=True, width_ratios=(1.35, 1)); K = ["bessemer", "open_hearth", "crucible", "electric", "BOF"]; COL = [VIOLET, TEAL, GOLD, BLUE, WARM]; X, V = [], []
    for r in D("us_steel_by_process"):
        v = [F(r[k]) or 0 for k in K]; v[3] += F(r["electric_and_other"]) or 0
        if int(r["year"]) < 1870 or not v[0] + v[1]: continue
        t = sum(v); X.append(int(r["year"])); V.append([100 * q / t for q in (v[0], v[1], v[2], v[3], v[4])])
    o = [2, 0, 1, 4, 3]; V = np.array(V).T; a.stackplot(X, [V[i] for i in o], colors=[COL[i] for i in o], lw=0, alpha=.9); a.set_xlim(X[0], X[-1]); a.set_ylim(0, 100); a.set_title("United States, 1870 to 1970"); a.set_ylabel("% of raw steel")
    for x, y, t in ((1886, 45, "Bessemer"), (1938, 50, "open hearth"),): a.text(x, y, t, color="white", weight="bold", ha="center", fontsize=11.5)
    a.annotate("crucible", (1871, 25), (1874, 8), color="white", weight="bold", fontsize=9.5); a.text(1966, 80, "oxygen", color="white", weight="bold", ha="center", fontsize=9.5, rotation=52); a.annotate("electric", (1961, 96), (1938, 91), color="white", weight="bold", fontsize=9.5, ha="center", arrowprops=dict(arrowstyle="-", color="white", lw=1))
    X, V = [], []; seen = set()
    for r in sorted(D("process_share"), key=lambda r: (int(r["year"]), r["scope"] != "world")):
        y = int(r["year"])
        if y in seen: continue
        seen.add(y); v = [F(r[k]) or 0 for k in ("bessemer_thomas_pct", "open_hearth_pct", "oxygen_pct", "electric_pct")]; t = sum(v); X.append(y); V.append([100 * q / t for q in v])
    V = np.array(V).T; b.stackplot(X, V, colors=[VIOLET, TEAL, WARM, BLUE], lw=0, alpha=.9); b.set_xlim(1950, 2025); b.set_title("World, 1950 to 2025")
    for x, y, t in ((1961, 43, "open hearth"), (2000, 35, "oxygen converter"), (2005, 85, "electric furnace")): b.text(x, y, t, color="white", weight="bold", ha="center", fontsize=11.5)
    b.text(1951, 5.5, "Bessemer, Thomas", color="white", weight="bold", fontsize=9.2); b.tick_params(left=False); f.tight_layout(w_pad=1.6); save(f, "process")

def world():
    """d: world_iron_steel_long.csv (mr gas2 dsi yrb ws24 ws25 ws26)"""
    P, S = {}, {}
    for r in D("world_iron_steel_long"):
        y = int(r["year"]); p, c = F(r["pig_iron_Mt"]), F(r["crude_steel_Mt"])
        if p and (y not in P or r["source"] in ("ws26", "ws25")): P[y] = p
        if c and ((y <= 1942 and r["source"] == "yrb") or (y > 1942 and (r["source"] in ("dsi",) and y not in S or r["source"] == "ws26"))): S[y] = c
    f, a = plt.subplots(figsize=(9.8, 4.4)); a.plot(*zip(*sorted(P.items())), color=INK2, lw=2.4); a.plot(*zip(*sorted(S.items())), color=WARM, lw=2.4); a.set_yscale("log"); a.set_ylim(.6, 4500); a.set_xlim(1797, 2062); a.set_yticks([1, 10, 100, 1000], ["1", "10", "100", "1,000"]); a.minorticks_off(); a.set_ylabel("Million tonnes a year (logarithmic)"); s.grid(a)
    a.text(2029, S[2025] * 1.35, "crude steel\n1,849", color=WARM, weight="bold", va="center", fontsize=10.5); a.text(2029, 720, "pig iron\n1,271", color=INK2, weight="bold", va="center", fontsize=10.5); a.text(1803, .72, "0.84 in 1800", color=INK2, fontsize=9.6, va="center")
    for y, t, v, o, h in ((1932, "Great Depression", S[1932], (22, -26), "left"), (1945, "end of the war", S[1945], (24, -20), "left"), (1974, "oil crisis", S[1974], (-26, 24), "right"), (2000, "China's building boom", S[2000], (-6, 34), "center"), (1900, "28 in 1900", S[1900], (8, -30), "center")): a.annotate(t, (y, v), o, textcoords="offset points", ha=h, fontsize=9.4, color=MUTED, arrowprops=dict(arrowstyle="-", color=MUTED, lw=.8))
    save(f, "world")

def hours():
    """i: labour_hours_per_tonne.csv (hrs); d:us (AISI, per finished US ton)"""
    f, a = plt.subplots(figsize=(8.8, 3.8)); R = D("labour_hours_per_tonne"); 
    for c, n, dy in (("Japan", WARM, 0), ("United States", BLUE, 0)):
        v = [(int(r["year"]), F(r["reported_hours_per_ton"])) for r in R if r["country"] == c and r["reported_hours_per_ton"]]; a.plot(*zip(*v), color=n, lw=2.6)
    a.plot([1982, 2022], [10.1, 1.9], "o", color=BLUE, ms=8); a.plot([1973, 1982, 2022], [10.0, 10.1, 1.9], color=BLUE, lw=1.6, ls=(0, (3, 3)), alpha=.6)
    a.text(1960, 55, "Japan: 62.8 hours in 1955,\n9.0 in 1973", color=WARM, weight="bold"); a.text(1955.3, 5, "United States: 14.1 in 1955", color=BLUE, weight="bold"); a.text(1983.5, 12, "10.1 in the early 1980s", color=BLUE, weight="bold"); a.text(2021.5, 4.6, "1.9 in 2022", color=BLUE, weight="bold", ha="right"); a.set_ylim(0, 67); a.set_xlim(1954, 2024); a.set_ylabel("Hours of work per ton of steel"); s.grid(a); save(f, "hours")

def deaths():
    """i: pittsburgh_fatalities.csv (fitch)"""
    R = sorted([(r["cause"], int(r["deaths"])) for r in D("pittsburgh_fatalities") if r["cause"] != "Miscellaneous"], key=lambda r: -r[1]) + [("Other causes", 46)]; N = {"Operation of cranes": "Cranes", "Falling from height or into pit": "Falls", "Hot metal explosions": "Explosions of hot metal", "Operation of broad gauge railroad": "Works railway, broad gauge", "Operation of narrow gauge railroad": "Works railway, narrow gauge", "Operation of rolls": "Rolling mills", "Loading and piling of steel and iron products": "Loading and piling", "Electric shock": "Electric shock", "Asphyxiation by furnace gas": "Furnace gas"}
    f, a = plt.subplots(figsize=(8.8, 3.9))
    for i, (n, v) in enumerate(R[::-1]): a.barh(i, v, color=MUTED if n == "Other causes" else WARM, height=.64); a.text(v + .6, i, v, va="center", weight="semibold")
    a.set_yticks(range(len(R)), [N.get(r[0], r[0]) for r in R[::-1]], color=INK, fontsize=10.5); a.tick_params(left=False); a.set_xlim(0, 52); a.set_xlabel("Deaths at work, July 1906 to June 1907"); s.grid(a, "x"); save(f, "deaths")

ALL = "timeline heat first bloom output fuel speeds process world hours deaths".split()
exec(compile((H / "plots_r2b.py").read_text(), "plots_r2b.py", "exec"))
if __name__ == "__main__":
    for n in sys.argv[1:] or ALL: globals()[n]()
