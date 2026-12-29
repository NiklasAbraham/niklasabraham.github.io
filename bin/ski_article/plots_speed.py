#!/usr/bin/env python3
"""Plots of the part "Speed" of the skiing long read, in the anatomy chart style. -> assets/ski-article/media/speed_*.webp; SKI_PLOTS=<folder> writes previews there.
    python3 plots_speed.py [name ...]      each function names its source; check() tests the numbers the text gives"""
import collections, csv, os, sys
from pathlib import Path
import numpy as np
sys.path.insert(0, str(Path.home() / "code/FigKit"))
from figkit import anatomy as an
import matplotlib.pyplot as plt
H = Path(__file__).resolve().parent; D = H / "notes/data"; OUT = Path(os.environ.get("SKI_PLOTS", H.parents[1] / "assets/ski-article/media")); PLOTS = {}; an.use()
def plot(f): PLOTS[f.__name__] = f; return f
def rows(f): return list(csv.DictReader(open(D / f, encoding="utf-8")))
def save(fig, n): an.save(fig, OUT / f"speed_{n}.webp", dpi=200)
clock = lambda s: f"{int(s // 60)}:{s % 60:05.2f}"

@plot
def scale():  # g:re3 g:re2 (radar), g:mic, g:k0, g:w-course, g:fisgreg, g:billy
    f, a = an.figure(8.8, 4.3); L = [("On pistes in the USA, mean", 34.9), ("On pistes in Austria, mean", 48.2), ("Cross-country, 50 km race", 25.4), ("Streif downhill, whole race", 106.2, "navy"), ("Lauberhorn, fastest point", 161.9, "navy"), ("Speed skiing, women’s record", 248.27), ("Speed skiing, men’s record", 255.5)]
    an.hbars(a, [(n, v, *k) for n, v, *k in sorted(L, key=lambda q: q[1])], fmt=lambda v: f"{v:.0f} km/h" if v != 255.5 else "255.5 km/h", xmax=290); save(f, "scale")

@plot
def streif():  # g:hkr: official result lists of the race, read one by one; second races of a year and shortened races left out
    best = {}
    for r in rows("speed_streif_lists.csv"):
        L = int(r["length_m"] or 0); g = "none" if not L else "short" if L < 3150 else "gan" if r["note"].startswith("other") else "old" if L >= 3490 else "new" if L == 3312 else "mid"; y, t = int(r["year"]), float(r["time_s"])
        if g != "short" and t < best.get((g, y), 999): best[g, y] = t
    f, a = an.figure(8.8, 4.7); a.set_xlim(1945, 2027); a.set_ylim(105, 192); a.set_yticks(range(120, 181, 20), ["2:00", "2:20", "2:40", "3:00"]); a.set_xticks(range(1950, 2021, 10)); an.slab(a)
    for g, k in (("none", "dash"), ("old", "slate"), ("new", "navy")):
        q = sorted((y, t) for (h, y), t in best.items() if h == g); seg = [[q[0]]]
        for u, v in zip(q, q[1:]): seg.append([v]) if v[0] - u[0] > 4 else seg[-1].append(v)
        for s in seg: an.line(a, [y for y, _ in s], [t for _, t in s], k, dots="open" if g != "new" else "full")
    for (g, y), t in best.items():
        if g in ("gan", "mid"): an.dot(a, y, t, "mid", 6)
    an.name(a, 1951, 187, "course length not printed", dx=12, color=an.TEXT, size=9.6); an.name(a, 1967.6, 151, "3,500 m", dx=0, color=an.TEXT); an.name(a, 1997, 109.4, "3,312 m", dx=-3, dy=-6, ha="center"); an.name(a, 1973.8, 143.7, "another line,\nor 100–300 m shorter", dx=4, dy=8, size=9.2, color=an.TEXT, weight="medium")
    an.num(a, 1997, best["new", 1997], "1:51.58", -12, 2, ha="right", halo=True); an.num(a, 2026, best["new", 2026], "1:52.31", 17, 0); an.num(a, 1950, best["none", 1950], "3:05.4", -2, 11, ha="center", halo=True); an.num(a, 1975, best["old", 1975], "2:03.22", -2, -12, ha="center", halo=True)
    an.unit(a, "Winner’s time in the Hahnenkamm downhill, minutes and seconds"); save(f, "streif")

@plot
def limits():  # g:club, g:billy, g:greggio (speed skiing); g:hills, g:domen, g:nika (ski flying)
    f, (a, b) = an.figure(9.4, 4.4, 1, 2); 
    def stair(ax, d, k, lab, dy=0, end=2027):
        x, y = [], []
        for u, v in d:
            if x: x.append(u); y.append(y[-1])
            x.append(u); y.append(v)
        x.append(end); y.append(y[-1]); an.line(ax, x, y, k); an.name(ax, end, y[-1], lab, dx=13, dy=dy, color=an.INK if k == "navy" else an.TEXT)
    yr = lambda s: int(s[:4]) + (int(s[5:7]) - 1) / 12 if len(s) > 6 else int(s[:4])
    K = {s: [(yr(r["date"]), float(r["kmh"])) for r in rows("speed_speedski.csv") if r["sex"] == s] for s in "MF"}
    F = {s: [] for s in "MF"}
    for r in rows("speed_flying_records.csv"):
        if r["recognised"].startswith(("no", "disp")): continue
        v, l = float(r["metres"]), F[r["sex"]]
        if not l or v > l[-1][1]: l.append((yr(r["date"]), v))
    a.set_xlim(1925, 2027); a.set_ylim(80, 280); a.set_yticks(range(100, 251, 50)); a.set_xticks(range(1940, 2021, 20)); an.slab(a); b.set_xlim(1925, 2027); b.set_ylim(0, 280); b.set_yticks(range(0, 251, 50)); b.set_xticks(range(1940, 2021, 20)); an.slab(b)
    stair(a, K["M"], "navy", "men", 4); stair(a, K["F"], "slate", "women", -6); cut = lambda l: [(1925, max(v for u, v in l if u < 1925))] + [q for q in l if q[0] >= 1925]; stair(b, cut(F["M"]), "navy", "men", 4); stair(b, cut(F["F"]), "slate", "women", -6)
    an.num(a, 1932, 136.3, "136.3", 1, 10, ha="left", halo=True); an.num(a, 1978, 200.2, "200.2", -5, 10, ha="right", halo=True); an.num(a, 2023, 255.5, "255.5", 0, 12, ha="center", halo=True); an.num(a, 2026, 248.3, "248.3", -4, -14, ha="right", halo=True)
    an.num(b, 1936.2, 101.5, "101.5", 5, -8, ha="left", halo=True); an.num(b, 1994.2, 203, "203", -5, 9, ha="right", halo=True); an.num(b, 2025, 254.5, "254.5", 0, 12, ha="center", halo=True); an.num(b, 2003, 200, "200", 3, -11, halo=True); an.num(b, 2026.2, 242.5, "242.5", -4, -16, ha="right", halo=True)
    an.unit(a, "Speed skiing: record in km/h"); an.unit(b, "Ski flying: longest standing jump, metres"); f.tight_layout(w_pad=2.6); save(f, "limits")

@plot
def margins():  # g:hkr official lists: tenth place behind the winner; metres in 2026 from the same list
    R = [r for r in rows("speed_streif_lists.csv") if r["tenth_s"]]; best = {}
    for r in R: y = int(r["year"]); best.setdefault(y, []).append((float(r["tenth_s"]) / float(r["time_s"]) - 1) * 100)
    f, a = an.figure(8.8, 3.9); a.set_xlim(1951, 2027.5); a.set_ylim(0, 5); a.set_yticks(range(0, 6), [f"{v} %" for v in range(6)]); a.set_xticks(range(1960, 2021, 10)); an.slab(a)
    X = [y for y, l in best.items() for _ in l]; Y = [v for l in best.values() for v in l]
    for x, y in zip(X, Y): an.dot(a, x, y, "mid" if x != 2026 else "navy", 6.5)
    for lo, hi in ((1951, 1961), (1976, 1986), (1986, 1997), (1997, 2007), (2007, 2017), (2017, 2027)):
        v = [y for x, y in zip(X, Y) if lo <= x < hi]
        if len(v) > 2: m = float(np.median(v)); q = [x for x in X if lo <= x < hi]; a.plot([min(q) - .6, max(q) + .6], [m, m], color=an.NAVY, lw=2.2, zorder=4, solid_capstyle="round"); an.num(a, (min(q) + max(q)) / 2, .28, f"{m:.1f} %", 0, 0, ha="center")
    an.name(a, 1962.5, .28, "median", ha="center", size=9.2, color=an.TEXT); an.unit(a, "Tenth place behind the winner on the Streif, share of the winning time"); save(f, "margins")

@plot
def turnforce():  # g:gilgien, tables and text read 29 Dec 2026
    f, (a, b, c) = an.figure(9.6, 3.6, 1, 3, width_ratios=(1.45, 1, 1)); t = np.arange(10) * 10 + 5; GS = [.79, .86, 1.21, 1.62, 1.86, 2.0, 2.01, 1.86, 1.6, 1.15]; SG = [.85, 1.13, 1.49, 1.65, 1.68, 1.7, 1.64, 1.55, 1.42, 1.09]
    a.set_xlim(0, 100); a.set_ylim(0, 2.4); a.set_yticks([0, .5, 1, 1.5, 2]); a.set_xticks([0, 50, 100], ["start", "middle", "end"]); an.slab(a); an.limit(a, 1); an.line(a, t, GS, "navy", dots="full"); an.line(a, t, SG, "slate", dots="open", last=None)
    an.name(a, 60, 2.01, "giant slalom", dy=13, ha="center"); an.name(a, 14, 1.4, "super-G", dx=-2, dy=9, ha="center", color=an.TEXT); an.name(a, 97, 1, "standing still", dy=-9, ha="right", color=an.TEXT, size=9); an.unit(a, "Force on the legs through one turn,\nin body weights"); a.set_xlabel("one turn", labelpad=2)
    N = ["Giant slalom", "Super-G", "Downhill"]
    for ax, v, u in ((b, [92.8, 79.4, 54.8], "Share of the race\nspent turning"), (c, [23, 35, 51], "Share of the braking\ndone by the air")): an.hbars(ax, [(n, q, "navy" if n == "Downhill" else "plain") for n, q in zip(N, v)], fmt="{:.0f} %", unit_text=u, xmax=118 if ax is b else 66, height=.5)
    c.set_yticklabels([]); f.tight_layout(w_pad=1.8); save(f, "turnforce")

def nations():
    S, N = collections.Counter(), collections.defaultdict(collections.Counter); m = {"West Germany": "Germany"}
    for r in rows("speed_wc_nations.csv"): N[int(r["season"])][m.get(r["nation"], r["nation"])] += int(r["wins"])
    return N
@plot
def wins():  # g:wcwiki: winners of every race of the season pages of Wikipedia, men and women; mean of five seasons
    N = nations(); Y = [y for y in sorted(N) if y <= 2026]; K = [("Austria", "navy"), ("Switzerland", "mid"), ("France", "diag"), ("Italy", "plain"), ("United States", "slate"), ("Germany", "vert"), ("Norway", "plain"), ("Sweden", "mid")]
    sh = lambda n: np.array([sum(N[z][n] for z in range(y - 2, y + 3) if z in Y) / sum(sum(N[z].values()) for z in range(y - 2, y + 3) if z in Y) * 100 for y in Y]); L = [(sh(n), k) for n, k in K]; L.append((100 - sum(v for v, _ in L), "white"))
    f, a = an.figure(8.8, 5.2); a.set_xlim(1967, 2026); a.set_ylim(0, 100); an.Areas(a, Y, L); a.add_artist(an.Areas(a, Y, L)); a.set_yticks(range(0, 101, 25), [f"{v} %" for v in range(0, 101, 25)]); a.set_xticks(range(1970, 2021, 10)); [s.set_visible(False) for s in a.spines.values()]; a.tick_params(length=0, pad=4); an.mono_ticks(a)
    c = 0
    for (n, k), (v, _) in zip(K + [("all others", "white")], L): an.name(a, 2026, c + v[-1] / 2, n if n != "United States" else "USA", dx=17, color=an.INK if k == "navy" else an.TEXT); c += v[-1]
    an.unit(a, "Share of all World Cup victories, women and men, mean of five seasons", dy=8); save(f, "wins")

@plot
def genius():  # g:wcwiki: victories per season, counted from the season pages; ages from the birthdays
    A = collections.defaultdict(list)
    for r in rows("speed_records_athletes.csv"):
        if A[r["athlete"]] and int(r["season"]) == 2027 and not int(r["wins_in_season"]): continue
        A[r["athlete"]].append((int(r["age"]), int(r["cumulative"])))
    A["Lindsey Vonn"] = [q for q in A["Lindsey Vonn"]]
    f, a = an.figure(8.8, 4.8); a.set_xlim(17, 42); a.set_ylim(0, 118); a.set_yticks(range(0, 101, 25)); a.set_xticks(range(20, 41, 5)); an.slab(a)
    for n, k, dx, dy, ha in (("Annemarie Moser-Pröll", "pale", 0, 0, ""), ("Marcel Hirscher", "pale", 9, -3, "left"), ("Marco Odermatt", "slate", 9, -4, "left"), ("Ingemar Stenmark", "dash", 0, 13, "center"), ("Lindsey Vonn", "slate", 0, 13, "right"), ("Mikaela Shiffrin", "navy", 10, 2, "left")):
        x, y = zip(*A[n]); an.line(a, x, y, k, last=True); ha and an.name(a, x[-1], y[-1], f"{n.split()[-1]} {y[-1]}", dx=dx, dy=dy, ha=ha, halo=True, color=an.INK if k == "navy" else an.TEXT)
    an.name(a, 18.2, 40, "Moser-Pröll 62", dx=0, dy=0, ha="left", color=an.TEXT); an.unit(a, "World Cup victories up to each age"); a.set_xlabel("age in years", labelpad=7); save(f, "genius")

@plot
def cancelled():  # g:wcwiki: races struck out in the calendars of the season pages, women and men, own count
    C = collections.defaultdict(lambda: [0, 0])
    for r in rows("speed_cancelled.csv"): C[int(r["season"])][0] += int(r["listed_slots_planned_proxy"]); C[int(r["season"])][1] += int(r["cancelled_slots"])
    Y = list(range(2007, 2027)); V = [C[y][1] / C[y][0] * 100 for y in Y]; f, a = an.figure(8.8, 3.3); a.set_xlim(2006.3, 2026.9); a.set_ylim(0, 34); an.columns(a, Y, V, ["mid" if y == 2020 else "navy" if y == 2026 else "plain" for y in Y], fmt="{:.0f}"); a.set_xticks(range(2008, 2027, 3)); a.set_yticks([]); an.mono_ticks(a)
    an.name(a, 2020, V[13], "pandemic", dy=23, ha="center", color=an.TEXT, size=9.4); an.unit(a, "Races struck from the calendar, % of all listed", dy=6); print("cancelled", sum(C[y][1] for y in Y), sum(C[y][0] for y in Y), sum(C[y][1] for y in Y[:10]) / sum(C[y][0] for y in Y[:10]), sum(C[y][1] for y in Y[10:]) / sum(C[y][0] for y in Y[10:])); save(f, "cancelled")

def check():
    N = nations(); T = collections.Counter(); 
    for y in N: T.update(N[y])
    print("wins", sum(T.values()), T.most_common(8)); 
    for y in (1967, 1968, 1987, 2000, 2004, 2024, 2025, 2026, 2027): s = sum(N[y].values()); print(y, s, [(k, v, round(v / s * 100)) for k, v in N[y].most_common(4)])
    G = 9.81; rho = lambda h: 1.225 * np.exp(-h / 8300) * 288 / 270 * .985
    for n, a, c, m, h, mu in (("tourist", 14, .6, 80, 1800, .05), ("racer", 16, .2, 105, 1700, .04), ("racer light", 16, .2, 80, 1700, .04), ("speed", 35, .1, 110, 2500, .03)):
        for q in ((a,) if n[0] != "r" else (a, 5)): f = np.sin(np.radians(q)) - mu * np.cos(np.radians(q)); print(n, q, "limit km/h", round(3.6 * np.sqrt(2 * m * G * f / rho(h) / c)))
if __name__ == "__main__":
    w = sys.argv[1:]
    if w == ["check"]: check()
    else:
        for n in w or PLOTS: PLOTS[n](); print(n)
