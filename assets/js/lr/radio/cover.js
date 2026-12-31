// Coverage in the 400 districts. Data: bin/radio_article/30_districts.py (Bundesnetzagentur, Mobilfunk-Monitoring June 2026; BKG VG2500)
export default async function (el, K) {
  const { c, s, h } = K, D = await K.json('districts.json');
  const M = { w: { l: 'White spots', u: 'Area without any 4G or 5G', b: [0.01, 0.5, 1, 2, 5, 10], col: c.b, t: ['none', 'to 0.5 %', '0.5 to 1', '1 to 2', '2 to 5', '5 to 10', 'over 10 %'], up: 1 } };
  const g5 = { b: [60, 70, 80, 90, 95, 99], col: c.a, t: ['under 60 %', '60 to 70', '70 to 80', '80 to 90', '90 to 95', '95 to 99', 'over 99 %'], up: 0 };
  M.t = { ...g5, l: 'Telekom 5G', u: 'Area with 5G from Telekom' }; M.o = { ...g5, l: 'O2 5G', u: 'Area with 5G from O2' }; M.v = { ...g5, l: 'Vodafone 5G', u: 'Area with 5G from Vodafone' };
  let k = 'w'; const col = (m, i) => (i === 0 ? K.mix(m.col, '#ffffff', 0.93) : K.mix(m.col, i === 6 ? c.ink : '#ffffff', i === 6 ? 0.35 : 0.85 - i * 0.165)), fill = (d) => { const m = M[k], v = d[k]; let i = 0; while (i < m.b.length && v >= m.b[i]) i++; return col(m, i); };
  const seg = K.seg(Object.entries(M).map(([a, b]) => [a, b.l]), (v) => { k = v; paint(); }), key = h('div', {}), read = K.readout(), holder = h('div', { style: { maxWidth: '620px', margin: '0 auto' } });
  el.append(K.row(seg), key, holder, read);
  const m = await K.map(holder, { fit: 'de', max: 10 }), nm = (n) => n.replace(', Kreisfreie Stadt', ' (city)').replace(', Stadtkreis', ' (city)'), f = (v) => (v > 0 && v < 0.05 ? 'under 0.1' : v.toFixed(1)) + ' %';
  let sel; const pick = (d) => { if (sel) { sel.e.setAttribute('stroke', c.paper); sel.e.setAttribute('stroke-width', 0.4); } sel = d; d.e.setAttribute('stroke', c.ink); d.e.setAttribute('stroke-width', 1.8); m.g.append(d.e); read.set([[d.l, nm(d.n)], ['White spots', f(d.w)], ['No network at all', f(d.h)], ['5G Telekom', f(d.t)], ['5G O2', f(d.o)], ['5G Vodafone', f(d.v)]]); };
  D.forEach((d) => { const p = d.r.map((r) => { let t = ''; for (let i = 0; i < r.length; i += 2) { const q = m.project([r[i], r[i + 1]]); t += (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); } return t + 'Z'; }).join(''); d.e = s('path', { d: p, 'fill-rule': 'evenodd', stroke: c.paper, 'stroke-width': 0.4, 'vector-effect': 'non-scaling-stroke', style: 'cursor:pointer', onclick: () => pick(d) }); K.tip(d.e, () => `${nm(d.n)}\n${M[k].l}: ${f(d[k])}`); m.g.append(d.e); });
  const paint = () => { D.forEach((d) => d.e.setAttribute('fill', fill(d))); const q = M[k]; key.replaceChildren(h('div', { class: 'lr-unit' }, q.u + ', share of the district, June 2026'), K.key(q.t.map((t, i) => [t, col(q, i)]))); };
  paint(); pick(D.find((d) => d.n.startsWith('Berchtesgadener')));
}
