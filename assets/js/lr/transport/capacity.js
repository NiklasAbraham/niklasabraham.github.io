// How many trains fit on one track. One direction, expresses evenly spaced, freight at 100 km/h waits at passing places d km apart. Pure arithmetic, no braking times.
const VS = 100, LEN = 120;
export function calc(f, vf, d, h) {
  if (!f || vf <= VS) { const total = Math.floor(60 / h + 1e-9), g = Math.max(0, total - f); return { n: f ? g / f : g, total, g, lose: 0, same: true }; }
  const T = 60 / f, lose = d / VS * 60 - d / vf * 60, w = T - 2 * h - lose, n = w < -1e-9 ? 0 : Math.floor(w / h + 1e-9) + 1;
  return { n, g: n * f, total: f + n * f, lose, T };
}
export default async function (el, K) {
  const { c, s, txt, mix } = K, st = { f: 2, vf: 200, d: 40, h: 3 }, out = K.readout(), box = K.h('div', {});
  const S = { f: K.slider({ label: 'Expresses per hour', min: 0, max: 8, step: 1, value: st.f, on: (v) => { st.f = v; draw(); } }), vf: K.slider({ label: 'Speed of the expresses', min: 100, max: 250, step: 10, value: st.vf, fmt: (v) => v + ' km/h', on: (v) => { st.vf = v; draw(); } }), d: K.slider({ label: 'Distance between passing places', min: 10, max: 60, step: 10, value: st.d, fmt: (v) => v + ' km', on: (v) => { st.d = v; draw(); } }), h: K.slider({ label: 'Smallest safe gap between trains', min: 2, max: 6, step: 0.5, value: st.h, fmt: (v) => v + ' min', on: (v) => { st.h = v; draw(); } }) };
  const pre = { mixed: { f: 2, vf: 200, d: 40, h: 3 }, busy: { f: 4, vf: 200, d: 40, h: 3 }, side: { f: 4, vf: 200, d: 20, h: 3 }, same: { f: 4, vf: 100, d: 40, h: 3 }, own: { f: 0, vf: 200, d: 40, h: 3 } };
  el.append(K.row(K.seg([['mixed', '2 expresses'], ['busy', '4 expresses'], ['side', 'More passing places'], ['same', 'All equally slow'], ['own', 'Expresses on their own line']], (v) => { Object.assign(st, pre[v]); for (const k in S) S[k].set(st[k], true); draw(); }, { label: 'Examples' })), box, out, K.h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,310px),1fr))', gap: '4px 34px', marginTop: '10px' } }, S.f, S.vf, S.d, S.h));
  let W = 0; K.fit(box, (w) => { W = w; draw(); });
  function draw() {
    if (!W) return; const n = W < 560, H = n ? 330 : 380, L = n ? 40 : 62, R = W - 8, T = 26, B = H - 40, X0 = 0, X1 = n ? 90 : 150, x = (t) => L + (t - X0) / (X1 - X0) * (R - L), y = (k) => B - k / LEN * (B - T), r = calc(st.f, st.vf, st.d, st.h);
    const g = s('g', { 'clip-path': 'url(#e-cap)' }), sv = s('svg', { viewBox: `0 0 ${W} ${H}`, width: '100%', role: 'img', 'aria-label': 'Train graph' }, s('defs', {}, s('clipPath', { id: 'e-cap' }, s('rect', { x: L, y: T, width: R - L, height: B - T }))), s('rect', { x: L, y: T, width: R - L, height: B - T, fill: c.soft }));
    for (let t = 0; t <= X1; t += 30) sv.append(s('line', { x1: x(t), x2: x(t), y1: T, y2: B, stroke: c.line }), txt(x(t), B + 14, t + ' min', { size: 12, c: c.mut, a: t ? (t === X1 ? 'end' : 'middle') : 'start' }));
    for (let k = 0; k <= LEN; k += st.d) sv.append(s('line', { x1: L, x2: R, y1: y(k), y2: y(k), stroke: mix(c.mut, c.paper, 0.35), 'stroke-dasharray': '5 4' }), txt(L - 5, y(k), k + (n ? '' : ' km'), { size: 12, c: c.mut, a: 'end' }));
    const line = (p, col, w) => g.append(s('path', { d: 'M' + p.map((q) => x(q[0]).toFixed(1) + ' ' + y(q[1]).toFixed(1)).join('L'), fill: 'none', stroke: col, 'stroke-width': w }));
    const N = Math.ceil(LEN / st.d);
    if (r.same) { const h = 60 / Math.floor(60 / st.h + 1e-9), per = st.f ? Math.max(1, Math.round(60 / h / st.f)) : 0; for (let i = -Math.ceil(80 / h); i * h < X1; i++) { const e = per && ((i % per) + per) % per === 0; line([[i * h, 0], [i * h + LEN / VS * 60, LEN]], e ? c.a : c.b, e ? 3 : 1.8); } }
    else {
      const M0 = -Math.ceil(200 / r.T);
      for (let m = M0; m * r.T < X1; m++) {
        line([[m * r.T, 0], [m * r.T + LEN / st.vf * 60, LEN]], c.a, 3);
        for (let j = 0; j < r.n; j++) { const p = []; for (let k = 0; k < N; k++) { const a = Math.min(LEN, k * st.d), b = Math.min(LEN, a + st.d), t = (m + k) * r.T + a / st.vf * 60 + st.h * (1 + j); p.push([t, a], [t + (b - a) / VS * 60, b]); } line(p, c.b, 1.8); }
      }
    }
    sv.append(g, txt(L, 12, n ? 'Passing places dashed' : 'Distance along the line. Dashed: places where a train can be overtaken', { size: 12.5, c: c.mut }), txt(R, H - 9, 'Time', { size: 12.5, c: c.mut, a: 'end' }));
    box.replaceChildren(K.key([['Express, ' + st.vf + ' km/h', c.a, 'ln'], ['Freight train, 100 km/h', c.b, 'ln'], ['Flat blue line: waiting', mix(c.b, c.paper, 0.5), 'ln']]), sv);
    const pct = r.total / Math.floor(60 / st.h + 1e-9) * 100;
    out.set([['Trains per hour', String(r.total)], ['of them freight', r.g ? String(r.g) : 'none fits'], ['Freight loses to an express', r.lose ? K.fmt(r.lose, 0) + ' min per section' : 'nothing'], ['Against all trains at one speed', Math.round(pct) + ' %']]);
  }
}
