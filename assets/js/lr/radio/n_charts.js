// Charts of the part "The phone network", second round. Data: assets/radio-article/n_charts.json, made by bin/radio_article/31_charts.py
export async function subscribers(el, K) {
  const d = await K.json('n_charts.json'), { c } = K, f = (v) => (v >= 1e6 ? +(v / 1e6).toFixed(1) + ' m' : v >= 1000 ? Math.round(v / 1000) + ',000' : String(v));
  const seg = K.seg([['log', 'Every step ten times more'], ['lin', 'Ordinary scale']], (k) => ch.update({ logy: k === 'log', y: k === 'log' ? [500, 400e6] : [0, 240e6], yticks: k === 'log' ? [1000, 1e4, 1e5, 1e6, 1e7, 1e8] : [0, 5e7, 1e8, 1.5e8, 2e8] }), { value: 'log', label: 'Scale' }); el.append(K.row(seg));
  const ch = K.chart.line(el, { unit: 'Mobile subscriptions in Germany, end of year', h: 340, logy: true, y: [500, 400e6], x: [1970, 2026], xticks: el.clientWidth < 560 ? [1970, 1985, 2000, 2015] : [1970, 1980, 1990, 2000, 2010, 2020], yticks: [1000, 1e4, 1e5, 1e6, 1e7, 1e8], yfmt: f, series: [{ name: 'A-Netz', c: c.mut, points: d.anetz }, { name: 'All registered cards', c: c.a, points: d.reg }, { name: 'In use by people', c: c.b, points: d.lines }], labels: false, marks: (el.clientWidth < 560 ? [] : [{ x: 1985, t: 'C-Netz' }]).concat([{ x: 1992, t: 'D1, D2' }, { x: 2007, t: 'iPhone' }]) });
}
export async function speeds(el, K) {
  const d = await K.json('n_charts.json'), { c } = K, L = K.mix(c.a, '#ffffff', 0.45);
  K.chart.bars(el, { unit: 'Download in Mbit/s', max: 300, fmt: (v) => String(Math.round(v)), rows: [{ name: 'In the contract', value: 300, c: c.ink }, ...d.speeds.map(([n, v]) => ({ name: n + ', measured', value: v, c: n === 'Telekom' ? c.a : L }))] });
}
export async function cells(el, K) {
  const d = await K.json('n_charts.json'); K.chart.columns(el, { unit: 'First orders for a radio cell query in Germany, per year', h: 250, rows: d.cells.map(([y, v]) => ({ name: String(y), value: v, c: K.c.a })), fmt: (v) => Math.round(v).toLocaleString('en-GB') });
}
export async function talk(el, K) {
  const d = await K.json('n_charts.json'), { c } = K; K.chart.bars(el, { unit: 'Billion minutes spoken from Germany in 2025', fmt: (v) => String(Math.round(v)), rows: d.talk.map(([n, , , v]) => ({ name: n, value: v, c: n.startsWith('App') ? c.b : n.startsWith('Mobile') ? c.a : K.mix(c.a, '#ffffff', 0.5), note: '(2023: ' + d.talk.find((r) => r[0] === n)[1] + ')' })) });
}
