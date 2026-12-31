// Loss from distance alone (inverse square), against a mast 2 km away.
export default function (el, K) {
  const { c } = K, L = [['Mast, 2 km', 2, c.d], ['Starlink Direct to Cell, 360 km', 360, c.a], ['Iridium, 780 km', 780, c.a], ['Globalstar, 1,414 km', 1414, c.a], ['Geostationary, 35,786 km', 35786, c.b]];
  const say = (v) => { const x = 10 ** v; return x < 2 ? '1 (the yardstick)' : x > 1e6 ? Math.round(x / 1e6) + ' million times' : K.fmt(+x.toPrecision(2), 0) + ' times'; };
  K.chart.bars(el, { unit: 'Times weaker than from a mast 2 km away; the bar grows by the same step for every factor of ten', fmt: say, rows: L.map(([name, d, col]) => ({ name, value: Math.max(0.12, 2 * Math.log10(d / 2)), c: col })) });
}
