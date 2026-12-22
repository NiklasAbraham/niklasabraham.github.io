// Checks the model against published worked examples. node bin/tbm_article/test_phys.mjs
import { face, disc, trough, head, energy, softTorque, rolling, rpmMax, crackReach } from '../../assets/js/tbm-phys-core.js';
const near = (n, a, b, tol) => { const ok = Math.abs(a - b) <= tol * Math.abs(b); console.log(ok ? 'ok  ' : 'FAIL', n, a.toFixed(2), 'expected', b); if (!ok) process.exitCode = 1; };
// DAUB (Oct 2016) example 8.1.1: D 10 m, cover 15 m, water 2 m below ground, sand 30 deg
const f = face({});
near('DAUB sliding angle', f.theta, 66.56, 0.005); near('DAUB E_re kN', f.E, 4122.32, 0.005); near('DAUB crown min kPa', f.min, 190.8, 0.005); near('DAUB crown max kPa', f.max, 229.5, 0.005);
near('DAUB lower operating', f.lo, 201, 0.01); near('DAUB upper operating', f.hi, 219, 0.01);
// Zhou et al. 2023, Qingdao metro: 46 cutters, 18 in, 6.98 m, 6.5 mm/rev, UCS 62.5, BTS 7.17: measured 7005 kN effective thrust, 1598 kNm; their own prediction 7575 and 1726
const q = head({ D: 6.98, d: 457.22, T: 22, p: 6.5, ucs: 62.53, bts: 7.17 });
near('Qingdao thrust kN, my layout (measured)', q.thrust, 7004.7, 0.25); near('Qingdao torque kNm, my layout (measured)', q.torque, 1598, 0.25);
near('Qingdao specific energy MJ/m3 from measured thrust and torque', energy({ F: 7004.7, M: 1598, p: 6.5, A: Math.PI * 6.98 ** 2 / 4 }).se, 40.55, 0.001);
// Liu et al. 2024, table 4 row 1: Robbins 8.5 m, 20 in discs, UCS 95 (tensile strength not given, 1/12 assumed), 7.01 mm/rev: torque 2600 kNm; thrust 17915 kN is gross and the model gives half
const li = head({ D: 8.5, d: 508, p: 7.01, ucs: 95, bts: 95 / 12, rpm: 5.92 }); near('Liu torque kNm', li.torque, 2600, 0.15); console.log('     Liu thrust', li.thrust.toFixed(0), 'against 17915 gross');
// The sums are the sums of the cutters, and work = power x time
const g = head({ D: 9.4, p: 5, ucs: 160, bts: 10, rpm: rpmMax(165, 9.4) }); near('running sum of torque', g.c[g.N - 1].M, g.c.reduce((a, c) => a + c.Fr * c.r, 0), 1e-9); near('power = specific energy x volume rate', g.kW, g.seTurn * 1000 * g.A * g.mh / 3600, 1e-6); near('rim speed = limit', g.rim, 2.75, 1e-6);
near('rolling ratio ~ sqrt(p/d)', rolling(5, 432), Math.sqrt(5 / 432), 0.01); near('crack reach mm', crackReach(disc({ p: 5, ucs: 160, bts: 10 }).P, 10, 9.5), 46.7, 0.01);
// Farrokh et al. 2025, fig. 2 (Mashhad, EPB 9.4 m), kNm
const m = softTorque({}); near('Mashhad peeling', m.peel, 138, 0.01); near('Mashhad tips', m.tips, 2306, 0.03); near('Mashhad front', m.front, 2827.3, 0.002); near('Mashhad back', m.back, 1414, 0.002); near('Mashhad rim', m.rim, 1925.5, 0.002); near('Mashhad openings', m.openings, 1393, 0.002);
const s = trough({ D: 7.1, z0: 34.5, VL: 0.8 }); let V = 0; for (let x = -200; x < 200; x += 0.1) V += s.s(x) / 1000 * 0.1; near('trough volume', V, s.V, 0.001);
