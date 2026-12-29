// Nine skis in a rack. What stands still is built here, skis, specimen and turn are in skis.live.js. 1 unit = 1 cm.
import { SKIS, DX, XA, YR, FIELD, SPEC, START, arc } from './skis.live.js';
export const TITLE = 'Nine skis in 5,000 years';
export const LABEL = 'Nine skis stand in a rack side by side, in their true lengths and widths, from a wide wooden plank of about 3200 BC over a Telemark ski, a wooden ski with steel edges, the metal Head Standard and a glass fibre racing ski to the strongly waisted Elan of 1991, a slalom ski, a downhill ski and a wide powder ski. The chosen one is lifted out. In front of the rack stands a large cut through its middle, and on a plate of snow a small skier draws the turn that belongs to its shape.';
export const HINT = 'Choose a ski, or point at one';
export const KEYS = 'Nine skis in a rack. Arrow keys name them one after the other, Escape ends it.';
export const CAPTION = 'Lengths, widths and bent tips stand in the rack in one true scale. Widths of the first ski at tip and tail, the lengths of the skis of the 1860s and 1968 and the outline of the downhill ski are assumed, the last from the rules. The cut through the middle is eight times as wide and twelve times as thick as in life, and its inside follows the way skis of that time were built, not one opened ski. The 1939 ski has the outline of a carved one and the glued inside of others from that time; the cut of the 1991 prototype shows the shell that Elan built by 1994. The sidecut radius of the 1968 ski is worked out from its depth. The lines in the snow use the radius of the sides alone: on its edge a ski turns tighter, and old skis mostly skidded. Bindings, patterns and the poles between the skis are simplified and stand for their time, not for one maker.';
export const USES = [];
const PX0 = -4, PX1 = 252, PY0 = 0, PY1 = 116;
export const VIEW = { width: 820, pad: 10, maxHeight: 790, points: [[PX0, PY0, -6], [PX1, PY0, -6], [PX0, PY1, -6], [PX1, PY1, -6], [XA, YR + 14, 215], [XA + DX, YR + 14, 247]], phone: [-84, -190, 176, 130] };
export const DEFS = '';
export const CSS = `.stl-one[data-machine=skis] .si-ctrl{gap:.45rem .45rem}.stl-one[data-machine=skis] .si-ctrl button:disabled{color:#04204b;border-color:#04204b;background:#eef1f7}
.stl-one .sk-ghost{fill:none;stroke:#aab4c4;stroke-width:.7px;stroke-dasharray:3 3}
.stl-one .sk-turn{fill:none;stroke:#7f8aa0;stroke-width:.8px;stroke-dasharray:3 3}
.stl-one .sk-cut{fill:none;stroke:#04204b;stroke-width:1.2px;stroke-linecap:round;stroke-linejoin:round}
@media (max-width:620px){.stl-one[data-machine=skis] .si-ctrl button{flex:1 1 28%;padding:.45rem .3rem}.stl-one[data-machine=skis] .si-ctrl button[data-c=play]{flex-basis:100%}.stl-one[data-machine=skis] .s1-say{min-height:9.3em}}`;

export function build(b) {
  const { A, w } = b, solid = (x0, y0, z0, x1, y1, z1, name) => { const q = A.box(w([x0, y0, z0]), w([x1, y1, z1]), { name: `skis.${name}` }); b.R.solids.push(q); return q; }, xe = XA + DX * (SKIS.length - 1);
  b.base({ x0: PX0, y0: PY0, x1: PX1, y1: PY1, t: 4, foot: 2, label: 'section 8 x', ruler: { from: 4, to: 154, big: 50 } });
  const last = b.items[b.items.length - 1]; last.svg = last.svg.replace('>150 m<', '>150 cm<');
  // rack: posts, two rails with pegs, a tray for the tails
  for (const x of [2, (XA + xe) / 2 + DX / 2, xe + 13]) { b.box('post', x - 1.6, 6, 1.6, x + 1.6, 9.2, 158, { r: 0.3, n: 'rack' }); b.box('shoe', x - 3, 3, 0, x + 3, 11.6, 1.6, { r: 0.8, n: 'rack', tone: 'lo' }); }
  for (const z of [52, 142]) b.box('rail', 0, 9.2, z, xe + 15, 11.6, z + 6, { r: 0.4, n: 'rack', extra: b.dots(SKIS.map((_, i) => [XA + i * DX - DX / 2 + 0.01, 11.6, z + 3]), 0.8) });
  b.box('rod', -2.6, 11.8, 0, 1.4, 13.4, 200, { r: 0.2, n: 'rack', extra: b.line(Array.from({ length: 19 }, (_, i) => b.poly([[-2.6, 13.4, (i + 1) * 10], [(i + 1) % 5 ? -0.8 : 1.4, 13.4, (i + 1) * 10]])).join(''), 'mid') });
  b.box('tray', 6, 11.8, 0, xe + 11, 21, 1.2, { r: 0.5, tone: 'lo', n: 'rack' });
  SKIS.forEach((q, i) => { const x = XA + i * DX, h = Math.max(...q.w) / 20; b.emit(`ski${i}`, [x, YR + 4, 60], b.slot(`k${i}`), [solid(x - h, YR, 1.2, x + h, YR + 17, q.L + 15, `ski${i}`)], {}); b.emit('no', [x, 36, 0], b.text(x, 31, 0.02, ['3200 BC', '1860s', '1939', '1950', '1968', '1991', 'slalom', 'downhill', 'powder'][i], i > 5 ? 6.4 : 7.6, { tone: 'hi', anchor: 'middle' }), [], { bias: -400, n: q.key }); });
  // the poles that went with them, standing in the tray between the skis: one long staff, then pairs of bamboo, steel, aluminium and carbon. Lengths and baskets as usual in their time
  const ring = (n, x, y, z, r, hub, spokes, o) => { const c = (q, m = 40) => b.poly(Array.from({ length: m }, (_, i) => [x + Math.cos((i / m) * Math.PI * 2) * q, y + Math.sin((i / m) * Math.PI * 2) * q, z]), true); let d = ''; for (let i = 0; i < spokes; i++) { const a = ((i + 0.3) / spokes) * Math.PI * 2; d += b.poly([[x + Math.cos(a) * hub, y + Math.sin(a) * hub, z], [x + Math.cos(a) * r, y + Math.sin(a) * r, z]]); } b.emit(n, [x, y, z], `<path class="ln" style="stroke:#5d6a83;stroke-width:1.5px" d="${c(r)}"/>` + b.line(c(r * 0.82) + d, 'mid'), [], o); };
  const pole = (i, dx, L, r, kind) => { const x = XA + i * DX + dx, y = 14.2, o = { n: 'poles', owner: 'skis.poles' };
    b.group('pole', [x, y, 60], () => { b.cyl('ptip', x, y, 1.2, 5, r * 0.45, { tone: 'hi' }); const zb = kind === 'staff' ? 0 : 9; if (kind === 'wide') ring('basket', x, y, zb, 5.2, r, 4, { bias: 0 }); else if (kind === 'small') b.turned('basket', [x, y, zb - 1], [0, 0, 1], [[0, 1.2], [1.2, 3.1], [1.6, 3.1], [2, 1.1]], { tone: 'mid' }); else if (kind === 'powder') b.turned('basket', [x, y, zb - 1], [0, 0, 1], [[0, 1.4], [0.8, 4.8], [1.3, 4.8], [1.8, 1.1]], { tone: 'mid' });
      b.cyl('shaft', x, y, 5, L - 13, r, { tone: 'mid', seams: kind === 'staff' ? [] : kind === 'wide' ? [24, 46, 68, 88].filter((q) => q < L - 20).map((q) => [q, r]) : [[14, r], [L - 34, r]] }); if (kind !== 'staff') { b.cyl('grip', x, y, L - 13, L - 1, r * 1.75, { tone: 'hi', seams: [2.5, 5, 7.5].map((q) => [q, r * 1.75]) }); b.cyl('knob', x, y, L - 1, L + 0.6, r * 2.3, { tone: 'hi' }); } else b.cyl('grip', x, y, L - 13, L, r, { tone: 'mid' }); }, { ...o, sort: false, over: kind === 'staff' ? '' : `<path class="hl" d="${b.poly([[x + r * 1.7, y + 0.6, L - 1.5], [x + r * 3.4, y + 1.6, L - 9], [x + r * 2.6, y + 1.8, L - 17], [x + r * 0.9, y + 1.2, L - 10]])}" style="fill:none;stroke:#5d6a83;stroke-width:1.3px"/>` }); };
  pole(1, 12.5, 178, 1.35, 'staff'); pole(2, 10.6, 138, 1, 'wide'); pole(2, 14.8, 138, 1, 'wide'); pole(3, 12.6, 130, 0.8, 'wide'); pole(4, 12.8, 124, 0.85, 'small'); pole(6, 11.4, 116, 0.75, 'small'); pole(6, 15, 116, 0.75, 'small'); pole(7, 11, 122, 0.8, 'powder');
  // a ski boot and a measuring rod, both in true size
  const bx = xe + 28, by = 15, O = { n: 'boot', owner: 'skis.boot' };
  b.group('boot', [bx, by + 15, 15], () => {
    const pr = (nm, pts, x0, x1, o = {}) => b.plateX(nm, pts, bx + x0, bx + x1, { r: 0, ...o });
    pr('sole', [[by, 0], [by + 31, 0], [by + 31, 2.2], [by, 2.2]], -3.6, 3.6, { tone: 'hi' });
    pr('shell', [[by + 1, 2.2], [by + 30, 2.2], [by + 30, 5.6], [by + 27, 8.6], [by + 15, 14], [by + 1, 14]], -4.8, 4.8, { tone: 'hi' });
    pr('cuff', [[by, 11.5], [by + 14.5, 11.5], [by + 18.5, 34], [by + 3, 31]], -5.4, 5.4, { tone: 'hi' });
    pr('liner', [[by + 3.6, 31], [by + 17.6, 33.8], [by + 18.4, 37.5], [by + 4.2, 35]], -4.4, 4.4, { tone: 'mid' });
  }, { ...O, over: (() => { let s = ''; const x = bx + 4.8, X = bx + 5.4, q = (xx, y, z, l, k = 0) => `<path class="hl" d="${b.poly([[xx, y, z], [xx, y + l, z + k], [xx, y + l, z + k + 1.5], [xx, y, z + 1.5]], true)}" style="fill:#8b96aa;stroke:#1c2b48"/>`; s += q(x, by + 19, 6.4, 6, -0.4) + q(x, by + 12.6, 8.6, 6.4, -0.6) + q(X, by + 7, 17, 7.6, 0.8) + q(X, by + 8, 24.5, 7.6, 0.8); s += b.line(b.poly([[x, by + 1.4, 4.4], [x, by + 29.8, 4.4]]) + b.poly([[X, by + 2.6, 28.5], [X, by + 17.2, 31]]), 'mid') + `<circle cx="${b.S([X, by + 4.6, 13.8])[0].toFixed(1)}" cy="${b.S([X, by + 4.6, 13.8])[1].toFixed(1)}" r="1.6" fill="#fff" stroke="#1c2b48" stroke-width=".6"/>`; return s; })() });
  // snow plate with the turns of all skis
  const f = FIELD, dots = []; for (let i = 0; i < 260; i++) { const r = (k) => { const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); }; dots.push([f.x0 + 1 + r(1) * (f.x1 - f.x0 - 2), f.y0 + 1 + r(2) * (f.y1 - f.y0 - 2), f.z]); }
  const ghost = (R) => { const a = arc(R), n = 26; return b.poly(Array.from({ length: n + 1 }, (_, i) => [...a.at((a.len * i) / n).slice(0, 2), f.z])); };
  b.box('snow', f.x0, f.y0, 0, f.x1, f.y1, f.z, { r: 1.5, n: 'field', extra: b.dots(dots, 0.45, 'lo') + `<path class="sk-ghost" d="${[...new Set(SKIS.map((q) => q.R))].map(ghost).join('')}"/>` + b.line(b.poly([[66, f.y1 - 3, f.z], [106, f.y1 - 3, f.z]]) + b.poly([[66, f.y1 - 4, f.z], [66, f.y1 - 2, f.z]]) + b.poly([[106, f.y1 - 4, f.z], [106, f.y1 - 2, f.z]]), 'mid') + b.text(86, f.y1 - 5, f.z, '10 m', 7.2, { anchor: 'middle' }) });
  b.emit('turn', [60, 80, f.z + 1], '<g data-n="field">' + b.slot('turn', 'path', ' class="sk-turn"') + b.slot('cutA', 'path', ' class="sk-cut"') + b.slot('cutB', 'path', ' class="sk-cut"') + '</g>', [], { bias: 20 });
  b.emit('rider', [60, 80, f.z + 3], b.slot('rider'), [], { n: 'rider', bias: 40 });
  const S = SPEC; b.box('stand', S.x - 64, S.y - S.d - 2, 0, S.x + 64, S.y + 2, S.z - 0.5, { r: 1, bevel: 0.3, n: 'section' });
  b.emit('spec', [S.x, S.y, S.z + 8], b.slot('spec'), [solid(S.x - 62, S.y - S.d, S.z, S.x + 62, S.y, S.z + 30, 'spec')], {});
  return {};
}
