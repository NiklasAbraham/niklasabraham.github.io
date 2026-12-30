"""Pictures for the blog index in the look of the steel, grid and mafia posts: light ground, one object of the post, open.
Primitives, palette and light come from bin/energy_article/grid3d.py. Render: ./render.sh <drawer|rack> (gpu133, under the lease). 1 unit = 10 cm."""
import importlib.util, math, pathlib, random
import bpy
from blenderkit import runtime as rt
HERE = pathlib.Path(__file__).resolve().parent
src = next(p for p in (HERE / "grid3d.py", HERE.parents[1] / "energy_article" / "grid3d.py") if p.exists())
sp = importlib.util.spec_from_file_location("g3", src); g = importlib.util.module_from_spec(sp); sp.loader.exec_module(g)
g.MAT.update({"navy": "#2F4C86", "navy2": "#243C6C", "pale": "#AEBBD0", "slate": "#7E8CA1", "inner": "#F4F6FA", "teal": "#138374", "rust": "#C2572B", "rust2": "#9E4322", "label": "#FFFFFF", "sea": "#8FB2E3",
  "line": "#E9C46A", "drive": "#D5DCE8", "drive2": "#B9C5D9", "board": "#2E7D6B", "chip": "#26324A", "hole": "#1D2A47", "led": "#7FD1B9", "skin": "#E3B58F", "vest": "#E8792F", "tile": "#E4E9F2", "tile2": "#CBD4E3", "copper": "#C98B5B"})
S_, PI, R = g.Scene, math.pi, random.Random(7)

def drive(S, x, y, z, body="drive", top="label", s=1.0):
    """a 3.5 inch disk standing on its connector: 2.6 cm thick (x), 10.2 deep (y), 14.7 high"""
    S.push((x, y, z)); S.box((0, 0, 0), (.25 * s, .98 * s, 1.44 * s), body, z0=True); S.box((0, 0, 1.44 * s), (.21 * s, .9 * s, .03), top, z0=True)
    S.box((0, -.32 * s, 1.47 * s), (.15 * s, .16 * s, .012), "chip", z0=True); S.pop()

def front(S, x, z, W, H, y, kind=0):
    """the closed front of a server, lying in the plane y, seen from -y"""
    S.box((x, y + .06, z), (W, .12, H - .05), "navy" if kind != 2 else "pale", z0=True)
    if kind == 0:                                   # bays with handles
        n = 12
        for r in range(max(1, int(H / .85))):
            for i in range(n):
                w = (W - .3) / n; S.box((x - W / 2 + .15 + (i + .5) * w, y - .02, z + .1 + r * .82), (w - .05, .07, .72), "drive2", z0=True); S.box((x - W / 2 + .15 + (i + .5) * w, y - .06, z + .16 + r * .82), (w * .4, .04, .1), "led", z0=True)
    elif kind == 1:                                 # grille
        for i in range(26): S.box((x - W / 2 + .25 + i * (W - .5) / 25, y - .01, z + .14), (.07, .06, H - .34), "hole", z0=True)
    else:                                           # switch with ports
        for i in range(24): S.box((x - W / 2 + .3 + (i + .5) * (W - 1.2) / 24, y - .01, z + .1), (.12, .05, .14), "hole", z0=True)
        for i in range(6): S.box((x + W / 2 - .7 + i * .09, y - .01, z + .14), (.05, .05, .06), "led", z0=True)

def frame(S, x, y0, W, D, H, back=True):
    for sx in (-1, 1):
        for yy in (y0 + .12, y0 + D - .12): S.box((x + sx * (W / 2 - .12), yy, 0), (.24, .24, H), "navy2", z0=True)
        S.box((x + sx * (W / 2 - .03), y0 + D / 2, .1), (.05, D - .3, H - .2), "navy", z0=True)
        for z in (.0, H - .2): S.box((x + sx * (W / 2 - .12), y0 + D / 2, z), (.22, D, .2), "navy2", z0=True)
    for z in (.0, H - .2):
        for yy in (y0 + .12, y0 + D - .12): S.box((x, yy, z), (W, .22, .2), "navy2", z0=True)
    S.box((x, y0 + D / 2, H - .06), (W - .1, D - .1, .08), "navy", z0=True)
    if back: S.box((x, y0 + D - .05, .1), (W - .2, .05, H - .2), "navy", z0=True)

def drawer(S, x, y, z, W=4.5, D=8.1, H=1.78, rows=5, cols=12, out=(2, 7), lift=1.75, held=None):
    """top-loading storage drawer; its front edge lies at y, it reaches back to y + D"""
    S.push((x, y, z)); t = .07
    S.box((0, D / 2, 0), (W, D, t), "navy2", z0=True)
    for sx in (-1, 1): S.box((sx * (W / 2 - t / 2), D / 2, 0), (t, D, H * .94), "navy", z0=True)
    S.box((0, .05, 0), (W + .35, .1, H), "navy", z0=True); S.box((0, D - .05, 0), (W, .1, H * .94), "navy", z0=True)
    for sx in (-1, 1): S.box((sx * 1.75, -.08, H * .3), (.16, .2, H * .42), "pale", z0=True); S.box((sx * 1.75, -.18, H * .3), (.16, .07, H * .42), "pale", z0=True)
    for i in range(5): S.box((-.36 + i * .18, -.01, H * .62), (.09, .03, .09), "led", z0=True)
    S.box((0, D / 2 - .4, t), (W - .2, D - 1.0, .06), "board", z0=True)
    px, py = (W - .42) / cols, 1.17; y0 = .32
    for j in range(rows):
        for i in range(cols):
            cx, cy = -W / 2 + .21 + (i + .5) * px, y0 + (j + .5) * py
            if (j, i) == out:
                S.box((cx, cy, .13), (.24, .9, .05), "hole", z0=True)
                if lift: drive(S, cx, cy, .16 + lift, "rust", "label")
                continue
            q = (j * 7 + i * 3 + (i * j) % 5) % 11; body, top = ("sea", "label") if q in (0, 5) else ("teal", "label") if q == 8 else ("drive", "label"); drive(S, cx, cy, .16, body, top)
        S.box((0, y0 + j * py - .03, .12), (W - .2, .05, 1.0), "pale", z0=True)
    # behind the disks: fans and the controller
    yb = y0 + rows * py + .1
    for k in range(4):
        fx = -W / 2 + .62 + k * (W - 1.24) / 3; S.box((fx, yb + .24, .12), (.98, .4, 1.3), "slate", z0=True); S.vcyl((fx, yb + .24, 1.42), .3, .02, "hole", 24); S.vcyl((fx, yb + .24, 1.44), .1, .03, "pale", 16)
    S.box((0, yb + 1.05, .12), (W - .4, .95, .05), "board", z0=True)
    for fx, w in ((-1.2, .62), (.1, .62), (1.3, .5)): S.box((fx, yb + 1.05, .17), (w, .6, .42), "pale", z0=True); [S.box((fx - w / 2 + .06 + i * (w - .12) / 5, yb + 1.05, .59), (.03, .6, .22), "drive2", z0=True) for i in range(6)]
    S.pop()

def person(S, x, y, rot=0.0, k=10.0, reach=None):
    S.push((x, y, 0), rot)
    B = lambda c, s, key: S.box(tuple(v * k for v in c), tuple(v * k for v in s), key, z0=True)
    for s in (-.1, .1): B((s, 0, 0), (.15, .18, .84), "navy2"); B((s, -.04, 0), (.15, .28, .09), "chip")
    B((0, 0, .84), (.42, .24, .6), "sea")
    for s in (-.27, .27):
        a, b = (s * k, 0, 1.38 * k), (s * .75 * k, -.3 * k, 1.12 * k); S.cyl(a, b, .06 * k, "sea", 12); S.cyl(b, (s * .35 * k, -.55 * k, 1.2 * k), .045 * k, "skin", 12)
    S.sphere((0, 0, 1.6 * k), .125 * k, "skin", 18); S.sphere((0, .02 * k, 1.645 * k), .125 * k, "chip", 18); S.pop()

def tiles(S, x0, x1, y0, y1, a=6.0):
    S.box(((x0 + x1) / 2, (y0 + y1) / 2, -.5), (x1 - x0, y1 - y0, .9), "tile2"); nx, ny = round((x1 - x0) / a), round((y1 - y0) / a)
    for i in range(nx):
        for j in range(ny): S.box((x0 + (i + .5) * a, y0 + (j + .5) * a, -.05), (a - .07, a - .07, .1), "tile")

def one():
    """close: a stretch of three racks, one drawer pulled out, one disk lifted"""
    S = S_(); W, D, H = 5.6, 9.6, 11.3; w = W - .56; tiles(S, -18, 18, -18, 12)
    rows = {-5.66: ((.28, 0), (2.06, 1), (3.84, 0), (5.62, 2), (6.1, 2), (6.58, 0), (8.36, 1)), 5.66: ((.28, 1), (2.06, 0), (3.84, 0), (5.62, 1), (7.4, 2), (7.88, 0))}
    rows[0] = ((.28, 1), (2.06, 0), (5.75, 2), (6.23, 2), (6.71, 0), (8.49, 1))
    for x, rr in rows.items():
        frame(S, x, 0, W, D, H)
        for z, k in rr: front(S, x, z, w, .45 if k == 2 else 1.75, 0, k)
        top = rr[-1][0] + 1.79
        while top < H - .6: front(S, x, top, w, .45, 0, 2); top += .48
    for z in (3.86, 5.68): S.box((0, D / 2, z), (w, D - .4, .05), "navy2", z0=True)
    S.box((0, 1.2, 3.9), (w, .05, 1.75), "hole", z0=True)
    for sx in (-1, 1): S.box((sx * 2.36, -2.6, 4.5), (.08, 5.4, .3), "pale", z0=True)
    drawer(S, 0, -7.4, 3.92, out=(1, 7), lift=1.95)
    return S, dict(ortho=17.4, az=-62, el=33, target=(-.1, -3.0, 4.55), bevel=.022)

def rack():
    """wide: three racks, a person at the open drawer"""
    S = S_(); W, D, H = 6.0, 10.5, 20.4; tiles(S, -15, 15, -18, 12)
    for x in (-6.05, 0, 6.05):
        frame(S, x, 0, W, D, H); w = W - .56; z = .3; k = int(x / 6 + 5)
        while z < H - 2.1:
            if x == 0 and 9.0 < z < 10.9: S.box((x, .9, z), (w, .05, 1.75), "hole", z0=True); drawer(S, x, -7.0, z, out=(1, 3), lift=2.2); z += 1.8; continue
            kind = (0, 0, 1, 0, 2, 0)[k % 6]; k += 1; h = .45 if kind == 2 else 1.75; front(S, x, z, w, h, 0, kind); z += h + .04
    person(S, -5.6, -4.2, math.radians(62))
    return S, dict(ortho=35, az=-50, el=24, target=(-.6, -2.2, 9.6), bevel=.03)

a = rt.args({"samples": 160, "res": "1200x800"}); S, v = {"drawer": one, "rack": rack}[a.name.split("-")[0]]()
g.setup((a.width, a.height), a.samples, v["ortho"], v["az"], v["el"], v["target"], dist=400); S.commit()
for o in bpy.data.objects:
    if o.type != "MESH": continue
    if o.name.startswith("skin"):
        for p in o.data.polygons: p.use_smooth = True
        continue
    m = o.modifiers.new("b", "BEVEL"); m.width, m.segments, m.limit_method, m.angle_limit = v["bevel"], 2, "ANGLE", math.radians(50); m.use_clamp_overlap = True
a.opaque = True; rt.setup(a); rt.render(a)
