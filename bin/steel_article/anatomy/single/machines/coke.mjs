// Coke oven battery of the Schwelgern size. Two cuts: the last oven is opened along its middle (x = 0), and the front of the others is taken off just behind the doors (y = 9.2).
// What stands still is built here, what moves is in coke.live.js.
import { heat } from '../../house.mjs';
import { HL, Z0, Z1, ROOF, WIDE, PITCH, OVENS, YC, XC, XE, TOP, HOLES, GUIDE, HEAD, CAR, CY, TOWER, WHARF, LARRY, tone, across } from './coke.live.js';

export const TITLE = 'From coal to coke, one oven at a time';
export const LABEL = 'A coke oven battery, cut open. Twelve narrow ovens stand side by side between heated brick walls. The last one is open along its whole length and full of glowing coke. A ram on the right pushes the coke through a guide into a wagon on the left, the wagon rolls under a tower where water cools the load, and a car on the roof fills the empty oven with fresh coal.';
export const HINT = 'Press the button, or point at a part';
export const KEYS = 'Coke oven battery, cut open. Arrow keys name the parts one after the other, Escape ends it.';
export const CAPTION = 'When the coal is done, the doors at both ends come off, a ram pushes the glowing cake out and the wagon takes it under the quenching tower. The ovens are drawn to scale after those at Schwelgern in Duisburg, 20.8 metres long, 8.43 metres high and 59 centimetres wide, but only twelve of the 70 in one battery. Hours are pressed into seconds, the machines around the ovens are simplified, and the 70 metre tower is drawn far too small.';
export const USES = [];
export const VIEW = { width: 820, pad: 12, maxHeight: 700, points: [[-29, -28, -1.8], [-29, 25, -1.8], [10.6, -28, -1.8], [10.6, 25, -1.8], [XE, -11.4, 18.4], [TOWER, CY, 28], [0, -38.7, 9]], phone: [-22.5, -26.6, 15.5, 13.6] };
export const DEFS = '';
export const CSS = `.stl-one .gasflow{fill:none;stroke:#1c2b48;stroke-width:.9px;stroke-dasharray:4 6;stroke-linecap:round;vector-effect:non-scaling-stroke}
.stl-one .coalheap{--anatomy-shade-0:#4b566c;--anatomy-shade-1:#566178;--anatomy-shade-2:#616c84;--anatomy-shade-3:#6c778e;--anatomy-top:#77829a;--anatomy-faint:#566178}`;

const f2 = (v) => Math.round(v * 100) / 100, P2 = (pts, z = true) => pts.map(([a, h], i) => (i ? 'L' : 'M') + f2(a) + ' ' + f2(h)).join('') + (z ? 'Z' : ''), rect = (a, z0, b, z1) => P2([[a, z0], [b, z0], [b, z1], [a, z1]]);
const shape = (d, cls, x = '') => `<path class="ln ${cls}" d='${d}'${x}/>`, line = (d, t = 'lo') => `<path class="iso-line" data-tone="${t}" data-free="" d='${d}'/>`, named = (n, s) => `<g data-n="${n}">${s}</g>`, plain = (d, fill, x = '') => `<path d='${d}' style="fill:${fill}${x}"/>`;
// courses of brick in a rectangle, with staggered joints
function bricks(a, z0, b, z1, h, w) { let c = ''; let n = 0; for (let z = z0; z < z1 - 0.01; z += h, n++) { if (n) c += `M${f2(a)} ${f2(z)}H${f2(b)}`; for (let y = a + (n % 2 ? w / 2 : w); y < b - 0.05; y += w) c += `M${f2(y)} ${f2(z)}V${f2(Math.min(z1, z + h))}`; } return c; }
const lattice = (a, z0, b, z1, h) => { let d = ''; for (let z = z0 + h; z < z1 - 0.01; z += h) d += `M${f2(a)} ${f2(z)}H${f2(b)}`; for (let y = a + h; y < b - 0.01; y += h) d += `M${f2(y)} ${f2(z0)}V${f2(z1)}`; return d; };
const regen = (a, b) => { let o = ''; const n = 6; for (let i = 0; i < n; i++) o += plain(rect(a, 1 + (i * 3.2) / n, b, 1 + ((i + 1) * 3.2) / n), tone(heat, 330 + (i / (n - 1)) * 620, '#d5dbe5').fill); return o; };

export function build(b) {
  const { g, w, s, A } = b;
  b.base({ x0: -29, y0: -28, x1: 10.6, y1: 25, label: '93 m³', labelX: 4.6, ruler: { from: -27.6, to: 2.4, big: 10 } });
  b.emit('battery', [-9, 0, 7], battery(b), [...b.rec(A.box(w([XE, -HL, 0]), w([0, YC, Z0 - 0.02]), { name: 'coke.sole' }), { owner: 'coke.battery' }), ...b.rec(A.box(w([XE, -HL, Z0 - 0.02]), w([-0.45, YC, Z1]), { name: 'coke.ovens' }), { owner: 'coke.battery' }), ...b.rec(A.box(w([XE, -HL, Z1]), w([0, YC, ROOF]), { name: 'coke.roof' }), { owner: 'coke.battery' }), ...b.rec(A.box(w([XC, YC, 0]), w([0, HL, Z0 - 0.02]), { name: 'coke.sole' }), { owner: 'coke.battery' }), ...b.rec(A.box(w([XC, YC, Z0 - 0.02]), w([-0.45, HL, Z1]), { name: 'coke.ovens' }), { owner: 'coke.battery' }), ...b.rec(A.box(w([XC, YC, Z1]), w([0, HL, ROOF]), { name: 'coke.roof' }), { owner: 'coke.battery' })], { n: 'wall' });

  // --- doors: two shut ones, and the two halves of the open oven’s doors
  const doorArt = (x0, x1, y, dots = true) => { const xs = [x0, x1]; return b.line(b.seg(...[6.4, 8.6, 10.8, 12.8].map((z) => [[xs[0], y, z], [xs[1], y, z]])), 'lo') + (dots ? b.dots([6.4, 8.6, 10.8, 12.8].map((z) => [(x0 + x1) / 2, y, z]), 0.8, 'hi') : ''); };
  for (const i of [2, 1]) { const x = -i * PITCH; b.box('door', x - 0.42, HL, Z0 - 0.2, x + 0.42, HL + 0.36, Z1 - 0.1, { r: 0, bevel: 0.04, n: 'door', extra: doorArt(x - 0.42, x + 0.42, HL + 0.36) }); }
  for (const x of [-4, -2.4, -0.8]) b.box('stay', Math.max(XC, x - 0.13), HL, 0, x + 0.13, HL + 0.3, ROOF, { r: 0, tone: 'lo', n: 'wall' });
  b.moving('doorC', [-0.2, HL + 0.2, 9.5], [[0, 0, 0], [0, 0.55, 0], [-2.7, 0.55, 0]], () => b.box('doorhalf', -0.42, HL + 0.005, Z0 - 0.2, 0, HL + 0.36, Z1 - 0.1, { r: 0, tone: 'hi', extra: doorArt(-0.42, 0, HL + 0.36, false) }), { n: 'door', bias: 2 });
  b.moving('doorP', [-0.2, -HL - 0.2, 9.5], [[0, 0, 0], [0, -0.6, 0], [-2.7, -0.6, 0]], () => b.box('doorhalf', -0.42, -HL - 0.36, Z0 - 0.2, 0, -HL - 0.005, Z1 - 0.1, { r: 0, tone: 'hi' }), { n: 'door' });

  // --- roof: holes, rails, standpipes, gas main
  const lids = []; for (let i = 0; i < OVENS; i++) for (const y of HOLES) lids.push([-i * PITCH - (i ? 0 : 0.32), y, ROOF]);
  b.emit('lids', [-9, 0, ROOF], b.line(lids.map(([x, y, z]) => { const p = w([x, y, z]); return b.k.ring(p[0], p[1], 0.3 * s, p[2], b.P, 14); }).join(''), 'mid') + b.dots(lids, 0.5, 'lo') + b.line(b.seg(...[-8.7, -8.5, 8.75, 8.95].map((y) => [[XE, y, ROOF], [0, y, ROOF]])), 'lo'), b.rec(A.box(w([XE, -9, ROOF]), w([0, 9, ROOF + 0.02]), { name: 'coke.lids' })), { n: 'roof', bias: 0.5 });
  for (let i = OVENS - 1; i >= 0; i--) { const x = -i * PITCH - (i ? 0 : 0.3); b.group('standpipe', [x, -9.8, 16.4], () => { b.cyl('collar', x, -9.6, ROOF, ROOF + 0.3, 0.4, {}); b.cyl('pipe', x, -9.6, ROOF + 0.3, 17.1, 0.27, {}); b.bar('elbow', [x, -9.4, 17.3], [x, -10.75, 17.55], 0.5, 0.46, {}); }, { n: 'pipe' }); }
  b.turned('gasmain', [XE, -11.5, 17.6], [1, 0, 0], [[0, 0.78], [-XE, 0.78]], { n: 'main', seams: [3.1, 6.3, 9.5, 12.7, 15.9].map((q) => [q, 0.78]), extra: (Q) => `<path class="ln void" d="${b.G.circleOf(Q, -XE * s, 0.62 * s, b.P)}"/>` });
  for (const x of [-17, -9, -1]) b.box('strut', x - 0.15, -11.65, 0, x + 0.15, -11.35, 16.85, { r: 0, tone: 'lo', n: 'main' });

  // --- charging car, stands over the open oven at home, waits further along
  b.moving('larry', [-1.7, 0, 17.5], Array.from({ length: 6 }, (_, i) => [(LARRY * i) / 5, 0, 0]), () => {
    b.box('frame', -3.3, -8.9, ROOF + 0.55, -0.35, 9.1, ROOF + 1, { r: 0, bevel: 0.05 }); for (const y of [-8.6, 8.85]) for (const x of [-2.7, -1]) b.turned('wheel', [x, y - 0.12, ROOF + 0.3], [0, 1, 0], [[0, 0.3], [0.24, 0.3]], { tone: 'hi' });
    for (const y of HOLES) { b.turned('hopper', [-1.75, y, ROOF + 1], [0, 0, 1], [[0, 0.55], [1.1, 1.3], [2.9, 1.3], [2.9, 1.42], [3.1, 1.42]], { extra: (Q) => `<path class="ln" d="${b.G.circleOf(Q, 3.1 * s, 1.18 * s, b.P)}" style="fill:#5d6880;stroke:#1c2b48"/>`, seams: [[2, 1.3]] }); b.cyl('spout', -0.42, y, ROOF + 0.02, ROOF + 1.3, 0.24, {}); }
    b.box('cab', -3, -0.95, ROOF + 1, -0.9, 0.95, ROOF + 3, { r: 0.1, bevel: 0.05, tone: 'hi', extra: b.line(b.poly([[-0.9, -0.7, ROOF + 1.9], [-0.9, 0.7, ROOF + 1.9], [-0.9, 0.7, ROOF + 2.7], [-0.9, -0.7, ROOF + 2.7]], true) + b.poly([[-2.6, 0.95, ROOF + 1.9], [-1.2, 0.95, ROOF + 1.9], [-1.2, 0.95, ROOF + 2.7], [-2.6, 0.95, ROOF + 2.7]], true), 'lo') });
  }, { n: 'larry', bias: 2 });

  pusher(b); guide(b); wagon(b); tower(b);
  // wharf and what slides onto it
  const W = WHARF; b.plateX('wharf', [[W.y0, 0], [W.y1, 0], [W.y1, W.z1], [W.y0, W.z0]], W.x0, W.x1, { n: 'wharf', extra: b.line(Array.from({ length: 12 }, (_, i) => { const x = W.x0 + 0.45 + i * 0.9; return b.poly([[x, W.y0, W.z0], [x, W.y1, W.z1]]); }).join(''), 'faint') });
  b.live('spill', [-9, 21, 2.4], [A.box(w([W.x0, 17.9, 1.4]), w([W.x1, W.y1, 3.2]), { name: 'coke.spill' })], { n: 'wharf', bias: 4, owner: 'coke.wharf' }); // coke lies on the wharf, so both count as one
  // one charge of coal, true to scale: a cone of 93 m3
  const [HX, HY] = [5.4, -4.6]; b.turned('heap', [HX, HY, 0], [0, 0, 1], [[0, 4.9], [3.55, 0.12], [3.6, 0]], { c: 'coalheap', n: 'heap', tone: 'mid', extra: `<path class="iso-line" data-tone="faint" data-free="" d="` + Array.from({ length: 70 }, (_, i) => { /* lumps, meant to stand alone */ const e = (k) => { const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); }, t = -0.6 + 2.8 * e(1), r = 0.4 + 4.3 * Math.sqrt((i + e(2)) / 70), z = 3.6 * (1 - r / 4.9) + 0.05, x = HX + Math.cos(t) * r, y = HY + Math.sin(t) * r; return b.poly([[x, y, z], [x + 0.12, y - 0.1, z + 0.12], [x + 0.25, y - 0.2, z]]); }).join('') + '"/>' });
  b.man(-17.4, 11.2, 0); b.man(4.6, 3.4, 0); b.man(3.2, 8.6, 0); b.man(-5.6, 5.1, ROOF);
  return {};
}

// the whole block of brick: section across nine ovens, two shut fronts, the long cut through the last oven, the roof
function battery(b) {
  const { g, w, s } = b, zx = g.lay(w([0, YC, 0]), [s, 0, 0], [0, 0, s]), zy = g.lay(w([0, 0, 0]), [0, s, 0], [0, 0, s]), HOURS = [17, 5, 23, 10, 1.5, 20, 13, 7, 25];
  // section across: slots between heated walls
  let a = shape(rect(XE, 0, XC, ROOF), 'cut') + shape(rect(XE, 0, XC, 0.7), 'cut2') + named('wall', line(bricks(XE, 0.7, XC, ROOF, 0.6, 0.8)));
  for (let i = 3; i <= OVENS; i++) { const x = -(i - 0.5) * PITCH; if (x < XC - 0.3 && x > XE + 0.5) a += named('regen', regen(x - 0.52, x + 0.52) + shape(rect(x - 0.52, 1, x + 0.52, 4.2), '') + line(lattice(x - 0.52, 1, x + 0.52, 4.2, 0.35))) + named('flue', `<path class="hl" d='${rect(x - 0.24, 5.9, x + 0.24, 13.1)}' style="fill:${heat(1270).fill};stroke:${heat(1270).edge}"/>`); }
  for (let i = 3; i < OVENS; i++) { const x = -i * PITCH, hr = HOURS[i - 3]; let q = plain(rect(x - WIDE / 2, Z0, x + WIDE / 2, Z1), '#e9ecf2'); const n = 6; for (let k = n; k > 0; k--) { const u = k / n; q += plain(rect(x - (WIDE / 2) * u, Z0, x + (WIDE / 2) * u, TOP), tone(heat, across(hr, (k - 0.5) / n)).fill); } a += named('slots', q + shape(rect(x - WIDE / 2, Z0, x + WIDE / 2, Z1), '') + line(P2([[x - WIDE / 2, TOP], [x + WIDE / 2, TOP]], false), 'mid')); }
  a += b.slot('flames', 'path', ` class="hl" style="fill:none;stroke:${heat(1650).core};stroke-width:1.1px" pointer-events="none"`);
  // the long cut
  let c = shape(rect(-HL, 0, HL, ROOF), 'cut') + shape(rect(-HL, 0, HL, 0.7), 'cut2') + named('wall', line(bricks(-HL, 4.2, HL, Z0, 0.4, 1.1) + bricks(-HL, Z1, HL, ROOF, 0.49, 1.1) + P2([[-HL, 4.2], [HL, 4.2]], false)));
  for (const [p, q] of [[-10, -0.3], [0.3, 10]]) c += named('regen', regen(p, q) + shape(rect(p, 1, q, 4.2), '') + line(lattice(p, 1, q, 4.2, 0.4)));
  const wall = heat(960); let empty = plain(rect(-HL, Z0, HL, Z1), wall.fill, ';fill-opacity:.8') + `<path class="hl" d='${bricks(-HL, Z0, HL, Z1, 0.62, 1.25)}' style="fill:none;stroke:${wall.edge};stroke-opacity:.45"/>`;
  c += named('cake', empty);
  for (const y of HOLES) c += named('roof', shape(rect(y - 0.22, Z1, y + 0.22, ROOF), 'void')); c += named('pipe', shape(rect(-9.85, Z1, -9.35, ROOF), 'void'));
  c = `<g transform="${zy}">${c}</g><g data-n="cake">${b.slot('slotface')}</g><g transform="${zy}">${shape(P2([[-HL, Z0], [HL, Z0]], false) + P2([[-HL, Z1], [HL, Z1]], false), '')}${b.slot('gas', 'path', ` class="gasflow" d="M9.6 13.35C4 13.2 -4 13.6 -8.6 13.4Q-9.6 13.4 -9.6 14.4V15.3" pointer-events="none"`)}</g>`;
  // front with the shut doors, roof
  const face = (pts, cls) => `<path class="${cls}" ${cls === 'iso-top' ? '' : 'data-shade="3" '}d="${b.poly(pts, true)}"/>` + b.line(b.poly(pts, true), 'hi'), roof = [[XE, -HL, ROOF], [0, -HL, ROOF], [0, HL, ROOF], [XC, HL, ROOF], [XC, YC, ROOF], [XE, YC, ROOF]];
  let fr = face([[XC, HL, 0], [0, HL, 0], [0, HL, ROOF], [XC, HL, ROOF]], 'iso-shade') + b.line(Array.from({ length: 20 }, (_, i) => b.poly([[XC, HL, 0.7 + i * 0.72], [0, HL, 0.7 + i * 0.72]])).join(''), 'faint');
  return `<g transform="${zx}">${a}</g>${fr}${c}<g data-n="roof">${face(roof, 'iso-top')}</g>`;
}

function pusher(b) {
  const { w, s, A } = b, H = HEAD, LEN = 26.4;
  b.group('rails', [2, -19, 0], () => { for (const y of [-14.4, -23.6]) b.box('rail', -8, y - 0.1, 0, 8.6, y + 0.1, 0.3, { r: 0 }); }, { n: 'pusher', bias: -40, sort: false });
  b.group('carriage', [-2, -19, 1.4], () => { for (const y of [-14.4, -23.6]) for (const x of [-4.6, -3.4, 0.2, 1.4]) b.turned('wheel', [x, y - 0.18, 0.72], [0, 1, 0], [[0, 0.42], [0.36, 0.42]], { tone: 'hi' }); b.box('bed', -5.6, -25, 1.14, 2.2, -12.9, 1.9, { r: 0, bevel: 0.06 }); }, { n: 'pusher' });
  b.box('house', -5.3, -24.2, 1.9, -1.5, -15.6, 8, { r: 0, bevel: 0.08, n: 'pusher', extra: b.line(Array.from({ length: 6 }, (_, i) => b.poly([[-1.5, -23.4 + i * 1.3, 5.6], [-1.5, -22.5 + i * 1.3, 5.6], [-1.5, -22.5 + i * 1.3, 7], [-1.5, -23.4 + i * 1.3, 7]], true)).join(''), 'mid') + b.line(b.seg([[-1.5, -24.2, 4.4], [-1.5, -15.6, 4.4]]), 'lo') });
  b.railing('rail', [[-5.1, -15.8], [-1.7, -15.8], [-1.7, -24]], 8, { step: 1.4, n: 'pusher' });
  for (const y of [-14, -18.8, -23.6]) { for (const x of [-0.75, 0.45]) b.box('post', x, y - 0.2, 1.9, x + 0.3, y + 0.2, 7.7, { r: 0, n: 'pusher' }); b.box('crossbeam', -0.75, y - 0.2, 7.7, 0.75, y + 0.2, 8, { r: 0, n: 'pusher' }); b.turned('roller', [-0.4, y, 8.16], [1, 0, 0], [[0, 0.16], [0.4, 0.16]], { tone: 'hi', n: 'pusher' }); }
  b.moving('ram', [-0.1, H - 12, 8.9], Array.from({ length: 9 }, (_, i) => [0, ((GUIDE[1] - HEAD) * i) / 8, 0]), () => {
    b.box('beam', -0.25, H - LEN - 0.4, 8.33, 0, H - 0.35, 9.5, { r: 0, tone: 'hi', extra: b.line(Array.from({ length: 33 }, (_, i) => b.poly([[0, H - 0.9 - i * 0.78, 8.33], [0, H - 0.9 - i * 0.78, 8.55]])).join('') + b.seg([[0, H - LEN - 0.4, 8.55], [0, H - 0.35, 8.55]], [[0, H - 0.35, 8.33], [0, H - 0.35, 9.5]]), 'lo') });
    b.bar('braceup', [-0.13, H - 3.2, 9.5], [-0.13, H - 0.45, 12.2], 0.2, 0.24, {}); b.bar('bracelow', [-0.13, H - 1.85, 8.24], [-0.13, H - 0.45, 6.4], 0.2, 0.24, {});
    b.box('head', -0.27, H - 0.35, Z0 + 0.15, 0, H, TOP + 0.1, { r: 0, tone: 'hi', extra: b.line(b.seg(...[6.6, 8, 9.8, 11.4].map((z) => [[0, H - 0.35, z], [0, H, z]])), 'lo') });
  }, { n: 'ram', bias: 3 });
}

function guide(b) {
  const [y0, y1] = GUIDE;
  b.group('guide', [-1, (y0 + y1) / 2, 6], () => {
    for (const x of [-2.9, -0.45]) for (const y of [y0, y1 - 0.3]) b.box('leg', x, y, 0, x + 0.3, y + 0.3, Z0 - 0.55, { r: 0, tone: 'lo' });
    b.box('floor', -3, y0, Z0 - 0.55, 0, y1, Z0 - 0.02, { r: 0, bevel: 0.04 });
    b.box('plate', -0.75, y0, Z0 - 0.02, -0.4, y1, Z1 - 0.2, { r: 0, tone: 'hi', extra: b.line(b.seg(...[7, 8.6, 10.2, 11.8].map((z) => [[-0.4, y0, z], [-0.4, y1, z]])), 'lo') });
    b.box('head', -3, y0, Z1 - 0.2, 0, y1, Z1 + 0.25, { r: 0, bevel: 0.04 });
    for (const y of [y0, y1 - 0.25]) b.box('post', -3, y, Z0 - 0.02, -2.7, y + 0.25, Z1 - 0.2, { r: 0, tone: 'lo' });
  }, { n: 'guide' });
  b.live('cakeout', [-0.1, 12.6, 8], [b.A.box(b.w([-0.33, HL + 0.4, Z0]), b.w([0, y1, TOP + 0.6]), { name: 'coke.cakeout' }), b.A.box(b.w([-0.7, y1, 5.2]), b.w([0.1, 15, TOP]), { name: 'coke.fall' })], { n: 'glow', bias: 6 });
}

function wagon(b) {
  const { w, s, A, g } = b, X = CAR, x0 = X - 5.2, x1 = X + 5.2, y0 = CY - 2.2, y1 = CY + 2.2, face = (pts, t, l = 'mid') => `<path class="iso-shade" data-shade="${t}" d="${b.poly(pts, true)}"/>` + b.line(b.poly(pts, true), l);
  b.group('track', [-9, CY, 0], () => { for (let x = -28.2; x < 9.4; x += 0.95) b.box('sleeper', x, CY - 2, 0, x + 0.36, CY + 2, 0.14, { r: 0, tone: 'lo' }); for (const y of [CY - 1.45, CY + 1.3]) b.box('rail', -28.4, y, 0.14, 9.6, y + 0.15, 0.36, { r: 0 }); }, { bias: -60, n: 'car', sort: false });
  const way = Array.from({ length: 8 }, (_, i) => [-3 * i, 0, 0]);
  b.moving('car', [X + 1.5, CY, 2.6], way, () => {
    for (const x of [X - 4, X - 2.9, X + 2.9, X + 4, X + 6.8, X + 9]) b.turned('wheel', [x, CY + 1.27, 0.76], [0, 1, 0], [[0, 0.4], [0.22, 0.4]], { tone: 'hi' });
    b.box('chassis', x0, y0 + 0.4, 1.14, x1, y1 - 0.4, 1.6, { r: 0, bevel: 0.04 });
    // hopper: back wall, left end and sloping floor from inside, the load, then the right end and the flap
    const inside = face([[x0, y0, 1.7], [x1, y0, 1.7], [x1, y0, 5.1], [x0, y0, 5.1]], 1) + face([[x0, y0, 1.7], [x0, y1, 1.7], [x0, y1, 4.8], [x0, y0, 5.1]], 0) + face([[x0, y0, 3.1], [x1, y0, 3.1], [x1, y1, 1.95], [x0, y1, 1.95]], 2);
    const end = face([[x1, y0, 1.6], [x1, y1, 1.6], [x1, y1, 4.8], [x1, y0, 5.1]], 1, 'hi') + b.line(b.seg(...[-1.1, 0, 1.1].map((v) => [[x1, CY + v, 1.6], [x1, CY + v, 4.95 - v * 0.07]])), 'lo');
    b.emit('hopper', [X, CY, 3.4], `${inside}<g data-n="glow">${b.slot('load')}</g>${end}${b.slot('flap')}`, b.rec(A.box(w([x0, y0, 1.6]), w([x1, y1, 5.1]), { name: 'coke.hopper' })), {});
    b.group('loco', [X + 7.9, CY, 2.5], () => { b.box('frame', X + 5.7, CY - 1.7, 1.14, X + 10, CY + 1.7, 1.6, { r: 0 }); b.box('hood', X + 5.9, CY - 1.3, 1.6, X + 7.9, CY + 1.3, 3.2, { r: 0.15, bevel: 0.06, extra: b.line(b.seg(...[0, 0.25, 0.5, 0.75, 1].map((v) => [[X + 6.4 + v, CY + 1.3, 1.9], [X + 6.4 + v, CY + 1.3, 2.8]])), 'lo') }); b.box('cab', X + 7.9, CY - 1.5, 1.6, X + 9.8, CY + 1.5, 4.6, { r: 0.1, bevel: 0.06, tone: 'hi', extra: b.line(b.poly([[X + 9.8, CY - 1.1, 3.2], [X + 9.8, CY + 1.1, 3.2], [X + 9.8, CY + 1.1, 4.2], [X + 9.8, CY - 1.1, 4.2]], true) + b.poly([[X + 8.2, CY + 1.5, 3.2], [X + 9.5, CY + 1.5, 3.2], [X + 9.5, CY + 1.5, 4.2], [X + 8.2, CY + 1.5, 4.2]], true), 'mid') }); b.box('coupling', X + 5.2, CY - 0.2, 1.2, X + 5.7, CY + 0.2, 1.5, { r: 0 }); }, {});
  }, { n: 'car', bias: 0 });
}

function tower(b) {
  const { w, s, A } = b, T = TOWER, x0 = T - 5.9, x1 = T + 5.9, y0 = CY - 3.1, y1 = CY + 3.1, z0 = 9.4, z1 = 18.6;
  for (const [y, nm] of [[y0, 'legback'], [y1 - 0.7, 'legfront']]) for (const x of [x0, x1 - 0.7]) b.box(nm, x, y, 0, x + 0.7, y + 0.7, z0, { r: 0, n: 'tower' });
  const lo = [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], hi = [[x0 + 1.2, y0 + 0.6, z1], [x1 - 1.2, y0 + 0.6, z1], [x1 - 1.2, y1 - 0.6, z1], [x0 + 1.2, y1 - 0.6, z1]], at = (i, u) => lo[i].map((v, j) => v + (hi[i][j] - v) * u), hole = hi.map(([x, y, z]) => [x + (x < T ? 0.4 : -0.4), y + (y < CY ? 0.4 : -0.4), z]);
  b.mesh('tower', [hi, ...[0, 1, 2, 3].map((i) => [lo[i], lo[(i + 1) % 4], hi[(i + 1) % 4], hi[i]])], { n: 'tower', tone: 'mid', shapes: b.rec(A.box(w([x0 + 0.6, y0 + 0.3, z0]), w([x1 - 0.6, y1 - 0.3, z1]), { name: 'coke.tower' })), inner: b.line(Array.from({ length: 11 }, (_, i) => b.poly([at(3, (i + 1) / 12), at(2, (i + 1) / 12), at(1, (i + 1) / 12)])).join(''), 'faint') + b.line([0.25, 0.5, 0.75].map((v) => b.poly([0, 1].map((e) => at(3, e).map((q, j) => q + (at(2, e)[j] - q) * v)))).join('') + b.poly([at(2, 0), at(2, 1)]), 'lo'), extra: `<path class="ln cut2" d="${b.poly(hi, true)}"/><path class="ln" style="fill:#9aa4b5" d="${b.poly(hole, true)}"/>` });
  b.live('water', [T, CY, 6], [A.box(w([T - 5, CY - 1.9, 5.2]), w([T + 5, CY + 1.9, 9.3]), { name: 'coke.water' })], { n: 'water', bias: 3 });
  b.live('steam', [T, CY, 21], [A.box(w([T - 4, CY - 2, z1]), w([T + 4, CY + 2, 26]), { name: 'coke.steam' })], { n: 'steam', bias: 40 });
}
