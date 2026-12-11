// The truth behind the espresso figure: one 18 g shot pulled on an E61 machine, simulated in time steps.
// Pure module: no DOM, no drawing. build.mjs runs `pull()` once and ships the trace to the page, so every number
// the readout shows, every needle angle and every gram in the cup come from here.
//
// Typical values, not a measurement of one machine. Sources:
//  [SCA]   Specialty Coffee Association, brewing control chart: extraction yield 18–22 % is the "ideal" band
//          (written for filter coffee, used by baristas for espresso too).
//  [IV]    A. Illy & R. Viani (eds.), "Espresso Coffee: The Science of Quality", 2nd ed., Elsevier 2005, ch. 1.7
//          (definition of espresso: 6.5 ± 1.5 g portion, water about 90 ± 5 °C, about 9 bar, about 30 s).
//  [CAM]   W. T. Cameron et al., "Systematically improving espresso: insights from mathematical modeling and
//          experiment", Matter 2 (2020) 631–648: Darcy flow through the bed, ~20 g doses ground fine as the
//          barista norm, extraction yields around 18–22 %, uneven flow (channelling) at fine grinds.
//  [NIST]  Water viscosity and density at 93 °C (NIST Webbook, saturated liquid): 0.305 mPa·s, 963 kg/m³.
//  [E61]   Faema E61 (1961) group: 58 mm portafilter, passive pre-infusion chamber, thermosiphon loop to the boiler.

export const DOSE = 18; // g ground coffee in the basket (typical double; [CAM] uses ~20 g)
export const RATIO = 2; // brew ratio 1:2, out:in (typical "normale" for a double)
export const TARGET = DOSE * RATIO; // 36 g in the cup
export const T_WATER = 93; // °C at the group (typical; [IV] about 90 ± 5 °C)
export const MU = 0.305e-3; // Pa·s, water at 93 °C [NIST]
export const RHO = 963; // kg/m³, water at 93 °C [NIST]
export const BASKET_D = 0.058; // m, E61 portafilter basket [E61]
export const PUCK_H = 0.011; // m, tamped 18 g puck in a 58 mm basket (typical 10–12 mm)
export const AREA = Math.PI * (BASKET_D / 2) ** 2; // m²
export const P_PRE = 2; // bar, E61 passive pre-infusion (typical 1.5–3 bar while the chamber fills)
export const T_PRE = 4; // s of pre-infusion (typical 3–5 s on an E61)
export const T_RAMP = 4; // s from pre-infusion pressure to brew pressure
export const P_BREW = 9; // bar at the group, set by the over-pressure valve [IV]
export const P_OPV = 9.5; // bar where the OPV opens and returns water to the tank (pump side, typical)
export const Q_FILL = 3.4; // g/s the pump pushes in while the headspace fills and the dry puck soaks (typical vibratory pump through the E61 jet)
export const W_HEAD = 6; // g of water to fill the headspace between shower screen and puck (typical)
export const W_SOAK = 16; // g the dry puck takes up before liquid leaves the basket (spent pucks hold ~1 g water per g coffee)
export const W_WET = W_HEAD + W_SOAK; // g before the first drop
export const K_FALL = 0.15; // fraction the puck's permeability falls over the shot (fines migrate, bed compacts; brief's assumption)
export const T_FALL = 20; // s over which it falls
export const SOLUBLE = 0.28; // share of roasted coffee mass that is soluble at brew temperature (typical 25–30 %)
export const FAST = 0.6; // share of the solubles that dissolve fast (cell surfaces and fines), the rest sits deep in the particles
export const K_FAST = 0.3; // 1/s first-order dissolution of the fast pool (fitted, see README)
export const K_SLOW = 0.02; // 1/s for the slow pool (fitted)
export const W_BED = 10; // g of liquid in the bed's pores that the dissolved solids mix into (fitted, well-mixed bed)
export const T_FRONT = 1.5; // s for the wetting front to break through the whole puck face (flow ramps in)
export const T_TAIL = 1.2; // s for the pressure to bleed off through the three-way valve after the pump stops
// Permeability, fitted so the shot reaches 36 g at ~27 s with first drops at ~6.5 s (Darcy: Q = k A ΔP / (μ L)).
// The fitted value, ~2.8e-15 m², is a bulk number for this toy model, not a measurement.
export const K0 = 2.84e-15; // m²

const smooth = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));

// pressure at the group the pump would hold at time t (before the stop)
export function pressureAt(t) {
  if (t < T_PRE) return P_PRE * smooth(t / 1.2);
  return P_PRE + (P_BREW - P_PRE) * smooth((t - T_PRE) / T_RAMP);
}
// puck permeability, falling slightly once liquid flows through it
export const permeability = (tFlow) => K0 * (1 - K_FALL * smooth(Math.max(0, tFlow) / T_FALL));
// Darcy flow in g/s for a pressure in bar and a permeability in m²
export const darcy = (bar, k) => ((k * AREA * bar * 1e5) / (MU * PUCK_H)) * RHO * 1000;

// Pull one shot. Returns the trace sampled every `dt` s and the key moments.
export function pull({ dt = 0.05 } = {}) {
  const S0 = SOLUBLE * DOSE; // g solubles in the bed
  let t = 0;
  let wIn = 0; // g of water pumped into the group
  let mf = S0 * FAST; // g fast solubles still in the grounds
  let ml = S0 * (1 - FAST); // g slow solubles
  let md = 0; // g dissolved, held in the liquid in the bed
  let out = 0; // g of beverage in the cup
  let solidsOut = 0; // g of coffee solids in the cup
  let tDrip = null; // first drop
  let tStop = null; // pump off
  let pStop = 0;
  const trace = [];
  const push = (p, q) => {
    const tds = out > 0 ? solidsOut / out : 0;
    trace.push({ t: +t.toFixed(3), p: +p.toFixed(3), q: +q.toFixed(3), m: +out.toFixed(3), tds: +(tds * 100).toFixed(2), ey: +((solidsOut / DOSE) * 100).toFixed(2), wet: +Math.min(1, wIn / W_WET).toFixed(3), cIn: +((md / (W_BED + md)) * 100).toFixed(2), fill: +Math.min(1, wIn / W_HEAD).toFixed(3) });
  };
  for (let guard = 0; guard < 2000; guard++) {
    let p;
    if (tStop === null) p = pressureAt(t);
    else p = pStop * Math.exp(-(t - tStop) / (T_TAIL / 3));
    let q = 0; // g/s into the cup
    const wet = Math.min(1, wIn / W_WET);
    if (wIn < W_WET) {
      wIn += Q_FILL * dt; // the pump fills the headspace and soaks the puck
    } else {
      if (tDrip === null) tDrip = t;
      q = darcy(p, permeability(t - tDrip)) * smooth((t - tDrip) / T_FRONT + 0.15);
      wIn += q * dt;
    }
    // dissolution into the liquid held in the wet part of the bed
    const soaked = Math.min(1, Math.max(0, (wIn - W_HEAD) / W_SOAK));
    const rf = K_FAST * mf * soaked;
    const rl = K_SLOW * ml * soaked;
    mf -= rf * dt;
    ml -= rl * dt;
    md += (rf + rl) * dt;
    // what leaves carries the bed liquid's concentration (well mixed)
    const liquid = W_BED;
    const c = md / (liquid + md);
    const solids = q * dt * c;
    md -= solids;
    solidsOut += solids;
    out += q * dt;
    push(p, q);
    if (tStop === null && out >= TARGET - 0.55) { tStop = t; pStop = p; }
    t += dt;
    if (tStop !== null && t > tStop + T_TAIL) break;
  }
  const last = trace[trace.length - 1];
  return { trace, tDrip, tStop, end: last, dt, wet: wetness(trace) };
}
const wetness = (trace) => trace.findIndex((s) => s.wet >= 1);

// readout strings (also used by the page)
export const fmt = {
  t: (s) => `${s.t.toFixed(1)} s`,
  p: (s) => `${s.p.toFixed(1)} bar`,
  q: (s) => `${s.q.toFixed(1)} g/s`,
  m: (s) => `${s.m.toFixed(1)} g`,
  tds: (s) => (s.m > 0.05 ? `${s.tds.toFixed(1)} %` : "–"),
  ey: (s) => (s.m > 0.05 ? `${s.ey.toFixed(1)} %` : "–"),
};

if (import.meta.url === `file://${process.argv[1]}`) {
  const r = pull();
  console.log({ tDrip: r.tDrip.toFixed(2), tStop: r.tStop.toFixed(2), end: r.end });
  for (const s of r.trace.filter((_, i) => i % 40 === 0)) console.log(s);
}
