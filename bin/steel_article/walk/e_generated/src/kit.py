"""Small mesh kit for the steelworks blockout: everything of one material is one mesh. Units are metres, z is up."""
import bpy, math, random
import numpy as np
from mathutils import Vector, Matrix
ACC = {}; MATS = {}
C = dict(concrete=(.50,.49,.47), floor=(.30,.29,.28), wall=(.62,.63,.64), steel=(.27,.30,.33), dark=(.085,.09,.10), rust=(.30,.145,.085), brick=(.42,.20,.13),
         ore=(.33,.095,.05), ore2=(.42,.17,.08), coal=(.022,.022,.025), yellow=(.78,.50,.05), white=(.80,.80,.78), water=(.10,.22,.28), pipe=(.45,.47,.48),
         sand=(.40,.33,.25), green=(.12,.26,.20), blue=(.07,.16,.32), silver=(.62,.63,.65), coil=(.22,.27,.34), skin=(.75,.42,.12), graphite=(.05,.05,.055),
         roof=(.36,.38,.40), hull=(.20,.055,.045), slab=(.33,.20,.16), grass=(.16,.20,.10), copper=(.55,.24,.12), steam=(.93,.94,.95))
E = dict(hot=((1,.23,.025),5), white_hot=((1,.62,.22),9), red_hot=((1,.09,.012),2.4), slag=((1,.34,.05),4), dull=((.55,.05,.01),.9), lamp=((1,.93,.8),6), jet=((.62,.82,.95),.55), spark=((1,.7,.25),14))


def mat(n):
    if n in MATS: return MATS[n]
    m = bpy.data.materials.new(n); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    if n in E:
        c, s = E[n]; b.inputs['Base Color'].default_value = (*c, 1); b.inputs['Emission Color'].default_value = (*c, 1); b.inputs['Emission Strength'].default_value = s
    else:
        b.inputs['Base Color'].default_value = (*C[n], 1); b.inputs['Roughness'].default_value = .25 if n == 'water' else .45 if n in ('silver', 'coil', 'steel') else .75
        if n in ('silver', 'coil'): b.inputs['Metallic'].default_value = .6
    MATS[n] = m; return m


def add(m, v, f, smooth=False):
    A = ACC.setdefault(m, [[], [], [], 0]); v = np.asarray(v, float).reshape(-1, 3)
    A[0].append(v); A[1] += [tuple(i + A[3] for i in q) for q in f]; A[2] += [smooth] * len(f); A[3] += len(v)


def flush():
    for m, (v, f, s, _) in ACC.items():
        me = bpy.data.meshes.new(m); me.from_pydata(np.concatenate(v).tolist(), [], f); me.polygons.foreach_set('use_smooth', s); me.materials.append(mat(m)); me.update()
        bpy.context.scene.collection.objects.link(bpy.data.objects.new(m, me))
    ACC.clear()


def rot(axis, deg): return np.array(Matrix.Rotation(math.radians(deg), 3, axis))


CUBE = np.array([[x, y, z] for x in (-.5, .5) for y in (-.5, .5) for z in (-.5, .5)]); CF = [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]


def box(m, c, s, R=None):
    v = CUBE * np.array(s, float)
    if R is not None: v = v @ np.asarray(R).T
    add(m, v + np.array(c, float), CF)


def bx(m, x0, x1, y0, y1, z0, z1): box(m, ((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), (x1 - x0, y1 - y0, z1 - z0))


def frame(d):
    d = np.array(d, float); d /= np.linalg.norm(d); a = np.array([0, 0, 1.]) if abs(d[2]) < .95 else np.array([1., 0, 0])
    u = np.cross(a, d); u /= np.linalg.norm(u); return u, np.cross(d, u), d


def lathe(m, prof, base=(0, 0, 0), axis=(0, 0, 1), n=40, a0=0, a1=360, caps=True, u0=None):
    """prof: [(radius, height along axis)]; a0..a1 leaves a sector out (cutaway)."""
    base = np.array(base, float); u, w, d = frame(axis)
    if u0 is not None: u = np.array(u0, float); w = np.cross(d, u)
    full = a1 - a0 >= 360; k = n if full else n + 1; th = np.radians(np.linspace(a0, a1, n + 1))[:k]
    ring = np.cos(th)[:, None] * u + np.sin(th)[:, None] * w
    for (r0, h0), (r1, h1) in zip(prof[:-1], prof[1:]):
        v = np.concatenate([base + ring * r0 + d * h0, base + ring * r1 + d * h1])
        add(m, v, [(i, (i + 1) % k, k + (i + 1) % k, k + i) for i in range(n if full else n)], True)
    if caps:
        for r, h, s in ((prof[0][0], prof[0][1], -1), (prof[-1][0], prof[-1][1], 1)):
            if r > 1e-3:
                add(m, np.concatenate([base + ring * r + d * h, [base + d * h]]), [((i, (i + 1) % k, k) if s > 0 else ((i + 1) % k, i, k)) for i in range(n)])


def cyl(m, p, q, r, r2=None, n=20, caps=True):
    p, q = np.array(p, float), np.array(q, float); L = np.linalg.norm(q - p)
    if L > 1e-6: lathe(m, [(r, 0), (r if r2 is None else r2, L)], p, q - p, n, caps=caps)


def ball(m, c, r, n=16, sz=1):
    k = n // 2; lathe(m, [(max(1e-4, r * math.sin(math.pi * i / k)), -r * sz * math.cos(math.pi * i / k)) for i in range(k + 1)], c, n=n, caps=False)


def pipe(m, pts, r, n=18):
    for a, b in zip(pts[:-1], pts[1:]): cyl(m, a, b, r, n=n, caps=False)
    for p in pts: ball(m, p, r * 1.02, n)


def bar(m, p, q, t):
    p, q = np.array(p, float), np.array(q, float); u, w, d = frame(q - p)
    box(m, (p + q) / 2, (t, t, np.linalg.norm(q - p)), np.stack([u, w, d], 1))


def truss(m, p, q, w=1.5, h=1.5, n=8, t=.18, up=(0, 0, 1)):
    p, q = np.array(p, float), np.array(q, float); d = (q - p) / np.linalg.norm(q - p); up = np.array(up, float); s = np.cross(d, up); s /= np.linalg.norm(s); up = np.cross(s, d)
    P = lambda i, a, b: p + (q - p) * i / n + s * w / 2 * a + up * h / 2 * b
    for a in (-1, 1):
        for b in (-1, 1): bar(m, P(0, a, b), P(n, a, b), t)
    for i in range(n):
        for a in (-1, 1): bar(m, P(i, a, -1 if i % 2 else 1), P(i + 1, a, 1 if i % 2 else -1), t * .7); bar(m, P(i, a, -1), P(i, a, 1), t * .6)
        for b in (-1, 1): bar(m, P(i, -1, b), P(i, 1, b), t * .6); bar(m, P(i, -1 if i % 2 else 1, b), P(i + 1, 1 if i % 2 else -1, b), t * .5)


def rail(p, q, m='yellow', h=1.1):
    p, q = np.array(p, float), np.array(q, float); n = max(1, int(np.linalg.norm(q - p) / 2)); z = np.array([0, 0, 1.])
    for i in range(n + 1): bar(m, p + (q - p) * i / n, p + (q - p) * i / n + z * h, .07)
    for k in (.55, 1): bar(m, p + z * h * k, q + z * h * k, .07)


def deck(x0, x1, y0, y1, z, m='steel', sides='nesw', t=.25):
    bx(m, x0, x1, y0, y1, z - t, z)
    for s, a, b in (('s', (x0, y0, z), (x1, y0, z)), ('n', (x0, y1, z), (x1, y1, z)), ('w', (x0, y0, z), (x0, y1, z)), ('e', (x1, y0, z), (x1, y1, z))):
        if s in sides: rail(a, b)


def stairs(p, q, w=1.2, m='steel'):
    p, q = np.array(p, float), np.array(q, float); n = max(3, int((q[2] - p[2]) / .3)); h = q - p; h[2] = 0; h /= np.linalg.norm(h); s = np.array([-h[1], h[0], 0]) * w / 2
    R = np.stack([s / (w / 2), h, [0, 0, 1]], 1)
    for i in range(n): box(m, p + (q - p) * (i + .5) / n, (w, .32, .06), R)
    for k in (-1, 1): bar(m, p + s * k, q + s * k, .16); bar('yellow', p + s * k + [0, 0, 1], q + s * k + [0, 0, 1], .07)


def man(x, y, z=0, m='skin', hd=0):
    cyl('dark', (x - .13, y, z), (x - .13, y, z + .85), .11, n=8); cyl('dark', (x + .13, y, z), (x + .13, y, z + .85), .11, n=8)
    cyl(m, (x, y, z + .8), (x, y, z + 1.5), .27, .22, n=10); ball('yellow', (x, y, z + 1.7), .16, 10)
    for s in (-1, 1): cyl(m, (x + s * .27, y, z + 1.42), (x + s * .36, y + .1, z + .85), .08, n=6)


def pile(m, x0, x1, y0, y1, h, seed=0, cones=True):
    """long heap with a wavy crest"""
    r = random.Random(seed); ny = max(8, int((y1 - y0) / 4)); nx = 12; v = []; w = (x1 - x0) / 2; cx = (x0 + x1) / 2
    for j in range(ny + 1):
        y = y0 + (y1 - y0) * j / ny; e = min(1, min(j, ny - j) * (y1 - y0) / ny / (w * .9)); hh = h * e * (1 + .06 * math.sin(j * 1.9 + seed) + r.uniform(-.03, .03)); ww = w * (.35 + .65 * e)
        for i in range(nx + 1):
            t = -1 + 2 * i / nx; z = hh * max(0, 1 - abs(t) ** 1.12); v.append((cx + ww * t + r.uniform(-.3, .3), y + r.uniform(-.5, .5), max(0, z + (r.uniform(-.25, .25) if 0 < i < nx else 0))))
    add(m, v, [(j * (nx + 1) + i, j * (nx + 1) + i + 1, (j + 1) * (nx + 1) + i + 1, (j + 1) * (nx + 1) + i) for j in range(ny) for i in range(nx)])


def rubble(m, c, s, n, r=.3, seed=1):
    g = random.Random(seed)
    for _ in range(n):
        q = r * g.uniform(.5, 1.3); v = np.array([[(x * (1 + g.uniform(-.5, .25))) for x in w] for w in CUBE]) * (q * g.uniform(.8, 1.5), q * g.uniform(.6, 1.1), q * g.uniform(.6, 1.1))
        add(m, v @ (rot('X', g.uniform(0, 360)) @ rot('Z', g.uniform(0, 360)) @ rot('Y', g.uniform(0, 360))).T + [c[i] + g.uniform(-.5, .5) * s[i] for i in range(3)], [(a, b, c_) for a, b, c_, d in CF] + [(a, c_, d) for a, b, c_, d in CF])


def cloud(c, s, n=26, seed=3, r=3.):
    g = random.Random(seed)
    for _ in range(n): ball('steam', [c[i] + g.gauss(0, .3) * s[i] for i in range(3)], r * g.uniform(.6, 1.3), 18)


def hall(x0, x1, y0, y1, h, bay=10, wall='nw', crane=None, roof=True, m='roof'):
    n = max(1, round((y1 - y0) / bay))
    for i in range(n + 1):
        y = y0 + (y1 - y0) * i / n
        for x in (x0, x1):
            bar(m, (x, y, 0), (x, y, h), .8); bar(m, (x, y - .5, 0), (x, y - .5, h * .8), .4)
        if roof: truss(m, (x0, y, h), (x1, y, h), .8, 2.4, max(4, int((x1 - x0) / 4)), .28)
    for x in (x0, x1): bx(m, x - .5, x + .5, y0, y1, h * .78, h * .78 + 1.1)
    if roof:
        bx('wall', x0, x1, y0, y1, h + 1.4, h + 1.7)
        for i in range(n): bx('lamp', (x0 + x1) / 2 - .8, (x0 + x1) / 2 + .8, y0 + (y1 - y0) * (i + .3) / n, y0 + (y1 - y0) * (i + .7) / n, h + 1.3, h + 1.38)
    if 'n' in wall: bx('wall', x0, x1, y1 + .5, y1 + .8, 0, h + 1.5)
    if 'w' in wall: bx('wall', x0 - .9, x0 - .6, y0, y1, 0, h + 1.5)
    if 'e' in wall: bx('wall', x1 + .6, x1 + .9, y0, y1, 0, h + 1.5)
    if crane is not None:
        z = h * .78 + 1.6
        for d in (-1.6, 1.6): bx('yellow', x0, x1, crane + d - .5, crane + d + .5, z, z + 2)
        bx('dark', (x0 + x1) / 2 - 2.2, (x0 + x1) / 2 + 2.2, crane - 2.6, crane + 2.6, z + 2, z + 3.4)


def track(x, y0, y1, z=0, g=1.44):
    for s in (-1, 1): bx('steel', x + s * g / 2 - .05, x + s * g / 2 + .05, y0, y1, z + .12, z + .3)
    for i in range(int((y1 - y0) / .8)): bx('dark', x - 1.25, x + 1.25, y0 + i * .8, y0 + i * .8 + .26, z, z + .13)
