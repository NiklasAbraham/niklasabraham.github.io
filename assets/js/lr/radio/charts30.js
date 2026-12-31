// Part "The phone network": three small charts. Data: UiTM field trial; Bundesnetzagentur Jahresbericht TK 2025; 3GPP
export function setup(el, K) {
  const f = (v) => v.toFixed(1) + ' s';
  K.chart.bars(el, { unit: 'Seconds until the other phone rings', fmt: f, rows: [
    { name: 'Both phones awake', value: 1.67, c: K.mix(K.c.a, '#ffffff', 0.45) }, { name: 'Caller asleep', value: 2.287, c: K.mix(K.c.a, '#ffffff', 0.45) }, { name: 'Other phone asleep', value: 3.02, c: K.mix(K.c.a, '#ffffff', 0.45) }, { name: 'Both asleep', value: 3.71, c: K.c.a }] });
}
export function stations(el, K) {
  const R = [['2023', 77201, 87905, 49571], ['2024', 77543, 88373, 56558], ['2025', 79512, 92036, 67272]];
  K.chart.stack(el, { unit: 'Base stations, end of year', fmt: (v) => Math.round(v).toLocaleString('en-GB'), parts: [{ key: 'g2', name: '2G', c: K.mix(K.c.mut, '#ffffff', 0.45) }, { key: 'g4', name: '4G', c: K.mix(K.c.a, '#ffffff', 0.45) }, { key: 'g5', name: '5G', c: K.c.a }], rows: R.map((r) => ({ name: r[0], values: { g2: r[1], g4: r[2], g5: r[3] } })) });
}
export function generations(el, K) {
  const { c, s, h, txt } = K, G = [
    { k: '1G', y: '1985 to 2000', bw: 0.02, bl: '20 kHz', n: 'C-Netz', w: 'Speech as a continuous wave, one frequency per call, so a call was easy to overhear. From 1991 the channels were narrowed to fit in more. Room for about 800,000 customers in all of Germany.' },
    { k: '2G', y: '1992 to 2028 (planned)', bw: 0.2, bl: '200 kHz', n: 'GSM', w: 'Speech becomes bits. Eight calls take turns on one channel. The SIM card, encryption, roaming and the SMS arrive.' },
    { k: '3G', y: '2004 to 2021', bw: 5, bl: '5 MHz', n: 'UMTS', w: 'Everybody sends at once on a wide channel, and each signal carries its own code to be told apart. The mobile internet begins.' },
    { k: '4G', y: 'since 2010', bw: 20, bl: 'up to 20 MHz', n: 'LTE', w: 'The air is cut into tiles of 180 kHz and handed out every millisecond. Everything is data, speech too.' },
    { k: '5G', y: 'since 2019', bw: 100, bl: 'up to 100 MHz*', n: 'NR', w: 'The same tiles in several sizes, much wider channels at 3.6 GHz and panels that point beams at single phones. The target set for the standard was 20 gigabits a second at the peak.' },
    { k: '6G', y: 'expected around 2030', bw: null, bl: 'not decided', n: 'in the making', w: 'First specifications are due at the end of 2028. Channels should become wider again, and masts may learn to sense objects by their echoes.' }];
  const seg = K.seg(G.map((g) => [g.k, g.k]), (k) => show(k), { value: '4G', label: 'Generation' }), stage = h('div', {}), out = h('div', { style: { padding: '6px 2px 0', minHeight: '118px' } });
  el.append(K.row(seg), stage, out); let cur = '4G', W = 0;
  const draw = (w) => { W = w; const n = w < 560, L = n ? 38 : 48, R = w - (n ? 104 : 150), g = 30, x = (v) => L + ((Math.log10(v) - Math.log10(0.01)) / 4) * (R - L);
    const sv = s('svg', { viewBox: `0 0 ${w} ${G.length * g + 26}`, width: '100%', role: 'img', 'aria-label': 'Channel width by generation, logarithmic' }, [0.01, 0.1, 1, 10, 100].map((v) => [s('line', { x1: x(v), x2: x(v), y1: 0, y2: G.length * g, stroke: c.line }), txt(x(v), G.length * g + 13, v < 1 ? v * 1000 + ' kHz' : v + ' MHz', { a: 'middle', size: 12, c: c.mut })]));
    G.forEach((q, i) => { const y = i * g, on = q.k === cur, r = s('g', { style: 'cursor:pointer', onclick: () => seg.set(q.k) }, s('rect', { x: 0, y, width: w, height: g, fill: on ? c.soft : 'transparent' }), txt(4, y + 15, q.k, { size: 14, w: on ? 700 : 500, c: on ? c.a : c.ink }));
      if (q.bw) r.append(s('rect', { x: L, y: y + 6, width: x(q.bw) - L, height: 18, rx: 2, fill: on ? c.a : K.mix(c.a, '#ffffff', 0.62) }));
      r.append(txt((q.bw ? x(q.bw) : L) + 7, y + 15, q.bl, { size: 12.5, w: on ? 600 : 400, halo: true })); sv.append(r); }); stage.replaceChildren(sv); };
  function show(k) { cur = k; const q = G.find((z) => z.k === k); out.replaceChildren(...[h('b', { style: { color: c.a } }, `${q.k}, ${q.n}: ${q.y}`), h('p', { style: { margin: '4px 0 0' } }, q.w), k === '5G' ? h('p', { style: { margin: '4px 0 0', fontSize: '13px', color: c.mut } }, '* On frequencies below 6 GHz.') : null].filter(Boolean)); if (W) draw(W); }
  K.fit(stage, draw); show('4G');
}
