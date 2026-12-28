#!/usr/bin/env python3
"""Second round of data figures, drawn from notes/data/*.csv -> assets/steel-article/media/r2_*.webp. Look: figkit.anatomy (~/code/FigKit), the chart style that belongs to the anatomy figures.
    python3 bin/steel_article/plots_r2.py [timeline heat first bloom output fuel speeds process world hours deaths times passes clocks concast eafheat things usegdp life jobs companies energy sizes]
    STEEL_PLOTS=/tmp/x python3 …      writes a preview
Every figure names its source keys (note prefix : ref key) in the docstring; values come from the CSVs unless said otherwise."""
import csv, os, pathlib, sys
import numpy as np
H = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(pathlib.Path.home() / "code/FigKit"))
from figkit import anatomy as an
an.use(); OUT = pathlib.Path(os.environ.get("STEEL_PLOTS", H.parents[1] / "assets/steel-article/media"))
from matplotlib.patches import Rectangle, Polygon, Circle

def D(name): return list(csv.DictReader(open(H / "notes/data" / f"{name}.csv")))
def F(v): return float(v) if v not in ("", None) else None
def save(f, n): print("wrote", an.save(f, OUT / f"r2_{n}.webp"))
def leader(a, t, x, y, dx, dy, ha="left", size=9.4): a.annotate(t, (x, y), (dx, dy), textcoords="offset points", ha=ha, va="center", fontsize=size, color=an.TEXT, linespacing=1.15, zorder=7, arrowprops=dict(arrowstyle="-", color=an.EDGE, lw=.7, shrinkA=2, shrinkB=4))

# ---------------------------------------------------------------- history
def timeline():
    """h: metal_timeline.csv; s: met chin hist lorrb un ld; i: hms cow; the time axis is stretched towards the present"""
    K = [(-8600, 0), (-3500, 1.7), (-1000, 4.1), (1, 5.4), (1000, 6.5), (1500, 7.5), (1700, 8.6), (1800, 9.7), (1900, 11.3), (1960, 12.3), (2030, 13.2)]; X = lambda y: float(np.interp(y, *zip(*K)))
    f, a = an.figure(12.4, 8.4); L = ["Copper and bronze", "Iron, never melted", "Steel by skill", "Liquid iron", "Steel by the tonne"]; C = ["slate", "slate", "slate", 1400, "navy"]      # the liquid lane has the colour of liquid iron
    for i, n in enumerate(L): a.axhspan(3.5 - i, 4.5 - i, color=(an.T3, "#ffffff")[i % 2], lw=0, zorder=.3); an.name(a, .07, 4.42 - i, n, size=12.5, va="top", weight="bold"); a.axhline(3.5 - i, color=an.RULE, lw=.7, zorder=.4)
    # lane, year, text, height in the lane (0 bottom .. 1 top), side
    E = [(0, -7850, "hammered copper, Çayönü\n8200–7500 BCE", .5, "r"), (0, -4700, "smelted copper, Balkans\n5000–4400 BCE", .16, "r"), (0, -1500, "Great Orme mine, Wales\n1600–1400 BCE", .74, "r"), (0, -1300, "Uluburun wreck: 10 t copper, 1 t tin\nabout 1300 BCE", .3, "r"),
         (1, -3200, "beads from a meteorite, Gerzeh\nabout 3200 BCE", .45, "r"), (1, -1850, "smelted iron, Anatolia\n20th–18th century BCE", .16, "r"), (1, -925, "smelting site Tell Hammeh, Jordan\n1000–850 BCE", .8, "r"), (1, 395, "Delhi pillar, over 6 t\nabout 400", .3, "r"), (1, 1663, "Catalan forge, air from falling water\n17th century", .6, "r"),
         (2, -1000, "quenched knives, Cyprus\n11th–10th century BCE", .5, "r"), (2, 850, "wind furnaces, Sri Lanka\n7th–11th century", .16, "l"), (2, 1000, "crucible steel, Merv\n9th–10th century", .76, "r"), (2, 1601, "bars baked in charcoal\nNuremberg, 1601", .3, "r"), (2, 1742, "Huntsman's crucible steel\nSheffield, 1740s", .76, "r"),
         (3, -480, "cast iron, Jiangsu\nearly 5th century BCE", .5, "r"), (3, 31, "water-driven bellows\nabout 31 CE", .16, "r"), (3, 1200, "Lapphyttan, Sweden\n12th century", .76, "r"), (3, 1543, "iron cannon, the Weald\n1543", .16, "r"), (3, 1709, "smelting with coke\n1709", .5, "r"), (3, 1828, "hot blast\n1828", .16, "r"), (3, 2025, "14,000 t a day\nfrom one furnace", .76, "l"),
         (4, 1856, "Bessemer's converter\n1856", .82, "l"), (4, 1878, "phosphorus solved\n1878", .5, "l"), (4, 1868, "open hearth\n1860s", .16, "l"), (4, 1900, "arc furnace\n1900", .5, "r"), (4, 1952, "oxygen, 1952", .82, "l"), (4, 2025, "1,849 million t\n2025", .16, "l")]
    for k, y, tx, dy, sd in E: yy = 3.5 - k + dy; an.dot(a, X(y), yy, C[k], 8.4); a.text(X(y) + (-.11 if sd == "l" else .11), yy, tx, fontsize=9.6, color=an.INK, va="center", ha="right" if sd == "l" else "left", linespacing=1.18, zorder=6)
    T = [-8000, -3500, -2000, -1000, 1, 1000, 1500, 1700, 1800, 1900, 1950, 2000]; a.set_xticks([X(q) for q in T], ["8000 BCE", "3500", "2000", "1000 BCE", "1 CE"] + [str(q) for q in T[5:]], fontsize=9.4); a.set_xlim(0, 13.3); a.set_ylim(-.5, 4.5); a.set_yticks([]); an.slab(a, grid=None)
    for q in T: a.axvline(X(q), color=an.GRID, lw=.8, zorder=.45)
    save(f, "timeline")

def heat():
    """h: temperatures_reached.csv (bo ty sa si2 fe); s:aef (1147 °C); i:hms (Huntsman 1600); p:book (flame 1,900-2,300)"""
    f, a = an.figure(9.6, 4.7); R = [("Six blowpipes, small crucible", 1000, 1100), ("Lever bellows, crucible", 1200, 1300), ("Bloomery, above the nozzle", 800, 1000), ("Bloomery, hot spot at the nozzle", 1450, 1650), ("Huntsman's coke furnace, 1740s", 1585, 1615), ("Modern blast furnace, at the nozzles", 1900, 2300)]
    a.set_xlim(700, 2460); an.ranges(a, [(n, lo, hi, (lo, hi)) for n, lo, hi in R], height=.46, fmt=lambda lo, hi: f"about {(lo + hi) // 2:,}" if hi - lo < 40 else f"{lo:,}–{hi:,}"); an.ruler(a, range(800, 2401, 400), text="°C"); a.set_ylim(-.62, 6.75)
    for t in a.texts: t.set_bbox(dict(facecolor="white", edgecolor="none", pad=1.2))
    for x, t, h in ((1085, "copper melts\n1,085 °C", "right"), (1147, "iron with 4.3 % carbon\nmelts, 1,147 °C", "left"), (1538, "pure iron melts\n1,538 °C", "left")): a.axvline(x, color="#66728a", lw=1.2, ls=(0, (4.5, 2.8)), zorder=2, ymax=.9); an.name(a, x, 6.62, t, dx=6 if h == "left" else -6, size=9.4, ha=h, va="top")
    save(f, "heat")

def first():
    """h: first_iron_by_region.csv"""
    R = [("Central Anatolia, objects with slag traces", -2000, -1701, 0), ("Uttar Pradesh, India", -1800, -1000, 0), ("Cyprus and the Levant", -1200, -1000, 0), ("Central Greece", -1100, -1051, 0), ("Northern and central Italy", -1000, -750, 0), ("Central Europe (Hallstatt)", -800, -450, 0), ("Britain", -800, -700, 2), ("Burkina Faso (Douroula)", -800, -701, 0), ("Xinjiang, north-west China", -800, -701, 0), ("Central Nigeria (Nok)", -700, -601, 0), ("Jiangsu, China: cast iron", -500, -401, 0), ("Tamil Nadu, India", -3345, -2953, 1), ("Oboui, Central African Republic", -2300, -1900, 1)]
    f, a = an.figure(9.6, 5.1); n = len(R); a.set_xlim(-3500, -350); a.set_ylim(-1.2, n + .3); a.set_yticks([]); a.spines["left"].set_visible(False); an.ruler(a, [-3000, -2500, -2000, -1500, -1000, -500], ["3000 BCE", "2500", "2000", "1500", "1000", "500 BCE"])
    for i, (t, lo, hi, d) in enumerate(R):
        y = n - 1 - i - (.6 if d == 1 else 0); an.Block(a, lo, y - .25, -430 if d == 2 else hi, y + .25, ("mid", "diag", "white")[d], depth=6)
        if d == 2: an.name(a, -430, y, "→", dx=8, dy=0)
        an.name(a, lo if d != 1 else hi, y, t, dx=-8 if d != 1 else 12, ha="right" if d != 1 else "left", weight=500, size=9.8, halo=True)
    an.name(a, -3345, 1.15, "early dates in dispute", size=10); a.axvline(-1200, color="#66728a", lw=1, ls=(0, (4.5, 2.8)), zorder=2); a.text(-1215, n - .1, "end of the Bronze Age palaces", fontsize=9, color=an.TEXT, ha="right", va="center"); save(f, "first")

def bloom():
    """h:sa smelt 26 (table 3) and the whole-chain model for 5 kg of bars (table 4)"""
    f, (a, b) = an.figure(10.6, 3.6, 1, 2, width_ratios=(1.35, 1)); an.hbars(a, [("Ore into the furnace", 40.9, "white"), ("Iron contained in it", 23.7), ("Bloom, slag beaten out", 13.5, "mid"), ("Billet, after forging", 8.55, "mid"), ("Finished bars", 4.95, "navy")], fmt="{:g} kg", unit_text="One smelt in a rebuilt shaft furnace", xmax=48)
    an.hbars(b, [("Ore, wood and charcoal", 50), ("Smelting", 16.5), ("Forging to a billet", 18.8), ("Forging to bars", 30)], fmt="{:g} h", unit_text="Hours of work for 5 kg of bars: 115 in all", xmax=60, height=.5); f.tight_layout(w_pad=2.4); save(f, "bloom")

def output():
    """h:lpe; d: bf_size.csv (weald jp ifn shan); d:haer (US averages 1880, 1900, ton not stated); o:schw; i:co Willey 1776 (more than 20 t a week)"""
    P = [(1250, .1, "Lapphyttan, Sweden, about 0.1 t", (11, -8), "left"), (1555, .762, "Panningridge, 0.8 t", (-10, 4), "right"), (1745, 1.42, "Waldron, 1.4 t", (-10, 4), "right"), (1776, 2.9, "Willey, with a steam engine, 3 t", (-10, 5), "right"), (1880, 25.2, "average US furnace, 25 t", (-10, 4), "right"), (1903, 150, "Yawata, Japan, 150 t", (-10, 4), "right"), (1973, 1148, "average West German\nfurnace, 1,150 t", (-11, 6), "right"), (2025, 14000, "Shagang 4, China\n14,000 t", (-11, 0), "right")]
    f, a = an.figure(9.6, 4.8); x, y = zip(*[(p[0], p[1]) for p in P]); a.set_yscale("log"); a.set_ylim(.05, 40000); a.set_xlim(1200, 2045); a.set_yticks([.1, 1, 10, 100, 1000, 10000], ["0.1", "1", "10", "100", "1,000", "10,000"]); a.minorticks_off(); an.slab(a); an.line(a, x, y, dots="open", last=True)
    for u, v, t, o, h in P: an.name(a, u, v, t, *o, ha=h, size=9.8, weight=500)
    an.unit(a, "Tonnes of iron from one furnace per day"); save(f, "output")

def fuel():
    """i: coal_or_coke_per_ton_iron.csv (co cly jp); d: bf_fuel_rate.csv (haer jp yrb fra gas2)"""
    f, (a, b) = an.figure(11.4, 4.2, 1, 2, width_ratios=(1.35, 1)); P = [(1721, 3700, "Coalbrookdale", "3,700", (0, -27), "left"), (1829, 3631, "Clyde, cold blast", "3,630", (4, 21), "right"), (1830, 2321, "Clyde, hot blast", "2,320", (-10, -5), "right"), (1856, 1500, "Pennsylvania", "1,500", (-7, -19), "right"), (1901, 1700, "Japan", "1,700", (8, 11), "left"), (1934, 1020, 0, 0, 0, 0), (1950, 912, 0, 0, 0, 0), (1960, 834, "West Germany", "834", (6, 21), "left"), (1970, 559, 0, 0, 0, 0), (2021, 362, "Germany", "362", (0, 21), "center")]
    x, y = zip(*[(p[0], p[1]) for p in P]); a.set_ylim(0, 4400); a.set_xlim(1700, 2040); a.set_yticks(range(0, 4001, 1000), [f"{v:,}" for v in range(0, 4001, 1000)]); an.slab(a); an.line(a, x, y, dots="open", last=True)
    for u, v, t, q, o, ha in P: (an.name(a, u, v, t, o[0], o[1] + 6, ha=ha, size=9.6), an.num(a, u, v, q, o[0], o[1] - 6, ha=ha, size=9.6)) if t else None
    an.unit(a, "Coke per tonne of iron, kg: single works and countries")
    R = [(1960, 834, 0, 0), (1965, 672, 8, 0), (1970, 559, 50, 0), (1976, 482, 62, 0), (2010, 348.1, 10.8, 137.8), (2016, 348, 1.25, 177.5), (2021, 361.6, 1.05, 191.9)]; b.set_xlim(-.5, 6.6); b.set_ylim(0, 900); b.set_yticks([]); an.columns(b, range(7), [[(c, "mid"), (o, "dark"), (p, "diag")] for _, c, o, p in R], width=.68, depth=5, fmt="{:.0f}", size=9.6); b.set_xticks(range(7), [r[0] for r in R])
    an.name(b, 0, 420, "coke", ha="center"); leader(b, "oil", 2.2, 588, 13, 24, size=10); an.name(b, 5, 448, "injected\ncoal", ha="center", halo=True); an.unit(b, "Germany, kg per tonne of iron", dy=2); f.tight_layout(w_pad=2.6); save(f, "fuel")

def speeds():
    """i: steelmaking_heat_time.csv (fitch ch); q:cip (232 t in 33.7 min), q:energy (165 t in 41 min)"""
    R = [("Four crucibles, 1917", .0454, "white", "0.18 t in 4 hours"), ("Puddling furnace, 1908", .125, "white", "a quarter of a tonne in 2 hours"), ("Open hearth, 1917", 5.67, "white", "45 t in 8 hours"), ("Bessemer converter, 1917", 40.8, "navy", "14 t every 20 minutes"), ("Electric furnace, Türkiye, 2020", 241, "white", "165 t in 41 minutes"), ("Oxygen converter, 2009", 413, "navy", "232 t in 34 minutes")]
    f, a = an.figure(9.8, 3.9); a.set_xscale("log"); a.set_xlim(.02, 40000); an.pins(a, [(n, v, (f"{v:.0f}" if v > 20 else f"{v:.1f}" if v > 1 else f"{v:.2f}".rstrip("0")) + " t/h", k, t) for n, v, k, t in R], .02); an.ruler(a, [.1, 1, 10, 100, 1000], ["0.1", "1", "10", "100", "1,000"], "Tonnes of metal per hour from one furnace (logarithmic)"); save(f, "speeds")

def process():
    """i: us_steel_by_process.csv (c75 c68 c73); d: process_share.csv (un yrb y1980 ... ws26)"""
    f, (a, b) = an.figure(11.4, 4.3, 1, 2, width_ratios=(1.35, 1)); K = ["bessemer", "open_hearth", "crucible", "electric", "BOF"]; X, V = [], []
    for r in D("us_steel_by_process"):
        v = [F(r[k]) or 0 for k in K]; v[3] += F(r["electric_and_other"]) or 0
        if int(r["year"]) < 1870 or not v[0] + v[1]: continue
        t = sum(v); X.append(int(r["year"])); V.append([100 * q / t for q in v])
    V = np.array(V).T; TONE = {"bessemer": "mid", "open_hearth": "plain", "crucible": "dark", "electric": "diag", "BOF": "navy"}; a.set_xlim(X[0], X[-1]); a.set_ylim(0, 100); an.Areas(a, X, [(V[K.index(k)], TONE[k]) for k in ("crucible", "bessemer", "open_hearth", "BOF", "electric")]); bare(a)
    an.unit(a, "United States, 1870 to 1970, % of raw steel"); an.name(a, 1886, 45, "Bessemer", ha="center", size=11.5); an.name(a, 1934, 45, "open hearth", ha="center", size=11.5); an.name(a, 1875.5, 13, "crucible", size=9.5); [a.annotate(t, xy, at, weight="semibold", color=an.INK, fontsize=9.8, ha="center", va="center", zorder=8, arrowprops=dict(arrowstyle="-", color=an.INK, lw=.8, shrinkA=1, shrinkB=0)) for t, xy, at in (("electric", (1960, 95.5), (1938, 84)), ("oxygen", (1964.5, 82), (1947, 71)))]
    X, V = [], []; seen = set()
    for r in sorted(D("process_share"), key=lambda r: (int(r["year"]), r["scope"] != "world")):
        y = int(r["year"])
        if y in seen: continue
        seen.add(y); v = [F(r[k]) or 0 for k in ("bessemer_thomas_pct", "open_hearth_pct", "oxygen_pct", "electric_pct")]; t = sum(v); X.append(y); V.append([100 * q / t for q in v])
    V = np.array(V).T; b.set_xlim(1950, 2025); b.set_ylim(0, 100); an.Areas(b, X, list(zip(V, ("mid", "plain", "navy", "diag")))); bare(b); an.unit(b, "World, 1950 to 2025, %")
    for x, y, t, c in ((1961, 43, "open hearth", an.INK), (2000, 35, "oxygen converter", "white"), (2004, 85, "electric furnace", an.INK)): an.name(b, x, y, t, ha="center", size=11.5, color=c, halo=t[0] == "e")
    an.name(b, 1951, 5.5, "Bessemer, Thomas", size=9.2); f.tight_layout(w_pad=2.4); save(f, "process")
def bare(a):
    for q in a.spines.values(): q.set_visible(False)
    an.mono_ticks(a)

def world():
    """d: world_iron_steel_long.csv (mr gas2 dsi yrb ws24 ws25 ws26)"""
    P, S = {}, {}
    for r in D("world_iron_steel_long"):
        y = int(r["year"]); p, c = F(r["pig_iron_Mt"]), F(r["crude_steel_Mt"])
        if p and (y not in P or r["source"] in ("ws26", "ws25")): P[y] = p
        if c and ((y <= 1942 and r["source"] == "yrb") or (y > 1942 and (r["source"] in ("dsi",) and y not in S or r["source"] == "ws26"))): S[y] = c
    f, a = an.figure(9.8, 4.6); a.set_yscale("log"); a.set_ylim(.6, 4500); a.set_xlim(1797, 2030); a.set_yticks([1, 10, 100, 1000], ["1", "10", "100", "1,000"]); a.minorticks_off(); a.set_xticks(range(1800, 2001, 50)); an.slab(a); an.line(a, *zip(*sorted(P.items())), "slate", last=True); an.line(a, *zip(*sorted(S.items())), "navy", last=True)
    an.name(a, 2025, S[2025], "crude steel", dx=21, dy=13); an.num(a, 2025, S[2025], "1,849", dx=21, dy=1); an.name(a, 2025, P[max(P)], "pig iron", dx=21, dy=-6, color=an.TEXT); an.num(a, 2025, P[max(P)], "1,271", dx=21, dy=-18, color=an.TEXT); an.num(a, 1803, .72, "0.84 in 1800", size=9.4, color=an.TEXT)
    for y, t, v, dx, dy, h in ((1932, "Great Depression", S[1932], 26, -24, "left"), (1945, "end of the war", S[1945], 28, -20, "left"), (1974, "oil crisis", S[1974], -28, 22, "right"), (2000, "China's building boom", S[2000], -10, 32, "center"), (1900, "28 in 1900", S[1900], 10, -34, "center")): leader(a, t, y, v, dx, dy, h)
    an.unit(a, "Million tonnes a year (logarithmic)"); save(f, "world")

def hours():
    """i: labour_hours_per_tonne.csv (hrs); d:us (AISI, per finished US ton)"""
    f, a = an.figure(8.8, 4); R = D("labour_hours_per_tonne"); a.set_ylim(0, 67); a.set_xlim(1954, 2024); an.slab(a)
    for c, k in (("Japan", "slate"), ("United States", "navy")): v = [(int(r["year"]), F(r["reported_hours_per_ton"])) for r in R if r["country"] == c and r["reported_hours_per_ton"]]; an.line(a, *zip(*v), k)
    an.line(a, [1973, 1982, 2022], [10.0, 10.1, 1.9], "navy", lw=1.3, ls=(0, (4, 3))); [an.dot(a, u, v, "navy", 7.5) for u, v in ((1982, 10.1), (2022, 1.9))]
    an.name(a, 1960, 55, "Japan: 62.8 hours in 1955,\n9.0 in 1973", color=an.TEXT); an.name(a, 1955.3, 6, "United States: 14.1 in 1955"); an.name(a, 1983, 14.5, "10.1 in the early 1980s"); an.name(a, 2021.8, 7, "1.9 in 2022", ha="right"); an.unit(a, "Hours of work per ton of steel"); save(f, "hours")

def deaths():
    """i: pittsburgh_fatalities.csv (fitch)"""
    R = sorted([(r["cause"], int(r["deaths"])) for r in D("pittsburgh_fatalities") if r["cause"] != "Miscellaneous"], key=lambda r: -r[1]) + [("Other causes", 46)]; N = {"Operation of cranes": "Cranes", "Falling from height or into pit": "Falls", "Hot metal explosions": "Explosions of hot metal", "Operation of broad gauge railroad": "Works railway, broad gauge", "Operation of narrow gauge railroad": "Works railway, narrow gauge", "Operation of rolls": "Rolling mills", "Loading and piling of steel and iron products": "Loading and piling", "Electric shock": "Electric shock", "Asphyxiation by furnace gas": "Furnace gas"}
    f, a = an.figure(8.8, 4.3); an.hbars(a, [(N.get(n, n), v, 1300 if n == "Hot metal explosions" else "white" if n == "Other causes" else "mid") for n, v in R], unit_text="Deaths at work, July 1906 to June 1907", xmax=52); save(f, "deaths")

ALL = "timeline heat first bloom output fuel speeds process world hours deaths".split()
exec(compile((H / "plots_r2b.py").read_text(), "plots_r2b.py", "exec"))
if __name__ == "__main__":
    for n in sys.argv[1:] or ALL: globals()[n]()
