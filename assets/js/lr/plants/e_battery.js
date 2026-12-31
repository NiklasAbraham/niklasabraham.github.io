// From one battery cell to a storage station, one scene in metres, seen by a camera that moves back. Numbers: Suntech STE-5ML data sheet.
import { make, camera, I } from './e_iso.js';
const STEPS = [
  ['One cell', 'It is about as big as a thick book and holds 314 ampere-hours at 3.2 volts, so <b>1 kWh</b>: ten litres of water brought to the boil. While charging, lithium ions wander from one electrode to the other. While discharging, they wander back, and the electrons go round through the cable.'],
  ['A pack: 104 cells in a row', 'The cells are joined one behind the other, plus to minus, so that their voltages add up. They stand in two layers of 52: 104 × 3.2 = <b>333 volts</b>. A cold plate with water under them keeps all cells at nearly the same temperature. Heat ages them, and a cell much warmer than its neighbours is a warning.'],
  ['A rack: 1,331 volts of direct current', 'Four packs stand on top of each other and are again joined in a row: 416 cells, <b>1,331 volts</b>, about 418 kWh. That is as much as an average German home uses in some six weeks. The high voltage keeps the current small and the cables thin.'],
  ['A container: 5 MWh', 'Twelve racks side by side make <b>4,992 cells and about 5 MWh</b> in a steel box 6 metres long. It arrives on a lorry nearly finished. The front wall is taken away here.'],
  ['What else is in the box', 'At the end sits the <b>cooling unit</b>. A small computer, the <b>battery management</b>, measures voltage and temperature of the cells, and cuts off a rack that leaves its limits. Gas and smoke sensors, and a way for gas to escape, are there for the rare case that a cell burns. That is also why the containers stand apart.'],
  ['The inverter: from DC to AC', 'The battery gives a steady direct current. The <b>inverter</b> switches it on and off thousands of times a second, with pulses of changing width, and a coil smooths them into a wave with 50 beats a second. For charging, everything runs the other way.'],
  ['The transformer', 'The inverter gives a few hundred volts. The <b>transformer</b> beside it lifts them to around 20,000 or 30,000 volts for the cable across the field.'],
  ['The station', 'Many such groups together make a power plant. RWE is setting up 128 battery containers at Hambach for <b>236 MW and 470 MWh</b>, on three hectares (the drawing shows 18). At full power it would be empty after two hours. A larger transformer at the end lifts the voltage to that of the grid.'],
];
export default async function (el, K) {
  const { s, c, txt, mix } = K, W = 1000, H = 560;
  K.stepper(el, { steps: STEPS.map(([t, d]) => ({ t, d })), draw(stage) {
    const P = I.fitProjection([[-26, 8, 0], [40, 8, 0], [40, -42, 0], [-26, -42, 3], [34, -44, 14]], W, H, { pad: 8, azimuth: 58, elevation: 27 }), Z = 24, P2 = { ...P, scale: P.scale * Z, origin: P.origin.map((v) => v * Z) };
    const A = make(K, P), B = make(K, P2), svg = s('svg', { viewBox: `0 0 ${W} ${H}`, width: '100%', role: 'img', 'aria-label': 'Battery cell, pack, rack, container, inverter and storage station' });
    const art = s('g', {}), near = s('g', { transform: `scale(${1 / Z})` }), over = s('g', {}); svg.append(s('style', {}, '.e-ns path,.e-ns circle{vector-effect:non-scaling-stroke}'), art, near, over); art.setAttribute('class', 'e-ns'); near.setAttribute('class', 'e-ns'); stage.append(svg);
    const steel = mix(c.ink, '#ffffff', 0.86), grey = mix(c.ink, '#ffffff', 0.6), bat = mix(c.b, '#ffffff', 0.35), gnd = c.soft, w8 = '#ffffff';
    const ln = (M, pts, a) => M.poly(pts, { open: true, stroke: M.EDGE, 'stroke-width': 1, ...a });
    art.append(A.poly([[-26, 8, 0], [40, 8, 0], [40, -42, 0], [-26, -42, 0]], { fill: gnd, stroke: c.line }));
    // the field: groups of two containers and one inverter, back to front
    const fence = (pts) => art.append(ln(A, pts, { stroke: grey, 'stroke-width': 1 }));
    const items = [];
    for (let r = 0; r < 6; r++) for (let q = 0; q < 3; q++) { const x = -22 + q * 20, y = -38 + r * 7.2; if (r === 5 && q === 1) continue; items.push([x, y]); }
    items.push([-2, 0, 1]); items.sort((a, b) => a[0] * 0.53 + a[1] * 0.85 - (b[0] * 0.53 + b[1] * 0.85));
    // grid transformer and pylon behind
    const pylon = s('g', {}); { const x = 36, y = -40; for (const [a, b] of [[-1.2, -1.2], [1.2, -1.2], [-1.2, 1.2], [1.2, 1.2]]) pylon.append(ln(A, [[x + a, y + b, 0], [x, y, 15]], { 'stroke-width': 1.2 })); for (let z = 2; z < 13; z += 2.4) { const k = 1.2 * (1 - z / 15), k2 = 1.2 * (1 - (z + 2.4) / 15); pylon.append(ln(A, [[x - k, y + k, z], [x + k2, y + k2, z + 2.4]], { 'stroke-width': 0.8 }), ln(A, [[x + k, y - k, z], [x + k2, y + k2, z + 2.4]], { 'stroke-width': 0.8 })); } pylon.append(ln(A, [[x - 4, y, 11.5], [x + 4, y, 11.5]], { 'stroke-width': 1.6 }), ln(A, [[x - 3, y, 13.4], [x + 3, y, 13.4]], { 'stroke-width': 1.6 })); }
    art.append(pylon);
    const big = s('g', {}, A.box(33, -33, 0, 5, 3.4, 3.2, mix(c.a, '#ffffff', 0.45)), [0.8, 2.5, 4.2].map((x) => A.cyl(33 + x, -31.3, 3.2, 0.25, 1.3, w8)));
    let bigDone = false;
    const container = (x, y, open) => { const g = s('g', {}, A.box(x, y, 0, 6.06, 2.44, 0.2, grey), A.box(x, y, 0.2, 6.06, 2.44, 2.7, steel)); if (!open) { for (let i = 1; i < 6; i++) g.append(ln(A, [[x + i, y + 2.44, 0.35], [x + i, y + 2.44, 2.75]], { stroke: mix(c.ink, '#ffffff', 0.66), 'stroke-width': 0.7 })); g.append(A.poly([[x + 6.06, y + 0.5, 1], [x + 6.06, y + 1.95, 1], [x + 6.06, y + 1.95, 2.4], [x + 6.06, y + 0.5, 2.4]], { fill: mix(c.ink, '#ffffff', 0.5), stroke: A.EDGE, 'stroke-width': 0.6 })); } return g; };
    const inv = (x, y) => s('g', {}, A.box(x, y, 0, 2.6, 2.2, 2.3, mix(c.d, '#ffffff', 0.35)), A.box(x + 3.1, y, 0, 1.9, 2.2, 1.8, mix(c.a, '#ffffff', 0.35)));
    items.forEach(([x, y, me]) => { if (!bigDone && y > -30) { art.append(big); bigDone = true; } if (!me) art.append(container(x, y), inv(x + 8.4, y)); });
    // the open container in front, in fine drawing
    const X = 0, Y = 0, Yf = 2.44, nb = (...k) => near.append(...k.flat(3)), f = (x, z) => [x, Yf, z];
    nb(B.box(X, Y, 0, 6.06, 2.44, 0.2, grey), B.box(X, Y, 0.2, 6.06, 2.44, 2.7, steel));
    nb(B.poly([f(0.08, 0.28), f(5.98, 0.28), f(5.98, 2.8), f(0.08, 2.8)], { fill: mix(c.ink, '#ffffff', 0.25), stroke: B.EDGE }));
    const racks = s('g', {}); for (let i = 0; i < 12; i++) for (let j = 0; j < 4; j++) { const x = 0.12 + i * 0.488, z = 0.34 + j * 0.605; racks.append(B.poly([f(x, z), f(x + 0.45, z), f(x + 0.45, z + 0.56), f(x, z + 0.56)], { fill: bat, stroke: B.EDGE, 'stroke-width': 0.8 }), B.poly([f(x + 0.06, z + 0.06), f(x + 0.39, z + 0.06), f(x + 0.39, z + 0.2), f(x + 0.06, z + 0.2)], { fill: mix(c.b, '#ffffff', 0.6), stroke: 'none' }), ln(B, [f(x + 0.12, z + 0.42), f(x + 0.33, z + 0.42)], { stroke: c.a, 'stroke-width': 2 })); } nb(racks);
    // cooling unit on the end wall, vent on the roof
    const fan = s('g', {}); const fx = 6.06, fp = (y, z) => [fx, y, z]; const cool = s('g', {}, B.poly([fp(0.25, 0.7), fp(2.2, 0.7), fp(2.2, 2.65), fp(0.25, 2.65)], { fill: mix(c.ink, '#ffffff', 0.72), stroke: B.EDGE }), [0, 1].map((i) => { const cy = 0.75 + i * 0.95, ring = Array.from({ length: 28 }, (_, k) => fp(cy + 0.4 * Math.cos((k * Math.PI) / 14), 1.7 + 0.4 * Math.sin((k * Math.PI) / 14))); return B.poly(ring, { fill: mix(c.ink, '#ffffff', 0.35), stroke: B.EDGE }); }), fan); nb(cool);
    for (let i = 0; i < 3; i++) nb(B.box(1 + i * 1.8, 0.8, 2.9, 0.9, 0.8, 0.09, grey));
    // inverter and transformer
    const ix = 8.4; nb(B.box(ix, 0, 0, 2.6, 2.2, 2.3, mix(c.d, '#ffffff', 0.4)), ln(B, [[ix + 2.6, 1.2, 0.6], [ix + 3.4, 1.2, 0.6]], { stroke: c.a, 'stroke-width': 3 }), B.box(ix + 3.4, 0.1, 0, 1.9, 2, 1.8, mix(c.a, '#ffffff', 0.35)));
    for (let i = 0; i < 9; i++) nb(ln(B, [[ix + 3.6 + i * 0.19, 2.1, 0.2], [ix + 3.6 + i * 0.19, 2.1, 1.65]], { 'stroke-width': 1.2 })); [0.5, 0.95, 1.4].forEach((q) => nb(B.cyl(ix + 3.4 + q, 1, 1.8, 0.09, 0.5, w8)));
    const iv = (x, z) => [ix + x, 2.2, z]; nb(B.poly([iv(0.15, 0.25), iv(2.45, 0.25), iv(2.45, 2.15), iv(0.15, 2.15)], { fill: '#ffffff', stroke: B.EDGE }));
    const wave = s('g', {}); nb(wave);
    const cab = [[[6.06, 2.1, 0.45], [7.2, 2.1, 0.05], [ix, 2.1, 0.45]], [[6.06, 1.9, 0.3], [7.2, 1.9, -0.05], [ix, 1.9, 0.3]]]; cab.forEach((q) => nb(ln(B, q, { stroke: c.a, 'stroke-width': 3 })));
    const run = cab.map((q) => ln(B, q, { stroke: w8, 'stroke-width': 1.6, 'stroke-dasharray': '4 9' })); nb(run);
    // a rack pulled out in front
    const rx = 0.6, ry = 4.1; for (let j = 0; j < 4; j++) { nb(B.box(rx, ry, 0.12 + j * 0.6, 0.75, 1.1, 0.5, bat)); nb(B.poly([[rx + 0.08, ry + 1.1, 0.18 + j * 0.6], [rx + 0.67, ry + 1.1, 0.18 + j * 0.6], [rx + 0.67, ry + 1.1, 0.36 + j * 0.6], [rx + 0.08, ry + 1.1, 0.36 + j * 0.6]], { fill: mix(c.b, '#ffffff', 0.62) }), ln(B, [[rx + 0.62, ry + 1.1, 0.5 + j * 0.6], [rx + 0.62, ry + 1.16, 0.66 + j * 0.6], [rx + 0.62, ry + 1.1, 0.82 + j * 0.6]].slice(0, j < 3 ? 3 : 1), { stroke: c.a, 'stroke-width': 3 })); }
    for (const [x, y] of [[rx - 0.04, ry - 0.04], [rx + 0.75, ry - 0.04], [rx - 0.04, ry + 1.1], [rx + 0.75, ry + 1.1]]) nb(B.box(x, y, 0, 0.05, 0.05, 2.6, grey));
    // a pack, lid off: 4 rows of 13, two layers
    const px = 2.6, py = 4.3; nb(B.box(px, py, 0, 0.82, 1.06, 0.4, grey)); for (let j = 0; j < 13; j++) for (let i = 0; i < 4; i++) { const x = px + 0.03 + i * 0.193, y = py + 0.04 + j * 0.076; nb(B.box(x, y, 0.4, 0.18, 0.068, 0.045, bat), B.poly([[x + 0.03, y + 0.02, 0.446], [x + 0.055, y + 0.02, 0.446], [x + 0.055, y + 0.05, 0.446], [x + 0.03, y + 0.05, 0.446]], { fill: c.a }), B.poly([[x + 0.125, y + 0.02, 0.446], [x + 0.15, y + 0.02, 0.446], [x + 0.15, y + 0.05, 0.446], [x + 0.125, y + 0.05, 0.446]], { fill: c.ink })); }
    // one cell, near wall taken away
    const qx = 4.35, qy = 5.1, cw = 0.174, cd = 0.072, chh = 0.205, g3 = (x, z) => [qx + x, qy + cd, z]; nb(B.box(qx, qy, 0, cw, cd, chh, bat), B.poly([g3(0.008, 0.008), g3(cw - 0.008, 0.008), g3(cw - 0.008, 0.185), g3(0.008, 0.185)], { fill: '#ffffff', stroke: B.EDGE }), B.poly([g3(0.012, 0.012), g3(0.062, 0.012), g3(0.062, 0.18), g3(0.012, 0.18)], { fill: mix(c.ink, '#ffffff', 0.35) }), B.poly([g3(0.112, 0.012), g3(0.162, 0.012), g3(0.162, 0.18), g3(0.112, 0.18)], { fill: mix(c.d, '#ffffff', 0.3) }), ln(B, [g3(0.087, 0.012), g3(0.087, 0.18)], { stroke: grey, 'stroke-dasharray': '3 4', 'stroke-width': 1.4 }));
    nb(B.box(qx + 0.025, qy + 0.02, chh, 0.03, 0.03, 0.01, grey), B.box(qx + 0.12, qy + 0.02, chh, 0.03, 0.03, 0.01, c.a));
    const loopW = [[qx + 0.04, qy + 0.035, chh + 0.01], [qx + 0.04, qy + 0.035, chh + 0.055], [qx + 0.135, qy + 0.035, chh + 0.055], [qx + 0.135, qy + 0.035, chh + 0.01]]; nb(ln(B, loopW, { stroke: c.a, 'stroke-width': 2.4 })); const el2 = ln(B, loopW, { stroke: '#ffffff', 'stroke-width': 1.4, 'stroke-dasharray': '3 8' }); nb(el2);
    const ions = Array.from({ length: 14 }, (_, i) => s('circle', { r: B.at([0.0045, 0, 0])[0] - B.at([0, 0, 0])[0], fill: c.a, stroke: '#ffffff', 'stroke-width': 1 })); nb(ions);
    // labels per step, camera frames: [point, width in metres]
    const mW = (m) => m * P.scale * 1.265 * 0.85, LB = [[['graphite', [qx - 0.006, qy + cd, 0.095], 'end'], ['iron phosphate', [qx + cw + 0.012, qy + cd, 0.095], 'start']], [['104 cells', [px + 0.4, py, 0.62], 'middle']], [['rack', [rx - 0.15, ry + 1.1, 2.3], 'end'], ['pack', [px + 0.4, py, 0.66], 'middle']], [['12 racks', [3, 2.44, 3.35], 'middle']], [['cooling', [6.4, 1.2, 2.2], 'start'], ['smoke and gas vents', [3, 0.8, 3.45], 'middle']], [['DC in', [7.2, 2.1, -0.45], 'middle'], ['inverter', [ix + 1.3, 1, 2.75], 'middle']], [['transformer', [ix + 4.4, 1, 2.85], 'middle'], ['inverter', [ix + 1, 1, 2.75], 'middle']], [['to the grid', [35, -36, 16], 'end']]];
    const cam = [[[qx + 0.09, qy + 0.07, 0.12], mW(0.75)], [[px + 0.4, py + 0.5, 0.25], mW(2.6)], [[1.7, 4.6, 1.35], mW(7.4)], [[3, 3, 1.5], mW(12)], [[4.2, 1.5, 1.9], mW(10.5)], [[8.6, 1.5, 1.2], mW(9)], [[10.9, 1.2, 1.1], mW(9.5)], null];
    let labels = [], st = 0; const C = camera(svg, W, H, (vw) => { const k = vw / Math.max(300, svg.clientWidth || 700); labels.forEach((n) => { n.setAttribute('font-size', 14.5 * k); n.setAttribute('stroke-width', 5 * k); }); });
    K.loop(stage, (t) => {
      const ph = (t % 6) / 6, dir = ph < 0.5 ? 1 : -1, u = ph < 0.5 ? ph * 2 : 2 - ph * 2;
      if (st <= 1) { ions.forEach((n, i) => { const v = Math.max(0, Math.min(1, u * 1.7 - (i / 14) * 0.7)), e = v * v * (3 - 2 * v), z = 0.022 + (i % 7) * 0.0245, x = 0.02 + (i > 6 ? 0.026 : 0) + e * 0.1, p = B.at(g3(x, z)); n.setAttribute('cx', p[0]); n.setAttribute('cy', p[1]); }); el2.setAttribute('stroke-dashoffset', -dir * t * 22); }
      if (st >= 3) { run.forEach((r) => r.setAttribute('stroke-dashoffset', -t * 22)); const a = t * 3; fan.replaceChildren(...[0, 1].flatMap((i) => [0, 1, 2, 3].map((k) => { const cy = 0.75 + i * 0.95, g = a + (k * Math.PI) / 2; return ln(B, [fp(cy, 1.7), fp(cy + 0.36 * Math.cos(g), 1.7 + 0.36 * Math.sin(g))], { stroke: '#ffffff', 'stroke-width': 2.4 }); }))); }
      if (st >= 5 || !wave.childNodes.length) { const N = 24, L = [], R = [], o = t * 1.6; for (let i = 0; i < N; i++) { const x = 0.25 + (i / N) * 2.1, v = Math.sin(((i + 0.5) / N) * 4 * Math.PI - o), wd = (2.1 / N) * Math.abs(v), hh = v > 0 ? 0.62 : -0.62; L.push(iv(x, 1.55), iv(x, 1.55 + hh * 0.7), iv(x + wd, 1.55 + hh * 0.7), iv(x + wd, 1.55)); } L.push(iv(2.35, 1.55)); for (let i = 0; i <= 60; i++) R.push(iv(0.25 + (i / 60) * 2.1, 0.68 + 0.32 * Math.sin((i / 60) * 4 * Math.PI - o))); wave.replaceChildren(ln(B, L, { stroke: c.ink, 'stroke-width': 1.3 }), ln(B, R, { stroke: c.a, 'stroke-width': 2.6 })); }
    });
    let first = true;
    return (i) => { st = i; labels = LB[i].map(([t, p, a]) => { const q = A.at(p); return txt(q[0], q[1], t, { a, w: 700, halo: true, size: 14 }); }); over.replaceChildren(...labels); const f = cam[i], o = f ? A.at(f[0]) : null; C.go(f ? [o[0] - f[1] / 2, o[1] - (f[1] * H) / W / 2, f[1]] : [0, 0, W], first); first = false; };
  } });
}
