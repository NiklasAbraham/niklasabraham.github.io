// One branch: what it buys, who takes its output. Data: trade-io.json (bin/industry_article/50_io.py)
export default async function (el, K) {
  const { c, h, fmt, mix } = K, D = await K.json('trade-io.json'), N = Object.fromEntries(D.sectors); let k = 'car';
  const END = [['exp', 'Exports'], ['house', 'Households'], ['gov', 'The state, as a consumer'], ['inv', 'Investment']], bn = (v) => fmt(v / 1000, v >= 99950 ? 0 : 1);
  const A = h('div', {}), B = h('div', {}), grid = h('div', { style: { display: 'grid', gap: '26px', alignItems: 'start' } }, A, B), out = K.readout();
  el.append(K.row(K.select(D.sectors, (v) => { k = v; draw(); }, { value: k, label: 'Branch' })), grid, out);
  const head = (t) => h('p', { style: { margin: '0 0 6px', fontWeight: 650, color: c.ink, fontSize: '15px' } }, t);
  let W = 0;
  function draw() {
    grid.style.gridTemplateColumns = W >= 680 ? 'minmax(0,1fr) minmax(0,1fr)' : 'minmax(0,1fr)';
    const buy = D.flow.filter((f) => f[1] === k).sort((a, b) => b[2] + b[3] - a[2] - a[3]).slice(0, 9).map((f) => ({ name: N[f[0]] + (f[0] === k ? ' (own branch)' : ''), values: { d: f[2] / 1000, i: f[3] / 1000 } }));
    const sell = [...D.flow.filter((f) => f[0] === k).map((f) => [N[f[1]] + (f[1] === k ? ' (own branch)' : ''), f[2], 0]), ...END.map(([e, n]) => [n, D.end[k + '>' + e] || 0, 1])].filter((x) => x[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, 9).map(([n, v, e]) => ({ name: n, values: e ? { e: v / 1000 } : { p: v / 1000 } }));
    A.replaceChildren(head(`What it buys: ${N[k]}`)); B.replaceChildren(head('Where its output goes'));
    const f = (v) => fmt(v, v >= 100 ? 0 : 1);
    K.chart.stack(A, { unit: 'billion euros, 2023', parts: [{ key: 'd', name: 'from Germany', c: c.a }, { key: 'i', name: 'imported', c: c.b }], rows: buy, fmt: f });
    K.chart.stack(B, { unit: 'billion euros, 2023, German output only', parts: [{ key: 'p', name: 'other producers', c: c.a }, { key: 'e', name: 'final buyers', c: c.d }], rows: sell, fmt: f });
    const e = (x) => D.end[k + x] || 0, pw = e('<PW');
    out.set([['Output', bn(pw) + ' bn €'], ['Own added value', fmt((100 * e('<BWS')) / pw, 0) + ' of 100 €'], ['Imported inputs', fmt((100 * e('<VL_PB_LV_Imp')) / pw, 0) + ' of 100 €'], ['Exported', fmt((100 * e('>exp')) / e('>all'), 0) + ' %']]);
  }
  K.fit(el, (w) => { W = w; draw(); });
}
