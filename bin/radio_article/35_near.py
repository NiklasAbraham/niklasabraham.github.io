"""How many mapped phone masts stand near a motorway? Reads m_osm.json and m_ground.json. Prints the share of masts within 1 km of a motorway and the share of the country's ground within 1 km."""
import json, base64, struct, pathlib, numpy as np
A = pathlib.Path(__file__).resolve().parents[2] / 'assets/radio-article'; D = json.loads((A / 'm_osm.json').read_text()); B = D['box']; g = base64.b64decode(json.loads((A / 'm_ground.json').read_text())['mw']); kx, ky = 71.0, 111.2
xy = lambda a, b: ((B[0] + a / 65535 * (B[2] - B[0])) * kx, (B[1] + b / 65535 * (B[3] - B[1])) * ky); P = []; p = 0
while p < len(g):
    n = struct.unpack_from('<H', g, p)[0]; p += 2; l = [xy(*struct.unpack_from('<HH', g, p + 4 * i)) for i in range(n)]; p += 4 * n
    for a, b in zip(l, l[1:]):
        m = max(1, int(np.hypot(a[0] - b[0], a[1] - b[1]) / .2)); P += [(a[0] + (b[0] - a[0]) * t / m, a[1] + (b[1] - a[1]) * t / m) for t in range(m + 1)]
S = .1; x0, y0 = B[0] * kx, B[1] * ky; W, H = int((B[2] - B[0]) * kx / S) + 30, int((B[3] - B[1]) * ky / S) + 30; G = np.zeros((H, W), bool); d = [(i, j) for i in range(-10, 11) for j in range(-10, 11) if i * i + j * j <= 100]
Q = {(int((x - x0) / S) + 12, int((y - y0) / S) + 12) for x, y in P}
for i, j in d: G[[q[1] + j for q in Q], [q[0] + i for q in Q]] = True
raw = base64.b64decode(D['d']); R = [struct.unpack_from('<HHBB', raw, 6 * i) for i in range(D['n'])]; M = [r for r in R if r[2] >= 8]; near = lambda r: G[int((xy(r[0], r[1])[1] - y0) / S) + 12, int((xy(r[0], r[1])[0] - x0) / S) + 12]
print(len(M), 'phone masts, within 1 km of a motorway:', sum(map(near, M)), f'= {100 * sum(map(near, M)) / len(M):.1f} %; ground within 1 km: {G.sum() * S * S:.0f} km2 = {100 * G.sum() * S * S / 357600:.1f} % of 357,600 km2')
for n, k in (('own mast', (0, 1, 2, 5)), ('on a building', (3, 4))): q = [r for r in M if r[2] - 8 in k]; print(n, len(q), f'{100 * sum(map(near, q)) / len(q):.1f} %')
