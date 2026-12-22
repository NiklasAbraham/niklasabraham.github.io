// Physics of the tunnel-boring-machine long read: pure functions, no DOM (test: node bin/tbm_article/test_phys.mjs).
// Units: m, kN, kPa, degrees unless a name says otherwise.
const rad = Math.PI / 180;

// Face support pressure, wedge-and-prism limit equilibrium after DAUB (Oct 2016), eqs. 4, 5, 8-19: drained soil, face taken as a
// D x D square, prism with full overburden (t <= 2D) or Janssen silo (t > 2D, K1 0.8), friction on the wedge flanks by eq. 17 with K2 = (k0+ka)/2.
export function face({ D = 10, t = 15, hw = 2, phi = 30, c = 0, g = 18, gs = 8, gmin = 17, q = 10, gm = 12, dev = 10, gw = 10 }) {
  const f = Math.max(1, phi) * rad, tf = Math.tan(f), dry = Math.min(hw, t), hc = Math.max(0, t - hw); // hw = depth of the water table below ground
  const k0 = 1 - Math.sin(f), ka = Math.tan(45 * rad - f / 2) ** 2, K2 = (k0 + ka) / 2, K1 = 0.8;
  const gA = t > 0 ? (g * dry + gs * (t - dry)) / t : g; // mean effective unit weight over the crown
  const wedge = (th) => {
    const A = D * D / Math.tan(th), U = 2 * (D + D / Math.tan(th));
    let sv = gA * t + q;
    if (t > 2 * D) { const e = Math.exp(-U / A * K1 * t * tf); sv = Math.max(0, (A / U * gA - c) / (K1 * tf) * (1 - e) + q * e); }
    const G = 0.5 * D ** 3 / Math.tan(th) * (hw < t + D / 2 ? gs : g), P = A * sv;
    const T = tf * K2 * (D * D * sv / (2 * Math.tan(th)) + D ** 3 * (hw < t + D / 2 ? gs : g) / (6 * Math.tan(th))) + c * D * D / (2 * Math.tan(th));
    return { E: ((G + P) * (Math.sin(th) - Math.cos(th) * tf) - 2 * T - c * D * D / Math.sin(th)) / (Math.sin(th) * tf + Math.cos(th)), G, P, T, sv };
  };
  let best = { E: -1e9 }, th = 0;
  for (let a = 30; a <= 88; a += 0.05) { const w = wedge(a * rad); if (w.E > best.E) { best = w; th = a; } }
  const E = Math.max(0, best.E), wAxis = gw * Math.max(0, t + D / 2 - hw), wCrown = gw * hc;
  const axisMin = 1.5 * E / D ** 2 + 1.05 * wAxis;
  const min = Math.max(axisMin - gm * D / 2, 1.05 * wCrown, 0);
  const svCrown = (gmin * dry + (gmin - gw) * (t - dry)) + wCrown; // total vertical stress at the crown, light soil, no traffic
  const fail = Math.max(0, E / D ** 2 + wAxis - gm * D / 2); // the pressure at the crown at which the wedge just slides (safety 1)
  return { E, theta: th, G: best.G, P: best.P, T: best.T, sv: best.sv, wAxis, wCrown, min, max: 0.9 * svCrown, lift: svCrown, fail, lo: min + dev, hi: 0.9 * svCrown - dev, axisMin };
}

// Force on one constant-cross-section disc cutter, Rostami (CSM) as given by Zhou et al. 2023, eqs. 9-12. mm and MPa in, kN out.
export function disc({ d = 432, T = 19, S = 80, p = 6, ucs = 100, bts = 8, psi = 0 }) {
  const r = d / 2, phi = Math.acos((r - p) / r), P = 2.12 * Math.cbrt(S * ucs * ucs * bts / (phi * Math.sqrt(r * T)));
  const F = P * phi * r * T / (1 + psi) / 1000;
  return { F, Fn: F * Math.cos(phi / 2), Fr: F * Math.sin(phi / 2), P, phi };
}
// Why a wheel is cheap to pull: the rock's push is spread over the contact arc phi and passes through the free axle at phi/2, so Fr/Fn = tan(phi/2) ~ sqrt(p/d)
export const rolling = (p, d) => Math.tan(Math.acos((d / 2 - p) / (d / 2)) / 2);
// Reach of a tensile crack round a pressurised pocket of radius a in an elastic body: hoop stress P (a/x)^2 falls to the tensile strength at x (order of magnitude)
export const crackReach = (P, bts, a) => a * Math.sqrt(P / bts);
// Rate limit of the head from the speed limit of a disc (m/min): rpm = vL / (pi D). Rostami & Chang 2017, eq. 1
export const rpmMax = (vL, D) => vL / (Math.PI * D);

// The whole rock head, one cutter per track. Flat face with spacing S, then a rounded gauge (radius 500 mm, tilt up to 65 deg, ten cutters, tracks 57 mm apart).
// A tilted cutter goes in by p cos a and gives cos a of its force to the thrust. mm, MPa, kN, kNm, kW.
export function head({ D = 9.4, S = 80, p = 6, ucs = 100, bts = 8, d = 432, T = 19, rpm = 5, Rg = 500, amax = 65, ng = 10 }) {
  const R = D * 500, am = amax * rad, Rf = R - Rg * Math.sin(am), nf = Math.max(1, Math.round(Rf / S)), s = Rf / nf, c = [];
  for (let i = 0; i < nf; i++) c.push({ r: (i + 0.5) * s, a: 0, s });
  for (let j = 1; j <= ng; j++) c.push({ r: Rf + Rg * Math.sin(am * j / ng), a: am * j / ng, s: Rg * am / ng });
  let F = 0, M = 0;
  for (const k of c) { const f = disc({ d, T, S: k.s, p: p * Math.cos(k.a), ucs, bts }); k.Fn = f.Fn; k.Fr = f.Fr; k.r /= 1000; F += k.Fn * Math.cos(k.a); M += k.Fr * k.r; k.F = F; k.M = M; k.v = 2 * Math.PI * k.r * rpm / 60; }
  const A = Math.PI * D * D / 4, kW = M * 2 * Math.PI * rpm / 60;
  return { c, N: c.length, thrust: F, torque: M, kW, A, mh: p * rpm * 0.06, ...energy({ F, M, p, A }), rim: c[c.length - 1].v, spin: c[c.length - 1].v * 60 / (Math.PI * d / 1000), roll: 2 * Math.PI * R / p / 1000 };
}
// Work per cubic metre of rock, MJ/m3 (= MPa): turning 2 pi M / (p A) and pushing F / A. F kN, M kNm, p mm per turn, A m2 (Zhou et al. 2023, eqs. 15-19)
export const energy = ({ F, M, p, A }) => ({ seTurn: 2 * Math.PI * M / (p * A), sePush: F / A / 1000, se: 2 * Math.PI * M / (p * A) + F / A / 1000 });

// Torque of an earth pressure head in soil, main parts after Farrokh et al. 2025, fig. 2 (kNm): peeling, tips dragging, front, back, rim, openings.
export function softTorque({ R = 4.6, p = 13, qu = 1000, mu = 0.1, tip = 9811, P = 207, open = 0.33, W = 0.7, tau = 20.7 }) {
  const disk = 2 * Math.PI / 3 * R ** 3; // integral of 2 pi r^2 dr: the lever arm is already in it, hence D cubed
  return { peel: qu * p / 1000 * R * R / 2, tips: mu * tip * R / 2, front: disk * mu * P * (1 - open), back: disk * mu * P * (1 - open) / 2, rim: 2 * Math.PI * R * R * W * mu * P, openings: disk * tau * open };
}

// Settlement trough (Peck, Gauss): volume loss VL in %, axis depth z0, i = K z0
export function trough({ D = 6.6, z0 = 20, VL = 0.8, K = 0.5 }) {
  const V = VL / 100 * Math.PI * D * D / 4, i = K * z0, smax = V / (Math.sqrt(2 * Math.PI) * i);
  return { V, i, smax: smax * 1000, s: (x) => smax * 1000 * Math.exp(-x * x / (2 * i * i)), slope: 0.606 * smax / i };
}

// Total thrust of a closed shield (kN): face pressure + skin friction + tools + towed back-up + tail seal
export function thrust({ D = 7, L = 9, pAxis = 200, sigR = 130, mu = 0.25, tool = 40, back = 3000, tail = 10 }) {
  const A = Math.PI * D * D / 4;
  return { face: pAxis * A, skin: Math.PI * D * L * sigR * mu, tools: tool * A, backup: back * 0.1 * (D / 7) ** 2, tail: Math.PI * D * tail * 1 };
}
