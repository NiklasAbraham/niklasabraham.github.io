const F = {
  coal: { n: 'Hard coal', kwh: 6.94, co2: 2.36, el: 45, own: 3, smoke: 6, cold: 46, heat: 0, say: 'A modern hard coal plant.' },
  lig: { n: 'Lignite', kwh: 2.5, co2: 1.02, el: 43, own: 3, smoke: 8, cold: 46, heat: 0, say: 'A modern lignite plant. A kilogram holds little, because half of it is water.' },
  gas: { n: 'Gas, combined cycle', kwh: 13.9, co2: 2.82, el: 61, own: 1, smoke: 6, cold: 32, heat: 0, say: 'The flame works twice, so far less is left for the cooling water.' },
  chp: { n: 'Gas, heating a town too', kwh: 13.9, co2: 2.82, el: 54, own: 1, smoke: 6, cold: 8, heat: 31, say: 'A little less electricity, but most of the waste heat now warms homes.' },
};
export default function (el, K) {
  const { c, s, h, txt, mix } = K; let k = 'coal', cur = { ...F.coal }, W = 0, raf = 0;
  const seg = K.seg(Object.entries(F).map(([a, b]) => [a, b.n]), (v) => { k = v; go(); }, { value: k, label: 'Fuel' }), box = h('div', {}), out = K.readout(); el.append(K.row(seg), box, out);
  const draw = () => {
    const n = W < 560, H = n ? 340 : 330, top = 34, full = H - 100, x0 = n ? 80 : 118, xm = n ? W * 0.42 : W * 0.44, x1 = n ? W - 128 : W - 215, col = { el: c.d, heat: c.a, cold: c.b, smoke: '#8b8f8e', own: mix(c.d, c.ink, 0.45) };
    const L = [['el', 'Electricity'], ['heat', 'Heat for homes'], ['cold', 'Cooling water'], ['smoke', 'Warm smoke'], ['own', 'The plant itself']].filter(([q]) => cur[q] > 0.4), gap = (H - 24 - full) / Math.max(1, L.length - 1);
    const sv = s('svg', { viewBox: `0 0 ${W} ${H}`, width: '100%', role: 'img', 'aria-label': 'Energy balance of one kilogram of fuel' }); let a = top, b = 10;
    sv.append(s('rect', { x: x0 - 8, y: top, width: xm - x0 + 8, height: full, fill: c.heat(900) }), txt(x0 - 16, top + full / 2 - 18, '1 kg', { a: 'end', size: 15, w: 700 }), txt(x0 - 16, top + full / 2 + 1, n ? 'holds' : 'of fuel holds', { a: 'end', size: 12.5, c: c.mut }), txt(x0 - 16, top + full / 2 + 20, `${cur.kwh.toFixed(1)} kWh`, { a: 'end', size: 13, w: 650 }), txt((x0 + xm) / 2 - 4, top + full / 2, n ? 'Fire' : 'Heat of the fire', { a: 'middle', size: 14, w: 650 }));
    L.forEach(([q, name]) => { const t = (cur[q] / 100) * full, m = (xm + x1) / 2, slot = Math.max(t, 0); sv.append(s('path', { d: `M${xm} ${a}C${m} ${a} ${m} ${b} ${x1} ${b}V${b + slot}C${m} ${b + slot} ${m} ${a + t} ${xm} ${a + t}Z`, fill: col[q], 'fill-opacity': 0.88 }));
      const y = b + slot / 2; sv.append(txt(x1 + 10, y - 8, name, { size: 13, w: 650 }), txt(x1 + 10, y + 9, `${Math.round(cur[q])} %, ${((cur[q] * cur.kwh) / 100).toFixed(1)} kWh`, { size: 12.5, c: c.mut })); a += t; b += slot + Math.max(gap, 0) + (t < 26 ? 10 : 0); });
    const over = b; if (over > H) sv.setAttribute('viewBox', `0 0 ${W} ${over}`); box.replaceChildren(sv);
  };
  const go = () => { const from = { ...cur }, to = F[k], t0 = performance.now(), T = K.still() ? 1 : 650; cancelAnimationFrame(raf); const step = (now) => { const u = Math.max(0, Math.min(1, (now - t0) / T)), e = 1 - (1 - u) ** 3; for (const q of ['kwh', 'el', 'own', 'smoke', 'cold', 'heat', 'co2']) cur[q] = from[q] + (to[q] - from[q]) * e; draw(); if (u < 1) raf = requestAnimationFrame(step); }; step(K.still() ? t0 + 9 : t0); if (!K.still()) raf = requestAnimationFrame(step); say(); };
  const say = () => out.set([['What it is', F[k].say], ['CO2 from 1 kg', `${F[k].co2.toFixed(1)} kg`], ['CO2 per kWh of electricity', `about ${Math.round((F[k].co2 / F[k].kwh / F[k].el) * 1e4) * 10} g${k === 'chp' ? ', heat not counted' : ''}`]]);
  K.fit(box, (w) => { W = w; draw(); }); say();
}
