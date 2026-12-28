// Oxygen converter, cut along its axis: it tilts to one side to be filled, stands up for the blow, tips to the other side, and the steel leaves through a hole in its shoulder. The front bearing is left out.
import { bench } from '../bench.mjs';
import { soft, span, mix, clamp } from '../model.mjs';
const Z = 11, OUTER = [[-4.7, 2.4], [-4.2, 3.4], [-3.2, 3.95], [1.7, 3.95], [4.7, 1.95]], RING = [-0.6, 0.6, 3.98, 4.75], CX = 7.3, CZ = 17.4, LAD = [[-1.9, 1.45], [1.9, 1.75]];
export function machine(P, at, scale, opt = {}) {
  const b = bench(P, at, scale, { id: 'converter', ...opt }), { g, w, A } = b;
  // behind the vessel: bearing block, drive, working platform
  b.box('block', -2.4, -11.4, 0, 2.2, -5.4, 12.6, { r: 0, bevel: 0.12, n: 'back bearing and tilting drive' });
  b.box('drive', 2.2, -8.2, 9.2, 5, -5.8, 12.2, { r: 0, bevel: 0.1, n: 'back bearing and tilting drive', extra: b.dots([[2.8, -5.8, 9.7], [4.5, -5.8, 9.7], [2.8, -5.8, 11.7], [4.5, -5.8, 11.7]], 0.7, 'hi') });
  for (const [x0, x1] of [[-7.6, -2.4], [5.2, 12.6]]) { b.box('floor', x0, -11.6, 8.2, x1, -5.4, 8.8, { r: 0, n: 'working platform' }); b.railing('rail', x0 < 0 ? [[x0, -5.6], [x1, -5.6]] : [[x0, -5.6], [x1, -5.6], [x1, -11.4]], 8.8, { step: 1.5 }); for (const x of [x0 + 0.5, x1 - 0.5]) for (const y of [-11, -6]) b.box('col', x - 0.3, y - 0.3, 0, x + 0.3, y + 0.3, 8.2, { r: 0, tone: 'lo', n: 'working platform' }); }
  b.man(6.4, -7.4, 8.8); b.man(-5.4, -7.6, 8.8); b.man(10.8, -8.4, 8.8); b.man(4.5, 4.6, 0); b.man(-7, 4.8, 0);
  // hood and waste-gas duct into the cooler behind
  const cone = [[0, 3], [2.6, 2.6], [3.6, 2.6]], F = { o: w([0, 0, 16.4]), a: [0, 0, 1], u: [1, 0, 0], v: [0, 1, 0] };
  b.pipe('duct', [[0, -1.55, 20], [0, -1.55, 23.2], [0, -6.2, 23.2]], 1, { n: 'gas duct, the gas is burnt or collected', bend: 2, max: 12 });
  b.box('cooler', -2.4, -11.4, 12.6, 2.2, -6.2, 26.4, { r: 0, bevel: 0.1, n: 'gas cooler', inner: b.line([15.4, 18.2, 21, 25.4].map((z) => b.poly([[-2.4, -6.2, z], [2.2, -6.2, z], [2.2, -11.4, z]])).join('') + [-1.2, 0, 1.1].map((x) => b.poly([[x, -6.2, 12.6], [x, -6.2, 21]])).join(''), 'faint') });
  const hs = `<g transform="${b.planXZ(0)}">${[1, -1].map((e) => `<path class="cutface" d="M${e * 3} 16.4L${e * 2.6} 19L${e * 2.6} 20L${e * 2.25} 20L${e * 2.25} 19L${e * 2.62} 16.4Z"/>`).join('')}</g>`;
  b.emit('hood', [0, -1, 18], g.turn(F, cone.map(([z, r]) => [z * scale, r * scale]), Math.PI, 2 * Math.PI, 20) + hs, [b.half(0, 0, 16.4, 19, 2.8, 'hood'), b.half(0, 0, 19, 20, 2.6, 'hood')].map((x) => b.rec(x, { owner: 'converter.hood' })[0]), { n: 'hood, catches the gas' });
  // lance with its guide
  b.box('guide', 2.5, -5.8, 0, 3.3, -5, 32.4, { r: 0, n: 'guide of the lance' });
  b.live('lance', [0.4, 0, 22], [A.box(w([-0.25, 0.01, 9.6]), w([0.25, 0.1, 34]), {}), A.box(w([-0.35, -5, 24.8]), w([3.5, -4, 33]))], { n: 'oxygen lance, cooled with water', bias: 5 });
  // vessel (rebuilt while it tilts), with everything that glows in it
  b.live('vessel', [0, -0.5, Z], [A.disc(b.G.frameOf(w([0, 0, Z]), [0, 1, 0], [1, 0, 0], [0, 0, 1]), -4 * scale, 0, 4.75 * scale)], { n: 'converter, cut open: steel shell, brick lining, melt', bias: 2 });
  b.live('fire', [0, 0.2, 14], [A.box(w([-3, 0, 14]), w([3, 0.05, 18]))], { n: 'burning gas', bias: 6 });
  // charging crane: runway behind, girder towards the viewer, its front runway left out
  for (const x of [4.4, 15.2]) b.box('crane', x - 0.45, -11.7, 8.8 * (x < 5 ? 1 : 0), x + 0.45, -10.8, 24.2, { r: 0, tone: 'mid', n: 'crane runway' });
  b.box('runway', 3.6, -11.8, 24.2, 16.4, -10.7, 25.3, { r: 0, n: 'crane runway' });
  b.live('crane', [CX + 2, -4, 26], Array.from({ length: 5 }, (_, i) => A.box(w([CX - 0.9 + i * 1.7, -12, 25.3]), w([CX + 0.9 + i * 1.7, 1.6, 27]))), { n: 'charging crane' });
  b.live('charge', [CX + 2, 0, CZ], [0, 2.2, 4.4, 6.8].flatMap((dx) => [A.box(w([CX - 2.6 + dx, -2.2, CZ - 3 - dx * 0.6]), w([CX + 2.4 + dx, 0.1, 25.3]))]), { n: 'charging ladle with liquid iron', bias: 4 });
  return Object.assign(b, { drive, args: { Z, OUTER, RING, CX, CZ, LAD } });
}
export function drive(m, s) {
  const { Z, OUTER, RING, CX, CZ, LAD } = m.args, u = s.at < 0 || s.at === undefined ? 0.6 : s.u, g = m.g;
  const th = (38 * (soft(u, 0.02, 0.1) - soft(u, 0.28, 0.35)) - 90 * (soft(u, 0.75, 0.83) - soft(u, 0.945, 0.995))) * (Math.PI / 180);
  const fill = soft(u, 0.12, 0.28), tap = soft(u, 0.835, 0.945), blow = soft(u, 0.42, 0.46) * (1 - soft(u, 0.7, 0.73)), low = soft(u, 0.34, 0.42) - soft(u, 0.71, 0.76), T = mix(1300, 1690, soft(u, 0.42, 0.72)), area = 7.4 * fill * (1 - tap * 0.97), A = Math.PI / 180;
  const tip = mix(17.6, 10.35, low), t = s.run;
  const v = m.vessel({ o: [0, Z], th, outer: OUTER, wall: 0.78, area, T: Math.max(T, 1300), slag: tap < 0.9 ? 0.28 : 0, n: 22, ring: RING, hole: [2.75, 0.16, 3.42, 2.5, tap > 0.01 && tap < 0.985 ? m.heat(1650).fill : '#8d97a9'], over: (at2, lvl) => { let o = '';
    if (low > 0.15 && tip < 15.5) o += `<path class="steel" d="${m.flat([[-0.2, tip], [0.2, tip], [0.2, 15.9], [-0.2, 15.9]])}"/>`;
    if (blow > 0.02 && lvl) { const h = m.heat(1650), y = lvl, w = 0.75 + 0.08 * Math.sin(t * 23); o += `<path d="${m.flat([[-0.12, tip], [0.12, tip], [w, y], [0, y - 0.55 * blow], [-w, y]])}" style="fill:${h.core};stroke:${h.edge};opacity:${blow.toFixed(2)}" class="hotline"/>`; let sp = ''; for (let i = 0; i < 34; i++) { const q = (t * (0.9 + (i % 5) * 0.13) + i * 0.171) % 1, a = (((i * 0.618) % 1) - 0.5) * 2.3, r = q * (2 + (i % 4) * 0.8), x = Math.sin(a) * r, z = y + 0.1 + Math.cos(a) * r * 1.35 - q * q * 1.6; if (z < y || Math.abs(x) > 2.9 - Math.max(0, z - 12.6) * 0.62) continue; sp += `M${m.f(x)} ${m.f(z)}l${m.f(Math.sin(a) * 0.24)} ${m.f(Math.cos(a) * 0.26 - q * 0.2)}`; } o += `<path d="${sp}" class="hotline" style="stroke:${h.edge};stroke-width:1.1px;fill:none;opacity:${blow.toFixed(2)}"/>`; }
    if (tap > 0.005 && tap < 0.985) { const h = m.heat(1660), [hx, hz] = at2([2.75, -3.42]), j = 0.03 * Math.sin(t * 19); o += `<path d="${m.flat([[hx - 0.14, hz + 0.1], [hx + 0.14, hz + 0.1], [hx + 0.17 + j, 5.4], [hx - 0.17 + j, 5.4]])}" style="fill:${h.fill};stroke:${h.edge}" class="hotline"/>`; }
    return o; } });
  m.html('vessel', v.svg);
  // flame between mouth and hood, sparks that escape
  let fr = ''; if (blow > 0.01) { const h = m.heat(1500), h2 = m.heat(1650), z0 = 15.75, z1 = 17.6, w = (z, q) => (1.5 - (z - z0) * 0.12) * q + 0.1 * Math.sin(t * 15 + z * 3), side = (q) => [0, 0.33, 0.66, 1].map((p) => [w(mix(z0, z1, p), q), mix(z0, z1, p)]), sh = (q) => m.flat([...side(q), ...side(q).reverse().map(([x, z]) => [-x + 0.08 * Math.sin(t * 13 + z * 5), z])]); fr = `<g transform="${m.xz(0.02)}" style="opacity:${blow.toFixed(2)}"><path d="${sh(1)}" style="fill:${h.fill};stroke:${h.edge}" class="hotline"/><path d="${sh(0.55)}" style="fill:${h2.core}"/>`; let sp = ''; for (let i = 0; i < 26; i++) { const q = (t * (0.7 + (i % 4) * 0.12) + i * 0.231) % 1, e = i % 2 ? 1 : -1, vx = 2.2 + ((i * 0.618) % 1) * 3.6, vz = 1.6 + ((i * 0.381) % 1) * 2.6, x = e * (1.6 + vx * q), z = 15.7 + vz * q - 5 * q * q, dx = e * vx * 0.07, dz = (vz - 10 * q) * 0.07; sp += `M${m.f(x)} ${m.f(z)}l${m.f(dx)} ${m.f(dz)}`; } fr += `<path d="${sp}" class="hotline" style="stroke:${h.edge};stroke-width:1.2px;fill:none"/></g>`; } m.html('fire', fr);
  // lance above the hood, carriage on the guide
  const top = tip + 16.4, zc = top - 1.6, q = (x, y, z) => m.S([x, y, z]), P = (l) => g.path(l.map((p) => q(...p)), true), bx = (x0, y0, z0, x1, y1, z1) => `<path class="iso-shade" data-shade="3" d="${P([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]])}"/><path class="iso-shade" data-shade="0" d="${P([[x1, y1, z0], [x1, y0, z0], [x1, y0, z1], [x1, y1, z1]])}"/><path class="iso-top" d="${P([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]])}"/><path class="iso-line" data-tone="mid" d="${P([[x0, y1, z0], [x1, y1, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [x0, y1, z1]])}${g.path([q(x0, y1, z1), q(x1, y1, z1), q(x1, y0, z1)])}${g.path([q(x1, y1, z0), q(x1, y1, z1)])}"/>`;
  m.html('lance', bx(2.3, -5, zc - 0.7, 3.5, -4.5, zc + 0.7) + bx(-0.35, -4.5, zc - 0.25, 3.3, -4, zc + 0.25) + bx(-0.35, -4, zc - 0.25, 0.35, 0.05, zc + 0.25) + `<g transform="${m.xz(0.03)}"><path class="steel" d="${m.flat([[-0.2, Math.max(tip, 15.9)], [0.2, Math.max(tip, 15.9)], [0.2, top], [-0.2, top]])}"/><path class="iso-line" data-tone="lo" d="M-0.05 ${m.f(Math.max(tip, 15.9))}L-0.05 ${m.f(top)}"/><path class="steel" d="${m.flat([[-0.32, top], [0.32, top], [0.32, top + 0.7], [-0.32, top + 0.7]])}"/></g>`);
  // charging ladle: comes from the wagon's side, tilts, pours, goes back
  const near = soft(u, 0, 0.1) - soft(u, 0.29, 0.4), dx = (1 - near) * 6.6, dz = -(1 - near) * 4, tl = -(74 * soft(u, 0.1, 0.27) - 74 * soft(u, 0.27, 0.32)) * A, has = u < 0.29 ? 1 - fill : 0, cx = CX + dx, cz = CZ + dz;
  const l = m.vessel({ o: [cx, cz], th: tl, outer: LAD, wall: 0.26, area: 7.4 * has, T: 1330, n: 18, ring: [0.5, 0.95, 1.7, 1.95] }), h = m.heat(1330); let st = '';
  if (fill > 0.01 && fill < 0.985) { const lip = l.at2([1.9, -1.75]); st = `<g transform="${m.xz(0.02)}"><path d="M${m.f(lip[0])} ${m.f(lip[1])}Q${m.f(lip[0] - 1.1)} ${m.f(lip[1] - 0.1)} ${m.f(lip[0] - 1.5)} ${m.f(lip[1] - 3.2)}L${m.f(lip[0] - 1.9)} ${m.f(lip[1] - 3.2)}Q${m.f(lip[0] - 1.5)} ${m.f(lip[1] + 0.35)} ${m.f(lip[0])} ${m.f(lip[1] + 0.3)}Z" style="fill:${h.fill};stroke:${h.edge}" class="hotline"/></g>`; }
  const hook = `<g transform="${m.xz(-2.1)}"><path class="steel" d="${m.flat([[cx - 0.18, cz - 0.35], [cx + 0.18, cz - 0.35], [cx + 0.18, cz + 3.2], [cx - 0.18, cz + 3.2]])}"/></g>`, beam = bx(cx - 0.3, -2.3, cz + 3.2, cx + 0.3, 0.1, cz + 3.9), rope = `<path class="iso-line" data-tone="mid" d="${[-1.9, -1.5, -0.7, -0.3].map((y) => m.poly([[cx, y, cz + 3.9], [cx, y, 25.4]])).join('')}"/>`, fore = `<g transform="${m.xz(0.1)}"><path class="steel" d="${m.flat([[cx - 0.18, cz - 0.35], [cx + 0.18, cz - 0.35], [cx + 0.18, cz + 3.2], [cx - 0.18, cz + 3.2]])}"/><path class="steel" d="${m.disc(cx, cz, 0.34)}"/></g>`;
  m.html('charge', hook + rope + l.svg + st + fore + beam);
  m.html('crane', bx(cx - 0.75, -12, 25.4, cx + 0.75, 1.4, 26.6) + bx(cx - 0.9, -2.4, 26.6, cx + 0.9, 0.4, 27.3));
}
