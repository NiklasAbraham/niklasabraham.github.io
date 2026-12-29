#!/usr/bin/env python3
"""Plots of the part "The body and the risk" (prose/75_body.md), same style and output as plots.py. Data: notes/data/body_*.csv, sources in notes/97_body.md.
    python3 plots_body.py [name ...]      SKI_PLOTS=<folder> writes previews there; each function names its source"""
import collections, csv, sys
import numpy as np
from plots import H, OUT, an, plt, save
P_ = {}
def plot(f): P_[f.__name__] = f; return f
def body(f, **w): return [r for r in csv.DictReader(open(H / f"notes/data/body_{f}.csv", encoding="utf-8")) if all(r[k] == v for k, v in w.items())]
def slf(): return list(csv.DictReader(open(H / "notes/data/body_slf_register.csv", encoding="utf-8").readlines()[3:]))
def bare(a, keep=("bottom",)): [s.set_visible(k in keep) for k, s in a.spines.items()]

@plot
def body_shift():  # ASU Ski 1979/80 to 2025/26, read off the coloured dots of the yearly chart; 2020/21 has no value
    f, a = an.figure(8.8, 4.9); a.set_xlim(1978.5, 2026); a.set_ylim(0, 7); a.set_yticks(range(8)); a.set_xticks(range(1980, 2026, 5)); an.slab(a)
    for m, t, k, dy in (("shoulder and upper arm", "Shoulder and\nupper arm", "slate", -7), ("lower leg ankle and foot", "Lower leg,\nankle, foot", "slate", 0), ("knee", "Knee", "navy", 9)):
        d = {int(r["period"][:4]): float(r["value"]) for r in body("injuries", series="ASU Ski", metric=m)}; Y = list(range(1979, 2026)); an.line(a, Y, [d.get(y, np.nan) for y in Y], k, lw=2.4 if k == "navy" else 1.9 if "leg" in m else 1.1); an.dot(a, 2025, d[2025], "navy" if k == "navy" else "white", 7)
        an.name(a, 2026, d[2025], t, dx=17, dy=dy, color=an.INK if k == "navy" else an.TEXT)
        if m in ("knee", "lower leg ankle and foot"): an.num(a, 2025, d[2025], f"{d[2025]:.1f}", dx=-6, dy=13 if k == "navy" else -15, ha="center", halo=True); an.num(a, 1979, d[1979], f"{d[1979]:.1f}", dx=2 if m == "knee" else 13, dy=12 if m == "knee" else 0, ha="left", halo=True)
    an.unit(a, "Injuries per 1,000 German skiers and winter"); save(f, "body_shift")

@plot
def body_rates():  # abstracts and reports named in notes/97_body.md; the definition is the point
    D = [("Tyrol, 2017 to 2022", .44, "calls to the rescue dispatch centre"), ("Norway, 2000 to 2002", .9, "seen by the patrol, needed a doctor"), ("Austria, 1997/98", 1.43, "evacuated or treated"), ("Western Canada, 2008 to 2018", 2.24, "reported by the ski patrol"), ("Vermont, 1988 to 2006", 2.5, "came to the clinic at the lift"), ("France, 2024/25", 2.58, "came to a doctor in the resort, projected"), ("Scotland, 1999/2000", 3.7, "every injury found by a study on the spot")]
    f, a = an.figure(8.8, 4.3); an.rows(a, [d[0] for d in D]); n = len(D); a.set_xlim(0, 6.6)
    for i, (t, v, w) in enumerate(D): y = n - 1 - i; an.Block(a, 0, y - .26, v, y + .26, "plain" if i not in (0, n - 1) else "navy", depth=5); an.num(a, v, y, f"{v:.1f}", dx=11); an.name(a, v, y, w, dx=36, size=9.2, color=an.TEXT, weight=500)
    an.unit(a, "Injured per 1,000 days on snow, in the words of each count"); save(f, "body_rates")

@plot
def body_common():  # deaths per million hours: Mindell 2012 (England 2007-09), Vasaloppet as given by Burtscher 2019; Swiss skiing: BFU 2025, table 22, 2014-19; Austria 2008-18 (Posch 2020) and touring are own conversions of deaths per million days
    D = [("Skiing, Swiss, accidents only", .08, .08, "navy", "hours from a survey"), ("Driving a car, England", .09, .15, "white", "women, men"), ("Skiing, Austria, with hearts", .70 / 6, .70 / 3, "navy", "0.70 per million days"), ("Cycling, England", .31, .45, "white", "women, men"), ("Ski touring, Austria 1986 to 1995", 4.4 / 8, 4.4 / 4, "navy", "4.4 per million days"), ("Driving, men aged 17 to 20", 1.2, 1.4, "white", "England"), ("The Vasaloppet, 1970 to 2005", 2.6, 2.6, "navy", "13 deaths in 36 years")]
    f, a = an.figure(8.8, 4.2); a.set_xscale("log"); a.set_xlim(.05, 14); an.rows(a, [d[0] for d in D]); n = len(D); print([(d[0], round(d[1], 2), round(d[2], 2)) for d in D])
    for i, (t, u, v, k, w) in enumerate(D):
        y = n - 1 - i
        if u == v: an.dot(a, u, y, k, 11)
        else: an.Block(a, u, y - .2, v, y + .2, k, depth=5)
        an.num(a, v, y, f"{u:.2f} to {v:.2f}".replace("1.20 to 1.40", "1.3") if u != v else f"{v}", dx=13); an.name(a, v, y, w, dx=13 + (84 if u != v and u != 1.2 else 28), size=9, color=an.TEXT, weight=500)
    from matplotlib.ticker import NullFormatter, NullLocator
    an.ruler(a, [.05, .1, .2, .5, 1, 2, 5], ["0.05", "0.1", "0.2", "0.5", "1", "2", "5"]); a.xaxis.set_minor_locator(NullLocator()); an.unit(a, "Deaths per million hours, on a stretched scale"); save(f, "body_common")

@plot
def body_effort():  # Compendium of Physical Activities 2024, codes 19150 19160 19170 19080 19090 19100 19110; the day is an own calculation
    D = [("Downhill, easy", 4.3, "plain"), ("Downhill, moderate", 6.3, "plain"), ("Downhill, hard", 8, "plain"), ("Cross-country, slow", 6.8, "mid"), ("Cross-country, moderate", 8.5, "mid"), ("Cross-country, brisk", 11.3, "mid"), ("Cross-country, racing", 14, "mid"), ("Downhill, whole day with lifts", .25 * 6.3 + .75 * 1.5, "navy")]; print(D[-1])
    f, a = an.figure(8.8, 4.4); an.rows(a, [d[0] for d in D]); n = len(D); a.set_xlim(0, 16)
    for i, (t, v, k) in enumerate(D): y = n - 1 - i; an.Block(a, 0, y - .26, v, y + .26, k, depth=5); an.num(a, v, y, f"{v:.1f}", dx=11)
    an.unit(a, "Energy used, sitting still = 1"); save(f, "body_effort")

@plot
def body_map():  # SLF register: start coordinates of the 1,419 fatal avalanches
    from maps import Laea, relief, scale
    P = Laea(8.25, 46.8); B = (-182, -118, 182, 116); f, a = plt.subplots(figsize=(11, 7.1)); relief(a, "alps", P, B, 2200, exag=1.2, deep=.42)
    R = slf(); g = {"free": [], "tied": []}
    for r in R: t = r["activity"]; g["tied" if ("building" in t or "transportation" in t) else "free"].append((float(r["start.zone.coordinates.longitude"]), float(r["start.zone.coordinates.latitude"]), int(r["number.dead"])))
    for k, fc, ec, z in (("free", an.NAVY, "white", 4), ("tied", "white", an.NAVY, 5)):
        v = sorted(g[k], key=lambda q: -q[2]); x, y = P([q[0] for q in v], [q[1] for q in v]); a.scatter(x, y, s=[11 * q[2] ** .9 for q in v], c=fc, edgecolors=ec, linewidths=.45 if k == "free" else .9, zorder=z, alpha=.92)
    big = max(R, key=lambda r: int(r["number.dead"])); print("largest", big["date"], big["municipality"], big["number.dead"], {k: (len(v), sum(q[2] for q in v)) for k, v in g.items()})
    for t, lo, la, dx, dy, ha in (("Zürich", 8.54, 47.37, 6, 4, "left"), ("Bern", 7.45, 46.95, -6, 2, "right"), ("Geneva", 6.14, 46.2, 0, -10, "center"), ("Lugano", 8.95, 46.0, 7, -2, "left"), ("Chur", 9.53, 46.85, 0, 11, "center"), ("Davos", 9.84, 46.8, 0, 0, "center"), ("Zermatt", 7.75, 46.02, 0, -11, "center")):
        if t == "Davos": continue
        u, v = P(lo, la); a.plot(u, v, "s", ms=3.6, mfc=an.TEXT, mec="white", mew=.6, zorder=6); an.name(a, u, v, t, dx=dx, dy=dy, ha=ha, size=10, color=an.INK, halo=True, zorder=7)
    a.add_patch(plt.Rectangle((-178, 62), 118, 50, fc="white", ec="#cfd6e2", lw=.8, zorder=5.5))
    for i, (t, fc, ec, lw) in enumerate((("on tours and off the runs", an.NAVY, "white", .45), ("in houses, on roads and railways", "white", an.NAVY, .9))): a.scatter([-171], [102 - i * 11], s=48, c=fc, edgecolors=ec, linewidths=lw, zorder=6); an.name(a, -165, 102 - i * 11, t, size=9.6, color=an.INK, weight=500)
    for i, n_ in enumerate((1, 5, 20)): X_ = (-171, -152, -114)[i]; a.scatter([X_], [72], s=11 * n_ ** .9, c="#c5ccd8", edgecolors="#66728a", linewidths=.7, zorder=6); an.num(a, X_ + 5.5, 72, f"{n_} dead" if i else "1", size=9.4)
    scale(a, 50, x=.03, y=.05); an.save(f, OUT / "body_map.webp", dpi=170)

@plot
def body_century():  # SLF register, deaths per hydrological year
    R = slf(); d = collections.defaultdict(lambda: [0, 0, 0])
    for r in R: t = r["activity"]; d[int(r["hydrological.year"][:4])][0 if ("building" in t or "transportation" in t) else 1 if "tour" in t else 2] += int(r["number.dead"])
    Y = range(1936, 2025); f, a = an.figure(9.8, 4.6); a.set_xlim(1934.6, 2025.6); a.set_ylim(0, 105); a.set_yticks([0, 25, 50, 75, 100]); a.set_xticks(range(1940, 2025, 10)); a.grid(axis="y", color="#e3e7ee", lw=.8); a.set_axisbelow(True); bare(a)
    for y in Y:
        b = 0
        for v, k in zip(d[y], ("white", "navy", "mid")):
            if v: an.Block(a, y - .36, b, y + .36, b + v, k, depth=1.6, zorder=3 + (y - 1936) * .001); b += v
    s = lambda a_, b_, i: sum(d[y][i] for y in range(a_, b_)); tot = lambda a_, b_: sum(sum(d[y]) for y in range(a_, b_)) / (b_ - a_)
    print("mean per winter 1936-1985, 2005-2025", tot(1936, 1985), tot(2005, 2025), "tied last 20:", s(2005, 2025, 0), "all last 20", tot(2005, 2025) * 20, "1950/51", d[1950], "1998/99", d[1998], "1984/85", d[1984], "1969/70", d[1969])
    for y, t, dx, ha in ((1950, "1950/51", 8, "left"), (1969, "1969/70", 8, "left"), (1984, "1984/85", 8, "left"), (1998, "1998/99", 8, "left")): an.num(a, y, sum(d[y]), f"{sum(d[y])}", 0, 9, ha="center"); an.name(a, y, sum(d[y]), t, dx=14, dy=9, size=9, color=an.TEXT, weight=500)
    an.key(a, [("white", "in houses, on roads and railways"), ("navy", "on tours"), ("mid", "off the runs")], y=-.15); an.unit(a, "Killed by avalanches in Switzerland per winter"); save(f, "body_century")

@plot
def body_slope():  # SLF register: aspect of the start zone and steepest part of it, accidents with activity tour or offpiste
    R = [r for r in slf() if "building" not in r["activity"] and "transportation" not in r["activity"]]; c = collections.Counter(r["start.zone.slope.aspect"] for r in R); o = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"]; n = sum(c[k] for k in o); print(n, {k: round(c[k] / n * 100, 1) for k in o})
    f = plt.figure(figsize=(9.8, 4.4)); a = f.add_axes([.02, .02, .42, .80], projection="polar"); a.set_theta_zero_location("N"); a.set_theta_direction(-1); a.set_ylim(0, 23)
    for i, k in enumerate(o):
        v = c[k] / n * 100; a.bar(np.radians(45 * i), v, width=np.radians(41), color=an.NAVY if k in ("NW", "N", "NE") else "#dfe4ec", edgecolor="#66728a", lw=.8, zorder=3); a.text(np.radians(45 * i), v - 2.6 if v > 11 else v + 2.2, f"{v:.0f} %", ha="center", va="center", fontsize=10, color="white" if k in ("NW", "N", "NE") else an.INK, weight="medium", zorder=5)
    a.set_xticks(np.radians(np.arange(0, 360, 45)), o, fontsize=11); a.set_yticks([5, 10, 15, 20], [""] * 4); a.grid(color="#e3e7ee", lw=.8); a.spines["polar"].set_color("#cfd6e2"); a.set_axisbelow(True)
    b = f.add_axes([.54, .15, .44, .66]); s = collections.Counter(r["start.zone.inclination"] for r in R); q = ["0_30", "30_35", "35_40", "40_45", "45_90"]; m = sum(s[k] for k in q); v = [s[k] / m * 100 for k in q]; print(m, dict(zip(q, np.round(v, 1))))
    an.columns(b, range(5), v, ["plain", "navy", "navy", "navy", "plain"], width=.6, depth=5); b.set_xlim(-.6, 4.7); b.set_ylim(0, 45); b.set_yticks([]); bare(b); b.set_xticks(range(5), ["under\n30°", "30 to\n35°", "35 to\n40°", "40 to\n45°", "over\n45°"]); [an.num(b, i, z, f"{z:.0f} %", 2, 10, ha="center") for i, z in enumerate(v)]
    f.text(.02, .985, "Which way the slope faced", fontsize=11.5, weight="semibold", color=an.INK, va="top"); f.text(.54, .985, "How steep it was at its steepest", fontsize=11.5, weight="semibold", color=an.INK, va="top"); save(f, "body_slope")

@plot
def body_levels():  # SLF guide "Danger levels" (share of the winter, share of deaths); Winkler et al. 2021, table of relative risk
    f, X = plt.subplots(1, 2, figsize=(9.8, 4.1), gridspec_kw=dict(wspace=.14, width_ratios=[1.25, 1])); a, b = X
    L = ["1\nlow", "2\nmoderate", "3\nconsid-\nerable", "4\nhigh", "5\nvery high"]; u, v = [20, 50, 30, 1, .2], [5, 30, 50, 10, 1]; x = np.arange(5)
    a.set_xlim(-.6, 4.7); a.set_ylim(0, 62); an.columns(a, x - .2, u, "plain", width=.34, depth=4); an.columns(a, x + .2, v, "navy", width=.34, depth=4); a.set_xticks(x, L, fontsize=9); a.set_yticks([]); bare(a)
    for i in x: an.num(a, i - .2, u[i], (f"{u[i]} %", "few\ndays", "rare")[0 if i < 3 else i - 2], 0, 9 if i < 3 else 14 if i == 3 else 9, ha="center", size=9.2, color=an.TEXT); an.num(a, i + .2, v[i], f"{v[i]} %", 3, 9, ha="center", size=9.6)
    w = [1, 5.5, 17.5]; b.set_xlim(-.6, 2.7); b.set_ylim(0, 21.5); an.columns(b, range(3), w, ["plain", "plain", "navy"], width=.5, depth=5); b.set_xticks(range(3), ["1\nlow", "2\nmoderate", "3\nconsid-\nerable"], fontsize=9); b.set_yticks([]); bare(b); [an.num(b, i, z, f"{z:g}×" if i else "1", 2, 10, ha="center") for i, z in enumerate(w)]
    for q, t, s in ((a, "Days and deaths", "light: share of the winter, dark: share of the deaths"), (b, "Risk over the same distance", "ski tourers, level 1 = 1")): an.name(q, 0, 1.06, t, xycoords="axes fraction", size=11.5, va="bottom"); an.name(q, 0, 1.045, s, xycoords="axes fraction", size=9.2, color=an.TEXT, weight=500, va="top")
    save(f, "body_levels")

if __name__ == "__main__":
    an.use()
    for n in sys.argv[1:] or P_: P_[n]()
