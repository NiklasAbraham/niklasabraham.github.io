// Lorries and cars per day at the permanent counters of the motorways (BASt), and lorries per day from the toll (BALM, November 2026).
export default async function (el, K) {
  const { c } = K, D = await K.json('c_traffic.json'), Y = D.years; let year = '2023', what = 'heavy', road = 'all';
  const top = K.h('div'), hold = K.h('div'), out = K.readout(), leg = K.h('div');
  const val = (q) => { if (year === 'toll') return q.t ? q.t[0] : null; const v = q.v[Y.indexOf(year)]; return v ? v[what === 'heavy' ? 1 : 0] : null; };
  const lim = () => (year !== 'toll' && what === 'all' ? [0, 30000, 60000, 90000, 120000] : [0, 5000, 10000, 15000, 20000]);
  const ramp = [K.mix(c.d, '#ffffff', 0.45), c.d, K.mix(c.d, c.a, 0.5), c.a, K.mix(c.a, '#000000', 0.5)], bin = (v) => { let i = 4; const L = lim(); while (i && v < L[i]) i--; return i; };
  const roads = [...new Set(D.st.map((q) => q.a))].sort((a, b) => a - b);
  const yr = K.seg([...Y.map((y) => [y, y]), ['toll', 'Nov 2026, toll']], (k) => { year = k; wh.style.opacity = k === 'toll' ? 0.4 : 1; paint(); }, { label: 'Year', value: '2023' }), wh = K.seg([['heavy', 'Heavy vehicles'], ['all', 'All vehicles']], (k) => { what = k; paint(); }, { label: 'Vehicles' }), sel = K.select([['all', 'All motorways'], ...roads.map((a) => [String(a), 'A ' + a])], (k) => { road = k; paint(); }, { label: 'Motorway', value: 'all' });
  top.append(K.row(yr), K.row(wh, sel)); el.append(top, leg, hold, out);
  const M = await K.map(hold, { fit: 'de', max: 14 }), S = M.W < 520 ? 2.7 : 3.8; let dots = [];
  const mk = D.st.map((q) => { const [x, y] = M.project([q.x, q.y]), e = K.s('circle', { cx: x, cy: y, stroke: '#ffffff' }); K.tip(e, () => { const v = q.v[4], L = [`A ${q.a}, ${q.n}`]; if (year !== 'toll') { const z = q.v[Y.indexOf(year)]; L.push(`${year}: ${z && z[0] ? K.fmt(z[0]) : '?'} vehicles a day`, `of these heavy: ${z && z[1] ? K.fmt(z[1]) : '?'}`); } else L.push(`Nov 2026: ${K.fmt(q.t[0])} toll lorries a day`, `with 5 or more axles: ${K.fmt(q.t[1])}`); return L.join('\n'); }); return [q, e]; });
  function paint() {
    if (!M) return; dots = mk.map(([q, e]) => [q, e, val(q)]).filter((z) => z[2] && (road === 'all' || String(q_(z)) === road)).sort((a, b) => a[2] - b[2]);
    M.g.replaceChildren(...dots.map(([, e, v]) => { const i = bin(v); e.setAttribute('fill', ramp[i]); e.dataset.r = S * (0.75 + i * 0.22); return e; })); size(M.k());
    const L = lim(); leg.replaceChildren(K.key(ramp.map((col, i) => [i === 4 ? `over ${K.fmt(L[4])}` : i ? `${K.fmt(L[i])} to ${K.fmt(L[i + 1])}` : `under ${K.fmt(L[1])}`, col, 'dot'])));
    if (!dots.length) return out.set('No counter with data here in this year.');
    const m = dots[dots.length - 1], h = dots[Math.floor(dots.length / 2)][2]; out.set([['Counters shown', K.fmt(dots.length)], ['Middle value a day', K.fmt(h)], ['Highest', `${K.fmt(m[2])} (A ${m[0].a}, ${m[0].n})`], ['One vehicle every', (86400 / m[2]).toFixed(1) + ' s there']]);
  }
  function q_(z) { return z[0].a; }
  function size(k) { dots.forEach(([, e]) => { const f = 1 / Math.pow(k, 0.72); e.setAttribute('r', e.dataset.r * f); e.setAttribute('stroke-width', 0.6 * f); }); }
  M.onzoom(size); paint();
}
