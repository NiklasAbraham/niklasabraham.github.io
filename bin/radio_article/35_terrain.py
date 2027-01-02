"""Frame for the mast planner (Swabian Alb south of Reutlingen) -> assets/radio-article/m_terrain.json: heights on a 60 m grid (UTM 32) from Copernicus DEM GLO-30
(cache/m/dem.npy from 35_dem.py), the regulator's number of networks in the same cells (35_white.py), places and mapped phone masts. Also the check sums for m_plan.js.
Run: ~/code/MasterThesis/050_system/pyenv/py 35_terrain.py"""
import json, math, base64, struct, pathlib, importlib.util
import numpy as np
H = pathlib.Path(__file__).resolve().parent; A = H.parents[1] / 'assets/radio-article'; sp = importlib.util.spec_from_file_location('w', H / '35_white.py'); w = importlib.util.module_from_spec(sp); sp.loader.exec_module(w)
E0, N1, S, NX, NY = 513600, 5372400, 60, 292, 220
def ll(E, N):  # inverse UTM 32 by Newton steps on the forward formula
    lo, la = 9 + (E - 500000) / 73900, N / 111200 * 1.0
    for _ in range(6): e, n = w.utm(lo, la); lo, la = lo + (E - e) / (111320 * np.cos(np.radians(la))), la + (N - n) / 111200
    return lo, la
e, n = np.meshgrid(E0 + (np.arange(NX) + .5) * S, N1 - (np.arange(NY) + .5) * S); lo, la = ll(e, n); D0 = np.load(H / 'cache/m/dem.npy')
# Copernicus is a surface model: treetops and roofs count as ground, and the edge of a wood would stand in front of the phone like a cliff. Opening over 7 x 7 pixels (about 200 m) and a light blur take most of that away.
from scipy import ndimage as nd
D = nd.gaussian_filter(nd.grey_opening(D0[1700:2300, 600:1600], 7), 1.2); print('taken away: median', round(float(np.median(D0[1700:2300, 600:1600] - D)), 1), 'm, 90th percentile', round(float(np.percentile(D0[1700:2300, 600:1600] - D, 90)), 1)); D_ = np.zeros_like(D0); D_[1700:2300, 600:1600] = D; D = D_
fy, fx = (49 - la) * 3600, (lo - 9) * 3600; iy, ix = fy.astype(int), fx.astype(int); ty, tx = fy - iy, fx - ix
Z = D[iy, ix] * (1 - ty) * (1 - tx) + D[iy, ix + 1] * (1 - ty) * tx + D[iy + 1, ix] * ty * (1 - tx) + D[iy + 1, ix + 1] * ty * tx
G = np.load(H / 'cache/m/nets.npy')[((w.Y1 - n) / 100).astype(int), ((e - w.X0) / 100).astype(int)]
print('heights', Z.min().round(), Z.max().round(), 'km2', NX * NY * S * S / 1e6, 'networks share', {k: round(100 * float((G == k).mean()), 2) for k in range(4)}, 'corners', ll(np.array(E0), np.array(N1)), ll(np.array(E0 + NX * S), np.array(N1 - NY * S)))
PL = [(q['tags']['name'], q['lon'], q['lat']) for q in json.loads((H / 'cache/m/places.json').read_text())['elements']]; want = ['Pfullingen', 'Eningen unter Achalm', 'Honau', 'Unterhausen', 'Bad Urach', 'Genkingen', 'Großengstingen', 'Holzelfingen', 'Würtingen', 'Gomadingen', 'Undingen', 'Upfingen', 'Ohnastetten', 'Kohlstetten', 'Gächingen']; pl = []
for nm, x, y in PL:
    if nm in want: E, N = w.utm(np.array(x), np.array(y)); pl.append([nm.replace(' unter Achalm', ''), round((E - E0) / S, 1), round((N1 - N) / S, 1)])
d = json.loads((A / 'm_osm.json').read_text()); B = d['box']; ms = []
for x, y, c, h in struct.iter_unpack('<HHBB', base64.b64decode(d['d'])):
    if c < 8: continue
    E, N = w.utm(np.array(B[0] + x / 65535 * (B[2] - B[0])), np.array(B[1] + y / 65535 * (B[3] - B[1]))); i, j = (E - E0) / S, (N1 - N) / S
    if 0 <= i < NX and 0 <= j < NY: ms.append([round(float(i), 1), round(float(j), 1), c - 8, h])
print('places', len(pl), 'mapped phone masts', len(ms))
z = np.round(Z * 10 - 2000).astype('<u2'); net = np.where(G > 3, 3, G).astype('u1').reshape(-1); pk = (net[0::4] | net[1::4] << 2 | net[2::4] << 4 | net[3::4] << 6).astype('u1')
(A / 'm_terrain.json').write_text(json.dumps({'src': 'Copernicus DEM GLO-30 (ESA, DLR, Airbus); Bundesnetzagentur June 2026; OpenStreetMap', 'nx': NX, 'ny': NY, 's': S, 'z0': 200, 'z': base64.b64encode(z.tobytes()).decode(), 'net': base64.b64encode(pk.tobytes()).decode(), 'pl': pl, 'm': ms}, ensure_ascii=False, separators=(',', ':'))); print('bytes', (A / 'm_terrain.json').stat().st_size)
np.save(H / 'cache/m/z60.npy', Z)
# reference sums, same formulas as m_plan.js
def rma(d, f, hb, hu=1.5, h=5):  # 3GPP TR 38.901, table 7.4.1-1, rural macro, line of sight. f in GHz
    bp = 2 * math.pi * hb * hu * f * 1e9 / 3e8; p1 = lambda r: 20 * math.log10(40 * math.pi * r * f / 3) + min(.03 * h ** 1.72, 10) * math.log10(r) - min(.044 * h ** 1.72, 14.77) + .002 * math.log10(h) * r
    return p1(d) if d <= bp else p1(bp) + 40 * math.log10(d / bp)
def J(v): return 0 if v <= -.78 else 6.9 + 20 * math.log10(math.sqrt((v - .1) ** 2 + 1) + v - .1)
if __name__ == '__main__':
    for f in (.7, 1.8, 3.6): print('free path 2 km, 30 m mast', f, 'GHz', round(rma(2000, f, 30), 1), 'dB; 5 km', round(rma(5000, f, 30), 1), '| free space', round(20 * math.log10(2000) + 20 * math.log10(f * 1e9) - 147.55, 1))
    for f in (.7, 1.8, 3.6): lam = .3 / f; v = 50 * math.sqrt(2 * 5000 / (lam * 2000 * 3000)); print('edge 50 m above the line, 2 + 3 km', f, 'v', round(v, 2), 'J', round(J(v), 1))
