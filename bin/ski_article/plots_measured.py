#!/usr/bin/env python3
"""Plots and maps of the part "measured" of the skiing long read, anatomy chart style -> assets/ski-article/media/measured_*.webp (SKI_PLOTS=<folder> for previews).
    python3 plots_measured.py [name ...]     data: measured_extract.py and measured_descents.py (OpenSkiMap, 29 Dec 2026), notes/data/measured_*.csv; `data` writes assets/ski-article/measured.json"""
import collections as C, csv, json, os, pickle, sys
from pathlib import Path
import numpy as np
sys.path[:0] = [str(Path.home() / "code/FigKit"), str(Path.home() / "code/ConceptsPlots/100_code/020_maps")]
from figkit import anatomy as an
import matplotlib.pyplot as plt
H = Path(__file__).resolve().parent; D = H / "notes/data"; O = Path.home() / ".cache/ski_article/measured"; SITE = H.parents[1] / "assets/ski-article"; OUT = Path(os.environ.get("SKI_PLOTS", SITE / "media")); PLOTS = {}
def plot(f): PLOTS[f.__name__] = f; return f
def save(f, n, dpi=200): an.save(f, OUT / f"measured_{n}.webp", dpi=dpi)
def rows(f): return list(csv.DictReader(open(D / f, encoding="utf-8")))
_c = {}
def get(n):
    if n not in _c: _c[n] = pickle.load(open(O / f"{n}.pkl", "rb"))
    return _c[n]
NAME = dict(AT="Austria", CH="Switzerland", FR="France", IT="Italy", DE="Germany", ES="Spain", NO="Norway", SE="Sweden", FI="Finland", CZ="Czechia", SK="Slovakia", PL="Poland", JP="Japan", CN="China", KR="South Korea", US="USA", CA="Canada", AU="Australia", NZ="New Zealand", CL="Chile", AR="Argentina", RU="Russia", BG="Bulgaria")
PASS = {"Dolomiti Superski", "Ski amadé", "Les Trois Vallées", "Les Portes du Soleil", "Paradiski", "Evasion Mont Blanc", "Espace Haute Maurienne Vanoise", "Espace Diamant", "Espace Lumière"}
def areas(): return [a for a in json.load(open(H / "cache/areas.json")) if a["nlift"] and a["name"] not in PASS]
COL = ("novice", "easy", "intermediate", "advanced")
def prepared(): return [r for r in get("runs") if r["groom"] != "backcountry" and r["dif"] != "freeride" and "drop" in r and r["areas"]]
def coloured():  # runs with a colour, 300 m or longer, no tunnels
    import re
    return [r for r in prepared() if r["dif"] in COL + ("expert", "extreme") and r["len"] >= 300 and r["g100"] == r["g100"] and not re.search("tunnel", r["name"] or "", re.I)]
def eqearth(lon, lat):
    A = (1.340264, -.081106, .000893, .003796); t = np.arcsin(np.sqrt(3) / 2 * np.sin(np.radians(lat))); l = np.radians(lon); d = A[0] + 3 * A[1] * t ** 2 + t ** 6 * (7 * A[2] + 9 * A[3] * t ** 2)
    return 6371 * 2 * np.sqrt(3) * l * np.cos(t) / 3 / d, 6371 * t * (A[0] + A[1] * t ** 2 + t ** 6 * (A[2] + A[3] * t ** 2))
def land(a, lw=.45, fc="#eef1f5", ec="#b9c1cf", clip=None):
    import geodata
    from maps import polys
    for p, g in geodata.natural_earth("admin_0_countries", "50m"):
        if p.get("ISO_A2") == "AQ" or p.get("NAME") == "Antarctica": continue
        for q in polys(g): c = np.asarray(q.exterior.coords)[:, :2]; x, y = eqearth(c[:, 0], c[:, 1]); a.fill(x, y, fc=fc, ec=ec, lw=lw, zorder=1)
@plot
def world():
    """equal-area hexagons of 220 km across the flats, shade by the number of areas with a lift"""
    f, a = plt.subplots(figsize=(13, 6.7)); land(a); A = areas(); x, y = eqearth(np.array([q["lon"] for q in A]), np.array([q["lat"] for q in A])); W = 220; dy = W * np.sqrt(3) / 2; r = W / np.sqrt(3)
    j = np.round(y / dy).astype(int); n = C.Counter()
    for u, v in zip(x, y):
        best = min(((round(u / W - .5 * (jj % 2)) + .5 * (jj % 2), jj) for jj in (int(np.floor(v / dy)), int(np.floor(v / dy)) + 1)), key=lambda q: (q[0] * W - u) ** 2 + (q[1] * dy - v) ** 2); n[best] += 1
    B = [1, 3, 10, 30, 100]; T = ["#ffffff", "#c9d1de", "#8d9ab3", "#46587c", "#04204b"]
    for (i, jj), c in n.items(): a.add_patch(plt.matplotlib.patches.RegularPolygon((i * W, jj * dy), 6, radius=r * .97, fc=T[int(np.digitize(c, B)) - 1], ec="#04204b", lw=.55, zorder=3))
    X = lambda lo, la: eqearth(np.array(lo), np.array(la))
    k = C.Counter(q["cc"] for q in A)
    for t, lo, la, dx, dy_, ha in [("Alps", 10.5, 46.5, 0, -48, "center"), (f"Japan\n{k['JP']}", 143, 37, 24, -6, "left"), (f"USA\n{k['US']}", -97, 25, -44, -20, "center"), (f"Canada\n{k['CA']}", -96, 63, 0, 0, "center"), (f"China\n{k['CN']}", 123, 21, 14, 0, "center"), (f"New Zealand\n{k['NZ']}", 171, -46, 0, -22, "center"), (f"Australia\n{k['AU']}", 141, -30, 0, 0, "center"), (f"Chile and\nArgentina\n{k['CL'] + k['AR']}", -62, -40, 14, 0, "left"), (f"Russia\n{k['RU']}", 100, 67, 0, 0, "center"), (f"Iran\n{k['IR']}", 61, 20, 0, 0, "center"), (f"Southern Africa\n{k['LS'] + k['ZA']}", 17, -36, -30, 0, "center")]:
        if t == "Alps": continue
        u, v = X(lo, la); an.name(a, u, v, t, dx=dx, dy=dy_, ha=ha, size=12.5, halo=True, color=an.INK)
    alps = sum(5 < q["lon"] < 16.6 and 43.5 < q["lat"] < 48.3 and q["cc"] in ("AT", "CH", "FR", "IT", "DE", "SI", "LI") for q in A); u, v = X(10.5, 46.3); a.annotate(f"Alps\n{alps:,}", (u, v), (-104, -34), textcoords="offset points", ha="center", va="center", fontsize=14.5, weight="bold", color=an.NAVY, linespacing=1.15, arrowprops=dict(arrowstyle="-", color=an.NAVY, lw=.9, shrinkB=9), zorder=8)
    x0, y0 = X(-168, -50)[0] - 300, eqearth(np.array(0), np.array(-57))[1]; a.set_xlim(-15200, 16000); a.set_ylim(y0, 8450); a.set_aspect("equal"); a.axis("off")
    lx, ly = -14900, -3150; an.name(a, lx, ly + 700, "Ski areas in a cell 220 km wide", size=10.2)
    for i, t in enumerate(("1 or 2", "3 to 9", "10 to 29", "30 to 99", "100 or more")): a.add_patch(plt.matplotlib.patches.RegularPolygon((lx + 170, ly - i * 520), 6, radius=190, fc=T[i], ec="#04204b", lw=.6, zorder=6)); an.num(a, lx + 520, ly - i * 520, t, size=9.8)
    print(len(A), "areas; cells", len(n), "densest", n.most_common(4), "alps", alps); save(f, "world", 170)
@plot
def sizes():
    km = np.array([a["km"] for a in areas()]); B = [0, 1, 5, 20, 50, 100, 1e9]; T = ["under 1 km", "1 to 5", "5 to 20", "20 to 50", "50 to 100", "over 100 km"]; n = np.array([((km >= u) & (km < v)).sum() for u, v in zip(B, B[1:])]); s = np.array([km[(km >= u) & (km < v)].sum() for u, v in zip(B, B[1:])])
    f, axs = an.figure(10.4, 3.7, 1, 2, sharey=True); X = 44
    for ax, v, t, w in ((axs[0], n, "Share of the 5,211 ski areas", "plain"), (axs[1], s, "Share of the 51,700 kilometres of run", "plain")):
        p = v / v.sum() * 100; an.hbars(ax, [(q, u, "navy" if i >= 4 else None) for i, (q, u) in enumerate(zip(T, p))], fmt=lambda u: f"{u:.0f} %" if u >= 2 else f"{u:.1f} %", unit_text=t, xmax=X)
    f.tight_layout(w_pad=1.5); print(n, s.round(), "median", np.median(km)); save(f, "sizes")
ORDER = ("US", "CA", "CN", "JP", "SE", "NO", "DE", "IT", "AT", "CH", "FR", "ES")
def med(c, d, q=.5): v = [r["g100"] for r in coloured() if r["cc"] == c and r["dif"] == d]; return np.quantile(v, q)
@plot
def colours():
    """middle half of the steepest 100 m of each run, by colour"""
    R = coloured(); G = C.defaultdict(list); [G[r["cc"], r["dif"]].append(r["g100"]) for r in R]; f, axs = plt.subplots(1, 3, figsize=(11, 5.6), sharey=True, gridspec_kw=dict(wspace=.07)); order = sorted(ORDER, key=lambda c: np.median(G[c, "intermediate"]))
    for ax, d, t, k in zip(axs, ("easy", "intermediate", "advanced"), ("Easy: blue,\nin America and Japan green", "Medium: red,\nin America blue", "Hard: black"), ("plain", "mid", "navy")):
        n = len(order); an.rows(ax, [NAME[c] for c in order]); ax.set_xlim(10, 64)
        for i, c in enumerate(order):
            y = n - 1 - i; v = G[c, d]; a, m, b = np.quantile(v, [.25, .5, .75]); an.Block(ax, a, y - .27, b, y + .27, k, depth=6); ax.plot([m, m], [y - .27, y + .27], color="white" if d == "advanced" else an.NAVY, lw=2.2, zorder=6, solid_capstyle="butt"); an.num(ax, b, y, f"{m:.0f}", dx=11, dy=1, size=9.8); print(c, d, len(v), round(m, 1))
        an.ruler(ax, range(10, 61, 10), [f"{v}" + (" %" if v == 60 else "") for v in range(10, 61, 10)]); an.name(ax, 0, 1.03, t, xycoords="axes fraction", va="bottom", size=10.4)
    save(f, "colours")
def arrow_rose(ax, q, dark=(14, 15, 0, 1, 2), R=1.0, top=None):
    """16 sectors as petals, length = share of the length of run"""
    from matplotlib.patches import Wedge, Circle
    top = top or q.max()
    for r in (.5, 1): ax.add_patch(Circle((0, 0), R * r, fc="none", ec=an.GRID, lw=.9, zorder=1))
    for i, v in enumerate(q):
        c = 90 - i * 22.5; k = "#04204b" if i in dark else "#d9dee7"; ax.add_patch(Wedge((0, 0), R * v / top, c - 10.2, c + 10.2, fc=k, ec="#04204b" if k == "#04204b" else an.EDGE, lw=.6, zorder=3, clip_on=False))
    ax.set_xlim(-1.12, 1.12); ax.set_ylim(-1.12, 1.12); ax.set_aspect("equal"); ax.axis("off")
@plot
def roses():
    R = prepared(); f, axs = plt.subplots(2, 5, figsize=(11, 5.7), gridspec_kw=dict(wspace=.06, hspace=.42)); top = .15
    G = [("Bulgaria", "BG"), ("South Korea", "KR"), ("Spain", "ES"), ("USA", "US"), ("France", "FR"), ("Austria", "AT"), ("Switzerland", "CH"), ("Japan", "JP"), ("Norway", "NO"), ("Chile", "CL")]
    for ax, (t, c) in zip(axs.flat, G):
        q = sum(r["rose"] for r in R if r["cc"] == c); q = q / q.sum(); dark = (6, 7, 8, 9, 10) if c == "CL" else (14, 15, 0, 1, 2); arrow_rose(ax, q, dark, top=top); no = q[list(dark)].sum(); hi = max(1, q.max() / top) if c in ("BG", "KR") else 1; an.name(ax, 0, 1.72 if c in ("BG", "KR", "ES", "US", "FR") else 1.5, t, ha="center", size=11.5); an.num(ax, 0, 1.2 if hi == 1 else 1.5, "N", dx=0, ha="center", size=9, color=an.TEXT); an.num(ax, 0, -1.24, f"{no * 100:.0f} % {'south' if c == 'CL' else 'north'}", ha="center", size=10.4); print(t, round(no, 3), "south half", round(q[[6, 7, 8, 9, 10]].sum(), 3), round(q.max(), 3))
    save(f, "roses")
@plot
def descents():
    """profiles of the longest ways down, from descents.pkl"""
    Q = get("descents"); pick = [("Zermatt", "Zermatt to Valtournenche"), ("Les Deux Alpes", "Les Deux Alpes"), ("Parsenn", "Davos to Küblis"), ("Paradiski", "Les Arcs, Aiguille Rouge"), ("Zillertal Arena", "Zell am Ziller"), ("Revelstoke", "Revelstoke, Canada"), ("Whistler", "Whistler, Canada"), ("Роза", "Rosa Khutor, Caucasus"), ("Beaver", "Beaver Creek")]
    f, a = an.figure(11, 5.0); a.set_xlim(0, 14); a.set_ylim(300, 4000); a.set_xticks(range(0, 14, 2), [f"{v} km" for v in range(0, 14, 2)]); a.set_yticks(range(500, 4001, 500), [f"{v:,} m" for v in range(500, 4001, 500)]); an.slab(a)
    for key, t, kind, dx, dy, ha in (("Zermatt", "Zermatt to Valtournenche", "navy", 2, 16, "right"), ("Les Deux Alpes", "Les Deux Alpes", "slate", 9, 2, "left"), ("Parsenn", "Davos to Küblis", "navy", 9, -2, "left"), ("Paradiski", "Les Arcs", "slate", None, None, "left"), ("Zillertal Arena", "Zell am Ziller", "dash", -8, 1, "right"), ("Revelstoke", "Revelstoke, Canada", "navy", 9, 1, "left")):
        o = next(o for o in Q if any(key in n for n, _ in o["names"])); P = o["prof"]; z = np.array([p[1] for p in P]); lo = np.array([p[2] for p in P]); la = np.array([p[3] for p in P]); kx = 111.32 * np.cos(np.radians(la[0])); s = np.r_[0, np.cumsum(np.hypot(np.diff(lo) * kx, np.diff(la) * 110.95))]; an.line(a, s, z, kind); an.dot(a, s[-1], z[-1], "navy" if kind == "navy" else "slate", 6.5); 
        if dx is None: q = an.name(a, 4.85, 2030, t, size=10); a.annotate(f"{o['drop']:,.0f} m down", (1, 0), (6, 0), xycoords=q, textcoords="offset points", va="bottom", fontsize=9.6, color=an.TEXT, family=an.MONO)
        else: an.name(a, s[-1], z[-1], t, dx=dx, dy=dy + (20 if key == "Zermatt" else 6), ha=ha, size=10, halo=True); an.num(a, s[-1], z[-1], f"{o['drop']:,.0f} m down", dx=dx, dy=dy + (6 if key == "Zermatt" else -8), ha=ha, size=9.6, color=an.TEXT, halo=True)
        print(t, round(o["drop"]), round(s[-1], 1), round(z[0]), round(z[-1]))
    save(f, "descents")
LT = [("Drag lifts", ("platter", "t-bar", "drag_lift", "j-bar", "rope_tow"), "white"), ("Carpets", ("magic_carpet",), "vert"), ("Chairs", ("chair_lift",), "mid"), ("Cabins", ("gondola", "cable_car", "funicular", "mixed_lift", "railway"), "navy")]
@plot
def lifts():
    L = [x for x in get("lifts") if x["status"] == "operating" and x["areas"] and "downhill" in x["act"] and x["type"] != "railway"]; order = ("JP", "US", "CA", "AU", "CN", "IT", "FR", "AT", "CH", "NO", "SE", "CZ", "DE", "PL"); f, a = an.figure(9.6, 5.9); n = len(order); an.rows(a, [NAME[c] for c in order]); a.set_xlim(0, 112)
    for i, c in enumerate(order):
        k = C.Counter(x["type"] for x in L if x["cc"] == c); s = sum(k.values()); v = [sum(k[t] for t in ts) / s * 100 for _, ts, _ in LT]; e = np.cumsum(v); y = n - 1 - i; an.Block(a, 0, y - .29, 100, y + .29, depth=6, parts=[(u, t[2]) for u, t in zip(e, LT)]); x0 = 0; print(c, s, np.round(v, 1))
        for u, q, t in zip(e, v, LT):
            if q >= 6: an.num(a, (x0 + u) / 2, y, f"{q:.0f}", ha="center", size=9.4, color="white" if t[2] == "navy" else an.INK, halo=t[2] == "vert")
            x0 = u
        an.num(a, 100, y, f"{s:,}", dx=13, dy=1, size=9.4, color=an.TEXT)
    an.unit(a, "Lifts in downhill areas by type, per cent; on the right their number"); an.key(a, [(t[2], t[0]) for t in LT], y=-.075, size=9.8); save(f, "lifts")
@plot
def speeds():
    """length of the line over the mapped riding time, so the slow passage through the stations is in it"""
    L = [x for x in get("lifts") if x["status"] == "operating" and x["areas"] and x["dur"] and x["len"] > 400]; S = lambda f: [x["len"] / x["dur"] for x in L if f(x) and .4 < x["len"] / x["dur"] < 14]; drag = ("platter", "t-bar", "j-bar", "drag_lift"); G = [("Drag lift", S(lambda x: x["type"] in drag)), ("Chair for 2 or 3", S(lambda x: x["type"] == "chair_lift" and x["occ"] in (2, 3))), ("Chair for 4", S(lambda x: x["type"] == "chair_lift" and x["occ"] == 4)), ("Chair for 6", S(lambda x: x["type"] == "chair_lift" and x["occ"] == 6)), ("Chair for 8", S(lambda x: x["type"] == "chair_lift" and x["occ"] == 8)), ("Gondola", S(lambda x: x["type"] == "gondola")), ("Cable car", S(lambda x: x["type"] == "cable_car"))]
    f, a = an.figure(8.8, 4.4); an.rows(a, [t for t, _ in G]); a.set_xlim(0, 11.5); n = len(G)
    for i, (t, v) in enumerate(G): y = n - 1 - i; lo, q1, m, q3, hi = np.quantile(v, [.05, .25, .5, .75, .95]); a.plot([lo, hi], [y, y], color=an.EDGE, lw=1.2, zorder=2); an.Block(a, q1, y - .26, q3, y + .26, "navy" if t == "Chair for 6" else "plain", depth=6); a.plot([m, m], [y - .26, y + .26], color="white" if t == "Chair for 6" else an.NAVY, lw=2.2, zorder=6, solid_capstyle="butt"); an.num(a, max(hi, q3), y, f"{m:.1f}", dx=9, size=9.8); print(t, len(v), np.round([lo, q1, m, q3, hi], 2))
    an.ruler(a, range(0, 11, 2), text="metres per second from station to station"); save(f, "speeds")
JSEA = {"Kanazawa", "Toyama", "Fukui", "Akita", "Tottori"}
def jp(): return [q | {"sea": True} for q in rows("measured_snowfall.csv") if q["country"] == "Japan"] + [q | {"sea": q["place"] in JSEA} for q in rows("measured_japan_lowland.csv")]
@plot
def japan():
    """seasonal snowfall at 65 stations, normals 1991-2020, on relief"""
    from maps import relief, Laea, scale
    P = Laea(139.6, 40.2); f, a = plt.subplots(figsize=(9.6, 10.6)); relief(a, "japan", P, (-440, -590, 520, 610), 1100, exag=1.0, borders=False, deep=.5); B = [100, 300, 600, 1000]; T = ["#ffffff", "#c9d1de", "#8d9ab3", "#46587c", "#04204b"]; S = [5, 7, 9.5, 12, 15]
    for q in sorted(jp(), key=lambda q: float(q["mean_seasonal_snowfall_cm"])): v = float(q["mean_seasonal_snowfall_cm"]); k = int(np.digitize(v, B)); x, y = P(float(q["lon"]), float(q["lat"])); a.plot(x, y, "o", ms=S[k], mfc=T[k], mec="#04204b" if k < 4 else "#ffffff", mew=.9, zorder=5 + k)
    L = dict(Sukayu=(12, 9, "left"), Sapporo=(16, -22, "left"), Kutchan=(-13, 0, "right"), Shumarinai=(16, 0, "left"), Hijiori=(-16, 4, "right"), Oisawa=(-15, -4, "right"), Tsunan=(-20, 18, "right"), Tokyo=(9, -5, "left"), Sendai=(9, -4, "left"), Kanazawa=(-9, 6, "right"), Niigata=(-10, 8, "right"), Kushiro=(4, -15, "center"), Morioka=(9, 0, "left"), Hakuba=(-12, -11, "right"), Akita=(-10, 2, "right"), Obihiro=(-2, 15, "center"), Mito=(9, 0, "left"), Hachinohe=(9, 0, "left"))
    for q in jp():
        if q["place"] in L: dx, dy, ha = L[q["place"]]; x, y = P(float(q["lon"]), float(q["lat"])); v = float(q["mean_seasonal_snowfall_cm"]); n = an.name(a, x, y, f"{q['place']} {v / 100:.1f}" if v < 1000 else f"{q['place']} {v / 100:.1f}", dx=dx, dy=dy, ha=ha, size=13.6 if v > 1000 else 12.6, halo=True, color=an.NAVY if v > 1000 else an.INK)
    an.name(a, -300, 60, "Sea of Japan", ha="center", size=12.5, color="#66728a", weight="normal"); an.name(a, 390, -60, "Pacific", ha="center", size=12.5, color="#66728a", weight="normal"); a.annotate("", (-120, 150), (-330, 330), arrowprops=dict(arrowstyle="-|>,head_length=.8,head_width=.35", color=an.NAVY, lw=2.2)); an.name(a, -345, 372, "winter wind\nfrom Siberia", ha="center", size=11.4)
    x0, y0 = 300, -430; an.name(a, x0 - 40, y0 + 62, "Metres of new snow\nin a winter", size=11)
    for i, u in enumerate(("under 1", "1 to 3", "3 to 6", "6 to 10", "over 10")): a.plot(x0 - 22, y0 - i * 32, "o", ms=S[i], mfc=T[i], mec="#04204b", mew=.9, zorder=9); an.num(a, x0 + 8, y0 - i * 32, u, size=10.4)
    scale(a, 200, .74, .30); f.subplots_adjust(0, 0, 1, 1); print(len(jp()), "stations"); save(f, "japan", 150)
@plot
def height():
    """snowfall against the height of the station: Japan's sea side, Japan's lee side, Austria"""
    f, a = an.figure(9.4, 5.4); a.set_xlim(-40, 2200); a.set_ylim(0, 1850); a.set_xticks(range(0, 2001, 500), [f"{v:,} m" for v in range(0, 2001, 500)]); a.set_yticks(range(0, 1751, 250), [f"{v / 100:g} m" for v in range(0, 1751, 250)]); an.slab(a); A = [q for q in rows("measured_snowfall.csv") if q["country"] == "Austria"]; F = lambda Q: ([float(q["elevation_m"]) for q in Q], [float(q["mean_seasonal_snowfall_cm"]) for q in Q]); J = jp()
    for Q, c, m, s in ((A, "#ffffff", "s", 7), ([q for q in J if not q["sea"]], "#c9d1de", "o", 7.5), ([q for q in J if q["sea"]], "#04204b", "o", 7.5)): a.plot(*F(Q), m, ms=s, mfc=c, mec="#04204b" if c != "#04204b" else "#ffffff", mew=.9, zorder=5, clip_on=False)
    for t, n, dx, dy, ha in (("Sukayu", "Sukayu", 10, 0, "left"), ("Hijiori", "Hijiori", 10, 2, "left"), ("Langen am Arlberg", "Langen am Arlberg", 10, 4, "left"), ("Feuerkogel", "Feuerkogel", 9, 5, "left"), ("Galtür", "Galtür", 9, -7, "left"), ("Seefeld", "Seefeld", -9, 3, "right"), ("Matsumoto", "Matsumoto", 9, 2, "left"), ("Villacher Alpe", "Villacher Alpe", 10, 15, "right")):
        q = next(q for q in A + J if q["place"] == t); an.name(a, float(q["elevation_m"]), float(q["mean_seasonal_snowfall_cm"]), n, dx=dx, dy=dy, ha=ha, size=10, halo=True, color=an.NAVY if q in J and q["sea"] else an.INK)
    a.annotate("Kutchan, valley of Niseko", (184, 921), (640, 1010), fontsize=10, weight="semibold", color=an.NAVY, va="center", arrowprops=dict(arrowstyle="-", color=an.NAVY, lw=.8, shrinkB=5), zorder=8)
    for i, (t, c, m) in enumerate((("Japan, side of the Sea of Japan", "#04204b", "o"), ("Japan, elsewhere", "#c9d1de", "o"), ("Austria", "#ffffff", "s"))): y = 1770 - i * 95; a.plot(1290, y, m, ms=8, mfc=c, mec="#04204b", mew=.9, zorder=6); an.name(a, 1290, y, t, dx=11, size=10, weight="normal", halo=True)
    an.unit(a, "New snow in an average winter, by height of the station"); print(len(A), len(J)); save(f, "height")
def ser(p, k): return sorted([(int(q["season"][:4]) + 1, float(q[k])) for q in rows("measured_series.csv") if q["place"].startswith(p) and q[k]])
def runmean(S, w=11, need=8):
    d = dict(S); return [(y, np.mean(v)) for y in range(min(d), max(d) + 1) if len(v := [d[u] for u in range(y - w // 2, y + w // 2 + 1) if u in d]) >= need and min(d) + w // 2 <= y <= max(d) - w // 2]
@plot
def series():
    """four long records: greatest depth of the winter at Takada and Sapporo, snowfall at Paradise and Alta"""
    f, axs = plt.subplots(4, 1, figsize=(10.4, 10.2), sharex=True, gridspec_kw=dict(hspace=.42)); G = [("Takada", "max_depth_cm", "Takada, Sea of Japan, 13 m above the sea: deepest snow of the winter", 400, 100), ("Sapporo", "max_depth_cm", "Sapporo, 17 m above the sea: deepest snow of the winter", 200, 100), ("Paradise", "snowfall_cm", "Paradise, Mount Rainier, 1,646 m above the sea: snowfall of the season", 3000, 1000), ("Alta Guard", "snowfall_cm", "Alta, Utah, 2,650 m above the sea: snowfall November to April", 2000, 1000)]
    for ax, (p, k, t, m, st) in zip(axs, G):
        S = ser(p, k); x, y = zip(*S); ax.set_xlim(1888, 2029); ax.set_ylim(0, m); ax.set_yticks(range(0, m + 1, st), [f"{v / 100:g} m" for v in range(0, m + 1, st)]); an.slab(ax, depth=6); ax.vlines(x, 0, y, color="#a9b3c5", lw=2.3, zorder=3); R = runmean(S)
        seg = [[R[0]]]; [seg[-1].append(b) if b[0] - a[0] == 1 else seg.append([b]) for a, b in zip(R, R[1:])]; [ax.plot(*zip(*q), color=an.NAVY, lw=2.4, zorder=5) for q in seg]; hi = max(S, key=lambda q: q[1]); an.num(ax, hi[0], hi[1], f"{hi[1] / 100:.1f} m in {hi[0]}", dx=7, dy=-3, size=9.6, halo=True); an.name(ax, 0, 1.06, t, xycoords="axes fraction", va="bottom", size=10.6); lo = min(S, key=lambda q: q[1]); print(p, len(S), x[0], x[-1], "max", hi, "min", lo, "last", S[-3:], "first30", round(np.mean(y[:30])), "last30", round(np.mean(y[-30:])), "slope/dec", round(np.polyfit(x, y, 1)[0] * 10, 1))
    axs[-1].set_xticks(range(1900, 2021, 20)); save(f, "series")
@plot
def china():
    """White Book of the Chinese ski industry (Benny Wu), seasons of May to April; editions 2020 and 2023-2024"""
    f, axs = an.figure(10.6, 4.3, 1, 2, gridspec_kw=dict(width_ratios=[1.25, 1])); S = ["14/15", "15/16", "16/17", "17/18", "18/19", "19/20", "20/21", "21/22", "22/23", "23/24", "24/25"]; V = [11.951, 14.451, 16.90, 19.151, 20.60, 10.451, 20.76, 21.54, 19.83, 23.08, 26.051]; H = [9, 14, 18, 21, 26, 31, 36, 42, 50, 60, 66]
    for a, v, m, t, fm, k in ((axs[0], V, 30, "Skier visits in China, millions per season", "{:.1f}", "plain"), (axs[1], H, 76, "Indoor ski halls in operation", "{:.0f}", "navy")):
        x = range(len(S)); an.columns(a, x, v, k, fmt=lambda q, fm=fm: fm.format(q), size=9); a.set_xlim(-.8, len(S) - .2); a.set_ylim(0, m); a.set_xticks([0, 5, 10], [S[i] for i in (0, 5, 10)]); a.set_yticks([]); an.unit(a, t)
        for q in ("left", "right", "top"): a.spines[q].set_visible(False)
    f.tight_layout(w_pad=2.4); save(f, "china")
@plot
def data():
    """for ski-measured.js: share of the colours among runs whose steepest 100 m have a given gradient (Gaussian window, 2.5 points wide), by country"""
    R = coloured(); G = list(range(12, 66)); o = {}
    for c in ("US", "AU", "CN", "CA", "SE", "NO", "DE", "IT", "JP", "AT", "CH", "FR", "ES"):
        S = [r for r in R if r["cc"] == c]; g = np.array([r["g100"] for r in S]); k = np.array([min(3, {"novice": 0, "easy": 1, "intermediate": 2}.get(r["dif"], 3)) for r in S]); T = []
        for v in G: w = np.exp(-((g - v) / 2.5) ** 2 / 2); s = [w[k == j].sum() for j in range(4)]; T.append([round(100 * x / sum(s)) for x in s] if w.sum() > 8 else None)
        o[c] = dict(name=NAME[c], n=len(S), t=T)
    (SITE / "measured.json").write_text(json.dumps(dict(g0=G[0], pitch=o), separators=(",", ":"))); print({c: (q["n"], q["t"][28]) for c, q in o.items()})
if __name__ == "__main__":
    an.use(); OUT.mkdir(exist_ok=True, parents=True)
    for n in sys.argv[1:] or PLOTS: print("==", n); PLOTS[n]()
