"""Radio spectrum: the head of a phone mast in front of wave rings cut into the wall."""
import sys, math
from blenderkit import runtime as rt, look
sys.path.insert(0, str(rt.here()))
from common import *
a = rt.args({'samples': 256, 'res': '1200x800', 'opaque': True})
look.clear(); light('#e4dcfb', sun=(-.75, -1., .95), power=2.2, soft=6, sky=.62)
zinc = mat('#aeb3c6', .35, .6); white = mat('#fbfafe', .45); violet = mat('#5a3fc8', .5); pink = mat('#d6457a', .5)
ink = mat('#211d47', .5); grey = mat('#d3d2e2', .5)
C = Vector((0, 0, 0))
# wave rings: a stepped bowl in the wall, deepest in the middle
cols = ['#b5a4f1', '#c1b3f4', '#cdc1f7', '#d8cef9', '#e1d9fb', '#e9e3fc', '#efebfd']
rad = [1.75, 2.75, 3.75, 4.75, 5.75, 6.75, 30]
WY = Matrix.Translation((0, 3.6, .55)) @ Matrix.Rotation(math.radians(90), 4, 'X')
back = None
for i, (c, r) in enumerate(zip(cols, rad)):
    z = i * .26; m = mat(c, .8)
    if i == 0: lathe(m, [(0, z), (r + .3, z)], WY, n=200, caps=False)
    else:
        q = rad[i - 1]
        lathe(m, [(q, z - .4), (q, z - .03), (q + .03, z), (r + .3, z)], WY, n=220, smooth=True, caps=False)
# pole
cyl(zinc, (0, 0, -9), (0, 0, 2.55), .17); cyl(zinc, (0, 0, 2.55), (0, 0, 3.75), .035)
lathe(pink, [(0, 3.72), (.07, 3.75), (.09, 3.83), (.06, 3.9), (0, 3.93)])
for z in (-3.6, -.95, 2.4): lathe(zinc, [(.17, z), (.27, z), (.27, z + .1), (.17, z + .1)])
for i in range(24):
    z = -6 + i * .33
    if z < -1.2: cyl(zinc, (-.36, 0, z), (.36, 0, z), .022, n=12)
# head frame
def ring(z, R=1.0):
    p = [Vector((R * math.sin(math.radians(t)), -R * math.cos(math.radians(t)), z)) for t in (62, 180, 298)]
    for i in range(3):
        cyl(zinc, p[i], p[(i + 1) % 3], .05); cyl(zinc, (0, 0, z), p[i], .055)
for z in (-.35, 1.45): ring(z)
def panel(ang, off, z, w, h, d, m=white, mark=None, Rr=1.28):
    M = Matrix.Rotation(math.radians(ang), 4, 'Z')              # faces -y at ang 0
    box(m, (off, -Rr, z), (w, d, h), min(w, d) * .3, M=M)
    box(grey, (off, -Rr, z - h / 2 - .02), (w * .8, d * .8, .08), .01, M=M)
    if mark: box(mark, (off, -Rr - d / 2 - .002, z - h / 2 + .2), (w * .999, .02, .1), .004, M=M)
    p = M @ Vector((off, -Rr + d / 2 + .16, 0)); cyl(zinc, (p.x, p.y, z - h / 2 - .15), (p.x, p.y, z + h / 2 + .1), .05)
    for q in (-.3, .3): box(zinc, (off, -Rr + d / 2 + .08, z + q * h), (.12, .2, .08), .01, M=M)
    box(grey, (off, -Rr + d / 2 + .36, z - .25), (.3, .22, .5), .03, M=M)
    for k in (-.08, .08):
        s = M @ Vector((off + k, -Rr, z - h / 2)); e = Vector((.1 * (1 if s.x > 0 else -1), -.14, -1.6))
        tube(ink, [s, s + Vector((0, 0, -.22)), Vector((s.x * .5, s.y * .5, z - h / 2 - .38)), e, e + Vector((0, 0, -7))], .026)
for ang in (52, -52, 180):
    panel(ang, -.36, .6, .44, 2.7, .2)
    panel(ang, .36, 1.05, .56, 1.15, .18, violet)
    panel(ang, .36, -.2, .4, .95, .18)
# microwave drums on the pole
def drum(c, ang, r, m):
    T = Matrix.Translation(c) @ Matrix.Rotation(math.radians(ang), 4, 'Z') @ Matrix.Rotation(math.radians(90), 4, 'X')
    lathe(white, [(0, -.1), (r * .5, -.08), (r, .16), (r, .5)], T); lathe(m, [(r + .02, .42), (r + .02, .54), (r * .9, .57), (0, .6)], T)
drum((-.3, -.25, -1.62), -28, .46, pink); drum((.27, -.25, -2.75), 24, .36, violet)
look.camera((1.6, -21, -3.2), (.12, 0, .22), lens=94)
rt.setup(a); rt.render(a)
