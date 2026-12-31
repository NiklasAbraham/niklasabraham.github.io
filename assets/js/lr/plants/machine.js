// Charts of the parts "One machine" and "From the plant to your socket".
export function hours(el, K) {
  const c = K.c, R = [['Nuclear (2021)', 92], ['Lignite', 53], ['Wind at sea', 31.7], ['Gas', 26], ['Hard coal', 20], ['Wind on land', 18.7], ['Solar', 10.1]];
  K.fit(el, (w) => {
    const n = w < 560, L = n ? 0 : 128, X = w - 12, g = n ? 46 : 32, H = 34 + R.length * g, sx = (v) => L + (v / 8.76) * (X - L);
    const sv = K.s('svg', { viewBox: `0 0 ${w} ${H}`, width: '100%', role: 'img', 'aria-label': 'Energy made by one gigawatt in a year' });
    sv.append(K.s('line', { x1: X, x2: X, y1: 26, y2: H, stroke: c.ink, 'stroke-dasharray': '4 4' }), K.txt(X, 12, 'never stops: 8.76 TWh', { a: 'end', size: 12.5, c: c.mut }));
    R.forEach(([name, p], i) => { const y = 30 + i * g + (n ? 18 : 0), v = (p / 100) * 8.76, x = sx(v), out = x + 150 < X; sv.append(K.txt(n ? 0 : L - 10, n ? y - 9 : y + 11, name, { a: n ? 'start' : 'end', size: 13, w: 500 }), K.s('rect', { x: L, y, width: X - L, height: 21, fill: c.soft }), K.s('rect', { x: L, y, width: x - L, height: 21, rx: 2, fill: c.a }), K.txt(out ? x + 7 : x - 7, y + 11, `${K.fmt(v, 1)} TWh · ${K.fmt(p, p % 1 ? 1 : 0)} %`, { a: out ? 'start' : 'end', size: 12.5, w: 600, c: out ? c.ink : c.paper })); });
    el.replaceChildren(sv);
  });
}
export function carnot(el, K) {
  const c = K.c; let cold = 30; const box = K.h('div', {}), out = K.readout();
  const P = [['Nuclear, Flamanville 3', 290, 38], ['Coal, Karlsruhe RDK 8', 600, 47.5], ['Gas and steam, Keadby 2', 1600, 64.18]], lim = (T, q = cold) => 100 * (1 - (q + 273.15) / (T + 273.15));
  const draw = (w) => {
    const n = w < 560, H = n ? 300 : 320, L = 42, X = w - 14, T = 14, B = H - 42, sx = (v) => L + (v / 1700) * (X - L), sy = (v) => B - (v / 90) * (B - T);
    const sv = K.s('svg', { viewBox: `0 0 ${w} ${H}`, width: '100%', role: 'img', 'aria-label': 'Carnot limit and three plants' });
    [0, 20, 40, 60, 80].forEach((v) => sv.append(K.s('line', { x1: L, x2: X, y1: sy(v), y2: sy(v), stroke: c.line }), K.txt(L - 6, sy(v), v + ' %', { a: 'end', size: 12, c: c.mut })));
    [0, 400, 800, 1200, 1600].forEach((v) => sv.append(K.txt(sx(v), B + 14, v, { a: 'middle', size: 12, c: c.mut })));
    sv.append(K.txt((L + X) / 2, H - 9, 'temperature on the hot side, °C', { a: 'middle', size: 12.5, c: c.mut }));
    let d = ''; for (let t = cold; t <= 1700; t += 10) d += (d ? 'L' : 'M') + sx(t).toFixed(1) + ' ' + sy(lim(t)).toFixed(1);
    sv.append(K.s('path', { d: d + `L${sx(1700)} ${B}L${sx(cold)} ${B}Z`, fill: c.soft }), K.s('path', { d, fill: 'none', stroke: c.ink, 'stroke-width': 2.2 }), K.txt(sx(n ? 760 : 900), sy(lim(n ? 760 : 900)) - 16, 'the limit', { a: 'end', size: 13, w: 600, halo: true }));
    P.forEach(([name, t, e], i) => { const x = sx(t), y = sy(e), yl = sy(lim(t)); sv.append(K.s('line', { x1: x, x2: x, y1: y, y2: yl, stroke: c.a, 'stroke-width': 1.4, 'stroke-dasharray': '3 3' }), K.s('circle', { cx: x, cy: yl, r: 3.5, fill: c.ink }), K.s('circle', { cx: x, cy: y, r: 6.5, fill: c.a, stroke: c.paper, 'stroke-width': 1.5 }));
      const s = name.split(', '), end = i === 2; sv.append(K.txt(end ? x - 12 : x + 12, y + 10, s[0], { a: end ? 'end' : 'start', size: 12.5, w: 600, halo: true }), K.txt(end ? x - 12 : x + 12, y + 26, `${s[1]}: ${K.fmt(e, e % 1 ? 1 : 0)} %`, { a: end ? 'end' : 'start', size: 12.5, c: c.mut, halo: true })); });
    box.replaceChildren(sv); out.set([['Limit at 290 °C', K.fmt(lim(290), 0) + ' %'], ['Limit at 600 °C', K.fmt(lim(600), 0) + ' %'], ['Limit at 1,600 °C', K.fmt(lim(1600), 0) + ' %']]);
  };
  el.append(K.row(K.slider({ label: 'Cold side', min: 5, max: 100, step: 1, value: cold, fmt: (v) => v + ' °C', on: (v) => { cold = v; draw(box.clientWidth); } })), box, out); K.fit(box, draw);
}
export function levels(el, K) {
  const c = K.c; K.chart.stack(el, { unit: 'Gigawatts installed, end of 2019', parts: [{ key: 'w', name: 'Wind on land', c: c.b }, { key: 'o', name: 'Wind at sea', c: K.mix(c.b, '#ffffff', 0.5) }, { key: 's', name: 'Solar', c: c.d }, { key: 'b', name: 'Biomass, small hydro and other', c: c.mut }], fmt: (v) => K.fmt(v, 1), rows: [
    { name: 'Extra-high, 380 / 220 kV', values: { w: 1.62, o: 7.47, s: 0.07, b: 0.03 } }, { name: 'High, 110 kV', values: { w: 19.76, o: 0.06, s: 2.54, b: 0.68 } }, { name: 'Medium, 10 to 30 kV', values: { w: 31.72, s: 18.70, b: 8.50 } }, { name: 'Low, 400 V', values: { w: 0.10, s: 27.78, b: 1.20 } }] });
}
