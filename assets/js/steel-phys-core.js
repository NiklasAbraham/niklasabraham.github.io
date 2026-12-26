// Physics of the steel long read (/blog/2026/steel/). Pure functions, no DOM; tested by bin/steel_article/test_phys.mjs.
const lerp = (x, x0, y0, x1, y1) => y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
// Iron-carbon diagram (metastable, Fe-Fe3C), straight or gently bent boundaries, the small delta-ferrite corner left out.
export const FEC = { Tm: 1538, A3: 912, eut: [4.3, 1147], gmax: 2.14, eud: [0.76, 727], amax: 0.022, cem: 6.67 };
const bend = (u, k) => u + k * u * (1 - u); // 0..1 -> 0..1
export const liquidus = (c) => c <= 4.3 ? 1538 - 391 * bend(c / 4.3, -0.18) : lerp(c, 4.3, 1147, 6.67, 1250);
export const solidus = (c) => c <= 2.14 ? 1538 - 391 * bend(c / 2.14, 0.12) : 1147;
export const a3 = (c) => 912 - 185 * bend(Math.min(1, c / 0.76), 0.25);
export const acm = (c) => 727 + 420 * bend((c - 0.76) / 1.38, 0.18);
const inv = (f, y, lo, hi) => { const up = f(hi) > f(lo); for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; if (f(m) < y === up) lo = m; else hi = m; } return (lo + hi) / 2; };
// -> { name, parts: [[phase, weight fraction, carbon %]] }
export function phases(c, T) {
  const two = (a, ca, b, cb) => { const x = Math.max(0, Math.min(1, (c - ca) / (cb - ca))); return [[a, 1 - x, ca], [b, x, cb]]; };
  if (T >= liquidus(c)) return { name: 'liquid', parts: [['liquid', 1, c]] };
  if (T > 1147) { if (c > 4.3) return { name: 'liquid + cementite', parts: two('liquid', inv(liquidus, T, 4.3, 6.67), 'cementite', 6.67) };
    if (T <= solidus(c)) return { name: 'austenite', parts: [['austenite', 1, c]] };
    return { name: 'liquid + austenite', parts: two('austenite', inv(solidus, T, 0, 2.14), 'liquid', inv(liquidus, T, 0, 4.3)) }; }
  if (T > 727) { if (c < 0.76 && T < a3(c)) { const ca = 0.022 * (912 - T) / 185; return { name: 'ferrite + austenite', parts: two('ferrite', ca, 'austenite', inv(a3, T, 0, 0.76)) }; }
    const cs = inv(acm, T, 0.76, 2.14); if (c > cs) return { name: 'austenite + cementite', parts: two('austenite', cs, 'cementite', 6.67) };
    return { name: 'austenite', parts: [['austenite', 1, c]] }; }
  return { name: 'ferrite + cementite', parts: two('ferrite', Math.max(0.0001, 0.022 * Math.exp((T - 727) / 130)), 'cementite', 6.67) };
}
// Blast furnace, kg per tonne of hot metal. Rules of thumb around a 480 kg fuel rate at 280 kg slag and 1,200 °C blast.
export function furnace({ grade = 62, blast = 1200, coal = 150 }) {
  const ore = 945 / (grade / 100), gangue = ore * Math.max(0.01, 1 - (grade / 100) * 1.43 - 0.045);
  let fuel = 490, slag = 280; for (let i = 0; i < 20; i++) { slag = 2.05 * (gangue + 0.1 * fuel); fuel = 480 + 0.25 * (slag - 280) + 0.12 * (1200 - blast) + 0.1 * Math.max(0, coal - 100); }
  const coke = fuel - coal, C = 0.87 * coke + 0.8 * coal; return { ore, slag, fuel, coke, coal, carbon: C, co2: (C - 45) * 44 / 12, ok: coke >= 260 };
}
// Oxygen converter: one tonne of charge, share s of scrap; oxygen in m3 per tonne of charge and minute. Returns the course of C, Si, Mn, P (%) and T (°C).
export function blow({ scrap = 0.2, hm = 1350, si = 0.45, rate = 3, tEnd = 22, dt = 0.02 }) {
  const m = 1 - scrap, k = m * 1000; let C = 4.5, Si = si, Mn = 0.35, P = 0.1, melted = 0, FeO = 0; const cp = 0.85, out = [];
  let H = m * 1000 * cp * hm; const Tof = () => H / (cp * (m * 1000 + melted));  // scrap enters with its melting and heating demand
  for (let t = 0; t <= tEnd + 1e-9; t += dt) {
    const T = Tof(); if (Math.round(t / dt) % 5 === 0) out.push({ t, C, Si, Mn, P, T, FeO });
    let O = rate * 1.429 * dt; // kg O2
    const want = (x, kgO, lim) => { const kg = Math.min(x / 100 * k, lim); const need = kg * kgO; const f = need > O && need > 0 ? O / need : 1; O -= need * f; return kg * f; };
    const dSi = want(Si, 32 / 28.09, 0.55 * O * 28.09 / 32); const dMn = want(Mn, 16 / 54.94, 0.05 * dt / 0.05 * 0.12); const dP = want(P, 40 / 30.97, P / 100 * k * 0.13 * dt * (Si < 0.1 ? 1.15 : 0.4));
    const dC = want(C, 4 / 3 * 1.1, C / 100 * k * (0.9 * dt) * (Si > 0.12 ? 0.12 : 1)); const dFe = O / 0.4297 * 0.97; // what is left burns iron
    Si -= dSi / k * 100; Mn -= dMn / k * 100; P -= dP / k * 100; C -= dC / k * 100; FeO += dFe;
    H += 1000 * (dSi * 22 + dMn * 5.5 + dP * 15 + dC * 10.2 + dFe * 3.6) - 1000 * 0.8 * dt; // MJ -> kJ, net of heating the oxygen and the lime; losses 0.8 MJ/min
    const melt = Math.min(scrap * 1000 - melted, scrap * 1000 / 13 * dt); if (melt > 0) { melted += melt; H += melt * (cp * 1650 - 1400); }
  }
  return out;
}
// Maynier et al. 1978: critical cooling rates at 700 °C (K/h) and Vickers hardness of low-alloy steels; valid for about 0.1 to 0.5 % C.
export function quench({ C, V, Mn = 1.2, Si = 0.25, Ni = 0, Cr = 0, Mo = 0, Pa = 875 }) { // V in K/s
  const lv = Math.log10(V * 3600), l1 = 9.81 - (4.62 * C + 1.05 * Mn + 0.54 * Ni + 0.5 * Cr + 0.66 * Mo + 0.00183 * Pa), l2 = 10.17 - (3.8 * C + 1.07 * Mn + 0.7 * Ni + 0.57 * Cr + 1.58 * Mo + 0.0032 * Pa), l3 = 6.36 - (0.43 * C + 0.49 * Mn + 0.78 * Ni + 0.27 * Cr + 0.38 * Mo + 2 * Math.sqrt(Mo) + 0.0019 * Pa);
  const s = (x) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };
  // l1: above it only martensite; l2 (as fitted): bainite share appears; l3: below it only ferrite and pearlite
  const hi = Math.max(l1, l3 + 0.6), M = s((lv - (hi - 0.9)) / 0.9), F = 1 - s((lv - l3) / Math.max(0.5, Math.min(1.4, hi - l3))), B = Math.max(0, 1 - M - F), sum = M + B + F;
  const hM = 127 + 949 * C + 27 * Si + 11 * Mn + 8 * Ni + 16 * Cr + 21 * lv, hB = -323 + 185 * C + 330 * Si + 153 * Mn + 65 * Ni + 144 * Cr + 191 * Mo + (89 + 53 * C - 55 * Si - 22 * Mn - 10 * Ni - 20 * Cr - 33 * Mo) * lv, hF = 42 + 223 * C + 53 * Si + 30 * Mn + 12.6 * Ni + 7 * Cr + 19 * Mo + (10 - 19 * Si + 4 * Ni + 8 * Cr) * lv;
  const f = { M: M / sum, B: B / sum, F: F / sum }; return { ...f, HV: f.M * hM + f.B * hB + f.F * hF, Ms: 539 - 423 * C - 30.4 * Mn - 17.7 * Ni - 12.1 * Cr - 7.5 * Mo, l1, l2, l3 };
}
// Hot strip mill: seven finishing stands, equal reductions, constant volume flow
export function strip({ h0 = 35, h1 = 2, v1 = 12, n = 7, slab = 250, L = 10 }) { const r = (h1 / h0) ** (1 / n), h = Array.from({ length: n + 1 }, (_, i) => h0 * r ** i); return { h, v: h.map((x) => v1 * h1 / x), red: 1 - r, length: L * slab / h1, time: L * slab / h1 / v1 }; }
// Copper in a steel that is melted from scrap again and again: every round adds pickup; share d of the charge is fresh iron
export function copper({ start = 0.2, pickup = 0.03, fresh = 0, rounds = 10 }) { const out = [start * (1 - fresh)]; for (let i = 1; i <= rounds; i++) out.push((out[i - 1] + pickup) * (1 - fresh)); return out; }
