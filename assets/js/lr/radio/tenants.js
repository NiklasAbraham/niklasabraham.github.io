// Who lived where: German mobile frequencies and television over the years. Height = true place and width on a logarithmic axis.
// Sources in the caption: Wikipedia (de) on A-, B-, C-, D- and E-Netz; Bundesnetzagentur (auctions, blocks of 29 January 2026, 450 MHz, 700 MHz); heise.
const L = Math.log10, K1 = { old: 'Mobile, analogue', dig: 'Mobile, digital', tv: 'Television', oth: 'Others' };
// [from MHz, to MHz, first year, last year, kind, name, note]
const BARS = [
  [156, 174, 1958, 1977, 'old', 'A-Netz', 'Operators put every call through by hand.'],
  [148.4, 153.7, 1972, 1994.9, 'old', 'B-Netz', 'The caller had to know where the car was. A second set of channels sat at 158 to 163 MHz.'],
  [451.3, 465.7, 1985, 2000.9, 'old', 'C-Netz', 'The first network that looked for the phone itself.'],
  [451, 465.7, 2021.2, 2040.9, 'oth', 'Power grids', 'The old C-Netz band, given to the energy and water companies in March 2021.'],
  [470, 694, 1961, 2041, 'tv', 'Television', 'Second programmes on UHF from 1961. Below 694 MHz television stays.'],
  [790, 862, 1961, 2010.4, 'tv', '', 'Television channels 61 to 69, given to 4G in the auction of 2010.'],
  [694, 790, 1961, 2019.5, 'tv', '', 'Television channels 49 to 60, cleared by the middle of 2019.'],
  [791, 862, 2010.4, 2030.9, 'dig', '4G', 'Sold for 3.58 billion euro in 2010.'],
  [703, 788, 2019.5, 2033.9, 'dig', '4G, 5G', 'Sold in 2015, free from July 2019.'],
  [880, 960, 1992.5, 2033.9, 'dig', '2G, later 4G too', 'Home of the D-Netz. 2G is due to end in 2028.'],
  [1452, 1492, 2015.5, 2033.9, 'dig', 'Only mast to phone', 'Sold in 2015, used only from the mast to the phone.'],
  [1710, 1880, 1994.4, 2033.9, 'dig', '2G (E-Netz), later 4G, 5G', 'Rights end in 2030, 2033 and 2036, block by block.', '2030 to 2036'],
  [1920, 2170, 2004, 2021.5, 'dig', '3G', 'Sold in 2000 for 50.8 billion euro.'],
  [1920, 2170, 2021.5, 2040.9, 'dig', '4G, 5G', 'Free for 4G and 5G after the end of 3G.'],
  [2500, 2690, 2010.4, 2030.9, 'dig', '4G', 'Sold in 2010 for less than 2 million euro a megahertz.'],
  [3400, 3600, 2006.95, 2019.4, 'oth', 'Internet by radio', 'Sold in December 2006 for fixed radio links to homes. Those rights ran out in 2021 and 2022.', '2022'],
  [3400, 3700, 2019.4, 2040.9, 'dig', '5G', 'The widest band of all: 300 MHz.'],
  [3700, 3800, 2019.9, 2040.9, 'oth', 'Local 5G', 'For factories and campuses on their own ground.']];
export default function (el, K) {
  const { c, s, h, txt, mix } = K, col = { old: c.ink, dig: c.a, tv: c.b, oth: c.d }, box = h('div', {}), NOW = 2027;
  el.append(K.key(Object.entries(K1).map(([k, l]) => [l, col[k]])), box);
  K.fit(box, (W) => {
    const n = W < 700, X0 = n ? 52 : 74, XR = W - (n ? 4 : 10), T = 32, H0 = n ? 520 : 500, Y0 = 1957, Y1 = 2041, x = (y) => X0 + ((y - Y0) / (Y1 - Y0)) * (XR - X0), y = (f) => T + H0 - ((L(f) - L(140)) / (L(4000) - L(140))) * H0, sv = s('svg', { viewBox: `0 0 ${W} ${T + H0 + 26}`, width: W, height: T + H0 + 26, role: 'img', 'aria-label': 'Mobile bands in Germany, 1958 to 2040' });
    [150, 200, 300, 500, 700, 1000, 1500, 2000, 3000].forEach((f) => sv.append(s('line', { x1: X0, x2: XR, y1: y(f), y2: y(f), stroke: c.line }), txt(X0 - 7, y(f), f >= 1000 ? f / 1000 + ' GHz' : n ? f : f + ' MHz', { a: 'end', size: 12, c: c.mut })));
    for (let q = 1960; q <= 2040; q += n ? 20 : 10) sv.append(s('line', { x1: x(q), x2: x(q), y1: T, y2: T + H0 + 4, stroke: c.line }), txt(x(q), T + H0 + 15, q, { a: n && q === 2040 ? 'end' : 'middle', size: 12, c: c.mut }));
    const names = []; BARS.forEach(([lo, hi, a, z, k, name, note, end]) => { const top = y(hi), hh = Math.max(4, y(lo) - top), tv = k === 'tv', part = (p, q, pale) => q > p && sv.append(K.tip(s('rect', { x: x(p), y: top, width: Math.max(1, x(q) - x(p) + (tv && !pale ? 0.7 : tv ? 0 : -1)), height: hh + (tv ? 0.7 : -1), fill: pale ? mix(col[k], '#ffffff', 0.62) : col[k] }), `${name || 'Television'}, ${Math.round(lo)} to ${Math.round(hi)} MHz\n${Math.floor(a)} ${z >= 2041 ? 'and on' : 'to ' + (end || Math.floor(z))}\n${note}`));
      part(a, Math.min(z, NOW)); part(Math.max(a, NOW), z, 1); const mid = top + hh / 2, size = tv ? 15 : hh < 15 ? 11.5 : 12.5, tw = name.length * size * 0.58; if (z > NOW && !tv && !n && (hh > 11 || z < 2040)) names.push(txt(z > 2040 ? x(z) - 5 : x(z) + 5, mid, end || Math.floor(z), { a: z > 2040 ? 'end' : 'start', size: hh < 10 ? 11.5 : 12.5, c: c.ink, halo: hh < 10 }));
      if (!name || (n && a === 2021.5)) return; const inn = Math.min(x(z), x(NOW)) - x(a) > tw + 10 && hh >= 11.5; names.push(inn ? txt(x(a) + 7, mid + 0.5, name, { size, w: 650, c: '#ffffff' }) : lo < 470 ? txt(Math.min(x(a) + 1, XR - tw - 4), top + hh + 9, name, { size: 12.5, w: 600, halo: true }) : lo === 3700 ? txt(Math.min(x(a) + 1, XR - tw - 4), top - 9, name, { size: 12.5, w: 600, halo: true }) : txt(x(a) - 6, mid, name, { a: 'end', size: 12.5, w: 600, halo: true })); }); sv.append(...names);
    sv.append(s('line', { x1: x(NOW), x2: x(NOW), y1: T - 15, y2: T + H0, stroke: c.ink, 'stroke-width': 1.4, 'stroke-dasharray': '4 3' }), txt(x(NOW), 9, 'today', { a: 'middle', size: 12.5, w: 650 }));
    box.replaceChildren(sv);
  });
}
