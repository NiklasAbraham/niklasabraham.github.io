const Y = [2019, 2020, 2021, 2022, 2023, 2024, 2025], P = (a) => a.map((v, i) => [Y[i], v]), pc = (v) => v + ' %';
export function share(el, K) { K.chart.line(el, { unit: 'Share of tonne-kilometres, per cent', y: [0, 80], h: 320, yfmt: pc, xfmt: String, series: [{ name: 'Everybody else', points: P([50, 51, 54, 55, 57, 60, 68]), c: K.c.b }, { name: 'State-owned (DB)', points: P([50, 49, 46, 45, 43, 40, 32]), c: K.c.a }] }); }
export function punctual(el, K) { K.chart.line(el, { unit: 'On time, per cent', y: [40, 100], h: 330, yfmt: pc, xfmt: String, series: [{ name: 'Regional', points: P([90, 92, 90, 86, 85, 84, 82]), c: K.c.b }, { name: 'Long distance', points: P([73, 79, 72, 62, 61, 59, 57]), c: K.c.a }, { name: 'Freight', points: P([63, 66, 61, 57, 58, 55, 51]), c: K.c.d }] }); }
export function volume(el, K) { K.chart.line(el, { unit: 'Billion tonne-km (freight) and passenger-km (the others)', y: [0, 160], h: 330, xfmt: String, series: [{ name: 'Freight', points: P([138, 131, 149, 150, 137, 134, 130]), c: K.c.d }, { name: 'Regional', points: P([58, 35, 33, 53, 59, 65, 66]), c: K.c.b }, { name: 'Long distance', points: P([45, 24, 26, 43, 48, 47, 49]), c: K.c.a }] }); }
export function causes(el, K) {
  const R = [['Operation (mostly: not ready to leave)', 88.4, 86.8], ['Following trains (another train in the way)', 80.9, 66.5], ['Track, points, signals, wires', 14.2, 8.7], ['Outside events, weather', 11.7, 11.3], ['Building sites', 10.4, 9.7], ['Staff', 5.6, 5.5], ['Broken trains', 4.1, 3.9], ['Timetable planning', 0.6, 0.7]];
  let y = '25'; const rows = () => R.map((r) => ({ name: r[0], value: y === '25' ? r[1] : r[2], c: r[0][0] === 'F' || r[0][0] === 'O' && r[0][1] === 'p' ? K.c.a : K.mix(K.c.a, '#ffffff', 0.45) }));
  const box = K.h('div', {}); el.append(K.row(K.seg([['25', '2025'], ['24', '2024']], (v) => { y = v; ch && ch.update({ rows: rows() }); }, { label: 'Year' })), box);
  const ch = K.chart.bars(box, { unit: 'Minutes of delay per 1,000 train-kilometres', max: 92, rows: rows() });
}
export function age(el, K) {
  const R = [['ICE 1', 58, 35], ['ICE 2', 26, 30], ['ICE T', 59, 25], ['ICE 3 (403)', 49, 24], ['ICE 3 (407)', 17, 13], ['ICE 4', 137, 7.5], ['ICE 3neo', 44, 2.5], ['ICE L', 9, 1]];
  K.chart.bars(el, { unit: 'Average age in years; number of trains in brackets', max: 40, rows: R.map((r) => ({ name: `${r[0]} (${r[1]})`, value: r[2], c: r[2] < 10 ? K.c.b : K.c.a })) });
}
