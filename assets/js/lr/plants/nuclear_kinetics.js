// Point kinetics with six groups of delayed neutrons (uranium-235, thermal). Solved implicitly, 5 seconds of reactor time per second.
const B = [0.000215, 0.001424, 0.001274, 0.002568, 0.000748, 0.000273], LA = [0.0124, 0.0305, 0.111, 0.301, 1.14, 3.01], BT = B.reduce((a, b) => a + b), LT = 1e-4, SPEED = 5, SPAN = 120, LO = 1, HI = 1000, ALPHA = 1e-4;
export default async function (el, K) {
  const { s, h, c, mix } = K; let mode = 'real', k = 1, n, C, Tf, hist, time, dead, scram = false, W = 700;
  const init = () => { n = 100; C = B.map((b, i) => (b / LT / LA[i]) * n); Tf = 100; hist = [[0, 100]]; time = 0; dead = 0; };
  init();
  const sl = K.slider({ label: 'Rods in ↔ out: k', min: 0.995, max: 1.004, step: 0.0001, value: 1, fmt: (v) => v.toFixed(4), on: (v) => { k = v; scram = false; } });
  const reset = () => { init(); scram = false; k = 1; sl.set(1, true); };
  const seg = K.seg([['prompt', 'All neutrons prompt'], ['real', 'With delayed neutrons'], ['feed', 'And fuel that heats up']], (v) => { mode = v; const kk = k; init(); k = scram ? 1 : kk; scram = false; if (v === 'prompt') { k = 1; sl.set(1, true); } }, { value: mode, label: 'Model' });
  const out = K.readout(), box = h('div', {});
  el.append(K.row(seg), K.row(sl, K.button('A little out', () => { sl.set(1.001); }), K.button('Scram', () => { scram = true; k = 0.93; }, true), K.button('Start again', reset)), box, out);
  let line, dot, rodG, neut = [], msg, sx, sy;
  K.fit(box, (w) => {
    W = w; const nr = w < 560, cw = nr ? w : Math.min(230, w * 0.32), ch = nr ? 170 : 300, H = nr ? 430 : 310, X0 = nr ? 58 : cw + 66, Y0 = nr ? 196 : 14, X1 = w - 8, Y1 = H - 48; sx = (t) => X0 + ((t - Math.max(0, time - SPAN)) / SPAN) * (X1 - X0); sy = (p) => Y1 - ((Math.log10(p) - Math.log10(LO)) / (Math.log10(HI) - Math.log10(LO))) * (Y1 - Y0);
    const svg = s('svg', { viewBox: `0 0 ${w} ${H}`, width: '100%', role: 'img', 'aria-label': 'Reactor core with control rods and the curve of its power' }), ox = nr ? (w - 230) / 2 : 0, id = 'nk' + Math.random().toString(36).slice(2, 7), sc = nr ? 0.56 : 1, core = s('g', { transform: nr ? `translate(${w / 2 - 105 * sc} 4) scale(${sc})` : `translate(${(cw - 210) / 2} 6)` });
    core.append(s('path', { d: 'M10 70V240Q10 290 105 290Q200 290 200 240V70Q200 20 105 20Q10 20 10 70Z', fill: '#aab4b9', stroke: c.mut }), s('path', { d: 'M22 72V238Q22 278 105 278Q188 278 188 238V72Q188 32 105 32Q22 32 22 72Z', fill: mix(c.b, '#ffffff', 0.8) }));
    for (let i = 0; i < 7; i++) core.append(s('rect', { x: 36 + i * 20.5, y: 130, width: 13, height: 120, rx: 2, fill: c.d, stroke: mix(c.d, c.ink, 0.35) }));
    neut = Array.from({ length: 46 }, (_, i) => { const e = s('circle', { r: 2.6, fill: c.a, cx: 36 + ((i * 61.8) % 136), cy: 132 + ((i * 37.7) % 116) }); core.append(e); return e; });
    rodG = s('g', {}); for (let i = 0; i < 3; i++) rodG.append(s('rect', { x: 50.5 + i * 41 + 0.5, y: 8, width: 6, height: 122, rx: 2, fill: c.ink })); core.append(rodG); svg.append(core);
    if (!nr) svg.append(K.txt((cw - 210) / 2 + 105, 303, 'control rods, fuel, water', { a: 'middle', size: 12.5, c: c.mut })); else svg.append(K.txt(w / 2 + 66, 40, 'control rods', { size: 12, c: c.mut }), K.txt(w / 2 + 66, 110, 'fuel', { size: 12, c: c.mut }));
    for (const p of [1, 10, 100, 1000]) svg.append(s('line', { x1: X0, x2: X1, y1: sy(p), y2: sy(p), stroke: p === 100 ? c.mut : c.line, 'stroke-dasharray': p === 100 ? '4 4' : null }), K.txt(X0 - 6, sy(p), p + ' %', { a: 'end', size: 12, c: c.mut })); svg.append(K.txt(X1, sy(100) - 10, 'full power', { a: 'end', size: 12, c: c.mut }), K.txt((X0 + X1) / 2, H - 27, 'the last 120 seconds of reactor time', { a: 'middle', size: 12, c: c.mut }), K.txt((X0 + X1) / 2, H - 9, 'power, logarithmic scale', { a: 'middle', size: 12, c: c.mut }));
    svg.append(s('clipPath', { id }, s('rect', { x: X0, y: Y0 - 6, width: X1 - X0 + 8, height: Y1 - Y0 + 8 }))); line = s('path', { fill: 'none', stroke: c.a, 'stroke-width': 2.6, 'stroke-linejoin': 'round', 'clip-path': `url(#${id})` }); dot = s('circle', { r: 5, fill: c.a, stroke: '#fff', 'clip-path': `url(#${id})` }); msg = K.txt((X0 + X1) / 2, Y0 + 24, '', { a: 'middle', size: 13.5, w: 600, halo: true }); svg.append(line, dot, msg); box.replaceChildren(svg);
  });
  const step = (dt) => { const kk = k - (mode === 'feed' ? ALPHA * (Tf - 100) : 0), r = (kk - 1) / kk, old = n;
    if (mode === 'prompt') n = Math.max(1e-9, Math.min(1e12, n * Math.exp((r / LT) * dt)));
    else { let a = 0, b = 0; for (let i = 0; i < 6; i++) { const q = 1 / (1 + LA[i] * dt); a += dt * LA[i] * q * C[i]; b += (dt * LA[i] * q * dt * B[i]) / LT; } n = (n + a) / (1 - (dt * (r - BT)) / LT - b); for (let i = 0; i < 6; i++) C[i] = (C[i] + ((dt * B[i]) / LT) * n) / (1 + LA[i] * dt); Tf += ((n - Tf) * dt) / 4; }
    return [Math.log(n / old) / dt, kk]; };
  let acc = 0;
  K.loop(el, (t, dt) => {
    if (!line) return; let w = 0, kk = k; if (!dead) { const N = Math.max(1, Math.ceil((dt * SPEED) / 0.02)); for (let i = 0; i < N; i++) [w, kk] = step((dt * SPEED) / N || 1e-6); time += dt * SPEED; acc += dt; if (acc > 0.05 || n > HI * 1.5) { hist.push([time, Math.max(LO * 0.5, Math.min(HI * 2, n))]); acc = 0; while (hist.length > 2 && hist[1][0] < time - SPAN) hist.shift(); } if (n > HI * 1.5) dead = 1; }
    line.setAttribute('d', 'M' + hist.map((p) => sx(p[0]).toFixed(1) + ' ' + sy(p[1]).toFixed(1)).join('L')); dot.setAttribute('cx', sx(hist[hist.length - 1][0])); dot.setAttribute('cy', sy(hist[hist.length - 1][1]));
    msg.textContent = dead ? 'Off the chart, core destroyed' : scram ? 'Scram: all rods in' : '';
    const y = scram ? 112 : 40 + (1.004 - Math.max(0.995, k)) * 4200; rodG.setAttribute('transform', `translate(0 ${y.toFixed(1)})`);
    const vis = Math.max(1, Math.min(46, Math.round(6 + 10 * Math.log10(Math.max(0.3, n)) - 4))); neut.forEach((e, i) => { e.setAttribute('opacity', i < vis ? 0.9 : 0); e.setAttribute('transform', `translate(${(6 * Math.sin(t * (3 + (i % 5)) + i)).toFixed(1)} ${(6 * Math.cos(t * (2.4 + (i % 7) * 0.5) + i * 2)).toFixed(1)})`); });
    if (((t * 8) | 0) !== el._o) { el._o = (t * 8) | 0; const dbl = Math.LN2 / w; out.set([['Multiplication factor k', kk.toFixed(4)], ['Power', dead ? 'over 1,500 %' : n < 0.1 ? 'under 0.1 %' : K.fmt(n) + ' %'], [w >= 0 ? 'Doubles every' : 'Halves every', dead ? 'too fast' : Math.abs(w) < 4e-4 ? 'steady' : Math.abs(dbl) < 0.1 ? 'under 0.1 s' : K.fmt(Math.abs(dbl)) + ' s']]); }
  });
}
