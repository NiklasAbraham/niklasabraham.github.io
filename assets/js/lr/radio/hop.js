// Bluetooth: 1,600 jumps a second over 79 channels.
export default async function (el, K) {
  const { c, s, h, txt, mix } = K; let avoid = false, redraw = () => {}, t0 = 0, upd = () => {};
  const box = h('div', {}), out = K.readout(); Object.assign(out.style, { boxSizing: 'border-box' });
  el.append(K.row(K.seg([['0', 'Jump everywhere'], ['1', 'Leave out busy channels']], (v) => { avoid = v === '1'; redraw(); }, { label: 'Hopping' })), box, out);
  const LO = 24, HI = 46; // a 22 MHz wide Wi-Fi channel
  K.fit(box, (w) => {
    redraw = () => {
      let sd = 11; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647, n = w < 560, N = n ? 32 : 64, H = 330, L = 44, T = 26, B = H - 42, sy = (k) => B - (k / 78) * (B - T), sx = (i) => L + ((i + 0.5) / N) * (w - L - 8);
      const seq = Array.from({ length: N }, () => { let k = Math.floor(rnd() * 79); while (avoid && k >= LO && k <= HI) k = Math.floor(rnd() * 79); return k; }), lost = seq.map((k) => k >= LO && k <= HI && rnd() < 0.75);
      const svg = s('svg', { viewBox: `0 0 ${w} ${H}`, width: '100%', role: 'img', 'aria-label': 'Hopping pattern' }, s('rect', { x: L, y: T, width: w - L - 8, height: B - T, fill: c.soft }), s('rect', { x: L, y: sy(HI) - 2, width: w - L - 8, height: sy(LO) - sy(HI) + 4, fill: mix(c.d, '#ffffff', 0.7) }), txt(w - 14, sy(HI) + 11, 'busy Wi-Fi channel', { a: 'end', size: 12.5, c: mix(c.d, c.ink, 0.35), w: 600 }));
      [0, 20, 40, 60, 78].forEach((k) => svg.append(txt(L - 7, sy(k), String(k), { a: 'end', size: 12, c: c.mut })));
      svg.append(txt(4, 11, 'channel number, each 1 MHz wide', { size: 12.5, c: c.mut }), txt(L, B + 16, '0', { size: 12, c: c.mut }), txt(w - 8, B + 16, `${N * 0.625} ms`, { a: 'end', size: 12, c: c.mut }), txt((L + w) / 2, B + 32, 'time', { a: 'middle', size: 12.5, c: c.mut }));
      const line = s('path', { fill: 'none', stroke: mix(c.a, '#ffffff', 0.6), 'stroke-width': 1 }), dots = seq.map((k, i) => s('rect', { x: sx(i) - (n ? 3.6 : 4.4), y: sy(k) - 3, width: n ? 7.2 : 8.8, height: 6, rx: 1.5, fill: lost[i] ? '#fff' : c.a, stroke: lost[i] ? c.b : c.a, 'stroke-width': 1.8 })); svg.append(line, ...dots); box.replaceChildren(svg);
      upd = (m) => { dots.forEach((d, i) => (d.style.opacity = i <= m ? 1 : 0)); line.setAttribute('d', 'M' + seq.slice(0, Math.max(1, m + 1)).map((k, i) => `${sx(i)} ${sy(k)}`).join('L')); const k = Math.min(N, m + 1), l = lost.slice(0, k).filter(Boolean).length; out.set([['Packets sent', String(k)], ['Lost, sent again', String(l)], ['Channels in use', avoid ? String(79 - (HI - LO + 1)) : '79'], ['Slowed down', '300 times']]); };
      t0 = -1; upd(N - 1); upd.N = N;
    }; redraw();
  });
  let last = -1; K.loop(box, (t) => { if (K.still()) return; if (t0 === -1) { t0 = t; last = -1; } if (t === 0) return; const m = Math.min(upd.N - 1, Math.floor(((t - t0) % (upd.N * 0.19 + 3)) / 0.19)); if (m !== last) { last = m; upd(m); } });
}
