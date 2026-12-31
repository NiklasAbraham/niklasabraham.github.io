// Part c: location quotient by state and industry; employees 31 March 2026 (BA).
export default async function (el, K) {
  const D = await K.json('c_jobs.json'), c = K.c; let ind = D.ind[0];
  const N = { BW: 'Baden-Württemberg', BY: 'Bavaria', BE: 'Berlin', BB: 'Brandenburg', HB: 'Bremen', HH: 'Hamburg', HE: 'Hesse', MV: 'Mecklenburg-W. Pomerania', NI: 'Lower Saxony', NW: 'North Rhine-Westphalia', RP: 'Rhineland-Palatinate', SL: 'Saarland', SN: 'Saxony', ST: 'Saxony-Anhalt', SH: 'Schleswig-Holstein', TH: 'Thuringia' };
  const lq = (s) => (ind.v[s] === null || ind.v[s] === undefined ? null : ind.v[s] / D.total[s] / (ind.v.DE / D.total.DE)), fill = (s) => { const q = lq(s); return q === null ? K.mix(c.line, c.paper, 0.5) : q < 1 ? K.mix(c.soft, c.a, q * 0.22) : K.mix(c.a, c.ink, Math.min(1, (q - 3) / 6)) && (q < 3 ? K.mix(K.mix(c.soft, c.a, 0.22), c.a, (q - 1) / 2) : K.mix(c.a, c.ink, Math.min(0.8, (q - 3) / 6))); };
  const sel = K.select(D.ind.map((x) => [x.k, x.n]), (k) => { ind = D.ind.find((x) => x.k === k); paint(); }, { label: 'Industry' }), out = K.readout(); el.append(K.row(sel), out);
  const wide = el.clientWidth > 700, grid = K.h('div', { style: { display: 'grid', gridTemplateColumns: wide ? '1fr 1fr' : '1fr', gap: '18px', alignItems: 'start' } }), a = K.h('div', {}), b = K.h('div', {}); el.append(grid); grid.append(a, b);
  const f = (v) => v.toLocaleString('en-GB'), t = (s) => `${N[s]}\n${ind.v[s] ? f(ind.v[s]) + ' employees' : 'number hidden by the agency'}\n${lq(s) ? 'location quotient ' + lq(s).toFixed(1) : ''}`;
  const M = await K.map(a, { fit: 'de', zoom: false, tip: t, h: wide ? 520 : 440 }), lab = K.s('g', {}); M.g.append(lab);
  const C = { BW: [9.1, 48.55], BY: [11.6, 48.95], BE: [13.4, 52.5], BB: [13.7, 51.9], HB: [8.8, 53.1], HH: [10, 53.55], HE: [9.05, 50.6], MV: [12.6, 53.75], NI: [9.3, 52.65], NW: [7.5, 51.5], RP: [7.4, 49.95], SL: [6.95, 49.4], SN: [13.3, 51.05], ST: [11.7, 51.95], SH: [9.7, 54.2], TH: [11, 50.9] };
  function paint() {
    for (const s in M.shapes) M.shapes[s].setAttribute('fill', fill(s)); lab.replaceChildren(...Object.keys(C).map((s) => { const q = lq(s), p = M.project(C[s]); return K.txt(p[0], p[1], q === null ? '–' : q.toFixed(1), { size: 13, w: 700, a: 'middle', c: q !== null && q > 2 && !['HB', 'HH', 'BE'].includes(s) ? c.paper : c.ink, halo: ['HB', 'HH', 'BE'].includes(s) }); }));
    const r = Object.keys(N).filter((s) => ind.v[s]).sort((x, y) => ind.v[y] - ind.v[x]), top = [...r].sort((x, y) => lq(y) - lq(x))[0], mx = ind.v[r[0]];
    out.set([['Germany', f(ind.v.DE) + ' employees'], ['Most people', N[r[0]]], ['Strongest for its size', `${N[top]}, ${lq(top).toFixed(1)} times the average`]]);
    b.replaceChildren(K.h('div', { class: 'lr-unit' }, 'Employees, and location quotient'), ...r.map((s) => K.h('div', { style: { display: 'grid', gridTemplateColumns: '150px 1fr 34px', gap: '8px', alignItems: 'center', fontSize: '13px', margin: '5px 0' } }, K.h('span', { style: { lineHeight: 1.15 } }, N[s]), K.h('span', { style: { display: 'flex', alignItems: 'center', gap: '6px' } }, K.h('i', { style: { display: 'block', height: '14px', width: `${(ind.v[s] / mx) * 66}%`, minWidth: '1px', background: lq(s) >= 1 ? c.a : K.mix(c.a, c.paper, 0.6) } }), K.h('span', { style: { whiteSpace: 'nowrap' } }, f(ind.v[s]))), K.h('b', { style: { textAlign: 'right' } }, lq(s).toFixed(1)))));
  }
  paint();
}
