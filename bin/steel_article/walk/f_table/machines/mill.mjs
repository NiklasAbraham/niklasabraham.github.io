// Hot strip mill, cut along the front edge of the strip: reheating furnace, water jets, one roughing stand, five finishing stands. The front housings are left out, so the rolls are seen from their ends.
import { bench } from '../bench.mjs';
import { soft, span, mix, clamp, THICK, SPEED } from '../model.mjs';
const Z = 3.1, ROUGH = 7, FIN = [2.3, -2.1, -6.5, -10.9, -15.3], RW = 0.46, RB = 0.92, WID = 2.6;
const th = (mm) => 0.85 * Math.sqrt(mm / 230); // drawn thickness in metres: thin strip is drawn much too thick
export function machine(P, at, scale, opt = {}) {
  const b = bench(P, at, scale, { id: 'mill', ...opt }), { A, w } = b, gap = [th(35), ...THICK.slice(1).map(th)];
  const face = (d) => `<g transform="${b.planXZ(0)}"><path class="cutface" d="${d}"/></g>`, q4 = (x0, z0, x1, z1) => `M${x0} ${z0}L${x1} ${z0}L${x1} ${z1}L${x0} ${z1}Z`;
  // reheating furnace, front wall left out
  const n = 'furnace that heats the slabs again, cut open';
  b.box('ovenback', 10.4, -5, 0, 16.8, -4.5, 5.2, { r: 0, n }); b.box('ovenfloor', 10.4, -4.5, 0, 16.8, 0, 1.5, { r: 0, n, extra: face(q4(10.4, 0, 16.8, 1.5)) + `<g class="brick">${b.line([0.5, 1].map((z) => b.poly([[10.4, 0.01, z], [16.8, 0.01, z]])).join('') + Array.from({ length: 12 }, (_, i) => b.poly([[10.9 + i * 0.5, 0.01, i % 2 ? 1 : 0.5], [10.9 + i * 0.5, 0.01, i % 2 ? 1.5 : 1]])).join(''), 'faint')}</g>` });
  for (const x of [11.5, 13.6, 15.7]) for (const y of [-3.4, -0.9]) b.box('beam', x - 0.18, y - 0.18, 1.5, x + 0.18, y + 0.18, 2.66, { r: 0, tone: 'lo', n: 'beams that walk the slabs forward' });
  b.live('slabs', [14, -2, 3.1], [A.box(w([10.9, -3.6, 2.66]), w([16.2, -0.1, 3.6]))], { n: 'slabs at 1,250 °C' });
  b.box('ovenside', 16.8, -5, 0, 17.3, 0, 6.4, { r: 0, n, extra: face(q4(16.8, 0, 17.3, 6.4)) });
  b.box('ovenroof', 10.4, -5, 5.2, 16.8, 0, 6.4, { r: 0, n, extra: face(q4(10.4, 5.2, 16.8, 6.4)) + `<g class="brick">${b.line([5.6, 6].map((z) => b.poly([[10.4, 0.01, z], [16.8, 0.01, z]])).join('') + Array.from({ length: 12 }, (_, i) => b.poly([[10.9 + i * 0.5, 0.01, i % 2 ? 6 : 5.6], [10.9 + i * 0.5, 0.01, i % 2 ? 6.4 : 6]])).join(''), 'faint')}</g>`, bias: 2 });
  for (const x of [11.8, 13.6, 15.4]) b.cyl('burner', x, -2.2, 6.4, 7.2, 0.34, { n: 'burners' });
  b.rod('gas', [10.8, -2.2, 7.4], [16.6, -2.2, 7.4], 0.2, { n: 'gas pipe to the burners' });
  // descaler: water at high pressure
  b.box('portal', 9.1, -3.6, 0, 9.5, -3.1, 5.2, { r: 0, tone: 'lo', n: 'water jets, blast the scale off' }); b.rod('jets', [9.3, -3.1, 4.6], [9.3, 0.1, 4.6], 0.17, { n: 'water jets, blast the scale off' }); b.live('water', [9.3, -1, 3.8], [A.box(w([9.1, -2.6, 3.4]), w([9.5, 0, 4.4]))], { n: 'water jets, blast the scale off', bias: 2 });
  // stands: back housing, lower rolls, upper rolls
  const stand = (x, f, half, i) => { const rw = RW * f, rb = RB * f, hx = 1.42 * f, y0 = -4.4, y1 = -3.4, lo = Z - half, hi = Z + half, zl = lo - 2 * rw - rb, zu = hi + 2 * rw + rb, top = zu + rb + 0.35, name = i < 0 ? 'roughing stand' : `finishing stand ${i + 1}`;
    b.group('housing', [x, -3.9, Z], () => { b.box('sole', x - hx - 0.2, y0, 0, x + hx + 0.2, y1, 0.5, { r: 0 }); for (const e of [-1, 1]) b.box('post', x + (e < 0 ? -hx : hx - 0.55), y0, 0.5, x + (e < 0 ? -hx + 0.55 : hx), y1, top, { r: 0 }); b.box('yoke', x - hx, y0, top, x + hx, y1, top + 0.95, { r: 0, bevel: 0.08, extra: b.dots([-0.8, 0.8].map((d) => [x + d * f, y1, top + 0.48]), 0.6) }); b.cyl('screw', x, (y0 + y1) / 2, top + 0.95, top + 1.75, 0.36, { seams: [[0.4, 0.36]] }); }, { n: `${name}: housing` });
    const roll = (z, r, nm) => b.turned(nm, [x, -3.3, z], [0, 1, 0], [[0, r * 0.55], [0.35, r * 0.55], [0.35, r], [2.95, r], [2.95, r * 0.6], [3.3, r * 0.6]], { extra: '' });
    b.box('bed', x - hx, -3.35, 0, x + hx, -0.3, Math.max(0.03, zl - rb), { r: 0, tone: 'lo', n: `${name}: foundation` });
    b.group('lower', [x, -1.6, zl], () => { roll(zl, rb, 'backup'); roll(lo - rw, rw, 'work'); }, { n: `${name}: thick backup roll, thin working roll` });
    b.group('upper', [x, -1.6, zu], () => { roll(hi + rw, rw, 'work'); roll(zu, rb, 'backup'); }, { n: `${name}: thick backup roll, thin working roll` });
    return { x, rw, rb, half, zl, zu, w1: lo - rw, w2: hi + rw, i }; };
  const list = [stand(ROUGH, 1.04, th(35) / 2, -1), ...FIN.map((x, i) => stand(x, 1, th(THICK[i + 1]) / 2, i))];
  // table rollers between the stands
  for (const x of [10, 8.9, 5.1, 4.2]) b.group('tablerolls', [x, -1.4, Z - 0.5], () => b.turned('r', [x, -2.9, Z - 0.42], [0, 1, 0], [[0, 0.2], [2.9, 0.2]], {}), { n: 'roller table' });
  for (const x of [4.65, 9.9]) b.box('tablefoot', x - 0.5, -2.6, 0, x + 0.5, -0.4, Z - 0.75, { r: 0, tone: 'lo', n: 'roller table' });
  b.live('strip', [-2, -1.3, Z], [A.box(w([-17.9, -WID, Z - 0.12]), w([10.4, 0, Z + 0.12]))], { n: 'the strip, thinner and faster behind every stand' });
  b.live('front', [-2, 0.05, Z], [A.box(w([-17.9, 0.02, 0.7]), w([10.4, 0.04, 6]))], { n: 'the strip, thinner and faster behind every stand', bias: 8 });
  // spare rolls wait in front, a mill changes them every few hours
  for (const x of [-3.6, 4.2]) b.group('spare', [x, 4.4, 0.6], () => { for (const d of [-1.05, 1.05]) b.box('cradle', x + d - 0.14, 3.4, 0, x + d + 0.14, 5.4, 0.42, { r: 0, tone: 'lo' }); for (const y of [3.85, 4.9]) b.turned('roll', [x - 1.75, y, 0.86], [1, 0, 0], [[0, 0.24], [0.4, 0.24], [0.4, 0.45], [3.1, 0.45], [3.1, 0.24], [3.5, 0.24]], {}); }, { n: 'spare working rolls' });
  // control cabin on legs, looking along the strip
  for (const [x, y] of [[-13.6, 3.6], [-10.4, 3.6], [-13.6, 5.8], [-10.4, 5.8]]) b.box('cabinleg', x - 0.13, y - 0.13, 0, x + 0.13, y + 0.13, 2.2, { r: 0, tone: 'lo', n: 'control cabin' });
  const pane = (f) => b.k.lineSvg(f, { tone: 'mid' }); b.box('cabin', -13.9, 3.3, 2.2, -10.1, 6.1, 4.6, { r: 0, bevel: 0.06, n: 'control cabin', extra: `<path class="void" style="fill:#c9d1de" d="${b.poly([[-13.6, 6.1, 3.2], [-10.4, 6.1, 3.2], [-10.4, 6.1, 4.2], [-13.6, 6.1, 4.2]], true)}${b.poly([[-10.1, 5.8, 3.2], [-10.1, 3.6, 3.2], [-10.1, 3.6, 4.2], [-10.1, 5.8, 4.2]], true)}"/>` + pane(b.poly([[-13.6, 6.1, 3.2], [-10.4, 6.1, 3.2], [-10.4, 6.1, 4.2], [-13.6, 6.1, 4.2]], true) + b.poly([[-10.1, 5.8, 3.2], [-10.1, 3.6, 3.2], [-10.1, 3.6, 4.2], [-10.1, 5.8, 4.2]], true) + b.seg(...[-12.8, -12, -11.2].map((x) => [[x, 6.1, 3.2], [x, 6.1, 4.2]]), ...[4.35, 5.1].map((y) => [[-10.1, y, 3.2], [-10.1, y, 4.2]]))) });
  b.box('cabinroof', -14.1, 3.1, 4.6, -9.9, 6.3, 4.8, { r: 0, n: 'control cabin' });
  b.man(-8.4, 3.6, 0); b.man(8.4, 3.4, 0);
  return Object.assign(b, { drive, args: { Z, list, WID, gap, x0: 10.3, x1: -17.9, TH: 0.85 } });
}
export function drive(m, s) {
  const { Z, list, WID, gap, x0, x1 } = m.args, u = s.u, t = s.run, g = m.g, out = soft(u, 0.05, 0.22), slab = 0.85, rough = clamp((u - 0.2) / 0.14);
  const stops = [x0, list[0].x, ...list.slice(1).map((l) => l.x), x1], i = clamp((u - 0.34) / 0.4) * 5, head = u < 0.2 ? mix(x0 + 1.6, list[0].x + 0.4, out) : u < 0.34 ? mix(list[0].x + 0.4, list[1].x + 0.5, rough) : i >= 5 ? x1 : mix(stops[2 + Math.floor(i)] + 0.4 * (1 - (i % 1)), stops[3 + Math.floor(i)], i % 1);
  const tail = u > 0.98 || u < 0.2 ? 99 : 99, hs = m.heat(1250), P = (l) => m.poly(l, true);
  // slabs in the furnace
  const sl = (a, b, y0, y1, z) => `<path d="${P([[a, y1, z], [b, y1, z], [b, y1, z + slab], [a, y1, z + slab]])}" style="fill:${hs.fill};stroke:${hs.edge}" class="hotline"/><path d="${P([[b, y1, z], [b, y0, z], [b, y0, z + slab], [b, y1, z + slab]])}" style="fill:${hs.edge};stroke:${hs.edge}" class="hotline"/><path d="${P([[a, y0, z + slab], [b, y0, z + slab], [b, y1, z + slab], [a, y1, z + slab]])}" style="fill:${hs.core};stroke:${hs.edge}" class="hotline"/>`;
  m.html('slabs', sl(11.1, 13.2, -3.2, -0.15, 2.66) + sl(13.9, 16, -3.2, -0.15, 2.66));
  const T = (x) => mix(1180, 890, clamp((x0 - x) / (x0 - x1))), segs = []; // pieces of equal thickness
  const thick = (j) => (j === 0 ? slab : gap[j - 1]); for (let j = 0; j < stops.length - 1; j++) { const a = stops[j], b = Math.max(stops[j + 1], head); if (b >= a) break; const k = Math.max(1, Math.round((a - b) / 1.5)); for (let q = 0; q < k; q++) segs.push([a + ((b - a) * q) / k, a + ((b - a) * (q + 1)) / k, thick(j), j]); }
  let top = '', fr = ''; for (const [a, b, h] of segs) { const c = m.heat(T((a + b) / 2)), z = Z + h / 2; top += `<path d="${P([[a, 0, z], [b, 0, z], [b, -WID, z], [a, -WID, z]])}" style="fill:${c.fill};stroke:${c.fill}" class="sf-join"/>`; fr += `<path d="${m.flat([[a, z], [b, z], [b, z - h], [a, z - h]])}" style="fill:${c.edge};stroke:${c.edge}" class="sf-join"/>`; }
  if (segs.length) { const e = segs[segs.length - 1]; if (e[1] > x1 + 0.01) top += ''; }
  // marks on the strip run at the true ratio of the speeds
  let mk = '', me = ''; const vs = [0.057, 0.57, ...SPEED.slice(1)], c = m.heat(1000); for (let j = 1; j < stops.length - 1; j++) { const a = stops[j], b = Math.max(stops[j + 1], head), v = (vs[j] ?? 10) * 0.42, z = Z + thick(j) / 2, step = 1.1; if (b >= a) break; for (let x = a - ((t * v) % step); x > b; x -= step) { mk += m.poly([[x, 0, z], [x, -WID, z]]); me += m.flat([[x, z], [x, z - thick(j)]], false); } }
  m.html('strip', top + `<path d="${mk}" class="hotline" style="stroke:${m.heat(1250).core};stroke-width:1.6px"/>`);
  let sp = ''; for (const [j, l] of list.map((e, i) => [i, e])) { const v = (j === 0 ? 0.57 : SPEED[j]) * 0.42, live = head < l.x + 0.3 ? 1 : 0, spin = (z, r, sg, R0) => { const a = (sg * live * t * v) / r; for (const o of [0, 1, 2]) { const e = a + (o * Math.PI) / 3 * 2; sp += `M${m.f(l.x + Math.cos(e) * R0 * 0.35)} ${m.f(z + Math.sin(e) * R0 * 0.35)}L${m.f(l.x + Math.cos(e) * R0)} ${m.f(z + Math.sin(e) * R0)}`; } }; spin(l.w1, l.rw, 1, l.rw * 0.55); spin(l.w2, l.rw, -1, l.rw * 0.55); spin(l.zl, l.rb, -1, l.rb * 0.55); spin(l.zu, l.rb, 1, l.rb * 0.55); }
  m.html('front', `<g transform="${m.xz(0.02)}">${fr}<path d="${me}" class="hotline" style="stroke:${c.core};stroke-width:1.4px"/><path class="iso-line" data-tone="hi" d="${sp}"/></g>`);
  const wet = head < 9.4 ? 1 : 0; m.html('water', wet ? `<path class="wet" d="${[-2.4, -1.9, -1.4, -0.9, -0.4].map((y) => m.poly([[9.3, y, 4.44], [9.18, y - 0.2, 3.56]]) + m.poly([[9.3, y, 4.44], [9.42, y + 0.2, 3.56]])).join('')}" style="stroke-dashoffset:${m.f(-t * 40)}"/>` : '');
}
