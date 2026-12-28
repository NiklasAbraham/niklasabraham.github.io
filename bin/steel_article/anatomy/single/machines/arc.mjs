// Electric arc furnace with a shell of 6.8 m, cut along its middle. What stands still is built here, what moves is in arc.live.js.
import { HIN, HOUT, OUTR, TOP, TAP, CAR0, CAR1, DECK, SWING, PIV, lean, swing } from './arc.live.js';

export const TITLE = 'One heat in an electric arc furnace';
export const LABEL = 'An electric arc furnace, cut open. Three graphite electrodes reach through the roof into a pile of scrap, and arcs at their tips melt it. The scrap glows from yellow near the arcs to grey at the wall. The furnace stands on a tilting cradle above a ladle, the electrodes hang on arms with thick cables that lead to a transformer behind a wall.';
export const HINT = 'Press the button, or point at a part';
export const KEYS = 'Electric arc furnace, cut open. Arrow keys name the parts one after the other, Escape ends it.';
export const CAPTION = 'One heat, squeezed into half a minute. The width of the furnace, 6.8 metres, its electrodes and the 130 tonnes per heat are those of a furnace in Piracicaba in Brazil, the other sizes are chosen by eye. That furnace takes two baskets of scrap, only one is shown. The pieces of scrap are drawn large, and how the pile sinks is drawn, not calculated. The electricity is spread evenly over the time with power on: 340 to 390 kilowatt-hours per tonne in all. The hall and the crane are left out.';
export const USES = [];
export const VIEW = { width: 820, pad: 10, maxHeight: 760, points: [[-7.9, -10.5, -1.4], [-7.9, 4.2, -1.4], [10.9, -10.5, -1.4], [10.9, 4.2, -1.4], [0, 0, 16.4], [-0.7, -5.75, 15.6]], phone: [-6.1, -15.2, 6.5, 3.2] };
export const DEFS = '';
export const CSS = `.stl-one .graphite{--anatomy-paper:#5d6880;--anatomy-shade-0:#414c63;--anatomy-shade-1:#4b566c;--anatomy-shade-2:#566178;--anatomy-shade-3:#66718a;--anatomy-top:#7c879f;--anatomy-mid:#1c2b48;--anatomy-hi:#1c2b48;--anatomy-faint:#4b566c}
.stl-one .cutface{fill:#f5f7fa;fill-rule:evenodd;stroke:#1c2b48;stroke-width:.6px;vector-effect:non-scaling-stroke}.stl-one .cavline{fill:none;stroke:#1c2b48;stroke-width:.6px;vector-effect:non-scaling-stroke}.stl-one .hotline{stroke-width:.6px;vector-effect:non-scaling-stroke}
.stl-one .arcback{--anatomy-shade-0:#d3d9e3;--anatomy-shade-1:#dbe0e9;--anatomy-shade-2:#e2e6ee;--anatomy-shade-3:#e9edf3}
.stl-one .arcwall{--anatomy-shade-0:#dfe4ec;--anatomy-shade-1:#e6eaf1;--anatomy-shade-2:#edf0f5;--anatomy-shade-3:#f4f6f9}
.stl-one .arcbowl{--anatomy-shade-0:#c3cad6;--anatomy-shade-1:#cad1dc;--anatomy-shade-2:#d2d8e2;--anatomy-shade-3:#dadfe8;--anatomy-top:#e2e6ed}`;

const f2 = (v) => Math.round(v * 100) / 100, P2 = (pts, z = true) => pts.map(([a, h], i) => (i ? 'L' : 'M') + f2(a) + ' ' + f2(h)).join('') + (z ? 'Z' : '');
const shape = (d, cls = 'cut', x = '') => `<path class="ln ${cls}" d='${d}'${x}/>`, line = (d, t = 'lo') => `<path class="iso-line" data-tone="${t}" data-free="" d='${d}'/>`, named = (n, s) => `<g data-n="${n}">${s}</g>`;
const disc = (x, z, r) => `M${f2(x - r)} ${f2(z)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
// a point on a polyline by its share of the length
const walk = (pts) => { const l = [0]; for (let i = 1; i < pts.length; i++) l.push(l[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); return (u) => { const d = u * l[l.length - 1]; let i = 1; while (i < l.length - 1 && l[i] < d) i++; const v = (d - l[i - 1]) / (l[i] - l[i - 1]); return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * v, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * v]; }; };

// the flat cut through shell, brick and tubes, in metres of the plane y = 0
export function cutface() {
  const I = walk(HIN), O = walk(HOUT), at = (u, v) => { const a = I(u), b = O(u); return [a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v]; }, along = (v) => Array.from({ length: 41 }, (_, i) => at(i / 40, v)); let joints = '';
  for (const [r, v0, v1, n] of [[0, 0, 0.42, 34], [1, 0.42, 0.72, 26], [2, 0.72, 1, 26]]) for (let i = 1; i < n; i++) { const u = (i + (r % 2 ? 0.5 : 0)) / n; joints += P2([at(u, v0), at(u, v1)], false); }
  let o = named('hearth', shape(P2([...HIN, ...[...HOUT].reverse()])) + line(joints + P2(along(0.42), false) + P2(along(0.72), false), 'lo') + shape(P2([[4.1, 6.5], [3.95, 6.88], [3.12, 7], [3.12, 7.25], [3.33, 7.25], [4.33, 7.15], [4.33, 6.5]])) + line('M3.4 6.95L3.42 7.24M3.75 6.91L3.8 7.2M4.05 6.65L4.33 6.75', 'lo'));
  // steel shell outside
  o += named('hearth', shape(P2([...HOUT, [4.33, 7.15], [3.33, 7.25], [3.4, 7.32], [4.4, 7.22], [4.4, 4.9], [3.5, 4.9], [0, 4.9], [-1.93, 5.03], [-2.9, 5.5], [-3.4, 6.33], [-3.4, 7.25], [-3.33, 7.25]]), 'metal'));
  // wall of tubes: every tube cut across, with water in it
  for (const e of [-1, 1]) { let c = '', w = ''; for (let z = e < 0 ? 8.22 : 7.4; z < TOP - 0.25; z += 0.21) { c += disc(e * 3.21, z, 0.1); w += disc(e * 3.21, z, 0.055); } o += named('panels', shape(P2([[e * 3.33, e < 0 ? 8.12 : 7.25], [e * 3.4, e < 0 ? 8.12 : 7.3], [e * 3.4, TOP - 0.16], [e * 3.33, TOP - 0.16]]), 'metal') + shape(c, 'cut') + shape(w, 't-mid', ' style="fill:#7f8aa0"') + shape(P2([[e * 3.12, TOP - 0.16], [e * 3.62, TOP - 0.16], [e * 3.62, TOP], [e * 3.12, TOP]]), 'metal')); }
  // slag door on the left: sill, tunnel, plate that is lifted
  o += named('door', shape(P2([[-3.12, 7.25], [-4.05, 7.2], [-4.05, 6.9], [-3.4, 6.85], [-3.4, 7.05]]), 'cut') + line('M-3.5 7.22L-3.5 6.88M-3.8 7.21L-3.8 6.89', 'lo') + shape(P2([[-3.12, 8.12], [-3.9, 8.12], [-3.9, 8.02], [-3.12, 8.02]]), 'metal') + shape(P2([[-4.02, 7.22], [-3.9, 7.22], [-3.9, 8.5], [-4.02, 8.5]]), 'metal') + shape(P2([[-4, 8.5], [-3.93, 8.5], [-3.93, 9.35], [-4, 9.35]]), 'cut') + shape(P2([[-4.06, 9.05], [-3.4, 9.05], [-3.4, 9.45], [-4.06, 9.45]]), 'cut2'));
  // tap hole with its sleeve; the plate below slides away
  o += named('taphole', shape(P2([[TAP - 0.34, 5.78], [TAP + 0.34, 5.8], [TAP + 0.3, 4.9], [TAP - 0.3, 4.9]]), 'cut2') + shape(P2([[TAP - 0.15, 5.76], [TAP + 0.15, 5.78], [TAP + 0.15, 4.9], [TAP - 0.15, 4.9]]), '', ' style="fill:#8d97a9"') + `<g data-k="tapplate" data-move="">${shape(P2([[TAP - 0.36, 4.89], [TAP + 0.36, 4.89], [TAP + 0.36, 4.78], [TAP - 0.36, 4.78]]), 'metal')}</g>`);
  return o;
}
export function roofcut() {
  let o = ''; for (const e of [-1, 1]) { const band = [[3.5, 9.72], [3.5, 9.95], [2.5, 10.42], [1.2, 10.68], [1.2, 10.4], [2.45, 10.16], [3.2, 9.72]]; let c = ''; for (const [x, z] of [[3.32, 9.86], [3.07, 9.98], [2.82, 10.1], [2.57, 10.22], [2.28, 10.32], [1.99, 10.38], [1.7, 10.44], [1.41, 10.5]]) c += disc(e * x, z, 0.085); o += shape(P2(band.map(([x, z]) => [e * x, z])), 'cut') + shape(c, 't-mid', ' style="fill:#fff"') + shape(P2([[e * 1.2, 10.36], [e * 0.74, 10.36], [e * 0.74, 10.92], [e * 1.2, 10.92]]), 'cut2'); }
  return o;
}

export function build(b) {
  const { g, w, s, A } = b, sl = (key, n) => `<g data-n="${n}">${b.slot(key)}</g>`;
  b.base({ x0: -7.9, y0: -10.5, x1: 10.9, y1: 4.2, t: 0.6, foot: 0.45, label: '130 t', labelX: 7.2, ruler: { from: -7.4, to: 2.6, big: 5 } });

  // foundation the rockers roll on, with an anchored rail on top
  b.box('block', -2.9, -3.5, 0, 1.75, 0, 3.55, { r: 0, bevel: 0.05, tone: 'mid', n: 'cradle', extra: b.line([0.9, 1.8, 2.7].map((z) => b.poly([[-2.9, 0, z], [1.75, 0, z], [1.75, -3.5, z]])).join(''), 'faint') });
  for (const y of [-3.15, -0.5]) b.box('rail', -2.8, y, 3.55, 1.7, y + 0.5, 3.79, { r: 0, tone: 'hi', n: 'cradle', extra: b.dots(Array.from({ length: 7 }, (_, i) => [-2.6 + i * 0.68, y + 0.5, 3.66]), 0.55, 'hi') });
  b.box('jackfoot', -3.45, -0.6, 0, -2.95, 0.1, 0.8, { r: 0, n: 'cradle' });

  // track of the ladle car
  const ties = []; for (let x = 1.98; x < 10.1; x += 0.62) ties.push(x); b.group('track', [6.5, -0.2, 0.1], () => { for (const x of ties) b.box('tie', x, -1.75, 0, x + 0.24, 1.35, 0.06, { r: 0, tone: 'lo' }); for (const y of [-1.35, 0.95]) b.box('rail', 1.9, y, 0.06, 10.3, y + 0.12, 0.13, { r: 0, tone: 'mid' }); }, { n: 'ladle', bias: -40 });
  b.box('stop', 10.31, -1.6, 0, 10.55, 1.2, 0.6, { r: 0, tone: 'mid', n: 'ladle' });

  // wall of the transformer room, stepped where it is cut away, and the transformer behind it
  b.box('wall', -3.9, -7.6, 0, 1.15, -7.2, 9.7, { r: 0, tone: 'mid', n: 'transformer', extra: b.line([1.4, 2.8, 4.2, 5.6, 7, 8.4].map((z) => b.poly([[-3.9, -7.2, z], [1.15, -7.2, z], [1.15, -7.6, z]])).join(''), 'faint') });
  b.box('wallstep', 1.16, -7.6, 0, 1.48, -7.2, 1.4, { r: 0, tone: 'mid', n: 'transformer' });
  for (let i = 0; i < 3; i++) b.group('bus', [-0.82 + i * 0.62, -7.1, 8.6], () => { b.box('plate', -1.08 + i * 0.62, -7.2, 8.32, -0.6 + i * 0.62, -7.12, 8.88, { r: 0, tone: 'hi' }); }, { n: 'cables', bias: 1 });
  b.group('transformer', [3.4, -8.7, 2.5], () => {
    b.box('skid', 1.5, -10.2, 0, 5.3, -7.4, 0.35, { r: 0, tone: 'mid' }); b.box('tank', 1.7, -9.9, 0.35, 5.1, -7.95, 3.6, { r: 0.1, bevel: 0.06, tone: 'hi' });
    for (let i = 0; i < 9; i++) b.box('fin', 1.95 + i * 0.35, -7.95, 0.7, 2.02 + i * 0.35, -7.5, 3.2, { r: 0, tone: 'mid' }); for (let i = 0; i < 5; i++) b.box('fin', 5.1, -9.7 + i * 0.36, 0.7, 5.5, -9.63 + i * 0.36, 3.2, { r: 0, tone: 'mid' });
    for (let i = 0; i < 3; i++) b.turned('bushing', [2.2 + i * 0.75, -8.5, 3.6], [0, 0, 1], [[0, 0.19], [0.2, 0.13], [0.24, 0.2], [0.42, 0.12], [0.46, 0.18], [0.64, 0.1], [0.68, 0.15], [0.95, 0.1], [1.2, 0.1]], { tone: 'mid' });
    b.turned('oil', [4.4, -9.6, 4.5], [0, 1, 0], [[0, 0.36], [1.5, 0.36]], { tone: 'mid' }); for (const y of [-9.3, -8.4]) b.box('stay', 4.32, y, 3.6, 4.48, y + 0.12, 4.18, { r: 0, tone: 'lo' });
  }, { n: 'transformer' });
  for (let i = 0; i < 3; i++) b.pipe('lead', [[2.2 + i * 0.75, -8.5, 4.8], [2.2 + i * 0.75, -8.5, 5.7 + i * 0.35], [-0.84 + i * 0.62, -8.5, 5.7 + i * 0.35], [-0.84 + i * 0.62, -8.5, 8.6], [-0.84 + i * 0.62, -7.6, 8.6]], 0.07, { n: 'transformer', bend: 0.25, max: 60, tone: 'lo' });

  // cooling water: three standpipes with a collecting pipe, the hoses hang from them
  for (const d of [0, 0.35, 0.7]) b.group('riser', [3.3 + d, -5.9, 4], () => { b.cyl('stand', 3.3 + d, -5.9, 0.74, 7.2 - d * 1.2, 0.11, { n: 'water', tone: 'mid' }); b.cyl('valve', 3.3 + d, -5.9, 1.9, 2.15, 0.17, { n: 'water', tone: 'mid' }); }, { n: 'water' });
  b.box('header', 3, -6.15, 0.3, 4.3, -5.65, 0.74, { r: 0, n: 'water', tone: 'mid' }); for (const x of [3.1, 4.05]) b.box('foot', x, -6.05, 0, x + 0.15, -5.75, 0.3, { r: 0, n: 'water', tone: 'lo' });

  // fume duct: fixed part, a gap to the elbow on the roof, down into the box where the gas burns out
  b.pipe('duct', [[-3.95, -1.35, 12], [-6.2, -1.35, 12], [-6.2, -1.35, 3]], 0.6, { n: 'duct', bend: 2.7, max: 40, free: [true, false] });
  b.turned('ductring', [-4.15, -1.35, 12], [1, 0, 0], [[0, 0.72], [0.18, 0.72]], { n: 'duct', touch: 'arc.duct', bias: 2, extra: (Q) => `<path class="ln void" d="${b.G.circleOf(Q, 0.18 * s, 0.5 * s, b.P)}"/>` });
  b.box('ductbox', -7.4, -2.6, 0, -5, -0.1, 3, { r: 0, bevel: 0.05, n: 'duct', extra: b.line(b.poly([[-7, -0.1, 0.4], [-5.4, -0.1, 0.4], [-5.4, -0.1, 2.4], [-7, -0.1, 2.4]], true) + b.seg([[-7.4, -0.1, 2.7], [-5, -0.1, 2.7]], [[-5, -0.1, 2.7], [-5, -2.6, 2.7]]), 'lo') + b.dots([[-6.9, -0.1, 0.5], [-5.5, -0.1, 0.5], [-6.9, -0.1, 2.3], [-5.5, -0.1, 2.3]], 0.6, 'hi') });
  for (const y of [-2.05, -0.75]) b.box('ductpost', -4.9, y, 0, -4.7, y + 0.2, 11.2, { r: 0, tone: 'lo', n: 'duct' }); b.box('ductbeam', -4.95, -2.1, 11.2, -4.65, -0.5, 11.4, { r: 0, tone: 'mid', n: 'duct', touch: 'arc.duct' });

  // manipulator at the slag door
  b.group('probe', [-5.4, 1.4, 5], () => { b.cyl('foot', -5.3, 1.45, 0, 0.35, 0.55, {}); b.cyl('post', -5.3, 1.45, 0.35, 7.1, 0.24, {}); b.cyl('turret', -5.3, 1.45, 7.1, 7.65, 0.36, { bevel: 0.04 }); b.bar('boom', [-6.1, 1.85, 7.8], [-4.6, 1.08, 7.8], 0.26, 0.3, {}); b.rod('lance', [-4.6, 1.08, 7.8], [-4.08, 0.81, 7.75], 0.06, { tone: 'hi' }); }, { n: 'probe', bias: 3 });

  // --- the furnace itself: one item, its parts in fixed order from back to front
  const bx = (x0, y0, z0, x1, y1, z1, name) => A.box(w([x0, y0, z0]), w([x1, y1, z1]), { name: `arc.${name}` }), shapes = [bx(-3.5, -5.8, 3.79, 4.4, 0, 9.72, 'shell'), bx(-3.5, -3.6, 9.72, 3.5, 0, 11.4, 'roof'), bx(-1.2, -5.8, 9.6, 1.2, 1, 16.9, 'mast'), bx(0, -6.2, 10.2, 8.6, 0.2, 17.4, 'swung'), bx(CAR0 - 2.05, -1.7, 0.13, CAR1 + 2.05, 0.1, 3.75, 'ladle')];
  const order = [sl('car', 'ladle'), sl('ladle', 'ladle'), sl('hoses', 'water'), sl('cables', 'cables'), sl('mast', 'mast'), sl('cradle', 'cradle'), sl('piston', 'cradle'), sl('shell', 'panels'), sl('pool', 'steel'), sl('flames', 'burner'), sl('jaws', 'basket'), sl('pile', 'scrap'), sl('shellr', 'panels'), sl('nose', 'taphole'), sl('bath', 'steel'), sl('drops', 'steel'), `<g data-k="cut" data-move="">${cutface()}</g>`, sl('stream', 'steel'), sl('roof', 'roof'), sl('elbow', 'duct'), sl('rod0', 'electrode'), sl('arm0', 'arm'), sl('arm1', 'arm'), sl('arm2', 'arm'), sl('rod2', 'electrode'), `<g data-n="roof"><g data-k="roofcut" data-move="">${roofcut()}</g></g>`, sl('rod1', 'electrode'), sl('arcs', 'arc'), sl('basket', 'basket')];
  for (const x of shapes) b.R.solids.push(Object.assign(x, { owner: 'arc.furnace' }));
  b.emit('furnace', [0, -0.5, 7], order.join(''), shapes, {});
  b.man(-1.2, 2.5, 0); b.man(7.4, 2.4, 0); b.man(-6.9, 2, 0);
  return {};
}
