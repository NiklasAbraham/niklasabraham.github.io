import { plant } from './fireiso.js';
const R = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const STEPS = [
  { t: 'Breathing in', d: 'The machine sucks in outside air through a house full of filters, because a grain of dust would damage the blades. It is about <b>one tonne of air every second</b>, enough to empty ten living rooms a second.', at: [[53, 34, 62], [-60, -80], 'Air filters', 'about 1 t of air a second'], focus: [60, 25, 40] },
  { t: 'Squeezing', d: 'Rows of blades press the air together, each a little more. At the end it has <b>24 times</b> normal pressure and, only from being squeezed, a temperature of nearly 500 °C.', at: [[92, 25, 38], [20, -130], 'Compressor', '1 → 24 bar'], focus: [92, 25, 25] },
  { t: 'Burning', d: 'Natural gas is mixed into the air and burns in a ring of combustors. The pressure hardly changes, the gas gets hot and wants several times the space. At full power it takes about 28 kilograms of gas a second.', at: [[126, 25, 40], [30, -140], 'Combustors', 'about 1,500 °C and more'], focus: [126, 25, 25] },
  { t: 'Pushing', d: 'The hot gas shoots through four rows of turbine blades and turns the shaft. The blades are hollow and cooled with air. A little under half of their power goes back along the shaft to the compressor.', at: [[155, 25, 40], [20, -140], 'Turbine', '4 rows of blades'], focus: [152, 25, 25] },
  { t: 'First electricity', d: 'What is left drives the generator at the cold end of the shaft: <b>593 MW</b>, or 43 of every 100 units of heat in the gas. A gas turbine alone would end here and blow the rest away.', at: [[18, 29, 34], [30, -100], 'Generator', '593 MW'], focus: [28, 25, 25] },
  { t: 'Still 670 °C', d: 'The gas has given up its pressure but it is still at <b>670 °C</b>, hotter than the steam in the best coal plant. More than half of the fuel heat is in it. It flows on into a tall box.', at: [[190, 25, 40], [-30, -130], 'Exhaust', '670 °C'], focus: [195, 25, 30] },
  { t: 'A boiler without a fire', d: 'The box is the waste-heat boiler. The hot gas passes bank after bank of tubes and boils the water in them, the hottest steam first. No extra fuel is burnt here.', at: [[232, 34, 60], [-70, -90], 'Waste-heat boiler', 'steam up to about 600 °C'], focus: [230, 30, 40] },
  { t: 'The steam turbine', d: 'The steam goes through a turbine like the one in the coal plant and drives a second generator. In many plants both turbines sit on one shaft; here they are drawn apart. It adds <b>287 MW</b>.', at: [[160, 98, 32], [-60, -190], 'Steam turbine', '+ 287 MW'], focus: [180, 92, 25] },
  { t: 'Back to water', d: 'Cold tubes under the steam turbine turn the steam to water, and a pump sends it round again. About 30 of 100 units of heat leave with the cooling water, against 46 in a coal plant.', at: [[172, 109, 6], [-110, 34], 'Condenser', 'about 30 °C'], focus: [175, 95, 12] },
  { t: 'Out of the chimney', d: 'The gas has cooled to about 80 to 100 °C. It holds hardly any dust or sulphur, so it needs no large cleaning plant. Its CO2, about <b>320 grams per kWh</b>, goes into the air.', at: [[288, 25, 110], [-110, -40], 'Chimney', '80 to 100 °C'], focus: [270, 25, 60] },
  { t: 'The sum', d: '43 of 100 units from the first turbine and 21 from the second make 64: <b>880 MW</b> from one flame, by the maker’s figures. The gas turbine can start within minutes; the thick steel of the steam part needs longer to warm.', at: [[236, 98, 30], [20, -170], 'Together', '880 MW, over 64 %'], focus: [225, 90, 25] },
];
export default async function (el, K) {
  const { c, mix, s } = K, heat = c.heat;
  const scene = (W, add) => {
    const { box, cyl, poly, line, room, wheel, barrel, flow, ringX, edge } = W, steel = '#dfe4e4', wall = '#eef0ef', cy = 25, cz = 24, air = '#7fa9b8';
    add([], poly([[-10, -10, 0], [310, -10, 0], [310, 124, 0], [-10, 124, 0]], c.soft, { stroke: c.line }));
    add([1, 2, 3, 4, 10], [room(-4, -2, 0, 186, 52, 46, wall), R(5, (i) => line([[30 + i * 32, -2, 0], [30 + i * 32, -2, 46]], mix(c.line, c.mut, 0.25), 0.8))]);
    add([0], [box(42, 8, 46, 24, 34, 34, steel), R(3, (i) => R(5, (j) => poly([[44 + j * 4.2, 42.1, 50 + i * 9.5], [47.4 + j * 4.2, 42.1, 50 + i * 9.5], [47.4 + j * 4.2, 42.1, 57 + i * 9.5], [44 + j * 4.2, 42.1, 57 + i * 9.5]], '#b9c6c9')))]);
    add([0], R(3, (i) => flow([[36 + i * 9, 74, 54 + i * 9], [46 + i * 6, 43, 54 + i * 9]], air, 3)), 'only');
    add([0], [poly([[46, cy - 8, 46], [62, cy - 8, 46], [62, cy + 8, 46], [62, cy + 8, cz], [46, cy + 8, cz], [46, cy + 8, 46]], '#cfd6d6')]);
    // beds, generator, shaft
    add([4], box(-1, 14, 0, 36, 22, 12, '#e4e8e7')); add([4, 10], barrel([[0, 11], [33, 11]], cy, cz, mix(c.d, '#ffffff', 0.62))); add([4], R(8, (i) => line(ringX(4 + i * 3.8, cy, cz, 11.1, -118, 62), mix(c.d, c.ink, 0.25), 1)));
    add([4], [flow([[16, 37, 22], [16, 60, 22], [16, 118, 22]], c.d, 3, { v: 40 })], 'only');
    const shaft = (a, b) => barrel([[a, 2.4], [b, 2.4]], cy, cz, '#c2caca', -118, 62, false); add([4, 1], shaft(33, 68));
    add([0], [flow([[54, cy + 8.4, 46], [54, cy + 8.4, cz + 3], [70, cy + 8.4, cz]], air, 4)], 'glow');
    const row = (st, x0, x1, r0, r1, hub0, hub1, n, col0, col1, nb = 18) => { const mk = (a, b) => R(n, (i) => { const u = i / (n - 1), w = wheel(x0 + (x1 - x0) * u, cy, cz, hub0 + (hub1 - hub0) * u, r0 + (r1 - r0) * u, mix(a, b, u), nb); w.speed = 1.2; return w; }); add(st, mk('#dce2e2', '#dce2e2')); add(st, mk(col0, col1), 'only'); };
    add([1], box(66, 14, 0, 48, 22, 6, '#e4e8e7')); row([1], 71, 111, 15, 9.5, 5, 7.5, 11, '#cfe0e5', heat(500)); add([1], barrel([[68, 17], [113, 11]], cy, cz, '#d3dada', -180, 0, false));
    // combustors
    const can = (i) => { const a = (i / 10) * 2 * Math.PI, y = cy + 11.5 * Math.cos(a), z = cz + 11.5 * Math.sin(a); return { y, z, d: y }; }, cans = R(10, can).sort((p, q) => p.d - q.d);
    add([2], shaft(111, 138)); add([2], cans.map((q) => barrel([[114, 2.6], [120, 3.6], [131, 3.4], [136, 2.6]], q.y, q.z, '#cbd3d3')));
    add([2], cans.map((q) => [barrel([[118, 2.2], [122, 3.6], [131, 3.4], [136, 2.6]], q.y, q.z, heat(1500)), flow([[107, q.y, q.z + 3], [115, q.y, q.z]], c.d, 1.8)]), 'only');
    // turbine
    add([3], box(136, 14, 0, 34, 22, 5, '#e4e8e7')); row([3], 142, 164, 12, 17, 8, 8, 4, heat(1500), heat(700), 22); add([3], barrel([[139, 14], [168, 19]], cy, cz, '#d3dada', -180, 0, false));
    add([5], [barrel([[170, 17], [184, 19], [199, 24]], cy, cz + 1, '#d8dede', -118, 62, false)]);
    add([5], [barrel([[170, 17], [184, 19], [199, 24]], cy, cz + 1, heat(560), -118, 62, false)], 'only');
    // heat recovery boiler, cut open
    add([6], [room(200, 0, 0, 72, 50, 76, '#e2e6e5')]);
    const bank = (x, b) => R(9, (i) => line([[x, 5 + i * 5, 6], [x, 5 + i * 5, 70]], b, 2.2)).concat(line([[x, 3, 70], [x, 47, 70]], b, 3.4), line([[x, 3, 6], [x, 47, 6]], b, 3.4)), xs = [210, 221, 232, 243, 254, 264], Tn = [600, 520, 430, 330, 230, 130];
    xs.forEach((x, i) => { add([6], bank(x, '#aeb9b9')); add([6], bank(x, i > 3 ? mix(c.b, '#ffffff', 0.15 * (5 - i)) : heat(Tn[i])), 'glow'); });
    add([5, 6], R(3, (i) => flow([[186, cy + 6, 18 + i * 8], [206, 48, 18 + i * 16], [270, 48, 18 + i * 16]], heat(620 - i * 60), 3.4)), 'only');
    add([9], [box(272, 14, 10, 12, 20, 40, steel), cyl(290, 24, 7, 0, 124, steel)]); add([9], [flow([[290, 24, 126], [294, 24, 134], [303, 24, 140]], '#8b8f8e', 5), flow([[262, 48, 34], [276, 35, 34], [290, 31.5, 38], [290, 31.5, 120]], '#8b8f8e', 3.4)], 'only');
    // steam side
    const sy = 92, sz = 23; add([7, 8, 10], [room(136, 70, 0, 126, 44, 20, wall), box(141, 82, 0, 58, 26, 12, '#d9dfdf'), box(210, 82, 0, 32, 20, 12, '#e4e8e7')]);
    add([8], [poly([[143, 108.1, 1.5], [197, 108.1, 1.5], [197, 108.1, 10.5], [143, 108.1, 10.5]], mix(c.b, '#ffffff', 0.8)), R(4, (i) => line([[143, 108.2, 3 + i * 2], [197, 108.2, 3 + i * 2]], c.b, 1.6)), R(4, (i) => flow([[154 + i * 11, 92, 18], [154 + i * 11, 107, 10]], mix(c.a, '#ffffff', 0.35), 2.4)), flow([[197, 104, 3], [270, 104, 3], [270, 60, 3], [264, 47, 8]], c.b, 3.2)], 'only');
    const sw = (st, a, b, r0, r1, n, c0, c1) => [['#dce2e2', '#dce2e2', 'body'], [c0, c1, 'only']].forEach(([p, q, k]) => add(st, R(n, (i) => wheel(a + ((b - a) * i) / (n - 1), sy, sz, 2.4, r0 + ((r1 - r0) * i) / (n - 1), mix(p, q, i / (n - 1)), 16)), k));
    add([7], barrel([[139, 1.7], [146, 1.7]], sy, sz, '#c2caca', -118, 62, false)); sw([7, 10], 146, 162, 4, 7, 6, heat(600), heat(300)); add([7, 10], barrel([[144, 5.6], [164, 8.8]], sy, sz, '#d3dada', -180, 0, false)); sw([7, 10], 168, 194, 7, 14, 7, heat(300), '#cfd9dd'); add([7, 10], barrel([[166, 9], [197, 16]], sy, sz, '#d3dada', -180, 0, false));
    add([7, 10], barrel([[197, 1.7], [212, 1.7]], sy, sz, '#c2caca', -118, 62, false)); add([7, 10], barrel([[212, 9.5], [240, 9.5]], sy, sz, mix(c.d, '#ffffff', 0.62))); add([7, 10], R(7, (i) => line(ringX(215 + i * 3.7, sy, sz, 9.6, -118, 62), mix(c.d, c.ink, 0.25), 1)));
    add([7], [flow([[212, 48, 70], [212, 62, 62], [148, 74, 46], [148, 92, 46], [148, 92, 30]], heat(600), 3.6, { v: 34 })], 'only');
    add([7, 10], flow([[240, 92, 23], [264, 92, 23], [300, 104, 34]], c.d, 3, { v: 40 }), 'only'); add([10], flow([[16, 37, 22], [16, 60, 22], [16, 118, 22]], c.d, 3, { v: 40 }), 'only');
  };
  K.stepper(el, { steps: STEPS, h: 0, draw: (stage) => plant(K, stage, { steps: STEPS, h: 520, az: 60, el: 28, zoom: 2.3, headroom: 0, label: 'A combined-cycle gas plant cut open', pts: [[-10, -10, 0], [310, -10, 0], [310, 124, 0], [-10, 124, 0], [290, 24, 134], [200, 0, 78], [42, 8, 84]], scene }) });
}

/** One spot on a first-row blade: gas 1500 °C, cooling air 450 °C, assumed heat transfer 3000 (gas) and 1500 W/m²K (inside), film effect 0.3, coat 6000 W/m²K */
export function blade(el, K) {
  const { c, s, h, txt, mix } = K; let S = new Set(['in', 'film', 'coat']);
  const box = h('div', {}), out = K.readout(), chips = K.chips([['in', 'Air inside', c.b], ['film', 'Film of air outside', mix(c.b, '#ffffff', 0.4)], ['coat', 'Ceramic coat', c.d]], (v) => { S = new Set(v); draw(); }, { value: ['in', 'film', 'coat'] });
  el.append(K.row(chips), box, out); let W = 0, movers = [], gasP = [], coolP = [], t0 = 0;
  const model = () => { const Tg = 1500, Tc = 450, Ta = S.has('film') ? Tg - 0.3 * (Tg - Tc) : Tg, U = S.has('coat') ? 1 / (1 / 3000 + 1 / 6000) : 3000, hc = S.has('in') ? 1500 : 0; return (U * Ta + hc * Tc) / (U + hc); };
  // blade outline: camber line with thickness, unit chord
  const cam = (u) => 0.95 * u * (1 - u), th = (u) => 0.42 * (0.2969 * Math.sqrt(u) - 0.126 * u - 0.3516 * u * u + 0.2843 * u ** 3 - 0.1015 * u ** 4) / 0.2 * 0.62, pt = (u, sd, k = 1) => { const e = 1e-3, m = (cam(Math.min(1, u + e)) - cam(Math.max(0, u - e))) / (2 * e), n = Math.hypot(1, m); return [u - (sd * k * th(u) * m) / n, cam(u) + (sd * k * th(u)) / n]; };
  const draw = () => { if (!W) return; const n = W < 560, H = 270, bw = n ? W * 0.62 : W * 0.5, x0 = n ? 24 : 70, y0 = 215, sc = bw, X = ([x, y]) => [x0 + x * sc, y0 - y * sc * (n ? 0.8 : 0.52)], T = model(), sv = s('svg', { viewBox: `0 0 ${W} ${H}`, width: '100%', role: 'img', 'aria-label': 'Cut through a turbine blade' }), U = R(41, (i) => (i / 40) ** 1.5), ring = (k) => 'M' + [...U.map((u) => X(pt(u, 1, k))), ...[...U].reverse().map((u) => X(pt(u, -1, k)))].map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z', gw = n ? W * 0.72 : W * 0.66;
    sv.append(s('rect', { x: 0, y: 0, width: gw, height: H, rx: 8, fill: mix(c.heat(1500), '#ffffff', 0.45) }), txt(12, 18, 'Gas, 1,500 °C', { size: 13, w: 650 })); gasP = R(6, (i) => { const off = 0.2 + Math.floor(i / 2) * 0.17, sd = i % 2 ? 1 : -1, l = R(24, (j) => { const u = -0.12 + (j / 23) * 1.3, b = Math.exp(-(((u - 0.48) / 0.4) ** 2)), a = 0.24 * b + sd * (off + 0.09 * b); return X([u, a]); }).filter((q) => q[0] < gw - 4 && q[0] > 2 && q[1] > 30 && q[1] < H - 4), e = s('path', { d: l.length ? 'M' + l.map((q) => q.join(' ')).join('L') : '', fill: 'none', stroke: c.a, 'stroke-opacity': 0.55, 'stroke-width': 2, 'stroke-dasharray': '16 12' }); sv.append(e); return e; });
    if (S.has('film')) sv.append(s('path', { d: ring(1), fill: 'none', stroke: mix(c.b, '#ffffff', 0.55), 'stroke-width': 17, 'stroke-linejoin': 'round', 'stroke-opacity': 0.9 }));
    if (S.has('coat')) sv.append(s('path', { d: ring(1), fill: 'none', stroke: c.d, 'stroke-width': 8, 'stroke-linejoin': 'round' }));
    const cm = T > 1300 ? c.heat(1650) : c.heat(Math.max(300, T - 250)); sv.append(s('path', { d: ring(1), fill: cm, stroke: c.ink, 'stroke-width': 1.3 }));
    coolP = []; [[0.06, 0.2], [0.26, 0.45], [0.51, 0.7]].forEach(([a, b]) => { const q = R(9, (i) => a + ((b - a) * i) / 8), d = 'M' + [...q.map((u) => X(pt(u, 1, 0.52))), ...[...q].reverse().map((u) => X(pt(u, -1, 0.52)))].map((v) => v.join(' ')).join('L') + 'Z'; sv.append(s('path', { d, fill: S.has('in') ? mix(c.b, '#ffffff', 0.6) : mix(cm, '#ffffff', 0.35), stroke: c.ink, 'stroke-width': 1, 'stroke-linejoin': 'round' })); if (S.has('in')) { const m = X([(a + b) / 2, cam((a + b) / 2)]); R(3, (i) => { const e = s('circle', { cx: m[0] - 9 + i * 9, cy: m[1], r: 2.6, fill: c.b }); sv.append(e); coolP.push([e, m[1], i]); }); } });
    if (S.has('film')) [0.1, 0.3, 0.55].forEach((u) => [1, -1].forEach((sd) => { const p = X(pt(u, sd, 0.5)), q = X(pt(u + 0.03, sd, 1.22)); sv.append(s('path', { d: `M${p}L${q}`, stroke: c.b, 'stroke-width': 2.6, 'stroke-linecap': 'round' })); }));
    // thermometer
    const tx = n ? W * 0.8 : W * 0.72, y = (v) => 250 - ((v - 400) / 1200) * 225, hot = T > 950; sv.append(s('rect', { x: tx, y: y(1600), width: 16, height: y(400) - y(1600), rx: 8, fill: c.soft, stroke: c.line }), s('rect', { x: tx, y: y(T), width: 16, height: y(400) - y(T), rx: 8, fill: T > 1300 ? c.a : hot ? c.d : c.b }));
    [[1455, 'nickel melts', '1,455 °C'], [950, 'metal creeps', 'above about 950 °C']].forEach(([v, a, b]) => sv.append(s('path', { d: `M${tx - 5} ${y(v)}H${tx + 21}`, stroke: c.ink, 'stroke-width': 1.4 }), n ? txt(tx + 24, y(v), String(v).replace('1455', '1,455'), { size: 12 }) : [txt(tx + 28, y(v) - 7, a, { size: 13, w: 600 }), txt(tx + 28, y(v) + 9, b, { size: 12.5, c: c.mut })].reduce((g, q) => (g.append(q), g), s('g', {}))));
    box.replaceChildren(sv); const w = T > 1455 ? 'It melts.' : T > 1100 ? 'It would soon fail.' : T > 950 ? 'Too hot to last: the metal slowly stretches.' : 'It can run for years.'; out.set([['Metal temperature', `about ${Math.round(T / 10) * 10} °C`], ['Result', w], ['Why', !S.has('in') ? 'Without cooling inside, the heat has nowhere to go, so a coat only delays it.' : S.size === 3 ? 'Little heat gets in, and the air inside carries it off.' : 'Air inside carries heat off, but too much still gets in.']]); };
  K.loop(el, (t) => { gasP.forEach((e) => e.setAttribute('stroke-dashoffset', (-t * 60).toFixed(1))); coolP.forEach(([e, y, i]) => { const u = (t * 0.7 + i / 3) % 1; e.setAttribute('opacity', (1 - Math.abs(u * 2 - 1)).toFixed(2)); e.setAttribute('r', (1.5 + u * 2.2).toFixed(1)); }); }); K.fit(box, (w) => { W = w; draw(); });
}
