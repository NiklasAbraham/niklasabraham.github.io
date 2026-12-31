// Three columns of a glacier, 120 m deep, on one plate: wet Alps, central Greenland, inner Antarctica. A ring in each marks the depth of the chosen density, a big cube shows its grains.
import { COL, TOP, CW, CY, CUBE, rnd, mix, clamp, rhoAt, depthAt, ageAt } from './firn.live.js';
export const TITLE = 'How snow becomes ice';
export const LABEL = 'Three square columns, each 120 metres deep, stand side by side on a plate: a glacier in the Alps, the summit of Greenland and Dome C in Antarctica. On top people and a drill tent. The snow at the top is white and gets darker and denser with depth. A ring round each column marks the depth of the same density. In front lies a large cube that shows the grains and the air between them.';
export const HINT = 'Move the density, or point at a column';
export const KEYS = 'Three columns of snow and ice. Arrow keys name the parts one after the other, Escape ends it.';
export const CAPTION = 'Columns, people and tent have one scale. Depth and age in Greenland and Antarctica follow the formula of Herron and Langway (1980) with measured temperature and snowfall, reduced by 11.5 % so that the ways close at the measured depths of 77 and 100 metres. The Alpine column is a smooth curve through a pit dug on the Kesselwandferner in 1963. On a cold, windy saddle in the Alps the same takes some fifty years. Real layers are uneven, with crusts and lenses of refrozen water. The cube is drawn from the density alone: its grains do not grow with time, as real ones do.';
export const USES = [];
const BX = [1, 126], BY = [0, 87];
export const VIEW = { width: 820, pad: 8, maxHeight: 800, points: [[BX[0], BY[1], -1.8], [BX[1], BY[0], -1.8], [BX[1], BY[1], -2.2], [30, 12, TOP + 13], [104, 12, TOP + 8]], phone: [-63, -112, 78, 88] };
export const CSS = `
.stl-one .fr-pore{fill:var(--pore,#33466e);stroke:#1c2b48;stroke-width:.8px}.stl-one .fr-g0{fill:#eef3fa;stroke:#5a6985;stroke-width:.5px}.stl-one .fr-g1{fill:#cdd9ea;stroke:#5a6985;stroke-width:.5px}.stl-one .fr-g2{fill:#fff;stroke:#7f8aa0;stroke-width:.5px}
.stl-one .fr-n0{fill:#eef3fa}.stl-one .fr-n1{fill:#cdd9ea}.stl-one .fr-n2{fill:#fff}.stl-one .fr-b{fill:#33466e;stroke:none}
.stl-one .fr-ring{fill:#04204b;stroke:#04204b;stroke-width:.6px}.stl-one .fr-ring2{fill:#33466e;stroke:#04204b;stroke-width:.6px}.stl-one .fr-fall{fill:none;stroke:#7f8aa0;stroke-width:1.9px;stroke-linecap:round}
.stl-one .fr-num{font:600 5.4px var(--anatomy-mono);fill:#04204b;letter-spacing:-.1px}.stl-one .fr-ln{fill:none;stroke:#5a6985;stroke-width:.45px}.stl-one .fr-gr{fill:#fff;stroke:#8d9ab2;stroke-width:.4px}.stl-one .fr-bu{fill:none;stroke:#fff;stroke-width:1.5px;stroke-linecap:round}
`;
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)), hex = (a) => '#' + a.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
export function build(b) {
  const put = (ord, name, fn, o = {}) => { const it = b.group(name, [ord, 0, 0], fn, o); it.shapes = []; return it; }, draw = (ord, name, svg, o = {}) => b.emit(name, [ord, 0, 0], svg, [], o), ln = (d, t = 'mid') => `<path class="iso-line" data-tone="${t}" data-free="" d="${d}"/>`, slot = (key, cls) => `<path data-k="${key}" class="${cls}"></path>`;
  b.base({ x0: BX[0], y0: BY[0], x1: BX[1], y1: BY[1], t: 1.6, foot: 1, label: 'true to scale', labelX: 84, ruler: { from: 6, to: 46, big: 20 } });
  COL.forEach((c, i) => {
    const x0 = c.x, x1 = c.x + CW, [y0, y1] = CY, F = (u, z) => [x0 + u * CW, y1, TOP - z], R = (u, z) => [x1, y1 - u * CW, TOP - z], q = 40; let s = '', s2 = '';
    // tone by density: white snow to blue-grey ice, in thin slices
    const sh = (r, k) => { const u = clamp((r - 0.4) / 0.517), a = [251, 252, 254], z = k ? [122, 148, 186] : [163, 185, 215]; return hex(a.map((v, j) => mix(k ? v - 14 : v, z[j], u ** 1.5))); };
    for (let j = 0; j < q; j++) { const a = 120 * (j / q) ** 1.5, e = 120 * ((j + 1) / q) ** 1.5, r = rhoAt(c, (a + e) / 2); s += `<path style="fill:${sh(r, 0)};stroke:${sh(r, 0)};stroke-width:.4px" d="${b.poly([F(0, a), F(1, a), F(1, e), F(0, e)], true)}"/>`; s2 += `<path style="fill:${sh(r, 1)};stroke:${sh(r, 1)};stroke-width:.4px" d="${b.poly([R(0, a), R(1, a), R(1, e), R(0, e)], true)}"/>`; }
    // yearly layers (or ten, or a hundred years)
    let l = ''; for (let k = 1; k < 400; k++) { let lo = c.sy, hi = 0.91699; for (let n = 0; n < 34; n++) { const m = (lo + hi) / 2; if (ageAt(c, m) < k * c.step) lo = m; else hi = m; } const z = depthAt(c, lo); if (z > 118 || (i === 0 && z > 118)) break; if (hi > 0.91695) { continue; } const w = 0.35 * Math.exp(-z / 30); l += b.poly(range(9, (n) => F(n / 8, z + w * Math.sin(n * 1.3 + k * 2)))) + b.poly(range(7, (n) => R(n / 6, z + w * Math.sin(10.4 + n * 1.1 + k * 2)))); }
    if (i === 0) { const z0 = depthAt(c, 0.9168), a0 = ageAt(c, 0.9168); for (let z = z0, k = 0; z < 118; z += 1.05 / 0.917, k++) l += b.poly([F(0, z), F(1, z)]) + b.poly([R(0, z), R(1, z)]); void a0; }
    // grains near the top, bubbles below the depth of closure
    const zc = depthAt(c, 0.83), g = [], bu = []; for (let n = 0; n < 420; n++) { const z = rnd(n, 11 + i) ** 1.2 * zc, u = rnd(n, 12 + i); if (rnd(n, 14) > 1 - (z / zc) * 0.75) continue; g.push(n % 5 < 3 ? F(u, z + 0.2) : R(u, z + 0.2)); } for (let n = 0; n < 380; n++) { const z = mix(zc, 119, rnd(n, 15 + i) ** 1.3), u = 0.03 + 0.94 * rnd(n, 16 + i); bu.push(n % 5 < 3 ? F(u, z) : R(u, z)); }
    const pt = (l) => l.map((p) => { const v = b.S(p); return `M${v[0].toFixed(1)} ${v[1].toFixed(1)}h.01`; }).join('');
    // depth marks
    let tk = '', tx = ''; for (let z = 0; z <= 120; z += 5) tk += b.poly([F(0, z), F(z % 20 ? (z % 10 ? 0.07 : 0.12) : 0.19, z)]); for (let z = 20; z <= 100; z += 20) { const M = b.g.lay(b.w([x0, y1, TOP - z]), [b.s, 0, 0], [0, 0, b.s]); tx += `<g transform="${M}"><text transform="scale(1,-1)" x="3.6" y="4.9" style="font:600 3.6px var(--anatomy-mono);fill:#1c2b48">${z}${z === 20 ? ' m' : ''}</text></g>`; }
    draw(100 + i * 10, `col${c.key}`, s + s2 + `<path class="fr-ln" d="${l}"/><path class="fr-bu" d="${pt(bu)}"/><path style="fill:none;stroke:#8d9ab2;stroke-width:1.3px;stroke-linecap:round" d="${pt(g)}"/>` + `<path class="iso-top" d="${b.poly([[x0, y0, TOP], [x1, y0, TOP], [x1, y1, TOP], [x0, y1, TOP]], true)}"/>` + ln(tk, 'hi') + tx + ln(b.poly([[x0, y1, 0], [x1, y1, 0], [x1, y0, 0], [x1, y0, TOP], [x0, y0, TOP], [x0, y1, TOP]], true) + b.poly([[x0, y1, TOP], [x1, y1, TOP], [x1, y0, TOP]]) + b.poly([[x1, y1, 0], [x1, y1, TOP]]), 'hi') + b.dots(range(26, (n) => [x0 + rnd(n, 41) * CW, y0 + rnd(n, 42) * CW, TOP]), 0.6, 'lo'), { n: c.key });
    draw(103 + i * 10, 'ring', slot(`ringT${i}`, 'fr-ring2') + slot(`ringF${i}`, 'fr-ring') + slot(`ringR${i}`, 'fr-ring2'), { n: 'ring' });
    put(105 + i * 10, 'top', () => { const cx = x0 + 5.5, cy = y0 + 6; if (i) { b.turned('tent', [cx, cy - 4, TOP], [0, 1, 0], [[0, 2.6], [8, 2.6]], { tone: 'hi', seams: [[2, 2.6], [4, 2.6], [6, 2.6]] }); b.cyl('mast', cx, cy, TOP + 2, TOP + 8, 0.22, { tone: 'hi' }); } else { b.box('hut', cx - 2, cy - 2, TOP, cx + 2, cy + 2, TOP + 2.6, { r: 0.1, tone: 'hi' }); b.plateX('roof', [[cy - 2.5, TOP + 2.5], [cy + 2.5, TOP + 2.5], [cy, TOP + 4.6]], cx - 2.5, cx + 2.5, { tone: 'hi' }); } }, { n: 'tent' });
    for (const [u, v] of [[11.6, 9], [9.4, 12.4]]) { const it = b.man(x0 + u, y0 + v, TOP); it.shapes = []; it.key = b.g.dot(b.w([106 + i * 10, 0, 0]), b.g.V); it.n = 'tent'; }
    draw(108 + i * 10, 'fall', slot(`fall${i}`, 'fr-fall'), { n: c.key });
    put(140 + i, 'board', () => { b.box('board', c.x - 3, 29, 0, c.x + CW + 3, 36, 7, { r: 0.5, tone: 'hi', bevel: 0.2 }); }, { n: 'board', over: b.slot(`age${i}`) });
  });
  const { x, y, s: S } = CUBE; put(300, 'plinth', () => { b.box('plinth', x - 2, y - 2, 0, x + S + 2, y + S + 2, 0.7, { r: 1, tone: 'mid' }); }, { n: 'cube' });
  const faces = [[[x, y + S, 0], [x + S, y + S, 0], [x + S, y + S, S], [x, y + S, S]], [[x + S, y + S, 0], [x + S, y, 0], [x + S, y, S], [x + S, y + S, S]], [[x, y, S], [x + S, y, S], [x + S, y + S, S], [x, y + S, S]]], up = (p) => [p[0], p[1], p[2] + 0.0];
  draw(302, 'cube', `<g data-k="cube">${' '}` + faces.map((f, q) => `<path class="fr-pore" d="${b.poly(f.map(up), true)}"/>` + slot(`grain${q}`, `fr-g${q}`) + slot(`neck${q}`, `fr-n${q}`) + slot(`bub${q}`, 'fr-b')).join('') + ln(faces.map((f) => b.poly(f, true)).join(''), 'hi') + '</g>', { n: 'cube' });
  return {};
}
