// Truth for the drum-roaster figure ("roaster"). Every number the page shows comes from here.
// Pure module: no DOM. build.mjs imports it, draws the curve strip from it and inlines it into the page.
//
// These are TYPICAL values for one medium roast of a ~15 kg batch on a shop drum roaster (Probat / Giesen
// style), not a measurement of one machine. Where they come from:
//   [SR]  Schenker S., Rothgerber T. (2017) "Coffee roast chemistry / roasting" in Folmer B. (ed.),
//         The Craft and Science of Coffee, Academic Press, ch. 11: phases (drying, Maillard / browning,
//         development), first crack ~ 196 °C, second crack ~ 224 °C, moisture ~ 10-12 % green to ~ 1.5-3 %
//         roasted, mass loss 12-20 % with roast degree, volume +50-100 %.
//   [IV]  Illy A., Viani R. (2005) Espresso Coffee: The Science of Quality, 2nd ed., ch. 6 (roasting):
//         weight loss 14-20 % for commercial roasts (lighter shop roasts ~ 12-16 %), bean volume +50-80 %.
//   [RAO] Rao S. (2014) The Coffee Roaster's Companion: turning point ~ 1:00-2:00, rate of rise falling
//         through the roast, development time ~ 15-25 % of the roast after first crack.
//   [SCA] Specialty Coffee Association roasting curriculum (Roaster Foundations): charge ~ 180-220 °C,
//         yellowing ~ 150-160 °C at ~ 4-5 min, first crack ~ 8-9 min on an 11-12 min roast, cool to near
//         room temperature within ~ 4 min.
// The bean temperature (BT) is what a probe in the bean mass reads; before the turning point it reads the
// hot drum air and metal, which is why the curve starts high and falls (RAO, SCA).

// ---------- the batch and the machine (typical) ----------
export const BATCH = {
  kg: 15, // shop roaster class, e.g. Probat P12/P25, Giesen W15 (manufacturer class names)
  moistureGreen: 11, // % wet basis, typical washed arabica 10-12 % (SR; ISO 6673 range 8-12.5)
  drumRpm: 50, // drums of this size turn at ~ 45-60 rpm (manufacturer data, typical)
};

// ---------- times, seconds from charge ----------
export const T = {
  pre: -30, // the slider starts with the batch in the hopper, drum preheated
  charge: 0,
  tp: 90, // turning point ~ 1:30 (RAO)
  dryEnd: 270, // yellowing, end of drying ~ 4:30 (SCA)
  fc: 525, // first crack starts ~ 8:45 (SCA)
  fcEnd: 585, // the cracks thin out about a minute later (SR)
  drop: 645, // drop at 10:45: development 2:00 = 18.6 % of the roast (RAO 15-25 %)
  end: 885, // 4 min in the cooling tray (SCA: cool within ~ 4 min)
};

// ---------- temperatures, °C ----------
export const TEMP = {
  charge: 200, // drum / environment at charge (SCA 180-220)
  tp: 95, // turning point (RAO; typical 85-100)
  dryEnd: 153, // yellowing 150-160 (SCA)
  fc: 196, // first crack (SR)
  drop: 209, // medium roast drop 205-212 (SR, SCA)
  sc: 224, // second crack (SR): darker roasts only, never reached here
  room: 24,
};

// BT anchors after the turning point: rate of rise falls from ~ 22 to ~ 6 °C/min (RAO), monotone.
const BT_KNOTS = [
  [T.tp, TEMP.tp],
  [180, 128],
  [T.dryEnd, TEMP.dryEnd],
  [390, 177],
  [T.fc, TEMP.fc],
  [T.fcEnd, 203],
  [T.drop, TEMP.drop],
];

// monotone cubic Hermite (Fritsch-Carlson) through knots, so the curve never overshoots
function hermite(knots) {
  const n = knots.length;
  const d = [];
  for (let i = 0; i < n - 1; i++) d.push((knots[i + 1][1] - knots[i][1]) / (knots[i + 1][0] - knots[i][0]));
  const m = [d[0]];
  for (let i = 1; i < n - 1; i++) m.push(d[i - 1] * d[i] <= 0 ? 0 : (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i]));
  m.push(d[n - 2]);
  return (x) => {
    if (x <= knots[0][0]) return knots[0][1];
    if (x >= knots[n - 1][0]) return knots[n - 1][1];
    let i = 0;
    while (x > knots[i + 1][0]) i++;
    const [x0, y0] = knots[i];
    const [x1, y1] = knots[i + 1];
    const h = x1 - x0;
    const s = (x - x0) / h;
    const h00 = 2 * s ** 3 - 3 * s ** 2 + 1, h10 = s ** 3 - 2 * s ** 2 + s, h01 = -2 * s ** 3 + 3 * s ** 2, h11 = s ** 3 - s ** 2;
    return h00 * y0 + h10 * h * m[i] + h01 * y1 + h11 * h * m[i + 1];
  };
}
const btRise = hermite(BT_KNOTS);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const smooth = (a, b, x) => { const s = clamp((x - a) / (b - a), 0, 1); return s * s * (3 - 2 * s); };

// Bean temperature, °C. Before charge the probe sits in the hot empty drum; to the turning point it falls
// (probe lag, cold beans); then the knots; after the drop the beans cool in the tray (exponential toward
// room air, time constant ~ 75 s: ~ 80 °C after 1:30, ~ 32 °C after 4 min, typical for a tray with a suction fan, SCA).
export function bt(t) {
  if (t <= T.charge) return TEMP.charge;
  if (t < T.tp) return TEMP.tp + (TEMP.charge - TEMP.tp) * (1 - t / T.tp) ** 2;
  if (t <= T.drop) return btRise(t);
  return TEMP.room + (TEMP.drop - TEMP.room) * Math.exp(-(t - T.drop) / 75);
}

// Exhaust-air temperature (ET), °C, at the probe in the exhaust duct: dips after charge, then runs ~ 20-30 °C
// above BT and climbs to ~ 235 °C at drop (typical shop-roaster logs, RAO). After the drop the burner is off
// and the empty drum's exhaust falls back.
export function et(t) {
  if (t <= T.charge) return 205;
  if (t <= T.drop) {
    const dip = 30 * Math.exp(-(((t - 60) / 55) ** 2));
    return 205 - dip + 30 * smooth(60, T.drop, t);
  }
  return 175 + 60 * Math.exp(-(t - T.drop) / 90);
}

// Rate of rise, °C/min (difference over 30 s).
export function ror(t) {
  if (t <= T.tp || t > T.drop) return null;
  return (bt(t) - bt(t - 30)) * 2;
}

// Burner, share of full gas: full until yellowing, then cut back step by step (RAO's declining-RoR style),
// off at the drop. Drives the flame height only.
export function gas(t) {
  if (t < T.charge) return 0.55; // idling at the charge temperature
  if (t < T.dryEnd) return 1;
  if (t < 450) return 0.8;
  if (t < T.fc) return 0.6;
  if (t < T.drop) return 0.45;
  return 0;
}

// Roast degree: the hottest bean temperature reached so far (colour and chemistry don't undo on cooling).
export function degreeT(t) {
  if (t < T.tp) return t <= 0 ? 20 : 20 + (TEMP.tp - 20) * (t / T.tp); // beans warm from room to the TP
  if (t <= T.drop) return bt(t);
  return TEMP.drop;
}

// Bean colour: green bean -> yellow -> the roast-brown ramp (brief palette). Stops by degree temperature.
export const COLOR_STOPS = [
  [100, "#8a9a5b"], // green bean
  [TEMP.dryEnd, "#c8a165"], // yellowing
  [TEMP.fc, "#8b5a2b"], // cinnamon at first crack
  [TEMP.sc, "#4a2c17"], // full city / second crack
  [240, "#241510"], // very dark
];
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const toHex = (c) => `#${c.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;
export function beanColor(t) {
  const d = degreeT(t);
  const S = COLOR_STOPS;
  if (d <= S[0][0]) return S[0][1];
  for (let i = 1; i < S.length; i++) if (d <= S[i][0]) {
    const f = (d - S[i - 1][0]) / (S[i][0] - S[i - 1][0]);
    const a = hex(S[i - 1][1]);
    const b = hex(S[i][1]);
    return toHex(a.map((v, j) => v + (b[j] - v) * f));
  }
  return S[S.length - 1][1];
}

// Moisture, % wet basis: 11 % green -> ~ 2 % at a medium drop (SR). Most water leaves during drying and
// Maillard; the shape is an exponential approach with a 4-5 min time constant (typical).
export function moisture(t) {
  const m0 = BATCH.moistureGreen, m1 = 2.0, tau = 280;
  if (t <= 0) return m0;
  const s = (1 - Math.exp(-Math.min(t, T.drop) / tau)) / (1 - Math.exp(-T.drop / tau));
  const atDrop = m0 - (m0 - m1) * s;
  return t <= T.drop ? atDrop : m1 - 0.2 * smooth(T.drop, T.end, t); // a little more steams off in the tray
}

// Dry matter lost (CO2, water of reaction, volatiles), share of the green mass: ~ 0 until ~ 160 °C,
// ~ 4.5 % at a medium drop (SR, IV: organic loss 3-6 % for medium roasts).
export function organicLoss(t) {
  const d = degreeT(t);
  return 0.045 * smooth(150, TEMP.drop, d) ** 1.3;
}

// Mass loss, % of the green batch: water out plus dry matter out, consistent with moisture():
// dry = 0.89 - organic; roasted mass = dry / (1 - moisture). ~ 14 % at the drop (IV 12-16 % for medium).
export function massLoss(t) {
  const dry = 1 - BATCH.moistureGreen / 100 - organicLoss(t);
  const mass = dry / (1 - moisture(t) / 100);
  return (1 - mass) * 100;
}

// Bean volume growth, % over green: little until Maillard, most around first crack, ~ +65 % at the drop
// (SR, IV: +50-80 % at medium roasts).
export function volumeGain(t) {
  return 65 * smooth(165, TEMP.drop, degreeT(t));
}

// Phases.
export const PHASES = [
  { id: "charge", name: "ready to charge", from: T.pre, to: T.charge },
  { id: "drying", name: "drying", from: T.charge, to: T.dryEnd },
  { id: "maillard", name: "Maillard", from: T.dryEnd, to: T.fc },
  { id: "fc", name: "first crack", from: T.fc, to: T.fcEnd },
  { id: "dev", name: "development", from: T.fcEnd, to: T.drop },
  { id: "cool", name: "cooling", from: T.drop, to: T.end },
];
export function phaseOf(t) {
  return PHASES.find((p) => t < p.to) ?? PHASES[PHASES.length - 1];
}

// Development time ratio at the drop (time from first crack to drop / total roast time), %.
export const DTR = ((T.drop - T.fc) / T.drop) * 100;
// Mass loss and volume at the drop, for the caption.
export const AT_DROP = { massLoss: massLoss(T.drop), moisture: moisture(T.drop), volume: volumeGain(T.drop) };

// ---------- strings ----------
export function clock(t) {
  const s = Math.round(Math.abs(t));
  return `${t < 0 ? "−" : ""}${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
export function readout(t) {
  const p = phaseOf(t);
  if (t < T.charge) return `${clock(t)} · drum ${TEMP.charge} °C · ${BATCH.kg} kg green beans in the hopper · moisture ${BATCH.moistureGreen} %`;
  const parts = [
    clock(t),
    `BT ${Math.round(bt(t))} °C`,
    p.name,
    `moisture ${moisture(t).toFixed(1)} %`,
    `mass loss ${massLoss(t).toFixed(1)} %`,
  ];
  if (t > T.fc && t <= T.drop) parts.push(`development ${clock(t - T.fc)}`);
  return parts.join(" · ");
}
