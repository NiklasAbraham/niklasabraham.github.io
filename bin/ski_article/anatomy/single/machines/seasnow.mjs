// Sea-effect snow over the Sea of Japan in one block. What stands still (plate, cut faces, labels of the ruler) is built here, the weather in seasnow.live.js. 1 unit = 10 km.
import { X0, X1, X2, END, WIDE, UP, FLOOR, TOP, STAGE, ground, windLines } from './seasnow.live.js';
import { softShadow } from '../bench.mjs';
export const TITLE = 'The snow machine of Japan';
export const LABEL = 'A long block of land, sea and air, cut open along its front. On the left the coast of Siberia, in the middle the Sea of Japan with vapour rising from it, on the right the mountains of Honshu. Rows of cloud grow over the sea and drop snow on the mountains.';
export const HINT = 'Move the sliders, freeze the sea, or point at a part';
export const KEYS = 'Snow machine of Japan. Arrow keys name the parts one after the other, Escape ends it.';
export const CAPTION = 'From the coast of Siberia across 800 km of open sea to Honshu. Heights in the air and on land are drawn 45 times too large, the depth of the sea is not to scale, and the mountains are invented. The numbers come from a simple calculation of my own: one layer of air that is heated and moistened by the sea at a wind of 12 metres per second, grows into the stable air above, and is lifted over a ridge of 1,900 metres. It shows how the parts hang together and is no forecast.';
export const USES = [];
const E = END / 10, W = WIDE;
export const VIEW = { width: STAGE[0], pad: 8, maxHeight: STAGE[1], points: [[-2, W + 4.4, -1.6], [E + 2, -1.6, -1.6], [E + 2, W + 4.4, -1.6], [0, 0, FLOOR + 1.6 * UP], [E - 16, 0, FLOOR + TOP * UP], [20, 0, FLOOR + 1.2 * UP]], phone: [20, -1, 86, 55] };
export const DEFS = '';
export const CSS = `
.stl-one .ter path{stroke-width:.4px;stroke-linejoin:round}.stl-one .mk{fill:none;stroke:#7f8aa0;stroke-width:.6px;stroke-linecap:round;pointer-events:none}.stl-one .mk.lo{stroke:#adb5c4}.stl-one .mk.pale{stroke:#eef2f7;stroke-width:.7px}
.stl-one .rock{fill:#d3d9e3}.stl-one .seaf{fill:#a9b9cf}.stl-one .seaend{fill:#97a9c2}.stl-one .bed{fill:#bcc4d2}.stl-one .wv{fill:none;stroke:#8193af;stroke-width:.6px;stroke-linecap:round;pointer-events:none}
.stl-one .veil{fill:#7f97bd;fill-opacity:.11;pointer-events:none}.stl-one .toph{fill:none;stroke:#fff;stroke-width:6px;stroke-opacity:0}.stl-one .top{fill:none;stroke:#04204b;stroke-width:.2;stroke-dasharray:.5 .55}
.stl-one .wind{fill:none;stroke:#04204b;stroke-width:.3;stroke-dasharray:2.2 1.8;stroke-linecap:round;opacity:.9}.stl-one .windh{fill:none;stroke:#fff;stroke-opacity:0;stroke-width:1.6}
.stl-one .vap{fill:none;stroke:#46597f;stroke-width:.9px;stroke-linecap:round;opacity:.72}.stl-one .cl circle{fill:#7f8aa0}.stl-one .cl .in circle{fill:#fff}.stl-one .cl .sh{fill:none;stroke:#b7c0d0;stroke-width:1.5px;stroke-linecap:round}
.stl-one .flk{fill:none;stroke:#04204b;stroke-width:1.9px;stroke-linecap:round}.stl-one .rn{fill:none;stroke:#3d5a8c;stroke-width:.9px;stroke-linecap:round}.stl-one .pack{fill:#fff;stroke:#1c2b48;stroke-width:.09;stroke-linejoin:round}.stl-one .crk{fill:none;stroke:#a7b1c2;stroke-width:.7px;pointer-events:none}
.stl-one .si-ctrl button{min-width:12.5em}`;
export function build(b) {
  const { k, P, s, w, A, g } = b, z0 = FLOOR, sl = (key, cls, n, x = '') => `<path data-k="${key}" class="${cls}"${n ? ` data-n="${n}"` : ''}${x}></path>`, f = (v) => Math.round(v * 100) / 100, put = (ord, name, svg, n) => b.emit(name, [ord, 0, 0], svg, [], n ? { n } : {});
  plate(b, { x0: -2, y0: -1.6, x1: E + 2, y1: W + 4.4, t: 0.9, foot: 0.6 });
  const xs = Array.from({ length: 245 }, (_, i) => i * END / 244), gy = xs.map((x) => ground(x, W * 10)), depth = (x) => { const a = Math.max(0, Math.min(1, (x - 85) / 190)), c = Math.max(0, Math.min(1, (900 - x) / 150)); return 3.6 * Math.sin(Math.min(a, 1) * Math.PI / 2) * Math.sin(c * Math.PI / 2) * (1 - 0.32 * Math.exp(-(((x - 560) / 70) ** 2))); };
  const bed = xs.map((x) => (x < 1130 ? depth(x) : 3.2 * Math.max(0, Math.min(1, (x - 1122) / 70)))), top = xs.map((x, i) => (gy[i] > 0 ? z0 + gy[i] * UP : z0 - bed[i]));
  const rock = `M0 0L${xs.map((x, i) => `${f(x / 10)} ${f(top[i])}`).join('L')}L${E} 0Z`, water = `M${xs.map((x, i) => `${f(x / 10)} ${f(Math.min(z0, top[i]))}`).join('L')}L${E} ${z0}L0 ${z0}Z`;
  let hat = ''; for (let i = 0; i < 122; i++) for (let j = 0; j < 7; j++) { const x = (i + (j % 2) * 0.5) * END / 122, q = Math.min(243, Math.round(x / END * 244)), z = 0.5 + j * 1.05; if (z + 0.4 < top[q]) hat += `M${f(x / 10)} ${f(z)}l.32 .32`; } let wl = ''; for (let i = 0; i < 34; i++) { const x = 120 + i * 23, d = depth(x); for (const u of [0.28, 0.6]) if (d > 1) wl += `M${f(x / 10 + u * 2)} ${f(z0 - d * u)}l1 0`; }
  // land and sea seen from above
  const S = b.S, sea = b.poly([[0, 0, z0], [E, 0, z0], [E, W, z0], [0, W, z0]], true); const pac = b.poly([[111, 0, z0], [E, 0, z0], [E, W, z0], [111, W, z0]], true); let wv = '', wp = ''; for (let i = 0; i < 150; i++) { const v = (q) => { const r = Math.sin(i * 127.1 + q * 311.7) * 43758.5453; return r - Math.floor(r); }, x = 11 + v(1) * 75, y = 0.7 + v(2) * 24.6, p = S([x, y, z0]); wv += `M${p[0].toFixed(1)} ${p[1].toFixed(1)}q2 -1.4 4 0t4 0`; } for (let i = 0; i < 18; i++) { const v = (q) => { const r = Math.sin(i * 91.7 + q * 47.3) * 43758.5453; return r - Math.floor(r); }, p = S([115.2 + v(1) * 5.4, 1 + v(2) * 23.5, z0]); wp += `M${p[0].toFixed(1)} ${p[1].toFixed(1)}q2 -1.4 4 0t4 0`; }
  put(1, 'sea', `<path data-k="seatop" d="${sea}"${' '}></path><path fill="#c3cfdf" d="${pac}"/><path class="wv" d="${wp}"/><path data-k="waves" class="wv" d="${wv}"></path>` + sl('cracks', 'crk') , 'sea');
  put(2, 'siberia', b.slot('siberia', 'g', ' class="ter"'), 'siberia');
  put(3, 'honshu', b.slot('honshu', 'g', ' class="ter"'), 'mountains');
  put(4, 'rim', `<path class="iso-line" data-tone="mid" d="${b.poly([[0, W, z0 + gy[0] * UP], ...Array.from({ length: 27 }, (_, j) => [0, W - j, z0 + Math.max(0, ground(0, (W - j) * 10)) * UP])])}${b.poly(Array.from({ length: 123 }, (_, i) => [i * E / 122, 0, z0 + Math.max(0, ground(i * 10, 0)) * UP]))}${b.poly([[E, 0, z0], [E, W, z0]])}"/>`);
  put(5, 'end', `<g transform="${b.planYZ(E)}"><path class="seaend" d='M0 0L${W} 0L${W} ${z0}L0 ${z0}Z'/><path class="bed" d='M0 0L${W} 0L${W} ${f(top[244])}L0 ${f(top[244])}Z'/></g><path class="iso-line" data-tone="hi" d="${b.poly([[E, W, 0], [E, 0, 0], [E, 0, z0]])}"/>`, 'lee');
  put(6, 'vap', sl('vapour', 'vap'), 'vapour');
  for (let i = 0; i < 4; i++) put(7 + i, 'street' + i, b.slot('cl' + i, 'g', ' class="cl"'), 'cloud');
  put(12, 'fall', sl('flakes', 'flk') + sl('rain', 'rn'), 'snow');
  put(13, 'cut', `<g transform="${b.planXZ(W)}"><path class="seaf" data-n="sea" d='${water}'/><path class="mk pale" d='${wl}'/><path class="rock" d='${rock}'/><path class="mk lo" d='${hat}'/>${sl('pack', 'pack', 'snow')}<path class="ln" style="stroke-width:.09;fill:none;stroke:#1c2b48" d='${rock}M0 ${z0}'/>${sl('veil', 'veil')}${sl('top', 'top', 'layer')}<path class="windh" data-n="wind" d='${windLines()}'/><path data-k="wind" class="wind" data-n="wind" d='${windLines()}'></path></g>`);
  return {};
}
// the house base with a ruler in kilometres
function plate(b, { x0, y0, x1, y1, t, foot }) {
  const { k, P, s, w, A } = b, p = w([x0, y0, 0]), Wd = (x1 - x0) * s, D = (y1 - y0) * s, T = { x: p[0], y: p[1], w: Wd, d: D, r: 6 }, th = t * s, fh = foot * s, sv = k.solidSvg, out = [softShadow(k.haloOf(T, -th - fh, th, P))];
  for (const [x, y] of k.corners(T, 18).sort((a, c) => a[0] + a[1] - c[0] - c[1])) out.push(sv(k.cylinder(x, y, 7, -th - fh, fh * 0.4, P, 28), { tone: 'lo' }), sv(k.cylinder(x, y, 5.6, -th - fh * 0.6, fh * 0.6, P, 28), { tone: 'mid' }));
  out.push(sv(k.slabOf(T, -th, th, P, 8, 1), { tone: 'mid', inner: k.lineSvg(k.sideSeam(T, -th * 0.35, P, 8), { tone: 'faint' }) }), k.lineSvg(k.planOutline(k.insetPlan(T, 2.6), 0, P, 8), { tone: 'lo' }), k.lineSvg(k.corners(T, 6).map(([x, y]) => k.ring(x, y, 1.6, 0, P, 18) + k.lineOnTop([x - 1, y - 1], [x + 1, y + 1], 0, P)).join(''), { tone: 'lo' }));
  const yb = w([0, WIDE + 2.1, 0])[1], X = (km) => w([km / 10, 0, 0])[0], h = 1.7 * s, strip = { x: X(0) - 2, y: yb, w: X(1200) - X(0) + 4, d: h, r: 0.8 }; out.push(sv(k.slabOf(strip, 0, 0.6, P, 3), { tone: 'lo', crease: 'none' }));
  let lo = '', mid = ''; for (let q = 0; q <= 1200; q += 20) { const l = k.lineOnTop([X(q), yb], [X(q), yb + (q % 100 ? 1.8 : 4)], 0.6, P); if (q % 100) lo += l; else mid += l; } out.push(k.lineSvg(lo, { tone: 'lo' }), k.lineSvg(mid, { tone: 'mid' }));
  for (let q = 0; q <= 1200; q += 200) out.push(k.faceTextSvg(k.topMatrix([X(q) + (q === 1200 ? -1 : 1), yb + h - 1.6], 0.6, P), q === 0 ? '0 km' : String(q), { size: 6.4, tone: 'mid', anchor: q === 1200 ? 'end' : 'start' }));
  const sh = A.slab(T, -th, th, { name: 'stand.base', ground: true }, 6); b.R.solids.push(sh); b.emit('base', [E / 2, 6, 0], out.join(''), [sh], { bias: -900 });
}
