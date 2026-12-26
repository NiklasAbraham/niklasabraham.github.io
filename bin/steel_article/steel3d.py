"""3D scenes of the steel long read; primitives, palette and camera come from bin/energy_article/grid3d.py.
    blender -b --python bin/steel_article/steel3d.py -- [furnace melt caster mill hydrogen] [--res 1600x1000] [--samples 48]
Writes bin/steel_article/cache/steel3d/<scene>.png + .json (label anchors; labels: steel3d_label.py). Nothing is to scale."""
import importlib.util, math, pathlib, random, sys
import bpy
HERE = pathlib.Path(__file__).resolve().parent
sp = importlib.util.spec_from_file_location("g3", HERE.parent / "energy_article" / "grid3d.py")
g = importlib.util.module_from_spec(sp); sp.loader.exec_module(g)
g.OUT = HERE / "cache" / "steel3d"
HOT = {"iron": "#FF9A2E", "melt": "#FFB84D", "arc": "#CFE4FF", "slab1": "#FF7A1F", "slab2": "#E8501C", "slab3": "#B23A1E"}
g.MAT.update({"coke": "#343A45", "ore": "#A85A41", "soft": "#E8792F", "slagc": "#E9C46A", "brick": "#D9A98A", "shell": "#7E8CA1", "h2": "#138374", "water": "#7FB4DE", "gasp": "#9AA7BA", "coil": "#9FB0C6", "scrap": "#8A94A3", **HOT})
_setup = g.setup
def setup(*a, **k):
    c = _setup(*a, **k); bpy.context.scene.render.threads_mode = "FIXED"; bpy.context.scene.render.threads = 2
    for n in HOT: g.material(n, emit=2.2 if n in ("arc", "melt") else .75)
    return c
S_, PI = g.Scene, math.pi

def wedge(S, poly, key, a0, a1, c=(0, 0, 0), n=48):
    """closed (r, z) polygon turned from angle a0 to a1 (degrees) about the vertical axis, with its two cut faces"""
    bm = S._bm(key); A = [math.radians(a0 + (a1 - a0) * i / n) for i in range(n + 1)]
    V = [[bm.verts.new(S.P((c[0] + r * math.cos(a), c[1] + r * math.sin(a), c[2] + z))) for r, z in poly] for a in A]; m = len(poly)
    for i in range(n):
        for k in range(m):
            j = (k + 1) % m; f = [V[i][k], V[i + 1][k], V[i + 1][j], V[i][j]]
            try: bm.faces.new(f)
            except ValueError: pass
    for r in (V[0], V[-1]): bm.faces.new(r)

def arc(S, R, z, r, key, a0, a1, c=(0, 0), n=40): S.tube([(c[0] + R * math.cos(math.radians(a0 + (a1 - a0) * i / n)), c[1] + R * math.sin(math.radians(a0 + (a1 - a0) * i / n)), z) for i in range(n + 1)], r, key)
def torpedo(S, x, y, rot=0.0):
    S.push((x, y, 0), rot); S.cyl((-7, 0, 3.4), (7, 0, 3.4), 2.3, "steel2", 24); S.cyl((-11, 0, 3.4), (-7, 0, 3.4), .9, "steel2", 24, r1=2.3); S.cyl((7, 0, 3.4), (11, 0, 3.4), 2.3, "steel2", 24, r1=.9); S.vcyl((0, 0, 5.4), 1.1, .7, "steel"); S.vcyl((0, 0, 5.9), .85, .3, "iron")
    for s in (-9.5, 9.5):
        S.box((s, 0, 0.6), (5, 3, .7), "dark", z0=True)
        for d in (-1.4, 1.4): S.cyl((s + d, -1.5, .7), (s + d, 1.5, .7), .7, "dark", 14)
    S.pop()

def furnace(res, n):
    S = S_(); g.slab(S, -70, 62, -42, 40, depth=8); S.box((-4, -4, .03), (120, 60, .08), "concrete2")
    a0, a1 = 8, 242; zb = 5
    prof = [(0, 7), (4.6, 7), (8.6, 8.6), (11, 8.6), (28, 5.6), (31, 5.6)]   # inner radius over height
    def R(z):
        for (z0, r0), (z1, r1) in zip(prof, prof[1:]):
            if z <= z1: return r0 + (r1 - r0) * (z - z0) / (z1 - z0)
        return prof[-1][1]
    S.vcyl((0, 0, 0), 10.5, zb - .8, "concrete", 48)
    wedge(S, [(0, -.8), (9.4, -.8), (9.4, 0), (0, 0)], "brick", a0, a1, (0, 0, zb))
    wedge(S, [(r, z) for z, r in prof] + [(r + 1, z) for z, r in prof[::-1]], "brick", a0, a1, (0, 0, zb))
    wedge(S, [(r + 1.02, z) for z, r in prof] + [(r + 1.7, z) for z, r in prof[::-1]], "shell", a0, a1, (0, 0, zb))
    wedge(S, [(0, 0), (6.98, 0), (6.98, 2.2), (0, 2.2)], "iron", a0, a1, (0, 0, zb)); wedge(S, [(0, 2.2), (6.98, 2.2), (6.98, 3.2), (0, 3.2)], "slagc", a0, a1, (0, 0, zb))
    k = lambda z: max(0, 7.5 * (1 - (z - 9) / 18)) if z > 9 else 7.5
    zc = 9.0; wedge(S, [(0, 3.2), (6.98, 3.2), (6.98, 4.6), (R(8.6) - .03, 8.6), (R(zc) - .03, zc), (0, zc + k(zc))], "coke", a0, a1, (0, 0, zb))
    i = 0
    while zc < 28:
        h = 1.05; z1 = min(28.4, zc + h); key = "coke" if i % 2 else ("soft" if zc < 14.5 else "ore")
        wedge(S, [(0, zc + k(zc)), (R(zc) - .03, zc), (R(z1) - .03, z1), (0, z1 + k(z1))], key, a0, a1, (0, 0, zb)); zc = z1; i += 1
    rnd = random.Random(3)
    for _ in range(46):   # drops running through the coke
        a = math.radians(rnd.choice((a0, a1))); r = rnd.uniform(.6, 6.4); z = zb + rnd.uniform(3.8, 8 + 7 * (1 - r / 7)); off = -.12 if abs(a - math.radians(a0)) < .01 else .12
        S.sphere((r * math.cos(a) - off * math.sin(a), r * math.sin(a) + off * math.cos(a), z), .2, "iron", 8)
    S.anchor("iron", (5 * math.cos(math.radians(a1)), 5 * math.sin(math.radians(a1)), zb + 1.2)); S.anchor("layers", (3.5 * math.cos(math.radians(a0)), 3.5 * math.sin(math.radians(a0)), zb + 23)); S.anchor("soft", (3.5 * math.cos(math.radians(a0)), 3.5 * math.sin(math.radians(a0)), zb + 15.2))
    arc(S, 13.2, zb + 7.4, 1.0, "gasp", a0 + 2, a1 - 2)
    for a in range(20, 240, 24):
        ca, sa = math.cos(math.radians(a)), math.sin(math.radians(a)); S.tube([(13.2 * ca, 13.2 * sa, zb + 6.6), (11.4 * ca, 11.4 * sa, zb + 4.2), (7.6 * ca, 7.6 * sa, zb + 3.9)], .34, "steel2")
    S.anchor("tuyere", (13.2 * math.cos(math.radians(a0 + 4)), 13.2 * math.sin(math.radians(a0 + 4)), zb + 7.6))
    # top, charging and gas
    S.vcyl((0, 0, zb + 31), 6.4, 1.6, "shell", 40); S.vcyl((0, 0, zb + 32.6), 6.2, 4, "shell", 40, r1=2.6); S.vcyl((0, 0, zb + 36.6), 2.6, 5, "steel2", 24); S.box((0, 0, zb + 42.5), (8, 8, 2), "steel")
    S.tube([(4, 3, zb + 35), (5, 5, zb + 46), (16, 9, zb + 46), (30, 14, 24)], 1.3, "gasp"); S.vcyl((30, 14, 8), 4.4, 14, "gasp", 28); S.vcyl((30, 14, 3), 1.2, 5, "gasp", 20, r1=4.4); S.vcyl((30, 14, 22), 4.4, 3, "gasp", 28, r1=1.3)
    for d in (-3, 3): S.vcyl((30 + d, 14 - 3, 0), .4, 10, "steel2", 6); S.vcyl((30 + d, 14 + 3, 0), .4, 10, "steel2", 6)
    S.anchor("gas", (30, 11, 18))
    for d in (-1.6, 1.6): S.cyl((-58, 24 + d, 2), (-1, 1 + d, zb + 45), .45, "steel", 6)
    for i in range(24):
        u = i / 24; S.cyl((-58 + 57 * u, 22.4 - 23 * u, 2 + (zb + 43) * u), (-58 + 57 * u, 25.6 - 23 * u, 2 + (zb + 43) * u), .3, "steel", 5)
    S.cyl((-57, 24, 3.6), (-1, 1, zb + 46), 1.0, "ore", 6); S.anchor("belt", (-32, 14, 28))
    for u in (.28, .62):
        for d in (-1.6, 1.6): S.cyl((-58 + 57 * u, 24 - 23 * u + d, 0), (-58 + 57 * u, 24 - 23 * u + d, 1.5 + (zb + 43) * u), .4, "steel", 6)
    # hot stoves
    for i, x in enumerate((-52, -40, -28)):
        S.vcyl((x, -8, 0), 4.6, 26, "wall", 32); S.sphere((x, -8, 26), 4.6, "wall", 32); S.cyl((x, -8, 9), (x, -18, 9), .8, "steel2")
    S.tube([(-54, -18, 9), (-16, -18, 9), (-11, -9, 10), (-9.6, -8.6, zb + 7.4)], 1.0, "gasp"); S.anchor("stoves", (-40, -11, 27))
    # tapping
    a = math.radians(300); S.tube([(8.5 * math.cos(a), 8.5 * math.sin(a), 5.4), (18, -20, 5.2), (28, -24, 6.8)], .0001, "iron")
    S.box((17, -20, 2.4), (22, 9, 2.6), "concrete", rot=-.25); S.box((17, -20, 3.9), (22, 2.4, .5), "brick", rot=-.25); S.box((17, -20, 4.0), (22, 1.3, .55), "iron", rot=-.25)
    S.cyl((27.6, -22.8, 4), (30, -23.4, 2.6), .5, "iron", 10); torpedo(S, 36, -26, .35); S.anchor("torpedo", (38, -26, 6))
    cam = setup(res, n, ortho=118, target=(-1, -6, 19), az=-55, el=24); g.finish("furnace", S, cam)

def melt(res, n):
    S = S_(); S.box((-23, 0, -1.5), (43, 34, 3), "concrete2"); S.box((23, 0, -1.5), (43, 34, 3), "concrete2"); a0, a1 = 10, 240
    # converter: vessel cut open, lance from above
    c = (-23, 2, 5); inner = [(0, 0), (5.5, 0), (7.2, 2.4), (7.2, 10), (3.9, 16)]
    wedge(S, [(0, 0), (5.4, 0), (7.2, 2.4), (7.2, 10), (3.9, 16), (5, 16.6), (8.6, 10.4), (8.6, 1.8), (6.2, -1.6), (0, -1.6)], "brick", a0, a1, c)
    wedge(S, [(5.1, 16.7), (8.7, 10.4), (8.7, 1.7), (6.3, -1.7), (0, -1.7), (0, -2.2), (6.6, -2.2), (9.2, 1.5), (9.2, 10.6), (5.5, 17.2)], "shell", a0, a1, c)
    wedge(S, [(0, .02), (5.38, .02), (7.15, 2.4), (7.15, 4.6), (0, 3.7)], "melt", a0, a1, c); wedge(S, [(0, 3.7), (7.15, 4.6), (7.15, 6.8), (2, 6.4), (0, 4.2)], "slagc", a0, a1, c)
    rnd = random.Random(1)
    for _ in range(60): r, a = rnd.uniform(0, 5.5), rnd.uniform(0, 2 * PI); S.sphere((c[0] + r * math.cos(a), c[1] + r * math.sin(a), c[2] + rnd.uniform(6.5, 11)), rnd.uniform(.12, .3), "melt", 8)
    S.cyl((c[0], c[1], c[2] + 7.4), (c[0], c[1], 40), .55, "h2", 16); S.cyl((c[0], c[1], c[2] + 5), (c[0], c[1], c[2] + 7.4), 1.3, "arc", 20, r1=.35)
    for x in (-13.5, 13.5): S.box((c[0] + x, c[1], 0), (3, 7, 13), "steel", z0=True)
    S.cyl((c[0] - 15, c[1], c[2] + 7), (c[0] - 9, c[1], c[2] + 7), 1.3, "steel2", 20); S.cyl((c[0] + 9, c[1], c[2] + 7), (c[0] + 15, c[1], c[2] + 7), 1.3, "steel2", 20)
    S.anchor("lance", (c[0], c[1], 33)); S.anchor("bath", (c[0] + 3, c[1] - 4.5, c[2] + 2.6)); S.anchor("foam", (c[0] - 3, c[1] - 5, c[2] + 5.8)); S.anchor("vessel", (c[0] + 7.6, c[1] + 2, c[2] + 13))
    # electric arc furnace
    e = (23, 2, 4); wedge(S, [(0, 0), (6.5, 0), (9, 3.4), (9, 4.4), (10.4, 4.4), (10.4, 2.8), (7.2, -1.4), (0, -1.4)], "brick", a0, a1, e); wedge(S, [(9.2, 4.4), (10.4, 4.4), (10.4, 11), (9.2, 11)], "water", a0, a1, e)
    wedge(S, [(0, .02), (6.48, .02), (8.6, 2.9), (0, 2.9)], "melt", a0, a1, e); wedge(S, [(0, 2.9), (8.6, 2.9), (8.95, 3.6), (0, 3.6)], "slagc", a0, a1, e)
    wedge(S, [(3.4, 13.2), (10.4, 11.1), (10.4, 11.8), (3.4, 14)], "shell", a0, a1, e); S.vcyl((e[0], e[1], e[2] + 13), 3.4, 1, "brick", 32)
    for i in range(3):
        b = 2 * PI * i / 3 + .5; x, y = e[0] + 2 * math.cos(b), e[1] + 2 * math.sin(b)
        S.cyl((x, y, e[2] + 6), (x, y, 31), .72, "coke", 20); S.cyl((x, y, e[2] + 3.4), (x, y, e[2] + 6), .75, "arc", 14, r1=.3); S.box((x + 5, y + 5, 27 + i * 1.4), (12, 1, 1), "steel2", rot=PI / 4)
    S.vcyl((e[0] + 9.6, e[1] + 9.6, 0), 1.5, 32, "steel", 20)
    for _ in range(90):
        a = math.radians(rnd.uniform(20, 230)); r = rnd.uniform(6.2, 8.6); S.box((e[0] + r * math.cos(a), e[1] + r * math.sin(a), e[2] + rnd.uniform(3.8, 6.4)), (rnd.uniform(.5, 1.8), rnd.uniform(.3, 1), rnd.uniform(.2, .7)), "scrap", rot=rnd.uniform(0, 3))
    S.box((e[0], e[1], 0), (22, 14, 2.4), "steel2", z0=True); S.box((c[0], c[1], 0), (12, 10, 2.4), "steel2", z0=True)
    S.anchor("electrodes", (e[0] + 1.7, e[1] + 1, 29)); S.anchor("arc", (e[0] + 1.8, e[1] - .5, e[2] + 4.6)); S.anchor("panels", (e[0] + 9.8, e[1] + 2.6, e[2] + 8)); S.anchor("steel", (e[0] + 2, e[1] - 4, e[2] + 1.6)); S.anchor("scrap", (e[0] - 6.4, e[1] - 4.5, e[2] + 5))
    cam = setup(res, n, ortho=93, target=(1, 0, 14), az=-62, el=22); g.finish("melt", S, cam)

def ladle(S, c, r=3.4, h=6): S.vcyl(c, r * .86, h, "shell", 32, r1=r); S.vcyl((c[0], c[1], c[2] + h - .02), r * .86, .12, "melt", 32); [S.cyl((c[0], c[1] + s * r, c[2] + h * .65), (c[0], c[1] + s * (r + 1.2), c[2] + h * .65), .6, "steel2") for s in (-1, 1)]
def bar(S, pts, w, t, key):
    """a strand of width w (along y) and thickness t following pts (x, z)"""
    for (x0, z0), (x1, z1) in zip(pts, pts[1:]):
        bm = S._bm(key); d = math.hypot(x1 - x0, z1 - z0); nx, nz = -(z1 - z0) / d * t / 2, (x1 - x0) / d * t / 2
        v = [bm.verts.new(S.P((x + s * nx, y, z + s * nz))) for y in (-w / 2, w / 2) for x, z, s in ((x0, z0, -1), (x1, z1, -1), (x1, z1, 1), (x0, z0, 1))]
        for f in ((0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1), (3, 2, 6, 7), (0, 3, 7, 4), (1, 5, 6, 2)): bm.faces.new([v[i] for i in f])
def caster(res, n):
    S = S_(); S.box((22, 0, -1.5), (100, 26, 3), "concrete2"); Rr = 21; X, W = -14, 7; P = [(X, 27), (X, 23)] + [(X + Rr - Rr * math.cos(i / 20 * PI / 2), 23 - Rr * math.sin(i / 20 * PI / 2)) for i in range(1, 21)]
    for q, k in ((P[0:8], "melt"), (P[7:15], "slab1"), (P[14:], "slab2")): bar(S, q, W, 1.5, k)
    bar(S, [(X + Rr, 2), (34, 2)], W, 1.5, "slab2"); bar(S, [(35.2, 2), (48, 2)], W, 1.5, "slab2"); bar(S, [(50.5, 2), (63, 2)], W, 1.5, "slab3")
    for i in range(1, 21, 1):   # guide rollers either side
        a = i / 20 * PI / 2
        for d in (-1.35, 1.35): r = Rr + d; x, z = X + Rr - r * math.cos(a), 23 - r * math.sin(a); S.cyl((x, -W / 2 - .8, z), (x, W / 2 + .8, z), .5, "steel", 12)
    for x in range(9, 70, 3): S.cyl((x, -W / 2 - 1, .7), (x, W / 2 + 1, .7), .5, "steel", 12)
    for s in (-1, 1): S.box((X + s * 1.3, 0, 24.6), (1, 9, 3.6), "ehv")
    for s in (-1, 1): S.box((X, s * 4.1, 24.6), (1.6, .9, 3.6), "ehv")
    S.box((X + 3, 0, 28.6), (13, 7, .8), "brick"); S.box((X + 3, 3.4, 30), (13, .6, 3), "shell"); S.box((X - 3.4, 0, 30), (.6, 7, 3), "shell"); S.box((X + 9.4, 0, 30), (.6, 7, 3), "shell"); S.box((X + 3, .1, 29.6), (12.2, 6.2, 1.4), "melt"); S.cyl((X, 0, 26), (X, 0, 28.4), .5, "ceramic")
    ladle(S, (X + 6, 0, 35.5), 4.4, 7.5); S.cyl((X + 6, 0, 30.4), (X + 6, 0, 35.6), .45, "ceramic")
    for x in (X - 7, X + 15): 
        for y in (-9, 9): S.vcyl((x, y, 0), .6, 38.5, "steel2", 8)
    for y in (-9, 9): S.cyl((X - 7, y, 38.5), (X + 15, y, 38.5), .7, "steel2", 8)
    S.box((X + 4, 0, 22.1), (26, 19, .5), "concrete") if False else None
    for i in range(3, 19, 2):   # water sprays, outer side
        a = i / 20 * PI / 2; r = Rr + 2.6; x, z = X + Rr - r * math.cos(a), 23 - r * math.sin(a); S.cyl((x, -W / 2 - 1.2, z), (x, W / 2 + 1.2, z), .28, "water", 8)
    for y in (-5, 5): S.box((34.6, y, 0), (1.6, 1, 7), "steel2", z0=True)
    S.box((34.6, 0, 7), (1.8, 11, 1.2), "steel2"); S.cyl((34.6, -1.5, 3), (34.6, -1.5, 6.6), .35, "arc", 10, r1=.15)
    S.anchor("ladle", (X + 8, -3, 40)); S.anchor("tundish", (X + 9.6, -3, 30)); S.anchor("mould", (X, -4.4, 25)); S.anchor("strand", P[9][:1] + (-W / 2,) + P[9][1:]); S.anchor("rollers", (X + Rr - (Rr - 1.3) * math.cos(1.25), -W / 2 - .8, 23 - (Rr - 1.3) * math.sin(1.25))); S.anchor("torch", (34.6, -5, 7)); S.anchor("slab", (57, -W / 2, 2.4))
    cam = setup(res, n, ortho=103, target=(22, 0, 20), az=-68, el=20); g.finish("caster", S, cam)

def stand(S, x, W=8, gap=.6, H=15):
    for y in (-W / 2 - 1.6, W / 2 + 1.6):
        S.box((x - 2.2, y, 0), (1.1, 1.8, H), "hv", z0=True); S.box((x + 2.2, y, 0), (1.1, 1.8, H), "hv", z0=True); S.box((x, y, H), (5.5, 1.8, 1.6), "hv")
    for z, r in ((4 - gap / 2 - .7, .7), (4 + gap / 2 + .7, .7), (4 - gap / 2 - 1.4 - 1.6, 1.6), (4 + gap / 2 + 1.4 + 1.6, 1.6)): S.cyl((x, -W / 2 - 1, z), (x, W / 2 + 1, z), r, "steel", 28)
def mill(res, n):
    S = S_(); S.box((0, 0, -1.5), (212, 30, 3), "concrete2"); W = 7
    S.box((-90, 4.8, 0), (24, 1, 9), "brick", z0=True); S.box((-90, 0, 9), (24, 10.6, 1.2), "brick", z0=True); S.box((-101.6, 0, 0), (.8, 10.6, 9), "brick", z0=True); S.box((-90, 0, 1), (23, 9, 1), "iron"); [S.box((-98 + i * 4, 0, 3.4), (3, 8, 1.3), "slab1") for i in range(5)]
    for x in range(-76, 106, 3): S.cyl((x, -W / 2 - 1, 3.1), (x, W / 2 + 1, 3.1), .5, "steel2", 10)
    bar(S, [(-76, 4.4), (-60, 4.4)], W, 1.6, "slab1"); stand(S, -58, gap=1.3); bar(S, [(-56, 4.2), (-22, 4.2)], W, .9, "slab1")
    for i in range(7): stand(S, -18 + i * 8, gap=.7 - i * .07)
    bar(S, [(-22, 4.05), (32, 4.05)], W, .5, "slab1"); bar(S, [(32, 4), (52, 4)], W, .32, "slab2"); bar(S, [(52, 4), (70, 4)], W, .32, "slab3"); bar(S, [(70, 4), (88, 4)], W, .32, "coil")
    for i in range(9):
        x = 40 + i * 4.5; S.cyl((x, -W / 2 - 1, 10), (x, W / 2 + 1, 10), .5, "water", 10); [S.cyl((x, y, 4.3), (x, y, 9.8), .1, "water", 5) for y in (-3, -1.5, 0, 1.5, 3)]
    S.cyl((91, -W / 2, 6), (91, W / 2, 6), 3.6, "coil", 48); S.cyl((91, -W / 2 - .05, 6), (91, W / 2 + .05, 6), 1.3, "dark", 32); S.cyl((101, -W / 2 - 3, 3.6), (101, W / 2 - 3, 3.6), 3.6, "coil", 48); S.cyl((101, -W / 2 - 3.05, 3.6), (101, W / 2 - 2.95, 3.6), 1.3, "dark", 32)
    S.anchor("reheat", (-90, -4, 7)); S.anchor("rough", (-58, -5.6, 14)); S.anchor("finish", (6, -5.6, 16)); S.anchor("water", (57, -4, 10)); S.anchor("coiler", (91, -3.6, 9)); S.anchor("bar", (-39, -3.5, 4.6)); S.anchor("strip", (45, -3.5, 4))
    cam = setup(res, n, ortho=218, target=(0, 0, 7), az=-72, el=24); g.finish("mill", S, cam)

def turbine(S, x, y, h=46):
    S.vcyl((x, y, 0), 1.2, h, "white", 16, r1=.7); S.box((x, y, h), (4, 1.6, 1.6), "white")
    for i in range(3): a = 2 * PI * i / 3 + .3 + x; S.cyl((x - .2, y - 1.4, h), (x + 19 * math.cos(a), y - 1.4, h + 19 * math.sin(a)), .8, "white", 6, r1=.2)
def hydrogen(res, n):
    S = S_(); g.slab(S, -100, 100, -48, 48, depth=8); S.box((4, -4, .03), (150, 66, .08), "concrete2")
    for x, y in ((-86, 30), (-62, 38), (-88, -4)): turbine(S, x, y)
    S.anchor("wind", (-86, 28, 46))
    # electrolyser hall, open front
    S.box((-46, 6, 0), (34, 1, 12), "wall", z0=True); S.box((-62.5, -4, 0), (1, 20, 12), "wall", z0=True); S.box((-46, -4, 0), (34, 20, .4), "concrete", z0=True); [S.cyl((-62 + i * 8, -14, 12), (-62 + i * 8, 6, 12), .4, "steel2", 6) for i in range(5)]
    for j in range(2):
        for i in range(3):
            x, y = -56 + i * 10, -9 + j * 9; S.cyl((x - 3.6, y, 3.6), (x + 3.6, y, 3.6), 1.9, "white", 24)
            for k in range(7): S.cyl((x - 3.2 + k, y, 3.6), (x - 2.9 + k, y, 3.6), 2.1, "h2", 24)
            for d in (-3, 3): S.box((x + d, y, 0), (.8, 3, 2), "steel2", z0=True)
    S.anchor("electro", (-46, -11, 5)); S.sphere((-14, 12, 9), 7.5, "h2", 40); [S.vcyl((-14 + 5.4 * math.cos(a), 12 + 5.4 * math.sin(a), 0), .4, 7, "steel2", 6) for a in (0, 1.57, 3.14, 4.71)]; S.anchor("store", (-14, 8, 14))
    S.tube([(-29, 0, 4), (-22, 0, 4), (-18, 6, 6)], .7, "h2"); S.tube([(-8, 10, 7), (6, 4, 7), (14, 2, 13)], .7, "h2")
    # shaft furnace, cut open: pellets above, sponge iron below
    c = (20, 2, 6); a0, a1 = 8, 242
    wedge(S, [(4.4, 36), (6, 30), (6, 12), (1.6, 0), (2.8, 0), (7.4, 12), (7.4, 30), (5.8, 36)], "shell", a0, a1, c); wedge(S, [(0, 22), (5.95, 22), (5.95, 30), (4.6, 34), (0, 34)], "ore", a0, a1, c); wedge(S, [(0, 14), (5.95, 14), (5.95, 21.98), (0, 21.98)], "brick", a0, a1, c); wedge(S, [(0, 0), (1.55, 0), (5.95, 12), (5.95, 13.98), (0, 13.98)], "steel2", a0, a1, c)
    for z in (10, 24, 38):
        for x, y in ((-10, -8), (10, -8), (-10, 10), (10, 10)): S.vcyl((c[0] + x, c[1] + y, z - 10 if z == 10 else z - 14), .45, 14, "steel", 6)
        S.cyl((c[0] - 10, c[1] + 10, z), (c[0] + 10, c[1] + 10, z), .4, "steel", 6); S.cyl((c[0] - 10, c[1] - 8, z), (c[0] - 10, c[1] + 10, z), .4, "steel", 6); S.cyl((c[0] + 10, c[1] - 8, z), (c[0] + 10, c[1] + 10, z), .4, "steel", 6)
    S.vcyl((c[0], c[1], c[2] + 36), 4.4, 3, "steel2", 28, r1=6); S.cyl((c[0], c[1], c[2] + 39), (c[0], c[1], c[2] + 40), 5.9, "ore", 28, r1=4)
    S.anchor("pellets", (c[0] + 3 * math.cos(.14), c[1], c[2] + 28)); S.anchor("shaft", (c[0] + 6.8, c[1] + 2, c[2] + 17)); S.anchor("sponge", (c[0] + 2.4, c[1], c[2] + 8))
    S.box((37, -6, 9), (30, 3, .8), "steel2", rot=-.3); [S.box((25 + i * 2.6, -2.4 - i * .8, 9.9), (1.3, 1, .9), "steel2", rot=i) for i in range(10)]
    e = (60, -10, 3); wedge(S, [(0, 0), (6.5, 0), (9, 3.4), (9, 10), (10.2, 10), (10.2, 2.8), (7.2, -1.4), (0, -1.4)], "shell", a0, a1, e); wedge(S, [(0, .02), (6.48, .02), (8.8, 3.2), (0, 3.2)], "melt", a0, a1, e); wedge(S, [(3, 12.4), (10.2, 10.1), (10.2, 10.8), (3, 13.1)], "shell", a0, a1, e)
    for i in range(3): b = 2 * PI * i / 3 + .5; x, y = e[0] + 2 * math.cos(b), e[1] + 2 * math.sin(b); S.cyl((x, y, e[2] + 5.4), (x, y, 28), .7, "coke", 16); S.cyl((x, y, e[2] + 3.2), (x, y, e[2] + 5.4), .7, "arc", 12, r1=.3)
    S.anchor("eaf", (e[0] + 8, e[1] - 3, e[2] + 8)); S.box((84, 6, 0), (18, 30, 13), "wall", z0=True); S.prism_roof((84, 6, 13), (19, 31), 4, "roof"); S.anchor("cast", (84, -9, 9))
    for p in ((-70, -40), (-30, -40), (0, 42), (40, 42), (-94, -36), (92, -36), (70, 42), (30, -42)): g.tree(S, p, 7)
    cam = setup(res, n, ortho=196, target=(0, -2, 17), az=-62, el=25); g.finish("hydrogen", S, cam)

SC = {"furnace": furnace, "melt": melt, "caster": caster, "mill": mill, "hydrogen": hydrogen}
if __name__ == "__main__":
    a = sys.argv[sys.argv.index("--") + 1:]; res, n, names = None, 48, []
    while a:
        x = a.pop(0)
        if x == "--res": res = tuple(int(q) for q in a.pop(0).split("x"))
        elif x == "--samples": n = int(a.pop(0))
        else: names.append(x)
    for k in names or SC: SC[k](res or ((2000, 760) if k == "mill" else (1600, 1000)), n)
