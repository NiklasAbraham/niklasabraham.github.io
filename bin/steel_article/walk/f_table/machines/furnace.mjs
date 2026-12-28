// Blast furnace, cut open towards the viewer: layers, softening zone, nozzles and hearth. Skip bridge, dust catcher, three hot stoves, cast-house floor with its runner.
import { bench } from '../bench.mjs';
import { soft, span, mix, clamp } from '../model.mjs';
const OUT = [[6, 9.4], [18, 9.4], [22.5, 11], [25.5, 11], [45, 7.2], [49, 7.2]], WALL = 1.5, FLOOR = 8.4, NOZ = 17, D0 = -20, D1 = 110; // [height, radius]; wedge D0..D1 is taken out
const TAP = [8.9, -3.2], RUN = [[9.6, -3.4], [20, -7], [26, -5], [28, 4], [28, 30.5]], DECK = 10.2, SPOUT = [28, 33];
export function machine(P, at, scale, opt = {}) {
  const b = bench(P, at, scale, { id: 'furnace', ...opt }), { g, w, A } = b, D = Math.PI / 180, F = { o: w([0, 0, 0]), a: [0, 0, 1], u: [1, 0, 0], v: [0, 1, 0] };
  const rOut = (z) => { for (let i = 1; i < OUT.length; i++) if (z <= OUT[i][0]) { const [a, c] = [OUT[i - 1], OUT[i]]; return a[1] + ((c[1] - a[1]) * (z - a[0])) / (c[0] - a[0] || 1); } return OUT[OUT.length - 1][1]; };
  const pt = (r, deg, z) => [Math.cos(deg * D) * r, Math.sin(deg * D) * r, z];
  // foundation
  b.turned('foundation', [0, 0, 0], [0, 0, 1], [[0, 13], [5.2, 13], [5.2, 10.6], [6, 10.6]], { F, tone: 'lo', n: 'foundation', seams: [[2.6, 13]] });
  // shell: three quarters of a body of revolution, inside visible
  const n = 34, prof = OUT.map(([z, r]) => [z * scale, r * scale]), a0 = D1 * D, a1 = (360 + D0) * D, seams = [9, 12, 15, 20, 28, 31, 34, 37, 40, 43].map((z) => g.poly(Array.from({ length: 30 }, (_, i) => g.at(F, z * scale, rOut(z) * scale, a0 + ((a1 - a0) * i) / 29)).filter((p) => g.dot(g.sub(p, [F.o[0], F.o[1], p[2]]), [g.V[0], g.V[1], 0]) > 0))).join('');
  const rivets = []; for (const z of [12, 20, 28, 34, 40]) for (let d = D1 + 3; d < 140; d += 4) rivets.push(pt(rOut(z), d, z - 0.5));
  // its true shape for the audit: slices of a round body with the wedge taken out
  const body = []; for (let z = 6; z < 48.9; z += 1.075) { const r = rOut(z + 0.54) * scale, ring = [[F.o[0], F.o[1]], ...Array.from({ length: 25 }, (_, i) => { const t = a0 + ((a1 - a0) * i) / 24; return [F.o[0] + Math.cos(t) * r, F.o[1] + Math.sin(t) * r]; })]; body.push(...b.rec(A.extruded(ring, w([0, 0, z])[2], 1.075 * scale, { name: 'furnace.shell' }), { owner: 'furnace.shell' })); }
  b.emit('shell', [0, 0, 27], g.turn(F, prof, a0, a1, n) + b.line(seams, 'faint') + b.dots(rivets, 0.5, 'mid'), body, { n: 'steel shell' });
  // the two cut faces, repainted live (layers sink, heat glows)
  b.live('cut', [3, 3, 24], [D0, D1].map((d) => { const c = [Math.cos(d * D), Math.sin(d * D), 0], n = [-c[1], c[0], 0]; return A.orientedBox(w([c[0] * 5.5, c[1] * 5.5, 28.6]), [c, n, [0, 0, 1]], [5.4 * scale, 0.04 * scale, 20.2 * scale]); }), { n: 'inside: layers of coke and ore, softening zone, nozzles, hearth', bias: 4 });
  // top: dome, hopper, uptakes
  b.turned('dome', [0, 0, 49], [0, 0, 1], [[0, 7.6], [0.8, 7.6], [0.8, 7.2], [3.4, 5.4, 1], [5.6, 3, 1], [6.4, 2.4]], { F: { ...F, o: w([0, 0, 49]) }, n: 'furnace top', seams: [[0.4, 7.6]] });
  b.turned('hopper', [0, 0, 55.4], [0, 0, 1], [[0, 2.4], [2, 2.4], [3.6, 3.8], [7, 3.8], [7, 4.2], [7.6, 4.2]], { F: { ...F, o: w([0, 0, 55.4]) }, n: 'charging hopper', seams: [[5, 3.8]] });
  b.sector('platform', 0, 0, 49.2, 49.8, 7.65, 10.6, D1, 360 + D0, { n: 'top platform' });
  // frame: three of the four posts, platforms behind the cut
  for (const [x, y] of [[-13, -13], [13, -13], [-13, 13]]) { b.box('post', x - 0.8, y - 0.8, 0, x + 0.8, y + 0.8, 54, { r: 0, n: 'frame, its front post left out', tone: 'mid' }); }
  for (const z of [30, 42]) { b.bar('tie', [-12.2, -13, z], [12.2, -13, z], 0.8, 1, { n: 'frame, its front post left out' }); b.bar('tie', [-13, -12.2, z], [-13, 12.2, z], 0.8, 1, { n: 'frame, its front post left out' }); }
  for (const z of [27.6, 40]) { b.sector('gallery', 0, 0, z, z + 0.5, rOut(z) + 0.02, 14, D1 + 2, 352 + D0, { n: 'platforms', tone: 'mid' }); b.railing('rail', Array.from({ length: 12 }, (_, i) => { const p = pt(13.7, D1 + 4 + i * 6.5, 0); return [p[0], p[1]]; }), z + 0.5, { step: 1.8 }); }
  // ring main and nozzle pipes
  const ring = Array.from({ length: 46 }, (_, i) => pt(14.6, D1 + 9 + (i / 45) * 219.5, 22));
  b.pipe('ringmain', ring, 1.25, { bend: 0.1, max: 14, n: 'ring main for the hot blast' });
  for (const [e, f] of [[0, 1], [45, 44]]) b.turned('flange', ring[e], g.sub(ring[e], ring[f]), [[0, 1.5], [0.25, 1.5]], { n: 'ring main for the hot blast, cut off here' });
  for (const d of [118, 132, 146, 160, 322, 334]) { const p = pt(14.6, d, 20.7), q = pt(12.6, d, 17.2), r = pt(9.5, d, 16.6); b.group('nozzle', pt(12.6, d, 18.6), () => { b.rod('drop', p, q, 0.5, { owner: 'furnace.ringmain' }); b.rod('blow', q, r, 0.62, { owner: 'furnace.ringmain' }); b.emit('elbow', q, b.k.solidSvg(b.G.sphereOf(w(q), 0.75 * scale, P, { steps: 24 }), { tone: 'mid' }), b.rec(A.ball(w(q), 0.75 * scale), { owner: 'furnace.ringmain' })); }, { n: 'nozzle for the hot blast', bias: 0.5 }); }
  // skip bridge from the bin house to the top
  const foot = [-64, 0, 2], head = [-7.4, 0, 65], u = g.unit(g.sub(head, foot)), up = g.cross([0, 1, 0], u).map((v) => -v), len = Math.hypot(...g.sub(head, foot)), on = (d, y, h) => g.add(g.add(foot, g.mul(u, d)), g.add([0, y, 0], g.mul(up, h)));
  const web = (y) => { let z = ''; for (let i = 0; i < 26; i++) z += b.poly([on((i / 26) * len, y, i % 2 ? 1.4 : -1.4), on(((i + 1) / 26) * len, y, i % 2 ? -1.4 : 1.4)]); return z; };
  b.bar('bridge', on(0, 0, 0), on(len, 0, 0), 5, 2.8, { n: 'skip bridge', extra: b.line(web(2.5), 'lo') + b.line(b.seg(...[-1.7, 0.3, -0.3, 1.7].map((y) => [on(0, y, 1.42), on(len, y, 1.42)])) + Array.from({ length: 40 }, (_, i) => b.poly([on(((i + 0.5) / 40) * len, -2.5, 1.42), on(((i + 0.5) / 40) * len, 2.5, 1.42)])).join(''), 'faint') });
  for (const f of [0.36, 0.66]) { const p = on(f * len, 0, -1.4); b.group('trestle', [p[0], 0, p[2] / 2], () => { for (const y of [-2.2, 2.2]) b.bar('leg', [p[0], y * 1.6, 0], [p[0], y, p[2]], 0.8, 0.8); b.bar('tie', [p[0], -2.46, p[2] * 0.5], [p[0], 2.46, p[2] * 0.5], 0.5, 0.5); }, { n: 'skip bridge' }); }
  for (const k of [0, 1]) b.live(`skip${k}`, on(len * 0.5, k ? 1.1 : -1.1, 2.4), Array.from({ length: 9 }, (_, i) => A.tube([w(on(4 + (i / 8) * (len - 10), k ? 1.1 : -1.1, 2.4)), w(on(8 + (i / 8) * (len - 10), k ? 1.1 : -1.1, 2.4))], 0.95 * scale)), { n: 'skip car, ore and coke in turns', bias: 2 });
  b.group('sheave', [-5.4, 0, 68], () => { b.bar('mast', [-6.6, -2.4, 62], [-4.6, -2.4, 69], 0.7, 0.7); b.bar('mast', [-6.6, 2.4, 62], [-4.6, 2.4, 69], 0.7, 0.7); b.turned('wheel', [-4.8, -2, 69], [0, 1, 0], [[0, 1.7], [4, 1.7]], { extra: '' }); }, { n: 'rope wheels of the skips' });
  // bin house where the belt arrives
  b.box('bins', -84, -10, 0, -66, 10, 9, { r: 0, n: 'bins for ore, sinter and coke', extra: b.line(Array.from({ length: 5 }, (_, i) => b.poly([[-84 + (i + 1) * 3, 10, 0], [-84 + (i + 1) * 3, 10, 9]])).join('') + b.poly([[-84, 10, 6.6], [-66, 10, 6.6], [-66, -10, 6.6]]), 'faint') });
  b.box('binroof', -84.6, -10.6, 9, -65.4, 10.6, 9.8, { r: 0, bevel: 0.1, n: 'bins for ore, sinter and coke' });
  b.box('monitor', -80, -7, 9.8, -72, 7, 13.4, { r: 0, bevel: 0.1, n: 'bins for ore, sinter and coke' });
  b.bar('gallery', [-76, 30, 3.4], [-76, 7.2, 11.6], 3, 2.6, { owner: 'furnace.binroof', n: 'belt up to the bins' });
  b.box('turnhouse', -79, 29, 0, -73, 35.4, 6, { r: 0, bevel: 0.08, owner: 'furnace.binroof', n: 'belt up to the bins' });
  // uptakes, downcomer and dust catcher
  for (const d of [120, 300]) { const a = pt(6.2, d, 52.9); b.cyl('collar', a[0], a[1], 51, 52.9, 1.7, { owner: 'furnace.dome', n: 'gas pipes', seams: [[2, 1.7]] }); const v = g.unit(g.sub([0, -6, 80.6], [a[0], a[1], 72])); b.pipe('uptake', [a, [a[0], a[1], 72], g.sub([0, -6, 80.6], g.mul(v, 2.48))], 1.3, { n: 'gas pipes' }); }
  b.emit('ball', [0, -6, 80.6], b.k.solidSvg(b.G.sphereOf(w([0, -6, 80.6]), 2.8 * scale, P, { steps: 36 }), { tone: 'mid' }), b.rec(A.ball(w([0, -6, 80.6]), 2.8 * scale)), { n: 'gas pipes' });
  b.pipe('downcomer', [g.add([0, -6, 80.6], g.mul(g.unit([21, -16, -22.6]), 2.22)), [21, -22, 58], [21, -22, 45]], 1.7, { n: 'downcomer, the gas on its way to cleaning', bend: 5 });
  b.turned('catcher', [21, -22, 12], [0, 0, 1], [[0, 1.6], [6, 5.4], [22, 5.4], [30, 2], [33, 2]], { n: 'dust catcher', seams: [[8, 5.4], [13, 5.4], [18, 5.4]], tone: 'mid' });
  for (const [x, y] of [[17, -26], [25, -26], [17, -18], [25, -18]]) b.box('leg', x - 0.5, y - 0.5, 0, x + 0.5, y + 0.5, 17.4, { r: 0, n: 'dust catcher', tone: 'lo' });
  // hot stoves
  const sx = [43, 60, 77]; for (const x of sx) { b.turned('stove', [x, -22, 0], [0, 0, 1], [[0, 5.8], [1.2, 5.8], [1.2, 5.4], [34, 5.4], [37.4, 4.6, 1], [39.4, 2.8, 1], [40.2, 0.9, 1], [40.2, 0.9], [41.4, 0.9]], { n: 'hot stove, stores heat for the blast', tone: 'hi', seams: [6, 11, 16, 21, 26, 31, 34].map((z) => [z, 5.4]) }); b.group('valve', [x, -15.4, 9], () => { b.box('b', x - 1.2, -16.6, 7.6, x + 1.2, -14.8, 10.4, { bevel: 0.1, owner: 'furnace.blast' }); }, { n: 'valve' }); }
  const tee = pt(14.6, 330, 22), into = g.unit(g.sub(tee, [19, -11, 15.2])); b.turned('stub', tee, g.mul(into, -1), [[0, 1.15], [2.3, 1.15], [2.3, 1.6], [2.7, 1.6]], { owner: 'furnace.ringmain', n: 'hot blast main, 900 to 1,350 °C', bias: 1 });
  b.turned('flange', [82, -12.4, 14], [1, 0, 0], [[0, 1.55], [0.4, 1.55]], { n: 'hot blast main, 900 to 1,350 °C' });
  b.pipe('blast', [[82, -12.4, 14], [22, -12.4, 14], [19, -11, 15.2], g.sub(tee, g.mul(into, 2.7))], 1.15, { n: 'hot blast main, 900 to 1,350 °C', bend: 4, max: 20 });
  for (const x of sx) b.rod('branch', [x, -14.8, 9.2], [x, -12.6, 12.8], 0.8, { owner: 'furnace.blast', n: 'hot blast main, 900 to 1,350 °C' });
  for (const x of [34, 51.5, 68.5]) b.box('stand', x - 0.5, -13.2, 0, x + 0.5, -11.6, 12.85, { owner: 'furnace.blast', r: 0, tone: 'lo', n: 'hot blast main, 900 to 1,350 °C' });
  b.turned('chimney', [95, -22, 0], [0, 0, 1], [[0, 3.4], [2, 3.4], [2, 2.8], [18, 2.45], [18, 2.8], [18.5, 2.8], [18.5, 2.44], [35, 2.07], [35, 2.42], [35.5, 2.42], [35.5, 2.06], [50.6, 1.73], [50.6, 2], [52, 2]], { n: 'chimney of the stoves' });
  // cast-house floor with the runner; its roof and walls are left out
  for (const [x, y] of [[16, 28], [36, 28], [36, 8], [36, -8]]) b.box('col', x - 0.7, y - 0.7, 0, x + 0.7, y + 0.7, DECK - 1.2, { r: 0, tone: 'lo', n: 'cast-house floor' });
  b.prismAt('deck', b.G.frameOf(w([0, 0, 0]), [0, 0, 1], [1, 0, 0], [0, 1, 0]), [[13.2, -10], [38, -10], [38, 30], [13.2, 30]].map(([x, y]) => [x * scale, y * scale]), (DECK - 1.2) * scale, DECK * scale, { n: 'cast-house floor' });
  b.railing('rail', [[38, -9.6], [38, 29.8], [30.6, 29.8]], DECK, { step: 3 });
  b.live('runner', [22, 4, DECK + 0.1], [A.box(w([9.5, -9, DECK - 0.1]), w([30, 30.6, DECK + 0.3]))], { n: 'runner, the iron’s way to the wagon', bias: 0.4 });
  b.live('stream', [SPOUT[0], SPOUT[1], 6], [A.box(w([SPOUT[0] - 0.5, 30.6, 5]), w([SPOUT[0] + 0.5, 33.6, DECK + 0.3]))], { n: 'iron falling into the wagon', bias: 3 });
  b.group('gun', [18, 2, DECK + 2], () => { b.cyl('foot', 19.6, 6, DECK, DECK + 2.6, 1.2, { owner: 'furnace.gun' }); b.bar('arm', [19.6, 6, DECK + 2.6], [16, 0.6, DECK + 2.2], 0.9, 0.9, { owner: 'furnace.gun' }); b.rod('barrel', [18, 1.4, DECK + 1.8], [13.4, -1.2, DECK + 0.9], 0.75, { owner: 'furnace.gun' }); }, { n: 'clay gun, plugs the hole again', bias: 1 });
  b.man(33, 12, DECK); b.man(24, 18, DECK); b.man(-60, 14, 0); b.man(50, -8, 0);
  return Object.assign(b, { drive, args: { OUT, WALL, FLOOR, NOZ, D0, D1, RUN, DECK, SPOUT, foot, u, up, len } });
}
export function drive(m, s) {
  const { OUT, WALL, FLOOR, NOZ, D0, D1, RUN, DECK, SPOUT, foot, u: ax, up, len } = m.args, g = m.g, tap = s.at < 0 || s.at === undefined ? 0.6 : soft(s.u, 0.42, 0.5) * (1 - soft(s.u, 0.93, 0.98)), rIn = (z) => { let r = OUT[OUT.length - 1][1]; for (let i = 1; i < OUT.length; i++) if (z <= OUT[i][0]) { const a = OUT[i - 1], c = OUT[i]; r = a[1] + ((c[1] - a[1]) * (z - a[0])) / (c[0] - a[0] || 1); break; } return r - WALL; };
  const temp = (z) => (z > 44 ? 150 : z > 30 ? mix(1000, 150, (z - 30) / 14) : z > 20 ? mix(1500, 1000, (z - 20) / 10) : 1550), TOPZ = 46, sink = (s.run * 0.32) % 3.4;
  let out = '';
  for (const [d, sh] of [[D1, 0], [D0, 1]]) {
    const c = Math.cos((d * Math.PI) / 180), q = Math.sin((d * Math.PI) / 180), P = (r, z) => [c * r, q * r, z], poly = (l) => m.poly(l.map(([r, z]) => P(r, z)), true), cone = (z) => 0.9 * (z > 24 ? 1 : 0.3);
    const zs = []; for (let z = FLOOR; z < 49; z += 1.5) zs.push(z); zs.push(49);
    // wall and brick lining
    out += `<path class="cutface" d="${poly([[0, 6.4], ...OUT.map(([z, r]) => [r, z]).filter(([, z]) => z >= 6), ...[...zs].reverse().map((z) => [rIn(z), z]), [0, FLOOR]])}"/>`;
    out += `<path class="iso-line" data-tone="lo" data-free="" d="${zs.map((z) => m.poly([P(rIn(z), z), P(rIn(z) + WALL * 0.7, z)])).join('')}${m.poly(zs.map((z) => P(rIn(z) + WALL * 0.7, z)))}${m.poly([P(0, 7.4), P(rIn(9) + WALL * 0.7, 7.4)])}"/>`;
    // charge: bands from the top down, coloured by temperature; coke bands darker
    for (let z = TOPZ - sink, i = 0; z > 11.4; z -= 1.7, i++) { const zt = z, zb = Math.max(11.4, z - 1.7), T = temp((zt + zb) / 2), coke = (i + Math.floor((s.run * 0.32) / 3.4) * 0) % 2 === 0, ht = m.heat(T), f = coke ? (T < 450 ? '#8f99ab' : ht.edge) : T < 450 ? '#dfe3ea' : ht.fill, dip = cone(zt); if (zt - zb < 0.1) continue; out += `<path d="${poly([[0, zt - dip], [rIn(zt) * 0.55, zt - dip * 0.35], [rIn(zt), zt], [rIn(zb), zb], [rIn(zb) * 0.55, zb - cone(zb) * 0.35], [0, zb - cone(zb)]])}" style="fill:${f};fill-opacity:${coke && T >= 450 ? 0.72 : 1};stroke:${T < 450 ? '#7f8aa0' : ht.edge}" class="hotline"/>`; }
    // coke bed and hearth: slag floats on iron
    const h = m.heat(1500), lvl = 10.7 - tap * 0.5; out += `<path d="${poly([[0, 11.4], [rIn(11.4), 11.4], [rIn(9), lvl], [0, lvl]])}" style="fill:${m.heat(1400).core};stroke:${h.edge}" class="hotline"/><path d="${poly([[0, lvl], [rIn(9), lvl], [rIn(9), FLOOR], [0, FLOOR]])}" style="fill:${h.fill};stroke:${h.edge}" class="hotline"/>`;
    let drops = ''; for (let i = 0; i < 9; i++) { const v = (s.run * 0.4 + i * 0.37) % 1, r = 1 + ((i * 0.618) % 1) * 6, z = mix(20, 11.4, v); drops += m.poly([P(r, z), P(r, z - 0.6)]); } out += `<path d="${drops}" class="hotline" style="stroke:#fff2c2;stroke-width:1.3px"/>`;
    // cave in front of the nozzle
    const fl = 1 + 0.08 * Math.sin(s.run * 13 + sh * 2) + 0.05 * Math.sin(s.run * 21), R = rIn(NOZ), cave = Array.from({ length: 16 }, (_, i) => { const t = (i / 16) * Math.PI * 2; return [R - 1.7 * fl + Math.cos(t) * 1.7 * fl, NOZ - 0.1 + Math.sin(t) * 1.15 * fl]; }), hh = m.heat(1650); out += `<path d="${poly(cave.map(([r, z]) => [Math.min(R, R - (R - r) * 1.35), NOZ + (z - NOZ) * 1.5]))}" style="fill:${hh.fill}"/><path d="${poly(cave.map(([r, z]) => [Math.min(R, r), z]))}" style="fill:#fffbe8;stroke:${hh.edge}" class="hotline"/><path class="steel" d="${poly([[R - 0.3, NOZ + 0.45], [R + WALL + 0.4, NOZ + 0.6], [R + WALL + 0.4, NOZ - 0.6], [R - 0.3, NOZ - 0.45]])}"/>`;
  }
  m.html('cut', out);
  // skips: one up, one down
  const v = (s.run * 0.09) % 2, w = v < 1 ? v : 2 - v, e = w * w * (3 - 2 * w); [e, 1 - e].forEach((q, k) => { const o = 4 + q * (len - 12), y = k ? 1.15 : -1.15, on = (d, dy, h) => g.add(g.add(foot, g.mul(ax, o + d)), g.add([0, y + dy, 0], g.mul(up, h))), c = [[0, 1.5], [4.4, 1.5], [4.4, 3], [0, 3.6]], f = c.map(([d, h]) => on(d, 0.9, h)), r = c.map(([d, h]) => on(d, -0.9, h)); m.html(`skip${k}`, `<path class="iso-shade" data-shade="0" d="${m.poly([f[1], r[1], r[2], f[2]], true)}"/><path class="iso-shade" data-shade="3" d="${m.poly(f, true)}"/><path style="fill:${k ? '#8f99ab' : '#dfe3ea'}" d="${m.poly([f[3], f[2], r[2], r[3]], true)}"/><path class="iso-line" data-tone="hi" d="${m.poly(f, true)}${m.poly([f[1], r[1], r[2], r[3], f[3]])}${m.poly([f[2], r[2]])}"/>`); });
  // runner: a lined channel, then the glowing iron that fills it from the hole to the spout
  const seg = RUN.slice(1).map((p, i) => Math.hypot(p[0] - RUN[i][0], p[1] - RUN[i][1])), tot = seg.reduce((a, b) => a + b, 0), cut = (l) => { const pts = [RUN[0]]; let left = l; for (let i = 0; i < seg.length && left > 0; i++) { const q = Math.min(1, left / seg[i]); pts.push([mix(RUN[i][0], RUN[i + 1][0], q), mix(RUN[i][1], RUN[i + 1][1], q)]); left -= seg[i]; } return pts; }, band = (pts, hw, z) => { const L = [], R = []; pts.forEach((p, i) => { const a = pts[Math.max(0, i - 1)], c = pts[Math.min(pts.length - 1, i + 1)], l = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1, nx = -(c[1] - a[1]) / l, ny = (c[0] - a[0]) / l; L.push([p[0] + nx * hw, p[1] + ny * hw, z]); R.unshift([p[0] - nx * hw, p[1] - ny * hw, z]); }); return m.poly([...L, ...R], true); };
  const h = m.heat(1500); let rn = `<path class="iso-shade" data-shade="3" d="${band(RUN, 1.7, DECK + 0.02)}"/><path class="iso-line" data-tone="mid" d="${band(RUN, 1.7, DECK + 0.02)}"/><path class="iso-shade" data-shade="0" d="${band(RUN, 0.95, DECK + 0.02)}"/><path class="iso-line" data-tone="lo" d="${band(RUN, 0.95, DECK + 0.02)}"/>`;
  if (tap > 0.01) { const l = tot * Math.min(1, tap * 1.6), pts = cut(l); let sh = ''; for (let i = 0; i < 16; i++) { const q = cut(((i / 16 + s.run * 0.12) % 1) * l), p = q[q.length - 1], o = cut(Math.min(l, ((i / 16 + s.run * 0.12) % 1) * l + 1)), z = o[o.length - 1]; sh += m.poly([[p[0], p[1], DECK + 0.05], [z[0], z[1], DECK + 0.05]]); } rn += `<path d="${band(pts, 0.8, DECK + 0.04)}" style="fill:${h.fill};stroke:${h.edge}" class="hotline"/><path d="${sh}" class="hotline" style="stroke:#fff2c2;stroke-width:1.4px;fill:none"/>`; } m.html('runner', rn);
  const fall = tap > 0.62 ? 1 : 0, [sx, sy] = SPOUT, spout = `<path class="iso-shade" data-shade="0" d="${m.poly([[sx + 1.4, 30, DECK - 0.7], [sx + 1.4, 31.6, DECK - 1], [sx + 1.4, 31.6, DECK - 0.2], [sx + 1.4, 30, DECK]], true)}"/><path class="iso-shade" data-shade="3" d="${m.poly([[sx - 1.4, 31.6, DECK - 1], [sx + 1.4, 31.6, DECK - 1], [sx + 1.4, 31.6, DECK - 0.2], [sx - 1.4, 31.6, DECK - 0.2]], true)}"/><path class="iso-line" data-tone="mid" d="${m.poly([[sx + 1.4, 30, DECK - 0.7], [sx + 1.4, 31.6, DECK - 1], [sx + 1.4, 31.6, DECK - 0.2], [sx + 1.4, 30, DECK]], true)}${m.poly([[sx - 1.4, 31.6, DECK - 1], [sx + 1.4, 31.6, DECK - 1], [sx + 1.4, 31.6, DECK - 0.2], [sx - 1.4, 31.6, DECK - 0.2]], true)}"/>`;
  const jit = 0.08 * Math.sin(s.run * 17); m.html('stream', spout + (fall ? `<path d="${m.poly([[sx - 0.6, 31.7, DECK - 0.2], [sx + 0.6, 31.7, DECK - 0.2], [sx + 0.5 + jit, 32.7, DECK - 1.6], [sx + 0.36, 33, 5.2], [sx - 0.36, 33, 5.2], [sx - 0.5 + jit, 32.7, DECK - 1.6]], true)}" style="fill:${h.core};stroke:${h.edge}" class="hotline"/>` : ''));
}
