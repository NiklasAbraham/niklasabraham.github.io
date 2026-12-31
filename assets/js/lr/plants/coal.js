import { plant } from './fireiso.js';
const R = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const STEPS = [
  { t: 'The stockyard', d: 'Trains and ships bring the coal, a heap stores it. At full power the plant takes <b>320 tonnes an hour</b> from here, about 120 wagons a day.', at: [[28, 25, 13], [30, -90], 'Coal heap', '7,700 t a day'], focus: [40, 40, 8] },
  { t: 'The mill', d: 'A belt lifts the coal into a bunker high up. It drops into the mill, where heavy rollers crush it to powder as fine as flour. Hot air blows the dust to the burners.', at: [[99, 24, 11], [-105, -50], 'Mill', 'coal becomes dust'], focus: [100, 25, 35] },
  { t: 'The flame', d: 'Dust and hot air meet in the furnace and burn in a second or two. Each kilogram of coal needs about 10 kilograms of air, so fans push in some <b>3,200 tonnes an hour</b>.', at: [[122, 24, 30], [-150, -70], 'Furnace', 'far above 1,000 °C'], focus: [122, 24, 45] },
  { t: 'Walls made of water', d: 'The furnace walls are steel tubes, welded side by side. Water is pumped through them from below. It takes up the heat of the flame and turns to steam on the way up.', at: [[111, 24, 52], [-120, -40], 'Tube walls', 'water becomes steam'], focus: [120, 24, 50] },
  { t: 'The superheater', d: 'Hanging bundles of tubes heat the steam again, now far above boiling. At Neurath it leaves with <b>600 °C and 272 bar</b>, more than a hundred times the pressure in a car tyre.', at: [[122, 24, 74], [-140, -50], 'Superheater', '600 °C, 272 bar'], focus: [122, 24, 65] },
  { t: 'The first turbine', d: 'The steam rushes through rows of blades and turns the shaft. In this high-pressure part it falls from 272 to 59 bar and cools from 600 to 356 °C.', at: [[128, 92, 27], [-150, -130], 'High pressure', '272 → 59 bar'], focus: [135, 80, 25] },
  { t: 'Back to the fire, and on', d: 'The cooled steam returns to the boiler, is reheated to 605 °C and goes through the next two parts. It swells enormously, so the last wheels are the largest, with blades over a metre long.', at: [[182, 92, 33], [60, -150], 'Low pressure', 'down to 0.05 bar'], focus: [160, 80, 28] },
  { t: 'The condenser', d: 'Under the last wheels cold tubes turn the steam back to water at about 32 °C. The volume collapses, a near-vacuum forms, and that pulls the steam harder through the turbine. A pump sends the water back to the boiler.', at: [[176, 104, 6], [-110, 45], 'Condenser', '32 °C, near-vacuum'], focus: [165, 90, 12] },
  { t: 'The cooling tower', d: 'The cooling water has taken over the waste heat, about as much as the plant makes in electricity. It rains down inside the tower, a little evaporates, and moist air rises without any fan. The cloud on top is water.', at: [[282, 30, 60], [-125, -75], 'Cooling tower', '170 m high at Neurath'], focus: [270, 40, 50] },
  { t: 'Electricity', d: 'On the same shaft sits the generator, 50 turns a second. The transformer raises the voltage from some 20,000 to 30,000 volts up to 380,000 for the long line. <b>1,000 MW</b> leave the plant.', at: [[222, 92, 30], [30, -165], 'Generator', '1,000 MW to the grid'], focus: [240, 85, 20] },
  { t: 'Smoke, first wash: nitrogen oxides', d: 'Now the smoke. While it is still 250 to 430 °C hot, a little ammonia is sprayed in. In a honeycomb of catalyst it turns nitrogen oxides into plain nitrogen and water.', at: [[156, 36, 66], [80, -85], 'DeNOx catalyst', 'about 350 °C'], focus: [150, 24, 55] },
  { t: 'Second: the dust', d: 'In the electrostatic filter, wires under high voltage charge the ash grains and plates attract them. Hammers knock the ash into hoppers: some 32 tonnes an hour if the coal holds 10 percent ash.', at: [[187, 40, 30], [15, -125], 'Electrostatic filter', '32 t of ash an hour'], focus: [185, 24, 25] },
  { t: 'Third: the sulphur, and what is left', d: 'A rain of ground limestone washes out the sulphur dioxide and becomes gypsum for plasterboard, nearly 14 tonnes an hour. What leaves is nitrogen, water vapour and <b>755 tonnes of CO2 an hour</b>. No step has touched that.', at: [[219, 24, 50], [-10, -110], 'Sulphur washer', 'CO2 goes on: 755 t an hour'], focus: [235, 24, 40] },
];
export default async function (el, K) {
  const { c, mix, s } = K, heat = c.heat;
  const scene = (W, add, each) => {
    const { box, cyl, poly, line, room, wheel, barrel, flow, p3, D, edge } = W, coal = '#3b4247', steel = '#dfe4e4', wall = '#eef0ef', water = c.b, hot = c.a, smoke = '#8b8f8e';
    add([], poly([[-8, -8, 0], [326, -8, 0], [326, 122, 0], [-8, 122, 0]], c.soft, { stroke: c.line }));
    // rails and wagons, heap
    add([0], [R(2, (i) => line([[-6, 71 + i * 6, 0.2], [64, 71 + i * 6, 0.2]], edge, 1.2)), R(12, (i) => line([[-4 + i * 6, 69, 0.1], [-4 + i * 6, 79, 0.1]], mix(c.line, c.mut, 0.4), 1.4))]);
    const heap = (x, y, w, d, h) => { const a = [x, y, 0], b = [x + w, y, 0], e = [x + w, y + d, 0], f = [x, y + d, 0], r = [x + d * 0.45, y + d / 2, h], q = [x + w - d * 0.45, y + d / 2, h]; return [poly([a, b, q, r], mix(coal, '#ffffff', 0.12)), poly([f, e, q, r], coal), poly([b, e, q], mix(coal, '#000000', 0.25)), R(26, (i) => { const u = ((i * 37) % 100) / 100, v = ((i * 61) % 100) / 100; return line([[x + 10 + u * (w - 26), y + d * (0.6 + v * 0.36), h * 0.8 * (1 - v)], [x + 11.4 + u * (w - 26), y + d * (0.6 + v * 0.36), h * 0.8 * (1 - v)]], mix(coal, '#ffffff', 0.35), 1); })]; };
    add([0], heap(2, 6, 56, 38, 15));
    add([0], R(3, (i) => [box(-3 + i * 21, 70, 2.5, 19, 8, 7.5, '#c9a08b'), poly([[-2 + i * 21, 71, 10], [15 + i * 21, 71, 10], [15 + i * 21, 77, 10], [-2 + i * 21, 77, 10]], coal), R(2, (j) => cyl(0.5 + i * 21 + j * 12, 78, 1.3, 0.2, 1.8, '#9aa3a4'))]));
    // boiler house
    add([1, 2, 3, 4], [room(90, 2, 0, 52, 44, 104, wall), R(4, (i) => line([[90, 2, 20 + i * 21], [142, 2, 20 + i * 21]], mix(c.line, c.mut, 0.2), 0.8)), R(4, (i) => line([[90, 2, 20 + i * 21], [90, 46, 20 + i * 21]], mix(c.line, c.mut, 0.2), 0.8))]);
    // belt
    add([1], [R(4, (i) => { const t = (i + 0.6) / 4.6, x = 52 + t * 40, z = 4 + t * 62; return line([[x, 25, 0], [x, 25, z]], edge, 1.4); }), poly([[50, 22, 3], [94, 22, 68], [94, 28, 68], [50, 28, 3]], '#cfd6d6')]);
    add([1], flow([[50, 25, 4], [94, 25, 69]], coal, 4), 'glow');
    // bunker, mill
    add([1], [poly([[94, 30, 66], [105, 30, 66], [101, 30, 52], [98, 30, 52]], '#cdd4d4'), poly([[94, 20, 66], [105, 20, 66], [105, 30, 66], [94, 30, 66]], coal), poly([[105, 20, 66], [105, 30, 66], [101, 30, 52], [101, 25, 52]], '#b5bebe'), line([[99.5, 28, 52], [99.5, 28, 13]], edge, 2.4), cyl(99.5, 25, 6, 0, 9, '#cfd6d6'), cyl(99.5, 25, 4, 9, 4, '#dfe4e4')]);
    add([1], [flow([[99.5, 28, 51], [99.5, 28, 13]], coal, 3), flow([[104, 28, 6], [110, 28, 6], [110, 28, 24], [114, 28, 26]], mix(coal, '#ffffff', 0.2), 3)], 'glow');
    // furnace, cut open
    const X = 112, Y = 12, FW = 24, FD = 26, tube = (on) => [R(12, (i) => line([[X + 1 + i * 2, Y, 8], [X + 1 + i * 2, Y, 94]], on, 1)), R(12, (i) => line([[X, Y + 1 + i * 2.1, 8], [X, Y + 1 + i * 2.1, 94]], on, 1))];
    add([1, 2, 3, 4], [room(X, Y, 8, FW, FD, 86, '#e2e6e5', 1), tube(mix(c.line, c.mut, 0.35)), poly([[X, Y, 8], [X + FW, Y, 8], [X + FW / 2 + 2, Y + FD / 2, 2], [X + FW / 2 - 2, Y + FD / 2, 2]], '#cdd4d4'), poly([[X, Y + FD, 8], [X + FW, Y + FD, 8], [X + FW / 2 + 2, Y + FD / 2, 2], [X + FW / 2 - 2, Y + FD / 2, 2]], '#bcc5c5')]);
    add([3], [tube(mix(water, '#ffffff', 0.25)), R(6, (i) => flow([[X + 3 + i * 4, Y, 9], [X + 3 + i * 4, Y, 93]], i % 2 ? water : mix(water, hot, 0.5), 2)), R(3, (i) => flow([[X, Y + 5 + i * 8, 9], [X, Y + 5 + i * 8, 93]], water, 2))], 'only');
    // flame
    const fl = R(9, (i) => s('path', { fill: heat([900, 1200, 1500, 1000, 1300, 1700, 1100, 1500, 1900][i]), 'fill-opacity': 0.85 })), fg = s('g', {}, fl);
    each((t) => fl.forEach((q, i) => { const lv = Math.floor(i / 3), cx = X + 6 + (i % 3) * 6, m = Math.sin(t * (2 + (i % 4) * 0.4) + i * 1.7), h = (30 - lv * 7) + m * 3.5, w = 6.5 - lv * 1.5, y0 = Y + 16, z0 = 14 + lv * 2, A = [[cx - w, y0, z0], [cx - w * 0.9, y0, z0 + h * 0.4], [cx - w * 0.3 + m, y0, z0 + h * 0.75], [cx + m * 1.4, y0, z0 + h], [cx + w * 0.35 + m, y0, z0 + h * 0.7], [cx + w * 0.9, y0, z0 + h * 0.35], [cx + w * 0.8, y0, z0]].map(p3); q.setAttribute('d', `M${A[0]}Q${A[1]} ${A[2]}T${A[3]}Q${A[4]} ${A[5]}T${A[6]}Z`); }));
    add([1, 2, 3, 4], fg, 'glow');
    add([2, 3, 4], flow([[X + 12, Y + 16, 48], [X + 12, Y + 16, 88], [X + FW, Y + 16, 88]], heat(900), 3.5), 'glow');
    // tube bundles
    const bundle = (z, col, W0) => { const q = []; R(7, (i) => q.push([X + 3 + i * 3, Y + 18, i % 2 ? z : z + 8], [X + 3 + i * 3 + 3 * (i < 6 ? 1 : 0), Y + 18, i % 2 ? z : z + 8].map((v, j) => v))); const p = []; for (let i = 0; i < 7; i++) { const x = X + 3 + i * 3; p.push([x, Y + 18, i % 2 ? z + 8 : z], [x, Y + 18, i % 2 ? z : z + 8]); } return line(p, col, W0); };
    add([4], [bundle(56, mix(steel, c.ink, 0.35), 3.4), bundle(68, mix(steel, c.ink, 0.35), 3.4), bundle(80, mix(steel, c.ink, 0.35), 3.4)]);
    add([4, 6], [bundle(56, heat(620), 3), bundle(68, heat(500), 3)], 'glow'); add([4], bundle(80, mix(water, hot, 0.35), 3), 'glow');
    // smoke side
    add([10], [box(136, 22, 84, 14, 12, 7, steel), box(148, 14, 40, 16, 22, 44, steel), R(4, (i) => poly([[149.5, 36.1, 46 + i * 8], [162.5, 36.1, 46 + i * 8], [162.5, 36.1, 51.5 + i * 8], [149.5, 36.1, 51.5 + i * 8]], '#c3cbcb')), box(150, 16, 14, 12, 18, 26, '#d3dada')]);
    add([10], [R(4, (i) => [poly([[149.5, 36.2, 46 + i * 8], [162.5, 36.2, 46 + i * 8], [162.5, 36.2, 51.5 + i * 8], [149.5, 36.2, 51.5 + i * 8]], mix(c.d, '#ffffff', 0.25)), R(6, (j) => line([[151.4 + j * 1.9, 36.3, 46 + i * 8], [151.4 + j * 1.9, 36.3, 51.5 + i * 8]], c.d, 1))]), flow([[136, 34.4, 88], [156, 36.4, 87], [156, 36.4, 20], [172, 36.4, 20]], heat(350), 4)], 'only');
    add([11], [box(162, 18, 14, 10, 14, 10, steel), R(3, (i) => { const x = 173 + i * 10; return [poly([[x, 40, 12], [x + 9, 40, 12], [x + 5.5, 34, 2], [x + 3.5, 34, 2]], '#bcc5c5'), poly([[x + 9, 12, 12], [x + 9, 40, 12], [x + 5.5, 34, 2], [x + 5.5, 30, 2]], '#aab4b4')]; }), box(172, 10, 12, 31, 30, 18, steel)]);
    add([11], [R(10, (i) => line([[174 + i * 3, 40.2, 13.5], [174 + i * 3, 40.2, 28.5]], mix(c.b, c.ink, 0.1), 2)), R(9, (i) => line([[175.5 + i * 3, 40.2, 14.5], [175.5 + i * 3, 40.2, 27.5]], c.d, 0.9)), R(3, (i) => flow([[177.5 + i * 10, 40.4, 13], [177.5 + i * 10, 35, 1]], '#6d6660', 2.4, { v: 14 })), flow([[162, 34, 20], [172, 41, 20], [203, 41, 20], [208, 30, 20]], smoke, 3.6)], 'only');
    add([12], [box(203, 18, 14, 7, 12, 10, steel), cyl(219, 24, 10, 0, 50, steel), box(227, 20, 40, 30, 8, 7, steel)]);
    const drops = R(16, (i) => s('circle', { r: 1.5, fill: c.b })), win = [[213.5, 33.6, 8], [226.5, 31, 8], [226.5, 31, 42], [213.5, 33.6, 42]];
    each((t) => drops.forEach((d, i) => { const q = p3([214.5 + ((i * 7) % 12), 33.4 - ((i * 7) % 12) * 0.18, 41 - ((t * 14 + i * 9.3) % 32)]); d.setAttribute('cx', q[0].toFixed(1)); d.setAttribute('cy', q[1].toFixed(1)); }));
    add([12], [poly(win, mix(c.b, '#ffffff', 0.82)), drops, flow([[219, 32.6, 10], [219, 32.6, 44], [257, 28.4, 44]], smoke, 3.6), box(210, 44, 0, 12, 9, 3, '#f7f5ee'), flow([[216, 36, 6], [216, 47, 5]], mix(c.d, '#ffffff', 0.3), 3)], 'only');
    // cooling tower
    const Z = 96, tr = (z) => 24 + 12 * ((Z * 0.72 - z) / (Z * 0.72)) ** 2, cx = 285, cy = 30, side = (sg) => R(25, (i) => { const z = 6 + ((Z - 6) * i) / 24, q = p3([cx, cy, z]); return [q[0] + sg * tr(z) * W.unit, q[1]]; });
    W.unit = Math.hypot(...[0, 1].map((j) => p3([1, -Math.tan((Math.PI / 180) * 30), 0])[j] - p3([0, 0, 0])[j])) / Math.hypot(1, Math.tan((Math.PI / 180) * 30));
    const el2 = (z, a0, a1, r = tr(z)) => R(25, (i) => { const a = a0 + ((a1 - a0) * i) / 24; return p3([cx + r * Math.cos(a), cy + r * Math.sin(a), z]); }), A = Math.PI / 3, L = side(-1), Rr = side(1), str = (l) => l.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L');
    const id = 'ct' + Math.random().toString(36).slice(2, 7), front = el2(6, A + Math.PI / 2, A - Math.PI / 2);
    add([8, 12], [s('defs', {}, s('linearGradient', { id }, [[0, '#d5dbda'], [0.3, '#f4f5f4'], [0.62, '#e3e7e6'], [1, '#b4bdbd']].map(([o, col]) => s('stop', { offset: o, 'stop-color': col })))),
      R(15, (i) => { const a = A - Math.PI / 2 + (i * Math.PI) / 14, r = tr(6); return line([[cx + r * Math.cos(a), cy + r * Math.sin(a), 6], [cx + (r + 2) * Math.cos(a + (i % 2 ? 0.1 : -0.1)), cy + (r + 2) * Math.sin(a + (i % 2 ? 0.1 : -0.1)), 0]], edge, 1.5); }),
      s('path', { d: 'M' + str(L) + 'L' + str([...Rr].reverse()) + 'L' + str([...front].reverse()) + 'Z', fill: `url(#${id})`, stroke: edge, 'stroke-width': 1 }), s('path', { d: 'M' + str(el2(Z, 0, 2 * Math.PI)) + 'Z', fill: '#98a3a3', stroke: edge, 'stroke-width': 1 })]);
    const wn = (zz, a) => { const r = tr(zz); return [cx + r * Math.cos(a), cy + r * Math.sin(a), zz]; }, w0 = A - 0.75, w1 = A + 0.75, rain = R(34, () => s('path', { stroke: c.b, 'stroke-width': 1.6, 'stroke-linecap': 'round', fill: 'none' }));
    each((t) => rain.forEach((q, i) => { const a = w0 + 0.08 + ((i * 0.618) % 1) * (w1 - w0 - 0.16), z = 25 - ((t * 11 + i * 5.1) % 22); q.setAttribute('d', D([wn(Math.max(8, z), a), wn(Math.max(7, z - 2), a)])); }));
    add([8], [poly([...R(13, (i) => wn(7, w0 + ((w1 - w0) * i) / 12)), ...R(13, (i) => wn(32, w1 - ((w1 - w0) * i) / 12))], mix(c.b, '#ffffff', 0.86), { stroke: c.ink }), line(R(13, (i) => wn(28, w0 + ((w1 - w0) * i) / 12)), c.b, 4), rain, flow([[198, 96, 3], [262, 96, 3], [282, 62, 3]], hot, 3), flow([[296, 66, 3], [276, 104, 3], [198, 104, 3]], c.b, 3)], 'only');
    const puff = R(7, () => s('ellipse', { fill: '#ffffff', stroke: c.line })); each((t) => puff.forEach((q, i) => { const u = (t * 0.05 + i / 7) % 1, a = p3([cx + 4 + u * 22, cy, Z - 2 + u * 22]); q.setAttribute('cx', a[0]); q.setAttribute('cy', a[1]); q.setAttribute('rx', (tr(Z) * 0.62 + u * 9) * W.unit); q.setAttribute('ry', (9 + u * 4) * W.unit); q.setAttribute('opacity', (0.95 * Math.min(1, u * 5) * (1 - u)).toFixed(2)); }));
    add([8, 12], puff, 'glow');
    // turbine hall
    add([5, 6, 7, 9], [room(108, 68, 0, 128, 44, 22, wall)]);
    add([7], [box(164, 78, 0, 36, 26, 11, '#d9dfdf')]);
    add([7], [poly([[166, 104.1, 1.5], [198, 104.1, 1.5], [198, 104.1, 9.5], [166, 104.1, 9.5]], mix(c.b, '#ffffff', 0.8)), R(4, (i) => line([[166, 104.2, 2.8 + i * 1.8], [198, 104.2, 2.8 + i * 1.8]], c.b, 1.6)), R(4, (i) => flow([[171 + i * 7.5, 92, 17], [171 + i * 7.5, 104, 9]], mix(hot, '#ffffff', 0.35), 2.4))], 'only');
    add([5, 6, 7, 9], [box(114, 84, 0, 46, 16, 13, '#e4e8e7'), box(204, 82, 0, 28, 20, 13, '#e4e8e7')]);
    const ax = [92, 23], T = (x0, x1, r0, r1, n, col0, col1) => { const g = []; for (let i = 0; i < n; i++) { const u = n > 1 ? i / (n - 1) : 0, x = x0 + (x1 - x0) * u; const wh = wheel(x, ax[0], ax[1], 2.2, r0 + (r1 - r0) * u, mix(col0, col1, u), 16); g.push(wh); } return g; };
    const shell = (st) => barrel(st, ax[0], ax[1], '#d3dada', -180, 0, false);
    const shaft = (a, b) => barrel([[a, 1.6], [b, 1.6]], ax[0], ax[1], '#c2caca', -118, 62, false);
    const cold = '#dce2e2', H = heat(600), M = heat(350), C = '#cfd9dd';
    const set = (sts, x0, x1, r0, r1, n, col0, col1, st) => { add(sts, T(x0, x1, r0, r1, n, cold, cold)); add(sts, T(x0, x1, r0, r1, n, col0, col1), 'only'); add(sts, shell(st)); };
    add([5], shaft(114, 121)); set([5], 120, 134, 4, 6, 6, H, M, [[118.5, 6], [136, 8]]);
    add([6], shaft(136, 142)); set([6], 142, 158, 5.5, 8.5, 6, H, mix(M, C, 0.4), [[140.5, 7.5], [160, 10.5]]);
    add([6], shaft(160, 166)); set([6], 166, 181, 13, 7, 5, C, mix(M, C, 0.4), [[164.5, 14.5], [182, 9]]); set([6], 184, 199, 7, 13, 5, mix(M, C, 0.4), C, [[182, 9], [200.5, 14.5]]);
    add([9], shaft(200, 206)); add([9], barrel([[206, 9.5], [230, 9.5]], ax[0], ax[1], mix(c.d, '#ffffff', 0.62), -118, 62)); add([9], [R(6, (i) => line(W.ringX(209 + i * 3.6, ax[0], ax[1], 9.6, -118, 62), mix(c.d, c.ink, 0.25), 1))]);
    // steam pipes
    add([4, 5], flow([[124, 30, 60], [124, 50, 60], [124, 62, 40], [124, 92, 40], [124, 92, 30]], heat(600), 3.6, { v: 34 }), 'glow');
    add([6], [flow([[134, 92, 30], [134, 92, 46], [134, 50, 58], [131, 32, 68]], heat(356), 3, { v: 30 }), flow([[128, 32, 60], [146, 52, 52], [146, 92, 44], [146, 92, 32]], heat(605), 3.4, { v: 34 }), flow([[158, 92, 33], [158, 92, 42], [182, 92, 42], [182, 92, 32]], heat(300), 3.4, { v: 34 })], 'only');
    add([7], flow([[166, 113, 1], [102, 113, 1], [102, 60, 1], [116, 38, 9]], c.b, 3.2), 'only');
    // transformer and line
    add([9], [box(246, 84, 0, 12, 14, 11, '#d3dada'), R(3, (i) => cyl(248.5 + i * 3.6, 91, 0.9, 11, 6, '#c9a08b')), R(2, (j) => { const x = 280 + j * 34, y = 100; return [line([[x - 3, y, 0], [x, y, 40]], edge, 1.5), line([[x + 3, y, 0], [x, y, 40]], edge, 1.5), line([[x, y - 9, 30], [x, y + 9, 30]], edge, 1.5), line([[x - 2, y, 12], [x + 1.4, y, 22]], edge, 1), line([[x + 2, y, 12], [x - 1.4, y, 22]], edge, 1)]; })]);
    add([9], [flow([[230, 92, 23], [240, 92, 23], [248, 92, 17]], c.d, 3, { v: 40 }), R(3, (i) => flow([[250 + i * 3, 91, 17], [280, 91 + i * 9, 30], [297, 91 + i * 9, 27], [314, 91 + i * 9, 30]], c.d, 1.8, { v: 40 }))], 'glow');
  };
  K.stepper(el, { steps: STEPS, h: 0, draw: (stage) => plant(K, stage, { steps: STEPS, h: 520, az: 60, el: 28, zoom: 2.5, headroom: 0, label: 'A coal power plant cut open', pts: [[-8, -8, 0], [326, -8, 0], [326, 122, 0], [-8, 122, 0], [90, 2, 106], [285, 30, 116]], scene }) });
}
