"""The numbers the text quotes from the mast planner (m_plan.js): ground covered by the first mast, masts needed to fill the map, and the test against the regulator's map with the eleven masts of OpenStreetMap.
The search for masts is the one of the button "Fill the map". Run: python3 35_plan_runs.py  (needs node, about one minute)"""
import pathlib, shutil, subprocess, tempfile
R = pathlib.Path(__file__).resolve().parents[2]; T = pathlib.Path(tempfile.mkdtemp()); shutil.copy(R / 'assets/js/lr/radio/m_plan.js', T / 'p.mjs')
(T / 'r.mjs').write_text(r"""
import {unpack, loss, level} from './p.mjs'; import fs from 'fs'; const M = unpack(JSON.parse(fs.readFileSync(process.argv[2]))), {z, nx, ny, net} = M, N = nx * ny, KM = (M.s / 1000) ** 2, NEED = -109 + 4.05, WALL = {0.7: 17.7, 1.8: 21.7, 3.6: 27.1};
const field = (x, y, hb, f) => { const o = new Float32Array(N); for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) o[j * nx + i] = level(loss(M, x, y, hb, i, j, f, 1)[0]); return o; };
const first = field(116, 176, 30, 1.8); console.log('first mast:', (first.filter((v) => v >= NEED).length * KM).toFixed(1), 'of', (N * KM).toFixed(1), 'km2');
function fill(hb, f, inside) { const q = NEED + (inside ? WALL[f] : 0), ms = [[116, 176]], st = 6, Rr = [], can = []; for (let j = 3; j < ny; j += st) for (let i = 3; i < nx; i += st) Rr.push([i, j]);
  for (let j = 0; j < ny; j += 16) for (let i = 0; i < nx; i += 16) { let t = [i, j, -1]; for (let b = j; b < Math.min(ny, j + 16); b++) for (let a = i; a < Math.min(nx, i + 16); a++) if (z[b * nx + a] > t[2]) t = [a, b, z[b * nx + a]]; can.push([Math.min(nx - 1, i + 8), Math.min(ny - 1, j + 8)], [t[0], t[1]]); }
  const see = ([x, y], s) => Uint8Array.from(Rr, (r) => (level(loss(M, x, y, hb, r[0], r[1], f, s)[0]) >= q ? 1 : 0)), B = can.map((k) => see(k, 2)), have = see(ms[0], 1); let sum = have.reduce((a, b) => a + b, 0);
  while (sum < 0.95 * Rr.length && ms.length < 60) { let bk = -1, bg = 0; B.forEach((o, k) => { let g = 0; for (let n = 0; n < o.length; n++) if (o[n] && !have[n]) g++; if (g > bg) { bg = g; bk = k; } }); if (bk < 0 || bg < 2) break; B[bk].forEach((v, n) => { if (v && !have[n]) { have[n] = 1; sum++; } }); ms.push(can[bk]); }
  return ms.length + ' masts (' + Math.round((sum / Rr.length) * 100) + ' %)'; }
for (const inside of [false, true]) for (const hb of [30, 50]) console.log(inside ? 'in a modern house,' : 'outdoors,', hb, 'm:', [0.7, 1.8, 3.6].map((f) => f * 1000 + ' MHz ' + fill(hb, f, inside)).join(', '));
const best = new Float32Array(N).fill(-300); for (const m of M.m) { const o = field(Math.round(m[0]), Math.round(m[1]), m[3] || 30, 0.7); for (let k = 0; k < N; k++) if (o[k] > best[k]) best[k] = o[k]; }
for (const n of [0, 1, 2, 3]) { let a = 0, b = 0; for (let k = 0; k < N; k++) if (net[k] === n) { a++; if (best[k] >= NEED) b++; } console.log('regulator lists', n, 'networks:', ((a / N) * 100).toFixed(1), '% of the ground; my sum finds a signal on', ((b / a) * 100).toFixed(0), '% of it'); }
console.log('masts', JSON.stringify(M.m));
""")
print(subprocess.run(['node', T / 'r.mjs', R / 'assets/radio-article/m_terrain.json'], capture_output=True, text=True, check=True).stdout); shutil.rmtree(T)
