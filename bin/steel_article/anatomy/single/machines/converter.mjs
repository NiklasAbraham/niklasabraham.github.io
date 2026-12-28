// Oxygen converter for up to 380 tonnes, cut open. What stands still is built here, what moves is in converter.live.js.
import { heat } from '../../house.mjs';
import { Z, OUTER, RING, LADX, LADZ, POT, DECK, CHY, PARK, REC, xt, zT, zC } from './converter.live.js';

export const TITLE = 'A converter heat, minute by minute: <em>choose the scrap and stop in time</em>';
export const LABEL = 'An oxygen converter, cut open. A pear-shaped vessel lined with bricks hangs in a ring and can tip to both sides. On the right a chute with scrap and a ladle with glowing iron wait to fill it, above it a lance and a hood, below it a ladle for the steel and a pot for the slag. On the left a large chart recorder draws temperature and carbon over the minutes, with the target as grey bands.';
export const HINT = 'Press the button, or point at a part';
export const KEYS = 'Converter, cut open. Arrow keys name the parts one after the other, Escape ends it.';
export const CAPTION = 'A simulation with fixed rates and a simple heat balance, tuned to reproduce the usual course: silicon first, then a steady loss of carbon that slows down at the end. Aim for the grey bands on the recorder, carbon between 0.03 and 0.12 % and a tapping temperature between 1,640 and 1,690 °C. The lower scale is stretched near zero, so that the last tenths of a per cent can be seen. Flame and foam follow the burning carbon. Vessel and ladles are drawn to scale after works for 300 to 400 tonnes, the recorder is far too large, the front bearing, the front of the hood and the front end of the crane are left out, the lance is shorter than a real one, and the minutes pass in seconds, more slowly near the end, where you have to stop. Real heats scatter, which is why a probe is dipped in before tapping.';
export const USES = ['blow'];
export const VIEW = { width: 820, pad: 10, maxHeight: 790, points: [[-19.7, -11.8, -1.7], [-19.7, 6.4, -1.7], [14.4, -11.8, -1.7], [14.4, 6.4, -1.7], [3.4, -6, 31.4]], phone: [-16.4, -28.4, 5.6, 7.6] };
export const DEFS = '';
const wv = (T, u) => { const h = heat(T), rgb = (x) => [1, 3, 5].map((i) => parseInt(x.slice(i, i + 2), 16)), a = rgb(u), b = rgb(h.fill); return (k, t) => '#' + a.map((v, i) => Math.round((v + (b[i] - v) * t) * k).toString(16).padStart(2, '0')).join(''); }, W = wv(1250, '#f6f1ea');
export const CSS = `
.stl-one .inner{--anatomy-shade-0:#c3cad6;--anatomy-shade-1:#ccd2dd;--anatomy-shade-2:#d6dbe4;--anatomy-shade-3:#dfe3ea;--anatomy-top:#e6eaf0}
.stl-one .warm{--anatomy-shade-0:${W(0.94, 0.66)};--anatomy-shade-1:${W(0.96, 0.58)};--anatomy-shade-2:${W(0.98, 0.5)};--anatomy-shade-3:${W(1, 0.44)};--anatomy-top:${W(1, 0.38)}}
.stl-one .pen{fill:none;stroke-width:1.7px;stroke-linejoin:round;stroke-linecap:round;vector-effect:non-scaling-stroke}
.stl-one .band{fill:#ccd3df}.stl-one .grid{fill:none;stroke:#e1e6ee;stroke-width:.6px;vector-effect:non-scaling-stroke}
.stl-one .flowline{fill:none;stroke:#1c2b48;stroke-width:1px;stroke-dasharray:4 6;stroke-linecap:round;vector-effect:non-scaling-stroke;pointer-events:none}`;
const D = Math.PI / 180;

export function build(b) {
  const { g, w, s, A } = b, box = (n, x0, y0, z0, x1, y1, z1, o = {}) => b.box(n, x0, y0, z0, x1, y1, z1, { r: 0, ...o });
  b.base({ x0: -19.7, y0: -11.8, x1: 14.4, y1: 6.4, label: '270 m³', ruler: { from: -18.9, to: 1.1, big: 5 }, labelX: 3 });

  // --- track under the vessel, from tapping side to charging side
  b.group('track', [0, 0, 0], () => { for (let x = -15; x < 13.6; x += 0.85) b.box('sleeper', x, -1.75, 0, x + 0.32, 1.75, 0.14, { r: 0, tone: 'lo' }); for (const y of [-1.45, 1.3]) b.box('rail', -15.2, y, 0.14, 13.9, y + 0.15, 0.34, { r: 0 }); }, { bias: -60, n: 'track', sort: false });

  // --- bearing, shaft and tilting drive behind the vessel
  box('block', -2.6, -8.6, 0, 2.6, -6.3, 10.9, { bevel: 0.1, n: 'block', extra: b.line(b.seg([[-2.6, -6.3, 3.6], [2.6, -6.3, 3.6]], [[2.6, -6.3, 3.6], [2.6, -8.6, 3.6]], [[-2.6, -6.3, 7.2], [2.6, -6.3, 7.2]], [[2.6, -6.3, 7.2], [2.6, -8.6, 7.2]]), 'faint') });
  b.group('bearing', [0, -7.4, 12.2], () => { b.box('foot', -2, -8.3, 10.9, 2, -6.5, 11.5, { r: 0 }); b.turned('house', [0, -8.2, Z], [0, 1, 0], [[0, 1.55], [1.6, 1.55]], { tone: 'hi', extra: (Q) => b.line(b.G.circleOf(Q, 1.6 * s, 1.1 * s, b.P), 'mid') + b.dots(Array.from({ length: 10 }, (_, i) => { const t = (i / 10) * 6.283; return [Math.cos(t) * 1.33, -6.6, Z + Math.sin(t) * 1.33]; }), 0.6, 'hi') }); }, { n: 'block' });
  b.rod('shaft', [0, -6.6, Z], [0, -5.25, Z], 0.8, { n: 'ring', tone: 'hi' }); b.rod('pinion', [0, -9, Z], [0, -8.2, Z], 0.8, { n: 'drive' });
  b.group('drive', [1.4, -9.9, 12.6], () => { b.turned('gear', [0, -10.6, Z], [0, 1, 0], [[0, 2.75], [0.25, 2.95], [1.35, 2.95], [1.6, 2.75]], { tone: 'hi', seams: [[0.8, 2.95]], extra: (Q) => b.line(b.G.circleOf(Q, 1.6 * s, 2.3 * s, b.P) + b.G.circleOf(Q, 1.6 * s, 1.2 * s, b.P), 'mid') + b.dots(Array.from({ length: 16 }, (_, i) => { const t = (i / 16) * 6.283; return [Math.cos(t) * 2.52, -9, Z + Math.sin(t) * 2.52]; }), 0.6, 'hi') }); }, { n: 'drive' });
  for (const [x, z] of [[2.5, 14.7], [3.35, 11.7]]) b.group('motor', [x + 0.4, -8.2, z], () => { b.rod('neck', [x, -9, z], [x, -8.6, z], 0.42); b.rod('motor', [x, -8.6, z], [x, -6.9, z], 0.62, { seams: [[0.35, 0.62], [0.7, 0.62], [1.05, 0.62], [1.4, 0.62]] }); }, { n: 'drive', bias: 2 });
  box('drivebase', -2.8, -10.8, 0, 2.9, -9.1, 9.5, { n: 'drive', tone: 'lo' });

  // --- hood of cooled tubes, duct and cooler
  const F = { o: w([0, 0, 0]), a: [0, 0, 1], u: [1, 0, 0], v: [0, 1, 0] }, cone = [[18.75, 3.25], [21.6, 2.55], [22.7, 2.42], [22.75, 0]], tubes = []; for (let i = 0; i <= 26; i++) { const t = Math.PI * (1 + i / 26); if (Math.cos(t) + Math.sin(t) > 0.05) continue; tubes.push(b.poly(cone.slice(0, 3).map(([z, r]) => [Math.cos(t) * r, Math.sin(t) * r, z]))); } const outT = []; for (let i = 20; i <= 26; i++) { const t = Math.PI * (1 + i / 26); outT.push(b.poly(cone.slice(0, 3).map(([z, r]) => [Math.cos(t) * r, Math.sin(t) * r, z]))); }
  const cutHood = `<g transform="${b.planXZ(0)}">${[1, -1].map((e) => `<path class="ln metal" d='M${e * 3.45} 18.75L${e * 2.73} 21.65L${e * 2.58} 22.75L${e * 2.34} 22.7L${e * 2.45} 21.55L${e * 3.15} 18.75Z'/>`).join('')}</g>`;
  b.emit('hood', [0, -1.2, 20.6], g.turn(F, cone.map(([z, r]) => [z * s, r * s]), Math.PI, 2 * Math.PI, 26, { inside: 'inner' }) + b.line(tubes.join('') + outT.join(''), 'lo') + cutHood, b.rec(A.box(w([-3.2, -3.2, 18.75]), w([3.2, 0, 22.75]), { name: 'converter.hood' })), { n: 'hood' });
  b.pipe('duct', [[0, -1.4, 22.75], [0, -1.4, 24.6], [0, -8.95, 24.6]], 1.28, { n: 'duct', bend: 2.4, max: 14, free: [true, true], touch: ['converter.hood', 'converter.cooler'], bias: -1 });
  for (const x of [-3.4, 3]) box('coolerleg', x, -11.6, 0, x + 0.4, -9.1, 16, { n: 'cooler', tone: 'lo' });
  box('cooler', -3.4, -11.6, 16, 3.4, -8.95, 26.5, { bevel: 0.1, n: 'cooler', tone: 'mid', inner: b.line([17, 19.2, 21.4, 23.6, 25.8].map((z) => b.poly([[-3.4, -8.95, z], [3.4, -8.95, z], [3.4, -11.6, z]])).join(''), 'lo') + b.line(Array.from({ length: 11 }, (_, i) => b.poly([[-3.4 + i * 0.68, -8.95, 16], [-3.4 + i * 0.68, -8.95, 26.5]])).join('') + Array.from({ length: 6 }, (_, i) => b.poly([[3.4, -8.95 - i * 0.5, 16], [3.4, -8.95 - i * 0.5, 26.5]])).join(''), 'faint') });
  for (const x of [-2.2, 2.2]) b.bar('hanger', [x, -1.6, 22.3], [x, -8.95, 22.3], 0.3, 0.36, { n: 'hood', touch: 'converter.hood' });
  b.emit('gas', [0, 1, 24], b.slot('gas', 'path', ` class="flowline" d="${g.path([[0, -1.4, 22.9], [0, -1.45, 23.9], [0, -1.9, 24.8], [0, -3, 25.3], [0, -5.4, 25.4], [0, -8.2, 25.4]].map(b.S))}"`), b.rec(A.tube([[0, -1.4, 22.9], [0, -1.45, 23.9], [0, -1.9, 24.8], [0, -3, 25.3], [0, -5.4, 25.4], [0, -8.2, 25.4]].map(w), 0.05 * s, { name: 'converter.gas' }), { touch: 'converter.duct' }), { bias: 3, n: 'duct' });

  // --- guide of the lance with its rack, oxygen and water pipes
  box('guide', 2.95, -6.9, 0, 4.05, -6.2, 30.6, { n: 'guide', tone: 'hi', inner: b.line([3.25, 3.75].map((x) => b.poly([[x, -6.2, 0], [x, -6.2, 30.6]])).join(''), 'lo') + b.line(Array.from({ length: 59 }, (_, i) => b.poly([[3.25, -6.2, 1 + i * 0.5], [3.75, -6.2, 1 + i * 0.5]])).join(''), 'faint') });
  for (const z of [16, 23, 29]) if (z < 28) box('stay', 2.7, -8.95, z, 3.1, -6.9, z + 0.45, { n: 'guide', tone: 'lo' });
  box('winch', 2.6, -8.2, 28.8, 4.4, -6.9, 30.2, { n: 'guide', bevel: 0.08 });
  b.pipe('supply', [[4.3, -6.6, 11.1], [4.3, -6.6, 23.4]], 0.13, { n: 'lance', free: [true, true], max: 40 }); b.pipe('supply2', [[4.65, -6.6, 11.1], [4.65, -6.6, 23.4]], 0.13, { n: 'lance', free: [true, true], max: 40 }); box('header', 4.08, -6.95, 23.4, 4.88, -6.2, 24, { n: 'lance', tone: 'hi' }); box('valves', 4.1, -7.2, 9.9, 5.2, -6.2, 11.1, { n: 'lance' }); box('valvefoot', 4.3, -7, 0, 5, -6.4, 9.9, { n: 'lance', tone: 'lo' });

  // --- everything that moves near the vessel
  b.live('vessel', [0, -0.6, Z], [A.disc(b.G.frameOf(w([0, 0, Z]), [0, 1, 0], [1, 0, 0], [0, 0, 1]), -5.25 * s, 0, 5.3 * s)], { n: 'shell', bias: 2 });
  b.live('fire', [0, 0, 19], [A.box(w([-1.9, -0.1, 17]), w([1.9, 0, 22]))], { n: 'fire', bias: 5 });
  b.live('lance', [0.4, 0.1, 22], [A.box(w([-0.4, 0.02, 10.6]), w([0.4, 0.6, 30.5])), A.box(w([2.8, -6.2, 19.8]), w([4.25, 0.6, 30.5]))], { n: 'lance', bias: 8, owner: 'converter.lance' });

  // --- charging floor with the scrap car; the crane behind and above it
  const X0 = 8.2, X1 = 14.1, Y0 = -11.2, Y1 = 2.7;
  for (const [x, y] of [[X0 + 0.5, Y0 + 0.5], [X1 - 0.5, Y0 + 0.5], [X0 + 0.5, -4.6], [X1 - 0.5, -4.6], [X0 + 0.5, Y1 - 0.5], [X1 - 0.5, Y1 - 0.5]]) box('col', x - 0.35, y - 0.35, 0, x + 0.35, y + 0.35, DECK - 0.95, { n: 'deck', tone: 'lo' });
  box('beam', X0, Y1 - 0.75, DECK - 0.95, X1, Y1 - 0.2, DECK - 0.35, { n: 'deck', tone: 'lo', extra: b.dots(Array.from({ length: 12 }, (_, i) => [X0 + 0.4 + i * 0.6, Y1 - 0.2, DECK - 0.65]), 0.5) }); box('beam', X1 - 0.75, Y0, DECK - 0.95, X1 - 0.2, Y1 - 0.75, DECK - 0.35, { n: 'deck', tone: 'lo' });
  const plates = []; for (let y = Y0 + 1.8; y < Y1; y += 1.8) plates.push([[X0, y, DECK], [X1, y, DECK]]);
  box('deck', X0, Y0, DECK - 0.35, X1, Y1, DECK, { n: 'deck', bevel: 0.05, extra: b.line(b.seg(...plates), 'faint') + b.line(b.seg(...[9.2, 9.36, 12.9, 13.06].map((x) => [[x, Y0, DECK], [x, Y1, DECK]])), 'mid') });
  b.railing('rail', [[X0 + 0.1, Y1 - 0.1], [X1 - 0.1, Y1 - 0.1], [X1 - 0.1, Y0 + 0.2]], DECK, { step: 1.5, n: 'deck' }); b.railing('rail', [[X0 + 0.1, -3.2], [X0 + 0.1, Y0 + 0.2]], DECK, { step: 1.5, n: 'deck', bias: -3 });
  b.group('stairs', [14.2, 4.1, 5], () => { b.box('pad', 12.5, 5.7, 0, 13.7, 6.1, 0.16, { r: 0 }); const a = [13.1, 5.9, 0], c = [13.1, 2.95, DECK - 0.3]; for (const q of [-0.45, 0.45]) b.bar('string', [a[0] + q, a[1], a[2] + 0.13], [c[0] + q, c[1], c[2]], 0.1, 0.32, { tone: 'mid' }); for (let i = 1; i < 26; i++) { const u = i / 26; b.box('step', a[0] - 0.4, a[1] + (c[1] - a[1]) * u - 0.13, a[2] + (c[2] - a[2]) * u, a[0] + 0.4, a[1] + (c[1] - a[1]) * u + 0.13, a[2] + (c[2] - a[2]) * u + 0.05, { r: 0, tone: 'lo' }); } }, { n: 'deck' });
  b.moving('ccar', [11.5, 0, DECK + 0.8], [[0, 0, 0], [0, CHY, 0]], () => { b.box('frame', 8.9, -1.3, DECK + 0.6, 13.4, 1.3, DECK + 1.05, { r: 0, bevel: 0.05, tone: 'hi' }); for (const x of [9.28, 12.98]) for (const y of [-0.85, 0.85]) b.turned('wheel', [x - 0.12, y, DECK + 0.34], [1, 0, 0], [[0, 0.34], [0.24, 0.34]], { tone: 'hi' }); b.box('power', 12.2, -0.6, DECK + 1.05, 13.3, 0.6, DECK + 2, { r: 0, bevel: 0.05 }); }, { n: 'chute', bias: 1 });
  b.live('chute', [9, 0, 17], [0, CHY].flatMap((y) => [A.box(w([5, y - 1.3, 15.6]), w([12.2, y + 1.3, 17.3])), A.box(w([9.35, y - 1.1, DECK + 1.05]), w([9.65, y + 1.1, 15.6])), A.box(w([11.35, y - 1.1, DECK + 1.05]), w([11.65, y + 1.1, 15.6]))]), { n: 'chute', bias: 6, owner: 'converter.chute' });
  for (const x of [8.6, 13.5]) box('mast', x - 0.4, -11.7, 0, x + 0.4, -11.2, 25.4, { n: 'crane', tone: 'mid' });
  box('runway', 6.4, -11.8, 25.4, 14.4, -10.9, 26.6, { n: 'crane', extra: b.line([25.65, 26.35].map((z) => b.poly([[6.4, -10.9, z], [14.4, -10.9, z], [14.4, -11.8, z]])).join(''), 'lo') });
  b.live('crane', [12, -3, 28], [0, 1, 2, 3].flatMap((i) => [A.box(w([8.3 + i * 1.5, -11.2, 27]), w([10.1 + i * 1.4, 1.6, 28.4])), A.box(w([8.3 + i * 1.5, -11.7, 26.6]), w([10.1 + i * 1.4, -10.95, 27]))]), { n: 'crane', bias: 9, owner: 'converter.crane' });
  b.live('charge', [11, 0.1, 21], [A.box(w([6.2, -2.5, 16.5]), w([12, 0.3, 27])), A.box(w([10.4, -2.5, 18.1]), w([15.8, 0.3, 27]))], { n: 'charge', bias: 8, owner: 'converter.charge' });

  // --- below: steel ladle, slag pot
  b.live('car', [LADX, 0, 3], [0, -4.7, -9.5].map((dx) => A.box(w([LADX + dx - 2.7, -2.6, 0.34]), w([LADX + dx + 2.7, 1.4, 7.05]))), { n: 'ladle', bias: 1, owner: 'converter.car' });
  b.group('potcar', [POT, 0, 2], () => { b.box('frame', POT - 1.6, -1.25, 0.72, POT + 1.6, 1.25, 1.12, { r: 0, tone: 'mid' }); for (const x of [-1, 1]) b.turned('wheel', [POT + x, 1.25, 0.7], [0, 1, 0], [[0, 0.36], [0.2, 0.36]], { tone: 'hi' }); b.turned('pot', [POT, 0, 1.12], [0, 0, 1], [[0, 0.55], [0.6, 0.95], [2.7, 1.55], [2.7, 1.72], [2.95, 1.72]], { tone: 'hi', seams: [[1.4, 1.18]], extra: (Q) => `<path class="ln void" d="${b.G.circleOf(Q, 2.95 * s, 1.46 * s, b.P)}"/>${b.slot('potfill', 'path', ` class="hl" style="fill:${heat(1500).core};stroke:${heat(1400).edge}"`)}` }); for (const y of [-1, 1]) b.rod('lug', [POT, y * 1.4, 3.4], [POT, y * 2.05, 3.4], 0.2, {}); }, { n: 'pot', bias: 1 });

  recorder(b);
  b.man(13.4, -3, DECK); b.man(9.4, -9.4, DECK); b.man(1.4, 4.5, 0); b.man(8.2, 4.3, 0); b.man(-4.6, 4.7, 0);
  return {};
}

// the chart recorder: a board as tall as a house, the paper moves past two pens
function recorder(b) {
  const { g, w, s } = b, R = REC, lay = (x, z) => g.lay(w([x, R.y, z]), [s, 0, 0], [0, 0, -s]), txt = (x, z, t, size, o = {}) => b.k.faceTextSvg(lay(x, z), t, { size, tone: o.tone || 'mid', anchor: o.anchor || 'start' }), P = (l, c = false) => l.map(([x, z], i) => (i ? 'L' : 'M') + (Math.round(x * 100) / 100) + ' ' + (Math.round(z * 100) / 100)).join('') + (c ? 'Z' : ''), rect = (x0, z0, x1, z1) => P([[x0, z0], [x1, z0], [x1, z1], [x0, z1]], true);
  for (const x of [R.x0 + 1.4, R.x1 - 1.4]) b.box('foot', x - 0.7, R.y - 1.8, 0, x + 0.7, R.y + 0.5, R.z0, { r: 0, n: 'paper', tone: 'mid' });
  let gr = '', lab = ''; for (const T of [1300, 1400, 1500, 1600, 1700, 1800, 1900]) { gr += P([[R.a, zT(T)], [R.b, zT(T)]]); if (T % 200 === 100 && T < 1900) lab += txt(R.a - 0.18, zT(T) - 0.2, String(T).replace(/(\d)(\d{3})/, '$1,$2'), 0.54, { anchor: 'end' }); }
  for (const c of [0, 0.1, 0.5, 1, 2, 3, 4]) { gr += P([[R.a, zC(c)], [R.b, zC(c)]]); if (![3].includes(c)) lab += txt(R.a - 0.22, zC(c) - 0.2, String(c), 0.6, { anchor: 'end' }); }
  for (const t of [0, 5, 10, 15, 20]) { gr += P([[xt(t), R.c0], [xt(t), R.c1]]) + P([[xt(t), R.t0], [xt(t), R.t1]]); lab += txt(xt(t), R.c0 - 0.75, t === 20 ? '20 min' : String(t), 0.6, { anchor: 'middle' }); }
  const pen = (k, c, x = '') => b.slot(k, 'path', ` class="pen" style="stroke:${c}${x}"`);
  const face = `<g transform="${b.planXZ(R.y)}"><path class="ln t-mid" style="fill:#fff" d='${rect(R.x0 + 0.35, 1, R.x1 - 0.35, 17.75)}'/><path class="band" d='${rect(R.a, zT(1640), R.b, zT(1690))}${rect(R.a, zC(0.03), R.b, zC(0.12))}'/><path class="grid" d='${gr}'/><path class="ln t-lo" d='${rect(R.a, R.c0, R.b, R.c1)}${rect(R.a, R.t0, R.b, R.t1)}'/>${b.slot('ghost', 'path', ' class="pen" style="stroke:#9aa5b8;stroke-width:1px;stroke-dasharray:3 4"')}${pen('tt', heat(900).fill, ';stroke-width:2px')}${pen('tp', '#7f8aa0', ';stroke-width:1.3px;stroke-dasharray:1.5 3')}${pen('ts', '#7f8aa0', ';stroke-width:1.4px')}${pen('tc', '#04204b', ';stroke-width:2px')}</g>${lab}${txt(R.b, R.t1 + 0.22, 'temperature, °C', 0.66, { tone: 'hi', anchor: 'end' })}${txt(R.b, R.c1 + 0.22, 'in the metal, %', 0.66, { tone: 'hi', anchor: 'end' })}${txt(xt(8.2), zC(2.35), 'carbon', 0.62, { tone: 'hi' })}${txt(xt(1.6), zC(0.55), 'silicon', 0.56)}${txt(xt(6.4), zC(0.16), 'phosphorus', 0.56)}<g transform="${b.planXZ(R.y)}">${b.slot('pens')}</g>`;
  b.box('recorder', R.x0, R.y - 1.3, R.z0, R.x1, R.y, R.z1, { r: 0, bevel: 0.12, n: 'paper', tone: 'hi', extra: face });
  b.group('rolls', [R.x0 + 3, R.y - 0.6, R.z1 + 0.5], () => { b.rod('roll', [R.x0 + 0.9, R.y - 0.65, R.z1 + 0.62], [R.x1 - 0.9, R.y - 0.65, R.z1 + 0.62], 0.5, { seams: [[0.3, 0.5], [R.x1 - R.x0 - 2.1, 0.5]] }); for (const x of [R.x0 + 0.55, R.x1 - 0.9]) b.box('cheek', x, R.y - 1.2, R.z1, x + 0.35, R.y - 0.1, R.z1 + 1.15, { r: 0 }); }, { n: 'paper' });
  b.dots([[R.x0 + 0.17, R.y, 1], [R.x1 - 0.17, R.y, 1]], 0.5);
}
