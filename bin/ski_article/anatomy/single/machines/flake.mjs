// A cloud in a box: the laboratory chamber in which all shapes of snow crystals grow on one thread. What stands still is built here, the rest in flake.live.js. 1 unit = 1 cm.
import { CX, CY, Z0, Z1, STAND, SY, SH, body, needles, frameOf } from './flake.live.js';
export const TITLE = 'A cloud in a box';
export const LABEL = 'A glass chamber the size of a bucket, cut open. A thread hangs in it from a wet lid down to a cold metal floor, and crystals of different shapes have grown on it, one above the other. A microscope looks at one height. In front stand six large model crystals over the temperatures at which they grow.';
export const HINT = 'Move the microscope, or point at a part';
export const KEYS = 'Growth chamber for snow crystals. Arrow keys name the parts one after the other, Escape ends it.';
export const CAPTION = 'A diffusion chamber as Hallett and Mason used it in 1958, simplified. The air is taken to be at 0 °C under the lid and to cool evenly towards the floor, with as much vapour as in a cloud of droplets. Width and height come from crystals that floated freely in a Japanese cloud tunnel (Takahashi and others, 1991, measured from −3.7 to −22 °C, some of them for less than the 30 minutes shown); between the ten measured temperatures they are interpolated. The crystals on the thread are drawn about ten times too large, the models in front more than that and not to one scale.';
export const USES = [];
const PX0 = -2, PX1 = 79, PY0 = -2, PY1 = 47;
export const VIEW = { width: 820, pad: 10, maxHeight: 700, points: [[PX0, PY1, -4], [PX1, PY0, -4], [PX1, PY1, -4], [5, 5, 53], [PX0, PY0, 0]], phone: [-28.8, -45, 44.4, 45] };
export const DEFS = '';
export const CSS = `.stl-one .fk-in .iso-shade[data-shade="0"]{fill:#8a97b0}.stl-one .fk-in .iso-shade[data-shade="1"]{fill:#aab4c8}.stl-one .fk-in .iso-shade[data-shade="2"]{fill:#c5cddb}
.stl-one .fk-st.on .iso-top{fill:#c9d6ee}.stl-one .fk-st.on .iso-shade[data-shade="0"]{fill:#3f5788}.stl-one .fk-st.on .iso-shade[data-shade="1"]{fill:#5a72a3}.stl-one .fk-st.on .iso-shade[data-shade="2"]{fill:#7a90bb}.stl-one .fk-st.on .iso-shade[data-shade="3"]{fill:#97a9cc}
.stl-one text.fk-t{font-family:var(--anatomy-mono);font-weight:600;fill:#04204b;font-size:3px}.stl-one text.fk-d{font-family:var(--anatomy-mono);font-weight:600;fill:#04204b;font-size:2.7px;text-anchor:middle}@media (max-width:640px){.stl-one text.fk-t{font-size:3.3px}.stl-one text.fk-d{font-size:3px}.stl-one .iso-face-text{display:none}}
.stl-one .fk-v{fill:none;stroke:#6f86b0;stroke-width:.8px;stroke-linecap:round;opacity:.6;pointer-events:none}.stl-one .fk-ray{fill:#04204b;fill-opacity:.13;stroke:none;pointer-events:none}.stl-one .fk-w{fill:#b9c9e2}.stl-one .fk-cut{fill:#dfe4ec;stroke:#1c2b48;stroke-width:.6px;stroke-linejoin:round}.stl-one .fk-felt{fill:#9fb2d2;stroke:#1c2b48;stroke-width:.6px}
.stl-one .fk-air{fill:#e9eef6}.stl-one .fk-flow{fill:none;stroke:#48689c;stroke-width:1.4px;stroke-dasharray:4 3;stroke-linecap:round;pointer-events:none}.stl-one .fk-th{fill:none;stroke:#1c2b48;stroke-width:.8px}.stl-one .fk-glass{fill:#a9bcdb;fill-opacity:.13;stroke:#7f8aa0;stroke-width:.6px}`;
export function build(b) {
  const { g, w, s, A } = b, put = (n, ref, svg, o = {}) => b.emit(n, ref, svg, [], o), poly = (l) => b.poly(l, true), X0 = 5, X1 = 29, W = 2.2;
  b.base({ x0: PX0, y0: PY0, x1: PX1, y1: PY1, t: 2.2, foot: 1.4, label: 'cloud chamber', ruler: { from: 1, to: 61, big: 10 } }); const base = b.items[b.items.length - 1]; base.svg = base.svg.replace('>60 m<', '>60 cm<');
  // floor block with its channel, both cut faces towards us
  b.box('foot', X0 - W, X0 - W, 0, X1, X1, 2, { n: 'floor', r: 0.3, owner: 'fk.ch' });
  b.box('block', X0 - W, X0 - W, 2, X1, X1, Z0 - 0.6, { n: 'floor', r: 0.2, tone: 'hi', owner: 'fk.ch', extra: [0, 1, 2, 3].map((i) => { const c = 5 + i * 6.2, z = 5.2; return `<path class="fk-w" stroke="#1c2b48" stroke-width=".6" d="${poly(Array.from({ length: 20 }, (_, k) => [c + 1.15 * Math.cos(k * 0.31416), X1, z + 1.15 * Math.sin(k * 0.31416)]))}"/><path class="fk-w" stroke="#1c2b48" stroke-width=".6" d="${poly(Array.from({ length: 20 }, (_, k) => [X1, c + 1.15 * Math.cos(k * 0.31416), z + 1.15 * Math.sin(k * 0.31416)]))}"/>`; }).join('') + b.line(b.poly([[X0 - W, X1, 7.4], [X1, X1, 7.4], [X1, X0 - W, 7.4]]), 'lo') });
  b.box('plate', X0 - 0.2, X0 - 0.2, Z0 - 0.6, X1 - 0.2, X1 - 0.2, Z0, { n: 'floor', r: 0.1, owner: 'fk.ch', extra: b.line([0, 1, 2, 3, 4].map((i) => b.poly([[X0 + i * 5.6, X0, Z0], [X0 + i * 5.6, X1 - 0.4, Z0]])).join(''), 'faint') });
  // the two walls that are left: outer skin, foam, inner skin; seen from inside
  const zt = Z1 + 0.2, wall = (name, x0, y0, x1, y1, along) => b.box(name, x0, y0, Z0 - 0.6, x1, y1, zt, { n: 'wall', r: 0, tone: 'hi', owner: 'fk.ch' });
  const foam = (P) => { let d = ''; for (let i = 0; i < 26; i++) { const z = Z0 + i * 1.32; d += b.poly([P(0.35, z), P(W - 0.45, z + 0.9)]); } return b.line(d, 'lo') + b.line(b.poly([P(0.3, Z0 - 0.5), P(0.3, zt)]) + b.poly([P(W - 0.35, Z0 - 0.5), P(W - 0.35, zt)]), 'mid'); };
  wall('wallA', X0 - W, X0 - W, X0, X1); put('foamA', [X0 - W / 2, X1, 26], foam((q, z) => [X0 - W + q, X1, z]), { n: 'wall', bias: 1.2 });
  wall('wallB', X0, X0 - W, X1, X0); put('foamB', [X1, X0 - W / 2, 26], foam((q, z) => [X1, X0 - W + q, z]), { n: 'wall', bias: 1.2 });
  // marks of height and thermometers on the wall behind
  let ticks = ''; for (let z = 0; z <= 32; z++) ticks += b.poly([[X0 + (z % 5 ? 1.2 : 2), X0, Z0 + z], [X0 + 0.2, X0, Z0 + z]]); put('ticks', [X0 + 1, X0 + 0.1, 26], b.line(ticks, 'mid'), { n: 'sensors', bias: 1.4 });
  for (let i = 0; i < 8; i++) { const z = Z0 + 2 + i * 4; b.group('sensor' + i, [X0 + 3, 12, z], () => { b.rod('tube', [X0, 11.5, z], [X0 + 5, 11.5, z], 0.2, {}); b.rod('tip', [X0 + 5, 11.5, z], [X0 + 6.2, 11.5, z], 0.36, { tone: 'hi' }); b.turned('nut', [X0, 11.5, z], [1, 0, 0], [[0, 0.7], [0.5, 0.7]], {}); }, { n: 'sensors', owner: 'fk.ch', bias: 5 }); }
  // lid with felt and water, cut
  b.box('felt', X0, X0, Z1 - 0.4, X1, X1, Z1 + 1, { n: 'lid', r: 0, owner: 'fk.ch', c: 'fk-feltb', extra: `<path class="fk-felt" d="${poly([[X0, X1, Z1 - 0.4], [X1, X1, Z1 - 0.4], [X1, X1, Z1 + 1], [X0, X1, Z1 + 1]])}"/><path class="fk-felt" d="${poly([[X1, X0, Z1 - 0.4], [X1, X1, Z1 - 0.4], [X1, X1, Z1 + 1], [X1, X0, Z1 + 1]])}"/>` + b.dots(Array.from({ length: 34 }, (_, i) => [X0 + 0.6 + i * 0.7, X1, Z1 + 0.1 + ((i * 7) % 5) * 0.16]), 0.5, 'hi') + b.dots(Array.from({ length: 34 }, (_, i) => [X1, X0 + 0.6 + i * 0.7, Z1 + 0.1 + ((i * 11) % 5) * 0.16]), 0.5, 'hi') });
  b.box('lid', X0 - W - 0.6, X0 - W - 0.6, Z1 + 1, X1 + 0.6, X1 + 0.6, Z1 + 3.2, { n: 'lid', r: 0.6, bevel: 0.2, tone: 'hi', owner: 'fk.ch' });
  for (const [x, y] of [[4.6, 4.6], [27.6, 4.6], [4.6, 27.6], [27.6, 27.6]]) b.cyl('knob', x, y, Z1 + 3.2, Z1 + 3.9, 0.8, { n: 'lid', owner: 'fk.ch' });
  b.group('clamp', [CX, CY, Z1 + 4.6], () => { b.cyl('c1', CX, CY, Z1 + 3.2, Z1 + 4, 2, {}); b.cyl('c2', CX, CY, Z1 + 4, Z1 + 5.6, 1.1, { seams: [[0.4, 1.1], [0.9, 1.1]] }); b.cyl('c3', CX, CY, Z1 + 5.6, Z1 + 6.4, 0.5, {}); }, { n: 'thread', owner: 'fk.ch' });
  b.group('fill', [9, 22, Z1 + 5], () => { b.cyl('f1', 9, 22, Z1 + 3.2, Z1 + 5.4, 0.8, {}); b.turned('f2', [9, 22, Z1 + 5.4], [0, 0, 1], [[0, 0.8], [1.6, 2.2], [1.9, 2.2]], { tone: 'hi' }); }, { n: 'lid', owner: 'fk.ch' });
  put('air', [CX, CY - 6, 20], `<path data-k="vap" class="fk-v"></path>`, { n: 'lid', bias: 2 });
  put('thread', [CX, CY, 27], `<path class="fk-th" d="${b.poly([[CX, CY, Z1 - 0.4], [CX, CY, Z0 + 1.1]])}"/>` + b.slot('crystals'), { n: 'thread', bias: 6 }); b.cyl('weight', CX, CY, Z0, Z0 + 1.1, 0.7, { n: 'thread', owner: 'fk.ch' });
  put('ray', [24, CY, 27], `<path data-k="ray" class="fk-ray"></path>`, { n: 'scope', bias: 8 });
  // microscope on its pillar
  b.group('pillar', [44, CY - 4, 22], () => { b.box('p0', 38, CY - 8.5, 0, 52, CY + 4, 1.6, { r: 1, bevel: 0.2 }); b.cyl('p1', 45, CY - 5.2, 1.6, 47, 1.05, { seams: Array.from({ length: 21 }, (_, i) => [2 + i * 2, 1.05]) }); b.cyl('p2', 45, CY - 5.2, 47, 48, 1.5, {}); }, { n: 'scope', owner: 'fk.sc' });
  const zc = Z0 + 17; b.moving('scope', [42, CY, zc], [[0, 0, 0], [0, 0, -15], [0, 0, 15]], () => {
    b.box('slide', 43, CY - 7.2, zc - 2.2, 47, CY - 3.2, zc + 2.2, { r: 0.4, bevel: 0.15, tone: 'hi' }); b.turned('kn', [47, CY - 5.2, zc], [1, 0, 0], [[0, 1.5], [1.2, 1.5], [1.5, 1.2]], {}); b.box('arm', 43.4, CY - 3.2, zc - 1, 46.6, CY - 0.8, zc + 1, { r: 0.2 });
    b.turned('tube', [31.6, CY, zc], [1, 0, 0], [[0, 0.55], [1.6, 0.9], [1.6, 1.25], [3.6, 1.25], [3.6, 1.7], [12, 1.7], [12, 2.1], [15.5, 2.1], [15.5, 1.5], [19, 1.5], [19, 1.9], [20.6, 1.9]], { tone: 'hi', seams: [[2.2, 1.25], [2.8, 1.25], [5, 1.7], [10.8, 1.7], [12.8, 2.1], [13.6, 2.1], [14.4, 2.1]] });
    b.turned('focus', [41, CY + 1.4, zc - 1.6], [0, 1, 0], [[0, 0.5], [1.2, 0.5], [1.2, 1.2], [2.2, 1.2]], {}); }, { n: 'scope' });
  // meter with digits
  b.box('meter', 60, 6, 0, 74, 13, 10, { n: 'meter', r: 0.8, bevel: 0.25, tone: 'hi', extra: `<path fill="#e4eaf4" stroke="#1c2b48" stroke-width=".6" d="${poly([[61.4, 13, 4.4], [72.6, 13, 4.4], [72.6, 13, 8.8], [61.4, 13, 8.8]])}"/><g transform="${g.lay(w([67, 13, 5.5]), [s, 0, 0], [0, 0, -s])}">${b.slot('digits')}</g>` + b.dots([[62.6, 13, 2.4], [64.8, 13, 2.4], [67, 13, 2.4], [69.2, 13, 2.4]], 1.6, 'hi') + b.line(b.poly([[74, 7.5, 3], [74, 11.5, 3]]) + b.poly([[74, 7.5, 4], [74, 11.5, 4]]) + b.poly([[74, 7.5, 5], [74, 11.5, 5]]) + b.poly([[74, 7.5, 6], [74, 11.5, 6]]), 'mid') });
  b.pipe('cable', [[60, 9, 2.4], [55, 8, 0.35], [36, 1, 0.35], [31, 1, 0.4], [29.6, 3.6, 6]], 0.3, { n: 'sensors', bend: 2.4, limp: true, free: [true, true] });
  // brine: pump with two hoses into the block
  b.group('pump', [61, 23, 4], () => { b.box('b', 54, 19, 0, 70, 28, 1, { r: 0.6 }); b.turned('motor', [61, 23.5, 4.2], [1, 0, 0], [[0, 2.6], [0.6, 2.9], [6.6, 2.9], [7.2, 2.4]], { tone: 'hi', seams: [1.4, 2.2, 3, 3.8, 4.6, 5.4].map((q) => [q, 2.9]) }); b.turned('head', [56.6, 23.5, 4.2], [1, 0, 0], [[0, 3.1], [3, 3.1], [3, 1.4], [4.4, 1.4]], { extra: b.dots(Array.from({ length: 8 }, (_, i) => [56.6, 23.5 + 2.5 * Math.cos(i * 0.785), 4.2 + 2.5 * Math.sin(i * 0.785)]), 0.6) }); b.box('leg', 62, 21.6, 1, 67, 25.4, 1.8, { r: 0.1 }); }, { n: 'pump', owner: 'fk.pu' });
  const hose = [[29, 23.6, 5.2], [36, 23.6, 5.2], [44, 25.5, 1.6], [51, 25.5, 1.6], [56.6, 24.6, 3.4]], hose2 = [[29, 11, 5.2], [33, 11, 5.2], [35, 19, 3], [48, 22, 3.2], [58, 23.5, 9], [58, 23.5, 7.2]]; b.pipe('hose', hose, 0.75, { n: 'pump', bend: 3, touch: ['fk.ch', 'fk.pu'] }); b.pipe('hose2', hose2, 0.75, { n: 'pump', bend: 3, touch: ['fk.ch', 'fk.pu'] });
  // six models on their stands
  const m = { g: b.g, S: b.S }, f = (v) => v.toFixed(1); STAND.forEach(([x, T], i) => {
    b.box('stand', x - 4.8, SY - 3.4, 0, x + 4.8, SY + 3.4, SH, { r: 0.6, bevel: 0.2, n: 'model', owner: 'fk.m' + i, extra: `<g transform="${g.lay(w([x, SY + 3.4, 1.4]), [s, 0, 0], [0, 0, -s])}"><text class="fk-t" text-anchor="middle">−${-T}°</text></g>` });
    b.cyl('stem', x, SY, SH, SH + 1.5, 0.35, { n: 'model', owner: 'fk.m' + i }); const c = [x, SY, SH + 6.1], flat = frameOf(g, [0.62, 0.62, 0.95], 0.26), up = frameOf(g, [0.16, 0.2, 1], 0.2);
    const svg = i === 0 ? body(m, 'hex', c, 4.1, 0.5, flat, { ribs: true }) : i === 1 ? needles(m, [x, SY, SH + 6.4], 1.35, 9.6, up, {}) : i === 2 ? body(m, 'hex', [x, SY, SH + 5.4], 2.3, 7.4, up, { hollow: true }) : i === 3 ? body(m, 'sector', c, 4.8, 0.45, flat) : i === 4 ? body(m, 'broad', [x, SY, SH + 6.6], 6, 0.4, flat) : body(m, 'hex', [x, SY, SH + 4.4], 3, 3.9, up, { hollow: true });
    put('model' + i, [x, SY + 0.6, SH + 5], `<g data-k="st${i}" class="fk-st">${svg}</g>`, { n: 'model', bias: 3 }); });
  return {};
}
