import { C0, hz, metres, path } from './wave_util.js';
// silhouettes, height 1, foot at 0,0
const OBJ = [
  ['Mountain, 1,500 m', 1500, 1.8, 'M-.9 0L-.45-.62L-.32-.55L0-1L.2-.62L.34-.7L.9 0Z'],
  ['Eiffel Tower, 330 m', 330, 0.42, 'M-.2 0C-.1-.2-.05-.45-.02-1L.02-1C.05-.45.1-.2.2 0L.11 0A.11.12 0 0 0-.11 0Z'],
  ['Church, 60 m', 60, 0.62, 'M-.13 0L-.13-.55L0-1L.13-.55L.13-.33L.42-.33L.5-.18L.5 0Z'],
  ['House, 9 m', 9, 1.3, 'M-.55 0L-.55-.55L-.65-.52L0-1L.65-.52L.55-.55L.55 0L.12 0L.12-.32L-.12-.32L-.12 0Z'],
  ['Person, 1.75 m', 1.75, 0.34, 'M0-1A.075.075 0 0 1 0-.85A.075.075 0 0 1 0-1ZM-.1-.83L.1-.83Q.15-.83.15-.77L.15-.45L.1-.45L.09 0L.015 0L0-.42L-.015 0L-.09 0L-.1-.45L-.15-.45L-.15-.77Q-.15-.83-.1-.83Z'],
  ['Hand, 18 cm', 0.18, 0.6, 'M-.17 0L-.2-.3L-.33-.48Q-.36-.56-.28-.56L-.17-.44L-.2-.82Q-.16-.9-.11-.82L-.08-.55L-.07-.95Q-.02-1.03.03-.95L.03-.55L.08-.88Q.13-.95.17-.87L.13-.52L.2-.72Q.26-.77.28-.7L.2-.3L.15 0Z'],
  ['1-euro coin, 23 mm', 0.02325, 1, 'M0-1A.5.5 0 0 1 0 0A.5.5 0 0 1 0-1Z'],
  ['Grain of rice, 7 mm', 0.007, 0.4, 'M0-1C.24-.9.24-.1 0 0C-.24-.1-.24-.9 0-1Z'],
  ['Grain of salt, 0.4 mm', 0.0004, 1, 'M-.45 0L-.5-.95L.45-1L.5-.05Z'],
];
const BAND = [[3e5, 'low (LF)'], [3e6, 'medium (MF)'], [3e7, 'high (HF)'], [3e8, 'very high (VHF)'], [3e9, 'ultra high (UHF)'], [3e10, 'super high (SHF)'], [1e13, 'extremely high (EHF)']];
const PRE = [['Time signal', 77.5e3], ['Short wave', 1e7], ['FM radio', 1e8], ['Phone, low band', 8e8], ['Wi-Fi', 2.4e9], ['5G', 3.5e9], ['5G, millimetre', 28e9]];
export default async function (el, K) {
  const { s, c, txt, mix } = K; let f = 1e8, W = 0, ph = 0;
  const box = K.h('div'), ro = K.readout();
  const sl = K.slider({ label: 'Frequency', min: 4.5, max: 11, value: 8, fmt: (v) => hz(10 ** v), on: (v) => { f = 10 ** v; draw(); } });
  el.append(K.row(sl), K.row(PRE.map(([l, v]) => K.button(l, () => sl.set(Math.log10(v))))), box, ro);
  let wave; const H = 385, CY = 84, G = 340, AMP = 40;
  const wp = () => { const lam = Math.min(330, (W - 24) / 1.25), x0 = W / 2 - lam * 0.625, p = []; for (let x = 12; x <= W - 12; x += 3) p.push([x, CY - AMP * Math.cos(((x - x0) / lam - 0.125) * 6.283185)]); return p; };
  function draw() {
    const l = C0 / f, lam = Math.min(330, (W - 24) / 1.25), k = lam / l, x1 = W / 2 - lam * 0.5, x2 = x1 + lam;
    const sv = s('svg', { viewBox: `0 0 ${W} ${H}`, width: '100%', role: 'img', 'aria-label': `Wave of ${metres(l)} beside objects at the same scale` });
    sv.append(s('line', { x1: 12, x2: W - 12, y1: CY, y2: CY, stroke: c.line }), wave = s('path', { d: path(wp()), fill: 'none', stroke: c.a, 'stroke-width': 3 }));
    const dy = 22; sv.append(s('path', { d: `M${x1} ${dy + 14}V${dy - 6}M${x2} ${dy + 14}V${dy - 6}M${x1} ${dy}H${x2}`, stroke: c.ink, 'stroke-width': 1.2, fill: 'none' }));
    sv.append(s('rect', { x: W / 2 - 88, y: dy - 13, width: 176, height: 26, fill: c.paper }), txt(W / 2, dy, 'one wave: ' + metres(l), { a: 'middle', size: 15, w: 700 }));
    sv.append(s('line', { x1: 0, x2: W, y1: G, y2: G, stroke: c.ink, 'stroke-width': 1.2 }));
    const vis = OBJ.map((o) => ({ o, h: o[1] * k })).filter((q) => q.h > 7 && q.h < 206), need = vis.map((q) => Math.max(q.h * q.o[2], 1)), gap = (W - need.reduce((a, b) => a + b, 0)) / (vis.length + 1); let x = gap;
    vis.forEach((q, i) => { const cx = x + need[i] / 2; x += need[i] + gap; sv.append(s('path', { d: q.o[3], transform: `translate(${cx} ${G}) scale(${q.h})`, fill: mix(c.ink, c.paper, 0.32) })); const [a, b] = q.o[0].split(', '); const lx = Math.max(48, Math.min(W - 48, cx)); sv.append(txt(lx, G + 16, a, { a: 'middle', size: 12.5, w: 600 }), txt(lx, G + 32, b, { a: 'middle', size: 12.5, c: c.mut })); });
    if (!vis.length) sv.append(txt(W / 2, G - 30, 'between the sizes of the objects', { a: 'middle', c: c.mut }));
    box.replaceChildren(sv);
    ro.set([['Frequency', hz(f)], ['Swings per second', Math.round(+f.toPrecision(3)).toLocaleString('en-GB')], ['Wavelength', metres(l)], ['Half a wave (simple antenna)', metres(l / 2)], ['Band', BAND.find((b) => f < b[0] * 0.99999)[1]]]);
  }
  K.fit(box, (w) => { W = w; draw(); });
}
