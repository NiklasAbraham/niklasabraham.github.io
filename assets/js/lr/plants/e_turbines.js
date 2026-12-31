// Head and flow choose the wheel. Borders rounded; limits from Voith. P = 9.81 Q H 0.9.
export default async function (el, K) {
  const { s, h, c, txt } = K; let lh = Math.log10(302), lq = Math.log10(103);
  const box = h('div', {}), map = h('div', {}), read = K.readout(), H = () => 10 ** lh, Q = () => 10 ** lq;
  const nf = (v) => (v < 10 ? v.toFixed(1) : Math.round(v).toLocaleString('en-GB'));
  const sh = K.slider({ label: 'Head (how far it falls)', min: Math.log10(2), max: Math.log10(1900), step: 0.005, value: lh, fmt: (v) => nf(10 ** v) + ' m', on: (v) => { lh = v; upd(); } });
  const sq = K.slider({ label: 'Flow', min: Math.log10(1), max: Math.log10(1000), step: 0.005, value: lq, fmt: (v) => nf(10 ** v) + ' m³/s', on: (v) => { lq = v; upd(); } });
  const EX = [['Village weir', 3, 10], ['Rhine, one machine', 12, 300], ['Goldisthal', 302, 103], ['Itaipu', 118, 700], ['Bieudron', 1869, 25]];
  const ex = h('div', { class: 'lr-row' }, EX.map(([n, a, b]) => K.button(n, () => { lh = Math.log10(a); lq = Math.log10(b); sh.set(lh); sq.set(lq); upd(); })));
  el.append(ex, K.row(sh, sq), read, box, map);
  const TY = { Pelton: 'free jets hit split cups on the rim', Francis: 'water comes in all around, leaves below', Kaplan: 'a propeller with blades that turn' };
  const pickT = (x) => (x < 40 ? 'Kaplan' : x <= 500 ? 'Francis' : 'Pelton');
  let G = {}, now = '', dot = null, X, Y;
  function wheel(t) { // 200 x 190 drawings, centre 100,92
    const g = s('g', {}), rot = s('g', {}), W = K.mix(c.b, '#ffffff', 0.72), st = { stroke: c.ink, 'stroke-width': 1.3, 'stroke-linejoin': 'round' }, metal = K.mix(c.ink, '#ffffff', 0.8), met2 = K.mix(c.ink, '#ffffff', 0.62);
    if (t === 'Pelton') { // seen along the shaft
      for (let i = 0; i < 16; i++) rot.append(s('path', { d: 'M-6 -46 L6 -46 L8 -52 Q12 -60 5 -67 L-3 -66 Q3 -58 -4 -52Z', fill: metal, ...st, transform: `rotate(${i * 22.5}) scale(-1 1)` }));
      rot.append(s('circle', { r: 47, fill: met2, ...st }), s('circle', { r: 36, fill: metal, ...st }), s('circle', { r: 11, fill: c.paper, ...st }), [0, 60, 120, 180, 240, 300].map((a) => s('circle', { r: 2.4, cx: 23 * Math.cos((a * Math.PI) / 180), cy: 23 * Math.sin((a * Math.PI) / 180), fill: c.ink })));
      g.append(s('path', { d: 'M0 141 L40 141 L62 148 L62 152 L40 159 L0 159Z', fill: metal, ...st }), s('path', { d: 'M0 145 L38 145 L60 149 L60 151 L38 155 L0 155Z', fill: c.b }), s('path', { class: 'jet', d: 'M62 150 L102 150', stroke: c.b, 'stroke-width': 6, 'stroke-dasharray': '9 3', fill: 'none' }), s('g', { transform: 'translate(100 92)' }, rot), s('path', { class: 'jet', d: 'M108 154 Q122 164 126 186', stroke: K.mix(c.b, '#ffffff', 0.4), 'stroke-width': 3, 'stroke-dasharray': '6 5', fill: 'none' }));
    } else if (t === 'Francis') { // seen from above, spiral case cut
      let d = '', e = ''; for (let i = 0; i <= 72; i++) { const a = (-90 + i * 5) * Math.PI / 180, r = 92 - (i / 72) * 30; d += (i ? 'L' : 'M') + (100 + r * Math.cos(a)).toFixed(1) + ' ' + (92 + r * Math.sin(a)).toFixed(1); }
      g.append(s('path', { d: d + 'L100 0Z', fill: W, stroke: 'none' }), s('path', { d, fill: 'none', ...st }), s('path', { d: 'M100 0 L0 0 L0 32 L100 32Z', fill: W, stroke: 'none' }), s('path', { d: 'M100 0 L0 0 M0 32 L92 32', fill: 'none', ...st }));
      for (const r of [76, 68]) g.append(s('path', { class: 'jet', d: (() => { let p = 'M4 ' + (92 - r) + ' L100 ' + (92 - r); for (let i = 1; i <= 60; i++) { const a = (-90 + i * 5) * Math.PI / 180, q = r - (i / 60) * 18; p += 'L' + (100 + q * Math.cos(a)).toFixed(1) + ' ' + (92 + q * Math.sin(a)).toFixed(1); } return p; })(), fill: 'none', stroke: c.b, 'stroke-width': 1.8, 'stroke-dasharray': '7 7' }));
      g.append(s('circle', { cx: 100, cy: 92, r: 53, fill: c.paper, ...st })); for (let i = 0; i < 18; i++) g.append(s('path', { d: 'M-7 -47 Q1 -51 8 -44 Q0 -46 -7 -47Z', fill: c.d, stroke: c.ink, 'stroke-width': 0.9, transform: `translate(100 92) rotate(${i * 20})` }));
      rot.append(s('circle', { r: 40, fill: metal, ...st })); for (let i = 0; i < 13; i++) rot.append(s('path', { d: 'M0 -39 Q15 -28 8 -12', fill: 'none', stroke: c.ink, 'stroke-width': 2, transform: `rotate(${i * 27.7})` })); rot.append(s('circle', { r: 11, fill: c.paper, ...st }));
      g.append(s('g', { transform: 'translate(100 92)' }, rot));
    } else { // Kaplan from the side in its tube
      g.append(s('path', { d: 'M52 0 L52 120 Q52 150 34 186 L166 186 Q148 150 148 120 L148 0Z', fill: W, stroke: 'none' }), s('path', { d: 'M52 0 L52 120 Q52 150 34 186 M148 0 L148 120 Q148 150 166 186', fill: 'none', ...st, 'stroke-width': 3 }));
      for (const x of [62, 76, 124, 138]) g.append(s('path', { class: 'jet', d: `M${x} 0 L${x} 184`, stroke: c.b, 'stroke-width': 1.8, 'stroke-dasharray': '7 7', fill: 'none' }));
      g.append(s('rect', { x: 93, y: 0, width: 14, height: 66, fill: met2, ...st })); g._k = []; g.append(rot); rot.setAttribute('data-kap', '1');
      g.append(s('path', { d: 'M84 66 L116 66 L118 104 Q112 130 100 138 Q88 130 82 104Z', fill: metal, ...st })); const front = s('g', {}); g.append(front); g._front = front;
    }
    g._rot = rot; return g;
  }
  function kap(g, t) { const f = [], b = []; for (let i = 0; i < 4; i++) { const a = t * 1.6 + (i * Math.PI) / 2, x = Math.cos(a), z = Math.sin(a), X0 = 100 + 16 * x, X1 = 100 + 45 * x, tw = 7 + 7 * Math.abs(z); const p = s('path', { d: `M${X0} ${90 - tw * 0.5} L${X1} ${88 - tw * (z > 0 ? 1 : -1)} L${X1} ${98 + tw * (z > 0 ? -0.2 : 0.4)} L${X0} ${98 + tw * 0.5}Z`, fill: c.d, stroke: c.ink, 'stroke-width': 1.2, 'stroke-linejoin': 'round' }); (z > 0 ? f : b).push(p); } g._rot.replaceChildren(...b); g._front.replaceChildren(...f); }
  function build(w) {
    const n = w < 640, W = w, cw = W / 3, sc = Math.min(1.25, (cw - 14) / 200), hh = 190 * sc + 56; G = {};
    const svg = s('svg', { viewBox: `0 0 ${W} ${hh}`, width: '100%', role: 'img', 'aria-label': 'Pelton, Francis and Kaplan turbine' });
    Object.keys(TY).forEach((t, i) => { const g = wheel(t), cx = cw * (i + 0.5), bar = s('rect', { x: cw * i + 6, y: hh - 4, width: cw - 12, height: 4, fill: c.a }), o = s('g', {}, s('g', { transform: `translate(${cx - 100 * sc} 4) scale(${sc})` }, g), txt(cx, 190 * sc + 20, t, { a: 'middle', size: 16, w: 700 }), n ? null : txt(cx, 190 * sc + 39, TY[t], { a: 'middle', size: 12.5, c: c.mut }), bar); G[t] = { o, g, bar, jets: [...g.querySelectorAll('.jet')] }; svg.append(o); });
    box.replaceChildren(svg);
    // field of head and flow
    const MH = n ? 270 : 290, L = 52, B = MH - 42, R = W - 10; X = (v) => L + (Math.log10(v) / 3) * (R - L); Y = (v) => B - ((Math.log10(v) - Math.log10(2)) / (Math.log10(1900) - Math.log10(2))) * (B - 10);
    const zone = (a, b, col, t) => [s('rect', { x: L, y: Y(b), width: R - L, height: Y(a) - Y(b), fill: K.mix(col, '#ffffff', 0.8) }), txt(L + 10, Y(b) + 15, t, { w: 600, size: 13.5 })];
    const pw = [1, 10, 100, 1000].map((mw) => { const q = (hd) => (mw * 1000) / (9.81 * 0.9 * hd), p = []; for (let i = 0; i <= 60; i++) { const hd = 2 * 950 ** (i / 60), v = q(hd); if (v >= 1 && v <= 1000) p.push([X(v), Y(hd)]); } const e = p[0]; return [s('path', { d: 'M' + p.map((z) => z.map((k) => k.toFixed(1)).join(' ')).join('L'), stroke: c.mut, 'stroke-dasharray': '3 4', fill: 'none' }), txt(Math.min(R - 34, p[Math.floor(p.length * 0.45)][0] + 6), p[Math.floor(p.length * 0.45)][1] - 7, mw.toLocaleString('en-GB') + ' MW', { size: 12, c: c.mut, halo: true })]; });
    dot = s('circle', { r: 8, fill: c.a, stroke: c.paper, 'stroke-width': 2 });
    const sv = s('svg', { viewBox: `0 0 ${W} ${MH}`, width: '100%', style: 'cursor:crosshair;margin-top:12px;touch-action:pan-y', role: 'img', 'aria-label': 'Field of head and flow with the three turbine types' }, zone(500, 1900, c.a, 'Pelton'), zone(40, 500, c.d, 'Francis'), zone(2, 40, c.b, 'Kaplan'), pw, [2, 10, 100, 1000].map((v) => txt(L - 8, Y(v), v.toLocaleString('en-GB') + ' m', { a: 'end', size: 12, c: c.mut })), [1, 10, 100, 1000].map((v) => txt(X(v), B + 15, v.toLocaleString('en-GB'), { a: v === 1 ? 'start' : v === 1000 ? 'end' : 'middle', size: 12, c: c.mut })), txt((L + R) / 2, MH - 9, 'flow, cubic metres per second', { a: 'middle', size: 12.5, c: c.mut }), dot);
    sv.addEventListener('click', (e) => { const r = sv.getBoundingClientRect(), px = ((e.clientX - r.left) * W) / r.width, py = ((e.clientY - r.top) * MH) / r.height; lq = Math.max(0, Math.min(3, ((px - L) / (R - L)) * 3)); lh = Math.max(Math.log10(2), Math.min(Math.log10(1900), Math.log10(2) + ((B - py) / (B - 10)) * (Math.log10(1900) - Math.log10(2)))); sh.set(lh); sq.set(lq); upd(); });
    map.replaceChildren(sv); upd();
  }
  function upd() {
    if (!dot) return; const a = H(), b = Q(), mw = (9.81 * a * b * 0.9) / 1000; now = pickT(a); dot.setAttribute('cx', X(b)); dot.setAttribute('cy', Y(a));
    for (const t in G) { G[t].o.setAttribute('opacity', t === now ? 1 : 0.28); G[t].bar.setAttribute('visibility', t === now ? 'visible' : 'hidden'); }
    read.set([['Turbine', now], ['Power', mw < 1 ? Math.round(mw * 1000) + ' kW' : (mw < 10 ? mw.toFixed(1) : Math.round(mw).toLocaleString('en-GB')) + ' MW'], ['Kettles of 2 kW', (+(mw * 500).toPrecision(2)).toLocaleString('en-GB')]]);
  }
  K.fit(box, build);
  K.loop(el, (t) => { for (const k in G) { const o = G[k], on = k === now, q = on ? t : 0; if (k === 'Kaplan') { if (on || !o.done) { kap(o.g, q); o.done = 1; } } else if (on) o.g._rot.setAttribute('transform', `rotate(${(k === 'Pelton' ? -1 : 1) * t * 50})`); if (on) o.jets.forEach((j) => j.setAttribute('stroke-dashoffset', -t * 38)); } });
}
