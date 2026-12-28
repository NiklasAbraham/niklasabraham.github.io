// The hydrogen route as one schematic: electrolysis, shaft, arc furnace on one plate. What stands still is built here, what moves is in hydrogen.live.js.
// The arc furnace is the one of arc.mjs, drawn once with its own live code in the moment when everything is liquid.
import { tubePieces, tubeSvg } from '/home/niklas/.claude/skills/anatomy/kit/tube.mjs';
import { heat, heatTones } from '../../house.mjs';
import { bound } from '../geo.mjs';
import * as ARC from './arc.live.js';
import { cutface, roofcut, CSS as ARC_CSS } from './arc.mjs';
import { SH, IN, GASIN, SURF, STACK, SCR, EAF, LIFT, BELT, rIn } from './hydrogen.live.js';

export const TITLE = 'The hydrogen route';
export const LABEL = 'Three machines on one plate, joined by pipes. In front a stack of cells splits water into hydrogen and oxygen. In the middle a tall shaft, cut open, in which pellets of ore sink while hot hydrogen rises between them. On the right an electric arc furnace, cut open, melts the iron that comes out at the bottom of the shaft. On the left a tall scrubber takes the water out of the used gas.';
export const HINT = 'Choose a stream, or point at a part';
export const KEYS = 'The hydrogen route. Arrow keys name the parts one after the other, Escape ends it.';
export const CAPTION = 'Electricity splits water, hydrogen takes the oxygen out of the ore in the shaft, and an arc furnace melts the iron. Unused hydrogen is washed and goes round again. This is a schematic, squeezed together: the electrolysis may stand hundreds of kilometres away, and it would have to be far larger than shown. The sizes are chosen by eye, pellets and cells are drawn much too large. The amounts come from a process model of 2018 for a charge without scrap. They leave out lost hydrogen, the making of the pellets and everything after the furnace. The water is worked out from the hydrogen.';
export const USES = [];
export const VIEW = { width: 820, pad: 10, maxHeight: 780, points: [[-10.4, -10.4, -1.4], [-10.4, 9.6, -1.4], [14.9, -10.4, -1.4], [14.9, 9.6, -1.4], [LIFT[0], LIFT[1], 20.9]], phone: [-8.6, -22.6, 7.4, 4.6] };
export const DEFS = '';
export const CSS = ARC_CSS + `
.stl-one button:has(.sw[data-on="1"]){border-color:#04204b;background:#eef2f8;box-shadow:inset 0 0 0 1px #04204b}
.stl-one .flow{fill:none;stroke-linecap:round;stroke-linejoin:round}
.stl-one .f-h2{stroke:#04204b;stroke-width:1.5px;stroke-dasharray:5 6}.stl-one .f-water{stroke:#5f6d88;stroke-width:2.3px;stroke-dasharray:.1 5.4}.stl-one .f-oxy{stroke:#8d97a9;stroke-width:1.5px;stroke-dasharray:1.5 5}
.stl-one .g-h2{fill:none;stroke:#04204b}.stl-one .halo path{stroke:#fff;stroke-width:4px!important;stroke-opacity:.85;stroke-linecap:round;vector-effect:non-scaling-stroke}.stl-one .halo{fill:none}
.stl-one .g-h2 path{stroke-width:1.4px;stroke-linecap:round;vector-effect:non-scaling-stroke}.stl-one .b-h2{fill:#04204b}
.stl-one .g-water{fill:#fff;stroke:#5f6d88}.stl-one .g-water path{stroke-width:1px;stroke-linecap:round;vector-effect:non-scaling-stroke}.stl-one .b-oxy{fill:#fff;stroke:#7d889d}.stl-one .b-oxy path{stroke-width:.8px;vector-effect:non-scaling-stroke}
.stl-one svg .q{transition:opacity .35s}
.stl-one svg[data-follow=h2] .no-h2,.stl-one svg[data-follow=water] .no-water,.stl-one svg[data-follow=iron] .no-iron{--anatomy-hi:#c3cad6;--anatomy-mid:#d2d8e2;--anatomy-lo:#e0e4eb;--anatomy-faint:#eceff4;--anatomy-shade-0:#eef1f5;--anatomy-shade-1:#f1f3f7;--anatomy-shade-2:#f6f7fa;--anatomy-shade-3:#fafbfc}
.stl-one svg[data-follow=h2] .q.no-h2,.stl-one svg[data-follow=water] .q.no-water,.stl-one svg[data-follow=iron] .q.no-iron{opacity:.16}
.stl-one svg[data-follow=h2] .no-h2 :is(.cutface,.cavline),.stl-one svg[data-follow=water] .no-water :is(.cutface,.cavline){stroke:#c3cad6}
.stl-one svg[data-follow=h2] .f-h2,.stl-one svg[data-follow=h2] .g-h2 path{stroke-width:2.3px}.stl-one svg[data-follow=water] .f-water{stroke-width:3.2px}.stl-one svg[data-follow=water] .g-water{fill:#dfe6f0;stroke:#04204b}.stl-one svg[data-follow=water] .g-water path{stroke-width:1.4px}
@media (max-width:620px){.stl-one[data-machine=hydrogen] .si-ctrl{gap:.4rem}.stl-one[data-machine=hydrogen] .si-ctrl button{padding-left:.6rem;padding-right:.6rem}}
@media (prefers-reduced-motion:reduce){.stl-one svg .q{transition:none}}`;

const f2 = (v) => Math.round(v * 100) / 100, P2 = (pts, z = true) => pts.map(([a, h], i) => (i ? 'L' : 'M') + f2(a) + ' ' + f2(h)).join('') + (z ? 'Z' : ''), rect = (a, z0, b, z1) => P2([[a, z0], [b, z0], [b, z1], [a, z1]]);
const shape = (d, cls = 'cut', x = '') => `<path class="ln ${cls}" d='${d}'${x}/>`, line = (d, t = 'lo') => `<path class="iso-line" data-tone="${t}" data-free="" d='${d}'/>`, named = (n, s) => `<g data-n="${n}">${s}</g>`;
const no = (...l) => l.map((x) => `no-${x}`).join(' '), ringPts = (x, y, z, r, a, c, n = 24) => Array.from({ length: n + 1 }, (_, i) => { const u = ((a + ((c - a) * i) / n) * Math.PI) / 180; return [x + Math.cos(u) * r, y + Math.sin(u) * r, z]; });

export function build(b) {
  const { g, w, s, A, G, P, R } = b, flows = [], PI = Math.PI, XZ = (y) => b.planXZ(y);
  b.base({ x0: -10.4, y0: -10.4, x1: 14.9, y1: 9.6, t: 0.6, foot: 0.45, label: 'SCHEMATIC', labelX: 8.4, ruler: { from: -9.9, to: 0.1, big: 5 } });

  const half = (x, y, r, z0, z1, name) => { const p = w([x, y, 0]); return A.extruded(Array.from({ length: 17 }, (_, i) => { const u = PI + (i / 16) * PI; return [p[0] + Math.cos(u) * r * s, p[1] + Math.sin(u) * r * s]; }), z0 * s, (z1 - z0) * s, { name: `hydrogen.${name}` }); };
  // a pipe with its stream drawn on it; every piece keeps the phase, so the dashes run through
  function stream(name, pts, r, kinds, o = {}) {
    const route = G.fillet(pts.map(w), (o.bend ?? r * 3) * s, 9, { P, tube: r * s }); R.route(`hydrogen.${name}`, route, r * s, { piece: 'hydrogen', free: o.free || [false, false], ...(o.touch ? { touch: [o.touch].flat() } : {}) }); let len = 0;
    tubePieces(route, r * s, P, { maxLength: o.max || 60 }).forEach((t, i) => {
      const scr = t.points.map(g.S), l = scr.reduce((a, p, j) => a + (j ? Math.hypot(p[0] - scr[j - 1][0], p[1] - scr[j - 1][1]) : 0), 0); let extra = '';
      for (const [n, kind] of kinds.entries()) { const off = kinds.length > 1 ? (n - 0.5) * 3.6 : 0, moved = scr.map((p, j) => { const a = scr[Math.max(0, j - 1)], c = scr[Math.min(scr.length - 1, j + 1)], q = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1; return [p[0] - ((c[1] - a[1]) / q) * off, p[1] + ((c[0] - a[0]) / q) * off]; }); extra += `<path data-k="f${flows.length}" class="flow q f-${kind} ${kind === 'oxy' ? no('h2', 'water', 'iron') : no(...['h2', 'water', 'iron'].filter((x) => x !== kind))}" d="${g.path(moved)}"></path>`; flows.push([Math.round(len * 10) / 10, kind === 'water' ? 11 : 16]); }
      len += l; b.emit(name, [0, 1, 2].map((j) => t.mid[j] / s), tubeSvg(t, { tone: 'mid' }) + extra, [A.tube(t.points, t.radii)], { n: o.n, cls: o.cls, route: `hydrogen.${name}`, chunk: i });
    });
  }

  // ---------------- electrolysis: a stack of cells between two heavy plates
  const K = STACK, cw = (K.x1 - K.x0) / K.n, cl = { n: 'cells', cls: no('iron') };
  for (const y of [6.7, 7.6]) b.box('skid', -2.2, y, 0, 5.7, y + 0.25, 0.3, { r: 0, tone: 'lo', ...cl });
  b.box('endplate', -2.02, 6.25, 0.3, K.x0, 8.2, 3.5, { r: 0, bevel: 0.04, tone: 'hi', ...cl }); b.box('endplate', K.x1, 6.25, 0.3, 5.52, 8.2, 3.5, { r: 0, bevel: 0.04, tone: 'hi', ...cl, extra: b.dots([[5.52, 6.5, 0.6], [5.52, 7.95, 0.6], [5.52, 6.5, 3.3], [5.52, 7.95, 3.3], [5.52, 7.2, 0.6], [5.52, 7.2, 3.3]], 0.9, 'hi') });
  let cells = shape(rect(K.x0, K.z0, K.x1, K.z1), 'cut'); for (let i = 0; i < K.n; i++) { const x = K.x0 + i * cw; cells += shape(rect(x + 0.05, K.z0 + 0.18, x + cw - 0.05, K.z1 - 0.18), '', ' style="fill:#dfe6f0"') + shape(rect(x + cw / 2 - 0.02, K.z0 + 0.18, x + cw / 2 + 0.02, K.z1 - 0.18), 't-mid', ' style="fill:#fff"') + shape(rect(x + 0.06, K.z0 + 0.3, x + 0.12, K.z1 - 0.3), 't-mid', ' style="fill:#7f8aa0"') + shape(rect(x + cw - 0.12, K.z0 + 0.3, x + cw - 0.06, K.z1 - 0.3), 't-mid', ' style="fill:#7f8aa0"'); }
  const topSeams = b.line(Array.from({ length: K.n - 1 }, (_, i) => b.poly([[K.x0 + (i + 1) * cw, K.y0, K.z1], [K.x0 + (i + 1) * cw, K.y1, K.z1]])).join(''), 'lo');
  b.box('stack', K.x0, K.y0, K.z0, K.x1, K.y1, K.z1, { r: 0, tone: 'hi', ...cl, extra: topSeams + `<g transform="${XZ(K.y1)}">${cells}<g class="q b-h2 no-water no-iron" data-k="bubh2"></g><g class="q b-oxy no-h2 no-water no-iron" data-k="bubo2"></g></g>` });
  for (const [y, z] of [[8.1, 3.42], [8.1, 0.42]]) b.rod('tierod', [K.x0, y, z], [K.x1, y, z], 0.05, { tone: 'mid', ...cl, bias: 4 });
  // collecting pipes on top: hydrogen behind, oxygen in front
  for (let i = 0; i < K.n; i++) { const x = K.x0 + (i + 0.3) * cw; b.cyl('neck', x, 6.85, K.z1, 3.63, 0.08, { tone: 'lo', ...cl }); b.cyl('neck', x + 0.25, 7.65, K.z1, 3.66, 0.07, { tone: 'lo', ...cl }); }
  stream('fresh', [[5, 6.85, 3.86], [-3.2, 6.85, 3.86], [-3.2, 6.85, 0.6], [-3.2, 1.9, 0.6], [-4.4, 1.9, 0.6]], 0.23, ['h2'], { n: 'fresh', cls: no('water', 'iron'), bend: 0.9, free: [false, false], touch: ['hydrogen.neck'] });
  b.turned('cap', [5, 6.85, 3.86], [1, 0, 0], [[0, 0.29], [0.08, 0.29]], { tone: 'mid', n: 'fresh', cls: no('water', 'iron') }); b.turned('cap', [-1.56, 7.65, 3.86], [1, 0, 0], [[0, 0.25], [0.08, 0.25]], { tone: 'mid', n: 'oxygen', cls: no('h2', 'water', 'iron') });
  b.box('saddle', -3.45, 3.6, 0, -2.95, 3.8, 0.37, { r: 0, tone: 'lo', n: 'fresh', cls: no('water', 'iron'), touch: 'hydrogen.fresh' });
  stream('oxygen', [[-1.48, 7.65, 3.86], [6.1, 7.65, 3.86], [6.1, 7.65, 6.2]], 0.2, ['oxy'], { n: 'oxygen', cls: no('h2', 'water', 'iron'), free: [false, true], touch: ['hydrogen.neck'] });
  b.emit('o2out', [6.1, 7.65, 7.2], `<g class="q b-oxy no-h2 no-water no-iron" data-k="o2out"></g>`, [A.box(w([5.8, 7.6, 6.25]), w([6.4, 7.7, 8.2]), { name: 'hydrogen.o2out' })], { n: 'oxygen', bias: 3 });
  // power supply
  b.group('power', [7.6, 7.2, 1.4], () => { b.box('foot', 6.8, 6.4, 0, 8.6, 8, 0.2, { r: 0, tone: 'lo' }); b.box('cabinet', 6.9, 6.5, 0.2, 8.5, 7.9, 2.7, { r: 0, bevel: 0.05, tone: 'hi', extra: b.line(b.seg([[7.43, 7.9, 0.25], [7.43, 7.9, 2.65]], [[7.96, 7.9, 0.25], [7.96, 7.9, 2.65]]) + [1.9, 2.05, 2.2, 2.35].map((z) => b.poly([[6.95, 7.9, z], [8.5, 7.9, z]])).join(''), 'lo') + b.dots([[7.36, 7.9, 1.3], [7.89, 7.9, 1.3], [8.42, 7.9, 1.3]], 0.8, 'hi') }); for (const y of [6.8, 7.2, 7.6]) b.turned('post', [7.7, y, 2.7], [0, 0, 1], [[0, 0.13], [0.15, 0.08], [0.19, 0.14], [0.33, 0.07], [0.37, 0.1], [0.55, 0.05]], { tone: 'mid' }); }, { n: 'power', cls: no('iron') });
  for (const [y, z] of [[6.9, 1.1], [7.5, 1.1]]) b.pipe('cable', [[6.9, y, z], [6.65, y, z], [6.2, y, z - 0.4], [5.77, y, z], [5.52, y, z]], 0.07, { n: 'power', cls: no('iron'), bend: 0.16, tone: 'hi', max: 30, limp: true });
  // water tank
  b.group('tank', [-8.6, 7.9, 1.4], () => { b.cyl('foot', -8.6, 7.9, 0, 0.2, 1.05, { tone: 'lo' }); b.turned('tank', [-8.6, 7.9, 0.2], [0, 0, 1], [[0, 0.95], [2.5, 0.95], [2.75, 0.5], [2.8, 0.15]], { tone: 'hi', bevel: 0.03, seams: [[0.8, 0.95], [1.65, 0.95]] }); }, { n: 'tank', cls: no('h2', 'iron') });
  stream('feedwater', [[-7.66, 7.9, 0.75], [-2.9, 7.9, 0.75], [-2.02, 7.9, 0.75]], 0.13, ['water'], { n: 'tank', cls: no('h2', 'iron') });

  // ---------------- heater with its coil, compressor, scrubber
  let coil = 'M-6.5 .5'; for (let i = 0; i < 6; i++) coil += `H${i % 2 ? -6.5 : -4.7}V${f2(0.9 + i * 0.4)}`; const hot = heat(820);
  b.box('heater', -6.8, 0.6, 0, -4.4, 2.8, 3.1, { r: 0, bevel: 0.05, tone: 'hi', n: 'heater', cls: no('water', 'iron'), extra: `<g transform="${XZ(2.8)}">${shape(rect(-6.65, 0.3, -4.55, 2.95), '', ' style="fill:#c9d0db"')}<g class="q no-water no-iron"><path class="hl" d='${coil}' style="fill:none;stroke:${hot.edge};stroke-width:5px"/><path class="hl" d='${coil}' style="fill:none;stroke:${hot.fill};stroke-width:3.6px"/></g></g>` });
  stream('hot', [[-6.2, 1.5, 3.1], [-6.2, 1.5, GASIN], [-6.2, SH[1] + 0.05, GASIN]], 0.4, ['h2'], { n: 'hot', cls: no('water', 'iron'), bend: 1, free: [false, true] });
  b.group('compressor', [-5.4, 4.7, 0.8], () => { b.box('bed', -6.8, 4.1, 0, -4.3, 5.4, 0.25, { r: 0, tone: 'lo' }); b.turned('scroll', [-6.2, 4.4, 0.95], [0, 1, 0], [[0, 0.62], [0.7, 0.62]], { tone: 'hi', bevel: 0.05, extra: (Q) => b.line(G.circleOf(Q, 0.7 * s, 0.38 * s, P) + G.circleOf(Q, 0.7 * s, 0.14 * s, P), 'lo') }); b.turned('motor', [-5.55, 4.75, 0.85], [1, 0, 0], [[0, 0.38], [1.1, 0.38]], { tone: 'mid', seams: [0.2, 0.35, 0.5, 0.65, 0.8].map((q) => [q, 0.38]) }); b.box('motorfoot', -5.4, 4.5, 0.25, -4.6, 5, 0.5, { r: 0, tone: 'lo' }); }, { n: 'compressor', cls: no('water', 'iron') });
  stream('return', [[SCR[0] + 0.87, SCR[1] - 0.45, 4.6], [-6.2, SCR[1] - 0.45, 4.6], [-6.2, 4.75, 4.6], [-6.2, 4.75, 1.55]], 0.21, ['h2'], { n: 'compressor', cls: no('water', 'iron'), bend: 0.95 });
  stream('joined', [[-6.2, 4.4, 0.95], [-6.2, 2.8, 0.95]], 0.21, ['h2'], { n: 'compressor', cls: no('water', 'iron') });

  // scrubber, cut along its middle, on four legs over a basin
  const [cx, cy, cr] = SCR, FS = { o: w([cx, cy, 0]), a: [0, 0, 1], u: [1, 0, 0], v: [0, 1, 0] }, m2 = (l) => l.map(([z, r]) => [z * s, r * s]), prof = [[1.9, 0.22], [2.2, 0.3], [3, cr], [11.4, cr], [12.2, 0.42], [12.5, 0.42]];
  b.box('basin', cx - 1.2, cy - 1.2, 0, cx + 1.2, cy + 1.2, 0.85, { r: 0, tone: 'mid', n: 'basin', cls: no('h2', 'iron'), extra: `<path class="ln" style="fill:#c9d3e2" d="${b.poly([[cx - 1.02, cy - 1.02, 0.85], [cx + 1.02, cy - 1.02, 0.85], [cx + 1.02, cy + 1.02, 0.85], [cx - 1.02, cy + 1.02, 0.85]], true)}"/>` });
  for (const [x, y] of [[-1, -1], [1, -1]]) b.box('leg', cx + x * 1.4 - 0.1, cy + y * 1.4 - 0.1, 0, cx + x * 1.4 + 0.1, cy + y * 1.4 + 0.1, 3.6, { r: 0, tone: 'lo', n: 'scrubber', cls: no('iron') });
  b.box('legbeam', cx - 1.5, cy - 1.5, 3.6, cx + 1.5, cy - 0.98, 3.8, { r: 0, tone: 'lo', n: 'scrubber', cls: no('iron') });
  const wallS = [1, -1].map((e) => shape(P2([...prof.map(([z, r]) => [cx + e * r, z]), ...[...prof].reverse().map(([z, r]) => [cx + e * (r - 0.1), z])]), 'cut2')).join('') + [10.9, 11.05].map((z) => shape(rect(cx - 0.75, z, cx + 0.75, z + 0.06), 'metal')).join('') + shape(rect(cx - 0.05, 10.9, cx + 0.05, 11.5), 'metal');
  b.emit('scrubber', [cx, cy - 0.3, 7], g.turn(FS, m2(prof), PI, 2 * PI, 18, { inside: 'arcback' }) + `<g transform="${XZ(cy)}">${wallS}<g class="q g-water no-h2 no-iron" data-k="spray"></g><g class="q g-h2 no-water no-iron" data-k="washed"></g><g class="q g-water no-h2 no-iron" data-k="fall"></g></g>`, [half(cx, cy, 0.42, 1.9, 2.8, 'scrubber'), half(cx, cy, cr, 2.8, 11.7, 'scrubber'), half(cx, cy, 0.42, 11.7, 12.5, 'scrubber')].flatMap((x) => b.rec(x, { owner: 'hydrogen.scrubber', touch: ['hydrogen.return', 'hydrogen.top'] })), { n: 'scrubber', cls: no('iron') });

  // ---------------- ore: heap, elevator, bin
  const [lx, ly] = LIFT; b.turned('heap', [-8.3, -7.1, 0], [0, 0, 1], [[0, 1.75], [1.35, 0.1], [1.4, 0]], { n: 'ore', cls: no('h2', 'water'), tone: 'mid', c: 'oreheap', extra: `<path class="iso-line" data-tone="mid" data-free="" d="${Array.from({ length: 80 }, (_, i) => { const h = (k) => { const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); }, a = -0.75 + 3 * h(1), r = 0.1 + 1.55 * Math.sqrt((i + h(2)) / 80), z = 1.4 * (1 - r / 1.75) + 0.06, p = w([-8.3 + Math.cos(a) * r, -7.1 + Math.sin(a) * r, z]); return b.k.ring(p[0], p[1], 0.09 * s, p[2], P, 8); }).join('')}"/>` });
  b.box('lift', lx - 0.55, ly - 0.55, 0, lx + 0.55, ly + 0.55, 19.4, { r: 0, tone: 'mid', n: 'lift', cls: no('h2', 'water'), extra: b.line([2.6, 5.2, 7.8, 10.4, 13, 15.6].map((z) => b.poly([[lx + 0.55, ly + 0.55, z], [lx + 0.55, ly - 0.55, z]])).join(''), 'lo') + `<g transform="${XZ(ly + 0.55)}">${shape(rect(lx - 0.4, 0.8, lx + 0.42, 19.1), '', ' style="fill:#c9d0db"')}<g class="q no-h2 no-water" data-k="buckets"></g>${[2.6, 5.2, 7.8, 10.4, 13, 15.6].map((z) => shape(rect(lx - 0.55, z, lx + 0.55, z + 0.14), 'cut')).join('')}</g>` });
  b.box('boot', lx - 0.7, -5.3, 0, lx + 0.7, ly - 0.56, 1.1, { r: 0, tone: 'mid', n: 'lift', cls: no('h2', 'water') });
  b.box('head', lx - 0.7, ly - 0.7, 19.4, lx + 0.9, ly + 0.7, 20.5, { r: 0, bevel: 0.05, tone: 'mid', n: 'lift', cls: no('h2', 'water') });
  b.bar('bridge', [lx + 0.96, ly - 0.2, 19.8], [SH[0] - 0.75, SH[1] + 0.05, 19.42], 0.6, 0.5, { n: 'lift', cls: no('h2', 'water'), tone: 'mid', extra: '' });
  b.turned('bin', [SH[0], SH[1], 15.9], [0, 0, 1], [[0, 0.32], [0.5, 0.32], [1.4, 1.15], [3, 1.15], [3, 1.25], [3.2, 1.25]], { n: 'bin', cls: no('h2', 'water'), tone: 'mid', seams: [[2, 1.15]], extra: (Q) => `<path class="ln void" d="${G.circleOf(Q, 3.2 * s, 1.08 * s, P)}"/>` });

  // ---------------- the shaft, cut along its middle
  const [sx, sy] = SH, FV = { o: w([sx, sy, 0]), a: [0, 0, 1], u: [1, 0, 0], v: [0, 1, 0] }, OUTV = [[3.6, 1], [6.2, 3], [14.6, 2.95], [15.6, 1.1], [15.9, 1.1], [15.9, 0.32]], INV = [[3.6, 0.6], [6.2, 2.6], [14.6, 2.55], [15.35, 0.95], [15.6, 0.32]];
  const wallV = (e) => { const o = OUTV.slice(0, 5).map(([z, r]) => [sx + e * r, z]), i = [...INV].reverse().map(([z, r]) => [sx + e * r, z]); let c = ''; for (let z = 3.9; z < 14.6; z += 0.32) { const r = rIn(z), q = r + 0.4, n = Math.round(z / 0.32) % 2; c += `M${f2(sx + e * r)} ${f2(z)}L${f2(sx + e * q)} ${f2(z)}M${f2(sx + e * (r + (n ? 0.14 : 0.27)))} ${f2(z)}V${f2(z + 0.32)}`; } return shape(P2([...o, [sx + e * 0.32, 15.9], ...i])) + line(c, 'lo') + shape(P2([...OUTV.slice(0, 4).map(([z, r]) => [sx + e * r, z]), ...OUTV.slice(0, 4).reverse().map(([z, r]) => [sx + e * (r + 0.07), z])]), 'metal'); };
  const cavity = P2([...INV.map(([z, r]) => [sx - r, z]), ...[...INV].reverse().map(([z, r]) => [sx + r, z])]), bed = P2([[sx - 0.6, 3.6], [sx - 2.6, 6.2], [sx - 2.55, SURF - 0.35], [sx, SURF + 0.15], [sx + 2.55, SURF - 0.35], [sx + 2.6, 6.2], [sx + 0.6, 3.6]]);
  const surf = `<path class="ln" style="fill:#e3e7ee" d="${b.poly([...ringPts(sx, sy, SURF - 0.35, 2.55, 180, 360), [sx, sy, SURF + 0.15]], true)}"/>` + b.line([1.8, 1.1].map((r) => b.poly(ringPts(sx, sy, SURF + 0.15 - 0.2 * r, r, 180, 360))).join(''), 'lo');
  const ports = [1, -1].map((e) => shape(P2([[sx + e * 3.55, GASIN + 0.16], [sx + e * 2.6, GASIN + 0.02], [sx + e * 2.6, GASIN - 0.22], [sx + e * 3.55, GASIN - 0.08]]), '', ' style="fill:#fff"') + `<g class="q g-h2 no-water no-iron"><path d='M${f2(sx + e * 3.4)} ${GASIN + 0.03}L${f2(sx + e * 2.75)} ${GASIN - 0.08}'/></g>`).join('');
  b.emit('shaft', [sx, sy - 0.4, 9.5], g.turn(FV, m2(OUTV), PI, 2 * PI, 26, { inside: 'arcback' }) + surf + b.line([8.6, 10.4, 12.2].map((z) => b.poly(ringPts(sx, sy, z, 2.97, 315, 360, 8))).join(''), 'lo') + `<g transform="${XZ(sy)}"><path d='${bed}' fill="#c9cfd9"/><g data-n="pellets"><g class="q no-h2 no-water" data-k="pellets"></g></g><g class="q no-h2 no-water" data-k="feed"></g><g class="q halo no-water no-iron" data-k="gashalo"></g><g class="q g-h2 no-water no-iron" data-k="gash2"></g><g class="q g-water no-h2 no-iron" data-k="gaswater"></g><path class="ln" d='${cavity}' style="fill:none"/>${wallV(1)}${wallV(-1)}${ports}</g>`, [half(sx, sy, 1.9, 3.6, 6.2, 'shaft'), half(sx, sy, 3, 6.2, 14.7, 'shaft'), half(sx, sy, 1.9, 14.7, 15.2, 'shaft'), half(sx, sy, 1.1, 15.2, 15.9, 'shaft')].flatMap((x) => b.rec(x, { owner: 'hydrogen.shaft', touch: ['hydrogen.hot', 'hydrogen.bustle', 'hydrogen.top'] })), { n: 'shaft' });
  // ring main behind the shaft, its two cut ends face the reader
  b.pipe('bustle', ringPts(sx, sy, GASIN, 3.6, 180, 360, 40), 0.4, { n: 'hot', cls: no('water', 'iron'), bend: 0.1, max: 26, free: [true, true], touch: 'hydrogen.shaft' });
  for (const d of [205, 250, 290, 322, 344]) { const u = (d * PI) / 180, at2 = (q, z) => [sx + Math.cos(u) * q, sy + Math.sin(u) * q, z]; b.rod('hanger', at2(3.04, 9.3), at2(3.6, GASIN + 0.36), 0.07, { n: 'hot', cls: no('water', 'iron'), tone: 'mid', touch: ['hydrogen.bustle', 'hydrogen.hot'], bias: 1 }); }
  b.emit('bustlecut', [sx + 3.6, sy + 0.02, GASIN], `<g transform="${XZ(sy)}">${`<circle class="ln cut" cx='${sx + 3.6}' cy='${GASIN}' r='0.4'/><circle class="ln void" cx='${sx + 3.6}' cy='${GASIN}' r='0.29'/>`}</g>`, [A.box(w([sx + 3.2, sy, 7]), w([sx + 4, sy + 0.02, 7.8]), { name: 'hydrogen.bustlecut' })], { n: 'hot', cls: no('water', 'iron'), bias: 2 });
  // frame that carries it
  for (const e of [-1, 1]) b.box('post', sx + e * 2.97 - 0.2, sy - 1.4, 0, sx + e * 2.97 + 0.2, sy - 1, 5.95, { r: 0, tone: 'mid', n: 'shaft' });
  b.sector('supportring', sx, sy, 5.95, 6.2, 2.75, 3.5, 180, 360, { n: 'shaft', tone: 'mid' });
  for (const z of [10.6, 14]) { b.sector('gallery', sx, sy, z, z + 0.14, 2.99, 4, -62, -4, { n: 'shaft', tone: 'mid' }); b.railing('rail', ringPts(sx, sy, 0, 3.92, -60, -6, 8).map((p) => [p[0], p[1]]), z + 0.14, { step: 1, n: 'shaft' }); }
  // top gas to the scrubber
  stream('top', [[sx - 1.7, sy - 0.75, 15.15], [sx - 1.7, sy - 0.75, 17], [cx, cy - 0.3, 17], [cx, cy - 0.3, 12.5]], 0.42, ['water', 'h2'], { n: 'top', cls: no('iron'), bend: 1.2, free: [true, true], touch: ['hydrogen.shaft', 'hydrogen.scrubber'] });

  // ---------------- sponge iron: feeder below the shaft, conveyor up to the furnace
  const iron = { cls: no('h2', 'water'), n: 'belt' }, [B0, B1, B2] = BELT, dir = Math.atan2(B2[1] - B1[1], B2[0] - B1[0]);
  b.box('feeder', sx - 0.75, sy - 0.7, 2.95, sx + 0.75, sy, 3.6, { r: 0, tone: 'hi', ...iron, extra: b.dots([[sx - 0.6, sy, 3.1], [sx + 0.6, sy, 3.1], [sx - 0.6, sy, 3.45], [sx + 0.6, sy, 3.45]], 0.6, 'hi') });
  const off = (d) => [-Math.sin(dir) * d, Math.cos(dir) * d], tr = (d0, d1) => { const a = off(d0), c = off(d1); return [[B0[0] - 0.7, B0[1] + d0], [B1[0] - Math.tan(dir / 2) * d0, B1[1] + d0], [B2[0] + a[0], B2[1] + a[1]], [B2[0] + c[0], B2[1] + c[1]], [B1[0] - Math.tan(dir / 2) * d1, B1[1] + d1], [B0[0] - 0.7, B0[1] + d1]]; };
  const N = 13, L2 = Math.hypot(B2[0] - B1[0], B2[1] - B1[1]); let web = ''; for (let i = 0; i < N; i++) { const q = (u, d) => { const o = off(d); return [B1[0] + 0.25 + Math.cos(dir) * L2 * u * 0.96 + o[0], B1[1] + Math.sin(dir) * L2 * u * 0.96 + o[1]]; }; web += P2([q(i / N, -0.62), q((i + 0.5) / N, -0.12), q((i + 1) / N, -0.62)], false); }
  const back = (pts, y0, y1) => pts.map(([x, z]) => [x, y0, z]).concat(pts.slice().reverse().map(([x, z]) => [x, y1, z])), top0 = tr(0.32, 0.34).slice(0, 3);
  b.emit('belt', [2, sy - 0.2, 5.5], `<path class="ln t-mid" style="fill:#e9edf4" d="${b.poly(back(top0, sy - 0.75, sy), true)}"/><g transform="${XZ(sy)}">${shape(P2(tr(-0.62, -0.12)), '', ' style="fill:#fff"')}${line(web, 'mid')}${shape(P2(tr(-0.12, 0.34)), '', ' style="fill:#dfe4ec"')}<g class="q no-h2 no-water" data-k="lumps"></g>${shape(P2(tr(-0.12, -0.04)), 'metal')}</g>`, [...b.rec(A.box(w([B0[0] - 0.7, sy - 0.75, 1.73]), w([B1[0], sy, 2.7]), { name: 'hydrogen.belt' }), { owner: 'hydrogen.belt' }), ...b.rec(A.prism(G.frameOf(w([B1[0], sy - 0.375, B1[1]]), [Math.cos(dir), 0, Math.sin(dir)], [0, 1, 0], [-Math.sin(dir), 0, Math.cos(dir)]), [[-0.375, -0.62], [0.375, -0.62], [0.375, 0.34], [-0.375, 0.34]].map((p) => p.map((v) => v * s)), 0, (L2 - 0.45) * s, { name: 'hydrogen.belt' }), { owner: 'hydrogen.belt' })], { ...iron });
  for (const [x, z] of [[-3, 1.73], [0.4, 1.73], [2.9, 4.72]]) b.box('stand', x, sy - 0.55, 0, x + 0.2, sy - 0.2, z, { r: 0, tone: 'lo', ...iron });
  const hx = EAF[0] - 1.95, hy = EAF[1] - 1.35; b.box('hood', B2[0] - 0.45, sy - 0.8, 12.1, hx + 0.5, sy + 0.42, 13.2, { r: 0, bevel: 0.04, tone: 'hi', ...iron });
  b.cyl('chute', hx + 0.05, hy + 0.05, 10.72, 12.1, 0.34, { ...iron, tone: 'mid' });

  // ---------------- the arc furnace of the other figure, everything liquid, its feed hole in the roof used
  const now = {}, sink = { html: (n, h) => ((now[n] ??= {}).html = h), attr: (n, a, v) => ((now[n] ??= {})[a] = v), move: () => {} }, at = [EAF[0] * s, EAF[1] * s, 0]; const st = { t: 17.9, run: 2.7, fresh: true, p: [] }; ARC.draw(bound(g, at, s, {}, sink, heat, heatTones), st);
  const e = (x, y, z) => [EAF[0] + x, EAF[1] + y, z], fu = { cls: no('h2', 'water') }, bx = (x0, y0, z0, x1, y1, z1, n) => A.box(w(e(x0, y0, z0)), w(e(x1, y1, z1)), { name: `hydrogen.${n}` });
  b.box('block', ...e(-2.9, -3.5, 0), ...e(1.75, 0, 3.79), { r: 0, bevel: 0.05, tone: 'mid', n: 'furnace', ...fu, extra: b.line([0.95, 1.9, 2.85].map((z) => b.poly([e(-2.9, 0, z), e(1.75, 0, z), e(1.75, -3.5, z)])).join(''), 'faint') });
  b.box('wall', ...e(-1.6, -7.6, 0), ...e(1.2, -7.2, 9.7), { r: 0, tone: 'mid', n: 'furnace', ...fu, extra: b.line([2.4, 4.8, 7.2].map((z) => b.poly([e(-1.6, -7.2, z), e(1.2, -7.2, z), e(1.2, -7.6, z)])).join(''), 'faint') });
  b.group('track', e(4, -0.2, 0.1), () => { for (let x = 1.98; x < 6; x += 0.62) b.box('tie', ...e(x, -1.75, 0), ...e(x + 0.24, 1.35, 0.06), { r: 0, tone: 'lo' }); for (const y of [-1.35, 0.95]) b.box('rail', ...e(1.9, y, 0.06), ...e(6.1, y + 0.12, 0.13), { r: 0, tone: 'mid' }); }, { n: 'furnace', bias: -40, ...fu });
  const q = (key, hotOne) => `<g${hotOne ? ' class="q no-h2 no-water"' : ''}>${now[key]?.html ?? ''}</g>`, C = (d) => d.replace(/ data-k="[^"]*"( data-move="")?/g, '').replace(/data-n="[^"]*"/g, '');
  const art = ['car', 'ladle', 'cables', 'mast', 'cradle', 'piston'].map((k2) => q(k2, k2 === 'cables' || k2 === 'piston')).join('') + C(q('shell')) + `<g data-n="steel">${q('pool', 1)}</g>` + q('shellr') + q('nose') + `<g data-n="steel">${q('bath', 1)}</g><g transform="${now.cut.transform}">${C(cutface())}</g>` + q('roof') + `<g class="q no-h2 no-water"><g transform="${XZ(EAF[1])}"><g data-k="drop"></g></g></g>` + ['rod0', 'arm0', 'arm1', 'arm2', 'rod2'].map((k2) => q(k2, k2[0] === 'r')).join('') + `<g transform="${now.roofcut.transform}">${C(roofcut())}</g>` + q('rod1', 1) + `<g data-n="arc"><g class="q no-h2 no-water" data-k="arcs"></g></g>`;
  const boxes = [bx(-3.4, -5.8, 3.79, 4.4, 0, 9.72, 'shell'), half(EAF[0], EAF[1], 3.5, 9.72, 9.95, 'roof'), half(EAF[0], EAF[1], 2.8, 9.95, 10.3, 'roof'), half(EAF[0], EAF[1], 2.2, 10.3, 10.75, 'roof'), bx(-1.15, -5.8, 9.7, 1.15, 1, 13.4, 'mast'), bx(1.9, -1.7, 0.13, 5.95, 0.1, 3.75, 'ladle')]; for (const x of boxes) R.solids.push(Object.assign(x, { owner: 'hydrogen.furnace' }));
  b.emit('furnace', e(0, -0.5, 7), art, boxes, { n: 'furnace', ...fu });

  b.man(0.4, 3.9, 0); b.man(-6.6, 8.9, 0); b.man(6.2, 1.6, 0);
  return { flows };
}
const mix = (a, b, u) => a + (b - a) * u;
