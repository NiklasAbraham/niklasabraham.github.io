// Finishing train of a hot strip mill. The front frames of the first three stands are cut off low, so that rolls and strip are open to the viewer; the other four are whole.
// What stands still is built here, what moves is in mill.live.js.
import { strip } from '../../../../../assets/js/steel-phys-core.js';
import { heat, heatTones } from '../../house.mjs';
import { N, SP, XS, OPEN, XIN, XP, ZC, HW, RW, RB, BAR, DESC, HEADERS, GAUGE, COIL, RM, OUT, BOARD, drawn } from './mill.live.js';

export const TITLE = 'Seven stands, one strip';
export const LABEL = 'The finishing train of a hot strip mill. A glowing bar comes in at the back on the left, passes water jets and then seven rolling stands in a row, gets thinner and faster behind each of them, runs under water curtains and is wound into a coil at the front on the right. The front frames of the first three stands are cut off, so that the two thin and two thick rolls of each stand can be seen turning. Boards on the stands show thickness and speed.';
export const HINT = 'Move a slider, or point at a part';
export const KEYS = 'Finishing train of a hot strip mill. Arrow keys name the parts one after the other, Escape ends it.';
export const CAPTION = 'Thickness and speed behind every stand for equal relative reduction and constant volume flow, starting from a 35 mm bar. The boards show both, and the picture runs in real time. The pale marks are put on the bar at equal distances and spread as the strip speeds up. The strip is drawn 15 times too thick, in the right proportion from stand to stand. Its colours follow the temperatures of documented strips and do not change with the sliders. Widening is neglected, and real mills distribute the reduction unevenly. Not every setting is one a real mill could run. The way to the coiler is far longer, and the machines are simplified.';
export const USES = ['strip'];
const X0 = -9, X1 = 52.4, Y0 = -12.6, Y1 = 5.2;
export const VIEW = { width: 820, pad: 10, maxHeight: 700, azimuth: 38, points: [[X0, Y0, -1.8], [X0, Y1, -1.8], [X1, Y0, -1.8], [X1, Y1, -1.8], [0.7, -3.2, 10.1], [0, -11, 4.4], [X0, Y0, 0]], phone: [-7.2, -10.6, 14.4, 8.2] };
export const DEFS = '';
const hotCss = (T) => { const h = heatTones(T); return `.stl-one .ml-hot${T}{--anatomy-paper:${h.shade[2]};${h.shade.map((c, i) => `--anatomy-shade-${i}:${c}`).join(';')};--anatomy-top:${h.top};--anatomy-hi:${h.edge};--anatomy-mid:${h.edge}}`; };
export const CSS = `${hotCss(330)}${hotCss(480)}
.stl-one .ml-j{stroke-width:.5px;vector-effect:non-scaling-stroke}
.stl-one .ml-mark{fill:none;stroke-width:1.3px;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke;pointer-events:none}
.stl-one .ml-wet{fill:none;stroke:#4a6a9a;stroke-width:.8px;stroke-dasharray:4 3;stroke-linecap:round;vector-effect:non-scaling-stroke}
.stl-one .ml-veil{fill:#8fa3c4;fill-opacity:.2;stroke:none}
.stl-one text.ml-n{font-family:var(--anatomy-mono);font-weight:600;fill:#04204b}.stl-one text.ml-u{font-family:var(--anatomy-mono);font-weight:500;fill:#4a5670}
.stl-one .ml-row{display:none}
@media (max-width:620px){.stl-one .ml-row{display:grid;grid-template-columns:auto repeat(7,1fr);gap:0 .3rem;margin-top:.55rem;padding-top:.5rem;border-top:1px solid #e6eaf1;font:500 .7rem/1.5 var(--anatomy-mono);font-style:normal;text-align:right;font-variant-numeric:tabular-nums}.stl-one .ml-row i{font-style:normal;white-space:pre}.stl-one .ml-row i::before{content:attr(data-i) "\\A" attr(data-a);color:#04204b}.stl-one .ml-row i::after{content:"\\A" attr(data-b);color:#4a5670}.stl-one .ml-row .ml-h{text-align:left}.stl-one .ml-row .ml-h::before{content:"stand\\A mm";color:#7d889d}.stl-one .ml-row .ml-h::after{content:"\\A m/s";color:#7d889d}.stl-one[data-machine=mill] .s1-say{min-height:11.4em}}
`;

const HX = 1.3, PW = 0.5, YB = [-2.05, -1.4], YF = [1.4, 2.05], SILL = 0.55, ZY = 6.5, TOP = 7.4, CUTZ = 1.15, NECK = 1.8, CAP = 2.2;
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i));

const tag = (n) => ({ under: `<g data-n="${n}">`, over: '</g>' }); // a name for a part inside a moving group, where only the drawing is kept
const slotX = (b, x, y0, z0, y1, z1) => b.poly([[x, y0, z0], [x, y1, z0], [x, y1, z1], [x, y0, z1]], true);
const axles = (b) => (x, z, r) => { b.rod('r', [x, -1.46, z], [x, -1.2, z], r * 0.5, {}); b.rod('r', [x, -1.2, z], [x, 1.2, z], r, {}); b.rod('r', [x, 1.2, z], [x, 1.46, z], r * 0.5, {}); };

export function build(b) {
  const { g, w, s, A } = b, home = strip({}).h.slice(1), axle = axles(b);
  b.base({ x0: X0, y0: Y0, x1: X1, y1: Y1, label: '7 stands', labelX: 38.6, ruler: { from: -7.6, to: 12.4, big: 10 } });

  // --- entry: roller table and water jets
  const roller = (x, r = 0.2) => b.group('roller', [x, 0, 2.5], () => { for (const y of [-1.5, 1.28]) b.box('foot', x - 0.13, y, 0, x + 0.13, y + 0.22, ZC - drawn(35) / 2 - r * 1.5, { r: 0, tone: 'lo' }); axle(x, ZC - drawn(35) / 2 - r + 0.005, r); }, { n: 'table' });
  for (const x of [-7.6, -6.5, -5.4, -3, -1.9]) roller(x);
  b.box('jetpost', DESC - 0.25, -1.95, 0, DESC + 0.25, -1.5, 5.1, { r: 0, n: 'jets', extra: b.dots([[DESC, -1.5, 1], [DESC, -1.5, 2.2]], 0.6) });
  b.rod('jetlow', [DESC, -1.5, 1.95], [DESC, 1.15, 1.95], 0.14, { n: 'jets' });
  b.rod('jettop', [DESC, -1.5, 4.55], [DESC, 1.15, 4.55], 0.17, { n: 'jets', seams: [[0.3, 0.17], [2.4, 0.17]] });
  b.pipe('jetpipe', [[DESC, -1.95, 4.1], [DESC, -3.6, 4.1], [DESC, -3.6, 0]], 0.17, { n: 'jets' });
  const nozzle = range(6, (i) => -0.85 + i * 0.34);
  b.emit('jets', [DESC, 0.1, 4], `<path data-k="jets" class="ml-wet" d="${nozzle.map((y) => b.poly([[DESC, y, 4.38], [DESC + 0.28, y - 0.14, 3.42]]) + b.poly([[DESC, y, 4.38], [DESC + 0.28, y + 0.14, 3.42]])).join('')}"></path>`, b.rec(A.box(w([DESC, -1, 3.45]), w([DESC + 0.3, 1, 4.36]), { name: 'mill.jets' }), { touch: ['mill.jettop'] }), { n: 'jets', bias: 1 });

  drive(b);
  for (let i = 0; i < N; i++) stand(b, i, home[i]);
  loopers(b);

  // --- the strip: one drawing for the whole line; its solids are thin pieces between the rolls
  const cuts = [[XIN, 0], [-0.6, 0], ...XS.slice(0, -1).flatMap((x) => [[x, 0], [x + 0.9, 0.04], [x + 1.7, 0.09], [x + 2.5, 0.16], [x + 3.5, 0.09], [x + 4.3, 0.04], [x + 5.1, 0]]), [XS[N - 1], 0], [XP, 0]], thin = cuts.slice(1).map(([x1], i) => { const [x, z] = cuts[i], h = i === 0 ? drawn(35) / 2 : drawn(home[Math.min(N - 1, Math.max(0, Math.floor(x / SP) + (x1 % SP === 0 && x >= 0 ? 1 : 0)))]) / 2; return Object.assign(A.box(w([x, -HW, ZC + z - h]), w([x1, HW, ZC + z + h]), { name: 'mill.strip' }), { owner: 'mill.strip', touch: ['mill.lroll', 'mill.work', 'mill.r', 'mill.pinch'] }); });
  b.emit('strip', [20, 0, ZC], b.slot('strip') + `<g style="stroke:${heat(1650).core}">${range(N + 1, (i) => b.slot(`mk${i}`, 'path', ' class="ml-mark"')).join('')}</g>`, thin.map((q) => { b.R.solids.push(q); return q; }), { n: 'strip' });

  exit(b); store(b); front(b);
  return { home, neck: NECK, cap: CAP };
}

// a four-high stand: two frames, bearing blocks, two thin and two thick rolls. The rolls and blocks of one half travel with the gap
function stand(b, i, mm) {
  const { g, w, s, A } = b, x = XS[i], open = i < OPEN, h = drawn(mm) / 2, zw = [ZC - h - RW, ZC + h + RW], zb = [ZC - h - 2 * RW - RB, ZC + h + 2 * RW + RB], way = [[0, 0, 0], [0, 0, 0.07], [0, 0, -0.03]], wayLo = way.map((v) => [0, 0, -v[2]]);
  const side = g.tone([0, 1, 0]), end = g.tone([1, 0, 0]), face = (pts, t, l = 'hi') => `<path class="iso-shade" data-shade="${t}" d="${b.poly(pts, true)}"/>${l ? b.line(b.poly(pts, true), l) : ''}`;
  const own = `mill.stand${i}`, O = { owner: own }, tube = (y, r0, z0, z1, tone) => { const p = w([x, y, z0]); return b.k.solidSvg(b.k.cylinder(p[0], p[1], r0 * s, p[2], (z1 - z0) * s, b.P, 28), { tone }); };
  const frame = (y0, y1, name) => b.group(name, [x, (y0 + y1) / 2, 3.6], () => {
    b.box('sill', x - HX, y0, 0, x + HX, y1, SILL, { r: 0 }); for (const e of [-1, 1]) b.box('post', e < 0 ? x - HX : x + HX - PW, y0, SILL, e < 0 ? x - HX + PW : x + HX, y1, ZY, { r: 0 }); b.box('yoke', x - HX, y0, ZY, x + HX, y1, TOP, { r: 0 });
  }, { n: 'housing', owner: own, over: (() => { // one cast piece: front and side face without joints, the window dark
    const o = b.poly([[x - HX, y1, 0], [x + HX, y1, 0], [x + HX, y1, TOP], [x - HX, y1, TOP]], true), c = 0.22, win = [[x - HX + PW, y1, SILL], [x + HX - PW, y1, SILL], [x + HX - PW, y1, ZY - c], [x + HX - PW - c, y1, ZY], [x - HX + PW + c, y1, ZY], [x - HX + PW, y1, ZY - c]], q = b.poly(win, true);
    const flank = [[x + HX, y0, 0], [x + HX, y1, 0], [x + HX, y1, TOP], [x + HX, y0, TOP]];
    return face(flank, end, null) + b.line(b.seg([[x + HX, y0 + 0.12, 0], [x + HX, y0 + 0.12, TOP]]), 'faint') + b.line(b.poly(flank, true), 'hi') + `<path class="void" d="${q}"/><g data-n="cyl">${tube(y1 - 0.33, 0.24, 5, 6, 'lo')}${tube(y1 - 0.33, 0.33, 5.95, ZY, 'mid')}${tube(y1 - 0.33, 0.37, 6.08, 6.2, 'mid')}</g>` + b.line(b.poly([[x - HX + PW + 0.12, y1, SILL], [x - HX + PW + 0.12, y1, ZY - c + 0.12]]), 'lo') + `<path class="iso-shade" data-shade="${side}" fill-rule="evenodd" d="${o}${q}"/>` + b.line(b.seg(...[-1, 1].map((e) => [[x + e * (HX - 0.1), y1, 0], [x + e * (HX - 0.1), y1, TOP]])), 'faint') + b.line(o + q, 'hi')
      + b.dots([-1, 1].flatMap((e) => [[x + e * (HX - 0.25), y1, 0.28], ...range(5, (k) => [x + e * (HX - 0.25), y1, 1.5 + k * 1.15]), [x + e * 0.75, y1, 6.95]]), 0.55, 'mid'); })() });
  frame(...YB, 'backframe');
  // cylinder between yoke and upper bearing block; its cover sits on top of the yoke
  const cylinder = (y, front) => { const Y = front ? YF : YB; b.box('capcover', x - 0.42, (Y[0] + Y[1]) / 2 - 0.24, TOP, x + 0.42, (Y[0] + Y[1]) / 2 + 0.24, TOP + 0.24, { r: 0.06, n: 'cyl', ...O }); };
  const block = (key, dir, front) => { const y0 = front ? YF[1] : YB[1], y1 = y0 + (front ? 0.09 : 0.05), e = dir; const zW = zw[e], zB = zb[e], up = e ? 1 : -1;
    b.moving(`${key}${i}`, [x, (y0 + y1) / 2, zB], e ? way : wayLo, () => {
      b.box('blockB', x - 0.86, y0, zB - (e ? 0.6 : 0.74), x + 0.86, y1, zB + (e ? 0.74 : 0.6), { ...O, r: 0, extra: b.dots([-1, 1].flatMap((u) => [-0.5, 0.5].map((v) => [x + u * 0.72, y1, zB + v])), 0.5) }); b.box('blockW', x - 0.82, y0, zW - 0.3, x + 0.82, y1, zW + 0.3, { ...O, r: 0, extra: b.dots([-1, 1].flatMap((u) => [-0.2, 0.2].map((v) => [x + u * 0.7, y1, zW + v])), 0.45) });
      if (front) { b.turned('capB', [x, y1, zB], [0, 1, 0], [[0, 0.44], [CAP - y1 - 0.03, 0.44], [CAP - y1, 0.41]], { ...O, tone: 'mid' }); b.turned('capW', [x, y1, zW], [0, 1, 0], [[0, 0.24], [CAP - y1 - 0.03, 0.24], [CAP - y1, 0.22]], { ...O, tone: 'mid' }); b.emit('spin', [x, CAP, zB], b.slot(`mc${e}${i}`, 'path', ' class="iso-line" data-tone="mid" data-free=""'), [], { bias: 30 }); } }, { n: 'chock', bias: front ? 3 : 0.5 }); };
  block('lo', 0, false); block('up', 1, false); if (open) cylinder(-1.72, false);
  const rolls = (e) => b.moving(`${e ? 'up' : 'lo'}${i}`, [x, 0, zb[e]], e ? way : wayLo, () => {
    const y0 = -1.35, neck = (open ? NECK : 1.38) - y0, roll = (name, z, r, rn) => { b.turned(name, [x, y0, z], [0, 1, 0], [[0, rn], [-BAR - y0, rn]], O); b.turned(name, [x, -BAR, z], [0, 1, 0], [[0, r - 0.03], [0.03, r], [2 * BAR - 0.03, r], [2 * BAR, r - 0.03]], { ...O, tone: 'hi' }); b.turned(name, [x, BAR, z], [0, 1, 0], [[0, rn], [neck + y0 - BAR, rn]], { ...O, tone: 'hi' }); };
    b.group('backup', [x, 0, zb[e]], () => roll('backup', zb[e], RB, 0.38), { ...tag('backup'), owner: own }); b.group('work', [x, 0, zw[e]], () => roll('work', zw[e], RW, 0.21), { ...tag('work'), owner: own }); if (e && open) b.group('spraybar', [x + 1.05, 0, ZC + 1.32], () => b.rod('spraybar', [x + 1.05, -1.4, ZC + 1.32], [x + 1.05, 1, ZC + 1.32], 0.07, O), { ...tag('pipes'), owner: own, bias: 40 }); b.emit('spin', [x, 1, ZC], b.slot(`ma${e}${i}`, 'path', ' class="iso-line" data-tone="lo" data-free=""') + (open ? b.slot(`mc${e}${i}`, 'path', ' class="iso-line" data-tone="mid" data-free=""') : ''), [], { bias: 60 }); }, { n: e ? 'backup' : 'backup' });
  rolls(0); rolls(1);
  // water for the rolls: a pipe from the main down to the frame; in the open stands the spray bar along the barrel shows
  const cx = x + 1.46, cz = ZC + 1.32; b.cyl('collar', cx, -2.45, 6.9, 6.985, 0.115, { n: 'pipes', owner: 'mill.collar', touch: ['mill.main0.13', 'mill.cool'] }); b.pipe('cool', [[cx, -2.45, 6.9], [cx, -2.45, cz], [cx, -1.72, cz], [x + HX, -1.72, cz]], 0.075, { n: 'pipes', max: 60 });
  if (open) b.group('stub', [x, 1.7, 0.6], () => { b.box('sill', x - HX, YF[0], 0, x + HX, YF[1], SILL, { r: 0 }); for (const e of [-1, 1]) { const a = e < 0 ? x - HX : x + HX - PW; b.box('stubpost', a, YF[0], SILL, a + PW, YF[1], CUTZ, { r: 0, tone: 'hi', extra: `<path class="ln cut2" d="${b.poly([[a, YF[0], CUTZ], [a + PW, YF[0], CUTZ], [a + PW, YF[1], CUTZ], [a, YF[1], CUTZ]], true)}"/>` + b.line(b.seg(...range(3, (k) => { const u = (k + 1) / 4; return [[a + PW * u, YF[0], CUTZ], [a, YF[0] + (YF[1] - YF[0]) * u, CUTZ]]; }), ...range(3, (k) => { const u = (k + 1) / 4; return [[a + PW, YF[0] + (YF[1] - YF[0]) * u, CUTZ], [a + PW * u, YF[1], CUTZ]]; })), 'mid') }); } }, { n: 'cut', owner: own });
  else { frame(...YF, 'frontframe'); block('lo', 0, true); block('up', 1, true); cylinder(1.72, true); }
  // board on two legs, on top of the back frame
  const B = BOARD, X = x + B.x; for (const y of [-1.95, -2.8]) b.box('boardleg', X - 0.16, y, y > -2.1 ? TOP : 6.98, X - 0.02, y + 0.14, B.z0, { r: 0, tone: 'lo', n: 'board', ...O });
  b.box('board', X - 0.16, B.y1, B.z0, X, B.y0, B.z1, { r: 0, tone: 'hi', n: 'board', ...O, extra: `<path class="iso-top" d="${b.poly([[X, B.y0, B.z0], [X, B.y1, B.z0], [X, B.y1, B.z1], [X, B.y0, B.z1]], true)}"/>` + b.line(b.poly([[X, B.y0, B.z0], [X, B.y1, B.z0], [X, B.y1, B.z1], [X, B.y0, B.z1]], true), 'hi') + b.line(b.poly([[X, B.y0 - 0.1, B.z0 + 0.1], [X, B.y1 + 0.1, B.z0 + 0.1], [X, B.y1 + 0.1, B.z1 - 0.1], [X, B.y0 - 0.1, B.z1 - 0.1]], true) + b.poly([[X, B.y0 - 0.1, (B.z0 + B.z1) / 2 - 0.02], [X, B.y1 + 0.1, (B.z0 + B.z1) / 2 - 0.02]]), 'faint') + b.slot(`bd${i}`) });
}

// drive side: pipe bridge, spindles, gearbox, motor
function drive(b) {
  const { w } = b, xa = -2.4, xb = XS[N - 1] + 2.25;
  XS.forEach((x, i) => {
    const h = 0.03, zg = [ZC - 0.62, ZC + 0.62], zr = [ZC - h - RW - 0.06, ZC + h + RW + 0.06];
    b.group('motor', [x, -10, 2.5], () => { b.box('plinth', x - 1.2, -11.6, 0, x + 1.2, -8.3, 1.75, { r: 0, bevel: 0.05, extra: b.line(range(6, (k) => slotX(b, x + 1.2, -11.1 + k * 0.42, 0.45, -11.02 + k * 0.42, 1.2)).join(''), 'lo') + b.dots([[x + 1.2, -11.45, 0.2], [x + 1.2, -8.45, 0.2], [x + 1.2, -11.45, 1.5], [x + 1.2, -8.45, 1.5]], 0.5) }); b.turned('body', [x, -11.4, 3.1], [0, 1, 0], [[0, 1.05], [0.25, 1.2], [2.55, 1.2], [2.8, 1.05], [2.8, 0.45], [3.05, 0.45]], { seams: range(7, (k) => [0.45 + k * 0.32, 1.2]) }); b.box('terminal', x - 0.4, -10.7, 4.2, x + 0.4, -9.5, 4.62, { r: 0.05 }); }, { n: 'motor', owner: `mill.drive${i}` });
    b.rod('shaft', [x, -8.35, 3.1], [x, -7.1, 3.1], 0.2, { n: 'motor', owner: `mill.drive${i}`, seams: [[0.5, 0.2], [0.7, 0.2]] });
    b.box('gear', x - 0.95, -7.1, 0, x + 0.95, -5.6, 4.45, { r: 0, bevel: 0.1, n: 'gear', owner: `mill.drive${i}`, extra: b.line(b.seg([[x + 0.95, -7.1, 2.4], [x + 0.95, -5.6, 2.4]], [[x - 0.95, -5.6, 2.4], [x + 0.95, -5.6, 2.4]]), 'mid') + b.dots(range(4, (k) => [x + 0.95, -6.9 + k * 0.37, 2.55]), 0.5) + b.line(b.poly([[x - 0.6, -6.8, 4.45], [x + 0.6, -6.8, 4.45], [x + 0.6, -5.95, 4.45], [x - 0.6, -5.95, 4.45]], true) + b.poly([[x + 0.95, -6.75, 0.5], [x + 0.95, -5.95, 0.5], [x + 0.95, -5.95, 1.9], [x + 0.95, -6.75, 1.9]], true), 'lo') + b.dots([[x - 0.5, -6.7, 4.45], [x + 0.5, -6.7, 4.45], [x + 0.5, -6.05, 4.45], [x - 0.5, -6.05, 4.45]], 0.5) });
    for (const e of [0, 1]) b.group('spindle', [x, -4, zr[e]], () => { b.turned('spindle', [x, -5.6, zg[e]], [0, 3.5, zr[e] - zg[e]], [[0, 0.27], [0.5, 0.27], [0.5, 0.15], [3, 0.15], [3, 0.24], [3.52, 0.24]], {}); }, { n: 'spindle', owner: `mill.drive${i}`, touch: ['mill.sill', 'mill.post'] });
    b.box('bracket', x - 0.75, -3.5, 6.78, x + 0.75, -2.05, 6.98, { r: 0, tone: 'lo', n: 'pipes' });
  });
  for (const [y, r] of [[-3.12, 0.2], [-2.45, 0.13]]) b.pipe(`main${r}`, [[xa, y, 0], [xa, y, 6.98 + r], [xb, y, 6.98 + r], [xb, y, 0]], r, { n: 'pipes', max: 40, touch: 'mill.bracket' });
}

// between two stands: a small roll on an arm under the strip
function loopers(b) {
  for (let i = 0; i < N - 1; i++) { const x = XS[i] + SP / 2, h = drawn(strip({}).h[i + 1]) / 2, z = ZC + 0.16 - h - 0.128;
    b.group('looper', [x - 0.3, 0, 1.8], () => { b.box('foot', x - 1.3, -0.95, 0, x - 0.3, 0.95, 0.4, { r: 0, tone: 'lo', bevel: 0.04 }); for (const y of [-0.8, 0.68]) b.box('cheek', x - 1.05, y, 0.4, x - 0.65, y + 0.12, 1.9, { r: 0, tone: 'lo' }); b.rod('pivot', [x - 0.85, -0.86, 1.72], [x - 0.85, 0.86, 1.72], 0.13, {}); b.rod('lcyl', [x - 0.45, 0, 0.4], [x - 0.4, 0, 1.5], 0.15, {}); b.rod('lrod', [x - 0.4, 0, 1.5], [x - 0.34, 0, z - 0.35], 0.08, {}); for (const y of [-0.62, 0.62]) b.bar('arm', [x - 0.85, y, 1.75], [x, y, z], 0.1, 0.2, {}); b.rod('lroll', [x, -0.88, z], [x, 0.88, z], 0.13, { tone: 'hi' }); }, { n: 'looper' }); }
}

// behind the last stand: X-ray gauge, roller table, water curtains, pinch rolls, coiler
function exit(b) {
  const { w, s, A } = b, G = GAUGE, axle = axles(b);
  for (const x of [38.1, 39.4, 40, 41.6, 42.2, 43.7, 44.3, 45.8, 46.4]) b.group('roller', [x, 0, 2.6], () => { for (const y of [-1.5, 1.28]) b.box('foot', x - 0.1, y, 0, x + 0.1, y + 0.22, 2.85, { r: 0, tone: 'lo' }); axle(x, ZC - 0.16, 0.15); }, { n: 'table' });
  b.box('gaugeback', G - 0.34, -2.4, 0, G + 0.34, -1.65, 4.6, { r: 0, bevel: 0.05, n: 'gauge', owner: 'mill.gauge' }); b.box('gaugelow', G - 0.3, -1.65, 1.95, G + 0.3, 1.1, 2.45, { r: 0, bevel: 0.05, n: 'gauge', owner: 'mill.gauge' });
  b.box('gaugearm', G - 0.3, -1.65, 3.95, G + 0.3, 1.1, 4.5, { r: 0, bevel: 0.05, n: 'gauge', owner: 'mill.gauge', extra: b.dots([[G, 1.1, 4.22]], 0.9, 'hi') + b.line(b.poly([[G - 0.18, 0.9, 4.5], [G + 0.18, 0.9, 4.5], [G + 0.18, 0.3, 4.5], [G - 0.18, 0.3, 4.5]], true), 'mid') });
  for (const [i, x] of HEADERS.entries()) {
    b.box('waterpost', x - 0.2, -2.55, 0, x + 0.2, -2.1, 6.1, { r: 0, n: 'curtain' });
    b.box('header', x - 0.42, -2.75, 6.1, x + 0.42, 1.15, 6.62, { r: 0, bevel: 0.06, n: 'curtain', extra: b.dots([[x - 0.22, 1.15, 6.36], [x + 0.22, 1.15, 6.36]], 0.55) });
  }
  const ys = range(9, (i) => -0.84 + i * 0.21), zt = ZC + 0.12;
  b.rod('watermain', [39.8, -3.05, 6.3], [46.6, -3.05, 6.3], 0.3, { n: 'curtain', seams: [[0.15, 0.3], [6.65, 0.3]] });
  b.emit('falls', [43, 0, 4.6], '<g data-k="water">' + HEADERS.map((x) => `<path class="ml-veil" d="${b.poly([[x, HW, 6.1], [x, -HW, 6.1], [x, -HW, zt], [x, HW, zt]], true)}"/>`).join('') + `<path data-k="falls" class="ml-wet" d="${HEADERS.flatMap((x) => ys.map((y) => b.poly([[x, y, 6.08], [x, y, zt]]))).join('')}"></path>` + `<path data-k="cool" class="ml-wet" d="${HEADERS.flatMap((x) => [-0.55, 0, 0.55].map((y) => b.poly([[x + 0.08, y, zt], [x + 1.05, y, zt]]))).join('')}"></path></g>`, HEADERS.map((x) => b.rec(A.box(w([x - 0.02, -HW, zt + 0.02]), w([x + 0.02, HW, 6.08]), { name: 'mill.falls' }), { touch: ['mill.header'], owner: 'mill.water' })[0]), { n: 'curtain' });
  // pinch rolls in their frame, coiler behind the coil
  b.box('pinchframe', XP - 0.45, -2.3, 0, XP + 0.45, -1.35, 4.35, { r: 0, bevel: 0.05, n: 'pinch' });
  for (const [z, r] of [[ZC - 0.3, 0.28], [ZC + 0.36, 0.34]]) b.group('pinch', [XP, 0, z], () => { b.rod('neck', [XP, -1.35, z], [XP, -1.12, z], r * 0.5, {}); b.rod('pinch', [XP, -1.12, z], [XP, 1.05, z], r, { tone: 'hi' }); b.rod('neck', [XP, 1.05, z], [XP, 1.25, z], r * 0.5, { tone: 'hi' }); }, { n: 'pinch' });
  const [cx, cz] = COIL; b.box('house', cx - 1.25, -3.2, 0, cx + 1.25, -1.5, 3.4, { r: 0, bevel: 0.1, n: 'coiler', owner: 'mill.coiler', extra: b.dots([[-1, 0.3], [1, 0.3], [-1, 3.05], [1, 3.05]].map(([u, z]) => [cx + u, -1.5, z]), 0.8) + b.line(b.poly([[cx + 1.25, -2.95, 0.4], [cx + 1.25, -1.75, 0.4], [cx + 1.25, -1.75, 2.9], [cx + 1.25, -2.95, 2.9]], true) + range(5, (k) => slotX(b, cx + 1.25, -2.7, 2 + k * 0.14, -2, 2.05 + k * 0.14)).join('') + b.poly([[cx - 0.8, -2.9, 3.4], [cx + 0.8, -2.9, 3.4], [cx + 0.8, -1.9, 3.4], [cx - 0.8, -1.9, 3.4]], true), 'lo') + b.dots([[cx + 1.25, -1.88, 1.6]], 0.8, 'hi') });
  b.box('cmotor', cx - 0.8, -5.4, 0, cx + 0.8, -3.2, 2.4, { r: 0, bevel: 0.12, tone: 'lo', n: 'coiler', extra: b.line(range(5, (k) => slotX(b, cx + 0.8, -5 + k * 0.35, 0.5, -4.92 + k * 0.35, 1.8)).join(''), 'lo') });
  b.rod('mandrel', [cx, -1.5, cz], [cx, -HW, cz], 0.3, { n: 'coiler', owner: 'mill.coiler' });
  const disc = (dy, r, name) => Object.assign(A.disc(b.G.frameOf(w([cx, dy, cz]), [0, 1, 0], [1, 0, 0], [0, 0, 1]), -HW * s, HW * s, r * s), { name });
  b.live('coil', [cx, 0, cz], [disc(0, 0.97, 'mill.coil')], { n: 'coil', owner: 'mill.coiler' });
  b.group('cartrack', [cx, 2.6, 0.1], () => { for (const x of [cx - 0.62, cx + 0.5]) b.box('rail', x, -0.95, 0, x + 0.12, Y1 - 0.4, 0.14, { r: 0, tone: 'lo' }); }, { n: 'car', bias: -30 });
  b.moving('car', [cx, OUT, 0.35], [[0, 0, 0], [0, -OUT / 3, 0], [0, (-OUT * 2) / 3, 0], [0, -OUT, 0]], () => { for (const x of [cx - 0.62, cx + 0.5]) for (const y of [OUT - 0.5, OUT + 0.5]) b.turned('wheel', [x, y, 0.27], [1, 0, 0], [[0, 0.13], [0.12, 0.13]], { tone: 'mid', owner: 'mill.car' }); b.box('bed', cx - 0.8, OUT - 0.8, 0.3, cx + 0.8, OUT + 0.8, 0.52, { r: 0, owner: 'mill.car' }); for (const e of [-1, 1]) b.plateY(`cradle${e}`, [[cx + e * 0.75, 0.52], [cx + e * 0.28, 0.52], [cx + e * 0.75, 0.91]].slice()[e < 0 ? 'slice' : 'reverse'](), OUT - 0.65, OUT + 0.65, { owner: 'mill.car' }); }, { n: 'car', owner: 'mill.car' });
  b.live('ready', [cx, OUT, cz], [disc(OUT, 0.97, 'mill.ready'), disc(OUT * 0.66, 0.97, 'mill.ready')], { n: 'coil', owner: 'mill.car', bias: 3 });
}

// behind the coiler: switch cabinets and finished coils on their saddles, each colder than the one before
function store(b) {
  const { s, P, G } = b;
  for (let k = 0; k < 4; k++) { const x = 40.6 + k * 1.02; b.box('cabinet', x, -11.9, 0, x + 1, -10.9, 2.3, { r: 0, n: 'cabinet', extra: b.line(b.poly([[x + 0.08, -10.9, 0.15], [x + 0.92, -10.9, 0.15], [x + 0.92, -10.9, 2.15], [x + 0.08, -10.9, 2.15]], true) + range(4, (j) => b.poly([[x + 0.25, -10.9, 1.62 + j * 0.11], [x + 0.75, -10.9, 1.62 + j * 0.11], [x + 0.75, -10.9, 1.66 + j * 0.11], [x + 0.25, -10.9, 1.66 + j * 0.11]], true)).join(''), 'lo') + b.dots([[x + 0.8, -10.9, 1.1]], 0.7, 'hi') }); }
  for (const [x, T] of [[45.7, 60], [48.2, 330], [50.7, 480]]) { const y = -9, r = 0.97, z = r + 0.3, h = heat(T), F = G.frameOf(b.w([x, y, z]), [0, 1, 0], [1, 0, 0], [0, 0, -1]), hot = T > 100, c = hot ? h : { fill: '#eceff5', edge: '#5b6880' };
    b.group('saddle', [x, y + 0.9, 0.2], () => { for (const e of [0.25, 1.35]) b.box('saddle', x - 0.8, y + e, 0, x + 0.8, y + e + 0.2, 0.42, { r: 0, tone: 'lo' }); }, { n: 'store', owner: `mill.store${x}` });
    b.turned('stored', [x, y, z], [0, 1, 0], [[0, r], [1.8, r]], { F, c: hot ? `ml-hot${T}` : '', n: 'store', owner: `mill.store${x}`, extra: `<path class="hl" d="${G.circleOf(F, 1.8 * s, r * s, P, 44)}" style="fill:${c.fill};stroke:${c.edge}"/><path class="hl" d="${range(5, (i) => G.circleOf(F, 1.8 * s, (0.48 + i * 0.1) * s, P, 36)).join('')}" style="fill:none;stroke:${c.edge};stroke-opacity:.7"/><path class="ln" style="fill:#8d97a9" d="${G.circleOf(F, 1.8 * s, RM * s, P, 30)}"/>` + b.line(G.arcOf(F, 0.6 * s, r * s, P) + G.arcOf(F, 1.2 * s, r * s, P), 'mid') }); }
}

// operator side: spare rolls, pulpit on legs, people
function front(b) {
  for (const x of [15.2, 20.6]) b.group('spare', [x, 3.7, 0.6], () => { for (const d of [-0.9, 0.7]) b.box('cradle', x + d - 0.14, 2.9, 0, x + d + 0.14, 4.6, 0.36, { r: 0, tone: 'lo' }); for (const y of [3.3, 4.2]) { b.rod('neck', [x - 1.75, y, 0.74], [x - 1.2, y, 0.74], 0.21, {}); b.rod('roll', [x - 1.2, y, 0.74], [x + 1, y, 0.74], 0.38, { seams: [[0.04, 0.38], [2.16, 0.38]] }); b.rod('neck', [x + 1, y, 0.74], [x + 1.55, y, 0.74], 0.21, {}); } }, { n: 'spare' });
  const [x0, x1, y0, y1] = [29.4, 33.4, 3, 4.8], z0 = 1.9, z1 = 4.1; for (const x of [x0 + 0.2, x1 - 0.4]) for (const y of [y0 + 0.15, y1 - 0.35]) b.box('leg', x, y, 0, x + 0.2, y + 0.2, z0, { r: 0, tone: 'lo', n: 'pulpit' });
  const pane = [[x0 + 0.25, y1], [x1 - 0.25, y1]], z2 = 2.75, z3 = 3.75; b.box('cabin', x0, y0, z0, x1, y1, z1, { r: 0, bevel: 0.05, n: 'pulpit', extra: `<path class="ln t-mid" style="fill:#c9d1de" d="${b.poly([[...pane[0], z2], [...pane[1], z2], [...pane[1], z3], [...pane[0], z3]], true)}${b.poly([[x1, y1 - 0.2, z2], [x1, y0 + 0.2, z2], [x1, y0 + 0.2, z3], [x1, y1 - 0.2, z3]], true)}"/>` + b.line(b.seg(...range(3, (k) => [[x0 + 1.12 + k * 0.88, y1, z2], [x0 + 1.12 + k * 0.88, y1, z3]]), [[x1, (y0 + y1) / 2, z2], [x1, (y0 + y1) / 2, z3]]), 'mid') });
  b.box('cabinroof', x0 - 0.2, y0 - 0.2, z1, x1 + 0.2, y1 + 0.2, z1 + 0.18, { r: 0, n: 'pulpit' });
  b.man(3.1, 2.7, 0); b.man(12.2, 3.5, 0); b.man(26.6, 3.5, 0); b.man(36.6, 3.3, 0); b.man(45.4, 3.2, 0);
}
