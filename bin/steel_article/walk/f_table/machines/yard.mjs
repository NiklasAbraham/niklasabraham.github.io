// Stockyard: layered piles, a bucket-wheel reclaimer on rails, the long belt. Metres; x along the yard, y towards the viewer.
import { bench } from '../bench.mjs';
const PILE = { x0: -33, x1: -17, y: -14, r: 11.5, h: 10.5 }, BENCH = 5, WHEEL = { at: [-7.5, -8.5, 5.6], r: 4.6 }, TOWER = [25, 3], TY = 3; // TY: middle of the track
export function machine(P, at, scale, opt = {}) {
  const far = opt.belt || 148, b = bench(P, at, scale, { id: 'yard', ...opt }), { g, w, S, A } = b;
  // a pile: ridge with round ends, optionally cut flat at height "to"
  const pile = (name, { x0, x1, y, r, h }, to, o) => {
    const q = to / h, ro = r, ri = r * (1 - q), N = 22, ring = (rad, z) => [...Array.from({ length: N + 1 }, (_, i) => { const t = -Math.PI / 2 + (Math.PI * i) / N; return [x1 + Math.cos(t) * rad, y + Math.sin(t) * rad, z]; }), ...Array.from({ length: N + 1 }, (_, i) => { const t = Math.PI / 2 + (Math.PI * i) / N; return [x0 + Math.cos(t) * rad, y + Math.sin(t) * rad, z]; })];
    const lo = ring(ro, 0), hi = ring(Math.max(ri, 0.3), to), faces = [hi]; lo.forEach((p, i) => { const j = (i + 1) % lo.length; faces.push([p, lo[j], hi[j], hi[i]]); });
    let layers = ''; for (const f of [0.22, 0.44, 0.66, 0.88]) { const rr = ro + (Math.max(ri, 0.3) - ro) * f; layers += b.poly(ring(rr, to * f).filter((_, i) => i >= 11 && i <= 34)); }
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, grains = [];
    for (let i = 0; i < o.grains; i++) { const f = rnd() * 0.94, rr = ro + (Math.max(ri, 0.3) - ro) * f, u = rnd(); const p = u < 0.72 ? [x0 + (x1 - x0) * (u / 0.72), y + rr, to * f] : [x1 + Math.cos(((u - 0.72) / 0.28) * 1.5) * rr, y + Math.sin(((u - 0.72) / 0.28) * 1.5) * rr, to * f]; grains.push(p); }
    b.mesh(name, faces, { ...o, shapes: Array.from({ length: 8 }, (_, i) => b.rec(A.extruded(ring(ro + (Math.max(ri, 0.3) - ro) * ((i + 0.5) / 8), 0).map((p) => w(p).slice(0, 2)), w([0, 0, (to * i) / 8])[2], (to / 8) * scale, { name: `yard.${name}` }), { owner: 'yard.heap' })[0]), inner: b.line(layers, 'faint'), extra: b.grains(grains.filter((_, i) => i % 3), 0.9) + b.grains(grains.filter((_, i) => !(i % 3)), 1.7) });
  };
  pile('coal', { x0: -30, x1: 24, y: -38, r: 8, h: 7.6 }, 7.6, { c: 'coal', grains: 260, n: 'coal pile' });
  b.group('piles', [-15, -12, 4], () => {
  pile('ore', PILE, PILE.h, { c: 'ore', grains: 300, n: 'ore pile, laid down in long layers' });
  pile('bench', { x0: -20, x1: -9.5, y: -14, r: 11.5, h: 10.5 }, BENCH, { c: 'ore', grains: 110, n: 'ore pile, dug off across the layers' });
  }, { sort: false, n: 'ore pile, dug off across the layers' });
  // track and yard belt
  b.group('track', [0, TY, 0], () => {
    b.many('sleeper', [-99, -99, 0], Array.from({ length: 38 }, (_, i) => [b.rect(-41 + i * 2.2, TY - 5.4, -40.1 + i * 2.2, TY + 5.4), 0, 0.25]));
    for (const y of [TY - 4.4, TY + 4]) b.box('rail', -42, y, 0.25, 42, y + 0.4, 0.75, { r: 0 });
    for (const y of [TY - 4.2, TY + 4.2]) for (const x of [-42, 41.4]) b.box('stop', x, y - 0.5, 0.75, x + 0.6, y + 0.5, 1.9, { r: 0 });
  }, { sort: true, bias: -60, n: 'rails of the reclaimer' });
  // superstructure
  const [tx, ty] = TOWER, dir = g.unit([WHEEL.at[0] - tx, WHEEL.at[1] - ty, 0]), along = (d, z) => [tx + dir[0] * d, ty + dir[1] * d, z], reach = Math.hypot(WHEEL.at[0] - tx, WHEEL.at[1] - ty);
  for (const x of [tx - 5, tx + 5]) for (const y of [TY - 4.2, TY + 4.2]) b.group('bogie', [x, y, 1.4], () => { b.box('bogie', x - 1.7, y - 0.5, 1.3, x + 1.7, y + 0.5, 2.3, {}); for (const d of [-1.05, 1.05]) b.turned('wheel', [x + d, y + 0.5, 1.4], [0, 1, 0], [[0, 0.65], [0.3, 0.65]], { bias: 1, extra: (F) => b.dots([[x + d, y + 0.82, 1.4]], 0.6, 'hi') }); }, { n: 'bogies on rails' });
  for (const [x, y] of [[tx - 5, TY - 4.2], [tx + 5, TY - 4.2], [tx - 5, TY + 4.2], [tx + 5, TY + 4.2]]) b.bar('leg', [x, y, 2.3], [tx + (x - tx) * 0.5, ty + (y - ty) * 0.55, 6.6], 0.9, 0.9, { n: 'portal' });
  b.cyl('ring', tx, ty, 6.6, 7.5, 3.9, { n: 'slewing ring', seams: [[0.45, 3.9]] }); b.cyl('deck', tx, ty, 7.5, 7.8, 4.6, { n: 'slewing ring' });
  b.railing('rail', [[tx + 4.4, ty - 1.2], [tx + 3.4, ty + 3], [tx - 1.2, ty + 4.4]], 7.8, { step: 1.4 });
  b.box('house', tx - 1.7, ty - 1.7, 7.8, tx + 1.7, ty + 1.7, 9.2, { bevel: 0.1, n: 'drives', extra: b.line(b.seg([[tx - 1.7, ty + 1.7, 8.5], [tx + 1.7, ty + 1.7, 8.5]]), 'faint') });
  // boom: two girders with a lattice, the belt between them
  const side = [-dir[1], dir[0], 0], off = (p, d) => g.add(p, g.mul(side, d)), a0 = along(-13, 10.9), a1 = along(reach - 3.6, 8.2), lerp = (u) => g.add(a0, g.mul(g.sub(a1, a0), u));
  const girder = (d) => { let z = ''; for (let i = 0; i < 16; i++) z += b.poly([g.add(off(lerp(i / 16), d), [0, 0, i % 2 ? 0.75 : -0.75]), g.add(off(lerp((i + 1) / 16), d), [0, 0, i % 2 ? -0.75 : 0.75])]); return z; };
  b.group('boom', lerp(0.6), () => { b.bar('boom', a0, a1, 2.6, 1.5, { r: 0, owner: 'yard.boomarm', extra: b.line(girder(-1.3), 'lo') }); }, { n: 'boom with its own belt', bias: 1 });
  b.live('boomBelt', g.add(lerp(0.65), [0, 0, 0.9]), [A.tube([w(g.add(lerp(0.35), [0, 0, 0.85])), w(g.add(lerp(1), [0, 0, 0.85]))], 0.5 * scale)], { bias: 2, n: 'boom with its own belt' });
  b.box('weight', ...(() => { const p = along(-14.6, 0); return [p[0] - 2, p[1] - 2, 9.6, p[0] + 2, p[1] + 2, 12.6]; })(), { owner: 'yard.boomarm', n: 'counterweight', bevel: 0.1 });
  const top = [tx, ty, 19.5]; for (const d of [-1.5, 1.5]) b.bar('mast', off([tx, ty, 10.8], d), off(top, d * 0.25), 0.5, 0.5, { n: 'mast' }); b.box('head', tx - 0.7, ty - 0.7, 19.2, tx + 0.7, ty + 0.7, 20, { owner: 'yard.head', n: 'mast' });
  for (const [u, z] of [[0.97, 0.75], [0.72, 0.75], [0.02, 0.8]]) b.rod('stay', [tx, ty, 19.6], g.add(lerp(u), [0, 0, z]), 0.13, { owner: 'yard.head', n: 'stays', tone: 'hi' });
  { const c = off(along(8, 6.4), -2.4); b.box('cab', c[0] - 1.1, c[1] - 1.1, 7.2, c[0] + 1.1, c[1] + 1.1, 9.4, { n: 'driver’s cab', extra: b.line(b.poly([[c[0] - 0.8, c[1] + 1.1, 8.1], [c[0] + 0.8, c[1] + 1.1, 8.1], [c[0] + 0.8, c[1] + 1.1, 9.1], [c[0] - 0.8, c[1] + 1.1, 9.1]], true), 'mid') }); }
  // wheel: turns in its own plane, buckets are rebuilt
  const c = WHEEL.at, W0 = [c[0], c[1], c[2]]; b.live('wheel', g.add(W0, g.mul(side, -1)), [A.disc(b.G.frameAlong(w(W0), side), -1.1 * scale, 1.1 * scale, WHEEL.r * scale)], { owner: 'yard.boomarm', n: 'bucket wheel', bias: 3 });
  b.man(tx + 9, 12, 0); b.man(-1, 13.5, 0);
  // belt that carries ore, coal and coke past the ovens to the furnace, on short legs
  b.group('belt', [20, 16.4, 1], () => { const legs = []; for (let x = -40; x <= far - 2; x += 5.3) for (const y of [15.6, 17]) legs.push([b.rect(x, y, x + 0.3, y + 0.3), 0, 1.2]); b.many('leg', [-99, -99, 0], legs); b.box('frame', -42, 15.4, 1.2, far, 17.6, 1.75, { r: 0 }); }, { n: 'belt to the furnace', bias: -30 });
  b.live('belt', [66, 16.5, 1.9], [A.box(w([-41, 15.7, 1.75]), w([far, 17.3, 2]))], { n: 'belt to the furnace', bias: -29 });
  return Object.assign(b, { drive, args: { far, c, dir, side, r: WHEEL.r, a0, a1 } });
}
export function drive(m, s) {
  const { g, args: { far, c, dir, side, r, a0, a1 } } = m, turn = s.run * 0.55, w = 0.9, F = (d) => (rad, t) => m.S(g.add(g.add(c, g.mul(side, d)), g.add(g.mul(dir, Math.cos(t) * rad), [0, 0, Math.sin(t) * rad])));
  const near = g.dot(side, g.V) > 0 ? 1 : -1, back = F(-near * w), front = F(near * w), ring = (f, rad, n = 40) => g.path(Array.from({ length: n }, (_, i) => f(rad, (i / n) * Math.PI * 2)), true);
  let out = `<path class="iso-shade" data-shade="0" d="${ring(back, r * 0.82)}"/><path class="iso-line" data-tone="mid" d="${ring(back, r * 0.82)}"/>`;
  const N = 9, list = Array.from({ length: N }, (_, i) => turn + (i / N) * Math.PI * 2).map((t) => ({ t, z: Math.sin(t) })).sort((p, q) => q.z - p.z);
  for (const { t } of list) { const q = [[r * 0.8, t - 0.2], [r * 1.06, t - 0.24], [r * 1.1, t + 0.02], [r * 0.8, t + 0.16]], a = q.map((p) => back(...p)), b = q.map((p) => front(...p)); out += `<path class="iso-fill" d="${g.path(a, true)}"/>`; for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; out += `<path class="iso-shade" data-shade="${i === 1 ? 3 : 1}" d="${g.path([a[i], a[j], b[j], b[i]], true)}"/><path class="iso-line" data-tone="mid" d="${g.path([a[i], a[j], b[j], b[i]], true)}"/>`; } out += `<path class="iso-shade" data-shade="2" d="${g.path(b, true)}"/><path class="iso-line" data-tone="hi" d="${g.path(b, true)}"/>`; }
  out += `<path class="iso-shade" data-shade="3" d="${ring(front, r * 0.82)}"/><path class="iso-line" data-tone="hi" d="${ring(front, r * 0.82)}${ring(front, r * 0.7)}${ring(front, r * 0.2, 16)}"/>`;
  let sp = ''; for (let i = 0; i < N; i++) { const t = turn + (i / N) * Math.PI * 2; sp += g.path([front(r * 0.2, t), front(r * 0.7, t)]); } out += `<path class="iso-line" data-tone="mid" d="${sp}"/>`;
  m.html('wheel', out);
  let lp = ''; for (let i = 0; i < 90; i++) { const u = (i / 90 + s.run * 0.011) % 1, p = m.S([26 + u * (far - 28), 16.1 + ((i * 0.618) % 1) * 0.8, 1.95]); lp += `M${p[0].toFixed(1)} ${p[1].toFixed(1)}h.01`; } m.html('belt', `<path class="sf-grain" data-tone="hi" style="stroke-width:1.7" d="${lp}"/>`);
  // lumps on the boom belt, riding back to the tower
  const at = (u) => g.add(a0, g.add(g.mul(g.sub(a1, a0), u), [0, 0, 0.78])), n = 12; let dots = ''; for (let i = 0; i < n; i++) { const u = 1 - ((i / n + s.run * 0.05) % 1), p = m.S(at(0.36 + u * 0.62)); dots += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="1.5"/>`; }
  m.html('boomBelt', m.g.line(m.poly([at(0.36), at(0.98)]), 'mid') + `<g class="lumps">${dots}</g>`);
}
