// Part "Water, storage and the rest": two plain charts.
const GIANTS = [
  ['Medog, Tibet (planned)', 60, 300], ['Three Gorges, China', 22.5, 95.7], ['Baihetan, China', 16, 60.1], ['Itaipu, Brazil and Paraguay', 14, 72.9], ['All water plants in Germany', 5.4, 17.1]];
export async function giants(el, K) {
  const { h, c } = K, a = h('div', {}), b = h('div', {}), g = h('div', { style: { display: 'grid', gap: '10px 28px' } }, a, b);
  el.append(g);
  K.fit(g, (w) => { g.style.gridTemplateColumns = w > 760 ? '1.35fr 1fr' : '1fr'; });
  const row = (i) => (r) => ({ name: r[0], value: r[i], c: r[0].includes('planned') ? K.mix(c.b, '#ffffff', 0.6) : r[0].includes('Germany') ? c.d : c.b });
  K.chart.bars(a, { unit: 'Power, GW', rows: GIANTS.map(row(1)), fmt: (v) => K.fmt(v) });
  K.chart.bars(b, { unit: 'Electricity in a year, TWh (2025; Medog: plan)', rows: [...GIANTS].sort((x, y) => y[2] - x[2]).map((r) => ({ ...row(2)(r), name: r[0].startsWith('All') ? 'Germany' : r[0].split(',')[0] })), fmt: (v) => K.fmt(v) });
}
// name, IPCC 2014 median, min, max, UNECE 2021 through OWID
const CO2 = [['Coal', 820, 740, 910, 970], ['Gas, combined cycle', 490, 410, 650, 439], ['Wood and crops', 230, 130, 420, null], ['Solar field', 48, 18, 180, 52], ['Geothermal', 38, 6, 79, null], ['Water', 24, 1, 2200, 117], ['Wind at sea', 12, 8, 35, 17], ['Nuclear', 12, 3.7, 110, 5.6], ['Wind on land', 11, 7, 56, 11]];
export async function co2(el, K) {
  const { s, h, c, txt } = K, box = h('div', { class: 'lr-chart' });
  el.append(h('div', { class: 'lr-unit' }, 'g CO2 equivalent per kWh, whole life'), K.key([['IPCC 2014, median', c.a], ['UNECE 2021', c.ink]]), box);
  K.fit(box, (w) => {
    const n = w < 560, L = n ? 0 : 165, R = w - 118, rh = n ? 46 : 34, H = CO2.length * rh + 8, x = (v) => L + (v / 1000) * (R - L);
    box.replaceChildren(s('svg', { viewBox: `0 0 ${w} ${H}`, width: '100%', role: 'img', 'aria-label': 'CO2 per kWh by plant' }, CO2.map(([name, m, lo, hi, u], i) => {
      const y = i * rh + (n ? 30 : 17);
      const g = s('g', {}, txt(n ? 0 : L - 10, n ? y - 17 : y, name, { a: n ? 'start' : 'end', w: 500 }), s('rect', { x: L, y: y - 8, width: Math.max(2, x(m) - L), height: 16, fill: c.a, rx: 1.5 }),
        u ? s('circle', { cx: x(u), cy: y, r: 5.5, fill: c.ink, stroke: c.paper, 'stroke-width': 1.5 }) : null, txt(Math.max(x(m), u ? x(u) : 0) + 11, y, u ? `${m}  /  ${u}` : String(m), { size: 13, w: 600 }));
      return K.tip(g, `${name}\nIPCC 2014: ${m} (range ${lo} to ${hi.toLocaleString('en-GB')})\n${u ? 'UNECE 2021: ' + u : 'UNECE: no value'}`);
    })));
  });
}
