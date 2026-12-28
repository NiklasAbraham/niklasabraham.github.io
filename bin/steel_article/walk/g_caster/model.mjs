// The casting model. Pure: no page, no drawing, no clock of its own. The motion and the readout both come from here.
// Units: metres along the strand (s = 0 at the surface of the bath), millimetres across it, minutes, metres per minute, degrees C.
//
// Skin: d = K * sqrt(t), t = time since that slice left the surface of the bath. In the mould the skin grows more slowly than the
// average over the whole strand, so two constants are used and joined without a step: d^2 grows by K_MOULD^2 per minute in the mould
// and by K_STRAND^2 per minute below it. With one constant only, the core closes at L = v * (D / 2K)^2; the join adds 0.35 m to that.
export const M = {
  K_STRAND: 28,        // mm per sqrt(min). Middle of 24 to 32, the range of the Chinese design code GB 50580-2010, clause 5.4.1
  K_RANGE: [24, 32],
  K_MOULD: 21,         // mm per sqrt(min). Our notes: 20.3 and 21.5 in a thin-slab mould; about 21.4 read off for a 252 mm slab (Yawata)
  MOULD: 0.8,          // m of mould below the surface of the bath: a 900 mm mould, bath 100 mm below its top
  HELD: 29.8,          // m from the bath to the last pair of rollers: design metallurgical length of the reference machine (MMKI)
  RADIUS: 9,           // m, same machine
  WIDTH: 1500,         // mm. The machine casts 900 to 1,550 mm
  THICK: [170, 250],   // mm, the two gauges of the same machine
  SPEED: [0.6, 1.6],   // m/min offered by the wheel
  DENSITY: 7.85,       // t per m3, solid steel
  POUR: 1540,          // C, liquid steel
  FREEZE: 1480,        // C, where the last liquid freezes (solidus of the Yawata steel)
  FAST: 60,            // one second on the page is one minute at the machine
};

const sq = (x) => x * x;
/** skin in mm for a slice that has spent `inMould` minutes in the mould and `below` minutes under it */
export const skin = (inMould, below, K = M.K_STRAND) => Math.sqrt(sq(M.K_MOULD) * inMould + sq(K) * below);
/** minutes from the bath until the core of a slab of `D` mm is closed, at steady speed v */
export const closeTime = (v, D, K = M.K_STRAND) => { const tm = M.MOULD / v; return tm + (sq(D / 2) - sq(M.K_MOULD) * tm) / sq(K); };
/** length of the liquid core in m at steady speed */
export const coreLength = (v, D, K = M.K_STRAND) => v * closeTime(v, D, K);
/** the plain textbook form with one constant, for comparison */
export const coreLengthPlain = (v, D, K = M.K_STRAND) => v * sq(D / (2 * K));
/** speed at which the core reaches a given length */
export const speedFor = (L, D, K = M.K_STRAND) => (L - M.MOULD * (1 - sq(M.K_MOULD / K))) / sq(D / (2 * K));
export const skinAtMouldExit = (v) => M.K_MOULD * Math.sqrt(M.MOULD / v);
export const metresPerHour = (v) => 60 * v;
export const tonnesPerHour = (v, D, W = M.WIDTH) => metresPerHour(v) * (D / 1000) * (W / 1000) * M.DENSITY;

// Colours only. Not measured, not used for the skin: the surface falls from the freezing point to about 900 C, the centre follows
// once the core is closed. Said so in the caption.
export const surfaceT = (age, inMould) => (age <= inMould ? M.FREEZE - 300 * Math.sqrt(Math.min(1, age / Math.max(1e-6, inMould))) : 900 + 280 * Math.exp(-(age - inMould) / 7));
export const centreT = (age, closed, surf) => (age < closed ? M.POUR : surf + (M.FREEZE - surf) * Math.exp(-(age - closed) / 14));

/**
 * The strand with its memory. A slice keeps the time it has been cooling, whatever the speed does later, so after a change of speed
 * the end of the core wanders for as long as the oldest liquid slice has been on its way (about 20 minutes for 250 mm).
 */
export function strand(v0, D0) {
  let D = D0, now = 0, S = 0, T = [], L = [];                    // T: minutes, L: metres cast by then
  const KEEP = 75;
  const reset = (v) => { T = [now - KEEP, now]; L = [S - KEEP * v, S]; };
  reset(v0);
  const whenCast = (x) => {                                       // time at which `x` metres had been cast
    let a = 0, b = L.length - 1;
    if (x <= L[0]) return T[0];
    while (b - a > 1) { const m = (a + b) >> 1; if (L[m] <= x) a = m; else b = m; }
    return T[a] + (T[b] - T[a]) * (L[b] > L[a] ? (x - L[a]) / (L[b] - L[a]) : 0);
  };
  const at = (s) => {
    const born = whenCast(S - s), age = now - born;
    const inMould = s <= M.MOULD ? age : whenCast(S - s + M.MOULD) - born;
    return { age, inMould, d: Math.min(D / 2, skin(inMould, age - inMould)), open: skin(inMould, age - inMould) < D / 2 };
  };
  const tip = () => { let a = 0, b = 60; for (let i = 0; i < 22; i++) { const m = (a + b) / 2; if (at(m).open) a = m; else b = m; } return (a + b) / 2; };
  return {
    step(dtMin, v) {
      now += dtMin; S += v * dtMin;
      if (now - T[T.length - 2] < 0.08) { T[T.length - 1] = now; L[L.length - 1] = S; } else { T.push(now); L.push(S); }
      while (T.length > 3 && T[1] < now - KEEP) { T.shift(); L.shift(); }
    },
    settle: reset, at, tip,
    set thick(x) { D = x; }, get thick() { return D; }, get cast() { return S; }, get now() { return now; },
  };
}
