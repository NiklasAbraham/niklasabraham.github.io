import * as P from '../../assets/js/ski-phys-core.js';
const r = (o) => JSON.stringify(o, (k, v) => typeof v === 'number' ? +v.toPrecision(4) : v);
for (const [T, h] of [[0, 50], [-2, 30], [-4, 80], [-10, 60], [2, 20]]) console.log('wet bulb', T, h, P.wetBulb(T, h).toFixed(2));
for (const d of [100, 200, 300, 400, 600, 800]) console.log('droplet', d, r(P.droplet({ d })));
console.log('droplet warm', r(P.droplet({ d: 300, T: -2, rh: 90 })));
console.log('lift', r(P.lift({}))); console.log('carve', r(P.carve({}))); console.log('sidecut', P.sidecut(120, 70, 100, 1450).toFixed(1));
console.log('EI', r(P.bendEI([[1.3, 70, 0.8], [0.6, 70, 70], [0.6, 70, 25], [8, 70, 10], [0.6, 70, 25], [0.6, 70, 70]])));
