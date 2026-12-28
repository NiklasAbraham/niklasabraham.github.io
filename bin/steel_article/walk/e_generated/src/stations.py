"""The eleven stations. Each function builds its machine and returns the camera path, the light and the named points.
labels: (name, point, dx, dy, where) with the text box offset in % of the frame; where: p = on the picture, m = on the model, b = both."""
from kit import *


def s01(cut=False):   # harbour and stockyard
    bx('floor', -160, 160, -80, 126, -.3, 0); bx('concrete', -260, 260, 126, 146, -6, .4); bx('water', -500, 500, 146, 900, -4.2, -4)
    pile('ore', 9, 47, -30, 96, 14, 1); pile('ore2', 60, 100, -20, 96, 13, 2); pile('coal', -47, -9, -10, 92, 12, 3); pile('coal', -104, -60, -10, 96, 13, 4)
    # stacker-reclaimer on rails between the heaps
    track(0, -60, 108, 0, 6); y = 34
    for sx in (-3, 3):
        for d in (-5, 5):
            bar('yellow', (sx, y + d, 1.2), (sx * .5, y, 9), .9); bx('dark', sx - .5, sx + .5, y + d - 2, y + d + 2, .3, 1.5)
    cyl('yellow', (0, y, 8.6), (0, y, 10), 3, n=28); bx('white', -2, 2, y - 1.5, y + 1.5, 10, 13)
    d = np.array([.62, -.78, 0]); b0 = np.array([0, y, 12.]); tip = b0 + d * 33 + [0, 0, -1.5]; back = b0 - d * 17 + [0, 0, 1.5]
    truss('yellow', b0, tip, 2.2, 2.2, 11, .28); truss('yellow', b0, back, 2.2, 2.2, 6, .28); bx('concrete', back[0] - 2.4, back[0] + 2.4, back[1] - 2, back[1] + 2, 11.5, 15.5)
    top = np.array([0, y, 24.])
    for s in (-1.2, 1.2): bar('yellow', (s, y, 10), top, .6)
    for q in (tip * .97 + b0 * .03, (tip + b0) / 2, back): bar('dark', top, q + np.array([0, 0, 1.2]), .16)
    ax = np.cross(d, [0, 0, 1]); w = tip + d * 1.5
    for s in (-.7, .7): lathe('yellow', [(3.3, -.12), (3.9, -.12), (3.9, .12), (3.3, .12)], w + ax * s, ax, 40, caps=False)
    for k in range(10):
        t = k * math.tau / 10; u = d * math.cos(t) + np.array([0, 0, math.sin(t)]); bar('yellow', w, w + u * 3.4, .22); box('dark', w + u * 4.2, (1.2, 1.2, 1.7), np.stack([u, np.cross(ax, u), ax], 1))
    bx('white', *sorted((tip[0] - 4.6, tip[0] - 2.2)), tip[1] + 1.5, tip[1] + 4, 9.5, 12)
    # belt along the yard
    for i in range(24): bx('steel', -5.8, -4.4, -58 + i * 7.7, -57.7 + i * 7.7, 0, 1.4)
    bx('dark', -5.9, -4.3, -60, 126, 1.4, 1.6); bx('ore', -5.5, -4.7, -60, 126, 1.6, 1.85)
    n0 = {m: len(A[0]) for m, A in ACC.items()}
    # ship and two grab unloaders
    v = [(-120, 201), (-104, 196.8), (100, 196.8), (118, 204), (126, 213), (118, 222), (100, 229), (-104, 229), (-120, 225)]; n = len(v)
    for m, z0, z1 in (('hull', -4.5, 4), ('dark', 4, 13)): add(m, [(a, b, z0) for a, b in v] + [(a, b, z1) for a, b in v], [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)] + [tuple(range(n, 2 * n))])
    for i in range(8): bx('ore', -78 + i * 22, -62 + i * 22, 203, 222, 13, 14.6)
    bx('white', -112, -98, 200, 226, 13, 31); bx('white', -108, -100, 196, 230, 31, 34); cyl('blue', (-114, 213, 12), (-114, 213, 38), 2.6)
    for x in (-34, 40):
        for sx in (-9, 9):
            for yy in (178.5, 194): bar('blue', (x + sx, yy, 0), (x + sx * .75, yy, 32), 1.5)
            bar('blue', (x + sx * .9, 178.5, 14), (x + sx * .9, 194, 14), 1.2); bar('blue', (x + sx * .85, 178.5, 14), (x + sx * .8, 194, 30), .8)
        for yy in (178.5, 194): bar('blue', (x - 8, yy, 14), (x + 8, yy, 14), 1.2)
        truss('blue', (x, 158, 34), (x, 238, 34), 6, 3.4, 16, .5); bx('white', x - 5, x + 5, 160, 172, 36, 42)
        for s in (-3, 3): bar('blue', (x + s, 192, 35), (x, 192, 54), .9); bar('dark', (x, 192, 54), (x + s, 234, 36), .3); bar('dark', (x, 192, 54), (x + s, 162, 36), .3)
        for s in (-1, 1): bar('dark', (x + s, 214, 33), (x + s, 214, 24), .12)
        bx('white', x - 2, x + 2, 212, 216, 30, 32.4); lathe('dark', [(.6, 24), (2.8, 22.2), (2.6, 19.6), (.3, 18)], (x, 214, 0), n=14); cyl('yellow', (x, 178.5, 8), (x, 178.5, 15), 2, 4.5, n=4)
    for m, A in ACC.items():
        for i in range(n0.get(m, 0), len(A[0])): A[0][i] = A[0][i] - [0, 50, 0]
    man(-7.5, -30); man(-8.4, -30.8)
    bx('yellow', -3.4, 3.4, -8, -7.9, .1, .11)
    return dict(cam=((-7, -64, 23), (6, 60, 8), (-3, -40, 20), (9, 64, 8)), lens=30, light='out',
                labels=[('Bucket-wheel reclaimer', (20.5, 8, 14.5), 9, -16, 'b'), ('Ship unloader', (40, 142, 50), 10, -11, 'b'), ('Coking coal', (-21, 40, 7.5), -8, 14, 'b'), ('Iron ore', (22, -4, 6), 7, 14, 'm'), ('Belt conveyor', (-5, 4, 2), -10, 13, 'm')])


def s02(cut=False):   # coke ovens, coke side
    bx('floor', -60, 0, -60, 200, -.3, 0); bx('concrete', 0, 15, -40, 118, 0, 3.4)
    bx('brick', .4, 15, -40, 118, 3.4, 11.4); bx('concrete', -.2, 15.2, -40, 118, 11.4, 12.4); bx('concrete', -1.6, .4, -40, 118, 3, 3.4); hot_y = 14.
    n = 0; y = -38.
    while y < 117:
        if abs(y - hot_y) > .8:
            bx('rust' if n % 5 else 'dark', 0, .42, y - .33, y + .33, 3.8, 11); bx('dark', -.18, .05, y - .22, y + .22, 4.2, 10.6)
            for z in (5.4, 9.4): bx('steel', -.42, -.1, y - .42, y + .42, z - .14, z + .14)
        bx('steel', -.25, .42, y + .55, y + .85, 3.4, 11.8); cyl('dark', (1.3, y, 12.4), (1.3, y, 14.2), .32, n=10); y += 1.4; n += 1
    pipe('rust', [(3.2, -40, 14.8), (3.2, 118, 14.8)], 1.0); pipe('rust', [(.2, -40, 12.9), (.2, 118, 12.9)], .28)
    # charging car on the roof
    for q in (30, 38): bx('yellow', 5, 14, q, q + .8, 12.6, 16)
    bx('yellow', 5, 14, 29.4, 39.4, 16, 17); [cyl('steel', (x, 34.4, 13.6), (x, 34.4, 20.5), .7, 1.9, n=20) for x in (6.6, 9.6, 12.6)]
    # coke guide on the bench, with door extractor
    for yy in (hot_y - 2.6, hot_y + 2.6):
        for x in (-4.6, -1.9): bar('yellow', (x, yy, 3.2), (x, yy, 13), .4)
        bar('yellow', (-4.6, yy, 13), (-1.9, yy, 13), .5); bar('yellow', (-4.6, yy, 8), (-1.9, yy, 8), .3)
    deck(-4.9, -1.6, hot_y - 3, hot_y + 6.5, 13.1, 'steel'); bx('concrete', -5.2, -1.5, hot_y - 4, hot_y + 7.5, 2.9, 3.2); bx('white', -4.4, -2, hot_y + 3.4, hot_y + 6, 3.4, 6.4)
    for s in (-.42, .42):
        for k in range(3): bx('dark', -4.8, -.3, hot_y + s - .05, hot_y + s + .05, 3.9 + k * 3.2, 4.2 + k * 3.2)
        for x in (-4.7, -3.2, -1.7, -.4): bx('dark', x - .08, x + .08, hot_y + s - .07, hot_y + s + .07, 3.7, 11.2)
    # the cake, pushed out and breaking
    bx('hot', -4.6, 1, hot_y - .27, hot_y + .27, 3.9, 10.7); rubble('hot', (-3, hot_y, 7.3), (4, .5, 6.6), 260, .3, 21)
    rubble('hot', (-5.2, hot_y, 7.4), (1.2, .6, 6.4), 150, .42, 22)
    rubble('hot', (-7, hot_y, 6.4), (1.9, 1.5, 4.6), 190, .3, 2); rubble('red_hot', (-7.6, hot_y + 1, 5), (1.8, 4, 3), 50, .35, 9)
    # quench car and its engine
    track(-8.6, -60, 150, 0, 1.6); y0, y1 = 4., 21.
    add('steel', [(-11.2, y0, 2), (-11.2, y1, 2), (-6.2, y0, 3.2), (-6.2, y1, 3.2), (-11.2, y0, 5.6), (-11.2, y1, 5.6), (-6.2, y0, 4.4), (-6.2, y1, 4.4)], [(0, 1, 3, 2), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)])
    for i in range(9): bx('dark', -11.5, -11.2, y0 + i * 2.1, y0 + .3 + i * 2.1, 1.8, 5.7)
    bx('dark', -10.6, -6.6, y0, y1, 1.2, 2); add('hot', [(-11.1, y0 + 3, 4.3), (-6.3, y0 + 3, 4.4), (-11.1, y1 - .4, 4.6), (-6.3, y1 - .4, 4.8)], [(0, 1, 3, 2)]); rubble('hot', (-8.8, 13, 4.6), (4.2, 13, .8), 260, .42, 4); rubble('dull', (-8.8, 11, 4.8), (4.2, 13, .6), 120, .4, 5)
    for yy in (6, 8, 17, 19): [cyl('dark', (-8.6 + s * .8, yy, .75), (-8.6 + s * 1, yy, .75), .5, n=16) for s in (-1, 1)]
    bx('green', -10.4, -6.8, 22.4, 31, 1.2, 4.8); bx('green', -10.4, -6.8, 23, 26, 4.8, 7); bx('dark', -10.45, -6.75, 23.4, 25.6, 5.4, 6.5)
    # quench tower with its cloud
    bx('concrete', -16, -2.5, 128, 146, 7, 14); [bx('concrete', a, b, 128, 146, 0, 7) for a, b in ((-16, -14), (-4.5, -2.5))]; add('sand', [(-16, 128, 14), (-2.5, 128, 14), (-2.5, 146, 14), (-16, 146, 14), (-13.4, 131, 40), (-5, 131, 40), (-5, 143, 40), (-13.4, 143, 40)], [(0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)])
    cyl('concrete', (40, 150, 0), (40, 150, 95), 4, 2.6, n=32); man(-14.6, 16); man(-14.2, 17.2)
    return dict(cam=((-19, -13, 7.2), (-3.5, 20, 6.6), (-16.5, -5.5, 7), (-3.8, 21, 6.6)), lens=27, light='dusk',
                labels=[('Oven doors, one narrow chamber each', (0, 8.4, 10.4), 9, -18, 'b'), ('Glowing coke cake', (-5, 14, 8), -20, -17, 'b'), ('Quench car', (-11.2, 9, 3), -9, 17, 'b'), ('Quench tower', (-10, 128, 26), -12, -8, 'm'), ('Coke guide', (-4.6, 16.6, 12), 13, -12, 'm')])


def s03(cut=False):   # sinter strand, discharge end
    hall(-11, 13, -12, 78, 17, 10, 'nw', None); bx('floor', -11, 13, -20, 78, -.3, 0)
    zt = 5.2
    for i in range(38):
        y = 1.6 + i * 1.5
        for s in (-1, 1): bx('rust', s * 2.05 - .09, s * 2.05 + .09, y - .7, y + .7, zt - .25, zt + .78); cyl('steel', (s * 2.2, y - .3, zt - .55), (s * 2.55, y - .3, zt - .55), .24, n=14); bx('dark', s * 2.16 - .04, s * 2.16 + .04, y - .08, y + .08, zt - .2, zt + .7)
        bx('dark', -2.05, 2.05, y - .72, y + .72, zt - .45, zt - .05)
    for s in (-1, 1): bx('steel', s * 2.42 - .22, s * 2.42 + .22, 1, 58, zt - 1.05, zt - .8)
    bx('ore', -1.95, 1.95, 1.2, 46, zt, zt + .66); bx('dark', -1.95, 1.95, .85, 34, zt + .3, zt + .7); rubble('dark', (0, 14, zt + .72), (3.7, 25, .12), 900, .2, 3); rubble('ore', (0, 36, zt + .7), (3.7, 14, .05), 120, .22, 5)
    # broken front: dark sinter above, glowing layer below
    bx('hot', -1.95, 1.95, .55, 1.4, zt - .02, zt + .34); bx('red_hot', -1.95, 1.95, .6, 1.4, zt + .34, zt + .5); rubble('hot', (0, .7, zt + .15), (3.8, .7, .4), 60, .3, 6); rubble('dark', (0, .8, zt + .6), (3.8, .7, .2), 40, .34, 8)
    rubble('hot', (.1, -.5, zt - .75), (3.7, .9, 1.1), 90, .5, 17); rubble('dark', (.1, -1, zt - .6), (3.7, .9, 1), 60, .5, 18); rubble('hot', (0, -1.8, 2.2), (3.6, 2, 2.6), 120, .42, 7); rubble('dark', (0, -2, 2.4), (3.8, 2, 2.6), 60, .45, 19); rubble('dull', (0, -2.6, 1.2), (4, 2.4, 1), 70, .45, 8); rubble('dark', (0, -2.4, .8), (4, 3, 1), 70, .5, 10)
    # turning wheel, pallets going round
    for s in (-1, 1): lathe('steel', [(1.9, -.12), (2.1, -.12), (2.1, .12), (1.9, .12), (1.2, .12)], (s * 2.0, 2.6, zt - 2.3), (1, 0, 0), 30, caps=True)
    for k in range(5):
        t = math.radians(100 + k * 38); box('rust', (0, 2.6 + 2.3 * math.cos(t), zt - 2.3 + 2.3 * math.sin(t)), (4.2, .5, 1.3), rot('X', math.degrees(t)))
    for i in range(34): bx('dark', -2.05, 2.05, 5 + i * 1.5, 6.4 + i * 1.5, zt - 4.4, zt - 4.1)
    # wind boxes and suction main
    for i in range(11):
        y = 8 + i * 4.4; add('pipe', [(-1.9, y, zt - .9), (1.9, y, zt - .9), (1.9, y + 3.8, zt - .9), (-1.9, y + 3.8, zt - .9), (2, y + 1.2, zt - 3), (3, y + 1.2, zt - 3), (3, y + 2.6, zt - 3), (2, y + 2.6, zt - 3)], [(0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]); pipe('pipe', [(2.5, y + 1.9, zt - 2.6), (6.3, y + 1.9, 1.9)], .55, 14)
    cyl('pipe', (7.2, 3, 1.7), (7.2, 64, 1.7), 1.6, n=30)
    for i in range(9): lathe('steel', [(1.72, 0), (1.72, .3)], (7.2, 5 + i * 7, 1.7), (0, 1, 0), 30, caps=False)
    # ignition hood and feed hopper
    bx('brick', -2.7, 2.7, 40, 45.5, zt + 1, zt + 3.4); bx('hot', -2.4, 2.4, 39.9, 45, zt + .72, zt + 1.05); [pipe('pipe', [(-2, 41 + i * 1.5, zt + 3.3), (-2, 41 + i * 1.5, zt + 4.6), (3.4, 41 + i * 1.5, zt + 4.6)], .16, 10) for i in range(3)]; pipe('pipe', [(3.4, 40, zt + 4.6), (3.4, 60, zt + 4.6)], .34, 14)
    add('steel', [(-2.4, 47, zt + 1.5), (2.4, 47, zt + 1.5), (2.4, 49, zt + 1.5), (-2.4, 49, zt + 1.5), (-2.8, 46.5, 14), (2.8, 46.5, 14), (2.8, 52, 14), (-2.8, 52, 14)], [(0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)])
    deck(3.4, 5.4, 9, 60, zt - .2, 'steel', 'es'); deck(-5.6, -3.4, 2, 60, zt - .2, 'steel', 'ws'); stairs((-6.4, -6, 0), (-4.5, 2, zt - .2)); man(4.4, 15, zt - .2); man(-4.5, 11, zt - .2)
    for y in range(6, 60, 6): [bar('steel', (s * 3, y, 0), (s * 3, y, zt - 1), .4) for s in (-1, 1)]
    bx('steel', -3, -2.6, -5, 1, 0, 4); bx('steel', 2.6, 3, -5, 1, 0, 3.2)
    return dict(cam=((5.4, -13.5, 9.6), (-.3, 8, 4.4), (4, -9, 8.9), (-.3, 9.5, 4.7)), lens=26, light='in',
                labels=[('Moving pallets', (-2.1, 13, 5.6), -15, -8, 'b'), ('Cake breaks off', (1.2, .6, 5.2), 14, 12, 'b'), ('Ignition hood', (0, 40, 8.4), -13, -12, 'b'), ('Suction main', (7.2, 8, 3.2), 9, 14, 'm'), ('Feed hopper', (1, 46.5, 12), 12, -8, 'm')])


def furnace_shell(m, base, cut, scale=1.0, t=.9):
    a = dict(a0=40, a1=320) if cut else {}
    p = [(7.6, 0), (7.6, 6.5), (7.7, 7), (8.6, 10.5), (8.5, 13), (5.6, 30), (5.5, 33)]
    lathe(m, [(r * scale, h * scale) for r, h in p], base, n=56, caps=False, u0=(.62, -.785, 0), **a)
    if cut: lathe('brick', [((r - t) * scale, h * scale) for r, h in p], base, n=56, caps=False, u0=(.62, -.785, 0), **a)


def s04(cut=False):   # blast furnace; cut=True opens the vessel
    bx('floor', -160, 170, -150, 260, -.4, 0); Z = 12.
    bx('concrete', -11, 11, -11, 11, 0, Z - 1)
    furnace_shell('rust', (0, 0, Z), cut)
    if cut:   # what is inside: layers of coke and ore, softening zone, raceways, hearth
        prof = lambda h: float(np.interp(h, [0, 6.5, 7, 10.5, 13, 30], [6.6, 6.6, 6.7, 7.6, 7.5, 4.7]))
        k = 0; h = 15.
        while h < 29.6: lathe('coal' if k % 2 else 'ore', [(prof(h) - .05, h), (prof(h + .95) - .05, h + .95)], (0, 0, Z), n=56, u0=(.62, -.785, 0)); h += .95; k += 1
        for k, h in enumerate((10.4, 11.3, 12.2, 13.1, 14.0)): lathe('hot' if k % 2 else 'slag', [(prof(h) - .05, h), (prof(h + .9) - .05, h + .9)], (0, 0, Z), n=56, u0=(.62, -.785, 0))
        lathe('coal', [(prof(4.4) - .05, 3.6), (prof(7) - .05, 7), (prof(10.4) - .05, 10.4)], (0, 0, Z), n=56, u0=(.62, -.785, 0)); lathe('slag', [(6.55, 2.7), (6.55, 3.6)], (0, 0, Z), n=56); lathe('white_hot', [(6.55, .8), (6.55, 2.7)], (0, 0, Z), n=56); lathe('brick', [(6.6, 0), (6.6, .8)], (0, 0, Z), n=56)
        for i in range(32): t = i * math.tau / 32; ball('white_hot', (6.1 * math.cos(t), 6.1 * math.sin(t), Z + 6.8), .85, 12)
    lathe('pipe', [(11, 0)], n=8) if 0 else None
    pts = [(10.6 * math.cos(t), 10.6 * math.sin(t), Z + 9.5) for t in np.radians(np.arange(0, 361, 10))]; pipe('pipe', pts if not cut else pts[33 - 9:] + pts[:24 - 0][:27 - 3], 1.0, 14) if not cut else [cyl('pipe', a, b, 1., n=14, caps=False) for a, b in zip(pts[:-1], pts[1:]) if not (a[0] > -3.5 and a[1] < 2.5)]
    for i in range(32):
        t = i * math.tau / 32
        if not cut or not (math.cos(t) > -.35 and math.sin(t) < .25): bar('pipe', (10.4 * math.cos(t), 10.4 * math.sin(t), Z + 8.8), (8.2 * math.cos(t), 8.2 * math.sin(t), Z + 6.8), .4)
    # square tower and platforms
    for sx in (-1, 1):
        for sy in (-1, 1): bar('green', (sx * 13, sy * 13, 0), (sx * 12, sy * 12, 74), 1.6)
    for z in (24, 33, 42, 50, 58, 66, 74):
        w = 13 - (z - 12) * .016; 
        for s in (-1, 1): bx('green', -w, w, s * w - .5, s * w + .5, z - 1.1, z); bx('green', s * w - .5, s * w + .5, -w, w, z - 1.1, z)
        bx('steel', -w, -7.6, -w, w, z, z + .2); bx('steel', 7.6, w, -w if not cut else 0, w, z, z + .2); bx('steel', -w, w, 7.6, w, z, z + .2)
        if not cut or z > 46: bx('steel', -w, w, -w, -7.6, z, z + .2)
        rail((-w, -w, z), (w, -w, z)); rail((w, -w, z), (w, w, z)); rail((-w, -w, z), (-w, w, z))
    for a, b in ((50, 58), (58, 66), (66, 74)): [bar('green', (-12.4 * s, -12.5, a), (0, -12.5, b), .7) for s in (-1, 1)]; [bar('green', (12.5, -12.4 * s, a), (12.5, 0, b), .7) for s in (-1, 1)]
    if not cut: [bar('green', (12.7, -12.4 * s, 24), (12.6, 0, 42), .7) for s in (-1, 1)]
    for i in range(6): z = 24 + i * 8.3; stairs((-13.8, -9 if i % 2 else 7, z), (-13.8, 7 if i % 2 else -9, z + 8.3), 1.4)
    # throat, hoppers, uptakes, downcomer, dust catcher, scrubber
    lathe('rust', [(5.5, 45), (3, 49), (2.2, 52)], n=36); [lathe('silver', [(1.2, 54), (3, 57), (3, 62), (1.4, 65)], (s, 0, 0), n=26) for s in (-3.3, 3.3)]; cyl('steel', (0, 0, 50), (0, 0, 56), 1.4)
    for sx in (-1, 1):
        for sy in (-1, 1): pipe('pipe', [(sx * 4, sy * 4, 45), (sx * 6.5, sy * 6.5, 52), (sx * 6.5, sy * 6.5, 80), (sx * 1.2, sy * 1.2, 92)], 1.25, 16)
    cyl('pipe', (0, 0, 90), (0, 0, 97), 2, n=20); pipe('pipe', [(0, 0, 93), (-9, 5, 95), (-50, 26, 44)], 2.2, 24)
    bx('steel', -4, 4, -4, 4, 97, 97.4); [bar('dark', (s * 2, 0, 97), (s * 2, 0, 106), .3) for s in (-1, 1)]; bar('yellow', (-6, 0, 106), (10, 0, 106), 1.2)
    lathe('pipe', [(1, 9), (6.2, 18), (6.2, 38), (2.2, 45)], (-50, 26, 0), n=36); [bar('steel', (-50 + a, 26 + b, 0), (-50 + a, 26 + b, 19), .9) for a in (-5, 5) for b in (-5, 5)]; pipe('pipe', [(-50, 32, 30), (-58, 50, 48), (-66, 62, 48)], 1.8, 18); lathe('silver', [(5, 0), (5, 40), (2, 46)], (-68, 66, 0), n=32)
    # hot stoves
    for i, x in enumerate((38, 53, 68, 83)):
        lathe('silver', [(5.4, 0), (5.4, 38), (6.2, 40), (6.2, 43), (5.2, 47), (2.8, 49.6), (.01, 50.4)], (x, 34, 0), n=40); [lathe('steel', [(5.55, 0), (5.55, .35)], (x, 34, z), n=40, caps=False) for z in (10, 20, 30)]; deck(x - 7, x + 7, 27.4, 29, 39, 'steel', 's'); pipe('pipe', [(x, 28.8, 9), (x, 24, 9)], .9, 14); pipe('rust', [(x, 28.8, 4), (x, 21, 4)], .8, 14)
    pipe('pipe', [(84, 24, 9), (24, 24, 9), (11, 10, Z + 9.5)], 1.6, 20); pipe('rust', [(88, 21, 4), (30, 21, 4)], 1.2, 16); cyl('concrete', (98, 46, 0), (98, 46, 88), 3.4, 2.4, n=30)
    # inclined charging belt
    truss('green', (118, -34, 5), (5, -2, 68), 5, 4, 26, .5); a, b = np.array([118, -34, 4.6]), np.array([5, -2, 67.6]); u = (b - a) / np.linalg.norm(b - a); sd = np.cross(u, [0, 0, 1]); sd /= np.linalg.norm(sd); box('wall', (a + b) / 2 + [0, 0, .7], (4.6, 3.2, np.linalg.norm(b - a)), np.stack([sd, np.cross(u, sd), u], 1))
    for f in (.2, .42, .64): q = a + (b - a) * f; [bar('green', (q[0], q[1] + s * 5, 0), (q[0], q[1] + s * 2, q[2] - 2), 1) for s in (-1, 1)]
    # cast house
    bx('wall', -44, -13.6, -14, 16, 0, 25) if not cut else bx('wall', -44, -13.6, -14, 16, 0, 25); add('roof', [(-45, -15, 25), (-13, -15, 25), (-13, 17, 25), (-45, 17, 25), (-45, 1, 31), (-13, 1, 31)], [(0, 1, 5, 4), (2, 3, 4, 5), (0, 4, 3), (1, 2, 5)]); [bx('dark', -40 + i * 6, -37 + i * 6, -14.2, -13.9, 14, 20) for i in range(4)]
    track(-24, -150, -20); track(-32, -150, -20); bx('dark', -34, -22, -14.4, -13.9, 0, 8); man(-16, -78); man(-14.8, -77); bx('white', 8, 10.4, -62, -56.6, .6, 3.2); bx('white', 8, 10.4, -56.6, -54.8, .6, 2.3); [cyl('dark', (x, y, .6), (x + .4, y, .6), .5, n=12) for x in (7.8, 10.2) for y in (-61, -56)]
    return dict(cam=((22, -112, 15), (6, 0, 47), (17, -92, 17), (5, 0, 46)), lens=21, light='out',
                labels=[('Charging belt', (46, -13.5, 46), 8, -13, 'p'), ('Hot stoves', (68, 34, 44), 12, 5, 'b'), ('Top gas downcomer', (-28, 15, 70), -11, -11, 'p'), ('Layers of ore and coke', (2, -5, 36), 20, -13, 'm'), ('Softening zone', (3, -7, 24.5), 25, -1, 'm'), ('Raceways, over 2,000 °C', (4, -6, 18.8), 25, 6.5, 'm'), ('Liquid iron in the hearth', (3, -6, 13.8), -29, 9, 'm')])


def s05(cut=False):   # cast house
    hall(-19, 19, -30, 22, 19, 10, 'new', -6); bx('sand', -19, 19, -40, 22, -.3, 0)
    F = (0, 14, 0)
    lathe('rust', [(7.6, -1), (7.6, 5.6), (8.4, 9), (8.2, 14), (6.6, 24)], F, n=56); [lathe('steel', [(7.75, 0), (7.75, .3)], (0, 14, z), n=56, caps=False) for z in (.8, 2, 3.4, 4.8)]
    for i in range(48): t = i * math.tau / 48; bar('pipe', (7.72 * math.cos(t), 14 + 7.72 * math.sin(t), 5.6), (8.42 * math.cos(t), 14 + 8.42 * math.sin(t), 9), .16)
    pts = [(10.4 * math.cos(t), 14 + 10.4 * math.sin(t), 8.6) for t in np.radians(np.arange(150, 391, 8))]; pipe('pipe', pts, .95, 18)
    for i in range(17):
        t = math.radians(172 + i * 12.2)
        if abs(t - math.radians(270)) > .12: pipe('steel', [(10.2 * math.cos(t), 14 + 10.2 * math.sin(t), 7.9), (9.6 * math.cos(t), 14 + 9.6 * math.sin(t), 6), (7.9 * math.cos(t), 14 + 7.9 * math.sin(t), 5.2)], .27, 12)
    # taphole and main trough, x = 0, runs to -y; skimmer; slag to +x, iron on to -x
    lathe('concrete', [(1.5, 0), (1.1, 1.1)], (0, 6.7, 1.4), (0, -1, -.1), n=24); ball('white_hot', (0, 5.55, 1.35), .45); cyl('white_hot', (0, 5.6, 1.3), (0, 4.2, .55), .3, .36)
    for s in (-1, 1): bx('sand', s * 1.75 - .55, s * 1.75 + .55, -9.2, 6.2, 0, .75); bx('dark', s * 1.27 - .07, s * 1.27 + .07, -9.2, 6, .1, .8)
    bx('hot', -1.2, 1.2, -9.2, 5.4, .1, .42); bx('white_hot', -.7, .7, 1, 5.4, .3, .47); rubble('slag', (0, 1, .42), (2, 8, .1), 60, .25, 3)
    bx('dark', -2.2, 2.2, -9.7, -9.2, .3, 1.5)     # skimmer
    for a, b in (((1.2, -7.9), (13, -11.5)), ((13, -11.5), (17.5, -18))):      # slag runner, right
        p, q = np.array([*a, .3]), np.array([*b, .22]); bar('slag', p, q, .0) if 0 else None; d = (q - p) / np.linalg.norm(q - p); s = np.array([-d[1], d[0], 0]); R = np.stack([s, d, [0, 0, 1]], 1); L = np.linalg.norm(q - p) + .5
        box('slag', (p + q) / 2, (1.1, L, .2), R); [box('sand', (p + q) / 2 + s * k * .95 + [0, 0, .1], (.75, L, .7), R) for k in (-1, 1)]
    for a, b in (((0, -9.8), (-4, -14)), ((-4, -14), (-5, -34))):     # iron runner, left and on
        p, q = np.array([*a, .25]), np.array([*b, .2]); d = (q - p) / np.linalg.norm(q - p); s = np.array([-d[1], d[0], 0]); R = np.stack([s, d, [0, 0, 1]], 1); L = np.linalg.norm(q - p) + .5
        box('hot', (p + q) / 2, (1.15, L, .2), R); [box('sand', (p + q) / 2 + s * k * 1.0 + [0, 0, .1], (.8, L, .7), R) for k in (-1, 1)]
    # clay gun (left) and taphole drill (right)
    cyl('dark', (-7.5, 3.6, 0), (-7.5, 3.6, 3.6), .8); bar('yellow', (-7.5, 3.6, 3.4), (-4.4, 1.6, 3.2), .9); cyl('steel', (-6.6, -.4, 2.7), (-3.2, 3.4, 2.1), .62); cyl('steel', (-3.2, 3.4, 2.1), (-2.5, 4.2, 1.95), .3)
    cyl('dark', (7.8, 3, 0), (7.8, 3, 4.2), .7); bar('yellow', (7.8, 3, 4), (4.2, .6, 3.8), .8); bar('steel', (3.8, 4.6, 3), (5.2, -4.6, 3.9), .5); cyl('silver', (3.9, 5, 2.7), (5.2, -4.4, 3.5), .09)
    bx('pipe', -5, 5, 1.2, 5.6, 9.8, 11.2); pipe('pipe', [(5, 3.4, 10.6), (12, 3.4, 10.6), (17, 8, 14)], 1.1)    # fume hood over the taphole
    for x, y in ((9.6, -4.5), (11, -3.2), (-9.8, -8)): man(x, y, 0, 'silver')
    rubble('dull', (-1.7, -4, .8), (.5, 10, .1), 30, .22, 11); rubble('sand', (8, -14, .1), (10, 8, .1), 80, .3, 12)
    return dict(cam=((4.6, -25, 6.4), (-.4, 4, 3.6), (3.2, -18.5, 5.2), (-.2, 6, 3.3)), lens=25, light='in',
                labels=[('Taphole', (0, 5.4, 1.6), 15, -15, 'b'), ('Dam that holds back the slag', (1.5, -9.2, 1.35), 21, -5, 'b'), ('Liquid iron', (-.2, -2, .5), -19, 6, 'b'), ('Blast ring pipe', (-8, 7.2, 9), -8, -13, 'm'), ('Clay gun', (-5, 1.4, 2.8), -13, -5, 'm')])


def torpedo(y, z=0, x=0):
    prof = [(1.05, -12.4), (1.15, -10.2), (2.05, -6.4), (2.15, -5), (2.15, 5), (2.05, 6.4), (1.15, 10.2), (1.05, 12.4)]
    c = np.array([x, y, z + 3.15]); lathe('rust', prof, c, (0, 1, 0), n=40)
    for h in (-9, -6.4, -3.4, 0, 3.4, 6.4, 9): r = float(np.interp(h, [p[1] for p in prof], [p[0] for p in prof])); lathe('dark', [(r + .09, -.12), (r + .09, .12)], c + [0, h, 0], (0, 1, 0), n=40, caps=False)
    lathe('dark', [(1.25, 0), (1.05, .75)], c + [0, 0, 1.9], n=26, caps=False); lathe('hot', [(1.0, 0), (.02, .02)], c + [0, 0, 2.52], n=24); lathe('dark', [(1.2, 0), (1.2, .2), (.98, .2), (.98, 0)], c + [0, 0, 2.55], n=24, caps=False)
    for s in (-1, 1):
        bx('dark', x - 1.35, x + 1.35, *sorted((y + s * 10.6, y + s * 15.6)), z + 1.75, z + 2.3); bx('steel', x - 1.3, x + 1.3, *sorted((y + s * 11.1, y + s * 12.6)), z + 2.3, z + 3.7); bx('steel', x - 1.1, x + 1.1, *sorted((y + s * 13.2, y + s * 15)), z + 2.3, z + 3.6)
        for k in range(6):
            yy = y + s * (9.6 + k * 1.15 + (.35 if k > 2 else 0)); [cyl('dark', (x + q * .66, yy, z + .78), (x + q * .84, yy, z + .78), .48, n=22) for q in (-1, 1)]; [bx('steel', *sorted((x + q * .86, x + q * 1.05)), yy - .3, yy + .3, z + .6, z + 1.0) for q in (-1, 1)]
        for q in (-1, 1): bx('steel', *sorted((x + q * .88, x + q * 1.02)), *sorted((y + s * 9.1, y + s * 12.4)), z + 1.0, z + 1.35); bx('steel', *sorted((x + q * .88, x + q * 1.02)), *sorted((y + s * 12.9, y + s * 16.2)), z + 1.0, z + 1.35)
        cyl('dark', (x - .6, y + s * 15.6, z + 1.3), (x - .6, y + s * 16.3, z + 1.3), .2); cyl('dark', (x + .6, y + s * 15.6, z + 1.3), (x + .6, y + s * 16.3, z + 1.3), .2)


def s06(cut=False):   # torpedo wagon
    bx('floor', -160, 200, -60, 300, -.3, 0); [track(x, -50, 240) for x in (0, 5.4)]; torpedo(4, .3); torpedo(38, .3)
    y = 63; bx('yellow', -1.4, 1.4, y - 7, y + 7, 1.5, 2.2); bx('yellow', -1.1, 1.1, y - 6.4, y + 1, 2.2, 4); bx('yellow', -1.4, 1.4, y + 1.4, y + 4.4, 2.2, 5); bx('dark', -1.45, 1.45, y + 1.8, y + 4, 3.6, 4.6); [cyl('dark', (s * .66, y + k, .8), (s * .84, y + k, .8), .5) for s in (-1, 1) for k in (-5, -3, 3, 5)]
    # blast furnace behind, cast house, pipe bridge
    X, Y = 64, 235; lathe('rust', [(8, 12), (9, 22), (6, 42), (5.6, 46), (2.4, 60)], (X, Y, 0), n=40)
    for sx in (-1, 1):
        for sy in (-1, 1): bar('green', (X + sx * 13, Y + sy * 13, 0), (X + sx * 12, Y + sy * 12, 74), 1.6); pipe('pipe', [(X + sx * 4, Y + sy * 4, 45), (X + sx * 6, Y + sy * 6, 56), (X + sx * 6, Y + sy * 6, 80), (X + sx, Y + sy, 92)], 1.25, 14)
    for z in (24, 34, 44, 54, 64, 74): bx('green', X - 13, X + 13, Y - 13, Y - 12, z - 1, z); bx('green', X - 13, X - 12, Y - 13, Y + 13, z - 1, z); bx('steel', X - 13, X + 13, Y - 13, Y - 7, z, z + .2); rail((X - 13, Y - 13, z), (X + 13, Y - 13, z))
    pipe('pipe', [(X, Y, 93), (X + 8, Y, 95), (X + 46, Y + 10, 44)], 2.2); bx('wall', X - 46, X - 13, Y - 16, Y + 16, 0, 26); add('roof', [(X - 47, Y - 17, 26), (X - 12, Y - 17, 26), (X - 12, Y + 17, 26), (X - 47, Y + 17, 26), (X - 47, Y, 32), (X - 12, Y, 32)], [(0, 1, 5, 4), (2, 3, 4, 5), (0, 4, 3), (1, 2, 5)]); bx('dark', -5, 9, Y - 16.2, Y - 15.9, 0, 9)
    [lathe('silver', [(5, 0), (5, 38), (5.8, 42), (3, 49), (.01, 50)], (X + 34 + i * 15, Y + 34, 0), n=32) for i in range(4)]
    for yy in (22, 60, 98): bar('steel', (-7, yy, 0), (-7, yy, 9), .6); bar('steel', (11, yy, 0), (11, yy, 9), .6); truss('steel', (-7, yy, 9.6), (11, yy, 9.6), 1, 1.4, 8, .2)
    pipe('rust', [(-6, 20, 11.2), (-6, 100, 11.2)], .9); pipe('pipe', [(-3.4, 20, 11), (-3.4, 100, 11)], .6)
    man(-4.1, 13); man(-4.7, 14.2); rubble('dark', (-3, 0, .02), (3, 60, .05), 160, .14, 2)
    return dict(cam=((-19, -17, 4.2), (3.2, 9, 5.4), (-14, -12.5, 3.8), (4.2, 11, 5.2)), lens=26, light='dusk',
                labels=[('Brick-lined vessel', (-2, 1, 3.4), -11, -17, 'b'), ('Mouth for filling and pouring', (0, 4, 6), 6, -17, 'b'), ('Blast furnace', (64, 222, 62), 12, 3, 'b'), ('Twelve axles', (-1, -5.6, 1), -10, 14, 'm')])


def s07(cut=False):   # converter, being charged
    hall(-24, 24, -34, 20, 34, 9, 'new', None); bx('floor', -24, 24, -44, -9.5, 7.6, 8); bx('concrete', -24, 24, 9.5, 20, 7.6, 8); bx('floor', -24, 24, -44, 20, -.3, 0)
    a = math.radians(42); ax = np.array([0, -math.sin(a), math.cos(a)]); P = np.array([0, 0, 9.8])
    prof = [(2.2, -5.4), (3.6, -4.6), (4.1, -3), (4.15, 1.5), (3.0, 4.2), (2.1, 5.3)]
    side = np.array([1., 0, 0]); w = np.cross(ax, side)
    if cut:
        lathe('rust', prof, P, ax, 56, 30, 330, False, side); lathe('brick', [(max(.1, r - .8), h + (.6 if i == 0 else 0)) for i, (r, h) in enumerate(prof)], P, ax, 56, 30, 330, False, side)
    else: lathe('rust', prof, P, ax, 56); lathe('dark', [(2.35, 4.9), (2.35, 5.45), (1.7, 5.45), (1.7, 4.9)], P, ax, 40, caps=False); lathe('hot', [(1.72, 0), (.02, .02)], P + ax * 5.32, ax, 36)
    lathe('steel', [(4.35, -.9), (4.9, -.9), (4.9, .9), (4.35, .9)], P, ax, 56, caps=False)     # trunnion ring
    for s in (-1, 1): cyl('steel', P + side * s * 4.6, P + side * s * 7.6, .95, n=28); bx('concrete', *sorted((s * 6.1, s * 8.8)), -2.6, 2.6, 0, 8.6); box('steel', P + side * s * 6.9, (1.5, 2.8, 2.6)); [bar('steel', P + ax * h + side * s * 4.2, P + side * s * 4.7 + ax * h * .2, .5) for h in (-1.9, 1.9)]
    lathe('dark', [(1.1, 0), (1.9, 2.4)], P + side * 7.7, (1, 0, 0), n=30)
    # hood and lance parked above, doghouse
    add('pipe', [(-3.2, 1, 18.5), (3.2, 1, 18.5), (3.2, 7.4, 18.5), (-3.2, 7.4, 18.5), (-2.6, 9, 31), (2.6, 9, 31), (2.6, 14, 31), (-2.6, 14, 31)], [(0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]); [bar('dark', (-3.3 + i * .66, .9, 18.5), (-2.7 + i * .54, 8.9, 31), .1) for i in range(11)]
    cyl('silver', (0, 2.6, 20), (0, 2.6, 36), .2); bx('yellow', -.8, .8, 1.8, 3.4, 31, 32.6)
    for s in (-1, 1): bx('wall', *sorted((s * 9.2, s * 9.9)), -9.5, 9.5, 8, 24)
    bx('wall', -9.9, 9.9, 9.2, 9.7, 8, 34); bx('wall', -9.9, 9.9, -9.8, -9.2, 22, 34)
    # charging ladle on its crane; the lip stands over the mouth
    M = P + ax * 5.3; lip = M + np.array([0, -.35, 2.3]); b = math.radians(62); u = np.array([0, math.sin(b), math.cos(b)]); v = np.array([0, math.cos(b), -math.sin(b)]); c = lip - u * 2.7 - v * 2.35
    if cut: pass
    lathe('steel', [(1.95, -2.5), (2.3, 2.5)], c, u, 44); [lathe('dark', [(r, h), (r, h + .3)], c, u, 44, caps=False) for r, h in ((2.12, -1.6), (2.3, 0), (2.42, 1.9))]; lathe('hot', [(2.05, 0), (.02, .01)], c + u * 2.52, u, 40); lathe('brick', [(2.32, 2.45), (2.32, 2.62), (2.0, 2.62)], c, u, 44, caps=False)
    box('dark', lip + u * .15 - v * .1, (1.1, .5, .8), np.stack([[1, 0, 0], v, u], 1))
    s0 = lip + u * .35 + v * .1; S = [s0 + np.array([0, .75 * t, -.35 * t - 2.6 * t * t]) for t in np.linspace(0, 1.15, 12)]; [cyl('white_hot', p, q, .3 - .008 * i, n=14) for i, (p, q) in enumerate(zip(S[:-1], S[1:]))]
    for s in (-1, 1): cyl('steel', c + side * s * 2.2, c + side * s * 3.1, .42); bx('yellow', *sorted((s * 2.6, s * 3.05)), c[1] - .4, c[1] + .4, c[2] - .7, 25.6); [bar('dark', (s * 2.8, c[1] + k, 25.6), (s * 2.2, c[1] + k, 30), .12) for k in (-.6, 0, .6)]
    bx('yellow', -3.6, 3.6, c[1] - .7, c[1] + .7, 24.8, 26.4); [bx('yellow', -24, 24, c[1] + d - .6, c[1] + d + .6, 29, 31.6) for d in (-2.4, 2.4)]; bx('dark', -3, 3, c[1] - 3, c[1] + 3, 31.6, 33)
    # scrap chute on its car at the side, operators
    q = rot('Z', 82); [box('rust', np.array([14.4, -11.9, 9.6]) + q @ np.array(o), s_, q) for o, s_ in (((0, 0, -.9), (3.6, 9.5, .3)), ((-1.8, 0, 0), (.25, 9.5, 2)), ((1.8, 0, 0), (.25, 9.5, 2)), ((0, -4.7, 0), (3.6, .25, 2)))]; rubble('steel', (14.4, -11.9, 10), (8, 3, 1.4), 170, .55, 3); rubble('rust', (14.4, -11.9, 10.2), (8, 3, 1.2), 90, .5, 4)
    rail((-24, -9.6, 8), (-9.9, -9.6, 8)); rail((9.9, -9.6, 8), (24, -9.6, 8)); man(5.2, -12.4, 8, 'silver'); man(6.3, -12.8, 8, 'silver'); deck(10, 24, -9, 9, 15, 'steel', 'sw'); deck(-24, -10, -9, 9, 15, 'steel', 'se')
    return dict(cam=((-12.6, -25, 13), (1.4, -2, 13.2), (-9.8, -19.6, 13), (1.2, -2, 13)), lens=25, light='in',
                labels=[('Ladle of liquid iron', (.8, -8.2, 17), 17, -9, 'b'), ('Converter, tilted to be filled', (-2, 1, 7.6), -13, 15, 'b'), ('Hood that catches the gas', (-1.6, 1.4, 20), -15, -3, 'b'), ('Scrap chute', (10.6, -11.9, 10.7), 1, -13, 'm')])


def ladle(c, r=1.9, h=4.2, hot=True, m='steel'):
    c = np.array(c, float); lathe(m, [(r * .88, 0), (r, h)], c, n=44); [lathe('dark', [(r * k + .12, z), (r * k + .12, z + .28)], c, n=44, caps=False) for k, z in ((.9, .5), (.95, h * .5), (1, h * .86))]
    for s in (-1, 1): cyl(m, c + [s * r * .95, 0, h * .62], c + [s * (r + .9), 0, h * .62], .36)
    if hot: lathe('hot', [(r * .86, 0), (.02, .01)], c + [0, 0, h + .01], n=40); lathe('brick', [(r * .98, h), (r * .98, h + .1), (r * .86, h + .1)], c, n=40, caps=False)


def s08(cut=False):   # ladle furnace
    hall(-17, 19, -26, 22, 21, 9, 'nwe', 12); bx('floor', -17, 19, -34, 22, -.3, 0); track(0, -34, 14, 0, 3.4); L = 1.55
    bx('dark', -2.6, 2.6, -3.4, 3.4, .7, 1.5); [cyl('dark', (s * 1.6, y, .62), (s * 1.95, y, .62), .5) for s in (-1, 1) for y in (-2.4, 2.4)]; ladle((0, 0, L), 2.15, 4.6)
    zt = L + 4.6; bx('white_hot', -.01, .01, -.01, .01, zt, zt + .01); lathe('white_hot', [(1.9, 0), (1.9, .34)], (0, 0, zt + .02), n=40, caps=False)
    lathe('pipe', [(2.5, .36), (2.5, 1.1), (1.75, 1.7), (1.4, 1.78)], (0, 0, zt), n=44); [pipe('copper', [(2.52 * math.cos(t), 2.52 * math.sin(t), zt + .45 + k) for t in np.linspace(0, math.tau, 30)], .075, 8) for k in (.1, .32, .54)]
    for i in range(3):
        t = math.radians(8.3 + i * 120); e = np.array([.98 * math.cos(t), .98 * math.sin(t)]); cyl('graphite', (*e, zt + .5), (*e, zt + 7.2 + i * .3), .24, n=22); z = zt + 4.9 + i * .72
        cyl('copper', (*e, z - .3), (*e, z + .3), .42, n=22); bar('copper', (*e, z), (6.6, e[1] * 1.6, z), .42); [pipe('dark', [(6.6 + 4.7 * q, e[1] * 1.6 + o + 1.2 * e[1] * q, z - 6.4 * q * (1 - q) + (12 - z) * q * .5) for q in np.linspace(0, 1, 12)], .11, 10) for o in (-.2, .1, .4)]
    for y in (-1.3, 0, 1.3): cyl('steel', (6.2, y, 0), (6.2, y, zt + 6.6), .36)
    bx('steel', 5.3, 7.1, -2.3, 2.3, 0, 4.4); bx('concrete', 11.4, 19, -9, 9, 0, 14); bx('dark', 11.1, 11.5, -3.4, 3.4, 11, 13.4); bar('steel', (6.2, 0, zt + 1.4), (2.2, 0, zt + 1.4), .5)
    # alloy chute, stirring gas, platforms, stairs
    pipe('green', [(-6.5, 5, 16), (-4, 3.6, 11), (-1.2, 1.1, zt + 1.7)], .34); add('green', [(-8.6, 3, 16), (-4.4, 3, 16), (-4.4, 7, 16), (-8.6, 7, 16), (-8.6, 3, 19), (-4.4, 3, 19), (-4.4, 7, 19), (-8.6, 7, 19)], CF and [(0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7), (0, 3, 2, 1)]); pipe('yellow', [(-3.4, -3, .3), (-3.2, -1.5, .9), (-1.8, -.4, 1.5)], .07, 8)
    deck(-10.5, -3.3, -3.6, 5, 5.2, 'steel', 'se'); deck(3.3, 5.2, -5, 5, 5.2, 'steel', 'sw'); deck(-10.5, 5.2, 4.2, 6.6, 5.2, 'steel', 'n'); stairs((-9.8, -11, 0), (-9.8, -3.6, 5.2)); [bar('steel', (x, y, 0), (x, y, 5), .35) for x in (-10, -3.7) for y in (-3.2, 4.6)]
    man(-7.4, -2.2, 5.2, 'silver'); man(-8.4, -1.6, 5.2, 'silver'); ladle((9.5, -16, 0), 2.1, 4.6, False, 'rust'); bx('white', -16.4, -11.4, 6, 14, 5.2, 9.4); bx('dark', -11.45, -11.35, 7, 13, 6.6, 8.4)
    return dict(cam=((-6.6, -16.6, 8.6), (1.4, 0, 7.4), (-5.2, -12.4, 8.3), (1.3, 0, 7.4)), lens=25, light='in',
                labels=[('Three graphite electrodes', (-.5, -.4, 11), -15, -9, 'b'), ('Ladle of steel', (-1, -2, 4.2), -19, 11, 'b'), ('Water-cooled roof', (1.9, -1.6, 7), 16, 11, 'm'), ('Current-carrying arms', (4.4, 0, 12), 13, -11, 'b'), ('Alloy chute', (-4, 3.6, 11.2), -13, -13, 'm')])


def s09(cut=False):   # continuous caster, side open, or the model with names
    bx('roof', -9.4, -9, -46, 60, 0, 44); bx('wall', -9, 40, -46, -45.6, 0, 44); bx('floor', -9, 40, -40, 80, -.3, 0); R = 10.; ZM = 14.6; W = 1.0; y0 = 0.      # mould outlet at y = 0, strand bends towards +y
    B = 4.6; th = np.linspace(0, math.pi / 2, 25); path = [(0, ZM), (0, ZM - .1)] + [(R * (1 - math.cos(t)), B + R * (1 - math.sin(t))) for t in th[1:]]; path = [(0, ZM + .5)] + path + [(34, B)]
    n = len(path); D = .13; v = []
    P = [np.array(p) for p in path]; T = [(P[min(i + 1, n - 1)] - P[max(i - 1, 0)]) for i in range(n)]; Nn = [np.array([-t[1], t[0]]) / np.linalg.norm(t) for t in T]
    def seg(m, a, b, grow=1.):
        v = []
        for i in range(a, b + 1):
            for s in (-1, 1):
                for x in (-W, W): q = P[i] + Nn[i] * s * D * 1.35; v.append((x, q[0], q[1]))
        add(m, v, [f for i in range(b - a) for f in ((4 * i, 4 * i + 1, 4 * i + 5, 4 * i + 4), (4 * i + 2, 4 * i + 6, 4 * i + 7, 4 * i + 3), (4 * i, 4 * i + 4, 4 * i + 6, 4 * i + 2), (4 * i + 1, 4 * i + 3, 4 * i + 7, 4 * i + 5))] + [(0, 2, 3, 1), (4 * (b - a), 4 * (b - a) + 1, 4 * (b - a) + 3, 4 * (b - a) + 2)])
    seg('white_hot', 0, 9); seg('hot', 9, n - 1); k = 0
    # rollers on both sides of the strand, in segments with frames
    for t in np.radians(np.arange(4, 90, 3.6)):
        for s in (-1, 1): r = R + s * .42; y, z = R - r * math.cos(t), B + R - r * math.sin(t); cyl('steel', (-W - .2, y, z), (W + .2, y, z), .2, n=16)
        k += 1
    for t in np.radians(np.arange(4, 88, 14.4)):
        for s in (-1, 1):
            r = R + s * 1.0; p = [np.array([0, R - r * math.cos(q), B + R - r * math.sin(q)]) for q in (t, t + math.radians(12.6))]
            for x in ((-W - .5,) if s < 5 else ()) + ((W + .5,) if False else ()): bar('blue', p[0] + [x, 0, 0], p[1] + [x, 0, 0], .5)
            bar('blue', p[0] + [W + .35, 0, 0], p[1] + [W + .35, 0, 0], .28)
            m_ = (p[0] + p[1]) / 2; d = np.array([0, R - R * math.cos(t + .11), B + R - R * math.sin(t + .11)]); [cyl('jet', m_ + [x, 0, 0], d + [x, 0, 0], .03, .22, n=8) for x in (.95, )]
        a_ = np.array([W + .35, R - (R - 1) * math.cos(t), B + R - (R - 1) * math.sin(t)]); b_ = np.array([W + .35, R - (R + 1) * math.cos(t), B + R - (R + 1) * math.sin(t)]); bar('blue', a_, b_, .22)
    for i in range(24): cyl('steel', (-W - .3, R + .9 + i * 1.25, B - .42), (W + .3, R + .9 + i * 1.25, B - .42), .24, n=16); 
    for i in range(5): cyl('steel', (-W - .2, R + .8 + i * .9, B + .42), (W + .2, R + .8 + i * .9, B + .42), .24, n=16)
    bx('blue', W + .3, W + .7, R + .4, 40, B - .8, B - .35); [bar('concrete', (W + .4, y, 0), (W + .4, y, B - .7), .6) for y in range(12, 41, 5)]; [bar('concrete', (-W - .6, y, 0), (-W - .6, y, B - .7), .6) for y in range(12, 41, 5)]
    # mould, tundish on its car, turret with two ladles
    for s in (-1, 1): bx('copper', -W - .3, W + .3, *sorted((s * .2, s * .42)), ZM, ZM + 1); bx('silver', -W - .5, W + .5, *sorted((s * .42, s * .95)), ZM - .1, ZM + 1.1)
    bx('silver', W + .02, W + .4, -.42, .42, ZM, ZM + 1) if not cut else None; cyl('sand', (0, 0, ZM + .6), (0, 0, ZM + 2.3), .16)
    add('steel', [(-1, -1.6, ZM + 2.2), (1, -1.6, ZM + 2.2), (1, 1.2, ZM + 2.2), (-1, 1.2, ZM + 2.2), (-1.5, -3.8, ZM + 3.9), (1.5, -3.8, ZM + 3.9), (1.5, 1.7, ZM + 3.9), (-1.5, 1.7, ZM + 3.9)], [(0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7), (0, 3, 2, 1)]); bx('hot', -1.4, 1.4, -3.6, 1.6, ZM + 3.75, ZM + 3.8); cyl('sand', (0, -2.6, ZM + 3.4), (0, -2.6, ZM + 5.1), .16)
    for x in (-9, 9 - 6.6): pass
    deck(-9, 4.2, -14, -4.2, ZM + 1.3, 'concrete', 'e', .5); deck(-9, 4.2, 2.2, 8.6, ZM + 1.3, 'concrete', 'en', .5); [bar('steel', (3.9, y, 0), (3.9, y, ZM + .8), .55) for y in (-13.6, -4.6, 8.3)]; bx('steel', 3.6, 4.2, -14, 8.6, ZM + .3, ZM + .8)
    ladle((0, -2.6, ZM + 5.1), 1.85, 4.1); cyl('steel', (0, -8.2, ZM + 1.3), (0, -8.2, ZM + 6), 1.2, n=28); ladle((0, -13.8, ZM + 5.1), 1.85, 4.1); [bar('yellow', (s * 2.35, -8.2, ZM + 6.4), (s * 2.35, y, ZM + 7.4), .7) for s in (-1, 1) for y in (-1.6, -14.8)]; bx('yellow', -2.7, 2.7, -9.4, -7, ZM + 6, ZM + 6.9)
    # torch cutting machine and a cut slab
    for y in (21.6, 24.4): [bar('yellow', (s * 1.9, y, B - .4), (s * 1.9, y, B + 2.4), .3) for s in (-1, 1)]
    bx('yellow', -2.2, 2.2, 21.3, 24.7, B + 2.3, B + 2.8); [cyl('dark', (x, 23, B + 2.3), (x, 23, B + .9), .1) for x in (-.5, .5)]; [cyl('white_hot', (x, 23, B + .9), (x, 23, B + .1), .06) for x in (-.5, .5)]; bx('dark', -W - .02, W + .02, 22.9, 23.1, B - .3, B + .22); bx('dark', -1.6, 1.6, 40, 40.1, B - .6, B - .5)
    man(3.2, 5.6, ZM + 1.3, 'silver'); man(3.2, 6.8, ZM + 1.3); man(4.6, 19.5); man(5.2, 20.4); stairs((3.2, 17.6, 0), (3.2, 8.8, ZM + 1.3)) if 0 else None
    [bar('steel', (-8.4, y, 0), (-8.4, y, 31), .8) for y in range(-20, 56, 9)]; pipe('green', [(-7.6, -10, 3), (-7.6, 50, 3)], .4); pipe('blue', [(-7.6, -10, 4.4), (-7.6, 50, 4.4)], .3); bx('yellow', -9, 40, -9.4, -8, 29, 31); bx('yellow', -9, 40, -6.6, -5.2, 29, 31)
    return dict(cam=((26.5, 20.5, 11.5), (0, 10, 12), (21, 18.6, 11), (0, 10.2, 11.6)), lens=24, light='in',
                labels=[('Ladle on its turret', (1.8, -2.6, 22), 10, -10, 'b'), ('Tundish', (1.4, 1, 18), -14, -6, 'm'), ('Water-cooled mould', (1.4, .6, 15.1), -17, 6, 'b'), ('Strand bends to the flat', (1.1, 4, 7.4), 12, 13, 'm'), ('Torch cutter', (1, 23, 7.2), -3, -15, 'b')])


def stand(y, h=9.4):
    for s in (-1, 1): x = s * 2.35; [bx('green', x - .55, x + .55, y + a, y + b, 0, h) for a, b in ((-2, -1), (1, 2))]; bx('green', x - .55, x + .55, y - 2, y + 2, h - 1.5, h); bx('green', x - .55, x + .55, y - 2, y + 2, 0, 1); bx('steel', x - .45, x + .45, y - .95, y + .95, 1.2, 2.55); bx('steel', x - .45, x + .45, y - .95, y + .95, 5.1, 6.4); cyl('silver', (x, y, 6.4), (x, y, 8), .5)
    bx('green', -2.9, 2.9, y - 1.8, y + 1.8, h, h + .8); [bx('dark', s * 1.1 - .7, s * 1.1 + .7, y - 1, y + 1, h + .8, h + 1.7) for s in (-1, 1)]
    ZP = 3.4
    for z, r, L in ((ZP + .39, .37, 1.95), (ZP - .39, .37, 1.95), (ZP + 1.56, .78, 1.75), (ZP - 1.56, .78, 1.75)): cyl('silver', (-L, y, z), (L, y, z), r, n=30)
    for z in (ZP + .39, ZP - .39): cyl('steel', (1.9, y, z), (7.4, y, z + (.5 if z > ZP else -.3)), .3, n=18)
    [pipe('blue', [(-1.7, y - 1.25, ZP + q), (1.7, y - 1.25, ZP + q)], .1, 8) for q in (.75, 1.0)]


def s10(cut=False):   # hot strip mill
    hall(-14, 20, -22, 104, 20, 9, 'nwe', 22); bx('floor', -14, 20, -34, 104, -.3, 0); ZP = 3.4; Y = [2 + 5.8 * i for i in range(7)]
    for y in Y: stand(y); bx('concrete', 7.4, 10, y - 1.6, y + 1.6, 0, 4.8); bx('blue', 10.6, 15, y - 1.7, y + 1.7, .6, 4.6); cyl('steel', (10, y, 3), (10.8, y, 3), .5)
    ycuts = [-30] + [y for y in Y] + [46]; tk = [.02, .025, .03, .05, .08, .12, .18, .24]
    for a, b, t in zip(ycuts[:-1], ycuts[1:], tk): bx('red_hot' if a < 2 else 'hot', -.8, .8, a, b, ZP - t / 2, ZP + t / 2)
    for i in range(6): y = Y[i] + 2.9; cyl('steel', (-1.3, y, ZP - .22), (1.3, y, ZP - .22), .16); [bar('yellow', (s * 1.2, y - .5, ZP - .9), (s * 1.2, y, ZP - .22), .14) for s in (-1, 1)]
    for i in range(25): cyl('steel', (-1.1, -28 + i * 1.12, ZP - .25), (1.1, -28 + i * 1.12, ZP - .25), .22, n=16)
    [bx('dark', s * 1.45 - .22, s * 1.45 + .22, -30, -.6, 2.4, 3.45) for s in (-1, 1)]; bx('dark', -1.4, 1.4, -30, -.4, 1.6, 2.6)
    # transfer table, descaler, roughing stand, furnace at the back
    bx('hot', -.8, .8, 46, 88, ZP - .05, ZP + .06); [cyl('steel', (-1.1, 45 + i * 1.5, ZP - .32), (1.1, 45 + i * 1.5, ZP - .32), .24, n=14) for i in range(30)]; bx('steel', -2, 2, 43, 45.4, 2, 5.4); cloud((0, 43, 7), (3, 2, 3), 9, 4, .8); stand(74, 11); bx('brick', -9, 7, 90, 103, 0, 9); bx('hot', -1.6, 1.6, 89.9, 90.05, 2.7, 4.8)
    # operator walk with pulpit, side pipes
    deck(-12, -9.4, -14, 60, 4.6, 'steel', 'ews'); [bar('steel', (x, y, 0), (x, y, 4.4), .3) for x in (-11.7, -9.7) for y in range(-13, 60, 6)]; man(-10.6, 6, 4.6); man(-10.2, 7.2, 4.6)
    [pipe(m, [(-4, -8, z), (-4, 60, z)], .22, 12) for m, z in (('blue', .8), ('yellow', 1.4), ('green', 2))]; pass
    return dict(cam=((-7.4, -14.5, 7.6), (-.1, 6.5, 4.3), (-5.9, -10.2, 6.9), (0, 8, 4.3)), lens=26, light='in',
                labels=[('Last of seven stands', (-2.4, 0, 8.6), -14, -13, 'b'), ('Glowing strip', (0, -2.2, 3.45), -14, 17, 'b'), ('Motors and drives', (8.2, 7.8, 4.8), 7, -14, 'b'), ('Work roll', (0, 1.7, 3.8), 21, -5, 'm'), ('Operators’ walkway', (-9.5, 13, 5.7), 2, -15, 'm')])


def coilc(x, y, r=1.0, w=1.5, z=None, ax=(1, 0, 0), m='coil'):
    z = r if z is None else z; ax = np.array(ax, float); c = np.array([x, y, z]) - ax * w / 2; g = random.Random(int(x * 7 + y * 3))
    lathe(m, [(.38, w), (.38, 0), (.6, .02), (.62, .05), (.8, 0), (.82, .04), (r, .01), (r, w - .01), (.82, w - .04), (.8, w), (.62, w - .05), (.6, w), (.38, w)], c, ax, 40, caps=False); lathe('dark', [(r + .012, w * .46), (r + .012, w * .54)], c, ax, 40, caps=False)


def s11(cut=False):   # run-out table, coiler, coils
    hall(-13, 21, -26, 100, 19, 9, 'nwe', 30); bx('floor', -13, 21, -36, 100, -.3, 0); ZP = 2.6
    for a, b, m in ((62, 100, 'hot'), (44, 62, 'red_hot'), (24, 44, 'dull'), (-1.4, 24, 'coil')): bx(m, -.85, .85, a, b, ZP - .02, ZP + .02)
    for i in range(92): cyl('steel', (-1.15, .4 + i * 1.05, ZP - .22), (1.15, .4 + i * 1.05, ZP - .22), .19, n=14)
    [bx('dark', s * 1.45 - .22, s * 1.45 + .22, 0, 98, 1.5, 2.65) for s in (-1, 1)]; bx('dark', -1.4, 1.4, 0, 98, .7, 1.7)
    for i in range(11):     # water headers with curtains
        y = 13 + i * 5.2; [cyl('pipe', (-1.5, y + d, ZP + 2.7), (1.5, y + d, ZP + 2.7), .2, n=14) for d in (0, .8, 1.6, 2.4)]; [bx('jet', -1, 1, y + d - .03, y + d + .03, ZP + .03, ZP + 2.55) for d in (0, .8, 1.6, 2.4)]
        [bar('blue', (-2.2, y + d, 0), (-2.2, y + d, ZP + 3.1), .26) for d in (-.3, 2.7)]; bar('blue', (-2.2, y - .3, ZP + 3.1), (-2.2, y + 2.7, ZP + 3.1), .26); [bar('blue', (-2.2, y + d, ZP + 3.1), (1.7, y + d, ZP + 3.1), .22) for d in (-.3, 2.7)]
    pipe('pipe', [(-3.2, 8, ZP + 3.4), (-3.2, 72, ZP + 3.4)], .5); [pipe('pipe', [(-3.2, 14.2 + i * 5.2, ZP + 3.4), (-1.5, 14.2 + i * 5.2, ZP + 2.8)], .22, 10) for i in range(11)]
    # pinch rolls and coiler with the coil being wound (half sunk in its pit)
    for s in (-1, 1): bx('yellow', s * 1.75 - .35, s * 1.75 + .35, -2.4, .2, 0, 4.4)
    bx('yellow', -2.1, 2.1, -2.2, 0, 4.3, 5); cyl('silver', (-1.4, -1.1, ZP + .47), (1.4, -1.1, ZP + .47), .45, n=26); cyl('silver', (-1.4, -1.3, ZP - .3), (1.4, -1.3, ZP - .3), .27, n=22); [cyl('silver', (s, -1.1, 3.5), (s, -1.1, 4.3), .22) for s in (-1, 1)]
    add('coil', [(-.85, -1.4, ZP + .02), (.85, -1.4, ZP + .02), (.85, -3.7, 1.72), (-.85, -3.7, 1.72)], [(0, 1, 2, 3)]); coilc(0, -4.1, 1.0, 1.7, .78); [cyl('steel', (-1.2, -4.1 + 1.32 * math.cos(t), .78 + 1.32 * math.sin(t)), (1.2, -4.1 + 1.32 * math.cos(t), .78 + 1.32 * math.sin(t)), .2, n=16) for t in np.radians((0, 125, 185))]
    for s in (-1, 1): bx('green', s * 1.5 - .25, s * 1.5 + .25, -5.9, -2.6, 0, 1.3)
    bx('blue', -5.2, -2.3, -5, -3.2, 0, 1.7); cyl('steel', (-2.4, -4.1, .78), (-1, -4.1, .78), .36)
    # coil store
    for i in range(14):
        for j, x in enumerate((8.4, 10.8, 14.6, 17)): coilc(x, -9 + i * 2.35, 1.02, 1.55)
        if i < 13: [coilc(x, -7.82 + i * 2.35, 1.02, 1.55, 2.74) for x in ((8.4, 14.6) if i % 3 else (10.8, 17))]
    man(3.9, 4.2); man(4.3, 5.4); bx('yellow', 12.6, 12.75, -14, 40, 0, .02); bx('yellow', 6.6, 6.75, -14, 40, 0, .02)
    return dict(cam=((4.4, -15.8, 9.8), (1.9, 9, 2.3), (4.1, -11, 8.5), (1.8, 12, 2.3)), lens=25, light='in',
                labels=[('Water curtains', (-.6, 18, 5), -19, -9, 'b'), ('Pinch rolls and coiler', (-1, -2.2, 5), -15, -3, 'b'), ('Finished coils', (8.4, 4, 3.6), 13, -14, 'b'), ('Strip runs into the coiler', (0, -2.6, 2.2), 17, 6, 'm')])
