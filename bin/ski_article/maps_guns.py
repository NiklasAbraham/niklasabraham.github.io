#!/usr/bin/env python3
"""Where the guns stand: shares of the runs that can be covered with machine-made snow, by region, and how much of the snow is made -> assets/ski-article/media/guns_*.webp   (SKI_PLOTS=<folder> writes a preview)
    python3 maps_guns.py [guns_alps guns_europe guns_america snow_split]      values: notes/data/snow_regions_alps.csv, snow_regions_world.csv and notes/45_snow_use.md, copied into the tables below"""
import sys
from maps_model import *
from matplotlib.patches import PathPatch; from matplotlib.path import Path as MP
from shapely.geometry import box as bx; from shapely.ops import unary_union
BIN = [0, 20, 40, 60, 75, 85, 101]; TXT = ["under 20 %", "20 to 39 %", "40 to 59 %", "60 to 74 %", "75 to 84 %", "85 % or more"]; COL = ["#ffffff", "#dfe5ee", "#b9c5d8", "#8b9cbb", "#4d6189", "#04204b"]
tone_ = lambda v: COL[int(np.digitize(int(v + .5), BIN)) - 1]
def shape(a, P, g, fc, ec="#7f8aa0", lw=.6, z=1, hatch=None, alpha=1.):
    for q in polys(g):
        c = np.asarray(q.exterior.coords)[:, :2]; x, y = P(c[:, 0], c[:, 1]); a.add_patch(PathPatch(MP(np.c_[x, y]), fc=fc, ec=ec, lw=lw, zorder=z, hatch=hatch, hatch_linewidth=.5, alpha=alpha))
def frame_(a, b): a.set_xlim(b[0], b[2]); a.set_ylim(b[1], b[3]); a.set_aspect("equal"); a.set_xticks([]); a.set_yticks([]); [s.set_color("#cfd6e2") for s in a.spines.values()]
def label(a, P, lo, la, v, t=None, size=11, dy=0, dx=0, pre=""):
    x, y = P(lo, la); w = "white" if v >= 75 else an.INK; an.num(a, x, y, f"{pre}{int(v + .5)}", ha="center", size=size, color=w, weight="bold", dx=dx, dy=dy, zorder=8, halo=v < 75)
    if t: an.name(a, x, y, t, ha="center", dy=dy - size * 1.15, dx=dx, size=size * .74, color=w, weight=600, zorder=8, halo=v < 75)
NSAA = {"Pacific Northwest": ("AK OR WA", 1.7, -121.3, 45.3), "Pacific Southwest": ("AZ CA NV", 10.2, -117.0, 38.6), "Rocky Mountains": ("CO ID MT NM UT WY", 10.4, -109.3, 42.2), "Midwest": ("IL IN IA KS MI MN MO NE ND OH SD WI", 79, -92.4, 42.6), "Southeast": ("AL GA KY MD NC TN VA WV", 84.5, -82.0, 37.0), "Northeast": ("CT ME MA NH NY NJ PA RI VT", 56.3, -75.8, 42.6)}
CAN = {"CA-AB": ("Alberta", 31, -114.8, 55.2), "CA-BC": ("British Columbia", 14, -123.6, 55.6), "CA-QC": ("Québec", 76, -72.0, 50.2), "CA-ON": ("Ontario", 95, -86.0, 50.4)}
def guns_america():
    P = Laea(-97, 47); f, a = plt.subplots(figsize=(11, 8.2)); a.set_facecolor("#eceff4"); st = {}; clip = bx(-170, 20, -50, 66)
    for p, g in geodata.natural_earth("admin_0_countries", "50m"):
        if p.get("ADM0_A3") in ("USA", "CAN", "MEX", "CUB", "BHS", "GRL"): shape(a, P, g.intersection(clip), "#ffffff", "#cfd6e2", z=.5, hatch="////" if p["ADM0_A3"] in ("USA", "CAN") else None)
    for p, g in geodata.natural_earth("admin_1_states_provinces", "10m"):
        if p.get("iso_a2") in ("US", "CA"): st[p["iso_3166_2"]] = g.simplify(.02)
    for n, (s, v, lo, la) in NSAA.items():
        for q in s.split():
            if q != "AK": shape(a, P, st["US-" + q], tone_(v), "#a9b6cc" if v < 75 else "#5b6b8a", .5)
        shape(a, P, unary_union([st["US-" + q].buffer(.03) for q in s.split() if q != "AK"]), "none", EDGE, 1.1, 2); label(a, P, lo, la, v, n, size=13)
    for k, (n, v, lo, la) in CAN.items(): shape(a, P, st[k], tone_(v), EDGE, 1.1, 2); label(a, P, lo, la, v, n, size=13)
    frame_(a, (-2650, -2150, 2950, 2050)); legend(a, 1880, -950, 1000, 1130, "Can be covered", [(dict(c=[c], marker="s"), t) for c, t in zip(COL, TXT)], 137); an.save(f, OUT / "guns_america.webp", dpi=170)
EQ = [("Italian Alps", "Alps-Italy", 90), ("Austrian Alps", "Alps-Austria", 75), ("Slovenian Alps", "Alps-Slovenia", 75), ("Swiss Alps", "Alps-Switzerland", 54), ("Bavarian Alps", "Alps-Germany", 42), ("French Alps", "Alps-France", 40)]
def snow_split():
    """of all the snow on the runs of a region in a winter: fallen, and made (model for a covered run, times the share of runs that can be covered)"""
    n = out("now")["gun"]; f, a = an.figure(8.8, 3.9); R = []
    for t, r, e in EQ:
        m = (REG == r) & (KM >= 1); w = KM[m] / KM[m].sum(); na, ma = [(n[m][..., i].mean(1) * w).sum() for i in (2, 3)]; mk = ma * e / 100; R.append((t, mk / (mk + na) * 100, ma / (ma + na) * 100, e)); print(t, "fallen", round(na), "made on a covered run", round(ma), "share covered run", round(R[-1][2]), "share all runs", round(R[-1][1]))
    R.sort(key=lambda r: -r[1]); an.rows(a, [r[0] for r in R]); a.set_xlim(0, 100)
    for i, (t, s, c, e) in enumerate(R):
        y = len(R) - 1 - i; an.Block(a, 0, y - .28, 100, y + .28, parts=[(s, "navy"), (100, "plain")]); an.num(a, s, y, f"{s:.0f} %", dx=7, size=10.5)
    an.save(f, OUT / "snow_split.webp")
# region: value, year, place of the number; keys iso_3166_2 of the Natural Earth units (r: = Italian region, all: = whole country)
ALPS = [("Tyrol", ["AT-7"], 80, "2026", 11.45, 47.3), ("Salzburg", ["AT-5"], 85, "2016", 13.18, 47.36), ("Carinthia", ["AT-2"], 80, "2016", 13.75, 46.88), ("Styria", ["AT-6"], 83, "2013", 14.95, 47.33), ("Upper Austria", ["AT-4"], 52, "2013", 13.95, 48.13), ("Vorarlberg", ["AT-8"], 50, "2013", 9.9, 47.27),
        ("Graubünden", ["CH-GR"], 49, "2025", 9.6, 46.68), ("Valais", ["CH-VS"], 30, "2015", 7.62, 46.2), ("South Tyrol", ["IT-BZ"], 90, "2024", 11.3, 46.8), ("Trentino", ["IT-TN"], 90, "2023", 11.12, 46.24), ("Piedmont", ["IT-TO", "IT-CN", "IT-VC", "IT-VB", "IT-BI", "IT-AT", "IT-AL", "IT-NO"], 35, "2020", 7.95, 44.95),
        ("Savoie", ["FR-73"], 36, "2024", 6.45, 45.5), ("Isère", ["FR-38"], 27, "2018", 5.6, 45.27), ("Bavarian Alps", [], 42, "2023", 11.15, 47.8), ("Slovenia", ["all:SVN"], 75, "2026", 14.75, 46.05)]
def guns_alps():
    f, a, P, _ = alps(deep=.30); st, ct = {}, {}
    for p, g in geodata.natural_earth("admin_1_states_provinces", "10m"):
        if p.get("iso_a2") in ("AT", "CH", "IT", "FR", "DE"): st[p["iso_3166_2"]] = g
    for p, g in geodata.natural_earth("admin_0_countries", "10m"): ct[p.get("ADM0_A3")] = g
    B = bx(9.6, 47.2, 13.15, 48.1).intersection(ct["DEU"]).intersection(ct["AUT"].buffer(.36))
    for n, ks, v, yr, lo, la in ALPS:
        g = B if not ks else unary_union([(ct[k[4:]] if k.startswith("all:") else st[k]).buffer(.002) for k in ks]); shape(a, P, g, tone_(v), EDGE, 1, .6, alpha=.86); x, y = P(lo, la); label(a, P, lo, la, v, None, 15); w = "white" if v >= 75 else an.INK; h = v < 75
        an.name(a, x, y, n, ha="center", dy=-15, size=9.4 if n != "Trentino" else 8.2, color=w, zorder=8, halo=h); an.num(a, x, y, yr, ha="center", dy=-27, size=7.8, color=w, zorder=8, halo=h)
    for t, lo, la in (("Haute-Savoie", 6.45, 46.02), ("Hautes-Alpes", 6.3, 44.68), ("Berne", 7.65, 46.72), ("Aosta", 7.35, 45.74), ("Lombardy", 9.85, 45.85), ("Veneto", 11.95, 45.85), ("Friuli", 13.0, 46.3), ("Lower Austria", 15.6, 48.0)): x, y = P(lo, la); an.name(a, x, y, t, ha="center", size=8.6, weight=500, color=an.TEXT, halo=True, zorder=7)
    legend(a, 230, -112, 220, 146, "Can be covered", [(dict(c=[c], marker="s"), t) for c, t in zip(COL[1:], TXT[1:])], 21); scale(a, 100, x=.3); an.save(f, OUT / "guns_alps.webp", dpi=170)
NAT = {"AUT": (75, 14.3, 47.55), "ITA": (90, 12.3, 42.9), "CHE": (54, 8.2, 46.8), "FRA": (40, 2.6, 46.9), "ESP": (37, -3.6, 40.0), "SVN": (75, 14.9, 46.0)}
OPS = [("Åre, Sälen,\nVemdalen", 72, 13.3, 62.2, "r"), ("Gausta", 66, 8.7, 59.85, "l"), ("Ještěd", 74, 14.98, 50.73, "l"), ("Szczyrk", 77, 18.6, 50.0, "r"), ("Tatranská\nLomnica", 70, 20.9, 48.6, "r"), ("Grandvalira", 66, 1.7, 42.55, "r"), ("Bansko", 90, 23.45, 41.8, "r"), ("Gudauri", 14, 44.5, 42.48, "l"), ("Aragon\nPyrenees", 44, -.4, 42.7, "l"), ("Sierra Nevada", 33, -3.4, 37.1, "r")]
def guns_europe():
    P = Laea(15, 52); f, a = plt.subplots(figsize=(11, 8.6)); a.set_facecolor("#eceff4"); clip = bx(-32, 28, 90, 78)
    for p, g in geodata.natural_earth("admin_0_countries", "50m"):
        if not g.intersects(clip): continue
        v = NAT.get(p["ADM0_A3"]); shape(a, P, g.intersection(clip), tone_(v[0]) if v else "#ffffff", "#7f8aa0" if v else "#a9b6cc", .7, 2 if v else 1)
    for v, lo, la in NAT.values(): label(a, P, lo, la, v, size=13 if v != 75 else 11)
    for n, v, lo, la, s in OPS: x, y = P(lo, la); a.scatter([x], [y], s=430, c=[tone_(v)], edgecolors=EDGE, linewidths=1.1, zorder=6); an.num(a, x, y, str(v), ha="center", size=9.6, weight="bold", color="white" if v >= 75 else an.INK, zorder=9); an.name(a, x, y, n, dx=15 if s == "r" else -15, ha="left" if s == "r" else "right", size=9.2, halo=True, zorder=9, weight=600, linespacing=1.05)
    frame_(a, (-2150, -1900, 2850, 2150)); legend(a, -2110, 1500, 1010, 735, "Can be covered", [(dict(c=[c], marker="s"), t) for c, t in zip(COL, TXT)], 98); an.save(f, OUT / "guns_europe.webp", dpi=170)
if __name__ == "__main__":
    an.use(); F = {k: v for k, v in globals().items() if k in ("guns_alps", "guns_europe", "guns_america", "snow_split")}
    for w in sys.argv[1:] or F: F[w]()
