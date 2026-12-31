// Tests of the flowline model in assets/js/ski-glacier.js: node test_glacier.mjs          tables for the figure (steady length by snow line, state of 1850): node test_glacier.mjs write
import { readFileSync, writeFileSync } from 'node:fs';
const A = new URL('../../assets/', import.meta.url), src = readFileSync(new URL('js/ski-glacier.js', A), 'utf8'), core = src.slice(src.indexOf('/* core'), src.indexOf('/* end core'));
const { flow, balance, RHOG, YEAR } = new Function(core + ';return { flow, balance, RHOG, YEAR };')(), F = new URL('ski-article/glacier.json', A), J = JSON.parse(readFileSync(F, 'utf8')); let bad = 0;
const ok = (name, got, want, tol) => { const e = Math.abs(got - want) <= tol; if (!e) bad++; console.log(`${e ? 'ok  ' : 'FAIL'} ${name}: ${(+got).toPrecision(5)} (expected ${(+want).toPrecision(5)} ± ${(+tol).toPrecision(2)})`); };
const mean = (a, b) => { const q = J.temp.filter((v) => v[0] >= a && v[0] <= b); return q.reduce((s, v) => s + v[1], 0) / q.length; }, ref = mean(1961, 1990);
// 1 Vialov: flat bed, even snowfall, ice lost at a fixed edge. H^(8/3) = 2 (a/G)^(1/3) (L^(4/3) - x^(4/3))
{ const dx = 5000, n = 101, fd = 1e-24, a = 0.3, L = (n - 1) * dx, m = flow({ dx, bed: Array(n).fill(0), w: Array(n).fill(1000), fd, fs: 0, step: 1 }); m.run(60000, (z, i) => (i === n - 1 ? -1e4 : i ? a : a / 1)); const G = fd * YEAR * RHOG ** 3, h = (x) => (2 * (a / G) ** (1 / 3) * (L ** (4 / 3) - x ** (4 / 3))) ** (3 / 8);
  ok('Vialov profile, middle of the ice sheet (m)', m.H[0], h(0), h(0) * 0.02); ok('Vialov profile, half way (m)', m.H[50], h(250000), h(250000) * 0.02); }
// 2 mass: without gain or loss the volume stays, whatever the ice does
{ const g = J.aletsch, m = flow({ dx: g.dx, bed: g.bed, w: g.w, fd: 3e-25, fs: 2.9e-20, H0: g.h, step: 0.1 }), v = m.volume(); m.run(300, () => 0); ok('volume after 300 years without gain or loss (km3)', m.volume(), v, v * 0.005); }
// 3 length on an even slope: the snow line must lie so that gain and loss cancel, L = 2 (Hm + b0 - E) / s for a linear balance (Oerlemans)
{ const dx = 100, n = 300, s = 0.1, m = flow({ dx, bed: Array.from({ length: n }, (_, i) => 3500 - s * i * dx), w: Array(n).fill(1000), fd: 3e-25, fs: 2e-20, step: 0.1 }); m.run(2500, (z) => 0.007 * (z - 2900)); const k = Math.round(m.length() / dx); let H = 0; for (let i = 0; i < k; i++) H += m.H[i] / k; ok('length on an even slope of 10 % (m)', m.length(), (2 * (H + 3500 - 2900)) / s, 350); }
// 4 step size: a quarter of the time step gives the same glacier
{ const g = J.aletsch, f = J.fit.aletsch, L = [0.1, 0.025].map((step) => { const m = flow({ dx: g.dx, bed: g.bed, w: g.w, fd: f.fd * 1e-24, fs: f.fs * 1e-20, H0: g.h, step }); m.run(200, balance(2850, f.grad * 1e-3, f.grad * 0.55e-3)); return m.volume(); }); ok('volume with a quarter of the time step (km3)', L[1], L[0], L[0] * 0.005); }
// 5 against measurement, 6 time to adjust
for (const key of ['aletsch', 'rhone']) {
  const g = J[key], f = J.fit[key], mk = (H0) => flow({ dx: g.dx, bed: g.bed, w: g.w, fd: f.fd * 1e-24, fs: f.fs * 1e-20, H0, step: 0.1 }), b = (e) => balance(e, f.grad * 1e-3, f.grad * 0.55e-3), E = (t) => f.ela + f.per * (t - ref), m = mk(g.h); m.run(700, b(f.pre)); const H50 = Array.from(m.H, (v) => Math.round(v)), L50 = m.length();
  for (const [y, t] of J.temp) if (y > 1850) { m.run(1, b(E(t))); if (y === 2019) { let e = 0, k = 0; g.h.forEach((h, i) => { if (h > 30) { e += (m.H[i] - h) ** 2; k++; } }); ok(`${g.name}: root mean square error of the thickness 2019 (m)`, Math.sqrt(e / k), 0, 70); } if (y === 2023) ok(`${g.name}: length 2023 (m)`, m.length(), g.end, 400); }
  const obs = J.length[key === 'aletsch' ? 'Grosser Aletschgletscher' : 'Rhonegletscher'], back = obs.at(-1)[1] - obs[0][1]; ok(`${g.name}: retreat ${obs[0][0]} to 2025 (m)`, m.length() - L50, back, 900); ok(`${g.name}: length 1850 (m)`, L50, g.end50, 700);
  const q = mk(m.H), e0 = E(ref); q.run(1200, b(e0)); const v0 = q.volume(), S = []; for (let i = 0; i < 1200; i += 2) { S.push(q.volume()); q.run(2, b(e0 - 20)); } const v1 = q.volume(), tau = 2 * S.findIndex((v) => v > v0 + (v1 - v0) * 0.632); let hm = Math.max(...q.H), i = Math.round(q.length() / g.dx) - 1; console.log(`     ${g.name}: time to adjust to a snow line 20 m lower, in the model ${tau} years; H / |b at the end| = ${(hm / Math.abs(b(e0 - 20)(g.bed[i]))).toFixed(0)} years`);
  if (process.argv[2] === 'write') { const T = [], big = mk(H50); for (let e = f.pre - 180; e <= f.ela + 520; e += 20) { const q = b(e); big.run(e < f.pre - 170 ? 1500 : 600, (z, i) => (i === g.bed.length - 1 ? -1e5 : q(z))); T.push([Math.round(e), Math.round(big.length()), +big.volume().toFixed(2)]); } J[key].H50 = H50; J[key].settle = T; console.log(T.map((t) => t.join(':')).join(' ')); }
}
if (process.argv[2] === 'write') { writeFileSync(F, JSON.stringify(J)); console.log('written', readFileSync(F).length); }
console.log(bad ? `${bad} failed` : 'all passed'); process.exit(bad ? 1 : 0);
