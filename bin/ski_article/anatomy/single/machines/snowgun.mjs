// A fan snow gun on its carriage, the tube cut open towards the viewer, with hydrant, power box, weather mast, a lance behind it, four cut droplets and the pile. What moves is in snowgun.live.js.
import { GY, PIV, SP, RI, RO, RINGS, FAN, PILE, SPX, SPY, BLK, LAN, AX, UP, gp } from './snowgun.live.js';
export const TITLE = 'What a snow gun does to a droplet';
export const LABEL = 'A fan snow gun on a small carriage, its tube cut open so that fan, motor and vanes show. From two rings of nozzles around its mouth droplets fly to the right in an arc and land on a growing pile of snow. In front stand four droplets enlarged and cut open, from liquid at the nozzle to ice at the landing. Behind the jet stands a snow lance. Hydrant, power box and weather mast stand on the left.';
export const HINT = 'Move a slider, or point at a part';
export const KEYS = 'Fan snow gun. Arrow keys name the parts one after the other, Escape ends it.';
export const CAPTION = 'The gun is drawn to scale as a typical modern fan gun and cut open along its tube. The flight is pressed together: a real gun throws its snow some 20 to 45 metres. The droplets on the stands are enlarged more than a thousand times, and their size on the stand grows more slowly than the slider. Freezing times come from the heat that a falling droplet gives off by contact with the air and by evaporation. We assume a fall of 10 metres in still air, and water that leaves the nozzle at 2 °C and starts to freeze at −2 °C. Real jets carry droplets of many sizes at once. The lance is much shorter than a real one, which lets its water go about 10 metres up.';
export const USES = ['G0', 'esat', 'wetBulb', 'droplet', 'frozen'];
const X1 = 6.5, Y1 = 4.15;
export const VIEW = { width: 820, pad: 10, maxHeight: 720, points: [[0, 0, -0.2], [X1, 0, -0.2], [0, Y1, -0.2], [X1, Y1, -0.2], [0.5, 0.5, 2.75], [4.7, 0.5, 3.1], [3.9, GY, 3.45]], phone: [-2.75, -1.62, 2.3, 3.75] };
export const DEFS = '';
export const CSS = `
.stl-one .sg-p{fill:none;stroke-linecap:round;vector-effect:non-scaling-stroke;pointer-events:none}
.stl-one .sg-w{fill:none;stroke:#48689c;stroke-width:.9px;stroke-linecap:round;vector-effect:non-scaling-stroke;pointer-events:none}
.stl-one .sg-st{fill:none;stroke:#b3bccb;stroke-width:1.3px;stroke-linecap:round;vector-effect:non-scaling-stroke;pointer-events:none}.stl-one .sg-sb{stroke:#8995ab;stroke-width:1px}
.stl-one .sg-fl{fill:none;stroke:#48689c;stroke-width:1.5px;stroke-dasharray:5 4;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}.stl-one .sg-am{stroke:#33415e;stroke-width:1px;stroke-dasharray:2 7}
.stl-one text.sg-t{font-family:var(--anatomy-mono);font-weight:600;fill:#04204b}
.stl-one .sg-b0{fill:#b9c2d1}.stl-one .sg-b1{fill:#ccd3df}.stl-one .sg-b2{fill:#dde2ea}.stl-one .sg-b3{fill:#eef1f5}.stl-one .sg-b4{fill:#fff}
.stl-one .sg-hatch{stroke-width:.5px}
`;
const TAU = Math.PI * 2, range = (n, f) => Array.from({ length: n }, (_, i) => f(i));

export function build(b) {
  const { g, w, s, A } = b;
  b.base({ x0: 0, y0: 0, x1: X1, y1: Y1, t: 0.13, foot: 0.09, label: 'fan gun', labelX: 5.3, ruler: { from: 0.4, to: 4.4, big: 1 } });
  cart(b); gun(b); supply(b); mast(b); lance(b);

  // droplets on their stands
  SPX.forEach((x, i) => { b.box('stand', x - 0.33, SPY - 0.3, 0, x + 0.33, SPY + 0.3, BLK - 0.03, { r: 0.05, bevel: 0.015, n: 'drop', extra: b.slot(`sl${i}`), owner: `sg.st${i}` }); b.cyl('cup', x, SPY, BLK - 0.03, BLK + 0.05, 0.13, { n: 'drop', owner: `sg.st${i}` });
    const c = w([x, SPY, BLK + 0.46]); b.live(`sp${i}`, [x, SPY + 0.1, BLK + 0.3], [A.box(w([x - 0.3, SPY - 0.3, BLK + 0.05]), w([x + 0.3, SPY + 0.3, BLK + 0.8]), { name: 'sg.drop' })], { n: 'drop', bias: 2, owner: `sg.st${i}` }); });
  // pile, jet
  b.live('pile', [PILE[0], PILE[1], 0.3], [A.box(w([PILE[0] - 0.9, PILE[1] - 0.75, 0]), w([PILE[0] + 0.9, PILE[1] + 0.75, 0.75]), { name: 'sg.pile' })], { n: 'pile' });
  b.emit('jet', [4.2, GY + 0.4, 2.4], b.slot('jet'), [], { n: 'jet', bias: 600 });
  person(b, 0.42, 2.95, 1); person(b, 6.0, 0.6, -1);
  return { cup: b.cupAt };
}

function cart(b) {
  const O = { n: 'cart', owner: 'sg.cart' }, Z0 = 0.4, Z = 0.5;
  // wheels, axle, jacks, drawbar
  b.rod('axle', [1.75, 1.06, 0.3], [1.75, 2.46, 0.3], 0.035, O);
  for (const [y0, y1] of [[0.9, 1.06], [2.46, 2.62]]) b.turned('wheel', [1.75, y0, 0.3], [0, 1, 0], [[0, 0.26], [0.03, 0.3], [y1 - y0 - 0.03, 0.3], [y1 - y0, 0.26]], { ...O, tone: 'hi', extra: (F) => b.line(b.G.circleOf(F, (y1 - y0) * b.s, 0.17 * b.s, b.P) + b.G.circleOf(F, (y1 - y0) * b.s, 0.06 * b.s, b.P), 'mid') + b.dots(range(5, (i) => [1.75 + Math.cos(i * TAU / 5) * 0.115, y1, 0.3 + Math.sin(i * TAU / 5) * 0.115]), 0.7) });
  b.box('deck', 0.45, 1.12, Z0, 2.98, 2.4, Z, { ...O, r: 0.03, bevel: 0.01, extra: b.line(b.seg([[0.45, 2.4, Z0 + 0.035], [2.98, 2.4, Z0 + 0.035]], [[2.98, 1.12, Z0 + 0.035], [2.98, 2.4, Z0 + 0.035]]), 'lo') + b.dots(range(12, (i) => [0.6 + i * 0.205, 2.4, Z0 + 0.065]), 0.45) });
  for (const [x, y] of [[0.62, 1.04], [2.8, 1.04], [0.62, 2.48], [2.8, 2.48]]) b.group('jack', [x, y, 0.4], () => { b.cyl('foot', x, y, 0, 0.025, 0.1, {}); b.cyl('jin', x, y, 0.025, 0.34, 0.024, {}); b.cyl('jout', x, y, 0.3, 0.72, 0.038, { seams: [[0.06, 0.038], [0.36, 0.038]] }); b.rod('crank', [x, y, 0.73], [x + 0.13, y, 0.73], 0.012, {}); b.cyl('knob', x + 0.13, y, 0.735, 0.81, 0.016, {}); }, O);
  b.bar('draw', [2.98, 1.45, 0.45], [3.42, 1.72, 0.45], 0.06, 0.06, O); b.bar('draw', [2.98, 2.05, 0.45], [3.42, 1.78, 0.45], 0.06, 0.06, O);
  b.group('eye', [3.5, GY, 0.45], () => { b.box('eye', 3.38, GY - 0.07, 0.41, 3.62, GY + 0.07, 0.49, { r: 0.05 }); b.cyl('ball', 3.56, GY, 0.49, 0.52, 0.035, {}); b.cyl('leg', 3.44, GY, 0.12, 0.62, 0.025, {}); b.turned('jw', [3.44, GY - 0.04, 0.1], [0, 1, 0], [[0, 0.1], [0.08, 0.1]], {}); }, O);
  // column, slewing ring, fork under the tube, tilt cylinder
  const M = { n: 'mount', owner: 'sg.cart' }; b.cyl('ringb', 1.75, GY, Z, 0.57, 0.27, { ...M, extra: b.dots(range(9, (i) => [1.75 + Math.cos(-0.7 + i * 0.36) * 0.23, GY + Math.sin(-0.7 + i * 0.36) * 0.23, 0.57]), 0.6) });
  b.turned('column', [1.75, GY, 0.57], [0, 0, 1], [[0, 0.17], [0.1, 0.12], [0.55, 0.12], [0.6, 0.18], [0.68, 0.18]], M);
  b.group('fork', [1.75, GY, 1.36], () => { for (const y of [GY - 0.17, GY + 0.12]) b.plateY('cheek', [[1.6, 1.25], [1.9, 1.25], [1.93, 1.42], [1.86, 1.52], [1.72, 1.45], [1.6, 1.36]], y, y + 0.05, { extra: b.dots([[1.84, y + 0.05, 1.42]], 1.5, 'hi') }); }, M);
  const tb = gp(1.32, -0.5, 0); b.rod('tiltc', [1.98, GY + 0.05, 0.86], [2.16, GY + 0.05, 1.32], 0.045, M); b.rod('tiltr', [2.16, GY + 0.05, 1.32], [tb[0], GY + 0.05, tb[2]], 0.022, M); b.box('lug', 1.84, GY - 0.03, 0.78, 2.04, GY + 0.13, 0.88, { ...M, r: 0 });
  // compressor
  const C = { n: 'comp', owner: 'sg.cart' }, q = [2.2, 1.35, 2.84, 1.98]; b.box('comp', q[0], q[1], Z, q[2], q[3], 1.02, { ...C, r: 0.03, bevel: 0.02, extra: b.line(range(8, (i) => b.poly([[q[0] + 0.07, q[3], 0.58 + i * 0.045], [q[0] + 0.34, q[3], 0.58 + i * 0.045], [q[0] + 0.34, q[3], 0.6 + i * 0.045], [q[0] + 0.07, q[3], 0.6 + i * 0.045]], true)).join(''), 'mid') + b.line(b.poly(range(24, (i) => [q[2], 1.665 + Math.cos(i * TAU / 24) * 0.19, 0.76 + Math.sin(i * TAU / 24) * 0.19]), true) + b.poly(range(24, (i) => [q[2], 1.665 + Math.cos(i * TAU / 24) * 0.05, 0.76 + Math.sin(i * TAU / 24) * 0.05]), true) + range(10, (i) => b.poly([[q[2], 1.665 + Math.cos(i * TAU / 10) * 0.05, 0.76 + Math.sin(i * TAU / 10) * 0.05], [q[2], 1.665 + Math.cos(i * TAU / 10 + 0.35) * 0.19, 0.76 + Math.sin(i * TAU / 10 + 0.35) * 0.19]])).join(''), 'mid') + b.line(b.seg([[2.6, q[3], 0.52], [2.6, q[3], 1.0]]), 'lo') + b.dots([[2.68, q[3], 0.9], [2.76, q[3], 0.9]], 1.1, 'hi') });
  b.cyl('head', 2.4, 1.66, 1.02, 1.16, 0.1, { ...C, seams: [[0.04, 0.1], [0.08, 0.1]] }); b.cyl('head', 2.64, 1.66, 1.02, 1.12, 0.07, C);
  // control box with display
  const K = { n: 'box', owner: 'sg.cart' }; b.box('cab', 0.52, 1.95, Z, 1.0, 2.35, 1.08, { ...K, r: 0.02, bevel: 0.012, tone: 'hi', extra: b.line(b.poly([[0.55, 2.35, 0.53], [0.97, 2.35, 0.53], [0.97, 2.35, 1.05], [0.55, 2.35, 1.05]], true), 'mid') + `<path class="ln cut" d="${b.poly([[0.59, 2.35, 0.78], [0.91, 2.35, 0.78], [0.91, 2.35, 0.95], [0.59, 2.35, 0.95]], true)}"/>` + b.dots([[0.62, 2.35, 0.7], [0.68, 2.35, 0.7], [0.74, 2.35, 0.7]], 1) + b.line(b.seg([[0.93, 2.35, 0.62], [0.93, 2.35, 0.72]]), 'hi') + b.slot('disp') });
  b.cyl('aerial', 0.6, 2.05, 1.08, 1.4, 0.009, K); b.cyl('lamp', 0.9, 2.1, 1.08, 1.17, 0.035, K);
  // filter and valve block
  const V = { n: 'valves', owner: 'sg.cart' }, Y = 2.27; b.cyl('filter', 1.17, Y, Z, 0.98, 0.075, { n: 'filter', owner: 'sg.cart', tone: 'hi', seams: [[0.1, 0.075], [0.36, 0.075]] }); b.cyl('fcap', 1.17, Y, 0.98, 1.03, 0.095, { n: 'filter', owner: 'sg.cart' }); b.cyl('fbolt', 1.17, Y, 1.03, 1.07, 0.03, { n: 'filter', owner: 'sg.cart' });
  b.rod('link', [1.24, Y, 0.62], [1.42, Y, 0.62], 0.035, V); b.box('block', 1.42, Y - 0.08, Z, 2.08, Y + 0.08, 0.7, { ...V, r: 0.01, tone: 'hi', extra: b.dots(range(4, (i) => [1.52 + i * 0.155, Y + 0.08, 0.6]), 1.2) });
  for (let i = 0; i < 4; i++) { const x = 1.52 + i * 0.155; b.group('valve', [x, Y, 0.85], () => { b.cyl('stem', x, Y, 0.7, 0.76, 0.03, {}); b.cyl('act', x, Y, 0.76, 0.95, 0.055, { seams: [[0.04, 0.055], [0.15, 0.055]] }); b.cyl('top', x, Y, 0.95, 0.975, 0.03, {}); }, V); }
  // lines to the three rings: two of water, one of water and one of air to the nucleators
  const end = (i, t) => gp(RINGS[i].s - 0.06, RINGS[i].r + 0.02, t), R = { n: 'valves', max: 60, touch: ['sg.gun', 'sg.cart'] };
  [[1, 0.55, 2.6], [0, 0.65, 2.8]].forEach(([i, z, t], j) => { const e = end(i, t); b.pipe(`feed${i}`, [[2.08, Y, z], [3.06 - j * 0.09, Y, z], [3.06 - j * 0.09, Y - 0.03 * j, 1.35], [e[0] + UP[0] * -0.12, e[1] + 0.05, e[2] - 0.16], e], 0.026, { ...R, bend: 0.09 }); });
  { const e = end(2, 2.98); b.pipe('air', [[2.64, 1.66, 1.12], [2.64, 1.66, 1.3], [2.88, 1.74, 1.45], [e[0] + 0.04, e[1], e[2] - 0.14], e], 0.018, { n: 'comp', max: 60, bend: 0.08, touch: ['sg.gun', 'sg.cart'] }); }
}

function gun(b) {
  const { g, w, s, A, G } = b, F = { o: w(gp(0, 0, 0)), a: AX, u: UP, v: [0, 1, 0] }, pr = (l) => l.map(([q, r]) => [q * s, r * s]), tu = (l, a0, a1, n, o) => g.turn(F, pr(l), a0, a1, n, o), P = (l, c = true) => b.poly(l.map((q) => gp(...q)), c), tag = (n, v) => `<g data-n="${n}">${v}</g>`, T0 = Math.PI, T1 = TAU - 0.37;
  const circ = (q, r, n = 48) => P(range(n, (i) => [q, r, (i / n) * TAU])), solid = (l, o) => b.k.solidSvg(G.solidOf(pr(l), F, b.P), { tone: 'mid', crease: 'faint', ...o });
  let o = '';
  // inlet: cage and bell mouth, seen from inside as a dark disc with the grille
  o += tag('grille', solid([[-0.2, 0.44], [-0.16, 0.5], [0, 0.54]], { tone: 'mid' }) + b.line(range(44, (i) => { const t = (i / 44) * TAU, n = Math.sin(t) * g.V[1] + Math.cos(t) * g.dot(UP, g.V); return n > 0.02 ? P([[-0.16, 0.5, t], [0, 0.54, t]], false) : ''; }).join(''), 'mid') + solid([[0, 0.54], [0.04, 0.575], [0.13, 0.575], [0.19, RO]], { tone: 'hi' }) + `<path d="${circ(0.19, RI)}" class="ln" style="fill:#7d889e"/>` + `<path class="ln" style="stroke:#aab4c5" d="${range(5, (i) => circ(0.19, 0.17 + i * 0.056)).join('')}${range(16, (i) => P([[0.19, 0.1, i * TAU / 16], [0.19, RI, i * TAU / 16]], false)).join('')}"/>`);
  // the far half of the tube, seen from inside; its cut faces
  o += tag('shell', tu([[0.19, RI], [1.56, RI]], T0, T1, 22, { inside: 'cavity', tone: 'lo', flip: -1 }));
  o += tag('shell', `<path class="ln cut2" d="${P([[0.19, -RI, 0], [1.56, -RI, 0], [1.56, -RO, 0], [0.19, -RO, 0]])}"/>` + b.line(range(26, (i) => P([[0.215 + i * 0.052, -RO, 0], [0.245 + i * 0.052, -RI, 0]], false)).join(''), 'lo'));
  // fan
  o += tag('fan', b.slot('fan') + solid([[FAN.s - 0.09, FAN.hub], [FAN.s + 0.07, FAN.hub], [FAN.s + 0.1, 0.12]], { tone: 'hi' }));
  // vanes behind the motor: only the far half is left, the near ones are cut away with the tube
  const vane = (t) => { const e = 0.012, n = [Math.sin(t) * -1, Math.cos(t)]; const a = [[0.66, 0.15, t], [0.68, RI, t], [1.16, RI, t], [1.0, 0.15, t]], tn = g.tone(g.cross(g.sub(gp(...a[1]), gp(...a[0])), g.sub(gp(...a[3]), gp(...a[0])))), fl = g.dot(g.cross(g.sub(gp(...a[1]), gp(...a[0])), g.sub(gp(...a[3]), gp(...a[0]))), g.V) < 0; return `<path class="ln sg-b${Math.min(2, fl ? 1 : tn)}" d="${P(a)}"/>` + b.line(P([[1.0, 0.15, t + 0.06], [1.16, RI, t + 0.02]], false), 'mid'); };
  o += tag('vanes', b.line([0.68, 1.16, 1.2].map((q) => P(range(23, (i) => [q, RI, T0 + (i / 22) * (T1 - T0)]), false)).join(''), 'mid') + [4.7, 4.1, 5.3, 3.5, 5.9].map(vane).join(''));
  // motor with cooling ribs, tail cone
  o += tag('motor', solid([[0.44, 0.1], [0.47, 0.165], [0.98, 0.165]], { tone: 'hi' }) + b.line(range(30, (i) => { const t = (i / 30) * TAU, n = Math.sin(t) * g.V[1] + Math.cos(t) * g.dot(UP, g.V); return n > 0.03 ? P([[0.52, 0.165, t], [0.92, 0.165, t]], false) : ''; }).join('') + G.arcOf(F, 0.52 * s, 0.165 * s, b.P) + G.arcOf(F, 0.92 * s, 0.165 * s, b.P), 'mid') + solid([[0.98, 0.18], [1.03, 0.18], [1.1, 0.165], [1.2, 0.125], [1.28, 0.07], [1.31, 0.02]], { tone: 'hi', crease: 'faint' }) + b.dots(range(6, (i) => gp(1.03, 0.172, 0.4 + i * 0.45)), 0.5) + `<path class="ln t-mid" d="${b.poly([gp(0.7, 0.165, 1.35), gp(0.7, 0.3, 1.9), gp(0.72, RI, 2.6)])}" style="stroke-width:1.4px"/>`);
  // the near strip of the tube above, which covers what lies behind it, and the upper cut face
  o += tag('shell', tu([[0.19, RO], [1.56, RO]], T1 - 0.02, TAU, 5, { tone: 'mid', flip: -1 }) + `<path class="ln cut2" d="${P([[0.19, RI, 0], [1.56, RI, 0], [1.56, RO, 0], [0.19, RO, 0]])}"/>` + b.line(range(26, (i) => P([[0.215 + i * 0.052, RI, 0], [0.245 + i * 0.052, RO, 0]], false)).join(''), 'lo'));
  // three stepped nozzle rings with their heads
  o += tag('ring', tu([[1.54, RI - 0.01], [1.54, 0.63], [1.62, 0.63], [1.62, 0.562], [1.71, 0.562], [1.71, 0.502], [1.79, 0.502], [1.79, RI - 0.01], [1.54, RI - 0.01]], 0, TAU, 64, { tone: 'hi', flip: -1 }) + b.line(G.arcOf(F, 1.58 * s, 0.63 * s, b.P), 'lo'));
  const head = (q, r, t, R, nuc) => { const Fh = { o: w(gp(q, r, t)), a: AX, u: UP, v: [0, 1, 0] }; const f = b.k.solidSvg(G.solidOf([[0, R * s], [0.035 * s, R * s], [0.05 * s, R * 0.7 * s]], Fh, b.P), { tone: 'hi', crease: 'faint' }); return f + (nuc ? b.k.dotsSvg([g.S(g.add(Fh.o, g.mul(AX, 0.05 * s)))], { size: 0.9, tone: 'hi' }) : b.k.dotsSvg([[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, c]) => g.S(g.add(Fh.o, g.add(g.mul(AX, 0.05 * s), g.add(g.mul(UP, a * R * 0.32 * s), [0, c * R * 0.32 * s, 0]))))), { size: 0.55, tone: 'hi' })); };
  for (const Q of RINGS) o += tag(Q.nuc ? 'nuc' : 'ring', range(Q.n, (i) => ((i + Q.p) / Q.n) * TAU).sort((a, c) => Math.sin(a) - Math.sin(c)).map((t) => head(Q.s, Q.r + (Q.nuc ? 0 : 0.005), t, Q.nuc ? 0.022 : 0.03, Q.nuc)).join(''));
  const sh = A.solid(F, pr([[-0.2, 0.5], [0, 0.575], [0.19, RO], [1.54, RO], [1.54, 0.63], [1.62, 0.63], [1.79, 0.5]]), { name: 'sg.gun' }); b.rec(sh, { owner: 'sg.cart' });
  b.emit('gun', PIV, o, [sh], { n: 'shell' });
}

function supply(b) {
  // hydrant: concrete ring with a standpipe, valve and handwheel; hose on the ground to the filter
  const O = { n: 'hydrant', owner: 'sg.hyd' }, x = 0.55, y = 3.52; b.cyl('pit', x, y, 0, 0.07, 0.24, { ...O, seams: [] }); b.cyl('lid', x, y, 0.07, 0.09, 0.19, O);
  b.turned('stand', [x, y, 0.09], [0, 0, 1], [[0, 0.09], [0.03, 0.09], [0.03, 0.055], [0.42, 0.055], [0.42, 0.075], [0.54, 0.075], [0.58, 0.04], [0.7, 0.02]], { ...O, tone: 'hi' }); b.turned('wheel', [x, y, 0.79], [0, 0, 1], [[0, 0.12], [0.025, 0.12]], { ...O, extra: b.line(b.seg([[x - 0.1, y, 0.815], [x + 0.1, y, 0.815]], [[x, y - 0.1, 0.815], [x, y + 0.1, 0.815]]), 'mid') });
  b.rod('outlet', [x + 0.06, y, 0.56], [x + 0.2, y, 0.56], 0.045, O); b.rod('coup', [x + 0.2, y, 0.56], [x + 0.26, y, 0.56], 0.06, O);
  const hose = b.pipe('hose', [[0.81, 3.52, 0.56], [1.05, 3.52, 0.5], [1.32, 3.5, 0.05], [1.98, 3.4, 0.05], [1.92, 2.86, 0.05], [1.17, 2.86, 0.05], [1.17, 2.68, 0.3], [1.17, 2.55, 0.62], [1.17, 2.34, 0.62]], 0.045, { n: 'hose', max: 40, bend: 0.2, touch: ['stand.base', 'sg.hyd', 'sg.cart', 'sg.filter', 'sg.coup'] });
  const mid = (r) => `<path data-k="KEY" class="sg-fl CLS" d="${b.g.path(r.map((p) => b.g.S(p)))}"></path>`;
  b.emit('waterflow', [1.4, 3.1, 0.2], mid(hose).replace('KEY', 'water').replace('CLS', ''), [], { n: 'hose', bias: 60 });
  // power box and cable
  const E = { n: 'power', owner: 'sg.pow' }; b.box('pfoot', 0.17, 2.02, 0, 0.35, 2.32, 0.06, { ...E, r: 0 }); b.box('pbox', 0.14, 2.0, 0.06, 0.38, 2.34, 0.78, { ...E, r: 0.015, bevel: 0.012, extra: b.line(b.poly([[0.38, 2.04, 0.12], [0.38, 2.3, 0.12], [0.38, 2.3, 0.72], [0.38, 2.04, 0.72]], true), 'mid') + `<path class="ln" style="fill:#33415e" d="${b.poly([[0.21, 2.34, 0.6], [0.29, 2.34, 0.45], [0.255, 2.34, 0.45], [0.31, 2.34, 0.28], [0.21, 2.34, 0.41], [0.25, 2.34, 0.41]], true)}"/>` });
  const cab = b.pipe('cable', [[0.26, 2.34, 0.16], [0.26, 2.55, 0.03], [0.75, 2.66, 0.03], [0.8, 2.5, 0.2], [0.8, 2.46, 0.6], [0.8, 2.35, 0.6]], 0.02, { n: 'power', max: 40, bend: 0.06, touch: ['sg.pow', 'sg.cart', 'sg.pbox', 'sg.cab'] });
  b.emit('ampflow', [0.6, 2.6, 0.1], mid(cab).replace('KEY', 'amps').replace('CLS', 'sg-am'), [], { n: 'power', bias: 60 });
}

function mast(b) {
  const O = { n: 'mast', owner: 'sg.mast' }, x = 0.55, y = 0.62; b.cyl('mfoot', x, y, 0, 0.04, 0.17, { ...O, extra: b.dots([[x + 0.12, y, 0.04], [x, y + 0.12, 0.04], [x - 0.12, y, 0.04], [x, y - 0.12, 0.04]], 0.6) }); b.cyl('mpole', x, y, 0.04, 2.45, 0.028, { ...O, seams: [[0.9, 0.028], [1.6, 0.028]] });
  b.bar('arm', [x - 0.26, y, 2.3], [x + 0.32, y, 2.3], 0.03, 0.03, O);
  b.group('shield', [x + 0.3, y, 2.1], () => { b.cyl('st', x + 0.3, y, 1.92, 2.285, 0.02, {}); for (let i = 0; i < 7; i++) b.turned('pl', [x + 0.3, y, 1.94 + i * 0.045], [0, 0, 1], [[0, 0.085], [0.03, 0.055]], {}); }, O);
  b.cyl('ast', x - 0.24, y, 2.315, 2.52, 0.015, O); b.cupAt = [x - 0.24, y, 2.52]; b.emit('cups', [x - 0.24, y, 2.55], b.slot('cups'), [], { n: 'mast', bias: 2 });
  b.box('mbox', x - 0.08, y + 0.03, 1.2, x + 0.08, y + 0.12, 1.45, { ...O, r: 0.01, extra: b.line(b.poly([[x - 0.06, y + 0.12, 1.22], [x + 0.06, y + 0.12, 1.22], [x + 0.06, y + 0.12, 1.43], [x - 0.06, y + 0.12, 1.43]], true), 'lo') });
}

function lance(b) {
  const O = { n: 'lance', owner: 'sg.lance' }, [x, y] = LAN.foot, t = LAN.top, u = (q) => [x + (t[0] - x) * q, y, 0.55 + (t[2] - 0.55) * q];
  b.cyl('lfoot', x, y, 0, 0.05, 0.22, { ...O, extra: b.dots([[x + 0.17, y, 0.05], [x, y + 0.17, 0.05], [x - 0.17, y, 0.05]], 0.6) }); b.cyl('lpost', x, y, 0.05, 0.62, 0.055, { ...O, tone: 'hi' });
  b.group('ltube', [x + 0.1, y + 0.05, 1.2], () => { b.rod('ltube', u(0.02), u(1), 0.03, { ...O, tone: 'hi', seams: [[0.9, 0.03], [1.7, 0.03]] }); b.rod('lstay', [x + 0.05, y, 0.35], u(0.28), 0.016, O); b.box('lclamp', x - 0.08, y - 0.07, 0.5, x + 0.1, y + 0.07, 0.66, { ...O, r: 0.01, extra: b.dots([[x - 0.02, y + 0.07, 0.58], [x + 0.05, y + 0.07, 0.58]], 0.7) }); }, { ...O, sort: false });
  // head: bent forward, with nozzles on its front
  const h = [t[0] + 0.24, y, t[2] + 0.05]; b.rod('lneck', u(0.995), h, 0.034, O); b.rod('lhead', h, [h[0] + 0.12, y, h[2] + 0.02], 0.06, { ...O, tone: 'hi', extra: b.dots(range(6, (i) => [h[0] + 0.12, y + Math.cos(i * TAU / 6) * 0.037, h[2] + 0.02 + Math.sin(i * TAU / 6) * 0.037]), 0.7, 'hi') });
  b.emit('lspray', [t[0] + 0.5, y, 1.8], b.slot('lspray'), [], { n: 'lance', bias: 30 });
  const S = { n: 'supply', owner: 'sg.lsup' }; b.box('sbox', x - 0.75, y - 0.2, 0, x - 0.45, y + 0.2, 0.3, { ...S, r: 0.02, bevel: 0.01, extra: b.dots([[x - 0.52, y + 0.2, 0.22], [x - 0.68, y + 0.2, 0.22]], 1) });
  b.pipe('lair', [[x - 0.45, y - 0.08, 0.2], [x - 0.27, y - 0.08, 0.2], [x - 0.2, y - 0.02, 0.4], [x - 0.05, y - 0.01, 0.42]], 0.018, { n: 'supply', max: 60, touch: ['sg.lance', 'sg.lsup', 'sg.lpost', 'sg.sbox'] }); b.pipe('lwat', [[x - 0.45, y + 0.1, 0.16], [x - 0.25, y + 0.1, 0.16], [x - 0.16, y + 0.03, 0.28], [x - 0.05, y + 0.01, 0.28]], 0.026, { n: 'supply', max: 60, touch: ['sg.lance', 'sg.lsup', 'sg.lpost', 'sg.sbox'] });
}

// a snowmaker, 1.75 m: at this scale the small peg of the other figures would be too plain. d = side of the raised arm, which holds a tablet
function person(b, x, y, d) {
  const { g } = b, A0 = -0.76, A1 = 2.3; // the side of a round part that the viewer sees
  const strip = (r, z0, z1, fill, a0 = A0, a1 = A1, r1 = r) => { const n = 14, q = (t, z, rr) => [x + Math.cos(t) * rr, y + Math.sin(t) * rr, z], at = (i) => a0 + ((a1 - a0) * i) / n; return `<path class="hl" style="fill:${fill};stroke:#5d6a83" d="${b.poly([...Array.from({ length: n + 1 }, (_, i) => q(at(i), z0, r)), ...Array.from({ length: n + 1 }, (_, i) => q(at(n - i), z1, r1))], true)}"/>`; };
  b.group('person', [x, y, 0.9], () => {
    for (const e of [-1, 1]) { const q = y + e * 0.095, o = { x: x + 0, y: q }; b.box('sole', x - 0.075, q - 0.06, 0, x + 0.18, q + 0.06, 0.025, { r: 0.04 }); b.box('boot', x - 0.07, q - 0.055, 0.025, x + 0.17, q + 0.055, 0.09, { r: 0.04, extra: b.line(b.seg([[x + 0.08, q + 0.055, 0.05], [x + 0.17, q + 0.03, 0.05]]), 'mid') }); b.turned('shaft', [x, q, 0.09], [0, 0, 1], [[0, 0.066], [0.14, 0.075], [0.16, 0.084]], { tone: 'hi' }); b.turned('leg', [x, q, 0.24], [0, 0, 1], [[0, 0.086], [0.04, 0.074], [0.26, 0.072], [0.61, 0.095]], { seams: [[0.04, 0.074], [0.27, 0.073], [0.3, 0.075]] }); }
    b.turned('coat', [x, y, 0.8], [0, 0, 1], [[0, 0.178], [0.03, 0.19], [0.28, 0.186], [0.5, 0.2], [0.6, 0.165], [0.63, 0.1], [0.7, 0.098]], { seams: [[0.03, 0.19], [0.63, 0.1]], extra: strip(0.189, 0.94, 0.985, '#c3cad6', A0, A1, 0.188) + strip(0.19, 1.12, 1.165, '#c3cad6', A0, A1, 0.193) + b.line(b.seg([[x + 0.19, y, 0.83], [x + 0.186, y, 1.08], [x + 0.2, y, 1.3], [x + 0.165, y, 1.4], [x + 0.1, y, 1.43], [x + 0.098, y, 1.5]]), 'hi') + b.line(b.poly([[x + 0.175, y + 0.07, 1.28], [x + 0.145, y + 0.13, 1.28], [x + 0.14, y + 0.13, 1.2], [x + 0.17, y + 0.07, 1.2]], true), 'mid') });
    b.turned('head', [x, y, 1.46], [0, 0, 1], [[0, 0.05], [0.04, 0.084], [0.13, 0.098]], { extra: '' }); b.turned('helmet', [x, y, 1.565], [0, 0, 1], [[0, 0.12], [0.012, 0.127], [0.06, 0.125], [0.115, 0.103], [0.155, 0.065], [0.18, 0.012]], { tone: 'hi', seams: [[0.02, 0.127]], extra: strip(0.108, 1.515, 1.567, '#4a5670', -0.74, 1.05) + strip(0.127, 1.592, 1.612, '#c3cad6', A0, A1, 0.126) });
    const glove = (p, l) => { b.turned('cuff', p, l, [[-0.03, 0.05], [0.02, 0.05]], { tone: 'hi' }); b.turned('glove', p, l, [[0.02, 0.044], [0.06, 0.05], [0.1, 0.044], [0.12, 0.015]], { tone: 'hi' }); }, arm = (s0, el, h) => { b.rod('arm', s0, el, 0.058, {}); b.rod('arm', el, h, 0.05, {}); glove(h, g.unit(g.sub(h, el))); };
    arm([x, y - 0.2, 1.36], [x + 0.07, y - 0.27, 1.12], [x + 0.11, y - 0.27, 0.93]); if (d > 0) { arm([x, y + 0.2, 1.36], [x + 0.06, y + 0.28, 1.12], [x + 0.25, y + 0.21, 1.14]); b.plateY('tablet', [[x + 0.3, 1.13], [x + 0.32, 1.13], [x + 0.42, 1.31], [x + 0.4, 1.31]], y + 0.02, y + 0.26, { tone: 'hi' }); } else arm([x, y + 0.2, 1.36], [x + 0.1, y + 0.28, 1.13], [x + 0.13, y + 0.29, 0.94]);
  }, { n: 'person', owner: `sg.person${x}` });
}
