"""Pictures for the blog index in the look of the steel, grid and tunnel posts: light ground, one object cut open.
Primitives, palette and light come from bin/energy_article/grid3d.py. Render: ./render.sh <container|box|port|kilo> (gpu133, under the lease)."""
import importlib.util, math, pathlib, random, sys
import bpy, bmesh
from mathutils import Matrix, Vector
from blenderkit import runtime as rt
HERE = pathlib.Path(__file__).resolve().parent
src = next(p for p in (HERE / "grid3d.py", HERE.parents[1] / "energy_article" / "grid3d.py") if p.exists())
sp = importlib.util.spec_from_file_location("g3", src); g = importlib.util.module_from_spec(sp); sp.loader.exec_module(g)
g.MAT.update({"navy": "#2F4C86", "navy2": "#243C6C", "pale": "#AEBBD0", "slate": "#7E8CA1", "card": "#D8B384", "card2": "#C49C6B", "cardin": "#E6CBA3", "inner": "#F4F6FA", "teal": "#138374",
  "rust": "#C2572B", "rust2": "#9E4322", "tape": "#F1E4D3", "ban1": "#8FB53F", "ban2": "#A9C24B", "ban3": "#C9CC55", "bantip": "#5A5B33", "sea": "#A9CBE8", "note": "#7FAE97", "note2": "#5F947C", "band": "#F3EFE4",
  "skin": "#E3B58F", "vest": "#E8792F", "dog": "#6B4A33", "label": "#FFFFFF", "line": "#E9C46A", "ground": "#DDE4F0", "ground2": "#B9C5D9", "hull": "#2B3A5C", "hull2": "#B4552F"})
S_, PI, R = g.Scene, math.pi, random.Random(4)

def person(S, x, y, rot=0.0, vest="vest"):
    S.push((x, y, 0), rot)
    for s in (-.1, .1): S.box((s, 0, 0), (.15, .18, .84), "navy2", z0=True); S.box((s, -.04, 0), (.15, .28, .09), "dark", z0=True)
    S.box((0, 0, .84), (.42, .24, .6), vest, z0=True); S.box((0, 0, 1.02), (.43, .25, .06), "white", z0=True)
    for s in (-.27, .27): S.cyl((s, 0, 1.4), (s * 1.15, -.12, .86), .065, vest, 10)
    S.sphere((0, 0, 1.6), .13, "skin", 16); S.vcyl((0, 0, 1.64), .15, .1, "white", 16); S.pop()

def dog(S, x, y, rot=0.0):
    S.push((x, y, 0), rot); S.cyl((-.32, 0, .5), (.3, 0, .53), .145, "dog", 14, r1=.165)
    for a, b in ((-.27, -.08), (-.27, .08), (.25, -.08), (.25, .08)): S.cyl((a, b, .5), (a + .02, b, 0), .055, "dog", 8, r1=.035)
    S.cyl((.28, 0, .58), (.47, 0, .72), .09, "dog", 10); S.sphere((.52, 0, .74), .115, "dog", 14); S.cyl((.55, 0, .72), (.74, 0, .66), .065, "dog", 10, r1=.045); S.sphere((.745, 0, .665), .03, "dark", 8)
    for b in (-.07, .07): S.cyl((.47, b, .8), (.44, b * 1.3, .94), .045, "dog", 6, r1=.005)
    S.cyl((-.32, 0, .56), (-.56, 0, .74), .035, "dog", 8, r1=.015); S.cyl((.33, 0, .6), (.38, 0, .66), .115, "vest", 14); S.pop()

def parcel(S, c, size=(.2, .13, .06), rot=0.0, key="rust", stamp=True):
    S.push(c, rot); x, y, z = size; S.box((0, 0, 0), size, key, z0=True)
    for u in (-.36, .36): S.box((u * x, 0, -.004 * z), (x * .13, y * 1.012, z * 1.014), "rust2", z0=True)
    if stamp: S.vcyl((0, 0, z * .99), min(x, y) * .27, z * .03, "tape", 28); S.vcyl((0, 0, z * 1.0), min(x, y) * .17, z * .03, key, 6)
    S.pop()

def ship_box(S, c, L=6.06, W=2.44, H=2.59, key="navy", rot=0.0, ribs=True, marks=True):
    """closed container, c = centre of the bottom"""
    S.push(c, rot); S.box((0, 0, .08), (L - .12, W - .12, H - .16), key, z0=True)
    for sx in (-1, 1):
        for sy in (-1, 1): S.box((sx * (L / 2 - .08), sy * (W / 2 - .08), 0), (.16, .16, H), key, z0=True)
    for sy in (-1, 1):
        for z in (0, H - .14): S.box((0, sy * (W / 2 - .05), z), (L, .1, .14), key, z0=True)
        if ribs:
            n = int(L / .3)
            for i in range(n): S.box((-L / 2 + .3 + i * (L - .6) / (n - 1), sy * (W / 2 - .055), .14), (.13, .07, H - .28), key, z0=True)
    for sx in (-1, 1):
        for z in (0, H - .14): S.box((sx * (L / 2 - .05), 0, z), (.1, W, .14), key, z0=True)
        for y in (-.75, -.3, .3, .75): S.cyl((sx * L / 2, y, .16), (sx * L / 2, y, H - .16), .03, "pale", 8)
    S.pop()

def cartons(S, x0, y0, nx, ny, nz, z=0.0, b=(.5, .4, .24), skip=()):
    for i in range(nx):
        for j in range(ny):
            for k in range(nz):
                if (i, j, k) in skip: continue
                c = (x0 + (i + .5) * b[0], y0 + (j + .5) * b[1], z + k * b[2]); S.box(c, (b[0] - .014, b[1] - .014, b[2] - .012), "card", z0=True)
                S.box((c[0], c[1], c[2] + b[2] * .62), (b[0] - .006, b[1] - .006, b[2] * .28), "card2", z0=True)
                S.box((c[0], c[1] - b[1] / 2, c[2] + .05), (.2, .02, .07), "ban2", z0=True); S.box((c[0] + b[0] / 2, c[1], c[2] + .05), (.02, .16, .07), "ban2", z0=True)

def finger(S, base, d, up, L=2.0, r=.19, bend=1.25, key="ban1", seg=12, n=14):
    """one banana: a tapered tube that leaves `base` along d and bends toward `up`"""
    bm, tipk = S._bm(key), S._bm("bantip"); d, up = Vector(d).normalized(), Vector(up).normalized(); side = d.cross(up).normalized(); rad = L / bend; rings = []
    prof = lambda t: r * (.30 if t < .06 else min(1, .30 + (t - .06) / .16 * .7) if t < .22 else 1 if t < .8 else max(.24, 1 - ((t - .8) / .2) ** 2 * .76))
    for i in range(n + 1):
        t = i / n; a = bend * t; c = Vector(base) + d * rad * math.sin(a) + up * rad * (1 - math.cos(a)); nrm = -d * math.sin(a) + up * math.cos(a)
        rings.append([bm.verts.new(S.P(c + (nrm * math.cos(2 * PI * k / seg) + side * math.sin(2 * PI * k / seg)) * prof(t) * (1 + .035 * math.cos(10 * PI * k / seg)))) for k in range(seg)])
    for p, q in zip(rings, rings[1:]):
        for k in range(seg): bm.faces.new((p[k], p[(k + 1) % seg], q[(k + 1) % seg], q[k]))
    bm.faces.new(rings[0][::-1]); bm.faces.new(rings[-1])
    a = bend; c = Vector(base) + d * rad * math.sin(a) + up * rad * (1 - math.cos(a)); t = d * math.cos(a) + up * math.sin(a); S.cyl(tuple(c - t * .02), tuple(c + t * .07), r * .23, "bantip", 8)

def hand(S, x, y, z, n=6, rot=0.0, key="ban1", L=2.0, r=.19):
    """a hand of bananas, crown at the origin, fingers arching over toward +y"""
    S.push((x, y, z), rot)
    for i in range(n):
        u = (i - (n - 1) / 2); a = u * .055; finger(S, (u * r * 1.55, .02, .02 * abs(u)), (math.sin(a), 1, .62), (0, .25, -1), L * R.uniform(.94, 1.04), r * R.uniform(.95, 1.04), 1.35, R.choice((key, key, "ban2", "ban3" if key == "ban2" else "ban1")))
    w = n * r * .72
    bmesh.ops.create_uvsphere(S._bm("ban2"), u_segments=28, v_segments=14, radius=1, matrix=S.T @ Matrix.Translation((0, .03, .02)) @ Matrix.Diagonal((w * 1.22, .2, .16, 1)))
    S.cyl((0, -.08, .03), (0, -.3, .09), .13, "ban2", 16, r1=.1); S.cyl((0, -.296, .089), (0, -.315, .094), .096, "bantip", 16); S.pop()

def container():
    S = S_(); L, W, H = 9.0, 2.44, 2.75; x0, x1 = -L / 2, L / 2
    S.box((.7, .8, -.5), (19, 13.4, 1.0), "concrete2"); S.box((.7, .8, -1.45), (19, 13.4, .9), "soil"); S.box((.7, .8, .0), (18.98, 13.38, .02), "concrete")
    for y in (-3.1,): S.box((.7, y - 1.6, .015), (18.9, .12, .012), "line")
    # floor, roof, back wall, blind end; the long side facing the viewer is cut away
    S.box((0, 0, .02), (L, W, .16), "navy2", z0=True); S.box((0, 0, .18), (L - .1, W - .1, .05), "inner", z0=True)
    S.box((0, W / 2 - .05, .1), (L, .1, H - .1), "navy", z0=True); S.box((0, W / 2 - .13, .2), (L - .1, .07, H - .3), "inner", z0=True)
    S.box((x0 + .05, 0, .1), (.1, W, H - .1), "navy", z0=True); S.box((x0 + .14, 0, .2), (.07, W - .1, H - .3), "inner", z0=True)
    cut = x0 + 2.5
    S.box(((x0 + cut) / 2, -W / 2 + .05, .1), (cut - x0, .08, H - .1), "navy", z0=True); S.box(((x0 + cut) / 2, -W / 2 + .12, .2), (cut - x0, .06, H - .3), "inner", z0=True)
    for i in range(9): S.box((x0 + .22 + i * .27, -W / 2 + .0, .2), (.13, .07, H - .4), "navy", z0=True)
    for y in (-W / 2 + .06, W / 2 - .06):
        for z in (.02, H - .12): S.box((0, y, z), (L, .14, .16), "navy2", z0=True)
        for x in (x0 + .08, x1 - .08): S.box((x, y, 0), (.18, .16, H + .04), "navy2", z0=True)
    for z in (.02, H - .12): S.box((x1 - .06, 0, z), (.14, W, .16), "navy2", z0=True)
    # roof kept over the closed part, bows over the open one
    S.box(((x0 + cut) / 2, 0, H - .04), (cut - x0, W, .08), "navy", z0=True)
    for i in range(4): S.box((cut + 1.25 + i * 1.32, 0, H - .06), (.09, W, .09), "navy2", z0=True)
    # doors, folded open
    for sy, a in ((-1, -1.92), (1, 1.75)):
        S.push((x1, sy * (W / 2 - .02), .16), a + PI / 2 * (1 if sy < 0 else -1) * 1 + (PI / 2 if sy < 0 else -PI / 2)); S.pop()
    for sy, a in ((-1, math.radians(-22)), (1, math.radians(38))):
        S.push((x1 + .02, sy * (W / 2 - .02), .14), a); S.box((W / 4, 0, 0), (W / 2 - .04, .08, H - .28), "navy", z0=True); S.box((W / 4, .055 * (-sy), .05), (W / 2 - .12, .04, H - .4), "inner", z0=True)
        for u in (.35, .8): S.cyl((u, sy * .07, .1), (u, sy * .07, H - .4), .028, "pale", 8); S.box((u, sy * .09, .95), (.3, .03, .05), "pale", z0=True)
        S.pop()
    # pallets: 1.0 deep, 2 rows
    px = [cut + .42 + i * 1.13 for i in range(5)]
    for i, x in enumerate(px + [x0 + .75, x0 + 1.9]):
        for row, y in enumerate((-1.02, .06)):
            for d in (.05, .45, .85): S.box((x + .5, y + d + .03, .23), (1.0, .1, .1), "wood", z0=True)
            S.box((x + .5, y + .48, .33), (1.02, .96, .03), "wood", z0=True)
            nz = 8; skip = ()
            if i == 2 and row == 0: skip = [(a, b, k) for a in (0, 1) for b in (0, 1) for k in range(1, 7)]
            if i == 3 and row == 0: nz = 7
            cartons(S, x, y + .08, 2, 2, nz, .36, skip=skip)
            if skip:   # the load behind the fruit
                for k in range(12):
                    for a in range(4):
                        for b in range(3): parcel(S, (x + .135 + a * .245, y + .08 + .13 + b * .265, .36 + .24 + k * .12), (.235, .25, .112), stamp=False)
    # one carton on the quay, opened
    S.push((1.0, -2.75, 0), .2)
    for i in range(3): S.box((0, -.4 + i * .4, 0), (1.25, .1, .1), "wood", z0=True)
    S.box((0, 0, .1), (1.25, 1.0, .04), "wood", z0=True); cartons(S, -.55, -.42, 1, 2, 1, .14); parcel(S, (.3, -.2, .14), (.3, .22, .12), .1); parcel(S, (.3, .15, .14), (.3, .22, .12), -.08); parcel(S, (.3, -.02, .262), (.3, .22, .12), .35); S.pop()
    person(S, 4.0, -3.0, -1.0); dog(S, 2.75, -3.35, 2.9); S.tube([(2.41, -3.27, .78), (2.75, -3.2, .84), (3.2, -3.02, .8), (3.72, -2.8, .88)], .014, "dark"); person(S, -1.9, -2.9, .5, "pale")
    for k, (x, key, key2) in enumerate(((-6.2, "pale", "slate"), (.1, "slate", "pale"), (6.4, "pale", "teal"))):
        ship_box(S, (x, 5.1, 0), key=key); ship_box(S, (x, 5.1, 2.62), key=key2) if k != 2 else None
    return S, dict(ortho=12.9, az=-52, el=27, target=(.55, -.3, 1.2), bevel=.012)

def box():
    S = S_(); L, W, H, t = 5.4, 4.0, 2.7, .09
    S.box((1.3, -.3, -.3), (12.6, 8.4, .6), "ground"); S.box((1.3, -.3, -.75), (12.6, 8.4, .3), "ground2")
    # carton: back, left end and floor whole, front and right end cut down to a step
    S.box((0, 0, 0), (L, W, t), "card", z0=True); S.box((0, W / 2 - t / 2, 0), (L, t, H), "card", z0=True); S.box((-L / 2 + t / 2, 0, 0), (t, W, H), "card", z0=True)
    S.box((0, W / 2 - t * 1.05, .02), (L - .1, .02, H - .04), "cardin", z0=True); S.box((-L / 2 + t * 1.05, 0, .02), (.02, W - .1, H - .04), "cardin", z0=True)
    S.box((-L / 2 + .62, -W / 2 + t / 2, 0), (1.24, t, H), "card", z0=True); S.box((0, -W / 2 + t / 2, 0), (L, t, .3), "card", z0=True)
    S.box((L / 2 - t / 2, W / 2 - .5, 0), (t, 1.0, H), "card", z0=True); S.box((L / 2 - t / 2, 0, 0), (t, W, .3), "card", z0=True)
    S.box((-L / 2 + .62, -W / 2 - .01, 1.0), (.8, .02, .62), "ban1", z0=True); S.box((-L / 2 + .62, -W / 2 - .02, 1.12), (.5, .02, .1), "label", z0=True); S.box((-L / 2 + .62, -W / 2 - .02, 1.32), (.62, .02, .16), "label", z0=True)
    # parcels in two layers
    for k in range(2):
        for i in range(4):
            for j in range(3): parcel(S, (-L / 2 + .78 + i * 1.27, -W / 2 + .74 + j * 1.25, t + k * .56), (1.2, 1.18, .53))
    z = t + 1.16; S.box((0, 0, z - .02), (L - .24, W - .24, .03), "paper" if "paper" in g.MAT else "tape", z0=True)
    # two rows of hands, crowns in the middle, fingers arching over
    for j, (y, rot) in enumerate(((.42, PI), (.05, 0.0))):
        for i in range(4): hand(S, -L / 2 + .8 + i * 1.27, y + (-.35 if j == 0 else .3), z + .52, 4, rot + R.uniform(-.05, .05), "ban1" if (i + j) % 2 else "ban2", L=1.95, r=.2)
    for i in range(3): hand(S, -L / 2 + 1.35 + i * 1.32, .1 + .25 * (-1) ** i, z + 1.02, 4, (PI if i % 2 else 0) + R.uniform(-.1, .1), "ban2" if i % 2 else "ban1", L=1.85, r=.2)
    # lid leaning, one hand and one opened parcel on the ground
    hand(S, 4.55, .05, .55, 5, -2.3, "ban3", L=2.0, r=.21); parcel(S, (3.55, -2.3, 0), (1.2, 1.18, .53), .35); parcel(S, (3.62, -2.2, .53), (1.2, 1.18, .53), .1)
    return S, dict(ortho=10.9, az=-58, el=30, target=(.95, -.2, 1.05), bevel=.02)

def port():
    S = S_(); S.box((0, 30, -4), (230, 96, 8), "concrete"); S.box((0, 30, -11), (230, 96, 6), "soil"); S.box((0, -78, -9), (330, 120, 5), "sea"); pass
    # ship along the quay
    S.push((6, -37, -6.5)); hw, HL = 13, 82; bm = S._bm("hull"); P = [(-HL, -hw), (HL - 26, -hw), (HL - 8, -hw * .6), (HL, 0), (HL - 8, hw * .6), (HL - 26, hw), (-HL, hw)]
    for z0, z1, key, f in ((0, 2.2, "hull2", .94), (2.2, 11, "hull", 1)):
        bm = S._bm(key); lo = [bm.verts.new(S.P((x * (f if x > 0 else 1), y * f, z0))) for x, y in P]; hi = [bm.verts.new(S.P((x, y, z1))) for x, y in P]
        for a in range(len(P)): b = (a + 1) % len(P); bm.faces.new((lo[a], lo[b], hi[b], hi[a]))
        bm.faces.new(hi); bm.faces.new(lo[::-1])
    keys = ("pale", "slate", "navy", "pale", "slate", "teal", "pale", "navy")
    for bx in range(9):
        if bx == 1: continue
        for r in range(8):
            h = R.choice((2, 3, 3, 4)) if bx != 5 else (1 if r > 2 else 2)
            for k in range(h): S.box((-HL + 12 + bx * 14.2, -hw + 3 + r * 2.9, 11 + k * 2.8), (12.6, 2.6, 2.65), R.choice(keys), z0=True)
    S.box((-HL + 26, 0, 11), (9, 22, 20), "white", z0=True); S.box((-HL + 26, 0, 31), (8, 27, 3.4), "white", z0=True); S.box((-HL + 30.2, 0, 32), (.3, 24, 1.5), "dark", z0=True); S.vcyl((-HL + 21, 0, 25), 2, 12, "rust", 20); S.pop()
    # two gantry cranes, the near one holds the marked container
    for cx, trolley in ((12, -33),):
        S.push((cx, 0, 0))
        for x in (-9, 9):
            for y in (-13, 9): S.box((x, y, 0), (1.7, 1.7, 40), "navy", z0=True); S.box((x, y, 0), (4.6, 2.2, 1.8), "dark", z0=True)
            S.box((x, -2, 14), (1.4, 22, 1.5), "navy", z0=True); S.cyl((x, -13, 15), (x, 9, 39), .5, "navy", 8)
        for y in (-13, 9): S.box((0, y, 38), (18, 1.5, 1.8), "navy", z0=True)
        for x in (-4, 4): S.box((x, -16, 40), (1.5, 78, 2.2), "navy", z0=True)
        for y in (-54, -34, -14, 6, 22): S.box((0, y, 40.4), (8, .8, 1.2), "navy", z0=True)
        for x in (-4, 4): S.cyl((x, -13, 40), (x * .3, -8, 58), .7, "navy", 8); S.cyl((x, 9, 40), (x * .3, -8, 58), .7, "navy", 8); S.cyl((x * .3, -8, 58), (x, -50, 42), .3, "slate", 6); S.cyl((x * .3, -8, 58), (x, -32, 42), .3, "slate", 6)
        S.box((0, 16, 42.2), (8, 9, 5), "slate", z0=True); S.box((0, trolley, 38.2), (7, 5, 1.8), "slate", z0=True); S.box((5.6, trolley + 3.4, 35.4), (2, 2.2, 2.6), "white", z0=True)
        if cx == 12:
            for x in (-4.5, 4.5):
                for y in (-.9, .9): S.cyl((x * .5, trolley + y, 38.2), (x, trolley + y, 27.4), .12, "dark", 6)
            S.box((0, trolley, 26.8), (12, 2.2, .7), "line", z0=True); ship_box(S, (0, trolley, 23.2), 12.19, 3.2, 3.5, "rust")
        S.pop()
    # yard
    for bx in range(11):
        for ry in range(3):
            for r in range(5):
                for k in range(R.choice((1, 2, 3, 3, 4))): S.box((-92 + bx * 14.6, 24 + ry * 17.5 + r * 2.9, k * 2.8), (12.6, 2.6, 2.65), R.choice(keys), z0=True)
    for x in (-70, -18, 38, 66):
        S.push((x, 14.5, 0)); S.box((0, 0, 1), (13, 2.6, .5), "dark", z0=True); S.box((8.2, 0, .8), (2.6, 2.6, 3), "white", z0=True); S.box((0, 0, 1.5), (12.4, 2.6, 2.7), R.choice(("pale", "slate")), z0=True) if x != 38 else None
        for u in (-5, -3.6, 5, 8.2): S.cyl((u, -1.35, .7), (u, 1.35, .7), .7, "dark", 12)
        S.pop()
    for y in (12.2, 18.6): S.box((0, y, .02), (226, .5, .05), "line")
    return S, dict(ortho=128, az=-57, el=29, target=(8, -10, 20), bevel=.12)

def kilo():
    """the same kilogram at four places; one bundle of notes = 1,000 euros, so the piles hold 1, 2, 25 and 75 bundles"""
    S = S_(); S.box((0, 0, -.3), (16.4, 6.4, .6), "ground"); S.box((0, 0, -.75), (16.4, 6.4, .3), "ground2")
    bw, bd, bh = 1.75, .8, .27
    def bundle(x, y, z, rot=0.0):
        S.push((x, y, z), rot); S.box((0, 0, 0), (bw - .04, bd - .04, bh - .02), "note", z0=True)
        for u in (.3, .7): S.box((0, 0, bh * u - .01), (bw - .02, bd - .02, .02), "note2", z0=True)
        S.box((0, 0, -.002), (.32, bd - .012, bh - .012), "band", z0=True); S.pop()
    for n, x in ((1, -6.2), (2, -3.5), (25, -.4), (75, 4.5)):
        for k in range(n):
            lay, idx = divmod(k, 5 if n > 2 else 1); bundle(x + R.uniform(-.03, .03), (1.6 - idx * bd) if n > 2 else -1.6, lay * bh, R.uniform(-.02, .02))
        top = math.ceil(n / (5 if n > 2 else 1)) * bh; parcel(S, (x, -1.2 if n > 2 else -1.6, top), (1.5, 1.0, .5), .06)
    return S, dict(ortho=15.8, az=-58, el=25, target=(-.35, .2, 1.1), bevel=.016)

a = rt.args({"samples": 160, "res": "1200x800"}); name = a.name; S, v = {"container": container, "box": box, "port": port, "kilo": kilo}[name.split("-")[0]]()
g.setup((a.width, a.height), a.samples, v["ortho"], v["az"], v["el"], v["target"], dist=v.get("dist", 400)); S.commit()
for o in bpy.data.objects:
    if o.type != "MESH": continue
    if o.name.startswith("ban") or o.name in ("skin", "dog"):
        for p in o.data.polygons: p.use_smooth = True
        continue
    m = o.modifiers.new("b", "BEVEL"); m.width, m.segments, m.limit_method, m.angle_limit = v["bevel"], 2, "ANGLE", math.radians(50); m.use_clamp_overlap = True
a.opaque = True; rt.setup(a); rt.render(a)
