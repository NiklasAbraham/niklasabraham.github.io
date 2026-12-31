// Undersea telecom cables from OpenStreetMap.
export default async function (el, K) {
  const { c, s, h, mix } = K, D = await K.json('cables.json'), out = K.readout(); Object.assign(out.style, { boxSizing: 'border-box' }); const mb = h('div', {}), bar = K.row(); el.append(bar, mb, out);
  const m = await K.map(mb, { fit: 'world', max: 24 }), lines = []; let sel = null;
  const base = () => out.set([['Lines drawn', String(D.length)], ['Together', `${Math.round(D.reduce((a, d) => a + d[1], 0) / 1000)},000 km`], ['Longest', `${D[0][0]}, ${D[0][1].toLocaleString('en-GB')} km`]]);
  const pick = (e, d) => { if (sel) { sel.setAttribute('stroke', c.a); sel.setAttribute('stroke-width', 1.3); } sel = e; e.setAttribute('stroke', c.b); e.setAttribute('stroke-width', 3.2); e.parentNode.append(e); out.set([['Cable', d[0] || 'no name in the map data'], ['This line', `${d[1].toLocaleString('en-GB')} km`], ['Light needs, one way', `${(d[1] / 200).toFixed(1)} ms`]]); };
  const G = s('g', {}), hit = s('g', {}); m.g.append(G, hit);
  D.forEach((d) => { let p = '', px; const q = d[2]; for (let i = 0; i < q.length; i += 2) { const [x, y] = m.project([q[i], q[i + 1]]); p += (i && Math.abs(x - px) < m.W / 2 ? 'L' : 'M') + x.toFixed(2) + ' ' + y.toFixed(2); px = x; } const e = s('path', { d: p, fill: 'none', stroke: c.a, 'stroke-width': 1.3, 'stroke-opacity': 0.75, 'vector-effect': 'non-scaling-stroke' }), t = s('path', { d: p, fill: 'none', stroke: 'transparent', 'stroke-width': 11, 'vector-effect': 'non-scaling-stroke', 'pointer-events': 'stroke' }); t.style.cursor = 'pointer'; t.addEventListener('click', () => pick(e, d)); K.tip(t, `${d[0] || 'cable without a name'}\n${d[1].toLocaleString('en-GB')} km`); G.append(e); hit.append(t); lines.push(e); });
  const to = (a, b, k) => { const [x, y] = m.project([a, b]); m.z.to(x, y, k); };
  bar.append(K.seg([['w', 'World'], ['a', 'North Atlantic'], ['e', 'Europe']], (v) => { if (v === 'w') m.z.reset(); if (v === 'a') to(-38, 44, 3.4); if (v === 'e') to(6, 52, 7); }, { label: 'Region', value: 'a' }));
  base(); to(-38, 44, 3.4);
}
