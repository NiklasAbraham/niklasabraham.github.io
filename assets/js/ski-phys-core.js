// Physics of the skiing long read (/blog/2026/skiing/). Pure functions, no DOM; tested by bin/ski_article/test_phys.mjs.
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const G0 = 9.81;
// Saturation vapour pressure over water, hPa (Magnus, Sonntag coefficients)
export const esat = (T) => 6.112 * Math.exp((17.62 * T) / (243.12 + T));
// Wet-bulb temperature from the psychrometer equation, °C; rh in %, p in hPa. Air pressure at a height: pressure(z)
export function wetBulb(T, rh, p = 850) { const e = esat(T) * rh / 100; let lo = -60, hi = T; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2, f = esat(m) - 6.62e-4 * p * (T - m) * (1 + 0.00115 * m) - e; if (f > 0) hi = m; else lo = m; } return (lo + hi) / 2; }
export const pressure = (z) => 1013.25 * Math.pow(1 - 2.25577e-5 * z, 5.25588);
// One water droplet in cold air. d in micrometres, T air °C, rh %, water temperature Tw °C, seed = temperature at which freezing starts.
// Heat leaves by convection and evaporation (Ranz-Marshall); -> times in s to cool to the seed temperature and to freeze through, fall speed m/s, share evaporated
export function droplet({ d = 300, T = -6, rh = 70, Tw = 2, seed = -2, p = 850 }) {
  const D = d * 1e-6, k = 0.0238, nu = 1.33e-5 * 1013 / p, Pr = 0.71, Sc = 0.61, rhoA = 1.32 * p / 1013, Dv = 2.1e-5 * 1013 / p, m = Math.PI / 6 * D ** 3 * 1000, A = Math.PI * D * D;
  let v = 0.5; for (let i = 0; i < 60; i++) { const Re = Math.max(1e-6, v * D / nu), Cd = 24 / Re * (1 + 0.15 * Re ** 0.687); v = 0.5 * v + 0.5 * Math.sqrt(4 * G0 * D * (1000 - rhoA) / (3 * Cd * rhoA)); }
  const Re = v * D / nu, h = (2 + 0.6 * Math.sqrt(Re) * Math.cbrt(Pr)) * k / D, hm = (2 + 0.6 * Math.sqrt(Re) * Math.cbrt(Sc)) * Dv / D, rho = (e, t) => e * 100 / (461.5 * (t + 273.15)), ra = rho(esat(T) * rh / 100, T);
  const flux = (t) => ({ dry: h * (t - T), wet: 2.5e6 * hm * (rho(esat(t), t) - ra) }), q = (t) => { const f = flux(t); return f.dry + f.wet; };
  let t = Tw, cool = 0, lost = 0; const dt = 0.002; while (t > seed && cool < 120) { const f = flux(t); if (f.dry + f.wet <= 0) return { fall: v, cool: Infinity, freeze: Infinity, lost: 0, q: q(0) }; t -= (f.dry + f.wet) * A * dt / (m * 4200); lost += f.wet * A * dt / 2.5e6; cool += dt; }
  if (cool >= 120) return { fall: v, cool: Infinity, freeze: Infinity, lost: 0, q: q(0) };
  const f0 = flux(0), first = clamp(-seed * 4.2 / 334, 0, 1), freeze = q(0) > 0 ? (1 - first) * 334e3 * m / (q(0) * A) : Infinity; if (isFinite(freeze)) lost += f0.wet * A * freeze / 2.5e6;
  return { fall: v, cool, freeze, lost: lost / m, q: q(0), dryShare: f0.dry / q(0) };
}
// Share of a droplet that is ice after `time` seconds
export const frozen = (o, time) => { const r = droplet(o); return time <= r.cool ? 0 : clamp((time - r.cool) / r.freeze, 0, 1); };
// Rope lift: people per hour up, vertical m, length m, speed m/s, mass per person kg, own efficiency and rolling losses -> kW, moving mass, carrier spacing
export function lift({ perHour = 2400, vertical = 400, length = 1500, speed = 5, seats = 6, carrier = 700, person = 80, rope = 8, mu = 0.03, eta = 0.85 }) {
  const people = perHour / 3600, time = length / speed, gap = seats * speed / people, n = length / gap, W = n * seats * person + 2 * n * carrier + 2 * length * rope, raise = people * person * G0 * vertical, roll = mu * W * G0 * speed;
  return { kW: (raise + roll) / eta / 1000, raise: raise / 1000, roll: roll / 1000, time, gap, chairs: 2 * n, every: gap / speed, kWhPerRide: (raise + roll) / eta / 1000 / perHour };
}
// Carved turn: sidecut radius m, edge angle deg, speed m/s -> radius on hard flat snow, force in g, lean angle needed for balance
export function carve({ sidecut = 15, edge = 45, speed = 12 }) { const a = edge * Math.PI / 180, R = sidecut * Math.cos(a), acc = speed ** 2 / R; return { R, acc: acc / G0, load: Math.hypot(1, acc / G0), lean: Math.atan(acc / G0) * 180 / Math.PI, vmax: Math.sqrt(G0 * sidecut * Math.sin(a)) }; }
// Sidecut radius from the three widths (mm) and the contact length (mm): circle through three points, m
export const sidecut = (tip, waist, tail, contact) => { const s = (tip + tail - 2 * waist) / 4; return contact ** 2 / (8 * s) / 1000; };
// Bending stiffness of a ski section, N m2: layers from the base up [thickness mm, width mm, modulus GPa]
export function bendEI(layers) { let z = 0, ES = 0, EA = 0; const L = layers.map(([t, b, E]) => { const m = z + t / 2; z += t; ES += E * t * b * m; EA += E * t * b; return { t, b, E, m }; }), z0 = ES / EA; return { EI: L.reduce((a, q) => a + q.E * 1e9 * (q.b * q.t ** 3 / 12 + q.b * q.t * (q.m - z0) ** 2) * 1e-12, 0), neutral: z0, height: z, share: L.map((q) => q.E * 1e9 * (q.b * q.t ** 3 / 12 + q.b * q.t * (q.m - z0) ** 2) * 1e-12) }; }
