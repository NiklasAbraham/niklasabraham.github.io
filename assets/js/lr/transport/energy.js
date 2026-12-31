export default function (el, K) {
  const c = K.c, parts = [{ key: 'r', name: 'Rolling', c: c.b }, { key: 'a', name: 'Air', c: c.d }, { key: 's', name: 'Slope', c: c.a }];
  const st = { v: 80, i: 0, f: 100 };
  const calc = () => {
    const f = st.f / 100, g = 9.81, i = st.i / 1000, v = st.v, mw = 22 + 60 * f, N = 30, pay = N * 60 * f, M = 90 + N * mw;
    const roll = N * (6.5 * mw + 320 + 0.046 * v * mw) + 6.5 * 90 + 320 + 0.046 * v * 90, air = 0.096 * v * v * (N + 4), sl = M * 1000 * g * i;
    const vl = Math.min(80, v) / 3.6, ml = 15 + 25 * f, pl = 25 * f, rl = ml * 1000 * g * 0.0055, al = 0.6 * 5.5 * vl * vl, ss = ml * 1000 * g * i;
    return { M, pay, ml, pl, T: { r: roll / pay, a: air / pay, s: sl / pay }, L: { r: rl / pl, a: al / pl, s: ss / pl } };
  };
  const sum = (o) => o.r + o.a + o.s, sc = (o, k) => ({ r: o.r * k, a: o.a * k, s: o.s * k });
  const A = K.h('div', {}), B = K.h('div', {}), out = K.readout(); let c1, c2;
  const go = () => {
    const q = calc(), eT = 1 / 1000 / 0.85, eL = 1 / 1000 / 0.42, f1 = (v) => K.fmt(v, 0) + ' N', f2 = (v) => K.fmt(v, 2) + ' MJ';
    const a = { rows: [{ name: 'Freight train', values: q.T }, { name: 'Lorry', values: q.L }], max: Math.max(320, sum(q.L) * 1.05) }, b = { rows: [{ name: 'Freight train', values: sc(q.T, eT) }, { name: 'Lorry', values: sc(q.L, eL) }], max: Math.max(0.8, sum(q.L) * eL * 1.05) };
    if (!c1) { c1 = K.chart.stack(A, { unit: 'Pull needed for each tonne of goods, newtons', parts, fmt: f1, ...a }); c2 = K.chart.stack(B, { unit: 'Energy from the wire or the tank for one tonne over one kilometre, megajoules', parts, fmt: f2, nokey: true, ...b }); } else { c1.update(a); c2.update(b); }
    const r = (sum(q.L) * eL) / (sum(q.T) * eT);
    out.set([['Train weighs', K.fmt(q.M, 0) + ' t'], ['Goods on the train', K.fmt(q.pay, 0) + ' t'], ['The same goods need', K.fmt(q.pay / q.pl, 0) + ' lorries'], ['The lorry needs', K.fmt(r, 1) + ' times the energy']]);
  };
  const S = (label, k, min, max, step, fmt) => K.slider({ label, min, max, step, value: st[k], fmt, on: (v) => { st[k] = v; if (ready) go(); } }); let ready = false;
  el.append(K.row(S('Slope', 'i', 0, 25, 1, (v) => v ? v + ' m up per km' : 'flat'), S('Speed (lorry at most 80)', 'v', 40, 120, 5, (v) => v + ' km/h'), S('How full', 'f', 20, 100, 5, (v) => v + ' %')), A, B, out); ready = true; go();
}
