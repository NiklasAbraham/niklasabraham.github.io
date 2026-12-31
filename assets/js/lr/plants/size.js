import { KC } from './pal70.js';
export default async function (el, K) {
  const D = await K.json('70_kinds.json'), C = KC(K);
  const N = [['Nuclear', 'Nuclear', 'nuclear'], ['Coal', 'Coal', 'coal'], ['Gas', 'Gas', 'gas'], ['Hydro', 'Hydro', 'hydro'], ['Oil', 'Oil', 'other'], ['Geothermal', 'Geothermal', 'geo'], ['Wind', 'Wind farms', 'wind'], ['Biomass', 'Biomass', 'bio'], ['Solar', 'Solar farms', 'solar'], ['Waste', 'Waste', 'bio']];
  const M = { mean: [2, 'Mean capacity of one plant, in megawatts'], count: [0, 'Number of plants in the database'], sum: [1, 'Total capacity, in gigawatts'] };
  const rows = (m) => N.map(([k, n, c]) => ({ name: n, value: D[k][M[m][0]], c: C[c] })).sort((a, b) => b.value - a.value), o = (m) => ({ unit: M[m][1], rows: rows(m), max: Math.max(...rows(m).map((r) => r.value)), fmt: (v) => (v < 100 && m !== 'count' ? v.toFixed(0) : Math.round(v).toLocaleString('en-GB')) });
  const box = K.h('div', {}), go = (m) => { box.replaceChildren(); K.chart.bars(box, o(m)); };
  el.append(K.row(K.seg([['mean', 'Mean size'], ['count', 'Number'], ['sum', 'Total capacity']], go, { label: 'What to show' })), box); go('mean');
}
