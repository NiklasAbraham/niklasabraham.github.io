// Big German broadcasting sites and the weather radars.
export default async function (el, K) {
  const { c, s, h, mix, txt } = K, D = await K.json('masts.json'); let kind = 'fm';
  const N = { fm: 'FM', dab: 'DAB+', tv: 'DVB-T2 television' }, out = K.readout(); Object.assign(out.style, { boxSizing: 'border-box' }); const mb = h('div', {});
  el.append(K.row(K.seg([['fm', 'FM radio'], ['dab', 'DAB+'], ['tv', 'Television'], ['r', 'Weather radar']], (v) => { kind = v; draw(); }, { label: 'What to show' })), mb, out);
  const m = await K.map(mb, { fit: 'de' }); let marks = [];
  const kw = (v) => (v ? `${K.fmt(Math.round(v))} kW` : 'none listed');
  const pick = (d) => { if (kind === 'r') return out.set([['Weather radar', d.n], ['Reach', '180 km'], ['A new picture', 'every 5 minutes']]); out.set([['Site', d.n], ['Mast', d.h ? `${d.h} m` : 'height not listed'], ['FM', `${kw(d.fm)}`], ['DAB+', kw(d.dab)], ['Television', kw(d.tv)]]); };
  const draw = () => {
    m.clear(); marks = [];
    if (kind === 'r') { const px = (d) => Math.abs(m.project([d.lon, d.lat + 180 / 111.2])[1] - m.project([d.lon, d.lat])[1]); D.radar.forEach((d) => { const [x, y] = m.project([d.lon, d.lat]); m.g.append(s('circle', { cx: x, cy: y, r: px(d), fill: c.d, 'fill-opacity': 0.055, stroke: c.d, 'stroke-opacity': 0.55, 'stroke-width': 1, 'vector-effect': 'non-scaling-stroke', 'pointer-events': 'none' })); }); D.radar.forEach((d) => { const [x, y] = m.project([d.lon, d.lat]), e = s('circle', { cx: x, cy: y, r: 5.5, fill: c.d, stroke: '#fff', 'stroke-width': 1.5 }); e.dataset.r = 5.5; K.tip(e, `${d.n}\nweather radar of the DWD`); e.addEventListener('click', () => pick(d)); m.g.append(e); marks.push(e); }); pick(D.radar.find((d) => d.n === 'Offenthal') || D.radar[0]); }
    else { const L = D.masts.filter((d) => d[kind] > 0).sort((a, b) => b[kind] - a[kind]), top = { fm: 100, dab: 25, tv: 100 }[kind], R = m.W < 520 ? 11 : 15, col = { fm: c.a, dab: c.d, tv: c.b }[kind]; L.forEach((d) => { const [x, y] = m.project([d.lon, d.lat]), r = Math.max(2.8, R * Math.sqrt(d[kind] / top)), e = s('circle', { cx: x, cy: y, r, fill: col, 'fill-opacity': 0.5, stroke: col, 'stroke-width': 1.2, 'vector-effect': 'non-scaling-stroke' }); e.dataset.r = r; e.style.cursor = 'pointer'; K.tip(e, `${d.n}\n${N[kind]}: ${kw(d[kind])}${d.h ? `\nmast ${d.h} m` : ''}`); e.addEventListener('click', () => pick(d)); m.g.append(e); marks.push(e); });
      const names = m.W < 520 ? ['Wendelstein', 'Brocken', 'Billwerder-Moorfleet', 'Langenberg'] : ['Wendelstein', 'Brocken', 'Billwerder-Moorfleet', 'Langenberg', 'Berliner Fernsehturm', 'Großen Feldberg', 'Grünten', 'Ochsenkopf', 'Hornisgrinde']; L.filter((d) => names.includes(d.n)).forEach((d) => { const [x, y] = m.project([d.lon, d.lat]), r = Math.max(2.8, R * Math.sqrt(d[kind] / top)), t = txt(x + r + 4, y, { 'Billwerder-Moorfleet': 'Hamburg', 'Berliner Fernsehturm': 'Berlin', 'Großen Feldberg': 'Großer Feldberg' }[d.n] || d.n, { size: 12.5, w: 600, halo: true }); t.dataset.x = x; t.dataset.r = r; m.g.append(t); marks.push(t); });
      pick(L.find((d) => d.n === 'Langenberg') || L[0]); }
    scale(m.k());
  };
  const scale = (k) => marks.forEach((e) => { if (e.tagName === 'text') { e.setAttribute('font-size', 12.5 / k); e.setAttribute('stroke-width', 3.5 / k); e.setAttribute('x', +e.dataset.x + (+e.dataset.r + 4) / k); } else e.setAttribute('r', e.dataset.r / k); });
  m.onzoom(scale); draw();
}
