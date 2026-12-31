// From the wind to the grid: a geared turbine with the housing off, isometric, twelve steps.
import { iso, fitProjection } from '../iso-kit.mjs';
const TAU = Math.PI * 2;
const STEPS = [
  ['Wind arrives', 'Air flows towards the rotor. At 8 m/s about 175 tonnes pass through a 151 m rotor every second. The turbine slows this air down and keeps part of its energy.', 'wind', 'Moving air'],
  ['The blades turn', 'The air streams past the curved blades and pulls them sideways: lift. The rotor turns at only 5 to 12 turns a minute, but the tips race at up to 300 km/h.', 'blades', 'Slow turning, 5 to 12 per minute'],
  ['Pitch: the throttle', 'Motors in the hub turn each blade about its long axis. Flat to the wind it takes all it can; turned away it takes less; edge-on (feathered) it takes nothing and the rotor stops.', 'pitch', 'Power is held or cut'],
  ['Hub and main shaft', 'The cast-iron hub collects the pull of the three blades. The main shaft carries it into the nacelle, slowly and with enormous turning force. A large bearing carries the weight.', 'shaft', 'Slow turning, huge turning force'],
  ['Gearbox', 'Cog wheels turn slow and strong into fast and light: about 1 to 100. The 5 MW reference turbine goes from 12.1 to 1,174 turns a minute. Direct-drive machines have no gearbox and a much larger generator.', 'gear', 'Fast turning, about 1,200 per minute'],
  ['Brake and coupling', 'Behind the gearbox a thin, fast shaft leads to the generator. The disc brake on it only holds the rotor still for maintenance. The real brake is the pitch of the blades.', 'brake', 'Fast turning, about 1,200 per minute'],
  ['Generator', 'Magnets turn past coils of copper and push the electrons to and fro: alternating current. Because the rotor follows the wind, its frequency goes up and down. The grid could not take it like this.', 'gen', 'Alternating current, frequency varies'],
  ['Converter', 'Fast electronic switches first make direct current out of it, then a clean alternating current with exactly 50 waves a second. In a doubly fed machine only a part of the power takes this way.', 'conv', 'Direct current, then exactly 50 hertz'],
  ['Transformer', 'It lifts the voltage from about 950 volts to 20,000 or more. The current falls in the same proportion, so a thinner cable is enough and less is lost as heat.', 'trafo', '50 hertz at 20,000 volts or more'],
  ['Yaw: facing the wind', 'A vane on the roof measures the direction of the wind. Electric motors with small cog wheels then turn the whole nacelle on a toothed ring on top of the tower.', 'yaw', 'The rotor faces the wind'],
  ['Down the tower', 'The cable hangs freely in the hollow tower, so that it can twist as the nacelle turns. After a few turns one way the turbine turns back and untwists it.', 'cable', '50 hertz at 20,000 volts or more'],
  ['Into the grid', 'Cables in the ground join the turbines of the wind farm. A substation lifts the voltage once more, to 110,000 volts for example, and the power is in the grid.', 'grid', '50 hertz at 110,000 volts'],
];
export default async function (el, K) {
  const { c, s, txt, mix } = K;
  K.stepper(el, { steps: STEPS.map(([t, d]) => ({ t, d })), h: 380, draw(stage) {
    let step = 0, api = null, T = 0, pitch = 0;
    K.fit(stage, (W) => { stage.replaceChildren(); api = build(stage, W); api.on(step); });
        K.loop(stage, (t, dt) => { T = t; api && api.tick(t, dt); });
    function build(box, W) {
      const n = W < 560, H = n ? 470 : 440, sv = s('svg', { viewBox: `0 0 ${W} ${H}`, width: '100%', role: 'img', 'aria-label': 'Wind turbine nacelle, cut open' });
      box.append(sv);
      const X0 = n ? 0 : Math.min(200, W * 0.25), mw = W - X0, mh = n ? 330 : 380;
      const P = fitProjection([[6, 0, 9.6], [6, 0, -4], [-17, -3, 5], [-17, 3, -1], [5, 6.5, -2], [-5, 0, -9.5], [5, -6, 2]], mw, mh, { pad: n ? 6 : 14, azimuth: 60, elevation: 24 });
      P.origin = [P.origin[0] + X0, P.origin[1]];
      const p = (x, y, z) => iso([x, y, z], P), D = (q, z = true) => 'M' + q.map((a) => a[0].toFixed(1) + ' ' + a[1].toFixed(1)).join('L') + (z ? 'Z' : '');
      const A = (60 * Math.PI) / 180, V = [Math.cos(A), Math.sin(A)], ed = mix(c.ink, c.paper, 0.35);
      const poly = (q, f, o = {}) => s('path', { d: D(q), fill: f, stroke: o.s || ed, 'stroke-width': o.w ?? 0.7, 'stroke-linejoin': 'round' });
      const tone = (col, k) => (k > 0 ? mix(col, '#ffffff', k) : mix(col, c.ink, -k));
      // horizontal cylinder along x, optionally conical, end face towards +x
      const cylX = (x0, x1, y, z, r0, r1, col, o = {}) => { const g = s('g', {}), N = 40, at = (x, r, a) => p(x, y + r * Math.cos(a), z + r * Math.sin(a));
        for (let i = 0; i < N; i++) { const a = (i / N) * TAU, b = ((i + 1) / N) * TAU, m = (a + b) / 2; if (Math.cos(m) * V[1] * Math.cos(0.42) + Math.sin(m) * Math.sin(0.42) < -0.05) continue; const f = tone(col, 0.42 * Math.sin(m + 0.25) - 0.04); g.append(s('path', { d: D([at(x0, r0, a), at(x1, r1, a), at(x1, r1, b), at(x0, r0, b)]), fill: f, stroke: f, 'stroke-width': 0.6 })); }
        const ring = (x, r) => Array.from({ length: N }, (_, i) => at(x, r, (i / N) * TAU)); if (o.fins) for (let x = x0 + 0.25; x < x1 - 0.1; x += o.fins) { const h = []; for (let i = -6; i <= 14; i++) h.push(at(x, r0, (i / N) * TAU)); g.append(s('path', { d: D(h, false), fill: 'none', stroke: tone(col, -0.22), 'stroke-width': 0.7 })); }
        g.append(poly(ring(x1, r1), tone(col, 0.3))); if (o.bolts) for (let i = 0; i < o.bolts; i++) { const q = at(x1, r1 * 0.8, (i / o.bolts) * TAU); g.append(s('circle', { cx: q[0], cy: q[1], r: 1.1, fill: ed })); }
        const side = (a) => s('path', { d: D([at(x0, r0, a), at(x1, r1, a)], false), stroke: ed, 'stroke-width': 0.7, fill: 'none' }); g.append(side(2.0), side(-1.15)); return g; };
      const cylZ = (x, y, r, z0, z1, col, R1) => { const g = s('g', {}), N = 36, r1 = R1 ?? r, at = (z, q, a) => p(x + q * Math.cos(a), y + q * Math.sin(a), z);
        for (let i = 0; i < N; i++) { const a = (i / N) * TAU, b = ((i + 1) / N) * TAU, m = (a + b) / 2; if (Math.cos(m) * V[0] + Math.sin(m) * V[1] < -0.06) continue; const f = tone(col, 0.32 * Math.sin(m - 0.2) - 0.08); g.append(s('path', { d: D([at(z0, r, a), at(z1, r1, a), at(z1, r1, b), at(z0, r, b)]), fill: f, stroke: f, 'stroke-width': 0.6 })); }
        g.append(poly(Array.from({ length: N }, (_, i) => at(z1, r1, (i / N) * TAU)), tone(col, 0.35))); return g; };
      const box3 = (x0, x1, y0, y1, z0, z1, col) => s('g', {}, poly([p(x0, y1, z0), p(x1, y1, z0), p(x1, y1, z1), p(x0, y1, z1)], tone(col, 0.1)), poly([p(x1, y0, z0), p(x1, y1, z0), p(x1, y1, z1), p(x1, y0, z1)], tone(col, -0.12)), poly([p(x0, y0, z1), p(x1, y0, z1), p(x1, y1, z1), p(x0, y1, z1)], tone(col, 0.4)));
      const line = (q, col, w, o = {}) => s('path', { d: D(q, false), fill: 'none', stroke: col, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...o });
      const body = s('g', {}), live = s('g', {}), front = s('g', {}), lab = s('g', {}), side = s('g', {}), strip = s('g', {});
      sv.append(side, body, live, front, lab, strip);
      let key = '';
      const grey = '#c3ccd1', col = (k, base = grey) => (key === k || (Array.isArray(k) && k.includes(key)) ? c.a : base);
      const cz = 2.5;
      function paint() {
        body.replaceChildren();
        // tower and what hangs in it
        body.append(cylZ(-5, 0, 2, -9.5, -1.3, '#dde2e4', 1.8));
        if (key === 'cable' || key === 'grid') { const cut = []; for (const z of [-1.7, -9.3]) cut.push(p(-5.2, 2, z), p(-3.6, 1.6, z)); body.append(poly([cut[0], cut[1], cut[3], cut[2]], mix(c.ink, c.paper, 0.72))); body.append(line([p(-4.4, 1.6, -1.7), p(-4.4, 1.6, -9.4)], c.a, 5)); }
        body.append(cylZ(-5, 0, 2.35, -1.3, -0.85, col('yaw')));
        for (let i = 0; i < 26; i++) { const a = (i / 26) * TAU; if (Math.cos(a) * V[0] + Math.sin(a) * V[1] > 0) body.append(line([p(-5 + 2.35 * Math.cos(a), 2.35 * Math.sin(a), -1.25), p(-5 + 2.35 * Math.cos(a), 2.35 * Math.sin(a), -0.9)], ed, 0.8)); }
        // housing: floor and back wall
        body.append(poly([p(-16.6, -2.9, -0.6), p(-0.4, -2.9, -0.6), p(-0.4, -2.9, 5.2), p(-16.6, -2.9, 5.2)], '#edf0f1'), box3(-16.6, -0.4, -2.9, 2.9, -0.85, -0.6, '#dfe4e6'));
        for (const x of [-14, -11.2, -8.4, -5.6, -2.8]) body.append(line([p(x, -2.9, -0.6), p(x, -2.9, 5.2)], c.line, 1));
        body.append(box3(-13, -1, -1.5, 1.5, -0.6, 0.1, '#aab5bb'));
        body.append(box3(-16.2, -13.6, -2.2, 1.6, -0.6, 3.4, col('trafo')));
        for (const y of [-1.5, -0.3, 0.9]) body.append(cylZ(-14.9, y, 0.28, 3.4, 4.3, col('trafo', '#e8e4da')));
        for (let i = 0; i < 9; i++) body.append(line([p(-15.9 + i * 0.27, 1.6, 0), p(-15.9 + i * 0.27, 1.6, 2.9)], ed, 0.6));
        for (let i = 0; i < 4; i++) { const x = -12.9 + i * 1.75; body.append(box3(x, x + 1.65, -2.75, -1.75, -0.6, 3.9, col('conv'))); body.append(line([p(x + 0.25, -1.75, 3.4), p(x + 1.4, -1.75, 3.4)], ed, 1)); }
        if (key === 'yaw') for (const [x, y] of [[-6.9, 1.9], [-3.1, 1.9]]) body.append(cylZ(x, y, 0.42, -0.6, 1.1, c.a));
        else for (const [x, y] of [[-6.9, 1.9], [-3.1, 1.9]]) body.append(cylZ(x, y, 0.42, -0.6, 1.1, grey));
        body.append(box3(-12.4, -10, -1, 1, 0.1, 1.2, '#aab5bb'), cylX(-12.6, -9.7, 0, cz, 1.45, 1.45, col('gen'), { fins: 0.32, bolts: 12 }));
        body.append(cylX(-9.7, -7.9, 0, cz, 0.24, 0.24, col('brake')), cylX(-8.75, -8.55, 0, cz, 1.05, 1.05, col('brake')));
        body.append(box3(-7.9, -5.2, -1.3, 1.3, 0.1, 0.9, '#aab5bb'), cylX(-8.1, -7.1, 0, cz, 1.05, 1.05, col('gear'), { fins: 0.3 }), cylX(-7.1, -6.0, 0, cz, 1.45, 1.45, col('gear'), { bolts: 12 }), cylX(-6.0, -4.8, 0, cz, 1.85, 1.85, col('gear'), { bolts: 18, fins: 0.4 }));
        body.append(cylX(-4.8, -1.2, 0, cz, 0.62, 0.85, col('shaft')));
        body.append(box3(-2.6, -1.5, -1.3, 1.3, 0.1, 2.5, col('shaft', '#aab5bb')), cylX(-2.6, -1.5, 0, cz, 1.35, 1.35, col('shaft', '#b3bdc2'), { bolts: 14 }));
        // wind vane
        body.append(line([p(-15.5, -2.9, 5.2), p(-15.5, -2.9, 6.7)], ed, 1.6), line([p(-16.1, -2.9, 6.7), p(-14.8, -2.9, 6.7)], col('yaw', ed), 2.4));
        lab.replaceChildren();
        const L = { wind: null, blades: ['Blade', p(3, 0, cz + 6.6), 10, 0], pitch: ['Pitch motor and bearing', p(2.2, -1.6, cz + 2.2), -8, -44], shaft: ['Main shaft', p(-3.4, 0, cz + 1.6), -10, -58], gear: ['Gearbox', p(-6, 0, cz + 1.9), -10, -48], brake: ['Brake disc', p(-8.65, 0, cz + 1.05), -4, -66], gen: ['Generator', p(-11, 0, cz + 1.4), -4, -58], conv: ['Converter cabinets', p(-10, -1.8, 3.9), 0, -34], trafo: ['Transformer', p(-14.9, 0, 4.3), 0, -26], yaw: ['Yaw ring and motors', p(-5, 2.3, -1.1), -30, 46], cable: ['Cable', p(-4.4, 1.6, -6.5), 40, 0], grid: ['Cable to the wind farm', p(-4.4, 1.6, -8.2), 34, 0] }[key];
        if (L) { const [t, q, dx, dy] = L; let x = q[0] + dx, y = q[1] + dy; const wd = t.length * 7.6; x = Math.max(X0 + wd / 2 + 4, Math.min(W - wd / 2 - 4, dx > 20 ? x + wd / 2 : x)); y = Math.max(12, y); lab.append(s('path', { d: `M${q[0]} ${q[1]}L${dx > 20 ? q[0] + dx - 3 : x} ${dy < 0 ? y + 9 : dy > 0 ? y - 9 : y}`, stroke: c.ink, 'stroke-width': 1 }), txt(x, y, t, { a: 'middle', w: 600, size: 14, halo: true })); }
        paintSide(); paintStrip();
      }
      // small whole view
      const sx = n ? 62 : X0 / 2 - 4, sy = n ? 352 : 120, R = n ? 34 : 66, gy = n ? 448 : 320; let rot, streak = [];
      function paintSide() {
        side.replaceChildren(); const on = ['wind', 'blades', 'pitch'].includes(key), gr = key === 'grid', tw = n ? 4 : 6, gx2 = n ? W - 40 : X0 - 14;
        side.append(s('path', { d: `M${sx - tw * 0.6} ${sy}L${sx - tw} ${gy}H${sx + tw}L${sx + tw * 0.6} ${sy}Z`, fill: '#dde2e4', stroke: ed, 'stroke-width': 0.8 }));
        side.append(s('path', { d: `M${n ? 4 : 0} ${gy}H${n ? W - 4 : X0 - 4}`, stroke: c.mut, 'stroke-width': 1.2 }));
        rot = s('g', {}); for (let i = 0; i < 3; i++) rot.append(s('path', { d: `M${-R * 0.03} 0C${-R * 0.1} ${-R * 0.25} ${-R * 0.05} ${-R * 0.6} 0 ${-R}C${R * 0.03} ${-R * 0.6} ${R * 0.045} ${-R * 0.3} ${R * 0.03} 0Z`, fill: on ? c.a : '#c3ccd1', stroke: ed, 'stroke-width': 0.7, transform: `rotate(${i * 120})` }));
        side.append(rot, s('circle', { cx: sx, cy: sy, r: R * 0.075 + 1, fill: '#fff', stroke: ed })); 
        const cx2 = n ? 150 : sx + 40, u = gy + (n ? 9 : 16);
        side.append(s('path', { d: `M${sx} ${gy - 4}V${u}H${n ? W - 74 : X0 - 34}V${gy}`, fill: 'none', stroke: gr || key === 'cable' ? c.a : c.line, 'stroke-width': gr ? 3 : 2 }));
        const bx = n ? W - 90 : X0 - 52; side.append(s('rect', { x: bx, y: gy - 20, width: 30, height: 20, rx: 2, fill: gr ? c.a : '#dde2e4', stroke: ed, 'stroke-width': 0.8 }), s('path', { d: `M${bx + 34} ${gy}l5 -34l5 34M${bx + 31} ${gy - 28}h16M${bx + 33} ${gy - 20}h12`, stroke: gr ? c.a : c.mut, fill: 'none', 'stroke-width': 1.4 }));
        if (!n) side.append(txt(X0 / 2, 22, 'The whole turbine', { a: 'middle', size: 12.5, c: c.mut })); if (gr) side.append(txt(n ? W - 78 : X0 - 40, gy - 48, 'Substation', { a: n ? 'middle' : 'middle', size: 12.5, w: 600, halo: true }));
      }
      function paintStrip() {
        strip.replaceChildren(); const x = n ? 128 : X0 + 8, y = n ? 358 : H - 30, q = STEPS.find((z) => z[2] === key); if (!q) return;
        strip.append(s('rect', { x: x - 8, y: y - 17, width: W - x + 4, height: n ? 52 : 36, rx: 6, fill: c.soft }), txt(x, y + 1, q[3], { size: n ? 12 : 13.5, w: 600 }));
        const wx = n ? x : W - 210, wy = n ? y + 21 : y + 1, ww = n ? W - x - 14 : 190, k = { gen: 1, conv: 2, trafo: 3, cable: 3, grid: 3 }[key]; if (!k) return;
        const pts = []; for (let i = 0; i <= 120; i++) { const f = i / 120; let v; if (k === 1) v = Math.sin(TAU * (3 * f + 3.2 * f * f)); else if (k === 2) v = f < 0.3 ? Math.sin(TAU * (3 * f + 3.2 * f * f)) : f < 0.56 ? -0.9 : Math.sin(TAU * 11 * (f - 0.56)); else v = Math.sin(TAU * 6 * f); pts.push([wx + f * ww, wy - v * 10]); }
        strip.append(line(pts, c.b, 1.8));
      }
      const blade = (g, a, be, colr) => { const L = 7.1, cx = 2.1, secs = [[1.5, 0.62, 0.62], [2.6, 0.7, 0.5], [4, 1.05, 0.3], [5.6, 0.95, 0.2], [L, 0.8, 0.14]], rad = [Math.cos(a), Math.sin(a)], tan = [-Math.sin(a), Math.cos(a)], le = [], te = [], ax = [];
        for (const [r, w] of secs) { const co = Math.cos(be), si = Math.sin(be), f = (u) => p(cx + u * si, rad[0] * r + tan[0] * u * co, cz + rad[1] * r + tan[1] * u * co); le.push(f(-w * 0.55)); te.push(f(w)); ax.push(f(0.1 * w)); }
        g.append(poly([...le, ...te.slice().reverse()], tone(colr, 0.28)), s('path', { d: D([...le, ...ax.slice().reverse()]), fill: tone(colr, -0.05), stroke: 'none' })); const e = secs.length - 1; g.append(line([le[e], te[e]], c.paper, 5), line([le[e], te[e]], ed, 1, { 'stroke-dasharray': '3 3' })); };
      function tick(t, dt) {
        const w = 0.85, a = -t * w; pitch += ((key === 'pitch' ? (Math.PI / 4) * (1 - Math.cos(t * 0.9)) : 0) - pitch) * Math.min(1, dt * 3);
        rot && rot.setAttribute('transform', `translate(${sx} ${sy}) rotate(${(t * w * 180) / Math.PI})`);
        front.replaceChildren(); live.replaceChildren();
        const mark = (x0, x1, r, ang, m = 4) => { for (let i = 0; i < m; i++) { const q = ang + (i / m) * TAU; if (Math.cos(q) * V[1] * 0.91 + Math.sin(q) * 0.41 < 0.08) continue; live.append(line([p(x0, r * Math.cos(q), cz + r * Math.sin(q)), p(x1, r * Math.cos(q), cz + r * Math.sin(q))], c.ink, 1.3, { opacity: 0.65 })); } };
        mark(-4.7, -2.7, 0.74, a, 3); mark(-9.6, -8.8, 0.25, a * 7, 2); mark(-8.5, -8.15, 0.25, a * 7, 2);
        const bc = col(['blades', 'pitch', 'wind'], '#d6dcdf'), order = [0, 1, 2].map((i) => a + (i / 3) * TAU + 0.5).sort((u, v) => Math.cos(u) - Math.cos(v));
        order.forEach((q) => blade(front, q, pitch + 0.1, key === 'pitch' || key === 'blades' ? c.a : bc === c.a ? '#d6dcdf' : bc));
        front.append(cylX(-0.6, 3.2, 0, cz, 1.55, 1.6, col(['shaft'], key === 'pitch' ? mix(c.a, '#ffffff', 0.45) : '#cbd3d7')), cylX(3.2, 4.2, 0, cz, 1.6, 1.15, col(['shaft'], '#d5dcdf')), cylX(4.2, 4.8, 0, cz, 1.15, 0.45, col(['shaft'], '#dfe4e6')));
        if (key === 'wind' || key === 'blades') for (let i = 0; i < 9; i++) { const f = (t * 0.35 + i * 0.37) % 1, y = -5 + ((i * 3.7) % 10), z = -1 + ((i * 2.9) % 9), x = 11 - f * 8, q = [p(x, y, z), p(x - 1.8, y, z)]; front.append(line(q, c.b, 2, { opacity: Math.sin(f * Math.PI) * 0.9 })); const e = q[1], dx = q[1][0] - q[0][0], dy = q[1][1] - q[0][1], l = Math.hypot(dx, dy); front.append(s('path', { d: `M${e[0] + (dx / l) * 6} ${e[1] + (dy / l) * 6}L${e[0] - (dy / l) * 4} ${e[1] + (dx / l) * 4}L${e[0] + (dy / l) * 4} ${e[1] - (dx / l) * 4}Z`, fill: c.b, opacity: Math.sin(f * Math.PI) * 0.9 })); }
        const flow = (q, k = 3) => { const L = q.slice(1).map((b, i) => Math.hypot(b[0] - q[i][0], b[1] - q[i][1])), S = L.reduce((u, v) => u + v, 0); for (let i = 0; i < k; i++) { let d = ((t * 0.3 + i / k) % 1) * S, j = 0; while (j < L.length - 1 && d > L[j]) d -= L[j++]; const f = d / L[j]; front.append(s('circle', { cx: q[j][0] + (q[j + 1][0] - q[j][0]) * f, cy: q[j][1] + (q[j + 1][1] - q[j][1]) * f, r: 3.4, fill: c.d, stroke: c.paper, 'stroke-width': 1 })); } };
        if (key === 'conv') flow([p(-11, 0, 4), p(-11, -1.75, 2.6), p(-7, -1.75, 2.6)]);
        if (key === 'cable' || key === 'grid') flow([p(-4.4, 1.6, -1.8), p(-4.4, 1.6, -9.3)]);
        if (key === 'yaw') { const q = Math.sin(t * 0.7) * 7; body.setAttribute('transform', ''); const c0 = p(-5, 0, 6.4), r = 34; front.append(s('path', { d: `M${c0[0] - r} ${c0[1]}A${r} ${r * 0.42} 0 0 0 ${c0[0] + r} ${c0[1]}`, fill: 'none', stroke: c.a, 'stroke-width': 2.4 }), s('circle', { cx: c0[0] + r * Math.sin((q / 7) * 1.4), cy: c0[1] + r * 0.42 * Math.cos((q / 7) * 1.4), r: 5, fill: c.a })); }
      }
      return { on(i) { key = STEPS[i][2]; paint(); tick(T, 0.016); }, tick };
    }
    return (i) => { step = i; api && api.on(i); };
  } });
}
