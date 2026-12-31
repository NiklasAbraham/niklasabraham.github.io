"""Fourteen ice blocks for the figure glacier-atlas, each cut open.
Every block is a solid given by a function of (x, y, z); a parallel ray per pixel finds the first surface, so what hides what is right by construction.
Faces get flat tones and the outlines come from jumps between neighbouring pixels, in the look of anatomy/single/machines/glacier.mjs.
  python3 atlas_glacier.py [names] [--px 1000]   ->  assets/ski-article/media/glacier_atlas/<name>.webp and glacier_atlas.webp (the small ones in one sheet)
x runs down the glacier (to the lower right), y to the lower left, z up. The cut faces are y = max (left) and x = max (right)."""
import sys, json, math
from pathlib import Path
import numpy as np
from PIL import Image

OUT = Path(__file__).resolve().parents[2] / 'assets/ski-article/media/glacier_atlas'
hexc = lambda s: np.array([int(s[i:i + 2], 16) for i in (1, 3, 5)], float)
# materials: tones for top (light, mid, dark, darker), left cut, right cut
M = {'air': None,
     'ice': ['#eaf0f8', '#dae4f0', '#c3d1e4', '#a4b7d2', '#c6d5e9', '#a9bedb'],
     'snow': ['#ffffff', '#f3f6fa', '#e1e7f0', '#cbd4e2', '#f4f7fb', '#dde5f0'],
     'rock': ['#e3e7ee', '#cfd5e0', '#b5bdcc', '#98a2b6', '#d3d8e2', '#b9c1cf'],
     'grit': ['#8b96ac', '#77839b', '#616d87', '#4d5973', '#7f8aa0', '#69758e'],
     'dark': ['#c3cfe2', '#b0bfd6', '#98aac7', '#8297b8', '#93a8c9', '#7b93b9'],
     'water': ['#7f97bd', '#7f97bd', '#6d87b0', '#5c78a5', '#7f97bd', '#6d87b0'],
     'ink': ['#04204b'] * 6,
     'slab': ['#d5dae3', '#bcc4d1', '#9da7b9', '#808ca2', '#b9c1cf', '#97a2b5']}
IDS = list(M); ID = {k: i for i, k in enumerate(IDS)}
PAL = np.zeros((len(IDS), 6, 3))
for k, v in M.items():
    if v: PAL[ID[k]] = [hexc(c) for c in v]
A, E = math.radians(45), math.radians(33)
V = np.array([math.cos(A) * math.cos(E), math.sin(A) * math.cos(E), math.sin(E)]); L = np.array([-0.45, 0.45, 1.0]); L /= np.linalg.norm(L)
R = np.array([math.sin(A), -math.cos(A), 0.0]); U = np.cross(V, R); U = U if U[2] > 0 else -U   # right and up on the page
R = -R if R[0] < 0 else R

rs = np.random.RandomState
sm = lambda t: (lambda u: u * u * (3 - 2 * u))(np.clip(t, 0, 1))
def noise(x, y, s=1.0, seed=0):
    x, y = x / s, y / s; return (np.sin(1.7 * x + 1.3 * np.sin(1.1 * y + seed) + seed) + np.sin(2.3 * y + 1.7 * np.sin(1.3 * x + 2 * seed)) + 0.5 * np.sin(4.1 * x + 3.7 * y + seed)) / 2.5
def crack(d, depth, w):   # half width of a V crack at depth: closes at `depth`
    return lambda dz: w * np.sqrt(np.clip(1 - dz / depth, 0, 1))

class B:
    """box (X, Y, zlo), solid(x,y,z) -> material id (0 = air), lines(x,y,z,mat,face) -> 0..1 darkness, marks for labels"""
    X = 40.; Y = 30.; Z0 = 0.; Z1 = 30.; line = None; labels = ()

def render(b, px, ss=2):
    X, Y, Z0, Z1 = b.X, b.Y, b.Z0, b.Z1; cor = np.array([[x, y, z] for x in (0, X) for y in (0, Y) for z in (Z0, Z1)])
    pr, pu = cor @ R, cor @ U; pad = 0.02 * (pr.max() - pr.min()); r0, r1, u0, u1 = pr.min() - pad, pr.max() + pad, pu.min() - pad, pu.max() + pad
    S = max(r1 - r0, (u1 - u0) / 0.9); cr, cu = (r0 + r1) / 2, (u0 + u1) / 2; W, H = px * ss, int(px * 0.9) * ss; q = S / W
    gx, gy = np.meshgrid(cr + (np.arange(W) + .5 - W / 2) * q, cu - (np.arange(H) + .5 - H / 2) * q); g = gx.ravel(), gy.ravel()
    o = g[0][:, None] * R + g[1][:, None] * U; o = o.astype('f4'); lo = np.full(len(o), -1e9); hi = np.full(len(o), 1e9); axis = np.zeros(len(o), int)
    # ray p = o + t V, seen from t = +inf; box entry is the largest t inside
    for i, (a, c) in enumerate(((0, X), (0, Y), (Z0, Z1))):
        ta, tc = (a - o[:, i]) / V[i], (c - o[:, i]) / V[i]; lo = np.maximum(lo, ta); n = tc < hi; hi = np.where(n, tc, hi); axis = np.where(n, i, axis)
    ix = np.nonzero(hi > lo + 1e-6)[0]; t = (hi[ix] - 1e-3).astype('f4'); low = lo[ix].astype('f4'); mat = np.zeros(len(o), int); face = np.full(len(o), -1); T = np.full(len(o), np.nan); hx = axis[ix]
    VV = V; V32 = V.astype('f4'); at = lambda i, t: (o[i, 0] + t * V32[0], o[i, 1] + t * V32[1], o[i, 2] + t * V32[2])
    m = b.solid(*at(ix, t)); hit = m > 0; j = ix[hit]; mat[j] = m[hit]; face[j] = np.where(hx[hit] == 0, 1, np.where(hx[hit] == 1, 0, 2)); T[j] = t[hit]
    ix, t, low = ix[~hit], t[~hit], low[~hit]; st = np.float32(S / 200)
    while len(ix):
        t2 = t - st; m = b.solid(*at(ix, t2)); hit = (m > 0) & (t2 > low)
        if hit.any():
            j, a, c = ix[hit], t[hit], t2[hit]
            for _ in range(7):
                mid = (a + c) / 2; s = b.solid(*at(j, mid)) > 0; c = np.where(s, mid, c); a = np.where(s, a, mid)
            mat[j] = b.solid(*at(j, c)); face[j] = 2; T[j] = c
        keep = ~hit & (t2 > low); ix, t, low = ix[keep], t2[keep], low[keep]
    ok = T == T; P = o + np.where(ok, T, 0)[:, None] * V; tone = np.zeros(len(o), int); N = np.zeros((len(o), 3)); f = np.nonzero(ok & (face == 2))[0]
    if len(f):   # normal from neighbouring depths: cheap and good enough for four tones
        TT = T.reshape(H, W); k = max(1, ss)
        def slope(ax):
            a = (np.roll(TT, -k, ax) - TT) / (k * q); c = (TT - np.roll(TT, k, ax)) / (k * q); a = np.where(np.isfinite(a), a, 1e9); c = np.where(np.isfinite(c), c, 1e9); return np.where(np.abs(a) < np.abs(c), a, c).ravel()
        dr, du = slope(1), -slope(0); n = V[None] - dr[:, None] * R - du[:, None] * U; n /= np.linalg.norm(n, axis=1)[:, None]; N = n; s = n @ L
        tone = np.where(s > 0.86, 0, np.where(s > 0.66, 1, np.where(s > 0.3, 2, 3)))
    tone = np.where(face == 0, 4, np.where(face == 1, 5, tone)); col = PAL[mat, tone].copy()
    dark = np.zeros(len(o))
    if b.line is not None: dark[ok] = b.line(P[ok, 0], P[ok, 1], P[ok, 2], mat[ok], face[ok])
    if getattr(b, 'shade', None): col[ok] = b.shade(P[ok, 0], P[ok, 1], P[ok, 2], mat[ok], face[ok], col[ok])
    thin = hexc('#5a6985'); col += (thin - col) * np.clip(dark, 0, 1)[:, None]
    # outlines: change of ground/air, of face, of material, jump in depth beyond the plane, sharp fold
    Im = np.full(len(o), 0); K = np.where(ok, face * 20 + mat, -1).reshape(H, W); D = np.where(ok, T, -1e3).reshape(H, W); G = np.zeros((H, W)); NN = N.reshape(H, W, 3); Fm = face.reshape(H, W)
    for ax in (0, 1):
        a, c = K, np.roll(K, 1, ax); e = (a != c) * 1.0; sil = (a == -1) != (c == -1); d1 = D - np.roll(D, 1, ax); d2 = np.roll(d1, -1, ax); d0 = np.roll(d1, 1, ax); jump = (np.abs(d1) > S * 0.012) & (np.abs(d1) > 3 * np.minimum(np.abs(d2), np.abs(d0)))
        fold = (Fm == 2) & (np.roll(Fm, 1, ax) == 2) & ((NN * np.roll(NN, 1, ax)).sum(2) < 0.45); G = np.maximum(G, np.where(sil | jump, 1.0, np.where(e > 0, 0.85, np.where(fold, 0.6, 0))))
    w = max(1, round(ss * px / 700)); from PIL import ImageFilter
    Gm = Image.fromarray((G * 255).astype('uint8')).filter(ImageFilter.MaxFilter(w * 2 // 2 * 2 + 1 if w > 1 else 3)); G = np.asarray(Gm, float).ravel() / 255; edge = hexc('#1c2b48')
    al = np.where(ok, 1.0, 0.0); a2 = np.maximum(al, G * (G > 0.9)); col = np.where(ok[:, None], col, edge); col += (edge - col) * (G * 0.92)[:, None]
    img = np.concatenate([col * a2[:, None], a2[:, None] * 255], 1).reshape(H, W, 4).reshape(H // ss, ss, W // ss, ss, 4).mean((1, 3)); al = img[..., 3:] / 255; img[..., :3] /= np.maximum(al, 1e-3)
    pt = lambda p: [round(float(((np.array(p, float) @ R - cr) / S + .5) * 100), 1), round(float((.5 - (np.array(p, float) @ U - cu) / (S * 0.9)) * 100), 1)]
    return Image.fromarray(np.clip(img, 0, 255).astype('uint8'), 'RGBA'), [[*pt(p[:3]), p[3]] for p in b.labels]

band = lambda d, w: (np.abs(d) < w) * 1.0
def pick(*pairs):   # first true condition wins; default air
    return np.select([c for c, _ in pairs], [ID[m] for _, m in pairs], 0)
def person(x, y, z, px, py, pz, s=1.8):   # an upright figure s metres tall
    r = np.hypot(x - px, y - py); h = (z - pz) / s; return ((h > 0) & (h < 0.8) & (r < s * (0.1 + 0.07 * (h > 0.45)))) | (np.sqrt((x - px) ** 2 + (y - py) ** 2 + (z - pz - 0.9 * s) ** 2) < 0.12 * s)
def strat(z, h, x, y, mat, step, w, dip=0.):   # yearly layers on the cut faces
    d = (h - z) + dip * x + 0.25 * noise(x + y, z, 9); u = np.abs(((d / step) % 1) - 0.5) * step; return (u < w) * 0.42 * (mat == ID['ice'])

class Bergschrund(B):
    X, Y, Z1 = 46., 26., 46.
    labels = ((9.5, 26, 20.5, 'hangs'), (16.5, 26, 13, 'crack'), (32, 26, 10, 'flows'))
    wall = lambda s, x, y, z: 7.5 + 1.1 * noise(y, z * .8, 5, 1) - (z - 12) * 0.22 + (12 - z).clip(0) * 0.9
    top = lambda s, x, y: np.where(x < 16.2, 33 - 0.95 * (x - 2), 33 - 0.95 * 14.2 - 2.6 - 0.36 * (x - 16)) + 0.35 * noise(x, y, 6)
    def solid(s, x, y, z):
        h = s.top(x, y); c = 17 + 0.9 * noise(y, y, 6, 2) + 0 * z; dz = h - z; w = 1.75 * np.sqrt(np.clip((z - 3.4) / 13, 0, 1)); gap = np.abs(x - c + (16 - z) * 0.33) < w; bed = 8.5 - 0.16 * x + 0.5 * noise(x, y, 7, 4)
        rock = (x < s.wall(x, y, z)) & (z < 44 + 1.6 * noise(y, y, 3.3) - 1.5 * np.abs((y % 9) - 4.5) * .6) | (z < bed - 5.5)
        return pick((rock, 'rock'), (person(x, y, z, 27, 15, s.top(np.array(27.), np.array(15.))), 'ink'), ((z < h) & ~gap & (dz < 1.6), 'snow'), ((z < h) & ~gap, 'ice'))
    def line(s, x, y, z, m, f): return np.where(f < 2, strat(z, s.top(x, y), x, y, m, 2.6, .07), 0) + (m == ID['rock']) * band(((x * .5 + z + 1.5 * noise(x, y + z, 6)) % 4.2) - 2, .09) * .45

class Transverse(B):
    X, Y, Z1 = 60., 34., 62.; C = np.array([15., 22, 29, 36, 43]); D = np.array([15., 24, 29, 26, 16])
    labels = ((8, 34, 37, 'slow'), (47, 34, 20, 'fast'), (22, 34, 9, 'step'))
    bed = lambda s, x, y: 20 - 16 * sm((x - 24) / 26) + .5 * noise(x, y, 8)
    top = lambda s, x, y: 60 - 5 * sm(x / 30) * 0 - 28 * sm((x - 10) / 48) - .05 * x + .3 * noise(x, y, 8)
    def solid(s, x, y, z):
        h = s.top(x, y); gap = np.zeros(np.shape(x), bool)
        for i, (c, d) in enumerate(zip(s.C, s.D)):
            e = sm((y - 3 * (i % 2) - 1) / 5) * (1 if i % 2 else sm((35.5 - y) / 1)); gap |= np.abs(x - c - 1.0 * noise(y, y, 7, i) + (h - z) * .12) < 1.15 * e * np.sqrt(np.clip(1 - (h - z) / (d * np.maximum(e, .05)), 0, 1))
        b = s.bed(x, y); return pick((z < b, 'rock'), (person(x, y, z, 10.5, 20, s.top(np.array(10.5), np.array(20.)), 2.2), 'ink'), ((z < h) & ~gap, 'ice'))
    def line(s, x, y, z, m, f):
        h, b = s.top(x, y), s.bed(x, y); r = (h - z) / np.maximum(h - b, 1); return np.where(f < 2, (np.abs(((r * 7) % 1) - .5) < .016) * .5 * (m == ID['ice']), 0)

class Marginal(B):
    X, Y, Z1 = 60., 40., 34.
    labels = ((34, 2, 23, 'rock wall'), (20, 33, 20, 'middle, fast'))
    top = lambda s, x, y: 21.5 - .06 * x - 2.2 * np.exp(-(y - 6) / 5).clip(0, 1) + .25 * noise(x, y, 7)
    side = lambda s, x, y, z: 6 + (z - 18) * -.35 + 1.0 * noise(x, z, 6, 3)
    def solid(s, x, y, z):
        h = s.top(x, y); gap = np.zeros(np.shape(x), bool)
        for i, x0 in enumerate((14, 23, 32, 41, 50, 59)):
            u = (x0 - x + 0) * .7071 + (y - 6) * .7071; v = (x - x0) * .7071 + (y - 6) * .7071; e = sm(u / 2 + 1) * np.clip(1 - u / (19 + 3 * (i % 2)), 0, 1) ** .6; gap |= np.abs(v - .5 * noise(u, u, 5, i)) < 1.25 * e * np.sqrt(np.clip(1 - (h - z) / (15 * np.maximum(e, .05)), 0, 1))
        bed = 5 + 14 * np.exp(-(y - 4).clip(0) / 5) - .04 * x; rock = (y < s.side(x, y, z)) & (z < 31 - .06 * x + 1.4 * noise(x, x, 4)); return pick((rock | (z < bed), 'rock'), ((z < h) & ~gap, 'ice'))
    def line(s, x, y, z, m, f):   # rows of stones, bent by the flow
        d = x - 26 * (1 - np.exp(-(y - 6).clip(0) / 9)) ** 1; g = band(((d + 6) % 15) - 7.5, .22) * (np.sin(y * 5.1) > -.2) * (f == 2) * (m == ID['ice']) * (z > s.top(x, y) - .4)
        return g * .9 + (m == ID['rock']) * band(((x * .3 + z + noise(x, y + z, 6)) % 4.6) - 2, .1) * .4 + np.where(f == 1, strat(z, s.top(x, y), x, y, m, 3, .07), 0) + np.where(f == 0, strat(z, s.top(x, y), x, y, m, 3, .07), 0)

class Splaying(B):
    X, Y, Z1 = 58., 50., 18.5
    labels = ((52, 46, 2, 'ground'),)
    def top(s, x, y):
        r = np.hypot(np.maximum(x - 17, 0) / 38, (y - 25) / (23.5)); return 2 + 14.5 * np.clip(1 - r ** 2.4, 0, 1) ** .55 - .05 * x
    def solid(s, x, y, z):
        h = s.top(x, y); g = 2 + .25 * noise(x, y, 5) - .02 * x; gap = np.zeros(np.shape(x), bool); xc, rr = 6., np.hypot(x - 6, (y - 25) * 1.25); a = np.arctan2((y - 25) * 1.25, x - xc)
        for i, a0 in enumerate(np.linspace(-1.02, 1.02, 9)):
            e = sm((rr - 17 - 4 * (i % 2)) / 6); gap |= np.abs((a - a0) * rr + .35 * noise(rr, rr, 5, i)) < .72 * e * np.sqrt(np.clip(1 - (h - z) / (10 * np.maximum(e, .05)), 0, 1))
        cut = (x > 36) & (y > 27.0); return pick((z < g, 'rock'), ((z < h) & (h > g + .3) & ~gap & ~cut, 'ice'))
    def line(s, x, y, z, m, f):
        c = (m == ID['ice']) & (np.abs(x - 36) < .07) & (y > 27); return c * (np.abs((((s.top(x, y) - z) / 2.6) % 1) - .5) < .03) * .5 + (m == ID['rock']) * (f == 2) * (noise(x, y, .5) > .86) * .7

class Icefall(B):
    X, Y, Z1 = 60., 36., 62.
    labels = ((6, 36, 44, 'thick'), (14, 36, 14, 'rock step'))
    bed = lambda s, x, y: 36 - 30 * sm((x - 14) / 30) + .6 * noise(x, y, 8)
    def solid(s, x, y, z):
        b = s.bed(x, y); a = sm((x - 11) / 5) * sm((50 - x) / 6); base = 58 - 41 * sm((x - 8) / 42) + 1.5 * sm((x - 48) / 8); th = 1
        u = x + 1.4 * noise(y, x * .3, 6, 1) + .13 * (y - 18); i = np.floor(u / 5.2); fu = (u / 5.2) % 1; vv = y + 1.4 + 2.2 * np.sin(i * 2.4) + 1.0 * noise(x, y, 6, 2); j = np.floor(vv / 6.4); fv = (vv / 6.4) % 1
        rnd = np.sin(i * 12.99 + j * 78.23) * 43758.5; rnd = rnd - np.floor(rnd); xc = (i + .5) * 5.2; step = 58 - 41 * sm((xc - 8) / 42) + 1.5 * sm((xc - 48) / 8) + (rnd - .45) * 6.5 - (fu - .5) * 5 * (rnd - .35) + (fv - .5) * 4 * (((rnd * 7) % 1) - .5)
        h = base * (1 - a) + step * a + .15 * noise(x, y, 5); w = a * (.115 + .05 * rnd); dz = h - z; k = np.sqrt(np.clip(1 - dz / 15, 0, 1)); gap = (np.minimum(fu, 1 - fu) < w * k) | (np.minimum(fv, 1 - fv) < .7 * w * k); s.h = h
        return pick((z < b, 'rock'), (person(x, y, z, 5, 20, 57.8, 2.4), 'ink'), ((z < h) & ~gap, 'ice'))
    def line(s, x, y, z, m, f):
        b = s.bed(x, y); base = 58 - 41 * sm((x - 8) / 42) + 1.5 * sm((x - 48) / 8); r = (z - b) / np.maximum(base - b, 1); return np.where((f < 2) & (r < .8), (np.abs(((r * 7) % 1) - .5) < .016) * .5 * (m == ID['ice']), 0)

class Bridge(B):
    X, Y, Z1 = 26., 24., 26.
    labels = ((13, 24, 11, 'air'), (4, 24, 11, 'ice'))
    top = lambda s, x, y: 22 - .05 * x + .15 * noise(x, y, 5)
    def solid(s, x, y, z):
        h = s.top(x, y); c = 13 + .5 * noise(y, z * .5, 5); dz = h - z; w = 3.3 * np.sqrt(np.clip(1 - dz / 21, 0, 1)); w = np.where(dz < 2.5, 3.1, w); d = np.abs(x - c); gap = d < w; sag = .75 * np.clip(1 - (d / 3.1) ** 2, 0, 1); bt = 1.0 + 1.9 * (d / 3.3) ** 2
        hole = np.hypot((x - 13.4) / 1.5, (y - 8) / 1.9) < 1; br = gap & (z < h - sag) & (z > h - sag - bt) & ~hole
        pp = person(x, y, z, 6, 15, s.top(np.array(6.), np.array(15.)), 1.8) | person(x, y, z, 13.2, 16.5, s.top(np.array(13.2), np.array(16.5)) - .75, 1.8) | person(x, y, z, 21, 18, s.top(np.array(21.), np.array(18.)), 1.8)
        rope = lambda a, b: (np.abs(x - np.clip(x, a[0], b[0])) < .01) & (np.hypot(y - (a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0])), z - (a[2] + (b[2] - a[2]) * (x - a[0]) / (b[0] - a[0]) - .5 * (1 - ((x - (a[0] + b[0]) / 2) / ((b[0] - a[0]) / 2)) ** 2))) < .09)
        return pick((pp | rope((6, 15, 22.6), (13.2, 16.5, 21.6)) | rope((13.2, 16.5, 21.6), (21, 18, 21.8)), 'ink'), (br, 'snow'), ((z < h) & ~gap & (dz < 1.0 + .2 * noise(x, y, 4)), 'snow'), ((z < h) & ~gap, 'ice'))
    def line(s, x, y, z, m, f):
        dz = s.top(x, y) - z; c = 13 + .5 * noise(y, z * .5, 5); d = np.abs(x - c); sag = .75 * np.clip(1 - (d / 3.1) ** 2, 0, 1); q = np.where(d < 3.1, dz - sag, dz)
        return np.where(f < 2, strat(z, s.top(x, y), x, y, m, 1.7, .04) + (m == ID['snow']) * (np.abs((q % .5) - .25) < .025) * .5, 0)

class Ogives(B):
    X, Y, Z1 = 84., 40., 46.
    labels = ((7, 40, 10, 'step'),)
    bed = lambda s, x, y: 22 - 20 * sm((x - 6) / 18) + .3 * noise(x, y, 9)
    ph = lambda s, x, y: (x - 27 + .021 * (y - 20) ** 2 * np.clip((x - 16) / 30, 0, 1.5)) / 9.5
    def top(s, x, y):
        p = s.ph(x, y); return 41 - 22 * sm((x - 5) / 20) - .055 * x + 1.7 * np.cos(2 * np.pi * p) * sm((x - 22) / 6) * np.exp(-(x - 26).clip(0) / 42) + .1 * noise(x, y, 6)
    def solid(s, x, y, z):
        h = s.top(x, y); a = sm((x - 5) / 3) * sm((25 - x) / 4); u = (x + 1.0 * noise(y, y, 5)) / 3.6; v = (y + 2 * np.sin(np.floor(u) * 2.2)) / 5; k = np.sqrt(np.clip(1 - (h - z) / 7, 0, 1)); gap = (np.abs(u % 1 - .5) < .17 * a * k) | (np.abs(v % 1 - .5) < .09 * a * k)
        zb = 41 - 22 * sm((x - 5) / 20) - .055 * x; dk = ((s.ph(x + (zb - z) * 1.1, y) % 1) > .5) & (x + (zb - z) * .5 > 27); return pick((z < s.bed(x, y), 'rock'), ((z < h) & ~gap & dk, 'dark'), ((z < h) & ~gap, 'ice'))

class Medial(B):
    X, Y, Z1 = 60., 46., 36.
    labels = ((8, 23, 25, 'rock'), (30, 10, 18, 'glacier'), (22, 37, 17, 'glacier'))
    def top(s, x, y):
        d = y - 23; return 19 - .07 * x - .0075 * d * d + (1.2 + .035 * x) * np.exp(-(d / 2.6) ** 2) * sm((x - 16) / 8) + .15 * noise(x, y, 7)
    def solid(s, x, y, z):
        h = s.top(x, y); d = y - 23 - .0; b = 4.2 + .010 * d * d + 1.2 * noise(x, y, 14); sp = 33 - .5 * x - 1.5 * np.abs(d) - 1.7 * noise(x, y, 3) - .8 * noise(y, x, 1.3); spur = (z < np.where(x < 25, sp - .012 * x * x, -1))
        w = (1.9 + .02 * x) * np.clip((z - b) / np.maximum(h - b, 1), 0, 1) * .55 + .35 + .3 * noise(z, x, 4); deb = (np.abs(d - .5 * noise(z, x, 6)) < w) & (x > 14) | ((np.abs(d) < 2.2 + .012 * x + .35 * noise(x, y, 1.8)) & (h - z < .7) & (x > 14)); e = 2.0 + .5 * noise(x, x, 3); edge = ((y < e) | (y > 46 - e)) & (h - z < .8)
        return pick(((z < b) | spur, 'rock'), ((z < h) & (deb | edge), 'grit'), (z < h, 'ice'))
    def line(s, x, y, z, m, f):
        d = y - 23; g = np.where(f == 2, band(((d + 23) % 5) - 2.5, .07) * (m == ID['ice']) * (np.abs(d) > 4) * .45, 0); return g + np.where(f < 2, strat(z, s.top(x, y), 0 * x, y, m, 2.4, .06), 0) + (m == ID['grit']) * (f == 2) * (noise(x, y, .45) > .7) * .6 + (m == ID['rock']) * (f == 2) * band(((z + .4 * x + noise(x, y, 5)) % 3.4) - 1.7, .09) * .45

class Moraine(B):
    X, Y, Z1 = 70., 56., 24.
    labels = ((8, 28, 12, 'ice today'), (30, 6, 7, 'side ridge'), (58, 34, 8, 'end ridge'))
    rr = lambda s, x, y: np.where(x < 32, np.abs(y - 28) / 22., np.hypot((x - 32) / 28., (y - 28) / 22.))
    def solid(s, x, y, z):
        r = s.rr(x, y); g = 3 + .2 * noise(x, y, 5) - .015 * x + 2.5 * (np.abs(y - 28) / 28) ** 4; hgt = (12 - .11 * x.clip(0, 60)) * (1 + .10 * noise(x, y, 5)); d = (r - 1) * 22; gate = np.clip(np.abs(y - 28 - 1.6 * noise(x, x, 9)) / 2.6, 0, 1) ** 2 if False else np.where(x > 45, np.clip((np.abs(y - 28 - 1.3 * noise(x, x, 9)) - 1.2) / 3, 0, 1), 1)
        m = g + (hgt - np.where(d < 0, 1.55, .95) * np.abs(d)).clip(0) * gate; m = np.maximum(m, g + (2.6 - np.abs((r - .70) * 22) * .8).clip(0) * (x > 26) * gate)
        q = np.where(x < 12, np.abs(y - 28) / 13., np.hypot((x - 12) / 19., (y - 28) / 13.)); ice = g + 9.5 * np.sqrt(np.clip(1 - q ** 2, 0, 1)) - .03 * x; riv = (np.abs(y - 28 - 1.3 * noise(x, x, 9)) < .8 + .012 * x) & (x > 30)
        return pick((riv & (z < g - .25), 'water'), (z < np.where(riv, g - .25, g), 'rock'), (z < m, 'grit'), ((z < ice) & (q < 1), 'ice'))
    def shade(s, x, y, z, m, f, c):   # rubble is drawn light here: whole ridges are made of it
        k = (m == ID['grit']); c[k] = c[k] * .55 + 255 * .42; return c
    def line(s, x, y, z, m, f): return (m == ID['grit']) * (noise(x + .6 * z, y + .5 * z, .42) > .74) * .75 + (m == ID['rock']) * (f == 2) * (noise(x, y, .5) > .9) * .5

class Moulin(B):
    X, Y, Z1 = 50., 30., 44.
    labels = ((29.5, 30, 21, 'shaft'), (9, 30, 18, 'ice'), (40, 30, 2, 'bed'))
    top = lambda s, x, y: 41 - .06 * x + .25 * noise(x, y, 7)
    cx = lambda s, z: np.where(z > 27, 24., np.where(z > 15, 27.2, 29.5)) + .5 * np.sin(z * .6)
    def solid(s, x, y, z):
        h = s.top(x, y); b = 4 - .03 * x + .3 * noise(x, y, 7); sy = 29.6 - 9 * sm((24 - x) / 15) - 2.2 * np.sin(x * .45) * sm((18 - x) / 8); ch = (np.abs(y - sy) < 1.15) & (x < 24); cut = ch & (z > h - 1.7); wat = ch & (z > h - 1.7) & (z < h - 1.0)
        rad = 3.3 + .3 * np.sin(z * .8) + 1.3 * sm((z - h + 3) / 3); sh = np.hypot(x - s.cx(z), y - 30) < rad; led = (np.abs(z - 27) < 1.3) & (np.abs(x - 25.6) < 4.7) & (y > 28) | (np.abs(z - 15) < 1.2) & (np.abs(x - 28.3) < 4.5) & (y > 28); sh = (sh | led) & (z > b)
        tun = (np.hypot(y - 30, (z - b) * .8) < 2.4) & (x > 28) & (z > b); fall = (np.hypot(x - s.cx(z) + .9, y - 28.6) < .75) & (z > b) & (z < h - 1) | tun & (z < b + .7); crk = (np.abs(x - 24 - .14 * (y - 30) - .4 * noise(y, y, 4)) < .33 * np.sqrt(np.clip(1 - (h - z) / 9, 0, 1)))
        return pick((z < b, 'rock'), (fall | (wat & (z < h)), 'water'), ((z < h) & ~cut & ~sh & ~tun & ~crk, 'ice'), (person(x, y, z, 36, 17, s.top(np.array(36.), np.array(17.)), 2.2), 'ink'))
    def line(s, x, y, z, m, f): return np.where(f < 2, strat(z, s.top(x, y), x, y, m, 3.2, .06), 0)

class Table(B):   # tenths of a metre
    X, Y, Z1 = 40., 32., 34.
    labels = ((20, 32, 4, 'ice'),)
    def solid(s, x, y, z):
        a, c = x - 20, y - 16; r = np.hypot(a, c); g = 9 + .4 * noise(x, y, 5) - 1.0 * np.exp(-((r - 7) / 4) ** 2); leg = g + np.where(r < 9, 0, 0); t = 21.5 + .10 * a + .10 * c; rad = 3.6 + 2.4 * ((z - 15) / 8).clip(-1, 1) ** 2 + 1.2 * ((13 - z) / 5).clip(0, 1); L_ = (np.hypot(a, c) < rad) & (z < t) & (z >= 8)
        sl = np.maximum(np.abs(a * .95 + c * .2) / 13.5, np.abs(c * .97 - a * .12) / 10.8) + .035 * noise(np.arctan2(c, a) * 5, z, 1.2); S_ = (sl < 1) & (z > t) & (z < t + 4.6 + .5 * noise(x, y, 6)); q = (y > 16) & (x > 20) & (r < 30) & False
        return pick((S_, 'slab'), ((L_ | (z < g)) & ~q, 'ice'))
    def line(s, x, y, z, m, f): return (m == ID['slab']) * band(((z * 1.0 - .1 * x - .1 * y) % 1.7) - .8, .05) * .5 + np.where(f < 2, strat(z, 9. + 0 * x, x, y, m, 2.2, .06), 0) + (m == ID['ice']) * (f == 2) * (noise(x, y, .5) > .92) * .5

class Cone(B):   # tenths of a metre
    X, Y, Z1 = 52., 32., 27.
    labels = ((36, 18, 16, 'ice'), (14.5, 32, 4, 'dust'))
    def solid(s, x, y, z):
        g = 11 + .3 * noise(x, y, 6); a, c = x - 36, y - 18; r = np.hypot(a, c * 1.05) * (1 + .05 * np.sin(5 * np.arctan2(c, a))); co = 26 - 1.35 * r; h = np.maximum(g, co); skin = (co > g - .5) & (h - z < 1.5) & (r < 12.4)
        hole = np.zeros(np.shape(x), bool); w = hole.copy(); d = hole.copy()
        for hx, hy, hr, hd in ((6, 32, 2.6, 6.5), (14.5, 32, 1.9, 5.6), (9, 23, 2.2, 6), (16, 20, 1.5, 5), (5, 13, 1.7, 6), (14, 10, 2.3, 6), (21, 31.9, 1.2, 4.6), (20, 14, 1.0, 5), (10, 4, 1.4, 6), (22, 5, 1.6, 5)):
            i = np.hypot(x - hx, y - hy) < hr; hole |= i & (z > g - hd); w |= i & (z > g - hd) & (z < g - 1.5); d |= i & (z > g - hd) & (z < g - hd + .75)
        cut = (y > 18) & (x > 36) & (r < 14) & (z > g - .02); return pick((d, 'grit'), (w, 'water'), ((z < h) & ~hole & ~cut & skin, 'grit'), ((z < h) & ~hole & ~cut, 'ice'))
    def shade(s, x, y, z, m, f, c): k = (m == ID['grit']); c[k] = c[k] * .72 + 255 * .24; return c
    def line(s, x, y, z, m, f): return (m == ID['grit']) * (noise(x + z, y - z, .42) > .7) * .8 + np.where(f < 2, strat(z, 11. + 0 * x, x, y, m, 2.4, .06), 0) + (m == ID['ice']) * (f == 2) * (noise(x, y, .4) > .97) * .8

class Mouth(B):
    X, Y, Z1 = 62., 44., 34.
    labels = ((13, 44, 8, 'tunnel'), (38, 22, 8.5, 'cave'))
    ty = lambda s, x: 21 + 24 * sm((32 - x) / 22)
    def solid(s, x, y, z):
        fr = 35 + 2.0 * noise(y, z * .4, 7) - .55 * (z - 6) - .010 * (y - 22) ** 2; h = 31 - .010 * x * x - .008 * (y - 22) ** 2 + .3 * noise(x, y, 6); g = 5 + .3 * noise(x, y, 5) - .02 * x; ty = s.ty(x); d = y - ty; sc = 1 / np.sqrt(1 + (1.6 * (x < 32)) ** 2) if False else 1.
        grow = sm((x - 14) / 20); rw, rh = 3.4 + 4.6 * grow, 4.2 + 8.0 * grow; sl = np.where(x < 32, 1.45, 1.); cave = (np.hypot(d / (rw * sl), (z - g) / rh) < 1) & (z > g - 1); riv = (np.abs(d - .8 * noise(x, x, 6) * (x > 34)) < (1.7 + .07 * (x - 30).clip(0)) * sl); ice = (z < h) & (x < fr) & ~cave
        blk = np.zeros(np.shape(x), bool)
        for bx, by, bs in ((43, 9, 2.2), (47, 34, 1.7), (41, 36, 2.6), (50, 14, 1.2)): blk |= (np.abs((x - bx) * .8 + (y - by) * .6) < bs) & (np.abs((y - by) * .8 - (x - bx) * .6) < bs * .8) & (z < g + bs * 1.3 + .2 * (x - bx))
        return pick((riv & (z < g - .3), 'water'), (z < np.where(riv, g - .35, g), 'rock'), (person(x, y, z, 52, 34, 4.2, 2.0), 'ink'), (ice | blk, 'ice'))
    def line(s, x, y, z, m, f): return (m == ID['ice']) * (np.abs((((z + .06 * x + .4 * noise(x + y, z, 9)) / 3.4) % 1) - .5) < .017) * .5 * (z > 6) + (m == ID['rock']) * (f == 2) * (noise(x, y, .5) > .88) * .6

class Blue(B):   # tenths of a metre
    X, Y, Z1 = 40., 32., 30.
    labels = ((8, 32, 14, 'white'), (26, 32, 8, 'clear'))
    top = lambda s, x, y: 25 + .3 * noise(x, y, 6) + .7 * (np.abs(s.d(x, y, 25)) < 2.4)
    d = lambda s, x, y, z: (x - 21 - .10 * (y - 16) - .8 * noise(y, z, 9) + (z - 25) * .32)
    def solid(s, x, y, z):
        d = s.d(x, y, z); h = s.top(x, y); c = (np.abs(d) < 2.4) | (np.abs(d - 9.5) < .7) | (np.abs(d + 10) < .5); return pick(((z < h) & c, 'dark'), (z < h, 'snow'))
    def shade(s, x, y, z, m, f, c):   # bubbles in the white ice, none in the band
        k = (m == ID['snow']) & (f < 2); u = np.where(f == 0, x, y); a, b_ = u / 1.15, z / 1.15; i, j = np.floor(a), np.floor(b_); r1 = np.abs(np.sin(i * 12.9 + j * 78.2) * 43758.5) % 1; r2 = np.abs(np.sin(i * 39.3 + j * 11.1) * 24634.6) % 1; r3 = np.abs(np.sin(i * 7.3 + j * 53.1) * 9631.7) % 1
        q = np.hypot(a - i - .3 - .4 * r1, b_ - j - .3 - .4 * r2); rr = .12 + .2 * r3; c[k & (r1 * 7 % 1 > .35) & (np.abs(q - rr) < .045)] = hexc('#8d9ab2'); return c

ALL = {'schrund': Bergschrund, 'across': Transverse, 'edge': Marginal, 'fan': Splaying, 'fall': Icefall, 'bridge': Bridge, 'ogives': Ogives, 'medial': Medial, 'moraine': Moraine, 'moulin': Moulin, 'table': Table, 'cone': Cone, 'mouth': Mouth, 'blue': Blue}
if __name__ == '__main__':
    a = sys.argv[1:]; px = int(a.pop(a.index('--px') + 1)) if '--px' in a else 1000; a = [k for k in a if k in ALL] or list(ALL); test = px < 800; out = Path.home() / '.cache/ski_article/glacier/at' if test else OUT; out.mkdir(parents=True, exist_ok=True); mk = {}
    for k in a:
        im, l = render(ALL[k](), px, 1 if test else 2); mk[k] = [m for m in l if m[2]]; im.save(out / f'{k}.webp', quality=84, method=6); print(k, (out / f'{k}.webp').stat().st_size // 1024, 'KB', json.dumps(mk[k]), flush=True)
    s = [Image.open(out / f'{k}.webp').convert('RGBA') for k in ALL if (out / f'{k}.webp').exists()]; w = 300 if not test else px; h = int(w * .9); n = 4 if test else 7; sh = Image.new('RGBA', (n * w, math.ceil(len(s) / n) * h), (255, 255, 255, 255 if test else 0))
    for i, im in enumerate(s): t = im.resize((w, h), Image.LANCZOS); sh.paste(t, (i % n * w, i // n * h), t)
    sh.save(out / 'sheet.png' if test else out / 'sheet.webp', **({} if test else dict(quality=84, method=6)))
