// heating value MJ/kg, net efficiency, kg CO2 per GJ (UBA 2026: hard coal 94.4, Rhineland lignite 113.8, gas 56.4)
const F = { coal: ['Hard coal', 25, 0.45, 94.4], lig: ['Lignite', 9, 0.43, 113.8], cc: ['Gas, combined cycle', 50, 0.61, 56.4], gt: ['Gas turbine alone', 50, 0.4, 56.4] };
export default function (el, K) {
  const { c, s, h, txt, mix, fmt } = K; let f = 'coal', P = 1000, H = 24;
  const box = h('div', {}), out = K.readout(), a = K.slider({ label: 'Power', min: 50, max: 1500, step: 50, value: P, fmt: (v) => fmt(v) + ' MW', on: (v) => { P = v; go(); } }), b = K.slider({ label: 'Hours at full power', min: 1, max: 24, step: 1, value: H, fmt: (v) => v + ' h', on: (v) => { H = v; go(); } });
  el.append(K.row(K.seg(Object.entries(F).map(([k, v]) => [k, v[0]]), (v) => { f = v; go(); }, { value: f, label: 'Fuel' })), K.row(a, b), box, out); let W = 0;
  const big = (t) => (t >= 1e6 ? fmt(t / 1e6, 1) + ' million' : fmt(Math.round(t / (t > 1e4 ? 100 : 10)) * (t > 1e4 ? 100 : 10)));
  function go() {
    if (!W) return; const [, hv, eta, ef] = F[f], mwh = P * H, gj = (mwh * 3.6) / eta, fuel = gj / hv, co2 = (gj * ef) / 1000, gas = f === 'cc' || f === 'gt', wag = Math.ceil(fuel / 60), n = W < 560, HH = 250, sv = s('svg', { viewBox: `0 0 ${W} ${HH}`, width: '100%', role: 'img', 'aria-label': 'Fuel and CO2 of the plant' });
    const colr = f === 'lig' ? '#80543a' : '#3b4247', top = 28, hgt = 128;
    if (gas) { sv.append(txt(0, 10, `Fuel comes by pipe: ${big((fuel * 1000) / 0.72)} m³ of natural gas`, { size: 13.5, w: 650 })); const r = Math.sqrt(fuel / 12000) * 60 + 8; sv.append(s('rect', { x: 0, y: top + 64 - r / 2, width: W, height: r, rx: Math.min(r / 2, 20), fill: mix(c.d, '#ffffff', 0.7), stroke: c.d }), s('path', { d: `M12 ${top + 64}H${W - 12}`, stroke: c.d, 'stroke-width': 3, 'stroke-dasharray': '0.1 14', 'stroke-linecap': 'round' }), txt(W / 2, top + 64 + r / 2 + 18, 'thicker pipe = more gas', { a: 'middle', size: 12.5, c: c.mut })); }
    else { let w = 26; while (w > 5 && Math.floor(W / (w + 3)) * Math.floor(hgt / (w * 0.5 + 5)) < wag) w -= 0.5; const per = Math.floor(W / (w + 3)), hh = w * 0.5; sv.append(txt(0, 10, `${fmt(wag)} wagons of 60 t${n ? '' : ', each drawn once'}`, { size: 13.5, w: 650 })); let d = '', wh = ''; for (let i = 0; i < wag; i++) { const x = (i % per) * (w + 3), y = top + Math.floor(i / per) * (hh + 5); d += `M${x.toFixed(1)} ${y.toFixed(1)}h${w}l${(-w * 0.08).toFixed(1)} ${(hh * 0.75).toFixed(1)}h${(-w * 0.84).toFixed(1)}Z`; wh += `M${(x + w * 0.24).toFixed(1)} ${(y + hh * 0.86).toFixed(1)}h.01M${(x + w * 0.76).toFixed(1)} ${(y + hh * 0.86).toFixed(1)}h.01`; } sv.append(s('path', { d, fill: colr }), s('path', { d: wh, stroke: c.mut, 'stroke-width': Math.max(1.5, hh * 0.28), 'stroke-linecap': 'round' })); }
    const y = 178, m = 38000, bw = Math.min(1, co2 / m) * W; sv.append(txt(0, y, `CO2: ${big(co2)} tonnes`, { size: 13.5, w: 650 }), s('rect', { x: 0, y: y + 13, width: W, height: 20, rx: 4, fill: c.soft }), s('rect', { x: 0, y: y + 13, width: Math.max(2, bw), height: 20, rx: 4, fill: c.a }));
    [0, 10000, 20000, 30000].forEach((v) => sv.append(txt((v / m) * W, y + 46, v ? fmt(v) + (v === 30000 ? ' t' : '') : '0', { size: 12, c: c.mut, a: v ? 'middle' : 'start' }))); box.replaceChildren(sv);
    out.set([['Electricity', `${big(mwh)} MWh`], ['Homes supplied that day', big((mwh * 1000) / (3500 / 365))], [gas ? 'Gas' : 'Fuel', `${big(fuel)} t`], ['CO2 per kWh', `${fmt(Math.round((co2 / mwh) * 100) * 10)} g`]]);
  }
  K.fit(box, (w) => { W = w; go(); });
}
