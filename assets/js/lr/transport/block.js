export default async function (el, K) {
  const { s, h, c, mix, txt } = K, a = 0.7, TR = 200, TX = 17, V = { f: { n: 'Signals, blocks of 2 km', block: 2000, gap: 200 }, e: { n: 'ETCS, blocks of 400 m', block: 400, gap: 50 } }; let v = 160, m = 'f', x = 0;
  const box = h('div', {}), out = K.readout(), warn = h('div', {}), sl = K.slider({ label: 'Speed', min: 60, max: 300, step: 10, value: v, fmt: (q) => q + ' km/h', on: (q) => { v = q; x = 0; put(); } }), seg = K.seg([['f', V.f.n], ['e', V.e.n]], (k) => { m = k; x = 0; put(); }); el.append(K.row(seg), K.row(sl), box, out);
  const calc = (mode, q) => { const u = q / 3.6, br = (u * u) / (2 * a), ahead = mode === 'f' ? 1000 : br, D = ahead + V[mode].block + V[mode].gap + TR, t = TX + D / u; return { u, br, ahead, D: D + TX * u, clear: D, t, n: 3600 / t }; };
  let R = null, put = () => {};
  K.fit(box, (w) => {
    const n = w < 560, H = n ? 300 : 320, sv = s('svg', { viewBox: `0 0 ${w} ${H}`, width: '100%', role: 'img', 'aria-label': 'Two trains following each other', style: 'display:block' }), tr = s('g', {}), ch = s('g', {}); sv.append(tr, ch); box.replaceChildren(sv);
    const y = 96, span = 9000, X = (d) => (d / span) * w; R = { w, n, sv, tr, y, X, span };
    put = () => {
      const q = calc(m, v), bad = m === 'f' && v > 160, W2 = w - 20, B = n ? 208 : 218, ks = []; const both = ['f', 'e'].map((k) => calc(k, v)), mx = 100; both.forEach((r, i) => { const yy = B + i * 44, off = i === 0 && v > 160; ks.push(txt(10, yy - 11, i ? 'ETCS Level 2, short blocks' : off ? 'Signals: not allowed above 160 km/h' : 'Signals, 2 km blocks', { size: 12.8, w: (i ? 'e' : 'f') === m ? 700 : 400 }), s('rect', { x: 10, y: yy, width: W2, height: 14, fill: c.soft }), off ? '' : s('rect', { x: 10, y: yy, width: (r.n / mx) * W2, height: 14, fill: i ? c.b : c.a, opacity: (i ? 'e' : 'f') === m ? 1 : 0.45 }), off ? '' : txt(16 + (r.n / mx) * W2, yy + 7, `${Math.floor(r.n)} trains an hour${n ? '' : ' at best'}`, { size: 12.8, halo: true })); });
      ch.replaceChildren(...ks.filter(Boolean)); out.set(bad ? `Above 160 km/h a train needs more than the ${K.fmt(1000)} m between warning and main signal to stop: at ${v} km/h it takes <b>${K.fmt(q.br / 1000, 1)} km</b>. So German trains then run by cable or radio signals in the cab. Switch to ETCS.` : [['Braking distance', K.fmt(q.br / 1000, 1) + ' km'], ['Front to front', K.fmt(q.D / 1000, 1) + ' km'], ['Time between trains', K.fmt(q.t, 0) + ' s'], ['At best', Math.floor(q.n) + ' trains an hour']]); step(0);
    }; put();
  });
  function step(dt) {
    if (!R) return; const { w, n, tr, y, X, span } = R, q = calc(m, v), bad = m === 'f' && v > 160, B = V[m].block, k = []; x += q.u * dt * 14; const cyc = Math.ceil(q.D / B) * B; const per = Math.max(q.D, 1); if (x > per * 1000) x = 0;
    const N = Math.ceil(span / per) + 2, tn = []; for (let i = 0; i < N; i++) tn.push(((x % per) + i * per) - per * 0.2); // fronts, all at the closest distance
    // blocks taken by a train
    for (let b = 0; b * B < span; b++) { const p = b * B, taken = tn.some((f) => f > p && f - TR < p + B); k.push(s('rect', { x: X(p) + 1, y: y + 9, width: Math.max(1, X(B) - 2), height: 9, fill: taken ? c.a : '#5aa06c', opacity: taken ? 0.85 : 0.5 })); if (m === 'f') { k.push(s('path', { d: `M${X(p)} ${y + 6}V${y - 44}`, stroke: c.ink, 'stroke-width': 1.6 }), s('circle', { cx: X(p), cy: y - 48, r: 5.5, fill: taken ? c.a : '#3f8f55' })); } }
    k.push(s('path', { d: `M0 ${y}H${w}`, stroke: '#5d6772', 'stroke-width': 3.5 }));
    if (!bad) tn.forEach((f, i) => { const L = Math.max(10, X(TR)); k.push(s('path', { d: `M${X(f)} ${y - 1}H${X(f + q.ahead)}`, stroke: c.d, 'stroke-width': 6, opacity: 0.65 }), s('rect', { x: X(f) - L, y: y - 15, width: L, height: 13, rx: 3, fill: c.b })); });
    k.push(txt(10, 16, n ? '9 km of line, trains as close as is safe' : 'Nine kilometres of line, trains at the closest safe distance', { size: 12.8, c: c.mut })); const yk = y + 42, items = [['train', c.b], [m === 'f' ? 'warning distance' : 'braking distance', c.d], ['block taken', c.a], ['block free', '#5aa06c']]; let kx = 10, ky = yk; items.forEach(([t, col]) => { const l = t.length * 7.2 + 26; if (kx + l > w) { kx = 10; ky += 19; } k.push(s('rect', { x: kx, y: ky - 5, width: 11, height: 10, fill: col }), txt(kx + 16, ky, t, { size: 12.6 })); kx += l + 6; });
    if (bad) k.push(txt(w / 2, y - 20, n ? 'too fast for signals' : 'too fast for signals beside the track', { a: 'middle', size: 14, w: 700, c: c.a, halo: true })); tr.replaceChildren(...k);
  }
  K.loop(box, (t, dt) => step(dt));
}
