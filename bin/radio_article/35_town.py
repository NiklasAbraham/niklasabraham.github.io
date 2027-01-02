"""Two town frames for the cell figure -> assets/radio-article/m_town.json. Phone places from 35_osm.py (m_osm.json), water, roads and built-up land from
OpenStreetMap (ODbL, cache/m/bg_hh.json, bg_tu.json). Run after 35_osm.py: python3 -I 35_town.py"""
import json, math, base64, struct, pathlib
H = pathlib.Path(__file__).resolve().parent; A = H.parents[1] / 'assets/radio-article'
d = json.loads((A / 'm_osm.json').read_text()); B = d['box']
P = [(B[0] + x / 65535 * (B[2] - B[0]), B[1] + y / 65535 * (B[3] - B[1]), c, h) for x, y, c, h in struct.iter_unpack('<HHBB', base64.b64decode(d['d']))]
def dp(q, e):
    if len(q) < 3: return q
    (x0, y0), (x1, y1) = q[0], q[-1]; L = math.hypot(x1 - x0, y1 - y0); m, k = 0, 0
    for i in range(1, len(q) - 1):
        D = abs((x1 - x0) * (y0 - q[i][1]) - (x0 - q[i][0]) * (y1 - y0)) / L if L else math.hypot(q[i][0] - x0, q[i][1] - y0)
        if D > m: m, k = D, i
    return dp(q[:k + 1], e)[:-1] + dp(q[k:], e) if m > e else [q[0], q[-1]]
def join(W):  # chain ways that share end points
    W = [list(w) for w in W]; out = []
    while W:
        a = W.pop(); go = True
        while go and a[0] != a[-1]:
            go = False
            for i, b in enumerate(W):
                if b[0] == a[-1]: a += b[1:]; W.pop(i); go = True; break
                if b[-1] == a[-1]: a += b[-2::-1]; W.pop(i); go = True; break
                if b[-1] == a[0]: a = b + a[1:]; W.pop(i); go = True; break
                if b[0] == a[0]: a = b[::-1] + a[1:]; W.pop(i); go = True; break
        out.append(a)
    return out
out = {}
for k, f, (s, w, n, e) in (('hh', 'bg_hh.json', (53.512, 9.925, 53.594, 10.065)), ('tu', 'bg_tu.json', (48.484, 8.985, 48.556, 9.118))):
    kx = 111320 * math.cos(math.radians((s + n) / 2)); ky = 111200; xy = lambda lo, la: (round((lo - w) * kx), round((n - la) * ky)); WW, HH = xy(e, s)
    E = json.loads((H / 'cache/m' / f).read_text())['elements']; wa, rd, bu, rv = [], [], [], []
    for q in E:
        t = q['tags']
        if q['type'] == 'relation':
            for r in join([[xy(p['lon'], p['lat']) for p in m['geometry'] if p] for m in q['members'] if m.get('geometry') and m['role'] != 'inner']): wa.append(r)
            continue
        g = [xy(p['lon'], p['lat']) for p in q['geometry'] if p]
        if len(g) < 2: continue
        (wa if t.get('natural') == 'water' else bu if t.get('landuse') else rv if t.get('waterway') else rd).append(g)
    fl = lambda L, e_, m: [[c for p in dp(g, e_) for c in p] for g in L if sum(math.dist(a, b) for a, b in zip(g, g[1:])) > m]
    pts = []
    for lo, la, c, h in P:
        x, y = xy(lo, la)
        if c >= 8 and -1500 < x < WW + 1500 and -1500 < y < HH + 1500: pts.append([x, y, c - 8, h])
    inn = [p for p in pts if 0 <= p[0] <= WW and 0 <= p[1] <= HH]
    nn = sorted(min(math.dist(p[:2], q[:2]) for q in pts if q is not p) for p in inn)
    out[k] = {'w': WW, 'h': HH, 'water': fl(wa, 12, 400), 'road': fl(join(rd), 12, 300), 'built': fl(bu, 15, 300), 'river': fl(join(rv), 10, 500), 'p': pts}
    print(k, WW, HH, 'points in frame', len(inn), 'km2', round(WW * HH / 1e6, 1), 'nearest neighbour median m', round(nn[len(nn) // 2]), {a: len(b) for a, b in out[k].items() if isinstance(b, list)})
(A / 'm_town.json').write_text(json.dumps(out, separators=(',', ':'))); print((A / 'm_town.json').stat().st_size)
