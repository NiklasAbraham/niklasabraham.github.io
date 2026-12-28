// Blast furnace of about 5,000 cubic metres, a wedge taken out towards the reader. What stands still is built here, what moves is in furnace.live.js.
import { heat } from '../../house.mjs';
import { FLOOR, NOZ, SURF, D0, D1, DECK, RING, RZ, THROAT, IN, OUT, DOME, rIn, rOut, ctop, cbot, surf, IRON, SLAG, TRAY, ribbon } from './furnace.live.js';

export const TITLE = 'What one tonne of hot metal takes';
export const LABEL = 'A blast furnace, cut open. Dark layers of coke and light layers of ore sink from the top, glow and melt in a hat-shaped zone, iron and slag trickle down and collect at the bottom, the lighter slag on top. A glowing ring main feeds hot air through nozzles into the coke. Iron and slag run out to the right through two channels.';
export const HINT = 'Move a slider, or point at a part';
export const KEYS = 'Blast furnace, cut open. Arrow keys name the parts one after the other, Escape ends it.';
export const CAPTION = 'A mass balance with rules of thumb: a fuel rate of about 480 kg at 280 kg of slag and 1,200 °C hot blast, changed by experience values for slag, blast temperature and coal injection. The CO₂ is what the furnace’s carbon turns into in the end, wherever it is burnt, without coke ovens, sinter plant and steelmaking. The furnace is drawn to scale for about 5,000 cubic metres, with fewer and thicker layers than in reality and hours pressed into seconds. Real furnaces differ by ten per cent and more.';
export const USES = ['furnace'];
export const VIEW = { width: 820, pad: 12, maxHeight: 748, points: [[-31, -18, -1.8], [-31, 15, -1.8], [24, -18, -1.8], [24, 15, -1.8], [-4.2, 0, 51.6], [-3.4, -3.4, 50.8]], phone: [-13.6, -46.6, 15.4, 10.6] };
export const DEFS = '<clipPath id="furnace-ore"><path data-k="oreclip"></path></clipPath>';
export const CSS = `.stl-one .blast{--anatomy-paper:var(--b2);--anatomy-shade-0:var(--b0);--anatomy-shade-1:var(--b1);--anatomy-shade-2:var(--b2);--anatomy-shade-3:var(--b3);--anatomy-top:var(--bt);--anatomy-hi:var(--be);--anatomy-mid:var(--be);--anatomy-lo:var(--be);--anatomy-faint:var(--be)}
.stl-one .bore{fill:var(--bf);stroke:var(--be)}.stl-one .airflow{fill:none;stroke:#fff;stroke-width:1.2px;stroke-dasharray:7 9;stroke-linecap:round;vector-effect:non-scaling-stroke;opacity:.85}
.stl-one .gasflow{fill:none;stroke:#1c2b48;stroke-width:.9px;stroke-dasharray:4 6;stroke-linecap:round;vector-effect:non-scaling-stroke}
.stl-one .grain{fill:#1c2b48}`;

const f2 = (v) => Math.round(v * 100) / 100, P2 = (pts, z = true) => pts.map(([r, h], i) => (i ? 'L' : 'M') + f2(r) + ' ' + f2(h)).join('') + (z ? 'Z' : ''), D = Math.PI / 180;
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), blend = (p, q, u) => { const a = rgb(p), b = rgb(q); return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * u).toString(16).padStart(2, '0')).join(''); };
const rand = (seed) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

// temperature inside: cold at the top, a long plateau below 1,000 °C, melting in the hat-shaped zone, about 1,500 °C at the bottom
const SHARE = [[120, 0], [300, 0.17], [520, 0.3], [700, 0.42], [850, 0.58], [980, 0.79], [1080, 1]];
const zOf = (r, T) => { const zs = r < THROAT ? surf(r) : SURF, a = ctop(r), b = cbot(r); if (T <= 1080) { let i = 1; while (SHARE[i][0] < T) i++; const [t0, q0] = SHARE[i - 1], [t1, q1] = SHARE[i]; return zs - (q0 + ((q1 - q0) * (T - t0)) / (t1 - t0)) * (zs - a); } return T <= 1380 ? a - ((T - 1080) / 300) * (a - b) : b - ((T - 1380) / 120) * 4; };
function below(T) { const pts = []; let r = 0; for (; r < 8.6; r += 0.5) { const z = zOf(r, T); if (r >= rIn(z)) break; pts.push([r, z]); } let a = r - 0.5, b = r; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; if (m < rIn(zOf(m, T))) a = m; else b = m; } const z = zOf(a, T); pts.push([a, z]); for (const [h, q] of [...IN].reverse()) if (h < z && h >= FLOOR) pts.push([q, h]); return P2([...pts, [0, FLOOR]]); }
const cokeAt = (T) => { const h = heat(T), hot = blend(h.edge, h.fill, 0.12 + 0.2 * Math.max(0, Math.min(1, (T - 1100) / 250))), u = Math.max(0, Math.min(1, (T - 280) / 420)); return blend('#8f99ab', hot, u); };
const LEVELS = []; for (let T = 180; T < 1500; T += T > 1000 ? 45 : 60) LEVELS.push(T);
const cavity = P2([...Array.from({ length: 12 }, (_, i) => [(i / 11) * THROAT, surf((i / 11) * THROAT)]), ...[...IN].reverse().filter(([h]) => h < SURF).map(([h, r]) => [r, h]), [0, FLOOR]]);
const field = (colour) => `<path d='${cavity}' fill="${colour(100)}"/>` + LEVELS.map((T) => `<path d='${below(T)}' fill="${colour(T + 25)}"/>`).join('');

const line = (d, tone = 'lo', x = '') => `<path class="iso-line" data-tone="${tone}" d='${d}'${x}/>`, shape = (d, cls, x = '') => `<path class="ln ${cls}" d='${d}'${x}/>`, named = (n, s) => `<g data-n="${n}">${s}</g>`;
const circle = (x, z, r, cls) => `<circle class="ln ${cls}" cx='${x}' cy='${z}' r='${r}'/>`;
// lumps of coke: jittered cells, five or six corners
function lumps(cell, inside, seed) { const q = rand(seed); let d = ''; for (let z = FLOOR; z < 25; z += cell) for (let r = 0; r < 8.4; r += cell) { const x = r + q() * cell * 0.5 + 0.12, h = z + q() * cell * 0.5 + 0.12, n = 5 + Math.floor(q() * 2), s = cell * (0.3 + 0.13 * q()), t0 = q() * 6; const pts = Array.from({ length: n }, (_, i) => { const t = t0 + (i / n) * Math.PI * 2, k = s * (0.8 + 0.35 * q()); return [x + Math.cos(t) * k, h + Math.sin(t) * k]; }); if (inside(x, h, s)) d += P2(pts); } return d; }
const inCave = (x, h, g = 0) => ((x - 6.1) / (1.35 + g)) ** 2 + ((h - NOZ - 0.1) / (1.12 + g)) ** 2 < 1;
const offset = (mid, w) => { const L = [], R = []; mid.forEach((p, i) => { const a = mid[Math.max(0, i - 1)], c = mid[Math.min(mid.length - 1, i + 1)], l = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1, n = [-(c[1] - a[1]) / l, (c[0] - a[0]) / l]; L.push([p[0] + n[0] * w[i], p[1] + n[1] * w[i]]); R.unshift([p[0] - n[0] * w[i], p[1] - n[1] * w[i]]); }); return P2([...L, ...R]); };
const smooth = (pts) => { let d = `M${pts[0].map(f2).join(' ')}`; for (let i = 0; i < pts.length - 1; i++) { const a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], e = pts[Math.min(pts.length - 1, i + 2)]; d += `C${[b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6, c[0], c[1]].map(f2).join(' ')}`; } return d; };

export function build(b) {
  const { g, w, s, A } = b, F = { o: w([0, 0, 0]), a: [0, 0, 1], u: [1, 0, 0], v: [0, 1, 0] }, a0 = D1 * D, a1 = (360 + D0) * D, pt = (r, deg, z) => [Math.cos(deg * D) * r, Math.sin(deg * D) * r, z];
  b.base({ x0: -31, y0: -18, x1: 24, y1: 15, label: '5,000 m³', labelX: 6.5, ruler: { from: -29.4, to: 0.6, big: 10 } });
  b.turned('foundation', [0, 0, 0], [0, 0, 1], [[0, 12], [1.1, 12], [1.6, 11.5]], { F, tone: 'lo', seams: [[0.55, 12]] });

  // --- vessel: shell, dome, surface of the charge, the two cut faces, all in one item
  const visible = (deg) => g.dot(pt(1, deg, 0), [g.V[0], g.V[1], 0]) > 0, arc = (z, r = rOut(z)) => { const run = [[], []]; for (let d = D1; d <= 360 + D0; d += 2.5) if (visible(d)) run[d < 225 ? 0 : 1].push(pt(r, d, z)); return run.filter((q) => q.length > 1).map((q) => b.poly(q)).join(''); };
  const seams = [3.4, 6.2, 9, 13.2, 19, 22, 25, 28, 31, 34].map((z) => arc(z)).join(''), stubs = []; for (let z = 11.8; z < 33.5; z += 1) for (const d of [112.5, 116.5, 120.5, 124.5, 128.5, 321.5, 325.5, 329.5, 333.5, 337.5]) stubs.push(pt(rOut(z), d, z));
  const wall = (T) => T.map(([z, r]) => [z * s, r * s]);
  let svg = g.turn(F, wall(OUT), a0, a1, 40, { inside: 'cavity' }) + `<g data-n="plate">${b.dots(stubs, 0.75, 'hi')}</g>` + b.line(seams, 'faint');
  svg += g.turn(F, wall([...OUT.slice(-1), ...DOME.slice(1)]), a0, a1, 40, { inside: 'cavity' });
  const rimArc = Array.from({ length: 30 }, (_, i) => pt(THROAT, D1 + (i / 29) * (360 + D0 - D1), SURF)); // charge seen from above, behind the cut
  svg += `<g data-n="layers"><path class="ln t-mid" style="fill:#dfe3ea" d="${b.poly([...rimArc, [0, 0, surf(0)]], true)}"/>${[0.75, 0.5, 0.25].map((u) => b.line(b.poly(Array.from({ length: 24 }, (_, i) => pt(THROAT * u, D1 + (i / 23) * (360 + D0 - D1), surf(THROAT * u)))), 'lo')).join('')}</g><g data-n="chute">${b.slot('chute')}</g>`;
  for (const [i, d] of [D1, D0].entries()) svg += faceOf(b, i, d);
  svg += b.line(b.poly([[0, 0, 1.6], [0, 0, surf(0)]]), 'mid');
  b.emit('vessel', [0, 0, 20], svg, b.rec(A.solid(F, wall([...OUT, ...DOME.slice(1)]), { name: 'furnace.vessel' })), { n: 'shell' });

  // --- top: casing, two hoppers, gas pipes, dust catcher
  b.cyl('casing', 0, 0, 43.2, 44.2, 2.9, { bevel: 0.08, n: 'hopper', seams: [[0.5, 2.9]] });
  for (const q of [-1.72, 1.72]) b.turned('hopper', [q, -q, 44.2], [0, 0, 1], [[0, 0.7], [1.2, 1.55], [3.7, 1.55], [3.7, 1.7], [4, 1.7]], { n: 'hopper', seams: [[2, 1.55], [2.9, 1.55]], inner: '', extra: (Q) => b.line(b.G.circleOf(Q, 4 * s, 1.35 * s, b.P), 'lo') });
  const BALL = [0.4, -6.4, 49], rim = (from, r) => { const d = g.unit(g.sub(from, BALL)), q = Math.sqrt(1.3 * 1.3 - r * r); return g.add(BALL, g.mul(d, q)); };
  for (const d of [225, 315]) { const a = pt(5.3, d, 40.05), c = [a[0], a[1], 45.6]; b.pipe('uptake', [a, c, rim(c, 0.72)], 0.72, { n: 'uptake', free: [true, true], bend: 1.6, max: 40 }); }
  b.emit('ball', BALL, b.k.solidSvg(b.G.sphereOf(w(BALL), 1.3 * s, b.P, { steps: 32 }), { tone: 'mid' }), b.rec(A.ball(w(BALL), 1.3 * s, { name: 'furnace.ball' })), { n: 'uptake' });
  b.pipe('downcomer', [rim([5, -10.6, 46], 0.9), [5, -10.6, 46], [13.6, -14.4, 32], [13.6, -14.4, 25.8]], 0.9, { n: 'uptake', free: [true, false], bend: 3.4, max: 40 });
  b.turned('catcher', [13.6, -14.4, 5], [0, 0, 1], [[0, 0.8], [3.6, 2.9], [14, 2.9], [18.6, 1.15], [20.8, 1.15]], { n: 'catcher', seams: [[5.2, 2.9], [8.2, 2.9], [11.2, 2.9]] });
  for (const [x, y] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) b.box('leg', 13.6 + x * 2.1 - 0.25, -14.4 + y * 2.1 - 0.25, 0, 13.6 + x * 2.1 + 0.25, -14.4 + y * 2.1 + 0.25, 7.4, { r: 0, n: 'catcher', tone: 'lo' });
  b.cyl('dustvalve', 13.6, -14.4, 3.6, 5, 0.5, { n: 'catcher' });
  b.sector('cgal', 13.6, -14.4, 18.6, 18.9, 2.91, 4.1, -50, 140, { n: 'catcher' }); b.railing('crail', Array.from({ length: 11 }, (_, i) => { const p = pt(3.98, -48 + i * 18.6, 0); return [13.6 + p[0], -14.4 + p[1]]; }), 18.9, { step: 1.4, n: 'catcher' });
  b.emit('ladder', [13.6 + 2.2, -14.4 + 2.2, 13], b.line(b.seg([pt(3, 40, 8.6), pt(3, 40, 18.6)], [pt(3, 50, 8.6), pt(3, 50, 18.6)]).replace(/^/, '') && [40, 50].map((d) => { const p = pt(3, d, 0); return b.poly([[13.6 + p[0], -14.4 + p[1], 8.6], [13.6 + p[0], -14.4 + p[1], 18.6]]); }).join(''), 'mid') + b.line(Array.from({ length: 21 }, (_, i) => { const p = pt(3, 40, 0), q = pt(3, 50, 0), z = 8.6 + i * 0.5; return b.poly([[13.6 + p[0], -14.4 + p[1], z], [13.6 + q[0], -14.4 + q[1], z]]); }).join(''), 'lo'), b.rec(A.box(w([13.6 + 2.06, -14.4 + 2.06, 8.6]), w([13.6 + 2.3, -14.4 + 2.3, 18.6]), { name: 'furnace.ladder' })), { n: 'catcher', bias: 2 });

  // --- hot blast: main, ball tee, ring main in two arcs, nozzles outside the cut
  const blast = { cls: 'blast', n: 'ring' }, at = (x) => pt(RING, x, RZ), MX = -15.2;
  b.pipe('main', [[MX, 13.4, RZ], [MX, 0, RZ], [-RING - 1.3, 0, RZ]], 0.95, { ...blast, n: 'main', free: [true, false], max: 40, bend: 1.4, touch: 'furnace.ringmain' }); b.turned('collar', [-RING - 1.3, 0, RZ], [1, 0, 0], [[0, 1.12], [0.5, 1.12]], { ...blast, touch: 'furnace.ringmain' });
  b.turned('flange', [MX, 13.4, RZ], [0, 1, 0], [[0, 1.3], [0.35, 1.3]], { n: 'main', extra: (Q) => { const c = (r) => b.G.circleOf(Q, 0.35 * s, r * s, b.P), bolts = b.dots(Array.from({ length: 12 }, (_, i) => { const t = (i / 12) * Math.PI * 2; return [MX + Math.cos(t) * 1.13, 13.75, RZ + Math.sin(t) * 1.13]; }), 0.55, 'hi'); return `<path class="ln cut" d="${c(0.95)}"/><path class="ln t-mid cut2" d="${c(0.84)}"/><path class="ln bore" d="${c(0.6)}"/>${bolts}${b.line(Array.from({ length: 18 }, (_, i) => { const t = (i / 18) * Math.PI * 2, e = (r) => [MX + Math.cos(t) * r, 13.75, RZ + Math.sin(t) * r]; return b.poly([e(0.6), e(0.84)]); }).join(''), 'mid')}`; } });
  b.pipe('ringmain', Array.from({ length: 58 }, (_, i) => at(D1 + (i / 57) * (360 + D0 - D1))), 0.95, { ...blast, bend: 0.1, max: 16, free: [true, true] });
  for (const d of [126, 145, 305, 324]) b.rod('hanger', pt(9.98, d, 17.25), pt(11.82, d, 14.75), 0.13, { n: 'ring', touch: 'furnace.ringmain', bias: 1 }); // the ring main hangs from the shell
  for (const y of [11.15, 6.6]) b.group('stand', [MX, y, 6.5], () => { for (const q of [-0.9, 0.9]) b.bar('leg', [MX + q * 1.5, y, 0], [MX + q, y, 12.65], 0.36, 0.36); b.bar('beam', [MX - 1.3, y, 12.85], [MX + 1.3, y, 12.85], 0.4, 0.4, { touch: 'furnace.main' }); b.bar('tie', [MX - 0.95, y, 6], [MX + 0.95, y, 6], 0.24, 0.24); }, { n: 'main' });
  for (const d of [120, 131, 318, 329]) nozzle(b, d, pt);
  for (const [i, d] of [D1, D0].entries()) b.emit('feed', pt(11, d, 12), feedOf(b, i, d), [...b.rec(A.tube([pt(7, d, 9.98), pt(9.5, d, 10.08), pt(10.6, d, 10.14), pt(11.45, d, 10.42), pt(12.05, d, 11.2), pt(12.36, d, 12.2), pt(RING, d, 13.1)].map(w), 0.46 * s, { name: 'furnace.feed' }), { owner: 'furnace.feed' }), ...b.rec(A.ball(w(at(d)), 0.95 * s, { name: 'furnace.ringcut' }), { owner: 'furnace.ringmain' }), ...b.rec(A.tube([pt(9.4, d, 10.15), pt(10.8, d, 11.6)].map(w), 0.15 * s, { name: 'furnace.lance' }), { owner: 'furnace.feed' })], { n: 'nozzle', bias: 26 });

  // --- platforms round the shaft
  for (const z of [21, 29]) { for (const [f, t] of [[D1 + 2, 135], [135, 315], [315, 358 + D0]]) b.sector('gallery', 0, 0, z, z + 0.35, rOut(z) + 0.01, rOut(z) + 2.1, f, t, { n: 'walk' }); for (const [f, t] of [[D1 + 3, 135], [135, D1 + 62], [296, 315], [315, 357 + D0]]) b.railing('rail', Array.from({ length: 9 }, (_, i) => { const p = pt(rOut(z) + 1.95, f + (i / 8) * (t - f), 0); return [p[0], p[1]]; }), z + 0.35, { step: 1.5, n: 'walk' }); }

  const args = bridge(b); castHouse(b);
  b.box('tray', TRAY.x0, TRAY.y - 1.3, 0, TRAY.x1, TRAY.y + 1.3, 0.22, { r: 0.15, bevel: 0.05, n: 'heaps', extra: b.line(b.seg(...[-25.5, -22.8, -20.2, -17.8].map((x) => [[x, TRAY.y - 1.3, 0.22], [x, TRAY.y + 1.3, 0.22]])), 'lo') });
  b.emit('heaps', [-21, TRAY.y, 0.9], b.slot('heaps'), b.rec(A.box(w([TRAY.x0 + 0.5, TRAY.y - 1.2, 0.22]), w([-18, TRAY.y + 1.2, 1.2]), { name: 'furnace.heaps' })), { n: 'heaps', bias: 1 });
  b.box('pig', -16.85, TRAY.y - 0.35, 0.22, -16.15, TRAY.y + 0.35, 0.51, { r: 0, tone: 'hi', n: 'heaps' }); // 0.143 m3 of iron
  b.man(15.4, 6.6, DECK); b.man(12.2, 4.4, DECK); b.man(-11.4, 9.8, 0); b.man(2, 13.4, 0);
  return args;
}

// one cut face in (radius, height); i = 0 the left one, 1 the right one with the tap hole
function faceOf(b, i, deg) {
  const { g, w, s } = b, m = g.lay(w([0, 0, 0]), [Math.cos(deg * D) * s, Math.sin(deg * D) * s, 0], [0, 0, s]), T = OUT.filter(([z]) => z > 1.6 && z < 38);
  let o = named('wall', shape(P2([[0, 1.6], [9.3, 1.6], ...T.map(([z, r]) => [r, z]), [6.7, 38], [5.5, 38], ...[...IN].reverse().slice(1).map(([z, r]) => [r, z]), [0, FLOOR]]), 'cut'));
  // bricks: courses with staggered joints, bigger blocks in the hearth and under it
  let c = '', j = ''; const course = (z0, z1, n) => { const mid = (z0 + z1) / 2, a = rIn(mid), e = rOut(mid) - 0.16; c += P2([[rIn(z0), z0], [rOut(z0) - 0.16, z0]], false); for (const u of n % 2 ? [0.36, 0.72] : [0.18, 0.54]) j += P2([[a + (e - a) * u, z0], [a + (e - a) * u, z1]], false); };
  let n = 0; for (let z = FLOOR; z < 11; z += 0.75) course(z, Math.min(11, z + 0.75), n++); for (let z = 11; z < 37.9; z += 0.45) course(z, Math.min(38, z + 0.45), n++);
  for (let k = 0; k < 5; k++) { const z = 1.6 + k * 0.68; if (k) c += P2([[0, z], [9.14, z]], false); for (let r = k % 2 ? 0.75 : 1.5; r < (k === 4 ? 7.4 : 9.1); r += 1.5) j += P2([[r, z], [r, Math.min(FLOOR, z + 0.68)]], false); }
  o += named('wall', line(c, 'lo') + line(j, 'lo'));
  o += named('shell', shape(P2([[9.3, 1.6], ...T.map(([z, r]) => [r, z]), [6.7, 38], [6.54, 38], ...[...T].reverse().map(([z, r]) => [r - 0.16, z]), [9.14, 1.6]]), 'metal') + shape(P2([...DOME.map(([z, r]) => [r, z]), ...[...DOME].reverse().map(([z, r]) => [Math.max(1.7, r - 0.34), z - (z > 41 ? 0.12 : 0)])]), 'metal'));
  let pl = ''; for (let z = 11.95; z < 34; z += 0.9) if (Math.abs(z - NOZ) > 1.2) { const r = rOut(z); pl += P2([[r + 0.2, z - 0.09], [r - 0.62, z - 0.09], [r - 0.62, z + 0.09], [r + 0.2, z + 0.09]]); } o += named('plate', shape(pl, 'metal'));
  // the charge: coke everywhere, ore through a clip that moves
  const softClip = P2([...Array.from({ length: 16 }, (_, k) => [k * 0.55, ctop(k * 0.55)]), ...Array.from({ length: 16 }, (_, k) => [8.25 - k * 0.55, cbot(8.25 - k * 0.55)])].map(([r, z]) => [Math.min(r, rIn(z)), z]));
  const under = P2([...Array.from({ length: 16 }, (_, k) => { const r = k * 0.55, z = cbot(r); return [Math.min(r, rIn(z)), z]; }), [8.5, 15], [7.5, 10.9], [7.5, FLOOR], [0, FLOOR]]);
  o += named('layers', field(cokeAt) + `<g clip-path="url(#furnace-ore)">${field((t) => heat(t).fill)}</g>` + b.slot(i ? 'oreline' : 'oreline2', 'path', ' class="ln" style="fill:none;stroke-opacity:.42"'));
  o += `<path data-n="soft" d='${softClip}' fill="#fff" fill-opacity="0"/><path data-n="drip" d='${under}' fill="#fff" fill-opacity="0"/>`;
  const e = heat(1080), e2 = heat(1200); o += `<g data-n="drip"><path class="hl" d='${lumps(0.62, (x, h, q) => h < cbot(x) - 0.45 && h > 8.6 && x < rIn(h) - q && !inCave(x, h, q), 7)}' style="fill:${heat(1320).fill};fill-opacity:.28;stroke:${e.edge};stroke-opacity:.62"/>${b.slot('drops', 'path', ` class="hl" style="fill:none;stroke:${heat(1650).core};stroke-width:1.5px"`)}</g>`;
  // hearth
  o += `<g data-n="iron">${b.slot('ironfill', 'path', ` class="hl" style="fill:${heat(1500).fill};stroke:${heat(1500).edge}"`)}</g><g data-n="slag">${b.slot('slagfill', 'path', ` class="hl" style="fill:${heat(1600).core};stroke:${heat(1500).edge}"`)}${b.slot('bubbles', 'path', ` class="hl" style="fill:none;stroke:${heat(1500).edge};stroke-opacity:.7"`)}</g><path data-n="drip" class="hl" d='${lumps(0.78, (x, h, q) => h < 8.4 && h > FLOOR + 0.25 && x < 6.1 - (h - FLOOR) * 0.25, 23)}' style="fill:${e2.fill};fill-opacity:.4;stroke:${e.edge};stroke-opacity:.5"/>`;
  // cave and gas
  const hot = heat(1650); o += `<g data-n="cave">${b.slot('glow', 'path', ` style="fill:${heat(1500).core};fill-opacity:.85"`)}${b.slot('cave', 'path', ` class="hl" style="fill:${hot.core};stroke:${hot.edge}"`)}${b.slot('whirl', 'path', ` class="hl" style="fill:${heat(1300).fill};stroke:${heat(1300).edge}"`)}</g>`;
  const ways = [[[5.6, 11], [5, 13.5], [4.3, 16.6], [5, 19.2], [6.2, 20.4], [6.3, 24], [5, 30], [4.5, 34.6]], [[5, 10.7], [3, 13], [1.7, 17.5], [1.3, 21.4], [2.3, 23.4], [3.4, 24.4], [3.2, 29], [2.7, 34.1]], [[6.3, 11.2], [6.7, 13.4], [6.9, 15.2], [7.7, 17], [7.5, 21], [6.1, 28], [5, 35]]];
  o += b.slot('gas', 'path', ` class="gasflow" d="${ways.map(smooth).join('')}" pointer-events="none"`);
  if (i) o += named('tap', shape(P2([[7.5, 5.35], [9.3, 5.9], [9.3, 7], [7.5, 6.45]]), 'cut2') + shape(P2([[7.5, 5.7], [9.34, 6.28], [9.34, 6.66], [7.5, 6.08]]), '', ` style="fill:${heat(1500).fill};stroke:${heat(1500).edge}"`) + line(P2([[7.95, 5.49], [7.95, 5.84]], false) + P2([[8.6, 5.69], [8.6, 6.05]], false) + P2([[7.95, 6.22], [7.95, 6.59]], false) + P2([[8.6, 6.43], [8.6, 6.79]], false), 'mid'));
  return `<g transform="${m}">${o}${i ? '' : `<path d='${P2([[0, 1.6], ...T.map(([z, r]) => [r, z]), [9.3, 1.6], [9.3, 11.2], [9.9, 15.2], [9.9, 17.2], [6.7, 35.2], [6.7, 38], [5.5, 38], [5.5, SURF], [0, surf(0)]].filter((p, q) => q === 0 || q > T.length))}' fill="#04204b" fill-opacity=".055" pointer-events="none"/>`}</g>`;
}

// nozzle, blowpipe, bend and ring main where the cut goes through them
function feedOf(b, i, deg) {
  const { g, w, s } = b, m = g.lay(w([0, 0, 0]), [Math.cos(deg * D) * s, Math.sin(deg * D) * s, 0], [0, 0, s]);
  const mid = [[12.4, 13.2], [12.36, 12.2], [12.05, 11.2], [11.45, 10.42], [10.6, 10.14], [9.5, 10.08]], out = offset(mid, [0.46, 0.46, 0.46, 0.46, 0.44, 0.42]), bore = offset([...mid, [8.2, 10.03], [6.98, 9.98]], [0.25, 0.25, 0.25, 0.25, 0.24, 0.23, 0.2, 0.15]);
  let o = shape(P2([[9.42, 10.98], [8.2, 10.66], [8.2, 10.4], [9.42, 10.62]]), 'metal') + shape(P2([[9.42, 9.18], [8.2, 9.46], [8.2, 9.7], [9.42, 9.54]]), 'metal'); // cooler round the nozzle
  o += shape(P2([[9.5, 10.62], [6.98, 10.32], [6.86, 9.98], [6.98, 9.64], [9.5, 9.54]]), 'metal') + line(P2([[9.42, 10.46], [7.12, 10.22]], false) + P2([[9.42, 9.7], [7.12, 9.74]], false), 'mid', ' data-free=""');
  o += shape(out, 'cut') + line([[12.86, 12.2, 11.9, 12.2]].map(([a, z, c]) => P2([[a, z], [c, z]], false)).join('') + P2([[10.6, 10.58], [10.6, 9.7]], false), 'mid');
  o += shape(P2([[11.52, 10.62], [12.5, 10.42], [12.5, 10.12], [11.4, 10.2]]), 'cut') + shape(P2([[12.5, 10.55], [12.66, 10.55], [12.66, 9.99], [12.5, 9.99]]), 'metal') + `<path class="ln bore" d='${P2([[11.42, 10.5], [12.5, 10.33], [12.5, 10.21], [11.4, 10.3]])}'/>`;
  o += `<path class="ln bore" d='${bore}'/>`;
  o += circle(RING, RZ, 0.95, 'metal') + circle(RING, RZ, 0.84, 'cut') + `<circle class="ln bore" cx='${RING}' cy='${RZ}' r='0.58'/>` + line(Array.from({ length: 16 }, (_, k) => { const t = (k / 16) * Math.PI * 2; return P2([[RING + Math.cos(t) * 0.58, RZ + Math.sin(t) * 0.58], [RING + Math.cos(t) * 0.84, RZ + Math.sin(t) * 0.84]], false); }).join(''), 'mid') + `<path class="bore" style="stroke:none" d='${P2([[12.17, 13.6], [12.63, 13.6], [12.64, 13], [12.16, 13]])}'/>`;
  o += b.slot(i ? 'air' : 'air2', 'path', ` class="airflow" d="${smooth([[12.4, 13.5], [12.36, 12.2], [12.05, 11.2], [11.45, 10.42], [10.6, 10.14], [9.5, 10.08], [7, 9.98]])}"`);
  o += shape(P2([[10.62, 11.5], [9.36, 10.19], [9.46, 10.1], [10.72, 11.41]]), 'metal') + shape(P2([[10.5, 11.62], [10.86, 11.3], [11.1, 11.56], [10.74, 11.88]]), 'cut2'); // lance and its valve
  o += b.slot(i ? 'coal' : 'coal2', 'path', ' class="grain"');
  return `<g transform="${m}">${o}</g>`;
}

function nozzle(b, d, pt) {
  const { w, s, A } = b, p = pt(RING, d, RZ - 0.96), q = pt(12, d, 10.9), r = pt(11.2, d, 10.2), e = pt(9.42, d, 10.05);
  b.group('nozzle', pt(11.4, d, 11.4), () => { b.rod('drop', p, q, 0.44, { c: 'blast', touch: 'furnace.ringmain' }); b.rod('bend', q, r, 0.46, { c: 'blast' }); b.rod('blow', r, e, 0.42, { c: 'blast' }); for (const [c, k] of [[q, 0.52], [r, 0.52]]) b.emit('joint', c, b.k.solidSvg(b.G.sphereOf(w(c), k * s, b.P, { steps: 20 }), { tone: 'mid', className: 'blast' }), b.rec(A.ball(w(c), k * s))); b.rod('eye', pt(11.6, d, 10.3), pt(12.4, d, 10.38), 0.17); b.rod('cap', pt(12.4, d, 10.38), pt(12.56, d, 10.4), 0.29, { tone: 'hi' }); }, { n: 'nozzle', bias: 0.5 });
}

function bridge(b) {
  const { g, w, s, A } = b, foot = [-28, 0, 0.9], head = [-4.5, 0, 47.1], u = g.unit(g.sub(head, foot)), up = g.cross([0, 1, 0], u).map((v) => -v), len = Math.hypot(...g.sub(head, foot)), on = (d, y, h) => g.add(g.add(foot, g.mul(u, d)), g.add([0, y, 0], g.mul(up, h)));
  // only two of its faces can be seen: the side with the lattice and the underside with its cross beams; the skips run on the far one
  const n = 28, web = (i0, i1) => { let z = '', q = ''; for (let i = i0; i < i1; i++) { const a = (i / n) * len, c = ((i + 1) / n) * len; z += b.poly([on(a, 1.75, i % 2 ? 0.62 : -0.62), on(c, 1.75, i % 2 ? -0.62 : 0.62)]) + (i > i0 ? b.poly([on(a, 1.75, -0.62), on(a, 1.75, 0.62)]) + b.poly([on(a, 1.75, -0.9), on(a, -1.75, -0.9)]) : ''); q += b.poly([on(a, 1.35, -0.9), on(c, -1.35, -0.9)]); } const e = [(i0 / n) * len, (i1 / n) * len]; return b.line(z, 'lo') + b.line(b.seg(...[-0.62, 0.62].map((h) => [on(e[0], 1.75, h), on(e[1], 1.75, h)]), ...[-1.75, -1.35, 1.35, 1.75].map((y) => [on(e[0], y, -0.9), on(e[1], y, -0.9)]), ...e.flatMap((d) => [[on(d, -1.75, -0.9), on(d, 1.75, -0.9)], [on(d, 1.75, -0.9), on(d, 1.75, 0.9)]])), 'lo') + b.line(q, 'faint'); };
  for (let k = 0; k < 4; k++) b.bar('bridge', on((k / 4) * len, 0, 0), on(((k + 1) / 4) * len, 0, 0), 3.5, 1.8, { n: 'bridge', extra: web((k * n) / 4, ((k + 1) * n) / 4) });
  for (const f of [0.2, 0.41]) { const p = on(f * len, 0, -0.95); b.group('trestle', [p[0], 0, p[2] / 2], () => { for (const y of [-1.6, 1.6]) b.bar('leg', [p[0], y * 1.7, 0], [p[0], y, p[2] - 0.37], 0.5, 0.5); for (const q of [0.35, 0.68]) { const y = 1.6 * (1.7 - 0.7 * q) - 0.26; b.bar('tie', [p[0], -y, p[2] * q], [p[0], y, p[2] * q], 0.3, 0.3); } }, { n: 'bridge' }); }
  for (const k of [0, 1]) b.live(`skip${k}`, on(len * 0.5, k ? 0.82 : -0.82, 1.9), Array.from({ length: 9 }, (_, i) => A.tube([w(on(2 + (i / 8) * (len - 6.4), k ? 0.82 : -0.82, 1.6)), w(on(4.4 + (i / 8) * (len - 6.4), k ? 0.82 : -0.82, 1.6))], 0.7 * s)), { n: 'skip', bias: 2 });
  b.group('sheave', [-4.4, 0, 49], () => { for (const y of [-1.75, 1.75]) b.bar('mast', [-4.7, y, 47.2], [-4, y, 49.3], 0.35, 0.35); b.turned('wheel', [-4, -1.57, 49.2], [0, 1, 0], [[0, 0.22], [0.17, 0.22], [0.17, 0.95], [0.47, 0.95], [0.47, 0.8], [2.67, 0.8], [2.67, 0.95], [2.97, 0.95], [2.97, 0.22], [3.14, 0.22]], {}); }, { n: 'bridge' });
  b.group('pit', [-28, 0, 1], () => { b.box('back', -30.2, -2.6, 0, -29.6, 2.6, 2.6, { r: 0 }); b.box('side', -29.6, -2.6, 0, -25.6, -2.1, 2.6, { r: 0 }); }, { n: 'bridge' }); b.box('pitfront', -29.6, 2.1, 0, -25.6, 2.6, 1.5, { r: 0, n: 'bridge' });
  return { foot, u, up, len };
}

function castHouse(b) {
  const { w, s, A } = b, z = DECK, X0 = 9.95, X1 = 18.7, Y0 = -11.5, Y1 = 9.5;
  for (const [x, y] of [[X1 - 0.6, Y0 + 0.6], [X1 - 0.6, -1], [X1 - 0.6, Y1 - 0.6], [X0 + 0.7, Y1 - 0.6]]) b.box('col', x - 0.4, y - 0.4, 0, x + 0.4, y + 0.4, z - 0.7, { r: 0, tone: 'lo', n: 'deck' });
  const slab = []; for (let y = Y0 + 3; y < Y1 - 1; y += 3) slab.push([[X0, y, z], [X1, y, z]]);
  const chan = (pts, a, c) => `<path class="iso-shade" data-shade="2" d="${ribbon(b, pts, a, z + 0.01)}"/><path class="iso-line" data-tone="mid" d="${ribbon(b, pts, a, z + 0.01)}"/><path class="ln t-mid void" d="${ribbon(b, pts, c, z + 0.01)}"/>`;
  b.box('deck', X0, Y0, z - 0.7, X1, Y1, z, { r: 0, bevel: 0.06, n: 'deck', extra: b.line(b.seg(...slab), 'faint') + `<g data-n="slagrun">${chan(SLAG, 1.05, 0.74)}${b.slot('slagflow')}</g><g data-n="runner">${chan(IRON, 0.95, 0.62)}${b.slot('ironrun')}</g>` });
  b.railing('rail', [[X0 + 0.2, Y1 - 0.15], [X1 - 0.15, Y1 - 0.15], [X1 - 0.15, 5.4]], z, { step: 1.4, n: 'deck' }); b.railing('rail', [[X1 - 0.15, 2.6], [X1 - 0.15, -8.2]], z, { step: 1.4, n: 'deck' });
  b.bar('skimmer', [13.7, -6.2, z + 0.5], [14.45, -4.05, z + 0.5], 0.55, 1, { n: 'skimmer', tone: 'hi', bias: 1 });
  b.emit('jet', [10.4, -3.8, 6.2], b.slot('jet', 'path', ' class="hl"'), b.rec(A.tube([w([8.75, -3.2, 6.5]), w([10.5, -3.8, 6])], 0.18 * s, { name: 'furnace.jet' })), { n: 'tap', bias: 5 });
  b.group('gun', [13, 1, z + 1], () => { b.cyl('foot', 13.6, 1.9, z, z + 0.4, 0.85, { tone: 'lo' }); b.cyl('post', 13.6, 1.9, z + 0.4, z + 1.7, 0.5); b.bar('arm', [13.6, 1.9, z + 1.95], [12.1, -0.95, z + 1.95], 0.5, 0.5); b.rod('barrel', [13, -1.3, z + 1.45], [11, -0.5, z + 1.15], 0.36, { seams: [[0.6, 0.36], [1.2, 0.36]] }); b.rod('snout', [11, -0.5, z + 1.15], [10.45, -0.28, z + 1.07], 0.2); b.rod('ram', [13.9, -1.65, z + 1.58], [13, -1.3, z + 1.45], 0.24); }, { n: 'gun', bias: 1.5 });
  // track with the torpedo wagon and the slag pot
  b.group('track', [20.2, -2, 0], () => { for (let y = -17; y < 12; y += 0.9) b.box('sleeper', 19, y, 0, 21.4, y + 0.34, 0.14, { r: 0, tone: 'lo' }); for (const x of [19.4, 20.86]) b.box('rail', x, -17.2, 0.14, x + 0.14, 12.2, 0.34, { r: 0 }); b.box('stop', 19.1, 12.2, 0, 21.3, 12.7, 1.1, { r: 0, bevel: 0.05 }); }, { bias: -60, n: 'wagon', sort: false });
  const bogie = (y, n) => b.group('bogie', [20.2, y, 0.9], () => { b.box('frame', 19.55, y - 1.3, 0.75, 20.82, y + 1.3, 1.15, { r: 0.1 }); for (const q of [-0.85, 0, 0.85]) for (const x of [19.35, 20.82]) b.turned('wheel', [x, y + q, 0.72], [1, 0, 0], [[0, 0.38], [0.2, 0.38]], { tone: 'hi' }); }, { n });
  bogie(-0.1, 'wagon'); bogie(8.1, 'wagon'); bogie(SLAG[2][1], 'pot');
  b.turned('torpedo', [20.2, -1.2, 2.45], [0, 1, 0], [[0, 0.5], [0.5, 0.62], [3, 1.42], [7.4, 1.42], [9.9, 0.62], [10.4, 0.5]], { n: 'wagon', tone: 'hi', seams: [[3.9, 1.42], [6.5, 1.42]], bias: 1 });
  for (const y of [-0.75, 8.7]) b.box('cradle', 19.7, y - 0.22, 1.15, 20.7, y + 0.22, 1.75, { r: 0, n: 'wagon' });
  b.cyl('mouth', 20.2, 4, 3.86, 4.09, 0.72, { n: 'wagon', bias: 3, extra: (Q) => `<path class="ln" d="${b.G.circleOf(Q, 0.25 * s, 0.56 * s, b.P)}" style="fill:${heat(1450).fill};stroke:${heat(1450).edge}"/>` });
  b.emit('ironfall', [20, 4, 4.8], b.slot('ironfall', 'path', ' class="hl"'), b.rec(A.box(w([19.6, 3.6, 4.1]), w([20.2, 4.4, 5.5]), { name: 'furnace.ironfall' })), { n: 'iron', bias: 9 });
  b.turned('slagpot', [20.2, SLAG[2][1], 1.15], [0, 0, 1], [[0, 0.6], [0.5, 0.95], [2, 1.5], [2, 1.62], [2.2, 1.62]], { n: 'pot', tone: 'hi', seams: [[1.2, 1.2]], bias: 1, extra: (Q) => `<path class="ln" d="${b.G.circleOf(Q, 2.2 * s, 1.36 * s, b.P)}" style="fill:${heat(1500).core};stroke:${heat(1450).edge}"/>` });
  b.emit('slagfall', [20, SLAG[2][1], 4.4], b.slot('slagfall', 'path', ' class="hl"'), b.rec(A.box(w([19.6, SLAG[2][1] - 0.4, 3.35]), w([20.2, SLAG[2][1] + 0.4, 5.5]), { name: 'furnace.slagfall' })), { n: 'slag', bias: 9 });
}
