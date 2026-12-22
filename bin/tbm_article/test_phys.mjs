// Checks the model against published worked examples. node bin/tbm_article/test_phys.mjs
import { face, disc, trough } from '../../assets/js/tbm-phys-core.js';
const near = (n, a, b, tol) => { const ok = Math.abs(a - b) <= tol * Math.abs(b); console.log(ok ? 'ok  ' : 'FAIL', n, a.toFixed(2), 'expected', b); if (!ok) process.exitCode = 1; };
// DAUB (Oct 2016) example 8.1.1: D 10 m, cover 15 m, water 2 m below ground, sand 30 deg
const f = face({});
near('DAUB sliding angle', f.theta, 66.56, 0.005); near('DAUB E_re kN', f.E, 4122.32, 0.005); near('DAUB crown min kPa', f.min, 190.8, 0.005); near('DAUB crown max kPa', f.max, 229.5, 0.005);
near('DAUB lower operating', f.lo, 201, 0.01); near('DAUB upper operating', f.hi, 219, 0.01);
// Zhou et al. 2023, Qingdao metro: 46 cutters, 18 in, 6.98 m, 6.5 mm/rev, UCS 62.5, BTS 7.17: measured 7005 kN effective thrust, 1598 kNm; their own prediction 7575 and 1726
const d = disc({ d: 457.22, T: 22, S: 80, p: 6.5, ucs: 62.53, bts: 7.17 });
console.log('Qingdao, simplified layout: thrust', (46 * d.Fn).toFixed(0), 'kN (measured 7005); torque', (46 * d.Fr * 0.59 * 3.49).toFixed(0), 'kNm (measured 1598)');
const s = trough({ D: 7.1, z0: 34.5, VL: 0.8 }); let V = 0; for (let x = -200; x < 200; x += 0.1) V += s.s(x) / 1000 * 0.1; near('trough volume', V, s.V, 0.001);
