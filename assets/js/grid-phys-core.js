// Pure functions behind the figures of /blog/2026/electrical-grid/ (no DOM; tested by bin/grid_article/test_phys.mjs).
// All are textbook models with round parameters, for understanding and not for planning a grid.
export const F0 = 50;

/* One-bus frequency model of a synchronous area ("everyone feels the same frequency").
   P in GW, t in s. load, H (s, stored energy / load), loss (GW of generation lost at t = 0; negative = generation too much),
   fcr (GW, fully used at 0.2 Hz, ramped over 30 s), damp (% load per Hz), ufls (true/false). */
export function swing({ load = 300, H = 5, loss = 3, fcr = 3, damp = 1, ufls = true, T = 60, dt = 0.01, hydro = 0 }) {
  const out = { t: [], f: [], fcr: [], shed: [], over: [] };
  let f = F0, r = 0, shed = 0, cut = 0, dead = null, nadir = F0, peak = F0; const pend = [];
  const steps = [49.0, 48.8, 48.6, 48.4, 48.2, 48.0].map((v) => ({ v, share: 0.075, hit: false }));
  for (let i = 0; i <= T / dt; i++) {
    const t = i * dt, d = f - F0;
    const want = Math.max(-1, Math.min(1, -d / 0.2)) * fcr, rate = (fcr / 30) * dt * (hydro ? hydro : 1);
    r += Math.max(-rate * 3, Math.min(rate * 3, (want - r) * dt / 4)); // time constant 4 s, at most three times the minimum ramp
    if (ufls) for (const s of steps) if (!s.hit && f < s.v) { s.hit = true; pend.push([t + 0.15, s.share * load]); }
    while (pend.length && pend[0][0] <= t) shed += pend.shift()[1];
    // above 50.2 Hz generators must cut their output: 40 % of the output per Hz, time constant 2 s
    const wantCut = Math.max(0, f - 50.2) * 0.4 * load; cut += (wantCut - cut) * dt / 2;
    const p = -loss + r + shed - cut - (damp / 100) * load * d;
    if (dead === null) f += (p * F0) / (2 * H * load) * dt;
    if (dead === null && (f < 47.5 || f > 51.5)) dead = t;
    nadir = Math.min(nadir, f); peak = Math.max(peak, f);
    if (i % 10 === 0) { out.t.push(t); out.f.push(dead === null ? f : NaN); out.fcr.push(r); out.shed.push(shed); out.over.push(cut); }
  }
  return { ...out, nadir, peak, dead, rocof: (-loss * F0) / (2 * H * load), shedShare: shed / load, end: f, hits: steps.filter((s) => s.hit).length };
}

/* DC power flow: nodes [{p}] in MW (sum is balanced on the slack = spread), lines [{a, b, x, cap, on}]. Returns the flow of each line, or
   the flows island by island if the network has fallen apart (each island is balanced by shedding or curtailing pro rata). */
export function dcflow(nodes, lines) {
  const n = nodes.length, comp = Array(n).fill(-1); let c = 0;
  for (let i = 0; i < n; i++) { if (comp[i] >= 0) continue; const q = [i]; comp[i] = c; while (q.length) { const u = q.pop(); for (const l of lines) if (l.on) { const v = l.a === u ? l.b : l.b === u ? l.a : -1; if (v >= 0 && comp[v] < 0) { comp[v] = c; q.push(v); } } } c++; }
  const p = nodes.map((x) => x.p), served = nodes.map(() => 1), flow = lines.map(() => 0);
  for (let k = 0; k < c; k++) {
    const id = nodes.map((_, i) => i).filter((i) => comp[i] === k), gen = id.reduce((s, i) => s + Math.max(0, p[i]), 0), dem = id.reduce((s, i) => s - Math.min(0, p[i]), 0);
    const m = Math.min(gen, dem); for (const i of id) { const q = p[i] > 0 ? (gen ? m / gen : 0) : (dem ? m / dem : 1); served[i] = q; p[i] *= q; }
    const u = id.slice(1), N = u.length; if (!N) continue; // first node of the island is the reference
    const A = u.map(() => Array(N + 1).fill(0)); u.forEach((i, r) => { A[r][N] = p[i]; });
    for (const l of lines) if (l.on && comp[l.a] === k) { const y = 1 / l.x, a = u.indexOf(l.a), b = u.indexOf(l.b); if (a >= 0) A[a][a] += y; if (b >= 0) A[b][b] += y; if (a >= 0 && b >= 0) { A[a][b] -= y; A[b][a] -= y; } }
    for (let i = 0; i < N; i++) { let m2 = i; for (let r = i + 1; r < N; r++) if (Math.abs(A[r][i]) > Math.abs(A[m2][i])) m2 = r; [A[i], A[m2]] = [A[m2], A[i]]; for (let r = 0; r < N; r++) if (r !== i) { const g = A[r][i] / A[i][i]; for (let q = i; q <= N; q++) A[r][q] -= g * A[i][q]; } }
    const th = Array(n).fill(0); u.forEach((i, r) => { th[i] = A[r][N] / A[r][r]; });
    lines.forEach((l, j) => { if (l.on && comp[l.a] === k) flow[j] = (th[l.a] - th[l.b]) / l.x; });
  }
  return { flow, served, comp, islands: c };
}

/* Voltage along a lossless line at 50 Hz. L km, p = load in units of the natural (surge impedance) load, unity power factor, sending end at 1.
   Returns [[km from the sending end, V per unit]], or null when the power cannot be delivered. */
export function profile(L, p, n = 60) {
  const beta = 1.06e-3, c = Math.cos(beta * L), s = Math.sin(beta * L); // rad per km for an overhead line
  const D = 1 - 4 * c * c * p * p * s * s; if (D < 0) return null;
  const vr = Math.sqrt((1 + Math.sqrt(D)) / (2 * c * c)), out = [];
  for (let i = 0; i <= n; i++) { const x = (L * i) / n, d = beta * (L - x); out.push([x, Math.hypot(vr * Math.cos(d), (p / vr) * Math.sin(d))]); }
  return out;
}
/* Reactive power a line gives (+) or takes (−), Mvar, from its charging and its series reactance; U in kV */
export const lineQ = (U, L, P, Zc = 250) => { const x = 0.265, b = x / (Zc * Zc); return b * L * U * U - x * L * (P / U) ** 2; };

/* An island being restarted: generation online G (MW, inertia H s), a block of load dP MW is switched on. Governor with 5 % droop and a time lag. */
export function pickup(G, dP, { H = 4, lag = 5, droop = 0.05, T = 30, dt = 0.02, base = 0, f0 = 0 } = {}) {
  let d = f0, g = 0, lo = f0; const t = [], f = [];
  for (let i = 0; i <= T / dt; i++) {
    const want = -(d - f0) / F0 / droop * G; g += (want - g) * dt / lag;
    d += ((g - dP - 0.015 * (base + dP) * (d - f0)) * F0) / (2 * H * G) * dt; lo = Math.min(lo, d);
    if (i % 5 === 0) { t.push(i * dt); f.push(F0 + d); }
  }
  return { t, f, nadir: F0 + lo, end: F0 + d };
}
