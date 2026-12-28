// Finishing train of a hot strip mill: what moves and what is said. Used by the build (first picture) and by the page. Metres; the strip runs along x from left to right, its middle at y = 0 and z = ZC.
export const N = 7, SP = 6, XS = [0, 1, 2, 3, 4, 5, 6].map((i) => i * SP), OPEN = 3, XIN = -8.2, XP = 47.3, ZC = 3.1, HW = 0.9, RW = 0.38, RB = 0.72, BAR = 1.1, THICKER = 15; // THICKER: the strip is drawn this many times too thick
export const DESC = -4.2, HEADERS = [41.1, 43.1, 45.1], GAUGE = 38.85, COIL = [49.4, 1.55], RM = 0.38, OUT = 3.55, LIFT = 0.16, BOARD = { x: 0.72, y0: 1.2, y1: -3.2, z0: 7.72, z1: 10.02 };
const TEMP = [1050, 1034, 994, 970, 956, 946, 933, 917], TC = 610, BARLEN = (10 * 250) / 35, GS = 6.5, STEP = 0.45; // °C before the first stand and behind each stand; the bar in metres; seconds between two bars; distance of the marks on the bar
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, u) => a + (b - a) * u, sm = (t, a, b) => { const u = clamp((t - a) / (b - a)); return u * u * (3 - 2 * u); }, F = (v) => Math.round(v * 100) / 100;
const fmt = (v, d = 0) => v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
export const drawn = (mm) => (mm * THICKER) / 1000; // drawn thickness in metres

export const CONTROLS = [
  { type: 'range', key: 'h1', label: 'final thickness', min: 1.2, max: 12, step: 0.1, value: 2 },
  { type: 'range', key: 'v1', label: 'speed at the end', min: 4, max: 20, step: 0.5, value: 12 },
];
export const format = (key, v) => (key === 'h1' ? `${fmt(v, 1)} mm` : `${fmt(v, 1)} m/s`);
export const PARTS = {
  strip: ['The strip', 'in all seven stands at once, thinner and faster behind every one'],
  jets: ['Water jets', 'at 150 times the pressure of the atmosphere they blast off the scale'],
  work: ['Work rolls', 'the two thin rolls that touch the strip. They turn at its speed'],
  backup: ['Backup rolls', 'two thick rolls that support the thin ones'],
  housing: ['Housing', 'a closed steel frame that holds the rolls together against 10 to 20 meganewtons, the weight of one to two thousand tonnes'],
  cut: ['Housing, cut off', 'the front frames of the first three stands are taken away to show the rolls'],
  chock: ['Bearing blocks', 'hold the ends of the rolls and slide up and down in the frame'],
  cyl: ['Hydraulic cylinder', 'sets the gap between the rolls, and with it the thickness'],
  looper: ['Looper', 'a small roll on an arm that keeps the strip tight between two stands'],
  board: ['Board', 'thickness behind this stand, and the speed of the strip there'],
  spindle: ['Spindles', 'long shafts that turn the two work rolls'],
  gear: ['Gearbox', 'shares the power between the upper and the lower roll'],
  motor: ['Motor', 'one for every stand. In one mill in Brazil they have 8 megawatts each'],
  pipes: ['Water pipes', 'the rolls are cooled with water all the time'],
  store: ['Finished coils', 'they weigh 20 to 35 tonnes and cool down on their own'],
  cabinet: ['Switch cabinets', 'feed the motors'],
  gauge: ['X-ray gauge', 'measures the thickness of the running strip'],
  table: ['Run-out table', 'only its beginning is drawn. In one documented mill the way to the coiler is 118 metres, ten seconds'],
  curtain: ['Water curtains', 'cool the strip within seconds to a chosen temperature'],
  pinch: ['Pinch rolls', 'bend the strip down to the coiler'],
  coiler: ['Coiler', 'winds the strip as fast as it leaves the last stand'],
  coil: ['Coil', 'two metres across when it is full, whatever the thickness, because it is always the same slab'],
  car: ['Coil car', 'takes the finished coil to the front'],
  spare: ['Spare work rolls', 'worn rolls are changed, in some mills even while the strip is running'],
  pulpit: ['Control pulpit', 'the operators watch the strip from here'],
  person: ['A person', '1.75 m tall, for scale'],
};

// bar metres stored between the start of the drawing and each stand (thinner strip stores less), and back from there to a place on the line
function store(h) { const X = [XIN, ...XS, XP], S = [0]; for (let i = 1; i < X.length; i++) S.push(S[i - 1] + ((X[i] - X[i - 1]) * h[i - 1]) / h[0]); return { X, S, end: S[S.length - 1], h }; }
function place(q, m) { let i = 1; while (i < q.S.length - 1 && q.S[i] < m) i++; return mix(q.X[i - 1], q.X[i], (m - q.S[i - 1]) / (q.S[i] - q.S[i - 1])); }
const lift = (x) => { if (x <= 0 || x >= XS[N - 1]) return 0; const u = (x % SP) / SP; return LIFT * (1 - Math.abs(2 * u - 1)); }; // the looper pushes the strip up between two stands
const tempAt = (x) => { if (x <= 0) return mix(1060, 1046, (x - XIN) / -XIN); if (x < XS[N - 1]) { const i = Math.floor(x / SP); return mix(TEMP[i + 1], TEMP[i + 2] + 6, (x % SP) / SP); } return x < HEADERS[0] ? mix(TEMP[N], 900, (x - XS[N - 1]) / (HEADERS[0] - XS[N - 1])) : mix(900, TC, clamp((x - HEADERS[0]) / (HEADERS[2] + 1.2 - HEADERS[0]))); };
// pieces of the strip for the drawing: [x0, x1, half thickness at both ends, temperature]
function pieces(h) {
  const out = [], X = [XIN, ...XS, XP]; for (let i = 1; i < X.length; i++) { const a = X[i - 1], b = X[i], t = drawn(h[i - 1]) / 2, next = i <= N ? drawn(h[i]) / 2 : t, bite = i <= N ? Math.sqrt(2 * RW * (t - next)) : 0, e = b - bite, n = i === N + 1 ? 18 : 4, cuts = [];
    for (let k = 0; k <= n; k++) { const x = mix(a, b, k / n); if (x < e - 0.05) cuts.push(x); } cuts.push(e); for (let k = 1; k < cuts.length; k++) out.push([cuts[k - 1], cuts[k], t, t, tempAt((cuts[k - 1] + cuts[k]) / 2)]); if (bite) out.push([e, b, t, next, tempAt(b - 0.01)]); }
  return out;
}

export function init(args, phys) { const r = phys.strip({}); return { set: { h1: 2, v1: 12 }, phys, h1: 2, v1: 12, r, goal: r, key: '2|12', run: 0, e: store(r.h).end + 0.45 * BARLEN, turn: Array(N).fill(0), wind: 0 }; }
export function step(s, dt, jump) {
  const key = `${s.set.h1}|${s.set.v1}`; if (key !== s.key) { s.key = key; s.goal = s.phys.strip({ h1: s.set.h1, v1: s.set.v1 }); }
  const k = jump ? 1 : 1 - Math.exp(-dt * 7); s.h1 += (s.set.h1 - s.h1) * k; s.v1 += (s.set.v1 - s.v1) * k; if (Math.abs(s.h1 - s.set.h1) < 0.004) s.h1 = s.set.h1; if (Math.abs(s.v1 - s.set.v1) < 0.01) s.v1 = s.set.v1;
  s.r = s.phys.strip({ h1: s.h1, v1: s.v1 }); s.run += dt; const v = s.r.v, per = BARLEN + GS * v[0]; s.e += v[0] * dt; if (s.e > per) s.e -= per; for (let i = 0; i < N; i++) s.turn[i] += v[i + 1] * dt; s.wind += v[N] * dt;
}
// where the strip is: [from, to] in stored bar metres, and how far the coil is
function flow(s) {
  const q = store(s.r.h), per = BARLEN + GS * s.r.v[0], on = []; const a = [Math.max(0, s.e - BARLEN), Math.min(q.end, s.e)], b = [Math.max(0, s.e + per - BARLEN), q.end]; if (b[1] > b[0]) on.push(b); if (a[1] > a[0]) on.push(a);
  const u = s.e >= q.end ? (s.e - q.end) / BARLEN : (s.e + per - q.end) / BARLEN; return { q, per, on, wound: Math.min(1, u), after: u > 1 ? ((u - 1) * BARLEN) / s.r.v[0] : -1 };
}
// on a phone the view travels along the train and back
export function pan(s) { const t = s.run % 40, u = sm(t, 5, 20) - sm(t, 27, 38), x = 40 * u; return [x * 0.6157, x * 0.394]; }
export function read(s) {
  const r = s.goal, f = flow(s), len = r.length, first = s.e < f.q.end, tail = s.e > BARLEN || first && f.on.length > 1;
  const row = `<i class="ml-row"><i class="ml-h"></i>${r.h.slice(1).map((h, i) => `<i data-i="${i + 1}" data-a="${fmt(h, 1)}" data-b="${fmt(r.v[i + 1], 1)}"></i>`).join('')}</i>`;
  return { cells: [['every stand takes off', `${fmt(r.red * 100)} %`], ['speed at the entry', `${fmt(r.v[0], r.v[0] < 1 ? 2 : 1)} m/s`], ['speed at the end', `${fmt(r.v[N], 1)} m/s`], ['on the coil so far', `${fmt(Math.floor((f.wound * len) / 5) * 5)} m`]],
    say: `A slab 250 mm thick and 10 m long becomes a strip <b>${len < 1000 ? `${fmt(len)}\u00a0metres` : `${fmt(len / 1000, 2)}\u00a0km`} long</b>. It leaves the last stand at <b>${fmt(r.v[N] * 3.6)}\u00a0km/h</b>, ${fmt(r.v[N] / r.v[0], 1)} times as fast as it entered the first, and it is through in ${fmt(r.time)} seconds.${row}`,
    status: f.after >= 0 ? 'the coil is full, the next strip is coming' : tail ? 'the end of the strip runs through the stands' : first ? 'the next strip is threaded in' : 'one strip in all seven stands' };
}

const P2 = (m, l, z = true) => m.poly(l, z);
export function draw(m, s) {
  const h = s.r.h, f = flow(s), { q } = f, hl = (d, fill, edge, x = '') => `<path class="hl" d="${d}" style="fill:${fill};stroke:${edge}${x}"/>`, join = (d, c) => `<path class="ml-j" d="${d}" style="fill:${c};stroke:${c}"/>`;
  // roll gaps follow the thickness; rolls turn with the strip that leaves them
  for (let i = 0; i < N; i++) {
    const d = (drawn(h[i + 1]) - drawn(m.args.home[i])) / 2; m.move(`up${i}`, [0, 0, d]); m.move(`lo${i}`, [0, 0, -d]);
    const a = s.turn[i] / RW, b = s.turn[i] / RB, g0 = drawn(m.args.home[i]) / 2, x = XS[i];
    for (const up of [1, 0]) { const e = up ? 1 : -1, zw = ZC + e * (g0 + RW), zb = ZC + e * (g0 + 2 * RW + RB); // the upper work roll turns against the lower one
      let bar = '', end = '', dot = ''; const on = (z, r, w, n, lo, hi) => { for (let k = 0; k < n; k++) { let t = (w + (k * 2 * Math.PI) / n) % (2 * Math.PI); if (t > Math.PI) t -= 2 * Math.PI; if (t < -Math.PI) t += 2 * Math.PI; if (t > lo && t < hi) { const px = x + r * Math.cos(t), pz = z + r * Math.sin(t); bar += m.poly([[px, -BAR + 0.03, pz], [px, BAR - 0.03, pz]]); } } };
      on(zw, RW, e * a, 3, up ? -0.8 : -0.7, up ? 1 : 0.75); on(zb, RB, -e * b, 5, -0.9, up ? 2.05 : 0.7);
      if (i < OPEN) { const ring = (z, r0, r1, y, w, n) => { for (let k = 0; k < n; k++) { const t = w + (k * 2 * Math.PI) / n, c = Math.cos(t), sn = Math.sin(t); end += m.poly([[x + r0 * c, y, z + r0 * sn], [x + r1 * c, y, z + r1 * sn]]); } }; ring(zw, 0.05, 0.17, m.args.neck, e * a, 3); ring(zb, 0.1, 0.3, m.args.neck, -e * b, 4); ring(zb, 0.45, 0.64, BAR, -e * b, 8); }
      else { const ring = (z, r, w, n) => { for (let k = 0; k < n; k++) { const t = w + (k * 2 * Math.PI) / n; end += m.poly([[x + r * 0.25 * Math.cos(t), m.args.cap, z + r * 0.25 * Math.sin(t)], [x + r * Math.cos(t), m.args.cap, z + r * Math.sin(t)]]); } }; ring(zw, 0.15, e * a, 3); ring(zb, 0.29, -e * b, 4); }
      m.attr(`ma${up}${i}`, 'd', bar); m.attr(`mc${up}${i}`, 'd', end); }
    if (s.shown !== s.goal) m.html(`bd${i}`, board(m, i, s.goal));
  }
  s.shown = s.goal;
  // the strip: top, front edge, head. Drawn anew only while it changes
  const list = (s.cache?.h1 === s.h1 ? s.cache : (s.cache = { h1: s.h1, p: pieces(h) })).p; let top = '', side = '', lt = '', le = ''; const look = s.h1 + f.on.flat().map((v) => '|' + F(v)).join('');
  if (look !== s.look) { s.look = look;
  for (const [ma, mb] of f.on) { const xa = place(q, ma), xb = place(q, mb); for (const [p0, p1, t0, t1, T] of list) { const a = Math.max(p0, xa), b = Math.min(p1, xb); if (b - a < 0.004) continue; const tt = m.heatTones(T), ha = mix(t0, t1, (a - p0) / (p1 - p0)), hb = mix(t0, t1, (b - p0) / (p1 - p0)), za = ZC + lift(a), zb = ZC + lift(b);
      top += join(P2(m, [[a, HW, za + ha], [b, HW, zb + hb], [b, -HW, zb + hb], [a, -HW, za + ha]]), m.heat(T).fill); side += join(P2(m, [[a, HW, za + ha], [b, HW, zb + hb], [b, HW, zb - hb], [a, HW, za - ha]]), tt.shade[0]);
      lt += `<path class="hl" d="${m.poly([[a, HW, za + ha], [b, HW, zb + hb]])}${m.poly([[a, -HW, za + ha], [b, -HW, zb + hb]])}${m.poly([[a, HW, za - ha], [b, HW, zb - hb]])}" style="fill:none;stroke:${tt.edge}"/>`; }
    if (xb < XP - 0.02) { const k = list.find((p) => p[1] >= xb) ?? list[list.length - 1], hh = k[3], z = ZC + lift(xb), c = m.heatTones(k[4]); le += hl(P2(m, [[xb, HW, z + hh], [xb, -HW, z + hh], [xb, -HW, z - hh], [xb, HW, z - hh]]), c.shade[1], c.edge); } }
  m.html('strip', top + side + lt + le); }
  // marks, put on the bar at equal distances: behind every stand they are further apart
  const mk = Array(N + 1).fill(''); const gap = STEP, half = (x) => { for (const p of list) if (x <= p[1]) return mix(p[2], p[3], (x - p[0]) / (p[1] - p[0])); return list[list.length - 1][3]; };
  for (const e of [s.e, s.e + f.per]) for (let k = Math.max(0, Math.ceil((e - q.end) / gap)); k * gap <= Math.min(e, BARLEN); k++) { const x = place(q, e - k * gap), t = half(x), z = ZC + lift(x); mk[x < 0 ? 0 : Math.min(N, 1 + Math.floor(x / SP))] += m.poly([[x, -HW, z + t], [x, HW, z + t], [x, HW, z - t]]); }
  mk.forEach((d, i) => m.attr(`mk${i}`, 'd', d || 'M0 0')); // one path for each gap between stands, so that only small parts of the picture are painted again
  // water: dashes that run
  const wet = (x) => f.on.some(([a, b]) => { const u = x - 0.2; return place(q, a) <= u && place(q, b) >= u; }); m.attr('jets', 'stroke-dashoffset', F(-s.run * 30)); m.attr('jets', 'opacity', wet(DESC) ? '1' : '0'); m.attr('falls', 'stroke-dashoffset', F(-s.run * 34)); m.attr('water', 'opacity', wet(HEADERS[1]) ? '1' : '0'); m.attr('cool', 'stroke-dashoffset', F(-s.run * 22)); 
  coils(m, s, f);
}
function board(m, i, r) { const u = m.s / 20, x = XS[i] + BOARD.x + 0.001, k = (z, t, un) => { const y = BOARD.y0 - 0.22, w = 0.602 * 22 * t.length; return `<g transform="${m.g.lay(m.w([x, y, z]), [0, -u, 0], [0, 0, -u])}"><text font-size="22" class="ml-n" x="${F(52.8 - w)}" y="0">${t}</text><text font-size="13.5" class="ml-u" x="57" y="0">${un}</text></g>`; }; return k(BOARD.z1 - 1.02, fmt(r.h[i + 1], 1), 'mm') + k(BOARD.z0 + 0.24, fmt(r.v[i + 1], 1), 'm/s'); }

// the coil on its mandrel, the finished one in front, and the end of the strip that leads down to it
function one(m, dy, r, T, a, full) {
  const k = m.s, g = m.g, [x, z] = COIL, y = HW + dy, c = m.heat(T), Q = { o: m.w([x, y, z]), a: [0, 1, 0], u: [1, 0, 0], v: [0, 0, -1] }; const face = Math.atan2(g.dot(Q.v, g.V), g.dot(Q.u, g.V)); let e = ''; const n = Math.max(1, Math.round((r - RM) / 0.09)); for (let i = 1; i < n; i++) e += m.disc(x, z, RM + ((r - RM) * i) / n);
  const seg = [0, 1, 2, 3].map((i) => { const t = a + (i * Math.PI) / 2; return `M${F(x + Math.cos(t) * 0.09)} ${F(z + Math.sin(t) * 0.09)}L${F(x + Math.cos(t) * 0.35)} ${F(z + Math.sin(t) * 0.35)}`; }).join('');
  return `<g style="${m.hot(T)}">${g.turn(Q, [[-2 * HW * k, r * k], [0, r * k]], face - Math.PI / 2, face + Math.PI / 2, 18)}</g><g transform="${m.xz(y)}"><path class="hl" d="${m.disc(x, z, r)}" style="fill:${c.fill};stroke:${c.edge}"/><path class="hl" d="${e}" style="fill:none;stroke:${c.edge};stroke-opacity:.7"/>${full ? `<path class="ln" style="fill:#8d97a9" d="${m.disc(x, z, RM)}"/>` : `<path class="ln metal" d="${m.disc(x, z, RM)}"/><path class="iso-line" data-tone="hi" data-free="" d="${seg}"/>`}</g>`;
}
const bare = (m) => { const g = m.g, k = m.s, Q = { o: m.w([COIL[0], HW, COIL[1]]), a: [0, 1, 0], u: [1, 0, 0], v: [0, 0, -1] }, t = Math.atan2(g.dot(Q.v, g.V), g.dot(Q.u, g.V)); return g.turn(Q, [[-2 * HW * k, RM * k], [0, RM * k]], t - Math.PI / 2, t + Math.PI / 2, 14); };
function coils(m, s, f) {
  const size = (u) => Math.sqrt(RM * RM + (2.5 * u) / Math.PI), [x, z] = COIL, t = f.after, r = size(f.wound), a = -s.wind / Math.max(RM, r); let o = '', ready = ''; const go = t < 0 ? 0 : OUT * sm(t, 1.9, 4.6);
  const on = f.on.some((p) => p[1] >= f.q.end - 1e-6 && p[1] > p[0]); // the strip reaches the coiler
  if (t < 0 ? f.wound > 0.0005 : go < 0.02) o += one(m, 0, r, TC, a, false); else o += bare(m) + `<g transform="${m.xz(HW)}"><path class="ln metal" d="${m.disc(x, z, RM)}"/><path class="iso-line" data-tone="hi" data-free="" d="${[0, 1, 2, 3].map((i) => { const w = -s.run * 3 + (i * Math.PI) / 2; return `M${F(x + Math.cos(w) * 0.09)} ${F(z + Math.sin(w) * 0.09)}L${F(x + Math.cos(w) * 0.35)} ${F(z + Math.sin(w) * 0.35)}`; }).join('')}"/></g>`;
  if (on && t < 0) { const px = XP + 0.05, dx = px - x, dz = ZC - z, d = Math.hypot(dx, dz), w = Math.atan2(dz, dx) - Math.acos(Math.min(1, r / d)), tx = x + r * Math.cos(w), tz = z + r * Math.sin(w), c = m.heatTones(TC + 8), th = drawn(s.r.h[N]) / 2; o += hlq(m, [[px, HW, ZC + th], [tx, HW, tz + th], [tx, -HW, tz + th], [px, -HW, ZC + th]], c.shade[3], c.edge) + hlq(m, [[px, HW, ZC + th], [tx, HW, tz + th], [tx, HW, tz - th], [px, HW, ZC - th]], c.shade[0], c.edge); }
  const old = t < 0 ? 1 : 1 - sm(t, 0, 0.7); if (go > 0.02) ready = one(m, go, size(1), mix(TC, 560, sm(t, 2, GS)), 0, true); else if (old > 0.01) ready = `<g opacity="${F(old)}">${one(m, OUT, size(1), 560, 0, true)}</g>`;
  m.html('coil', o); m.html('ready', ready); m.move('car', [0, t < 0 ? 0 : -OUT * (sm(t, 0.6, 1.8) - sm(t, 1.9, 4.6)), 0]);
}
const hlq = (m, l, fill, edge) => `<path class="hl" d="${m.poly(l, true)}" style="fill:${fill};stroke:${edge}"/>`;
