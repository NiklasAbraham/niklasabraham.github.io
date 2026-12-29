#!/usr/bin/env python3
"""Plots of the skiing long read in the anatomy chart style (~/code/FigKit, figkit.anatomy). -> assets/ski-article/media/<name>.webp; SKI_PLOTS=<folder> writes previews there.
    python3 plots.py [name ...]      each function names its source"""
import csv, json, os, sys
from pathlib import Path
import numpy as np
sys.path.insert(0, str(Path.home() / "code/FigKit"))
from figkit import anatomy as an
import matplotlib.pyplot as plt
H = Path(__file__).resolve().parent; D = H / "notes/data"; OUT = Path(os.environ.get("SKI_PLOTS", H.parents[1] / "assets/ski-article/media")); PLOTS = {}
def plot(f): PLOTS[f.__name__] = f; return f
def rows(f): return list(csv.DictReader(open(D / f, encoding="utf-8")))
def save(fig, n): an.save(fig, OUT / f"{n}.webp", dpi=200)
NAME = dict(AT="Austria", CH="Switzerland", FR="France", IT="Italy", DE="Germany", ES="Spain", NO="Norway", SE="Sweden", CZ="Czechia", SK="Slovakia", PL="Poland", SI="Slovenia", BG="Bulgaria", RO="Romania")
@plot
def heights():  # own evaluation of OpenSkiMap, 29 Dec 2026 (osm_runs.py): km of prepared downhill run per 100 m of height
    h = json.load(open(H / "cache/hyps.json"))["all"]; fig, axs = plt.subplots(1, 5, figsize=(11, 4.6), sharey=True, gridspec_kw=dict(wspace=.16))
    for ax, c in zip(axs, ("FR", "IT", "CH", "AT", "DE")):
        t = {}; [t.__setitem__(int(k) // 100 * 100, t.get(int(k) // 100 * 100, 0) + v) for k, v in h[c].items()]; s = sum(t.values()); z = sorted(t)
        ax.set_xlim(0, 11.5 if c != "DE" else 23); ax.set_ylim(150, 3750)
        for k in z:
            if t[k] / s > .0008 and 200 <= k: an.Block(ax, 0, k + 6, t[k] / s * 100, k + 94, "navy" if k < 1500 else "plain", depth=3.2, zorder=3 + k * 1e-5)
        lo = sum(v for k, v in t.items() if k < 1500) / s; an.name(ax, 0, 1.075, NAME[c], va="baseline", xycoords="axes fraction", size=11.5); an.num(ax, 0, 1.025, f"{lo:.0%} below 1,500 m", va="baseline", xycoords="axes fraction", size=8.8, color=an.TEXT)
        for q in ("top", "right", "bottom"): ax.spines[q].set_visible(False)
        ax.spines["left"].set_color(an.RULE); ax.set_xticks([0, 10] if c != "DE" else [0, 20]); ax.set_xticklabels(["0", "10 %" if c != "DE" else "20 %"]); an.mono_ticks(ax); ax.tick_params(axis="y", length=0 if c != "FR" else 3)
    axs[0].set_yticks(range(500, 3501, 500), [f"{v:,} m" for v in range(500, 3501, 500)]); save(fig, "heights")

def series(f, **w):  # {season start year: value} of a csv, filtered by column
    o = {}
    for r in rows(f):
        if all(r[k] == v or (k.endswith("_") and v in r[k[:-1]]) if not k.endswith("_") else v in r[k[:-1]] for k, v in w.items()):
            y = r.get("season") or r.get("year"); v = r.get("value") or r.get("visits_million") or r.get("share_pct") or r.get("price") or r.get("count") or r.get("percent") or r.get("water_million_m3")
            if y[:4].isdigit() and v: o[int(y[:4])] = float(v)
    return dict(sorted(o.items()))
def gapline(a, d, kind="navy", step=1, **kw):  # breaks the line where years are missing
    Y = list(d); seg = [[Y[0]]]
    for u, v in zip(Y, Y[1:]): seg.append([v]) if v - u > step else seg[-1].append(v)
    for q in seg[:-1]: an.line(a, q, [d[y] for y in q], kind) if len(q) > 1 else an.dot(a, q[0], d[q[0]], "navy" if kind == "navy" else "slate", 4.5)
    q = seg[-1]; an.line(a, q, [d[y] for y in q], kind, last=True, **kw)
@plot
def density():  # s:slf s:dom
    f, a = an.figure(8.8, 3.5); an.ranges(a, [("Fresh snow", 50, 250), ("Older snow, rounded grains", 150, 350), ("Machine snow, fresh from the gun", 350, 550, "navy"), ("Groomed run", 350, 550), ("Downhill race course, Lake Louise", 672, 912), ("Solid ice", 911, 920, "mid")], fmt=lambda u, v: f"{u} to {v}" if v != 920 else "917")
    a.set_xlim(0, 1080); an.ruler(a, range(0, 1001, 200), text="kilograms per cubic metre"); save(f, "density")
@plot
def droprace():  # s:slf Fig. 1.35, read off graph; fall 10 m
    f, a = an.figure(8.8, 4); D = [200, 300, 400, 500, 600, 700]; a.set_xlim(170, 700); a.set_ylim(0, 16); a.set_xticks(D); a.set_yticks(range(0, 16, 5)); an.slab(a)
    an.line(a, D, [14.7, 8.7, 6.7, 5.3, 4.6, 4], "navy", dots="open", label=None, last=None); an.name(a, 245, 13.1, "time in the air,\nfall of 10 m", dx=8)
    for x, y, t in (([200, 300, 400], [3.5, 6.3, 11.9], "frozen after, at −4 °C"), ([200, 300, 400, 500, 600], [1.7, 3.2, 4.6, 6.1, 7.8], "at −9 °C"), ([200, 300, 400, 500, 600, 700], [1.1, 2, 2.9, 3.7, 5, 6.1], "at −16 °C")): an.line(a, x, y, "slate" if "4 °C" in t else "dash", dots="full", last=None); an.name(a, x[-1], y[-1], t, dx=16 if x[-1] == 700 else 9, dy=5, color=an.TEXT)
    a.set_xlabel("drop size, thousandths of a millimetre"); an.unit(a, "seconds"); save(f, "droprace")
@plot
def swissguns():  # u:ch19 u:ch u:f09 u:sdes u:cip u:a526 u:a10
    S = {int(r["year"]): float(r["share_pct"]) for r in rows("snowmaking_share.csv") if r["country"] == "Switzerland" and not r["region"] and r["year"].isdigit() and int(r["year"]) <= 2016}
    S2 = {2017: 43, 2018: 45, 2019: 53, 2020: 53, 2021: 54, 2022: 54, 2023: 54, 2024: 54}; f, a = an.figure(8.8, 4.4); a.set_xlim(1978, 2026); a.set_ylim(0, 100); a.set_yticks(range(0, 101, 20), [f"{v} %" for v in range(0, 101, 20)]); a.set_xticks(range(1980, 2021, 10)); an.slab(a)
    an.line(a, list(S), list(S.values()), "navy"); an.line(a, list(S2), list(S2.values()), "navy", label="Switzerland", last=True, dx=36)
    F = {1979: .1, 1985: .6, 1994: 6.4, 2007: 21, 2009: 21, 2013: 29, 2015: 30, 2016: 35, 2017: 35, 2023: 40}; an.line(a, list(F), list(F.values()), "slate", dots="full", label="France", last=None, dx=47)
    A = {2003: 38, 2011: 66, 2026: 75}; an.line(a, list(A), list(A.values()), "dash", dots="open", label="Austria", last=None); an.dot(a, 2026, 90, "mid", 8); an.name(a, 2026, 90, "Italy", dx=15, color=an.TEXT); a.annotate("counted anew", (2016.6, 46), (24, 34), textcoords="offset points", ha="center", fontsize=9, color=an.TEXT, arrowprops=dict(arrowstyle="-", color=an.RULE, lw=.9)); an.unit(a, "Share of the slopes that can be covered by machine"); save(f, "swissguns")
@plot
def gunshare():  # u:cip u:ns1 u:can
    f, a = an.figure(8.8, 6.2); an.hbars(a, [("Italy", 90, "navy"), ("Austria", 75, "navy"), ("Slovenia", 75, "navy"), ("Switzerland", 54, "navy"), ("France", 40, "navy"), ("German Alps", 25, "navy"), ("Ontario", 95), ("Québec", 76), ("Alberta", 31), ("British Columbia", 14), ("US Midwest", 79), ("US Northeast", 56.3), ("US Rocky Mountains", 10.4), ("US Pacific Northwest", 1.7)], fmt="{:.0f} %", unit_text="Share of the ski terrain equipped with snowmaking", xmax=106); save(f, "gunshare")
@plot
def bavaria():  # u:ba15 u:ba u:ba20 u:ba24 u:ba22
    B = {1987: 10, 2000: 284, 2005: 382, 2009: 588, 2010: 698, 2011: 714, 2012: 767, 2013: 774, 2014: 889, 2015: 946, 2016: 961, 2017: 944, 2018: 958, 2019: 960, 2020: 961, 2021: 974, 2022: 970, 2023: 971}; W = {int(r["year"][:4]): float(r["water_million_m3"]) for r in rows("snowmaking_water.csv") if r["region"] == "South Tyrol" and "/" in r["year"] and r["year"] < "2021"}
    f, (a, b) = an.figure(9.4, 3.6, 1, 2, width_ratios=(1.25, 1)); a.set_xlim(1985.8, 2024.2); a.set_ylim(0, 1100); a.set_yticks(range(0, 1001, 250), [f"{v:,}" for v in range(0, 1001, 250)]); a.grid(axis="y", color=an.GRID, lw=.8); an.columns(a, list(B), list(B.values()), ["navy" if y == 2023 else "plain" for y in B], width=.72, depth=3)
    for y in (1987, 2000, 2023): an.num(a, y, B[y], f"{B[y]}", 1, 9, ha="center", halo=True)
    a.set_xticks(range(1990, 2021, 10)); an.mono_ticks(a); an.unit(a, "Bavaria: hectares of slope with snow guns", dy=2); b.set_xlim(1999.3, 2020.9); b.set_ylim(0, 11.5); b.set_yticks(range(0, 11, 2)); b.grid(axis="y", color=an.GRID, lw=.8); an.columns(b, list(W), list(W.values()), "plain", width=.7, depth=3); b.set_xticks(range(2000, 2021, 5)); an.mono_ticks(b)
    for y, dx in ((2000, -2), (2018, 1), (2020, 6)): an.num(b, y, W[y], f"{W[y]:g}", dx, 9 if y != 2020 else 14, ha="center", halo=True)
    an.unit(b, "South Tyrol: water for snow guns, million m³ per winter", dy=2); f.tight_layout(w_pad=2.4); save(f, "bavaria")
@plot
def visits():  # e:us-vis e:a1 e:fr-dsf e:at e:ch e:f0
    V = {c: {} for c in ("USA", "France", "Austria", "Switzerland")}
    for r in rows("skier_visits.csv"):
        if r["country"] in V and r["season"][:4].isdigit(): V[r["country"]].setdefault(int(r["season"][:4]) + 1, float(r["visits_million"]))
    V["Austria"][2025], V["Austria"][2026] = 51.9, 52.8; V["France"][2025] = 54.8; f, a = an.figure(8.8, 4.6); a.set_xlim(1978, 2026); a.set_ylim(0, 70); a.set_yticks(range(0, 71, 10)); a.set_xticks(range(1980, 2021, 10)); an.slab(a)
    for c, k, dy in (("USA", "slate", 1), ("France", "navy", 14), ("Austria", "dash", -13), ("Switzerland", "dash", 0)): d = dict(sorted(V[c].items())); gapline(a, d, k); an.name(a, 2026, d[2026], c, dx=16, dy=dy, color=an.INK if k == "navy" else an.TEXT)
    an.name(a, 2021, 9, "Austria in the\npandemic winter", dx=-12, ha="right", size=9, color=an.TEXT, weight="medium"); an.unit(a, "Million skier-days per winter"); save(f, "visits")
@plot
def usareas():  # e:us-areas
    D = {**series("ski_areas_count.csv", definition="Operating ski areas, Kottke (read off graph)"), **series("ski_areas_count.csv", definition="Operating mechanized downhill areas")}; D = {y + 1: v for y, v in D.items()}
    f, a = an.figure(8.8, 3.3); a.set_xlim(1982, 2027); a.set_ylim(0, 820); a.set_yticks(range(0, 801, 200)); a.set_xticks(range(1990, 2021, 10)); a.grid(axis="y", color=an.GRID, lw=.8); an.columns(a, list(D), list(D.values()), ["navy" if y == 2026 else "plain" for y in D], width=.7, depth=3); an.mono_ticks(a)
    for y in (1983, 2026): an.num(a, y, D[y], f"{D[y]:.0f}", 1, 9, ha="center", halo=True)
    an.unit(a, "Ski areas in operation in the USA, by winter", dy=2); save(f, "usareas")
@plot
def swissmoney():  # e:ch e:sbs
    P = series("ticket_prices.csv", currency="CHF"); Y = {2016: 33.1, 2017: 32.1, 2018: 32.8, 2019: 35.5, 2020: 31.9, 2021: 35.1, 2022: 35.8, 2023: 38.7, 2024: 37.04, 2025: 37.65}; f, a = an.figure(8.8, 3.7); a.set_xlim(2015.7, 2025); a.set_ylim(0, 88); a.set_xticks(range(2016, 2026), [f"{y % 100}/{(y + 1) % 100}" for y in range(2016, 2026)]); a.set_yticks(range(0, 81, 20)); an.slab(a)
    P = {y: v for y, v in P.items() if y in Y}; an.line(a, list(P), list(P.values()), "slate", dots="full", label="day ticket\nat full price", last=None); an.line(a, list(Y), list(Y.values()), "navy", dots="open", label="what the lift\ncompany gets", last=True)
    for d, dy in ((P, 11), (Y, -12)):
        for y in (2016, 2025): an.num(a, y, d[y], f"{d[y]:.2f}".rstrip("0").rstrip("."), 0 if y == 2016 else -2, dy, ha="center" if y == 2016 else "right", halo=True)
    an.unit(a, "Swiss francs per person and day, by winter"); save(f, "swissmoney")
@plot
def dayspend():  # e:tirol
    f, a = an.figure(8.8, 3.5); an.hbars(a, [("Bed and board", 113.2), ("Lift ticket", 53.4, "navy"), ("Restaurants and huts", 41.7), ("Hire of equipment", 8.7), ("Ski school", 8.1), ("Everything else", 304 - 113.2 - 53.4 - 41.7 - 8.7 - 8.1)], fmt="{:.0f} €", unit_text="Tyrol, winter 2025/26, euros per skier and day, mean of all guests", xmax=132); save(f, "dayspend")
@plot
def franceguns():  # u:sdes
    D = {int(r["year"]): float(r["snowmaking_million"]) for r in rows("snowmaking_investment.csv") if r["country"] == "France" and r["snowmaking_million"] and r["year"].isdigit()}; f, a = an.figure(8.8, 3.3); a.set_xlim(1989.2, 2022); a.set_ylim(0, 90); a.set_yticks(range(0, 81, 20)); a.set_xticks(range(1990, 2021, 5)); a.grid(axis="y", color=an.GRID, lw=.8)
    an.columns(a, list(D), list(D.values()), ["navy" if y == 2007 else "plain" for y in D], width=.7, depth=3.4); an.mono_ticks(a); [an.num(a, y, D[y], f"{D[y]:.0f}", 1, 9, ha="center", halo=True) for y in (1991, 2007, 2017, 2021)]; an.unit(a, "France: money put into snowmaking, million euros a year", dy=2); save(f, "franceguns")
@plot
def swe():  # c:ch25
    R = rows("ch2025_snow.csv"); H_ = ["500–1000", "1000–1500", "1500–2000", "2000–2500"]; f, axs = an.figure(10.4, 3.2, 1, 3, sharey=True); K = {"1.5": "plain", "2": "mid", "3": "navy"}
    for ax, w in zip(axs, ("1.5", "2", "3")):
        d = {r["elevation_m"]: r for r in R if r["warming_c"] == w}; an.rows(ax, [f"{h.replace('–', ' to ').replace('000', ',000').replace('1500', '1,500').replace('2500', '2,500')} m" for h in H_[::-1]], 0); ax.set_xlim(0, 118)
        for i, h in enumerate(H_): v = 100 + float(d[h]["swe_change_pct"]); lo, hi = 100 + float(d[h]["low_pct"]), 100 + float(d[h]["high_pct"]); an.Block(ax, 0, i - .27, 100, i + .27, "white", depth=5, parts=[(v, "mid"), (100, "white")]); ax.plot([lo, hi], [i - .37] * 2, color=an.NAVY, lw=1.6, zorder=9); an.num(ax, v, i, f"{v:.0f}", dx=5, halo=True)
        ax.set_ylim(-.65, 3.6); an.unit(ax, f"world at +{w} °C", dy=0)
    f.tight_layout(w_pad=1.2); save(f, "swe")
@plot
def freezing():  # c:ch25
    f, a = an.figure(8.8, 3.6); D = [("around\n1900", 420, "plain"), ("1991 to\n2020", 900, "mid"), ("world at\n+1.5 °C", 1090, "vert"), ("world at\n+2 °C", 1220, "vert"), ("world at\n+3 °C", 1450, "vert")]; a.set_xlim(-.6, 4.7); a.set_ylim(0, 1650); a.set_yticks(range(0, 1501, 500), ["0 m", "500 m", "1,000 m", "1,500 m"]); a.grid(axis="y", color=an.GRID, lw=.8); an.columns(a, range(5), [d[1] for d in D], [d[2] for d in D], width=.56, depth=5); a.set_xticks(range(5), [d[0] for d in D]); an.mono_ticks(a, "y")
    [an.num(a, i, d[1], f"{d[1]:,}", 2, 11, ha="center", halo=True) for i, d in enumerate(D)]; an.unit(a, "Height of the zero-degree line in winter, mean over Switzerland", dy=2); save(f, "freezing")
@plot
def austriadays():  # c:at
    R = {(r["scenario"], r["period"]): r for r in rows("steiger_austria.csv")}; f, axs = an.figure(10.4, 3.6, 1, 2, sharey=True)
    for ax, s, t in zip(axs, ("RCP4.5", "RCP8.5"), ("Emissions fall slowly (RCP4.5)", "Emissions keep rising (RCP8.5)")):
        P = [("baseline", "1981–2010")] + [(s, p) for p in ("2021–2050", "2041–2070", "2071–2100")]; ax.set_xlim(-.55, 3.75); ax.set_ylim(0, 142); ax.set_yticks(range(0, 121, 40)); ax.grid(axis="y", color=an.GRID, lw=.8); N, C = [float(R[p]["natural_days"]) for p in P], [float(R[p]["current_days"]) for p in P]; an.columns(ax, range(4), [[(n, "plain"), (c - n, "navy")] for n, c in zip(N, C)], width=.56, depth=5); ax.axhline(100, color=an.PALE, lw=1.1, ls=(0, (4.5, 2.8)), zorder=2)
        for i in range(4): an.num(ax, i, N[i] / 2, f"{N[i]:.0f}", 0, 0, ha="center"); an.num(ax, i, C[i], f"{C[i]:.0f}", 2, 11, ha="center", halo=True)
        ax.set_xticks(range(4), [p[1].replace("–", " to\n") for p in P]); an.mono_ticks(ax, "y"); an.unit(ax, t, dy=2)
    f.tight_layout(w_pad=2); save(f, "austriadays")
@plot
def oecd():  # c:oecd
    R = rows("oecd2007.csv"); f, axs = an.figure(11, 3.1, 1, 5, sharey=True)
    for ax, c in zip(axs, ("Austria", "Switzerland", "France", "Italy", "Germany")):
        d = [r for r in R if r["region"] == c]; v = [int(r["naturally_reliable"]) for r in d]; n = int(d[0]["areas"]); ax.set_xlim(-.6, 3.8); ax.set_ylim(0, 245); ax.set_yticks([]); an.columns(ax, range(4), [[(x, "navy"), (n - x, "white")] for x in v], width=.76, depth=3.4); ax.set_xticks(range(4), ["now", "+1", "+2", "+4"]); an.mono_ticks(ax, "x"); an.name(ax, 0, 1.19, c, xycoords="axes fraction", size=11); an.num(ax, 0, 1.09, f"{n} areas", xycoords="axes fraction", size=8.8, color=an.TEXT)
        for i, x in enumerate(v): an.num(ax, i, x, str(x), 0 if x > 25 else 1, -9 if x > 25 else 9, ha="center", size=8.8, color="white" if x > 25 else an.INK)
        ax.spines["left"].set_visible(False)
    save(f, "oecd")
@plot
def riskyears():  # c:fr (shares by warming) x c:ipcc (when). own interpolation
    W, R0, R50 = [1.5, 2, 3, 4], [31, 53, 91, 98], [16, 27, 47, 71]; T = {"SSP2-4.5": ([2030.5, 2052.5, 2090.5], [1.5, 2, 2.7]), "SSP3-7.0": ([2030.5, 2046.5, 2075.5, 2090.5], [1.5, 2, 3, 3.6])}; f, axs = an.figure(10.6, 3.8, 1, 2, sharey=True)
    for ax, s, t in zip(axs, T, ("Emissions fall slowly (SSP2-4.5)", "Emissions keep rising (SSP3-7.0)")):
        y = np.linspace(2030.5, 2090.5, 61); w = np.interp(y, *T[s]); ax.set_xlim(2028, 2093); ax.set_ylim(0, 100); ax.set_yticks(range(0, 101, 25), [f"{v} %" for v in range(0, 101, 25)]); ax.set_xticks(range(2030, 2091, 20)); an.slab(ax); g0, g5 = np.interp(w, W, R0), np.interp(w, W, R50); an.line(ax, y, g0, "slate"); an.line(ax, y, g5, "navy")
        for yy in (2050, 2090.5): j = np.argmin(abs(y - yy)); an.num(ax, y[j], g0[j], f"{g0[j]:.0f} %", -14 if yy == 2050 else -20, 9 if yy == 2050 else (12 if g0[j] < 90 else -13), ha="center", halo=True); an.num(ax, y[j], g5[j], f"{g5[j]:.0f} %", 0 if yy == 2050 else (-12 if s == "SSP2-4.5" else -6), -13 if s == "SSP2-4.5" or yy == 2050 else -19, ha="center", halo=True); ax.plot([y[j]] * 2, [g0[j], g5[j]], "o", ms=5.4, mfc="white", mec=an.NAVY, mew=1.2, zorder=6, clip_on=False)
        an.unit(ax, t)
        if s == "SSP2-4.5": an.name(ax, 2066, 66, "natural snow only", ha="center", dy=16, dx=-22, color=an.TEXT); an.name(ax, 2068, 29, "guns on half\nof the slopes", dy=-20, ha="center")
    f.tight_layout(w_pad=2); save(f, "riskyears")
@plot
def worldsnow():  # c:plos
    R = sorted(rows("mitterwallner2024.csv"), key=lambda r: -float(r["mean_snow_days_change_pct"])); f, a = an.figure(8.8, 3.6); an.hbars(a, [(r["region"].replace("Southern Alps (NZ)", "Southern Alps, New Zealand"), -float(r["mean_snow_days_change_pct"]), "navy" if r["region"] == "European Alps" else None) for r in R], fmt="{:.0f} %", unit_text="Days with natural snow lost by 2071 to 2100", xmax=92); save(f, "worldsnow")
@plot
def glacier():  # c:ice c:glamos: yearly changes chained between the two published volumes
    R = rows("glamos.csv"); v = [75.2]; [v.append(v[-1] * (1 + float(r["change_relative_to_previous_year_pct"]) / 100)) for r in R[1:]]; k = np.log(42.6 / v[-1]) / 25; v = [x * np.exp(k * i) for i, x in enumerate(v)]; f, a = an.figure(8.8, 3.2); Y = range(2001, 2027); a.set_xlim(2000.2, 2027); a.set_ylim(0, 86); a.set_yticks(range(0, 81, 20)); a.grid(axis="y", color=an.GRID, lw=.8); an.columns(a, Y, v, ["navy" if y == 2026 else "plain" for y in Y], width=.7, depth=3.4); a.set_xticks(range(2005, 2026, 5)); an.mono_ticks(a); [an.num(a, y, q, f"{q:.1f}", dx, dy, ha="center", halo=True) for y, q, dx, dy in ((2001, 75.2, 1, 9), (2026, 42.6, 4, 17))]; an.unit(a, "Ice of all Swiss glaciers, cubic kilometres", dy=2); print("drift", round(k, 4)); save(f, "glacier")
@plot
def nonski():  # e:kfv
    f, a = an.figure(8.8, 2.9); D = {1987: 47, 1993: 47, 2011: 66, 2014: 64, 2017: 62}; a.set_xlim(1985, 2019); a.set_ylim(0, 80); a.set_yticks(range(0, 81, 20), [f"{v} %" for v in range(0, 81, 20)]); a.set_xticks(list(D)); an.slab(a); an.line(a, list(D), list(D.values()), "navy", dots="open", last=True); [an.num(a, y, v, str(v), 0, 11, ha="center", halo=True) for y, v in D.items()]; an.unit(a, "Austrians who say they never ski"); save(f, "nonski")
@plot
def avalanche():  # o: SLF Table 15
    f, a = an.figure(8.8, 2.7); D = [("1968 to 78", 8), ("1978 to 88", 14), ("1988 to 98", 3), ("1998 to 2008", 4), ("2008 to 18", 1)]; a.set_xlim(-.6, 4.6); a.set_ylim(0, 17); a.set_yticks([]); an.columns(a, range(5), [d[1] for d in D], ["plain"] * 4 + ["navy"], width=.5, depth=5); a.set_xticks(range(5), [d[0] for d in D]); a.spines["left"].set_visible(False); [an.num(a, i, d[1], str(d[1]), 2, 10, ha="center") for i, d in enumerate(D)]; an.unit(a, "Killed by avalanches on open Swiss pistes, per ten winters", dy=2); save(f, "avalanche")
@plot
def fisradius():  # k:fis03 k:fis07 k:fis12 k:fis17 k:fis26, men
    f, a = an.figure(8.8, 3.8); Y = [2003, 2007, 2012, 2017, 2026]; a.set_xlim(2002, 2026); a.set_ylim(0, 56); a.set_yticks(range(0, 51, 10), [f"{v} m" for v in range(0, 51, 10)]); a.set_xticks(Y, ["2003/04", "2007/08", "2012/13", "2017/18", "2026/27"]); an.slab(a)
    for n, v, k in (("Downhill", [45, 45, 50, 50, 50], "slate"), ("Super-G", [33, 33, 45, 45, 45], "dash"), ("Giant slalom", [21, 27, 35, 30, 30], "navy")): x = [2003, 2006.9, 2007, 2011.9, 2012, 2016.9, 2017, 2026]; y = [v[0], v[0], v[1], v[1], v[2], v[2], v[3], v[4]]; an.line(a, x, y, k, label=n, last=True)
    [an.num(a, x, y, str(y), 14, -10, ha="center", halo=True) for x, y in ((2003, 21), (2007, 27), (2012, 35), (2017, 30))]; an.unit(a, "Smallest sidecut radius allowed for men"); save(f, "fisradius")
@plot
def stiffness():  # k:core k:faction k:titan3 ; means of the supplier's range for wood, model inputs otherwise
    f, a = an.figure(8.8, 4.4); P = [("Paulownia", 270, 5, "white"), ("Poplar", 420, 8, "white"), ("Beech", 650, 12, "white"), ("Ash", 680, 11, "white"), ("Polyethylene base", 940, .9, "mid"), ("ABS sidewall", 1020, 2.5, "mid"), ("Glass fibre layer", 1989, 30, "navy"), ("Carbon fibre layer", 1540, 209, "navy"), ("Titanal", 2820, 72, "slate"), ("Steel edge", 8050, 209, "slate")]; a.set_xscale("log"); a.set_yscale("log"); a.set_xlim(200, 12000); a.set_ylim(.6, 400); a.set_xticks([250, 500, 1000, 2000, 4000, 8000], ["250", "500", "1,000", "2,000", "4,000", "8,000"]); a.set_yticks([1, 10, 100]); a.set_yticklabels(["1", "10", "100"]); a.minorticks_off(); an.slab(a, grid="both")
    for n, x, y, k in P: an.dot(a, x, y, k, 9); an.name(a, x, y, n, dx=-9 if n == "Steel edge" else 9, ha="right" if n == "Steel edge" else "left", dy={"Beech": 9, "Ash": -8}.get(n, 0), size=9.6)
    a.set_xlabel("weight, kilograms per cubic metre"); an.unit(a, "stiffness (elastic modulus), gigapascals"); save(f, "stiffness")
@plot
def francelifts():  # l:parc
    R = rows("lifts_history.csv"); f, a = an.figure(8.8, 3.2); T = sorted({r["type"] for r in R if r["country"] == "France"}); print(T); Y = list(range(2010, 2023)); g = lambda t: [next((float(r["count"]) for r in R if r["country"] == "France" and r["type"] == t and r["year"] == str(y)), np.nan) for y in Y]; k = [t for t in T if "skis" in t][0]; a.set_xlim(2009.6, 2022); a.set_ylim(0, 2800); a.set_xticks(range(2010, 2023, 2)); a.set_yticks(range(0, 2501, 500), [f"{v:,}" for v in range(0, 2501, 500)]); an.slab(a); c = [t for t in T if "tapis" in t or "carpet" in t][0]
    for t, n, q in ((k, "drag lifts", "slate"), ("telepheriques", "chairlifts, gondolas,\ncable cars", "navy"), (c, "moving carpets", "dash")): v = g(t); an.line(a, Y, v, q, label=n, last=True); an.num(a, 2010, v[0], f"{v[0]:,.0f}", 4, 11, halo=True); an.num(a, 2022, v[-1], f"{v[-1]:,.0f}", -4, 11, ha="right", halo=True)
    an.unit(a, "Installations in France"); save(f, "francelifts")

@plot
def orogenies():  # m: ages of the range profiles; where a note names stages only, the stage limits
    f, a = an.figure(9.6, 5.6); D = [("Scottish Highlands", 480, 460, "navy"), ("Scandinavian Mountains", 430, 410, "navy"), ("Black Forest, Vosges, Harz,\nBohemia, Massif Central", 380, 280, "mid"), ("Urals", 323, 251, "mid"), ("Dinarides, Pindos", 80, 28, "white"), ("Alps", 84, 0, "white"), ("Pyrenees, Cantabrians", 75, 15, "white"), ("Carpathians", 34, 12, "white"), ("Apennines", 23, 0, "white"), ("Greater Caucasus", 23, 0, "white"), ("Jura", 12, 4, "white")]
    an.rows(a, [d[0] for d in D]); n = len(D); a.set_xlim(495, -8)
    for i, (t, u, v, k) in enumerate(D): an.Block(a, u, n - 1 - i - .27, v, n - 1 - i + .27, k, depth=5)
    a.axvspan(200, 130, color=an.GRID, alpha=.55, zorder=0, lw=0); a.set_ylim(-.7, n + .35); an.name(a, 165, n - .75, "the Alpine\nocean opens", ha="center", dy=2, size=9, color=an.TEXT); an.ruler(a, [400, 300, 200, 100, 0], text="million years ago"); save(f, "orogenies")
@plot
def dailycost():  # e:al3
    f, axs = an.figure(10.4, 3.2, 1, 2); P = ("Lifts", "Snowmaking", "Grooming", "Slope safety", "Office, sales, marketing")
    for ax, v, t, m in zip(axs, ((120, 43, 41, 16, 30), (35, 4.7, 9.3, 2.3, 15.3)), ("Large area: 250,000 francs a day", "Medium area: 66,600 francs a day"), (152, 44)): an.hbars(ax, [(n, x, "navy" if n == "Snowmaking" else None) for n, x in zip(P, v)], fmt=lambda x: f"{x * 1000:,.0f}", unit_text=t, xmax=m)
    f.tight_layout(w_pad=2.4); save(f, "dailycost")
@plot
def margins():  # e:n2 e:o0 e:cda e:ag0 e:ak0
    f, a = an.figure(8.8, 2.9); an.hbars(a, [("Zermatt, 2025/26", 56.3, "navy"), ("Jungfraubahn, 2025", 45.3), ("Compagnie des Alpes, ski, 2025/26", 39.7), ("Vail Resorts, mountains, 2025/26", 29.1), ("Weisse Arena, Laax, 2025/26", 8.4)], fmt="{} %", unit_text="Operating profit before depreciation, share of sales", xmax=66); save(f, "margins")
@plot
def ions():  # s:rix
    f, a = an.figure(8.8, 3.5); R = [("Calcium", 5.34, .71), ("Sulphate", 6.38, .47), ("Chloride", 3.12, 1.18), ("Sodium", 2.18, 1.03), ("Magnesium", 1.28, .09), ("Potassium", .75, .75), ("Nitrate", .64, .53)]; an.rows(a, [r[0] for r in R], 0); a.set_xlim(0, 7.4); n = len(R)
    for i, (t, u, v) in enumerate(R): y = n - 1 - i; an.Block(a, 0, y + .02, u, y + .3, "navy", depth=4, zorder=3.1); an.Block(a, 0, y - .32, v, y - .04, "plain", depth=4); an.num(a, u, y + .17, f"{u:g}", dx=9, size=9); an.num(a, v, y - .19, f"{v:g}", dx=9, size=9, color=an.TEXT)
    an.unit(a, "Milligrams per litre of meltwater"); an.name(a, 4.6, 1.1, "machine snow", size=10); an.Block(a, 4.35, .98, 4.48, 1.22, "navy", depth=2); an.name(a, 4.6, .4, "natural snow", size=10, color=an.TEXT); an.Block(a, 4.35, .28, 4.48, .52, "plain", depth=2); save(f, "ions")
@plot
def snowenergy():  # s:slf Table 1.5 s:sf; lance and fan at -16 and -3 wet bulb
    f, a = an.figure(8.8, 2.9); an.ranges(a, [("Lance, −16 to −3 °C", .5, 1.3), ("Fan gun, −16 to −3 °C", 1.4, 8.4), ("Snow factory, at +15 °C", 20.9, 31.2, "navy")], fmt=lambda u, v: f"{u:g} to {v:g}"); a.set_xlim(0, 37); an.ruler(a, range(0, 31, 10), text="kilowatt-hours per cubic metre of snow"); save(f, "snowenergy")
@plot
def footprint():  # o: La Rosiere 2022/23
    f, a = an.figure(8.8, 1.9); an.Block(a, 0, .2, 28.65, .8, depth=6, parts=[(1.7, "navy"), (4.03, "mid"), (28.65, "white")]); a.set_xlim(-.3, 31); a.set_ylim(-.35, 1.35); a.axis("off"); an.name(a, 16.3, .5, "skiers travelling there and back, 24.6", ha="center"); an.name(a, 0, -.15, "lifts, groomers, buildings 1.7", size=9.4); an.name(a, 2.9, 1.22, "everything the company buys 2.3", size=9.4, color=an.TEXT); an.num(a, 28.65, .5, "28.7", dx=13); save(f, "footprint")
@plot
def futurerev():  # c:at (terrain days, days with natural snow) x e:f0 (gross turnover 2025/26). own calculation, one lost terrain day = one lost day of sales
    B = 2650; T = {"RCP4.5": (6, 9, 16), "RCP8.5": (6, 17, 44)}; Nn = {"RCP4.5": (64, 56, 45), "RCP8.5": (63, 44, 19)}; f, axs = an.figure(10.4, 3.7, 1, 2, sharey=True)
    for ax, s, t in zip(axs, T, ("Emissions fall slowly (RCP4.5)", "Emissions keep rising (RCP8.5)")):
        g = [B] + [B * (1 - x / 100) for x in T[s]]; n = [B * 80 / 119] + [B * x / 119 for x in Nn[s]]; ax.set_xlim(-.55, 3.75); ax.set_ylim(0, 3150); ax.set_yticks(range(0, 3001, 1000), [f"{v:,}" for v in range(0, 3001, 1000)]); ax.grid(axis="y", color=an.GRID, lw=.8); an.columns(ax, range(4), [[(q, "plain"), (v - q, "navy")] for q, v in zip(n, g)], width=.56, depth=5)
        [an.num(ax, i, v, f"{round(v, -1):,.0f}", 2, 11, ha="center", halo=True) for i, v in enumerate(g)]; [an.num(ax, i, q / 2, f"{round(q, -1):,.0f}", 0, 0, ha="center") for i, q in enumerate(n)]; ax.set_xticks(range(4), ["2025/26", "around\n2035", "around\n2055", "around\n2085"]); an.mono_ticks(ax, "y"); an.unit(ax, t, dy=2)
    f.tight_layout(w_pad=2); save(f, "futurerev")
@plot
def revenue():  # e:at e:f0 e:a1 e:ch
    S = {"France, constant euros": {int(r["season"][:4]) + 1: float(r["value"]) for r in rows("revenue.csv") if r["definition"].startswith("Approximate constant-euro")}, "Austria, euros of the day": {int(r["season"][:4]) + 1: float(r["value"]) for r in rows("revenue.csv") if "slide 4" in r["definition"]}, "Switzerland, francs of the day": {**{int(r["season"][:4]) + 1: float(r["value"]) for r in rows("revenue.csv") if r["definition"].startswith("Winter passenger transport")}, **{int(r["season"][:4]) + 1: float(r["value"]) for r in rows("revenue.csv") if r["country"] == "Switzerland" and "ransport receipts" in r["definition"]}}}
    f, axs = an.figure(11, 3.2, 1, 3, sharey=True)
    for ax, (t, d) in zip(axs, S.items()): d = dict(sorted(d.items())); ax.set_xlim(2001.2, 2027); ax.set_ylim(0, 1800); ax.set_yticks(range(0, 1601, 400), [f"{v:,}" for v in range(0, 1601, 400)]); ax.grid(axis="y", color=an.GRID, lw=.8); an.columns(ax, list(d), list(d.values()), "plain", width=.7, depth=3); ax.set_xticks([2005, 2010, 2015, 2020, 2025]); an.mono_ticks(ax); an.unit(ax, t, dy=2); [an.num(ax, y, max(d[y], d.get(y + s, 0), d.get(y + 2 * s, 0)), f"{d[y]:,.0f}", 1 + 3 * s, 11, ha="center", halo=True, size=9) for y, s in ((min(d), 1), (max(d), -1))]
    f.tight_layout(w_pad=1.2); save(f, "revenue")
@plot
def prices():  # h:uspr2 h:uspr3 h:cpus; day ticket at the window in two resorts of Vermont, in money of 2025
    C = {int(r["year"]): float(r["value"]) for r in rows("cpi.csv") if r["country"] == "USA"}; f, a = an.figure(8.8, 3.9); a.set_xlim(1935, 2026.5); a.set_ylim(0, 265); a.set_yticks(range(0, 251, 50)); a.set_xticks(range(1940, 2021, 20)); an.slab(a)
    for pl, k, lab in (("Killington", "slate", "Killington"), ("Stowe Mountain Resort", "navy", "Stowe")):
        N = {int(r["season"][:4]): float(r["price"]) for r in rows("long_prices.csv") if r["place"] == pl}; R = {y: v * C[2025] / C[y] for y, v in N.items() if y in C}
        if pl[0] == "S": gapline(a, dict(sorted(R.items())), k, step=4, label="Stowe", dx=21); an.num(a, 1936, R[1936], f"{R[1936]:.0f}", -3, 8, ha="left", halo=True); print(pl, {y: round(v) for y, v in R.items() if y in (1936, 1959, 1980, 2000, 2010, 2015, 2025)}, N[1936], N[2025])
        else: gapline(a, dict(sorted(R.items())), k, step=4, label="Killington", dx=21); print(pl, {y: round(v) for y, v in R.items() if y in (1959, 1980, 2000, 2010, 2015, 2025)}, N[2025])
    an.unit(a, "Dollars of 2025 for one day, adult, bought at the window"); save(f, "prices")
@plot
def japan():  # h:jp participants; e China visits
    P = {int(r["year"]): float(r["value"]) for r in rows("participation.csv") if False}
    import re
    J = {int(y): float(v) for y, v in re.findall(r"Japan, (\d{4}) — ([\d.]+) million participants, domestic skiing", (H / "cache/n_h.md").read_text())}
    f, a = an.figure(8.8, 3.5); a.set_xlim(1981, 2018); a.set_ylim(0, 19); a.set_yticks(range(0, 16, 5)); a.set_xticks(range(1985, 2016, 5)); a.grid(axis="y", color=an.GRID, lw=.8); an.columns(a, list(J), list(J.values()), ["navy" if y == 1993 else "plain" for y in J], width=.7, depth=3); an.mono_ticks(a)
    for y in (1982, 1993, 2017): an.num(a, y, J[y], f"{J[y]:.1f}".replace(".0", ""), 1, 9, ha="center", halo=True)
    an.unit(a, "Million people in Japan who went skiing that year, without snowboarders", dy=2); save(f, "japan")
if __name__ == "__main__":
    an.use()
    for n in sys.argv[1:] or PLOTS: PLOTS[n]()
