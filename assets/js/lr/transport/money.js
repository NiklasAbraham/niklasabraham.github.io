// Federal investment in transport networks: source -> mode -> use. Billion euros. Regular = total of the mode (ministry, 6 July 2026) minus special fund (Bundestag).
const Y = {
  y26: { tot: { rail: 21.88, road: 11.05, water: 1.44 }, sv: { rail: [['Keeping tracks in repair', 16.3], ['Train control ETCS', 2.45]], road: [['Bridges and tunnels', 3.25]], water: [] }, note: 'Plan for 2026. The special fund pays 22.0 billion of the 34.4 billion euros.' },
  y27: { tot: { rail: 20.78, road: 11.26, water: 1.68 }, sv: { rail: [['Keeping tracks in repair', 11.49], ['Train control ETCS', 2.22]], road: [['Bridges and tunnels', 2.81]], water: [['Locks, weirs, banks', 1.2]] }, note: 'The government’s draft of July 2026: 33.7 billion euros, 17.7 of them from the special fund.' },
  y27b: { tot: { rail: 20.78, road: 10.1, water: 1.68 }, sv: { rail: [['Keeping tracks in repair', 11.49], ['Train control ETCS', 2.22]], road: [['Bridges and tunnels', 2.9]], water: [['Locks, weirs, banks', 1.2]] }, note: 'After the Bundestag’s changes of November 2026: 1.98 billion less for the Autobahn GmbH, which is to borrow it, 0.73 billion more for the other federal roads, 0.09 billion more for bridges.' },
};
export default async function (el, K) {
  const { c, s, h, txt, mix } = K; let y = 'y27', W = 0; const box = h('div', {}), out = K.readout();
  el.append(K.row(K.seg([['y26', '2026'], ['y27', '2027, draft'], ['y27b', '2027, as changed']], (v) => { y = v; draw(); }, { value: y, label: 'Year' })), box, out); K.fit(box, (w) => { W = w; draw(); });
  function draw() {
    if (!W) return; const D = Y[y], n = W < 560, H = n ? 520 : 430, bar = n ? 10 : 14, col = { rail: c.a, road: c.d, water: c.b }, name = { rail: 'Railway', road: 'Federal roads', water: 'Waterways' }, rest = { rail: 'New lines, other', road: 'Motorways, roads', water: 'New works, other' }, M = ['rail', 'road', 'water'];
    const sum = (a) => a.reduce((t, v) => t + v[1], 0), sv = Object.fromEntries(M.map((m) => [m, sum(D.sv[m])])), tot = M.reduce((t, m) => t + D.tot[m], 0), S = M.reduce((t, m) => t + sv[m], 0), top = 26, gap = n ? 34 : 26, k = (H - top - 5 * (n ? 26 : 22) - 10) / 35.2;
    const X = [0, n ? W * 0.36 : W * 0.42, W - (n ? 126 : 216)], g = s('svg', { viewBox: `0 0 ${W} ${H}`, width: '100%', role: 'img', 'aria-label': 'Flow of federal transport money' });
    const band = (x1, y1, x2, y2, w, cc) => g.append(s('path', { d: `M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}V${y2 + w}C${(x1 + x2) / 2} ${y2 + w} ${(x1 + x2) / 2} ${y1 + w} ${x1} ${y1 + w}Z`, fill: cc, 'fill-opacity': 0.32 }));
    const f = (v) => v.toFixed(1), src = [['Special fund (debt)', S, top], ['Regular budgets', tot - S, top + S * k + 40]], mid = {}; let yy = top; M.forEach((m) => { mid[m] = yy; yy += D.tot[m] * k + gap; });
    let a = src[0][2], b = src[1][2], r = top; const lab = [];
    M.forEach((m) => { const u = sv[m] * k, v = (D.tot[m] - sv[m]) * k; if (u) band(bar, a, X[1], mid[m], u, col[m]); band(bar, b, X[1], mid[m] + u, v, col[m]); a += u; b += v;
      let q = mid[m]; [...D.sv[m].map((z) => [...z, 1]), [rest[m], D.tot[m] - sv[m], 0]].forEach(([t, val, fund]) => { const hh = val * k; band(X[1] + bar, q, X[2], r, hh, col[m]); g.append(s('rect', { x: X[2], y: r, width: bar, height: Math.max(1, hh), fill: fund ? col[m] : mix(col[m], c.paper, 0.35) })); lab.push([t, val, r + hh / 2]); q += hh; r += Math.max(hh, n ? 21 : 9) + (n ? 14 : 13); });
      g.append(s('rect', { x: X[1], y: mid[m], width: bar, height: D.tot[m] * k, fill: col[m] })); });
    src.forEach(([t, v, y0]) => g.append(s('rect', { x: 0, y: y0, width: bar, height: v * k, fill: c.ink })));
    src.forEach(([t, v, y0]) => { g.append(txt(bar + 6, y0 + (v * k) / 2 - 8, n ? t.split(' (')[0] : t, { w: 650, halo: true, size: n ? 12 : 13 }), txt(bar + 6, y0 + (v * k) / 2 + 9, f(v) + ' bn €', { mono: true, size: 12.5, halo: true })); });
    M.forEach((m) => g.append(txt(X[1] + bar / 2, mid[m] - 10, `${n ? name[m].replace('Federal roads', 'Roads') : name[m]} ${f(D.tot[m])}`, { a: 'middle', w: 650, halo: true, size: n ? 12 : 13 })));
    lab.forEach(([t, v, y0]) => { if (n) g.append(txt(X[2] + bar + 5, y0 - 7, t.replace('Keeping tracks in repair', 'Track repair').replace('Train control ETCS', 'Train control').replace('Bridges and tunnels', 'Bridges'), { size: 11.8 }), txt(X[2] + bar + 5, y0 + 7, f(v), { size: 12, mono: true })); else g.append(txt(X[2] + bar + 7, y0, `${t}  ${f(v)}`, { size: 13 })); });
    box.replaceChildren(g); out.set(`<b>${f(tot)} billion euros.</b> ${D.note}`);
  }
}
