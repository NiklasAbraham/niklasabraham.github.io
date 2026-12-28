// Coke oven battery: the last oven is cut open lengthwise, a ram pushes the cake through its one open door into the car, the car rolls under the tower.
import { bench } from '../bench.mjs';
import { soft, span, mix, clamp } from '../model.mjs';
const X0 = -17, X1 = 13, YB = -8, YF = 8, N = 18, DOOR = 12.3, CAR = 9.6; // CAR: x of the car's middle while it is being filled
const TOWER = -26;
export function machine(P, at, scale, opt = {}) {
  const b = bench(P, at, scale, { id: 'coke', ...opt }), { g, w, A } = b, pitch = (X1 - X0) / (N + 0.6), slot = (i) => X0 + pitch * (i + 0.8);
  // body in three storeys; the right end is the cut face
  b.box('base', X0, YB, 0, X1, YF, 3.6, { r: 0, n: 'brick chambers under the ovens', extra: b.line(Array.from({ length: 9 }, (_, i) => b.poly([[X0 + 2 + i * 3.1, YF, 0], [X0 + 2 + i * 3.1, YF, 1.9], [X0 + 2.5 + i * 3.1, YF, 2.5], [X0 + 3.1 + i * 3.1, YF, 2.5], [X0 + 3.6 + i * 3.1, YF, 1.9], [X0 + 3.6 + i * 3.1, YF, 0]])).join(''), 'lo') });
  const courses = Array.from({ length: 8 }, (_, i) => b.poly([[X1, YF, 4.2 + i * 0.95], [X1, YB, 4.2 + i * 0.95]])).join('');
  b.box('ovens', X0, YB, 3.6, X1, YF, 11.4, { r: 0, n: 'brick between the ovens', inner: b.line(courses, 'faint') });
  b.box('roof', X0 - 0.4, YB - 0.4, 11.4, X1, YF, 12.2, { r: 0, bevel: 0.08, n: 'oven roof' });
  // cut face: the open oven seen from its side
  const cut = []; for (let i = 0; i < 40; i++) cut.push(0);
  b.live('cut', [X1 + 0.05, 0, 7.4], [A.box(w([X1, YB, 4]), w([X1 + 0.06, YF, 11]))], { bias: 3, n: 'one oven, cut open: the ram pushes the cake' });
  // buckstays and doors along the front, one item
  b.group('doors', [0, YF + 0.4, 7], () => {
    for (let i = 0; i < N; i++) { const x = slot(i); if (i === N - 1) continue; b.box('door', x - 0.46, YF, 3.9, x + 0.46, YF + 0.42, 11, { r: 0, tone: 'mid', extra: b.line(b.seg([[x - 0.46, YF + 0.42, 5.6], [x + 0.46, YF + 0.42, 5.6]], [[x - 0.46, YF + 0.42, 9.2], [x + 0.46, YF + 0.42, 9.2]]), 'lo') + b.dots([[x, YF + 0.42, 5.6], [x, YF + 0.42, 9.2], [x, YF + 0.42, 7.4]], 0.7, 'hi') }); }
    for (let i = 0; i <= N; i++) { const x = X0 + pitch * (i + 0.3); b.box('stay', x - 0.12, YF, 3.6, x + 0.12, YF + 0.75, 12.6, { r: 0, tone: 'lo' }); }
  }, { n: 'oven doors, all shut but one' });
  b.box('bench', X0 - 0.4, YF, 3.2, X1 + 2, YF + 2.6, 3.6, { r: 0, n: 'bench in front of the doors', extra: '' });
  for (let i = 0; i < 6; i++) b.box('post', X0 + 1 + i * 5.7, YF + 1.9, 0, X0 + 1.4 + i * 5.7, YF + 2.3, 3.2, { r: 0, tone: 'lo' });
  b.railing('rail', [[X0 - 0.3, YF + 2.5], [DOOR - 3.4, YF + 2.5]], 3.6, { step: 1.9 });
  // roof: charging holes, standpipes, collecting main, larry car on rails
  const lids = []; for (let i = 0; i < N; i++) for (const y of [-4, 0, 4]) lids.push([slot(i), y, 12.2]);
  b.emit('lids', [0, 0, 12.25], b.line(lids.map(([x, y, z]) => { const p = w([x, y, z]); return b.k.ring(p[0], p[1], 0.42 * scale, p[2], P, 14); }).join(''), 'mid') + b.dots(lids, 0.55, 'lo') + b.line(b.seg(...[-5.6, 5.6].map((y) => [[X0 - 0.4, y, 12.2], [X1, y, 12.2]])), 'lo'), [b.rec(A.box(w([X0, -6, 12.2]), w([X1, 6, 12.22])))[0]], { n: 'charging holes', bias: 0 });
  b.group('pipes', [0, -7, 13], () => { for (let i = 0; i < N; i++) { b.cyl('pipe', slot(i), -6.9, 12.2, 14.2, 0.3, { tone: 'mid', owner: 'coke.gas' }); b.bar('neck', [slot(i), -6.9, 14.1], [slot(i), -8.3, 14.7], 0.5, 0.5, { owner: 'coke.gas' }); } }, { n: 'standpipes, they lead the gas away' });
  b.turned('main', [X0 - 1, -8.9, 14.9], [1, 0, 0], [[0, 0.85], [X1 - X0 + 1.6, 0.85]], { owner: 'coke.gas', n: 'gas main', seams: [1, 7, 13, 19, 25, 30.4].map((q) => [q, 0.85]), tone: 'hi' });
  b.group('larry', [-6, 0, 14], () => { b.box('car', -10, -5.9, 12.7, -3, 5.9, 13.5, { r: 0, bevel: 0.08 }); for (const y of [-4, 0, 4]) b.cyl('hop', -6.5, y, 13.5, 16.2, 1.5, { bevel: 0.15, extra: b.line(((p) => b.k.ring(p[0], p[1], 1.1 * scale, p[2], P, 24))(w([-6.5, y, 16.2])), 'lo') }); b.box('cab', -9.6, 2.6, 13.5, -8.2, 5.6, 15.6, {}); for (const x of [-9, -4.4]) b.box('wheels', x, 5.4, 12.2, x + 1.2, 5.9, 12.7, { tone: 'lo' }); }, { n: 'charging car, fills the ovens from above', bias: 1.5 });
  // coke guide in front of the open door
  b.box('sideA', DOOR - 0.95, YF + 0.78, 3.6, DOOR - 0.6, YF + 2.4, 11.2, { r: 0, n: 'coke guide' }); b.box('top', DOOR - 0.95, YF + 0.78, 11.2, DOOR + 1.25, YF + 2.4, 11.8, { r: 0, bevel: 0.06, n: 'coke guide' });
  b.group('taken', [DOOR - 2.3, YF + 1.9, 7.4], () => { b.box('door', DOOR - 2.9, YF + 1.5, 3.6, DOOR - 1.9, YF + 1.9, 11, { r: 0, extra: b.dots([[DOOR - 2.4, YF + 1.9, 5.6], [DOOR - 2.4, YF + 1.9, 9.2]], 0.7, 'hi') }); }, { n: 'the one door that is off' });
  // pusher machine behind the battery with its long ram
  b.group('pusher', [DOOR, YB - 5, 6], () => { b.box('frame', DOOR - 3.4, YB - 8, 1.2, DOOR + 1.6, YB - 2, 4, { r: 0 }); b.box('house', DOOR - 3.4, YB - 7.6, 4, DOOR - 1.2, YB - 2.4, 9, { r: 0, bevel: 0.08 }); for (const y of [YB - 7.4, YB - 3.4]) b.box('w', DOOR - 3, y, 0, DOOR + 1.2, y + 0.8, 1.2, { tone: 'lo' }); b.box('guide', DOOR - 1.2, YB - 6.4, 4, DOOR - 0.2, YB - 4.4, 7.4, { r: 0 }); }, { n: 'pusher machine' });
  b.live('ram', [DOOR + 0.4, YB - 9, 7], [A.box(w([DOOR - 0.2, YB - 20, 6.6]), w([DOOR + 0.6, YB - 0.4, 7.6]))], { n: 'ram' , bias: 1 });
  // quench track, car, tower
  b.group('track', [8, 13, 0], () => { b.many('sleeper', [-99, -99, 0], Array.from({ length: 29 }, (_, i) => [b.rect(-33 + i * 1.7, 11.4, -32.3 + i * 1.7, 15.6), 0, 0.2])); for (const y of [12.1, 14.6]) b.box('r', -33.4, y, 0.2, 17, y + 0.25, 0.55, { r: 0 }); }, { bias: -40, n: 'track of the quench car' });
  const path = Array.from({ length: 12 }, (_, i) => [((TOWER - CAR) * i) / 11, 0, 0]);
  b.live('car', [CAR, 13.5, 2.4], path.flatMap(([x]) => [A.box(w([CAR - 4.6 + x, 11.6, 0.55]), w([CAR + 4.6 + x, 15.4, 4.4])), A.box(w([CAR - 9.6 + x, 11.8, 0.55]), w([CAR - 5.2 + x, 15.2, 4.6]))]), { n: 'quench car' });
  b.live('fall', [DOOR, YF + 3, 5], [A.box(w([DOOR - 0.55, YF + 0.78, 4.4]), w([DOOR + 0.6, 12.4, 10.6]))], { n: 'glowing coke', bias: 1 });
  const L = TOWER - 5.4, Rr = TOWER + 5.4;
  b.group('legs', [TOWER, 10.4, 3], () => { for (const x of [L, Rr - 0.8]) b.box('leg', x, 10, 0, x + 0.8, 10.8, 6.2, { r: 0 }); }, { n: 'quenching tower' });
  b.group('legsF', [TOWER, 17, 3], () => { for (const x of [L, Rr - 0.8]) b.box('leg', x, 16.4, 0, x + 0.8, 17.2, 6.2, { r: 0 }); }, { n: 'quenching tower' });
  const lo = [[L, 9.8, 6.2], [Rr, 9.8, 6.2], [Rr, 17.4, 6.2], [L, 17.4, 6.2]], hi = [[L + 1.5, 10.9, 25], [Rr - 1.5, 10.9, 25], [Rr - 1.5, 16.3, 25], [L + 1.5, 16.3, 25]], at2 = (i, u) => lo[i].map((v, j) => v + (hi[i][j] - v) * u);
  const mouth = `<path class="iso-shade" data-shade="0" d="${b.poly([[L + 2, 11.4, 25], [Rr - 2, 11.4, 25], [Rr - 2, 15.8, 25], [L + 2, 15.8, 25]], true)}"/>` + b.line(b.poly([[L + 2, 11.4, 25], [Rr - 2, 11.4, 25], [Rr - 2, 15.8, 25], [L + 2, 15.8, 25]], true), 'mid');
  b.mesh('tower', [hi, ...[0, 1, 2, 3].map((i) => [lo[i], lo[(i + 1) % 4], hi[(i + 1) % 4], hi[i]])], { n: 'quenching tower', shapes: b.rec(A.box(w([L + 0.75, 10.35, 6.2]), w([Rr - 0.75, 16.85, 25]))), inner: b.line(Array.from({ length: 15 }, (_, i) => b.poly([at2(3, (i + 1) / 16), at2(2, (i + 1) / 16), at2(1, (i + 1) / 16)])).join(''), 'faint') + b.line([0.33, 0.66].map((v) => b.poly([0, 1].map((e) => at2(3, e).map((q, j) => q + (at2(2, e)[j] - q) * v)))).join(''), 'lo'), extra: mouth });
  b.live('water', [TOWER, 13.6, 5.2], [A.box(w([L + 1, 12, 4.45]), w([Rr - 1, 15.4, 6.1]))], { bias: 2.2, n: 'quench water' });
  b.live('steam', [TOWER, 13.6, 34], [A.box(w([L + 1.8, 11.2, 25]), w([Rr - 1.8, 16, 40]))], { bias: 30, n: 'steam' });
  // wharf where the quenched coke is dropped
  b.plateX('wharf', [[17.2, 0], [20.6, 0], [17.2, 1.9]], -1, 11, { n: 'wharf, the coke slides to the belt', tone: 'mid', extra: b.line(Array.from({ length: 13 }, (_, i) => b.poly([[-1 + i, 17.2, 1.9], [-1 + i, 20.6, 0]])).join(''), 'lo') });
  b.man(-10, YF + 1.4, 3.6); b.man(15.6, 18.4, 0); b.man(DOOR - 6, 0, 12.2);
  return Object.assign(b, { drive, args: { X1, YB, YF, DOOR, CAR, TOWER, L, Rr } });
}
export function drive(m, s) {
  const { X1, YB, YF, DOOR, CAR, TOWER, L, Rr } = m.args, u = s.u, push = soft(u, 0.1, 0.48), back = soft(u, 0.5, 0.66), fresh = soft(u, 0.88, 0.98), ride = soft(u, 0.5, 0.64) - soft(u, 0.86, 0.97);
  const LEN = YF - YB, face = YB + 0.3 + push * (LEN - 0.3) * (1 - back), cool = mix(1050, 60, soft(u, 0.64, 0.82)), load = clamp(push * 1.05) * (1 - soft(u, 0.955, 0.99));
  // cut face in (y, z)
  let c = `<g transform="${m.yz(X1 + 0.02)}"><path d="${m.flat([[YB, 4.1], [YF, 4.1], [YF, 10.9], [YB, 10.9]])}" class="cav"/>`;
  const T0 = u < 0.88 ? 1050 : mix(40, 1050, fresh), y0 = u < 0.88 ? face + 0.5 : YB + 0.3;
  if (y0 < YF - 0.05) { const h = m.heat(T0); let cr = ''; for (let i = 0; i < 26; i++) { const y = YB + 0.9 + ((i * 0.618) % 1) * (LEN - 1.6), z = 4.6 + ((i * 0.755) % 1) * 5.2; if (y > y0 + 0.4) cr += `M${m.f(y)} ${m.f(z)}l${m.f(0.3 * ((i % 3) - 1))} ${m.f(0.5)}l0.25 0.35`; }
    c += `<path d="${m.flat([[y0, 4.3], [YF, 4.3], [YF, 10.2], [y0, 10.2]])}" style="fill:${h.fill};stroke:${h.edge}" class="hotline"/><path d="${m.flat([[y0, 6.2], [YF, 6.2], [YF, 8.3], [y0, 8.3]])}" style="fill:${h.core}"/><path d="${cr}" class="hotline" style="stroke:${h.edge};fill:none"/>`; }
  if (u < 0.88 && face > YB + 0.35) c += `<path d="${m.flat([[face, 4.4], [face + 0.5, 4.4], [face + 0.5, 10.1], [face, 10.1]])}" class="steel"/><path d="${m.flat([[YB, 6.6], [face, 6.6], [face, 7.6], [YB, 7.6]])}" class="steel"/>`;
  c += `<path d="${m.flat([[YB, 4.1], [YF, 4.1], [YF, 10.9], [YB, 10.9]])}" class="cavline"/></g>`; m.html('cut', c);
  // ram behind the battery: gets shorter as it goes in
  const r1 = YB - 0.2, r0 = YB - 2 - 14 * (1 - push * (1 - back)) - 2.5, q = (x, y, z) => m.S([x, y, z]), xa = DOOR - 0.2, xb = DOOR + 0.6;
  m.html('ram', `<path class="iso-shade" data-shade="0" d="${m.g.path([q(xb, r0, 6.6), q(xb, r1, 6.6), q(xb, r1, 7.6), q(xb, r0, 7.6)], true)}"/><path class="iso-top" d="${m.g.path([q(xa, r0, 7.6), q(xb, r0, 7.6), q(xb, r1, 7.6), q(xa, r1, 7.6)], true)}"/><path class="iso-line" data-tone="mid" d="${m.g.path([q(xa, r0, 7.6), q(xb, r0, 7.6), q(xb, r1, 7.6), q(xa, r1, 7.6)], true)}${m.g.path([q(xb, r0, 7.6), q(xb, r0, 6.6), q(xb, r1, 6.6), q(xb, r1, 7.6)])}"/>`);
  // car: open hopper with a sloping floor, pushed by its engine
  const dx = ride * (TOWER - CAR), box = (x0, y0, z0, x1, y1, z1, t = 'mid') => { const p = (x, y, z) => m.S([x + dx, y, z]); return `<path class="iso-shade" data-shade="3" d="${m.g.path([p(x0, y1, z0), p(x1, y1, z0), p(x1, y1, z1), p(x0, y1, z1)], true)}"/><path class="iso-shade" data-shade="0" d="${m.g.path([p(x1, y1, z0), p(x1, y0, z0), p(x1, y0, z1), p(x1, y1, z1)], true)}"/><path class="iso-top" d="${m.g.path([p(x0, y0, z1), p(x1, y0, z1), p(x1, y1, z1), p(x0, y1, z1)], true)}"/><path class="iso-line" data-tone="${t}" d="${m.g.path([p(x0, y1, z0), p(x1, y1, z0), p(x1, y0, z0), p(x1, y0, z1), p(x0, y0, z1), p(x0, y1, z1)], true)}${m.g.path([p(x0, y1, z1), p(x1, y1, z1), p(x1, y0, z1)])}${m.g.path([p(x1, y1, z0), p(x1, y1, z1)])}"/>`; };
  const X = CAR, wheels = (xs) => xs.map((x) => { const p = m.S([x + dx, 14.9, 0.95]); return `<circle class="wh" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${(0.42 * m.s * m.g.k).toFixed(1)}"/>`; }).join('');
  let car = wheels([X - 9, X - 7.4, X - 5.9]) + box(X - 9.6, 11.8, 1.2, X - 5.2, 15.2, 1.8) + box(X - 9.2, 12.1, 1.8, X - 6.6, 14.9, 4.6) + box(X - 6.6, 12.3, 1.8, X - 5.4, 14.7, 3.2) + wheels([X - 3.8, X - 2.4, X + 2.4, X + 3.8]) + box(X - 4.6, 11.6, 1.2, X + 4.6, 15.4, 1.8);
  const p = (x, y, z) => m.S([x + dx, y, z]), inn = [[X - 4.5, 11.8], [X + 4.5, 11.8], [X + 4.5, 15.3], [X - 4.5, 15.3]];
  car += `<path class="iso-shade" data-shade="1" d="${m.g.path([p(X - 4.6, 11.6, 1.8), p(X + 4.6, 11.6, 1.8), p(X + 4.6, 11.6, 4.4), p(X - 4.6, 11.6, 4.4)], true)}"/><path class="iso-line" data-tone="mid" d="${m.g.path([p(X - 4.6, 11.6, 1.8), p(X + 4.6, 11.6, 1.8), p(X + 4.6, 11.6, 4.4), p(X - 4.6, 11.6, 4.4)], true)}"/>`;
  if (load > 0.02) { const h = m.hot(cool), z = 2 + load * 1.7, a = [p(X - 4.4, 11.8, z), p(X + 4.4, 11.8, z), p(X + 4.4, 15.3, z - 0.5), p(X - 4.4, 15.3, z - 0.5)]; let lump = ''; for (let i = 0; i < 34; i++) { const x = X - 4 + ((i * 0.618) % 1) * 8, y = 12.1 + ((i * 0.755) % 1) * 2.9, c1 = p(x, y, z - (y - 11.8) * 0.14 + 0.1); lump += `M${c1[0].toFixed(1)} ${c1[1].toFixed(1)}l${1.6 + (i % 3) * 0.5} -1.2l1.9 1l-1.4 1.3z`; } car += `<g style="${h}"><path class="iso-top" d="${m.g.path(a, true)}"/><path class="iso-shade" data-shade="3" d="${m.g.path([p(X - 4.4, 15.3, 1.9), p(X + 4.4, 15.3, 1.9), p(X + 4.4, 15.3, z - 0.5), p(X - 4.4, 15.3, z - 0.5)], true)}"/><path class="iso-line" data-tone="hi" d="${m.g.path(a, true)}${lump}"/></g>`; }
  car += box(X - 4.6, 15.3, 1.8, X + 4.6, 15.5, 2.9) + `<path class="iso-shade" data-shade="0" d="${m.g.path([p(X + 4.6, 15.4, 1.8), p(X + 4.6, 11.6, 1.8), p(X + 4.6, 11.6, 4.4), p(X + 4.6, 15.4, 2.9)], true)}"/><path class="iso-line" data-tone="mid" d="${m.g.path([p(X + 4.6, 15.4, 1.8), p(X + 4.6, 11.6, 1.8), p(X + 4.6, 11.6, 4.4), p(X + 4.6, 15.4, 2.9)], true)}"/>`;
  m.html('car', car);
  // falling cake between door and car
  const on = push > 0.02 && push < 0.995 ? 1 : 0; let f = ''; if (on) { const h = m.heat(1050); f = `<path d="${m.poly([[DOOR + 0.45, YF, 4.3], [DOOR + 0.45, YF + 2.2, 4.3], [DOOR + 0.45, YF + 4, 3.4], [DOOR + 0.45, YF + 3.4, 7.4], [DOOR + 0.45, YF + 2.1, 10.1], [DOOR + 0.45, YF, 10.2]], true)}" style="fill:${h.fill};stroke:${h.edge}" class="hotline"/>`; for (let i = 0; i < 16; i++) { const v = (s.run * 0.9 + i * 0.137) % 1, a = m.S([DOOR + 0.4 + ((i * 0.37) % 1) * 0.5, YF + 2 + v * 2.6, 9.6 - ((i * 0.29) % 1) * 4 - v * v * 4.5]); f += `<path d="M${a[0].toFixed(1)} ${a[1].toFixed(1)}l3.4 -2l2.6 2.6l-3 2.6z" style="fill:${h.core};stroke:${h.edge}" class="hotline"/>`; } } m.html('fall', f);
  // water and steam
  const wet = span(u, 0.63, 0.67) * (1 - span(u, 0.8, 0.86)); let wa = ''; if (wet > 0) for (let i = 0; i < 22; i++) { const x = L + 1.4 + (i / 21) * (Rr - L - 2.8), y = 12.4 + ((i * 0.618) % 1) * 2.8, o = (s.run * 1.6 + i * 0.31) % 1; wa += m.poly([[x, y, 6.1 - o * 0.3], [x, y, 5.5 - o * 0.3]]) + m.poly([[x, y, 5.1 - o * 0.3], [x, y, 4.75 - o * 0.25]]); } m.html('water', wa ? `<path class="iso-line wet" data-tone="mid" data-free="" d="${wa}" style="opacity:${wet.toFixed(2)}"/>` : '');
  const st = soft(u, 0.65, 0.72) * (1 - soft(u, 0.84, 0.97)); let pf = ''; if (st > 0.01) for (let i = 0; i < 12; i++) { const v = (s.run * 0.16 + i / 12) % 1, a = m.S([TOWER + Math.sin(i * 2.4) * 1.6 * (0.6 + v), 13.6 + Math.cos(i * 1.7) * 1.2, 25.4 + v * 14]), o = Math.sin(Math.PI * Math.min(1, v * 1.15)) * st; pf += `<circle class="puff" cx="${a[0].toFixed(1)}" cy="${a[1].toFixed(1)}" r="${((1.7 + v * 3.4) * m.s * m.g.k * 0.8).toFixed(1)}" style="opacity:${(o * 0.9).toFixed(2)}"/>`; } m.html('steam', pf);
}
