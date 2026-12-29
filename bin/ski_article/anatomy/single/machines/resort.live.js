// A ski area over 24 hours: the ground, the clock, what moves and what is said. Used by the build (first picture) and by the page.
// Metres of the model: machines, trees and people are to scale; the distances between them and the height of the mountain are strongly compressed.
// x runs down the valley (screen: right and down), y towards the reader (screen: left and down). z = 0 is the top of the base plate.
export const X1 = 120, Y1 = 76, VAL = 4;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), sm = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); }, mix = (a, b, u) => a + (b - a) * u, TAU = Math.PI * 2, bell = (v, w) => Math.exp(-((v / w) ** 2));
export const rnd = (i, j = 0) => { const v = Math.sin(i * 127.1 + j * 311.7 + 7.3) * 43758.5453; return v - Math.floor(v); };
export const noise = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = sm(0, 1, x - i), v = sm(0, 1, y - j); return mix(mix(rnd(i, j), rnd(i + 1, j), u), mix(rnd(i, j + 1), rnd(i + 1, j + 1), u), v) * 2 - 1; };

// --- the ground
const FALL = [[0, 41], [9, 40.4], [16, 38.6], [26, 34], [38, 27.6], [50, 21.2], [64, 14], [78, 8], [90, 4.8], [98, 4], [120, 4]];
const profile = (x) => { let i = 1; while (i < FALL.length - 1 && FALL[i][0] < x) i++; const s = (k) => (k <= 0 || k >= FALL.length - 1 ? 0 : (FALL[k + 1][1] - FALL[k - 1][1]) / (FALL[k + 1][0] - FALL[k - 1][0])), [a, p] = FALL[i - 1], [b, q] = FALL[i], h = b - a, t = clamp((x - a) / h), t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * p + (t3 - 2 * t2 + t) * h * s(i - 1) + (3 * t2 - 2 * t3) * q + (t3 - t2) * h * s(i); };
export const RUN = [ // two pistes, each a middle line y = c(x), a half width and the stretch of x they cover
  { c: (x) => 24.5 + 6 * Math.sin((TAU * 1.2 * (x - 12)) / 83 - 0.5), w: (x) => 7 - 1.6 * sm(30, 12, x) + sm(80, 95, x), x0: 13, x1: 95 },
  { c: (x) => 55.5 - 9 * sm(30, 12, x) + 1.6 * Math.sin((x - 20) / 11), w: (x) => 4.6 + sm(70, 95, x) * 1.2, x0: 14, x1: 95 }];
const FLAT = [[-9, 27, 14, 50, 40.4, 5], [96, 5, 140, 90, VAL, 5], [19, 63, 38, 90, 27.2, 3.5], [43, 67.5, 53, 90, 19.6, 3]]; // summit shelf, valley floor, reservoir shelf, pump house
export const inside = (r, x, y, d) => { const dx = Math.max(r[0] - x, x - r[2], 0), dy = Math.max(r[1] - y, y - r[3], 0); return 1 - sm(0, d, Math.hypot(dx, dy)); };
const crest = (x) => 6 + 10.5 * Math.exp(-Math.abs(x - 13) / 7.5) + 2 * bell(x - 13, 14) + 2.6 * Math.exp(-Math.abs(x - 27) / 3.5) + 5.2 * bell(x - 41, 12) + 2.4 * Math.exp(-Math.abs(x - 47) / 4) + 3.2 * bell(x - 66, 9) + 1.8 * bell(x - 84, 8) - 3 * sm(80, 100, x);
function raw(x, y) {
  let h = profile(x) + crest(x) * bell(y - 3.2 - 1.2 * Math.sin(x / 7), 9 + 2 * bell(x - 13, 10)) - 0.085 * y * (1 - sm(62, 94, x));
  h -= 3.4 * bell(y - 38.5 - 2 * Math.sin(x / 9), 5.5) * sm(16, 30, x) * (1 - sm(76, 92, x));
  h += 3.6 * bell(y - 55, 9) * (sm(8, 24, x) - sm(36, 47, x)) + 1.6 * bell(x - 67, 7) * bell(y - 53, 10);
  return h;
}
export const rough = (x, y) => { let k = 1; for (const r of RUN) if (x > r.x0 - 4 && x < r.x1 + 6) k *= sm(r.w(x) - 0.5, r.w(x) + 5, Math.abs(y - r.c(x))); for (const f of FLAT) k *= 1 - inside(f, x, y, f[5]); return k; };
export function H(x, y) {
  let h = raw(x, y); const q = rough(x, y);
  if (q > 0.01) { const rock = bell(y - 3, 7) * (1 - sm(70, 96, x)); h += q * (noise(x / 5.5, y / 5.5) * 0.9 + noise(x / 2.3 + 9, y / 2.3) * (0.28 + rock * 0.75) + rock * 1.3 * Math.abs(noise(x / 3.1, 4.7))) - q * 3.4 * bell(y - 9, 6) * (1 - Math.abs(noise(x / 4.2 + 0.12 * y, 2.5))) * (1 - sm(24, 31, x) + sm(46, 52, x) * 0.6) * (1 - sm(70, 90, x)); }
  for (const r of RUN) { const d = Math.abs(y - r.c(x)); if (x > r.x0 - 6 && d < r.w(x) + 5) { const k = (1 - sm(r.w(x) - 0.6, r.w(x) + 5, d)) * sm(r.x0 - 6, r.x0, x) * 0.86; h = mix(h, raw(x, r.c(x)) + (r.c(x) - y) * 0.05, k); } }
  const b = inside([68, 60, 93, 73], x, y, 4); if (b) h = mix(h, mix(11.4, 4.4, sm(66, 94, x) * 0.4 + 0.6 * clamp((x - 66) / 28)), b);
  for (const f of FLAT) { const k = inside(f, x, y, f[5]); if (k) h = mix(h, f[4], k); }
  return Math.max(3.2, h);
}

// the same ground for the moving picture: heights on a net of 1 m, worked out when first needed, in between by proportion
const NET = new Map(), node = (i, j) => { const k = i * 512 + j; let v = NET.get(k); if (v === undefined) NET.set(k, (v = H(i, j))); return v; };
const Q = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j; return (node(i, j) * (1 - u) + node(i + 1, j) * u) * (1 - v) + (node(i, j + 1) * (1 - u) + node(i + 1, j + 1) * u) * v; };

// --- the gondola: one loop of rope between two wheels
export const LINE = 41, GA = 2.6, WX = [7, 107], TOWERS = [20, 36, 53, 70, 87], CABINS = 14, PARK = 4.1;
const RT = [[WX[0], 40.4 + 5.1], [13, 40.4 + 5.1], ...TOWERS.map((x) => [x, H(x, LINE) + 10.6 - 1.5 * (x > 80)]), [101, VAL + 5.1], [WX[1], VAL + 5.1]];
export const ropeZ = (x) => { let i = 1; while (i < RT.length - 1 && RT[i][0] < x) i++; const [a, p] = RT[i - 1], [b, q] = RT[i], t = clamp((x - a) / (b - a)); return mix(p, q, t) - (b - a) * 0.055 * 4 * t * (1 - t) * (b - a > 8 ? 1 : 0); };
const LEN = WX[1] - WX[0], ARC = Math.PI * GA, LOOP = 2 * (LEN + ARC);
function onRope(s) { s = ((s % LOOP) + LOOP) % LOOP; if (s < LEN) return [WX[1] - s, LINE + GA]; s -= LEN; if (s < ARC) { const a = s / GA; return [WX[0] - Math.sin(a) * GA, LINE + Math.cos(a) * GA]; } s -= ARC; if (s < LEN) return [WX[0] + s, LINE - GA]; const a = (s - LEN) / GA; return [WX[1] + Math.sin(a) * GA, LINE - Math.cos(a) * GA]; }

// --- the snow guns: [x, y, run, direction across the slope, kind]
export const FANS = [25, 38, 51, 64, 78].map((x) => [x, RUN[0].c(x) - RUN[0].w(x) - 1.6]), LANCES = [23, 34, 45, 57, 69, 82].map((x) => [x, RUN[1].c(x) + RUN[1].w(x) + 1.3]), GUNS = FANS.length + LANCES.length;

// --- the day. Hours are those of an invented, typical area
export const DAY = { lifts: [8.5, 16.5], sweep: [16.5, 17.4], groom: [17.4, 23], winch: [18, 23.8], guns: [20, 6], blast: [6, 7], check: [7.4, 8.4] };
const within = ([a, b], h) => (a < b ? h >= a && h < b : h >= a || h < b), part = ([a, b], h) => clamp((h - a) / (b - a));
export const night = (h) => 1 - sm(6.6, 8.2, h) + sm(16.4, 18.2, h);
const air = (h) => -4.5 + 4.2 * Math.cos(((h - 14) / 24) * TAU) + 0.6 * Math.cos(((h - 14) / 12) * TAU); // assumed clear winter day at mid height, degrees C
// wet-bulb temperature, the same as wetBulb() in assets/js/ski-phys-core.js; that one calls a second function, which the kit does not carry into the page
const esat = (T) => 6.112 * Math.exp((17.62 * T) / (243.12 + T));
const wetBulb = (T, rh, p = 850) => { const e = (esat(T) * rh) / 100; let lo = -60, hi = T; for (let i = 0; i < 40; i++) { const v = (lo + hi) / 2; if (esat(v) - 6.62e-4 * p * (T - v) * (1 + 0.00115 * v) - e > 0) hi = v; else lo = v; } return (lo + hi) / 2; };
const DAYLONG = 104; // seconds for 24 h

export const clock = (h) => { const m = Math.round(((h + 24) % 24) * 60) % 1440; return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };
export const CONTROLS = [{ type: 'button', key: 'play', label: 'Play the day' }, { type: 'range', key: 'h', label: 'time of day', min: 0, max: 24, step: 0.05, value: 10.5, aria: 'Time of day in hours' },
  { type: 'button', key: 'open', label: 'Open slopes' }, { type: 'button', key: 'sweep', label: 'Last run' }, { type: 'button', key: 'groom', label: 'Grooming' }, { type: 'button', key: 'snow', label: 'Snowmaking' }, { type: 'button', key: 'blast', label: 'Avalanche control' }];
const JUMP = { open: 10.5, sweep: 16.55, groom: 19, snow: 2, blast: 5.95 };
const STILL = { ...JUMP, sweep: 16.95, blast: 6.5 }, UNTIL = { sweep: 17.45, blast: 7.05 }; // two moments run on by themselves and then stop; without motion they are shown at their middle
export const format = (key, v) => clock(v);

export const PARTS = {
  piste: ['Wide run', 'the easy way down, pressed flat and combed every night'],
  steep: ['Steep run', 'the short way down; a groomer cannot hold itself here without a rope'],
  skier: ['Skiers', 'carried up by the rope, pulled down by their own weight'],
  gondola: ['Gondola cabin', 'hangs on a moving rope and lets go of it in the station, so that people can step in slowly'],
  tower: ['Tower', 'carries the rope on two rows of small wheels'],
  station: ['Valley station', 'a big wheel turns the rope around; cabins creep past the platform'],
  top: ['Top station', 'the rope turns round here and goes back down'],
  carpet: ['Moving carpet', 'a belt that carries beginners up at about walking pace, 1.2 m a second'],
  reservoir: ['Reservoir, cut open', 'water stored high up, filled when there is plenty and emptied in cold nights'],
  pump: ['Pump house, cut open', 'pumps push the water through the slope to the guns'],
  pipe: ['Buried pipe', 'carries water under the ground to the guns; the dashes move when it flows'],
  hydrant: ['Hydrant', 'a tap beside the run where a gun gets its water and power'],
  fan: ['Fan gun', 'a fan throws fine drops 20 to 45 m in reality; they freeze on the way'],
  lance: ['Snow lance', 'lets the drops go about 10 m above the ground, so that they have time to freeze while they fall'],
  groomer: ['Groomer', 'the blade in front moves the snow, the tiller behind mills it and leaves the combed lines. About 11 tonnes, blade up to 5.25 m wide'],
  winch: ['Groomer on a winch', 'an 11 mm steel rope, hooked in above the steep part, pulls with up to 45 kilonewtons, the weight of about 4.6 tonnes'],
  anchor: ['Anchor', 'the winch rope is hooked in here'],
  tower2: ['Avalanche tower', 'its box holds up to 12 or 24 charges. One is lowered over the snow and set off from far away, while the slope is closed'],
  slab: ['Avalanche', 'let loose on purpose before opening, so that it cannot surprise anybody later'],
  patrol: ['Ski patrol', 'checks the runs before opening and comes down last, after the lifts have stopped'],
  hut: ['Patrol hut', 'the patrol waits here for calls, with sledges ready outside'],
  garage: ['Garage', 'the groomers stand and are repaired here by day'],
  hotel: ['Hotel', 'by day its guests are out on the snow'],
  cars: ['Car park', 'fills in the morning and empties after the last run'],
  forest: ['Forest', 'spruce, thinner towards the tree line; aisles are cut for runs and rope'],
  ridge: ['Ridge', 'wind loads snow behind it, so avalanches start here'],
  rock: ['Mountain, cut open', 'snow on top, a little soil, then bent layers of rock'],
  dial: ['Clock of the day', 'one round is 24 hours; the rings show when each job is done']
};

export function init(args, phys) { const S = { phys, set: { h: 10.5 }, h: 10.5, t: 0, play: false, rope: 0, v: 0, belt: 0, flow: 0, G: [], worn: [[], []], pile: 0, pan: null, was: 10.5 }; place(S); return S; }
export function act(S, key, still) {
  if (S.until && key !== 'play') S.play = false; S.until = null; if (key === 'play') { if (!still) { S.play = !S.play; return; } const order = Object.values(STILL).sort((a, b) => a - b); S.set.h = order.find((v) => v > S.set.h + 0.01) ?? order[0]; return; }
  S.set.h = (still ? STILL : JUMP)[key]; if (!still && UNTIL[key]) { S.play = true; S.until = UNTIL[key]; } }

// what each groomer does: k = 0..2 work side by side on the wide run, 3 hangs on the winch
const LANE = [-4.4, 0, 4.4], BACK = [0, 10.5, 21];
const HOME = [[99.5, 25], [106.5, 25], [113.5, 25], [98.5, 55.5]];
const WAY = (k, p) => { // p: 0 parked, 1 foot of the run, 2 top of the work
  if (k < 3) { const foot = [92, RUN[0].c(92) + LANE[k] * 0.96]; if (p <= 1) { const u = sm(0, 1, p), a = HOME[k]; return [mix(a[0], foot[0], u), mix(a[1], foot[1], u)]; } const x = mix(92, 18, p - 1); return [x, RUN[0].c(x) + LANE[k] * (RUN[0].w(x) / 7)]; }
  const f = [90, RUN[1].c(90)]; if (p <= 1) return [mix(HOME[3][0], f[0], p), mix(HOME[3][1], f[1], p)]; const x = mix(90, 27, p - 1); return [x, RUN[1].c(x) + 1.7 * Math.sin(p * 9)]; };
export const ANCHOR = [22.5, RUN[1].c(22.5)];
const working = (k, h) => within(k < 3 ? DAY.groom : DAY.winch, h);
function place(S) { // after a jump of the clock: everything where it would be by then
  const h = S.h; S.G = [0, 1, 2, 3].map((k) => { const on = working(k, h), sp = k < 3 ? 74 : 63, d = on ? (h - (k < 3 ? DAY.groom : DAY.winch)[0]) * 16 : 0; let q = on ? 1 + Math.abs(((d / sp + 0.35) % 2) - 1) * 0.94 : 0; if (on && k < 3) q = clamp(q - BACK[k] / 74 * 0.98 + 0.12, 1, 2); return { p: q, dir: 1, a: k < 3 ? Math.PI / 2 : Math.PI, wait: 0 }; });
  S.v = within(DAY.lifts, h) ? 1 : 0; for (const i of [0, 1]) S.worn[i] = Array.from({ length: SEG }, (_, j) => wearAt(i, j, h)); S.pile = pileAt(h); }
export const SEG = 27; // stretches of each run that are combed and worn one by one
const wearAt = (i, j, h) => { const u = 1 - j / SEG; const done = part(i ? DAY.winch : DAY.groom, h); return h < 8.5 ? 0 : h < 17.4 ? sm(8.8, 14.5, h) : (u * 0.9 < done * 1.6 ? 0 : 1); };
const pileAt = (h) => (h >= 20 ? ((h - 20) / 10) : h < 6 ? (h + 4) / 10 : 1 - sm(8.4, 12, h));

export function step(S, dt, jump) {
  if (S.play && dt && S.set.h === S.h) { S.h = (S.h + (dt * 24) / DAYLONG) % 24; if (S.until && S.h >= S.until) { S.h = S.until; S.until = null; S.play = false; } S.set.h = S.h; } else if (Math.abs(S.set.h - S.h) > 1e-6) { S.h = S.set.h % 24; if (S.set.h >= 24) S.set.h = S.h + 0; if (S.until && S.h > S.until) S.until = null; if (Math.abs(S.h - S.was) > 0.3) place(S); jump = true; }
  if (jump && !S.t) place(S);
  const h = S.h; S.was = h; S.t += dt;
  S.v += clamp((within(DAY.lifts, h) ? 1 : 0) - S.v, -dt * 0.8, dt * 0.8); S.rope += S.v * dt * 5; S.belt += S.v * dt * 0.9;
  S.flow += gunsOn(S) ? dt : 0; S.pile += clamp(pileAt(h) - S.pile, -dt, dt);
  S.G.forEach((g, k) => { const on = working(k, h), sp = (k < 3 ? 7 : 4.6) / (g.p > 1 ? (k < 3 ? 74 : 63) : 12); let go = 0;
    if (!on) { if (g.p > 0) { g.p = Math.max(0, g.p - dt * sp * 2.2); go = -1; } }
    else if (g.p < 1) { if (k >= 3 || k === 0 || S.G[k - 1].p > 1 + BACK[1] / 74) { g.p += dt * sp * 1.6; go = 1; } }
    else { const lim = k < 3 ? [1.02 + (2 - k) * (BACK[1] / 74), 1.98 - k * (BACK[1] / 74)] : [1.04, 1.93]; g.p += g.dir * dt * sp; go = g.dir; if (g.p > lim[1]) g.dir = -1; else if (g.p < lim[0]) g.dir = 1; }
    const e = 0.01, a = WAY(k, g.p - e), b = WAY(k, g.p + e), want = g.p <= 0.03 ? (k < 3 ? Math.PI / 2 : Math.PI) : Math.atan2(b[1] - a[1], b[0] - a[0]) + (go < 0 || (!go && g.dir < 0) ? Math.PI : 0); let d = want - g.a; d = Math.atan2(Math.sin(d), Math.cos(d)); g.a += jump ? d : clamp(d, -dt * 2.6, dt * 2.6);
    if (on && g.p > 1) { const i = k < 3 ? 0 : 1, x = WAY(k, g.p)[0], j = Math.floor(((x - RUN[i].x0) / (RUN[i].x1 - RUN[i].x0)) * SEG); for (const q of [j, j + 1]) if (S.worn[i][q] !== undefined) S.worn[i][q] = Math.max(0, S.worn[i][q] - dt * 2.4); }
  });
  if (within([8.5, 17.4], h)) for (const i of [0, 1]) S.worn[i] = S.worn[i].map((w, j) => Math.max(w, wearAt(i, j, h)));
}
const gunsOn = (S) => { const h = S.h; if (!within(DAY.guns, h)) return 0; return clamp(Math.floor((h >= 20 ? h - 20 : h + 4) * 9) + 1, 0, h < 6 && h > 5.4 ? Math.ceil((6 - h) * 18) : GUNS); };
const liftsOn = (S) => (within(DAY.lifts, S.h) ? 2 : 0), out = (S) => S.G.filter((g) => g.p > 0.05).length;

export function read(S) {
  const h = S.h, T = air(h), g = gunsOn(S), wb = wetBulb(T, 75);
  const say = h < 5.4 ? 'The coldest hours belong to the <b>snow guns</b>. Water runs down from the reservoir through the buried pipe, and piles of new snow grow beside the runs.'
    : h < 6 ? 'The guns are switched off one after the other. The mountain has to be empty for what comes next.'
    : h < 7 ? 'Before dawn a charge goes off on the ridge. Loose snow slides now, <b>while nobody is below it</b>.'
    : h < 8.5 ? 'First light. The <b>patrol</b> rides both runs and looks for ice, holes and loose snow before anybody else may.'
    : h < 9.4 ? 'The rope starts to turn. The first skiers find the combed snow still untouched.'
    : h < 15 ? 'The mountain earns its money. Skiers ride up on the rope and scrape the combed lines away, <b>turn by turn</b>.'
    : h < 16.5 ? 'The light goes and the snow is worn. The car park starts to empty.'
    : h < 17.4 ? 'The lifts stand still. The patrol comes down last and <b>sweeps the runs empty</b>, so nobody is left behind.'
    : h < 20 ? 'The <b>groomers</b> leave the garage and work side by side. On the steep run one hangs on a steel rope.'
    : h < 23.8 ? 'It is cold enough now. The first <b>snow guns</b> start while the last groomers finish the runs.'
    : 'The groomers are back. Combed snow needs about <b>eight quiet hours</b> to set hard before the first ski cuts it.';
  return { cells: [['time', clock(h)], ['air on the slope', `${T.toFixed(0).replace('-', '−')} °C`], ['lifts running', `${liftsOn(S)} of 2`], ['groomers out', `${out(S)} of 4`], ['snow guns on', `${g} of ${GUNS}`]], say, status: g ? `wet bulb ${wb.toFixed(1).replace('-', '−')} °C: what a wet drop feels at 75 % humidity` : out(S) ? 'grooming' : within(DAY.lifts, h) ? 'open' : 'closed', buttons: { play: { label: S.play ? 'Stop the clock' : 'Play the day' } } };
}

// phone: the view goes where the work is
export function pan(S) { const h = S.h, k = gunsOn(S) && out(S) < 2 ? [-13, 3] : within(DAY.blast, h) ? [2, -12] : within([7.2, 9], h) ? [6, 0] : within(DAY.groom, h) && out(S) ? (() => { const p = WAY(0, S.G[0].p); return [(p[0] - p[1]) * 0.7071 - 22, clamp((p[0] + p[1]) * 0.3536 - Q(...p) * 0.866 - 10, -18, 18)]; })() : [14, 6]; const g = [clamp(k[0], -16, 40), clamp(k[1], -14, 18)]; if (!S.pan) S.pan = g; else S.pan = S.pan.map((v, i) => v + (g[i] - v) * 0.025); return S.pan; }

// --- drawing
const f1 = (v) => String(Math.round(v * 10) / 10);
export function draw(m, S) {
  const h = S.h, n = night(h), g = m.g, P3 = (p) => m.S(p), PL = (pts, c) => m.poly(pts, c), G3 = (x, y, d = 0) => [x, y, Q(x, y) + d];
  slider(S); const keep = (k, v, fn) => { const o = (S.kept ??= {}); if (o[k] !== v) { o[k] = v; fn(); } }; // slow parts are drawn again only when they have changed
  m.attr('sky', 'fill-opacity', (n * 0.2).toFixed(3)); m.attr('stars', 'opacity', (n * 0.95).toFixed(2)); m.attr('dark', 'fill-opacity', (n * 0.13).toFixed(3));
  for (const k of ['win0', 'win1']) m.attr(k, 'fill', shade('#c3ccda', k === 'win1' ? '#ffffff' : '#46536e', n));
  m.attr('beam', 'opacity', (n * 0.9).toFixed(2));
  for (const i of [0, 1]) for (let j = 0; j < SEG; j++) { const w = Math.round(S.worn[i][j] * 10) / 10; if ((S.kept ??= {})[i * 100 + j] === w) continue; S.kept[i * 100 + j] = w; m.attr(`co${i}_${j}`, 'opacity', (1 - w * 0.85).toFixed(1)); m.attr(`tr${i}_${j}`, 'opacity', w.toFixed(1)); }
  // the rope and its cabins
  for (let i = 0; i < CABINS; i++) { const [x, y] = onRope(S.rope + (i * LOOP) / CABINS), near = y > LINE, z = ropeZ(x); m.move(`cn${i}`, [x, y, z]); m.move(`cf${i}`, [x, y, z]); m.attr(`cn${i}`, 'visibility', near ? 'visible' : 'hidden'); m.attr(`cf${i}`, 'visibility', near ? 'hidden' : 'visible'); }
  { const d = f1(-(S.rope * m.s * g.k) % 12); m.attr('ropeN', 'stroke-dashoffset', f1(-d)); m.attr('ropeF', 'stroke-dashoffset', d); }
  // water in pipes
  const on = gunsOn(S), dash = f1(-(S.flow * 14) % 12); m.attr('wet', 'stroke-dashoffset', dash); m.attr('wet2', 'stroke-dashoffset', dash); m.attr('wet', 'opacity', on ? 1 : 0.35); m.attr('wet2', 'opacity', on ? 1 : 0.3);
  { const lvl = 0.95 - 0.42 * clamp(S.pile) * (h > 18 || h < 8 ? 1 : 0) - (h >= 8 && h <= 18 ? 0.42 * (1 - sm(8, 17, h)) : 0); keep('pond', lvl.toFixed(2), () => { m.html('pond', pond(m, lvl)); m.html('pondcut', pondCut(m, lvl)); }); }
  // skiers of the day; the patrol closes behind them and opens before them
  const people = [[], []], sweep = part(DAY.sweep, h), first = part([8.55, 9.3], h), N = [26, 15], cnt = h > 8.5 && h < 17.4 ? 0.35 + 0.65 * sm(8.6, 10.5, h) * (1 - 0.55 * sm(14.6, 16.4, h)) : 0;
  for (const i of [0, 1]) { const R = RUN[i], span = R.x1 - R.x0 - 1; for (let j = 0; j < N[i]; j++) { if (j >= N[i] * cnt) continue; const T = (i ? 12 : 15) * (0.85 + rnd(j, i) * 0.5), u = (S.t / T + rnd(j, 3 + i)) % 1; if (u > first || u < sweep * 1.04) continue; people[i].push(rider(R, u, span, j + i * 50, S.t, 0.62)); }
    const pa = h >= DAY.sweep[0] && h < DAY.sweep[1] ? sweep : h >= DAY.check[0] && h < DAY.check[1] ? part(DAY.check, h) : -1; if (pa >= 0) for (const q of i ? [0] : [-1, 1]) people[i].push({ ...rider(R, clamp(pa + q * 0.012), span, 90 + q, S.t, 0.18, q * 0.45), patrol: true }); }
  m.html('ski0', crowd(m, people[0])); m.html('ski1', crowd(m, people[1]));
  // beginners on their carpet and beside it
  { const c = [], lif = within(DAY.lifts, h); if (cnt) for (let j = 0; j < 7; j++) { const u = (S.belt / 20 + j / 7) % 1, x = mix(CARPET[1], CARPET[0], u); if (j < 7 * cnt + 1 && lif) c.push({ p: G3(x, CARPET[2], 0.25), a: Math.PI, lean: 0, still: true }); } if (cnt) for (let j = 0; j < 6; j++) { if (j > 6 * cnt) continue; const u = (S.t / 17 + rnd(j, 8)) % 1; if (u < sweep || u > first) continue; const x = mix(70, 91, u), y = 68 + 2.6 * Math.sin(u * 14 + j * 2) + (j % 3) - 0.6; c.push({ p: G3(x, y), a: Math.atan2(2.6 * 14 * Math.cos(u * 14 + j * 2), 21), lean: 0.1 }); } m.html('ski2', crowd(m, c.sort((a, b) => a.p[0] + a.p[1] - b.p[0] - b.p[1]))); m.attr('belt', 'stroke-dashoffset', f1((S.belt * m.s * g.k * 0.8) % 7)); }
  // groomers
  const drv = S.G.map((q, k) => { const p = WAY(k, q.p); return { k, p, a: q.a, q: q.p, z: p[0] + p[1] }; });
  m.html('gro0', drv.filter((d) => d.k < 3).sort((a, b) => a.z - b.z).map((d) => groomer(m, d, n)).join('')); m.html('gro1', groomer(m, drv[3], n));
  // guns
  keep('pile', S.pile.toFixed(2), () => { m.html('mound0', FANS.map(([x, y], j) => heap(m, x + 2, y + 6.2, 2.7, S.pile * 1.7, j)).join('')); m.html('mound1', LANCES.map(([x, y], j) => heap(m, x + 0.6, y - 3.2, 2, S.pile * 1.35, j + 9)).join('')); });
  let a = '', b = '', va = '', vb = ''; for (let j = 0; j < GUNS; j++) { if (orderOf(j) >= on) continue; const fan = j < FANS.length, q = fan ? FANS[j] : LANCES[j - FANS.length], r = plume(m, q, fan, S.t, j); if (fan) { a += r[0]; va += r[1]; } else { b += r[0]; vb += r[1]; } }
  m.attr('fog0', 'd', a || 'M0 0'); m.attr('veil0', 'd', va || 'M0 0'); m.attr('fog1', 'd', b || 'M0 0'); m.attr('veil1', 'd', vb || 'M0 0');
  m.html('slab', slab(m, h, S.t));
  // cars come and go
  for (let j = 0; j < CARS; j++) { const come = 7.8 + rnd(j, 21) * 2, go = 15 + rnd(j, 22) * 3; m.attr(`car${j}`, 'opacity', (j % 7 === 4 ? 1 : clamp((h - come) * 4) * (1 - clamp((h - go) * 4))).toFixed(2)); }
  { const t = (h / 24) * TAU, c = m.args.dial; const q = (r, w) => { const u = t + w + Math.PI / 4; return [c[0] + Math.cos(u + Math.PI) * r, c[1] + Math.sin(u + Math.PI) * r, c[2] + 0.35]; }; m.attr('hand', 'd', PL([q(2, -0.6), q(15.6, 0), q(2, 0.6), q(3.2, Math.PI)], true)); }
}
export const CARS = 12, CARPET = [70, 91, 62.6];
const orderOf = (j) => (j * 4) % GUNS;
const shade = (a, b, u) => { const p = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), x = p(a), y = p(b); return '#' + x.map((v, i) => Math.round(mix(v, y[i], u)).toString(16).padStart(2, '0')).join(''); };
function slider(S) { if (typeof document === 'undefined') return; if (!S.box) S.box = [...document.querySelectorAll('.stl-one[data-machine=resort]')].find((r) => r.figure?.state === S)?.querySelector('input[data-c=h]'); const e = S.box; if (!e || !S.play && Math.abs(e.value - S.set.h) < 0.03) return; const v = (Math.round(S.set.h * 20) / 20).toFixed(2); if (S.shown === v) return; S.shown = v; e.value = v; e.nextElementSibling.textContent = clock(S.h); e.setAttribute('aria-valuetext', clock(S.h)); }

// one person on skis: where, which way, how far leaning
function rider(R, u, span, seed, t, wide, fix) { const at = (v) => { const x = R.x0 + 1 + v * span, k = 7 + rnd(seed, 5) * 5; return [x, R.c(x) + (fix !== undefined ? fix : (rnd(seed, 6) - 0.5) * 0.7) * R.w(x) * 0.8 + Math.sin(v * k * TAU + seed) * R.w(x) * wide * (0.35 + rnd(seed, 7) * 0.35)]; }, a = at(u), b = at(u + 0.004), c = at(u + 0.012); const h1 = Math.atan2(b[1] - a[1], b[0] - a[0]), h2 = Math.atan2(c[1] - b[1], c[0] - b[0]); return { p: [a[0], a[1], Q(a[0], a[1])], a: h1, lean: clamp((h2 - h1) * 3.2, -0.55, 0.55) }; }
function crowd(m, list) { let ski = '', leg = '', body = '', pb = '', head = ''; for (const { p: [x, y, z], a, lean, patrol, still } of list) { const c = Math.cos(a), s = Math.sin(a), l = still ? 0.75 : 0.95, q = (f, r, u) => [x + c * f - s * r, y + s * f + c * r, z + u], zf = still ? [z, z] : [Q(x + c * l, y + s * l), Q(x - c * l, y - s * l)];
    for (const r of [-0.2, 0.2]) ski += m.poly([[x + c * l - s * r, y + s * l + c * r, zf[0] + 0.05], [x - c * l - s * r, y - s * l + c * r, zf[1] + 0.05]]); const w = lean * 0.9; leg += m.poly([q(0, 0, 0.1), q(-0.05, w * 0.55, 0.75)]); const t = m.poly([q(-0.02, w * 0.6, 0.8), q(0.14, w, 1.32)]); if (patrol) pb += t; else body += t; if (!still) ski += m.poly([q(0.25, w + 0.42, 1), q(-0.5, w + 0.55, 0.35)]); head += m.poly([q(0.18, w * 1.08, 1.68), q(0.181, w * 1.08, 1.68)]); }
  return `<path class="rs-ski" data-n="skier" d="${ski}"/><path class="rs-leg" data-n="skier" d="${leg}"/><path class="rs-body" data-n="skier" d="${body}"/><path class="rs-pat" data-n="patrol" d="${pb}"/><path class="rs-head" d="${head}"/>`; }

// a body with a convex outline (along, up) pushed sideways, in a frame that follows the slope
function groomer(m, { k, p: [x, y], a, q }, n) {
  const g = m.g, c = Math.cos(a), s = Math.sin(a), z0 = Q(x, y), up1 = (Q(x + c * 2.4, y + s * 2.4) - Q(x - c * 2.4, y - s * 2.4)) / 4.8, up2 = (Q(x - s * 2, y + c * 2) - Q(x + s * 2, y - c * 2)) / 4, F = g.unit([c, s, up1]), L0 = [-s, c, up2], U = g.unit(g.cross(F, L0)), L = g.cross(U, F), at = (f, r, u) => [x + F[0] * f + L[0] * r + U[0] * u, y + F[1] * f + L[1] * r + U[1] * u, z0 + F[2] * f + L[2] * r + U[2] * u];
  const parts = [], body = (prof, r0, r1, o = {}) => { const mid = [prof.reduce((t, v) => t + v[0], 0) / prof.length, (r0 + r1) / 2, prof.reduce((t, v) => t + v[1], 0) / prof.length]; let d = '', edge = ''; const face = (pts, nv) => { if (g.dot(nv, g.V) <= 0.001) return; const e = m.poly(pts, true); d += `<path class="${g.tone(nv) === 4 ? 'iso-top' : 'iso-shade'}" data-shade="${Math.min(3, g.tone(nv))}" d="${e}"/>`; edge += e; };
    prof.forEach((v, i) => { const w = prof[(i + 1) % prof.length], df = w[0] - v[0], du = w[1] - v[1], nv = g.add(g.mul(F, du), g.mul(U, -df)); face([at(v[0], r0, v[1]), at(w[0], r0, w[1]), at(w[0], r1, w[1]), at(v[0], r1, v[1])], nv); }); face(prof.map((v) => at(v[0], r0, v[1])), g.mul(L, -1)); face(prof.map((v) => at(v[0], r1, v[1])), L);
    parts.push([g.dot(at(...mid), g.V) + (o.b || 0), d + `<path class="iso-line" data-tone="${o.tone || 'mid'}" d="${edge}"/>` + (o.over ? o.over() : '')]); }, bx = (f0, u0, f1, u1) => [[f0, u0], [f1, u0], [f1, u1], [f0, u1]]; // outline runs so that its normals look out
  const glass = (pts, nv) => (g.dot(nv, g.V) > 0.02 ? `<path class="rs-glass" d="${m.poly(pts.map((v) => at(...v)), true)}"/>` : ''), side = (r) => (r > 0 ? L : g.mul(L, -1));
  for (const e of [-1, 1]) { const r0 = e < 0 ? -2.1 : 0.85, r1 = e < 0 ? -0.85 : 2.1, o = e < 0 ? r0 : r1; body([[-2.6, 0.45], [-2.1, 0], [2.1, 0], [2.7, 0.5], [2.35, 1.02], [-2.3, 1.02]], r0, r1, { tone: 'hi', over: () => (g.dot(side(e), g.V) > 0 ? `<path class="rs-tread" d="${[-1.9, -0.95, 0, 0.95, 1.9].map((f) => m.poly([0, 1, 2, 3, 4, 5].map((i) => at(f + 0.33 * Math.cos((i * TAU) / 6), o, 0.45 + 0.33 * Math.sin((i * TAU) / 6))), true)).join('')}"/>` : '') + `<path class="rs-tread" d="${[-1.8, -1.2, -0.6, 0, 0.6, 1.2, 1.8].map((f) => m.poly([at(f, r0, 1.03), at(f, r1, 1.03)])).join('')}"/>` }); }
  body(bx(-2.3, 0.4, 2.3, 1.05), -0.85, 0.85, { tone: 'lo' }); body(bx(-2.5, 1.06, -0.25, 1.95), -1.45, 1.45, { over: () => `<path class="rs-tread" d="${[-2.1, -1.8, -1.5, -1.2].map((f) => m.poly([at(f, -1, 1.96), at(f, 1, 1.96)])).join('')}"/>` });
  body([[-0.2, 1.06], [2, 1.06], [2.1, 1.75], [1.15, 3.05], [-0.1, 3.05]], -1.35, 1.35, { tone: 'hi', b: 0.4, over: () => [-1, 1].map((e) => glass([[0.1, e * 1.35, 1.8], [1.85, e * 1.35, 1.8], [1, e * 1.35, 2.85], [0.1, e * 1.35, 2.85]], side(e))).join('') + glass([[2.04, -1.15, 1.85], [2.04, 1.15, 1.85], [1.25, 1.15, 2.92], [1.25, -1.15, 2.92]], g.add(F, g.mul(U, 0.7))) });
  body(bx(2.6, 0.5, 3.3, 0.8), -0.9, 0.9, { tone: 'lo' }); body([[3.25, 0], [3.75, 0.02], [3.5, 0.5], [3.7, 1.2], [3.35, 1.2]], -2.62, 2.62, { tone: 'hi' });
  body(bx(-3.4, 0.45, -2.5, 0.75), -0.9, 0.9, { tone: 'lo' }); body([[-4.5, 0], [-3.4, 0], [-3.4, 0.6], [-4.2, 0.7]], -2.75, 2.75, {}); body(bx(-5.3, 0, -4.5, 0.14), -2.8, 2.8, { tone: 'lo', over: () => `<path class="rs-tread" d="${Array.from({ length: 12 }, (_, i) => -2.6 + i * 0.47).map((r) => m.poly([at(-5.3, r, 0.15), at(-4.5, r, 0.15)])).join('')}"/>` });
  let rope = ''; if (k === 3) { body(bx(-2, 1.96, -0.9, 2.7), -0.55, 0.55, { b: 0.6 }); const A = ANCHOR; if (q > 1.03) { const e = at(-1.4, 0, 3.4), pts = Array.from({ length: 15 }, (_, i) => { const u = i / 14, X = mix(e[0], A[0], u), Y = mix(e[1], A[1], u); return [X, Y, Math.max(Q(X, Y) + 0.12, mix(e[2], Q(...A) + 1.1, u) - 2 * u * (1 - u))]; }); rope = `<path class="rs-rope" data-n="winch" d="${m.poly(pts)}"/>`; } body([[-1.7, 2.7], [-1.1, 2.7], [-1.25, 3.5], [-1.55, 3.5]], -0.18, 0.18, { b: 1, tone: 'hi' }); }
  let lamp = ''; if (n > 0.05 && q > 0.05) { const cone = (d0, d1, w0, half, b) => { const pts = [[b * d0, -w0]]; for (let i = 0; i <= 10; i++) { const v = (-1 + i / 5) * half, l = d0 + (d1 - d0) * (0.72 + 0.28 * Math.cos((v / half) * 1.5)); pts.push([b * l * Math.cos(v), l * Math.sin(v) + w0 * 0.6 * Math.sign(v)]); } pts.push([b * d0, w0]); return m.poly(pts.map(([f, r]) => { const X = x + c * f - s * r, Y = y + s * f + c * r; return [X, Y, Q(X, Y) + 0.05]; }), true); }; lamp = `<g opacity="${n.toFixed(2)}">${[[12.5, 0.4], [10.6, 0.34], [8.6, 0.27]].map(([l, w]) => `<path class="rs-lamp" d="${cone(3.7, l, 1.7, w, 1)}"/>`).join('')}<path class="rs-lamp" d="${cone(5.2, 8.6, 1.7, 0.3, -1)}"/></g>`; }
  parts.sort((a, b) => a[0] - b[0]); return `<g data-n="${k === 3 ? 'winch' : 'groomer'}">${lamp}${rope}${parts.map((v) => v[1]).join('')}</g>`;
}

// new snow under a gun: a low heap that grows through the night
function heap(m, x, y, r, t, seed) { if (t < 0.08) return ''; const g = m.g, c = Q(x, y), dome = (q, a) => { const w = r * (1 + 0.1 * Math.sin(a * 3 + seed)) * q, X = x + Math.cos(a) * w * 1.25, Y = y + Math.sin(a) * w; return m.S([X, Y, mix(Q(X, Y), c + t, Math.sqrt(1 - q * q))]); }, ring = (q, a0, a1, n) => Array.from({ length: n + 1 }, (_, i) => dome(q, a0 + ((a1 - a0) * i) / n));
  const all = [1, 0.85, 0.65, 0.4].flatMap((q) => ring(q, 0, TAU, 20)).sort((a, b) => a[0] - b[0] || a[1] - b[1]), cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), half = (l) => l.reduce((s, p) => { while (s.length > 1 && cr(s[s.length - 2], s[s.length - 1], p) <= 0) s.pop(); s.push(p); return s; }, []), hull = [...half(all).slice(0, -1), ...half([...all].reverse()).slice(0, -1)], moon = (q, w) => g.path([...ring(1, -0.8 - w, -0.8 + w, 12), ...Array.from({ length: 13 }, (_, i) => { const v = 1 - i / 6; return dome(1 - q * (1 - v * v), -0.8 + v * w); })], true);
  let d = ''; for (let i = 0; i < 22; i++) { const p = dome(Math.sqrt(rnd(i, seed + 40)) * 0.9, rnd(i, seed) * TAU); d += `M${f1(p[0])} ${f1(p[1])}h.01`; } return `<path class="rs-heap" d="${g.path(hull, true)}"/><path class="rs-heapsh" d="${moon(0.55, 1.5)}"/><path class="rs-heapsh" d="${moon(0.3, 1.2)}"/><path class="rs-dot" d="${d}"/>`; }

// drops on their way: from the nozzle across the run
function plume(m, [x, y], fan, t, seed) { const z = Q(x, y), e = fan ? 1 : -1, n = fan ? 96 : 60, o = [x + (fan ? 0.4 : 0.2), y + e * (fan ? 1.5 : 1.3), z + (fan ? 3.75 : 9.2)], v = fan ? 10.4 : 3, end = fan ? 1.9 : 2.6; let d = ''; const at = (u, r1, r2) => { const T = u * end, X = o[0] + (fan ? 1.6 : 1.1) * T * 0.8 + r1 * (0.25 + T * (fan ? 1.75 : 1.05)), Y = o[1] + e * (v * T * (1 - 0.17 * T)), Z = o[2] + (fan ? 3.6 * T - 2.25 * T * T : -0.5 * T - 1.05 * T * T) + r2 * (0.15 + T * (fan ? 1.25 : 0.8)); return [X, Y, Math.max(Z, Q(X, Y) + 0.1)]; };
  for (let i = 0; i < n; i++) { const u = (t / end / (1 + rnd(i, seed) * 0.4) * 0.8 + rnd(i, seed + 3)) % 1, p = m.S(at(u, rnd(i, seed + 5) * 2 - 1, rnd(i, seed + 7) * 2 - 1)); d += `M${f1(p[0])} ${f1(p[1])}h.01`; } const U = [0, 0.15, 0.35, 0.6, 0.85, 1]; return [d, m.poly([...U.map((u) => at(u, -0.7, 0.75)), ...U.reverse().map((u) => at(u, 0.7, -0.75))], true)]; }

// avalanche control: flash at the tower, a slab breaks loose and slides out above the run
export const TOWER2 = [38, 4.2], SLAB = { x: [32, 45], y: [8.2, 12.4], run: 7.2 };
function slab(m, h, t) {
  if (h < 5.9 || h > 9.6) return ''; const u = part([6.12, 6.75], h), fade = 1 - sm(7.6, 9.6, h), e = u < 1 ? 1 - (1 - u) ** 2 : 1, G3 = (x, y, d = 0.08) => [x, y, Q(x, y) + d]; let o = '';
  const flash = part([6, 6.16], h); if (flash > 0 && flash < 1) { const c = m.S([TOWER2[0], TOWER2[1] + 2.6, Q(...TOWER2) + 5.4]); for (const k of [0, 0.35]) { const r = Math.max(0, flash - k) * 46; if (r) o += `<circle class="rs-ring" cx="${f1(c[0])}" cy="${f1(c[1])}" r="${f1(r)}" opacity="${(1 - flash).toFixed(2)}"/>`; } let d = ''; for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU, r = 5 + flash * 12, l = 4 + 5 * (i % 2); d += `M${f1(c[0] + Math.cos(a) * r)} ${f1(c[1] + Math.sin(a) * r)}l${f1(Math.cos(a) * l)} ${f1(Math.sin(a) * l)}`; } o += `<path class="rs-flash" d="${d}"/>`; }
  if (h < 6.1) return o; const crown = Array.from({ length: 14 }, (_, i) => { const x = mix(SLAB.x[0], SLAB.x[1], i / 13); return [x, SLAB.y[0] + 1.5 * ((i / 6.5 - 1) ** 2) + (rnd(i, 60) - 0.5) * 0.9]; });
  const low = SLAB.y[1] + 0.6 + e * 4.6, side = (x, v) => [mix(39.6, x, 1 - 0.3 * v), 0], bed = [...crown.map(([x, y]) => G3(x, y)), ...[0.25, 0.5, 0.75, 1].map((v) => G3(side(SLAB.x[1], v)[0], mix(crown[13][1], low, v))), ...Array.from({ length: 9 }, (_, i) => { const x = mix(side(SLAB.x[1], 1)[0], side(SLAB.x[0], 1)[0], i / 8); return G3(x, low + 1.3 * Math.sin((i / 8) * Math.PI) + (rnd(i, 72) - 0.5) * 0.7); }), ...[0.75, 0.5, 0.25].map((v) => G3(side(SLAB.x[0], v)[0], mix(crown[0][1], low, v)))]; let streak = ''; for (let i = 0; i < 34; i++) { const x = mix(SLAB.x[0] + 0.6, SLAB.x[1] - 0.6, rnd(i, 73)), v0 = rnd(i, 74) * 0.7, v1 = v0 + 0.12 + rnd(i, 75) * 0.2, y0 = SLAB.y[0] + 1.6; streak += m.poly([v0, v1].map((v) => G3(side(x, v)[0], mix(y0, low, v)))); }
  o += `<g opacity="${fade.toFixed(2)}"><path class="rs-bed" d="${m.poly(bed, true)}"/><path class="rs-tread" d="${streak}"/><path class="rs-crown" d="${m.poly(crown.map(([x, y]) => G3(x, y, 0.55)))}${crown.map(([x, y]) => m.poly([G3(x, y, 0.55), G3(x, y, 0)])).join('')}"/></g>`;
  let blocks = '', puffs = ''; const cloud = []; for (let i = 0; i < 46; i++) { const x0 = mix(SLAB.x[0] + 1, SLAB.x[1] - 1, rnd(i, 61)), y0 = mix(SLAB.y[0] + 1, SLAB.y[1], rnd(i, 62)), k = 0.55 + rnd(i, 63) * 0.5, y = y0 + e * SLAB.run * k, x = mix(x0, 38.5 + (x0 - 38.5) * 0.85 + 1.8, e), r = 0.28 + rnd(i, 64) * 0.5, z = Q(x, y) + r * 0.6, a = rnd(i, 65) * 3 + e * 4; blocks += m.poly([0, 1, 2, 3, 4].map((j) => [x + r * Math.cos(a + (j * TAU) / 5), y + r * Math.sin(a + (j * TAU) / 5) * 0.7, z + r * 0.6 * Math.sin(a * 2 + j * 2)]), true); }
  if (u < 1 || h < 7) { const q = u < 1 ? 1 : 1 - part([6.75, 7], h); for (let i = 0; i < 22; i++) { const w = rnd(i, 66), x = mix(33, 45, w) + e * 1.5, y = SLAB.y[1] + e * (SLAB.run - 2 + 2.6 * rnd(i, 67)) - 1, c = m.S(G3(x, y, 0.5 + rnd(i, 68) * 2.4 * e)), r = (3 + 11 * Math.sin(Math.min(1, u * 1.2) * 1.57) * (0.5 + rnd(i, 69) * 0.6)); cloud.push([...c, Math.max(1, r)]); } const ball = (d, cls) => cloud.map(([a, b, r]) => `<circle class="${cls}" cx="${f1(a)}" cy="${f1(b)}" r="${f1(Math.max(0.3, r - d))}"/>`).join(''); puffs = `<g opacity="${q.toFixed(2)}">${ball(0, 'rs-puff')}${ball(0.5, 'rs-puff2')}<path class="rs-curl" d="${cloud.map(([a, b, r]) => `M${f1(a - r * 0.55)} ${f1(b + r * 0.1)}a${f1(r * 0.6)} ${f1(r * 0.6)} 0 0 1 ${f1(r * 0.8)} ${f1(-r * 0.45)}`).join('')}"/></g>`; }
  return `<g data-n="slab">${o}<g opacity="${fade.toFixed(2)}"><path class="rs-block" d="${blocks}"/></g>${puffs}</g>`;
}

// the reservoir: water surface behind the cut, and the water in the cut face. lvl 0 empty … 1 full
export const POND = { x0: 20.4, x1: 36.6, top: 27.2, deep: 5.2, back: 65.4 };
const shoreX = (z) => { const u = clamp((POND.top - z) / POND.deep); return [POND.x0 + 3.6 * u, POND.x1 - 3.6 * u]; };
export function shore(z, n = 26) { const [a, b] = shoreX(z), u = clamp((POND.top - z) / POND.deep), back = POND.back + 3.4 * u, c = (a + b) / 2, r = (b - a) / 2, pts = []; for (let i = 0; i <= n; i++) { const t = (i / n) * Math.PI, q = 2 / 3; pts.push([c - Math.sign(Math.cos(t)) * Math.abs(Math.cos(t)) ** q * r, Y1 - Math.sin(t) ** q * (Y1 - back), z]); } return pts; }
function pond(m, lvl) { const z = POND.top - POND.deep * (1 - lvl) - 0.4, s = shore(z); let r = ''; for (let i = 0; i < 9; i++) { const x = mix(s[0][0] + 2, s[26][0] - 4, rnd(i, 80)), y = mix(POND.back + 3.4, Y1 - 0.8, rnd(i, 81)); r += m.poly([[x, y, z], [x + 1.6, y, z]]); } return `<path class="rs-water" d="${m.poly(s, true)}"/><path class="rs-ripple" d="${r}"/>`; }
function pondCut(m, lvl) { const z = POND.top - POND.deep * (1 - lvl) - 0.4, [a, b] = shoreX(z), [c, d] = shoreX(POND.top - POND.deep); return `<path class="rs-deep" d="${m.poly([[a, Y1, z], [b, Y1, z], [d, Y1, POND.top - POND.deep], [c, Y1, POND.top - POND.deep]], true)}"/>`; }
