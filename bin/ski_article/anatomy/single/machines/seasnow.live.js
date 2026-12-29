// Sea-effect snow: cold air from Siberia crosses the warm Sea of Japan and meets the mountains of Honshu. Used by the build (first picture) and by the page.
// x in km from the Siberian coast's hinterland (0) to the Pacific, z in km above the sea, y in km along the coast. 1 unit = 10 km; heights are drawn 45 times too large (1 km = 4.5 units).
export const X0 = 90, X1 = 890, X2 = 1130, END = 1220, WIDE = 26, UP = 4.5, FLOOR = 6, TOP = 4.7, STAGE = [820, 640]; // coasts, east coast, end of the block; width in units; units per km of height; sea level above the plate; height of the air drawn
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, sm = (v, a, b) => { const u = clamp((v - a) / (b - a)); return u * u * (3 - 2 * u); };
const hash = (i, j) => { const v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return v - Math.floor(v); }, vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = sm(x - i, 0, 1), v = sm(y - j, 0, 1); return mix(mix(hash(i, j), hash(i + 1, j), u), mix(hash(i, j + 1), hash(i + 1, j + 1), u), v); };
const F = (v) => Math.round(v * 100) / 100, r1 = (v) => Math.round(v * 10) / 10;

// ---- the air column on its way: a mixed layer that is heated and moistened from below and grows into the stable air above it
const RHO = 1.2, CP = 1005, LV = 2.5e6, CH = 1.1e-3, U = 12, GAM = 5, RIDGE = 1.9; // bulk coefficient, wind m/s, stability K/km, height the air has to climb, km
const es = (T) => 6.112 * Math.exp((17.62 * T) / (243.12 + T)), qs = (T, p) => (622 * es(T)) / (p - 0.378 * es(T)), pr = (z) => 1015 * Math.exp(-z / 8); // hPa, g/kg
export function cross(ta, ts, open = true) { // air at the Siberian coast, sea, degrees C
  let th = ta, h = 0.6, q = 0.6 * qs(ta, 1010), rain = 0, heat = 0, evap = 0; const N = 80, dx = (X1 - X0) * 1000 / N, way = [];
  for (let i = 0; i <= N; i++) {
    const T = th - 9.8 * h * 0.9, lcl = clamp(0.125 * dewgap(th, q), 0.2, 3); way.push({ x: X0 + (X1 - X0) * i / N, th, q, h, lcl, cloud: h - lcl, T }); if (i === N) break;
    const dT = open ? Math.max(0, ts - th) : 0, H = RHO * CP * CH * U * dT, E = open ? RHO * CH * U * Math.max(0, 0.98 * qs(ts, 1015) - q) / 1000 : 0; heat += H + E * LV; evap += E; const m = RHO * U * h * 1000 * 0.93; // kg/s per metre of coast
    let cond = Math.max(0, h - lcl) > 0.25 ? 0.22 * E : 0; rain += cond * dx; const g = GAM; // showers over the sea give back about a fifth
    const dh = (1.4 * H * dx) / (RHO * CP * U * (g / 1000) * h * 1000) / 1000; q = (q * h + 1.2 * dh) / (h + dh); q += ((E - cond) * dx * 1000) / m; th += (1.2 * H * dx) / (RHO * CP * U * h * 1000 * 0.93); h += dh; q = Math.min(q, qs(th, 1012));
  }
  const last = way[N], lift = RIDGE; let col = 0; // water that condenses when the layer is lifted over the ridge
  for (let k = 0; k < 20; k++) { const z = (k + 0.5) / 20 * last.h, th0 = last.th, own = last.q, cooled = parcel(th0, own, z + lift * (1 - 0.45 * z / Math.max(1, last.h))), had = Math.min(own, qs(parcel(th0, own, z), pr(z))); col += Math.max(0, had - qs(cooled, pr(z + lift * 0.8))) * RHO * Math.exp(-z / 8.5) * last.h * 1000 / 20 / 1000; }
  const flow = col * U, strip = 60000, mm = flow * 0.6 / strip * 86400, Tm = last.th - 9.8 * 0.25 - 6 * 0.55, dens = clamp(65 + 6 * (Tm + 12), 60, 170), snow = 1 - sm(Tm, -0.5, 2.5), coast = 1 - sm(last.th, 0.5, 3.5);
  return { way, last, mm, cm: mm * snow * 100 / dens, snow, coast, flux: heat / N, evap: evap / N * 86400, gap: ts - (ta - 9.8 * 1.5 + GAM * 1.5), Tm };
}
function dewgap(T, q) { const e = q * 1012 / (622 + 0.378 * q), l = Math.log(Math.max(1e-3, e) / 6.112); return Math.max(0, T - (243.12 * l) / (17.62 - l)); }
function parcel(T, q, z) { const l = 0.125 * dewgap(T, q); return z <= l ? T - 9.8 * z : T - 9.8 * l - 6.8 * (z - l); }

// ---- ground: height in km at (x, y); the sea is below zero
const COAST = (y) => X1 + 16 * (vn(y / 46, 5) - 0.5) + 7 * (vn(y / 14, 9) - 0.5), SIB = (y) => X0 + 14 * (vn(y / 50, 2) - 0.5) + 6 * (vn(y / 13, 4) - 0.5), EAST = (y) => X2 + 18 * (vn(y / 60, 8) - 0.5) + 5 * (vn(y / 12, 3) - 0.5);
const ridged = (x, y) => { let a = 0.6, f = 1, s = 0; for (let o = 0; o < 3; o++) { const r = 1 - Math.abs(2 * vn(x * f + 13.7 * o, y * f + 5.3 * o) - 1); s += a * r * r; f *= 2.05; a *= 0.36; } return s; };
export function ground(x, y) {
  const a = SIB(y); if (x < a) { const u = sm(a - x, 0, 60); return 0.06 + 0.12 * sm(a - x, 0, 12) + u * (0.35 + 0.75 * ridged(x / 26 + 3, y / 24)); }
  const c = COAST(y), e = EAST(y); if (x < c || x > e) return -0.02;
  const r1_ = Math.exp(-(((x - 968) / 27) ** 2)), r2 = Math.exp(-(((x - 1066) / 20) ** 2)), n = ridged(x / 19 + 9, y / 21 + 2); return 0.05 + 0.06 * sm(x - c, 0, 10) * sm(e - x, 0, 10) + r1_ * (1.05 + 1.25 * n) * sm(x - c, 4, 40) + r2 * (0.35 + 0.75 * n) + 0.12 * vn(x / 9, y / 9) * sm(e - x, 2, 14) * sm(x - c, 2, 14);
}
const Q = (z) => FLOOR + z * UP, span = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
export const crest = 968;

// ---- words
export const CONTROLS = [{ type: 'range', key: 'air', label: 'air from Siberia', aria: 'temperature of the air at the Siberian coast', min: -25, max: 6, step: 1, value: -15 }, { type: 'range', key: 'sea', label: 'sea', aria: 'temperature of the sea surface', min: 2, max: 16, step: 1, value: 9 }, { type: 'button', key: 'ice', label: 'Freeze the sea over' }];
export const format = (key, v) => `${v < 0 ? '−' + Math.abs(v) : v} °C`;
export const PARTS = {
  siberia: ['Siberian coast', 'here the air is dry and far below zero, chilled over snow-covered land during the long nights'],
  sea: ['Sea of Japan', 'a branch of the Kuroshio, the warm current of the western Pacific, keeps it well above freezing all winter'],
  vapour: ['Vapour', 'dry cold air over warm water: the sea evaporates and warms the air at the same time'],
  layer: ['The stirred layer', 'air heated from below turns over. The layer it fills grows thicker with every kilometre of sea'],
  cloud: ['Cloud streets', 'the wind combs the rising air into long parallel rows. They begin only some way off the coast, once enough water has been taken up'],
  mountains: ['Mountains of Honshu', 'they stand right behind the coast and force the whole layer upwards. It cools and drops its water'],
  snow: ['Snowfall', 'light flakes from a cold, wet cloud, most of them on the side that faces the sea'],
  lee: ['The dry side', 'beyond the crest the air sinks and warms. Tokyo has blue winter skies in the same wind'],
  wind: ['Winter monsoon', 'it blows from the cold high over Siberia to the low over the North Pacific, for days on end'],
};
export function init() { const S = { set: { air: -15, sea: 9 }, air: -15, sea: 9, ice: false, t: 0 }; S.r = cross(S.air, S.sea); return S; }
export function act(s, key) { if (key === 'ice') { s.ice = !s.ice; s.key = null; } }
export function step(s, dt, jump) { const k = jump ? 1 : 1 - Math.exp(-dt * 7); s.air += (s.set.air - s.air) * k; s.sea += (s.set.sea - s.sea) * k; s.t += dt; s.r = cross(s.air, s.sea, !s.ice); }
export function read(s) {
  const r = cross(s.set.air, s.set.sea, !s.ice), cm = Math.round(r.cm), rain = r.snow < 0.5; let say;
  if (s.ice) say = 'Ice shuts the lid. The air arrives <b>as dry as it left</b>, and the mountains wring next to nothing out of it. The machine runs on open water.';
  else if (r.gap < 13) say = 'The sea is hardly warmer than the air above it. The layer near the water does not turn over, <b>no cloud streets form</b>, and the snow days end.';
  else if (rain) say = 'Plenty of water, but too mild: <b>it rains</b> on the coast and far up the mountains.';
  else if (r.coast < 0.5) say = 'Mild air takes up a lot of water. <b>It snows in the mountains and rains on the coast</b>, the usual picture at the edges of the season.';
  else if (s.set.air <= -21) say = 'Very cold air pulls the most heat out of the sea, but it is <b>too cold to carry much water</b> up the mountain.';
  else say = 'The air leaves Siberia dry and arrives <b>warmer, wetter and stirred up to the cloud tops</b>. The first mountains take the water out of it.';
  return { of: 'On a day like this', cells: [['heat given up by the sea', s.ice ? 'none' : `${Math.round(r.flux / 10) * 10} W/m²`], ['water taken up', s.ice ? 'none' : `${r.evap.toFixed(0)} mm a day`], ['cloud tops off Honshu', s.ice || r.gap < 13 ? 'no streets' : `${r.last.h.toFixed(1)} km`], [rain ? 'rain in the mountains' : 'fresh snow in the mountains', rain ? `${Math.round(r.mm)} mm a day` : `${cm} cm a day`]], status: s.ice ? 'sea frozen' : `sea ${Math.round(r.gap)} °C warmer than the air at 1.5 km`, say, buttons: { ice: { label: s.ice ? 'Open the sea again' : 'Freeze the sea over' } } };
}

// ---- drawing
const TON = [['#8e9ab0', '#adb7c7', '#c5cdd9', '#dbe1e9', '#edf0f5'], ['#a4b0c4', '#c0c9d7', '#dae0e9', '#f1f4f8', '#ffffff']], AT = [-0.35, 0.02, 0.3, 0.55, 0.78];
const tint = (w, v) => { let k = 0; while (k < 3 && v >= AT[k + 1]) k++; const u = Math.round(clamp((v - AT[k]) / (AT[k + 1] - AT[k])) * 3) / 3, c = (h, i) => parseInt(h.slice(i, i + 2), 16), l = TON[w]; return '#' + [1, 3, 5].map((i) => Math.round(mix(c(l[k], i), c(l[k + 1], i), u)).toString(16).padStart(2, '0')).join(''); };
export function terrain(m, x0, x1, nx, ny, snowAt) { // rows from back to front; one path per run of one tone
  const X = span(x0, x1, nx), Y = span(0, WIDE * 10, ny), P = Y.map((y) => X.map((x) => { const z = ground(x, y); return [x / 10, y / 10, Q(Math.max(0, z)), z]; })), scr = P.map((r) => r.map((p) => m.S(p))); let out = '';
  for (let j = 0; j < ny; j++) { let run = '', kind = null; const flush = () => { if (run) out += `<path fill="${kind}" stroke="${kind}" d="${run}"/>`; run = ''; };
    for (let i = 0; i < nx; i++) { const a = P[j][i], b = P[j][i + 1], c = P[j + 1][i + 1], d = P[j + 1][i]; if (a[3] < 0 && b[3] < 0 && c[3] < 0 && d[3] < 0) { flush(); kind = null; continue; } const n = m.g.cross(m.g.sub(c, a), m.g.sub(d, b)); if (m.g.dot(n, m.g.V) <= 0) continue;
      const w = snowAt(X[i], (a[3] + c[3]) / 2, hash(i, j)), v = m.g.dot(m.g.unit(n), m.g.L), k = tint(w ? 1 : 0, v); if (k !== kind) { flush(); kind = k; } run += 'M' + [scr[j][i], scr[j][i + 1], scr[j + 1][i + 1], scr[j + 1][i]].map((p) => r1(p[0]) + ' ' + r1(p[1])).join('L') + 'Z'; } flush(); }
  return out;
}
const wet = (s) => s.r.gap >= 13 && !s.ice;
// where the streets are and how deep, by x
function street(s, x) { if (!wet(s)) return 0; const W = s.r.way, u = clamp((x - X0) / (X1 - X0)) * (W.length - 1), i = Math.min(W.length - 2, Math.floor(u)), c = mix(W[i].cloud, W[i + 1].cloud, u - i); if (x <= X1) return Math.max(0, c - 0.45) * sm(x, X0 + 90, X0 + 330); const last = Math.max(0, W[W.length - 1].cloud - 0.45); return last * (1 + 0.28 * sm(x, X1, crest)) * (1 - sm(x, crest - 4, crest + 52)); }
function layerTop(s, x) { const W = s.r.way; if (x <= X0) return mix(0.6, W[0].h, sm(x, 0, X0)); if (x >= X1) { const h = W[W.length - 1].h; return mix(h, h * 0.92, sm(x, crest, X2)) + 0.55 * Math.exp(-(((x - crest) / 40) ** 2)); } const u = (x - X0) / (X1 - X0) * (W.length - 1), i = Math.min(W.length - 2, Math.floor(u)); return mix(W[i].h, W[i + 1].h, u - i); }
const low = (s, x) => { const W = s.r.way, l = clamp(W[W.length - 1].lcl, 0.45, 1.2); return l + 0.95 * sm(x, X1 + 20, crest) * (1 - sm(x, crest, crest + 50)); };
export function draw(m, s) {
  const f = (z) => F(Q(z)), key = [Math.round(s.air * 4), Math.round(s.sea * 4), s.ice].join(); const FY = WIDE;
  if (s.key !== key) { s.key = key; const r = s.r, line = r.Tm > 0 ? 1.1 + r.Tm * 0.16 : 0.1 + sm(r.last.th, 0.5, 5) * 0.8, on = r.cm > 6 || s.ice; // snow cover: white above the snow line, thin beyond the crest
    m.html('honshu', terrain(m, 868, 1150, 80, 44, (x, z) => on && (x < crest + 6 ? z > line : z > line + 0.45 + sm(x, crest, crest + 60) * 0.8)));
    m.html('siberia', terrain(m, 0, 106, 26, 32, () => true));
    const xs = span(0, END, 122), top = xs.map((x) => [x, layerTop(s, x)]), gr = xs.map((x) => Math.max(0, ground(x, WIDE * 10)));
    m.attr('veil', 'd', 'M' + top.map(([x, z]) => F(x / 10) + ' ' + f(z)).join('L') + 'L' + xs.map((x, i) => F(x / 10) + ' ' + f(gr[i])).reverse().join('L') + 'Z'); m.attr('top', 'd', 'M' + top.map(([x, z]) => F(x / 10) + ' ' + f(z)).join('L'));
    const c = xs.map((x, i) => [x, gr[i], ground(x, WIDE * 10)]).filter((p) => p[0] > 895 && p[2] > 0), cov = (x) => clamp(r.cm / 45, 0, 1.2) * 0.62 * sm(x, 900, 955) * (1 - 0.86 * sm(x, crest + 4, crest + 34)); m.attr('pack', 'd', r.snow > 0.4 && c.length ? 'M' + c.map((p) => F(p[0] / 10) + ' ' + f(p[1] + cov(p[0]) * (p[1] > line ? 1 : 0.25))).join('L') + 'L' + c.map((p) => F(p[0] / 10) + ' ' + f(p[1])).reverse().join('L') + 'Z' : 'M0 0');
    m.attr('seatop', 'fill', s.ice ? '#ffffff' : '#c3cfdf'); let ic = ''; if (s.ice) for (let i = 0; i < 46; i++) { let x = 110 + hash(i, 1) * 740, y = 8 + hash(i, 2) * 240; const p = [m.S([x / 10, y / 10, Q(0)])]; for (let k = 0; k < 3; k++) { x += (hash(i, k + 5) - 0.4) * 44; y += (hash(i, k + 9) - 0.5) * 34; p.push(m.S([clamp(x, 106, 868) / 10, clamp(y, 4, 256) / 10, Q(0)])); } ic += m.g.path(p); } m.attr('cracks', 'd', ic || 'M0 0'); m.attr('waves', 'opacity', s.ice ? 0 : 1); }
  // vapour: strokes that rise from the water and fade
  let v = ''; const force = s.ice ? 0 : clamp(s.r.flux / 700, 0, 1.3); if (force > 0.08) for (let i = 0; i < 96; i++) { const x = 104 + hash(i, 21) * 752, y = 6 + hash(i, 22) * 246, u = (s.t * 0.34 + hash(i, 23)) % 1, h = 0.12 + 0.62 * force * u; if (hash(i, 24) > 0.35 + force * 0.6) continue; const w = 0.3 * Math.sin(u * 9 + i), a = m.S([(x + u * 14) / 10 + w, y / 10, Q(h)]), l = 3 + 7 * force * (1 - u * 0.6); v += `M${r1(a[0])} ${r1(a[1])}q${r1(1.6)} ${r1(-l / 4)} 0 ${r1(-l / 2)}t0 ${r1(-l / 2)}`; } m.attr('vapour', 'd', v || 'M0 0');
  // clouds: five streets, each a row of puffs that drifts with the wind; the back ones first
  const R = m.g.k * m.s; for (let k = 0; k < 4; k++) { const y = 32 + k * 66, step_ = 27, off = (s.t * 9 + k * 11) % step_; let back = '', d = ''; for (let i = 0; i < 38; i++) { const x = 100 + i * step_ + off, id = Math.floor((s.t * 9 + k * 11) / step_), n = i - id, dep = street(s, x); if (dep < 0.12 || x > crest + 50) continue; const b = low(s, x), rad = clamp(0.5 + dep * 0.5, 0.5, 1.85) * (0.86 + 0.28 * hash(n, k)), c = m.S([x / 10, y / 10 + (hash(n, k + 9) - 0.5) * 0.8, Q(b)]), tall = dep * UP * R * 0.8, q = rad * R; const lob = [[0, 0.32, 1], [-0.8, 0.2, 0.62], [0.82, 0.2, 0.66], [-0.32, 0.62, 0.72], [0.36, 0.72 + 0.12 * hash(n, k + 3), 0.68], [0.02, 1, 0.5]]; // sideways, up, size
      const grow = Math.max(0.55, Math.min(1.15, tall / (q * 1.6))); d += `<g>${lob.map(([a, e, z]) => `<circle cx="${r1(c[0] + a * q)}" cy="${r1(c[1] - e * q * 1.5 * grow)}" r="${r1(z * q * 0.78)}"/>`).join('')}</g><g class="in">${lob.map(([a, e, z]) => `<circle cx="${r1(c[0] + a * q)}" cy="${r1(c[1] - e * q * 1.5 * grow)}" r="${r1(Math.max(0.4, z * q * 0.78 - 0.55))}"/>`).join('')}</g><path class="sh" d="M${r1(c[0] - q * 0.95)} ${r1(c[1] - q * 0.02)}q${r1(q * 0.95)} ${r1(q * 0.42)} ${r1(q * 1.95)} 0"/>`; }
    m.html('cl' + k, back + d); }
  // falling snow or rain
  let sn = '', ra = ''; const n = wet(s) ? Math.round(clamp(s.r.mm / 32, 0, 1.3) * 420) : s.ice ? 10 : 0; for (let i = 0; i < n; i++) { const sea = hash(i, 40) < 0.2, x = sea ? 640 + hash(i, 41) * 240 : 885 + 112 * hash(i, 41) ** 0.8, y = 4 + hash(i, 42) * 252, a = Math.max(0, ground(x, y)), b = low(s, x) + 0.15; if (b <= a + 0.05) continue; const u = (s.t * (0.16 + 0.1 * hash(i, 43)) + hash(i, 44)) % 1, z = mix(b, a, u), p = m.S([(x + u * 9) / 10, y / 10, Q(z)]), w = z > (s.r.Tm > 0 ? 1.3 + s.r.Tm * 0.16 : sm(s.r.last.th, 0.5, 5) * 0.8) || s.r.last.th < 0.8; if (w) sn += `M${r1(p[0])} ${r1(p[1])}l.1 0`; else ra += `M${r1(p[0])} ${r1(p[1])}l-.7 2.9`; } m.attr('flakes', 'd', sn || 'M0 0'); m.attr('rain', 'd', ra || 'M0 0');
  m.attr('wind', 'stroke-dashoffset', r1(-(s.t * 2.4) % 4));
}
export const windLines = () => [0.35, 1.15, 2.1].map((z0) => 'M' + span(8, END - 14, 60).map((x) => { const g = Math.max(0, ground(x, WIDE * 10)), b = 1.15 * Math.exp(-(((x - crest) / 48) ** 2)); return F(x / 10) + ' ' + F(Q(Math.max(z0 + b * (1.3 - z0 * 0.22), g + 0.16 + z0 * 0.2))); }).join('L')).join('');
