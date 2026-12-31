// A concrete gravity dam with a powerhouse at its foot, cut open along the water path. Units: metres. x downstream, y across, z up. Cut at y = 60.
import { make, camera, I } from './e_iso.js';
const STEPS = [
  ['One slice through a dam', 'On the left the lake, in the middle the dam, on the right the powerhouse and the river. The slice is cut exactly where the water runs. Go on with <b>Next</b>.'],
  ['The lake: water with height', 'The surface of the lake stands about 80 metres above the river below. That difference is the <b>head</b>. It also makes pressure: every 10 metres of depth add about 1 bar, so at the foot of the dam there are about nine bar, nine times what the air presses with.'],
  ['The dam: held by its own weight', 'The water pushes sideways, and hardest at the bottom. This kind, a <b>gravity dam</b>, simply is too heavy to be moved, and that is why it is so thick at its foot. An arch dam is thinner and passes the push on to the rock on both sides.'],
  ['The intake: a rake and a gate', 'Water enters well below the surface, so that no air is sucked in. A steel <b>rack</b> holds back tree trunks and, if the bars are narrow, larger fish. Behind it a <b>gate</b> can drop and shut off the pipe.'],
  ['The penstock: a pipe under pressure', 'The <b>penstock</b> is a steel pipe, here 8 metres wide. The water does not speed up much on its way down, because the pipe is always full. The height turns into pressure instead.'],
  ['The spiral case: round the wheel', 'The pipe winds around the turbine like a snail shell and becomes narrower. So every side of the wheel gets the same amount of water. A ring of movable <b>guide vanes</b> inside it opens and closes: this is the tap that sets the power.'],
  ['The runner: water pushes steel', 'The curved blades of the <b>runner</b> bend the stream, and the stream pushes back on them. The wheel turns once or twice a second. Large ones pass on more than nine tenths of the energy in the water.'],
  ['The draft tube: slowing down', 'Below the wheel the pipe widens. The water slows, and the pressure under the wheel drops, which draws on it from below. So the last metres down to the river count as well.'],
  ['Shaft and generator', 'An upright shaft carries the turning up into the hall. There the <b>rotor</b>, a wheel with strong magnets on its rim, runs inside a ring of copper coils. In the coils a voltage appears, usually of 10,000 to 20,000 volts. It is slow and very wide, since the wheel is slow too.'],
  ['The transformer', 'It lifts the voltage to 110,000 volts or much more, so that less is lost on the long line. From here the electricity leaves, and only a cable or a line of pylons shows that anything is made here.'],
  ['The river: nothing used up', 'The same amount of water flows out as came in, warmer by about two hundredths of a degree. The sum for this drawing: 300 m³ per second × 80 metres × 9.81 × 0.9 = <b>212 MW</b> from one machine.'],
  ['The spillway: the way for the flood', 'If the lake is full and more comes, gates open beside the powerhouse. The water shoots down a smooth concrete slide and is thrown upwards at its end, so that it loses its force in the air and not in the rock under the dam.'],
];
export default async function (el, K) {
  const { s, c, txt, mix } = K, W = 860, H = 600;
  K.stepper(el, { steps: STEPS.map(([t, d]) => ({ t, d })), draw(stage) {
    const P = I.fitProjection([[-10, 60, -46], [262, 60, -46], [262, -50, 20], [-10, -50, 108], [-10, 60, 108], [90, -50, 122]], W, H, { pad: 14, azimuth: 66, elevation: 24 });
    const M = make(K, P), { at, poly, box, cyl, prismY } = M, Y1 = 60, Y0 = -50, F = (x, z, y = Y1) => [x, y, z];
    const conc = mix(c.ink, '#ffffff', 0.8), concCut = mix(c.ink, '#ffffff', 0.7), rock = mix(mix(c.d, c.ink, 0.35), '#ffffff', 0.62), water = mix(c.b, '#ffffff', 0.5), wdeep = mix(c.b, '#ffffff', 0.28), steel = mix(c.ink, '#ffffff', 0.55), wall = mix(c.d, '#ffffff', 0.78);
    const svg = s('svg', { viewBox: `0 0 ${W} ${H}`, width: '100%', role: 'img', 'aria-label': 'Isometric cutaway of a concrete dam with penstock, turbine, generator and spillway' }), art = s('g', {}), over = s('g', {}); svg.append(art, over); stage.append(svg);
    const add = (...k) => art.append(...k.flat(3)), line = (pts, a) => poly(pts, { open: true, stroke: M.EDGE, 'stroke-width': 1, ...a });
    // rock, back part first
    add(prismY([[-10, -46], [262, -46], [262, -8], [214, -8], [214, -4], [150, -4], [150, 0], [-10, 0]], Y0, Y1, rock, { cap: mix(rock, c.ink, 0.06) }));
    for (let i = 0; i < 26; i++) { const x = -4 + ((i * 47) % 258), z = -42 + ((i * 13) % 26); add(line([F(x, z), F(x + 5, z + 1.6)], { stroke: mix(rock, c.ink, 0.35), 'stroke-width': 0.9 })); }
    // river below, behind the powerhouse and beside it
    add(prismY([[150, -4], [262, -4], [262, 12], [150, 12]], Y0, -2, water, { edge: mix(c.b, c.ink, 0.2) }));
    // lake
    add(prismY([[-10, 0], [73, 0], [73, 92], [-10, 92]], Y0, Y1, water, { cap: mix(c.b, '#ffffff', 0.42), edge: mix(c.b, c.ink, 0.2) }));
    [22, 46, 70].forEach((z, i) => add(line([F(-10, z), F(72, z)], { stroke: mix(c.b, '#ffffff', 0.62), 'stroke-width': 0.8, 'stroke-dasharray': '2 7' })));
    for (let i = 0; i < 9; i++) { const y = -42 + i * 11.5, x = 2 + ((i * 23) % 46); add(line([[x, y, 92], [x + 14, y, 92]], { stroke: '#ffffff', 'stroke-width': 1.3, opacity: 0.7 })); }
    // dam: side bay, spillway bay, main bay (far to near)
    const dam = [[73, -4], [155, -4], [155, 6], [86, 90], [86, 100], [73, 100]], spill = [[73, -4], [176, -4], [176, 14], [168, 9], [154, 9], [140, 17], [96, 76], [88, 84], [80, 86], [73, 82]];
    add(prismY(dam, Y0, -46, conc)); add(prismY(spill, -46, -8, mix(conc, '#ffffff', 0.25)));
    const flood = s('g', {}); [-43, -30, -17].forEach((y) => { const a = [[73, 88], [81, 88.6], [89, 86], [97, 78], [141, 19.5], [154, 11.5], [168, 11.5], [176, 16], [186, 21], [197, 19], [207, 12]]; const strip = [...a.map(([x, z]) => [x, y, z]), ...[...a].reverse().map(([x, z]) => [x, y + 9, z])]; flood.append(poly(strip, { fill: mix(c.b, '#ffffff', 0.35), opacity: 0.92, stroke: c.b, 'stroke-width': 0.8 })); for (const q of [2.5, 6]) flood.append(line(a.map(([x, z]) => [x, y + q, z]), { class: 'fl', stroke: '#ffffff', 'stroke-width': 1.7, 'stroke-dasharray': '9 8' })); });
    add(flood); const gates = s('g', {}); add(gates);
    [-46, -33, -20, -7].forEach((y) => add(prismY([[76, 82], [94, 78], [94, 84], [90, 112], [76, 112]], y - 1.2, y + 1.2, conc))); add(box(75, -48, 112, 12, 43, 2.5, mix(conc, '#ffffff', 0.3)));
    const gateAt = (up) => gates.replaceChildren(...[-43.6, -30.6, -17.6].map((y) => poly([[80, y, 85 + up], [80, y + 9.6, 85 + up], [82, y + 9.6, 98 + up], [82, y, 98 + up]], { fill: c.a, stroke: M.EDGE, 'stroke-width': 1 })));
    add(prismY(dam, -8, Y1, conc, { cap: concCut }));
    // road and rail on the crest, joints on the slope
    for (let y = -6; y <= 58; y += 8) add(line([[85.4, y, 100], [85.4, y, 104]], { 'stroke-width': 1 })); add(line([[85.4, -6, 104], [85.4, 58, 104]], { 'stroke-width': 1.2 }), line([[79.5, -6, 100.1], [79.5, 58, 100.1]], { stroke: '#ffffff', 'stroke-width': 1.2, 'stroke-dasharray': '6 5' }));
    for (const y of [9, 26, 43]) add(line([[86, y, 90], [155, y, 6]], { stroke: mix(conc, c.ink, 0.22) }));
    for (let i = 0; i < 40; i++) { const u = (i * 0.618) % 1, v = (i * 0.383) % 1, z = 4 + v * 80, x1 = 76, x2 = 86 + ((90 - z) / 84) * 69 - 4; add(s('circle', { cx: at(F(x1 + u * (x2 - x1), z))[0], cy: at(F(0, z))[1] + (at(F(x1 + u * (x2 - x1), z))[1] - at(F(0, z))[1]), r: 0.5 + (i % 3) * 0.45, fill: mix(conc, c.ink, 0.42) })); }
    add(poly([F(79, 26), F(79, 31), F(81, 33), F(83, 31), F(83, 26)], { fill: mix(c.ink, '#ffffff', 0.35), stroke: M.EDGE })); // inspection gallery
    // powerhouse: lower concrete block and hall
    const X0 = 150, X1 = 214, YB = 4;
    add(prismY([[X0, -30], [X1, -30], [X1, 26], [X0, 26]], YB, Y1, conc, { cap: concCut }));
    const open = (pts, col, a = {}) => poly(pts.map(([x, z]) => F(x, z)), { fill: col, stroke: M.EDGE, 'stroke-width': 1.3, ...a });
    // hall: floor, back wall, left wall, then roof
    add(poly([[X0, YB, 26], [X1, YB, 26], [X1, YB, 66], [X0, YB, 66]], { fill: wall, stroke: M.EDGE }), poly([[X0, YB, 26], [X0, Y1, 26], [X0, Y1, 66], [X0, YB, 66]], { fill: mix(wall, c.ink, 0.1), stroke: M.EDGE }), poly([[X0, YB, 26], [X1, YB, 26], [X1, Y1, 26], [X0, Y1, 26]], { fill: mix(wall, '#ffffff', 0.4), stroke: M.EDGE }));
    for (let i = 0; i < 4; i++) add(poly([[X0 + 8 + i * 13.5, YB, 44], [X0 + 16 + i * 13.5, YB, 44], [X0 + 16 + i * 13.5, YB, 57], [X0 + 8 + i * 13.5, YB, 57]], { fill: mix(c.b, '#ffffff', 0.72), stroke: M.EDGE, 'stroke-width': 0.8 }));
    // a second machine further back
    add(cyl(182, 18, 26, 13, 6, mix(steel, '#ffffff', 0.5)), cyl(182, 18, 32, 6, 4, mix(c.d, '#ffffff', 0.4)));
    // crane
    add(box(X0 + 1, 24, 58, X1 - X0 - 2, 4, 4, c.d), box(178, 22, 55, 8, 8, 3, steel), line([[182, 27, 55], [182, 27, 46]], { 'stroke-width': 1.4 }));
    // water way in the cut face
    const pipeUp = [[73, 62], [84, 62], [92, 58], [146, 15.5], [152, 13], [168, 13]], pipeDn = [[168, 5], [150, 5], [141, 8.5], [87, 50], [82, 53], [73, 53]];
    const pen = open([...pipeUp, ...pipeDn], wdeep, { stroke: steel, 'stroke-width': 3 }); add(pen);
    const spiral = s('g', {}, open([[158, 14.5], [206, 14.5], [208, 9], [206, 3.5], [158, 3.5]], mix(c.b, '#ffffff', 0.38), { stroke: steel, 'stroke-width': 2.4 })); add(spiral);
    const draft = open([[171, 3.5], [193, 3.5], [195, -8], [200, -15], [214, -17], [232, -17], [232, -4], [214, -4], [214, -26], [190, -26], [177, -20], [172, -10]], wdeep, { stroke: 'none' });
    const draftD = [[171, 3.5], [193, 3.5], [194, -6], [199, -10], [214, -8], [214, -27], [186, -27], [174, -19]]; const dr = open(draftD, wdeep, { stroke: steel, 'stroke-width': 2.4 }); add(dr);
    // river in front, joined to the draft tube
    add(prismY([[214, -27], [226, -27], [238, -8], [262, -8], [262, 12], [214, 12]], -2, Y1, water, { cap: mix(c.b, '#ffffff', 0.42), edge: mix(c.b, c.ink, 0.2) }));
    add(line([F(214, 26), F(214, -8)], { 'stroke-width': 2 }), poly([F(214, -9), F(214, -26), F(215.4, -26), F(215.4, -9)], { fill: mix(c.b, '#ffffff', 0.4) }));
    // gate and rack at the intake
    const rack = s('g', {}, poly([F(66, 68), F(73, 72), F(73, 44), F(66, 48)], { fill: 'none', stroke: c.ink, 'stroke-width': 1.6 })); for (let z = 49; z < 68; z += 2.6) rack.append(line([F(66, z), F(73, z + (z - 58) * 0.35)], { stroke: c.ink, 'stroke-width': 1.3 })); add(rack);
    add(open([[77, 100], [80, 100], [80, 62], [77, 62]], mix(c.b, '#ffffff', 0.75), { 'stroke-width': 0.9 })); const gate = open([[77.4, 76], [79.6, 76], [79.6, 64], [77.4, 64]], c.a, { 'stroke-width': 1 }); add(line([F(78.5, 76), F(78.5, 103)], { 'stroke-width': 1.6 }), gate, box(75.5, 54, 100, 6, 6, 5, c.d));
    // turbine
    const vanes = s('g', {}); for (const x of [164, 169, 195, 200]) vanes.append(open([[x - 0.9, 14], [x + 0.9, 14], [x + 0.9, 4], [x - 0.9, 4]], c.a, { 'stroke-width': 0.8 })); add(vanes);
    const runner = s('g', {}); add(runner); const shaft = s('g', {}); add(shaft);
    // stator and rotor of the generator, cut in half: near half taken away
    const gen = s('g', {}); add(gen); const cx = 182, cy = Y1, half = (r, a0, a1, z) => Array.from({ length: 25 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / 24; return [cx + r * Math.cos(a), cy + r * Math.sin(a), z]; });
    const ringBack = (r0, r1, z0, z1, col) => s('g', {}, poly([...half(r0, -Math.PI, 0, z0), ...half(r0, 0, -Math.PI, z1)], { fill: M.tone(col, -0.14), stroke: M.EDGE, 'stroke-width': 0.8 }), poly([...half(r1, -Math.PI, 0, z1), ...half(r0, 0, -Math.PI, z1)], { fill: M.tone(col, 0.3), stroke: M.EDGE, 'stroke-width': 0.8 }), [-1, 1].map((q) => open([[cx + q * r0, z0], [cx + q * r1, z0], [cx + q * r1, z1], [cx + q * r0, z1]], col)));
    add(ringBack(22, 26, 26, 41, mix(steel, '#ffffff', 0.35)), ringBack(18.5, 21.6, 28, 39, mix(c.a, '#ffffff', 0.15)));
    const rotor = s('g', {}); add(rotor);
    function turn(a) {
      // rotor rim seen from inside the cut: back half with magnet poles, near half drawn as section
      const k = [], r = 17.4, z0 = 28.5, z1 = 38.5; k.push(poly([...half(r, -Math.PI, 0, z0), ...half(r, 0, -Math.PI, z1)], { fill: mix(c.d, '#ffffff', 0.35), stroke: M.EDGE, 'stroke-width': 0.8 }));
      for (let i = 0; i < 20; i++) { let q = (a + (i * Math.PI) / 10) % (2 * Math.PI); if (q < 0) q += 2 * Math.PI; if (q > Math.PI && q < 2 * Math.PI - 0.12) { const X = (g, z) => [cx + r * Math.cos(g), cy + r * Math.sin(g), z]; k.push(poly([X(q, z0 + 1), X(q + 0.12, z0 + 1), X(q + 0.12, z1 - 1), X(q, z1 - 1)], { fill: i % 2 ? c.ink : c.paper, stroke: M.EDGE, 'stroke-width': 0.5 })); } }
      const arm = (g) => [cx + 15 * Math.cos(g), cy + 15 * Math.sin(g), 34]; for (let i = 0; i < 6; i++) { const g = a + (i * Math.PI) / 3; if (Math.sin(g) < 0.05) k.push(line([[cx, cy, 34], arm(g)], { stroke: c.ink, 'stroke-width': 4 }), line([[cx, cy, 34], arm(g)], { stroke: c.d, 'stroke-width': 2.4 })); }
      rotor.replaceChildren(...k);
      const u = []; const R0 = 11, R1 = 9; u.push(open([[171.5, 13.5], [192.5, 13.5], [191, 8], [190.5, 4], [173.5, 4], [173, 8]], mix(c.d, '#ffffff', 0.35)));
      for (let i = 0; i < 13; i++) { const g = a + (i * 2 * Math.PI) / 13; if (Math.sin(g) > 0) { const x = Math.cos(g), x2 = Math.cos(g + 0.55); u.push(line([F(cx + 10.3 * x, 13.2), F(cx + 9.6 * Math.cos(g + 0.2), 8.5), F(cx + 8.3 * x2, 4.3)], { stroke: mix(c.d, c.ink, 0.65), 'stroke-width': 1.6 })); } }
      runner.replaceChildren(...u);
      shaft.replaceChildren(open([[179.6, 13.5], [184.4, 13.5], [184.4, 40], [179.6, 40]], c.d), ...[0, 1, 2, 3].map((i) => { const g = a + (i * Math.PI) / 2; return Math.sin(g) > 0 ? line([F(cx + 2.3 * Math.cos(g), 14), F(cx + 2.3 * Math.cos(g), 39.6)], { stroke: mix(c.d, c.ink, 0.5), 'stroke-width': 1.1 }) : null; }).filter(Boolean));
    }
    add(shaft, box(177, 56, 40, 10, 7, 4, mix(steel, '#ffffff', 0.4)));
    // roof
    add(prismY([[X0 - 2, 66], [X1 + 2, 66], [X1 + 2, 69], [X0 - 2, 69]], YB - 2, Y1, conc, { cap: concCut })); add(poly([[X1, YB, 26], [X1, Y1, 26], [X1, Y1, 66], [X1, YB, 66]], { fill: 'none', stroke: M.EDGE, 'stroke-width': 1 }));
    // deck with transformer, line
    add(prismY([[214, 20], [236, 20], [236, 24], [214, 24]], 10, 52, conc)); for (const y of [12, 48]) add(box(232, y, 12, 2.5, 2.5, 8, conc));
    const trafo = s('g', {}, box(218, 24, 24, 13, 15, 13, mix(c.a, '#ffffff', 0.35)), Array.from({ length: 5 }, (_, i) => line([[231, 25.5 + i * 3, 25], [231, 25.5 + i * 3, 35.5]], { stroke: M.EDGE, 'stroke-width': 0.8 })), [27, 31, 35].map((y) => [cyl(224, y, 37, 1.1, 6, c.paper), cyl(224, y, 43, 0.6, 1, c.ink)])); add(trafo);
    const wires = [27, 31, 35].map((y, i) => line([[224, y, 44], [240, y - 34, 60 + i], [262, y - 78, 88 + i * 1.5]], { stroke: c.a, 'stroke-width': 1.7 })), sparks = [27, 31, 35].map((y, i) => line([[224, y, 44], [240, y - 34, 60 + i], [262, y - 78, 88 + i * 1.5]], { class: 'el', stroke: c.paper, 'stroke-width': 1.6, 'stroke-dasharray': '3 12' }));
    add(line([F(208, 34, 56), [214, 50, 34], [219, 36, 34]], { stroke: c.a, 'stroke-width': 2.4 }), wires, sparks);
    // moving water along the way
    const fl = (pts, k) => { const p = line(pts.map(([x, z]) => F(x, z)), { class: 'fw', stroke: '#ffffff', 'stroke-width': 2, 'stroke-dasharray': '8 9', opacity: 0.95 }); p._k = k; return p; };
    const flows = [fl([[14, 58], [46, 57], [70, 57.5]], 3), fl([[73, 59.5], [84, 59], [91, 55], [145, 13], [152, 10.5], [161, 10.5]], 4), fl([[73, 56], [83, 55.7], [89, 52], [143, 10.7], [151, 7.5], [161, 7.5]], 4), fl([[178, 2], [180, -9], [187, -18], [198, -22], [216, -21], [232, -8], [258, -2]], 7), fl([[187, 2], [189, -8], [196, -14], [214, -14], [230, 0], [258, 4]], 7)]; add(flows);
    // a person on the hall floor for scale
    add(box(160, 50, 26, 1, 0.8, 1.3, c.ink), cyl(160.5, 50.4, 27.3, 0.35, 0.4, c.ink));
    // ---- highlights: outline in the accent, label
    const HL = { 1: ['Lake', [-6, 78], [[-10, 0], [73, 0], [73, 92], [-10, 92]]], 2: ['Gravity dam', [92, 30], dam], 3: ['Rack and gate', [40, 80], [[65, 74], [81, 78], [81, 44], [65, 46]]], 4: ['Penstock', [118, 52], [...pipeUp, ...pipeDn]], 5: ['Spiral case', [206, 19], [[157, 15.5], [207, 15.5], [209, 9], [207, 2.5], [157, 2.5]]], 6: ['Runner', [196, 19], [[171, 14.5], [193, 14.5], [191.5, 3], [172.5, 3]]], 7: ['Draft tube', [204, -31], draftD], 8: ['Generator', [153, 47], null], 9: ['Transformer', [240, 45], null], 10: ['River below', [222, 17], [[214, -27], [226, -27], [238, -8], [262, -8], [262, 12], [214, 12]]], 11: ['Spillway', [112, 88], null] };
    // frames: centre x, z on the cut plane and width in units of the picture
    const cam = { 3: [80, 62, 420], 4: [116, 34, 640], 5: [182, 14, 400], 6: [182, 12, 330], 7: [200, -4, 430], 8: [182, 34, 400], 9: [222, 34, 430], 11: [150, 74, 620] };
    let step = 0, ch = null, label = null, hd = null, ups = 0; const C = camera(svg, W, H, () => put());
    function put() { if (!label) return; const vb = svg.viewBox.baseVal, k = vb.width / Math.max(300, svg.clientWidth || 700); label.n.setAttribute('font-size', 15 * k); label.n.setAttribute('stroke-width', 5 * k); if (ch) ch.setAttribute('stroke-width', 3 * k); if (hd) { hd.setAttribute('font-size', 15 * k); hd.setAttribute('stroke-width', 5 * k); } }
    const headLine = s('g', { display: 'none' }); art.append(headLine); headLine.append(line([F(-6, 92, 64), F(258, 92, 64)], { stroke: c.a, 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }), line([F(250, 12, 64), F(250, 92, 64)], { stroke: c.a, 'stroke-width': 2.2 }), line([F(247, 86, 64), F(250, 92, 64), F(253, 86, 64)], { stroke: c.a, 'stroke-width': 2.2 }), line([F(247, 18, 64), F(250, 12, 64), F(253, 18, 64)], { stroke: c.a, 'stroke-width': 2.2 }));
    const loop = { t: 0 };
    K.loop(stage, (t, dt) => { turn(-t * 1.3); flows.forEach((f) => f.setAttribute('stroke-dashoffset', -t * 26)); art.querySelectorAll('.fl').forEach((f) => f.setAttribute('stroke-dashoffset', -t * 60)); sparks.forEach((f) => f.setAttribute('stroke-dashoffset', -t * 40)); const want = step === 11 ? 12 : 0; if (Math.abs(want - ups) > 0.05) { ups += (want - ups) * Math.min(1, dt * 2.5); gateAt(ups); flood.setAttribute('opacity', Math.max(0, (ups - 3) / 9)); } });
    gateAt(0); flood.setAttribute('opacity', 0); turn(0);
    let first = true;
    return (i) => {
      step = i; if (K.still()) { ups = i === 11 ? 12 : 0; gateAt(ups); flood.setAttribute('opacity', ups / 12); }
      over.replaceChildren(); ch = label = hd = null; headLine.setAttribute('display', i === 1 || i === 10 ? '' : 'none');
      flows.forEach((f) => f.setAttribute('opacity', i === 0 || i >= f._k ? 0.95 : 0)); const e = i === 0 || i >= 9; wires.forEach((x) => x.setAttribute('opacity', e ? 1 : 0.35)); sparks.forEach((x) => x.setAttribute('opacity', e ? 1 : 0));
      const q = HL[i]; if (q) { if (q[2]) { ch = poly(q[2].map(([x, z]) => F(x, z)), { stroke: c.a, 'stroke-width': 3, fill: 'none' }); over.append(ch); } const p = at(F(q[1][0], q[1][1], i === 11 ? -30 : i === 9 ? 30 : Y1)); label = { n: txt(p[0], p[1], q[0] + (i === 10 || i === 1 ? '' : ''), { w: 700, c: c.ink, halo: true, size: 15 }) }; over.append(label.n); }
      if (i === 1 || i === 10) { const p = at(F(253, 56, 64)); const n = txt(p[0], p[1], 'head 80 m', { w: 700, c: c.a, halo: true, size: 24 }); over.append(n); hd = n; }
      const f = cam[i], o = f ? at(F(f[0], f[1], i === 11 ? -20 : Y1)) : null; C.go(f ? [Math.max(0, Math.min(W - f[2], o[0] - f[2] / 2)), Math.max(0, Math.min(H - f[2] * H / W, o[1] - (f[2] * H) / W / 2)), f[2]] : [0, 0, W], first); first = false; put();
    };
  } });
}
