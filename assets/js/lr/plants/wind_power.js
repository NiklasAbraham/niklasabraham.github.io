// Wind speed -> rotor speed, pitch, power. P = 1/2 rho A v^3 cp, capped at rated power.
const T = { land: { n: 'Land, average of 2025', R: 75.5, P: 5.46, hub: 146, lam: 8.1, v0: 3, v1: 25 }, sea: { n: 'Sea, 15 MW', R: 120, P: 15, hub: 150, lam: 9, v0: 3, v1: 25 } };
const RHO = 1.225, CP = 0.44;
const heier = (l, b) => { const q = 1 / (l + 0.08 * b) - 0.035 / (b ** 3 + 1); return Math.max(0, 0.5176 * (116 * q - 0.4 * b - 5) * Math.exp(-21 * q) + 0.0068 * l); };
const wind = (m, v) => (0.5 * RHO * Math.PI * m.R ** 2 * v ** 3) / 1e6;
export const state = (m, v) => {
  if (v < m.v0) return { P: 0, rpm: 0, pitch: 90, z: 'Too little wind: the turbine idles' }; if (v > m.v1) return { P: 0, rpm: 0, pitch: 90, z: 'Storm: blades edge-on, shut down' };
  const vr = (m.P / wind(m, 1) / CP) ** (1 / 3), full = v >= vr, tip = m.lam * Math.min(v, vr), rpm = ((tip / m.R) * 60) / (2 * Math.PI); let pitch = 0;
  if (full) { const need = (m.P / wind(m, v) / CP) * heier(8.1, 0), l = ((tip / v) * 8.1) / m.lam; while (pitch < 40 && heier(l, pitch) > need) pitch += 0.1; }
  return { P: full ? m.P : wind(m, v) * CP, rpm, pitch, tip, z: full ? 'Full load: the blades turn away and hold the power' : 'Part load: the blades take all they can', vr };
};
export default async function (el, K) {
  const { c, s, h, txt, mix, fmt } = K; let m = T.land, v = 8, ang = 0, draw2;
  const sl = K.slider({ label: 'Wind at hub height', min: 0, max: 30, step: 0.1, value: v, fmt: (x) => `${fmt(+x, 1)} m/s`, on: (x) => { v = x; upd(); } });
  const sg = K.seg([['land', T.land.n], ['sea', T.sea.n]], (k) => { m = T[k]; draw2(); });
  const stage = h('div', {}), ro = K.readout(); el.append(K.row(sg), stage, K.row(sl), ro); let rot, blades, dot, dl, sx, sy;
  const bl = (R, w) => `M${-w * 0.4} 0C${-w} ${-R * 0.25} ${-w * 0.55} ${-R * 0.6} 0 ${-R}C${w * 0.35} ${-R * 0.6} ${w * 0.45} ${-R * 0.3} ${w * 0.4} 0Z`;
  K.fit(stage, (W) => { draw2 = () => {
    const n = W < 600, LW = n ? W : 250, CW = n ? W : W - LW - 10, CH = 320, H1 = n ? 215 : CH, k = (H1 - 22) / 285, gx = LW / 2, gy = H1 - 12, hy = gy - m.hub * k, R = m.R * k;
    rot = s('g', {}); blades = [0, 1, 2].map((i) => { const b = s('path', { d: bl(R, R * 0.085), fill: c.a }); rot.append(s('g', { transform: `rotate(${i * 120})` }, b)); return b; });
    const a = s('svg', { viewBox: `0 0 ${LW} ${H1}`, width: n ? '100%' : LW }, s('circle', { cx: gx, cy: hy, r: R, fill: mix(c.b, c.paper, 0.92), stroke: c.b, 'stroke-dasharray': '3 4' }), s('path', { d: `M${gx - 2.5} ${hy}L${gx - 4.5} ${gy}h9L${gx + 2.5} ${hy}Z`, fill: '#cfd6d9' }), s('path', { d: `M8 ${gy}H${LW - 8}`, stroke: c.mut }), s('g', { transform: `translate(${gx} ${hy})` }, rot, s('circle', { r: 4, fill: c.paper, stroke: c.ink })));
    const L = 38, R2 = CW - 12, B = CH - 40, Tp = 26, ym = m.P * 1.35; sx = (x) => L + (x / 30) * (R2 - L); sy = (y) => B - (y / ym) * (B - Tp);
    const g = s('svg', { viewBox: `0 0 ${CW} ${CH}`, width: n ? '100%' : CW }); K.nice(0, ym, 5).forEach((q) => g.append(s('line', { x1: L, x2: R2, y1: sy(q), y2: sy(q), stroke: c.line }), txt(L - 6, sy(q), fmt(q), { a: 'end', size: 12, c: c.mut })));
    [0, 5, 10, 15, 20, 25, 30].forEach((q) => g.append(txt(sx(q), B + 14, String(q), { a: 'middle', size: 12, c: c.mut }))); g.append(txt((L + R2) / 2, CH - 9, 'Wind speed at hub height, m/s', { a: 'middle', size: 12.5, c: c.mut }), txt(4, 10, 'Power, MW', { size: 12.5, w: 600 }));
    const pw = [], pe = []; for (let x = 0; x <= 30.01; x += 0.1) { const y = wind(m, x); if (y < ym) pw.push([x, y]); pe.push([x, state(m, x).P]); } const path = (q) => 'M' + q.map((z) => sx(z[0]).toFixed(1) + ' ' + sy(z[1]).toFixed(1)).join('L');
    g.append(s('path', { d: path(pe) + `L${sx(30)} ${B}L${sx(0)} ${B}Z`, fill: mix(c.a, c.paper, 0.88) }), s('path', { d: path(pw), fill: 'none', stroke: c.b, 'stroke-width': 2, 'stroke-dasharray': '6 4' }), s('path', { d: path(pe), fill: 'none', stroke: c.a, 'stroke-width': 2.6 }));
    const e = pw[pw.length - 1]; g.append(txt(sx(e[0]) + 6, sy(e[1]) + 8, 'in the wind', { size: 12.5, w: 600, c: mix(c.b, c.ink, 0.2) }), txt(sx(18), sy(m.P) - 12, `rated power ${fmt(m.P)} MW`, { a: 'middle', size: 12.5, w: 600, c: mix(c.a, c.ink, 0.2), halo: true }), txt(sx(3), sy(ym * 0.13), 'cut-in', { a: 'middle', size: 12, c: c.mut, halo: true }), txt(sx(25) + 4, sy(m.P * 0.55), n ? 'off' : 'cut-out', { size: 12, c: c.mut }));
    dl = s('line', { y1: Tp, y2: B, stroke: c.ink, 'stroke-width': 1 }); dot = s('circle', { r: 6, fill: c.a, stroke: c.paper, 'stroke-width': 2 }); g.append(dl, dot);
    stage.replaceChildren(h('div', { style: { display: n ? 'block' : 'flex', gap: '10px' } }, a, g)); upd();
  }; draw2(); });
  function upd() { const q = state(m, v); if (!dot) return; dl.setAttribute('x1', sx(v)); dl.setAttribute('x2', sx(v)); dot.setAttribute('cx', sx(v)); dot.setAttribute('cy', sy(q.P)); blades.forEach((b) => b.setAttribute('transform', `scale(${Math.max(0.22, Math.cos((q.pitch * Math.PI) / 180))} 1)`));
    ro.set([['State', q.z], ['Power', `${fmt(q.P, 2)} MW`], ['In the wind', `${fmt(wind(m, v), 1)} MW`], ['Share taken', wind(m, v) > 0.01 ? `${fmt((100 * q.P) / wind(m, v), 0)} %` : '0 %'], ['Rotor', `${fmt(q.rpm, 1)} turns/min`], ['Blade tip', `${fmt((q.tip || 0) * 3.6, 0)} km/h`], ['Pitch', `${fmt(q.pitch, 0)}°`]]); }
  let spin = 0; K.loop(stage, (t, dt) => { const q = state(m, v); spin += (q.rpm - spin) * Math.min(1, dt * 2); ang += spin * 6 * dt; rot && rot.setAttribute('transform', `rotate(${ang})`);
  });
}
