export default async function (el, K) {
  const c = K.c, Y = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];
  const S = [['Permitted', [194, 57, 15, 7, 11, 38, 13, 108, 132, 66, 45], c.d], ['Construction started', [101, 54, 28, 77, 20, 37, 32, 47, 86, 97, 83], c.b], ['Put into operation', [64, 49, 39, 33, 50, 41, 27, 30, 48, 31, 78], '#3a4650']];
  const box = K.h('div', {}); el.append(box);
  K.fit(box, (w) => { const n = w < 620, L = 38, gap = 14, cw = n ? w - L : (w - L - 2 * gap) / 3, ph = n ? 120 : 240, bh = ph + 48, g = K.s('svg', { viewBox: `0 0 ${w} ${n ? bh * 3 : bh}`, width: '100%', role: 'img', 'aria-label': 'Coal power in China: permitted, started, finished, by year' });
    S.forEach(([t, v, col], q) => { const x0 = L + (n ? 0 : q * (cw + gap)), y0 = (n ? q * bh : 0) + 26, sy = (z) => y0 + ph - (z / 200) * ph, bw = cw / Y.length; g.append(K.txt(x0, y0 - 14, t, { size: 14, w: 700 }));
      for (let z = 0; z <= 200; z += n ? 100 : 50) { g.append(K.s('line', { x1: x0, x2: x0 + cw, y1: sy(z), y2: sy(z), stroke: z ? c.line : c.mut })); if (n || !q) g.append(K.txt(L - 6, sy(z), z, { a: 'end', size: 12, c: c.mut })); }
      v.forEach((z, j) => { g.append(K.tip(K.s('rect', { x: x0 + j * bw + bw * 0.12, y: sy(z), width: bw * 0.76, height: y0 + ph - sy(z), fill: col }), `${t}, ${Y[j]}\n${j < 10 ? 'about ' : ''}${z} GW`)); if (j === 10) g.append(K.txt(x0 + j * bw + bw / 2, sy(z) - 9, z, { a: 'middle', size: 12.5, w: 700 })); if (j % 5 === 0) g.append(K.txt(j === 10 ? x0 + cw : x0 + j * bw + bw / 2, y0 + ph + 13, Y[j], { a: j === 10 ? 'end' : 'middle', size: 12, c: c.mut })); }); });
    box.replaceChildren(K.h('div', { class: 'lr-unit' }, 'Gigawatts of coal power a year'), g); });
}
