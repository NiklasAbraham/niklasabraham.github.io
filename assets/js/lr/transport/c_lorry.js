// The lorry: walk-through, cost per kilometre, a driver's day, nationality of the toll kilometres.
export async function walk(el, K) {
  const { c } = K, G = K.mix(c.mut, '#ffffff', 0.72), steps = [
    { k: 'all', t: 'The whole vehicle', d: '16.5 m long, 4 m high, 2.55 m wide. Empty about 14 t, at most 40 t. A tractor pulls a semi-trailer that rests on its back.' },
    { k: 'tractor', t: 'The tractor', d: 'Two axles, 7 to 8 t. It holds cab, engine, gearbox and tanks and costs around 100,000 euros or more. It can change trailers in minutes.' },
    { k: 'cab', t: 'The cab', d: 'Workplace, bedroom and kitchen for up to a week. One or two bunks behind the seats, a fridge, and the tachograph above the windscreen.' },
    { k: 'engine', t: 'The engine', d: 'A diesel with six cylinders and 11 to 13 litres, usually 330 to 370 kW. It turns slowly, at about 1,100 turns a minute, since slow engines waste least.' },
    { k: 'tank', t: 'Tanks', d: '600 to 1,000 litres or more of diesel. At 28 litres per 100 km that is over 2,000 km. A small extra tank holds AdBlue, which turns nitrogen oxides into harmless nitrogen.' },
    { k: 'fifth', t: 'The fifth wheel', d: 'A greased steel plate with a lock. The pin of the trailer slides in and turns in it. Part of the weight of the load presses down here, so that the driven tyres grip.' },
    { k: 'drive', t: 'The driven axle', d: 'Up to 11.5 t on four tyres. It moves the whole vehicle, and it wears the road more than all the other axles together.' },
    { k: 'trailer', t: 'The semi-trailer', d: '6 to 7 t. A frame, a floor, and curtains of strong sheet that slide open, so that forklifts can load from the side.' },
    { k: 'axles', t: 'Three trailer axles', d: 'Together at most 24 t. Air bags carry them; the air pressure rises with the load and keeps the floor level. One axle can often be lifted when empty.' },
    { k: 'pallets', t: '33 pallets', d: 'Seen from above: 13.6 m by 2.48 m. Eleven rows of three pallets, each 1.2 m by 0.8 m. About 25 t may be loaded, on average 750 kg per pallet.' },
  ];
  K.stepper(el, { steps, h: 330, draw(stage) {
    const hold = K.h('div'); stage.append(hold); let cur = 0;
    const draw = () => {
      const w = hold.clientWidth || 800, n = w < 560, k = (w - 24) / 16.9, y = n ? 128 : 4.6 * k + 26, X = (m) => 14 + m * k, on = steps[cur].k, all = on === 'all', col = (ks, base) => (all || ks.includes(on) ? base : K.mix(base, '#ffffff', 0.78)), hot = (key, base) => (on === key ? c.a : col([key], base));
      const topY = y + (n ? 58 : 64), H = topY + 2.55 * k + 26, g = K.s('svg', { viewBox: `0 0 ${w} ${H}`, width: '100%', role: 'img', 'aria-label': steps[cur].t }), R = (x, yy, ww, hh, f, o = {}) => K.s('rect', { x: X(x), y: y - yy * k, width: ww * k, height: hh * k, fill: f, ...o });
      const tr = on === 'tractor';
      // trailer
      const box = on === 'trailer' ? c.a : col(['trailer', 'pallets'], K.mix(c.b, '#ffffff', 0.55)); g.append(R(2.9, 4, 13.6, 2.75, on === 'pallets' ? K.mix(c.b, '#ffffff', 0.85) : box, { stroke: col(['trailer', 'pallets'], c.ink), rx: 2 }));
      if (on === 'pallets') for (let i = 0; i < 11; i++) g.append(R(3.02 + i * 1.21, 2.95, 1.1, 1.6, K.mix(c.d, '#ffffff', 0.25)), R(3.02 + i * 1.21, 1.35, 1.1, 0.1, '#8a6a3b')); else for (let i = 1; i < 14; i++) g.append(K.s('line', { x1: X(2.9 + i * 0.97), x2: X(2.9 + i * 0.97), y1: y - 3.95 * k, y2: y - 1.4 * k, stroke: '#ffffff', opacity: 0.45 }));
      g.append(R(3.2, 1.25, 13.2, 0.18, col(['trailer'], '#4b4447')), R(7.7, 1.1, 0.12, 0.8, col(['trailer'], '#4b4447')));
      // tractor
      const cab = on === 'cab' || tr ? c.a : col([], c.ink); g.append(R(0.5, 0.95, 5.6, 0.25, tr ? c.a : col(['fifth', 'drive', 'engine', 'tank'], '#4b4447')), K.s('path', { d: `M${X(0.05)} ${y - 0.45 * k}V${y - 2.6 * k}Q${X(0.12)} ${y - 3.75 * k} ${X(0.75)} ${y - 3.85 * k}H${X(2.35)}V${y - 1.05 * k}H${X(2.0)}V${y - 0.45 * k}Z`, fill: cab }), K.s('path', { d: `M${X(0.16)} ${y - 2.0 * k}V${y - 2.55 * k}Q${X(0.18)} ${y - 2.95 * k} ${X(0.34)} ${y - 3.0 * k}H${X(1.15)}V${y - 2.0 * k}Z`, fill: '#dfe8ee' }));
      if (on === 'cab') g.append(R(1.35, 2.25, 0.9, 0.18, '#ffffff'), R(1.35, 3.15, 0.9, 0.14, '#ffffff'), R(0.85, 1.95, 0.35, 0.5, '#ffffff'));
      if (on === 'engine') g.append(R(0.55, 1.75, 1.45, 1.0, c.a, { rx: 3 }), ...[0, 1, 2, 3, 4, 5].map((i) => R(0.64 + i * 0.22, 1.65, 0.14, 0.45, '#ffffff')));
      g.append(R(2.45, 1.0, 1.5, 0.65, hot('tank', '#8d8a8b'), { rx: 3 }), R(4.45, 1.32, 1.1, 0.14, hot('fifth', '#2f292c')));
      const wh = (x, key) => { const f = on === key || (tr && x < 6) ? c.a : col(['drive', 'axles'].filter((q) => q === key), '#2f292c'); g.append(K.s('circle', { cx: X(x), cy: y - 0.5 * k, r: 0.5 * k, fill: f, stroke: '#ffffff' }), K.s('circle', { cx: X(x), cy: y - 0.5 * k, r: 0.24 * k, fill: '#c9c4c5' })); };
      wh(1.35, 'front'); wh(5.05, 'drive'); [11.3, 12.6, 13.9].forEach((x) => wh(x, 'axles')); g.append(K.s('line', { x1: 0, x2: w, y1: y, y2: y, stroke: c.ink, 'stroke-width': 1.5 }));
      const dim = (a, b, yy, t) => g.append(K.s('path', { d: `M${X(a)} ${yy - 4}v8M${X(b)} ${yy - 4}v8M${X(a)} ${yy}H${X(b)}`, stroke: c.mut, fill: 'none' }), K.txt((X(a) + X(b)) / 2, yy + 13, t, { a: 'middle', size: 12.5, c: c.mut }));
      if (['drive', 'axles'].includes(on)) (on === 'drive' ? [[5.05, 'up to 11.5 t']] : [[12.6, 'up to 24 t together']]).forEach(([x, t]) => g.append(K.txt(X(x), y + 16, t, { a: 'middle', w: 600, c: c.a }))); else dim(0.05, 16.5, y + 12, '16.5 m');
      // seen from above
      const Y = (m) => topY + m * k, pal = on === 'pallets'; g.append(K.txt(X(0.05), topY - 11, 'from above', { size: 12.5, c: c.mut }), K.s('rect', { x: X(0.05), y: Y(0), width: 2.3 * k, height: 2.55 * k, rx: 5, fill: on === 'cab' || tr ? c.a : col([], c.ink) }), K.s('rect', { x: X(2.9), y: Y(0), width: 13.6 * k, height: 2.55 * k, fill: '#ffffff', stroke: col(['trailer', 'pallets'], c.ink) }));
      for (let i = 0; i < 11; i++) for (let j = 0; j < 3; j++) g.append(K.s('rect', { x: X(3.0 + i * 1.22), y: Y(0.07 + j * 0.81), width: 1.17 * k, height: 0.77 * k, fill: pal ? K.mix(c.d, '#ffffff', 0.25) : G, opacity: pal || all ? 1 : 0.5 }));
      dim(2.9, 16.5, Y(2.55) + 8, '13.6 m'); hold.replaceChildren(g);
    };
    K.fit(hold, draw); return (i) => { cur = i; draw(); };
  } });
}

export async function cost(el, K) {
  const { c } = K, st = { p: 1.9, l: 28, e: 0.35, k: 120 }, box = K.h('div'), out = K.readout(); let ch;
  const calc = () => { const d = 60000 / (st.k * 1000) * 100, veh = 120 / st.k; return [
    { name: 'Diesel', values: { d, f: st.l * st.p, t: 34.8, v: 40 * (0.4 + 0.6 * veh), o: 25 * veh } }, { name: 'Electric', values: { d, f: 119 * st.e, t: 0, v: 58 * (0.4 + 0.6 * veh), o: 25 * veh } }]; };
  const sum = (r) => Object.values(r.values).reduce((a, b) => a + b, 0), up = () => { const R = calc(); if (ch) ch.update({ rows: R }); const [a, b] = R.map(sum); out.set([['Diesel', (a / 100).toFixed(2) + ' € per km'], ['Electric', (b / 100).toFixed(2) + ' € per km'], ['One pallet, 100 km (diesel, full)', (a / 33).toFixed(2) + ' €'], ['Difference in a year', K.fmt(Math.round((a - b) * st.k / 100) * 1000) + ' €']]); };
  const S = (o, key) => K.slider({ ...o, value: st[key], on: (v) => { st[key] = +v; up(); } });
  el.append(K.row(S({ label: 'Diesel without VAT', min: 1, max: 2.6, step: 0.05, fmt: (v) => (+v).toFixed(2) + ' €/l' }, 'p'), S({ label: 'Diesel used', min: 20, max: 40, step: 1, fmt: (v) => v + ' l/100 km' }, 'l')), K.row(S({ label: 'Electricity', min: 0.15, max: 0.7, step: 0.01, fmt: (v) => (+v).toFixed(2) + ' €/kWh' }, 'e'), S({ label: 'Kilometres a year', min: 60, max: 160, step: 5, fmt: (v) => v + ',000 km' }, 'k')), box, out);
  ch = K.chart.stack(box, { unit: 'Cents per kilometre', max: 260, parts: [{ key: 'd', name: 'driver', c: c.ink }, { key: 'f', name: 'diesel or electricity', c: c.d }, { key: 't', name: 'toll', c: c.a }, { key: 'v', name: 'vehicle, tyres, repairs', c: c.b }, { key: 'o', name: 'office, insurance', c: K.mix(c.mut, '#ffffff', 0.5) }], rows: calc(), fmt: (v) => K.fmt(v, 0) }); up();
}

export async function day(el, K) {
  const { c } = K, B = [['other', 6, 6.5], ['drive', 6.5, 11], ['break', 11, 11.75], ['drive', 11.75, 16.25], ['other', 16.25, 17], ['rest', 17, 28]], C = { drive: c.a, break: c.d, other: K.mix(c.mut, '#ffffff', 0.35), rest: c.b };
  const steps = [
    { t: '06:00 Check and paperwork', d: 'Tyres, lights, load, papers. The driver card goes into the tachograph. This is work, although no wheel turns.', n: 0, km: 0 }, { t: '06:30 The first 4.5 hours', d: 'At 75 km/h on average this makes about 338 km. Jams count as driving time, so a jam shortens the way.', n: 1, km: 338 },
    { t: '11:00 Break, 45 minutes', d: 'It must come now at the latest. It may be split into 15 and then 30 minutes. An electric lorry can be charged in this time.', n: 2, km: 338 }, { t: '11:45 The second 4.5 hours', d: 'Another 338 km. At the end nine hours have been driven, the normal limit. Twice a week a tenth hour is allowed.', n: 3, km: 675 },
    { t: '16:15 Searching and closing', d: 'Finding a parking place eats driving time that is no longer there. Many drivers therefore stop an hour early.', n: 4, km: 675 }, { t: '17:00 Rest, 11 hours', d: 'The next shift may begin at 04:00. Three times between two weekly rests the pause may be cut to nine hours.', n: 5, km: 675 }];
  K.stepper(el, { steps, h: 190, draw(stage) { const hold = K.h('div'); stage.append(hold); let cur = 0; const draw = () => {
    const w = hold.clientWidth || 800, n = w < 560, X = (h) => 10 + (h - 6) / 22 * (w - 20), g = K.s('svg', { viewBox: `0 0 ${w} 190`, width: '100%', role: 'img', 'aria-label': steps[cur].t });
    B.forEach(([k, a, b], i) => g.append(K.s('rect', { x: X(a), y: i === cur ? 20 : 28, width: X(b) - X(a) - 1.5, height: i === cur ? 64 : 48, rx: 3, fill: C[k], opacity: i === cur ? 1 : i < cur ? 0.55 : 0.22 })));
    [6, 11, 16, 22, 28].forEach((h) => g.append(K.txt(X(h), 102, String(h % 24).padStart(2, '0') + ':00', { a: h === 6 ? 'start' : h === 28 ? 'end' : 'middle', size: 12.5, c: c.mut })));
    const km = steps[cur].km, X2 = (v) => 10 + v / 800 * (w - 20); g.append(K.s('line', { x1: 10, x2: X2(780), y1: 146, y2: 146, stroke: c.line, 'stroke-width': 6, 'stroke-linecap': 'round' })); if (km) g.append(K.s('line', { x1: 10, x2: X2(km), y1: 146, y2: 146, stroke: c.a, 'stroke-width': 6, 'stroke-linecap': 'round' }));
    g.append(K.s('circle', { cx: X2(km), cy: 146, r: 8, fill: c.a }), K.txt(10, 172, 'Hamburg', { size: 12.5, c: c.mut }), K.txt(X2(780), 172, n ? 'Munich' : 'Munich, 780 km', { a: 'end', size: 12.5, c: c.mut }), K.txt(Math.max(40, Math.min(w - 40, X2(km))), 127, km + ' km', { a: 'middle', w: 600, c: c.a })); hold.replaceChildren(g); }; K.fit(hold, draw); return (i) => { cur = i; draw(); }; } });
  el.append(K.key([['driving', C.drive], ['break', C.break], ['other work', C.other], ['rest', C.rest]]));
}

export async function nation(el, K) {
  const { c } = K, N = await K.json('c_nation.json'), g = (n) => N.find((r) => r[0].startsWith(n)), T = g('Inland')[1] + g('Ausland')[1], names = [['Inland', 'Germany'], ['Polen', 'Poland'], ['Litauen', 'Lithuania'], ['Rum', 'Romania'], ['Tschech', 'Czechia'], ['Niederl', 'Netherlands'], ['Ungarn', 'Hungary'], ['Bulgarien', 'Bulgaria'], ['Slowenien', 'Slovenia'], ['Slowakei', 'Slovakia']];
  const rows = names.map(([d, e]) => ({ name: e, value: g(d)[1] / T * 100, c: d === 'Inland' ? c.ink : d === 'Polen' ? c.a : c.b })), rest = 100 - rows.reduce((t, r) => t + r.value, 0); rows.push({ name: 'all others', value: rest, c: K.mix(c.mut, '#ffffff', 0.4) });
  K.chart.bars(el, { unit: 'Share of the kilometres driven under the toll in Germany, 2025, per cent', rows, fmt: (v) => K.fmt(v, 1) });
}
