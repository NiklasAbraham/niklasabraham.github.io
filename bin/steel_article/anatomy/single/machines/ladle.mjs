// Ladle furnace and vacuum plant on one plate. What stands still is built here, what moves is in ladle.live.js.
import { heat, heatTones } from '../../house.mjs';
import { bound } from '../geo.mjs';
import { XL, XR, LADZ, ROD, TIP, RODL, UPR, LIDZ, UPL, LIFT, VES, VZ, VWALL, VFLOOR, LEG, TIPZ, CHUTE, pot, skin } from './ladle.live.js';

export const TITLE = 'Two machines for the last touches';
export const LABEL = 'Two machines for liquid steel, cut open. Left a ladle under a roof with three dark electrodes, whose arcs burn above the glowing steel while lumps of alloy slide in and gas bubbles rise from the floor. Right a second ladle, lifted so that two tubes of a tall brick-lined vessel dip into it. Steel stands in the tubes and boils on the floor of the vessel, going up through one tube and down through the other.';
export const HINT = 'Press a button, or point at a part';
export const KEYS = 'Ladle furnace and vacuum plant, cut open. Arrow keys name the parts one after the other, Escape ends it.';
export const CAPTION = 'Left: the ladle furnace, where arcs replace the heat that is lost while the alloys go in and gas stirs from below. Right: a vacuum plant. The vacuum draws steel up into the vessel, where it boils. Gas blown into one tube keeps it going round, and it runs back through the other. The ladles, for 320 tonnes, are drawn to scale, 4.9 metres across; the machines around them are sized by eye and simplified, the electrodes stand in a row, and the layer of steel in the vessel, the bubbles and the lumps are drawn larger than they are.';
export const USES = [];
export const VIEW = { width: 820, pad: 10, maxHeight: 770, points: [[-13.6, -9.2, -1.6], [-13.6, 5.4, -1.6], [13.6, -9.2, -1.6], [13.6, 5.4, -1.6], [XL, -5.6, 17.6], [XR, 0, 20]], phone: [-12.9, -20, 2.1, 6.4] };
export const DEFS = '';
export const CSS = `
.stl-one .inner{--anatomy-shade-0:#c3cad6;--anatomy-shade-1:#ccd2dd;--anatomy-shade-2:#d6dbe4;--anatomy-shade-3:#dfe3ea;--anatomy-top:#e6eaf0}
.stl-one .warm{--anatomy-shade-0:#f0b36f;--anatomy-shade-1:#f2bd82;--anatomy-shade-2:#f5c997;--anatomy-shade-3:#f8d4a9;--anatomy-top:#f9dbb6}
.stl-one .coal{--anatomy-paper:#5d6880;--anatomy-shade-0:#4a5670;--anatomy-shade-1:#56627b;--anatomy-shade-2:#66728b;--anatomy-shade-3:#7a869d;--anatomy-top:#8d97a9;--anatomy-faint:#66728b}
.stl-one .flowline{fill:none;stroke:#1c2b48;stroke-width:1px;stroke-dasharray:4 6;stroke-linecap:round;vector-effect:non-scaling-stroke;pointer-events:none}`;

export function build(b) {
  const { g, w, s, A } = b, box = (n, x0, y0, z0, x1, y1, z1, o = {}) => b.box(n, x0, y0, z0, x1, y1, z1, { r: 0, ...o }), m = bound(g, [0, 0, 0], s, {}, { html() {}, attr() {}, move() {} }, heat, heatTones), P = (l) => l.map(([x, z], i) => (i ? 'L' : 'M') + (Math.round(x * 100) / 100) + ' ' + (Math.round(z * 100) / 100)).join('') + 'Z';
  const flowOf = (key, pts) => { b.emit(key, pts[Math.floor(pts.length / 2)], b.slot(key, 'path', ` class="flowline" d="${g.path(pts.map(b.S))}"`), b.rec(A.tube(pts.map(w), 0.03 * s, { name: `ladle.${key}` }), { touch: ['ladle.duct', 'ladle.gaspipe', 'ladle.hose', 'ladle.suction'] }), { bias: 30 }); };
  b.base({ x0: -13.6, y0: -9.2, x1: 13.6, y1: 5.4, label: '320 t', ruler: { from: -12.8, to: 7.2, big: 5 }, labelX: 9.2 });
  b.group('track', [0, 0, 0], () => { for (let x = -13; x < 13; x += 0.8) b.box('sleeper', x, -1.75, 0, x + 0.3, 1.75, 0.14, { r: 0, tone: 'lo' }); for (const y of [-1.45, 1.3]) b.box('rail', -13.2, y, 0.14, 13.2, y + 0.15, 0.34, { r: 0 }); }, { bias: -60, n: 'track', sort: false });
  for (const X of [XL, XR]) { b.group('car', [X, 0, 0.9], () => { b.box('frame', X - 2.75, -1.75, 0.72, X + 2.75, 1.4, 1.16, { r: 0, bevel: 0.05, tone: 'mid', extra: b.dots([-2.4, -1.2, 0, 1.2, 2.4].map((d) => [X + d, 1.4, 0.94]), 0.6) }); for (const d of [-1.9, -1.0, 1.0, 1.9]) b.turned('wheel', [X + d, 1.2, 0.7], [0, 1, 0], [[0, 0.36], [0.2, 0.36]], { tone: 'hi', extra: (Q) => b.line(b.G.circleOf(Q, 0.2 * s, 0.14 * s, b.P), 'mid') }); }, { n: 'track' }); }
  for (const x of [-1.95, 1.5]) box('cradle', XL + x, -1.2, 1.16, XL + x + 0.45, 0.25, LADZ, { n: 'track' });

  // ------------------------------------------------ ladle furnace
  b.live('lad1', [XL, 0, 3], [A.box(w([XL - 2.7, -2.7, LADZ]), w([XL + 2.7, 0.01, 7.03]))], { n: 'ladle', bias: 1 });
  // roof: half of a cooled cone with sleeves for the electrodes and a funnel for the alloys
  b.moving('lid', [XL, -1, LIDZ + 0.6], [[0, 0, 0], [0, 0, UPL]], () => {
    const Q = { o: w([XL, 0, LIDZ]), a: [0, 0, 1], u: [1, 0, 0], v: [0, 1, 0] }, out = [[0, 2.55], [0.34, 2.55], [1.35, 1.5], [1.5, 1.35], [1.5, 0]], inn = [[1.2, 0], [1.2, 1.3], [0.24, 2.25], [0, 2.25]], tubes = []; for (let i = 0; i <= 22; i++) { const t = Math.PI * (1 + i / 22), c = Math.cos(t), d = Math.sin(t); tubes.push(b.poly([[XL + c * 2.55, d * 2.55, LIDZ + 0.34], [XL + c * 1.5, d * 1.5, LIDZ + 1.35]])); }
    b.emit('roof', [XL, -1.6, LIDZ + 0.7], skin(m, Q, inn, Math.PI, 2 * Math.PI, 22, 'inner') + skin(m, Q, out, Math.PI, 2 * Math.PI, 22) + b.line(tubes.join(''), 'faint') + `<g transform="${b.planXZ(0)}"><path class="ln metal" d='${P([[XL - 2.55, LIDZ], [XL - 2.55, LIDZ + 0.34], [XL - 1.5, LIDZ + 1.35], [XL - 1.35, LIDZ + 1.5], [XL + 1.35, LIDZ + 1.5], [XL + 1.5, LIDZ + 1.35], [XL + 2.55, LIDZ + 0.34], [XL + 2.55, LIDZ], [XL + 2.25, LIDZ], [XL + 2.25, LIDZ + 0.24], [XL + 1.3, LIDZ + 1.2], [XL - 1.3, LIDZ + 1.2], [XL - 2.25, LIDZ + 0.24], [XL - 2.25, LIDZ]])}'/>${[-ROD, 0, ROD].map((e) => `<path class="ln cut" d='${P([[XL + e - 0.36, LIDZ + 1.2], [XL + e + 0.36, LIDZ + 1.2], [XL + e + 0.36, LIDZ + 1.72], [XL + e - 0.36, LIDZ + 1.72]])}'/>`).join('')}</g>`, b.rec(A.box(w([XL - 2.5, -2.5, LIDZ]), w([XL + 2.5, 0, LIDZ + 1.5]), { name: 'ladle.roof' })));
    b.turned('funnel', [XL + 1.0, -0.85, LIDZ + 1.3], [0, 0, 1], [[0, 0.24], [0.3, 0.24], [0.75, 0.55], [0.85, 0.55]], { tone: 'hi', extra: (F) => `<path class="ln void" d="${b.G.circleOf(F, 0.85 * s, 0.45 * s, b.P)}"/>`, bias: 40 });
    for (const x of [-1.75, 1.45]) b.box('arm', XL + x, -5.35, LIDZ + 0.75, XL + x + 0.3, -1.7, LIDZ + 1.1, { r: 0 }); b.box('yoke', XL - 1.8, -5.35, LIDZ + 0.4, XL + 1.8, -5.1, LIDZ + 1.4, { r: 0, tone: 'hi' });
  }, { n: 'roof', bias: 2 });
  b.moving('rods', [XL, 0, 10], [[0, 0, 0], [0, 0, UPR]], () => { const top = TIP + RODL, za = top - 1.35; b.box('carriage', XL - 1.3, -5.35, za - 0.55, XL + 1.3, -5.05, za + 0.55, { r: 0, tone: 'hi', extra: b.dots([-1.1, -0.4, 0.4, 1.1].flatMap((d) => [[XL + d, -5.05, za - 0.4], [XL + d, -5.05, za + 0.4]]), 0.6) }); for (const e of [-ROD, 0, ROD]) { const x = XL + e; b.box('arm', x - 0.15, -5.05, za - 0.2, x + 0.15, -0.3, za + 0.2, { r: 0 }); b.cyl('rod', x, 0.03, TIP, top, 0.24, { c: 'coal', tone: 'hi', seams: [[2.4, 0.24], [4.8, 0.24]] }); b.cyl('clamp', x, 0.03, za - 0.32, za + 0.32, 0.37, { tone: 'hi', bias: 3, touch: 'ladle.rod' }); } }, { n: 'rods', bias: 14 });
  // mast, transformer house with its bushings
  for (const x of [-1.25, 0.8]) box('mast', XL + x, -6, 0.5, XL + x + 0.45, -5.4, 16.4, { n: 'mast', tone: 'mid', inner: b.line(Array.from({ length: 31 }, (_, i) => b.poly([[XL + x + 0.1, -5.4, 0.9 + i * 0.5], [XL + x + 0.35, -5.4, 0.9 + i * 0.5]])).join(''), 'faint') });
  box('head', XL - 1.45, -6.1, 16.4, XL + 1.45, -5.3, 17, { n: 'mast', bevel: 0.08 }); box('mastfoot', XL - 1.6, -6.2, 0, XL + 1.6, -5.2, 0.5, { n: 'mast', tone: 'lo' });
  const hx0 = -12.8, hx1 = -4.7; box('house', hx0, -8.8, 0, hx1, -6.35, 7.4, { n: 'house', bevel: 0.1, inner: b.line([1.8, 3.6, 5.4].map((z) => b.poly([[hx0, -6.35, z], [hx1, -6.35, z], [hx1, -8.8, z]])).join('') + Array.from({ length: 7 }, (_, i) => b.poly([[hx0 + 1.15 * (i + 0.5), -6.35, 0], [hx0 + 1.15 * (i + 0.5), -6.35, 7.4]])).join(''), 'faint'), extra: b.line(b.poly([[hx1, -8.2, 0.2], [hx1, -8.2, 2.4], [hx1, -7.2, 2.4], [hx1, -7.2, 0.2]], true), 'mid') });
  for (const e of [-ROD, 0, ROD]) b.turned('bushing', [XL + e * 0.75, -6.7, 7.4], [0, 0, 1], [[0, 0.3], [0.2, 0.3], [0.2, 0.17], [0.45, 0.25], [0.6, 0.17], [0.8, 0.25], [0.95, 0.15], [1.2, 0.15]], { n: 'house', tone: 'mid' });
  b.group('fins', [-11.3, -7.6, 8], () => { for (let i = 0; i < 5; i++) b.box('fin', -12.4 + i * 0.42, -8.4, 7.4, -12.18 + i * 0.42, -6.8, 8.8, { r: 0 }); }, { n: 'house' });
  b.live('cables', [XL, -5.4, 10], [A.box(w([XL - 0.78, -6.75, 8.59]), w([XL + 0.78, -5.4, 15.6]))], { n: 'cable', bias: 4 });
  // alloy bins on their stand, belt and chute
  for (const [x, y] of [[-5.1, -5.9], [-0.7, -5.9], [-5.1, -3.9], [-0.7, -3.9]]) box('col', x - 0.2, y - 0.2, 0, x + 0.2, y + 0.2, 11, { n: 'bins', tone: 'lo' });
  b.group('brace', [-2.9, -3.9, 6], () => { b.bar('b1', [-4.835, -3.9, 1.05], [-0.965, -3.9, 5.35], 0.12, 0.2); b.bar('b2', [-4.835, -3.9, 10.15], [-0.965, -3.9, 5.85], 0.12, 0.2); }, { n: 'bins' });
  box('stand', -5.4, -6.2, 11, -0.4, -3.6, 11.35, { n: 'bins' }); box('belt', -4.95, -5, 11.35, -0.6, -4.1, 11.75, { n: 'bins', tone: 'mid' });
  for (const x of [-4.2, -2.7, -1.2]) b.turned('bin', [x, -4.55, 11.75], [0, 0, 1], [[0, 0.22], [0.35, 0.22], [1.15, 0.7], [2.9, 0.7], [2.9, 0.76], [3, 0.76]], { n: 'bins', tone: 'hi', seams: [[1.7, 0.7], [2.3, 0.7]], extra: (F) => `<path class="ln" style="fill:#8d97a9" d="${b.G.circleOf(F, 3 * s, 0.64 * s, b.P)}"/>${b.dots(Array.from({ length: 9 }, (_, i) => [x + Math.cos(i * 2.4) * 0.09 * (i + 0.5) * 0.7, -4.55 + Math.sin(i * 2.4) * 0.09 * (i + 0.5) * 0.7, 14.75]), 0.9, 'hi')}` });
  b.bar('chute', [CHUTE[0][0], CHUTE[0][1], CHUTE[0][2] - 0.1], [CHUTE[1][0], CHUTE[1][1], CHUTE[1][2] - 0.1], 0.6, 0.2, { n: 'chute', tone: 'hi', bias: 6 });
  b.live('lumps', [-5.6, -2, 11], [A.tube([w([-5.0, -4.4, 12.3]), w([-6.4, -1.3, 10.7]), w([XL + 1, -0.75, 9.2])], 0.2 * s)], { n: 'chute', bias: 20, owner: 'ladle.chute' });
  // argon: bottles, hose to the car
  b.group('bottles', [-12.2, 3.6, 0.8], () => { b.box('rack', -12.9, 3.1, 0, -11.5, 3.95, 0.16, { r: 0 }); for (let i = 0; i < 4; i++) for (const y of [3.32, 3.72]) b.turned('bottle', [-12.7 + i * 0.33, y, 0.16], [0, 0, 1], [[0, 0.14], [1.25, 0.14], [1.4, 0.07], [1.55, 0.07]], { tone: 'mid' }); }, { n: 'plug' });
  const hose = [[-11.57, 3.72, 0.6], [-10.9, 3.4, 0.14], [XL + 0.65, 3.3, 0.14], [XL + 0.65, 2.2, 0.14], [XL + 0.65, 2.2, 0.94], [XL + 0.65, 1.4, 0.94]]; b.pipe('hose', hose, 0.075, { n: 'plug', bend: 0.3, max: 60, limp: true }); flowOf('argon1', hose.slice(1));
  b.man(-10.4, 4.5, 0); b.man(-3.2, 3.2, 0);

  // ------------------------------------------------ vacuum plant
  b.live('lad2', [XR, 0, 3], [0, 1.1, LIFT].map((z) => A.box(w([XR - 2.7, -2.7, 1.16 + z]), w([XR + 2.7, 0.01, 7.03 + z]))), { n: 'ladle', bias: 1, owner: 'ladle.lad2' });
  const v = pot(m, { o: [XR, VZ], outer: VES, wall: VWALL, floor: VFLOOR, n: 24, course: 0.46, names: { wall: 'lining' }, cls: 'inner' }).svg, inner = [[VFLOOR, 0], ...VES.map(([q, r]) => [Math.max(q, VFLOOR), r - VWALL])].reverse(), VQ = { o: w([XR, 0, VZ]), a: [0, 0, 1], u: [1, 0, 0], v: [0, 1, 0] };
  b.emit('vessel', [XR, -0.8, VZ + 4], v.replace(/(<g class="inner">[^]*?<\/g>)/, (q) => `${q}<g data-k="glow">${skin(m, VQ, inner, Math.PI, 2 * Math.PI, 24, 'warm')}</g>`), b.rec(A.box(w([XR - 1.75, -1.75, VZ]), w([XR + 1.75, 0, VZ + 8.2]), { name: 'ladle.vessel' })), { n: 'vessel', bias: 3 });
  b.live('melt', [XR, 0.1, VZ], [A.box(w([XR - 1.45, -0.5, TIPZ]), w([XR + 1.45, 0.03, VZ + 0.02])), A.box(w([XR - 1.3, -0.1, VZ + VFLOOR]), w([XR + 1.3, 0.03, VZ + 2.6]))], { n: 'vessel', bias: 130, owner: 'ladle.melt' });
  // platform that carries it
  const dz = 11, X0 = 1.5, X1 = 9.3, Y0 = -6.3, Y1 = -1.8; for (const [x, y] of [[X0 + 0.4, Y0 + 0.4], [X1 - 0.4, Y0 + 0.4], [X0 + 0.4, Y1 - 0.4], [X1 - 0.4, Y1 - 0.4]]) box('col', x - 0.27, y - 0.27, 0, x + 0.27, y + 0.27, dz, { n: 'deck', tone: 'lo' });
  box('deck', X0, Y0, dz, X1, Y1, dz + 0.4, { n: 'deck', bevel: 0.05, extra: b.line(b.seg(...[-5.1, -4, -2.9].map((y) => [[X0, y, dz + 0.4], [X1, y, dz + 0.4]])), 'faint') + b.dots(Array.from({ length: 13 }, (_, i) => [X0 + 0.3 + i * 0.6, Y1, dz + 0.2]), 0.5) });
  b.railing('rail', [[X1 - 0.1, Y1 - 0.1], [X1 - 0.1, Y0 + 0.1]], dz + 0.4, { step: 1.2, n: 'deck' }); b.railing('rail', [[X0 + 0.1, Y1 - 0.1], [3.1, Y1 - 0.1]], dz + 0.4, { step: 1.2, n: 'deck' });
  for (const [d0, d1, bi] of [[190, 314, -20], [314, 360, 8]]) b.sector('collar', XR, 0, dz + 0.4, dz + 0.85, 1.76, 2.3, d0, d1, { n: 'deck', bias: bi, touch: 'ladle.vessel' });
  b.man(8.3, -3.2, dz + 0.4); b.man(2.4, -4.6, dz + 0.4);
  // suction pipe, dust catcher, pumps
  const DX = 11.4, DY = -3.4; b.pipe('duct', [[XR, 0, VZ + 8.42], [XR, 0, VZ + 10.2], [DX, DY, VZ + 8.3], [DX, DY, 13.7]], 0.62, { n: 'duct', bend: 1.1, max: 16, touch: ['ladle.vessel', 'ladle.catcher'] });
  b.turned('flange', [XR, 0, VZ + 8.2], [0, 0, 1], [[0, 0.95], [0.22, 0.95]], { n: 'duct', tone: 'hi', bias: -14, touch: ['ladle.vessel', 'ladle.duct'] });
  flowOf('suck', [[XR, 0.62, VZ + 8.7], [XR + 0.05, 0.62, VZ + 9.6], [XR + 0.8, 0.2, VZ + 10.25], [DX - 1.1, DY + 1.15, VZ + 8.75], [DX - 0.15, DY + 0.62, VZ + 7.8], [DX, DY + 0.62, 13.9]]);
  b.turned('catcher', [DX, DY, 3.2], [0, 0, 1], [[0, 0.35], [2.2, 1.3], [8.6, 1.3], [10.1, 0.75], [10.5, 0.75]], { n: 'dust', seams: [[3.8, 1.3], [5.4, 1.3], [7, 1.3]], tone: 'mid' }); for (const [x, y] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box('leg', DX + x * 1.07 - 0.14, DY + y * 1.07 - 0.14, 0, DX + x * 1.07 + 0.14, DY + y * 1.07 + 0.14, 5.7, { n: 'dust', tone: 'lo' }); b.cyl('dustbin', DX, DY, 0, 2.1, 0.75, { n: 'dust', seams: [[0.7, 0.75], [1.4, 0.75]] }); b.cyl('dustneck', DX, DY, 2.1, 3.2, 0.3, { n: 'dust' });
  b.pipe('suction', [[DX, DY - 1.3, 10.4], [DX, -7.6, 10.4], [DX, -7.6, 3.1], [5.6, -7.6, 3.1], [5.6, -7.6, 1.735]], 0.42, { n: 'duct', bend: 0.8, max: 24, touch: ['ladle.catcher', 'ladle.neck', 'ladle.drum'] });
  for (const x of [5.6, 7.6, 9.6]) b.group('pump', [x, -7.6, 1.2], () => { b.box('skid', x - 0.75, -8.8, 0, x + 0.75, -6.5, 0.3, { r: 0 }); b.rod('drum', [x, -8.6, 1.02], [x, -7, 1.02], 0.72, { tone: 'hi', seams: [[0.3, 0.72], [0.8, 0.72], [1.3, 0.72]] }); if (x > 6) b.cyl('neck', x, -7.6, 1.74, 2.7, 0.28); b.box('foot', x - 0.3, -6.95, 0.3, x + 0.3, -6.6, 0.62, { r: 0 }); b.rod('motor', [x, -7, 1.02], [x, -6.55, 1.02], 0.4, { touch: 'ladle.foot' }); }, { n: 'pumps' });
  // gas for the rising tube
  const gp = [[2.2, -2.3, dz + 1.25], [2.2, -2.3, dz + 2.2], [XR - 1.98, -0.1, dz + 2.2], [XR - 1.98, -0.1, 8.55], [XR - LEG - 0.5, -0.1, 8.55]]; box('valve', 1.8, -2.8, dz + 0.4, 2.6, -2, dz + 1.25, { n: 'gas', tone: 'hi', extra: b.dots([[2, -2, dz + 0.9], [2.4, -2, dz + 0.9]], 0.7) }); b.pipe('gaspipe', gp, 0.085, { n: 'gas', bend: 0.25, max: 60, bias: 10, touch: ['ladle.melt', 'ladle.vessel'] }); flowOf('argon', gp.slice(1));
  b.man(1.2, 3.4, 0); b.man(9.6, 3, 0);
  return {};
}
