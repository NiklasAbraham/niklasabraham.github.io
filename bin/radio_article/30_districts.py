"""Coverage of the 400 German districts (Mobilfunk-Monitoring, June 2026) joined to BKG VG2500 outlines -> assets/radio-article/districts.json
Inputs in cache/p30: mfm.xlsx (gigabitgrundbuch.bund.de, dl-de/by-2-0) and k250.zip (BKG VG2500, dl-de/by-2-0). Run: python3 30_districts.py"""
import struct, zipfile, json, math, pathlib, openpyxl, shapely
from shapely.geometry import Polygon, MultiPolygon
C = pathlib.Path(__file__).parent / 'cache/p30'
z = zipfile.ZipFile(C / 'k250.zip')
b = z.read('vg2500/VG2500_KRS.shp'); d = z.read('vg2500/VG2500_KRS.dbf')
n, hl, rl = struct.unpack('<IHH', d[4:12]); f = []; p = 32; o = 1
while d[p] != 13:
    nm = d[p:p+11].split(b'\0')[0].decode(); f.append((nm, o, d[p+16])); o += d[p+16]; p += 32
rec = [{k: d[hl+i*rl+a:hl+i*rl+a+l].decode('utf8', 'replace').strip() for k, a, l in f} for i in range(n)]
def ll(E, N):  # inverse UTM zone 32 (GRS80)
    a, F = 6378137.0, 1/298.257222101; e2 = F*(2-F); k0 = .9996; e1 = (1-math.sqrt(1-e2))/(1+math.sqrt(1-e2)); ep = e2/(1-e2)
    M = N/k0; mu = M/(a*(1-e2/4-3*e2**2/64-5*e2**3/256))
    p1 = mu+(3*e1/2-27*e1**3/32)*math.sin(2*mu)+(21*e1**2/16-55*e1**4/32)*math.sin(4*mu)+151*e1**3/96*math.sin(6*mu)
    s, c, t = math.sin(p1), math.cos(p1), math.tan(p1); C1 = ep*c*c; T = t*t; N1 = a/math.sqrt(1-e2*s*s); R = a*(1-e2)/(1-e2*s*s)**1.5; D = (E-500000)/(N1*k0)
    la = p1-(N1*t/R)*(D*D/2-(5+3*T+10*C1-4*C1*C1-9*ep)*D**4/24); lo = (D-(1+2*T+C1)*D**3/6)/c
    return 9+math.degrees(lo), math.degrees(la)
geo = []; pos = 100
for i in range(n):
    L = struct.unpack('>I', b[pos+4:pos+8])[0]*2; q = b[pos+8:pos+8+L]; pos += 8+L
    np_, nt = struct.unpack('<II', q[36:44]); parts = list(struct.unpack(f'<{np_}I', q[44:44+4*np_]))+[nt]
    pts = struct.unpack(f'<{2*nt}d', q[44+4*np_:44+4*np_+16*nt]); rings = [[(pts[2*j], pts[2*j+1]) for j in range(parts[k], parts[k+1])] for k in range(np_)]
    sh = lambda r: sum(r[j][0]*r[j+1][1]-r[j+1][0]*r[j][1] for j in range(len(r)-1))
    outer = [Polygon(r) for r in rings if sh(r) < 0]; holes = [Polygon(r) for r in rings if sh(r) >= 0]
    g = shapely.union_all(outer)
    if holes: g = g.difference(shapely.union_all(holes))
    geo.append(g)
geo = list(shapely.coverage_simplify(geo, 700))
wb = openpyxl.load_workbook(C / 'mfm.xlsx', read_only=True); R = {}; L = {}
for r in wb['Fläche'].iter_rows(min_row=3, values_only=True):
    if r[0] is None: continue
    v = [round(100*x, 2) if isinstance(x, (int, float)) else None for x in r[6:29]]
    if r[2] in ('Bund', 'Land'): L[str(r[0])] = [r[1]] + v
    elif 'Kreis' in str(r[2]) or 'kreis' in str(r[2]).lower(): R[str(r[0]).zfill(5)] = [r[1], r[3]] + v
print(len(R), 'district rows', len(rec), 'shapes', list(R.items())[0])
# v: 2G 4G 5G 5GSA grey white hole | T: 2G 4G 5G SA | V ... | O ... | 1&1
out = []; miss = []
for a, g in zip(rec, geo):
    k = a.get('AGS') or a.get('ARS'); k = k[:5]
    if k not in R: miss.append((k, a.get('GEN'))); continue
    v = R[k]; ps = g.geoms if isinstance(g, MultiPolygon) else [g]; rr = []
    for q in ps:
        if q.area < 4e6 and len(ps) > 1: continue
        for ring in [q.exterior, *q.interiors]: rr.append([round(c, 3) for xy in ring.coords for c in ll(*xy)])
    out.append({'id': k, 'n': v[0], 'l': v[1], 'w': v[7], 'h': v[8], 'g5': v[4], 't': v[11], 'v': v[15], 'o': v[19], 'r': rr})
print('missing', miss, 'out', len(out))
A = pathlib.Path(__file__).parents[2] / 'assets/radio-article/districts.json'
A.write_text(json.dumps(out, ensure_ascii=False, separators=(',', ':'))); print(A.stat().st_size)
for key, nm in (('w', 'white'), ('t', 'Telekom 5G'), ('g5', '5G any')):
    s = sorted(out, key=lambda q: -q[key]); print(nm, [(q['n'], q[key]) for q in s[:6]], [(q['n'], q[key]) for q in s[-4:]])
for k, v in L.items(): print(k, v[0], '4G', v[2], '5G', v[3], 'grey', v[5], 'white', v[6], 'hole', v[7])
print(sum(q['w'] == 0 for q in out), 'districts with no white spot', sum(q['w'] > 5 for q in out), '>5 %')
