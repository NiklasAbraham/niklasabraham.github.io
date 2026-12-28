// Run-out table with its water curtains, the coiler, and finished coils on their saddles, each a little colder than the one before.
import { bench } from '../bench.mjs';
import { heat } from '../../../anatomy/house.mjs';
import { soft, mix, clamp } from '../model.mjs';
const Z = 3.1, CO = [0, 1.75], RMAX = 1.42, WID = 2.4, XR = 15.3, HEADS = [12.6, 10.4, 8.2, 6], STORE = [[-4.6, 520], [-8, 330], [-11.4, 60]];
export function machine(P, at, scale, opt = {}) {
  const b = bench(P, at, scale, { id: 'coiler', ...opt }), { A, w, g, G } = b;
  // table: side beams on feet, rollers
  b.box('beamback', 3.2, -3.1, 1.6, 14.4, -2.8, 3, { r: 0, tone: 'lo', n: 'run-out table' });
  for (let x = 3.6; x < 14.4; x += 0.98) b.group('rolls', [x, -1.4, Z - 0.35], () => b.turned('r', [x, -2.8, Z - 0.3], [0, 1, 0], [[0, 0.22], [2.75, 0.22]], { extra: b.dots([[x, -0.05, Z - 0.3]], 0.55) }), { n: 'run-out table' });
  for (let x = 4.6; x < 14.4; x += 3.1) b.box('foot', x - 0.25, -3.1, 0, x + 0.25, -0.3, 1.6, { r: 0, tone: 'lo', n: 'run-out table' });
  // water headers on portals
  for (const x of HEADS) { b.box('portal', x - 0.2, -4, 0, x + 0.2, -3.5, 6.2, { r: 0, n: 'water curtains' }); b.box('header', x - 0.42, -3.9, 6.2, x + 0.42, 0.2, 6.85, { r: 0, bevel: 0.08, n: 'water curtains', extra: b.dots([[x - 0.2, 0.2, 6.52], [x + 0.2, 0.2, 6.52]], 0.55), bias: 2 }); }
  b.rod('main', [4.9, -4.34, 5.6], [14.4, -4.34, 5.6], 0.34, { n: 'water main' });
  b.live('strip', [8, -1.2, Z], [A.box(w([1.46, -WID, Z - 0.05]), w([XR, 0, Z + 0.1]))], { n: 'the finished strip' });
  b.live('water', [9, -1, 4.6], HEADS.map((x) => A.box(w([x - 0.35, -2.5, Z + 0.12]), w([x + 0.35, 0.02, 6.2]))), { n: 'water curtains' });
  // coiler: back housing, guide rolls, coil on the mandrel
  b.box('sole', -2.6, -4.6, 0, 2.6, -0.1, 0.22, { r: 0, tone: 'lo', n: 'coiler' });
  b.box('house', -2.3, -4.5, 0.22, 2.3, -2.9, 4.6, { r: 0, bevel: 0.12, n: 'coiler: housing and drive', extra: b.dots([[-1.9, -2.9, 0.7], [1.9, -2.9, 0.7], [-1.9, -2.9, 4.2], [1.9, -2.9, 4.2]], 0.8) });
  b.box('motor', -1.2, -7, 0, 1.2, -4.6, 2.9, { r: 0, bevel: 0.14, tone: 'lo', n: 'motor of the coiler' });
  b.rod('mandrel', [CO[0], -2.9, CO[1]], [CO[0], -WID, CO[1]], 0.42, { n: 'mandrel of the coiler' });
  b.live('coil', [0, -1.3, 1.75], [A.disc(G.frameOf(w([CO[0], 0, CO[1]]), [0, 1, 0], [1, 0, 0], [0, 0, 1]), -WID * scale, 0, RMAX * scale)], { n: 'coil, growing on its mandrel' });
  for (const [x, z] of [[2, 2.55], [2, 3.62]]) b.group('pinch', [x, -1.3, z], () => b.turned('r', [x, -2.9, z], [0, 1, 0], [[0, 0.3], [0.2, 0.3], [0.2, 0.42], [2.9, 0.42]], { extra: b.dots([[x, 0, z]], 0.7) }), { n: 'pinch rolls, lead the strip down', bias: z > 3 ? 3 : 0 });
  // store: coils with the eye towards the viewer, second row behind
  for (const [x, T] of STORE) for (const y of [-7.2, -1.2]) { const r = y < -5 ? 1.05 : 1.25, TT = y < -5 ? Math.max(20, T - 220) : T, h = heat(TT), hot = TT > 480, F = G.frameOf(w([x, y - 1.9, r + 0.42]), [0, 1, 0], [1, 0, 0], [0, 0, 1]);
    b.box('saddle', x - 1.05, y - 1.8, 0, x + 1.05, y - 0.1, 0.5, { r: 0, tone: 'lo', n: 'saddle' });
    const lines = Array.from({ length: 6 }, (_, i) => G.circleOf(F, 1.9 * scale, (0.46 + i * ((r - 0.46) / 6)) * scale, P, 40)).join(''), eye = G.circleOf(F, 1.9 * scale, 0.38 * scale, P, 30);
    b.turned('coil', [x, y - 1.9, r + 0.42], [0, 1, 0], [[0, r], [1.9, r]], { F, c: hot ? 'sf-hotcoil' : '', n: `finished coil, ${TT > 100 ? `about ${Math.round(TT / 10) * 10} °C` : 'cold'}`, extra: `<path d="${G.circleOf(F, 1.9 * scale, r * scale, P, 48)}" style="fill:${TT > 100 ? h.fill : '#eceff5'};stroke:${TT > 100 ? h.edge : '#5b6880'}" class="hotline"/>${b.line(lines, 'mid')}<path class="void" d="${eye}"/>${b.line(G.arcOf(F, 0.62 * scale, r * scale, P) + G.arcOf(F, 1.28 * scale, r * scale, P), 'mid')}` }); }
  // coil car: takes the finished coil off the mandrel and carries it to the front
  b.group('cartrack', [0, 3.4, 0], () => { b.many('sleeper', [-99, -99, 0], Array.from({ length: 8 }, (_, i) => [b.rect(-1.5, 0.35 + i * 0.86, 1.5, 0.75 + i * 0.86), 0, 0.12])); for (const x of [-1.24, 1.09]) b.box('rail', x, 0.2, 0.12, x + 0.15, 7, 0.3, { r: 0 }); }, { n: 'track of the coil car', bias: -40 });
  b.group('coilcar', [0, 5.4, 0.7], () => { b.box('car', -1.1, 4.4, 0.42, 1.1, 6.6, 0.85, { r: 0, bevel: 0.05 }); for (const x of [-1.22, 1.1]) for (const y of [4.8, 6]) b.turned('wheel', [x, y, 0.52], [1, 0, 0], [[0, 0.22], [0.12, 0.22]], {}); b.plateY('cradleL', [[-0.9, 0.85], [-0.2, 0.85], [-0.9, 1.45]], 4.7, 6.3, { tone: 'mid' }); b.plateY('cradleR', [[0.2, 0.85], [0.9, 0.85], [0.9, 1.45]], 4.7, 6.3, { tone: 'mid' }); }, { n: 'coil car, takes the coil off the mandrel' });
  b.man(-2.9, 2.6, 0); b.man(9.2, 3.2, 0);
  return Object.assign(b, { drive, args: { Z, CO, RMAX, WID, XR, HEADS } });
}
export function drive(m, s) {
  const { Z, CO, RMAX, WID, XR, HEADS } = m.args, u = s.u, t = s.run, g = m.g, P = (l) => m.poly(l, true), head = mix(XR, 2, soft(u, 0.04, 0.26)), wound = clamp((u - 0.24) / 0.64), done = u > 0.985 && !s.on, T = (x) => mix(870, 600, clamp((12.8 - x) / 7.2));
  let o = ''; const n = 12, th = 0.08; for (let i = 0; i < n; i++) { const a = XR + ((head - XR) * i) / n, b = XR + ((head - XR) * (i + 1)) / n, c = m.heat(T((a + b) / 2)); if (a - b < 0.01) break; o += `<path d="${P([[a, 0, Z + th], [b, 0, Z + th], [b, -WID, Z + th], [a, -WID, Z + th]])}" style="fill:${c.fill};stroke:${c.fill}" class="sf-join"/><path d="${P([[a, 0, Z + th], [b, 0, Z + th], [b, 0, Z], [a, 0, Z]])}" style="fill:${c.edge};stroke:${c.edge}" class="sf-join"/>`; }
  let mk = ''; if (wound < 1 || s.on) for (let x = XR - ((t * 4.2) % 1.1); x > head; x -= 1.1) mk += m.poly([[x, 0, Z + th], [x, -WID, Z + th]]);
  const r = Math.sqrt(mix(0.42 ** 2, RMAX ** 2, wound)), c = m.heat(610), lead = wound > 0 ? [[2, Z + 0.04], [1.55, Z - 0.05], [CO[0] + r * 0.86, CO[1] + r * 0.5]] : null;
  if (lead) o += `<path d="${P([...lead.map(([x, z]) => [x, 0, z]), ...[...lead].reverse().map(([x, z]) => [x, -WID, z])])}" style="fill:${c.fill};stroke:${c.edge}" class="hotline"/>`;
  m.html('strip', o + `<path d="${mk}" class="hotline" style="stroke:${m.heat(1050).core};stroke-width:1.5px"/>`);
  let w = '', f = ''; if (head < 12) for (const x of HEADS) { if (head > x) continue; for (const y of [-2.2, -1.7, -1.2, -0.7, -0.2]) w += m.poly([[x, y, 6.2], [x, y, Z + 0.12]]); f += m.poly([[x - 0.5, -0.1, Z + 0.14], [x + 0.5, -0.1, Z + 0.14]]); }
  m.html('water', `<path class="wet" d="${w}" style="stroke-dashoffset:${m.f(-t * 46)}"/><path class="wet" d="${f}"/>`);
  const k = m.s, F = { o: m.w([CO[0], 0, CO[1]]), a: [0, 1, 0], u: [1, 0, 0], v: [0, 0, 1] }, a = -t * (wound < 1 && wound > 0 ? 2.1 / r : 0), ring = (q) => m.disc(CO[0], CO[1], q);
  let e = ''; const turns = 2 + Math.floor((r - 0.42) / 0.15); for (let i = 1; i < turns; i++) e += ring(0.42 + ((r - 0.42) * i) / turns);
  m.html('coil', (wound > 0 ? `<g style="${m.hot(600)}">${g.turn(F, [[-WID * k, 0], [-WID * k, r * k], [0, r * k]], 0, Math.PI * 2, 30)}</g>` : '') + `<g transform="${m.xz(0)}">${wound > 0 ? `<path d="${ring(r)}" style="fill:${c.fill};stroke:${c.edge}" class="hotline"/><path d="${e}" class="hotline" style="stroke:${c.edge};fill:none"/>` : ''}<path class="steel" d="${ring(0.42)}"/><path class="iso-line" data-tone="hi" d="${[0, 1, 2, 3].map((i) => { const q = a + (i * Math.PI) / 2; return `M${m.f(CO[0] + Math.cos(q) * 0.1)} ${m.f(CO[1] + Math.sin(q) * 0.1)}L${m.f(CO[0] + Math.cos(q) * 0.4)} ${m.f(CO[1] + Math.sin(q) * 0.4)}`; }).join('')}"/></g>`);
}
