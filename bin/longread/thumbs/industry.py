"""German industry: seven kinds of works on round plates, joined like a graph, from the air."""
import sys, math, random
from blenderkit import runtime as rt, look
sys.path.insert(0, str(rt.here()))
from common import *
random.seed(4)
a = rt.args({'samples': 256, 'res': '1200x800', 'opaque': True})
look.clear(); BG = '#bce6d0'; light(BG, sun=(-.9, .25, .95), power=2.1, soft=5, sky=.55)
W = mat('#fbfaf4', .6); G = mat('#0e7c5b', .55); O = mat('#d08a14', .5); I = mat('#12332b', .5); L = mat('#8fd0b2', .6)
S = mat('#dfe9e3', .4, .1); GL = mat('#4aa587', .3); pl = mat('#eaf7ef', .7); D = mat('#9db8ab', .5)
floor(BG)
N = {'car': (0, 0, 3.3), 'chem': (-7.4, 2.9, 2.35), 'mach': (6.9, 3.2, 2.2), 'steel': (-5.2, -4.3, 2.2), 'log': (5.6, -4.2, 2.25), 'shop': (.3, 6.6, 1.75), 'chip': (12.2, -1.0, 1.7), 'silo': (-12.2, -1.6, 1.7)}
for x, y, r in N.values():
    lathe(pl, [(0, 0), (r, 0), (r, .2), (r - .06, .26), (0, .26)], Matrix.Translation((x, y, 0)), n=160)
def link(p, q, m, w):
    x0, y0, r0 = N[p]; x1, y1, r1 = N[q]; A, B = Vector((x0, y0, .1)), Vector((x1, y1, .1)); d = (B - A)
    box(m, (A + B) / 2 + Vector((0, 0, -.02)), (d.length, w, .13), .03, math.degrees(math.atan2(d.y, d.x)))
E_ = [('car', 'chem', G, .5), ('car', 'mach', G, .62), ('car', 'steel', O, .5), ('car', 'log', G, .4), ('car', 'shop', G, .3), ('mach', 'chip', G, .3),
      ('chem', 'silo', G, .24), ('steel', 'silo', O, .24), ('steel', 'log', G, .2), ('mach', 'shop', G, .24), ('log', 'chip', G, .24), ('chem', 'shop', G, .18), ('chem', 'steel', G, .24)]
for e in E_: link(*e)
z = .26
def T(k, dx=0, dy=0, rot=0): return Matrix.Translation((N[k][0], N[k][1], z)) @ Matrix.Rotation(math.radians(rot), 4, 'Z') @ Matrix.Translation((dx, dy, 0))
def B(k, m, c, s, rot=0, bv=.03): box(m, (c[0], c[1], c[2] + s[2] / 2), s, bv, M=T(k, rot=rot))
def C(k, m, x, y, r, h, z0=0, r2=None, rot=0):
    M = T(k, rot=rot); cyl(m, M @ Vector((x, y, z0)), M @ Vector((x, y, z0 + h)), r, r2, bevel=.02)
FL = Matrix.Rotation(math.pi, 4, 'Z')
# car plant: sawtooth hall, body shop, office, chimney
for i in range(6):
    y = -1.45 + i * .5
    prism(W, [(-.25, 0), (.25, 0), (.25, 1.25), (-.25, .8)], 3.3, T('car', -.35, y, 12) @ FL)
    prism(GL, [(.252, .85), (.262, .85), (.262, 1.2), (.252, 1.2)], 3.1, T('car', -.35, y, 12) @ FL)
    prism(G, [(-.24, .815), (.25, 1.255), (.25, 1.275), (-.24, .835)], 3.3, T('car', -.35, y, 12) @ FL)
B('car', W, (1.85, -.45, 0), (.85, 2.1, .75), 12); B('car', O, (1.85, 1.3, 0), (.8, .9, 1.7), 12)
C('car', W, -1.5, 2.05, .17, 2.5, rot=12); C('car', O, -1.5, 2.05, .175, .3, 2.0, rot=12); C('car', W, -.9, 2.05, .17, 2.1, rot=12); C('car', O, -.9, 2.05, .175, .3, 1.6, rot=12)
for i in range(10): B('car', [G, O, W, I][i % 4], (-1.9 + i * .34, -2.2, 0), (.2, .42, .16), 12, .04)
# chemistry: spheres, columns, pipe rack
for i, (x, y) in enumerate([(-1.1, -.9), (-.1, -1.2), (-1.2, .15)]):
    M = T('chem', x, y); lathe(W, [(.46 * math.sin(math.pi * k / 24), .62 - .46 * math.cos(math.pi * k / 24)) for k in range(25)], M, n=64)
    for t in range(6): cyl(D, M @ Vector((.4 * math.cos(t * 1.047), .4 * math.sin(t * 1.047), 0)), M @ Vector((.42 * math.cos(t * 1.047), .42 * math.sin(t * 1.047), .6)), .03, n=8)
for i, (h, r, m) in enumerate([(2.6, .2, S), (3.1, .26, W), (2.1, .2, S), (1.7, .3, G)]):
    C('chem', m, -.1 + i * .56, .75, r, h); C('chem', I, -.1 + i * .56, .75, r + .05, .05, h * .4); C('chem', I, -.1 + i * .56, .75, r + .05, .05, h * .75)
B('chem', D, (.75, .1, .5), (2., .3, .07)); B('chem', W, (.95, -.8, 0), (1.0, .8, .7))
for k in (-.08, .0, .08): M = T('chem'); cyl(O if k == 0 else S, M @ Vector((-.3, .1 + k, .62)), M @ Vector((1.8, .1 + k, .62)), .035, n=12)
for x in (-.15, .7, 1.6): B('chem', D, (x, .1, 0), (.06, .3, .5), 0, .005)
# machine maker: big hall with skylights and office block
B('mach', W, (-.25, 0, 0), (2.5, 1.9, .8), -18)
for i in range(4): B('mach', GL, (-1.15 + i * .6, 0, .8), (.26, 1.5, .1), -18, .02)
B('mach', G, (1.35, -.2, 0), (.6, 1.4, 1.5), -18); B('mach', O, (-.2, -1.35, 0), (1.2, .4, .4), -18)
# steel: furnace, stoves, casting hall, chimney
M = T('steel', .35, .35); lathe(D, [(.62, 0), (.62, .5), (.72, .8), (.42, 1.9), (.3, 2.1), (.3, 2.35), (0, 2.35)], M, n=64)
for i in range(3): C('steel', S, -1.45 + i * .02 + i * .42 * .6, 1.0 - i * .62, .24, 1.35); 
for i in range(3):
    M = T('steel', -1.45 + i * .27, 1.0 - i * .62); lathe(S, [(.24 * math.cos(k * math.pi / 16), 1.33 + .2 * math.sin(k * math.pi / 16)) for k in range(9)], M, n=48)
M = T('steel'); tube(O, [M @ Vector(p) for p in [(.35, .35, 2.3), (.35, .35, 2.75), (-.35, .25, 2.4), (-.95, .05, 1.65)]], .1)
prism(W, [(-.6, 0), (.6, 0), (.6, .6), (0, .95), (-.6, .6)], 2.4, T('steel', .25, -1.05))
B('steel', O, (1.35, .5, 0), (.5, .9, .5))
# logistics: flat warehouse, docks, lorries
B('log', W, (0, .45, 0), (2.9, 1.5, .62), 8)
for i in range(5): B('log', GL, (-1.1 + i * .55, .5, .62), (.3, 1.1, .05), 8, .01)
B('log', G, (0, -.31, .42), (2.9, .12, .1), 8, .01)
for i in range(6): B('log', [G, O, W][i % 3], (-1.2 + i * .48, -.78, .06), (.26, .72, .28), 8, .02); B('log', I, (-1.2 + i * .48, -1.24, .03), (.24, .15, .22), 8, .02)
# small workshops
for i, (x, y, r) in enumerate([(-.75, .4, 10), (.2, .65, 10), (-.35, -.55, 10), (.75, -.35, 100)]):
    prism([G, O, G, I][i], [(-.36, .4), (0, .78), (.36, .4), (.33, .4), (0, .74), (-.33, .4)][:3], .84, T('shop', x, y, 0) @ Matrix.Rotation(math.radians(r), 4, 'Z'))
    prism(W, [(-.32, 0), (.32, 0), (.32, .42), (-.32, .42)], .78, T('shop', x, y, 0) @ Matrix.Rotation(math.radians(r), 4, 'Z'))
# chip fab and silos
B('chip', W, (0, 0, 0), (1.7, 1.5, .7), 20)
for i in range(3):
    for j in range(3): B('chip', G if (i + j) % 2 else GL, (-.5 + i * .5, -.45 + j * .45, .7), (.34, .3, .1), 20, .02)
for i in range(3):
    for j in range(2):
        C('silo', S if (i + j) % 2 else W, -.6 + i * .6, -.3 + j * .6, .28, 1.3); C('silo', G, -.6 + i * .6, -.3 + j * .6, .29, .16, 1.3, .06)
# trees
tr = mat('#5bb892', .8)
for _ in range(400):
    x, y = random.uniform(-17, 17), random.uniform(-11, 12)
    if any(math.hypot(x - n[0], y - n[1]) < n[2] + .45 for n in N.values()): continue
    ok = True
    for p, q, *_r in E_:
        A, Bq = Vector(N[p][:2]), Vector(N[q][:2]); d = Bq - A; t = max(0, min(1, (Vector((x, y)) - A).dot(d) / d.length_squared))
        ok &= (Vector((x, y)) - A - d * t).length > .75
    if ok and random.random() < .15: s = random.uniform(.2, .36); lathe(tr, [(s * math.sin(math.pi * k / 12), s * .8 - s * math.cos(math.pi * k / 12)) for k in range(13)], Matrix.Translation((x, y, 0)), n=24)
look.camera((3.5, -21, 33), (0, .35, .3), lens=62)
rt.setup(a); rt.render(a)
