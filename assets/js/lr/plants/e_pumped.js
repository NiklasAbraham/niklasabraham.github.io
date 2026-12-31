// Pumped storage through one real day. Prices, generation and pumping: SMARD, 28 May 2026 (quarter hours). Plant: model of Goldisthal's size.
export default async function (el, K) {
  const { s, h, c, txt, mix } = K, D = await K.json('e_pumped_day.json'), N = 96, MW = 1060, CAP = 9 * MW, ETA = 0.8;
  let lo = 60, hi = 180, run, t = 40, hold = 0, paint = () => {};
  const sim = (a, b) => { let e = CAP / 3, money = 0, inn = 0, out = 0; const lev = [e], mode = []; for (let i = 0; i < N; i++) { const p = D.price[i]; let m = 0; if (p <= a) { const x = Math.min(MW / 4, (CAP - e) / ETA); if (x > 1) { e += x * ETA; money -= x * p; inn += x; m = -x / (MW / 4); } } else if (p >= b) { const x = Math.min(MW / 4, e); if (x > 1) { e -= x; money += x * p; out += x; m = x / (MW / 4); } } mode.push(m); lev.push(e); } return { lev, mode, money, inn, out }; };
  const sl = K.slider({ label: 'Pump when below', min: 0, max: 200, step: 5, value: lo, fmt: (v) => v + ' €/MWh', on: (v) => { lo = v; if (hi < lo + 5) { hi = lo + 5; sh.set(hi); } upd(); } });
  const sh = K.slider({ label: 'Generate when above', min: 5, max: 470, step: 5, value: hi, fmt: (v) => v + ' €/MWh', on: (v) => { hi = v; if (lo > hi - 5) { lo = Math.min(200, hi - 5); sl.set(lo); } upd(); } });
  const best = K.button('Best for this day', () => { let b = null; for (let a = 0; a <= 200; a += 5) for (let q = a + 5; q <= 470; q += 5) { const r = sim(a, q); if (r.lev[N] >= CAP / 3 - 1 && (!b || r.money > b[2])) b = [a, q, r.money]; } if (b) { [lo, hi] = b; sl.set(lo); sh.set(hi); upd(); } });
  const read = K.readout(), pic = h('div', {}), cht = h('div', {}), real = h('div', {});
  el.append(K.row(sl, sh, best), read, pic, cht, h('div', { class: 'lr-unit', style: { marginTop: '14px' } }, 'What all German pumped storage really did that day, MW'), real);
  const clock = (i) => String(Math.floor(i / 4)).padStart(2, '0') + ':' + String((Math.floor(i) % 4) * 15).padStart(2, '0');
  const eur = (v) => (v < 0 ? '−' : '') + '€' + Math.abs(v / 1e6).toFixed(2) + ' million';
  let P = {}, C = {};
  function picture(w) {
    const n = w < 560, W = n ? 390 : 720, H = n ? 230 : 236, u = n ? 12 : 40, L = W - (n ? 128 : 230), yU = 62, yL = 176, rock = mix(c.ink, '#ffffff', 0.84), dark = mix(c.ink, '#ffffff', 0.7);
    const ux1 = u + (n ? 112 : 170), kx = n ? 206 : 390;
    P = { yU, yL, u, ux1, L, W }; const up = s('path', { fill: c.b }), dn = s('path', { fill: c.b }), flow = s('path', { fill: 'none', stroke: c.paper, 'stroke-width': 2.6, 'stroke-dasharray': '7 11' }), rot = s('g', {}), word = txt(kx + 24, 150, '', { size: 14, w: 700 }), hour = txt(W - 6, 18, '', { a: 'end', size: 17, w: 700, mono: true });
    const pipe = `M${ux1 - 16} ${yU + 27} L${ux1 + 14} ${yU + 27} L${kx - 14} 196 L${L + 12} 196`;
    for (let i = 0; i < 6; i++) rot.append(s('path', { d: 'M0 -3 Q6 -8 3 -14', stroke: c.ink, 'stroke-width': 2.2, fill: 'none', transform: `rotate(${i * 60})` }));
    pic.replaceChildren(s('svg', { viewBox: `0 0 ${W} ${H}`, width: '100%', role: 'img', 'aria-label': 'Section through a pumped-storage plant' },
      s('path', { d: `M0 ${yU - 16} L${u - 8} ${yU - 16} L${u + 14} ${yU + 34} L${ux1 - 16} ${yU + 34} L${ux1 + 8} ${yU - 16} L${ux1 + 30} ${yU - 14} L${L - 18} ${yL - 18} L${L} ${yL - 14} L${L + 14} ${yL + 28} L${W} ${yL + 28} L${W} ${H} L0 ${H}Z`, fill: rock }), up, dn,
      s('path', { d: `M${u - 8} ${yU - 16} L${u + 14} ${yU + 34} L${ux1 - 16} ${yU + 34} L${ux1 + 8} ${yU - 16}`, fill: 'none', stroke: c.ink, 'stroke-width': 2 }),
      s('path', { d: pipe, fill: 'none', stroke: c.ink, 'stroke-width': 13, 'stroke-linejoin': 'round' }), s('path', { d: pipe, fill: 'none', stroke: c.b, 'stroke-width': 9.5, 'stroke-linejoin': 'round' }), flow,
      s('path', { d: `M${kx - 26} 214 L${kx - 26} 158 Q${kx} 134 ${kx + 26} 158 L${kx + 26} 214Z`, fill: c.paper, stroke: c.ink, 'stroke-width': 1.6 }), s('rect', { x: kx - 11, y: 156, width: 22, height: 17, rx: 2, fill: c.d, stroke: c.ink }), s('rect', { x: kx - 2, y: 173, width: 4, height: 10, fill: c.ink }),
      s('circle', { cx: kx, cy: 196, r: 17, fill: dark, stroke: c.ink, 'stroke-width': 1.4 }), s('g', { transform: `translate(${kx} 196)` }, rot),
      s('path', { d: `M${kx} 156 L${kx} 92 L${W} 92`, fill: 'none', stroke: c.a, 'stroke-width': 2 }), txt(W - 6, 78, 'to the grid', { a: 'end', size: 13.2, c: c.mut }),
      txt(u - 6, 18, 'Upper lake', { w: 600 }), txt(W - 6, yL - 32, 'Lower lake', { w: 600, a: 'end' }), hour, word));
    Object.assign(P, { up, dn, flow, rot, word, hour, kx, n }); word.setAttribute('x', n ? kx + 30 : kx + 34); word.setAttribute('y', n ? 112 : 114);
  }
  function chart(w) {
    const L = 46, R = w - 6, x = (i) => L + (i / N) * (R - L), H1 = 190, y = (v) => 14 + (1 - (v - -20) / 500) * (H1 - 24), H = H1 + 96, yl = (e) => H - 24 - (e / CAP) * 58;
    const bands = s('g', {}), lev = s('path', { fill: mix(c.b, '#ffffff', 0.45), stroke: c.b, 'stroke-width': 1.5 }), cur = s('line', { y1: 10, y2: H - 22, stroke: c.ink, 'stroke-width': 1.4 }), l1 = s('line', { x1: L, x2: R, stroke: c.b, 'stroke-width': 1.3, 'stroke-dasharray': '5 4' }), l2 = s('line', { x1: L, x2: R, stroke: c.a, 'stroke-width': 1.3, 'stroke-dasharray': '5 4' });
    let d = ''; D.price.forEach((p, i) => { d += `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(p).toFixed(1)}L${x(i + 1).toFixed(1)} ${y(p).toFixed(1)}`; });
    const sv = s('svg', { viewBox: `0 0 ${w} ${H}`, width: '100%', style: 'touch-action:pan-y;cursor:ew-resize', role: 'img', 'aria-label': 'Price and water in the upper lake over the day' }, bands, [0, 100, 200, 300, 400].map((v) => [s('line', { x1: L, x2: R, y1: y(v), y2: y(v), stroke: c.line }), txt(L - 6, y(v), v, { a: 'end', size: 12.6, c: c.mut })]), l1, l2, s('path', { d, fill: 'none', stroke: c.ink, 'stroke-width': 2 }), txt(L + 6, 16, 'Price, € per MWh', { size: 12.5, w: 600, halo: true }), lev, s('line', { x1: L, x2: R, y1: yl(CAP), y2: yl(CAP), stroke: c.line }), txt(L + 6, yl(CAP) - 9, 'Water in the upper lake, hours at full power', { size: 12.5, w: 600, halo: true }), txt(L - 6, yl(CAP), '9', { a: 'end', size: 12.6, c: c.mut }), txt(L - 6, yl(0), '0', { a: 'end', size: 12.6, c: c.mut }), [0, 6, 12, 18, 24].map((q) => txt(x(q * 4), H - 9, q + ':00', { a: q === 0 ? 'start' : q === 24 ? 'end' : 'middle', size: 12.6, c: c.mut })), cur);
    const to = (e) => { const r = sv.getBoundingClientRect(); t = Math.max(0, Math.min(N - 0.01, ((((e.clientX - r.left) * w) / r.width - L) / (R - L)) * N)); hold = 2.5; paint(0); };
    sv.addEventListener('pointermove', to); sv.addEventListener('pointerdown', to); cht.replaceChildren(sv); C = { bands, lev, cur, l1, l2, x, y, yl, H1 };
    // what really happened
    const h2 = 118, m = 6500, y2 = (v) => 52 - (v / m) * 44, bw = (R - L) / N;
    real.replaceChildren(K.key([['pumping', c.b], ['generating', c.a]]), s('svg', { viewBox: `0 0 ${w} ${h2}`, width: '100%', role: 'img', 'aria-label': 'Pumping and generation in Germany on 28 May 2026' }, [5000, 0, -5000].map((v) => [s('line', { x1: L, x2: R, y1: y2(v), y2: y2(v), stroke: c.line }), txt(L - 4, y2(v), Math.abs(v).toLocaleString('en-GB'), { a: 'end', size: 12.6, c: c.mut })]), D.gen.map((v, i) => [s('rect', { x: x(i), width: bw + 0.3, y: y2(v), height: y2(0) - y2(v), fill: c.a }), s('rect', { x: x(i), width: bw + 0.3, y: y2(0), height: y2(-D.pump[i]) - y2(0), fill: c.b })]), [0, 6, 12, 18, 24].map((q) => txt(x(q * 4), h2 - 9, q + ':00', { a: q === 0 ? 'start' : q === 24 ? 'end' : 'middle', size: 12.6, c: c.mut }))));
  }
  function upd() {
    run = sim(lo, hi); if (!C.x) return; const { x, y, yl } = C; C.bands.replaceChildren(...run.mode.map((m, i) => (m ? s('rect', { x: x(i), width: x(1) - x(0) + 0.3, y: 10, height: C.H1 - 20, fill: mix(m < 0 ? c.b : c.a, '#ffffff', 0.78) }) : null)).filter(Boolean));
    C.l1.setAttribute('y1', y(lo)); C.l1.setAttribute('y2', y(lo)); C.l2.setAttribute('y1', y(hi)); C.l2.setAttribute('y2', y(hi));
    C.lev.setAttribute('d', `M${x(0)} ${yl(0)}` + run.lev.map((e, i) => `L${x(i).toFixed(1)} ${yl(e).toFixed(1)}`).join('') + `L${x(N)} ${yl(0)}Z`);
    read.set([['Bought', (run.inn / 1000).toFixed(1) + ' GWh'], ['Sold', (run.out / 1000).toFixed(1) + ' GWh'], ['Sales minus purchases', eur(run.money)], ['Lake at midnight', (run.lev[N] / MW).toFixed(1) + ' h (start 3.0 h)']]); paint(0);
  }
  let ang = 0, off = 0;
  paint = (dt) => {
    if (!run || !P.up) return; const i = Math.min(N - 1, Math.floor(t)), e = run.lev[i] + (run.lev[i + 1] - run.lev[i]) * (t - i), q = e / CAP, m = run.mode[i], { u, ux1, yU, yL, L, W } = P, yu = yU + 34 - q * 40, a = (yU + 34 - yu) / 50, yd = yL + 28 - (1 - q) * 26 - 6, b = (yL + 28 - yd) / 42;
    P.up.setAttribute('d', `M${u + 14 - 22 * a} ${yu} L${ux1 - 16 + 24 * a} ${yu} L${ux1 - 16} ${yU + 34} L${u + 14} ${yU + 34}Z`); P.dn.setAttribute('d', `M${L + 14 - 14 * b} ${yd} L${W} ${yd} L${W} ${yL + 28} L${L + 14} ${yL + 28}Z`);
    ang += m * dt * 160; off -= m * dt * 46; P.rot.setAttribute('transform', `rotate(${ang})`); P.flow.setAttribute('d', `M${ux1 - 12} ${yU + 27} L${ux1 + 14} ${yU + 27} L${P.kx - 14} 196 M${P.kx + 16} 196 L${L + 10} 196`); P.flow.setAttribute('stroke-dashoffset', off); P.flow.setAttribute('opacity', m ? 1 : 0);
    P.hour.textContent = clock(t); P.word.textContent = m < 0 ? 'pumping up' : m > 0 ? 'generating' : 'waiting'; P.word.setAttribute('fill', m < 0 ? c.b : m > 0 ? c.a : c.mut);
    const X = C.x(t); C.cur.setAttribute('x1', X); C.cur.setAttribute('x2', X);
  };
  K.fit(el, (w) => { picture(w); chart(w); upd(); });
  K.loop(el, (T, dt) => { if (hold > 0) hold -= dt; else if (dt) { t += dt * 5; if (t >= N) t = 0; } paint(dt); });
}
