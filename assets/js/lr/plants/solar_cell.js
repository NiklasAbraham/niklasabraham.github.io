// A classic silicon cell in section, nine steps from photon to current.
const S = [
  ['The cell', 'A thin slice of silicon. The upper side holds a trace of phosphorus (n-type), the lower one a trace of boron (p-type). Fine silver lines on top and a metal sheet below collect the current.'],
  ['The border between the layers', 'Where the two layers touch, electrons have moved over and left fixed charges behind: plus above, minus below. They make an electric field. It is always there, even in the dark, and it works like a slope.'],
  ['Light arrives in packets', 'Sunlight is a stream of photons. Blue ones carry much energy, red ones less, infrared ones least. A clear dark blue layer on top keeps them from bouncing off.'],
  ['Too weak: straight through', 'Infrared photons beyond about 1,100 nanometres carry less than 1.12 electronvolts. They cannot free an electron and pass through the silicon. About 19 % of the sunlight is lost this way.'],
  ['Strong enough: an electron comes free', 'A stronger photon knocks an electron out of its bond and leaves a hole. What the photon had beyond 1.12 electronvolts only shakes the crystal: heat. That costs about a third of the sunlight.'],
  ['The field sorts the charges', 'Electron and hole drift about. If they reach the border, the field sweeps the electron up and the hole down. The way back is blocked.'],
  ['A voltage builds up', 'Electrons gather at the top, holes at the bottom, like charge in a battery. Between the two contacts there are now a bit more than 0.6 volts at work, whatever the size of the cell.'],
  ['The way round: current', 'Join the contacts with a wire and the electrons take the outer way, through the lamp and back to the holes below. As long as light falls in, the current goes on. Nothing is used up and nothing moves but electrons.'],
  ['What is lost on the way', 'Some electrons meet a hole before they reach the border and are lost as heat: recombination. Clean crystals and well-treated surfaces make this rare. It decides whether a cell reaches 20 or 27 %.'],
];
export default async function (el, K) {
  const { c, s, txt, mix } = K;
  K.stepper(el, { steps: S.map(([t, d]) => ({ t, d })), h: 340, draw(stage) {
    let i = 0, T = 0, G = null; const live = s('g', {});
    const E = c.b, HO = c.a;
    function build(W) {
      const n = W < 560, H = n ? 370 : 390, X = n ? 8 : 40, R = n ? W - 78 : W - 190, y0 = 84, yn = y0 + 58, yb = H - 44, sv = s('svg', { viewBox: `0 0 ${W} ${H}`, width: '100%', role: 'img', 'aria-label': 'Section through a solar cell' });
      const nCol = mix(E, c.paper, i === 1 || i === 0 ? 0.7 : 0.82), pCol = mix(HO, c.paper, i <= 1 ? 0.74 : 0.87);
      sv.append(s('rect', { x: X, y: y0 - 7, width: R - X, height: 7, fill: '#27406b' }), s('rect', { x: X, y: y0, width: R - X, height: yn - y0, fill: nCol }), s('rect', { x: X, y: yn, width: R - X, height: yb - yn, fill: pCol }), s('rect', { x: X, y: yb, width: R - X, height: 13, fill: '#aab3b8' }));
      const fg = []; for (let k = 0; k < (n ? 3 : 4); k++) { const x = X + (R - X) * ((k + 0.5) / (n ? 3 : 4)); fg.push(x); sv.append(s('rect', { x: x - 8, y: y0 - 19, width: 16, height: 19, fill: '#aab3b8', stroke: c.mut, 'stroke-width': 0.8 })); }
      for (let x = X + 16; x < R - 6; x += 26) for (let y = y0 + 14; y < yb - 6; y += 26) sv.append(s('circle', { cx: x, cy: y, r: 1.7, fill: c.mut, opacity: 0.35 }));
      const f = i === 1 || i === 5; sv.append(s('rect', { x: X, y: yn - 17, width: R - X, height: 34, fill: c.d, opacity: f ? 0.38 : 0.14 }));
      for (let x = X + 14; x < R - 6; x += 28) sv.append(txt(x, yn - 9, '+', { a: 'middle', size: 13, w: 700, c: c.mut }), txt(x, yn + 9, '−', { a: 'middle', size: 13, w: 700, c: c.mut }));
      // outer circuit
      const xw = n ? W - 34 : W - 92, ym = (y0 + yb) / 2, on = i === 7 || i === 8, col = on ? c.ink : c.line; sv.append(s('path', { d: `M${fg[0]} ${y0 - 19}V${y0 - 30}H${xw}V${ym - 20}M${xw} ${ym + 20}V${yb + 6}H${R}`, fill: 'none', stroke: col, 'stroke-width': 2.4 }), fg.slice(1).map((x) => s('path', { d: `M${x} ${y0 - 19}V${y0 - 30}`, stroke: col, 'stroke-width': 2.4 })));
      sv.append(s('circle', { cx: xw, cy: ym, r: 34, fill: c.d, opacity: on ? 0.28 : 0 }), s('circle', { cx: xw, cy: ym, r: 20, fill: on ? '#ffe9a8' : c.paper, stroke: on ? c.ink : c.mut, 'stroke-width': 2 }), s('path', { d: `M${xw - 14} ${ym - 14}l28 28m0 -28l-28 28`, stroke: on ? c.ink : c.mut, 'stroke-width': 1.6 }));
      if (i === 6) sv.append(s('path', { d: `M${xw - 30} ${y0 - 6}V${yb + 6}M${xw - 36} ${y0 - 6}h12M${xw - 36} ${yb + 6}h12`, stroke: c.ink, 'stroke-width': 1.4 }), s('rect', { x: xw - 60, y: ym - 60, width: 60, height: 26, fill: c.paper }), txt(xw - 30, ym - 47, '0.6 V', { a: 'middle', size: 16, w: 700 }));
      const lb = (y, t, k) => sv.append(txt(X + 9, y, t, { size: 13, w: k ? 700 : 600, halo: true }));
      lb(y0 + 15, 'n-type: spare electrons', i === 0); lb(yb - 14, 'p-type: spare holes', i === 0); if (i === 1 || i === 5) lb(yn + 29, 'electric field', 1); if (i === 0) sv.append(txt(X, H - 12, 'metal contact', { size: 12.5, c: c.mut }), txt(X, 48, 'silver line', { size: 12.5, c: c.mut }));
      if (i > 3) sv.append(s('circle', { cx: X + 8, cy: H - 12, r: 6, fill: E }), txt(X + 19, H - 12, 'electron', { size: 12.5 }), s('circle', { cx: X + 96, cy: H - 12, r: 5.5, fill: c.paper, stroke: HO, 'stroke-width': 2.4 }), txt(X + 107, H - 12, 'hole', { size: 12.5 }));
      sv.append(live); stage.replaceChildren(sv); G = { n, X, R, y0, yn, yb, xw, ym, fg, H }; tick(T);
    }
    const el_ = (x, y, o = 1) => live.append(s('circle', { cx: x, cy: y, r: 6, fill: E, stroke: c.paper, 'stroke-width': 1, opacity: o })), ho = (x, y, o = 1) => live.append(s('circle', { cx: x, cy: y, r: 5.5, fill: c.paper, stroke: HO, 'stroke-width': 2.4, opacity: o }));
    const ph = (x, y, y2, col, wl, t) => { if (y < 2) return; let d = ''; const a = Math.max(2, y - 46); for (let q = a; q <= y; q += 1.5) d += `${d ? 'L' : 'M'}${(x + 5 * Math.sin((q / wl) * 6.28)).toFixed(1)} ${q.toFixed(1)}`; live.append(s('path', { d: d || 'M0 0', fill: 'none', stroke: col, 'stroke-width': 2.4, 'stroke-linecap': 'round' }), s('path', { d: `M${x - 5} ${y}h10l-5 8z`, fill: col })); };
    const cl = (v) => Math.max(0, Math.min(1, v)), ea = (v) => { v = cl(v); return v * v * (3 - 2 * v); };
    function tick(t) {
      if (!G) return; live.replaceChildren(); const { X, R, y0, yn, yb, xw, ym, fg } = G, w = R - X, at = (f) => X + w * f, IR = '#8a5a6a', RD = '#d23b2a', BL = '#3a55d8';
      if (i === 1) { for (const f of [0.25, 0.5, 0.75]) { const k = (t * 0.5 + f) % 1, y = yn + 13 - 26 * k; live.append(s('path', { d: `M${at(f)} ${y + 8}v-14m-5 6l5 -6l5 6`, stroke: E, 'stroke-width': 2.6, fill: 'none', opacity: Math.sin(k * 3.14) })); } }
      if (i === 2) [[0.17, BL, 9], [0.5, RD, 15], [0.83, IR, 23]].forEach(([f, col, wl], j) => { const k = (t * 0.33 + j * 0.2) % 1; ph(at(f), k * (y0 - 8), 0, col, wl); live.append(txt(at(f), y0 + 38, ['blue', 'red', 'infrared'][j], { a: 'middle', size: 13, w: 700, c: col, halo: true })); });
      if (i === 3) [0.33, 0.66].forEach((f, j) => { const k = (t * 0.3 + j * 0.5) % 1; ph(at(f), k * (yb - 4), 0, IR, 23); });
      const ev = (f, dep, col, wl, off, sort, dur = 5) => { const k = ((t + off) % dur) / dur, y1 = yn + dep, x = at(f); if (k < 0.3) ph(x, (k / 0.3) * y1, 0, col, wl); else { const q = (k - 0.3) / 0.7, sp = ea(q / 0.25) * 15, fd = q > 0.92 ? (1 - q) / 0.08 : 1; if (q < 0.25) for (let a = 0; a < 6; a++) live.append(s('path', { d: `M${x + 8 * Math.cos(a)} ${y1 + 8 * Math.sin(a)}L${x + (12 + 26 * q) * Math.cos(a)} ${y1 + (12 + 26 * q) * Math.sin(a)}`, stroke: c.d, 'stroke-width': 2, opacity: 1 - q * 4 }));
        if (!sort) { el_(x - sp, y1 - 4 + 3 * Math.sin(t * 5), fd); ho(x + sp, y1 + 4, fd); } else if (sort === 2) { const b = ea((q - 0.4) / 0.35), s2 = sp * (1 - b); if (b < 0.98) { el_(x - s2, y1 - 6 * Math.sin(q * 9)); ho(x + s2, y1 + 5 * Math.sin(q * 7)); } else live.append(txt(x, y1, 'heat', { a: 'middle', size: 13, w: 700, c: c.a, halo: true })); } else { const m = ea((q - 0.2) / 0.7); el_(x - sp, y1 + (y0 + 14 - y1) * m, fd); ho(x + sp, y1 + (yb - 14 - y1) * m, fd); } } };
      if (i === 4) { ev(0.32, 38, BL, 9, 0, 0); ev(0.7, 74, RD, 15, 2.5, 0); }
      if (i === 5) { ev(0.3, 34, BL, 9, 0, 1); ev(0.72, 60, RD, 15, 2.5, 1); }
      if (i === 6 || i === 7) { const N = 9; for (let j = 0; j < N; j++) { el_(at((j + 0.5) / N), y0 + 36 + 3 * Math.sin(t * 2 + j)); ho(at((j + 0.5) / N), yb - 34 + 3 * Math.cos(t * 2 + j)); } ev(0.55, 44, RD, 15, 0, 1); }
      if (i === 7) { const q = [[fg[0], y0 - 30], [xw, y0 - 30], [xw, ym - 20], [xw, ym + 20], [xw, yb + 6], [R, yb + 6]], L = q.slice(1).map((b, j) => Math.hypot(b[0] - q[j][0], b[1] - q[j][1])), SU = L.reduce((a, b) => a + b, 0); for (let e = 0; e < 9; e++) { let d = ((t * 0.09 + e / 9) % 1) * SU, j = 0; while (j < L.length - 1 && d > L[j]) d -= L[j++]; const f = d / L[j]; el_(q[j][0] + (q[j + 1][0] - q[j][0]) * f, q[j][1] + (q[j + 1][1] - q[j][1]) * f); } }
      if (i === 8) { ev(0.25, 80, RD, 15, 0, 2); ev(0.5, 30, BL, 9, 1.6, 1); ev(0.77, 95, RD, 15, 3.2, 2); }
    }
    let W0 = 0; K.fit(stage, (W) => { W0 = W; build(W); }); K.loop(stage, (t) => { T = t || 2.6; tick(T); }); return (k) => { i = k; build(W0 || stage.clientWidth); };
  } });
}
