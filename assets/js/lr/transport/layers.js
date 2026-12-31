import { iso, pd, prism, rnd, RAIL } from './track_lib.js';
const S = [
  ['The ground is cut and rolled', 'First the earth is dug away or heaped up to a dam, then rolled hard. Its surface slopes gently to one side. Water is the enemy of every railway, and here it must run off.'],
  ['A layer that cannot freeze', 'Wet soil swells when it freezes and lifts the track. So a thick layer of gravel and sand goes on top. Water drains through it and finds nothing to freeze to. This is the <b>frost protection layer</b>.'],
  ['A tight, firm top', 'Above it comes a well-graded mix of stone and sand, rolled dense. It keeps rain out of the soil below, and stops mud from rising into the stones above. A ditch or pipe at the side takes the water away.'],
  ['The first bed of ballast', 'Now the broken rock, as big as a child\'s fist. It is tipped, spread and pressed down. In the end about 30 centimetres will lie between the sleepers and the ground.'],
  ['The sleepers', 'A concrete sleeper every 60 centimetres, each 2.6 metres long and 300 kilograms heavy. Machines set them to the centimetre. Steel wires inside, pulled tight before the concrete set, keep it from cracking.'],
  ['The pads', 'A thin elastic pad goes where each rail will stand. It softens the blow of the wheels, and it separates the steel from the concrete electrically. The two rails can then carry the weak current that tells the signal box whether a train is here.'],
  ['The rails', 'The rails are lifted into place, 1,435 millimetres apart, measured between the inner faces of the heads. They lean inwards very slightly, one in forty, because the wheels are cone-shaped.'],
  ['The clips', 'Bent spring-steel clips are screwed down over the foot of the rail. They press it on with about two tonnes per rail on each sleeper and keep pressing when the pad gives. This grip is what stops the rail from growing in the heat.'],
  ['Fill up and tamp', 'More stones are poured between and beside the sleepers. A machine lifts the track to its final height and squeezes ballast under each sleeper. The shoulder at the side holds the track against moving sideways.'],
  ['The load comes', 'A wheel presses with up to 11 tonnes on a thumbnail of steel. The rail spreads it over several sleepers, each sleeper over the stones, the stones over the ground. Below, the pressure is so small that soil can bear it.'],
];
export default async function (el, K) {
  const { s, c, mix, txt } = K;
  K.stepper(el, { steps: S.map(([t, d]) => ({ t, d })), draw(stage) {
    let on = () => {}, cur = 0; const box = K.h('div', {}); stage.append(box);
    K.fit(box, (w) => {
      const n = w < 560, k = n ? (w - 10) / 5.55 : Math.min((w - 90) / 5.6, 128), oy = n ? 104 : 1.55 * k, H = n ? oy + 2.7 * k + 96 : oy + 2.7 * k + 22, P = iso(k, n ? 3.93 * k + 5 : 3.95 * k + 6, oy), line = mix(c.ink, '#ffffff', 0.35);
      const sv = s('svg', { viewBox: `0 0 ${w} ${H}`, width: '100%', role: 'img', 'aria-label': 'Cut-open railway track', style: 'display:block' }), G = [];
      const tone = (a) => ({ top: mix(a, '#ffffff', 0.28), side: a, front: mix(a, c.ink, 0.13) });
      const E = tone('#b59d86'), F = tone('#dcc7a0'), T = tone('#c3b7a6'), B = tone('#b9b4b1'), CC = tone('#d9d6d1'), ST = { top: '#8f98a3', side: '#66707c', front: '#4d5763' };
      const r = rnd(7), dots = (g, f, N, col, R = 1) => { for (let i = 0; i < N; i++) { const p = f(r(), r()); if (p) g.append(s('circle', { cx: p[0].toFixed(1), cy: p[1].toFixed(1), r: (R * (0.6 + r() * 0.8)).toFixed(1), fill: col })); } };
      const stones = (g, f, N) => { for (let i = 0; i < N; i++) { const p = f(r(), r()), q = 0.034 * k * (0.7 + r() * 0.6), a0 = r() * 6; g.append(s('path', { d: pd([0, 1, 2, 3, 4].map((j) => { const a = a0 + j * 1.256, m = q * (0.75 + r() * 0.45); return [p[0] + Math.cos(a) * m, p[1] + Math.sin(a) * m * 0.75]; })), fill: mix('#8d8784', '#ddd9d6', r()), stroke: '#6f6966', 'stroke-width': 0.5 })); } };
      const face = (x, y0, y1, z0, z1) => (u, v) => P(x, y0 + (y1 - y0) * u, z0 + (z1 - z0) * v), flat = (x0, x1, y0, y1, z) => (u, v) => P(x0 + (x1 - x0) * u, y0 + (y1 - y0) * v, z);
      const layer = (i, ...e) => { const g = s('g', { style: 'transition:opacity .5s,transform .6s' }, ...e); (G[i] ||= []).push(g); sv.append(g); return g; };
      // 0 ground, 1 frost layer, 2 protective layer: each stops a step further back
      let g = layer(0, prism(K, P, [[-2.0, -0.75], [2.15, -0.75], [2.15, -0.37], [-2.0, -0.3]], 0, 3.5, E, line)); dots(g, face(3.5, -1.9, 2.1, -0.73, -0.42), 70, '#8f7862', 1.2);
      g = layer(1, prism(K, P, [[-1.95, -0.32], [2.1, -0.37], [1.95, -0.08], [-1.8, -0.02]], 0, 3.1, F, line)); dots(g, face(3.1, -1.8, 1.95, -0.31, -0.1), 120, '#b39a6a', 0.9);
      g = layer(2, prism(K, P, [[-1.8, -0.03], [1.95, -0.08], [1.86, 0.06], [-1.72, 0.1]], 0, 2.75, T, line)); dots(g, face(2.75, -1.7, 1.85, -0.02, 0.05), 80, '#8b7d6a', 0.9);
      const zb = 0.36, bed = (z, a, b, x1, i, N) => { const q = layer(i, prism(K, P, [[-b, 0.08], [b, 0.05], [a, z], [-a, z]], 0, x1, B, line)); stones(q, flat(0, x1, -a, a, z), N); stones(q, (u, v) => P(x1 * u, a + (b - a) * (1 - v), 0.05 + (z - 0.05) * v), N * 0.32); stones(q, (u, v) => P(x1, (-b + 2 * b * u) * (1 - v * (1 - a / b)), 0.07 + (z - 0.07) * v), N * 0.42); return q; };
      bed(zb, 1.42, 1.72, 2.45, 3, n ? 230 : 330);
      const xs = [0.3, 0.9, 1.5, 2.1], sl = 1.3, y0 = 0.7175 + 0.036;
      xs.forEach((x) => layer(4, prism(K, P, [[-sl, zb], [sl, zb], [sl, zb + 0.17], [0.85, zb + 0.2], [0.62, zb + 0.2], [0.4, zb + 0.15], [-0.4, zb + 0.15], [-0.62, zb + 0.2], [-0.85, zb + 0.2], [-sl, zb + 0.17]], x - 0.13, x + 0.13, CC, line)));
      // the later filling lies between the sleepers and is drawn over their lower half
      const fill = layer(8); { const z = zb + 0.13; [0, 1, 2, 3, 4].forEach((i) => { const a = i ? xs[i - 1] + 0.13 : 0, b = i < 4 ? xs[i] - 0.13 : 2.45; fill.append(s('path', { d: pd([P(a, -1.62, z), P(b, -1.62, z), P(b, 1.62, z), P(a, 1.62, z)]), fill: B.top })); stones(fill, flat(a, b, -1.6, 1.6, z), n ? 60 : 85); }); fill.append(s('path', { d: pd([P(0, 1.6, z), P(2.45, 1.6, z), P(2.45, 1.95, 0.05), P(0, 1.95, 0.05)]), fill: B.side })); stones(fill, (u, v) => P(2.45 * u, 1.95 - 0.35 * v, 0.05 + (z - 0.05) * v), 150); fill.append(s('path', { d: pd([P(2.45, -1.95, 0.08), P(2.45, 1.95, 0.05), P(2.45, 1.6, z), P(2.45, -1.6, z)]), fill: B.front })); stones(fill, (u, v) => P(2.45, (-1.95 + 3.9 * u) * (1 - v * 0.18), 0.07 + (z - 0.07) * v), 210); }
      const zs = zb + 0.2, foot = (sd, z) => RAIL.map(([a, b]) => [sd * y0 + a, z + b]);
      xs.forEach((x) => [-1, 1].forEach((sd) => layer(5, prism(K, P, [[sd * y0 - 0.085, zs], [sd * y0 + 0.085, zs], [sd * y0 + 0.085, zs + 0.012], [sd * y0 - 0.085, zs + 0.012]], x - 0.09, x + 0.09, { top: c.d, side: mix(c.d, c.ink, 0.25), front: mix(c.d, c.ink, 0.35) }, line))));
      [-1, 1].forEach((sd) => { layer(6, prism(K, P, foot(sd, zs + 0.012), 0, 2.75, ST, '#39424d', { sw: 0.5 })); xs.forEach((x) => [-1, 1].forEach((q) => { const yy = sd * y0 + q * 0.105, a = P(x - 0.06, yy, zs + 0.03), b = P(x + 0.06, yy, zs + 0.03), m = P(x, yy - q * 0.045, zs + 0.045), h = P(x, yy, zs + 0.05); layer(7, s('path', { d: `M${a}Q${m} ${b}`, fill: 'none', stroke: c.a, 'stroke-width': n ? 2.4 : 3.2, 'stroke-linecap': 'round' }), s('circle', { cx: h[0], cy: h[1], r: n ? 1.7 : 2.3, fill: c.ink })); })); });
      // load: arrows that grow in width and pale with depth
      const load = layer(9); [-1, 1].forEach((sd) => { const q = P(1.5, sd * y0, zs + 0.185); load.append(s('path', { d: `M${q[0]} ${q[1] - (n ? 40 : 58)}V${q[1] - 4}m-6 -9l6 9l6 -9`, fill: 'none', stroke: c.a, 'stroke-width': 3, class: 'ld' })); [[2.46, 0.24, zb + 0.1, 0.42, 0.09, 0.5], [3.11, 0.5, -0.05, 0.68, -0.32, 0.3], [3.51, 0.72, -0.4, 0.74, -0.74, 0.16]].forEach(([x, a, z, b, z2, o]) => load.append(s('path', { d: pd([P(x, sd * y0 - a, z), P(x, sd * y0 + a, z), P(x, sd * y0 + b, z2), P(x, sd * y0 - b, z2)]), fill: c.a, opacity: o }))); });
      const q = P(1.5, -y0, zs); load.append(txt(q[0] + 10, q[1] - (n ? 40 : 60), '11 t', { size: 14, w: 700, c: c.a, halo: true }));
      // label of the present step, and the small cut through the fastening
      const A = [[3.5, 2.0, -0.55, 'ground'], [3.1, 1.9, -0.2, 'frost protection'], [2.75, 1.8, 0, 'protective layer'], [2.45, 1.55, 0.25, 'ballast'], [2.1, 1.3, zb + 0.1, 'sleeper B 70'], [2.1, y0, zs, 'pad'], [2.75, y0, zs + 0.15, 'rail 60E2'], [2.1, y0 + 0.1, zs + 0.04, 'spring clip'], [2.2, 1.7, 0.3, 'shoulder'], [3.5, 1.45, -0.55, 'pressure spreads and fades']], lab = s('g', {}), ins = s('g', { style: 'transition:opacity .4s' });
      const iw = n ? 138 : Math.min(200, w - 3.95 * k - 6 - 0.75 * k), is = iw / 0.42, IX = w - iw - 4, IY = n ? H - 122 : 6, ih = n ? 116 : 146, Q = (y, z) => [IX + iw / 2 + y * is, IY + ih - 26 - (z + 0.03) * is * 0.92], pd2 = (a, o) => s('path', { d: pd(a.map((v) => Q(...v))), 'stroke-linejoin': 'round', stroke: line, 'stroke-width': 0.8, ...o });
      ins.append(s('rect', { x: IX, y: IY, width: iw, height: ih, rx: 6, fill: c.paper, stroke: c.line }), pd2([[-0.2, -0.05], [0.2, -0.05], [0.2, 0.02], [0.115, 0.02], [0.09, 0], [-0.09, 0], [-0.115, 0.02], [-0.2, 0.02]], { fill: CC.side }));
      const pi = pd2([[-0.08, 0], [0.08, 0], [0.08, 0.009], [-0.08, 0.009]], { fill: c.d }), ri = pd2(RAIL.map(([a, b]) => [a, b + 0.009]), { fill: ST.side }), ci = s('g', {}, [-1, 1].map((d) => [pd2([[d * 0.135, 0.02], [d * 0.128, 0.05], [d * 0.1, 0.058], [d * 0.05, 0.036], [d * 0.055, 0.028], [d * 0.098, 0.045], [d * 0.12, 0.02]], { fill: c.a }), pd2([[d * 0.106 - 0.008, -0.045], [d * 0.106 + 0.008, -0.045], [d * 0.106 + 0.008, 0.062], [d * 0.106 + 0.016, 0.062], [d * 0.106 + 0.016, 0.078], [d * 0.106 - 0.016, 0.078], [d * 0.106 - 0.016, 0.062], [d * 0.106 - 0.008, 0.062]], { fill: '#58616c' })]));
      ins.append(pi, ri, ci); if (!n) ins.append(txt(IX + 9, IY + 15, 'Cut through the rail', { size: 12.5, c: c.mut })); sv.append(lab, ins); box.replaceChildren(sv);
      on = (i) => { cur = i; G.forEach((a, j) => a.forEach((g2) => { const v = j === 9 ? i === 9 : j <= i; g2.style.opacity = v ? 1 : 0; g2.style.transform = v ? '' : 'translateY(-26px)'; })); ins.style.opacity = i >= 5 && i <= 7 ? 1 : 0; ri.style.opacity = i > 5 ? 1 : 0.12; ci.style.opacity = i > 6 ? 1 : 0.1;
        const a = A[i], p = P(a[0], a[1], a[2]), wl = a[3].length * 7.4, tx = n ? Math.min(w - wl - 4, Math.max(4, p[0] + 14)) : Math.min(w - wl - 8, p[0] + 70), ty = n ? Math.min(H - 14, p[1] + 34) : p[1] + 40; lab.replaceChildren(s('path', { d: `M${p[0]} ${p[1]}L${tx - 5} ${ty}`, stroke: c.ink, fill: 'none', 'stroke-width': 1 }), s('circle', { cx: p[0], cy: p[1], r: 3, fill: c.ink }), txt(tx, ty, a[3], { size: 13.5, w: 600, halo: true })); };
      on(cur);
    });
    K.loop(box, (t) => { box.querySelectorAll('.ld').forEach((p) => p.setAttribute('transform', `translate(0 ${(Math.sin(t * 2.4) * 3).toFixed(1)})`)); });
    return (i) => on(i);
  } });
}
