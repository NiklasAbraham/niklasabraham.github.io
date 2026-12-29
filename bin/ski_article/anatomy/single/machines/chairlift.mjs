// Drive station of a detachable six-seat chairlift, roof and walls left out, with one grip enlarged beside it. What stands still is built here, what moves is in chairlift.live.js.
import { lift } from '../../../../../assets/js/ski-phys-core.js';
import { softShadow } from '../bench.mjs';
import { R, RB, ZG, ZW, X1, XS, TX, TR, ZT, GRIP, GS, PLAN, GATE, ROPE, TYRES, BODY, REF, rise, slope, slabX } from './chairlift.live.js';

export const TITLE = 'How a chair lets go of the rope';
export const LABEL = 'The lower station of a detachable six-seat chairlift without its roof. Chairs come in on the far side, let go of the rope, are slowed by a row of tyres, go round a large horizontal wheel at walking pace, take six skiers from a moving belt on the near side, are speeded up by a second row of tyres and take hold of the rope again. The rope itself runs at full speed all the time. In front, on its own stand, one grip is shown enlarged and cut open: its jaw opens and closes with the marked chair.';
export const HINT = 'Move a slider, or point at a part';
export const KEYS = 'Station of a detachable chairlift with an enlarged grip. Arrow keys name the parts one after the other, Escape ends it.';
export const CAPTION = 'The picture runs in real time, and every chair moves by the speeds shown. Power is for a line of 1,500 m with 400 m of height, full chairs up and empty chairs down, with rules of thumb for friction and losses. The walking pace in the station is set to 1 m/s and the braking to an even one; each setting of the sliders stands for a lift built for it. Seen here: a motor with gearbox above the wheel. The rope and the grips are drawn a little too thick, the angle of the line and the distance of the tower are chosen to fit the plate. The large grip shows the principle and is no maker’s part; the rope running past it is slowed down.';
export const USES = []; // lift() needs the constant G0, which build.mjs does not copy along; its values are worked out in the build for every slider setting
const X0 = -10, Y0 = -6.7, Y1 = 6.9, PX = [16, 21.8], PY = [14.1, 23.9];
export const VIEW = { width: 820, pad: 10, maxHeight: 700, azimuth: 38, points: [[X0, Y0, -1.8], [X0, Y1, -1.8], [X1, Y0, -1.8], [X1, Y1, -1.8], [0, 0, 8.2], [PX[1], PY[1], -1.8], [PX[0], PY[1], -1.8], [TX, -3, 9.8], [-9.4, -6.2, 3.1]], phone: [-11.6, -8.2, 5.6, 15.2] };
export const DEFS = '';
export const CSS = `.stl-one .cl-mark{--anatomy-shade-0:#5f76a3;--anatomy-shade-1:#7288b2;--anatomy-shade-2:#8a9ec4;--anatomy-shade-3:#a3b4d4;--anatomy-top:#c3cfe5;--anatomy-hi:#04204b;--anatomy-mid:#1c3560}
.stl-one .cl-ski{fill:none;stroke:#1c2b48;stroke-width:1.1px;stroke-linecap:round;stroke-linejoin:round}
.stl-one .cl-r1{fill:none;stroke:#1c2b48;stroke-width:3px;stroke-linejoin:round}.stl-one .cl-r2{fill:none;stroke:#fff;stroke-width:1.8px;stroke-linejoin:round}.stl-one .cl-rm{fill:none;stroke:#04204b;stroke-width:3px;stroke-linejoin:round}
.stl-one .cl-cut{fill:#eceff4}.stl-one .cl-jaw{fill:#c9d3e4}.stl-one .cl-pin{fill:#fff}.stl-one .cl-roll{fill:#fff}.stl-one .cl-rope{fill:#dfe4ec}.stl-one .cl-strand{fill:#fff}.stl-one .cl-core{fill:#7f8aa0}
.stl-one .cl-plan{fill:none;stroke:#04204b;stroke-width:3.2px;stroke-linecap:round}
.stl-one .cl-wire{fill:none;stroke:#4a5670;stroke-width:1.1px;stroke-linecap:round}
.stl-one .cl-w1{fill:none;stroke:#1c2b48;stroke-width:3.6px;stroke-linejoin:round;stroke-linecap:round}.stl-one .cl-w2{fill:none;stroke:#fff;stroke-width:2.3px;stroke-linejoin:round;stroke-linecap:round}
.stl-one [data-lit] .cl-r1{stroke-width:3.8px}.stl-one [data-lit] .cl-w1{stroke-width:4.4px}.stl-one .cl-dot{fill:none;stroke:#adb5c4;stroke-width:1px;stroke-linecap:round}
@media (max-width:620px){.stl-one[data-machine=chairlift] .s1-cells{display:grid;grid-template-columns:1fr 1fr}}
`;
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)), PI = Math.PI;

export function build(b) {
  const { g, w, s, A, P, k } = b, m = { g, s, S: b.S, poly: b.poly };
  b.base({ x0: X0, y0: Y0, x1: X1, y1: Y1, label: '6 seats', labelX: 25.6, ruler: { from: -8.4, to: 11.6, big: 10 } });
  const box3 = (x0, y0, z0, x1, y1, z1, name) => Object.assign(A.box(w([x0, y0, z0]), w([x1, y1, z1]), { name: `chairlift.${name}` }), { owner: `chairlift.${name}` });

  // snow on the floor where people stand, loading belt
  const snow = []; for (let i = 0; i < 150; i++) { const x = -9.6 + ((i * 0.618034) % 1) * 8.6, y = 1.45 + ((i * 0.754878) % 1) * 3.7; if (Math.hypot(x, y) > 0) snow.push([x, y, 0.03]); }
  b.box('snow', -9.75, 1.3, 0, -0.8, 5.3, 0.03, { r: 0.3, tone: 'lo', n: 'queue', bias: -40, extra: `<path class="cl-dot" d="${snow.map((p) => b.poly([p, p])).join('')}"/>` });
  b.box('belt', -0.8, 1.5, 0, 4.3, 5.1, 0.07, { r: 0, n: 'belt', bias: -40, extra: b.slot('beltl', 'path', ' class="iso-line" data-tone="mid" data-free=""') + b.line(b.poly([[-0.8, 1.62, 0.07], [4.3, 1.62, 0.07]]) + b.poly([[-0.8, 4.98, 0.07], [4.3, 4.98, 0.07]]), 'lo') });
  for (const e of [-0.95, 4.3]) b.box('beltend', e, 1.4, 0, e + 0.15, 5.2, 0.1, { r: 0, n: 'belt', bias: -38 });

  // the whole line as an inlay
  { const q = PLAN, yy = (q.y0 + q.y1) / 2; b.box('plan', q.x0 - 0.45, q.y0 - 0.22, 0, q.x1 + 0.45, q.y1 + 0.22, 0.02, { r: 0.4, tone: 'lo', n: 'plan', bias: -40, extra: b.line(b.poly([[q.x0, q.y0, 0.02], [q.x1, q.y0, 0.02], [q.x1 + 0.2, yy, 0.02], [q.x1, q.y1, 0.02], [q.x0, q.y1, 0.02], [q.x0 - 0.2, yy, 0.02]], true), 'mid') + b.slot('plan', 'path', ' class="cl-plan"') }); b.emit('plantext', [16, 5.6, 0], b.text(q.x0 - 0.2, 5.66, 0.01, 'the whole line, 1,500 m', 7.4), [], { bias: -600, n: 'plan' }); }
  // groomed snow under the line
  { const g2 = range(17, (i) => -5.7 + i * 0.6), st = range(120, (i) => [19.6 + ((i * 0.618034) % 1) * 10.6, -6 + ((i * 0.754878) % 1) * 10, 0.14]); b.box('piste', 19.3, -6.2, 0, 30.5, 4.1, 0.14, { r: 0.5, bevel: 0.05, tone: 'lo', n: 'snow', bias: -60, extra: b.line(g2.map((y) => b.poly([[19.35, y, 0.14], [30.45, y, 0.14]])).join(''), 'faint') + `<path class="cl-dot" d="${st.map((p) => b.poly([p, p])).join('')}"/>` }); }

  // columns and frame
  for (const x of [4.6, 15]) { b.box('footing', x - 0.95, -0.95, 0, x + 0.95, 0.95, 0.35, { r: 0.05, n: 'frame', tone: 'lo', extra: b.dots([[-0.75, -0.75], [0.75, -0.75], [0.75, 0.75], [-0.75, 0.75]].map(([u, v]) => [x + u, v, 0.35]), 0.7) }); b.box('column', x - 0.5, -0.45, 0.35, x + 0.5, 0.45, 5, { r: 0, n: 'frame', tone: 'hi', extra: b.line(b.seg([[x + 0.5, -0.33, 0.35], [x + 0.5, -0.33, 5]], [[x + 0.5, 0.33, 0.35], [x + 0.5, 0.33, 5]]), 'faint') + b.line(b.poly([[x - 0.3, 0.45, 0.7], [x + 0.3, 0.45, 0.7], [x + 0.3, 0.45, 2.3], [x - 0.3, 0.45, 2.3]], true), 'lo') + b.dots([[x + 0.18, 0.45, 1.5]], 0.7, 'hi') }); b.box('head', x - 0.7, -0.95, 5, x + 0.7, 0.95, 5.2, { r: 0, n: 'frame', tone: 'hi' }); }
  for (const y of [-0.9, 0.6]) b.box('girder', -0.4, y, 5.2, 17.6, y + 0.3, 5.62, { r: 0, n: 'frame', tone: 'hi', extra: y > 0 ? b.line(b.seg([[-0.4, 0.9, 5.28], [17.6, 0.9, 5.28]], [[-0.4, 0.9, 5.54], [17.6, 0.9, 5.54]]), 'faint') + b.line(range(17, (i) => b.poly([[0.6 + i, 0.9, 5.28], [0.6 + i, 0.9, 5.54]])).join(''), 'lo') : '' });
  for (const x of [5.4, 9, 12.2, 17.2]) b.box('tie', x - 0.1, -0.6, 5.3, x + 0.1, 0.6, 5.5, { r: 0, n: 'frame' });
  // cross arms out to the tyres on both sides
  for (const x of [3.4, 7.1, 10.8, 14, 16.9]) { b.box('armf', x - 0.09, -R - 0.36, 5.28, x + 0.09, -0.9, 5.46, { r: 0, n: 'frame' }); b.box('armn', x - 0.09, 0.9, 5.28, x + 0.09, R - 0.2, 5.46, { r: 0, n: 'frame' }); b.box('dropf', x - 0.06, -R - 0.34, 4.9, x + 0.06, -R - 0.22, 5.28, { r: 0, n: 'frame', tone: 'lo' }); b.box('dropn', x - 0.06, R - 0.32, 5, x + 0.06, R - 0.2, 5.28, { r: 0, n: 'frame', tone: 'lo' }); }

  // brackets that reach over the grips and hold the rail from outside; arms to the curve
  for (const x of [3.4, 7.1, 10.8, 14]) for (const e of [-1, 1]) { const y = e * (R + 0.62), q = (a, c) => [Math.min(a, c), Math.max(a, c)], [a, c] = q(e > 0 ? R - 0.2 : -R - 0.36, y + e * 0.06), [d, f] = q(e * (R + 0.42), y + e * 0.06), [h, i] = q(y - e * 0.06, y + e * 0.06); b.box('railarm', x - 0.09, a, 5.28, x + 0.09, c, 5.46, { r: 0, n: 'rail', owner: 'chairlift.railset' }); b.box('raildrop', x - 0.06, h, 4.12, x + 0.06, i, 5.28, { r: 0, n: 'rail', owner: 'chairlift.railset' }); b.box('railfoot', x - 0.06, d, 4.08, x + 0.06, f, 4.2, { r: 0, n: 'rail', owner: 'chairlift.railset' }); }
  for (const t of [118, 160, 200, 242]) { const c = Math.cos((t * PI) / 180), n = Math.sin((t * PI) / 180), r = R + 0.62; b.bar('curvearm', [-0.4, 0.75 * Math.sign(n), 5.4], [c * r, n * r, 5.4], 0.14, 0.16, { n: 'frame', owner: 'chairlift.railset' }); b.rod('curvedrop', [c * r, n * r, 4.1], [c * r, n * r, 5.32], 0.05, { n: 'rail', owner: 'chairlift.railset', tone: 'mid' }); }
  // rail, U-shaped
  const rail = (name, y) => b.box(name, 0, y - 0.06, 4.1, 17.4, y + 0.06, 4.22, { r: 0, n: 'rail', tone: 'hi' });
  rail('railf', -R - 0.36); b.sector('railc1', 0, 0, 4.1, 4.22, R + 0.3, R + 0.42, 128, 270, { n: 'rail', tone: 'hi' }); b.sector('railc2', 0, 0, 4.1, 4.22, R + 0.3, R + 0.42, 90, 128, { n: 'rail', tone: 'hi' }); rail('railn', R + 0.36);
  // tyres on thin girders
  b.box('tgf', 0, -R - 0.32, ZT - 0.05, 17.3, -R - 0.2, ZT + 0.05, { r: 0, n: 'tyres', tone: 'mid' }); b.box('tgn', 0, R - 0.32, ZT - 0.05, 17.3, R - 0.2, ZT + 0.05, { r: 0, n: 'tyres', tone: 'mid' });
  b.sector('tgc', 0, 0, ZT - 0.05, ZT + 0.05, R - 0.34, R - 0.2, 90, 270, { n: 'tyres', tone: 'mid', touch: ['chairlift.tgf', 'chairlift.tgn'] });
  const tyre = (x, y, a, name) => b.turned(name, [x - a[0] * 0.09, y - a[1] * 0.09, ZT], a, [[0, TR - 0.03], [0.03, TR], [0.15, TR], [0.18, TR - 0.03]], { n: 'tyres', tone: 'hi', touch: ['chairlift.tgf', 'chairlift.tgn', 'chairlift.tgc'], owner: 'chairlift.tyres' });
  b.group('tyresfar', [8.5, -R, ZT], () => { for (const [x, y] of TYRES.far) tyre(x, y, [0, 1, 0], 'tyre'); b.emit('tyf', [20, 3, ZT], b.slot('ty-far', 'path', ' class="iso-line" data-tone="hi" data-free=""'), [], { bias: 900 }); }, { n: 'tyres' });
  b.group('tyresnear', [8.5, R, ZT], () => { for (const [x, y] of TYRES.near) tyre(x, y, [0, 1, 0], 'tyre'); b.emit('tyn', [20, 3, ZT], b.slot('ty-near', 'path', ' class="iso-line" data-tone="hi" data-free=""'), [], { bias: 900 }); }, { n: 'tyres' });
  for (const [x, y, t] of TYRES.arc) tyre(x, y, [Math.cos(t), Math.sin(t), 0], 'tyrec');
  // ramps over the levers
  for (const [y, nm] of [[-R - 0.36, 'rampf'], [R + 0.36, 'rampn']]) { b.plateY(nm, [[15.1, 4.7], [15.9, 4.5], [17, 4.5], [17.8, 4.7], [17.8, 4.82], [15.1, 4.82]], y - 0.09, y + 0.09, { n: 'ramp', tone: 'hi' }); for (const x of [15.5, 17.2]) b.box('ramppost', x - 0.05, y - 0.05, 4.82, x + 0.05, y + 0.05, 5.32, { r: 0, n: 'ramp', tone: 'lo' }); b.box('ramparm', 15.4, y < 0 ? y - 0.05 : R - 0.2, 5.3, 15.6, y < 0 ? -R - 0.2 : y + 0.05, 5.42, { r: 0, n: 'ramp', tone: 'lo' }); }

  drive(b);
  // the rope in four parts; marks move
  const part = (key, name, ref, bias) => { const l = ROPE[key].map((p) => p.slice(0, 3)), d = b.poly(l), sh = []; for (let i = 1; i < l.length; i++) sh.push(Object.assign(A.tube([w(l[i - 1]), w(l[i])], 0.06 * s), { name: 'chairlift.rope', owner: 'chairlift.rope', touch: ['chairlift.wheel', 'chairlift.sheave'] })); b.emit(name, ref, `<path class="cl-r1" d="${d}"/><path class="cl-r2" d="${d}"/>` + b.slot(`rm-${key}`, 'path', ' class="cl-rm"'), sh.map((q) => { b.R.solids.push(q); return q; }), { n: 'rope', bias }); };
  part('far', 'ropefar', [24, -R, 5], 0); part('fin', 'ropein', [8, -3, 4.3], 0); part('arc', 'ropearc', [0, 0, 4.4], 40); part('near', 'ropenear', [14, 3, 4.5], 0);

  // chairs, skiers: slots at the places in the picture they can be
  const lane = (e) => [box3(-0.6, e > 0 ? 1.65 : -4.95, 0.05, 19, e > 0 ? 4.95 : -1.65, 2.3, `lane${e}`), box3(-0.2, e * 3.34 - 0.1, 2.3, 19, e * 3.34 + 0.1, 4.68, `lane${e}`), ...range(6, (i) => { const x = 19 + i * 2, z = rise(x + 1); return box3(x, e * 3.34 - 0.1, 2.3 + z, x + 2, e * 3.34 + 0.1, 4.5 + z, `lane${e}`); }), ...range(6, (i) => { const x = 19 + i * 2, z = rise(x + 1); return box3(x, e > 0 ? 1.65 : -4.95, 0.3 + z, x + 2, e > 0 ? 4.95 : -1.65, 2.3 + z, `lane${e}`); })];
  const many = (key, n) => range(n, (i) => b.slot(`${key}${i}`)).join('');
  b.emit('chairsfar', [8, -R, 2], many('far', 4), lane(-1), { n: 'chair' });
  b.emit('chairscur', [-3, -1, 2], many('cur', 3), [box3(-4.9, -4.9, 0.05, 0.5, 1.5, 2.3, 'cur')], { n: 'chair' });
  b.emit('queue', [GATE - 1, R, 0.8], b.slot('q1') + b.slot('q0'), [box3(-9.7, 1.7, 0.05, -5.2, 4.9, 1.75, 'queue')], { n: 'queue' });
  b.group('gate', [GATE + 1.32, R, 0.5], () => { const gx = GATE + 1.32; for (let i = 0; i <= 6; i++) { const y = R - 1.56 + i * 0.52; b.box('gatepost', gx - 0.05, y - 0.05, 0, gx + 0.05, y + 0.05, 1.05, { r: 0, tone: 'hi' }); } b.emit('arms', [gx + 1, R, 1], b.slot('gates'), [], { bias: 900 }); }, { n: 'gate' });
  b.emit('chairsnear', [8, R, 2], many('near', 7), [...lane(1), box3(-4.8, 1.7, 0.05, 0, 4.9, 1.75, 'lane1')], { n: 'chair' });

  tower(b); mouth(b); hut(b);
  stand(b, m);
  return { kW: range(9, (i) => range(31, (j) => Math.round(lift({ perHour: (6 * 3600) / (6 + j / 5), speed: 2 + i / 2, seats: 6, ...REF }).kW))) };
}

function drive(b) {
  const { w } = b, C = { n: 'carriage', owner: 'chairlift.carriage' };
  // bullwheel under the frame, spokes are live
  b.sector('wheel', 0, 0, ZW - 0.14, ZW + 0.14, RB - 0.36, RB - 0.04, 0, 360, { n: 'wheel', tone: 'hi', extra: b.slot('rim', 'path', ' class="iso-line" data-tone="hi" data-free=""'), owner: 'chairlift.wheel', shapesOnly: 0 });
  b.emit('spokes', [0, 0, ZW], b.slot('spokes'), [b.rec(b.A.cylinder(w([0, 0, 0])[0], w([0, 0, 0])[1], (RB - 0.4) * b.s, w([0, 0, ZW - 0.08])[2], 0.14 * b.s, { name: 'chairlift.spokes' }), { owner: 'chairlift.wheel' })[0]], { n: 'wheel', bias: -2 });
  b.cyl('hub', 0, 0, ZW - 0.3, ZW + 0.3, 0.55, { n: 'wheel', tone: 'hi', owner: 'chairlift.wheel' }); b.cyl('axle', 0, 0, ZW + 0.3, 5.62, 0.26, { n: 'wheel', owner: 'chairlift.wheel' });
  // carriage on the girders
  b.box('carriage', -1.3, -1.15, 5.72, 4.5, 1.15, 5.92, { r: 0.05, tone: 'hi', ...C, extra: b.dots([[-1.1, 0.95], [4.3, 0.95], [4.3, -0.95], [-1.1, -0.95], [1.5, 0.95]].map(([x, y]) => [x, y, 5.92]), 0.7) }); for (const x of [-0.1, 1.5, 3.9]) for (const y of [-0.75, 0.75]) b.box('shoe', x - 0.2, y - 0.17, 5.62, x + 0.2, y + 0.17, 5.72, { r: 0, tone: 'lo', ...C });
  // planetary gearbox standing on the wheel, bevel head, brake disc, motor
  b.group('gear', [0, 0, 6.4], () => { b.cyl('gflange', 0, 0, 5.92, 6.02, 0.95, { tone: 'mid' }); b.cyl('gbody', 0, 0, 6.02, 6.62, 0.76, { tone: 'hi', seams: [[0.16, 0.76], [0.44, 0.76]] }); b.cyl('gtop', 0, 0, 6.62, 6.72, 0.84, { tone: 'mid' }); b.box('bevel', -0.45, -0.42, 6.72, 0.55, 0.42, 7.5, { r: 0.08, bevel: 0.05, tone: 'hi', extra: b.dots([[-0.3, 0.42, 6.86], [0.4, 0.42, 6.86], [0.4, 0.42, 7.36], [-0.3, 0.42, 7.36]], 0.6) }); b.dots; }, { n: 'motor', owner: 'chairlift.drive' });
  b.rod('shaft', [0.55, 0, 7.12], [2.1, 0, 7.12], 0.13, { n: 'motor', owner: 'chairlift.drive', seams: [[0.3, 0.13], [1.2, 0.13]] });
  b.group('brake', [1.35, 0, 7], () => { b.turned('disc', [1.28, 0, 7.12], [1, 0, 0], [[0, 0.5], [0.09, 0.5]], { tone: 'hi' }); b.box('caliper', 1.14, -0.16, 7.4, 1.52, 0.16, 7.82, { r: 0, tone: 'hi' }); b.box('bstand', 1.2, -0.62, 5.92, 1.46, -0.5, 7.7, { r: 0, tone: 'lo' }); b.box('barm', 1.2, -0.62, 7.62, 1.46, -0.16, 7.74, { r: 0, tone: 'lo' }); }, { n: 'brake', owner: 'chairlift.drive' });
  b.group('motor', [3, 0, 6.9], () => { for (const x of [2.45, 3.75]) b.box('foot', x - 0.14, -0.55, 5.92, x + 0.14, 0.55, 6.6, { r: 0, tone: 'lo' }); b.turned('mbody', [2.1, 0, 7.12], [1, 0, 0], [[0, 0.48], [0.18, 0.66], [2.2, 0.66]], { tone: 'hi', seams: range(9, (i) => [0.32 + i * 0.19, 0.66]) }); b.rod('mcap', [4.3, 0, 7.12], [4.42, 0, 7.12], 0.36, { tone: 'mid' }); b.box('terminal', 2.75, -0.3, 7.74, 3.5, 0.3, 8, { r: 0.04, tone: 'hi' }); }, { n: 'motor', owner: 'chairlift.drive' });
  // emergency brakes on the rim
  for (const t of [35, -40]) { const c = Math.cos((t * PI) / 180) * (RB - 0.18), q = Math.sin((t * PI) / 180) * (RB - 0.18); b.box(`eb${t}`, c - 0.28, q - 0.2, ZW - 0.35, c + 0.28, q + 0.2, ZW + 0.42, { r: 0, tone: 'hi', n: 'ebrake', owner: 'chairlift.wheel' }); b.cyl(`ebc${t}`, c, q, ZW + 0.42, ZW + 0.8, 0.15, { n: 'ebrake', tone: 'hi', owner: 'chairlift.wheel' }); b.box(`eba${t}`, c - 0.08, Math.min(q, Math.sign(q) * 1.15), 5.74, c + 0.08, Math.max(q, Math.sign(q) * 1.15), 5.86, { r: 0, tone: 'lo', n: 'ebrake', owner: 'chairlift.carriage' }); b.cyl(`ebr${t}`, c, q, ZW + 0.8, 5.74, 0.06, { n: 'ebrake', tone: 'lo', owner: 'chairlift.wheel' }); }
  // tension cylinder between carriage and frame
  b.box('tlug', 4.5, -0.2, 5.75, 4.7, 0.2, 6.15, { r: 0, tone: 'hi', n: 'tension', owner: 'chairlift.tension' }); b.rod('trod', [4.7, 0, 5.98], [6.1, 0, 5.98], 0.09, { tone: 'hi', n: 'tension', owner: 'chairlift.tension' }); b.turned('tcyl', [6.1, 0, 5.98], [1, 0, 0], [[0, 0.17], [0.12, 0.23], [2.9, 0.23], [3, 0.19]], { tone: 'hi', n: 'tension', owner: 'chairlift.tension', seams: [[0.3, 0.23], [2.7, 0.23]] }); b.box('tblock', 9.1, -0.95, 5.62, 9.4, 0.95, 6.3, { r: 0, tone: 'hi', n: 'tension', owner: 'chairlift.tension' });
  // hydraulic unit and its pipes
  b.group('power', [11.4, 0, 6.2], () => { b.box('tank', 10.5, -0.8, 5.62, 12.3, 0.8, 6.55, { r: 0.05, bevel: 0.04, tone: 'hi', extra: b.line(range(5, (i) => b.poly([[10.8, 0.8, 5.95 + i * 0.09], [11.5, 0.8, 5.95 + i * 0.09], [11.5, 0.8, 5.99 + i * 0.09], [10.8, 0.8, 5.99 + i * 0.09]], true)).join(''), 'lo') + b.dots([[11.9, 0.8, 6.25]], 0.9, 'hi') }); b.cyl('pump', 11, -0.2, 6.55, 7.1, 0.24, { tone: 'hi', seams: [[0.2, 0.24], [0.35, 0.24]] }); b.cyl('acc', 11.8, -0.35, 6.55, 7.35, 0.14, { tone: 'mid' }); b.cyl('acc', 11.8, 0.15, 6.55, 7.35, 0.14, { tone: 'mid' }); }, { n: 'power', owner: 'chairlift.power' });
  b.pipe('oil', [[10.5, 0.45, 6.05], [9.9, 0.45, 6.05], [9.9, 0.45, 6.75], [8.6, 0.45, 6.75], [8.6, 0, 6.75], [8.6, 0, 6.2]], 0.045, { n: 'power', max: 60 });
  // switch cabinets and a work platform at the line end of the frame
  for (const x of [13, 13.9]) b.box('cabinet', x, -0.75, 5.62, x + 0.86, 0.05, 7.3, { r: 0, n: 'power', tone: 'hi', extra: b.line(b.poly([[x + 0.08, 0.05, 5.75], [x + 0.78, 0.05, 5.75], [x + 0.78, 0.05, 7.18], [x + 0.08, 0.05, 7.18]], true) + range(4, (j) => b.poly([[x + 0.2, 0.05, 6.8 + j * 0.08], [x + 0.66, 0.05, 6.8 + j * 0.08]])).join(''), 'lo') + b.dots([[x + 0.68, 0.05, 6.4]], 0.7, 'hi') });
  b.box('platform', 12.9, 0.05, 5.62, 17.6, 1.4, 5.7, { r: 0, tone: 'mid', n: 'frame', bias: 1, extra: b.line(range(15, (i) => b.poly([[13.2 + i * 0.3, 0.05, 5.7], [13.2 + i * 0.3, 1.4, 5.7]])).join(''), 'faint') }); b.railing('prail', [[12.9, 1.4], [17.6, 1.4], [17.6, 0.05]], 5.7, { step: 0.95, n: 'frame', h: 1.05 }); b.man(16.4, 0.6, 5.7);
}

// hold-down sheaves where the rope leaves the station, on an arm of the frame
function mouth(b) {
  for (const e of [-1, 1]) { const y = e * R, y0 = e > 0 ? 0.9 : -R - 0.05, y1 = e > 0 ? R + 0.05 : -0.9; b.box('mouthbeam', 17.6, -0.95, 5.2, 17.75, 0.95, 5.6, { r: 0, n: 'frame' }); }
  for (const e of [-1, 1]) b.group('mouthtrain', [19.4, e * (R - 0.25), 5], () => { b.bar('mouthlink', [17.7, e * 0.8, 5.4], [18.6, e * (R - 0.24), 5.05], 0.14, 0.18, { tone: 'mid' }); const pts = range(4, (i) => { const x = 18.55 + i * 0.52; return [x, ZG + rise(x) + 0.29]; }); b.bar('mouthbar', [pts[0][0] - 0.1, e * R - 0.22, pts[0][1]], [pts[3][0] + 0.1, e * R - 0.22, pts[3][1]], 0.09, 0.14, { tone: 'mid' }); for (const [x, z] of pts) b.turned('sheave', [x, y3(e) - 0.08, z], [0, 1, 0], [[0, 0.23], [0.16, 0.23]], { tone: 'hi', extra: (F) => b.k.lineSvg(b.G.circleOf(F, 0.16 * b.s, 0.09 * b.s, b.P, 14), { tone: 'mid' }) }); }, { n: 'sheave', owner: 'chairlift.sheave' });
}
const y3 = (e) => e * R;

function tower(b) {
  const { s, P, G, k } = b, z = ZG + rise(TX), za = z - 0.95, own = { owner: 'chairlift.tower', n: 'tower' };
  b.box('tfoot', TX - 1.1, -1.1, 0, TX + 1.1, 1.1, 0.4, { r: 0.05, tone: 'lo', n: 'tower', owner: 'chairlift.tower' }); b.cyl('tflange', TX, 0, 0.4, 0.5, 0.72, { ...own, extra: b.dots(range(9, (i) => { const t = -0.7 + i * 0.36; return [TX + Math.cos(t) * 0.62, Math.sin(t) * 0.62, 0.5]; }), 0.6) });
  b.turned('tpost', [TX, 0, 0.5], [0, 0, 1], [[0, 0.5], [za - 0.5, 0.36]], { ...own, tone: 'hi', F: G.frameOf(b.w([TX, 0, 0.5]), [0, 0, 1], [1, 0, 0], [0, 1, 0]), seams: [[2.6, 0.45]] });
  const lz = range(17, (i) => 0.9 + i * 0.33).filter((q) => q < za - 0.2); b.emit('ladder', [TX + 0.6, 0.2, 3], b.line(b.seg([[TX + 0.56, 0, 0.5], [TX + 0.56, 0, za]], [[TX + 0.56, 0.4, 0.5], [TX + 0.56, 0.4, za]], ...lz.map((q) => [[TX + 0.56, 0, q], [TX + 0.56, 0.4, q]])), 'mid'), [], { n: 'tower', bias: 12 });
  b.box('tarm', TX - 0.28, -R + 0.42, za, TX + 0.28, R - 0.42, za + 0.42, { ...own, r: 0, tone: 'hi', extra: b.line(b.seg([[TX + 0.28, -R + 0.42, za + 0.09], [TX + 0.28, R - 0.42, za + 0.09]]), 'faint') + b.dots([-2.4, -1.2, 1.2, 2.4].map((y) => [TX + 0.28, y, za + 0.25]), 0.6) });
  for (const y of [-0.55, 0.55]) b.box('tframe', TX - 0.08, y - 0.08, za + 0.42, TX + 0.08, y + 0.08, z + 1.5, { ...own, r: 0 }); b.box('tbeam', TX - 0.1, -R - 0.1, z + 1.5, TX + 0.1, R + 0.1, z + 1.72, { ...own, r: 0, tone: 'hi' });
  for (const e of [-1, 1]) {
    const xs = range(8, (i) => TX - 1.82 + i * 0.52), zz = (x) => ZG + rise(x) - 0.29, yy = e * R;
    b.group('tsheaves', [TX, yy - 0.2, z - 0.4], () => { b.box('pivot', TX - 0.14, Math.min(e * (R - 0.42), yy - 0.16), za + 0.06, TX + 0.14, Math.max(e * (R - 0.42), yy - 0.16), za + 0.34, { r: 0, tone: 'mid' }); b.bar('mainbar', [TX - 1.1, yy - 0.24, zz(TX - 1.1) - 0.32], [TX + 1.1, yy - 0.24, zz(TX + 1.1) - 0.32], 0.1, 0.2, { tone: 'hi' }); for (let i = 0; i < 8; i += 2) b.bar('subbar', [xs[i] - 0.05, yy - 0.22, zz(xs[i])], [xs[i + 1] + 0.05, yy - 0.22, zz(xs[i + 1])], 0.08, 0.14, { tone: 'mid' }); for (const x of xs) b.turned('sheave', [x, yy - 0.08, zz(x)], [0, 1, 0], [[0, 0.23], [0.16, 0.23]], { tone: 'hi', extra: (F) => k.lineSvg(G.circleOf(F, 0.16 * s, 0.09 * s, P, 14) + G.circleOf(F, 0.16 * s, 0.17 * s, P, 18), { tone: 'mid' }) }); }, { n: 'sheave', owner: 'chairlift.sheave' });
  }
}

function hut(b) {
  const x0 = -9.2, x1 = -6.7, y0 = -6, y1 = -3.6, win = (a, c, z0, z1, y) => b.poly([[a, y, z0], [c, y, z0], [c, y, z1], [a, y, z1]], true), wx = (a, c, z0, z1) => b.poly([[x1, a, z0], [x1, c, z0], [x1, c, z1], [x1, a, z1]], true);
  b.group('hut', [-8, -4.8, 1.3], () => { b.box('hbase', x0 - 0.1, y0 - 0.1, 0, x1 + 0.1, y1 + 0.1, 0.2, { r: 0, tone: 'lo' }); b.box('hwall', x0, y0, 0.2, x1, y1, 2.6, { r: 0, tone: 'hi', extra: `<path class="ln void" d="${win(x0 + 0.2, x0 + 1.15, 1.15, 2.2, y1)}${win(x0 + 1.3, x1 - 0.2, 1.15, 2.2, y1)}${wx(y0 + 0.2, y0 + 1.1, 1.15, 2.2)}"/><path class="ln cut" d="${wx(y0 + 1.35, y1 - 0.2, 0.25, 2.25)}"/><path class="ln void" d="${wx(y0 + 1.47, y1 - 0.32, 1.2, 2.1)}"/>` + b.dots([[x1, y0 + 1.47, 1.05]], 0.9, 'hi') }); b.box('hroof', x0 - 0.2, y0 - 0.2, 2.6, x1 + 0.2, y1 + 0.2, 2.78, { r: 0.05, tone: 'hi' }); b.box('snowcap', x0 - 0.1, y0 - 0.1, 2.78, x1 + 0.1, y1 + 0.1, 2.92, { r: 0.3, bevel: 0.06, tone: 'lo' }); }, { n: 'hut' });
  b.group('desk', [-5.75, -5.3, 0.5], () => { b.box('post', -5.95, -5.5, 0, -5.65, -5.2, 0.95, { r: 0 }); b.box('panel', -6.1, -5.65, 0.95, -5.5, -5.05, 1.1, { r: 0, tone: 'hi', extra: b.dots([[-5.95, -5.25, 1.1], [-5.8, -5.25, 1.1], [-5.65, -5.25, 1.1]], 0.9, 'hi') }); }, { n: 'hut' }); b.man(-5.2, -5.6, 0);
}

// the large grip on its own small plate
function stand(b, m) {
  const { P, k, s, w, A } = b, p = w([PX[0], PY[0], 0]), T = { x: p[0], y: p[1], w: (PX[1] - PX[0]) * s, d: (PY[1] - PY[0]) * s, r: 6 }, sv = k.solidSvg, out = [softShadow(k.haloOf(T, -1.4 * s, 0.9 * s, P))];
  for (const [x, y] of k.corners(T, 14).sort((a, c) => a[0] + a[1] - c[0] - c[1])) out.push(sv(k.cylinder(x, y, 7, -1.4 * s, 0.5 * s, P, 28), { tone: 'mid' }));
  out.push(sv(k.slabOf(T, -0.9 * s, 0.9 * s, P, 8, 1), { tone: 'mid' }), k.lineSvg(k.planOutline(k.insetPlan(T, 3.5), 0, P, 8), { tone: 'lo' })); const sc = k.corners(T, 8); out.push(k.lineSvg(sc.map(([x, y]) => k.ring(x, y, 1.8, 0, P, 18) + k.lineOnTop([x - 1.2, y - 1.2], [x + 1.2, y + 1.2], 0, P)).join(''), { tone: 'lo' }));
  // engraved along the long front edge, which runs along y
  const [ox, oy] = [PX[1] - 0.42, PY[1] - 0.9]; out.push(`<g transform="${b.g.lay(w([ox, oy, 0.01]), [0, -s / 20, 0], [-s / 20 * -1, 0, 0])}"><text font-size="8.6" style="font-family:var(--anatomy-mono);fill:#4a5670">the grip, 24 x</text></g>`);
  b.R.solids.push(Object.assign(A.slab(T, -0.9 * s, 0.9 * s, { name: 'gripstand.base', ground: true }, 6), {})); b.emit('gplate', [18.9, 19, 0], out.join(''), [], { bias: 200 });
  const nm = (n, h) => `<g data-n="${n}">${h}</g>`, Z = -GRIP.z / GS;
  const post = slabX(m, [[-2.75, Z], [-1.65, Z], [-1.65, Z + 0.22], [-1.92, Z + 0.22], [-1.92, 0.42], [-2.48, 0.42], [-2.48, Z + 0.22], [-2.75, Z + 0.22]], -0.75, -0.15, { cls: 'cl-cut' });
  const rp = slabX(m, [[-4.95, Z], [-4.15, Z], [-4.15, Z + 0.22], [-4.4, Z + 0.22], [-4.4, 4.05], [-4.7, 4.05], [-4.7, Z + 0.22], [-4.95, Z + 0.22]], -1.15, -0.85, { cls: 'cl-cut', tone: 'mid' });
  const body = slabX(m, BODY, -0.95, 0, { cls: 'cl-cut' });
  b.emit('biggrip', [19.4, 17, 2], nm('gramp', rp) + b.slot('g-ramp', 'g', ' data-n="gramp"') + nm('gstand', post) + b.slot('g-rope', 'g', ' data-n="grope"') + nm('gbody', body) + b.slot('g-lever') + b.slot('g-end', 'g', ' data-n="grope"'), [], { bias: 400 });
}
