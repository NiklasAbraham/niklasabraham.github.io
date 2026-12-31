export default function (el, K) {
  const c = K.c, w5 = (a) => K.mix(a, '#ffffff', 0.35);
  const D = {
    long: { n: 'A long-distance ticket', i: [['Tickets', 92, c.b], ['Other income', 8, w5(c.b)], ['Loss, group pays', 4.5, c.a]], o: [['Track and stations', 29, c.ink], ['Staff', 24.9, c.d], ['Wear of the trains', 11.1, w5(c.d)], ['Power, repairs, the rest', 39.5, c.mut]], r: [['One journey brings', '€44'], ['Passengers on a train', '294'], ['Turnover per train-km', '€36.70'], ['Track charge per train-km', '€9.64']] },
    reg: { n: 'A regional train', i: [['The states (orders)', 61, c.a], ['Passengers', 39, c.b]], o: [['Track and stations', 37, c.ink], ['Staff', 23.6, c.d], ['Wear of the trains', 5.3, w5(c.d)], ['Power, buses, the rest', 33, c.mut], ['Profit', 1.1, c.b]], r: [['States pay in all', '€11.7 bn a year'], ['Turnover per train-km', '€17.80'], ['Track charge per train-km', '€6.18']] },
    fr: { n: 'A freight train of DB Cargo', i: [['Customers', 100, c.b], ['Sale of wagons, land', 8.1, w5(c.b)], ['Loss', 1.7, c.a]], o: [['Track and yards', 14, c.ink], ['Staff', 39.4, c.d], ['Wear of the trains', 3.9, w5(c.d)], ['Power, rent, repairs, the rest', 52.5, c.mut]], r: [['500 km bring', 'about €14,800'], ['Goods on an average train', '553 t'], ['Turnover per train-km', '€29.60'], ['Track charge, after subsidy', '€2.96']] },
  };
  let k = 'long', W = 0; const box = K.h('div', { class: 'lr-chart' }), out = K.readout();
  const draw = () => {
    if (!W) return; const d = D[k], n = W < 560, H = n ? 430 : 380, tot = d.i.reduce((t, x) => t + x[1], 0), gap = n ? 22 : 16, u = (H - 40 - gap * 4) / tot, bw = 12, xl = n ? 0 : 200, xr = n ? W - bw : W - 200 - bw, xm = (xl + xr) / 2, sv = K.s('svg', { viewBox: `0 0 ${W} ${H}`, width: '100%', role: 'img', 'aria-label': d.n });
    const mh = tot * u, my = (H - mh) / 2; const side = (L, left) => { const hh = tot * u + gap * (L.length - 1); let y = (H - hh) / 2, m = my; L.forEach(([nm, v, col]) => { const h = v * u, x = left ? xl : xr, a = left ? x + bw : xm + bw, b = left ? xm : xr, y0 = left ? y : m, y1 = left ? m : y, q = (a + b) / 2;
      sv.append(K.s('path', { d: `M${a} ${y0}C${q} ${y0} ${q} ${y1} ${b} ${y1}V${y1 + h}C${q} ${y1 + h} ${q} ${y0 + h} ${a} ${y0 + h}Z`, fill: col, opacity: 0.26 }), K.s('rect', { x, y, width: bw, height: Math.max(1.5, h), fill: col }));
      const t = `${K.fmt(v, v % 1 ? 1 : 0)} €`; if (n) sv.append(...wrap(nm + '  ' + t, 20).map((s, j, A) => K.txt(left ? x + bw + 5 : x - 5, y + Math.max(h, 12) / 2 + (j - (A.length - 1) / 2) * 14, s, { size: 12, w: 600, a: left ? 'start' : 'end' })));
      else sv.append(K.txt(left ? x - 9 : x + bw + 9, y + h / 2 - (h > 26 ? 8 : 0), h > 26 ? nm : `${nm}  ${t}`, { size: 13, w: 600, a: left ? 'end' : 'start' }), h > 26 ? K.txt(left ? x - 9 : x + bw + 9, y + h / 2 + 9, t, { size: 13, c: c.mut, a: left ? 'end' : 'start' }) : '');
      y += h + gap; m += h; }); };
    const wrap = (s, m) => { const o = ['']; s.split(' ').forEach((q) => { if ((o[o.length - 1] + ' ' + q).trim().length > m) o.push(q); else o[o.length - 1] = (o[o.length - 1] + ' ' + q).trim(); }); return o; };
    side(d.i, true); side(d.o, false); sv.append(K.s('rect', { x: xm, y: my, width: bw, height: mh, fill: c.ink }));
    box.replaceChildren(K.h('div', { class: 'lr-unit' }, `${d.n}: where the money comes from (left) and where it goes (right), per 100 € of turnover`), sv); out.set(d.r);
  };
  el.append(K.row(K.seg([['long', 'Long distance'], ['reg', 'Regional'], ['fr', 'Freight']], (v) => { k = v; draw(); }, { label: 'Market' })), box, out); K.fit(box, (w) => { W = w; draw(); });
}
