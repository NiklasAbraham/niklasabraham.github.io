// Pure model for the decaf figure: one batch of supercritical-CO2 decaffeination (Zosel process).
// Every number the page shows (readout, gauge needle, bean tint, tank level, caption) comes from here.
// The page receives C (JSON) and the source of stateAt(), so browser and build compute the same thing.

// ---------- CO2 ----------
// Critical point of CO2: 31.0 °C (304.13 K), 73.8 bar (7.3773 MPa). Span & Wagner (1996), J. Phys. Chem. Ref. Data
// 25, 1509; NIST Chemistry WebBook, SRD 69, "Carbon dioxide", fluid properties.
export const TC = 31.0;
export const PC = 73.8;

// Operating point, typical of the process: 250 bar and 80 °C, inside the range used for coffee
// (about 120–300 bar, 60–100 °C; Zosel, US 3,806,619 (1974): moist green coffee, CO2 above its critical point;
// Peker et al. 1992, AIChE J. 38(5) 761–770, ran 50–100 °C and 138–310 bar). Typical, not one plant's setpoint.
export const P_OP = 250; // bar
export const T_OP = 80; // °C

// CO2 density along the 80 °C isotherm, g/cm³, from the NIST WebBook (Span–Wagner EOS), pulled 11 Dec 2026.
// [pressure bar, density g/cm³]. Linear interpolation between rows; at 250 bar it is 0.686 g/cm³.
export const RHO_80C = [
  [0, 0.0],
  [1, 0.0015],
  [25, 0.0404],
  [50, 0.0882],
  [75, 0.1469],
  [100, 0.2216],
  [125, 0.3177],
  [150, 0.4272],
  [175, 0.523],
  [200, 0.5939],
  [225, 0.646],
  [250, 0.6862],
  [275, 0.7186],
  [300, 0.7456],
];

// ---------- the beans ----------
// Caffeine in green arabica, dry basis: about 1.2 % (robusta about 2.2 %). Typical; e.g. Farah, in "Coffee:
// Emerging Health Effects and Disease Prevention" (2012), table 2.1; ICO.
export const CAF0 = 1.2; // % of dry matter
// Limit for "decaffeinated" roasted coffee in the EU: caffeine ≤ 0.1 % of dry matter, set in the member states'
// coffee rules (DE: Kaffeeverordnung, Anlage 1); for decaffeinated coffee extract (instant) ≤ 0.3 % of dry matter,
// Directive 1999/4/EC, Annex.
export const EU_LIMIT = 0.1;
export const EU_LIMIT_INSTANT = 0.3;
// Beans are steamed / soaked first, raising moisture to about 30–50 %: dry beans give up almost no caffeine to CO2.
// Zosel US 3,806,619; Peker et al. 1992 (rate rises steeply with bean moisture). Drawn value: 40 % (typical).
export const MOISTURE = 40; // % water, wet basis

// ---------- the batch ----------
// Pressurise 0.5 h, extract 10 h, let down 0.5 h. Typical batch lengths are 8–12 h in total (illustrative).
export const T_PRESS = 0.5;
export const T_EXTRACT = 10;
export const T_DOWN = 0.5;
export const T_END = T_PRESS + T_EXTRACT + T_DOWN; // 11 h

// First-order removal, c(t) = c0·exp(−k·t) over the extraction time only.
// Illustrative, fitted to typical batch times: k is chosen so that 98 % of the caffeine is gone after 10 h of
// extraction (k = ln 50 / 10 h). The shape (first order in the caffeine left, with a rate set by diffusion out of
// the moist bean) follows Peker et al. 1992, AIChE J. 38(5) 761–770; the batch time follows the plant practice
// behind Zosel, US 3,806,619. Real k depends on pressure, temperature, moisture, bean size and CO2 flow.
export const REMOVED_AT_END = 0.98;
export const K = Math.log(1 / (1 - REMOVED_AT_END)) / T_EXTRACT; // ≈ 0.391 per hour

// Recovered caffeine: about 12 g per kg dry beans at 1.2 %; it leaves the washer dissolved in water and is sold
// (purified) to drink and pharma makers.
export const C = { TC, PC, P_OP, T_OP, RHO: RHO_80C, CAF0, EU_LIMIT, MOISTURE, T_PRESS, T_EXTRACT, T_DOWN, T_END, K };

// State of the batch at hour t (0 … T_END). Pure; also shipped to the page as source.
export function stateAt(t, C) {
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  t = clamp(t, 0, C.T_END);
  const ease = (u) => u * u * (3 - 2 * u);
  let p;
  let phase;
  if (t < C.T_PRESS) {
    p = 1 + (C.P_OP - 1) * ease(t / C.T_PRESS);
    phase = "pressurising";
  } else if (t <= C.T_PRESS + C.T_EXTRACT) {
    p = C.P_OP;
    phase = "extracting";
  } else {
    p = 1 + (C.P_OP - 1) * (1 - ease((t - C.T_PRESS - C.T_EXTRACT) / C.T_DOWN));
    phase = "letting down";
  }
  const T = C.T_OP; // the heat exchanger holds the loop at temperature (schematic during the ramps)
  let rho = 0;
  for (let i = 1; i < C.RHO.length; i++) {
    const [p0, r0] = C.RHO[i - 1];
    const [p1, r1] = C.RHO[i];
    if (p <= p1) { rho = r0 + ((r1 - r0) * (p - p0)) / (p1 - p0); break; }
    rho = r1;
  }
  const te = clamp(t - C.T_PRESS, 0, C.T_EXTRACT);
  const caf = C.CAF0 * Math.exp(-C.K * te);
  const removed = 1 - caf / C.CAF0;
  const supercritical = p > C.PC && T > C.TC;
  // flow speed of the loop, 0..1 (circulation only once the vessel is up to pressure)
  const flow = phase === "extracting" ? 1 : phase === "pressurising" ? 0.25 + 0.75 * ease(t / C.T_PRESS) : 0.25 * (p / C.P_OP);
  return { t, p, T, rho, caf, removed, supercritical, phase, flow };
}

// Hour at which the beans pass the EU limit (closed form of the first-order law).
export const T_EU = T_PRESS + Math.log(CAF0 / EU_LIMIT) / K;

export function readout(t) {
  const s = stateAt(t, C);
  const h = s.t.toFixed(1);
  return `${h} h · ${Math.round(s.p)} bar · ${s.T} °C · CO2 ${s.rho.toFixed(2)} g/cm³ · caffeine ${s.caf.toFixed(2)} % · ${Math.round(s.removed * 100)} % removed`;
}

export const caption = () =>
  `Supercritical-CO2 decaffeination (Zosel process, schematic, typical values). Green beans, moistened to about ${MOISTURE} % water, sit in a thick-walled extractor while CO2 at ${P_OP} bar and ${T_OP} °C (above its critical point of ${TC} °C and ${PC} bar; density ${stateAt(5, C).rho.toFixed(2)} g/cm³, NIST) circulates through them; in the washing column the caffeine passes from the CO2 into water, and the cleaned CO2 is pumped back. ` +
  `With an illustrative first-order rate fitted to a 10-hour extraction, caffeine falls from ${CAF0} % of dry matter (arabica) below the EU limit of ${EU_LIMIT} % after about ${T_EU.toFixed(1)} h and ends near ${(CAF0 * (1 - REMOVED_AT_END)).toFixed(2)} %, ${Math.round(REMOVED_AT_END * 100)} % removed.`;
