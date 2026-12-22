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
// A rock machine: n face cutters at spacing S, lever arm 0.59 R (mean radius of an evenly tracked face with a denser gauge)
export function rockTbm({ D = 9.4, S = 80, p = 6, ucs = 100, bts = 8, d = 432, T = 19, vg = 2.5, n }) {
  const f = disc({ d, T, S, p, ucs, bts }), N = n || Math.round(D / 2 * 1000 / S), rpm = vg * 60 / (Math.PI * D);
  const thrust = N * f.Fn, torque = N * f.Fr * 0.59 * D / 2, kW = torque * rpm * 2 * Math.PI / 60, A = Math.PI * D * D / 4;
  const v = p * rpm; // mm/min
  return { ...f, N, rpm, thrust, torque, kW, v, mh: v * 60 / 1000, se: kW / 1000 / (A * v / 1000 / 60) }; // MJ/m3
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
