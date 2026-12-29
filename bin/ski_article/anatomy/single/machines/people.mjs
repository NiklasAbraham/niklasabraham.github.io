// Who skis? What stands still behind the steps is drawn here; the steps, the people and the numbers are in people.live.js. 1 unit = 1 m.
import { readFileSync } from 'node:fs';
import { XE, XM, YB, YE, HT, MAX, N, LIFT, hill, rope, rnd, mix, paving } from './people.live.js';
const WHO = JSON.parse(readFileSync(new URL('../../../notes/data/who_machine.json', import.meta.url), 'utf8')).countries.slice(0, 9).map(({ id, name, year, def, all, allNote, age, income }) => ({ id, name, year, def, all, allNote, age, ...(income ? { income } : {}) }));
export const TITLE = 'Who skis?';
export const LABEL = 'The foot of a mountain, cut out as one block and stepped like a staircase. Each step is one age group or one income group with twenty people. Those who do not ski stand in white on the paved village square on the left, those who ski stand in navy on the snow on the right. Boards on the front of each step carry the name of the group and its share. Behind them are a ticket office, a fountain and a short lift.';
export const HINT = 'Choose a country, or point at a row';
export const KEYS = 'Who skis. Arrow keys name the rows and parts one after the other, Escape ends it.';
export const CAPTION = 'Each row is one group, drawn as 20 people, so the crowd is rounded. The boards carry the true percentages. Compare countries with care: each survey asks its own question, in its own year, with its own age or income bands. Everybody is drawn 1.75 m tall, children too. Village, slope and lift are invented, and the lift runs empty on purpose.';
export const USES = [];
const BX = [-0.9, XE + 0.9], BY = [-0.9, YE + 2];
export const VIEW = { width: 820, pad: 8, maxHeight: 760, points: [[BX[0], BY[1], -1], [BX[1], BY[0], -1], [BX[1], BY[1], -1.1], [XE - 2, 0, HT + 5.4 + 3.6], [1, 0, HT + 5]], phone: [-22.1, -14, 18.9, 21.6] };
export const DEFS = '';
const P_ = '.stl-one[data-machine=people]';
export const CSS = `${P_} .si-ctrl{gap:.45rem .45rem}${P_} .si-ctrl button{padding:.32rem .52rem}${P_} .si-ctrl button:disabled{color:#04204b;border-color:#04204b;background:#eef1f7}${P_} .si-ctrl button[data-c=age]{margin-left:auto}
${P_}:has([data-income=no]) .si-ctrl button[data-c=income]:disabled{color:#6f7a90;border-color:#dfe4ec;border-style:dashed;background:#fff}
.stl-one .pp-l{fill:none;stroke-linecap:round;stroke-linejoin:round}.stl-one .pp-s{stroke-width:.7px;stroke-linejoin:round}.stl-one .pp-t{fill:none;stroke-width:.5px}.stl-one .pp-g{fill:#33466e;fill-opacity:.13}
.stl-one .pp-pave{fill:#eef1f6}.stl-one .pp-snow,.stl-one .pp-white{fill:#fff}.stl-one .pp-soil{fill:#ccd3df}
.stl-one .pp-grain,.stl-one .pp-grain2{fill:none;stroke:#adb5c4;stroke-width:.9px;stroke-linecap:round}.stl-one .pp-grain2{stroke:#7f8aa0}
.stl-one .pp-board{fill:#fff;stroke:#7f8aa0;stroke-width:.6px}.stl-one .pp-word,.stl-one .pp-num{font-family:var(--anatomy-mono);font-weight:600;fill:#04204b}.stl-one .pp-num{font-weight:700}
.stl-one .pp-net{fill:none;stroke:#7f8aa0;stroke-width:.6px}.stl-one .pp-post{fill:none;stroke:#1c2b48;stroke-width:1.3px;stroke-linecap:round}
.stl-one .pp-hang{fill:none;stroke:#1c2b48;stroke-width:.8px}.stl-one .pp-disc{fill:#5a6985;stroke:#1c2b48;stroke-width:.5px}.stl-one .pp-rope{fill:none;stroke:#1c2b48;stroke-width:.8px}
.stl-one .pp-jet{fill:none;stroke:#4a6a9a;stroke-width:1.1px;stroke-dasharray:3 2;stroke-linecap:round}.stl-one .pp-water{fill:#a9bbd6;stroke:#1c2b48;stroke-width:.6px}
.stl-one .pp-ta{fill:#d3dae4;stroke:#46536e;stroke-width:.55px;stroke-linejoin:round}.stl-one .pp-tb{fill:#9ca8bd}.stl-one .pp-tw{fill:#fff}.stl-one .pp-glass{fill:#8d9ab2;stroke:#1c2b48;stroke-width:.5px}
.stl-one .pp-skA{fill:none;stroke:#04204b;stroke-width:1.7px;stroke-linecap:round}.stl-one .pp-skB{fill:none;stroke:#8d9ab2;stroke-width:1.7px;stroke-linecap:round}
.stl-one .pp-track{fill:none;stroke:#9ea8ba;stroke-width:.6px}
@media (max-width:620px){${P_} .si-ctrl{display:grid;grid-template-columns:repeat(6,1fr)}${P_} .si-ctrl button{grid-column:span 2;padding:.45rem .3rem}${P_} .si-ctrl button[data-c=age]{grid-column:1/4;margin:0}${P_} .si-ctrl button[data-c=income]{grid-column:4/7}${P_} .s1-cells{gap:.4rem .5rem;justify-content:space-between}${P_} .s1-cell b{font-size:.84rem}${P_} .s1-say{min-height:7.8em}}`;
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)), r1 = (v) => String(Math.round(v * 10) / 10);

export function build(b) {
  const { g } = b, draw = (ord, name, svg, o = {}) => b.emit(name, [ord, 0, 0], svg, [], o), put = (ord, name, fn, o = {}) => { const it = b.group(name, [ord, 0, 0], fn, o); it.shapes = []; return it; }, ln = (d, t = 'mid') => `<path class="iso-line" data-tone="${t}" data-free="" d="${d}"/>`, G = (x, y, d = 0) => [x, y, hill(x, y) + d], q = g.k * b.s, m = { poly: b.poly, S: b.S };
  b.base({ x0: BX[0], y0: BY[0], x1: BX[1], y1: BY[1], t: 0.6, foot: 0.4, label: 'one row, one group', labelX: 13.4, ruler: { from: 0.4, to: 10.4, big: 5 } });

  // --- square and slope behind the steps
  const ny = 20, nx = 26, grid = range(ny + 1, (j) => range(nx + 1, (i) => G(XM - 0.4 + ((XE - XM + 0.4) * i) / nx, (YB * j) / ny))), flat = b.poly([[0, 0, HT], [XM, 0, HT], [XM, YB, HT], [0, YB, HT]], true);
  let comb = ''; for (let x = XM + 2.2; x < XE - 0.2; x += 0.34) comb += b.poly(range(15, (i) => G(x, 0.25 + ((YB - 0.3 - rnd(Math.round(x * 9), 2) * 0.5) * i) / 14)));
  let track = ''; for (const [x0, a, p] of [[15.6, 0.9, 0], [17.7, 1.1, 1.4], [18.6, 0.8, 3]]) for (const e of [0, 0.16]) track += b.poly(range(40, (i) => { const y = 0.3 + (i / 39) * 7.4; return G(x0 + e + a * Math.sin(y * 1.25 + p), y); }));
  const dots = range(150, (i) => { const x = mix(XM, XE - 0.2, rnd(i, 1)), y = mix(0.2, YB, rnd(i, 2)); return G(x, y); });
  draw(0, 'square', `<path class="iso-top" d="${flat}"/><path class="pp-pave" d="${flat}"/>` + ln(paving(m, 0, YB, HT), 'faint') + ln(b.poly([[0, YB, HT], [0, 0, HT], [XM, 0, HT]]), 'hi'), {});
  draw(2, 'slope', g.sheet(grid.map((r) => r.map(b.w)), { flip: 1, tone: 'faint', crease: 9 }) + ln(comb, 'faint') + b.dots(dots, 0.4, 'lo') + `<path class="pp-track" d="${track}"/>` + ln(b.poly(range(41, (i) => G(XM - 0.4 + ((XE - XM + 0.4) * i) / 40, 0))), 'hi'), { n: 'slope' });

  // --- spruces: along the back of the square and at the top of the run
  const tree = (x, y, h, i) => { const [cx, cy] = b.S(G(x, y)), H = h * 0.866 * q, w = h * 0.2 * q, n = 6, L = [], Rt = [], sn = []; for (let k = 0; k < n; k++) { const u = (k + 1) / n, yy = -H + H * 0.9 * u ** 0.92, a = w * u ** 0.85 * (0.92 + rnd(i * 9 + k, 3) * 0.18), c = w * u ** 0.85 * (0.92 + rnd(i * 9 + k, 4) * 0.18), nn = yy - (H / n) * 0.16; L.push([-a, yy], [-a * 0.5, nn]); Rt.push([c, yy], [c * 0.5, nn]); sn.push([[-a * 0.95, yy - 0.3], [-a * 0.4, yy - H / n * 0.55], [0, yy - H / n * 0.7], [-a * 0.35, yy - H / n * 0.05]]); } L.pop(); Rt.pop(); const P = (l) => l.map((p, j) => (j ? 'L' : 'M') + r1(cx + p[0]) + ' ' + r1(cy + p[1])).join('') + 'Z', y0 = -H * 0.1;
    return `<ellipse class="pp-g" cx="${r1(cx + w * 0.5)}" cy="${r1(cy - w * 0.12)}" rx="${r1(w * 1.1)}" ry="${r1(w * 0.45)}"/><path class="pp-ta" d="${P([[-1.2, y0], [-1.2, 0.6], [1.2, 0.6], [1.2, y0]])}${P([[0, -H], ...L, [0, y0 + 1.5], ...Rt.reverse()])}"/><path class="pp-tb" d="${P([[0, -H], [w * 0.08, -H * 0.5], [w * 0.12, y0 + 1], ...Rt])}"/><path class="pp-tw" d="${sn.map(P).join('')}"/>`; };
  const T = [[7.6, 0.7, 4.3], [9.3, 0.9, 3.5], [11, 0.7, 4.5], [12.9, 1.0, 3.8], [14.5, 0.7, 4.4], [16, 0.8, 3.3], [24.4, 0.7, 3.6]].sort((a, c) => a[0] + a[1] - c[0] - c[1]);
  T.forEach(([x, y, h], i) => draw(4 + i * 0.1, 'tree', tree(x, y, h, i), { n: 'trees' }));

  // --- ticket office: hut with counter, window, gable roof with snow, chimney
  const z = HT, x0 = 2.3, x1 = 6.3, y0 = 1.5, y1 = 4, e = z + 2.35, top = z + 3.65, ym = (y0 + y1) / 2, face = (pts, t) => `<path class="${t > 3 ? 'iso-top' : 'iso-shade'}" data-shade="${t}" d="${b.poly(pts, true)}"/>`, out = (pts, t = 'mid') => ln(b.poly(pts, true), t), F = (xa, za, xb, zb, y = y1) => [[xa, y, za], [xb, y, za], [xb, y, zb], [xa, y, zb]], tx = (x, zz, y, size, t, w = 600) => `<text transform="${b.g.lay(b.w([0, y, 0]), [b.s, 0, 0], [0, 0, b.s])} translate(${x} ${zz}) scale(.05 -.05)" font-size="${size * 20}" text-anchor="middle" class="pp-word">${t}</text>`;
  let hut = face(F(x0, z, x1, e), 2) + face([[x1, y1, z], [x1, y0, z], [x1, y0, e], [x1, ym, top], [x1, y1, e]], 1), boards = ''; for (let k = 1; k < 9; k++) { const v = z + k * 0.26; boards += b.poly([[x0, y1, v], [x1, y1, v]]) + b.poly([[x1, y1, v], [x1, y0, v]]); } for (let k = 0; k < 4; k++) { const v = e + 0.1 + k * 0.27, w = (1 - (v - e) / (top - e)) * (y1 - y0) / 2; boards += b.poly([[x1, ym + w, v], [x1, ym - w, v]]); }
  hut += ln(boards, 'faint') + out(F(x0, z, x1, e)) + out([[x1, y1, z], [x1, y0, z], [x1, y0, e], [x1, ym, top], [x1, y1, e]]) + `<path class="iso-shade" data-shade="0" d="${b.poly(F(x0, z, x1, z + 0.22), true)}${b.poly([[x1, y1, z], [x1, y0, z], [x1, y0, z + 0.22], [x1, y1, z + 0.22]], true)}"/>` + ln(b.poly([[x0, y1, z + 0.22], [x1, y1, z + 0.22], [x1, y0, z + 0.22]]), 'lo');
  hut += `<path class="pp-glass" d="${b.poly(F(2.75, z + 1, 4.5, z + 1.85), true)}"/>` + ln(b.poly([[3.62, y1, z + 1], [3.62, y1, z + 1.85]]) , 'hi') + `<path class="iso-top" d="${b.poly(F(4.95, z + 0.02, 5.85, z + 1.95), true)}"/>` + out(F(4.95, z + 0.02, 5.85, z + 1.95), 'hi') + out(F(5.08, z + 1.05, 5.72, z + 1.8), 'lo') + b.dots([[5.72, y1, z + 0.9]], 0.8, 'hi') + `<path class="pp-glass" d="${b.poly([[x1, 3.2, z + 1], [x1, 2.3, z + 1], [x1, 2.3, z + 1.85], [x1, 3.2, z + 1.85]], true)}"/>` + ln(b.poly([[x1, 2.75, z + 1], [x1, 2.75, z + 1.85]]), 'hi');
  put(6, 'office', () => { b.box('counter', 2.6, y1, z + 0.86, 4.65, y1 + 0.42, z + 0.96, { r: 0.02 }); }, { n: 'office', under: hut });
  const o1 = 0.42, sl = (top - e) / (ym - y0), ez = e - o1 * sl, rf = [[x0 - 0.35, y1 + o1, ez + 0.05], [x1 + 0.35, y1 + o1, ez + 0.05], [x1 + 0.35, ym, top + 0.05], [x0 - 0.35, ym, top + 0.05]], th = 0.26, up = (l, d) => l.map(([x, y, v]) => [x, y, v + d]); let ro = face([rf[0], rf[1], ...up([rf[1], rf[0]], th)], 1) + out([rf[0], rf[1], ...up([rf[1], rf[0]], th)], 'hi') + face(up(rf, th), 4) + out(up(rf, th), 'hi');
  const gb = [[x1 + 0.35, y1 + o1, ez + 0.05], [x1 + 0.35, ym, top + 0.05], [x1 + 0.35, y0 - o1, ez + 0.05]]; ro += face([...gb, ...up([...gb].reverse(), th)], 0) + out([...gb, ...up([...gb].reverse(), th)], 'hi') + b.dots(range(26, (i) => { const u = rnd(i, 11), v = rnd(i, 12); return [mix(x0 - 0.2, x1 + 0.2, u), mix(y1 + o1 - 0.1, ym + 0.1, v), mix(ez, top, v) + 0.05 + th]; }), 0.4, 'lo');
  put(7, 'roof', () => { b.box('chimney', 3, ym + 0.1, top - 0.3, 3.45, ym + 0.55, top + 0.75, { r: 0.02 }); b.box('cap', 2.93, ym + 0.03, top + 0.75, 3.52, ym + 0.62, top + 0.87, { r: 0.02 }); }, { n: 'office', under: ro });
  put(8, 'sign', () => { b.box('sign', 2.7, y1 + 0.44, e - 0.62, 5.9, y1 + 0.5, e - 0.02, { r: 0.02 }); }, { n: 'office', over: tx(4.3, e - 0.48, y1 + 0.5, 0.46, 'TICKETS') });

  // --- ski rack, bench, fountain, lamp, turnstiles
  put(9, 'rack', () => { for (const x of [0.5, 1.9]) b.box('post', x - 0.05, 5.2, z, x + 0.05, 5.3, z + 1.15, { r: 0.01 }); b.box('bar', 0.4, 5.2, z + 1.1, 2, 5.3, z + 1.2, { r: 0.01 }); }, { n: 'office', over: range(5, (i) => { const x = 0.62 + i * 0.29; return `<path class="${i % 2 ? 'pp-skB' : 'pp-skA'}" d="${b.poly([[x, 5.62, z + 0.03], [x, 5.3, z + 1.55], [x, 5.36, z + 1.72]])}${b.poly([[x + 0.11, 5.62, z + 0.03], [x + 0.11, 5.3, z + 1.55], [x + 0.11, 5.36, z + 1.72]])}"/>`; }).join('') });
  put(10, 'bench', () => { for (const x of [3.6, 5.2]) b.box('upright', x - 0.05, 5.96, z, x + 0.05, 6.02, z + 0.98, { r: 0.01 }); for (const v of [0.62, 0.82]) b.box('back', 3.35, 6.02, z + v, 5.45, 6.08, z + v + 0.14, { r: 0.01 }); for (const x of [3.6, 5.2]) b.box('leg', x - 0.05, 6.02, z, x + 0.05, 6.6, z + 0.42, { r: 0.01 }); for (const y of [6.1, 6.28, 6.46]) b.box('slat', 3.35, y, z + 0.42, 5.45, y + 0.14, z + 0.48, { r: 0.01 }); }, { n: 'bench' });
  const fx = 9.3, fy = 4.5, Rr = 1.25, arc = (r, h) => range(37, (i) => [fx + Math.cos((i / 18) * Math.PI) * r, fy + Math.sin((i / 18) * Math.PI) * r, h]);
  put(11, 'basin', () => { b.cyl('step', fx, fy, z, z + 0.14, Rr + 0.3, { tone: 'lo' }); b.cyl('basin', fx, fy, z + 0.14, z + 0.72, Rr, { tone: 'hi', bevel: 0.03 }); }, { n: 'fountain', over: `<path class="iso-shade" data-shade="0" d="${b.poly(arc(Rr - 0.16, z + 0.72), true)}"/><path class="pp-water" d="${b.poly(arc(Rr - 0.18, z + 0.64), true)}"/>` });
  const jet = (dx, dy) => b.poly(range(9, (i) => { const u = i / 8; return [fx + dx * (0.16 + 0.6 * u), fy + dy * (0.16 + 0.6 * u), z + 1.45 + 0.12 * u - 0.93 * u * u]; }));
  put(12, 'column', () => { b.cyl('column', fx, fy, z + 0.64, z + 1.75, 0.16, { bevel: 0.02 }); b.cyl('capital', fx, fy, z + 1.75, z + 1.87, 0.24, {}); b.cyl('ball', fx, fy, z + 1.87, z + 2.15, 0.13, { bevel: 0.08 }); }, { n: 'fountain', over: `<path data-k="jet" class="pp-jet" d="${jet(1, 0)}${jet(0, 1)}"></path>` });
  put(5, 'lamp', () => { b.cyl('foot', 7.2, 3, z, z + 0.3, 0.13, {}); b.cyl('mast', 7.2, 3, z + 0.3, z + 3, 0.05, {}); b.cyl('lantern', 7.2, 3, z + 3, z + 3.4, 0.17, { tone: 'hi' }); b.cyl('hat', 7.2, 3, z + 3.4, z + 3.52, 0.24, { bevel: 0.05 }); }, { n: 'bench' });
  put(13, 'gate', () => { for (const y of [4.6, 5.7, 6.8]) { b.box('case', XM - 0.95, y - 0.12, z, XM - 0.05, y + 0.12, z + 1.0, { r: 0.05, bevel: 0.02 }); b.box('reader', XM - 0.72, y - 0.09, z + 1, XM - 0.44, y + 0.09, z + 1.1, { r: 0.02 }); } }, { n: 'gate', over: `<path class="pp-post" d="${[5.7, 4.6].map((y) => b.poly([[XM - 0.4, y + 0.12, z + 0.85], [XM - 0.4, y + 0.72, z + 0.85]]) + b.poly([[XM - 0.4, y + 0.12, z + 0.8], [XM - 0.55, y + 0.5, z + 0.4]])).join('')}"/>` });

  // --- lift: two portals, wheels, rope, drive box; fence along the edge of the run
  const mast = (k, name) => { const y = mix(LIFT.y0, LIFT.y1, k), h0 = hill(LIFT.x, y), h1 = rope(k); put(k ? 20 : 26, name, () => { b.box('block', LIFT.x - 0.4, y - 0.4, h0 - 0.05, LIFT.x + 0.4, y + 0.4, h0 + 0.3, { r: 0.05 }); b.cyl('mast', LIFT.x, y, h0 + 0.3, h1 - 0.16, 0.13, {}); b.cyl('wheel', LIFT.x, y, h1 - 0.16, h1 + 0.02, 0.58, { tone: 'hi', seams: [] }); b.cyl('hub', LIFT.x, y, h1 + 0.02, h1 + 0.2, 0.16, {}); if (!k) b.box('drive', LIFT.x - 0.32, y - 0.28, h1 + 0.2, LIFT.x + 0.32, y + 0.28, h1 + 0.62, { r: 0.05, bevel: 0.03 }); }, { n: 'lift' }); };
  const line = (x) => b.poly([[x, LIFT.y1, rope(1)], [x, LIFT.y0, rope(0)]]); mast(1, 'top'); draw(22, 'hangA', `<path class="pp-rope" d="${line(LIFT.x - 0.55)}"/>` + b.slot('hangA'), { n: 'lift' }); draw(24, 'hangB', `<path class="pp-rope" d="${line(LIFT.x + 0.55)}"/>` + b.slot('hangB'), { n: 'lift' }); mast(0, 'low');
  const fy_ = range(10, (i) => 0.3 + i * 0.82), FX = XE - 0.45; draw(28, 'fence', `<path class="pp-net" d="${[0.3, 0.6, 0.9].map((h) => b.poly(fy_.map((y) => G(FX, y, h)))).join('')}"/><path class="pp-post" d="${fy_.map((y) => b.poly([G(FX, y), G(FX, y, 1.05)])).join('')}"/>`, { n: 'fence' });

  // --- live: the cut on the right, the steps, the people
  draw(30, 'cut', b.slot('cut'), { n: 'ground' });
  for (let r = 0; r < MAX; r++) draw(32 + r, `t${r}`, b.slot(`t${r}`), { n: `row${r}` });
  for (let r = 0; r < MAX; r++) draw(50 + r, `q${r}`, `<g data-k="q${r}">${range(N + 1, (j) => b.slot(`q${r}_${j}`)).join('')}</g>`, { n: `row${r}` });
  return { who: WHO };
}
