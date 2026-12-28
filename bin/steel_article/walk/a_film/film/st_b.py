"""Stations 5 to 11: cast house, torpedo train, converters, ladle treatment, caster, hot strip mill, run-out table and coiler."""
from lib import *
from st_a import gallery, tower, chimney, truck

def arcline(p0, v, T, n=14, g=9.8): return [np.asarray(p0, float) + np.asarray(v, float) * t - V3(0, 0, .5 * g * t * t) for t in np.linspace(0, T, n)]
def coilgeo(k, c, ro, w, ri=.38, mat='coil', ax='y'):
    """coil with its axis along y, wound flanks with small steps"""
    g = k.group(f'coil{k.rnd.random()}', c); r = k.rnd; n = 9; e = [r.uniform(0, .05) for _ in range(n)]; rr = np.linspace(ri, ro, n)
    pr = [(ri, -w / 2)] + [(q, -w / 2 - o) for q, o in zip(rr, e)] + [(ro, -w / 2)] + [(ro, w / 2)] + [(q, w / 2 + o) for q, o in zip(rr[::-1], e)] + [(ri, w / 2)]
    A = np.linspace(0, 2 * PI, 56, endpoint=False); vs = [(q * math.cos(a), z, q * math.sin(a)) for a in A for q, z in pr]; m = len(pr); g.add(mat, vs, [(i * m + j, ((i + 1) % 56) * m + j, ((i + 1) % 56) * m + (j + 1) % m, i * m + (j + 1) % m) for i in range(56) for j in range(m)], True); return g

def s5():
    k = K('s05_casthouse', 5); zf = 12.; yc = 10.
    # floor on columns, roof with skylights, open towards the camera
    k.bx(443, 481, -6, 40, zf - .9, zf, 'floor5'); [k.ibeam((x, -6, zf - 1.5), (x, 40, zf - 1.5), .5, 1.2) for x in np.arange(444, 482, 6)]; [k.ibeam((x, y, 0), (x, y, zf - 1), .6, .6) for x in (450, 462, 473) for y in (-5, 4.4, 15.6, 27, 39)]
    k.hall(440, 482, -16, 40, 34, 10.5, 'clad_in', 3, None, None, sides='N', lampstep=1); k.rail([(443, -5.9, zf), (481, -5.9, zf), (481, 6, zf)]); k.rail([(481, 14, zf), (481, 40, zf)]); k.crane(468, -15, 39, 23.2, 7, .35)
    # tap hole block, main trough in sand, skimmer, slag runner to the front, iron runner to the tilting trough
    k.box((438.6, yc, 13.6), (2.6, 3.4, 3.6), 'brick'); k.box((440., yc, 13.6), (.5, 1.3, 1.3), 'dark'); k.sphere((440.3, yc, 13.7), .32, 'tip', 12)
    def runner(x0, y0, x1, y1, w, mat, z=zf, zz=None):
        a, b = V3(x0, y0, 0), V3(x1, y1, 0); d = (b - a) / np.linalg.norm(b - a); s_ = V3(-d[1], d[0], 0); zz = zz if zz is not None else z; L = np.linalg.norm(b - a); n = max(2, int(L / .5))
        for q in (-1, 1):
            k.bar(a + s_ * q * (w / 2 + .35) + V3(0, 0, z + .2), b + s_ * q * (w / 2 + .35) + V3(0, 0, zz + .2), .7, .55, 'brick'); P = [a + (b - a) * u + s_ * q * (w / 2 + .95) + V3(0, 0, z + .1) for u in np.linspace(0, 1, n)]; k.tube(P, [.42 + .1 * math.sin(i * 1.7) for i in range(n)], 'sand', 7)
            k.bar(a + s_ * q * (w / 2 + 1.25) + V3(0, 0, z + .3), b + s_ * q * (w / 2 + 1.25) + V3(0, 0, zz + .3), .1, .7, 'rust')
        k.bar(a + V3(0, 0, z + .25), b + V3(0, 0, zz + .25), w, .12, mat)
    runner(441, yc, 458.6, yc, 1.9, 'iron'); k.box((459, yc, zf + .8), (.9, 3.6, 1.5), 'brick'); k.box((459, yc, zf + 1.65), (1.3, 3.9, .25), 'dark'); runner(459.5, yc, 474.6, yc, 1.1, 'iron')
    runner(456.6, yc - 1.4, 456.6, -5.8, 1.3, 'slag'); k.tube(arcline((456.6, -5.8, zf + .3), (0, -1.6, 0), 1.45), np.linspace(.42, .22, 14), 'slag', 10); k.lathe([(2.2, 0), (3.2, 3.2), (3.4, 3.2), (3.4, 3.), (2.4, -.2)], 'rust', (456.6, -8., .6), n=28); k.cyl((456.6, -8., 3.0), (456.6, -8., 3.1), 3.0, 'slag', 28)
    k.box((476.2, yc, zf + .1), (4.2, 1.9, .9), 'brick'); k.box((476.2, yc, zf + .52), (3.8, 1.0, .1), 'iron'); [k.box((476.2, yc + q * 1.3, zf + .3), (1., .5, 1.4), 'yellow') for q in (-1, 1)]
    # iron leaving the tap hole
    k.tube(arcline((440.3, yc, 13.7), (5.2, 0, .3), .56, 12), np.linspace(.17, .30, 12), 'stream', 12); k.sphere((443.2, yc, zf + .35), .8, 'tip', 12, (1.5, 1, .35))
    Sparks(k, 'tapspray', (440.6, yc, 13.7), (1, -.10, .28), 2600, (3, 13), .20, (.5, 1.7), .013, .030, zf + .15, drag=.9); Sparks(k, 'tapburst', (443.2, yc, zf + .5), (.35, -.2, 1), 2200, (2, 9), .5, (.4, 1.5), .011, .028, zf + .15, box=(2, 1, .2), drag=1.0); Sparks(k, 'skimspark', (459.6, yc, zf + .6), (.2, -.2, 1), 500, (1, 5), .5, (.3, .9), .009, .02, zf + .15, box=(1, 1, .1))
    volume_box(k, 'tapsmoke', (445, yc, zf + 8), (12, 10, 17), steam_mat('st_tap', .16, (.8, .72, .62), .45, 3, 5, glow=((1., .42, .12), .30)))
    area(k, 'tapglow', (445, yc - 1.5, zf + 3.5), (446, yc - 10, zf), 3, 900, (1, .55, .2)); area(k, 'runglow', (464, yc, zf + 1.2), (464, yc - 6, zf + 6), 12, 420, (1, .45, .15), .8)
    # clay gun and drill on their slewing columns, fume hood and duct
    k.cyl((443.5, yc + 6.5, zf), (443.5, yc + 6.5, zf + 3.2), .75, 'yellow', 20); k.bar((443.5, yc + 6.5, zf + 3), (447.5, yc + 3.4, zf + 3), .8, .9, 'yellow'); k.cyl((449.5, yc + 4.4, zf + 2.2), (445.2, yc + 2.6, zf + 1.9), .48, 'steel2', 20); k.cyl((445.2, yc + 2.6, zf + 1.9), (444.4, yc + 2.2, zf + 1.85), .3, 'dark', 14, r1=.16)
    k.cyl((444, yc - 7.5, zf), (444, yc - 7.5, zf + 3.6), .65, 'yellow', 20); k.bar((444, yc - 7.5, zf + 3.4), (449, yc - 5.4, zf + 3.4), .6, .8, 'yellow'); k.bar((447, yc - 5.6, zf + 2.7), (454, yc - 4.6, zf + 3.5), .35, .5, 'steel2'); k.cyl((447, yc - 5.9, zf + 2.5), (454, yc - 4.9, zf + 3.3), .05, 'machined', 6)
    k.lathe([(4.6, 0), (4.4, .8), (1.9, 3.2), (1.9, 5)], 'steel2', (446, yc, zf + 8.2), n=4); k.pipe([(446, yc, zf + 13), (446, yc, zf + 15), (446, yc + 14, zf + 16), (478, yc + 14, zf + 16)], 1.5, 'steel2', 18, 3, 6)
    k.deck(441, 447, 20, 30, zf + 6, 'SE', legs=zf); k.cabinets(462, 37.5, zf, 14); k.stair((474, -1, zf), (480, -1, zf + 3.4)) if False else None
    for x, y, r in ((451.8, 5.6, .9), (463, 5.2, 1.4), (464, 4.6, 1.8), (470.5, 14.5, -1.4)): k.person(x, y, zf, r, 'white', 'white')
    for x, y in ((461, 1), (468, -3), (452, 0)): k.box((x, y, zf), (2.2, 1.4, .9), 'rust', .3, base=True); k.box((x, y, zf + .8), (1.9, 1.1, .3), 'sand', .3, base=True)
    [k.bar((r_, 2 + i * .12, zf + .06), (r_ + 5, 2.3 + i * .12, zf + .06), .05, .05, 'dark') for i, r_ in enumerate((465, 465.4, 464.8, 465.2, 466))]
    [k.box((462.6 + i * 1.75, yc, zf + .78), (1.55, 2.2, .16), 'rust', r_) for i, r_ in enumerate((.02, -.03, .01, .04, -.02))]; k.clutter(462, 480, -4.5, 3, zf, 16, 3); k.clutter(446, 456, 17, 34, zf, 9, 4); [k.worklight(f'wl5{i}', (456 + i * 10, -4, zf + 9), (458 + i * 9, 4, zf), 500) for i in range(3)]
    [beam(k, (x_, y_, 33.6), (x_ + 7, y_ + 8, zf), 1., 2.) for x_, y_ in ((444, 2), (456, 1), (466, 20))]
    k.backwall(441, 482, 39.6, 34, (zf + 6, zf + 12), 15)
    volume_box(k, 'haze5', (462, 12, 23), (42, 54, 21), haze_mat('hz5', .003, (1, .85, .7)))
    # iron falling through the floor into the wagon below
    k.tube(arcline((478.2, yc, zf + .4), (1.0, 0, 0), 1.17, 16), np.linspace(.36, .2, 16), 'stream', 12); Sparks(k, 'fillspark', (479.3, yc, 5.7), (0, -.1, 1), 1500, (1.5, 6.5), .6, (.4, 1.4), .008, .04, .15, box=(.8, .8, .2)); area(k, 'fillglow', (479.3, yc - 1.4, 7.3), (479, yc - 8, 3), 1.5, 500, (1, .5, .18))

def torpedo(k, name, x, y, hotmouth=True):
    """320 t torpedo wagon: refractory-lined barrel between two eight-axle bogie groups"""
    g = k.group(name, (x, y, 0)); z = 3.35
    pr = [(-10.6, .55), (-10.2, 1.0), (-6.4, 1.95), (-2.6, 2.05), (2.6, 2.05), (6.4, 1.95), (10.2, 1.0), (10.6, .55)]; A = np.linspace(0, 2 * PI, 40, endpoint=False); m = len(pr)
    g.add('torp', [(a, r * math.sin(t), z + r * math.cos(t)) for t in A for a, r in pr], [(i * m + j, i * m + j + 1, ((i + 1) % 40) * m + j + 1, ((i + 1) % 40) * m + j) for i in range(40) for j in range(m - 1)], True)
    for a, r in ((-6.4, 1.97), (-2.6, 2.07), (2.6, 2.07), (6.4, 1.97), (-4.5, 2.02), (4.5, 2.02)): g.cyl((a - .09, 0, z), (a + .09, 0, z), r + .07, 'rust', 40)
    g.lathe([(1.05, 1.7), (1.25, 2.35), (1.0, 2.5), (.72, 2.4)], 'slagcrust', (0, 0, z), n=24); g.cyl((0, 0, z + 2.05), (0, 0, z + 2.3), .74, 'iron_still' if hotmouth else 'soot', 20)
    for q in (-1, 1):
        g.cyl((q * 10.4, 0, z), (q * 11.9, 0, z), .62, 'machined', 24); g.box((q * 11.4, 0, z - .9), (1.7, 2.6, 1.9), 'dark'); g.box((q * 11.4, 0, 1.75), (6.8, 2.7, .55), 'torp'); g.box((q * 13.2, 0, 2.6), (2.4, 2.4, 1.5), 'torp'); g.rail([(q * 14.6, -1.3, 2.03), (q * 8.2, -1.3, 2.03)], 1., 'yellow')
        for b in (8.9, 13.8): g.box((q * b, 0, 1.15), (4.1, 2.3, .45), 'dark'); [(g.cyl((q * b + d, y_ - .07, .55), (q * b + d, y_ + .07, .55), .47, 'machined', 20), g.cyl((q * b + d, y_ - .19, .55), (q * b + d, y_ + .19, .55), .16, 'dark', 10), g.box((q * b + d, y_ * 1.33, .62), (.42, .22, .5), 'dark')) for d in (-1.5, -.5, .5, 1.5) for y_ in (-.75, .75)]
        g.cyl((q * 16, 0, 1.05), (q * 16.8, 0, 1.05), .13, 'dark', 8)
    return g
def loco(k, name, x, y):
    g = k.group(name, (x, y, 0)); g.box((0, 0, 1.35), (13, 2.9, .6), 'dark'); g.box((-3, 0, 1.65), (6.4, 2.1, 1.9), 'yellow', base=True); g.box((4.6, 0, 1.65), (3.2, 2.1, 1.6), 'yellow', base=True); g.box((1.5, 0, 1.65), (3., 2.9, 2.9), 'yellow', base=True); g.box((1.5, 0, 3.), (3.06, 2.96, 1.), 'glass', base=True); g.box((1.5, 0, 4.55), (3.5, 3.2, .16), 'dark'); g.cyl((-4, 0, 3.5), (-4, 0, 4.3), .2, 'soot', 10); g.rail([(-6.4, -1.4, 1.65), (0, -1.4, 1.65)], 1.); g.rail([(3.2, -1.4, 1.65), (6.4, -1.4, 1.65)], 1.)
    [g.bx(-6 + i * .7, -5.6 + i * .7, -1.07, -1.04, 1.9, 3.3, 'dark') for i in range(8)]; [(g.cyl((d, y_ - .07, .55), (d, y_ + .07, .55), .55, 'machined', 20)) for d in (-5, -3.2, 3.2, 5) for y_ in (-.75, .75)]; [g.box((s * 6.54, 0, 1.35), (.06, 2.9, .5), 'sign') for s in (1,)]; [g.cyl((6.2, q, 3.4), (6.3, q, 3.4), .14, 'lampc', 10) for q in (-.6, .6)]; return g
def track(k, x0, x1, y, z=0., sl=.65):
    for q in (-.72, .72): k.bar((x0, y + q, z + .12), (x1, y + q, z + .12), .09, .17, 'machined')
    for x in np.arange(x0, x1, sl): k.box((x, y, z + .02), (.26, 2.5, .12), 'dark')
def s6():
    k = K('s06_torpedo', 6); y = 10.; k.bx(486, 640, -90, 110, -.05, -.01, 'ground')
    for yy, a, b in ((y, 462, 806), (y + 6, 462, 640), (-9.5, 500, 640)): k.bx(a, b, yy - 2.2, yy + 2.2, -.04, .015, 'ballast'); track(k, a, b, yy)
    torpedo(k, 'torpfill', 479.3, y)
    T = [torpedo(k, 'torpA', 0, y), torpedo(k, 'torpB', 0, y), loco(k, 'loco', 0, y)]
    for g, o in zip(T, (512, 546, 571)): ANIM.append((g.empty, 6, lambda t, o=o: ((o + 4.2 * (t - 26.5), y, 0), None)))
    torpedo(k, 'torpC', 600, y + 6, False)
    for i, x in enumerate((500, 560, 610)): 
        k.truss((x, -22, 9), (x, 40, 9), 2.4, 'steel', 3, .3); k.truss((x + 3, -22, 9), (x + 3, 40, 9), 2.4, 'steel', 3, .3); [k.cyl((x + d, -22, 11.9 + .4 * (d % 2)), (x + d, 40, 11.9 + .4 * (d % 2)), r, m, 16) for d, r, m in ((.4, .45, 'steel2'), (1.6, .7, 'rust'), (2.8, .3, 'yellow'))]; [k.ibeam((x + d, yy, 0), (x + d, yy, 9), .4, .4) for d in (0, 3) for yy in (-20, 1.4, 20, 38)]
    k.pipes(486, 638, 21, 6.2, 61, 7, 11); k.pipes(486, 638, 21, 9.0, 62, 5, 11); k.pipes(498, 638, -19, 5., 63, 4, 12)
    k.lathe([(17, 0), (17, 52), (14, 56), (.05, 60)], 'clad_blue', (560, 82, 0), n=48); [k.lathe([(17.1, z), (17.5, z + .2), (17.1, z + .4)], 'steel', (560, 82, 0), n=48) for z in range(6, 52, 9)]; chimney(k, 520, 74, 100, 4); chimney(k, 604, 66, 84, 3.4); tower(k, 594, 40, 22, 14, 22); tower(k, 530, 40, 16, 12, 15, 'clad_blue')
    k.box((520, -34, 0), (50, 14, 9), 'clad', base=True); [k.post(x, -5.6, 11) for x in range(492, 640, 22)]
    for x, m in ((534, 'red'), (618, 'red')): k.bar((x, 6.6, 0), (x, 6.6, 4.4), .14, .14, 'dark'); k.box((x, 6.6, 4.4), (.35, .5, 1.1), 'dark'); k.box((x - .2, 6.6, 4.7), (.05, .22, .22), 'sign')
    for x, yy, r in ((546, 4.8, 1.6), (547.2, 4.4, 1.2), (586, 5., 2.4), (603, 4.6, 1.2)): k.person(x, yy, 0, r)
    truck(k, 580, -15, 0)

def ladle(k, name, loc, r=2.15, h=4.7, fill='steelm', level=.86):
    g = k.group(name, loc); g.lathe([(0, .0), (r * .86, 0), (r, h), (r - .3, h), (r * .86 - .3, .35), (0, .35)], 'ladle', n=40); g.lathe([(0, h * level), (r * .9, h * level)], fill, n=40); g.lathe([(r - .3, h - .02), (r + .02, h + .05), (r - .32, h + .12)], 'slagcrust', n=40)
    for z, q in ((h * .30, .92), (h * .56, .96), (h * .72, .98), (h * .95, 1.0)): g.lathe([(r * q + .02, z - .14), (r * q + .16, z - .14), (r * q + .16, z + .14), (r * q + .02, z + .14)], 'rust', n=40)
    for i in range(16): a = 2 * PI * i / 16; g.bar((r * .97 * math.cos(a), r * .97 * math.sin(a), h * .3), (r * 1.03 * math.cos(a), r * 1.03 * math.sin(a), h * .72), .08, .14, 'rust')
    for q in (-1, 1): g.box((q * (r + .1), 0, h * .64), (.5, 1.5, 1.6), 'ladle'); g.cyl((q * r, 0, h * .64), (q * (r + .95), 0, h * .64), .32, 'machined', 18)
    [g.box((x, y_, -.3), (.3, .3, .6), 'rust') for x in (-1.2, 1.2) for y_ in (-1.2, 1.2)]; return g
def yoke(k, x, y, z, top, r=2.15):
    """ladle crane beam with two lamellar hooks; z = trunnion height"""
    k.box((x, y, z + 5.4), (2 * r + 3.0, .9, 1.4), 'yellow'); [(k.box((x + q * (r + .6), y, z + 2.6), (.28, .75, 5.6), 'steel2'), k.box((x + q * (r + .6), y, z - .45), (.28, 1.2, .5), 'steel2')) for q in (-1, 1)]; [k.bar((x + a, y + b, z + 6), (x + a, y + b, top), .05, .05, 'dark') for a in (-2, -1.8, -1.6, 1.6, 1.8, 2) for b in (-.4, .4)]; k.box((x, y, z + 6.4), (4.8, 1.2, .9), 'dark')
VP = [(0, -5.2), (1.9, -5.0), (3.4, -4.2), (4.15, -2.6), (4.15, 2.0), (2.35, 5.4)]                              # converter outside, trunnion at 0
def vessel(k, name, loc, tilt, station=7, cut=None):
    g = k.group(name, loc, (tilt, 0, 0)); a0, a1 = cut or (0, 360); th = 1.0; ins = [(max(0, r - th * (1 if r > 2.4 else .75)), z + (th if i < 3 else 0)) for i, (r, z) in enumerate(VP)]
    g.lathe(VP + ins[::-1], 'brick', a0=a0, a1=a1, n=56, close=True, caps='brick'); g.lathe([(r + .02, z - (.02 if i < 3 else 0)) for i, (r, z) in enumerate(VP)] + [(r + .1, z - (.1 if i < 3 else 0)) for i, (r, z) in enumerate(VP)][::-1], 'vessel', a0=a0, a1=a1, n=56, close=True, caps='machined')
    g.lathe([(4.35, -1.3), (5.1, -1.3), (5.1, 1.3), (4.35, 1.3)], 'vessel', a0=a0, a1=a1, n=56, close=True, caps='machined'); g.lathe([(2.2, 4.9), (2.75, 4.8), (2.6, 5.65), (1.7, 5.6), (1.75, 5.1)], 'slagcrust', a0=a0, a1=a1, n=40, close=True, caps='slagcrust')
    for q in (-1, 1): g.cyl((q * 4.9, 0, 0), (q * 7.2, 0, 0), .85, 'machined', 24); g.box((q * 5.1, 0, 0), (.7, 2.6, 2.9), 'vessel')
    for i in range(18): a = math.radians(a0 + (a1 - a0) * (i + .5) / 18); g.box((4.3 * math.cos(a), 4.3 * math.sin(a), 1.75), (.35, .3, .8), 'rust', a); g.box((4.3 * math.cos(a), 4.3 * math.sin(a), -1.75), (.35, .3, .8), 'rust', a)
    return g
def s7():
    k = K('s07_converter', 7); H = 56; yc, zt = 16., 15.; k.bx(640, 900, -28, 36, -.03, .03, 'floor')
    k.hall(640, 740, -28, 36, H, 12.5, 'clad_in', 2, (-9, 22, 0, 18), None, runway=.62, lampstep=1); X = (668, 696, 724)
    for x in X:                                                                                       # bearing pedestals, drive, platforms behind, bins above, offgas duct
        for q in (-1, 1): k.box((x + q * 6.6, yc, 0), (2.0, 4.6, zt - 1.2), 'concrete', base=True); k.box((x + q * 6.6, yc, zt - 1.2), (1.9, 2.8, 2.4), 'steel2', base=True)
        k.cyl((x + 7.6, yc, zt), (x + 9, yc, zt), 1.7, 'green', 28); [k.motor((x + 8.6, yc + b, zt - 1.6), PI / 2, .7) for b in (-2.2, 2.2)]; k.deck(x - 13.4, x - 8, yc - 5, yc + 6, zt - 1.4, 'S', legs=0); k.deck(x + 9.2, x + 14, yc - 5, yc + 6, zt - 1.4, 'S', legs=0); [k.deck(x - 12, x + 12, yc + 7.5, yc + 13, z, 'S') for z in (zt + 9, zt + 16, zt + 23)]
        k.stair((x - 13, yc - 5.8, 0), (x - 3, yc - 5.8, 7)) if False else None; [k.lathe([(.5, 0), (2, 3), (2, 7)], 'steel2', (x + a, yc + 10, zt + 24), n=16) for a in (-8, -3, 3, 8)]
    # hoods: raised over the outer two, closed over the one that blows
    for i, x in enumerate(X):
        zz = zt + (6.6 if i == 1 else 9.5); k.lathe([(3.6, 0), (3.3, 1.2), (2.9, 4)], 'hood', (x, yc, zz), n=36); [k.lathe([(3.65 - .05 * j, .2 + j * .45), (3.75 - .05 * j, .32 + j * .45), (3.62 - .05 * j, .44 + j * .45)], 'rust', (x, yc, zz), n=36) for j in range(8)]
        k.pipe([(x, yc, zz + 3.8), (x, yc, zz + 9), (x, yc + 9, zz + 20), (x, yc + 9, H + 4)], 2.8, 'hood', 24, 4, 3)
    # 1 charging: ladle tips hot metal into the tilted vessel, box of scrap waits
    vessel(k, 'bofA', (X[0], yc, zt), math.radians(38)); mouth = V3(X[0], yc - 3.3, zt + 4.3)
    lc = V3(X[0], yc - 9.2, zt + 5.4); lad = ladle(k, 'chladle', tuple(lc), 2.15, 4.7, 'iron_still', .8); piv = 3.0
    ang = lambda t: -(1.02 + .10 * math.sin((t - 38) * .8))
    # ladle tips about its trunnions, towards the vessel
    def lm(t): a = ang(t); return (lc[0], lc[1] + piv * math.sin(a) * 1., lc[2] + piv - piv * math.cos(a)), (a, 0, 0)
    ANIM.append((lad.empty, 7, lm)); yoke(k, lc[0], lc[1], lc[2] + piv, 35); ty = k.crane(X[0], -27, 35, 35.4, 9, .30)
    lip = lc + V3(0, 2.15 * math.cos(1.02) + (4.7 - 3) * math.sin(1.02), 3 + (4.7 - 3) * math.cos(1.02) - 2.15 * math.sin(1.02)); d = mouth - lip; T = .72; k.tube(arcline(lip + V3(0, -.3, .15), ((mouth - lip)[0] / T, (d[1] + .3) / T, (d[2] - .5) / T + 4.9 * T), T + .08, 16), np.linspace(.5, .3, 16), 'stream', 14)
    k.cyl(mouth + V3(0, -.3, .2), mouth + V3(0, 1.2, -1.2), 1.75, 'tip', 20); Sparks(k, 'chargespark', mouth + V3(0, 0, .3), (0, -.35, 1), 2600, (2, 10), .42, (.5, 1.9), .010, .05, None, box=(1.5, .6, .4), drag=1., g=8)
    f = k.group('chflame', tuple(mouth)); f.lathe([(1.2, 0), (2.1, 2), (1.9, 5), (.9, 8), (.05, 9.5)], 'flame', n=24); f.lathe([(.8, 0), (1.3, 2), (1., 4.5), (.05, 6.5)], 'flame', n=20)
    area(k, 'chglow', mouth + V3(0, -4, 4), mouth + V3(0, -14, -4), 4, 1700, (1, .52, .2))
    g = k.group('scrapbox', (X[0] - 17, yc - 14, 8.5), (0, -.10, 0)); g.box((0, 0, 0), (9, 3.6, .3), 'rust'); [g.box((0, q * 1.8, 1.1), (9, .2, 2.4), 'rust') for q in (-1, 1)]; g.box((-4.5, 0, 1.1), (.2, 3.6, 2.4), 'rust'); r = random.Random(5); [g.box((r.uniform(-4.2, 4.6), r.uniform(-1.6, 1.6), .5 + r.random() * 2.3), (r.uniform(.2, 1.9), r.uniform(.1, .7), r.uniform(.05, .4)), r.choice(['scrap', 'rust', 'machined', 'steel2']), r.uniform(0, 3), r.uniform(-.6, .6), r.uniform(-.6, .6)) for _ in range(330)]; [k.bar((X[0] - 17 + a, yc - 14 + b, 10.8), (X[0] - 17, yc - 14, 22), .08, .08, 'dark') for a in (-4, 4) for b in (-1.8, 1.8)]; k.bar((X[0] - 17, yc - 14, 22), (X[0] - 17, yc - 14, 35), .1, .1, 'dark')
    # 2 blowing, vessel cut open: bath, foam, lance and its jets
    vessel(k, 'bofB', (X[1], yc, zt), 0, cut=(-28, 208)); b = (X[1], yc, zt); k.lathe([(0, -4.2), (1.7, -4.1), (2.7, -3.3), (3.12, -2.4), (3.12, -1.5), (0, -1.5)], 'steelm', b, -28, 208, 48, True, 'steelm'); k.lathe([(0, -1.5), (3.12, -1.5), (3.12, .5), (2.3, .75), (1.4, .4), (0, -.4)], 'foam', b, -28, 208, 48, True, 'foam')
    [k.sphere(V3(*b) + V3((q := r.uniform(.4, 2.8)) * math.cos(a := math.radians(r.choice([-28, 208]))), q * math.sin(a), r.uniform(-1.5, 1.6)), r.uniform(.08, .28), r.choice(['foam', 'steelm']), 7) for _ in range(260)]
    k.cyl((X[1], yc, zt + .5), (X[1], yc, zt + 34), .19, 'steel2', 14); k.cyl((X[1], yc, zt + .1), (X[1], yc, zt + .6), .24, 'copper', 14); [k.cyl((X[1], yc, zt + .1), (X[1] + 1.1 * math.cos(q), yc + 1.1 * math.sin(q), zt - 1.7), .07, 'arcjet', 8, r1=.36, cap=False) for q in np.arange(0, 6.2, 2 * PI / 5)]
    Sparks(k, 'blowspark', (X[1], yc, zt - .8), (0, -.25, 1), 1100, (4, 13), .38, (.4, 1.4), .010, .05, None, box=(2.6, 2.6, .4), drag=.8); Sparks(k, 'skirtspark', (X[1], yc, zt + 6), (0, -.6, .4), 1500, (3, 10), .8, (.4, 1.6), .009, .045, None, box=(3, 3, .5), drag=1.)
    f = k.group('blowflame', (X[1], yc, zt + 5.2)); f.lathe([(1.2, 0), (2.2, 1.2), (3.1, 2.4), (2.6, 3.6), (1.6, 6)], 'flame', n=28); f.lathe([(.9, 0), (1.5, 1.2), (1.9, 2.4), (.6, 5)], 'flame', n=24); area(k, 'blowglow', (X[1], yc - 4.5, zt + 5.5), (X[1], yc - 14, zt), 4, 1500, (1, .6, .28)); area(k, 'bathglow', (X[1], yc - 4.4, zt - .5), (X[1], yc - 14, zt - 3), 3, 600, (1, .62, .3))
    # 3 tapping: vessel laid back, steel runs from the tap hole into the ladle on its car
    vessel(k, 'bofC', (X[2], yc, zt), math.radians(-82)); tp = V3(X[2], yc + 3.6, zt - 2.9); k.tube(arcline(tp + V3(0, 0, 0), (0, .4, -.6), 1.12, 16), np.linspace(.24, .13, 16), 'stream', 12); lz = 2.; ladle(k, 'tapladle', (X[2], yc + 4., lz), 2.15, 4.7, 'steelm', .72); Sparks(k, 'tapspark', (X[2], yc + 4, lz + 4), (0, -.3, 1), 1500, (1.5, 7), .5, (.4, 1.4), .008, .04, .1, box=(1.2, 1.2, .2))
    k.box((X[2], yc + 4, 1.1), (7, 4.4, .8), 'dark'); [k.cyl((X[2] + a, yc + 4 + q, .55), (X[2] + a, yc + 4.2 + q, .55), .5, 'machined', 16) for a in (-2.6, 2.6) for q in (-2, 1.8)]; [k.bar((X[2] - 14, yc + 4 + q, .1), (760, yc + 4 + q, .1), .12, .16, 'machined') for q in (-1.9, 1.9)]; area(k, 'tapglow7', (X[2], yc + .5, 8), (X[2], yc - 9, 7), 2.5, 900, (1, .6, .28))
    k.crane(738, -27, 35, 35.4, 8, .7); [k.person(*p) for p in ((X[0] - 10, yc - 4, zt - 1.4, -1.2, 'white', 'white'), (X[1] - 10.6, yc - 4, zt - 1.4, -.6, 'white', 'white'), (X[1] + 11, yc - 4, zt - 1.4, 2.6), (X[2] - 9, 4, .03, .8, 'white', 'white'), (652, 1, .03, .3))]
    k.pipes(642, 740, -26.5, 9, 71, 6, 12.5); k.tray(642, 742, -25.5, 14, 7, .9); k.pipes(642, 740, 31, 27, 72, 5, 12.5, 26); k.cabinets(700, -24.5, .03, 14)
    k.clutter(645, 736, -24, -16, .03, 26, 7); k.clutter(650, 735, 0, 8, .03, 16, 8); k.forklift(735, -4, .03, 2.2); [k.worklight(f'wl7{i}', (x_, -2, 24), (x_, 18, 13), 4200) for i, x_ in enumerate((658, 682, 710, 732))]
    [beam(k, (x_, y_, 55), (x_ + 13, y_ + 14, 1), 1.4, 3.4, .045) for x_, y_ in ((648, -12), (664, -14), (681, -11), (699, -14), (716, -12))]
    k.backwall(641, 740, 35.6, 56, (8, 15, 22, 29), 17)
    volume_box(k, 'haze7', (690, 4, 28), (99.5, 63.5, 55.5), haze_mat('hz7', .0024, (1, .88, .75)))

def s8():
    k = K('s08_ladle', 8); yc = 14.; k.hall(740, 806, -28, 36, 40, 11, 'clad_in', 2, None, None, runway=.66, lampstep=1); x = 764
    # ladle furnace: roof, three electrodes on mast arms, bus tubes, alloy chutes
    ladle(k, 'lfladle', (x, yc, 2), 2.15, 4.7, 'steelm', .8); k.box((x, yc, 1.1), (7, 4.4, .8), 'dark'); [k.bar((742, yc + q, .1), (796, yc + q, .1), .12, .16, 'machined') for q in (-1.9, 1.9)]; [k.cyl((x + a, yc + q, .55), (x + a, yc + q + .2, .55), .5, 'machined', 16) for a in (-2.6, 2.6) for q in (-2, 1.8)]
    zr = 7.2; k.lathe([(2.5, 0), (2.5, .5), (1.6, 1.3), (1.0, 1.4)], 'steel2', (x, yc, zr), n=36); [k.pipe([(x + 2.45 * math.cos(a), yc + 2.45 * math.sin(a), zr + .2), (x + 1.3 * math.cos(a), yc + 1.3 * math.sin(a), zr + 1.45)], .1, 'rust', 8) for a in np.arange(0, 6.2, .26)]
    k.lathe([(1.75, 0), (1.98, .02)], 'tip', (x, yc, zr - .12), n=36)
    for i in range(3):
        a = 2 * PI * i / 3 + PI / 2; ex, ey = x + .62 * math.cos(a), yc + .62 * math.sin(a); e = k.group(f'el{i}', (ex, ey, 0)); e.cyl((0, 0, zr - 2.), (0, 0, zr + 7.6), .23, 'graphite', 18); e.cyl((0, 0, zr - 2.4), (0, 0, zr - 1.2), .235, 'cokehot', 18); e.cyl((0, 0, zr + 1.35), (0, 0, zr + 2.3), .24, 'dullred', 18); [e.cyl((0, 0, zr + q), (0, 0, zr + q + .05), .238, 'dark', 18) for q in (3.4, 5.6)]; my = yc + 5.4 + .8 * i; e.box((0, 0, zr + 4.2 + i * .15), (.8, .8, .7), 'copper'); e.bar((0, .2, zr + 4.2 + i * .15), (x - ex + (i - 1) * 1.3, my - ey, zr + 4.2 + i * .15), .4, .55, 'copper'); ANIM.append((e.empty, 8, lambda t, ex=ex, ey=ey, i=i: ((ex, ey, .10 * math.sin(t * 2.3 + i * 2) + .05 * math.sin(t * 7 + i)), None))); k.cyl((x + (i - 1) * 1.3, my, 0), (x + (i - 1) * 1.3, my, zr + 6.4), .32, 'machined', 16); [k.tube([(x + (i - 1) * 1.3 + q, my + .3, zr + 4.3), (x + (i - 1) * 1.3 + q, my + 1.6, zr + 2.4), (x + (i - 1) * 1.3 + q, my + 3.4, zr + 2.2), (x + (i - 1) * 1.3 + q, my + 5, zr + 4.)], .09, 'soot', 8) for q in (-.2, .05, .3)]
    k.sphere((x, yc, zr - .5), .5, 'arc', 12); area(k, 'arcglow', (x, yc - 2.7, zr + .4), (x, yc - 9, zr - 2), 1.4, 700, (.75, .85, 1)); Sparks(k, 'lfspark', (x, yc - .5, zr + .1), (0, -.8, .35), 900, (1.5, 7), .7, (.4, 1.3), .007, .04, .1, box=(3, 2.5, .3)); volume_box(k, 'lfsmoke', (x, yc, zr + 9), (9, 9, 16), steam_mat('st_lf', .10, (.85, .82, .78), .5, 2, 8, glow=((1, .55, .25), .4)))
    k.deck(x - 9, x - 3.4, yc - 5, yc + 8, 6.6, 'SE', legs=0); k.deck(x + 3.4, x + 9, yc - 5, yc + 8, 6.6, 'SW', legs=0); k.box((x, yc + 13.5, 0), (13, 5, 12), 'clad', base=True); [k.lathe([(.4, 0), (1.6, 2.4), (1.6, 6)], 'steel2', (x - 8 + i * 4, yc + 9, 16), n=16) for i in range(5)]; [k.pipe([(x - 8 + i * 4, yc + 9, 16), (x - 8 + i * 4, yc + 9, 14.4), (x + 1.8, yc + 1.2, zr + 1.2)], .2, 'steel2', 8) for i in range(5)]; k.stair((x - 9, yc - 5.6, 6.6), (x - 17, yc - 5.6, 0)); k.cabinets(x + 4, yc + 6.8, 6.6, 6)
    # RH vacuum degasser: vessel on two snorkels in the ladle
    x = 787; ladle(k, 'rhladle', (x, yc, 2), 2.15, 4.7, 'steelm', .9); k.box((x, yc, 1.1), (7, 4.4, .8), 'dark'); [k.cyl((x + q * .85, yc, 5.6), (x + q * .85, yc, 8.4), .52, 'brick', 20) for q in (-1, 1)]; [k.cyl((x + q * .85, yc, 7.6), (x + q * .85, yc, 8.4), .62, 'steel2', 20) for q in (-1, 1)]; k.lathe([(0, 8.4), (1.7, 8.5), (1.9, 9.2), (1.9, 16.5), (1.2, 18), (1.2, 19)], 'steel2', (x, yc, 0), n=36); [k.lathe([(1.92, z), (2.12, z), (2.12, z + .22), (1.92, z + .22)], 'rust', (x, yc, 0), n=36) for z in (9.4, 11.6, 13.8, 16)]; k.lathe([(1.93, 9.7), (1.95, 11.4)], 'dullred', (x, yc, 0), n=36)
    k.pipe([(x, yc, 18.6), (x, yc, 21), (x + 5, yc + 4, 21), (x + 5, yc + 12, 19), (x + 5, yc + 12, 6)], .95, 'steel2', 18, 2.4, 4); k.deck(x - 7, x - 2.4, yc - 4, yc + 6, 9.2, 'SE', legs=0); k.deck(x + 2.4, x + 7, yc - 4, yc + 6, 9.2, 'SW', legs=0); k.deck(x - 7, x + 7, yc + 2.4, yc + 7, 15, 'S', legs=9); k.stair((x + 7, yc - 3.4, 9.2), (x + 17, yc - 3.4, 1)); area(k, 'rhglow', (x, yc - 2.6, 7.6), (x, yc - 8, 5), 1.6, 500, (1, .6, .3))
    k.crane(778, -27, 35, 26.6, 8, .4); [k.person(*p) for p in ((758.6, yc - 3.6, 6.6, .3, 'white', 'white'), (770, yc - 3, 6.6, 2.8, 'white', 'white'), (752, 3, .03, .8), (782.5, yc - 3, 9.2, .4), (794, 2, .03, 2.))]; k.pipes(742, 806, -26.5, 9, 81, 6, 11); k.tray(742, 806, -25.5, 14, 8, .9)
    k.clutter(744, 804, -6, 8, .03, 22, 9); [k.worklight(f'wl8{i}', (x_, 2, 15), (x_, yc, 6), 1900) for i, x_ in enumerate((757, 775, 794))]
    [beam(k, (x_, y_, 39), (x_ + 9, y_ + 10, 1), 1.2, 2.8) for x_, y_ in ((744, -12), (760, -12), (777, -12), (793, 18))]
    k.backwall(740, 806, 35.6, 40, (7, 14, 21), 18)
    volume_box(k, 'haze8', (773, 4, 20), (65.5, 63.5, 39.5), haze_mat('hz8', .0028, (.95, .92, .9))); 

def strand(k, P, w, th, mats_, y):
    """solid bar along the (x, z) polyline P, mats_(i) gives the material of piece i"""
    P = np.asarray(P, float); T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; N = np.stack([-T[:, 1], T[:, 0]], 1) * th / 2
    for i in range(len(P) - 1): k.add(mats_(i), [(P[j][0] + s * N[j][0], y + q * w / 2, P[j][1] + s * N[j][1]) for j in (i, i + 1) for q, s in ((-1, -1), (1, -1), (1, 1), (-1, 1))], [(0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)] + ([(3, 2, 1, 0)] if i == 0 else []) + ([(4, 5, 6, 7)] if i == len(P) - 2 else []), False)
def s9():
    k = K('s09_caster', 9); zf = 15.6; k.hall(806, 902, -28, 36, 40, 12, 'clad_in', 2, None, (-13, 14, 0, 16), runway=.66, lampstep=1); mx = 842.; Rr = 10.2; zm = zf - .7; zh = zm - 1.2 - Rr
    ys = (6., 13.)                                                                                    # two strands
    k.bx(812, 852, 2.6 if False else 17.6, 34, zf - .5, zf, 'floor_dry'); k.bx(812, 836.5, 3., 17.6, zf - .5, zf, 'floor_dry'); k.bx(847.6, 854, 3., 17.6, zf - .5, zf, 'floor_dry'); k.rail([(812, 3, zf), (838, 3, zf)]); k.rail([(847.6, 3, zf), (854, 3, zf), (854, 34, zf)]); [k.ibeam((x, 3.2, zf - .9), (x, 34, zf - .9), .4, .9) for x in np.arange(813, 836, 4.5)]; k.ibeam((812, 3.2, zf - .9), (840, 3.2, zf - .9), .4, .9); [k.ibeam((x, y, 0), (x, y, zf - 1.2), .6, .6) for x in (814, 822, 830) for y in (3.4, 16, 33)]
    # ladle turret with two ladles
    tx, ty = 829., 9.5; k.lathe([(2.8, 0), (2.2, 1.4), (2.2, 3.4)], 'yellow', (tx, ty, zf), n=32); t = k.group('turret', (tx, ty, zf + 3.4)); 
    for q in (-1, 1):
        for s_ in (-1, 1): t.bar((q * -.6, s_ * 1.6, .4), (q * 6.6, s_ * 3.2, 1.0), .9, 1.5, 'yellow'); t.box((q * 6.8, s_ * 3.2, 1.9), (1.4, .8, .6), 'steel2')
    t.cyl((0, 0, 0), (0, 0, 1.2), 2.3, 'yellow', 32); t.box((0, 0, 1.9), (2, 4, 2.2), 'yellow')
    for q, f in ((1, 'steelm'), (-1, 'steelm')): L_ = ladle(t, f'cl{q}', (q * 6.8, 0, -.8), 2.15, 4.7, f, .84); t.lathe([(2.2, 0), (2.2, .4), (.3, .9), (.05, .9)], 'steel2', (q * 6.8, 0, 4.0), n=32) if q > 0 else None
    lx = tx + 6.8; k.cyl((lx, ty, zf + 1.5), (lx, ty, zf + 2.5), .16, 'brick', 12)                       # shroud
    # tundish on its car: open trough, glowing bath, nozzles into the moulds
    tz = zf + .55; g = k.group('tundish', (839, ty, tz)); [g.bar((-2.8 + 0 * q, -5.6, .55), (-2.8, 5.6, .55), .3, 1.2, 'ladle') for q in (0,)]; g.bar((4., -5.6, .55), (4., 5.6, .55), .3, 1.2, 'ladle'); [g.bar((-2.9, q * 5.6, .55), (4.1, q * 5.6, .55), .3, 1.2, 'ladle') for q in (-1, 1)]; g.box((.6, 0, .05), (6.6, 11, .2), 'ladle'); g.box((.6, 0, .72), (6.5, 11, .1), 'steelm'); g.box((1.6, 0, 1.1), (4.6, 11.4, .14), 'steel2'); [g.cyl((3, y - ty, -.9), (3, y - ty, .2), .12, 'brick', 12) for y in ys]
    for q in (-1, 1): g.box((.6, q * 6.4, .3), (8.6, .6, .8), 'yellow'); [g.cyl((a, q * 6.4 - .2, -.3), (a, q * 6.4 + .2, -.3), .3, 'machined', 14) for a in (-3, 4)]
    area(k, 'tundglow', (836.6, ty - 4, zf + 2.6), (836, ty - 12, zf + 3), 2.2, 420, (1, .62, .3)); Sparks(k, 'tundspark', (836.4, ty, zf + 1.3), (0, -.3, 1), 400, (1, 4), .6, (.3, 1.), .009, .022, zf, box=(1, 2, .1))
    A = np.linspace(0, PI / 2, 26); 
    for y in ys:
        k.box((mx - .55, y, zm - .1), (.6, 2.8, 1.2), 'copper'); k.box((mx + .55, y, zm - .1), (.6, 2.8, 1.2), 'copper'); [k.box((mx, y + q * 1.25, zm - .1), (1.6, .4, 1.2), 'steel2') for q in (-1, 1)]; k.box((mx, y, zm + .42), (.5, 2.1, .04), 'steelm')
        P = [(mx, zm - .2), (mx, zm - 1.2)] + [(mx + Rr - Rr * math.cos(a), zm - 1.2 - Rr * math.sin(a)) for a in A[1:]] + [(x, zh) for x in np.arange(mx + Rr + 1, 868.1, 1)]; n = len(P); strand(k, P, 1.9, .25, lambda i: 'cast', y); 
        for i, a in enumerate(np.arange(.03, PI / 2 + .02, .040)):                                       # guide rollers on both faces, split into segments with frames and sprays
            for d in (-.26, .26): r_ = Rr + d; x, z = mx + Rr - r_ * math.cos(a), zm - 1.2 - r_ * math.sin(a); k.cyl((x, y - 1.15, z), (x, y + 1.15, z), .125, 'machined', 12); [k.cyl((x, y + q * 1.15, z), (x, y + q * 1.32, z), .17, 'dark', 8) for q in (-1, 1)]
        for a in np.arange(.02, PI / 2 - .1, .27):
            for d0_, d1_ in ((-.48, -.40), (.40, .48)):
                for q in (-1, 1): Q = [(mx + Rr - (Rr + (d0_ + d1_) / 2) * math.cos(b), y + q * 1.24, zm - 1.2 - (Rr + (d0_ + d1_) / 2) * math.sin(b)) for b in np.linspace(a, a + .24, 5)]; [k.bar(u, v, .16, .26, 'blue') for u, v in zip(Q, Q[1:])]
            for b in (a + .03, a + .21): c_, s_ = math.cos(b), math.sin(b); [k.bar((mx + Rr - (Rr + d) * c_, y - 1.3, zm - 1.2 - (Rr + d) * s_), (mx + Rr - (Rr + d) * c_, y + 1.3, zm - 1.2 - (Rr + d) * s_), .2, .24, 'blue') for d in (-.56, .56)]; [k.bar((mx + Rr - (Rr - .6) * c_, y + q * 1.34, zm - 1.2 - (Rr - .6) * s_), (mx + Rr - (Rr + .6) * c_, y + q * 1.34, zm - 1.2 - (Rr + .6) * s_), .1, .1, 'machined') for q in (-1, 1)]
        for x in np.arange(mx + Rr + .6, 900, 1.05): k.cyl((x, y - 1.2, zh - .30), (x, y + 1.2, zh - .30), .165, 'machined', 14); [k.box((x, y + q * 1.35, zh - .4), (.4, .28, .5), 'dark') for q in (-1, 1)]
        for q in (-1, 1): k.bar((mx + Rr, y + q * 1.35, zh - .8), (900, y + q * 1.35, zh - .8), .3, .4, 'steel'); [k.ibeam((x, y + q * 1.35, 0), (x, y + q * 1.35, zh - 1), .3, .3) for x in np.arange(mx + Rr + 2, 900, 4)]
        [k.motor((x, y - 2.2, zh - 1.5), PI / 2, .35) for x in np.arange(mx + Rr + 2, 900, 6.3)] if y == ys[0] else None
        s_ = k.group(f'cutslab{y}', (0, 0, 0)); s_.box((873.5, y, zh), (9.8, 1.9, .25), 'slab2'); ANIM.append((s_.empty, 9, lambda t, y=y: (((t - 52.5) * .30, 0, 0), None))); o_ = k.group(f'oldslab{y}', (0, 0, 0)); o_.box((886.5, y, zh), (9.6, 1.9, .25), 'slab3'); ANIM.append((o_.empty, 9, lambda t, y=y: (((t - 52.5) * .55, 0, 0), None)))
        tcx = 868.4; [k.bar((tcx - 1.4, y + q * 1.9, zh - .3), (tcx - 1.4, y + q * 1.9, zh + 2.6), .35, .35, 'yellow') for q in (-1, 1)]; [k.bar((tcx + 1.2, y + q * 1.9, zh - .3), (tcx + 1.2, y + q * 1.9, zh + 2.6), .35, .35, 'yellow') for q in (-1, 1)]; k.box((tcx - .1, y, zh + 2.6), (3.2, 4.4, .5), 'yellow'); k.box((tcx, y - 1.2, zh + 3.2), (1.4, 1.2, .8), 'steel2'); [k.cyl((tcx, y + q, zh + .75), (tcx, y + q, zh + 2.4), .07, 'copper', 10) for q in (-.45, .45)]; [k.cyl((tcx, y + q, zh - .5), (tcx, y + q, zh + .75), .03, 'arcjet', 8, r1=.012) for q in (-.45, .45)]; [k.pipe([(tcx, y + q, zh + 2.4), (tcx - .4, y + q, zh + 3.4), (tcx - 1.8, y + 2.4, zh + 3.9), (tcx - 1.8, y + 2.4, 1)], .035, 'red', 6) for q in (-.45, .45)]
        Sparks(k, f'torch{y}', (tcx, y, zh - .1), (0, -.25, -1), 1300, (2, 7), .38, (.35, .9), .007, .035, .12, box=(.06, 1.0, .1)); area(k, f'torchg{y}', (tcx, y - 1.4, zh + .9), (tcx, y - 5, .4), .6, 260, (1, .6, .3))
    volume_box(k, 'spraysteam', (mx + 5.5, 9.5, 8.6), (12, 11, 13), steam_mat('st_cast', .10, (.97, .97, 1.), .5, 2.2, 9, 'box'))
    area(k, 'strandglow', (mx + 9, 2.2, zh + 6), (mx + 6, 9, zh + 4), 6, 220, (1, .5, .2)); k.pipes(812, 900, -26.5, 9, 91, 6, 12); k.pipes(846, 868, 17.5, 5, 92, 5, 8); [k.pipe([(mx + 3 + i * 1.6, 4.2, 0), (mx + 3 + i * 1.6, 4.2, 11.5 - i * 1.9)], .11, 'blue', 8) for i in range(6)]; k.crane(824, -27, 35, 26.6, 8, .62); k.cabinets(856, 20, .03, 14)
    [k.person(*p) for p in ((833.4, 5, zf, .4, 'white', 'white'), (831.5, 4.4, zf, .2, 'white', 'white'), (850.4, 5, zf, 2.7, 'white', 'white'), (859, 1.0, .03, 1.2), (878, .6, .03, 1.7), (879.2, .2, .03, 1.7, 'white', 'white'))]
    k.clutter(810, 836, 4, 8, zf, 8, 10); k.clutter(850, 898, -9, 1.5, .03, 22, 11); k.clutter(808, 838, -8, 14, .03, 14, 12); [k.worklight(f'wl9{i}', l_, t_, p_) for i, (l_, t_, p_) in enumerate((((826, -2, 26), (829, 9, 17), 2200), ((840, 0, 24), (841, 9, 16), 1500), ((862, -2, 11), (858, 8, 3), 700), ((884, -2, 11), (884, 8, 2), 700)))]
    [beam(k, (x_, y_, 39), (x_ + 9, y_ + 10, 1), 1.2, 2.8) for x_, y_ in ((812, -12), (846, -12), (864, -12), (858, 18), (884, -12))]
    k.backwall(806, 901, 35.6, 40, (7, 14, 21), 19)
    volume_box(k, 'haze9', (854, 4, 20), (95.5, 63.5, 39.5), haze_mat('hz9', .0026, (.95, .92, .9)))

def stand(k, x, y, z, w=2.1, h=7.6, gap=.05, wr=.38, br=.78, cover=True):
    """four-high mill stand: two windows housings, work and backup rolls, screws, spindles and drive on the far side"""
    for q in (-1, 1):
        yy = y + q * (w / 2 + .75)
        for a in (-1, 1): k.box((x + a * 1.25, yy, -.4), (.85, .95, h + .4), 'mill', base=True)
        k.box((x, yy, h - .9), (3.4, .95, 1.5), 'mill', base=True); k.box((x, yy, -.4), (3.4, .95, 1.1), 'mill', base=True); k.cyl((x, yy, h + .6), (x, yy, h + 1.5), .5, 'machined', 20); k.box((x, yy, h + .5), (1.7, 1.2, .35), 'dark', base=True)
        for s_ in (-1, 1): k.box((x, yy, z + s_ * (gap + 2 * wr + br)), (1.55, .8, 1.3), 'steel2'); k.box((x, yy, z + s_ * (gap + wr)), (1.0, .7, .62), 'dark')
    for s_ in (-1, 1): k.cyl((x, y - w / 2, z + s_ * (gap + wr)), (x, y + w / 2, z + s_ * (gap + wr)), wr, 'chrome', 32); k.cyl((x, y - w / 2, z + s_ * (gap + 2 * wr + br)), (x, y + w / 2, z + s_ * (gap + 2 * wr + br)), br, 'machined', 36); k.cyl((x, y + w / 2 + .4, z + s_ * (gap + wr)), (x, y + w / 2 + 5.4, z + s_ * .75), .3, 'steel2', 16); k.cyl((x, y + w / 2 + 1.3, z + s_ * (gap + wr)), (x, y + w / 2 + 2.1, z + s_ * (gap + wr) + s_ * .06), .42, 'dark', 16)
    k.box((x, y, h + .5), (2.2, w + 1.6, .3), 'steel', base=True); k.box((x, y + 8.6, 0), (2.6, 2.6, 3.4), 'green', base=True); k.box((x, y + 13.2, 0), (3.4, 5.2, 3.6), 'blue', base=True); k.cyl((x, y + 9.8, 1.7), (x, y + 10.8, 1.7), .35, 'machined', 14)
    [k.pipe([(x + a, y - w / 2 - 1.35, 0), (x + a, y - w / 2 - 1.35, h - 1.2 - i * .5), (x + a, y - w / 2 - .9, h - 1.2 - i * .5)], .06, m, 7) for i, (a, m) in enumerate(((-1.6, 'yellow'), (-1.45, 'steel2'), (-1.3, 'blue'), (1.45, 'red'), (1.6, 'steel2')))]
    for s_ in (-1, 1): k.cyl((x - 1.0, y - w / 2, z + s_ * .95), (x - 1.0, y + w / 2, z + s_ * .95), .06, 'blue', 8)
def table(k, x0, x1, y, z, w=2.1, p=.9):
    for x in np.arange(x0, x1, p): k.cyl((x, y - w / 2, z - .17), (x, y + w / 2, z - .17), .16, 'machined', 14); k.box((x, y - w / 2 - .2, z - .25), (.36, .3, .45), 'dark'); k.box((x, y + w / 2 + .2, z - .25), (.36, .3, .45), 'dark')
    for q in (-1, 1): k.bar((x0, y + q * (w / 2 + .2), z - .62), (x1, y + q * (w / 2 + .2), z - .62), .4, .4, 'steel'); k.bar((x0, y + q * (w / 2 + .05), z + .18), (x1, y + q * (w / 2 + .05), z + .18), .06, .3, 'rust'); [k.box((x, y + q * (w / 2 + .2), 0), (.4, .4, z - .8), 'concrete', base=True) for x in np.arange(x0 + 1, x1, 3.6)]
    for i, x in enumerate(np.arange(x0 + .45, x1, p * 2)): k.cyl((x, y + w / 2 + .5, z - .17), (x, y + w / 2 + 1.3, z - .17), .17, 'blue', 10)
ZP, YL = 1.5, 6.
SX = [996 + 5.8 * i for i in range(7)]
def s10():
    k = K('s10_mill', 10); y, z = YL, ZP; k.bx(902, 1210, -24, 36, -.03, .03, 'floor_mill'); k.hall(902, 1045, -24, 34, 25, 11, 'clad_in', 2, (-15, 14, 0, 13), None, runway=.64, lampstep=1); table(k, 902, 912, y, z); table(k, 936, SX[0] - 2, y, z)
    # walking-beam reheating furnace: steel case, burners, flue pipes, door open, slab leaving
    k.bx(910, 935, y - 7, y + 9, 0, 6.6, 'furncase'); [k.bx(x, x + .3, y - 7.25, y - 7, 0, 6.8, 'steel') for x in np.arange(910, 935.2, 2.4)]; [k.bx(910, 935, y - 7.2, y - 7, zz, zz + .25, 'steel') for zz in (2.2, 4.6, 6.4)]; k.bx(934.9, 935.2, y - 1.5, y + 1.5, .9, 3.6, 'furn'); [k.box((935.4, y + q * 1.9, 2.4), (1, .7, 4.4), 'brick') for q in (-1, 1)]; k.box((935.4, y, 5.2), (1.1, 4.8, 1.6), 'steel2'); [k.bar((935.6, y + q * 1.2, 6), (935.6, y + q * 1.2, 9), .12, .12, 'dark') for q in (-1, 1)]
    for x in np.arange(911.4, 934, 2.4): k.cyl((x, y - 7.9, 3.4), (x, y - 7, 3.4), .42, 'yellow', 16); k.cyl((x, y - 8.2, 3.4), (x, y - 7.9, 3.4), .2, 'dark', 10); k.pipe([(x, y - 7.7, 3.4), (x, y - 7.7, 5.4), (x, y - 8.3, 7.3)], .16, 'steel2', 8); k.box((x + 1.1, y - 7.12, 1.5), (.35, .1, .35), 'furn')
    k.cyl((909, y - 8.3, 7.4), (936, y - 8.3, 7.4), .55, 'steel2', 16); k.cyl((909, y - 6.6, 7.6), (936, y - 6.6, 7.6), .4, 'yellow', 14); k.deck(910, 935, y - 6, y + 8, 7.0, 'SN'); k.lathe([(1.6, 0), (1.3, 14)], 'steel2', (916, y + 4, 7), n=20); k.tray(906, 1040, -9.6 - 12.8, 6, 6, .8)
    area(k, 'doorglow', (936, y, 2.4), (946, y - 3, 1.2), 2.6, 1500, (1, .56, .24)); s_ = k.group('hotslab', (0, y, z + .13)); s_.box((0, 0, 0), (9.4, 1.9, .25), 'slabhot'); ANIM.append((s_.empty, 10, lambda t: ((933.5 + 1.5 * (t - 56.), y, z + .13), None)))
    # descaling box with jets and steam, roughing stand with edger, slab in the bite, transfer bar under heat hoods
    dx = 953; [k.bar((dx + a, y + q * 1.6, 0), (dx + a, y + q * 1.6, 4), .4, .4, 'steel') for a in (-2, 2) for q in (-1, 1)]; k.box((dx, y, 4), (5.2, 4.2, .9), 'steel2', base=True); [k.cyl((dx + a, y - 1.5, z + 1.6), (dx + a, y + 1.5, z + 1.6), .13, 'blue', 12) for a in (-1.2, 1.2)]; [k.add('jet', [(dx + a, y - 1.05, z + 1.55), (dx + a, y + 1.05, z + 1.55), (dx + a - .7 * (1 if a > 0 else -1), y + 1.05, z + .27), (dx + a - .7 * (1 if a > 0 else -1), y - 1.05, z + .27)], [(0, 1, 2, 3)]) for a in (-1.2, 1.2)]
    volume_box(k, 'descale', (dx, y - .5, 5.6), (11, 10, 10.5), steam_mat('st_desc', .42, (.97, .97, .98), .55, 5.5, 10)); r2 = k.group('slab_r', (0, y, z + .13)); r2.box((0, 0, 0), (15, 1.9, .24), 'slabhot'); ANIM.append((r2.empty, 10, lambda t: ((952.5 + 1.1 * (t - 58.5), y, z + .13), None)))
    rx = 966; stand(k, rx, y, z + .1, 2.3, 9.2, .08, .58, .85); [k.cyl((rx - 3.4, y + q * 1.35, z - .5), (rx - 3.4, y + q * 1.35, z + 1.), .5, 'machined', 24) for q in (-1, 1)]; [k.box((rx - 3.4, y + q * 2.5, 0), (1.8, 1.7, 4.6), 'mill', base=True) for q in (-1, 1)]; k.bx(rx, SX[0] - .1, y - .95, y + .95, z, z + .045, 'bar'); Sparks(k, 'scale', (rx + .5, y, z + .3), (.5, -.4, .6), 700, (1.5, 6), .6, (.3, .9), .010, .024, .1, box=(.4, 1.8, .1))
    for x in np.arange(970, 984, 2.6): k.box((x, y, z + 1.5), (2.4, 2.6, .5), 'steel2'); [k.bar((x, y + q * 1.6, 0), (x, y + q * 1.6, z + 1.6), .2, .2, 'steel') for q in (-1, 1)]
    k.box((988, y, z + .75), (1.8, 2.4, .5), 'machined'); [k.box((988, y + q * 1.8, 0), (2.4, 1.1, 5.2), 'mill', base=True) for q in (-1, 1)]; k.box((988, y, 4.4), (2.4, 4.6, 1.2), 'mill', base=True)
    # seven finishing stands, strip thinner and faster, loopers between
    th = (.035, .021, .0135, .009, .0062, .0045, .0032, .0022)
    for i, x in enumerate(SX): stand(k, x, y, z + .02, 2.1, 7.6, th[i + 1] / 2 + .004, .37, .78); area(k, f'gap{i}', (x + 2.9, y - .6, z + .5), (x + 2.9, y - 4, z + 1.2), 1.2, 170 - 12 * i, (1, .42, .12), .5); volume_box(k, f'standsteam{i}', (x + .4, y - .3, 6.4), (4.6, 5, 9.6), steam_mat(f'st_f{i}', .16, (.95, .95, .97), .6, 4.5, 10)) if i % 2 == 0 else None
    P = []
    for i in range(6): a, b = SX[i], SX[i + 1]; P += [(a + (b - a) * u, z + .02 + .22 * math.sin(PI * u) ** 2) for u in np.linspace(0, 1, 12)[:-1]]; k.cyl((a + 2.9, y - 1, z + .12), (a + 2.9, y + 1, z + .12), .1, 'machined', 12)
    P.append((SX[-1], z + .02)); strand(k, P, 1.88, .012, lambda i: 'strip', y); Sparks(k, 'bite', (SX[0], y, z + .1), (.4, -.5, .5), 500, (1.5, 5), .7, (.3, .8), .009, .024, .1, box=(35, 1.8, .1))
    k.deck(990, 1036, y + 3, y + 5.4, 8.6, 'SN'); k.pipes(938, 1044, 17, 6.5, 101, 5, 11); k.deck(SX[0] - 4, SX[-1] + 4, y - 5.0, y - 3.4, 1.0, 'SN', legs=0); k.crane(1012, -23, 33, 16.1, 8, .62); k.box((975, 25, 4), (22, 8, 6), 'clad', base=True); k.box((975, 20.9, 6), (20, .1, 2.2), 'window', base=True)
    [k.person(*p) for p in ((946, -1.4, .03, .5, 'white', 'white'), (985, 1.6, .03, .9), (1003, 1.6, 1., 1.6, 'red', 'white'), (1019, 1.8, 1., 2.0), (1020.4, 1.5, 1., 1.5, 'white', 'white'))]; [k.box((x, -14, 0), (2.8, .9, 1.7), 'rust', base=True) for x in (962, 1008)]; [k.cyl((x, -15, .75 + j * .8), (x + 3.2, -15, .75 + j * .8), .38, 'chrome', 20) for x in (992, 997, 1022) for j in (0, 1)]
    k.clutter(904, 1044, -20, -11.5, .03, 46, 13); k.clutter(940, 990, -2.6, 1.4, .03, 12, 14); k.forklift(976, -11, .03, .3); [k.worklight(f'wl10{i}', (x_, -6.5, 9.5), (x_ + 2, y - 2, 3), p_) for i, (x_, p_) in enumerate([(914, 420), (922, 420), (931, 420), (944, 260), (958, 420), (972, 320), (984, 320)] + [(x + 1, 300) for x in SX])]; k.bx(902, 1210, -9.7, -9.55, .035, .04, 'yellow')
    [beam(k, (x_, y_, 24.5), (x_ + 7, y_ + 8, .5), .9, 2.0) for x_ in (926, 948, 970, 992, 1014, 1036) for y_ in (-9.5, 19.5)]
    k.backwall(903, 1044, 33.6, 25, (7, 13), 20); [k.text(f'F{i + 1}', (x, 4.0 if False else y - 1.05 - 1.235, 6.95), 1.1) for i, x in enumerate(SX)]; k.text('R1', (rx, y - 1.15 - 1.235, 8.6), 1.2)
    volume_box(k, 'haze10', (973.5, 5, 12.5), (142.5, 57.5, 24.8), haze_mat('hz10', .0018, (.95, .92, .9)))

def s11():
    k = K('s11_coiler', 11); y, z = YL, ZP; k.hall(1045, 1210, -24, 34, 25, 11, 'clad_in', 2, None, (-12, 12, 0, 12), runway=.64, lampstep=1); xe = 1106; table(k, SX[-1] + 2, xe, y, z, p=.75)
    k.bx(SX[-1], xe - 1, y - .94, y + .94, z, z + .012, 'strip')                                         # strip under the headers, cooled as it runs
    for x in np.arange(1044, 1092, 1.55): k.cyl((x, y - 1.3, z + 2.2), (x, y + 1.3, z + 2.2), .16, 'steel2', 12); [k.tube([(x, y + q, z + 2.3), (x + .13, y + q, z + 2.5), (x + .28, y + q, z + 2.36), (x + .3, y + q, z + 2.1)], .035, 'machined', 5, False) for q in np.arange(-1.1, 1.15, .22)]; k.add('curtain', [(x + .3, y - 1.12, z + 2.1), (x + .3, y + 1.12, z + 2.1), (x + .33, y + 1.05, z + .02), (x + .33, y - 1.05, z + .02)], [(0, 1, 2, 3)])
    for q in (-1, 1): k.cyl((1042, y + q * 1.75, z + 2.5), (1094, y + q * 1.75, z + 2.5), .3, 'blue', 14); [k.bar((x, y + q * 1.75, 0), (x, y + q * 1.75, z + 2.3), .22, .22, 'steel') for x in np.arange(1043, 1095, 4.65)]
    [k.bar((x, y - 1.8, z + 2.75), (x, y + 1.8, z + 2.75), .16, .2, 'steel') for x in np.arange(1043, 1095, 4.65)]; volume_box(k, 'rot_steam', (1068, y, 3.6), (52, 7, 7), steam_mat('st_rot', .08, (.97, .97, 1.), .38, 2.2, 11, 'plumeX')); k.bx(1044, 1094, y - 2.4, y + 2.4, .02, .06, 'floor_wet'); k.deck(1040, 1100, y - 5.4, y - 3.8, 1.0, 'SN', legs=0)
    # down coiler: pinch rolls, strip bending down to the mandrel, wrapper rolls, growing coil
    cx, cz = 1110.6, -.2; [k.cyl((xe - .4, y - 1.1, z + s_ * .36), (xe - .4, y + 1.1, z + s_ * .36), .34, 'chrome', 28) for s_ in (-1, 1)]; [k.box((xe - .4, y + q * 1.7, 0), (2.6, .9, 4.6), 'mill', base=True) for q in (-1, 1)]; k.box((xe - .4, y, 4.2), (2.6, 4.3, .9), 'mill', base=True)
    cx, cz = 1111.2, 1.7; P = [(xe - .4, z)] + [(xe - .4 + u, z + .55 * math.sin(u / 4.4 * PI / 2)) for u in np.linspace(.3, 4., 10)]; strand(k, P + [(cx - .2, cz + 1.02)], 1.88, .015, lambda i: 'striptail', y); c = coilgeo(k, (cx, y, cz), 1.0, 1.9, mat='hotcoil'); ANIM.append((c.empty, 11, lambda t: (None, (0, t * 3.2, 0)))); k.cyl((cx, y - 2., cz), (cx, y + 3.4, cz), .36, 'machined', 24); k.box((cx, y + 3.6, 0), (3.2, 2.2, 3.4), 'mill', base=True); k.motor((cx, y + 7, .4), PI / 2, 1.5)
    [(k.cyl((cx + 1.22 * math.cos(a), y - 1., cz + 1.22 * math.sin(a)), (cx + 1.22 * math.cos(a), y + 1., cz + 1.22 * math.sin(a)), .2, 'machined', 18), [k.bar((cx + 1.22 * math.cos(a), y + q * 1.15, cz + 1.22 * math.sin(a)), (cx + 2.1 * math.cos(a), y + q * 1.15, cz + 2.1 * math.sin(a)), .24, .3, 'yellow') for q in (-1, 1)]) for a in (-.5, 3.6, 5.0)]; area(k, 'coilglow', (cx - 1, y - 2.6, 2.6), (cx - 2, y - 7, 1), 1.6, 260, (1, .35, .1))
    # finished coils on the conveyor and in the store
    for i, m in enumerate(('warmcoil', 'warmcoil2', 'coil')): coilgeo(k, (1119 + i * 5.2, y - 3.2, 1.55), 1.0, 1.75, mat=m); k.box((1119 + i * 5.2, y - 3.2, 0), (2.4, 2., .75), 'yellow', base=True)
    k.bx(1116, 1134, y - 4.6, y - 1.8, 0, .3, 'steel'); r = k.rnd
    for row, yy in enumerate((-19, -15.6, -9.2 + 22.6, 17., 20.6, 24.4, 28.2)):
        n = 26
        for j in range(n): x = 1138 + j * 2.3 + (row % 2) * .2; (coilgeo(k, (x, yy, 1.05), 1.02, r.uniform(1.4, 1.9), mat='coil') if r.random() > .06 else None)
        for j in range(n - 1): x = 1139.15 + j * 2.3 + (row % 2) * .2; (coilgeo(k, (x, yy, 1.05 + 1.74), 1.0, r.uniform(1.4, 1.9)) if r.random() > (.25 if row in (0, 1) else .12) else None)
        k.bx(1136, 1198, yy - 1.1, yy + 1.1, 0, .06, 'dark')
    for yy in (-12.6, 10.4): k.bx(1118, 1208, yy - .07, yy + .07, .03, .04, 'yellow')
    k.crane(1163, -23, 33, 16.1, 8, .42); cy_ = -23 + 56 * .42; k.bar((1163, cy_, 8.4), (1163, cy_, 17), .3, .3, 'dark'); coilgeo(k, (1163, cy_, 6.6), 1.0, 1.7); [k.bar((1163 + 0, cy_ + q * 1.15, 6.4), (1163, cy_ + q * 1.15, 8.6), .5, .18, 'yellow') for q in (-1, 1)]; k.box((1163, cy_, 8.5), (.7, 2.6, .5), 'yellow')
    truck(k, 1196, -4, PI) if False else None; [k.person(*p) for p in ((1100, -1.4, .03, 1.4), (1140, -9.6, .03, .4, 'red', 'white'), (1152, 8.6, .03, 2.2), (1153, 8.2, .03, 2.6, 'white', 'white'))]; k.pipes(1046, 1200, -22.8, 8, 111, 5, 11); k.cabinets(1100, 16, .03, 10)
    k.clutter(1048, 1130, -20, -12, .03, 30, 15); k.forklift(1128, -9, .03, 1.); [k.worklight(f'wl11{i}', (x_, -6.5, 9.5), (x_ + 2, y - 2, 2), 320) for i, x_ in enumerate((1048, 1060, 1072, 1084, 1098, 1112, 1124))]
    [beam(k, (x_, y_, 24.5), (x_ + 7, y_ + 8, .5), .9, 2.0) for x_ in (1058, 1080, 1102, 1124, 1146, 1168) for y_ in (-9.5, 19.5)]
    k.backwall(1046, 1209, 33.6, 25, (7, 13), 21)
    volume_box(k, 'haze11', (1127.5, 5, 12.5), (164, 57.5, 24.8), haze_mat('hz11', .0018, (.95, .95, 1.)))
    k.bx(1210, 1330, -90, 110, -.05, .0, 'ground'); [tower(k, x, yy, 16, 14, 14, 'clad_blue') for x, yy in ((1262, 26), (1290, -30))]; [k.post(x, 9, 11) for x in (1216, 1240, 1264)]
