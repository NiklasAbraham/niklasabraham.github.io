"""German transport: a goods train crossing over a motorway."""
import sys, math, random
from blenderkit import runtime as rt, look
sys.path.insert(0, str(rt.here()))
from common import *
random.seed(2)
a = rt.args({'samples': 256, 'res': '1200x800', 'opaque': True})
look.clear(); BG = '#fbe08a'; light(BG, sun=(-.7, -.75, 1.), power=2.5, soft=5, sky=.6)
R = mat('#b3202c', .4, coat=.3); B_ = mat('#2a6fa8', .5); W = mat('#fbf7ee', .5); I = mat('#2b2226', .5); road = mat('#c9c3bd', .85)
con = mat('#efe9df', .8); gl = mat('#33414d', .15); st = mat('#8d8a8c', .4, .5); lamp = mat('#fffbe8', .3, emit=1.); tail = mat('#e0483f', .4); Y = mat('#e3a81c', .5)
floor(BG)
# motorway along y
for s in (-1, 1):
    box(road, (s * 7.1, 0, .0), (12, 400, .12), 0)
    for x in (1.55, 12.6): box(W, (s * x, 0, .065), (.18, 400, .02), 0)
    for x in (5.1, 8.8):
        for k in range(-14, 30): box(W, (s * x, k * 7., .065), (.17, 3.2, .02), 0)
    for q, zz in ((.45, .75),): 
        box(st, (s * q, 0, zz), (.1, 400, .3), 0)
    box(st, (s * 13.6, 0, .75), (.1, 400, .3), 0)
    for k in range(-40, 90): box(st, (s * .45, k * 2.5, .35), (.1, .1, .7), 0); box(st, (s * 13.6, k * 2.5, .35), (.1, .1, .7), 0)
# bridge
H = 7.0
box(con, (0, 0, H - .75), (160, 5.4, 1.5), .06); box(con, (0, 0, H - .05), (160, 6.6, .3), .05)
for x in (0, -17.2, 17.2):
    for y in (-1.5, 1.5): cyl(con, (x, y, 0), (x, y, H - 1.4), .62)
    box(con, (x, 0, H - 1.65), (1.6, 5., .5), .08)
for s in (-1, 1):
    box(st, (0, s * 3.15, H + 1.), (160, .06, .06), 0); box(st, (0, s * 3.15, H + .6), (160, .05, .05), 0)
    for k in range(-40, 41): box(st, (k * 2, s * 3.15, H + .5), (.06, .06, 1.), 0)
    box(st, (0, s * .75, H + .2), (160, .1, .18), 0)
Z = H + .3
def wheels(x):
    for s in (-1, 1):
        for d in (-.95, .95): cyl(I, (x + d, s * .72, Z + .46), (x + d, s * .9, Z + .46), .46, bevel=.02)
        box(I, (x, s * .98, Z + .55), (2.6, .14, .3), .04)
def loco(x0):
    L = 17.
    prof = [(-L / 2, .9), (-L / 2 - .15, 1.6), (-L / 2 + .75, 3.45), (-L / 2 + 1.3, 3.75), (L / 2 - 1.3, 3.75), (L / 2 - .75, 3.45), (L / 2 + .15, 1.6), (L / 2, .9)]
    rz = Matrix.Translation((x0, 0, Z)) @ Matrix.Rotation(math.radians(-90), 4, 'Z')
    prism(R, prof, 2.95, rz, bevel=.12)
    box(W, (x0, -1.48, Z + 1.32), (L - 1.6, .05, .2), 0)
    box(I, (x0, 0, Z + .75), (L - .4, 2.7, .4), .05)
    for e in (-1, 1):
        s = Matrix.Translation((x0 + e * (L / 2 - .27), 0, Z + 2.62)) @ Matrix.Rotation(math.radians(e * -26), 4, 'Y')
        box(gl, (0, 0, 0), (.12, 2.4, 1.1), .03, M=s)
        box(gl, (x0 + e * (L / 2 - 1.75), -1.48, Z + 2.65), (1., .05, .85), .02)
        for y in (-.95, .95): box(lamp, (x0 + e * (L / 2 + .1), y, Z + 1.45), (.12, .35, .2), .03)
        wheels(x0 + e * 5.2)
    for k in range(4):
        for j in range(4): box(st, (x0 - 3.9 + k * 2.6, -1.49, Z + 2.2 + j * .22), (1.9, .07, .1), 0)
    box(st, (x0, 0, Z + 3.85), (9, 1.6, .25), .05)
    for e in (-4.6, 4.6):
        q = e * .6; tube(I, [(x0 + e, 0, Z + 3.85), (x0 + e + 1.1, 0, Z + 4.35), (x0 + e, 0, Z + 4.8)] if e > 0 else [(x0 + e, 0, Z + 3.9), (x0 + e + .6, 0, Z + 4.02), (x0 + e + 1.4, 0, Z + 4.05)], .05)
def wagon(x0, boxes):
    box(I, (x0, 0, Z + 1.05), (13.4, 2.3, .28), .03)
    for e in (-1, 1): wheels(x0 + e * 4.9)
    x = x0 - 6.4
    for m, l in boxes:
        box(m, (x + l / 2, 0, Z + 2.5), (l - .12, 2.6, 2.6), .04)
        n = int(l / .42)
        for i in range(n): box(m, (x + .28 + i * (l - .5) / (n - 1), -1.32, Z + 2.5), (.16, .07, 2.25), 0)
        x += l
loco(-12.5)
for i, b in enumerate([[(B_, 6.4), (W, 6.4)], [(Y, 12.8)], [(R, 6.4), (B_, 6.4)], [(W, 12.8)]]): wagon(3.9 + 14.3 * i, b)
for i, b in enumerate([[(W, 12.8)], [(B_, 12.8)]]): wagon(-29 - 14.3 * i, b)
# road vehicles; dir -1 comes towards the camera
def lorry(x, y, d, m):
    F = lambda c: (x + c[0], y + d * c[1], c[2])
    box(m, F((0, -2.2, 2.45)), (2.55, 11, 2.8), .06); box(I, F((0, -2.2, .85)), (2.3, 10.6, .3), .03)
    box(W, F((0, 5., 1.95)), (2.5, 2.3, 2.9), .22); box(gl, F((0, 6.14, 2.45)), (2.2, .1, .95), .04)
    for s in (-1, 1):
        for q in (5., 1.6, -4.2, -5.5, -6.8): cyl(I, F((s * .85, q, .5)), F((s * 1.27, q, .5)), .5)
        box(lamp if d < 0 else tail, F((s * .95, 6.17 if d < 0 else -7.72, .95 if d < 0 else 1.15)), (.4, .08, .2), .02)
def car(x, y, d, m):
    p = [(-2.1, .35), (-2.15, .85), (-1.75, 1.0), (-1.2, 1.45), (.5, 1.5), (1.25, 1.0), (2.05, .82), (2.15, .4)]
    T = Matrix.Translation((x, y, 0)) @ Matrix.Rotation(0 if d > 0 else math.pi, 4, 'Z')
    prism(m, p, 1.8, T, bevel=.1)
    prism(gl, [(-1.72, 1.02), (-1.2, 1.4), (.5, 1.45), (1.2, 1.03)], 1.83, T)
    prism(gl, [(.5, 1.47), (.56, 1.49), (1.25, 1.04), (1.2, 1.0)], 1.5, T); prism(gl, [(-1.2, 1.44), (-1.26, 1.46), (-1.77, 1.02), (-1.7, 1.0)], 1.5, T)
    for s in (-1, 1):
        for q in (-1.3, 1.35): v = T @ Vector((s * .75, q, .36)); w = T @ Vector((s * .93, q, .36)); cyl(I, v, w, .36)
lorry(-10.8, -17, -1, B_); car(-7., -27, -1, W); car(-3.3, -13, -1, R); car(-6.9, 13, -1, B_); car(-3.3, 30, -1, W)
lorry(10.8, -9, 1, R); lorry(10.8, 34, 1, B_); car(7., -22, 1, B_); car(3.3, -11, 1, W); car(6.9, 17, 1, R); car(10.8, -31, 1, W); car(3.3, 38, 1, I); lorry(-10.8, 46, -1, R)
look.camera((-27, -66, 40), (-1.6, 0, 6.6), lens=68)
rt.setup(a); rt.render(a)
