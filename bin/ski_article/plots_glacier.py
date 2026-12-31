#!/usr/bin/env python3
"""Plots, maps and data of the part "glacier" of the skiing long read, anatomy chart style -> assets/ski-article/media/glacier_*.webp (SKI_PLOTS=<folder> for previews).
    python3 plots_glacier.py [name ...]     `prep` unpacks notes/data/geo into ~/.cache/ski_article/glacier and computes the profiles of Aletsch and Rhone; `data` writes assets/ski-article/glacier.json"""
import collections as C, csv, glob, io, json, math, os, pickle, struct, sys, urllib.request, zipfile, tarfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import numpy as np
sys.path[:0] = [str(Path.home() / "code/FigKit"), str(Path.home() / "code/ConceptsPlots/100_code/020_maps")]
H = Path(__file__).resolve().parent; D = H / "notes/data"; K = Path.home() / ".cache/ski_article/glacier"; SITE = H.parents[1] / "assets/ski-article"; OUT = Path(os.environ.get("SKI_PLOTS", SITE / "media")); PLOTS = {}
def rows(f): return list(csv.DictReader(open(D / f, encoding="utf-8")))
# ---- shapefiles without a library
def dbf(f):
    b = Path(f).read_bytes(); n, hl, rl = struct.unpack("<IHH", b[4:12]); F = []; p = 32; R = []
    while b[p] != 13: F.append((b[p:p + 11].split(b"\0")[0].decode(), b[p + 16])); p += 32
    for i in range(n):
        q = hl + i * rl + 1; r = {}
        for k, l in F: r[k] = b[q:q + l].decode("utf-8", "replace").strip(); q += l
        R.append(r)
    return R
def shp(f):
    b = Path(f).read_bytes(); p = 100; S = []
    while p < len(b):
        L = struct.unpack(">i", b[p + 4:p + 8])[0] * 2; q = p + 8; t = struct.unpack("<i", b[q:q + 4])[0]
        if t == 0: S.append([])
        elif t % 10 == 1: S.append([np.frombuffer(b[q + 4:q + 20], "<f8").reshape(1, 2)])
        else: m, n = struct.unpack("<ii", b[q + 36:q + 44]); pa = list(np.frombuffer(b[q + 44:q + 44 + 4 * m], "<i4")) + [n]; pts = np.frombuffer(b[q + 44 + 4 * m:q + 44 + 4 * m + 16 * n], "<f8").reshape(-1, 2); S.append([pts[pa[i]:pa[i + 1]] for i in range(m)])
        p += 8 + L
    return S
def layer(name, sub): f = K / sub / name; return list(zip(dbf(f"{f}.dbf"), shp(f"{f}.shp")))
sgi23 = lambda: layer("SGI_2023_glaciers", "inventory_sgi2023_r2026"); sgi50 = lambda: layer("SGI_1850", "inventory_sgi1850_r1992"); sgi73 = lambda: layer("SGI_1973", "inventory_sgi1973_r1976")
def lonlat(e, n):  # LV95 -> WGS84, approximation of swisstopo (about 1 m)
    y, x = (np.asarray(e) - 2.6e6) / 1e6, (np.asarray(n) - 1.2e6) / 1e6
    return (2.6779094 + 4.728982 * y + .791484 * y * x + .1306 * y * x ** 2 - .0436 * y ** 3) * 100 / 36, (16.9023892 + 3.238272 * x - .270978 * y ** 2 - .002528 * x ** 2 - .0447 * y ** 2 * x - .0140 * x ** 3) * 100 / 36
# ---- heights: Terrarium tiles, zoom 13 (about 13 m)
def dem(e0, n0, e1, n1, step, z=13):
    e, n = np.meshgrid(np.arange(e0, e1, step), np.arange(n1, n0, -step)); lo, la = lonlat(e, n); N = 2 ** z; px = (lo + 180) / 360 * N * 256; py = (1 - np.arcsinh(np.tan(np.radians(la))) / math.pi) / 2 * N * 256
    x0, x1, y0, y1 = int(px.min() // 256), int(px.max() // 256), int(py.min() // 256), int(py.max() // 256); T = K / f"t{z}"; T.mkdir(parents=True, exist_ok=True); big = np.zeros(((y1 - y0 + 1) * 256, (x1 - x0 + 1) * 256), np.float32)
    from PIL import Image
    def tile(q):
        f = T / f"{q[0]}_{q[1]}.png"
        if not f.exists(): f.write_bytes(urllib.request.urlopen(f"https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{q[0]}/{q[1]}.png", timeout=40).read())
        a = np.asarray(Image.open(f).convert("RGB")).astype(np.float32); return q, a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
    with ThreadPoolExecutor(6) as ex:
        for (x, y), a in ex.map(tile, [(x, y) for x in range(x0, x1 + 1) for y in range(y0, y1 + 1)]): big[(y - y0) * 256:(y - y0 + 1) * 256, (x - x0) * 256:(x - x0 + 1) * 256] = a
    from scipy.ndimage import map_coordinates
    return e, n, map_coordinates(big, [py - y0 * 256 - .5, px - x0 * 256 - .5], order=1, mode="nearest")
def gpr(sgi):  # measured points: x, y, thickness, bed
    P = []
    for f in glob.glob(str(K / "icethickness_2020_r2020" / f"{sgi}_*.txt")):
        for l in open(f, encoding="utf-8", errors="replace"):
            if l[0] == "#": continue
            v = l.split("\t") if "\t" in l else l.split()
            try: P.append([float(v[3]), float(v[4]), float(v[8]), float(v[7])])
            except (ValueError, IndexError): pass
    return np.array(P)
def inside(parts, e, n):  # regular grid, rows from north to south
    from PIL import Image, ImageDraw
    m = np.zeros(e.shape, bool); x0, y0, dx, dy = e[0, 0], n[0, 0], e[0, 1] - e[0, 0], n[0, 0] - n[1, 0]
    for r in parts:
        if len(r) < 3: continue
        im = Image.new("1", (e.shape[1], e.shape[0])); ImageDraw.Draw(im).polygon([((p[0] - x0) / dx, (y0 - p[1]) / dy) for p in r], fill=1); m ^= np.asarray(im)
    return m
def prep_one(sgi, box, step=40):
    from scipy.interpolate import griddata
    from scipy.ndimage import gaussian_filter, distance_transform_edt
    e, n, z = dem(*box, step); r23, s23 = next((r, s) for r, s in sgi23() if r["sgi-id"] == sgi); m23 = inside(s23, e, n); m50 = np.zeros(e.shape, bool); s50 = []
    for r, s in sgi50():
        if r["SGI"] == sgi: m50 |= inside(s, e, n); s50 += s
    P = gpr(sgi); q = np.floor(P[:, :2] / step); u, inv = np.unique(q, axis=0, return_inverse=True); inv = inv.ravel(); med = np.array([np.median(P[inv == i, 2]) for i in range(len(u))]) if len(u) < 4e4 else None
    # thickness between the measured points: H / sqrt(distance to the edge) interpolated, so that it falls to zero at the edge like a real cross-section
    d = distance_transform_edt(m23) * step; iy = np.clip(((box[3] - (u[:, 1] + .5) * step) / step).round().astype(int), 0, e.shape[0] - 1); ix = np.clip((((u[:, 0] + .5) * step - box[0]) / step).round().astype(int), 0, e.shape[1] - 1); ok = d[iy, ix] > 0; f = med[ok] / np.sqrt(d[iy, ix][ok])
    pts = np.c_[ix[ok], iy[ok]]; X, Y = np.meshgrid(np.arange(e.shape[1]), np.arange(e.shape[0])); F = griddata(pts, f, (X, Y), "linear"); G = griddata(pts, f, (X, Y), "nearest"); F = np.where(np.isnan(F), G, F); h = np.where(m23, gaussian_filter(F, 2) * np.sqrt(d), 0); far = distance_transform_edt(~np.isin(np.arange(e.size).reshape(e.shape), iy[ok] * e.shape[1] + ix[ok])) * step
    print(sgi, r23["name"], "points", len(P), "cells", ok.sum(), "max measured", P[:, 2].max(), "interpolated volume km3", (h.sum() * step ** 2 / 1e9).round(2), "area", m23.sum() * step ** 2 / 1e6)
    cl = max((s for r, s in layer("SGI_2023_centerlines", "inventory_sgi2023_r2026") if r["sgi-id"] == sgi), key=lambda s: len(s[0]))[0]
    pickle.dump(dict(e=e, n=n, z=z, m23=m23, m50=m50, s23=s23, s50=s50, h=h, far=far, cl=cl, P=P[::15], pts=np.c_[(u[ok] + .5) * step, med[ok]], step=step, box=box), open(K / f"{sgi}.pkl", "wb"))
def prep():
    for z in glob.glob(str(D / "geo/*.zip")):
        o = K / Path(z).stem
        if not o.exists(): o.mkdir(parents=True); zipfile.ZipFile(z).extractall(o)
    prep_one("B36-26", (2638000, 1137000, 2654500, 1158500)); prep_one("B43-03", (2668500, 1156000, 2679500, 1171500), 30)
def utm32(lon, lat):  # WGS84 -> UTM 32N
    a, f = 6378137.0, 1 / 298.257223563; e2 = f * (2 - f); ep = e2 / (1 - e2); p, l = np.radians(lat), np.radians(np.asarray(lon) - 9); N = a / np.sqrt(1 - e2 * np.sin(p) ** 2); T = np.tan(p) ** 2; c = ep * np.cos(p) ** 2; A = np.cos(p) * l
    M = a * ((1 - e2 / 4 - 3 * e2 ** 2 / 64) * p - (3 * e2 / 8 + 3 * e2 ** 2 / 32) * np.sin(2 * p) + 15 * e2 ** 2 / 256 * np.sin(4 * p))
    return 5e5 + .9996 * N * (A + (1 - T + c) * A ** 3 / 6 + (5 - 18 * T + T ** 2 + 72 * c) * A ** 5 / 120), .9996 * (M + N * np.tan(p) * (A ** 2 / 2 + (5 - T + 9 * c + 4 * c ** 2) * A ** 4 / 24))
def velocity():
    from PIL import Image; Image.MAX_IMAGE_PIXELS = None
    g = Image.open(D / "geo/ITS_LIVE_velocity_120m_RGI11A_0000_v02_v.tif"); t = g.tag_v2; a = np.array(g).astype(float); a[a < 0] = np.nan
    return a, t[33922][3], t[33922][4], t[33550][0], t[34737]
def profile(sgi, dx=200, extend=6000):
    """flowline of a glacier: distance, surface, thickness, bed, width by height (from the outline of 1850), measured velocity"""
    from scipy.ndimage import map_coordinates, gaussian_filter1d, gaussian_filter
    q = pickle.load(open(K / f"{sgi}.pkl", "rb")); st, box = q["step"], q["box"]; at = lambda A, p, o=1: map_coordinates(np.nan_to_num(A), [(box[3] - p[:, 1]) / st, (p[:, 0] - box[0]) / st], order=o, mode="nearest")
    cl = np.array(q["cl"]); z = at(q["z"], cl); cl = cl if z[0] > z[-1] else cl[::-1]
    # go on below the present end: steepest descent on the smoothed valley floor
    zs = gaussian_filter(q["z"], 3); p = cl[-1].copy(); ext = []; dirn = cl[-1] - cl[-8]; dirn = dirn / np.hypot(*dirn)
    for _ in range(int(extend / 40)):
        A = np.arctan2(dirn[1], dirn[0]) + np.linspace(-.9, .9, 25); c = p + 60 * np.c_[np.cos(A), np.sin(A)]; k = np.argmin(at(zs, c) + 6 * np.linspace(-1, 1, 25) ** 2); dirn = np.array([np.cos(A[k]), np.sin(A[k])]); p = p + 40 * dirn
        if not (box[0] + 200 < p[0] < box[2] - 200 and box[1] + 200 < p[1] < box[3] - 200): break
        ext.append(p.copy())
    line = np.vstack([cl, ext]); s = np.r_[0, np.cumsum(np.hypot(*np.diff(line, axis=0).T))]; S = np.arange(0, s[-1], dx); L = np.c_[np.interp(S, s, line[:, 0]), np.interp(S, s, line[:, 1])]
    zt = at(q["z"], L); h = at(q["h"], L); m = at(q["m23"].astype(float), L) > .5; h = np.where(m, h, 0); surf = np.minimum.accumulate(gaussian_filter1d(zt, 1.2)); bed = gaussian_filter1d(zt - h, 1.0); far = at(q["far"], L)
    m50 = q["m50"] | q["m23"]; Z = q["z"][m50]; sl = np.gradient(-gaussian_filter1d(surf, 3), dx); w = np.array([((Z > a - 50) & (Z <= a + 50)).sum() * st ** 2 / 100 for a in surf]) * np.maximum(sl, .008); w = np.clip(gaussian_filter1d(w, 2), 250, None)
    lo, la = lonlat(L[:, 0], L[:, 1]); a, x0, y0, px, _ = velocity(); X, Y = utm32(lo, la); i, j = ((y0 - Y) / px).astype(int), ((X - x0) / px).astype(int); v = np.array([np.nanmedian(a[ii - 1:ii + 2, jj - 1:jj + 2]) if 1 < ii < a.shape[0] - 2 and 1 < jj < a.shape[1] - 2 else np.nan for ii, jj in zip(i, j)]); e50 = S[at(q["m50"].astype(float), L) > .5].max()
    return dict(s=S, L=L, z=surf, h=h, bed=bed, w=w, v=np.where(m, v, np.nan), m=m, far=far, end23=s[len(cl) - 1], end50=e50, q=q)
PLOTS["prep"] = prep
FIT = dict(aletsch=dict(fd=.213, fs=2.219, ela=2788.3, per=74.2, grad=9.823, pre=2724.8), rhone=dict(fd=.106, fs=1.295, ela=2844.4, per=70, grad=7.328, pre=2739.4))  # found by a random search against measured thickness and front positions, see README
def budget(name="Grosser Aletschgletscher"):
    """GLAMOS release 2026: winter and summer balance per 100 m of height, in cm of water"""
    f = K / "massbalance_fixdate_elevationbins.csv"
    if not f.exists(): f.write_bytes(urllib.request.urlopen("https://doi.glamos.ch/data/massbalance/massbalance_fixdate_elevationbins.csv", timeout=60).read())
    Y = C.defaultdict(dict)
    for q in csv.reader(open(f, encoding="utf-8", errors="replace")):
        if q and q[0] == name: Y[int(q[4][:4])][int(q[9])] = (float(q[8]), float(q[5]) / 10, float(q[6]) / 10)
    z = sorted({h for v in Y.values() for h in v}); return dict(z=z, years={y: [[None if h not in v else round(v[h][k], 2 if k == 0 else None) for h in z] for k in range(3)] for y, v in sorted(Y.items())})
def tif(f):
    from PIL import Image; Image.MAX_IMAGE_PIXELS = None
    g = Image.open(f); t = g.tag_v2; return np.array(g).astype(float), t[33922][3], t[33922][4], t[33550][0]
def field(sgi="B36-26", step=160):
    """speed of the ice, east and north, in m a year on a grid of 160 m (ITS_LIVE, mean of all years), gaps filled from the neighbours"""
    from scipy.ndimage import gaussian_filter
    q = pickle.load(open(K / f"{sgi}.pkl", "rb")); x0, y0, x1, y1 = q["box"]; e, n = np.meshgrid(np.arange(x0 + step / 2, x1, step), np.arange(y1 - step / 2, y0, -step)); X, Y = utm32(*lonlat(e, n)); V = []
    for c in ("vx", "vy"):
        f = K / f"its_{c}.tif"
        if not f.exists(): f.write_bytes(urllib.request.urlopen(f"https://its-live-data.s3.amazonaws.com/velocity_mosaic/v2/static/cog/ITS_LIVE_velocity_120m_RGI11A_0000_v02_{c}.tif", timeout=300).read())
        a, ox, oy, px = tif(f); a[abs(a) > 2000] = np.nan; V.append(a[((oy - Y) / px).astype(int), ((X - ox) / px).astype(int)])
    m = inside(q["s23"], e, n); ok = m & ~np.isnan(V[0]); W = gaussian_filter(ok.astype(float), 1.1) + 1e-6; g = np.radians(-1.0)  # grid of UTM 32 is turned by about one degree against LV95 here
    U = [gaussian_filter(np.where(ok, v, 0), 1.1) / W for v in V]; ix = np.argwhere(m)
    return dict(box=[x0, y0, x1, y1], step=step, nx=e.shape[1], ny=e.shape[0], c=[[int(i * e.shape[1] + j), int(round(U[0][i, j])), int(round(U[1][i, j]))] for i, j in ix], out=[[[int(round(v)) for v in (p[0] - x0, y1 - p[1])] for p in r[::max(4, len(r) // 520)]] for r in q["s23"] if len(r) > 150])
def bernard():
    """May to September mean at the Great St Bernard, 2,472 m, homogenised (MeteoSwiss NBCN)"""
    f = K / "nbcn_gsb.csv"
    if not f.exists(): f.write_bytes(urllib.request.urlopen("https://data.geo.admin.ch/ch.meteoschweiz.ogd-nbcn/gsb/ogd-nbcn_gsb_m.csv", timeout=60).read())
    G = C.defaultdict(list)
    for q in csv.DictReader(open(f, encoding="latin-1"), delimiter=";"):
        d, m, y = q["reference_timestamp"][:10].split(".")
        if 5 <= int(m) <= 9 and q["ths200m0"]: G[int(y)].append(float(q["ths200m0"]))
    return [(y, float(np.mean(v))) for y, v in sorted(G.items()) if len(v) == 5]
def data():
    """profiles for the flow model, series for the moving figures"""
    J = {}; r = lambda a, k=0: [None if v != v else round(float(v), k) if k else int(round(float(v))) for v in a]
    for key, sgi, dx, name in (("aletsch", "B36-26", 200, "Great Aletsch"), ("rhone", "B43-03", 200, "Rhone")):
        p = profile(sgi, dx); n = np.searchsorted(p["s"], p["end50"] + 2600); w = np.maximum(p["w"], 500); J[key] = dict(name=name, dx=dx, bed=r(p["bed"][:n]), z=r(p["z"][:n]), h=r(p["h"][:n]), w=r(w[:n]), v=r(p["v"][:n]), end=int(p["end23"]), end50=int(p["end50"]))
        if key == "aletsch":  # the profile ends at the front of 1850: 3 km of gorge as a plain slope of 15 m per 200 m, so that a longer glacier does not hit the end of the grid
            g = J[key]; [g[k].extend([v] * 15) for k, v in (("h", 0), ("w", 500), ("v", 0))]; more = [g["bed"][-1] - 15 * i for i in range(1, 16)]; g["bed"] += more; g["z"] += more
    Q = bernard(); J["temp"] = [[y, round(v, 2)] for y, v in Q]
    G = C.defaultdict(list); [G[q["glacier"]].append((int(q["year"]), round(float(q["cumulative_m"])))) for q in rows("glacier_length.csv")]
    J["length"] = {k: G[k] for k in ("Grosser Aletschgletscher", "Rhonegletscher")}
    J["fit"] = FIT; J["budget"] = budget(); J["field"] = field()
    json.dump(J, open(SITE / "glacier.json", "w"), separators=(",", ":")); print((SITE / "glacier.json").stat().st_size)

# ---- drawings
from figkit import anatomy as an; an.use()
import matplotlib.pyplot as plt
from matplotlib.collections import PolyCollection, LineCollection
from matplotlib.path import Path as MP
from matplotlib.patches import PathPatch
def plot(f): PLOTS[f.__name__] = f; return f
def save(f, n, dpi=200): an.save(f, OUT / f"glacier_{n}.webp", dpi=dpi)
def shade(z, step, alt=42, az=315):
    gy, gx = np.gradient(z, step); gy = -gy; sl = np.arctan(1.3 * np.hypot(gx, gy)); as_ = np.arctan2(-gx, -gy); a = np.radians(alt); return np.clip(np.sin(a) * np.cos(sl) + np.cos(a) * np.sin(sl) * np.cos(np.radians(az) - as_), 0, 1)
def tint(v, lo, hi): u = np.clip(v, 0, 1)[..., None]; return np.array(lo) * (1 - u) + np.array(hi) * u
def relief(z, step): return tint(shade(z, step), (.62, .67, .76), (.985, .99, 1.0))
def outline(rings, x0=0, y0=0, k=1e-3):
    v = []; c = []
    for r in rings: v += [((p[0] - x0) * k, (p[1] - y0) * k) for p in r]; c += [MP.MOVETO] + [MP.LINETO] * (len(r) - 2) + [MP.CLOSEPOLY]
    return MP(v, c)
def scalebar(a, x, y, km, t): a.plot([x, x + km], [y, y], color=an.NAVY, lw=2, solid_capstyle="butt", zorder=9); an.num(a, x + km / 2, y, t, dy=9, ha="center", size=9.6, halo=True, zorder=9)
def cached(n, f):
    p = K / f"{n}.pkl"
    if not p.exists(): pickle.dump(f(), open(p, "wb"))
    return pickle.load(open(p, "rb"))
@plot
def base():
    """map under the rows of stones: relief, ice of 2023 white, outline of 1850"""
    from PIL import Image
    q = pickle.load(open(K / "B36-26.pkl", "rb")); x0, y0, x1, y1 = q["box"]; st = 20; e, n, z = cached("aletsch20", lambda: dem(x0, y0, x1, y1, st)); m = inside(q["s23"], e, n); m5 = inside(q["s50"], e, n); s = shade(z, st); rgb = tint(s, (.66, .70, .78), (.955, .965, .98)); ice = tint(s, (.70, .78, .88), (1, 1, 1)); bare = tint(s, (.56, .61, .70), (.86, .885, .92)); rgb[m5] = bare[m5]
    others = np.zeros(m.shape, bool)
    for r, g in sgi23():
        c = np.concatenate(g) if g else np.zeros((0, 2))
        if len(c) and c[:, 0].max() > x0 and c[:, 0].min() < x1 and c[:, 1].max() > y0 and c[:, 1].min() < y1: others |= inside(g, e, n)
    soft = tint(s, (.74, .79, .87), (.97, .98, 1)); rgb[others & ~m] = soft[others & ~m]; rgb[m] = ice[m]; from scipy.ndimage import binary_erosion; ed = m & ~binary_erosion(m, iterations=1); rgb[ed] = (.30, .38, .54)
    Image.fromarray((rgb * 255).astype(np.uint8)).save(OUT / "glacier_base.webp", quality=78, method=6); print(rgb.shape, (OUT / "glacier_base.webp").stat().st_size)
@plot
def rhone():
    """the end of the Rhone glacier about 1850, in 1973 and in 2023"""
    x0, y0, x1, y1 = 2668900, 1156300, 2674900, 1162500; st = 10; e, n, z = cached("rhonebox2", lambda: dem(x0, y0, x1, y1, st, 14)); f, a = plt.subplots(figsize=(9, 9.3)); f.subplots_adjust(0, 0, 1, 1); a.imshow(relief(z, st), extent=(0, (x1 - x0) / 1e3, 0, (y1 - y0) / 1e3), zorder=0, interpolation="bilinear"); W, T = (x1 - x0) / 1e3, (y1 - y0) / 1e3
    h = shade(z, st); S = [[s for r, s in g if B43(r)] for g in (sgi50(), sgi73(), sgi23())]; print([(len(q), sum(poly_area(s) for s in q)) for q in S]); F = np.ones(z.shape + (4,)); F[..., 3] = 0
    for q, lo, hi in ((S[0], (.45, .52, .65), (.74, .79, .87)), (S[1], (.62, .69, .81), (.88, .915, .955)), (S[2], (.80, .85, .92), (1, 1, 1))):
        m = np.zeros(z.shape, bool)
        for s in q: m |= inside(s, e, n)
        F[m, :3] = tint(h, lo, hi)[m]; F[m, 3] = 1
    a.imshow(F, extent=(0, W, 0, T), zorder=1, interpolation="bilinear")
    for q, c, lw, ls in ((S[0], an.NAVY, 1.3, (0, (5, 2.5))), (S[1], "#4d6189", 1.1, "-"), (S[2], an.NAVY, 2.0, "-")):
        for s in q: a.add_patch(PathPatch(outline(s, x0, y0), fc="none", ec=c, lw=lw, ls=ls, zorder=4))
    a.set_xlim(0, W); a.set_ylim(0, T); a.axis("off")
    for t, x, y, dx, dy, ha, c in (("2023", 3.93, 3.06, 60, -14, "left", an.NAVY), ("1973", 3.55, 2.64, 74, -34, "left", an.INK), ("about 1850", 2.75, 1.3, 70, -30, "left", an.INK)):
        a.annotate(t, (x, y), (dx, dy), textcoords="offset points", ha=ha, va="center", fontsize=17, weight="bold", color=c, zorder=9, arrowprops=dict(arrowstyle="-", color=c, lw=1, shrinkA=4, shrinkB=0), path_effects=HALO)
    scalebar(a, W - 1.25, .25, 1, "1 km"); save(f, "rhone", 120)
B43 = lambda r: r.get("sgi-id", r.get("SGI", "")) == "B43-03"
import matplotlib.patheffects as _pe
HALO = [_pe.withStroke(linewidth=3.2, foreground="white")]
def alps_pairs():
    """ice of about 1850 and of 2015 in cells of 10 km, UTM 32"""
    L = [(np.concatenate(s).mean(0), poly_area(s)) for r, s in cached("lia", lambda: layer(next((K / "LIA_glacier_outlines_Alps").rglob("*.shp")).stem, next((K / "LIA_glacier_outlines_Alps").rglob("*.shp")).parent.relative_to(K))) if s]
    return L
def poly_area(s): return abs(sum(.5 * np.sum(r[:-1, 0] * r[1:, 1] - r[1:, 0] * r[:-1, 1]) for r in s)) / 1e6
@plot
def alps():
    import geodata
    from maps import polys
    L = alps_pairs(); g = next((K / "c3s_gi_rgi11_s2_2015_v2").rglob("*.dbf")); R = [(float(r["LON"]), float(r["LAT"]), float(r["AREA_KM2"])) for r in dbf(g)]; A = np.array([(p[0], p[1], ar) for p, ar in L]); X, Y = utm32(np.array([r[0] for r in R]), np.array([r[1] for r in R])); B = np.c_[X, Y, [r[2] for r in R]]; print("1850", A[:, 2].sum(), len(A), "2015", B[:, 2].sum(), len(B))
    c = 12e3; H1, H2 = C.defaultdict(float), C.defaultdict(float); P = C.defaultdict(lambda: np.zeros(3))
    for M, H_ in ((A, H1), (B, H2)):
        for x, y, ar in M: k = (int(x // c), int(y // c)); H_[k] += ar
    for x, y, ar in A: P[int(x // c), int(y // c)] += (x * ar, y * ar, ar)
    f, a = plt.subplots(figsize=(13, 7.35)); xl, yl = (205e3, 925e3), (4895e3, 5300e3)
    st = 1500; ee, nn = np.meshgrid(np.arange(xl[0], xl[1], st), np.arange(yl[1], yl[0], -st))
    z = cached("alpsdem2", lambda: alpsdem(ee, nn)); a.imshow(tint(shade(z * 6, st), (.80, .835, .885), (1, 1, 1)), extent=(*xl, *yl), zorder=0, interpolation="bilinear")
    for p, gg in geodata.natural_earth("admin_0_boundary_lines_land", "10m"):
        for ln in (gg.geoms if hasattr(gg, "geoms") else [gg]): q = np.asarray(ln.coords); x, y = utm32(q[:, 0], q[:, 1]); a.plot(x, y, color="#8792a8", lw=.8, zorder=1, ls=(0, (5, 2)))
    k = 27.0
    for q in sorted(H1, key=lambda q: -H1[q]):
        x, y = P[q][:2] / P[q][2]; r = np.sqrt(H1[q] / np.pi) * 1e3 * 1.75; a.add_patch(plt.Circle((x, y), r, fc="#ffffff", ec=an.NAVY, lw=.8, zorder=3, alpha=.93)); a.add_patch(plt.Circle((x, y), np.sqrt(H2.get(q, 0) / np.pi) * 1e3 * 1.75, fc="#04204b", ec="none", zorder=4))
    for t, lo, la, ha, dx, dy in (("Mont Blanc", 6.86, 45.83, "right", -30, 16), ("Écrins", 6.36, 44.92, "right", -20, -16), ("Vanoise", 6.8, 45.4, "right", -44, 6), ("Monte Rosa, Matterhorn", 7.95, 45.85, "left", 6, -22), ("Bernese Alps with the Aletsch", 8.03, 46.53, "center", -20, 42), ("Bernina", 9.9, 46.38, "center", 0, -30), ("Ötztal", 10.8, 46.83, "center", -10, 34), ("Ortler", 10.75, 46.5, "left", 22, 2), ("Adamello", 10.53, 46.16, "center", 6, -22), ("Hohe Tauern", 12.6, 47.1, "center", 20, 30), ("Dachstein", 13.6, 47.48, "center", 0, 14), ("Triglav", 13.84, 46.38, "center", 0, -16)):
        x, y = utm32(np.array([lo]), np.array([la])); an.name(a, x[0], y[0], t, dx=dx, dy=dy, ha=ha, size=11.6, halo=True, zorder=8)
    tot = {(-1): 0}; lx, ly = 650e3, 4945e3
    for i, v in enumerate((10, 50, 200)): r = np.sqrt(v / np.pi) * 1e3 * 1.75; a.add_patch(plt.Circle((lx + i * 42e3 - (2 - i) * 6e3, ly), r, fc="#fff", ec=an.NAVY, lw=.9, zorder=6)); an.num(a, lx + i * 42e3 - (2 - i) * 6e3, ly - 17e3, f"{v}" + (" km²" if i == 2 else ""), ha="center", size=10, dy=-6, halo=True, zorder=7)
    an.name(a, lx - 24e3, ly + 27e3, "Ice in a cell 12 km wide: ring about 1850, filled 2015", size=11, halo=True, ha="left", zorder=7)
    a.set_xlim(*xl); a.set_ylim(*yl); a.axis("off"); save(f, "alps", 150)
def alpsdem(ee, nn, z=8):
    from PIL import Image; from scipy.ndimage import map_coordinates
    import warnings; lo, la = utm_inv(ee, nn); N = 2 ** z; px = (lo + 180) / 360 * N * 256; py = (1 - np.arcsinh(np.tan(np.radians(la))) / math.pi) / 2 * N * 256; x0, x1, y0, y1 = int(px.min() // 256), int(px.max() // 256), int(py.min() // 256), int(py.max() // 256); big = np.zeros(((y1 - y0 + 1) * 256, (x1 - x0 + 1) * 256))
    for x in range(x0, x1 + 1):
        for y in range(y0, y1 + 1): im = np.asarray(Image.open(io.BytesIO(urllib.request.urlopen(f"https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png", timeout=40).read())).convert("RGB")).astype(float); big[(y - y0) * 256:(y - y0 + 1) * 256, (x - x0) * 256:(x - x0 + 1) * 256] = im[..., 0] * 256 + im[..., 1] + im[..., 2] / 256 - 32768
    return map_coordinates(big, [py - y0 * 256 - .5, px - x0 * 256 - .5], order=1)
def utm_inv(x, y):  # by iteration on the forward formula
    lo = 9 + (x - 5e5) / 76e3; la = y / 111.2e3
    for _ in range(6): X, Y = utm32(lo, la); lo = lo + (x - X) / (111.32e3 * np.cos(np.radians(la))); la = la + (y - Y) / 111.2e3
    return lo, la
@plot
def aletsch():
    """thickness of the Great Aletsch as a map, and three cuts through it"""
    from matplotlib.colors import LinearSegmentedColormap; from scipy.ndimage import map_coordinates
    q = pickle.load(open(K / "B36-26.pkl", "rb")); x0, y0, x1, y1 = q["box"]; st = q["step"]; h, z, m = q["h"], q["z"], q["m23"]; W, T = (x1 - x0) / 1e3, (y1 - y0) / 1e3; fw = 12.8; fh = 8.7; f = plt.figure(figsize=(fw, fh)); mw = fh * W / T / fw; a = f.add_axes([0, 0, mw, 1]); ex = (0, W, 0, T); a.imshow(relief(z, st), extent=ex, interpolation="bilinear")
    cm = LinearSegmentedColormap.from_list("i", ["#f2f5fa", "#c3cfe0", "#8296bb", "#3a517f", "#04204b"]); a.imshow(np.ma.masked_where(~m, h), extent=ex, cmap=cm, vmin=0, vmax=820, interpolation="bilinear", zorder=2); a.add_patch(PathPatch(outline(q["s23"], x0, y0), fc="none", ec=an.NAVY, lw=.9, zorder=3))
    cl = np.asarray(q["cl"]); s = np.r_[0, np.cumsum(np.hypot(*np.diff(cl, axis=0).T))]; cl = cl if z[int((y1 - cl[0, 1]) / st), int((cl[0, 0] - x0) / st)] > z[int((y1 - cl[-1, 1]) / st), int((cl[-1, 0] - x0) / st)] else cl[::-1]; s = np.r_[0, np.cumsum(np.hypot(*np.diff(cl, axis=0).T))]
    P = lambda d: np.array([np.interp(d, s, cl[:, 0]), np.interp(d, s, cl[:, 1])]); smp = lambda F, p: map_coordinates(F, [(y1 - p[1]) / st - .5, (p[0] - x0) / st - .5], order=1)
    cuts = (("A", 10300, "Konkordia"), ("B", 14600, "above the bend"), ("C", 19800, "below the bend")); gy = .72
    for k, (nm, d, wd) in enumerate(cuts):
        c = P(d); t = P(d + 400) - P(d - 400); t /= np.hypot(*t); nrm = np.array([-t[1], t[0]]); u = np.arange(-3000, 3001, 20.); L = c[:, None] + nrm[:, None] * u; zz, hh, mm = smp(z, L), smp(h, L), smp(m.astype(float), L) > .5; i0 = len(u) // 2; l = i0
        while l > 0 and mm[l]: l -= 1
        r = i0
        while r < len(u) - 1 and mm[r]: r += 1
        o = slice(max(0, l - 30), min(len(u), r + 31)); uu = u[o] / 1e3; hh = np.where(mm, hh, 0); hh[:l + 1] = 0; hh[r:] = 0; hh = np.where((u > u[l]) & (u < u[r]), hh, 0); 
        a.plot(*((L[:, l] - [x0, y0]) / 1e3).reshape(2, 1), alpha=0); A_, B_ = (L[:, l] - [x0, y0]) / 1e3, (L[:, r] - [x0, y0]) / 1e3; a.plot([A_[0], B_[0]], [A_[1], B_[1]], color="white", lw=3.6, zorder=5, solid_capstyle="round"); a.plot([A_[0], B_[0]], [A_[1], B_[1]], color=an.NAVY, lw=1.8, zorder=6); e_ = B_ if B_[0] > A_[0] else A_; a.annotate(nm, e_, (13, 0), textcoords="offset points", fontsize=15, weight="bold", color=an.NAVY, va="center", ha="center", path_effects=HALO, zorder=9)
        if (B_[0] - A_[0]) < 0: uu = -uu[::-1]; zc, hc = zz[o][::-1], hh[o][::-1]
        else: zc, hc = zz[o], hh[o]
        b = f.add_axes([mw + .045, .69 - k * .325, 1 - mw - .055, .285]); bed = zc - hc; base_ = z_min = np.min(bed) - 160; b.fill_between(uu, bed, base_, color="#aab4c6", lw=0); b.fill_between(uu, bed, base_, facecolor="none", edgecolor="#ffffff", hatch="//", lw=0, alpha=.45); b.fill_between(uu, zc, bed, where=hc > 0, color="#c9d6e8", lw=0, interpolate=True); b.plot(uu, bed, color=an.NAVY, lw=1.6); b.plot(uu[hc > 0], zc[hc > 0], color=an.NAVY, lw=1.6)
        j = int(np.argmax(hc)); b.annotate("", (uu[j], bed[j]), (uu[j], zc[j]), arrowprops=dict(arrowstyle="<->", color=an.NAVY, lw=1.2, shrinkA=0, shrinkB=0)); b.text(uu[j], zc[j] + 60, f"{round(hc[j], -1):.0f} m", fontsize=15, weight="bold", color=an.NAVY, ha="center"); b.set_aspect("equal", adjustable="datalim"); 
        c0 = (uu[0] + uu[-1]) / 2; b.set_xlim(c0 - 1.75, c0 + 1.75); b.set_aspect("auto"); H_ = fh * .285 / (fw * (1 - mw - .055)) * 3500; b.set_ylim(base_, base_ + H_); b.axis("off"); b.text(0.0, 1.0, nm, transform=b.transAxes, fontsize=16, weight="bold", color=an.NAVY, va="top"); b.text(.06, .99, wd, transform=b.transAxes, fontsize=12.5, color=an.INK, va="top"); print(nm, hc.max(), zc[j], uu[hc > 0].min(), uu[hc > 0].max())
        if k == 2: b.plot([c0 + .7, c0 + 1.7], [base_ + 1180] * 2, color=an.NAVY, lw=2); b.text(c0 + 1.2, base_ + 1230, "1 km", ha="center", fontsize=11.5, color=an.INK)
    for i, v in enumerate((0, 200, 400, 600, 800)): a.add_patch(plt.Rectangle((.7 + i * 1.15, 1.35), 1.15, .42, fc=cm(v / 820), ec=an.NAVY, lw=.6, zorder=8)); a.text(.7 + i * 1.15, 1.17, f"{v}" + (" m thick" if v == 800 else ""), fontsize=11, ha="center" if v < 800 else "left", va="top", color=an.INK, path_effects=HALO, zorder=9)
    a.set_xlim(0, W); a.set_ylim(0, T); a.axis("off"); save(f, "aletsch", 120)
@plot
def lengths():
    """fronts of seven glaciers, metres behind (−) the largest extent since 1535"""
    L = C.defaultdict(list); [L[r["glacier"]].append((int(float(r["year"])), float(r["cumulative_m"]))) for r in rows("glacier_length_long.csv") if r["series"] == "S4"]
    f, axs = plt.subplots(4, 1, figsize=(8.6, 7.8), sharex=True, gridspec_kw=dict(hspace=.12)); f.subplots_adjust(.2, .06, .955, .965)
    for a, (k, nm) in zip(axs, (("U Grindelwald", "Lower Grindelwald"), ("Mer de Glace", "Mer de Glace"), ("Rhone", "Rhone"), ("Gr Aletsch", "Great Aletsch"))):
        v = np.array(sorted(L[k])); y = (v[:, 1] - v[:, 1].max()) / 1e3; a.axhline(0, color="#adb5c4", lw=.8); a.fill_between(v[:, 0], y, -3.4, color="#dfe6f0", lw=0); a.plot(v[:, 0], y, color=an.NAVY, lw=2); s = v[:, 0]; a.plot(s, y, "o", ms=2.6, mfc="white", mec=an.NAVY, mew=.7); a.set_ylim(-3.4, .35); a.set_xlim(1530, 2030); [a.spines[q].set_visible(False) for q in a.spines]; a.set_yticks([0, -1, -2, -3]); a.set_yticklabels(["0", "−1", "−2", "−3 km"], fontsize=10.5, color=an.INK); a.tick_params(length=0); a.text(-.255, .5, nm.replace(" ", "\n", 1), transform=a.transAxes, fontsize=13, weight="bold", color=an.NAVY, va="center")
        for t in range(1550, 2030, 50): a.axvline(t, color="white", lw=.8, zorder=2)
        i = int(np.argmax(v[:, 1])); a.annotate(f"{int(v[i, 0])}", (v[i, 0], y[i]), (0, 8), textcoords="offset points", ha="center", fontsize=11.5, weight="bold", color=an.NAVY, path_effects=HALO); a.annotate(f"{int(v[-1, 0])}", (v[-1, 0], y[-1]), (8, 0), textcoords="offset points", fontsize=11, color=an.INK, va="center"); print(k, v[i], v[-1], y[-1])
    axs[-1].set_xticks(range(1550, 2030, 50)); axs[-1].set_xticklabels(range(1550, 2030, 50), fontsize=11.5, color=an.INK); save(f, "lengths", 150)
@plot
def balance():
    """every year of the long series as a cell"""
    from matplotlib.colors import LinearSegmentedColormap, TwoSlopeNorm
    B = C.defaultdict(dict); [B[r["glacier"]].__setitem__(int(r["year"]), float(r["annual"])) for r in rows("glacier_balance.csv") if r["annual"]]
    G = [("Claridenfirn", "Clariden, CH"), ("Silvrettagletscher", "Silvretta, CH"), ("Grosser Aletschgletscher", "Great Aletsch, CH"), ("Sarennes", "Sarennes, FR"), ("Hintereisferner", "Hintereis, AT"), ("Griesgletscher", "Gries, CH"), ("Vernagtferner", "Vernagt, AT"), ("Stubacher Sonnblickkees", "Sonnblick, AT")]
    cm = LinearSegmentedColormap.from_list("b", [(0, "#5c1f0e"), (.25, "#b4552f"), (.42, "#e8b79f"), (.5, "#f6f4f3"), (.62, "#a9b8d2"), (1, "#04204b")]); nm = plt.matplotlib.colors.Normalize(-3.6, 3.6); f, a = plt.subplots(figsize=(13, 4.9)); f.subplots_adjust(.13, .13, .985, .93)
    for i, (k, t) in enumerate(G):
        y = -i
        for q in range(1915, 2027):
            v = B[k].get(q)
            if v is None: a.add_patch(plt.Rectangle((q, y - .43), 1, .86, fc="#f4f5f8", ec="white", lw=.4)); continue
            a.add_patch(plt.Rectangle((q, y - .43), 1, .86, fc=cm(nm(v)), ec="white", lw=.4))
        n10 = lambda a_, b_: np.mean([B[k][q] for q in range(a_, b_ + 1) if q in B[k]]); print(t, len(B[k]), "pos since 2003", sum(v > 0 for q, v in B[k].items() if q >= 2003), "2017-26", round(n10(2017, 2026), 2), "sum", round(sum(B[k].values()), 1), "last", B[k].get(2026))
    a.set_yticks([-i for i in range(len(G))]); a.set_yticklabels([t for _, t in G], fontsize=12.5, color=an.NAVY); a.set_xlim(1915, 2027); a.set_ylim(-len(G) + .4, .6); a.set_xticks([q + .5 for q in (1920, 1940, 1960, 1980, 2000, 2020)]); a.set_xticklabels([1920, 1940, 1960, 1980, 2000, 2020], fontsize=12, color=an.INK); a.tick_params(length=0); [a.spines[q].set_visible(False) for q in a.spines]
    b = f.add_axes([.60, .965, .385, .026]); b.imshow(np.linspace(-3.6, 2, 200)[None], aspect="auto", cmap=cm, norm=nm, extent=(-3.6, 2, 0, 1)); b.set_yticks([]); b.set_xticks([-3, -2, -1, 0, 1, 2]); b.set_xticklabels(["−3", "−2", "−1", "0", "+1", "+2 m of water"], fontsize=11, color=an.INK); b.tick_params(length=0, pad=2); [q.set_visible(False) for q in b.spines.values()]; b.xaxis.tick_bottom(); save(f, "balance", 150)
@plot
def world():
    """ice lost 2000-2023 by region, share and mass (GlaMBIE)"""
    R = [(r["region"].split(" ", 1)[1], float(r["loss_pct_approx"]), -float(r["gt_per_year"]), float(r["mass_2000_gt"])) for r in rows("glacier_regions.csv") if r["region"][:2].isdigit()]; R.sort(key=lambda r: -r[1]); print(R)
    f, axs = plt.subplots(1, 2, figsize=(9.4, 7.6), sharey=True, gridspec_kw=dict(wspace=.04, width_ratios=[1, .8])); an.hbars(axs[0], [(r[0], r[1], "navy" if "Central Europe" in r[0] else None) for r in R], fmt=lambda v: f"{v:.0f} %" if v >= 2 else f"{v:.1f} %", unit_text="Share of the ice of 2000 lost by 2023", xmax=50, size=11.5); an.hbars(axs[1], [(r[0], r[2], "navy" if "Central Europe" in r[0] else None) for r in R], fmt=lambda v: f"{v:.0f}" if v >= 10 else f"{v:.1f}", unit_text="Billion tonnes lost a year", xmax=80, size=11.5); save(f, "world", 150)
@plot
def left():
    """what is left of the ice of the Alps, and of the number of glaciers"""
    F = rows("glacier_future.csv"); Z = [(r["scenario"], float(r["remaining_pct"]), float(r["pm_pp"])) for r in F if r["study"] == "Zekollari 2019" and r["metric"] == "volume_km3" and r["horizon"] == "2100"]; V = [(float(r["warming_C"]), float(r["remaining_absolute"])) for r in F if r["study"].startswith("Van Tricht")]; print(Z, V)
    f, axs = plt.subplots(2, 1, figsize=(7.4, 6.6), gridspec_kw=dict(hspace=.34)); N = {"1988-2017 balance": "climate of 1988–2017", "RCP2.6": "strong cuts (RCP2.6)", "RCP4.5": "middle path (RCP4.5)", "RCP8.5": "no cuts (RCP8.5)"}; an.hbars(axs[0], [("ice of 2017", 100, "hatch" if "hatch" in an.KINDS else None)] + [(N[z[0]], z[1], "navy" if z[0] == "RCP2.6" else None) for z in Z], fmt=lambda v: f"{v:.0f} %", unit_text="Ice of the Alps left in 2100", xmax=122, size=11.5)
    an.hbars(axs[1], [("today", 3198, None)] + [(f"+{w:g} °C", n, "navy" if w == 1.5 else None) for w, n in V], fmt=lambda v: f"{v:,.0f}", unit_text="Number of glaciers left in central Europe in 2100", xmax=3900, size=11.5); save(f, "left", 150)
@plot
def firn():
    """measured density against depth, four places"""
    G = C.defaultdict(list); [G[r["series"]].append((float(r["x"]), float(r["y"]))) for r in rows("glacier_physics.csv") if r["series"].startswith("firn_")]; f, a = plt.subplots(figsize=(7.4, 6.4)); sub = "#66728a"
    S = np.array(sorted(G["firn_Summit"])); b = np.arange(0, 125, 3.); idx = np.digitize(S[:, 0], b); su = np.array([(np.mean(S[idx == i, 0]), np.median(S[idx == i, 1])) for i in np.unique(idx)]); D_ = np.array(sorted(G["firn_Dome_C"])); Kw = np.array(sorted(G["firn_Kesselwandferner_layer_mean"] + [(13, 800)])); a.axvspan(830, 917, color="#e8ecf3", lw=0); a.axvline(830, color=an.NAVY, lw=1.1, ls=(0, (4, 3)))
    a.plot(S[:, 1], S[:, 0], "o", ms=3, mfc="white", mec="#a3b0c8", mew=.7, zorder=2)
    for v, c, lw, m in ((su, "#8792a8", 2, None), (D_, sub, 2, "o"), (Kw, an.NAVY, 2.6, "o")): a.plot(v[:, 1], v[:, 0], color=c, lw=lw, marker=m, ms=5, mfc="white", mec=c, mew=1.4, zorder=4)
    for t, x, y, c, ha in (("Ötztal Alps,\n3,240 m: 8 years\nto 13 m", 742, 25, an.NAVY, "center"), ("Greenland,\nSummit", 735, 52, "#66728a", "right"), ("Antarctica,\nDome C", 612, 58, "#46526b", "right"), ("pores sealed:\nglacier ice", 873, 8, an.NAVY, "center")): a.text(x if t[0] != "G" else 800, y if t[0] != "G" else 40, t, fontsize=13, weight="bold", color=c, ha=ha if t[0] != "G" else "left", va="center", zorder=8, path_effects=HALO)
    a.set_ylim(135, 0); a.set_xlim(330, 925); a.xaxis.tick_top(); a.set_xticks(range(400, 901, 100)); a.set_xticklabels([f"{v}" + (" kg/m³" if v == 900 else "") for v in range(400, 901, 100)], fontsize=12); a.set_yticks(range(0, 121, 20)); a.set_yticklabels([f"{v}" + (" m deep" if v == 120 else "") for v in range(0, 121, 20)], fontsize=12); a.tick_params(length=0); a.grid(axis="y", color="#e3e8f0", lw=.8); [q.set_visible(False) for q in a.spines.values()]; print(su[-3:], Kw); save(f, "firn", 150)
@plot
def speeds():
    """speeds on one log scale, metres a year"""
    Y = 365.25; R = [("Rhone, stones at the edge", 4, 15, "1881"), ("Aletsch, at Aletschwald", 74, 86, "20th century"), ("Rhone, middle, red stones", 94, 123, "1874–1881"), ("Aletsch, below Konkordia", 195, 205, "20th century"), ("Brenva, Mont Blanc", 487, 487, "July 2016"), ("Géant icefall, Mont Blanc", 950, 950, "undated survey"), ("Jakobshavn, Greenland", 13300, 17100, "summers 2011 and 2012"), ("Variegated, Alaska, in its surge", 40 * Y, 60 * Y, "June 1983")]; f, a = plt.subplots(figsize=(8.4, 5.4)); f.subplots_adjust(.02, .1, .98, .98); n = len(R)
    a.set_xscale("log"); a.set_xlim(.006, 90000); a.set_ylim(-.7, n - .3)
    for t in (1, 10, 100, 1000, 10000): a.axvline(t, color="#dfe4ec", lw=.9, zorder=0)
    for i, (t, lo, hi, w) in enumerate(R):
        y = n - 1 - i; k = "#04204b" if "red stones" in t else "#8e9cb8"; a.plot([1, lo], [y, y], color="#cfd6e2", lw=1.2, zorder=1); a.plot([lo, hi], [y, y], color=k, lw=9, solid_capstyle="round", zorder=3); a.plot([lo, hi], [y, y], "o", ms=9, mfc=k, mec=k, mew=0, zorder=3); a.text(.8, y + .13, t, ha="right", va="center", fontsize=12.2, weight="bold" if "red stones" in t else "normal", color=an.NAVY); a.text(.8, y - .23, w, ha="right", va="center", fontsize=10.4, color="#5a667d"); d = lambda v: f"{v:,.0f}" if v < 1000 else f"{round(v, -2):,.0f}"; a.text(hi * 1.55, y, d(lo) if lo == hi else f"{d(lo)}–{d(hi)}", va="center", fontsize=11.8, color=an.INK, path_effects=HALO, zorder=5)
    a.set_yticks([]); a.set_xticks([1, 10, 100, 1000, 10000]); a.set_xticklabels(["1", "10", "100", "1,000", "10,000 m a year"], fontsize=11.5); a.minorticks_off(); a.tick_params(length=0); [q.set_visible(False) for q in a.spines.values()]; save(f, "speeds", 150)
PLOTS["data"] = data
if __name__ == "__main__":
    for n in sys.argv[1:] or [k for k in PLOTS if k not in ("prep", "data")]: PLOTS[n]()
