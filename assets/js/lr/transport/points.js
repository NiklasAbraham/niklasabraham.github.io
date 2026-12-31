import { stage as mk } from './track_lib.js';
const S = [['Straight on', 'Seen from above. The red blades are the moving part. The lower one lies tight against its rail, the upper one stands open. The flanges on the inside of the wheels find a way through, and the train runs straight on.'], ['The motor moves', 'A motor beside the track pushes a rod. Both blades move together, a hand\'s width. Then a lock grips them. Only when the end position is reached does the signal box get its message.'], ['Turning off', 'Now the other blade lies tight. It presses against the flange and guides the first axle to the side, and all others follow. The driver does nothing. The sharper the curve, the slower the train must be.'], ['The frog', 'Further on two rails cross. The wheel must jump a gap in the rail and strikes the nose behind it. A guard rail on the other side holds the axle on course. On fast lines the nose moves too and closes the gap.']];
export default async function (el, K) {
  const { s, c, mix } = K;
  K.stepper(el, { steps: S.map(([t, d]) => ({ t, d })), draw(st) {
    const box = K.h('div', {}); st.append(box); let i = 0, pos = 0, R, x0 = -0.2;
    // main track y = 100 ± 26 straight; branch bends down after x = 120
    const by = (x) => (x < 110 ? 0 : ((x - 110) ** 2) / 1650), G = 27;
    K.fit(box, (w) => {
      const n = w < 560, W = n ? 440 : 720, H = 290, { sv, f } = mk(K, W, H, w, 'Points from above'), y0 = 92, cv = (x) => by((x * 720) / W), sl = [], steel = '#5d6772', k = (a, b, fn, o = {}) => { let d = ''; for (let j = 0; j <= 60; j++) { const x = a + ((b - a) * j) / 60; d += (j ? 'L' : 'M') + x.toFixed(1) + ' ' + fn(x).toFixed(1); } return s('path', { d, fill: 'none', stroke: steel, 'stroke-width': 5, ...o }); };
      for (let x = 12; x < W; x += n ? 17 : 21) sl.push(s('rect', { x: x - 4.5, y: y0 - G - 15, width: 9, height: 2 * G + 30 + cv(x), fill: '#dedad6', stroke: '#b3ada8', 'stroke-width': 0.6 }));
      // where branch upper rail crosses main lower rail: cv = 2G
      let xf = 0; for (let x = 0; x < W; x++) if (cv(x) < 2 * G) xf = x; const xs = (92 * W) / 720, xe = (270 * W) / 720;
      const b1 = s('path', { fill: 'none', stroke: c.a, 'stroke-width': 4.5 }), b2 = s('path', { fill: 'none', stroke: c.a, 'stroke-width': 4.5 }), rod = s('path', { fill: 'none', stroke: c.ink, 'stroke-width': 3 }), tr = s('g', {}), lab = s('g', {});
      sv.append(s('rect', { width: W, height: H, fill: mix(c.soft, '#b9b4b1', 0.35), rx: 4 }), ...sl, k(0, W, () => y0 - G), k(0, W, (x) => y0 + G + cv(x)), k(xe, xf - 14, () => y0 + G), k(xf + 6, W, () => y0 + G), k(xe, xf - 14, (x) => y0 - G + cv(x)), k(xf + 6, W, (x) => y0 - G + cv(x)), k(xf - 45, xf + 45, () => y0 - G + 8, { 'stroke-width': 3 }), k(xf - 45, xf + 45, (x) => y0 + G + cv(x) - 8, { 'stroke-width': 3 }), b1, b2, rod, s('rect', { x: xs - 14, y: y0 - G - 52, width: 44, height: 24, rx: 3, fill: c.d, stroke: mix(c.d, c.ink, 0.4) }), tr, lab); box.replaceChildren(sv); R = { W, w, n, f, y0, cv, xf, xs, xe, b1, b2, rod, tr, lab }; draw();
    });
    function draw() {
      if (!R) return; const { W, n, f, y0, cv, xf, xs, xe, b1, b2, rod, tr, lab } = R, line = (fn) => { let d = ''; for (let j = 0; j <= 30; j++) { const x = xs + ((xe - xs) * j) / 30; d += (j ? 'L' : 'M') + x.toFixed(1) + ' ' + fn(x, 1 - j / 30).toFixed(1); } return d; }, op = 11;
      // blade of the straight route lies at the lower rail, blade of the branch at the upper rail
      b1.setAttribute('d', line((x, u) => y0 + G - 3 * u - op * pos * u)); b2.setAttribute('d', line((x, u) => y0 - G + cv(x) + 3 * u + op * (1 - pos) * u)); const sh = -op * pos; rod.setAttribute('d', `M${xs + 8} ${y0 - G - 28}V${y0 + G + sh}`);
      const go = i === 2 || i === 3 ? 1 : 0, L = n ? 74 : 104, bogie = (x) => { const a = go ? Math.atan((cv(x + 1) - cv(x - 1)) / 2) : 0, y = y0 + (go ? cv(x) : 0); return s('g', { transform: `translate(${x} ${y}) rotate(${(a * 180) / Math.PI})` }, s('rect', { x: -2, y: -G, width: 4, height: 2 * G, fill: c.ink }), [-1, 1].map((d) => s('rect', { x: -11, y: d * G - 4, width: 22, height: 8, rx: 2, fill: c.b, stroke: '#fff', 'stroke-width': 0.8 }))); };
      const X = i === 1 ? -99 : x0 * W; tr.replaceChildren(...(i === 1 ? [] : [bogie(X), bogie(X + (n ? 34 : 42)), bogie(X - L)]));
      const T = (x, y, t, a) => K.txt(x, y, t, { size: f(13), w: 600, halo: true, a }), P = []; if (i < 2) P.push(T(xs + 38, y0 - G - 40, 'motor')); if (i === 0) P.push(T(xe + 6, y0 + G + 74, 'blades', 'middle')); if (i === 3) P.push(s('circle', { cx: xf - 2, cy: y0 + G, r: 22, fill: 'none', stroke: c.a, 'stroke-width': 2.5 }), T(xf + 26, y0 + G - 13, 'frog'), T(xf - 60, y0 + G + 88, 'guard rail', 'middle')); if (i === 2) P.push(T(xe, y0 - G - 34, 'the blade guides the flange')); lab.replaceChildren(...P);
    }
    K.loop(box, (t, dt) => { const want = i === 0 ? 0 : i === 1 ? ((t % 5) < 2.5 ? 1 : 0) : 1; pos += Math.max(-1, Math.min(1, (want - pos) * 6)) * dt * 1.4; if (Math.abs(want - pos) < 0.01) pos = want; x0 += dt * 0.16; if (x0 > 1.25) x0 = -0.15; draw(); });
    return (j) => { i = j; pos = j >= 2 ? 1 : j === 0 ? 0 : pos; x0 = K.still() ? 0.55 : j === 3 ? 0.35 : 0.1; draw(); };
  } });
}
