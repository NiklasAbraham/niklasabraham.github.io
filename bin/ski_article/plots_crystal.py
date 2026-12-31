#!/usr/bin/env python3
"""Plots of the part "crystal" of the skiing long read, anatomy chart style -> assets/ski-article/media/crystal_*.webp (SKI_PLOTS=<folder> for previews).
    python3 plots_crystal.py [name ...]     data: notes/data/crystal_growth.csv, crystal_snowpack.csv, wfjsnowprofiles19992014.zip; `ice` fetches the constants of Warren and Brandt (2008) once
The 43 drawings of the atlas (crystal_k_*.webp, crystal_atlas.webp) are ray-marched by the scripts in atlas/ (maps.mjs, atlas.py, pack.py)."""
import csv, datetime as dt, io, json, os, sys, urllib.request, zipfile
from pathlib import Path
import numpy as np
sys.path[:0] = [str(Path.home() / "code/FigKit")]
from figkit import anatomy as an
import matplotlib.pyplot as plt
from matplotlib.colors import LinearSegmentedColormap
H = Path(__file__).resolve().parent; D = H / "notes/data"; SITE = H.parents[1] / "assets/ski-article"; OUT = Path(os.environ.get("SKI_PLOTS", SITE / "media")); PLOTS = {}
def plot(f): PLOTS[f.__name__] = f; return f
def save(f, n, dpi=200): an.save(f, OUT / f"crystal_{n}.webp", dpi=dpi)
def series(name, f="crystal_snowpack.csv"): return [r for r in csv.DictReader(open(D / f, encoding="utf-8")) if r["series"] == name]
MONTH = ["Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"]
def e_ice(t): K = t + 273.15; return np.exp(9.550426 - 5723.265 / K + 3.53068 * np.log(K) - .00728332 * K)
def e_water(t): K = t + 273.15; return np.exp(54.842763 - 6763.22 / K - 4.21 * np.log(K) + .000367 * K + np.tanh(.0415 * (K - 218.8)) * (53.878 - 1331.22 / K - 9.44523 * np.log(K) + .014025 * K))
TUNNEL = [(-3.7, .089, .087), (-5.3, .092, .52), (-8.6, .128, .113), (-10.6, .184, .078), (-12.2, .34, .023), (-14.4, 1.36, .015), (-16.5, .55, .018), (-18.2, .29, .028), (-20.1, .19, .072), (-22, .12, .11)]  # Takahashi and others 1991, after 10 minutes: degrees, mm across, mm along
@plot
def growth():
    f, (a, b) = plt.subplots(2, 1, figsize=(9.2, 6.2), sharex=True, gridspec_kw=dict(height_ratios=[1, 1.45], hspace=.34)); t = np.linspace(-28, 0, 300); g = (e_water(t) - e_ice(t)) / (461.5 * (t + 273.15)) * 1000
    a.fill_between(t, 0, g, fc="#dbe1eb", ec="none"); an.line(a, t, g, "slate"); i = g.argmax(); an.dot(a, t[i], g[i], "navy"); an.num(a, t[i], g[i], f"{g[i]:.2f} g at −{-t[i]:.0f} °C", dy=11, ha="center"); a.set_ylim(0, .3); a.set_yticks([0, .1, .2]); an.unit(a, "Vapour over water beyond what ice can hold, grams per cubic metre")
    T, A, C = map(np.array, zip(*TUNNEL)); b.plot(T, A, color=an.NAVY, lw=1.9, marker="o", ms=7, mfc=an.NAVY, mec="#fff", mew=1.2); b.plot(T, C, color="#66728a", lw=1.7, marker="o", ms=7, mfc="#fff", mec="#66728a", mew=1.5); b.set_yscale("log"); b.set_ylim(.009, 2.6); b.set_yticks([.01, .1, 1], ["0.01", "0.1", "1"]); b.minorticks_off(); an.unit(b, "Size of a crystal after ten minutes in a cloud, millimetres")
    an.name(b, -17, .72, "across, from corner to corner", ha="left", color=an.NAVY, size=10.5); an.name(b, -18.7, .0205, "along the axis", ha="left", color="#4d586f", size=10.5); an.num(b, -14.4, 1.36, "1.36", dy=11, ha="center"); an.num(b, -5.3, .52, "0.52", dy=11, ha="center"); an.num(b, -14.4, .015, "0.015", dy=-13, ha="center")
    b.set_xlim(0, -28); b.set_xticks([0, -5, -10, -15, -20, -25], ["0 °C", "−5", "−10", "−15", "−20", "−25"])
    for q in (a, b): q.grid(axis="y", color="#e3e7ee", lw=.7); q.set_axisbelow(True); an.mono_ticks(q); [q.axvline(v, color="#c8cfdb", lw=.8, ls=(0, (2, 3)), zorder=0) for v in (-5.5, -14.8)]
    save(f, "growth")
@plot
def sizes():
    f, a = plt.subplots(figsize=(10.4, 4.3)); lo, hi = -10, .1; a.set_xlim(lo, hi); a.set_ylim(-2.15, 2.25); a.axis("off"); a.plot([lo, hi], [0, 0], color="#66728a", lw=1.2)
    for e, t in zip(range(-10, 1), ["0.1 nm", "1 nm", "10 nm", "100 nm", "1 µm", "10 µm", "100 µm", "1 mm", "1 cm", "10 cm", "1 m"]): a.plot([e, e], [-.07, .07], color="#66728a", lw=1); an.num(a, e, -.24, t, ha="center", size=9, color="#5d6880") if e % 1 == 0 else None
    S = [(2.76e-10, "two neighbours\nin the ice", "0.28 nm", 1, 1.0), (7.36e-10, "one cell of\nthe lattice", "0.74 nm", -1, .95), (1e-5, "cloud droplet", "about 0.01 mm", 1, .75), (1.5e-5, "thickness of a star,\n10 minutes old", "0.015 mm", -1, .95), (5e-4, "columns", "0.5 mm", 1, .75), (2.5e-3, "ordinary star", "2.5 mm", -1, .95), (3.6e-3, "clump of flakes,\nmean in Utah", "3.6 mm", 1, 1.45), (1e-2, "largest single\ncrystal on record", "10 mm", -1, 1.65), (4e-2, "largest clumps\nphotographed", "about 4 cm", 1, .75), (.38, "Montana 1887,\nnever verified", "38 cm", -1, .95)]
    for v, n, z, s, l in S:
        x = np.log10(v); base = 0 if s > 0 else -.42; y = s * l + (0 if s > 0 else -.12); hot = "single" in n; a.plot([x, x], [base, y - s * .06], color="#aab3c3", lw=.9); an.dot(a, x, 0, "navy" if hot else "slate", size=8); an.num(a, x, y, z, ha="center", va="bottom" if s > 0 else "top", dy=0, size=10.5, color=an.NAVY if hot else an.INK); an.name(a, x, y, n, ha="center", va="bottom" if s > 0 else "top", dy=14 if s > 0 else -14, size=9.6, color="#4d586f")
    save(f, "sizes")
@plot
def fall():
    """fits of Locatelli and Hobbs 1974, table 1, inside their measured sizes; single crystals in the tunnel, Takahashi 1991; snow gun drops are elsewhere in the post"""
    C = {}; [C.setdefault(r["condition"], {}).update({r["series"].split("_")[-1]: r}) for s in ("LH74_speed_coefficient", "LH74_speed_exponent") for r in series(s, "crystal_growth.csv")]
    f, a = plt.subplots(figsize=(9.2, 4.6)); print(list(C)[:20]); L = [(1.2, .65, .8, 3, "graupel, cone-shaped", "navy", 3.0), (.79, .27, 2, 12, "clumps of stars, thick with rime", "slate", 12), (.80, .16, 2, 10, "clumps of stars without rime", "slate", 10), (.62, .33, 1.8, 4, "single star with rime", "slate", 4)]
    for c, p, x0, x1, n, k, _ in L: x = np.linspace(x0, x1, 40); y = c * x ** p; an.line(a, x, y, k); q = -10 if "single" in n else 0; an.name(a, x1, y[-1], n, dx=8, dy=q, color=an.NAVY if k == "navy" else "#4d586f", size=10.2, va="center"); an.num(a, x1, y[-1], f"{y[-1]:.1f}", dx=8, dy=q - 13, size=9.6, va="center")
    x, y = [.76, 1.36, 2.8, 4.17], [None, .13, None, .30]; a.plot([1.36, 4.17], [.13, .30], color=an.PALE, lw=1.7); [an.dot(a, u, v, "slate") for u, v in ((1.36, .13), (4.17, .30))]; an.name(a, 4.17, .30, "single star without rime, in the tunnel", dx=11, color="#4d586f", size=10.2, va="center"); an.num(a, 4.17, .3, "0.3", dx=11, dy=-13, size=9.6, va="center")
    a.set_xlim(0, 17.5); a.set_ylim(0, 2.75); a.set_yticks([0, .5, 1, 1.5, 2, 2.5], ["0", "0.5", "1", "1.5", "2", "2.5"]); a.set_xticks([0, 2, 4, 6, 8, 10, 12], ["0", "2", "4", "6", "8", "10", "12 mm across"]); a.grid(axis="y", color="#e3e7ee", lw=.7); a.set_axisbelow(True); an.mono_ticks(a); an.unit(a, "Speed of fall, metres per second"); save(f, "fall")
@plot
def settle():
    """the same 100 kilograms of ice on one square metre, as a column of each density"""
    S = [("fresh", 68, "hours old", 0), ("settled", 250, "200 to 300", 0), ("wind slab", 375, "350 to 400", 0), ("piste", 600, "500 to 700", 0), ("firn", 615, "400 to 830", 1), ("glacier ice", 875, "830 to 917", 0), ("clear ice", 917, "", 0)]
    f, a = plt.subplots(figsize=(10.4, 4.9)); a.set_xlim(-.6, 6.62); a.set_ylim(-31, 168); a.axis("off"); rng = np.random.default_rng(4)
    for i, (n, d, r, hot) in enumerate(S):
        hh = 6800 / d * 100 / 68 * 1.0; hh = 100 * 100 / d; an.columns(a, [i], [hh], kind="navy" if hot else "plain", width=.62, depth=5); an.num(a, i, hh, f"{hh:.0f} cm", dy=15, ha="center", size=12, color=an.NAVY if hot else an.INK); an.name(a, i, -4, n, ha="center", va="top", size=10.4, color=an.INK); an.num(a, i, -21, f"{d} kg/m³", ha="center", va="top", size=9.3, color="#5d6880"); an.num(a, i, hh, f"{100 * (1 - d / 916.7):.0f} % air" if d < 910 else "no air", dy=31, ha="center", size=9.3, color="#5d6880")
    a.plot([-.5, 6.55], [0, 0], color=an.INK, lw=1); save(f, "settle")
@plot
def surface():
    """345 samples of Domine and others 2007 by group"""
    R = series("Domine_SSA_sample"); M = {r["x"]: float(r["y"]) for r in series("Domine_SSA_mean")}; print({k: round(v, 1) for k, v in M.items()}); G = [("fresh, starry or rimed", "F1"), ("still recognisable", "R1"), ("surface hoar", "S1"), ("aged, mostly rounded", "A1"), ("depth hoar", "A3"), ("crust of refrozen ice", "A5")]
    f, a = plt.subplots(figsize=(9.6, 4.2)); rng = np.random.default_rng(2)
    for i, (n, k) in enumerate(G):
        v = np.array([float(r["y"]) for r in R if r["condition"].split(" ")[0] == k or r["x"] == k]); y = len(G) - 1 - i; an.name(a, -4, y, n, ha="right", va="center", size=10.6); a.scatter(v, y + rng.uniform(-.2, .2, len(v)), s=17, fc="#aeb9cd", ec="#fff", lw=.5, zorder=3); m = M.get(k, v.mean()); a.plot([m, m], [y - .33, y + .33], color=an.NAVY, lw=2.6, zorder=4); an.num(a, max(v.max(), m), y, f"{m:.0f}", dx=14, va="center", size=12, color=an.NAVY); print(n, len(v), v.min(), v.max(), v.mean())
    a.set_xlim(0, 175); a.set_ylim(-.6, len(G) - .4); a.set_yticks([]); a.set_xticks([0, 50, 100, 150], ["0", "50", "100", "150 m² per kilogram"]); a.grid(axis="x", color="#e3e7ee", lw=.7); a.set_axisbelow(True); a.spines["left"].set_visible(False); an.mono_ticks(a); save(f, "surface")
def pits(y0):
    z = zipfile.ZipFile(D / "wfjsnowprofiles19992014.zip"); o = []
    for n in sorted(q for q in z.namelist() if q.endswith("TEMP.dat")):
        d = "".join(c for c in Path(n).name.split(".")[0] if c.isdigit()); d = dt.date(int(d[:4]), int(d[4:6]), int(d[6:]))
        if dt.date(y0, 9, 1) <= d < dt.date(y0 + 1, 8, 31): o.append((d, np.loadtxt(io.BytesIO(z.read(n)), comments=["#", "%"], ndmin=2)[:, :2]))
    return o
def depth(): return [(dt.date.fromisoformat(r["x"][:10]), float(r["y"])) for r in series("WFJ_HS")]
COLD = LinearSegmentedColormap.from_list("cold", ["#04204b", "#2c4a7e", "#6f8bb8", "#b3c2da", "#e8ecf3", "#f6e3d8"])
@plot
def winter(y0=2011):
    P = pits(y0); H_ = [(d, h) for d, h in depth() if dt.date(y0, 10, 1) <= d <= dt.date(y0 + 1, 7, 10)]; f, a = plt.subplots(figsize=(10.4, 4.7)); o = dt.date(y0, 10, 1); X = lambda d: (d - o).days
    for i, (d, q) in enumerate(P):
        q = q[np.argsort(q[:, 0])]; l = X(d) - ((X(d) - X(P[i - 1][0])) / 2 if i else 6); r = X(d) + ((X(P[i + 1][0]) - X(d)) / 2 if i < len(P) - 1 else 5); z = np.linspace(q[0, 0], q[-1, 0], 220); a.imshow(np.interp(z, q[:, 0], q[:, 1])[:, None], origin="lower", extent=(l + .35, r - .35, z[0], z[-1]), aspect="auto", cmap=COLD, vmin=-18, vmax=0, interpolation="nearest", zorder=2)
    a.plot([X(d) for d, h in H_], [h for d, h in H_], color=an.INK, lw=1.4, zorder=5); m = max(H_, key=lambda q: q[1]); an.num(a, X(m[0]), m[1], f"{m[1]:.0f} cm, {m[0].day} {m[0]:%B}", dy=11, ha="center", size=10.5); print(m, [(str(d), q[:, 1].min(), q[0, 1]) for d, q in P])
    a.set_xlim(-2, 284); a.set_ylim(0, 292); T = [dt.date(y0 + (k < 9), k, 1) for k in (10, 11, 12, 1, 2, 3, 4, 5, 6, 7)]; a.set_xticks([X(t) for t in T], [f"{t:%b}" for t in T]); a.set_yticks([0, 100, 200], ["0", "100", "200"]); an.mono_ticks(a); an.unit(a, "Height above the ground, centimetres")
    c = a.inset_axes([.76, 1.035, .23, .03]); c.imshow(np.linspace(-18, 0, 200)[None], aspect="auto", cmap=COLD, extent=(-18, 0, 0, 1)); c.set_yticks([]); c.set_xticks([-18, -9, 0], ["−18", "−9", "0 °C"]); c.xaxis.tick_top(); c.tick_params(length=0, pad=2, labelsize=9); an.mono_ticks(c, "x"); [s.set_visible(False) for s in c.spines.values()]; save(f, "winter")
@plot
def ninety():
    Q = {}; [Q.setdefault(d.year + (d.month >= 9), {}).update({(d - dt.date(d.year - (d.month < 9), 9, 1)).days: h}) for d, h in depth()]; Y = [y for y in sorted(Q) if y <= 2026]; Z = np.full((len(Y), 365), np.nan)
    for i, y in enumerate(Y):
        for k, h in Q[y].items():
            if k < 365: Z[i, k] = h
    print("missing days Oct to Jun", int(np.isnan(Z[:, 30:300]).sum()), Y[0], Y[-1]); C = LinearSegmentedColormap.from_list("s", ["#ffffff", "#dde3ec", "#a9b7cd", "#6480ad", "#2c4a7e", "#04204b"]); C.set_bad("#f3e7df")
    f, a = plt.subplots(figsize=(10.4, 7.2)); im = a.imshow(Z, aspect="auto", cmap=C, vmin=0, vmax=330, extent=(0, 365, Y[-1] + .5, Y[0] - .5), interpolation="nearest"); E = []
    for i, y in enumerate(Y):
        k = [j for j in range(212, 365) if Z[i, j] == 0]; E.append(k[0] if k else np.nan)
    E = np.array(E); a.plot(E + .5, Y, ls="none", marker="o", ms=2.6, mfc="#b8452c", mec="none", zorder=4); w = [(1937, 1966), (1967, 1996), (1997, 2026)]
    for u, v in w: s = np.nanmean([e for e, y in zip(E, Y) if u <= y <= v]); a.plot([s + .5] * 2, [u - .4, v + .4], color="#b8452c", lw=2); d = dt.date(2001, 9, 1) + dt.timedelta(days=float(s)); an.num(a, s + .5, (u + v) / 2, f"{d.day} {d:%B}", dx=30 if v < 2026 else 38, va="center", ha="left", size=11, color="#8f3320", halo=True); print(u, v, d, sum(~np.isnan([e for e, y in zip(E, Y) if u <= y <= v])))
    X = np.cumsum([0, 30, 31, 30, 31, 31, 28, 31, 30, 31, 30, 31]); a.set_xticks(X, MONTH, ha="left"); a.set_yticks(range(1940, 2027, 10)); an.mono_ticks(a); [s.set_visible(False) for s in a.spines.values()]; a.tick_params(length=0); top = max(((h, y, k) for y in Y for k, h in Q[y].items())); print("record", top); an.num(a, top[2], top[1], f"{top[0]:.0f} cm", dx=-8, ha="right", va="center", size=10, color="#fff")
    c = a.inset_axes([.70, 1.03, .29, .02]); c.imshow(np.linspace(0, 330, 200)[None], aspect="auto", cmap=C, extent=(0, 330, 0, 1)); c.set_yticks([]); c.set_xticks([0, 100, 200, 300], ["0", "1 m", "2 m", "3 m"]); c.xaxis.tick_top(); c.tick_params(length=0, pad=2, labelsize=9); an.mono_ticks(c, "x"); [s.set_visible(False) for s in c.spines.values()]; save(f, "ninety", 170)
def ice_k():
    p = Path.home() / ".cache/ski_article/crystal/opt/wb.dat"
    if not p.exists(): p.parent.mkdir(parents=True, exist_ok=True); urllib.request.urlretrieve("https://atmos.washington.edu/ice_optical_constants/IOP_2008_ASCIItable.dat", p)
    w, _, k = np.loadtxt(p).T; return lambda nm: 4 * np.pi * np.exp(np.interp(np.log(nm), np.log(w * 1000), np.log(k))) / (nm * 1e-9)  # absorption per metre of ice
SCATTER = 5.9  # own fit of the one free number to the 15 values read from Wiscombe and Warren 1980, figure 8a
def reflect(nm, r_um, mu=.5): return np.exp(-3 / 7 * (1 + 2 * mu) * SCATTER * np.sqrt(ice_k()(nm) * 2 * r_um * 1e-6))  # Kokhanovsky and Zege 2004
@plot
def light():
    f, (a, b) = plt.subplots(1, 2, figsize=(10.4, 4.5), gridspec_kw=dict(width_ratios=[1.75, 1], wspace=.3)); nm = np.linspace(350, 1180, 500); K = ice_k(); R = [q for q in series("albedo_radius") if float(q["x"]) < 1200]; err = []
    for q in R: v = reflect(float(q["x"]), float(q["condition"].split("r=")[1].split(" ")[0])); err.append(v - float(q["y"]))
    print("fit rms", np.sqrt(np.mean(np.square(err))), "max", max(map(abs, err)), {r: round(float(reflect(np.array([900.]), r)[0]), 2) for r in (50, 1000)}, "e-fold blue/red", [round(float(1 / K(x)), 2) for x in (450, 550, 650)])
    for w0, w1, c in zip(range(380, 700, 8), range(388, 708, 8), plt.cm.turbo(np.linspace(.08, .9, 40))): a.fill_between([w0, w1], -.075, -.03, fc=c, ec="none", alpha=.75, clip_on=False)
    for r, n, k in ((50, "fresh, 0.05 mm", "slate"), (200, "0.2 mm", "slate"), (1000, "old, 1 mm", "navy")):
        an.line(a, nm, reflect(nm, r), k); [an.dot(a, float(q["x"]), float(q["y"]), k, size=5.5) for q in R if f"r={r} " in q["condition"]]; y = float(reflect(np.array([1180.]), r)[0]); an.name(a, 1180, y, n, dx=8, va="center", size=10.2, color=an.NAVY if k == "navy" else "#4d586f", halo=True, zorder=9)
    a.set_xlim(350, 1420); a.set_ylim(-.08, 1.03); a.set_yticks([0, .25, .5, .75, 1], ["0", "25", "50", "75", "100 %"]); a.set_xticks([400, 700, 1000], ["400", "700", "1,000 nm"]); a.grid(axis="y", color="#e3e7ee", lw=.7); a.set_axisbelow(True); an.mono_ticks(a); an.unit(a, "Light sent back, by wavelength"); an.name(a, 540, .03, "visible", ha="center", size=9.8, color="#4d586f")
    # colour of the light that comes down through settled snow of 300 kg/m3, grains 0.3 mm in radius: flux falls as exp(-z sqrt(3 (1 - g) k_ext k_abs)), g = 0.86 for spheres of ice
    z = np.linspace(0, 1, 260); w = np.arange(400, 701, 5.); vol = 300 / 917; rr = 3e-4; ke = np.sqrt(3 * .14 * (3 * vol / (2 * rr)) * (1.27 * K(w) * vol)); g = lambda x, m, s1, s2: np.exp(-.5 * ((x - m) / np.where(x < m, s1, s2)) ** 2)
    cm = np.array([1.056 * g(w, 599.8, 37.9, 31) + .362 * g(w, 442, 16, 26.7) - .065 * g(w, 501.1, 20.4, 26.2), .821 * g(w, 568.8, 46.9, 40.5) + .286 * g(w, 530.9, 16.3, 31.1), 1.217 * g(w, 437, 11.8, 36) + .681 * g(w, 459, 26, 13.8)]); M = np.array([[3.2406, -1.5372, -.4986], [-.9689, 1.8758, .0415], [.0557, -.2040, 1.0570]]); wh = M @ cm.sum(1); im = []
    for q in z: c = M @ (cm * np.exp(-ke * q)).sum(1) / wh; c = c + max(0, -c.min()); c = np.clip(c / c.max(), 0, 1); im.append(np.where(c <= .0031308, 12.92 * c, 1.055 * c ** (1 / 2.4) - .055))
    print("flux e-fold cm at 450, 550, 650", [round(100 / float(np.interp(x, w, ke)), 1) for x in (450, 550, 650)], "left at 50 cm", [float(np.exp(-np.interp(x, w, ke) * .5)) for x in (450, 650)])
    b.imshow(np.array(im)[:, None, :], aspect="auto", extent=(0, 1, 100, 0)); b.set_xticks([]); b.set_yticks([0, 25, 50, 75, 100], ["0", "25", "50", "75", "100 cm"]); an.mono_ticks(b); an.unit(b, "Colour of the light inside, by depth"); [s.set_color("#aab4c5") for s in b.spines.values()]; [s.set_visible(True) for s in b.spines.values()]
    for d in (25, 50, 75): u = [np.exp(-np.interp(x, w, ke) * d / 100) for x in (450, 650)]; an.num(b, .5, d, f"blue {u[0] * 100:.0f} %, red {u[1] * 100:.{0 if u[1] > .01 else 1}f} %", ha="center", va="center", size=9.8, color=an.INK if d < 30 else "#ffffff")
    save(f, "light")
@plot
def warm():
    s = lambda d: np.where(d < 156, .023 + .234 * d / 1000, .138 - 1.01 * d / 1000 + 3.233 * (d / 1000) ** 2); c = lambda d: 2.5e-6 * d ** 2 - 1.23e-4 * d + .024
    S = [("mineral wool", .035), ("fresh snow, 100 kg/m³", float(s(100))), ("old snow, 300 kg/m³", float(s(300))), ("brick", .6), ("piste, 550 kg/m³", float(s(550))), ("ice", 2.2)]; print(S, float(c(100)), float(c(300)), float(c(550)))
    f, a = plt.subplots(figsize=(9.2, 4)); x = np.linspace(60, 590, 200); an.line(a, x, s(x), "navy"); an.line(a, x[x > 100], c(x[x > 100]), "dash")
    for y, n in ((.035, "mineral wool"), (.13, "pine wood"), (.6, "brick")): a.axhline(y, color="#c0c8d5", lw=1, ls=(0, (2, 2.5)), zorder=0); an.name(a, 62, y, n, dy=4, size=9.6, color="#7f8aa0", va="bottom")
    an.name(a, 470, float(s(470)), "probes in 488 samples", dx=12, dy=-13, ha="left", color=an.NAVY, size=10.4); an.name(a, 505, float(c(505)), "computed from scans", dx=-9, dy=9, ha="right", color="#4d586f", size=10.4)
    a.set_xlim(60, 700); a.set_ylim(0, .9); a.set_yticks([0, .2, .4, .6, .8]); a.set_xticks([100, 200, 300, 400, 500, 600], ["100", "200", "300", "400", "500", "600 kg/m³"]); a.grid(axis="y", color="#eef1f5", lw=.7); an.mono_ticks(a); an.unit(a, "Heat conducted, watts per metre and kelvin"); save(f, "warm")
if __name__ == "__main__":
    an.use(); OUT.mkdir(exist_ok=True, parents=True)
    for n in sys.argv[1:] or PLOTS: print("==", n); PLOTS[n]()
