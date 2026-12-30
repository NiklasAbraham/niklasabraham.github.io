#!/usr/bin/env python3
"""Thumbnails of the blog index: one 1200x800 WebP per post -> assets/blog-thumbs/<slug>.webp.
Art, not charts: no text, drawn from the same data files the posts use.

    python3 bin/thumbs/build.py [name ...]     (only the named thumbnails, e.g. paperify)
"""
import json, pathlib, re, sys
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Polygon, Rectangle
from matplotlib.colors import LinearSegmentedColormap
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parents[2]
A = ROOT / "assets"
OUT = A / "blog-thumbs"
OUT.mkdir(exist_ok=True)
W, H = 1200, 800
INK, BLUE, TEAL, RUST, BG = "#04204b", "#0b4fc0", "#138374", "#b4552f", "#f4f6fb"


def canvas(bg=BG):
    fig = plt.figure(figsize=(W / 100, H / 100), dpi=100)
    ax = fig.add_axes([0, 0, 1, 1]); ax.set_xlim(0, W); ax.set_ylim(H, 0); ax.axis("off")
    fig.patch.set_facecolor(bg); ax.add_patch(Rectangle((0, 0), W, H, color=bg))
    return fig, ax


def save(fig, slug):
    p = OUT / f"{slug}.png"
    fig.savefig(p, dpi=100, facecolor=fig.get_facecolor()); plt.close(fig)
    Image.open(p).convert("RGB").save(OUT / f"{slug}.webp", quality=84, method=6); p.unlink()


def energy():
    src = Image.open(A / "energy-article/media/price_heatmap.webp").convert("RGB")
    im = Image.new("RGB", (800, 600))  # the 2022 and 2025 panels side by side, without axes
    im.paste(src.crop((610, 68, 1010, 668)), (0, 0)); im.paste(src.crop((1104, 68, 1504, 668)), (400, 0))
    im = im.resize((W, 900), Image.LANCZOS).crop((0, 100, W, 100 + H))
    im.save(OUT / "energy.webp", quality=84, method=6)


def food():
    wd = json.load(open(A / "food-article/world.json")); F = json.load(open(A / "food-article/food.json"))
    prod = F["prod"]["wheat"]; tot = sum(v[0] for v in prod.values())
    ramp = ["#FBEEE7", "#F3CDB9", "#E5A07F", "#D07548", "#B4552F", "#7E3416"]
    cuts = [0.002, 0.01, 0.03, 0.08, 0.15]
    fig, ax = canvas("#fbf7f2")
    sc = 1240 / wd["w"]; ox, oy = (W - wd["w"] * sc) / 2, (H - wd["h"] * sc) / 2 + 6
    tr = lambda pts: np.array(pts) * sc + [ox, oy]
    nums = lambda d: [[tuple(map(float, m)) for m in re.findall(r"(-?[\d.]+),(-?[\d.]+)", r)] for r in d.split("Z") if r]
    ax.add_patch(Polygon(tr(nums(wd["o"])[0]), closed=True, fc="#efe6dc", ec="none"))
    for code, c in wd["c"].items():
        v = prod.get(code, [0])[0] / tot
        col = ramp[sum(v >= x for x in cuts)] if v > 0 else "#ffffff"
        for ring in nums(c["d"]):
            if len(ring) > 2: ax.add_patch(Polygon(tr(ring), closed=True, fc=col, ec="#c9b8a6", lw=0.35))
    save(fig, "food")


def budget():
    b = json.load(open(A / "budget-article/budget.json"))
    cols = [BLUE, TEAL, "#7aa7e6", RUST, "#e0a43c", "#8a6fc4", "#b8c4d9", "#04204b", "#9aa5b8", "#d6a0a0"]
    names = ["United States", "Germany", "France", "Finland", "Japan", "Brazil", "United Kingdom", "Sweden", "Italy", "Poland", "Chile", "Mexico", "Spain", "Denmark"]
    rows = []
    for k, c in b["countries"].items():
        if c["name"] in names and c.get("cofog"):
            y = max(c["cofog"]); d = c["cofog"][y]
            sh = [sum(d.get(f, 0) for f in g["fn"]) for g in b["groups"]]
            if sum(sh) > 0: rows.append((names.index(c["name"]), sh))
    rows.sort(); fig, ax = canvas(); n = len(rows); h = (H - 120) / n
    for i, (_, sh) in enumerate(rows):
        s = sum(sh); x = 90
        for j, v in enumerate(sh):
            w = (W - 180) * v / s
            ax.add_patch(Rectangle((x, 60 + i * h), w - 3, h - 8, fc=cols[j % len(cols)], ec="none")); x += w
    save(fig, "budget")


def ai():
    a = json.load(open(A / "ai-article/ai.json")); g = a["capex"]["guidance"]
    cols = {"Amazon": RUST, "Alphabet": BLUE, "Microsoft": TEAL, "Meta": "#8a6fc4"}
    fig, ax = canvas(INK); top = 250.0
    gw = (W - 200) / 4
    for i, co in enumerate(a["capex"]["companies"]):
        for j, m in enumerate(["Jan", "Apr", "Jul"]):
            lo, hi = g[co][m]; v = (lo + hi) / 2; hh = (H - 160) * v / top; x = 100 + i * gw + j * gw * 0.3
            ax.add_patch(Rectangle((x, H - 80 - hh), gw * 0.26, hh, fc=cols[co], alpha=0.45 + 0.27 * j, ec="none"))
    ax.plot([80, W - 80], [H - 78, H - 78], color="#6f86b3", lw=2)
    save(fig, "ai-money")


def oil():
    """The year's crude flows at sea on a pale world map: lanes as warm ribbons, width by million barrels a day, rings at
    the chokepoints by the oil through them; same lanes, flows and Equal Earth projection as the post's flow map."""
    g = json.load(open(A / "oil-article/geo.json"))["world"]; cu = json.load(open(A / "oil-article/oil.json"))["curated"]
    A1, A2, A3, A4, D = 1.340264, -0.081106, 0.000893, 0.003796, np.pi / 180
    def P(lon, lat):
        l = (lon - g["lon0"] + 180) % 360 - 180
        th = np.arcsin(np.sqrt(3) / 2 * np.sin(lat * D)); t2 = th * th; t6 = t2 ** 3
        x = 2 * np.sqrt(3) * l * D * np.cos(th) / (3 * (A1 + 3 * A2 * t2 + t6 * (7 * A3 + 9 * A4 * t2)))
        return g["cx"] + g["s"] * x, g["cy"] - g["s"] * th * (A1 + A2 * t2 + t6 * (A3 + A4 * t2))
    # crop: the Atlantic to Japan, scaled to the card
    x0, y0, x1, y1 = 170, 95, 930, 402
    sc = W / (x1 - x0); oy = (H - (y1 - y0) * sc) / 2
    T = lambda x, y: ((x - x0) * sc, (y - y0) * sc + oy)
    nums = lambda d: [[tuple(map(float, m)) for m in re.findall(r"(-?[\d.]+),(-?[\d.]+)", r)] for r in d.split("Z") if r]
    fig, ax = canvas("#f4f6fb")
    for c in g["c"].values():
        for ring in nums(c["d"]):
            if len(ring) > 2 and np.ptp([q[0] for q in ring]) < 400:  # skip rings cut by the antimeridian
                ax.add_patch(Polygon([T(*q) for q in ring], closed=True, fc="#ffffff", ec="#cdd5e2", lw=0.5))
    def chaikin(xy, n=4):  # round the schematic lanes
        for _ in range(n):
            q = 0.75 * xy[:-1] + 0.25 * xy[1:]; r = 0.25 * xy[:-1] + 0.75 * xy[1:]
            xy = np.vstack([xy[:1], np.column_stack([q, r]).reshape(-1, 2), xy[-1:]])
        return xy
    col = {"crude": RUST, "wti": "#d98a52", "urals": "#8e4fb3"}
    load = {}
    for f in cu["flows"]:
        for k in f["lanes"]: load.setdefault(k, {}); load[k][f["c"]] = load[k].get(f["c"], 0) + f["mbd"]
    for k, pts in cu["lanes"].items():
        if k not in load: continue
        lon = np.concatenate([np.linspace(a[0], b[0], 12) for a, b in zip(pts, pts[1:])])
        lat = np.concatenate([np.linspace(a[1], b[1], 12) for a, b in zip(pts, pts[1:])])
        xy = chaikin(np.array([T(*P(a, b)) for a, b in zip(lon, lat)])[::6])
        for c, v in sorted(load[k].items(), key=lambda kv: -kv[1]):
            ax.plot(xy[:, 0], xy[:, 1], color=col.get(c, RUST), lw=1.2 + 1.35 * v, alpha=0.82, solid_capstyle="round", solid_joinstyle="round")
    for ch in cu["chokepoints"]:
        x, y = T(*P(ch["lon"], ch["lat"])); r = 7 + 4.2 * np.sqrt(ch["mbd"])
        hot = ch["k"] == "hormuz"
        ax.add_patch(plt.Circle((x, y), r, fc="none", ec=INK, lw=2.6 if hot else 1.4, zorder=6))
        if hot: ax.add_patch(plt.Circle((x, y), r * 1.55, fc="none", ec=INK, lw=0.9, ls=(0, (3, 3)), zorder=6))
    save(fig, "oil-market")

def paperify():
    """A web page on the left, a typeset PDF page on the right, a small blue chip between them (the one model):
    the article's bars are re-set into two columns. No text, site palette."""
    from matplotlib.patches import FancyBboxPatch
    fig, ax = canvas("#f4f6fb")
    box = lambda x, y, w, h, fc, ec="none", r=10, lw=1.4, z=2: ax.add_patch(FancyBboxPatch((x, y), w, h, boxstyle=f"round,pad=0,rounding_size={r}", fc=fc, ec=ec, lw=lw, zorder=z))
    # the web page, in a browser window
    box(70, 130, 440, 540, "#ffffff", "#cdd5e2", r=16, lw=2)
    for i, c in enumerate(("#d9dee9", "#d9dee9", "#d9dee9")): ax.add_patch(plt.Circle((104 + i * 26, 168), 8, fc=c, zorder=3))
    box(100, 200, 380, 36, "#f1f3f8", r=18)
    box(100, 262, 300, 26, INK, r=6)                                  # headline
    for k, w in enumerate((380, 370, 380, 300)): box(100, 312 + k * 22, w, 9, "#cdd5e2", r=4)
    box(100, 418, 380, 118, "#e8eefb", "#9fb7e6", r=8)                # a figure
    ax.add_patch(plt.Circle((440, 440), 8, fc=TEAL, zorder=4)); ax.plot([112, 190, 250, 330, 410], [520, 480, 500, 456, 470], color=BLUE, lw=3, zorder=4)
    for k, w in enumerate((380, 340, 380, 360, 220)): box(100, 560 + k * 20, w, 9, "#cdd5e2", r=4)
    # the arrow, and the model as a chip on it
    for k in range(3): ax.add_patch(Polygon([(540 + k * 34, 372), (568 + k * 34, 400), (540 + k * 34, 428), (550 + k * 34, 400)], closed=True, fc=INK, alpha=0.25 + 0.25 * k, zorder=3))
    box(660, 370, 84, 60, BLUE, r=14, z=5)
    for k in range(3): box(676 + k * 20, 388 + (k % 2) * 8, 12, 22 - (k % 2) * 8, "#ffffff", r=3, z=6)
    # the PDF page: title between rules, two columns, a figure with its caption
    ax.add_patch(Rectangle((772, 142), 360, 520, fc="#dfe5f1", zorder=1)); box(762, 132, 360, 520, "#ffffff", "#cdd5e2", r=4, lw=2)
    ax.plot([792, 1092], [176, 176], color=INK, lw=3, zorder=3); box(842, 192, 200, 22, INK, r=5); ax.plot([792, 1092], [236, 236], color=INK, lw=1.2, zorder=3)
    for col, x0 in enumerate((792, 948)):
        for k in range(12): box(x0, 262 + k * 17, 144 - (46 if (k == 11) else 0), 7, "#cdd5e2", r=3)
    box(792, 482, 144, 84, "#e8eefb", "#9fb7e6", r=6); ax.plot([802, 840, 870, 900, 926], [550, 518, 534, 506, 514], color=BLUE, lw=2.4, zorder=4)
    for k, w in enumerate((140, 96)): box(792, 576 + k * 14, w, 6, BLUE if k == 0 else "#cdd5e2", r=3)
    for k in range(6): box(948, 482 + k * 17, 144 - (46 if k == 5 else 0), 7, "#cdd5e2", r=3)
    save(fig, "paperify")


def mafia():
    """Cartels and mafias: a pale world, the home bases of the atlas as dots, the main cocaine and heroin routes as arcs."""
    A_ = json.load(open(A / "mafia-article/atlas.json")); fig, ax = canvas("#f3f5f9")
    x0, y0, w = 150, 40, 610; sc = W / w; tr = lambda p: (np.array(p) - [x0, y0]) * sc
    for name, d in A_["land"].values():
        for r in d.replace("z", "Z").split("Z"):
            p = [tuple(map(float, m)) for m in re.findall(r"(-?[\d.]+)[ ,]+(-?[\d.]+)", r)]
            if len(p) > 2: ax.add_patch(Polygon(tr(p), closed=True, fc="#d3dae6", ec="#f3f5f9", lw=0.6))
    def arc(a, b, bend, c, lw):
        a, b = tr(a), tr(b); m = (a + b) / 2 + np.array([(b - a)[1], -(b - a)[0]]) * bend; t = np.linspace(0, 1, 80)[:, None]
        q = (1 - t) ** 2 * a + 2 * t * (1 - t) * m + t ** 2 * b; ax.plot(q[:, 0], q[:, 1], color=c, lw=lw, alpha=0.9, solid_capstyle="round", zorder=3)
    at = lambda n: next([o["x"], o["y"]] for o in A_["orgs"] if n in o["name"])
    nl, es, mx, co, ec, br, tr_, it = at("Marengo"), at("Bouyakh"), at("Nueva Gen"), at("Clan del Golfo"), at("Los Choneros"), at("Primeiro"), at("Daltonlar"), at("Piromalli")
    for a, b, k, c, lw in [(ec, nl, 0.22, RUST, 5), (co, mx, 0.25, RUST, 5), (br, es, 0.18, RUST, 4), (mx, [mx[0] + 32, mx[1] - 52], 0.12, RUST, 5), (br, it, 0.1, RUST, 2.4), (tr_, nl, 0.2, INK, 3.4)]: arc(a, b, k, c, lw)
    for o in A_["orgs"]:
        p = tr([o["x"], o["y"]]); ax.scatter(*p, s=95, color=INK, ec="white", lw=1.6, zorder=5)
    for p in (nl, mx, ec, br, es): ax.scatter(*tr(p), s=230, color=RUST, ec="white", lw=2.2, zorder=6)
    save(fig, "cartels-and-mafias")


def skiing():
    """The drawn ski area of the post (poster of its figure), cropped to the mountain and the runs."""
    im = Image.open(A / "ski-article/iso/resort.webp").convert("RGB"); w = im.width; y = 212
    im.crop((0, y, w, y + w * H // W)).resize((W, H), Image.LANCZOS).save(OUT / "skiing.webp", quality=84, method=6)


ALL = {f.__name__: f for f in (energy, food, budget, ai, oil, paperify, skiing, mafia)}
for name in (sys.argv[1:] or ["energy", "food", "budget", "ai", "oil", "paperify", "skiing", "mafia"]):
    ALL[name]()
print(sorted(p.name for p in OUT.iterdir()))
