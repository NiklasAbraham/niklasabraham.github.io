// Channels, neighbours and listen before talk: a small slot-by-slot simulation.
const BANDS = {
  24: { name: '2.4 GHz', lo: 2400, hi: 2484, w: [20, 40], nw: 20, own: { 20: [2427, 2447], 40: [2427, 2467] }, nb: [6, 1, 11, 6, 3, 11, 6, 1, 9, 6, 11, 1].map((n) => 2407 + 5 * n), rate: { 20: 287, 40: 574 } },
  5: { name: '5 GHz', lo: 5150, hi: 5725, w: [20, 40, 80, 160], nw: 80, own: { 20: [5170, 5190], 40: [5170, 5210], 80: [5170, 5250], 160: [5170, 5330] }, nb: [5210, 5530, 5210, 5290, 5530, 5610, 5210, 5290, 5690, 5530, 5210, 5290], rate: { 20: 287, 40: 574, 80: 1201, 160: 2402 } },
  6: { name: '6 GHz', lo: 5945, hi: 6425, w: [20, 40, 80, 160, 320], nw: 80, own: { 20: [5945, 5965], 40: [5945, 5985], 80: [5945, 6025], 160: [5945, 6105], 320: [5945, 6265] }, nb: [6065, 5985, 6145, 6225, 6385, 6305, 5985, 6145, 6065, 6225, 6305, 6385], rate: { 20: 287, 40: 574, 80: 1201, 160: 2402, 320: 4804 } },
};
const SLOT = 0.009, TX = 2, GAP = 0.034, LOAD = 0.3;
function sim(st, T) { // st: [{a, b, me}]; ms
  let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647, n = st.length, ov = st.map((p) => st.map((q) => p.a < q.b && q.a < p.b));
  const S = st.map((p) => ({ q: p.me ? 1e9 : 0, next: p.me ? 1e9 : -Math.log(rnd()) * (TX / LOAD), cw: 15, bo: Math.floor(rnd() * 16), idle: 0, end: -1, bad: false })), log = [];
  for (let t = 0; t < T; t += SLOT) {
    const start = [];
    S.forEach((z, i) => { while (z.next < t) { z.q++; z.next += -Math.log(rnd()) * (TX / LOAD); } if (z.end > t) return; if (z.end > 0) { z.cw = z.bad ? Math.min(1023, z.cw * 2 + 1) : 15; if (!z.bad) z.q--; z.bo = Math.floor(rnd() * (z.cw + 1)); z.end = -1; z.idle = 0; } let busy = false; for (let j = 0; j < n; j++) if (j !== i && ov[i][j] && S[j].end > t) { busy = true; break; } if (busy) { z.idle = 0; return; } z.idle += SLOT; if (z.idle > GAP && z.q > 0) { if (z.bo <= 0) start.push(i); else z.bo--; } });
    start.forEach((i) => { S[i].bad = start.some((j) => j !== i && ov[i][j]); });
    start.forEach((i) => { S[i].end = t + TX; log.push([i, t, S[i].bad]); });
  }
  return log;
}
export default async function (el, K) {
  const { c, s, h, txt, mix } = K; let band = '5', width = 80, nb = 5, off = 0, redraw = () => {}, move = () => {};
  const out = K.readout(), wbox = h('div', {}), box = h('div', {});
  Object.assign(out.style, { boxSizing: 'border-box' });
  const mkW = () => { const B = BANDS[band]; if (!B.w.includes(width)) width = B.w[Math.min(1, B.w.length - 1)]; wbox.replaceChildren(K.seg(B.w.map((x) => [x, `${x} MHz`]), (v) => { width = v; go(); }, { value: width, label: 'Width of your channel' })); };
  const go = () => redraw();
  el.append(K.row(K.seg([['24', '2.4 GHz'], ['5', '5 GHz'], ['6', '6 GHz']], (v) => { band = v; mkW(); go(); }, { value: band, label: 'Band' }), wbox), K.row(K.slider({ label: 'Neighbours in this band', min: 0, max: 12, step: 1, value: nb, fmt: (v) => String(v), on: (v) => { nb = v; go(); } })), box, out);
  mkW();
  K.fit(box, (w) => {
    redraw = () => {
      const B = BANDS[band], own = B.own[width], n = w < 560, X = (f) => 8 + ((f - B.lo) / (B.hi - B.lo)) * (w - 16), all = [{ a: own[0], b: own[1], me: true }, ...B.nb.slice(0, nb).map((f) => ({ a: f - B.nw / 2, b: f + B.nw / 2 }))], near = all.map((q, i) => ({ ...q, i })).filter((q) => q.me || (q.a < own[1] && own[0] < q.b));
      const T = 1200, log = sim(near, T), mine = log.filter((q) => q[0] === 0), good = mine.filter((q) => !q[2]).length, share = Math.min(1, (good * TX) / T), rate = share * B.rate[width] * 0.75;
      let wait = 0; for (let i = 1; i < mine.length; i++) wait = Math.max(wait, mine[i][1] - mine[i - 1][1] - TX);
      const top = 24, sh = 128, rowH = n ? 14 : 13, base = top + sh, y0 = base + 62, H = y0 + Math.max(5, near.length) * rowH + 10, svg = s('svg', { viewBox: `0 0 ${w} ${H}`, width: '100%', role: 'img', 'aria-label': 'Channels and transmissions' });
      svg.append(txt(8, 9, `Channels in the ${B.name} band`, { size: 13, w: 600 }), s('line', { x1: 8, x2: w - 8, y1: base, y2: base, stroke: c.mut }));
      if (band === '5') svg.append(s('rect', { x: X(5350), y: top + 8, width: X(5470) - X(5350), height: sh - 8, fill: c.soft }), txt((X(5350) + X(5470)) / 2, base - 14, n ? 'closed' : 'not for Wi-Fi', { a: 'middle', size: 12, c: c.mut }));
      const hump = (q, hh, o) => { const x1 = X(q.a), x2 = X(q.b), e = Math.min(7, (x2 - x1) * 0.18); return s('path', { d: `M${x1} ${base}L${x1 + e} ${base - hh}H${x2 - e}L${x2} ${base}Z`, ...o }); };
      const level = {}; all.slice(1).forEach((q, i) => { const k = q.a; level[k] = (level[k] || 0) + 1; const hit = q.a < own[1] && own[0] < q.b; svg.append(hump(q, 30 + level[k] * 13, { fill: hit ? c.b : c.mut, 'fill-opacity': 0.16, stroke: hit ? c.b : c.mut, 'stroke-width': 1.4 })); });
      svg.append(hump(all[0], 104, { fill: c.a, 'fill-opacity': 0.28, stroke: c.a, 'stroke-width': 2.4 }), txt(Math.max(28, (X(own[0]) + X(own[1])) / 2), base - 114, 'you', { a: 'middle', size: 13, w: 700, c: c.a }));
      (band === '24' ? [2400, 2420, 2440, 2460, 2480] : band === '5' ? (n ? [5200, 5400, 5600] : [5200, 5300, 5400, 5500, 5600, 5700]) : (n ? [6000, 6200, 6400] : [6000, 6100, 6200, 6300, 6400])).forEach((f) => svg.append(txt(Math.min(w - (n ? 20 : 36), Math.max(n ? 20 : 36, X(f))), base + 14, f.toLocaleString('en-GB') + (n ? '' : ' MHz'), { a: 'middle', size: 12, c: c.mut })));
      svg.append(txt(8, y0 - 14, 'Who is on the air: a window of 40 ms', { size: 13, w: 600 }));
      const L = n ? 34 : 42, W = 40, cl = 'wf' + Math.random().toString(36).slice(2), g = s('g', {}), PX = (w - L - 8) / W;
      svg.append(s('defs', {}, s('clipPath', { id: cl }, s('rect', { x: L, y: y0 - 2, width: w - L - 8, height: 14 * rowH }))));
      near.forEach((q, r) => { svg.append(s('rect', { x: L, y: y0 + r * rowH, width: w - L - 8, height: rowH - 3, fill: c.soft }), txt(L - 6, y0 + r * rowH + rowH / 2 - 1, r ? String(q.i) : 'you', { a: 'end', size: 12, w: r ? 400 : 700, c: r ? c.mut : c.a })); });
      log.filter((q) => q[1] < 440).forEach(([r, t, bad]) => g.append(s('rect', { x: L + t * PX, y: y0 + r * rowH, width: TX * PX - 1, height: rowH - 3, fill: bad ? 'none' : r ? c.b : c.a, stroke: bad ? c.ink : 'none', 'fill-opacity': r ? 0.7 : 1, 'stroke-dasharray': bad ? '2 2' : null })));
      svg.append(s('g', { 'clip-path': `url(#${cl})` }, g)); if (log.some((q) => q[2] && q[1] < 440)) svg.append(txt(w - 8, y0 - 14, n ? 'dashed: collision' : 'dashed: two at once, both lost', { a: 'end', size: 12, c: c.mut }));
      box.replaceChildren(svg); move = (t) => g.setAttribute('transform', `translate(${-((t * 6) % 400) * PX} 0)`); move(off);
      out.set([['Neighbours in your way', `${near.length - 1} of ${nb}`], ['Your share of the air', `${Math.round(share * 100)} %`], ['Speed that arrives', `about ${rate >= 100 ? Math.round(rate / 10) * 10 : Math.round(rate)} Mbit/s`], ['Longest wait', `${Math.round(wait)} ms`]]);
    }; redraw();
  });
  K.loop(box, (t) => { off = t; move(t); });
}
