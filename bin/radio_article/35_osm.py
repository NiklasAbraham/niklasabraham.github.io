"""Phone masts in OpenStreetMap (ODbL) -> assets/radio-article/m_osm.json (Germany) and m_town.json (Tuebingen).
Input cache/m/osm1.json: Overpass query in cache/m/q1.txt (communication:mobile_phone, tower:type=communication), 1 Jan 2027. Run: python3 -I 35_osm.py
Classes: 1 = tagged for mobile phones, 0 = communication mast without that tag (may be phone, radio, police or railway radio)."""
import json, re, pathlib, collections, base64, struct, math
H = pathlib.Path(__file__).resolve().parent; A = H.parents[1] / 'assets/radio-article'; C = collections.Counter
E = json.loads((H / 'cache/m/osm1.json').read_text())['elements']
def num(v):
    m = re.match(r'\s*(\d+(?:[.,]\d+)?)\s*(m|)\b', v or ''); return float(m[1].replace(',', '.')) if m else None
def kind(t):
    mm, tc, loc = t.get('man_made'), t.get('tower:construction', ''), t.get('location', '') + t.get('mast:location', '')
    if loc.startswith('roof') or loc.startswith('rooftop') or mm == 'antenna' or t.get('building') and mm not in ('tower', 'mast', 'communications_tower'): return 'r'
    if mm in ('chimney', 'water_tower', 'silo') or t.get('tower:type') in ('bell_tower', 'observation'): return 'o'
    if 'lattice' in tc: return 'l'
    if mm in ('tower', 'communications_tower') : return 't'
    if mm == 'mast': return 'p'
    return 'u'
seen = {}; rows = []
for e in E:
    t = e.get('tags', {}); la, lo = (e['lat'], e['lon']) if 'lat' in e else (e['center']['lat'], e['center']['lon'])
    mp = t.get('communication:mobile_phone'); op = t.get('operator', '')
    if mp == 'no' or t.get('disused') == 'yes' or t.get('man_made') == 'construction': continue
    h = num(t.get('height')); h = h if h and 2 <= h <= 400 else None
    rows.append((la, lo, 1 if mp and mp not in ('no', 'unknown') else 0, kind(t), h, op, t, e['type'][0] + str(e['id'])))
# one place = objects closer than 15 m, a phone tag wins
rows.sort(key=lambda r: (-r[2], r[4] is None)); G = {}; out = []
for r in rows:
    k = (round(r[0] / .00015), round(r[1] / .00022)); hit = None
    for a in (-1, 0, 1):
        for b in (-1, 0, 1):
            for q in G.get((k[0] + a, k[1] + b), []):
                if math.hypot((q[0] - r[0]) * 111200, (q[1] - r[1]) * 111200 * math.cos(math.radians(r[0]))) < 15: hit = q
    if hit: continue
    G.setdefault(k, []).append(r); out.append(r)
ph = [r for r in out if r[2]]; hs = sorted(r[4] for r in ph if r[4])
print('objects', len(E), 'used', len(rows), 'places', len(out), 'phone', len(ph), 'other', len(out) - len(ph))
print('phone kinds', C(r[3] for r in ph)); print('with height', len(hs), 'median', hs[len(hs) // 2], 'p10 p90', hs[len(hs) // 10], hs[len(hs) * 9 // 10], 'over 100', sum(h > 100 for h in hs))
for k in 'lptro': v = sorted(r[4] for r in ph if r[3] == k and r[4]); print(k, len(v), v and (v[len(v) // 4], v[len(v) // 2], v[len(v) * 3 // 4]))
bins = C(min(int(h // 10) * 10, 100) for h in hs); print('bins', sorted(bins.items()))
# by state: point in polygon with the simplified state outlines
import importlib.util
geo = json.loads((H.parents[1] / 'assets/js/lr/geo/de.json').read_text()); area = {'BW':35748,'BY':70542,'BE':891,'BB':29654,'HB':420,'HH':755,'HE':21116,'MV':23295,'NI':47710,'NW':34112,'RP':19858,'SL':2571,'SN':18450,'ST':20464,'SH':15804,'TH':16202}
print(geo[0]['id'], geo[0]['n'], len(geo))
def inside(lo, la, r):
    c = False; n = len(r) // 2; j = n - 1
    for i in range(n):
        xi, yi, xj, yj = r[2 * i], r[2 * i + 1], r[2 * j], r[2 * j + 1]
        if (yi > la) != (yj > la) and lo < (xj - xi) * (la - yi) / (yj - yi) + xi: c = not c
        j = i
    return c
box = [(f, [(min(r[::2]), min(r[1::2]), max(r[::2]), max(r[1::2]), r) for r in f['r']]) for f in geo]; S = C(); SA = C()
def state(lo, la):
    hit = None
    for f, rs in box:
        n = sum(inside(lo, la, r[4]) for r in rs if r[0] <= lo <= r[2] and r[1] <= la <= r[3])
        if n % 2: hit = f['id'] if hit is None or len(f['r']) < 3 else hit
    return hit
for r in out:
    s = state(r[1], r[0]); SA[s] += 1
    if r[2]: S[s] += 1
print('phone by state', S.most_common()); print('all by state', SA.most_common())
# compact: lon, lat as uint16 in the box, class+kind, height
B = (5.8, 47.2, 15.1, 55.1); b = bytearray(); KI = 'lptrou'
for r in sorted(out, key=lambda r: r[2]): b += struct.pack('<HHBB', round((r[1] - B[0]) / (B[2] - B[0]) * 65535), round((r[0] - B[1]) / (B[3] - B[1]) * 65535), r[2] * 8 + KI.index(r[3]), min(255, round(r[4])) if r[4] else 0)
(A / 'm_osm.json').write_text(json.dumps({'src': 'OpenStreetMap contributors, ODbL, 1 Jan 2027', 'box': B, 'kinds': KI, 'n': len(out), 'phone': len(ph), 'd': base64.b64encode(bytes(b)).decode()}, separators=(',', ':'))); print('bytes', (A / 'm_osm.json').stat().st_size)
t = [r for r in out if 48.49 < r[0] < 48.56 and 8.98 < r[1] < 9.13]; print('Tuebingen box', len(t), 'phone', sum(r[2] for r in t))
for r in t: print(r[2], r[3], r[4], round(r[0], 5), round(r[1], 5), r[5], {k: v for k, v in r[6].items() if k in ('name', 'location', 'man_made', 'tower:construction', 'communication:gsm-r', 'description')})
