"""Checks the sums of the mast planner (assets/js/lr/radio/m_plan.js) against an independent version written in Python, path by path, and prints one path worked out by hand.
Run: ~/code/MasterThesis/050_system/pyenv/py 35_check.py   (needs node and cache/m/z60.npy is not used: both read m_terrain.json)"""
import json, math, base64, random, subprocess, pathlib, tempfile, shutil
import numpy as np
H = pathlib.Path(__file__).resolve().parent; R = H.parents[1]; D = json.loads((R / 'assets/radio-article/m_terrain.json').read_text()); nx, ny, s = D['nx'], D['ny'], D['s']
Z = np.frombuffer(base64.b64decode(D['z']), '<u2').reshape(ny, nx) / 10 + D['z0']; rd = lambda x: math.floor(x + .5)
def J(v): return 0. if v <= -.78 else 6.9 + 20 * math.log10(math.sqrt((v - .1) ** 2 + 1) + v - .1)
def pl(d, f, hb):
    a, b = .03 * 5 ** 1.72, .044 * 5 ** 1.72; p = lambda r: 20 * math.log10(40 * math.pi * r * f / 3) + a * math.log10(r) - b + .002 * math.log10(5) * r; bp = 2 * math.pi * hb * 1.5 * f * 1e9 / 3e8
    return p(d) if d <= bp else p(bp) + 40 * math.log10(d / bp)
def bull(mx, my, hb, i, j, f):  # ITU-R P.526-15 eq. 46 to 54, straight from the text
    L = math.hypot(i - mx, j - my); d = max(20, L * s); n = int(L / (2 if L > 50 else 1)); t = np.arange(1, n) / n; x = d * t
    h = np.array([Z[rd(my + (j - my) * q), rd(mx + (i - mx) * q)] for q in t]) + x * (d - x) / 1.7e7; ht, hr, lam = Z[my, mx] + hb, Z[j, i] + 1.5, .3 / f
    stim = np.max((h - ht) / x); strr = (hr - ht) / d
    if stim < strr: v = np.max((h - (ht * (d - x) + hr * x) / d) * np.sqrt(2 * d / (lam * x * (d - x))))
    else: srim = np.max((h - hr) / (d - x)); db = (hr - ht + srim * d) / (stim + srim); v = (ht + stim * db - (ht * (d - db) + hr * db) / d) * math.sqrt(2 * d / (lam * db * (d - db)))
    u = J(v); hill = u + (1 - math.exp(-u / 6)) * (10 + .02 * d / 1000) if u else 0; return pl(math.hypot(d, ht - hr), f, min(150, max(hb, ht - hr))) + hill, hill, v, d
random.seed(4); Q = [(random.randrange(nx), random.randrange(ny), random.choice((10, 30, 60)), random.randrange(nx), random.randrange(ny), random.choice((.7, 1.8, 3.6))) for _ in range(400)]; Q = [q for q in Q if math.hypot(q[0] - q[3], q[1] - q[4]) > 4]
T = pathlib.Path(tempfile.mkdtemp()); shutil.copy(R / 'assets/js/lr/radio/m_plan.js', T / 'p.mjs'); (T / 'q.json').write_text(json.dumps(Q))
(T / 'r.mjs').write_text("import {unpack,loss} from './p.mjs';import fs from 'fs';const M=unpack(JSON.parse(fs.readFileSync(process.argv[2])));console.log(JSON.stringify(JSON.parse(fs.readFileSync(process.argv[3])).map(q=>loss(M,...q).slice(0,2))))")
js = json.loads(subprocess.run(['node', T / 'r.mjs', R / 'assets/radio-article/m_terrain.json', T / 'q.json'], capture_output=True, text=True, check=True).stdout); py = [bull(*q) for q in Q]
df = [abs(a[0] - b[0]) for a, b in zip(js, py)]; print(len(Q), 'paths, largest difference', round(max(df), 3), 'dB')
a = bull(116, 176, 30, 95, 171, 1.8); print('Honau: distance %.0f m, hill %.1f dB, v %.2f, whole loss %.1f dB, level %.1f dBm, needed -105' % (a[3], a[1], a[2], a[0], 33.24 - a[0]))
