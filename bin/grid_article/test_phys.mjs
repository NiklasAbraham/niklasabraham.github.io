import * as P from '../../assets/js/grid-phys-core.js';
const r = (o) => { const x = P.swing(o); return `nadir ${x.nadir.toFixed(3)} peak ${x.peak.toFixed(3)} end ${x.end.toFixed(3)} rocof ${x.rocof.toFixed(3)} shed ${(100 * x.shedShare).toFixed(0)}% steps ${x.hits} dead ${x.dead}`; };
console.log('CE low load 3 GW ', r({ load: 150, loss: 3 }));
for (const l of [3, 6, 10, 15, 20, 30, 60, 120]) console.log('CE 300 GW, loss', l, r({ load: 300, loss: l }));
console.log('DE alone 60 GW, 3 GW', r({ load: 60, loss: 3, fcr: 0.6, H: 4 }));
console.log('DE alone 60 GW, 15 GW', r({ load: 60, loss: 15, fcr: 0.6, H: 4 }));
console.log('Ireland 5 GW, .5', r({ load: 5, loss: .5, fcr: .15, H: 4 }));
console.log('over: 300 GW +15', r({ load: 300, loss: -15 }), '| island 60 +10', r({ load: 60, loss: -10, fcr: .6, H: 4 }));
for (const [L, p] of [[100, 0], [400, 0], [400, 1], [400, 2], [800, 0], [300, .3]]) { const v = P.profile(L, p); console.log('line', L, p, v && v.at(-1)[1].toFixed(3)); }
console.log('Q 100 km 380 kV idle, 600, 1500 MW', P.lineQ(380, 100, 0), P.lineQ(380, 100, 577), P.lineQ(380, 100, 1500));
for (const [G, d] of [[200, 5], [200, 10], [200, 20], [200, 40], [1000, 50]]) { const x = P.pickup(G, d); console.log('pickup', G, d, x.nadir.toFixed(2), x.end.toFixed(2)); }
const n = [{ p: 100 }, { p: 0 }, { p: -100 }], l = [{ a: 0, b: 1, x: 1, on: 1 }, { a: 1, b: 2, x: 1, on: 1 }, { a: 0, b: 2, x: 1, on: 1 }];
console.log('triangle flow (expect 33,33,67)', P.dcflow(n, l).flow.map((x) => x.toFixed(1)));
