// Loss of a three-phase line, 0.0295 ohm per km and phase (Oswald 2011, table 4.1, 4x265/35).
const R = 0.0295;
export default function (el, K) {
  const c = K.c; let U = 380, P = 1000, D = 100; const box = K.h('div', {}), out = K.readout(), kv = (v) => (v < 100 ? K.fmt(v, 0) : K.fmt(v, 0)) + ' kV';
  const sU = K.slider({ label: 'Voltage', min: Math.log(10), max: Math.log(750), value: Math.log(U), step: 0.001, fmt: (v) => kv(Math.exp(v)), on: (v) => { U = Math.exp(v); seg.set(null, true); draw(box.clientWidth); } });
  const seg = K.seg([[27, '27'], [110, '110'], [220, '220'], [380, '380'], [750, '750 kV']], (v) => { U = v; sU.set(Math.log(v), true); draw(box.clientWidth); }, { value: 380, label: 'Voltage' });
  const sP = K.slider({ label: 'Power sent', min: 100, max: 1500, step: 50, value: P, fmt: (v) => K.fmt(v, 0) + ' MW', on: (v) => { P = v; draw(box.clientWidth); } }), sD = K.slider({ label: 'Distance', min: 10, max: 800, step: 10, value: D, fmt: (v) => K.fmt(v, 0) + ' km', on: (v) => { D = v; draw(box.clientWidth); } });
  const draw = (w) => {
    const n = w < 560, H = n ? 230 : 250, L = 8, X = w - 8, I = (P * 1e6) / (Math.sqrt(3) * U * 1e3), l = (3 * R * I * I) / 1e6, dead = P / l, lost = Math.min(P, l * D), arr = P - lost, yb = H - 34, hh = n ? 96 : 118, sx = (d) => L + (d / D) * (X - L), reach = Math.min(D, dead), y0 = yb - 14 - hh, hot = Math.min(1, l / 6);
    const sv = K.s('svg', { viewBox: `0 0 ${w} ${H}`, width: '100%', role: 'img', 'aria-label': 'Power along the line' });
    sv.append(K.s('rect', { x: L, y: y0, width: X - L, height: hh, fill: K.mix(c.soft, c.a, 0.1 + 0.25 * hot) }), K.s('path', { d: `M${L} ${y0}L${sx(reach)} ${y0 + hh * (1 - (P - l * reach) / P)}L${sx(reach)} ${y0 + hh}L${L} ${y0 + hh}Z`, fill: c.b }));
    sv.append(K.txt(L, y0 - 32, 'Sent', { size: 12.5, c: c.mut }), K.txt(L, y0 - 13, K.fmt(P, 0) + ' MW', { size: 15, w: 700 }), K.txt(X, y0 - 32, 'Arrives', { size: 12.5, a: 'end', c: c.mut }), K.txt(X, y0 - 13, arr <= 0 ? 'nothing' : K.fmt(arr, 0) + ' MW', { size: 15, w: 700, a: 'end', c: arr <= 0 ? c.a : c.ink }));
    if (reach > D * 0.3) sv.append(K.txt(L + 12, y0 + hh - 18, 'power in the line', { size: 13, w: 600, c: c.paper }));
    if (lost / P > 0.25) sv.append(K.txt(X - 12, y0 + 18, 'lost as heat', { size: 13, w: 600, a: 'end', c: K.mix(c.a, c.ink, 0.25) }));
    if (dead < D) { const x = sx(dead), r = x < w / 2; sv.append(K.s('line', { x1: x, x2: x, y1: y0, y2: yb - 2, stroke: c.a, 'stroke-width': 2 }), K.txt(x + (r ? 8 : -8), y0 + hh / 2, `used up after ${K.fmt(dead, 0)} km`, { size: 13, w: 600, a: r ? 'start' : 'end', halo: true })); }
    sv.append(K.s('line', { x1: L, x2: X, y1: yb, y2: yb, stroke: c.mut })); for (let i = 0; i < 5; i++) { const d = (D * i) / 4, x = sx(d); sv.append(K.s('line', { x1: x, x2: x, y1: yb, y2: yb + 5, stroke: c.mut }), K.txt(x, yb + 18, K.fmt(d, 0) + (i === 4 ? ' km' : ''), { size: 12, c: c.mut, a: i ? (i === 4 ? 'end' : 'middle') : 'start' })); }
    box.replaceChildren(sv); out.set([['Current per phase', K.fmt(I, 0) + ' A'], ['Heat per kilometre', l < 1 ? K.fmt(l * 1000, 0) + ' kW' : K.fmt(l, 1) + ' MW'], ['Lost', arr <= 0 ? 'everything' : `${K.fmt(lost, 1)} MW, ${K.fmt((100 * lost) / P, 1)} %`], ['Kettles that could have run on the loss', K.fmt(Math.round((lost * 1000) / 2.2 / 100) * 100, 0)]]);
  };
  el.append(K.row(seg), K.row(sU), K.row(sP, sD), box, out); K.fit(box, draw);
}
