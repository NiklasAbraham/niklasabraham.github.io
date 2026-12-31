// Satellites at work by operator. Numbers: McDowell 28 Dec 2026 (large networks), CelesTrak groups 31 Dec 2026 (others).
export default function (el, K) {
  const { c } = K, low = c.a, mid = c.d, geo = c.b;
  el.append(K.key([['low orbit', low], ['medium orbit', mid], ['geostationary', geo]]));
  K.chart.bars(el, { unit: 'Satellites, end of December 2026', fmt: (v) => K.fmt(v), rows: [
    { name: 'Starlink (SpaceX, USA)', value: 9800, c: low }, { name: 'OneWeb (Eutelsat, France)', value: 637, c: low }, { name: 'Amazon Leo (USA)', value: 385, c: low }, { name: 'Guowang (China)', value: 251, c: low }, { name: 'Qianfan (China)', value: 224, c: low }, { name: 'Iridium (USA)', value: 67, c: low }, { name: 'Globalstar (USA)', value: 25, c: low },
    { name: 'GPS, Galileo, GLONASS, BeiDou', value: 130, c: mid }, { name: 'Geostationary, all operators', value: 530, c: geo }] });
}
