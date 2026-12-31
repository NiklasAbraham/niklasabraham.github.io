// Ring road with the Intelligent Driver Model (Treiber, Hennecke, Helbing 2000). One lane, 1 km, equal cars.
export default async function (el, K) {
  const { c } = K, L = 1000, V0 = 100 / 3.6, T = 1.1, A = 0.8, B = 1.8, S0 = 2, LEN = 4.7; let N = 45, cars = [], hist = [], clock = 0, push = 0, acc = 0, flow = [];
  const reset = () => { cars = Array.from({ length: N }, (_, i) => ({ x: (i * L) / N, v: 0, lap: 0 })); const gap = L / N - LEN; let lo = 0, hi = V0; for (let k = 0; k < 40; k++) { const v = (lo + hi) / 2, s = (S0 + v * T) / Math.sqrt(1 - (v / V0) ** 4); if (s < gap) lo = v; else hi = v; } cars.forEach((q) => { q.v = lo; }); hist = []; flow = []; clock = 0; push = 0; };
  const step = (dt) => { const ac = cars.map((q, i) => { const f = cars[(i + 1) % N]; let s = f.x - q.x; if (s <= 0) s += L; s = Math.max(0.5, s - LEN); const ss = S0 + Math.max(0, q.v * T + (q.v * (q.v - f.v)) / (2 * Math.sqrt(A * B))); return A * (1 - (q.v / V0) ** 4 - (ss / s) ** 2); }); if (push > 0) { ac[0] = -4; push -= dt; } cars.forEach((q, i) => { q.v = Math.max(0, q.v + Math.max(-8, ac[i]) * dt); const x = q.x + q.v * dt; q.x = x % L; }); clock += dt; };
  const cv = K.h('canvas', { style: { width: '100%', display: 'block' }, role: 'img', 'aria-label': 'Cars on a ring road and their paths through time' }), out = K.readout(); let W = 0, H = 0;
  const sl = K.slider({ label: 'Cars on the 1 km ring', min: 8, max: 70, step: 1, value: N, fmt: (v) => v + ' cars', on: (v) => { N = Math.round(+v); reset(); draw(); } });
  const bt = K.button('One car brakes', () => { push = 2; }, true), b2 = K.button('Start again', () => { reset(); draw(); });
  el.append(K.row(sl, bt, b2), cv, out);
  const colr = (v) => { const u = Math.min(1, v / 22); return u < 0.5 ? K.mix(c.a, c.d, u * 2) : K.mix(c.d, c.b, u * 2 - 1); };
  const draw = () => {
    if (!W) return; const g = cv.getContext('2d'), d = devicePixelRatio || 1, n = W < 560; g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, W, H);
    const R = n ? 118 : 128, cx = n ? W / 2 : 160, cy = n ? 135 : H / 2, x0 = n ? 8 : 340, x1 = W - 8, y0 = n ? 320 : 40, y1 = H - 30;
    g.lineWidth = 20; g.strokeStyle = '#dcd6d6'; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke(); g.setLineDash([]);
    cars.forEach((q, i) => { const a = (q.x / L) * 2 * Math.PI - Math.PI / 2; g.save(); g.translate(cx + R * Math.cos(a), cy + R * Math.sin(a)); g.rotate(a + Math.PI / 2); g.fillStyle = colr(q.v); g.beginPath(); g.roundRect(-5, -4, 10, 8, 2.5); g.fill(); if (!i) { g.strokeStyle = c.ink; g.lineWidth = 2; g.stroke(); } g.restore(); });
    const vm = cars.reduce((t, q) => t + q.v, 0) / N, F = "Inter,system-ui,sans-serif"; g.textAlign = 'center'; g.fillStyle = c.ink; g.font = `600 26px ${F}`; g.fillText(Math.round(vm * 3.6) + ' km/h', cx, cy + 4); g.font = `13px ${F}`; g.fillStyle = c.mut; g.fillText('average speed', cx, cy + 25);
    g.textAlign = 'left'; g.font = `600 13px ${F}`; g.fillStyle = c.ink; g.fillText('Each row is one second, newest at the bottom', x0, y0 - 14);
    const rows = Math.floor((y1 - y0) / 3); hist.slice(-rows).forEach((r, k) => r.forEach(([x, v]) => { g.fillStyle = colr(v); g.fillRect(x0 + (x / L) * (x1 - x0), y0 + k * 3, 3, 3); }));
    g.font = `13px ${F}`; g.fillStyle = c.mut; g.fillText('place on the ring, driving direction →', x0, H - 9);
    const stand = cars.filter((q) => q.v < 1.5).length; out.set([['Density', N + ' cars per km'], ['Passing a point', K.fmt(Math.round((N * vm * 3.6) / 10) * 10) + ' cars an hour'], ['Standing', stand + ' cars'], ['State', stand ? 'jam, moving backwards' : Math.min(...cars.map((q) => q.v)) < vm * 0.75 ? 'a wave' : 'even flow']]);
  };
  reset(); K.fit(cv.parentElement, () => { W = cv.clientWidth; H = W < 560 ? 600 : 360; const d = devicePixelRatio || 1; cv.width = W * d; cv.height = H * d; cv.style.height = H + 'px'; draw(); });
  let first = false; const run = (dt) => { acc += dt; while (acc > 0.05) { step(0.05); acc -= 0.05; if (Math.round(clock * 20) % 20 === 0) hist.push(cars.map((q) => [q.x, q.v])); if (!first && clock > 5) { first = true; push = 2; } } if (hist.length > 260) hist.splice(0, 60); };
  if (K.still()) { for (let i = 0; i < 90; i++) run(1); draw(); } else K.loop(cv, (t, dt) => { run(dt * 4); draw(); });
}
