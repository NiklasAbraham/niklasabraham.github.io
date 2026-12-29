#!/usr/bin/env python3
"""Relief maps of the skiing long read, in the anatomy inks (figkit.anatomy), equal-area projection. -> assets/ski-article/media/map_<name>.webp   (SKI_PLOTS=<folder> writes a preview there)
    python3 maps.py [ranges areas alps]      relief: dem.py, ski areas: osm.py and osm_runs.py, borders: Natural Earth through the map kit"""
import json, os, sys
from pathlib import Path
import numpy as np
from scipy.ndimage import map_coordinates, gaussian_filter
H = Path(__file__).resolve().parent; OUT = Path(os.environ.get("SKI_PLOTS", H.parents[1] / "assets/ski-article/media"))
sys.path[:0] = [str(Path.home() / "code/FigKit"), str(Path.home() / "code/ConceptsPlots/100_code/020_maps")]
from figkit import anatomy as an
import geodata, matplotlib.pyplot as plt
from matplotlib.colors import LinearSegmentedColormap, to_rgb
R = 6371.0; C = Path.home() / ".cache/ski_article/dem"
class Laea:
    def __init__(s, lon, lat): s.l, s.p = np.radians(lon), np.radians(lat)
    def __call__(s, lon, lat):
        l, p = np.radians(np.asarray(lon, float)) - s.l, np.radians(np.asarray(lat, float)); k = np.sqrt(2 / (1 + np.sin(s.p) * np.sin(p) + np.cos(s.p) * np.cos(p) * np.cos(l)))
        return R * k * np.cos(p) * np.sin(l), R * k * (np.cos(s.p) * np.sin(p) - np.sin(s.p) * np.cos(p) * np.cos(l))
    def inv(s, x, y):
        r = np.hypot(x, y) + 1e-9; c = 2 * np.arcsin(r / 2 / R); return np.degrees(s.l + np.arctan2(x * np.sin(c), r * np.cos(s.p) * np.cos(c) - y * np.sin(s.p) * np.sin(c))), np.degrees(np.arcsin(np.cos(c) * np.sin(s.p) + y * np.sin(c) * np.cos(s.p) / r))
def polys(g): return [g] if g.geom_type == "Polygon" else [q for q in getattr(g, "geoms", []) if q.geom_type == "Polygon"]
def relief(ax, dem, P, box, px, exag=1.0, borders=True, deep=.62):
    """box in km around the centre of the projection; hillshade from the north-west in navy greys, sea flat"""
    x0, y0, x1, y1 = box; nx = px; ny = int(px * (y1 - y0) / (x1 - x0)); X, Y = np.meshgrid(np.linspace(x0, x1, nx), np.linspace(y1, y0, ny)); lon, lat = P.inv(X, Y)
    d = np.load(C / f"{dem}.npz"); z = d["z"]; mx = (lon + 180) / 360; my = (1 - np.arcsinh(np.tan(np.radians(lat))) / np.pi) / 2; h, w = z.shape
    Z = map_coordinates(z, [(my - d["y0"]) / (d["y1"] - d["y0"]) * h - .5, (mx - d["x0"]) / (d["x1"] - d["x0"]) * w - .5], order=1, mode="nearest"); cell = (x1 - x0) / nx * 1000; Zs = gaussian_filter(np.maximum(Z, 0), .7)
    gy, gx = np.gradient(Zs, cell); gy = -gy; gx, gy = gx * exag, gy * exag; n = 1 / np.sqrt(1 + gx ** 2 + gy ** 2); L = np.array([-.55, .55, .63]); L = L / np.linalg.norm(L); s = (-gx * L[0] - gy * L[1] + L[2]) * n; flat = L[2]
    dark = np.clip((flat - s) / flat, 0, 1) ** .85 * deep; tint = np.clip(Z / 3500, 0, 1) * .10; a = np.clip(dark + tint, 0, 1)[..., None]
    rgb = np.array(to_rgb("#ffffff")) * (1 - a) + np.array(to_rgb("#1c2b48")) * a
    from matplotlib.path import Path as MP
    land = np.zeros(Z.shape, bool); from PIL import Image, ImageDraw
    im = Image.new("1", (nx, ny)); dr = ImageDraw.Draw(im); px_ = lambda c: [((u - x0) / (x1 - x0) * nx, (y1 - v) / (y1 - y0) * ny) for u, v in zip(*P(c[:, 0], c[:, 1]))]
    B = []; w_, s_, e_, n_ = lon.min() - 3, lat.min() - 3, lon.max() + 3, lat.max() + 3
    from shapely.geometry import box as bx
    clip = bx(max(w_, -179), max(s_, -85), min(e_, 179), min(n_, 85))
    for p, g in geodata.natural_earth("admin_0_countries", "10m"):
        for q in polys(g):
            if not q.intersects(clip): continue
            for q2 in polys(q.intersection(clip)): c = np.asarray(q2.exterior.coords)[:, :2]; dr.polygon(px_(c), fill=1); B.append(P(c[:, 0], c[:, 1]))
    land = np.asarray(im); rgb[~land] = to_rgb("#eceff4"); ax.imshow(rgb, extent=(x0, x1, y0, y1), interpolation="bilinear", zorder=0)
    if borders: [ax.plot(u, v, color="#7f8aa0", lw=.55, zorder=1) for u, v in B]
    ax.set_xlim(x0, x1); ax.set_ylim(y0, y1); ax.set_aspect("equal"); ax.set_xticks([]); ax.set_yticks([]); [q.set_color("#cfd6e2") or q.set_visible(True) for q in ax.spines.values()]; return X, Y, lon, lat, Z, land
def scale(ax, km, x=.03, y=.035):
    (x0, x1), (y0, y1) = ax.get_xlim(), ax.get_ylim(); a, b = x0 + x * (x1 - x0), y0 + y * (y1 - y0); ax.plot([a, a + km], [b, b], color=an.INK, lw=1.6, solid_capstyle="butt"); an.num(ax, a + km / 2, b, f"{km} km", dy=8, ha="center", size=8.5, halo=True)
def areas(cc=None):
    A = {(a["name"], round(a["lon"], 1), round(a["lat"], 1)): a for a in json.load(open(H / "cache/areas.json")) if a["nlift"]}; return [a for a in A.values() if a["name"] not in PASS]
PASS = {"Dolomiti Superski", "Ski amadé", "Les Trois Vallées", "Les Portes du Soleil", "Paradiski", "Evasion Mont Blanc", "Espace Haute Maurienne Vanoise", "Espace Diamant", "Espace Lumière"}  # ticket alliances whose members are areas of their own

# name, lon, lat, orogeny, shift of the label in points
RANGES = [("Scandinavian Mountains", 13.5, 65.8, "c", 0, 0), ("Scottish\nHighlands", -4.6, 57.1, "c", -6, 0), ("Urals", 59.5, 62.5, "v", -4, 0), ("Black Forest\nand Vosges", 7.6, 48.2, "v", -34, 8), ("Harz", 10.6, 51.8, "v", -4, 12), ("Ore and Giant\nMountains", 14.6, 50.7, "v", 22, 6), ("Massif\nCentral", 2.9, 45.3, "v", -4, 0),
          ("ALPS", 10.0, 46.6, "a", 0, 0), ("Pyrenees", .5, 42.7, "a", 0, -10), ("Cantabrian\nMountains", -5.2, 43.1, "a", 0, -4), ("Sierra Nevada", -3.3, 37.1, "a", 0, -11), ("Apennines", 13.6, 42.3, "a", -8, -8), ("Carpathians", 24.8, 47.3, "a", 10, 6), ("Dinarides", 18.0, 43.6, "a", 8, 6), ("Balkan, Rila,\nRhodope", 24.4, 42.2, "a", 14, 0), ("Pindos", 21.4, 39.5, "a", -4, 0), ("Caucasus", 43.8, 42.9, "a", 0, 14), ("Iceland", -18.6, 64.9, "r", 0, 0), ("Etna", 15.0, 37.75, "r", 14, -6)]
def ranges():
    P = Laea(15, 52); fig, ax = plt.subplots(figsize=(11, 8.6)); relief(ax, "europe", P, (-2150, -1900, 2850, 2150), 2000, exag=9, deep=.75, borders=False)
    st = dict(c=dict(fc="#04204b", ec="#04204b", tc="white"), v=dict(fc="#d9dee7", ec="#7f8aa0", tc=an.INK), a=dict(fc="white", ec="#04204b", tc=an.INK), r=dict(fc="white", ec="#adb5c4", tc=an.TEXT))
    for t, lon, lat, k, dx, dy in RANGES:
        x, y = P(lon, lat); s = st[k]; ax.annotate(t, (x, y), (dx, dy), textcoords="offset points", ha="center", va="center", fontsize=9.4 if t != "ALPS" else 13, weight="bold", color=s["tc"], linespacing=1.1, bbox=dict(boxstyle="round,pad=.32,rounding_size=.35", fc=s["fc"], ec=s["ec"], lw=.9), zorder=6)
    scale(ax, 500, x=.215, y=.95); an.save(fig, OUT / "map_ranges.webp", dpi=170)
def _dots(ax, P, A, k, face, z=4, lw=.45):
    A = sorted(A, key=lambda a: -a["km"]); x, y = P([a["lon"] for a in A], [a["lat"] for a in A]); ax.scatter(x, y, s=[max(3.0, k * a["km"]) for a in A], c=[face(a) for a in A], edgecolors="white", linewidths=lw, zorder=z)
def areas_map():
    P = Laea(15, 52); A = areas(); fig, ax = plt.subplots(figsize=(11, 8.6)); relief(ax, "europe", P, (-2150, -1900, 2850, 2150), 2000, exag=6, deep=.42); _dots(ax, P, A, .55, lambda a: an.NAVY)
    for i, km in enumerate((10, 100, 400)): ax.scatter([-2020], [1420 - i * 120], s=max(3, .55 * km), c=an.NAVY, edgecolors="white", linewidths=.4, zorder=6); an.num(ax, -1920, 1420 - i * 120, f"{km} km of piste", size=8.8, halo=True)
    an.save(fig, OUT / "map_areas.webp", dpi=170)
TOWNS = [("Geneva", 6.14, 46.2, -5, 0, "right"), ("Milan", 9.19, 45.46, 6, 0, "left"), ("Munich", 11.58, 48.14, 6, 0, "left"), ("Innsbruck", 11.4, 47.27, 6, 8, "left"), ("Turin", 7.68, 45.07, 6, 0, "left"), ("Zürich", 8.54, 47.37, 0, 8, "center"), ("Vienna", 16.37, 48.2, -6, 0, "right"), ("Salzburg", 13.05, 47.8, 6, 4, "left"), ("Grenoble", 5.72, 45.19, -6, 0, "right"), ("Ljubljana", 14.5, 46.05, 6, 0, "left")]
def alps_map():
    P = Laea(10.6, 46.0); B = (-440, -265, 460, 285); fig, ax = plt.subplots(figsize=(13, 7.95)); relief(ax, "alps", P, B, 2600, exag=1.5, deep=.55)
    Q = json.load(open(H / "cache/area_heights.json")); by = {}
    for q in Q.values(): by.setdefault((q["name"], q["cc"]), q)
    A = [dict(a, mid=by[(a["name"], a["cc"])]["q50"]) for a in areas() if (a["name"], a["cc"]) in by and a["km"] >= 1]
    cm = LinearSegmentedColormap.from_list("h", ["#ffffff", "#c5ccd8", "#7f8aa0", "#04204b"]); f = lambda a: cm(np.clip((a["mid"] - 900) / 1400, 0, 1))
    A = sorted(A, key=lambda a: -a["km"]); x, y = P([a["lon"] for a in A], [a["lat"] for a in A]); ax.scatter(x, y, s=[max(9, 1.15 * a["km"]) for a in A], c=[f(a) for a in A], edgecolors="#04204b", linewidths=.55, zorder=4)
    for t, lo, la, dx, dy, ha in TOWNS: u, v = P(lo, la); ax.plot(u, v, "s", ms=3.4, mfc=an.TEXT, mec="white", mew=.5, zorder=5); an.name(ax, u, v, t, dx=dx, dy=dy, ha=ha, size=9, color=an.TEXT, weight=500, halo=True)
    ax.add_patch(plt.Rectangle((212, -256), 238, 128, fc="white", ec="#cfd6e2", lw=.8, zorder=5.5))
    for i, (z, t) in enumerate(((900, "900 m or lower"), (1400, "1,400 m"), (1900, "1,900 m"), (2300, "2,300 m or higher"))): ax.scatter([229], [-169 - i * 24], s=80, c=[cm((z - 900) / 1400)], edgecolors="#04204b", linewidths=.55, zorder=6); an.num(ax, 244, -169 - i * 24, t, size=9, halo=True)
    an.name(ax, 222, -143, "Middle height of the pistes", size=9.4, halo=True); scale(ax, 100, x=.3); an.save(fig, OUT / "map_alps.webp", dpi=170); print(len(A), "areas")
if __name__ == "__main__":
    an.use()
    for w in sys.argv[1:] or ["ranges", "areas", "alps"]: dict(ranges=ranges, areas=areas_map, alps=alps_map)[w]()
