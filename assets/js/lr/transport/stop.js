export default function (el, K) {
  const c = K.c, st = { v: 100, m: 2000, i: 0, w: 'dry' }, MU = { dry: [0.8, 0.35], wet: [0.5, 0.25], leaf: [0.3, 0.05] };
  const V = [{ n: 'Car', t0: 1, a: 8, road: 1, top: 200, c: c.mut }, { n: 'Lorry, 40 t', t0: 1, a: 5, road: 1, top: 80, c: c.d }, { n: 'ICE 3neo', t0: 2, a: 1.25, top: 300, c: c.a }, { n: 'Freight train', t0: 5, freight: 1, top: 100, c: c.b }];
  const one = (q) => { const v = Math.min(st.v, q.top), u = v / 3.6, g = 9.81, lam = Math.min(100, (40 * 58 / st.m) * 100); let a = q.freight ? (0.45 * lam) / 65 : q.a; const mu = MU[st.w][q.road ? 0 : 1] * g, lim = a > mu; a = Math.min(a, mu) - (g * st.i) / 1000; return { v, lam, lim, a, s: a <= 0.02 ? Infinity : u * q.t0 + (u * u) / 2 / a, r: u * q.t0 }; };
  const box = K.h('div', { class: 'lr-chart' }), out = K.readout(); let W = 0;
  const f = (s) => s === Infinity ? 'does not stop' : s >= 1000 ? K.fmt(s / 1000, 2) + ' km' : K.fmt(s, 0) + ' m';
  const draw = () => {
    if (!W) return; const R = V.map(one), mx = Math.max(200, ...R.map((r) => (r.s === Infinity ? 0 : r.s))), max = K.nice(0, mx * 1.02, 4), top = Math.max(mx * 1.04, max[max.length - 1]), H = 4 * 62 + 34, x = (s) => 6 + (Math.min(s, top) / top) * (W - 14);
    const sv = K.s('svg', { viewBox: `0 0 ${W} ${H}`, width: '100%', role: 'img', 'aria-label': 'Stopping distances' });
    max.forEach((v) => sv.append(K.s('line', { x1: x(v), x2: x(v), y1: 4, y2: H - 26, stroke: c.line }), K.txt(Math.max(12, Math.min(W - 24, x(v))), H - 12, v >= 1000 ? K.fmt(v / 1000) + ' km' : v + ' m', { a: 'middle', size: 12, c: c.mut })));
    R.forEach((r, i) => { const y = i * 62 + 8, q = V[i], e = r.s === Infinity ? W - 6 : x(r.s), x0 = x(0);
      sv.append(K.txt(6, y + 8, `${q.n} from ${K.fmt(r.v, 0)} km/h`, { size: 13, w: 600 }), K.txt(W - 6, y + 8, f(r.s), { a: 'end', size: 13.5, w: 700 }),
        K.s('rect', { x: x0, y: y + 21, width: Math.max(1, e - x0), height: 20, rx: 3, fill: q.c }), K.s('rect', { x: x0, y: y + 21, width: Math.max(1, x(Math.min(r.r, top)) - x0), height: 20, rx: 3, fill: K.mix(q.c, '#ffffff', 0.55) })); });
    box.replaceChildren(K.h('div', { class: 'lr-unit' }, 'Distance until standstill. Pale: the brakes do not bite yet'), sv);
    const F = R[3], I = R[2]; out.set([['Freight train brakes with', K.fmt(Math.max(0, F.a), 2) + ' m/s²'], ['Brake percentage', K.fmt(F.lam, 0) + (F.lam >= 100 ? ' (the most it uses)' : '')], ['Main-line limit of 1,000 m', F.s > 1000 ? 'freight train too heavy or too fast' : 'freight train keeps it'], ['ICE limited by', I.lim ? 'the grip on the rail' : 'its brakes']]);
  };
  const S = (label, k, min, max, step, fmt) => K.slider({ label, min, max, step, value: st[k], fmt, on: (v) => { st[k] = v; draw(); } });
  el.append(K.row(S('Speed (each at most its own top speed)', 'v', 40, 300, 10, (v) => v + ' km/h'), S('Mass of the freight train', 'm', 1000, 5000, 100, (v) => K.fmt(v, 0) + ' t'), S('Slope downhill', 'i', 0, 20, 1, (v) => v ? v + ' m per km' : 'flat')), K.row(K.seg([['dry', 'Dry'], ['wet', 'Wet'], ['leaf', 'Leaves']], (v) => { st.w = v; draw(); }, { label: 'Road and rail' })), box, out);
  K.fit(box, (w) => { W = w; draw(); });
}
