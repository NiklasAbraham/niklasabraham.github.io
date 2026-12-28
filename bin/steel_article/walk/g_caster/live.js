// The page's side of the figure: moves what moves and writes the readout, all from model.mjs. mount(root, D) can be called for any
// number of figures on a page; nothing global, no ids. D comes from build.mjs: { P: [ox, oy, k, sinA, cosA, sinE, cosE], strips, nozzles, wheel }.
// Uses from the bundle: M, strand, ... (model.mjs), path, normal, ... (shape.mjs), heat, heatTones, loop (house.mjs).
export function mount(root, D) {
  const $ = (q) => root.querySelector(q), $$ = (q) => [...root.querySelectorAll(q)];
  const svg = $('svg'), hint = $('.si-hint'), read = $('.si-read'), slider = $('input[type=range]'), out = $('output'), wheelEl = $('[data-wheel]'), say = $('[data-say]');
  const thickBtn = $$('[data-thick]'), nextBtn = $('[data-next]');
  const live = Object.fromEntries($$('[data-live]').map((e) => [e.dataset.live, e]));
  const sides = {}; for (const e of $$('[data-side]')) (sides[e.dataset.side] ??= []).push(e);
  const mould = $$('[data-p="mould"]'), strips = D.strips.map((_, i) => $(`[data-strip="${i}"]`)), pool = $('[data-pool]'), over = $('[data-over]');
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), smooth = (x) => { const t = clamp(x, 0, 1); return t * t * (3 - 2 * t); }, r1 = (x) => Math.round(x * 10) / 10;

  // camera: machine metres -> svg units
  const [ox, oy, K, sA, cA, sE, cE] = D.P, X = [sA * K, -cA * K], Y = [-cA * sE * K, -sA * sE * K]; // du -> [X0, Y1'], see px
  const px = (u, w, z) => [ox + (-w * sA + u * cA) * K, oy + ((-w * cA - u * sA) * sE - z * cE) * K];
  const poly = (pts) => 'M' + pts.map(([x, y]) => `${r1(x)} ${r1(y)}`).join('L') + 'Z', open = (pts) => 'M' + pts.map(([x, y]) => `${r1(x)} ${r1(y)}`).join('L');
  const shift = (u, w, z) => { const a = px(u, w, z), b = px(0, 0, 0); return [r1(a[0] - b[0]), r1(a[1] - b[1])]; };
  const cut = (s, q) => { const [u, z] = path(s, q); return px(u, 0, z); };
  const set = (e, k, v) => { if (e && e['_' + k] !== v) { e['_' + k] = v; e.setAttribute(k, v); } };

  // state
  const LEVELS = [950, 1010, 1070, 1130, 1190, 1250, 1310, 1370, 1430], BULGE = 0.4, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let v = 1, want = 1, D5 = D0, Dmm = 250, wantMm = 250, touring = !still, tourAt = 0, quiet = 0, clock = 0, line = 0, lastRead = '', named = null;
  const S = strand(v, Dmm);
  const slabs = [];                                               // { u0, u1, D, b, T, v }
  let front = uOf(M.HELD) + 4.5, back = 0;                        // end of the strand on the table; where the torch is on its way (0 home .. 1)
  let phase = 'wait', kerf = 0;
  const vMax = () => speedFor(M.HELD, Dmm);

  const bulgeAt = (s, tip) => BULGE * smooth(Math.max(0, Math.min(s, tip) - M.HELD) / 2.2) * (Dmm / 250);
  function station(s, tip) {
    const a = S.at(s), Ts = surfaceT(a.age, a.inMould), closed = a.open ? Infinity : closedAge(a.inMould), Tc = a.open ? M.POUR : centreT(a.age, closed, Ts), h = D5 + (s > M.HELD ? bulgeAt(s, tip) : 0);
    return { s, h, d: a.open ? (a.d / 1000) * EX * (D5 / ((Dmm / 1000) * EX)) : h / 2, open: a.open, Ts, Tc };
  }
  const closedAge = (tm) => tm + ((Dmm / 2) ** 2 - M.K_MOULD ** 2 * tm) / M.K_STRAND ** 2;

  function drawStrand() {
    const tip = S.tip(), end = sOf(front), st = [];
    for (let s = 0; s < end - 0.05; s += s < 2 ? 0.2 : 0.45) st.push(station(s, tip));
    if (tip < end) { const t = station(tip - 1e-3, tip); t.d = t.h / 2; t.open = true; st.push(t); }
    if (end > M.HELD) st.push(station(M.HELD, tip));
    st.push(station(end, tip)); st.sort((a, b) => a.s - b.s);
    const ring = (f) => { const lo = [], hi = []; for (const p of st) { const q = f(p); if (q == null) continue; lo.push(cut(p.s, q)); hi.unshift(cut(p.s, p.h - q)); } return lo.length > 1 ? poly([...lo, ...hi]) : ''; };
    set(live.skin, 'd', ring(() => 0));
    LEVELS.forEach((L, i) => set(levels[i], 'd', ring((p) => (p.Ts >= L ? 0 : p.Tc <= L ? null : ((L - p.Ts) / ((p.open ? M.FREEZE : p.Tc) - p.Ts)) * p.d))));
    set(live.core, 'd', ring((p) => (p.open ? p.d : null)));
    // chalk marks that travel with the steel, one per metre
    let marks = ''; for (let s = 1 - (((S.cast % 1) + 1) % 1); s < end; s += 1) { const p = station(s, tip), d = Math.min(p.d, p.h / 2); marks += open([cut(s, 0), cut(s, d * 0.92)]) + open([cut(s, p.h - d * 0.92), cut(s, p.h)]); }
    set(live.marks, 'd', marks);
    // the free end between the last rollers and the torch: top face
    const tail = st.filter((p) => p.s >= M.HELD - 0.01), a = tail.map((p) => { const [u, z] = path(p.s, p.h); return px(u, 0, z); }), b = tail.map((p) => { const [u, z] = path(p.s, p.h); return px(u, WIDE, z); });
    const T = heatTones(tail[tail.length >> 1].Ts); set(live.tail, 'd', poly([...a, ...[...b].reverse()])); set(live.tail, 'fill', T.top); set(live.tail, 'stroke', T.edge);
    return tip;
  }
  function drawStrips() {                                          // colour of the hot faces between the rollers
    D.strips.forEach((g, i) => {
      const T = heatTones(surf(g.s0 + 0.4)), e = strips[i]; set(e, 'fill', g.tone > 3 ? T.top : T.shade[g.tone]); set(e, 'stroke', T.edge);
      const q = g.loose ? D5 : 0, n = 3, lo = [], hi = [];
      if (e._q !== q) { for (let j = 0; j <= n; j++) { const [u, z] = path(g.s0 + ((g.s1 - g.s0) * j) / n, q); lo.push(px(u, 0, z)); hi.unshift(px(u, WIDE, z)); } e._q = q; set(e, 'd', poly([...lo, ...hi])); }
    });
    const T = heatTones(1500); set(pool, 'd', poly([px(0, 0, ZC + M.MOULD), px(D5, 0, ZC + M.MOULD), px(D5, WIDE, ZC + M.MOULD), px(0, WIDE, ZC + M.MOULD)])); set(pool, 'fill', T.top); set(pool, 'stroke', T.edge);
  }
  const surf = (s) => { const a = S.at(s); return surfaceT(a.age, a.inMould); };

  function drawThick() {                                           // the movable halves follow the slab
    const d = D0 - D5;
    SEGS.forEach((g, i) => { const [nu, nz] = normal(g.sm), t = shift(-nu * d, 0, -nz * d); for (const e of sides['l' + i] ?? []) set(e, 'transform', d ? `translate(${t})` : 'translate(0 0)'); });
    let f = '';
    for (const [s, sg, w] of D.nozzles) { const tipq = sg < 0 ? -0.36 : D5 + 0.36, face = sg < 0 ? 0 : D5, c = path(s, tipq), p0 = px(c[0], w, c[1]); for (const x of [-0.17, 0, 0.17]) { const e = path(s + x, face + (sg < 0 ? -0.02 : 0.02)); f += open([p0, px(e[0], w, e[1])]); } }
    set(live.spray, 'd', f);
    const x = vMax(); set(over, 'd', x < M.SPEED[1] ? open(Array.from({ length: 16 }, (_, i) => wheelPt(x + ((M.SPEED[1] - x) * i) / 15, 1.6))) : '');
  }

  // wheel: a plane in space, so it turns as a flat drawing
  const Q = wheelAt(), c0 = px(...Q.c), vec = (a, m) => { const p = px(Q.c[0] + a[0] * m, Q.c[1] + a[1] * m, Q.c[2] + a[2] * m); return [p[0] - c0[0], p[1] - c0[1]]; };
  const e1 = vec(Q.right, 1), e2 = vec(Q.up, 1), e3 = vec(Q.a, 1), angleOf = (x) => WHEEL.from + ((WHEEL.to - WHEEL.from) * (x - M.SPEED[0])) / (M.SPEED[1] - M.SPEED[0]);
  const onFace = (a, r, o = 0) => [c0[0] + (Math.sin(a) * e1[0] + Math.cos(a) * e2[0]) * r + e3[0] * o, c0[1] + (Math.sin(a) * e1[1] + Math.cos(a) * e2[1]) * r + e3[1] * o], wheelPt = (x, r) => onFace(angleOf(x), r, -0.2);
  function drawWheel() {
    const a = angleOf(v), bar = (t, r0, r1b, w0, w1) => { const p = (r, o) => { const q = onFace(a + t, r, 0), n = onFace(a + t + Math.PI / 2, o, 0); return [q[0] + n[0] - c0[0], q[1] + n[1] - c0[1]]; }; return poly([p(r0, -w0), p(r1b, -w1), p(r1b, w1), p(r0, w0)]); };
    set(live.spokes, 'd', [Math.PI * 2 / 3, -Math.PI * 2 / 3].map((t) => bar(t, 0.2, WHEEL.r - 0.05, 0.13, 0.09)).join(''));
    set(live.pointer, 'd', bar(0, 0.2, WHEEL.r - 0.05, 0.15, 0.05));
    set(live.tick, 'd', poly([onFace(a - 0.055, WHEEL.r + 0.09), onFace(a + 0.055, WHEEL.r + 0.09), onFace(a, WHEEL.r + 0.25)]));
    const g = onFace(a + Math.PI, WHEEL.r, 0.1), h = onFace(0, 0, 0); set(live.grip, 'transform', `translate(${r1(g[0] - h[0])} ${r1(g[1] - h[1])})`);
  }

  function drawMarker(target) {                                    // where the core will end if the speed stays as it is
    const s = Math.min(target, sOf(DOOR) - 0.4), q = D5 + 1.24, W = 0.45, p = (ds, dq) => { const [u, z] = path(s + ds, q + dq); return px(u, W, z); };
    set(live.flag, 'd', poly([p(0, 0), p(-0.26, 0.55), p(0.26, 0.55)])); set(live.stem, 'd', open([p(0, 0.55), p(0, 1.05)]));
  }

  function slabSvg(b) {                                            // one cut piece: end face, open side, top; three shades of its own heat
    const u1 = Math.min(b.u1, DOOR), u0 = b.u0, h = b.h; if (u0 >= DOOR - 0.01) return '';
    const z0 = ZB, z1 = ZB + h, T = heatTones(b.Ts), f = (pts, c, e) => `<path d="${poly(pts)}" fill="${c}"${e ? ` stroke="${e}"` : ''}/>`;
    let s = f([px(u0, 0, z1), px(u1, 0, z1), px(u1, WIDE, z1), px(u0, WIDE, z1)], T.top, T.edge);
    s += f([px(u0, 0, z0), px(u0, WIDE, z0), px(u0, WIDE, z1), px(u0, 0, z1)], heat(b.Ts).fill, T.edge) + f([px(u0, 0, z0), px(u1, 0, z0), px(u1, 0, z1), px(u0, 0, z1)], heat(b.Ts).fill, T.edge);
    for (const L of [1010, 1130, 1250, 1370]) { if (b.Tc <= L) break; const d = (clamp((L - b.Ts) / (b.Tc - b.Ts), 0, 1) * h) / 2, c = heat(L + 40).fill, w = Math.min(0.7, d); s += f([px(u0, w, z0 + d), px(u0, WIDE - w, z0 + d), px(u0, WIDE - w, z1 - d), px(u0, w, z1 - d)], c) + f([px(u0, 0, z0 + d), px(u1, 0, z0 + d), px(u1, 0, z1 - d), px(u0, 0, z1 - d)], c); }
    return s;
  }

  function table(dt) {                                             // torch and slabs. dt in seconds of page time, v in m/min = m/s here
    const m = (v * M.FAST * dt) / 60; front += m;
    if (phase === 'wait' && front >= TORCH.home + TORCH.slab) { phase = 'cut'; kerf = TORCH.home + (front - TORCH.home - TORCH.slab); back = 0; }
    if (phase === 'cut') {
      kerf += m; back = clamp((kerf - TORCH.home) / TORCH.travel, 0, 1);
      if (back >= 1) { const p = station(sOf(kerf), S.tip()); slabs.push({ u0: kerf + 0.04, u1: front, h: p.h, Ts: p.Ts, Tc: p.Tc, v }); front = kerf; phase = 'home'; }
    } else if (phase === 'home') { back = Math.max(0, back - dt / 0.9); if (!back) phase = 'wait'; }
    for (const b of slabs) { b.v += (3.2 - b.v) * (1 - Math.exp(-dt / 0.7)); b.u0 += b.v * dt; b.u1 += b.v * dt; b.Ts -= 3 * dt; }
    while (slabs.length && slabs[0].u0 >= DOOR) slabs.shift();
  }
  function drawTable() {
    const du = phase === 'cut' ? kerf - TORCH.home : back * TORCH.travel, dw = phase === 'cut' ? smooth((back - 0.06) / 0.88) * 1.75 : phase === 'home' ? back * 1.75 : 0;
    const a = shift(du, 0, 0), h = shift(du, -dw, 0), hh = D5 - D0; for (const e of sides.torch ?? []) set(e, 'transform', `translate(${a})`); for (const e of sides.head ?? []) set(e, 'transform', `translate(${h})`);
    set(live.slabs, 'html', ''); const s = slabs.map(slabSvg).reverse().join(''); if (live.slabs._s !== s) live.slabs.innerHTML = live.slabs._s = s;
    const on = phase === 'cut' && back > 0.05, top = ZB + D5 + (on ? bulgeAt(sOf(kerf), S.tip()) : 0), w = 1.52 - dw, u = TORCH.home + 0.47 - 0.47 + du;
    if (on) {
      const c = Math.max(0, w), f = heat(1650); set(live.kerf, 'd', open([px(u, WIDE, top), px(u, c, top)]) + (w <= 0 ? open([px(u, 0, top), px(u, 0, ZB)]) : ''));
      const t = px(TORCH.home + 0.47 + du, w, 2.92), p = px(u, w, top); set(live.flame, 'd', poly([[t[0] - 1.6, t[1]], [t[0] + 1.6, t[1]], p])); set(live.flame, 'fill', f.fill); set(live.flame, 'stroke', f.edge);
    } else { set(live.kerf, 'd', ''); set(live.flame, 'd', ''); }
  }

  function drawRollers() {                                         // a key line on every roller end, turning with the strand
    const a = (S.cast / ROLL) % (2 * Math.PI); let d = '';
    const one = (u, z, t) => { const c = Math.cos(t), s = Math.sin(t); d += open([px(u + 0.1 * c, 0, z + 0.1 * s), px(u + 0.23 * c, 0, z + 0.23 * s)]) + open([px(u - 0.1 * c, 0, z - 0.1 * s), px(u - 0.23 * c, 0, z - 0.23 * s)]); };
    PAIRS.forEach((s, i) => { const g = normal(SEGS[(i / 3) | 0].sm), q = path(s, -ROLL), p = path(s, D0 + ROLL), e = D0 - D5; one(q[0], q[1], -a + i); one(p[0] - g[0] * e, p[1] - g[1] * e, a + i); });
    TABLE.forEach((u, i) => one(u, ZB - ROLL, -a + i)); set(live.keys, 'd', d);
  }

  const words = () => { const L = coreLength(v, Dmm), tip = S.tip(), late = Math.abs(L - tip) > 0.4; return { L, tip, late, long: tip > M.HELD + 0.05 }; };
  function readout() {
    const w = words();
    const s = `<b>${v.toFixed(2)} m/min</b> · skin ${skinAtMouldExit(v).toFixed(0)} mm below the mould · <b>liquid to ${w.tip.toFixed(1)} m</b>${w.late ? `, going to ${w.L.toFixed(1)}` : `, rollers to ${M.HELD}`} · ${metresPerHour(v).toFixed(0)} m/h, ${Math.round(tonnesPerHour(v, Dmm) / 5) * 5} t/h`;
    if (s !== lastRead) read.innerHTML = lastRead = s;
    if (document.activeElement !== slider || touring) slider.value = v.toFixed(2); out.textContent = `${(touring ? v : want).toFixed(2)} m/min`;
    if (!named) hint.textContent = w.long ? 'Liquid past the last rollers: nothing holds the skin there, and the slab swells' : HINT;
  }
  const HINT = hint.textContent;

  function draw() { drawStrand(); drawStrips(); drawRollers(); drawTable(); drawWheel(); drawMarker(coreLength(v, Dmm)); readout(); }

  // the quiet tour when nobody touches it: normal speed, too fast, slow, and back; [until second, speed]
  const TOUR = [[9, 1], [15, 1.52], [37, 1.52], [45, 0.75], [62, 0.75], [68, 1], [80, 1]];
  const tour = (t) => { t %= 80; let p = [0, 1]; for (const q of TOUR) { if (t < q[0]) return p[1] + (q[1] - p[1]) * smooth((t - p[0]) / (q[0] - p[0])); p = q; } return 1; };

  function tick(t, dt) {
    clock = t; if (!touring && t > quiet) { touring = !still; tourAt = t - nearest(v); }
    if (touring && dt) want = tour(t - tourAt);
    v += (want - v) * (1 - Math.exp(-dt / 0.35)); if (Math.abs(want - v) < 5e-4) v = want;
    if (D5 !== (wantMm / 1000) * EX) { const goal = (wantMm / 1000) * EX; D5 += (goal - D5) * (dt ? 1 - Math.exp(-dt / 0.3) : 1); if (Math.abs(D5 - goal) < 0.004 || !dt) D5 = goal; drawThick(); }
    S.step((dt * M.FAST) / 60, v); table(dt);
    const osc = still ? 0 : 1.1 * Math.sin(t * 2 * Math.PI * 1.1); for (const e of mould) set(e, 'transform', `translate(0 ${r1(osc)})`); for (const e of sides.l0 ?? []) if (e.dataset.p === 'mould') { const m = shift(D5 - D0, 0, 0); set(e, 'transform', `translate(${m[0]} ${r1(m[1] + osc)})`); }
    for (const e of sides.rod ?? []) set(e, 'transform', `translate(0 ${r1(-(v - 0.6) * 0.14 * cE * K * 1)})`);
    if (live.spray) live.spray.setAttribute('stroke-dashoffset', r1(-t * 14)); draw();
  }
  const nearest = (x) => (x > 1.25 ? 15 : x < 0.85 ? 45 : 0);
  const steer = (x) => { want = clamp(Math.round(x * 100) / 100, ...M.SPEED); touring = false; quiet = clock + 24; wheelEl.setAttribute('aria-valuenow', want.toFixed(2)); wheelEl.setAttribute('aria-valuetext', `${want.toFixed(2)} metres a minute, liquid core ${coreLength(want, Dmm).toFixed(1)} metres`); if (still) { v = want; S.settle(v); draw(); } };
  const setThick = (mm) => { if (mm === wantMm) return; wantMm = Dmm = mm; S.thick = mm; S.settle(v); thickBtn.forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.thick === mm))); touring = false; quiet = clock + 24; if (still) tick(0, 0); };

  // hands: wheel, slider, buttons, keys
  let grab = null;
  const inv = (ev) => { const b = svg.getBoundingClientRect(), f = svg.viewBox.baseVal.width / b.width, x = (ev.clientX - b.left) * f - c0[0], y = (ev.clientY - b.top) * f - c0[1], det = e1[0] * e2[1] - e1[1] * e2[0]; return Math.atan2((x * e2[1] - y * e2[0]) / det, (e1[0] * y - e1[1] * x) / det); };
  wheelEl.addEventListener('pointerdown', (e) => { grab = { a: inv(e), v: touring ? v : want }; wheelEl.setPointerCapture(e.pointerId); wheelEl.focus({ preventScroll: true }); steer(grab.v); e.preventDefault(); });
  wheelEl.addEventListener('pointermove', (e) => { if (!grab) return; const a = inv(e); let d = a - grab.a; d -= Math.round(d / (2 * Math.PI)) * 2 * Math.PI; grab.a = a; grab.v = clamp(grab.v + (d * (M.SPEED[1] - M.SPEED[0])) / (WHEEL.to - WHEEL.from), ...M.SPEED); steer(grab.v); });
  for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) wheelEl.addEventListener(n, () => { grab = null; });
  wheelEl.addEventListener('keydown', (e) => { const s = e.shiftKey ? 0.2 : 0.05, k = { ArrowRight: s, ArrowUp: s, ArrowLeft: -s, ArrowDown: -s }[e.key]; if (k) steer((touring ? v : want) + k); else if (e.key === 'Home') steer(M.SPEED[0]); else if (e.key === 'End') steer(M.SPEED[1]); else return; e.preventDefault(); });
  slider.addEventListener('input', () => steer(+slider.value));
  thickBtn.forEach((b) => b.addEventListener('click', () => setThick(+b.dataset.thick)));

  // names: hover, tap, or the button
  const parts = Object.keys(PARTS).filter((p) => $(`[data-p="${p}"]`));
  const name = (p) => { if (p === named) return; named = p; for (const e of $$('[data-on]')) e.removeAttribute('data-on'); if (p) { for (const e of $$(`[data-p="${p}"]`)) e.setAttribute('data-on', ''); hint.innerHTML = `<b>${PARTS[p][0]}</b>: ${PARTS[p][1]}`; } else { hint.textContent = HINT; lastRead = ''; readout(); } };
  svg.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && !grab) name(e.target.closest('[data-p]')?.dataset.p ?? null); });
  svg.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') name(null); });
  svg.addEventListener('click', (e) => { const p = e.target.closest('[data-p]')?.dataset.p; if (p && p !== 'wheel') name(p); });
  nextBtn?.addEventListener('click', () => { const i = parts.indexOf(named); name(parts[(i + 1) % parts.length]); if (say) say.textContent = `${PARTS[named][0]}: ${PARTS[named][1]}`; });

  const levels = LEVELS.map((L) => { const e = document.createElementNS('http://www.w3.org/2000/svg', 'path'); e.setAttribute('fill', heat(L + 30).fill); live.levels.append(e); return e; });
  const paint = (e, f, s) => { e.setAttribute('fill', f); e.setAttribute('stroke', s); };
  paint(live.skin, heat(920).fill, heat(900).edge); paint(live.core, heat(1560).core, heat(1450).edge); live.marks.setAttribute('stroke', heat(900).edge);
  // start in steady casting, with a slab on its way
  front = TORCH.home + 2.4; drawThick(); draw();
  const run = loop(root, tick);
  return { steer, setThick, name, step: (sec, n = 1) => { for (let i = 0; i < n; i++) tick(clock + sec, sec); }, state: () => ({ v, want, tip: S.tip(), L: coreLength(v, Dmm), D: Dmm, front, slabs: slabs.length, touring }), hold: () => { touring = false; quiet = Infinity; }, stop: () => run.stop() };
}
