"""Ground for the mast map (m_map.js): motorways and names of towns from OpenStreetMap (ODbL), as assets/radio-article/m_ground.json.
Input: cache/m/mw.json and ct.json, answers of the Overpass API to cache/m/q_bg.txt and q_ct.txt (1 January 2027). Motorway links are left out; of the two carriageways one is kept; lines simplified to 150 m."""
import json, math, base64, struct, pathlib, collections
H = pathlib.Path(__file__).resolve().parent; C = H / 'cache/m'; B = json.loads((H.parents[1] / 'assets/radio-article/m_osm.json').read_text())['box']; kx, ky = 71.0, 111.2
W = [(e['nodes'], [(p['lon'], p['lat']) for p in e['geometry']]) for e in json.loads((C / 'mw.json').read_text())['elements'] if e.get('geometry') and e.get('nodes')]
start = collections.defaultdict(list); [start[w[0][0]].append(i) for i, w in enumerate(W)]; ends = {w[0][-1] for w in W}; used = set(); L = []
def chain(i):
    o = []
    while i is not None and i not in used: used.add(i); o += W[i][1] if not o else W[i][1][1:]; i = next((j for j in start[W[i][0][-1]] if j not in used), None)
    return o
for i, w in enumerate(W):
    if w[0][0] not in ends: L.append(chain(i))
for i in range(len(W)):
    if i not in used: L.append(chain(i))
L = sorted((l for l in L if len(l) > 1), key=lambda l: -sum(math.hypot((a[0] - b[0]) * kx, (a[1] - b[1]) * ky) for a, b in zip(l, l[1:])))
def dens(l, st=.1):  # a point every 100 m
    o = [l[0]]
    for a, b in zip(l, l[1:]):
        d = math.hypot((a[0] - b[0]) * kx, (a[1] - b[1]) * ky); n = max(1, math.ceil(d / st)); o += [(a[0] + (b[0] - a[0]) * t / n, a[1] + (b[1] - a[1]) * t / n) for t in range(1, n + 1)]
    return o
def rdp(l, e=.15):
    if len(l) < 3: return l
    a, b = l[0], l[-1]; dx, dy = (b[0] - a[0]) * kx, (b[1] - a[1]) * ky; q = math.hypot(dx, dy) or 1e-9; D = [abs(((p[0] - a[0]) * kx * dy - (p[1] - a[1]) * ky * dx) / q) if q > 1e-6 else math.hypot((p[0] - a[0]) * kx, (p[1] - a[1]) * ky) for p in l]; m = max(range(len(l)), key=D.__getitem__)
    return [a, b] if D[m] < e else rdp(l[:m + 1], e)[:-1] + rdp(l[m:], e)
import sys; sys.setrecursionlimit(9000); cell = lambda p: (int(p[0] * kx / .12), int(p[1] * ky / .12)); G = {}; out = []; km = 0
for n, l in enumerate(L):
    cur = []; d = dens(l)
    for p in d + [None]:
        cov = p is None or any(G.get((cell(p)[0] + i, cell(p)[1] + j), n) != n for i in (-1, 0, 1) for j in (-1, 0, 1))
        if not cov: cur.append(p)
        else:
            if len(cur) > 8: out.append(rdp(cur))
            cur = []
    for p in d: G.setdefault(cell(p), n)
q = lambda p: (max(0, min(65535, round((p[0] - B[0]) / (B[2] - B[0]) * 65535))), max(0, min(65535, round((p[1] - B[1]) / (B[3] - B[1]) * 65535))))
raw = b''.join(struct.pack('<H', len(l)) + b''.join(struct.pack('<HH', *q(p)) for p in l) for l in out); km = sum(math.hypot((a[0] - b[0]) * kx, (a[1] - b[1]) * ky) for l in out for a, b in zip(l, l[1:]))
def pop(t):
    try: return int(''.join(ch for ch in t.get('population', '0').split(';')[0] if ch.isdigit()) or 0)
    except ValueError: return 0
EN = {'München': 'Munich', 'Köln': 'Cologne', 'Nürnberg': 'Nuremberg', 'Hannover': 'Hanover', 'Frankfurt am Main': 'Frankfurt'}
T = sorted(({'n': e['tags'].get('name', ''), 'p': pop(e['tags']), 'x': e['lon'], 'y': e['lat']} for e in json.loads((C / 'ct.json').read_text())['elements'] if e.get('tags', {}).get('name')), key=lambda t: -t['p'])[:1400]
json.dump({'src': '© OpenStreetMap contributors, ODbL, 1 January 2027', 'mw': base64.b64encode(raw).decode(), 'ct': [[EN.get(t['n'], t['n']), round(t['x'], 3), round(t['y'], 3)] for t in T]}, open(H.parents[1] / 'assets/radio-article/m_ground.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print(len(W), 'ways,', len(out), 'lines,', sum(map(len, out)), 'points,', round(km), 'km (official network about 13,200 km);', len(T), 'towns, smallest', T[-1], '; first', [t['n'] for t in T[:12]])
