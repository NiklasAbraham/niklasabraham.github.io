"""The Hugging Face logo in relief for the blog index: a download symbol on a wall, the logo beside, inside or above its arrow.
Outlines from raw/logo.json (outlines.py), palette and light from bin/energy_article/grid3d.py.
Scenes: badge (chosen by Niklas), inside, above.  Render: ./render.sh badge  (gpu133, under the lease). 1 unit = 10 units of the svg."""
import importlib.util, json, math, pathlib
import bpy
from blenderkit import runtime as rt
HERE = pathlib.Path(__file__).resolve().parent
near = lambda *p: next(q for q in p if q.exists())
sp = importlib.util.spec_from_file_location("g3", near(HERE / "grid3d.py", HERE.parents[1] / "energy_article" / "grid3d.py")); g = importlib.util.module_from_spec(sp); sp.loader.exec_module(g)
LOGO = json.loads(near(HERE / "logo.json", HERE / "raw/logo.json").read_text())
g.MAT.update({"wall": "#0B4FC0", "white": "#F7F9FD"})

def plate(rings, key, y0, y1, bevel=.06, loc=(0, 0), rough=.42):
    """rings in the x-z plane, solid from y0 (front, towards the viewer at -y) to y1"""
    cu = bpy.data.curves.new("p", "CURVE"); cu.dimensions = "2D"; cu.fill_mode = "BOTH"; cu.resolution_u = 1
    for r in rings:
        r = [p for i, p in enumerate(r) if math.dist(p, r[i - 1]) > .004]          # doubled points leave specks in the bevel
        s = cu.splines.new("POLY"); s.points.add(len(r) - 1); s.use_cyclic_u = True
        for q, (x, z) in zip(s.points, r): q.co = (x, z, 0, 1)
    cu.extrude = (y1 - y0) / 2 - bevel; cu.bevel_depth = bevel; cu.bevel_resolution = 4; cu.offset = -bevel
    o = bpy.data.objects.new("p", cu); bpy.context.scene.collection.objects.link(o); o.rotation_euler = (math.pi / 2, 0, 0); o.location = (loc[0], (y0 + y1) / 2, loc[1]); cu.materials.append(g.material(key, rough)); return o

def rounded(pts, r=.5, n=24):
    """corners of a polygon rounded with radius r"""
    out = []; m = len(pts)
    for i in range(m):
        a, b, c = pts[i - 1], pts[i], pts[(i + 1) % m]; u = [(a[k] - b[k]) for k in (0, 1)]; v = [(c[k] - b[k]) for k in (0, 1)]; lu, lv = math.hypot(*u), math.hypot(*v)
        cosw = (u[0] * v[0] + u[1] * v[1]) / lu / lv; t = min(r / math.tan(math.acos(max(-1, min(1, cosw))) / 2), lu * .48, lv * .48); p, q = [b[k] + u[k] / lu * t for k in (0, 1)], [b[k] + v[k] / lv * t for k in (0, 1)]
        for j in range(n + 1): s = j / n; out.append(tuple((1 - s) ** 2 * p[k] + 2 * s * (1 - s) * b[k] + s * s * q[k] for k in (0, 1)))
    return out

def face(x, z, y, k=1.0):
    """the logo, its face y in front; the hands stand proud of it as they do in the drawing"""
    R = lambda rr: [[(px * k, pz * k) for px, pz in r] for r in rr]; L = LOGO; d = lambda *v: [y - q * k for q in v]
    disc, ring, eyes, mouth, dark, lh, lhy, rh, rhy = [(c, R(r)) for c, r in L]; at = (x, z)
    plate([ring[1][-1]] if len(ring[1]) > 1 else ring[1], ring[0], y - .0, y + 1.5 * k, .16 * k, at)      # body in the outline's orange
    plate(disc[1], disc[0], y - .16 * k, y + .3 * k, .07 * k, at)
    plate(eyes[1], eyes[0], *d(.27, .1), .03 * k, at); plate([[(px, pz) if pz < -.7 * k else (px * .6, -.7 * k) for px, pz in q] for q in mouth[1]], mouth[0], *d(.262, .1), .02 * k, at); plate(dark[1], dark[0], *d(.27, .1), .02 * k, at)
    area = lambda r: abs(sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(r, r[1:] + r[:1]))) / 2
    for hand, fill in ((lh, lhy), (rh, rhy)):
        rr = sorted(hand[1], key=area, reverse=True); plate(rr[:1], hand[0], *d(.95, -.2), .14 * k, at)
        for c in (q for q in rr if area(q) < .4 * k * k and max(p[1] for p in q) > 0): plate([c], hand[0], *d(.25, .1), .03 * k, at)     # cheeks
        plate(fill[1], fill[0], *d(1.12, .8), .06 * k, at)

def arrow(key, w, h, top, neck, tip, r=.8, front=-1.3):
    """a down arrow, shaft 2w wide from top to neck, head 2h wide down to tip"""
    plate([rounded([(-w, top), (w, top), (w, neck), (h, neck), (0, tip), (-h, neck), (-w, neck)], r)], key, front, .6, .22)

def tray(key, w, top, bottom, t=2.2, r=.85):
    plate([rounded([(-w, top), (-w + t, top), (-w + t, bottom + t), (w - t, bottom + t), (w - t, top), (w, top), (w, bottom), (-w, bottom)], r)], key, -1.3, .6, .22)

def above():
    """blue wall, white symbol; the logo comes first and the arrow carries on from it"""
    arrow("white", 2.5, 6.6, 4.6, 0, -6.7); tray("white", 10.4, -4.6, -10.6, 2.3); face(0, 8.1, -1.0, .66); return "wall"

def inside():
    """wall in the logo's yellow, dark symbol; the logo lies wholly inside a wide arrow"""
    arrow("ink", 3.9, 9.2, 9.8, 1.2, -7.0, .95); tray("ink", 11.6, -4.9, -10.8, 2.4); face(0, 5.3, -1.9, .7); return "yellow"

def badge():
    """light wall, blue symbol, nothing on it; the logo is a badge beside the arrow"""
    arrow("wall", 2.5, 7.0, 9.8, 1.6, -5.6); tray("wall", 10.4, -4.4, -10.4, 2.4)
    disc = lambda r: [(r * math.cos(i * math.pi / 60), r * math.sin(i * math.pi / 60)) for i in range(120)]
    plate([disc(3.7)], "white", -1.3, .5, .22, (8.9, 6.0)); face(8.9, 6.15, -1.8, .66); return "pale"

g.MAT.update({"ink": "#04204B", "yellow": "#FFD21E", "pale": "#E6ECF8"})
a = rt.args({"samples": 256, "res": "1200x800"}); g.setup((a.width, a.height), a.samples, 35.5, -80, 10, (0, 0, -.4), dist=300)
S = g.Scene(); S.box((0, 1.0, 0), (120, 1, 90), {"above": above, "inside": inside, "badge": badge}[a.name.split("-")[0]]()); S.commit()
sun = bpy.data.objects["sun"]; sun.rotation_euler = (math.radians(52), 0, math.radians(-38)); sun.data.angle = math.radians(9); sun.data.energy = 2.1; bpy.context.scene.world.node_tree.nodes["Background"].inputs[1].default_value = .52
a.opaque = True; rt.setup(a); rt.render(a)
