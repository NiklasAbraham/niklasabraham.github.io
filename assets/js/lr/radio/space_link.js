// Delay, strength and visible part of the Earth for a satellite at height h. Exact geometry of a sphere.
export default function (el, K) {
  const { c, s, txt } = K, RE = 6371, C = 299.792458, MU = 398600.4418; let hgt = 475, W = 0, api;
  const f = (v) => K.fmt(v >= 1000 && v < 35000 ? Math.round(v / 10) * 10 : Math.round(v), 0) + ' km', out = K.readout(), box = K.h('div', {});
  const sl = K.slider({ label: 'Height', min: Math.log10(300), max: Math.log10(35786), step: 'any', value: Math.log10(475), fmt: (v) => f(10 ** v), on: (v) => { hgt = 10 ** v; pre.set('', true); paint(); } });
  const pre = K.seg([['475', 'Starlink'], ['785', 'Iridium'], ['20189', 'GPS'], ['35786', 'Geostationary']], (v) => { hgt = +v; sl.set(Math.log10(hgt), true); paint(); }, { label: 'Known satellites' });
  el.append(K.row(pre), K.row(sl), box, out);
  K.fit(box, (w) => { W = w; const n = w < 560, H = n ? 170 : 290, k = (w - 60) / (2 * RE + 35786), R = RE * k, cx = 14 + R, cy = H / 2, g = s('g', {}), pulse = s('circle', { r: 4, fill: c.b }), sat = s('g', {}, s('rect', { x: 0, y: -4, width: 7, height: 8, rx: 1.5, fill: c.ink }), s('rect', { x: 1.5, y: -14, width: 4, height: 9, fill: c.a }), s('rect', { x: 1.5, y: 5, width: 4, height: 9, fill: c.a }));
    const lab = txt(0, 0, '', { size: 13, w: 600, a: 'middle', halo: true });
    box.replaceChildren(s('svg', { viewBox: `0 0 ${w} ${H}`, width: '100%', role: 'img', 'aria-label': 'Earth and satellite to scale' }, s('circle', { cx, cy, r: R, fill: K.mix(c.soft, c.a, 0.13), stroke: c.mut }), n ? null : txt(cx, cy, 'Earth', { a: 'middle', c: c.mut }), g, sat, pulse, lab)); api = { k, R, cx, cy, g, pulse, sat, lab, n, H }; paint(); });
  function paint() { if (!api) return; const { k, R, cx, cy, g, sat, lab } = api, r = RE + hgt, th = Math.acos(RE / r), X = cx + r * k, p = (a) => [cx + R * Math.cos(a), cy - R * Math.sin(a)], u = p(th), d = p(-th);
    g.replaceChildren(s('path', { d: `M${X} ${cy}L${u}A${R} ${R} 0 0 1 ${d}Z`, fill: c.a, 'fill-opacity': 0.13 }), s('path', { d: `M${u}A${R} ${R} 0 0 1 ${d}`, fill: 'none', stroke: c.a, 'stroke-width': 5 }), s('line', { x1: cx + R, x2: X, y1: cy, y2: cy, stroke: c.b, 'stroke-dasharray': '3 4' }));
    sat.setAttribute('transform', `translate(${X} ${cy})`); lab.textContent = f(hgt); const near = X < W - 110; lab.setAttribute('text-anchor', near ? 'start' : 'end'); lab.setAttribute('x', near ? X + 14 : W - 8); lab.setAttribute('y', near ? cy : cy - 26);
    const T = 2 * Math.PI * Math.sqrt(r ** 3 / MU) / 60, q = (hgt / 475) ** 2, ms = hgt / C; out.set([['One way', K.fmt(ms, ms < 10 ? 1 : 0) + ' ms'], ['Question and answer', K.fmt(4 * ms, 4 * ms < 10 ? 1 : 0) + ' ms'], ['Signal against 475 km', q < 0.995 ? K.fmt(1 / q, 1) + ' × stronger' : q < 1.005 ? 'the same' : K.fmt(+q.toPrecision(2)) + ' × weaker'], ['Sees at once', K.fmt(50 * (1 - RE / r), 1) + ' % of the Earth'], ['One turn', T < 180 ? K.fmt(T, 0) + ' min' : K.fmt(T / 60, 1) + ' h']]); }
  // the pulse runs at the speed of light, slowed ten times; it rests half a second at each end of the round trip
  let q = 0; K.loop(box, (_, dt) => { if (!api) return; q += dt; const D = Math.max(0.12, hgt / C / 1000 * 10), P = 2 * D + 0.5; q %= P; const z = q < D ? q / D : q < 2 * D ? 2 - q / D : 0; api.pulse.setAttribute('cx', api.cx + api.R + z * hgt * api.k); api.pulse.setAttribute('cy', api.cy); });
}
