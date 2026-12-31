"""Power plants: a double-flow steam turbine rotor in the open lower half of its casing."""
import sys, math, random
from blenderkit import runtime as rt, look
sys.path.insert(0, str(rt.here()))
from common import *
a = rt.args({'samples': 256, 'res': '1200x800', 'opaque': True})
look.clear(); BG = '#fbd2b0'; light(BG, sun=(-.75, -.35, 1.), power=2.0, sky=.55)
steel = mat('#dfe5e8', .3, .75); hub = mat('#8d9aa3', .35, .8); shaft = mat('#b9c3c9', .25, .85)
case = mat('#c4511d', .5); cut = mat('#f7ece2', .6); bolt = mat('#22303a', .4, .4); teal = mat('#1d7d8c', .5)
AX = Matrix.Rotation(math.radians(90), 4, 'Y')          # z of a lathe becomes x

def blades(x, r0, r1, n, chord, side):
    V, F = [], []
    sec = [(-.5, 0), (-.25, .13), (.05, .15), (.5, 0), (.05, .06), (-.25, .05)]
    for i in range(n):
        t = 2 * math.pi * i / n
        rad, tan = Vector((0, math.cos(t), math.sin(t))), Vector((0, -math.sin(t), math.cos(t)))
        base = len(V); L = 6
        for k in range(L + 1):
            u = k / L; r = r0 + (r1 - r0) * u
            g = math.radians(18 + 48 * u) * side; c = chord * (1 - .28 * u)
            for p, q in sec:
                p, q = p * c, q * c * (1 - .5 * u)
                V.append(Vector((x, 0, 0)) + rad * r + Vector((1, 0, 0)) * (p * math.cos(g) - q * math.sin(g)) + tan * (p * math.sin(g) + q * math.cos(g)))
        for k in range(L):
            for q in range(6):
                A = base + k * 6; F.append((A + q, A + (q + 1) % 6, A + 6 + (q + 1) % 6, A + 6 + q))
        F += [tuple(base + q for q in range(6)), tuple(base + L * 6 + q for q in range(6))]
    mesh('blades', V, F, steel, smooth=True, angle=50)

ST = [(.55, .95, 1.42, 54, .24), (1.02, .98, 1.62, 52, .27), (1.55, 1.0, 1.9, 48, .32), (2.17, 1.02, 2.27, 44, .4), (2.92, 1.05, 2.75, 40, .5)]
for s in (-1, 1):
    for x, r0, r1, n, c in ST:
        blades(s * x, r0, r1, n, c, s)
        lathe(hub, [(.6, -c * .55), (r0 - .03, -c * .55), (r0 + .02, -c * .5), (r0 + .02, c * .5), (r0 - .03, c * .55), (.6, c * .55)], Matrix.Translation((s * x, 0, 0)) @ AX)
R = [(.0, -5.9), (.62, -5.9), (.66, -5.86), (.66, -5.6), (.62, -5.56), (.4, -5.5), (.4, -4.3), (.5, -4.25), (.5, -3.6), (.72, -3.45), (.78, -3.2), (.78, 3.2),
     (.72, 3.45), (.5, 3.6), (.5, 4.25), (.4, 4.3), (.4, 5.5), (.62, 5.56), (.66, 5.6), (.66, 5.86), (.62, 5.9), (0, 5.9)]
lathe(shaft, R, AX, smooth=True)
for s in (-1, 1):
    for i in range(12):
        t = i * math.pi / 6
        p = Vector((s * 5.88, .52 * math.cos(t), .52 * math.sin(t))); cyl(bolt, p, p + Vector((s * .1, 0, 0)), .055, n=6)
    for k in range(4): lathe(steel, [(.5, 0), (.6, 0), (.6, .07), (.5, .07)], Matrix.Translation((s * (3.72 + k * .13), 0, 0)) @ AX)
# lower casing: inner wall follows the blade tips
ri = [(0, 1.45), (.75, 1.55), (1.3, 1.78), (1.85, 2.1), (2.5, 2.55), (3.25, 2.95), (3.7, 3.05)]
xs = [(-x, r) for x, r in ri[::-1]] + ri[1:]
T = .16
# half shell, z <= 0 : lathe angle measured so that the half below z=0 is kept
def half(m, prof): return lathe(m, prof, AX, a0=-90, a1=90, n=96, closed=True, smooth=True)
def test():
    v = AX @ Vector((1, 0, 0)); return v.z
prof = [(r, x) for x, r in xs] + [(r + T, x) for x, r in xs[::-1]]
half(case, prof)
for s in (-1, 1):                                     # end walls with the shaft opening
    z = s * 3.7; nt = [(.62 * math.cos(math.pi * k / 24), -.62 * math.sin(math.pi * k / 24)) for k in range(25)]
    prism(case, [(3.53, -.18), (3.53, -3.6), (-3.53, -3.6), (-3.53, -.18)] + [(y, min(q, -.18)) for y, q in nt[::-1] if q < -.18], .16, Matrix.Translation((s * 3.78, 0, 0)))
    for q in (-1, 1): box(cut, (s * 3.78, q * 2.09, -.07), (.36, 2.94, .22), .02)
    for q in (-1, 1): box(case, (s * 3.9, q * 1.9, -1.95), (.14, .12, 3.4), .02)
    half(cut, [(.52, z - .02), (.74, z - .02), (.74, z + s * .5), (.52, z + s * .5)])
# split flange with bolts, both sides
for sy in (-1, 1):
    out = 3.55
    P = [(x, sy * (r + .01)) for x, r in xs]; Q = [(3.86, sy * out), (-3.86, sy * out)]
    poly = [(-3.86, P[0][1])] + P + [(3.86, P[-1][1])] + Q; n = len(poly)
    v = [(x, y, .02) for x, y in poly] + [(x, y, -.2) for x, y in poly]
    mesh('flange', v, [tuple(range(n)), tuple(range(n, 2 * n))] + [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)], cut)
    for i in range(13):
        x = -3.6 + i * .6; cyl(bolt, (x, sy * 3.36, .0), (x, sy * 3.36, .14), .09, n=6)
    box(case, (0, sy * 3.45, -1.9), (7.7, .16, 3.5), .03)
    for i in range(7): box(case, (-3.6 + i * 1.2, sy * 3.56, -1.9), (.12, .14, 3.5), .02)
for s in (-1, 1):
    for q in (-1, 1): box(cut, (s * 3.6, q * 3.2, -.1), (.36, .6, .19), 0)
box(cut, (0, 0, -3.62), (8.4, 7.6, .2), .05)
floor(BG, -3.72)
look.camera((-13.5, -15.5, 13.5), (-.35, .1, -.75), lens=59)
rt.setup(a); rt.render(a)
