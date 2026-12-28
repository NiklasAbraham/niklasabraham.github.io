"""Stations 1 to 4: harbour, coke ovens, sinter plant, blast furnace."""
from lib import *

def s1():
    k = K('s01_harbour', 1)
    k.bx(-420, 620, 30, 520, -4.2, -4, 'water'); k.bx(-420, 230, 27.5, 30, -6, .35, 'concrete')
    for x in np.arange(-150, 60, 6): k.box((x, 30.4, -1.4), (.9, .9, 3), 'dark'); 
    for x in np.arange(-150, 60, 18): k.cyl((x + 3, 28.6, .35), (x + 3, 28.6, 1.0), .28, 'yellow', 12); k.cyl((x + 3, 28.6, 1.0), (x + 3, 28.6, 1.15), .42, 'yellow', 12)
    # bulk carrier along the quay: hull, hatches, superstructure aft
    hx0, hx1, hy0, hy1 = -170, 74, 33, 66
    P = lambda z, f: [(hx0 + (1 - f) * 6, hy0 + 2 * (1 - f)), (hx1 - 22, hy0 + 1.0 * (1 - f)), (hx1 - 8 + 4 * f, hy0 + 8), (hx1 + 8 * f, (hy0 + hy1) / 2), (hx1 - 8 + 4 * f, hy1 - 8), (hx1 - 22, hy1 - 1.0 * (1 - f)), (hx0 + (1 - f) * 6, hy1 - 2 * (1 - f))]
    for z0, f0, z1, f1, m in ((-4.5, .3, 1.5, .8, 'red'), (1.5, .8, 11, 1., 'soot')):
        a, b = P(z0, f0), P(z1, f1); n = len(a); k.add(m, [(*p, z0) for p in a] + [(*p, z1) for p in b], [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)])
    k.add('red', [(*p, 11) for p in P(11, 1.)], [tuple(range(7))]); k.rail([(*p, 11) for p in P(11, 1.)[:4]], mat='white', post=3)
    for i in range(7): x = -122 + i * 25; k.box((x, 49.5, 11), (17, 17, 1.8), 'red', base=True); k.box((x, 49.5, 12.7), (15.4, 15.4, .4), 'ore', base=True); [k.box((x + q * 11.5, 49.5, 12.8), (5, 18, .5), 'steel2', base=True) for q in (-1, 1)]; k.cyl((x + 12.5, 37, 11), (x + 12.5, 37, 17), .3, 'yellow', 8)
    k.box((-155, 49.5, 11), (16, 30, 14), 'white', base=True); k.box((-153, 49.5, 25), (12, 34, 3), 'white', base=True); k.box((-160, 49.5, 25), (7, 9, 9), 'blue', base=True)
    for z in (13, 16, 19, 22): k.box((-146.9, 49.5, z), (.1, 26, 1.1), 'glass', base=True)
    k.box((-146.9, 49.5, 26), (.1, 32, 1.4), 'glass', base=True)
    # grab unloaders on rails
    for y in (9, 26): k.bar((-160, y, .45), (60, y, .45), .1, .16, 'machined')
    for ux, tr in ((-58, .78), (18, .3)):
        for x in (-9, 9):
            for y in (9, 26):
                k.bar((ux + x, y, 1.6), (ux + x, y, 27), 1.3, 1.6, 'blue'); k.box((ux + x, y, 1.0), (7, 1.2, 1.2), 'dark'); [k.cyl((ux + x + d, y - .4, .8), (ux + x + d, y + .4, .8), .4, 'machined', 12) for d in (-2.7, -1.6, 1.6, 2.7)]
            k.bar((ux + x, 9, 8), (ux + x, 26, 8), 1., 1.2, 'blue'); k.bar((ux + x, 9, 8), (ux + x, 26, 26), .7, .7, 'blue'); k.bar((ux + x, 26, 27), (ux + x * .4, 20, 47), .7, .7, 'blue')
        for y in (9, 26): k.bar((ux - 9, y, 26.6), (ux + 9, y, 26.6), 1.2, 1.6, 'blue'); k.bar((ux - 9, y, 8), (ux + 9, y, 8), 1., 1.2, 'blue')
        for q in (-3, 3):
            k.truss((ux + q, -12, 28), (ux + q, 66, 28), 3.2, 'blue', 4, .5); k.bar((ux + q, 20, 47), (ux + q, 62, 31.2), .22, .22, 'dark'); k.bar((ux + q, 20, 47), (ux + q, 44, 31.2), .22, .22, 'dark'); k.bar((ux + q, 20, 47), (ux + q, -10, 31.2), .22, .22, 'dark')
        for y in np.arange(-12, 67, 6): k.bar((ux - 3, y, 28), (ux + 3, y, 28), .3, .3, 'blue')
        k.rail([(ux + 4, -12, 28), (ux + 4, 66, 28)], post=3); k.bx(ux + 3, ux + 4.2, -12, 66, 27.9, 28, 'steel'); k.box((ux, -4, 31.5), (7, 12, 5), 'white', base=True)
        k.lathe([(1.2, 0), (5, 6), (5, 9)], 'steel2', (ux, 15, 13), n=4); k.stair((ux + 11, 9, .4), (ux + 11, 24, 14)); k.stair((ux + 11, 24, 14), (ux + 11, 9, 28))
        g = k.group(f'grab{ux}', (ux, 12 + 40 * tr, 0)); g.box((0, 0, 27.2), (5, 5, 1.2), 'yellow'); g.box((2.4, -3, 25.5), (1.8, 2.2, 2.2), 'glass')
        for a in (-1, 1):
            for b in (-1, 1): g.bar((a, b, 27), (a * .5, b * .5, 18), .06, .06, 'dark')
        g.box((0, 0, 17), (2.4, 2.4, 1.6), 'yellow'); [g.lathe([(.05, -2.2), (1.6, -1.6), (2.2, -.2), (2.1, 1.2)], 'dark', (0, 0, 15.2), a, a + 170, 12) for a in (5, 185)]; g.sphere((0, 0, 15.6), 1.8, 'ore', 12, (1, 1, .5))
        ANIM.append((g.empty, 1, lambda t, ux=ux, tr=tr: ((ux, 12 + 40 * tr + (2.2 * t if ux < 0 else -1.5 * t), 2.6 * math.sin(t * .5)), None)))
        Sparks(k, f'orefall{ux}', (ux, 15, 13.5), (0, 0, -1), 160, (1, 2), .2, (.8, 1.5), .35, mat='ore', chunk=True)
    # quay conveyor and the piles
    pile(k, -168, 40, -31, -5, 13.5, 'ore', 3, .7, cut=lambda X, Y: 1.5 + np.clip(np.hypot(X + 14, (Y + 21) * 1.0) - 6.5, 0, 40) * 1.15)
    pile(k, -168, 66, -92, -62, 13, 'coal', 8, .8); pile(k, -168, -40, -128, -98, 12, 'lime', 5, 1.2); pile(k, -34, 66, -128, -98, 12, 'ore', 6, 1.2)
    for y in (-50.5, -41.5): k.bar((-175, y, .5), (75, y, .5), .12, .2, 'machined'); [k.box((x, y, .15), (.5, 1.6, .3), 'concrete') for x in np.arange(-150, 74, 1.6)]
    k.bx(-175, 75, -47.6, -44.4, 1.2, 1.35, 'coal'); k.bar((-175, -47.8, 1.3), (75, -47.8, 1.3), .15, .35, 'steel2'); k.bar((-175, -44.2, 1.3), (75, -44.2, 1.3), .15, .35, 'steel2'); [k.ibeam((x, -47.8, 0), (x, -47.8, 1.2), .15, .15) or k.ibeam((x, -44.2, 0), (x, -44.2, 1.2), .15, .15) for x in np.arange(-150, 75, 3)]
    # bucket-wheel stacker-reclaimer: portal, slewing deck, boom with wheel, mast, counterweight
    g = k.group('reclaimer', (20, -46, 0))
    for x in (-5, 5):
        for y in (-4.5, 4.5): g.box((x, y, .7), (5, 1., 1.), 'dark'); g.bar((x, y, 1), (x * .6, y * .7, 8), .9, .9, 'yellow'); [g.cyl((x + d, y - .3, .85), (x + d, y + .3, .85), .4, 'machined', 12) for d in (-1.6, -.5, .5, 1.6)]
    g.cyl((0, 0, 7.6), (0, 0, 9), 4.4, 'yellow', 28); g.stair((8, -5, .4), (2, -5, 8))
    a = math.atan2(25, -33); u = V3(math.cos(a), math.sin(a), 0); w = V3(-u[1], u[0], 0); q = lambda s, o, z: u * s + w * o + V3(0, 0, z)
    for o in (-1.9, 1.9): g.truss(q(-4, o, 9.4), q(38, o, 7.4), 2.4, 'yellow', 2.6, .34); g.bar(q(-4, o, 10), q(-19, o, 13), .8, 1.2, 'yellow'); g.bar(q(-2, o, 9), q(-1, o, 23), .7, .7, 'yellow'); g.bar(q(-1, o, 23), q(26, o, 11.4), .16, .16, 'dark'); g.bar(q(-1, o, 23), q(12, o, 12), .16, .16, 'dark'); g.bar(q(-1, o, 23), q(-18, o, 13.6), .16, .16, 'dark')
    for s in np.arange(-3, 38, 2.6): g.bar(q(s, -1.9, 9.4 - s * .05), q(s, 1.9, 9.4 - s * .05), .25, .25, 'yellow')
    g.bar(q(-4, 0, 10.4), q(37, 0, 8.6), 1.5, .16, 'ore'); g.rail([q(-3, 2.6, 9.6), q(36, 2.6, 7.6)]); g.box(q(-19, 0, 11.6), (4.5, 5, 4), 'concrete', a, base=True); g.box(q(6, 3.6, 10.2), (3, 2.2, 2.8), 'glass', a, base=True); g.box(q(-9, 0, 13), (6, 3.4, 3), 'white', a, base=True)
    whl = g.group('wheel', tuple(q(39.5, 1.2, 8)), (0, 0, a)); R = 4.1
    whl.cyl((0, -.5, 0), (0, .5, 0), 1.1, 'dark', 20); [whl.cyl((0, y, 0), (0, y + .08, 0), R, 'yellow', 40) for y in (-.45, .4)]
    for i in range(9): b = 2 * PI * i / 9; whl.box((math.cos(b) * (R + .5), 0, math.sin(b) * (R + .5)), (1.3, 1.5, 1.6), 'rust', ry=-b); whl.box((math.cos(b) * (R + 1.2), 0, math.sin(b) * (R + 1.2)), (.15, 1.8, 1.9), 'machined', ry=-b - .3)
    ANIM.append((whl.empty, 1, lambda t: (None, (0, t * 1.0, a), 'ZYX'))); pw = V3(20, -46, 0) + q(39.5, 1.2, 0)
    Sparks(k, 'reclaim', pw + V3(-2, 1, 9), (-.2, .1, -1), 260, (.5, 2), .4, (.7, 1.3), .28, mat='ore', chunk=True, box=(4, 3, 5), floor=1.)
    # transfer house and rising gallery towards the works, trucks, posts
    gallery(k, (72, -46, 3), (96, -46, 22)); gallery(k, (96, -44, 22), (214, -44, 22)); tower(k, 96, -45, 9, 9, 27)
    k.pipes(-170, 78, -57, .6, 4, 3, 9)
    for x in range(-150, 80, 38): k.post(x, -36, 16); k.post(x, 5, 18)
    for x, y, r in ((-30, -54.5, .2), (-20, -53, 2.), (48, -37, 1.), (-70, -37, 0), (-68.6, -37.4, 2.6)): k.person(x, y, .1, r)
    truck(k, 0, -35, 0); truck(k, -96, 2, PI)
    k.flush_later = True

def truck(k, x, y, rz):
    g = k.group(f'truck{x}{y}', (x, y, 0), (0, 0, rz)); g.box((0, 0, 1.3), (8, 2.3, .4), 'dark'); g.add('yellow', [(-4, -1.6, 1.8), (2, -1.6, 1.8), (2, 1.6, 1.8), (-4, 1.6, 1.8), (-4.6, -1.9, 3.6), (2.4, -1.9, 3.6), (2.4, 1.9, 3.6), (-4.6, 1.9, 3.6)], K.BF); g.box((-1, 0, 3.4), (5.6, 3.2, .8), 'ore'); g.box((3.6, 0, 1.6), (1.9, 2.5, 2.1), 'yellow', base=True); g.box((4.1, 0, 2.6), (1., 2.54, .8), 'glass', base=True)
    for a in (-2.7, -1.2, 3.2):
        for b in (-1.2, 1.2): g.cyl((a, b - .25, .72), (a, b + .25, .72), .72, 'soot', 16)
def tower(k, x, y, w, d, h, mat='clad', z=0):
    k.bx(x - w / 2, x + w / 2, y - d / 2, y + d / 2, z + 4, z + h, mat); k.bx(x - w / 2 - .3, x + w / 2 + .3, y - d / 2 - .3, y + d / 2 + .3, z + h, z + h + .4, 'roof')
    for a in (-1, 1):
        for b in (-1, 1): k.ibeam((x + a * (w / 2 - .3), y + b * (d / 2 - .3), z), (x + a * (w / 2 - .3), y + b * (d / 2 - .3), z + 4), .5, .5)
    for zz in np.arange(z + 7, z + h - 2, 4.5): k.bx(x - w * .3, x + w * .3, y - d / 2 - .08, y - d / 2, zz, zz + 1.2, 'window'); k.bx(x - w / 2 - .08, x - w / 2, y - d * .3, y + d * .3, zz, zz + 1.2, 'window')
    k.stair((x - w / 2 - 1, y - d / 2 - 1, z), (x + w / 2, y - d / 2 - 1, z + 5))
def gallery(k, a, b, w=3.6, h=3., mat='clad', leg=16.):
    """closed belt bridge on trestles"""
    a, b = V3(*a), V3(*b); d = b - a; L = np.linalg.norm(d); k.bar(a + V3(0, 0, h / 2), b + V3(0, 0, h / 2), w if abs(d[0]) > 0 else h, h, mat); hd = d * V3(1, 1, 0); hd /= np.linalg.norm(hd); sd = V3(-hd[1], hd[0], 0)
    for q in (-1, 1): k.truss(a + sd * q * (w / 2 + .1) - V3(0, 0, .4), b + sd * q * (w / 2 + .1) - V3(0, 0, .4), 1.8, 'steel', 3., .22); k.bar(a + sd * q * (w / 2 + .02) + V3(0, 0, h * .68), b + sd * q * (w / 2 + .02) + V3(0, 0, h * .68), .08, .5, 'window')
    for i in range(1, max(2, int(L // leg)) + 0):
        p = a + d * i / max(2, int(L // leg))
        for q in (-1, 1): k.bar(V3(p[0], p[1], 0) + sd * q * 3, p + sd * q * 1.6 - V3(0, 0, .4), .35, .35, 'steel')
        for z in np.arange(3, p[2] - 2, 5): f = z / p[2]; k.bar(V3(p[0], p[1], z) + sd * (3 - 1.4 * f), V3(p[0], p[1], min(z + 5, p[2])) - sd * (3 - 1.4 * min(1, (z + 5) / p[2])), .15, .15, 'steel')

def chimney(k, x, y, h, r=4.5, mat='concrete'):
    k.lathe([(r, 0), (r * .62, h), (r * .5, h), (r * .5, h - 3)], mat, (x, y, 0), n=28)
    for i in range(3): z = h - 4 - i * 9; k.lathe([(r * (1 - .38 * z / h) + .03, z), (r * (1 - .38 * (z + 4) / h) + .03, z + 4)], 'red', (x, y, 0), n=28)
def s2():
    k = K('s02_coke', 2); x0, n, p = 100, 42, 1.6; x1 = x0 + n * p; zs, zt = 4.4, 12.6                     # 7.6 m ovens on a 1.6 m pitch
    k.bx(x0 - 5, x1 + 5, .8, 17, 0, zs, 'concrete'); k.bx(x0, x1, 1.2, 16.6, zs, zt, 'brick'); k.bx(x0 - 5, x0, .8, 17, zs, zt + .3, 'concrete'); k.bx(x1, x1 + 5, .8, 17, zs, zt + .3, 'concrete'); k.bx(x0 - 5, x1 + 5, 1., 17, zt, zt + 1., 'brick')
    op = 22                                                                                            # the oven being pushed
    for i in range(n):
        x = x0 + (i + .5) * p; k.ibeam((x - p / 2, .72, zs - .2), (x - p / 2, .72, zt + 1.4), .34, .5, 'soot')
        if i != op:
            k.bx(x - .42, x + .42, .35, 1.2, zs + .15, zt - .1, 'soot' if i % 3 else 'rust')
            for z in np.arange(zs + .6, zt - .3, .95): k.bx(x - .5, x + .5, .24, .36, z, z + .16, 'dark')
            for z in (zs + 2, zt - 2): k.bx(x - .62, x + .62, .1, .26, z, z + .3, 'rust')
            if (i * 7) % 11 == 0: k.bx(x + .43, x + .47, .3, .34, zs + .4, zs + 3.4, 'cokehot')
        else: k.bx(x - .30, x + .30, .9, 1.35, zs + .15, zt - .2, 'cokehot')
        for q in (4, 7.5, 11): k.cyl((x, q, zt + 1.), (x, q, zt + 1.16), .34, 'soot', 10)
        k.pipe([(x, 15.6, zt + 1), (x, 15.6, zt + 4.1), (x, 17.6, zt + 4.1)], .28, 'rust', 10); k.lathe([(.30, 0), (.42, .1), (.42, .4)], 'dark', (x, 15.6, zt + 4.3), n=8)
        if i % 9 == 4: k.box((x, 4, zt + 1.2), (.3, .3, .5), 'flame')
    k.cyl((x0 - 3, 18.4, zt + 3.4), (x1 + 4, 18.4, zt + 3.4), 1.05, 'rust', 20); k.cyl((x0 - 3, 20.6, zt + 5), (x1 + 40, 20.6, zt + 5), .6, 'steel2', 16); [k.ibeam((x, 19.6, 0), (x, 19.6, zt + 2.3), .5, .5) for x in np.arange(x0, x1, 8)]
    k.rail([(x0 - 4, 1.1, zt + 1), (x1 + 4, 1.1, zt + 1)]); k.bx(x0 - 5, x1 + 26, -3.9, .7, zs - .5, zs, 'concrete'); [k.bx(x - .4, x + .4, -3.6, -2.8, 0, zs - .5, 'concrete') for x in np.arange(x0 - 4, x1 + 26, 6.4)]; k.rail([(x0 - 5, -3.8, zs), (x0 + op * p - 5, -3.8, zs)]); k.rail([(x0 + op * p + 7, -3.8, zs), (x1 + 26, -3.8, zs)])
    for y in (-3.2, -.1): k.bar((x0 - 5, y, zs + .06), (x1 + 26, y, zs + .06), .1, .14, 'machined')
    # charging car on the roof
    cx = x0 + 9 * p
    for a in (-3.5, 3.5):
        for b in (2.4, 13): k.box((cx + a, b, zt + 1.5), (2.4, .7, .8), 'dark'); k.bar((cx + a, b, zt + 1.6), (cx + a, b, zt + 6), .4, .4, 'yellow')
    k.box((cx, 7.7, zt + 6), (9, 12.5, .5), 'yellow'); [k.lathe([(.4, 0), (1.5, 2.2), (1.5, 4.8)], 'steel2', (cx, q, zt + 1.7), n=16) for q in (4, 7.5, 11)]; k.box((cx + 2.8, 3, zt + 6.2), (2.4, 2.4, 2.4), 'glass', base=True); k.rail([(cx - 4.5, 1.5, zt + 6.25), (cx + 4.5, 1.5, zt + 6.25)])
    # coke guide machine in front of the pushed oven
    ox = x0 + (op + .5) * p
    for q in (-1, 1):
        for z in np.arange(zs + .3, zt + .2, .85): k.bar((ox + q * .52, .4, z), (ox + q * .52, -5.4, z), .1, .2, 'rust')
        for y in np.arange(-5.2, .5, 1.1): k.bar((ox + q * .62, y, zs + .2), (ox + q * .62, y, zt + .4), .14, .2, 'rust')
    for xx in (ox - 4.2, ox + 6.4):
        for y in (-3.4, -.2): k.bar((xx, y, zs + .5), (xx, y, zt + 2.8), .4, .4, 'yellow'); k.box((xx, y, zs + .45), (2, .5, .7), 'dark')
    k.deck(ox - 5, ox + 7, -4.2, .2, zt + 2.8, 'SWE', 'steel', None); k.box((ox + 3.7, -2, zs + 1.8), (4.6, 3, 3.2), 'yellow', base=True); k.box((ox + 3.7, -3.55, zs + 3), (3.4, .1, 1.3), 'glass', base=True); k.lathe([(3.4, 0), (1.2, 2.6), (1.2, 7)], 'steel2', (ox, -4.6, zt + 3.4), n=16); k.pipe([(ox, -4.6, zt + 9), (ox, -4.6, zt + 11), (ox + 5, -1, zt + 11), (x1 + 20, -1, zt + 11)], 1.1, 'steel2', 16, 2.5, 6)
    k.stair((ox + 7, -3, zs), (ox + 7 + 6, -3, zt + 2.8))
    ck = k.group('cake', (ox, 0, 0)); ck.bx(-.27, .27, -5.4, 1.5, zs + .25, zt - .35, 'cokehot')
    r = random.Random(4)
    for i in range(420): f = r.random(); y = -5.4 - r.random() ** 2 * .9; ck.box((r.uniform(-.3, .3), y if i % 3 else r.uniform(-5.4, 0), zs + .3 + f * 7.6 if i % 3 else zt - .3 + r.uniform(-.1, .15)), [r.uniform(.12, .42)] * 3, 'cokehot', r.uniform(0, 3), r.uniform(0, 3))
    ANIM.append((ck.empty, 2, lambda t: ((ox, -.10 * abs(math.sin(t * 5)), 0), None)))
    qx = ox                                                                                            # quench car: sloped hopper on rails, below the bench
    for y in (-7.2, -10.2): k.bar((60, y, .25), (226, y, .25), .1, .18, 'machined'); [k.box((x, y, .06), (.3, 1.2, .16), 'concrete') for x in np.arange(80, 226, 1.1)]
    c = k.group('quenchcar', (qx, -8.4, 0))
    c.add('rust', [(-8.5, -2.4, 1.2), (8.5, -2.4, 1.2), (8.5, 3.2, 3.6), (-8.5, 3.2, 3.6)], [(0, 1, 2, 3)]); c.box((0, -2.5, 2.2), (17, .2, 2.4), 'rust'); [c.box((q * 8.5, .4, 3.4), (.2, 5.8, 4.4), 'rust') for q in (-1, 1)]; c.box((0, 0, .95), (17, 3, .4), 'dark'); [c.box((x, -2.65, 2.3), (.18, .16, 2.5), 'dark') for x in np.arange(-8, 8.1, 1.6)]
    for x in (-6.8, -5, 5, 6.8): [c.cyl((x, y - .1, .7), (x, y + .1, .7), .46, 'machined', 14) for y in (-1.3, 1.7)]
    c.box((13.5, -.2, 1.), (7.5, 3, 1.), 'dark', base=True); c.box((14, -.2, 2.), (5.6, 2.9, 2.8), 'yellow', base=True); c.box((14, -1.68, 3.2), (4., .08, 1.1), 'glass', base=True)
    for i in range(1100): x = r.gauss(0, 3.2); y = r.uniform(-2.2, 2.9); h = max(0, 1.7 - abs(x) * .22) * (1 - abs(y - .2) / 4); c.box((max(-8, min(8, x)), y, 1.2 + (y + 2.4) * .43 + r.random() * h + .1), [r.uniform(.15, .5)] * 3, 'cokehot', r.uniform(0, 3), r.uniform(0, 3)) 
    c.sphere((0, .2, 1.7), 1.7, 'cokehot', 14, (2.6, 1.3, .7))
    Sparks(k, 'cokefall', (ox, -5.9, zs + 4), (0, -1, -.2), 620, (.3, 1.8), .35, (.7, 1.15), .34, mat='cokehot', chunk=True, box=(.6, .5, 7.6), floor=1.6)
    Sparks(k, 'cokespark', (ox, -6.5, zs + 1), (0, -.3, .5), 900, (1, 5), .7, (.5, 1.8), .02, mat='ember', box=(3, 2, 6), floor=.2, drag=1.5, g=5)
    volume_box(k, 'cokesmoke', (ox + 1, -6.5, 14), (15, 13, 25), steam_mat('st_coke', .22, (.75, .68, .6), .5, 2.6, 2, glow=((1., .32, .08), .22)))
    area(k, 'cokeglow', (ox, -9, 7), (ox, -2, 6), 5, 1100, (1, .38, .1), 7)
    # quench tower with its cloud
    tx = 206; [k.bar((tx + a * 7, -8.5 + b * 7, 0), (tx + a * 7, -8.5 + b * 7, 9), 1.4, 1.4, 'concrete') for a in (-1, 1) for b in (-1, 1)]; k.lathe([(10.6, 8), (8.2, 38), (7.6, 38), (7.6, 30)], 'concrete', (tx, -8.5, 0), 45, 405, 4, smooth=False); k.lathe([(10.75, 14), (10.62, 15)], 'soot', (tx, -8.5, 0), 45, 405, 4, smooth=False)
    volume_box(k, 'quenchsteam', (tx, -8.5, 68), (56, 56, 66), steam_mat('st_quench', .20, (.97, .97, .97), .10, 7, 2)); volume_box(k, 'quenchlow', (tx, -8.5, 6), (20, 18, 11), steam_mat('st_quench2', .35, (.97, .97, .97), .35, 2, 2, 'box'))
    tower(k, 180, 9, 14, 15, 40, 'concrete'); gallery(k, (150, 60, 20), (180, 17, 37)); chimney(k, 92, 40, 118, 5); chimney(k, 214, 58, 96, 4.2); gallery(k, (214, -44, 22), (246, -16, 20))
    k.pipes(70, 226, -41, 7.5, 12, 5, 12); k.pipes(70, 226, 24, 6, 13, 6, 12)
    for x in range(76, 226, 26): k.post(x, -14, 11)
    k.clutter(104, 176, -22, -12.5, .05, 14, 21); k.clutter(-60, 60, -40, -34, 0, 10, 22); [k.worklight(f'wl2{i}', (x_, -14, 11), (x_ + 3, 0, 7), 900) for i, x_ in enumerate((104, 122, 146, 164))]
    k.person(ox - 22, -13.2, .05, .8); k.person(ox - 21, -13.9, .05, 1.2, 'white'); k.person(ox - 7.5, -2, zs, .1, 'white'); k.person(x0 + 34 * p, 3, zt + 1, 0)

def s3():
    k = K('s03_sinter', 3); X0, X1, zt, yc = 248, 306, 7., 2.; k.bx(230, 330, -18, 18, -.02, .03, 'floor_dry')
    k.hall(230, 330, -18, 18, 25, 10, 'clad_in', 2, (-13, -1, 5.5, 17), (-15, 1, 5.5, 18), sides='SN'); k.crane(292, -17, 17, 17.4, 6, .75)
    # feed end: hoppers, drum, hearth layer
    k.lathe([(1.5, 0), (4.2, 4), (4.2, 8.5)], 'steel2', (242, yc, 11.5), n=4); k.lathe([(1.2, 0), (3.2, 3), (3.2, 7)], 'steel2', (236, yc, 11.5), n=4); k.cyl((243.5, yc - 2.6, 10.2), (243.5, yc + 2.6, 10.2), .9, 'dark', 24); k.motor((243.5, yc + 4.6, 9.2), -PI / 2, .8); k.add('sinter', [(243.8, yc - 2.4, 10.4), (246.4, yc - 2.4, zt + .75), (246.4, yc + 2.4, zt + .75), (243.8, yc + 2.4, 10.4)], [(0, 1, 2, 3)])
    # strand of pallet cars, bed on top, return strand below, sprockets
    pr = K('pallet', 3, coll=bpy.data.collections.new('pallet_proto')); L = 1.5
    for y in (-2.55, 2.55): pr.box((0, y, .42), (L - .04, .14, 1.0), 'dark'); pr.box((0, y * 1.03, .1), (L * .9, .14, .22), 'rust'); [pr.cyl((q, y * 1.02, -.25), (q, y * 1.13, -.25), .22, 'machined', 14) for q in (-.45, .45)]
    pr.box((0, 0, -.12), (L - .04, 5.0, .22), 'rust'); pr.box((0, 0, -.4), (.3, 4.8, .5), 'dark'); pr.flush(); n = int((X1 - X0 + 4) / L)
    st = k.group('strand', (0, 0, 0))
    for i in range(-1, n + 1):
        for z, rx in ((zt, 0), (zt - 3.6, PI)): o = bpy.data.objects.new('pallet', None); o.instance_type = 'COLLECTION'; o.instance_collection = pr.coll; o.location = (X0 - 2 + i * L, yc, z); o.rotation_euler = (rx, 0, 0); o.parent = st.empty; k.coll.objects.link(o)
    ANIM.append((st.empty, 3, lambda t: (((t * .55) % L, 0, 0), None)))
    g = G('bed'); n_ = g.noise(2.6, 7, .72); x = g.n('SeparateXYZ', {0: g.co()}).node.outputs[0]; hotx = g.ramp(x, X0 + 5.5, X0 + 24, 1, .0); T = g.math('ADD', g.math('MULTIPLY', hotx, 620), g.math('ADD', 800, g.ramp(n_, .3, .75, -170, 170))); g.out(g.pbr(col=g.mix(n_, c4('#1b1512'), c4('#4a2f25')), rough=.95, em=g.n('Blackbody', {0: g.math('ADD', g.math('MULTIPLY', T, .72), 420)}), es=g.math('MULTIPLY', g.math('POWER', g.math('DIVIDE', T, 1500), 9), 7.), nor=g.bump(n_, 1., .25)))
    XX, YY = np.meshgrid(np.arange(X0 - 1.5, X1 + .1, .22), np.arange(-2.48, 2.5, .2), indexing='ij'); H = zt + .72 + (fbm(XX * 1.4, YY * 1.4, 4) - .5) * .28; I = np.arange(XX.size).reshape(XX.shape); k.add('bed', np.stack([XX.ravel(), YY.ravel() + yc, H.ravel()], 1), np.stack([I[:-1, :-1], I[1:, :-1], I[1:, 1:], I[:-1, 1:]], -1).reshape(-1, 4).tolist(), True)
    # broken glowing face and slabs of cake going over the edge
    g = G('cakeface'); z = g.n('SeparateXYZ', {0: g.co()}).node.outputs[2]; n_ = g.noise(3.2, 7, .72); T = g.math('ADD', g.ramp(z, zt + .55, zt + .0, 950, 1500), g.ramp(n_, .3, .75, -260, 110)); g.out(g.pbr(col=c4('#1b1512'), rough=.95, em=g.n('Blackbody', {0: g.math('ADD', g.math('MULTIPLY', T, .72), 420)}), es=g.math('MULTIPLY', g.math('POWER', g.math('DIVIDE', T, 1500), 9), 2.6), nor=g.bump(n_, 1., .2))); r = random.Random(9)
    for i in range(170): y = r.uniform(-2.35, 2.35); k.box((X1 + r.uniform(-.1, .35), yc + y, zt + r.uniform(0, .62)), (r.uniform(.2, .6), r.uniform(.2, .7), r.uniform(.12, .4)), 'cakeface', r.uniform(-.4, .4), r.uniform(-.3, .3))
    for i, (ph, a) in enumerate(((0, .25), (.5, -.2))):
        s_ = k.group(f'slab{i}', (X1, yc, zt)); [s_.box((r.uniform(-.55, .55), y, r.uniform(-.25, .25)), (r.uniform(.5, .9), r.uniform(.4, .8), r.uniform(.35, .6)), 'dullred' if j % 3 else 'cokehot', r.uniform(-.2, .2)) for j, y in enumerate(np.repeat(np.arange(-2.2, 2.3, .42), 3))]
        def mv(t, ph=ph): u = ((t / 1.9 + ph) % 1.); f = max(0, u - .35) / .65; return (X1 + .2 + 1.2 * min(1, u / .35) + 1.6 * f, yc, zt + .3 - .2 * (u / .35 if u < .35 else 1) - 5.2 * f * f), (0, .15 * min(1, u / .35) + 1.9 * f, 0)
        ANIM.append((s_.empty, 3, mv))
    Sparks(k, 'sinterfall', (X1 + 1.3, yc, zt - .6), (.35, 0, -.6), 520, (.5, 2.4), .5, (.6, 1.1), .26, mat='cokehot', chunk=True, box=(1, 4.6, .8), floor=1.4)
    Sparks(k, 'sinterspark', (X1 + 1.6, yc, zt - 2), (.3, -.3, .4), 700, (1, 5), .8, (.4, 1.4), .014, mat='ember', box=(1.5, 4.6, 3), floor=1.4, drag=1.2, g=6)
    [k.sphere((X1 + 3 + r.uniform(-1.6, 3), yc + r.uniform(-2.6, 2.6), 1.3 + r.random() * 1.2), r.uniform(.2, .55), r.choice(['cokehot', 'dullred', 'sinter']), 7) for _ in range(420)]
    k.cyl((X1 - .5, yc - 3.1, zt - 1.8), (X1 - .5, yc - 2.8, zt - 1.8), .85, 'rust', 24); [k.box((X1 - .5 + 1.0 * math.cos(a), yc - 2.95, zt - 1.8 + 1.0 * math.sin(a)), (.5, .3, .34), 'dark', ry=-a) for a in np.arange(0, 6.2, .52)]; k.cyl((X1 + .4, yc + 3.1, zt - 1.8), (X1 + .4, yc + 3.25, zt - 1.8), 2.1, 'dark', 30)
    for q in (-3.1, 3.1): k.cyl((X0 - 3, yc + q, zt - 1.8), (X0 - 3, yc + q * 1.05, zt - 1.8), 2.1, 'dark', 30)
    k.cyl((X1 + 3.4, yc - 3.4, 2.6), (X1 + 3.4, yc + 3.4, 2.6), .5, 'dark', 16); [k.cyl((X1 + 3.4, yc + y, 2.6), (X1 + 3.4, yc + y + .16, 2.6), 1.15, 'rust', 7) for y in np.arange(-3, 3, .8)]; k.motor((X1 + 3.4, yc + 6.4, 1.6), -PI / 2, 1.1)
    k.bx(X1 + 1, X1 + 7.5, yc - 3.9, yc - 3.6, 0, 1.5, 'steel2'); k.bx(X1 + 1, X1 + 9, yc + 3.6, yc + 3.9, 0, 9, 'steel2'); k.bx(X1 + 8.6, X1 + 9, yc - 3.9, yc + 3.9, 0, 4.4, 'steel2')
    area(k, 'cakeglow', (X1 + 4, yc - 1, 5), (X1 - 2, yc - 2, 5), 4, 1500, (1, .4, .12))
    # ignition hood
    k.bx(X0 + .5, X0 + 7.5, yc - 3.3, yc + 3.3, zt + 1.75, zt + 3.6, 'steel2'); [k.bx(X0 + .5, X0 + 7.5, yc + q * 3.0 - .3, yc + q * 3.0 + .3, zt + 1.2, zt + 1.8, 'brick') for q in (-1, 1)]; k.bx(X0 + .8, X0 + 7.2, yc - 2.7, yc + 2.7, zt + 1.66, zt + 1.74, 'furn'); k.cyl((X0 - 1, yc - 1.4, zt + 5.4), (X0 + 9, yc - 1.4, zt + 5.4), .45, 'yellow', 14); k.cyl((X0 - 1, yc + 1.4, zt + 5.4), (X0 + 9, yc + 1.4, zt + 5.4), .6, 'steel2', 14)
    for x in np.arange(X0 + 1.2, X0 + 7.4, 1.2):
        for y in (-1.8, 0, 1.8): k.pipe([(x, yc + y, zt + 3.6), (x, yc + y, zt + 4.5), (x, yc + (-1.4 if y <= 0 else 1.4), zt + 5.2)], .13, 'yellow', 8); k.cyl((x, yc + y, zt + 3.6), (x, yc + y, zt + 3.9), .24, 'dark', 10)
    area(k, 'hoodglow', (X0 + 8.2, yc - 2, zt + 1.3), (X0 + 12, yc - 5, zt), 2.5, 260, (1, .45, .15), .6)
    # wind boxes and suction main, walkways, cable trays
    for x in np.arange(X0 + 2, X1 - 2, 3.8): k.lathe([(2.6, 0), (1.0, -1.7), (1.0, -3.8)], 'rust', (x, yc, zt - .7), 45, 405, 4, smooth=False); k.pipe([(x, yc, 2.9), (x, yc, 2.2), (x, yc + 6.5, 2.2)], .8, 'rust', 14, 1.); k.ibeam((x + 1.9, yc - 3.1, 0), (x + 1.9, yc - 3.1, zt - .6), .35, .35); k.ibeam((x + 1.9, yc + 3.1, 0), (x + 1.9, yc + 3.1, zt - .6), .35, .35)
    for z in (zt - .55, zt - 4.2): [k.bar((X0 - 2, yc + q * 2.75, z), (X1, yc + q * 2.75, z), .14, .3, 'steel') for q in (-1, 1)]
    k.cyl((X0, yc + 9, 2.8), (X1 + 14, yc + 9, 2.8), 2.1, 'rust', 28)
    k.deck(X0 - 12, X1 - 2, yc - 5.4, yc - 3.2, zt, 'S', legs=0); k.deck(X0 - 2, X1 + 10, yc + 3.4, yc + 5.6, zt, 'N', legs=0); k.stair((X1 - 14, yc - 5.9, zt), (X1 - 25, yc - 5.9, .1)); k.tray(232, 328, -16.6, 9, 5); k.pipes(232, 328, -16.6, 12, 21, 3, 10, 12); k.cabinets(262, 13.5, .05, 12)
    for a, b, c, d in ((X0 + 20, yc - 4.2, zt, 1.9), (X0 + 44, yc - 4.6, zt, 1.2), (X1 + 12, -4, .05, 2.6)): k.person(a, b, c, d, 'red', 'white')
    k.clutter(234, 326, -15.5, -10, .03, 30, 2); k.forklift(318, -10, .03, 2.); [k.worklight(f'wl3{i}', (x_, -8, 17), (x_ + 3, 2, 7), 600) for i, x_ in enumerate((240, 256, 272, 288, 304, 318))]
    [beam(k, (x_, -9, 24.6), (x_ + 7, 1, 1), 1., 2.2) for x_ in (246, 268, 290, 312)]
    k.backwall(230, 330, 17.6, 25, (7, 13.5), 5)
    volume_box(k, 'haze3', (280, 0, 12.5), (99, 35, 24.8), haze_mat('hz3', .0035, (1, .9, .8)))

def s4():
    k = K('s04_furnace', 4); cx, cy = 430, 10; a0, a1 = 318, 318 + 252; zb = 12.; c = (cx, cy, 0)                     # cut wedge open from 210 to 318 degrees, towards the camera
    prof = [(12.2, 7.2), (17.4, 7.2), (21.6, 8.6), (24., 8.6), (43, 5.5), (46, 5.4)]; R = lambda z: float(np.interp(z, [p[0] for p in prof], [p[1] for p in prof]))
    k.cyl((cx, cy, 0), (cx, cy, 9), 12, 'concrete', 48); k.lathe([(0, 9), (9.6, 9), (9.6, 12.2), (0, 12.2)], 'brick', c, a0, a1, 64, True, 'brick')
    k.lathe([(r, z) for z, r in prof] + [(r + 1.0, z) for z, r in prof[::-1]], 'brick', c, a0, a1, 72, True, 'brick'); k.lathe([(r + 1.02, z) for z, r in prof] + [(r + 1.32, z) for z, r in prof[::-1]], 'steel2', c, a0, a1, 72, True, 'machined')
    for z in np.arange(19.5, 45, 1.25): k.lathe([(R(z) + 1.5, z), (R(z) + 1.62, z + .09), (R(z) + 1.5, z + .18)], 'dark', c, a0, a1, 60)
    for a in range(int(a0) + 4, int(a1), 7): 
        for z in np.arange(25, 44, 2.5): t = math.radians(a); r = R(z) + 1.4; k.cyl((cx + r * math.cos(t), cy + r * math.sin(t), z), (cx + (r + .5) * math.cos(t), cy + (r + .5) * math.sin(t), z), .13, 'rust', 6)
    # burden: hearth liquids, coke bed, softening zone, layers of ore and coke
    k.lathe([(0, 12.2), (7.15, 12.2), (7.15, 14.6), (0, 14.6)], 'iron_still', c, a0, a1, 64, True, 'iron_still'); k.lathe([(0, 14.6), (7.15, 14.6), (7.15, 15.7), (0, 15.7)], 'slag4', c, a0, a1, 64, True, 'slag4')
    k.lathe([(0, 15.7), (7.15, 15.7), (7.15, 17.4), (R(20) - .05, 20), (R(22) - .05, 22.), (4.6, 24.6), (2.0, 32.5), (0, 33.2)], 'cokebed', c, a0, a1, 64, True, 'cokebed')
    kz = lambda r, z: z + max(0, 6.5 * (1 - r / 6.8)) * max(0, 1 - (z - 23) / 9) - (1 - r / 7) * 1.6 * min(1, max(0, (z - 32) / 8)); z = 22.4; i = 0
    while z < 43.6:
        h = .95 if i % 2 else .62; z1 = min(43.7, z + h); rr = np.linspace(1., 0, 9); A = [(max(.0, q) * (R(z) - .04), kz(q * R(z), z)) for q in rr]; B = [(max(.0, q) * (R(z1) - .04), kz(q * R(z1), z1)) for q in rr[::-1]]
        if z < 30: A = [(max(r, 4.9 - (zz - 22) * .27), zz) for r, zz in A]; B = [(max(r, 4.9 - (zz - 22) * .27), zz) for r, zz in B]
        k.lathe(A + B, 'coke' if i % 2 else ('soft' if z < 27.5 else 'orelay'), c, a0, a1, 64, True, 'coke' if i % 2 else ('soft' if z < 27.5 else 'orelay'), False); z = z1; i += 1
    r = random.Random(3)                                                                               # lumps on the two cut faces, droplets
    for a in (a0, a1):
        t = math.radians(a); nrm = V3(math.sin(t), -math.cos(t), 0) * (1 if a == a0 else -1)
        for _ in range(900): z = r.uniform(16, 22.5 + 9 * r.random()); q = r.uniform(.2, max(.3, (R(z) if z < 23 else 4.9 - (z - 22) * .3) - .2)); k.sphere(V3(cx + q * math.cos(t), cy + q * math.sin(t), z) + nrm * .02, r.uniform(.12, .3), 'cokebed' if r.random() < .8 else 'iron_still', 6)
        for _ in range(700): z = r.uniform(28, 43); q = r.uniform(.2, R(z) - .2); k.sphere(V3(cx + q * math.cos(t), cy + q * math.sin(t), z) + nrm * .0, r.uniform(.08, .2), r.choice(['coke', 'orelay']), 5)
        k.sphere(V3(cx + 6.3 * math.cos(t), cy + 6.3 * math.sin(t), 18.2), .95, 'race', 14, (1, 1, .8)); area(k, f'race{a}', V3(cx + 6.5 * math.cos(t), cy + 6.5 * math.sin(t), 18.2) + nrm * 2.4, V3(cx + 5 * math.cos(t), cy + 5 * math.sin(t), 18.2), 1.2, 260, (1, .75, .45))
    # bustle main, tuyere stocks
    k.tube([(cx + 12.4 * math.cos(t), cy + 12.4 * math.sin(t), 23.5) for t in np.radians(np.linspace(a0, a1, 60))], 1.15, 'steel2', 18)
    for a in np.arange(a0 + 4, a1, 9.): t = math.radians(a); f = lambda r_, z_: (cx + r_ * math.cos(t), cy + r_ * math.sin(t), z_); k.pipe([f(12.4, 22.6), f(11.6, 20), f(10.4, 18.3), f(8.1, 18.0)], .36, 'rust', 10, .8, 0); k.cyl(f(8.3, 18), f(8.9, 18.1), .55, 'machined', 12); k.sphere(f(7.0, 17.95), .22, 'race', 8); k.bar(f(11.6, 20), f(9.6, 23), .06, .06, 'dark')
    # top: throat, hoppers, uptakes, downcomer, tower
    k.lathe([(6.6, 46), (6.6, 47), (3.4, 52), (2.2, 52.5), (2.2, 55), (3.4, 57), (3.4, 62), (2.4, 64), (1.4, 65)], 'steel2', c, n=40)
    for a in (45, 135, 225, 315): t = math.radians(a); f = lambda r_, z_: (cx + r_ * math.cos(t), cy + r_ * math.sin(t), z_); k.pipe([f(5, 48), f(6.5, 53), f(6.5, 80), f(2, 87)], 1.05, 'steel2', 18, 3, 7)
    k.cyl((cx, cy, 85), (cx, cy, 90), 2.2, 'steel2', 24); k.pipe([(cx, cy, 89), (cx - 8, cy + 14, 86), (396, 52, 42), (396, 52, 34)], 1.9, 'steel2', 22, 5, 8); k.lathe([(1.9, 36), (5.4, 31), (5.4, 15), (1.3, 7), (1.3, 4)], 'steel2', (396, 52, 0), n=32); [k.ibeam((396 + a, 52 + b, 0), (396 + a, 52 + b, 18), .5, .5) for a in (-4.4, 4.4) for b in (-4.4, 4.4)]
    W = 11.5
    for a in (-1, 1):
        for b in (-1, 1):
            zlo = 9 if b > 0 else 46
            k.bar((cx + a * W, cy + b * W, zlo if b > 0 else 0), (cx + a * W, cy + b * W, 70), 1.0, 1.0, 'steel'); k.bar((cx + a * W, cy + b * W, 70), (cx + a * 5, cy + b * 5, 92), .7, .7, 'steel')
    for z in np.arange(27, 71, 5.4):
        sides = 'NWE' + ('S' if z > 44 else ''); 
        if z < 44: k.bx(cx - W - 1.5, cx + W + 1.5, cy + 8.6, cy + W + 1.5, z - .1, z, 'steel'); k.rail([(cx - W - 1.5, cy + W + 1.5, z), (cx + W + 1.5, cy + W + 1.5, z)]); [k.bx(cx + q * 11.2 - 2, cx + q * 11.2 + 2, cy - 4, cy + 9, z - .1, z, 'steel') for q in (-1, 1)]; [k.rail([(cx + q * 13.2, cy - 4, z), (cx + q * 13.2, cy + W, z)]) for q in (-1, 1)]; k.rail([(cx - 13.2, cy - 4, z), (cx - 9.2, cy - 4, z)]); k.rail([(cx + 9.2, cy - 4, z), (cx + 13.2, cy - 4, z)])
        else: [k.bx(cx + a, cx + a + 5, cy - W - 1.5, cy + W + 1.5, z - .1, z, 'steel') for a in (-W - 1.5, W - 3.5)]; [k.bx(cx - W, cx + W, cy + b, cy + b + 5, z - .1, z, 'steel') for b in (-W - 1.5, W - 3.5)]; k.rail([(cx - 13, cy - 13, z), (cx + 13, cy - 13, z), (cx + 13, cy + 13, z), (cx - 13, cy + 13, z), (cx - 13, cy - 13, z)])
        for a in (-1, 1): k.bar((cx + a * W, cy - W if z > 44 else cy + 4, z), (cx + a * W, cy + W, z + 5.2), .35, .35, 'steel'); k.bar((cx - W, cy + a * W, z), (cx + W, cy + a * W, z), .5, .6, 'steel') if (a > 0 or z > 44) else None
        if z < 66: q = int(round((z - 27) / 5.4)) % 2; k.stair((cx + 15, cy - 3 + (0 if q else 9), z), (cx + 15, cy + 6 - (0 if q else 9), z + 5.4)); k.bx(cx + 13, cx + 16, cy - 5, cy + 8, z - .1, z, 'steel') if True else None
        k.lampbell(cx - 12.6, cy - 4.4 if z < 44 else cy - 13, z - 1.8, 'lamp', .4); k.lampbell(cx + 12.6, cy - 4.4 if z < 44 else cy - 13, z - 1.8, 'lamp', .4)
    k.box((cx, cy, 70), (17, 17, .5), 'steel'); k.rail([(cx - 8.5, cy - 8.5, 70.3), (cx + 8.5, cy - 8.5, 70.3), (cx + 8.5, cy + 8.5, 70.3)]); k.bar((cx - 6, cy, 92), (cx + 9, cy, 92), 1.2, 1.4, 'yellow'); k.box((cx - 7, cy + 5, 70.3), (8, 7, 9), 'clad', base=True); k.ladder(cx - 11.5, cy - 12.2, 46, 70)
    gallery(k, (318, 96, 8), (cx - 6, cy + 6, 71), 5, 3.4, 'clad', 24); chimney(k, 352, 78, 90, 4)
    # hot stoves with domes, hot blast main; gas scrubber
    for i in range(4):
        x, y = 462 + i * 14, 56; k.lathe([(5.2, 0), (5.2, 36), (6.0, 38), (6.0, 41), (5.2, 44.4), (3.4, 47), (0.05, 48)], 'white', (x, y, 0), n=36); [k.lathe([(5.25, z), (5.32, z + .1), (5.25, z + .2)], 'dark', (x, y, 0), n=36) for z in range(4, 37, 4)]; k.pipe([(x, y - 5, 12), (x, y - 11, 12)], .95, 'brick', 14); k.cyl((x, y - 7.6, 12), (x, y - 8.3, 12), 1.5, 'dark', 18); k.box((x, y - 8, 13.6), (1, .8, 2.4), 'yellow', base=True); k.pipe([(x + 2, y + 5, 5), (x + 2, y + 9, 5)], .9, 'steel2', 12); k.deck(x - 6.5, x + 6.5, y - 12, y - 5.6, 9.5, 'S', legs=0); k.ladder(x - 5.6, y - 1, 9.5, 38)
    k.pipe([(508, 45, 12), (452, 45, 12), (444, 36, 20), (437, 22.4, 23.5)], 1.35, 'white', 18, 5, 6); k.lathe([(4, 0), (4, 26), (1.2, 31), (1.2, 40)], 'green', (374, 60, 0), n=28); k.pipe([(396, 52, 6), (386, 56, 8), (378, 60, 20)], 1.5, 'steel2', 16)
    k.pipes(334, 420, -13, 8.5, 33, 5, 12); k.pipes(334, 416, 28, 5, 34, 6, 12); [k.post(x, -20, 13) for x in range(345, 450, 24)]; k.bx(330, 500, -60, 90, -.03, .02, 'floor_dry'); k.cabinets(404, 0, .02, 8, h=2.6)
    for q in ((440, 1.5, 25), ): pass
    k.person(cx - 11, cy - 3.4, 32.4, -1.6, 'white', 'red'); k.person(cx + 11, cy - 3.4, 27, -1.6, 'red', 'white'); [k.person(404 + i * 3, -12 - i, .02, .5 + i) for i in range(2)]

def skyline(k):
    """the rest of the plant and the town behind it, plain masses for the haze"""
    r = random.Random(12)
    for i in range(150):
        x = r.uniform(-60, 1400); y = r.choice([r.uniform(125, 420), r.uniform(-420, -150)]); q = r.random(); f = abs(y) / 420
        if q < .55: w, d, h = r.uniform(25, 90), r.uniform(15, 40), r.uniform(9, 30); k.box((x, y, 0), (w, d, h), r.choice(['clad', 'clad_blue', 'concrete', 'roof']), base=True); k.box((x, y, h), (w * .9, d * .3, 2.5), 'roof', base=True); [k.box((x - w / 2 + w * j / 6, y - d / 2 - .1, h * .5), (w / 9, .2, h * .18), 'window') for j in range(1, 6)]
        elif q < .7: k.lathe([(r.uniform(3, 6), 0), (2.6, r.uniform(50, 130))], r.choice(['concrete', 'steel2']), (x, y, 0), n=18)
        elif q < .85: rr, h = r.uniform(8, 20), r.uniform(10, 40); k.lathe([(rr, 0), (rr, h), (rr * .6, h + rr * .25), (.05, h + rr * .32)], r.choice(['white', 'steel2', 'clad_blue']), (x, y, 0), n=26)
        else: k.truss((x, y, 8), (x + 70, y, 8), 3, 'steel', 5, .4); [k.cyl((x, y + j, 11.6), (x + 70, y + j, 11.6), .6, 'steel2', 8) for j in (-1, 1)]; [k.bar((x + u, y, 0), (x + u, y, 8), .5, .5, 'steel') for u in (0, 23, 46, 70)]
    for x in (300, 420, 1180): k.lathe([(38, 0), (27, 45), (23, 80), (25, 105)], 'concrete', (x, 480, 0), n=40)
