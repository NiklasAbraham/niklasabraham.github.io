// the hundred largest firms as a hundred tiles, area = value added in Germany; what the graph knows about each
export default async function (el, K) {
  const { c, s, h, txt, mix } = K, D = await K.json('top100.json'), R = D.rows; let m = 'own';
  const has = { hit: (r) => !!r[5], own: (r) => r[6], site: (r) => r[7] }, L = { hit: 'are in the graph', own: 'have at least one documented owner or parent', site: 'have at least one plant with an address' };
  const box = h('div', {}), out = K.readout();
  el.append(K.row(K.seg([['hit', 'In the graph'], ['own', 'Owner known'], ['site', 'Plants known']], (k) => { m = k; draw(box.clientWidth); }, { value: 'own', label: 'Question' })), box, out);
  function squarify(it, x, y, w, hh, o) { // slice rows so that tiles stay near square
    let i = 0, tot = it.reduce((a, b) => a + b[2], 0);
    while (i < it.length) { const v = w > hh, side = v ? hh : w, area = (w * hh) / tot; let j = i + 1, best = 1e9; const worst = (a, b) => { const q = it.slice(a, b).map((r) => r[2] * area), S = q.reduce((p, z) => p + z, 0), t = S / side; return Math.max(...q.map((z) => Math.max((z / t) / t, t / (z / t)))); };
      best = worst(i, j); while (j < it.length && worst(i, j + 1) <= best) best = worst(i, ++j);
      const S = it.slice(i, j).reduce((p, r) => p + r[2], 0), t = (S * area) / side; let q = 0; for (const r of it.slice(i, j)) { const len = (r[2] * area) / t; o.push(v ? [r, x, y + q, t, len] : [r, x + q, y, len, t]); q += len; }
      if (v) { x += t; w -= t; } else { y += t; hh -= t; } tot -= S; i = j; }
    return o; }
  function draw(w) {
    const H = w < 560 ? 560 : 430, f = has[m], sh = (t) => t.replace(/­/g, '').replace(/\s*(AG|SE|GmbH|KGaA|Gruppe|Group|Aktiengesellschaft)\b.*$/, '').replace('Bayerische Motoren Werke', 'BMW').trim();
    const sv = s('svg', { viewBox: `0 0 ${w} ${H}`, width: '100%', role: 'img', 'aria-label': 'Hundred largest firms' });
    for (const [r, x, y, a, b] of squarify(R, 0, 0, w, H, [])) { const on = f(r), t = sh(r[1]), g = s('g', {}, s('rect', { x: x + 1, y: y + 1, width: Math.max(1, a - 2), height: Math.max(1, b - 2), rx: 3, fill: on ? mix(c.a, '#ffffff', 0.12) : mix(c.mut, '#ffffff', 0.72) })); const wd = (q) => [...q].reduce((p, z) => p + (z !== z.toLowerCase() ? 9.4 : 7.1), 0), ls = wd(t) + 11 < a ? [t] : t.split(' '); if (ls.every((q) => wd(q) + 11 < a) && b > 6 + ls.length * 15 && !t.endsWith('-')) ls.forEach((q, i) => g.append(txt(x + 7, y + 14 + i * 15, q, { size: 12.5, w: 600, c: on ? '#ffffff' : c.ink }))); sv.append(K.tip(g, `${r[1].replace(/­/g, '')}\nRank ${r[0]}, ${K.fmt(r[2] / 1000, 1)} billion euros of value added in Germany\n${K.fmt(r[3])} employees in Germany`)); }
    box.replaceChildren(sv); const k = R.filter(f); out.set([['Firms', `${k.length} of 100 ${L[m]}`], ['Their share of the hundred’s value added', K.fmt((k.reduce((p, r) => p + r[2], 0) / D.value) * 100) + ' %']]);
  }
  K.fit(box, draw);
}
