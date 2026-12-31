// Radar: a pulse goes out, a cloud throws a little of it back.
const C = 299792.458, F = 5.6e9;
export default async function (el, K) {
  const { c, s, h, txt, mix } = K; let km = 90, v = 15, run = 0, frame = () => {}, redraw = () => {};
  const box = h('div', {}), out = K.readout(); Object.assign(out.style, { boxSizing: 'border-box' });
  const res = () => { const t = (2 * km) / C * 1000, df = (2 * v * F) / (C * 1000); out.set([['Echo after', `${t.toFixed(3)} ms`], ['Distance = c × t / 2', `${Math.round(km)} km`], ['Doppler shift', `${df >= 0 ? '+' : '\u2212'}${Math.abs(Math.round(df)).toLocaleString('en-GB')} Hz`], ['Rain moves', v === 0 ? 'neither way' : `${Math.abs(v)} m/s ${v > 0 ? 'towards' : 'away'}`]]); };
  el.append(K.row(K.slider({ label: 'Distance of the rain', min: 15, max: 180, step: 1, value: km, fmt: (x) => `${x} km`, on: (x) => { km = x; res(); redraw(); } }), K.slider({ label: 'Wind towards the radar', min: -40, max: 40, step: 1, value: v, fmt: (x) => `${x} m/s`, on: (x) => { v = x; res(); redraw(); } })), box, out); res();
  K.fit(box, (w) => {
    const n = w < 560, H = 400, x0 = n ? 34 : 50, X = (d) => x0 + (d / 200) * (w - x0 - 10), g = 176, ry = 112;
    redraw = () => {
      const svg = s('svg', { viewBox: `0 0 ${w} ${H}`, width: '100%', role: 'img', 'aria-label': 'Radar pulse and echo' }), cx = X(km);
      svg.append(s('rect', { x: 0, y: 0, width: w, height: g, rx: 6, fill: c.soft }), s('rect', { x: 0, y: g, width: w, height: 8, fill: mix(c.line, c.mut, 0.3) }));
      svg.append(s('path', { d: `M${x0 - 2} ${ry}L${X(200)} ${ry - 38}V${ry + 38}Z`, fill: mix(c.a, '#ffffff', 0.9) }));
      svg.append(s('path', { d: `M${x0 - 10} ${g}L${x0 - 6} ${ry + 12}H${x0 + 2}L${x0 + 6} ${g}Z`, fill: mix(c.ink, '#ffffff', 0.2) }), s('path', { d: `M${x0 + 5} ${ry - 20}Q${x0 - 14} ${ry} ${x0 + 5} ${ry + 20}`, fill: 'none', stroke: c.ink, 'stroke-width': 5, 'stroke-linecap': 'round' }), s('line', { x1: x0 - 5, x2: x0 + 10, y1: ry, y2: ry, stroke: c.ink, 'stroke-width': 2 }));
      const cloud = s('g', { transform: `translate(${cx} ${ry - 6})` }, s('path', { d: 'M-26 8a13 13 0 0 1 3 -25a17 17 0 0 1 32 -5a14 14 0 0 1 16 30z', fill: mix(c.d, '#ffffff', 0.45) })), drops = s('g', {}); for (let i = 0; i < 9; i++) drops.append(s('line', { x1: -20 + i * 5.4, x2: -20 + i * 5.4 - v * 0.12, y1: 14 + (i % 3) * 9, y2: 21 + (i % 3) * 9, stroke: c.d, 'stroke-width': 2, 'stroke-linecap': 'round' })); cloud.append(drops); svg.append(cloud);
      if (v) { const a = 10 + Math.abs(v) * 0.9, dir = v > 0 ? -1 : 1, ax = cx - (dir * a) / 2; svg.append(s('path', { d: `M${ax} 44h${dir * a}m${-dir * 7} -5l${dir * 7} 5l${-dir * 7} 5`, stroke: c.ink, 'stroke-width': 2, fill: 'none' })); }
      svg.append(txt(Math.min(w - 40, Math.max(x0 + 40, cx)), 24, `${km} km`, { a: 'middle', size: 13, w: 700 }));
      const out_ = s('path', { fill: 'none', stroke: c.a, 'stroke-width': 4, 'stroke-linecap': 'round' }), back = s('path', { fill: 'none', stroke: c.b, 'stroke-width': 3, 'stroke-linecap': 'round' }); svg.append(out_, back);
      // scope
      const T = 222, B = 350, te = (2 * km) / C * 1000, Tm = 400 / C * 1000, XT = (t) => x0 + (t / Tm) * (w - x0 - 10), eh = Math.min(92, 88 * (30 / Math.max(30, km)) ** 1.0 + 6), wd = n ? 5 : 8;
      svg.append(txt(x0, T - 12, 'what the antenna hears', { size: 13, w: 600 }), s('rect', { x: x0, y: T, width: w - x0 - 10, height: B - T, fill: c.soft }), s('line', { x1: x0, x2: w - 10, y1: B, y2: B, stroke: c.mut }));
      const tr = s('path', { fill: 'none', stroke: c.ink, 'stroke-width': 2 }), clip = 'rd' + Math.random().toString(36).slice(2), cr = s('rect', { x: x0, y: T - 4, width: 0, height: B - T + 8 }); let d = `M${x0} ${B - 100}L${x0 + 5} ${B - 100}L${x0 + 7} ${B - 3}`; for (let x = x0 + 9; x < w - 10; x += 2.5) { const e = eh * Math.exp(-(((x - XT(te)) / wd) ** 2)); d += `L${x.toFixed(1)} ${(B - 3 - e - Math.abs(Math.sin(x * 12.9898) * 43758.5453 % 1) * 4).toFixed(1)}`; } tr.setAttribute('d', d);
      svg.append(s('defs', {}, s('clipPath', { id: clip }, cr)), s('g', { 'clip-path': `url(#${clip})` }, tr, txt(XT(te) + (km > 150 ? -14 : 12), B - Math.max(20, eh * 0.8), 'echo', { size: 13, w: 700, c: c.b, a: km > 150 ? 'end' : 'start' })), txt(x0 + 12, B - 92, 'own pulse', { size: 12.5, c: c.mut }));
      [0, 0.25, 0.5, 0.75, 1, 1.25].filter((_, i) => !n || i % 2 === 0).forEach((t) => svg.append(s('line', { x1: XT(t), x2: XT(t), y1: B, y2: B + 4, stroke: c.mut }), txt(XT(t), B + 15, `${t} ms`, { a: 'middle', size: 12, c: c.mut }), txt(XT(t), B + 33, `${Math.round((t * C) / 2000)} km`, { a: 'middle', size: 12, c: c.a })));
      box.replaceChildren(svg);
      const arc = (x, r, dir) => `M${x} ${ry - r}Q${x + dir * r * 0.35} ${ry} ${x} ${ry + r}`;
      frame = (t) => { const q = t * 0.14; const tt = K.still() ? te : Math.min(Tm, ((t % 10.5) * Tm) / 9); cr.setAttribute('width', XT(tt) - x0 + 1); const od = (tt / 1000) * C; if (od < 200) { out_.setAttribute('d', arc(X(od), 5 + od * 0.17, 1)); out_.style.opacity = od > km ? 0.35 : 1; } else out_.style.opacity = 0; if (tt > te / 2 && tt < te) { const p = km - (od - km); back.setAttribute('d', arc(X(p), 5 + (km - p) * 0.15 + 3, -1)); back.style.opacity = 0.9; } else back.style.opacity = 0; };
      frame(run);
    }; redraw();
  });
  K.loop(box, (t) => { run = t; frame(t); });
}
