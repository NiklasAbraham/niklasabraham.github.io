// The glacier cut open: shape of the valley, shape of the ice for every height of the snow line (tables from the flowline model run in glacier.mjs), flow lines, snow, water.
// Used by the build (first picture) and by the page. 1 unit = 60 m along the ground and 30 m of height; z = 0 is 1,950 m above the sea.
export const X1 = 140, Y1 = 76, MX = 60, MZ = 30, Z0 = 1950, NX = 70, NY = 38; // NX, NY: cells of the grid on which snow edges are traced
export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, sm = (v, a, b) => { const u = clamp((v - a) / (b - a)); return u * u * (3 - 2 * u); };
export const rnd = (i, j = 0) => { const v = Math.sin(i * 127.1 + j * 311.7 + 7.7) * 43758.5453; return v - Math.floor(v); };
const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = sm(x - i, 0, 1), v = sm(y - j, 0, 1); return mix(mix(rnd(i, j), rnd(i + 1, j), u), mix(rnd(i, j + 1), rnd(i + 1, j + 1), u), v); };
const ridge = (x, y) => { let a = 0.6, f = 1, s = 0; for (let o = 0; o < 4; o++) { const r = 1 - Math.abs(2 * vn(x * f + 13.7 * o, y * f + 5.3 * o) - 1); s += a * r * r; f *= 2.05; a *= 0.45; } return s; };
export function curve(pts) { const n = pts.length, x = pts.map((p) => p[0]), y = pts.map((p) => p[1]), d = [], m = []; for (let i = 0; i < n - 1; i++) d.push((y[i + 1] - y[i]) / (x[i + 1] - x[i])); for (let i = 0; i < n; i++) m.push(i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i])); return (v) => { if (v <= x[0]) return y[0]; if (v >= x[n - 1]) return y[n - 1]; let i = 0; while (x[i + 1] < v) i++; const h = x[i + 1] - x[i], u = (v - x[i]) / h, a = u * u, b = a * u; return (2 * b - 3 * a + 1) * y[i] + (b - 2 * a + u) * h * m[i] + (3 * a - 2 * b) * y[i + 1] + (b - a) * h * m[i + 1]; }; }
// ---- the ground: a trough with a headwall, a wide upper basin, a rock step, a second basin and a sill in front of it
export const bedC = curve([[0, 52], [3, 45], [8, 37], [15, 32.4], [25, 30.6], [36, 30.2], [46, 31.4], [51, 30], [57, 22.5], [63, 17], [72, 13.2], [82, 11], [92, 10.6], [102, 12.2], [108, 11.6], [117, 9.6], [128, 7.8], [140, 6.6]]);
export const wide = curve([[0, 38], [13, 51], [32, 51], [44, 42], [53, 34], [66, 33], [90, 34], [112, 33], [140, 34]]);
const TX = 77, trib = (x, d, W) => { const c = TX + (d - W) * -0.16, u = (x - c) / 6.4; return Math.exp(-u * u) * sm(d, W - 3, W + 9); };
export function bed(x, y) {
  const d = Math.max(0, Y1 - y), W = wide(x), q = d / W, up = d - W, st = mix(0.5, 0.34, sm(x, 60, 140));
  let z = bedC(x) + (q < 1 ? 9 * q ** 2.3 : 9 + 9 * 2.3 * (1 - Math.exp(-up / 9)) * 9 / W * 0.5 + up * st);
  if (up > 0) { const a = sm(up, 0, 14), r = ridge(x / 17 + 3.1, y / 15 + 1.7) - 0.52; z += a * r * (11 + 5 * sm(-y, -30, -2)) ; }
  z += sm(-x, -9, -1) * 3 * sm(d, 0, 30) * (ridge(y / 13, 4.4) - 0.3);
  const t = trib(x, d, W); if (t > 0.004) z -= t * (z - (bedC(x) + 9 + Math.max(0, up) * 0.43));
  return z;
}
// ---- the ice, from the tables
export const ELA = [2800, 3100], STEP = 25;
let TAB = null;
export const tables = (t) => { TAB = t; };
export const metres = (z) => Z0 + z * MZ, units = (m) => (m - Z0) / MZ;
export function state(ela) { // thickness, flux and the end of the ice at a given snow line
  const q = clamp((ela - ELA[0]) / STEP, 0, TAB.length - 1.001), i = Math.floor(q), u = q - i, a = TAB[i], b = TAB[i + 1], end = mix(a.end, b.end, u);
  const get = (T, x) => { const w = clamp((x / end) * (T.h.length - 1), 0, T.h.length - 1), k = Math.min(T.h.length - 2, Math.floor(w)); return mix(T.h[k], T.h[k + 1], w - k); }, gq = (T, x) => { const w = clamp((x / end) * (T.q.length - 1), 0, T.q.length - 1), k = Math.min(T.q.length - 2, Math.floor(w)); return mix(T.q[k], T.q[k + 1], w - k); };
  const M = { ela, end, H: (x) => (x >= end ? 0 : mix(get(a, x), get(b, x), u)), Q: (x) => (x >= end ? 0 : mix(gq(a, x), gq(b, x), u)), vol: mix(a.vol, b.vol, u), hmax: mix(a.hmax, b.hmax, u), aar: mix(a.aar, b.aar, u) };
  M.top = (x) => bedC(x) + M.H(x); M.c = (x) => 1.5 * clamp((M.top(x) - units(ela)) / 6, -1, 1); M.S = (x, d) => M.top(x) + M.c(x) * (d / wide(x)) ** 2;
  const n = 60; M.xs = Array.from({ length: n + 1 }, (_, i) => { const w = i / n; return 2.6 + (end - 2.6) * (w > 0.8 ? 1 - ((1 - w) / 0.2) ** 1.7 * 0.2 : w); });
  M.dm = M.xs.map((x, i) => { if (i === n) return 0; let d = 0; const W = wide(x) * 1.1; while (d < W && bed(x, Y1 - d) < M.S(x, d)) d += 0.5; let lo = Math.max(0, d - 0.5), hi = d; for (let k = 0; k < 7; k++) { const m = (lo + hi) / 2; if (bed(x, Y1 - m) < M.S(x, m)) lo = m; else hi = m; } return Math.min(lo, 3.2 * Math.sqrt(Math.max(0, (end - x) * 7))); });
  const md = curve(M.xs.map((x, i) => [x, M.dm[i]])); M.edge = (x) => (x >= end ? 0 : md(x)); M.I = (x, v) => { const d = v * M.edge(x); return [x, Y1 - d, M.S(x, d)]; };
  return M;
}
// share of the flux that runs below the relative height e (sliding makes 0.4 of the surface speed), and its inverse
const SL = 0.4, cum = (e) => { const F = (w) => SL * w + (1 - SL) * (w - (1 - (1 - w) ** 5) / 5); return F(e) / F(1); }, speed = (e) => { const F1 = SL + (1 - SL) * 0.8; return (SL + (1 - SL) * (1 - (1 - e) ** 4)) / F1; };
const INV = Array.from({ length: 201 }, (_, i) => { let lo = 0, hi = 1; for (let k = 0; k < 20; k++) { const m = (lo + hi) / 2; if (cum(m) < i / 200) lo = m; else hi = m; } return lo; }), inv = (f) => { const w = clamp(f) * 200, i = Math.min(199, Math.floor(w)); return mix(INV[i], INV[i + 1], w - i); };
export function lines(M) { // stream lines: a flake that falls at x0 keeps the flux below it, so it sinks as the flux above grows and comes out where the flux has shrunk again
  let qm = 0, xm = 0; for (let x = 0; x < M.end; x += 0.5) if (M.Q(x) > qm) { qm = M.Q(x); xm = x; } const out = [];
  for (const f of [0.06, 0.16, 0.28, 0.41, 0.54, 0.67, 0.79, 0.9]) { const q0 = f * qm; let a = 0, b = M.end; while (a < xm && M.Q(a) < q0) a += 0.05; while (b > xm && M.Q(b) < q0) b -= 0.05; const p = [], n = Math.max(12, Math.round((b - a) / 1.1)); let t = 0; for (let i = 0; i <= n; i++) { const x = mix(a, b, i / n), e = i === 0 || i === n ? 1 : inv(q0 / M.Q(x)), h = Math.max(M.H(x), 0.2), v = Math.max(1, (M.Q(x) / (h * MZ)) * speed(e)); if (i) t += (((b - a) / n) * MX) / v; p.push([x, bedC(x) + e * M.H(x), t]); } out.push({ p, T: t }); }
  return out;
}
// ---- snow edge and lines of equal value on the ground
export function trace(F, level, closed, nx = NX, ny = NY) {
  const o = closed ? 1 : 0, W = nx + 1 + 2 * o, D = ny + 1 + 2 * o, val = [], at = (i, j) => [clamp(i - o, 0, nx), clamp(j - o, 0, ny)];
  for (let j = 0; j < D; j++) for (let i = 0; i < W; i++) val.push(closed && (!i || !j || i === W - 1 || j === D - 1) ? -1e9 : F[(j - o) * (nx + 1) + i - o]);
  const link = new Map(), pt = new Map(), cross = (a, b) => { const k = a < b ? a * 1e6 + b : b * 1e6 + a; if (!pt.has(k)) { const p = at(a % W, Math.floor(a / W)), q = at(b % W, Math.floor(b / W)), t = (level - val[a]) / (val[b] - val[a]); pt.set(k, [mix(p[0], q[0], t), mix(p[1], q[1], t)]); } return k; };
  const tri = (a, b, c) => { const e = []; for (const [p, q] of [[a, b], [b, c], [c, a]]) if (val[p] > level !== val[q] > level) e.push(cross(p, q)); if (e.length === 2) for (const [x, y] of [e, [e[1], e[0]]]) (link.get(x) ?? link.set(x, []).get(x)).push(y); };
  for (let j = 0; j < D - 1; j++) for (let i = 0; i < W - 1; i++) { const a = j * W + i; tri(a, a + 1, a + W + 1); tri(a, a + W + 1, a + W); }
  const used = new Set(), out = [], walk = (k) => { const l = [k]; used.add(k); for (let c = k; ;) { const n = link.get(c).find((v) => !used.has(v)); if (n === undefined) break; used.add(n); l.push(n); c = n; } return l.map((v) => pt.get(v)); };
  for (const [k, v] of link) if (v.length === 1 && !used.has(k)) out.push(walk(k)); for (const k of link.keys()) if (!used.has(k)) out.push(walk(k)); return out;
}
// ---- controls and words
const MON = ['October', 'November', 'December', 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September'];
export const snowline = (mo, ela) => { const lo = 1900, top = ela; return mo < 1.6 ? mix(top - 150, lo, sm(mo, 0, 1.6)) : mo < 6 ? lo : mix(lo, top, sm(mo, 6, 10.6)); }; // height down to which snow lies
export const melt = (mo) => sm(mo, 6.4, 9.4) * (1 - 0.55 * sm(mo, 10.4, 11.4)) + 0.25 * (1 - sm(mo, 0, 1.2));
export const CONTROLS = [{ type: 'range', key: 'ela', label: 'snow line at the end of summer', aria: 'height of the snow line at the end of summer', min: 2800, max: 3100, step: 10, value: 2840 }, { type: 'range', key: 'month', label: 'month', aria: 'month of the year, from October to September', min: 0, max: 11, step: 0.1, value: 10 }, { type: 'button', key: 'year', label: 'Let a year pass' }];
const thou = (v) => String(Math.round(v)).replace(/(\d)(\d{3})$/, '$1,$2');
export const format = (key, v) => (key === 'ela' ? `${thou(v)} m` : MON[Math.min(11, Math.round(v))]);
export const PARTS = {
  firn: ['Firn basin', 'more snow falls here than melts. What survives the summer is pressed into firn, and then into ice'],
  ice: ['Ice, cut open', 'the lines are the paths of single flakes. They sink in the upper half and rise to the surface in the lower half'],
  bare: ['Bare ice of the tongue', 'all winter snow is gone by August, and old ice melts'],
  fall: ['Icefall', 'the bed drops by some 400 metres. The ice speeds up, stretches and breaks into towers, the seracs'],
  schrund: ['Bergschrund', 'the uppermost crack, where moving ice pulls away from ice and rock that stay on the wall'],
  margin: ['Edge crevasses', 'the middle flows faster than the edge. The ice is pulled apart at an angle, and cracks open across that pull'],
  ogive: ['Ogives', 'one light and one dark band for each year of ice that passed the fall. The bows show that the middle is faster'],
  medial: ['Medial moraine', 'where two glaciers meet, the rubble of their edges becomes one stripe in the middle'],
  side: ['Side glacier', 'joins the main one as long as the snow line is low enough'],
  moulin: ['Moulin', 'a meltwater stream has bored a shaft down to the bed'],
  bedwater: ['Water at the bed', 'it carries part of the load. In early summer, when the channels are still narrow, the ice slides faster'],
  mouth: ['Glacier mouth', 'the meltwater leaves through a tunnel in the ice, grey with rock flour'],
  river: ['Outwash plain', 'gravel and sand, laid down by a river that keeps changing its bed'],
  lake: ['Lake', 'the ice had hollowed out the rock. When it withdraws, water fills the hollow'],
  moraine: ['End moraines', 'walls of rubble pushed up when the ice was longer. The outer one is the older'],
  rock: ['Rock of the trough', 'worn into two basins with a step and a sill between them'],
  peaks: ['Rock walls', 'they feed the glacier with avalanches, and with the stones that become its moraines'],
  hut: ['Hut and trees', 'drawn several times too large, or they would not be seen'],
  crack: ['Crevasse, some seventy times closer', 'a block 18 metres deep. Few cracks reach below 30 metres, where creeping ice closes them'],
  bridge: ['Snow bridge', 'wind builds it across the crack in winter. In summer it thins from above and below'],
  rope: ['Rope team', 'three people, 1.75 metres tall, with the rope stretched between them'],
};
export function init(args) { tables(args.tab); return { set: { ela: 2840, month: 10 }, ela: 2840, mo: 10, t: 0, args }; }
export function act(s, key, still) { if (still) { s.set.month = s.mo = (Math.round(s.mo) + 2) % 12; s.push = true; return; } if (s.run) s.run = false; else { s.run = true; s.left = 12; s.from = s.set.month; } }
export function step(s, dt, jump) {
  s.t += dt; const e = s.set.ela; s.ela = jump ? e : Math.abs(e - s.ela) < 1.5 ? e : s.ela + (e - s.ela) * (1 - Math.exp(-dt * 5));
  if (s.run) { if (s.set.month !== s.from) { s.run = false; } else { const d = Math.min(s.left, dt * 1.1); s.left -= d; s.mo = (s.mo + d) % 11.99; s.set.month = s.from = Math.round(s.mo * 10) / 10; s.push = true; if (s.left <= 0) s.run = false; } } else s.mo = jump ? s.set.month : s.mo + (s.set.month - s.mo) * (1 - Math.exp(-dt * 8));
}
export function read(s) {
  const M = s.M, km = ((M.end - 2.6) * MX) / 1000, L = Math.max(...M.lines.map((l) => l.T)), mo = Math.round(s.mo), joined = M.end > 87;
  const size = M.end > 108 ? 'The ice reaches its <b>old end moraines</b>.' : joined ? 'The side glacier still feeds the main one.' : M.end > 60 ? '<b>The side glacier has lost its connection</b>, and a lake lies where the tongue was.' : M.end > 30 ? 'Only the upper basin still holds ice. <b>The tongue is gone.</b>' : '<b>A patch of ice under the wall</b> is all that is left.';
  const now = mo <= 1 ? 'First snow covers the ice again.' : mo <= 6 ? 'Snow lies on everything, and all the melting has stopped.' : mo === 7 ? 'The snow edge climbs, and the first water reaches the bed.' : mo <= 9 ? 'Water runs under the ice, and the snow edge climbs towards the snow line.' : 'Below the snow line old ice melts away, and ice from above replaces it.';
  return { of: 'This glacier', cells: [['length', `${km.toFixed(1)} km`], ['thickest ice', `${Math.round(M.hmax / 10) * 10} m`], ['share that gains', `${Math.round(M.aar * 100)} %`], ['longest trip of a flake', `${Math.round(L / 10) * 10} years`]], status: MON[mo], say: `${size} ${now}`, buttons: { year: { label: s.run ? 'Stop' : 'Let a year pass' } } };
}
// ---- drawing
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i));
export function draw(m, s) {
  const key = `${Math.round(s.ela / 4)}`, sk = `${Math.round(snowline(s.mo, s.ela) / 12)}`; if (s.key !== key) { s.key = key; s.M = state(s.ela); s.M.lines = lines(s.M); ice(m, s.M, s); s.sk = null; }
  if (s.sk !== sk) { s.sk = sk; snow(m, s.M, s); }
  const w = Math.round(melt(s.mo) * 20) / 20; m.attr('water', 'opacity', w); m.attr('bridge', 'opacity', Math.round((1 - 0.9 * sm(s.mo, 8.6, 11)) * 20) / 20); const off = (-(s.t * 9) % 24).toFixed(1); for (const k of ['stream', 'under', 'river']) m.attr(k, 'stroke-dashoffset', w ? off : 0);
  // flakes on their way: 1 second = 8 years
  let d = '', e = ''; s.M.lines.forEach((l, j) => { const n = Math.max(3, Math.round(l.T / 26)); for (let i = 0; i < n; i++) { const t = ((s.t * 8 + (i + rnd(i, j) * 0.5) * (l.T / n)) % l.T); let lo = 0, hi = l.p.length - 1; while (hi - lo > 1) { const k = (lo + hi) >> 1; if (l.p[k][2] < t) lo = k; else hi = k; } const a = l.p[lo], b = l.p[hi], u = (t - a[2]) / Math.max(1e-6, b[2] - a[2]), p = m.S([mix(a[0], b[0], u), Y1, mix(a[1], b[1], u)]); const q = `M${p[0].toFixed(1)} ${p[1].toFixed(1)}h.01`; if ((i + j) % 4) d += q; else e += q; } }); m.attr('flakes', 'd', d || 'M0 0'); m.attr('flakes2', 'd', e || 'M0 0');
  if (s.push && typeof document !== 'undefined') { s.push = false; const r = s.root ??= [...document.querySelectorAll('.stl-one[data-machine=glacier]')].find((q) => q.figure?.state === s), i = r?.querySelector('input[data-c=month]'); if (i) { i.value = s.mo; i.nextElementSibling.textContent = format('month', s.mo); } }
}
function snow(m, M, s) { // white patches on the ground and on the ice above the snow edge
  const lv = units(snowline(s.mo, s.ela)), G = s.G ??= range((NX + 1) * (NY + 1), (k) => { const x = (k % (NX + 1)) * (X1 / NX), y = Math.floor(k / (NX + 1)) * (Y1 / NY), e = 1, z = bed(x, y), g = Math.hypot(bed(x + e, y) - bed(x - e, y), bed(x, y + e) - bed(x, y - e)) / 2; return [z, g]; });
  m.attr('sideice', 'style', lv < 22 ? 'fill:#fff' : ''); const F = G.map(([z, g], k) => Math.min(z - lv + 2.2 * (rnd(k, 5) - 0.5), (1.32 - g) * 6)); const P = trace(F, 0, true).filter((l) => l.length > 5).map((l) => m.poly(l.map(([i, j]) => { const x = i * (X1 / NX), y = j * (Y1 / NY); return [x, y, bed(x, y)]; }), true)).join(''); m.attr('snow', 'd', P || 'M0 0');
  // on the ice: from the top down to where its surface passes the edge
  const rows = range(13, (j) => { const v = j / 12; let x = 2.6; while (x < M.end - 0.2 && M.I(x, v)[2] > lv + 0.5 * Math.sin(v * 17 + 1) + 0.35 * Math.sin(v * 41)) x += 0.3; return x; }), full = lv < M.top(M.end - 0.3), xe = full ? M.end : Math.max(...rows);
  const back = M.xs.filter((x) => x < rows[12]).map((x) => M.I(x, 1)), front = M.xs.filter((x) => x < rows[0]).map((x) => M.I(x, 0)); m.attr('icesnow', 'd', rows[0] < 3 ? 'M0 0' : m.poly([...back, ...range(13, (j) => M.I(Math.min(rows[12 - j], M.end), (12 - j) / 12)), ...front.reverse()], true));
  let st = ''; for (let i = 0; i < 620; i++) { const x = 3 + rnd(i, 61) * (M.end - 4), v = rnd(i, 62) * 0.97; const k = v * 12, r = mix(rows[Math.floor(k)], rows[Math.min(12, Math.floor(k) + 1)], k % 1); if (x > r - 0.6) continue; const p = m.S(M.I(x, v)); st += `M${p[0].toFixed(1)} ${p[1].toFixed(1)}h.01`; } m.attr('icedots', 'd', st || 'M0 0');
  const cut = M.xs.filter((x) => x < rows[0]); m.attr('snowcut', 'd', cut.length < 3 ? 'M0 0' : m.poly([...cut.map((x) => [x, Y1, M.top(x)]), ...[...cut].reverse().map((x) => [x, Y1, M.top(x) - Math.min(0.55, M.H(x))])], true));
}
function ice(m, M) {
  const { xs, end } = M, set = (k, d) => m.attr(k, 'd', d || 'M0 0'), dots = (l) => l.map((p) => { const q = m.S(p); return `M${q[0].toFixed(1)} ${q[1].toFixed(1)}h.01`; }).join(''), P = (l, c) => (l.length > 1 ? m.poly(l, c) : ''), on = (x) => x < end - 0.6;
  const top = xs.map((x) => [x, Y1, M.top(x)]), back = xs.map((x) => M.I(x, 1)); set('icetop', P([...back, ...[...top].reverse()], true)); set('iceedge', P(back)); set('icerim', P(top));
  // shadow tones: the fall and the flank towards the edge
  const band = (x0, x1, v0, v1, n = 14) => { const a = range(n, (i) => mix(x0, Math.min(x1, end), i / (n - 1))); return x0 >= end ? '' : P([...a.map((x) => M.I(x, v1)), ...a.reverse().map((x) => M.I(x, v0))], true); }; set('falltone', on(52) ? band(50.5, 63, 0, 1) : ''); set('flank', on(66) ? band(64, end, 0.86, 1, 30) : '');
  // flow stripes
  let fl = ''; for (const v of [0.12, 0.24, 0.36, 0.48, 0.6, 0.72, 0.84, 0.94]) { const a = xs.filter((x) => x > 64 && x < end - (1 - v) * 0.5); fl += P(a.map((x) => M.I(x, v * (1 + 0.015 * Math.sin(x / 3 + v * 30))))); } set('stripes', fl);
  // ogives: one pair of bands per year, bowed by the faster middle
  let og = ''; for (let k = 0; k < 40; k++) { const x0 = 64.5 + k * 2.1, B = Math.min(11, 1 + 0.75 * k), w = 0.95, f = (v, o) => M.I(Math.min(end, x0 + o + B * (1 - v * v) - B * 0.35), v); if (x0 + B > end - 3) break; const vs = range(13, (i) => (i / 12) * 0.93).filter((v) => x0 + B * (1 - v * v) - B * 0.35 > 63.6); if (vs.length > 2) og += P([...vs.map((v) => f(v, 0)), ...[...vs].reverse().map((v) => f(v, w * (1 - 0.5 * v)))], true); } set('ogives', og);
  // icefall: towers and cracks
  let cr = '', se = ''; if (on(52)) for (let i = 0; i < 260; i++) { const x = 49.5 + 13.5 * (0.5 + (rnd(i, 1) - 0.5) * (0.6 + 0.4 * rnd(i, 2))), v = rnd(i, 3) * 0.95, L = 0.03 + 0.05 * rnd(i, 4), w = 0.16 + 0.42 * rnd(i, 5) * Math.sin(Math.PI * clamp((x - 49) / 14.5)), bow = 0.7 * (v * 2), xx = Math.min(x, end - 1), a = M.I(xx, Math.max(0, v - L)), b = M.I(xx - 0.25 - bow * 0.12, Math.min(0.97, v + L)), c = M.I(xx, v); const q = [a, [c[0] + w, c[1], c[2] - w * 0.35], b, [c[0] - w * 0.25, c[1], c[2] + 0.1]]; if (i % 3) cr += P(q, true); else se += P([a, [a[0] + 0.1, a[1], a[2] + 0.85], [b[0] + 0.1, b[1], b[2] + 0.7], b], true); } set('cracks', cr); set('seracs', se);
  // edge crevasses at 45 degrees, transverse ones above the fall, fan at the end
  let ed = ''; for (let i = 0; i < 26; i++) { const x = 65 + i * 1.9 + rnd(i, 7); if (x > end - 7) break; const e = M.edge(x), l = 3.2 + 1.6 * rnd(i, 8), a = M.I(x, 0.985), b = M.I(x - l, Math.max(0, 1 - (l * 1.0) / M.edge(x - l))), n = [(a[0] + b[0]) / 2 + 0.18, (a[1] + b[1]) / 2 + 0.18, (a[2] + b[2]) / 2 - 0.1]; if (e > 6) ed += P([a, n, b, [n[0] - 0.36, n[1] - 0.36, n[2] + 0.2]], true); }
  for (let i = 0; i < 9; i++) { const x = 42 + i * 0.95; if (!on(x + 2)) break; const v0 = 0.05 + 0.3 * rnd(i, 9), v1 = v0 + 0.25 + 0.3 * rnd(i, 10); ed += P([M.I(x, v0), M.I(x + 0.2, (v0 + v1) / 2), M.I(x - 0.2, v1), M.I(x - 0.12, (v0 + v1) / 2)], true); }
  if (end > 30) for (let i = 0; i < 9; i++) { const v = 0.04 + i * 0.1, x = end - 1.2 - 2.4 * v * v; ed += P([M.I(x - 0.2, v * 0.96), M.I(x - 4.4 - rnd(i, 11), v * 0.72)]); } set('edgecracks', ed);
  // bergschrund
  const bs = range(16, (i) => i / 15).map((v) => M.I(7.4 + 1.5 * Math.sin(v * 9) * 0.3 + 1.2 * v, v * 0.94)); set('schrund', P([...bs, ...bs.map(([x, y, z]) => [x + 0.24, y + 0.03, z - 0.2]).reverse()], true));
  // side glacier: comes down its own trough and joins, or ends above
  const reach = mix(-6, 24, sm(-end, -92, -30)), ds = range(30, (i) => 74 - i * 1.6), sideAt = (d) => { const c = TX + (d - wide(TX)) * -0.16, z = bed(c, Y1 - d) + 2.3 * sm(d, wide(TX) + reach - 4, wide(TX) + reach + 4), f = (g) => { let q = 0; while (q < 9 && bed(c + g * q, Y1 - d) < z) q += 0.25; return c + g * q; }; return [f(-1), f(1), z, c]; }, dd = ds.filter((d) => d > wide(TX) + reach && d > M.edge(TX) - 2);
  const sd = dd.map((d) => [d, sideAt(d)]), last = sd[sd.length - 1]; set('sideice', sd.length < 3 ? '' : P([...sd.map(([d, q]) => [q[0], Y1 - d, q[2]]), ...(reach > -4 && last ? [[last[1][3], Y1 - last[0] + 1.6, last[1][2] - 1]] : []), ...[...sd].reverse().map(([d, q]) => [q[1], Y1 - d, q[2]])], true)); set('sidelines', sd.length < 3 ? '' : [0.33, 0.66].map((u) => P(sd.map(([d, q]) => [mix(q[0], q[1], u), Y1 - d, q[2] + 0.02]))).join('') + sd.flatMap(([d, q], i) => range(3, (j) => { const u = 0.12 + 0.62 * rnd(i, 60 + j), w = 0.14 + 0.1 * rnd(i, 66 + j), e = rnd(i, 63 + j) * 1.5; return P([[mix(q[0], q[1], u), Y1 - d + e, q[2] - e * 0.4], [mix(q[0], q[1], u + w / 2), Y1 - d + e + 0.45, q[2] - e * 0.4 - 0.1], [mix(q[0], q[1], u + w), Y1 - d + e, q[2] - e * 0.4]]); })).join(''));
  // medial moraine from the junction down
  const joined = end > 87, mv = (x) => mix(0.93, 0.55, sm(x, 74, 92)), mw = (x) => 0.018 + 0.05 * sm(x, 74, 118); if (joined) { const a = range(24, (i) => mix(75.5, end - 0.8, i / 23)); set('medial', P([...a.map((x) => M.I(x, mv(x) + mw(x))), ...[...a].reverse().map((x) => M.I(x, mv(x) - mw(x)))], true)); const l = []; for (let i = 0; i < 240; i++) { const x = mix(76, end - 0.7, rnd(i, 21)); l.push(M.I(x, mv(x) + (rnd(i, 22) - 0.5) * 2.6 * mw(x))); } set('stones', dots(l)); } else { set('medial', ''); set('stones', ''); }
  // rubble on the last part of the tongue and along the edge
  const rb = []; if (end > 60) for (let i = 0; i < 330; i++) { const x = i % 2 ? end - 9 * rnd(i, 23) ** 1.6 : mix(62, end, rnd(i, 23)), v = i % 2 ? rnd(i, 24) * 0.98 : 0.9 + 0.1 * rnd(i, 24); rb.push(M.I(Math.min(x, end - 0.1), v)); } set('rubble', dots(rb));
  // ---- the cut: ice body, darker with depth, firn, cracks, moulin, water
  const B = (x) => [x, Y1, bedC(x)], at = (x, e) => [x, Y1, bedC(x) + e * M.H(x)], full = xs.filter((x) => M.H(x) > 0.02 || x === end); set('cut', P([...full.map((x) => at(x, 1)), ...[...full].reverse().map(B)], true)); set('cut2', P([...full.map((x) => at(x, 0.62)), ...[...full].reverse().map(B)], true)); set('cut3', P([...full.map((x) => at(x, 0.27)), ...[...full].reverse().map(B)], true));
  let xe = 3; while (xe < end && M.top(xe) > units(M.ela)) xe += 0.2; const fx = range(24, (i) => mix(2.8, xe, i / 23)), fd = (x) => Math.min(M.H(x) * 0.6, 1.35 * Math.sqrt(clamp((xe - x) / 14))); set('firn', P([...fx.map((x) => at(x, 1)), ...[...fx].reverse().map((x) => [x, Y1, M.top(x) - fd(x)])], true)); set('firnlines', [0.33, 0.66, 1].map((u) => P(fx.map((x) => [x, Y1, M.top(x) - fd(x) * u]))).join(''));
  set('paths', M.lines.map((l) => P(l.p.map((q) => [q[0], Y1, q[1]]))).join('')); set('bedline', P(full.map(B)));
  let w = ''; const wedge = (x, dp, wd) => { const h = Math.min(dp, M.H(x) * 0.8); if (h > 0.3) w += P([[x - wd / 2, Y1, M.top(x - wd / 2)], [x + wd / 2, Y1, M.top(x + wd / 2)], [x + wd * 0.1 - 0.12 * dp, Y1, M.top(x) - h]], true); }; if (on(53)) for (let i = 0; i < 15; i++) wedge(49.6 + i * 0.92 + 0.3 * rnd(i, 31), 0.65 + 0.4 * rnd(i, 32), 0.3 + 0.24 * rnd(i, 33)); for (let i = 0; i < 4; i++) if (on(45 + i)) wedge(43 + i * 1.5, 0.75, 0.2); wedge(7.6, 1, 0.45); if (end > 70) for (let i = 0; i < 3; i++) wedge(end - 6 - i * 2.2, 0.7, 0.2); set('wedges', w);
  const mx = Math.min(88, end - 12), has = end > 78, shaft = has ? [[mx, Y1, M.top(mx) + 0.02], [mx + 0.15, Y1, mix(M.top(mx), bedC(mx), 0.3)], [mx + 0.9, Y1, mix(M.top(mx), bedC(mx), 0.36)], [mx + 1.0, Y1, mix(M.top(mx), bedC(mx), 0.72)], [mx + 1.9, Y1, mix(M.top(mx), bedC(mx), 0.78)], [mx + 2.1, Y1, bedC(mx + 2.1) + 0.12]] : []; set('shaft', P(shaft)); set('stream', has ? P([...range(16, (i) => { const x = mx - 11 + (i / 15) * 11; return M.I(x, 0.36 * (1 - i / 15) + 0.02 * Math.sin(i * 0.9) * (1 - i / 15)); })]) + P(shaft) : '');
  set('under', P(xs.filter((x) => x > (has ? mx + 2 : Math.min(end * 0.6, 34)) && x < end).map((x) => [x, Y1, bedC(x) + 0.13]).concat([[end, Y1, bedC(end) + 0.1]])));
  const gx = end - 2.2, g = Math.min(1.15, M.H(gx) * 0.75); set('gate', end > 20 ? P([[end, Y1, bedC(end)], [end - 0.5, Y1, bedC(end - 0.5) + g * 0.75], [gx, Y1, bedC(gx) + g * 0.8], [gx - 1.8, Y1, bedC(gx - 1.8) + g * 0.45], [gx - 4, Y1, bedC(gx - 4) + 0.1], [gx - 4, Y1, bedC(gx - 4)]], true) : '');
  // the stream in front, and the lake behind the sill
  const lv = bedC(100) - 0.15, lake = end < 97.5; if (lake) { const x0 = Math.max(end - 0.4, 74), a = range(26, (i) => mix(x0, 99.2, i / 25)).filter((x) => bedC(x) < lv), rim = a.map((x) => { let d = 0; while (d < 26 && bed(x, Y1 - d) < lv) d += 0.3; return [x, Y1 - d, lv]; }); set('lake', P([...rim, [a[a.length - 1], Y1, lv], [a[0], Y1, lv]], true)); set('lakecut', P([...a.map((x) => [x, Y1, lv]), ...[...a].reverse().map(B)], true)); set('ripples', range(9, (i) => { const k = 2 + Math.floor(rnd(i, 41) * (a.length - 6)), q = rim[k], y = mix(q[1] + 1, Y1 - 0.8, rnd(i, 42)); return q[1] < Y1 - 3 ? P([[q[0], y, lv], [q[0] + 1.6, y, lv]]) : ''; }).join('')); } else { set('lake', ''); set('lakecut', ''); set('ripples', ''); }
  const r0 = lake ? 100 : end; const rv = (x) => 1.7 + 1.5 * Math.sin(x / 4.2) + 0.7 * Math.sin(x / 1.7); const rl = r0 < 74 && !lake ? [] : range(34, (i) => mix(r0, X1, i / 33)).map((x) => { const y = Y1 - Math.max(0.15, rv(x) * sm(x, r0, r0 + 6)); return [x, y, bed(x, y) + 0.03]; }); set('riverbed', P(rl)); set('river', P(rl));
}
