"""Number of networks (4G or 5G) in every 100 m square of Germany, end of June 2026 -> assets/radio-article/m_nets.png (map picture) and cache/m/nets.npy (UTM 32, 100 m).
Input: 202607_Geodaten_breitbandigeMobilfunkversorgung.gpkg (Bundesnetzagentur, Mobilfunk-Monitoring), cache/m/geo1/. Needs numpy and PIL.
Every polygon is drawn with its outer ring, the largest first: holes are filled by the polygons that lie in them."""
import sqlite3, struct, math, pathlib
import numpy as np
from PIL import Image, ImageDraw
H = pathlib.Path(__file__).resolve().parent; A = H.parents[1] / 'assets/radio-article'; F = H / 'cache/m/nets.npy'
X0, Y1, NX, NY = 280000, 6102000, 6420, 8670
if not F.exists():
    c = sqlite3.connect(H / 'cache/m/geo1/202607_Geodaten_breitbandigeMobilfunkversorgung.gpkg'); R = []
    for g, n in c.execute('select geom, mobilesBB_AnzahlMNB from mobilesBreitband'):
        o = 8 + {0: 0, 1: 32, 2: 48, 3: 48, 4: 64}[(g[3] >> 1) & 7]; e = '<' if g[o] else '>'; t, nr = struct.unpack(e + 'II', g[o + 1:o + 9]); t &= 0xff; assert t % 1000 == 3, t
        k = struct.unpack(e + 'I', g[o + 9:o + 13])[0]; p = np.frombuffer(g, e + 'f8', 2 * k, o + 13).reshape(k, 2); a = abs(np.sum(p[:-1, 0] * p[1:, 1] - p[1:, 0] * p[:-1, 1])) / 2; R.append((a, int(n), p))
    R.sort(key=lambda r: -r[0]); im = Image.new('L', (NX, NY), 9); d = ImageDraw.Draw(im)
    for a, n, p in R:
        # cell centres only: shrink by half a cell so that PIL fills exactly the cells inside
        q = (p - [X0, 0]) / 100; q[:, 1] = Y1 / 100 - q[:, 1]
        if a <= 10001: d.point([(int(q[:, 0].min() + .1), int(q[:, 1].min() + .1))], fill=n); continue
        # scan line fill over cell centres
        x, y = q[:, 0], q[:, 1]; v = np.abs(x[1:] - x[:-1]) < 1e-6; vx, ya, yb = np.rint(x[:-1][v]).astype(int), np.minimum(y[:-1], y[1:])[v], np.maximum(y[:-1], y[1:])[v]
        ev = {}
        for xx, s, t_ in zip(vx, np.rint(ya).astype(int), np.rint(yb).astype(int)):
            for r in range(s, t_): ev.setdefault(r, []).append(int(xx))
        for r, xs in ev.items():
            xs.sort()
            for i in range(0, len(xs) - 1, 2): d.line([(xs[i], r), (xs[i + 1] - 1, r)], fill=n)
    np.save(F, np.array(im))
N = np.load(F); tot = (N < 9).sum(); print('cells', tot, 'of 35,813,757 official', {k: round(100 * (N == k).sum() / tot, 3) for k in range(4)})
def utm(lo, la):  # forward UTM zone 32, GRS80
    a, f = 6378137.0, 1 / 298.257222101; e2 = f * (2 - f); ep = e2 / (1 - e2); k0 = .9996; p = np.radians(la); l = np.radians(lo - 9)
    n = a / np.sqrt(1 - e2 * np.sin(p) ** 2); t = np.tan(p) ** 2; c = ep * np.cos(p) ** 2; A_ = np.cos(p) * l
    M = a * ((1 - e2 / 4 - 3 * e2 ** 2 / 64 - 5 * e2 ** 3 / 256) * p - (3 * e2 / 8 + 3 * e2 ** 2 / 32 + 45 * e2 ** 3 / 1024) * np.sin(2 * p) + (15 * e2 ** 2 / 256 + 45 * e2 ** 3 / 1024) * np.sin(4 * p) - 35 * e2 ** 3 / 3072 * np.sin(6 * p))
    E = 500000 + k0 * n * (A_ + (1 - t + c) * A_ ** 3 / 6 + (5 - 18 * t + t * t + 72 * c - 58 * ep) * A_ ** 5 / 120)
    return E, k0 * (M + n * np.tan(p) * (A_ ** 2 / 2 + (5 - t + 9 * c + 4 * c * c) * A_ ** 4 / 24 + (61 - 58 * t + t * t + 600 * c - 330 * ep) * A_ ** 6 / 720))
if __name__ == '__main__':
    lo0, la0, lo1, la1 = 5.8, 47.2, 15.1, 55.1; merc = lambda la: np.log(np.tan(np.pi / 4 + np.radians(la) / 2)); W = 1560; m0, m1 = merc(la0), merc(la1); HH = round(W * (m1 - m0) / math.radians(lo1 - lo0))
    lo = lo0 + (np.arange(W) + .5) / W * (lo1 - lo0); la = np.degrees(2 * np.arctan(np.exp(m1 - (np.arange(HH) + .5) / HH * (m1 - m0))) - np.pi / 2); LO, LA = np.meshgrid(lo, la)
    E, Nn = utm(LO, LA); i = ((E - X0) / 100).astype(int); j = ((Y1 - Nn) / 100).astype(int); ok = (i >= 0) & (i < NX) & (j >= 0) & (j < NY); P = np.full(LO.shape, 9, 'u1'); P[ok] = N[j[ok], i[ok]]
    P[P == 9] = 4; im = Image.fromarray(P, 'P'); im.putpalette([0xd6, 0x45, 0x7a, 0xe8, 0xa0, 0xb8, 0xf0, 0xcf, 0xdc, 0xe6, 0xe2, 0xf6, 255, 255, 255]); im.save(A / 'm_nets.png', transparency=4, optimize=True, bits=4)
    print('picture', P.shape, (A / 'm_nets.png').stat().st_size, {k: round(100 * (P == k).sum() / (P < 4).sum(), 2) for k in range(4)})
    print('check utm Tübingen', utm(np.array(9.0577), np.array(48.52)))
