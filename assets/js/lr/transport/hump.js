// Marshalling hump: 14 wagons, 4 tracks. Rolling from slope and resistance, brakes to 4 m/s and touch at 1.25 m/s (DB InfraGO 2026)
const G = 9.81, L = 12.5, SEQ = [0, 2, 1, 3, 3, 0, 2, 1, 0, 3, 1, 2, 0, 2], EMPTY = [0, 1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0], P1 = 95, END = 420, S0 = -70;
const slope = (q) => (q < 0 ? 0 : q < 45 ? 0.05 : q < 150 ? 0.011 : 0.002);
const HT = (() => { const o = []; let z = 3.6; for (let q = 0; q <= END; q++) { o.push(z); z -= slope(q); } return o; })();
const height = (q) => (q < 0 ? 3.6 - Math.max(0, -q - 6) * 0.03 : HT[Math.min(END, Math.round(q))]);
function run(v0) {
  const n = [0, 0, 0, 0], W = []; let prev = null;
  SEQ.forEach((want, i) => {
    const t0 = (i * L) / v0, r = EMPTY[i] ? 0.0042 : 0.0018; let q = 0, v = v0, t = t0, tr = want, wrong = false, arrive = 0, clear = 0; const p = [[t0, 0, v0]]; let a = null, goal = 0;
    for (let k = 0; k < 6000; k++) {
      const dt = 0.05; if (q < 222) { v = Math.max(0.6, v + G * (slope(q) - r) * dt); if (q > 48 && q < 75) v = Math.min(v, Math.max(5.6, v - 2.2 * dt)); if (q > 195) v = Math.min(v, Math.max(4, v - 1.6 * dt)); }
      else { if (a === null) { goal = END - n[tr] * L; a = Math.max(0, (v * v - 1.5625) / (2 * Math.max(4, goal - q))); } v = Math.max(1.25, v - a * dt); }
      q += v * dt; t += dt;
      if (!arrive && q >= P1) { arrive = t; if (prev && prev.want !== want && t - prev.clear < 2) { tr = prev.tr; wrong = tr !== want; } }
      if (!clear && q >= P1 + L + 3) clear = t;
      if (a !== null && q >= goal) { q = goal; p.push([t, q, 0]); break; } if (k % 4 === 0) p.push([t, q, v]);
    }
    n[tr]++; const w = { want, tr, wrong, p, t0, clear, end: p[p.length - 1][0], empty: EMPTY[i] }; W.push(w); prev = { ...w };
  });
  return W;
}
const at = (w, t) => { const p = w.p; if (t >= w.end) return [p[p.length - 1][1], 0]; let a = 0, b = p.length - 1; while (b - a > 1) { const m = (a + b) >> 1; p[m][0] <= t ? (a = m) : (b = m); } const u = Math.max(0, Math.min(1, (t - p[a][0]) / (p[b][0] - p[a][0] || 1))); return [p[a][1] + (p[b][1] - p[a][1]) * u, p[a][2]]; };
const ease = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
export default async function (el, K) {
  const { s, h, txt, c } = K, col = [c.a, c.b, c.d, c.ink], read = K.readout(), box = h('div'); let v0 = 1.4, W = run(v0), t = 0, on = true, upd = () => {};
  const start = () => { W = run(v0); t = 0; on = true; upd(); };
  el.append(K.row(K.slider({ label: 'Pushing speed', min: 0.5, max: 3, step: 0.1, value: v0, fmt: (v) => v.toFixed(1) + ' m/s', on: (v) => { v0 = v; start(); } }), K.button('Start', start, true)), read, box);
  const build = () => {
    const w = el.clientWidth, n = w < 560, X = (q) => 6 + ((q - S0) / (END + 12 - S0)) * (w - 12), sy = n ? 13 : 20, y0 = n ? 120 : 150, HH = (q) => y0 - height(q) * sy, pt = n ? 285 : 330, gap = n ? 34 : 40, H = pt + gap * 1.5 + 62;
    const Y = (q, k) => { const a = k < 2 ? -1 : 1, b = k % 2 ? 1 : -1; return pt + a * gap * ease((q - P1) / 40) + b * gap * 0.5 * ease((q - 140) / 40); };
    const line = (f, a, b) => { let d = ''; for (let q = a; q <= b; q += 5) d += (d ? 'L' : 'M') + X(q).toFixed(1) + ' ' + f(q).toFixed(1); return d; }, rail = K.mix(c.mut, '#ffffff', 0.35);
    const g = s('g'), svg = s('svg', { viewBox: `0 0 ${w} ${H}`, width: '100%', role: 'img', 'aria-label': 'Side view and plan of a marshalling hump' },
      s('path', { d: line(HH, S0, END + 10) + `V${y0 + 22}H${X(S0)}Z`, fill: K.mix(c.line, c.soft, 0.4) }), s('path', { d: line(HH, S0, END + 10), fill: 'none', stroke: c.mut, 'stroke-width': 2 }),
      txt(6, 14, 'From the side (heights exaggerated)', { size: 13, w: 700 }), txt(6, pt - gap * 1.5 - 44, 'From above', { size: 13, w: 700 }),
      txt(X(0), HH(0) - (n ? 26 : 34), 'hump', { a: 'middle', size: 12.5 }),
      [[48, 78, 'brake 1'], [195, 222, 'brake 2']].map(([a, b, l]) => [s('path', { d: `M${X(a)} ${HH(a) + 5}L${X(b)} ${HH(b) + 5}`, stroke: c.a, 'stroke-width': 4 }), txt(X((a + b) / 2), HH((a + b) / 2) + 19, l, { a: 'middle', size: 12.5, c: c.a })]),
      [0, 1, 2, 3].map((k) => [s('path', { d: line((q) => Y(q, k), S0, END + 10), fill: 'none', stroke: rail, 'stroke-width': 2.4 }), txt(w - 6, Y(END, k) - (n ? 13 : 15), ['for Kiel', 'for Bremen', 'for Hanover', 'for Berlin'][k], { a: 'end', size: 12.5, w: 700, c: k === 2 ? K.mix(c.d, c.ink, 0.35) : col[k] })]),
      s('circle', { cx: X(P1), cy: pt, r: 4, fill: c.paper, stroke: c.ink, 'stroke-width': 1.5 }), txt(X(P1) - 2, pt + 20, 'first points', { a: 'middle', size: 12.5, c: c.mut }), g);
    box.replaceChildren(svg);
    const px = X(L) - X(0), bw = px * 0.86, bh = n ? 7 : 11, mk = (fill, e) => [s('rect', { width: bw, height: bh, x: -bw, y: -bh, rx: 1.5, fill: e ? c.paper : fill, stroke: fill, 'stroke-width': 1.6 }), s('rect', { width: bw, height: n ? 7 : 9, x: -bw, y: n ? -3.5 : -4.5, rx: 1.5, fill: e ? c.paper : fill, stroke: fill, 'stroke-width': 1.6 })];
    const nodes = SEQ.map((k, i) => { const m = mk(col[k], EMPTY[i]); g.append(...m); return m; }), eng = mk(c.mut, 0); g.append(...eng);
    const put = (m, q, k) => { const a = (Math.atan2(HH(q) - HH(q - L), px) * 180) / Math.PI, b = (Math.atan2(Y(q, k) - Y(q - L, k), px) * 180) / Math.PI, vis = q - L > S0; m[0].setAttribute('transform', `translate(${X(q)} ${HH(q) - 2}) rotate(${a})`); m[1].setAttribute('transform', `translate(${X(q)} ${Y(q, k)}) rotate(${b})`); m.forEach((e) => e.setAttribute('opacity', vis ? 1 : 0)); };
    upd = () => { let done = 0, bad = 0, last = 0; W.forEach((o, i) => { const q = t < o.t0 ? -(o.t0 - t) * v0 : at(o, t)[0]; put(nodes[i], q, o.tr); if (t >= o.end) { done++; if (o.wrong) bad++; } last = Math.max(last, o.end); }); const te = (SEQ.length * L) / v0; put(eng, Math.min(-4, (t - te) * v0), 0); if (t > last + 3) on = false;
      const tot = W.filter((o) => o.wrong).length; read.set([['Between two wagons', (L / v0).toFixed(1) + ' s'], ['In place', `${done} of 14`], ['In the wrong track', String(bad)], ['A 437.5 m train takes', (437.5 / v0 / 60).toFixed(1) + ' min'], ['Verdict', tot ? 'too fast for the points' : v0 < 0.8 ? 'safe, but slow' : 'works']]); };
    upd();
  };
  K.fit(el, build); const still = matchMedia('(prefers-reduced-motion: reduce)').matches; if (still) { t = 75; upd(); }
  let hold = 0; K.loop(box, (_, dt) => { if (on) { t += dt * 6; upd(); hold = 0; } else if ((hold += dt) > 5) start(); });
}
