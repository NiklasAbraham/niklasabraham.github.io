#!/usr/bin/env python3
"""Atlas layers from OpenStreetMap extracts (50_fetch.sh) -> assets/transport-article/atlas.json
Ways are chained at shared nodes, the second track is dropped (cells of 0.005 deg), then simplified (Douglas-Peucker). ODbL."""
import json, math, collections, pathlib
H = pathlib.Path(__file__).parent; C = H/'cache/atlas'; OUT = H.parents[1]/'assets/transport-article/atlas.json'
KX = math.cos(math.radians(51)); km = lambda a, b: math.hypot((a[0]-b[0])*KX, a[1]-b[1])*111.2
load = lambda n: json.load(open(C/f'{n}.json'))['elements']
def chain(ways):
    ends = collections.defaultdict(list)
    for i, w in enumerate(ways): ends[w[0]].append(i); ends[w[-1]].append(i)
    used, out = set(), []
    def grow(line):
        while True:
            t = line[-1]; p = line[-2] if len(line) > 1 else t; best = None
            for j in ends[t]:
                if j in used: continue
                w = ways[j] if ways[j][0] == t else ways[j][::-1]
                if len(w) < 2: continue
                a = ((t[0]-p[0])*KX, t[1]-p[1]); b = ((w[1][0]-t[0])*KX, w[1][1]-t[1]); n = math.hypot(*a)*math.hypot(*b) or 1
                c = (a[0]*b[0]+a[1]*b[1])/n
                if c > 0.3 and (best is None or c > best[0]): best = (c, j, w)
            if not best: return line
            used.add(best[1]); line = line+best[2][1:]
    for i, w in enumerate(ways):
        if i in used: continue
        used.add(i); l = grow(list(w)); l = grow(l[::-1]); out.append(l)
    return sorted(out, key=lambda l: -sum(km(a, b) for a, b in zip(l, l[1:])))
def dense(l, step=.25):
    o = [l[0]]
    for a, b in zip(l, l[1:]):
        n = max(1, int(km(a, b)/step)); o += [(a[0]+(b[0]-a[0])*k/n, a[1]+(b[1]-a[1])*k/n) for k in range(1, n+1)]
    return o
def dedupe(lines, occ, cell=.0045, minkm=2.5):
    out = []
    for l in lines:
        d = dense(l); mine = set(); run = []; runs = []
        for p in d:
            c = (int(p[0]*KX/cell), int(p[1]/cell))
            if any((c[0]+i, c[1]+j) in occ for i in (-1, 0, 1) for j in (-1, 0, 1)):
                if run: run.append(p); runs.append(run); run = []
            else:
                run.append(p); mine.add(c)
        if run: runs.append(run)
        occ |= mine
        out += [r for r in runs if sum(km(a, b) for a, b in zip(r, r[1:])) > minkm]
    return out
def dp(p, tol):
    if len(p) < 3: return p
    keep = {0, len(p)-1}; st = [(0, len(p)-1)]
    while st:
        a, b = st.pop(); A, B = p[a], p[b]; dx, dy = (B[0]-A[0])*KX, B[1]-A[1]; L = math.hypot(dx, dy) or 1e-9; m = (0, 0)
        for i in range(a+1, b):
            x, y = (p[i][0]-A[0])*KX, p[i][1]-A[1]; t = max(0, min(1, (x*dx+y*dy)/L/L)); d = math.hypot(x-t*dx, y-t*dy)
            if d > m[0]: m = (d, i)
        if m[0] > tol: keep.add(m[1]); st += [(a, m[1]), (m[1], b)]
    return [p[i] for i in sorted(keep)]
def enc(lines, tol=.0035):
    o = []
    for l in lines:
        q = [(round(x*1000), round(y*1000)) for x, y in dp(l, tol)]; f = [q[0][0], q[0][1]]
        for a, b in zip(q, q[1:]): f += [b[0]-a[0], b[1]-a[1]]
        o.append(f)
    return o
geo = lambda w: [(g['lon'], g['lat']) for g in w['geometry']]
L = lambda ls: round(sum(km(a, b) for l in ls for a, b in zip(l, l[1:])))
res = {}; stats = {}
def speed(t):
    try: return int(str(t.get('maxspeed', '0')).split(';')[0].split()[0])
    except ValueError: return 0
cls = {'hs': [], 'el': [], 'ne': []}
for w in load('rail'):
    t = w['tags']; cls['hs' if speed(t) >= 230 else 'ne' if t.get('electrified') == 'no' else 'el'].append(geo(w))
occ = set()
for k in ('hs', 'el', 'ne'):
    r = dedupe(chain(cls[k]), occ, minkm=2 if k == 'hs' else 3.5); res['rail_'+k] = enc(r); stats['rail_'+k] = L(r)
occ = set(); by = collections.defaultdict(list)
r = dedupe(chain([geo(w) for w in load('mw')]), occ, cell=.007, minkm=3); res['mw'] = enc(r); stats['mw'] = L(r)
names = collections.defaultdict(list)
for w in load('water'): names[w['tags'].get('name', '')].append(w)
if (C/'upper.json').exists():  # the upper Rhine belongs half to France and is missing from the German extract
    for w in load('upper'):
        n = w['tags'].get('name', '')
        if n in ('Le Rhin / Rhein', 'Rhein', 'Le Rhin') or n.startswith('Grand Canal d'): w['tags'].setdefault('CEMT', 'VIb'); names['Rhein'].append(w)
occ = set(); wl = []
for n, ws in names.items():
    r = dedupe(chain([geo(w) for w in ws]), occ, cell=.004, minkm=1.5); stats.setdefault('water', 0); stats['water'] += L(r)
    if r: wl.append({'n': n, 'c': collections.Counter(w['tags']['CEMT'] for w in ws).most_common(1)[0][0], 'l': enc(r, .003)})
res['water'] = wl; res['km'] = stats
OUT.parent.mkdir(exist_ok=True); OUT.write_text(json.dumps(res, ensure_ascii=False, separators=(',', ':')))
print(stats, OUT.stat().st_size//1024, 'KB', {k: len(v) for k, v in res.items()})
