// The Alps in one block. What stands still (plate, ruler) is built here, the block itself is drawn by alps.live.js from the time. 1 unit = 10 km.
import { WIDE, STAGE } from './alps.live.js';
import { softShadow } from '../bench.mjs';

export const TITLE = 'How the Alps rose, in one block';
export const LABEL = 'A long block of the Earth’s crust and upper mantle, cut open along its front, from Europe in the north on the left to the Adriatic plate in the south on the right. The European plate bends down under the southern one. Between them slices of crust are stacked and folded under a range of mountains, with basins full of rubble on both sides.';
export const HINT = 'Play, move the time, or point at a rock';
export const KEYS = 'Block of the Alps, cut open. Arrow keys name the rocks one after the other, Escape ends it.';
export const CAPTION = 'A schematic section across the Western and Central Alps, drawn in the manner of published sections and moved between key stages by hand. It is no simulation, and no single real line looks exactly like this. Depth and length have the same scale; heights above the sea are drawn five times too large. Width of the ocean and approach of Adria follow the plate reconstruction by Le Breton and others (2021): about 250 km of ocean crust, 420 km of approach from 84 to 35 million years ago and 260 km since. Other studies let the ocean start to close earlier, at about 100 million years. The root of about 55 km today follows seismic maps (Michailos and others, 2023), its size in earlier times is drawn by hand. Europe is held still, and the view moves closer as the block gets shorter. Peaks and valleys are invented, ice advances are drawn as four instead of many, and sideways movements, the older mountains of the Eastern Alps and the many smaller slices are left out. How far the sinking plate has torn off is still debated.';
export const USES = [];
export const VIEW = { width: STAGE[0], pad: 8, maxHeight: STAGE[1], points: [[-2, -1.6, -1.6], [-2, WIDE + 4.4, -1.6], [105, -1.6, -1.6], [105, WIDE + 4.4, -1.6], [0, 0, 17.5]] };
export const DEFS = '<clipPath id="alpscut"><path data-k="cutshape"></path></clipPath><clipPath id="alpsend"><path data-k="eall"></path></clipPath>';
export const CSS = `
.stl-one .soft{fill:#fff}.stl-one .mant{fill:#eceff4}.stl-one .mant2{fill:#e3e7ee}.stl-one .eu{fill:#d3d9e3}.stl-one .eul{fill:#bcc4d2}.stl-one .ad{fill:#a3aec0}.stl-one .adl{fill:#8a96ab}.stl-one .oc{fill:#3d4a66}.stl-one .se{fill:#fff}.stl-one .mol{fill:#f3f5f8}.stl-one .pil{fill:#e9ecf2}.stl-one .sea{fill:#c6d0de}.stl-one .icef{fill:#fff}
.stl-one .mk{fill:none;stroke:#5d6a84;stroke-width:.6px;stroke-linecap:round;pointer-events:none}.stl-one .mk.pale{stroke:#fff;stroke-width:.7px;opacity:.75}.stl-one .mk.lo{stroke:#a9b2c2}.stl-one .mk.gr{stroke:#6b778f;stroke-width:1px}.stl-one .mk.nv{stroke:#1c2b48}
.stl-one .rel path{stroke-linejoin:round;stroke-width:.35px}
.stl-one .g0{fill:#aab4c5;stroke:#8f9bb0}.stl-one .g1{fill:#bdc5d3;stroke:#a6b0c2}.stl-one .g2{fill:#d0d6e0;stroke:#bcc5d3}.stl-one .g3{fill:#e0e4eb;stroke:#d0d6e0}.stl-one .g4{fill:#eef1f5;stroke:#eef1f5}
.stl-one .s0{fill:#c2cad7;stroke:#a6b0c2}.stl-one .s1{fill:#d3d9e3;stroke:#bcc5d3}.stl-one .s2{fill:#e6eaf0;stroke:#cbd2de}.stl-one .s3,.stl-one .s4{fill:#fff;stroke:#d9dee7}.stl-one .rel .rv{fill:none;stroke:#7f8aa0;stroke-width:.9px;stroke-linejoin:round;stroke-linecap:round}
.stl-one .w{fill:#d5dde8;stroke:#d5dde8}.stl-one .w1{fill:#c3cedd;stroke:#c3cedd}.stl-one .w2{fill:#afbdd0;stroke:#afbdd0}.stl-one .w3{fill:#9aaac2;stroke:#9aaac2}.stl-one .w4{fill:#8799b5;stroke:#8799b5}.stl-one .mk.sd{stroke:#9aa5b8;stroke-width:1.1px}.stl-one .i{fill:#fff;stroke:#f1f4f8}.stl-one .rel .st{fill:none;stroke:#6b778f;stroke-width:.8px;stroke-linecap:round}.stl-one .rel .wv{fill:none;stroke:#8c98ae;stroke-width:.6px}
.stl-one .pin{fill:none;stroke:#04204b;stroke-width:1.8px}.stl-one .pinh{fill:none;stroke:#fff;stroke-width:3px}.stl-one .pind{fill:#04204b;stroke:#fff;stroke-width:.8px}.stl-one .mast{fill:none;stroke:#04204b;stroke-width:1px}.stl-one .flag{fill:#04204b;stroke:#fff;stroke-width:.5px}
.stl-one .si-ctrl button{min-width:12.5em}.stl-one .si-ctrl label{flex:1 1 320px}`;

export function build(b) {
  const { k, P, s, w, A, g } = b;
  plate(b, { x0: -2, y0: -1.6, x1: 105, y1: WIDE + 4.4, t: 0.9, foot: 0.6 });
  const box = (n) => b.rec(A.box(w([0, 0, 0]), w([103, WIDE, 17]), { name: 'alps.' + n })), sl = (key, cls, n, x = '') => `<path data-k="${key}" class="${cls}"${n ? ` data-n="${n}"` : ''}${x}></path>`;
  const slice = (key, cls, n = key, mk = '') => sl(key, 'ln ' + cls, n) + sl(key + 'v', 'mk ' + mk);
  const end = `<g data-k="endface"><g clip-path="url(#alpsend)">${sl('esoft', 'soft', 'soft')}${sl('esdots', 'mk sd')}${sl('emantle', 'ln t-mid mant2', 'admantle')}${sl('ecrust', 'ln t-mid ad', 'adcrust')}${sl('elower', 'ln t-lo adl', 'adcrust')}${sl('ecover', 'ln t-mid se', 'cover')}${sl('esea', 'sea', 'water')}${sl('ehatch', 'mk pale')}${sl('emarks', 'mk lo')}</g><path data-k="eframe" class="ln"></path></g>`;
  const face = `<g transform="${b.planXZ(WIDE)}"><g clip-path="url(#alpscut)">${sl('softp', 'soft', 'soft')}${sl('softdots', 'mk sd')}${sl('admantle', 'ln t-mid mant2', 'admantle')}${sl('admarks', 'mk lo')}${sl('adcrust', 'ln ad', 'adcrust')}${sl('adlower', 'ln t-mid adl', 'adcrust')}${sl('adhatch', 'mk pale')}${sl('thrusts', 'mk nv')}`
    + `${sl('pile', 'ln t-mid pil', 'pile')}${sl('pilefold', 'mk')}${sl('ocmantle', 'ln t-mid mant', 'eumantle')}${sl('eumantle', 'ln t-mid mant', 'eumantle')}${sl('eumarks', 'mk lo')}${sl('molasse', 'ln t-lo mol', 'molasse')}${sl('gravel', 'mk gr')}${sl('eucrust', 'ln eu', 'eucrust')}${sl('eulower', 'ln t-mid eul', 'eucrust')}${sl('euhatch', 'mk')}${sl('ocean', 'ln oc', 'ocean')}${sl('ochatch', 'mk pale')}${sl('cover', 'ln t-mid se', 'cover')}${sl('beds', 'mk')}`
    + `${slice('massif', 'eu')}${slice('deepnappe', 'eu', 'nappe')}${slice('nappe', 'eu')}${slice('rise', 'eu')}${slice('ophiolite', 'oc', 'ophiolite', 'pale')}${slice('helvetic', 'se')}${slice('austro', 'ad', 'austro', 'pale')}${sl('sea', 'sea', 'water')}${sl('icecut', 'icef', 'relief')}${sl('ground', 'ln')}</g>${sl('edge', 'ln')}</g>`;
  b.emit('block', [50, WIDE / 2, 7], end + b.slot('relief', 'g', ' class="rel" data-n="relief"') + b.slot('rim', 'path', ' class="ln"') + face + b.slot('flags', 'g', ' data-n="flags"') + b.slot('pin', 'g', ' data-n="pin"'), box('block'));
  b.moving('runner', [35, WIDE + 2, 0.6], [[0, 0, 0], [26, 0, 0], [68, 0, 0]], () => { b.box('shoe', 34.45, WIDE + 1.0, 0, 35.55, WIDE + 1.75, 0.8, { r: 0.1, tone: 'hi', bevel: 0.05 }); b.plateX('finger', [[WIDE + 1.75, 0.15], [WIDE + 2.6, 0.15], [WIDE + 1.75, 0.6]], 34.9, 35.1, { tone: 'hi' }); }, { n: 'runner', bias: 30 });
  return {};
}
// the house base with a ruler in kilometres (bench.base prints metres)
function plate(b, { x0, y0, x1, y1, t, foot }) {
  const { k, P, s, w, A } = b, p = w([x0, y0, 0]), W = (x1 - x0) * s, D = (y1 - y0) * s, T = { x: p[0], y: p[1], w: W, d: D, r: 6 }, th = t * s, fh = foot * s, sv = k.solidSvg, out = [softShadow(k.haloOf(T, -th - fh, th, P))];
  for (const [x, y] of k.corners(T, 18).sort((a, c) => a[0] + a[1] - c[0] - c[1])) out.push(sv(k.cylinder(x, y, 7, -th - fh, fh * 0.4, P, 28), { tone: 'lo' }), sv(k.cylinder(x, y, 5.6, -th - fh * 0.6, fh * 0.6, P, 28), { tone: 'mid' }));
  out.push(sv(k.slabOf(T, -th, th, P, 8, 1), { tone: 'mid', inner: k.lineSvg(k.sideSeam(T, -th * 0.35, P, 8), { tone: 'faint' }) }), k.lineSvg(k.planOutline(k.insetPlan(T, 2.6), 0, P, 8), { tone: 'lo' }), k.lineSvg(k.corners(T, 6).map(([x, y]) => k.ring(x, y, 1.6, 0, P, 18) + k.lineOnTop([x - 1, y - 1], [x + 1, y + 1], 0, P)).join(''), { tone: 'lo' }));
  const yb = w([0, WIDE + 2.1, 0])[1], X = (km) => w([km / 10, 0, 0])[0], h = 1.7 * s, strip = { x: X(0) - 2, y: yb, w: X(1000) - X(0) + 4, d: h, r: 0.8 }; out.push(sv(k.slabOf(strip, 0, 0.6, P, 3), { tone: 'lo', crease: 'none' }));
  let lo = '', mid = ''; for (let q = 0; q <= 1000; q += 10) { const l = k.lineOnTop([X(q), yb], [X(q), yb + (q % 100 ? (q % 50 ? 1.6 : 2.6) : 4)], 0.6, P); if (q % 50) lo += l; else mid += l; } out.push(k.lineSvg(lo, { tone: 'lo' }), k.lineSvg(mid, { tone: 'mid' }));
  for (let q = 0; q <= 1000; q += 100) out.push(k.faceTextSvg(k.topMatrix([X(q) + (q === 1000 ? -1 : 1), yb + h - 1.6], 0.6, P), q === 0 ? '0 km' : String(q), { size: 6, tone: 'mid', anchor: q === 1000 ? 'end' : 'start' }));
  const sh = A.slab(T, -th, th, { name: 'stand.base', ground: true }, 6); b.R.solids.push(sh); b.emit('base', [50, 6, 0], out.join(''), [sh], { bias: -900 });
}
