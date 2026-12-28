// Ladle on its car, and the ladle furnace: three electrodes keep the steel hot, argon comes up through a plug in the floor. Lid and ladle are cut at the front.
import { bench } from '../bench.mjs';
import { soft, mix, clamp } from '../model.mjs';
const UNDER = 11.08, OUT = [[0, 1.75], [4.3, 2.05]], BASE = 1.5; // UNDER: x of the ladle below the converter's tap hole
export function machine(P, at, scale, opt = {}) {
  const b = bench(P, at, scale, { id: 'ladle', ...opt }), { g, w, A } = b;
  b.group('track', [6, 0, 0], () => { b.many('sleeper', [-99, -99, 0], Array.from({ length: 18 }, (_, i) => [b.rect(-4.4 + i * 1.1, -1.7, -3.95 + i * 1.1, 1.7), 0, 0.14])); for (const y of [-1.25, 1.1]) b.box('r', -4.6, y, 0.14, 15.4, y + 0.16, 0.34, { r: 0 }); }, { bias: -60, n: 'track of the ladle car' });
  // furnace column with three arms, transformer house behind
  b.box('house', -3.6, -11.8, 0, 3.4, -7.4, 7.6, { r: 0, bevel: 0.12, n: 'transformer', inner: b.line([1.6, 3.1, 4.6, 6.1].map((z) => b.poly([[-3.6, -7.4, z], [3.4, -7.4, z], [3.4, -11.8, z]])).join(''), 'faint') });
  b.box('columnfoot', -1.5, -6, 0, 1.5, -3.4, 0.7, { r: 0, n: 'electrode mast' }); b.box('column', -0.8, -5.4, 0.7, 0.8, -4, 11.4, { r: 0, bevel: 0.1, n: 'electrode mast' });
  
  const rods = [[-0.85, 0.27], [0, 0.27], [0.85, 0.27]], sweep = [0, 1.2, 2.4, 3.4].map((z) => [0, 0, z]), lidS = [0, 1.1, 2.2].map((z) => [0, 0, z]);
  b.live('lid', [0, -1, 6.6], [b.half(0, 0, 6, 8.8, 2.15, 'lid'), A.box(w([-0.35, -4, 6.2]), w([0.35, -1.6, 8.8]))], { n: 'lid of the ladle furnace' });
  b.live('rods', [0, 0, 9], [A.box(w([-1.1, 0.03, 4.6]), w([1.1, 0.51, 15.1])), A.box(w([-1.05, -4, 10]), w([1.05, 0.03, 14.9]))], { n: 'graphite electrodes', bias: 3 });
  for (const [i, [x]] of rods.map((e, i) => [i, e])) b.pipe('busbar', [[x * 1.7, -7.4, 6.4], [x * 1.7, -6.5, 6.4], [x * 0.84, -6.5, 10.2], [x * 0.84, -5.4, 10.2]], 0.1, { n: 'cables', limp: true, bend: 0.5, free: [false, false], max: 8, tone: 'mid' });
  b.live('car', [5, 0, 2], Array.from({ length: 8 }, (_, i) => A.box(w([(UNDER * i) / 7 - 2.3, -2, 0.34]), w([(UNDER * i) / 7 + 2.3, 0.01, BASE + 4.3]))), { n: 'ladle, cut open: brick, liquid steel, argon plug', bias: 1 });
  b.man(-3.6, 3.2, 0);
  return Object.assign(b, { drive, args: { UNDER, OUT, BASE, rods } });
}
export function drive(m, s) {
  const { UNDER, OUT, BASE, rods } = m.args, u = s.u, g = m.g, x = UNDER * (1 - soft(u, 0.02, 0.24)), filled = s.all[4] >= 1 ? 1 : soft(s.all[4], 0.84, 0.945), t = s.run, down = soft(u, 0.24, 0.36) - soft(u, 0.86, 0.96), arc = soft(u, 0.36, 0.4) * (1 - soft(u, 0.83, 0.86));
  const q = (a, b, c) => m.S([a, b, c]), P = (l) => g.path(l.map((p) => q(...p)), true), bx = (x0, y0, z0, x1, y1, z1) => `<path class="iso-shade" data-shade="3" d="${P([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]])}"/><path class="iso-shade" data-shade="0" d="${P([[x1, y1, z0], [x1, y0, z0], [x1, y0, z1], [x1, y1, z1]])}"/><path class="iso-top" d="${P([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]])}"/><path class="iso-line" data-tone="mid" d="${P([[x0, y1, z0], [x1, y1, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [x0, y1, z1]])}${g.path([q(x0, y1, z1), q(x1, y1, z1), q(x1, y0, z1)])}${g.path([q(x1, y1, z0), q(x1, y1, z1)])}"/>`;
  const wheel = (a) => `<g transform="${m.xz(1.42)}"><path class="wh" d="${m.disc(a, 0.68, 0.34)}"/><path class="iso-line" data-tone="mid" d="M${m.f(a + Math.cos(-x / 0.34) * 0.34)} ${m.f(0.68 + Math.sin(-x / 0.34) * 0.34)}L${m.f(a - Math.cos(-x / 0.34) * 0.34)} ${m.f(0.68 - Math.sin(-x / 0.34) * 0.34)}"/></g>`;
  const T = 1650, h = m.heat(1650), v = m.vessel({ o: [x, BASE], outer: OUT, wall: 0.3, floor: 0.34, area: 11.4 * filled, T, slag: filled > 0.2 ? 0.2 : 0, n: 20, ring: [2.55, 2.95, 1.98, 2.3], over: (at2, lvl) => { let o = `<path class="brick" style="stroke:#1c2b48" d="${m.flat([[x - 1.05, BASE], [x - 0.55, BASE], [x - 0.65, BASE + 0.34], [x - 0.95, BASE + 0.34]])}"/>`; if (filled > 0.15 && (arc > 0 || u > 0.2)) for (let i = 0; i < 16; i++) { const k = (t * 0.42 + i / 16) % 1, z = BASE + 0.4 + k * (lvl - BASE - 0.45), r = 0.045 + k * 0.075; o += `<path d="${m.disc(x - 0.8 + Math.sin(i * 2.3 + k * 5) * (0.08 + k * 0.3), z, r)}" style="fill:#fffdf2;stroke:${h.edge}" class="hotline"/>`; } return o; } });
  let ar = ''; if (arc > 0.02) for (const [i, [rx, ry]] of rods.map((e, i) => [i, e])) { const z = v.lvl ?? 5, j = Math.sin(t * 31 + i * 2) * 0.09; ar += `<path d="${m.poly([[rx - 0.1, ry, z + 0.42], [rx + 0.1, ry, z + 0.42], [rx + 0.34 + j, ry, z - 0.02], [rx - 0.34 + j, ry, z - 0.02]], true)}" style="fill:#fffbe8;stroke:${h.edge};opacity:${arc.toFixed(2)}" class="hotline"/>`; }
  m.html('car', [-1.6, 1.6].map((d) => wheel(x + d)).join('') + bx(x - 2.3, -1.7, 0.72, x + 2.3, 1.3, 1.2) + bx(x - 2, -1.4, 1.2, x - 1.4, 0, 1.5) + bx(x + 1.4, -1.4, 1.2, x + 2, 0, 1.5) + v.svg + ar);
  // lid (back half) and electrodes come down together, then the electrodes a little further
  const z = 6 + 2.1 * (1 - down), k = m.s, F = { o: m.w([0, 0, z]), a: [0, 0, 1], u: [1, 0, 0], v: [0, 1, 0] };
  m.html('lid', bx(-0.35, -4, z + 0.25, 0.35, -1.6, z + 0.7) + g.turn(F, [[0, 0], [0, 2.15 * k], [0.45 * k, 2.15 * k], [0.7 * k, 1.1 * k], [0.7 * k, 0]], Math.PI, Math.PI * 2, 20) + `<g transform="${m.xz(0)}"><path class="cutface" d="${m.flat([[-2.15, z], [2.15, z], [2.15, z + 0.45], [1.1, z + 0.7], [-1.1, z + 0.7], [-2.15, z + 0.45]])}"/></g>`);
  const ze = mix(8.6, 5.55, down), top = ze + 6.4; let r = bx(-1.05, -4, top - 1.9, 1.05, -3.8, top - 0.2);
  for (const [rx, ry] of rods) { const F2 = { o: m.w([rx, ry, ze]), a: [0, 0, 1], u: [1, 0, 0], v: [0, 1, 0] }; r += bx(rx - 0.16, -3.9, top - 1.25, rx + 0.16, ry - 0.2, top - 0.85) + `<g class="coal">${g.turn(F2, [[0, 0], [0, 0.24 * k], [6.4 * k, 0.24 * k], [6.4 * k, 0]], 0, Math.PI * 2, 14)}</g>` + g.turn({ ...F2, o: m.w([rx, ry, top - 1.4]) }, [[0, 0.24 * k], [0, 0.38 * k], [0.7 * k, 0.38 * k], [0.7 * k, 0.24 * k]], 0, Math.PI * 2, 14); }
  m.html('rods', r);
}
