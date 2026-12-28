/* Camera, tile cache, tour, controls. The drawing itself lives in kit.js, st_*.js and extra.js.
   WORKS.mount(figure) draws the whole works, or one unit alone when the figure has data-solo. All figures of a page share the tiles. */
(function () {
'use strict';
const W = window.WORKS, K = W.K, TILE = 512, Y0 = -1240, Y1 = 330;
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const X1 = W.width; W.route = 11; // stations after the eleventh stand off the route and are only shown alone
/* ---- tiles ---- */
const cache = new Map(); let maxTiles = 220, tick = 0;
const byLayer = {}; W.parts.forEach((p) => (byLayer[p.layer] ||= []).push(p));
function tile(layer, k, ix, iy, make) {
  const key = layer + '|' + k + '|' + ix + '|' + iy; let t = cache.get(key); if (t !== undefined) { if (t) t.u = tick; return t; } if (!make) return undefined;
  const s = 2 ** k, w = TILE / s, x = ix * w, y = iy * w, ps = (byLayer[layer] || []).filter((p) => p.x0 < x + w && p.x1 > x && p.y0 < y + w && p.y1 > y);
  if (!ps.length) { cache.set(key, null); return null; }
  made++; const c = document.createElement('canvas'); c.width = c.height = TILE; const q = c.getContext('2d'); q.setTransform(s, 0, 0, s, -x * s, -y * s); K.use(q, s); K.still = true;
  for (const p of ps) { q.save(); try { p.fn(); } catch (e) { console.error(layer, p.x0, e); } q.restore(); }
  t = { c, u: tick }; cache.set(key, t);
  let n = 0; for (const v of cache.values()) if (v) n++;
  if (n > maxTiles) { const a = [...cache.entries()].filter((e) => e[1] && !e[0].includes('|-1|')).sort((p, q2) => p[1].u - q2[1].u); for (let i = 0; i < n - maxTiles + 12 && i < a.length; i++) if (a[i][1].u < tick) cache.delete(a[i][0]); }
  return t;
}
let budget = 0, full = false, missing = 0, made = 0, most = 3; // tiles made in this frame: their raster cost comes later, so the number is capped too
const level = (z, d) => Math.max(-4, Math.min(4, Math.ceil(Math.log2(z * d) - (d > 1.4 ? 0.5 : 0.3))));
const hallX = (h, x) => x - Math.max(-150, Math.min(150, (x - h.mid) * 0.1));
W.mount = function (root) {
const $ = (q) => root.querySelector(q), solo = root.dataset.solo != null;
const cv = $('canvas.main'), stage = $('.w-stage'), ov = $('canvas.over') || document.createElement('canvas'), lab = $('.w-labels'), txt = $('.w-text') || document.createElement('div');
const g = cv.getContext('2d', { alpha: false }), og = ov.getContext('2d'); let VW = 1100, VH = 560, D = 1, phone = false, first = true;
const cam = { x: 9000, y: -400, z: 0.5 };
let flow = null, cur = 3, running = !REDUCED, visible = true, clock = 0, arrive = 0, tour = null, fly = null, dirty = true, miss = 1;
// fill the tiles of the neighbouring stops while nothing else is to do, one or two a frame
function ahead(until) { if (solo) return; const sp = []; if (tour) { const i = TL.a.findIndex((q) => tour.t < q.t1); for (const q of TL.a.slice(i, i + 3)) sp.push(q.b); } else for (const i of [cur, cur + 1, cur - 1]) if (i < W.route && W.stations[i]) sp.push(mainShot(W.stations[i])); for (const c of sp) { const k = level(c.z, D), w = TILE / 2 ** k, x0 = c.x - VW / 2 / c.z, x1 = c.x + VW / 2 / c.z, y0 = Math.max(Y0, c.y - VH / 2 / c.z), y1 = Math.min(Y1 + 60, c.y + VH / 2 / c.z); const L = [['behind', 0], ['main', 0], ['front', 0], ['far', c.x * 0.45 + 200 - c.x], ['mid', c.x * 0.8 + 100 - c.x]]; for (const h of W.halls) if (h.x1 > x0 && h.x0 < x1) L.push(['hall:' + h.id, hallX(h, c.x) - c.x]); for (const [n, dx] of L) for (let iy = Math.floor(y0 / w); iy * w < y1; iy++) for (let ix = Math.floor((x0 + dx) / w); ix * w < x1 + dx; ix++) if (cache.get(n + '|' + k + '|' + ix + '|' + iy) === undefined) { if (performance.now() > until || made > 1) return; tile(n, k, ix, iy, true); } }
  const w = TILE * 2; for (const n of ['behind', 'main', 'front']) for (let ix = 0; ix * w < X1; ix++) for (const iy of [-2, -1, 0]) if (cache.get(n + '|-1|' + ix + '|' + iy) === undefined) { if (performance.now() > until || made > 1) return; tile(n, -1, ix, iy, true); } }
function layer(ctx, name, cx, cy, z, vw, vh, d) {
  const k = level(z, d), s = 2 ** k, w = TILE / s, x0 = cx - vw / 2 / z, x1 = cx + vw / 2 / z, y0 = Math.max(Y0 - 60, cy - vh / 2 / z), y1 = Math.min(Y1 + 60, cy + vh / 2 / z);
  for (let iy = Math.floor(y0 / w); iy * w < y1; iy++) for (let ix = Math.floor(x0 / w); ix * w < x1; ix++) {
    let t = tile(name, k, ix, iy, false);
    if (t === undefined && (full || made < 1 || (performance.now() < budget && made < most))) t = tile(name, k, ix, iy, true);
    const X = (ix * w - cx) * z + vw / 2, Y = (iy * w - cy) * z + vh / 2, S = w * z;
    if (t) ctx.drawImage(t.c, X, Y, S + 0.4, S + 0.4);
    else if (t === undefined) { missing++; let a = ix, b = iy; for (let j = k - 1; j >= -3; j--) { a = Math.floor(a / 2); b = Math.floor(b / 2); const f = 2 ** (k - j), q = tile(name, j, a, b, false); if (q === null) break; if (q) { const u = TILE / f; ctx.drawImage(q.c, (ix - a * f) * u, (iy - b * f) * u, u, u, X, Y, S + 0.4, S + 0.4); break; } } }
  }
}
/* ---- one frame ---- */
function sky(ctx, cy, z, vw, vh) { const y = (v) => (v - cy) * z + vh / 2, q = ctx.createLinearGradient(0, y(-1500), 0, y(20)); q.addColorStop(0, '#7d90aa'); q.addColorStop(0.45, '#a9b7c8'); q.addColorStop(0.8, '#d9d6d0'); q.addColorStop(1, '#ecdcc8'); ctx.fillStyle = q; ctx.fillRect(0, 0, vw, vh); if (y(300) < vh) { ctx.fillStyle = '#33363f'; ctx.fillRect(0, y(300), vw, vh); } }
function scene(ctx, c, vw, vh, d, live) {
  ctx.setTransform(d, 0, 0, d, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.imageSmoothingQuality = 'medium';
  sky(ctx, c.y, c.z, vw, vh); layer(ctx, 'far', c.x * 0.45 + 200, c.y, c.z, vw, vh, d); layer(ctx, 'mid', c.x * 0.8 + 100, c.y, c.z, vw, vh, d);
  const x0 = c.x - vw / 2 / c.z, x1 = c.x + vw / 2 / c.z, y0 = c.y - vh / 2 / c.z, y1 = c.y + vh / 2 / c.z, X = (x) => (x - c.x) * c.z + vw / 2, Y = (y) => (y - c.y) * c.z + vh / 2;
  layer(ctx, 'behind', c.x, c.y, c.z, vw, vh, d);
  for (const h of W.halls) if (h.x1 > x0 && h.x0 < x1) { ctx.save(); ctx.beginPath(); h.clip.forEach((p, i) => i ? ctx.lineTo(X(p[0]), Y(p[1])) : ctx.moveTo(X(p[0]), Y(p[1]))); ctx.clip(); layer(ctx, 'hall:' + h.id, hallX(h, c.x), c.y, c.z, vw, vh, d); ctx.restore(); }
  layer(ctx, 'main', c.x, c.y, c.z, vw, vh, d);
  if (live) runLives(ctx, c, vw, vh, d, x0, x1, y0, y1, false);
  layer(ctx, 'front', c.x, c.y, c.z, vw, vh, d);
  if (live) runLives(ctx, c, vw, vh, d, x0, x1, y0, y1, true);
}
function runLives(ctx, c, vw, vh, d, x0, x1, y0, y1, top) {
  ctx.save(); ctx.translate(vw / 2, vh / 2); ctx.scale(c.z, c.z); ctx.translate(-c.x, -c.y); K.use(ctx, c.z * d); K.still = false;
  for (const l of W.lives) if (l.top === top && l.x1 > x0 && l.x0 < x1 && l.y0 < y1 && l.y1 > y0) { ctx.save(); try { l.fn(REDUCED || !running ? stillT(l.st) : l.st - 1 === cur ? clock - arrive : clock); } catch (e) { if (!l.err) console.error('live', l.st, e); l.err = 1; } ctx.restore(); }
  ctx.restore();
}
let frozen = null; const stillT = (st) => frozen != null ? (st - 1 === cur ? frozen - arrive : frozen) : W.stations[st - 1].still ?? 5;
const FC = { iron: '#d2571a', coal: '#1c2536', gas: '#138374', heat: '#c9861e', water: '#0b4fc0' };
function flows(ctx, c, vw, vh, kinds, wmin, t, d = 1, names = true) {
  const X = (x) => (x - c.x) * c.z + vw / 2, Y = (y) => (y - c.y) * (c.zy || c.z) + vh / 2, x0 = c.x - vw / 2 / c.z, x1 = c.x + vw / 2 / c.z;
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  for (const f of W.flows) { if (!kinds.includes(f.k)) continue; const xs = f.p.map((p) => p[0]); if (Math.max(...xs) < x0 || Math.min(...xs) > x1) continue;
    const w = Math.max(wmin, (f.w || 6) * c.z); ctx.beginPath(); f.p.forEach((p, i) => i ? ctx.lineTo(X(p[0]), Y(p[1])) : ctx.moveTo(X(p[0]), Y(p[1])));
    if (names) { ctx.lineWidth = w + 3; ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.stroke(); } ctx.lineWidth = w; ctx.strokeStyle = f.c || FC[f.k]; ctx.stroke();
    if (names) { ctx.setLineDash([w * 0.9, w * 2.6 + 6]); ctx.lineDashOffset = -t * (f.v || 46); ctx.lineWidth = Math.max(1.2, w * 0.42); ctx.strokeStyle = f.k === 'coal' ? '#b9c3d2' : '#fff'; ctx.stroke(); ctx.setLineDash([]);
      const e = f.p[f.p.length - 1], q = f.p[f.p.length - 2], a = Math.atan2(Y(e[1]) - Y(q[1]), X(e[0]) - X(q[0])), r = w * 1.3 + 4; ctx.save(); ctx.translate(X(e[0]), Y(e[1])); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(r, 0); ctx.lineTo(-r * 0.7, -r); ctx.lineTo(-r * 0.7, r); ctx.closePath(); ctx.fillStyle = f.c || FC[f.k]; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.restore(); }
  }
  if (!names) return; const used = []; ctx.textBaseline = 'middle';
  for (const f of W.flows) { if (!kinds.includes(f.k) || !f.l) continue; const lx = X(f.l[0]), ly = Y(f.l[1]); if (lx < 6 || lx > vw - 30 || ly < 12 || ly > vh - 12) continue; ctx.font = '600 12.5px Inter,system-ui,sans-serif'; const tw = ctx.measureText(f.l[2]).width, x = Math.min(vw - tw - 14, Math.max(6, lx - tw / 2 - 7)); let y = ly; const hit = () => used.some((u) => x < u[2] && x + tw + 14 > u[0] && y - 11 < u[3] && y + 11 > u[1]); let n = 0; while (hit() && n++ < 6) y += 24; if (n > 6 || y > vh - 12) continue; used.push([x, y - 11, x + tw + 14, y + 11]);
    ctx.beginPath(); ctx.roundRect(x, y - 10.5, tw + 14, 21, 5); ctx.fillStyle = 'rgba(255,255,255,.96)'; ctx.fill(); ctx.lineWidth = 1; ctx.strokeStyle = f.c || FC[f.k]; ctx.stroke(); ctx.fillStyle = '#04204b'; ctx.fillText(f.l[2], x + 7, y + 0.5); }
  ctx.textBaseline = 'alphabetic';
}
function draw() {
  W.app = { cur }; tick++; missing = 0; scene(g, cam, VW, VH, D, !flow && !first); miss = missing;
  if (first && !miss) { first = false; dirty = true; stage.classList.add('ready'); }
  g.setTransform(D, 0, 0, D, 0, 0);
  if (flow) { g.fillStyle = 'rgba(243,245,249,.62)'; g.fillRect(0, 0, VW, VH); flows(g, cam, VW, VH, [flow], 3.2, running && !REDUCED ? clock : 0, D); }
  labels(); if (!solo) over();
}
/* ---- station labels ---- */
let stepEl = null, stepOn = -1; if (solo && W.stations[root.dataset.station - 1].steps) { stepEl = document.createElement('div'); stepEl.className = 'w-steps'; W.stations[root.dataset.station - 1].steps.names.forEach((n, i) => { const e = document.createElement('span'); e.innerHTML = `<b>${i + 1}</b> ${n}`; stepEl.append(e); }); stage.after(stepEl); }
const els = Array.from({ length: solo ? 8 : 3 }, () => { const e = document.createElement('div'); e.className = 'w-lab'; e.hidden = true; lab.append(e); return e; });
function labels() {
  const s = W.stations[cur]; let si = 0, sd = 1e9; if (solo) si = s.main || 0; else s.shots.forEach((q, j) => { const f = fit(q), d = Math.abs(f.x - cam.x) * cam.z / VW + Math.abs(Math.log2(cam.z / f.z)); if (d < sd) { sd = d; si = j; } }); const shot = solo ? mainShot(s) : fit(s.shots[si]), LB = solo && !phone ? (s.solo?.labels || s.labels).concat(s.more || []) : si === (s.main || 0) ? s.labels : s.shots[si].labels || [], z = shot.z, on = !flow && Math.abs(Math.log2(cam.z / z)) < 0.42 && Math.abs(cam.x - shot.x) < VW / cam.z * 0.2 && !(fly && fly.u < 0.86);
  const X = (x) => (x - cam.x) * cam.z + VW / 2, Y = (y) => (y - cam.y) * cam.z + VH / 2;
  const now = REDUCED || !running ? stillT(cur + 1) : clock - arrive; // a label with f(t) follows its part, or hides when f gives nothing
  if (stepEl) { const k = s.steps.at(now); if (k !== stepOn) { stepOn = k; [...stepEl.children].forEach((e, i) => e.classList.toggle('on', i === k)); } }
  els.forEach((e, i) => { let l = LB[i]; const ky = cur + ':' + si + ':' + i, at = l && l.f ? l.f(now) : 0; if (!on || !l || at === null) { e.hidden = true; return; } if (at) l = { ...l, x: at[0], y: at[1] }; if (e.dataset.k !== ky) { e.dataset.k = ky; e.innerHTML = '<b>' + l.t + '</b>' + (l.s && !phone ? '<i>' + l.s + '</i>' : ''); } e.hidden = false;
    const tx = X(l.x), ty = Y(l.y), w = e.offsetWidth, h = e.offsetHeight; let x, y; if (phone) { x = 8; y = 8 + i * (h + 5); const od = LB.map((q, j) => [q.x, j]).filter((q) => X(q[0]) > 4 && X(q[0]) < VW - 4).sort((a, b) => b[0] - a[0]), ord = od.findIndex((q) => q[1] === i); if (ord < 0) { e.hidden = true; return; } y = 8 + ord * (h + 5); x = tx - w * 0.5; if (ord) x = Math.min(x, X(od[ord - 1][0]) - w - 8); if (ord > 1) x = Math.min(x, X(od[ord - 2][0]) - w - 8); x = Math.max(6, Math.min(VW - w - 6, x)); } else { x = X(l.lx) - (l.a === 'r' ? w : l.a === 'c' ? w / 2 : 0); y = Y(l.ly) - h / 2; x = Math.max(8, Math.min(VW - w - 8, x)); y = Math.max(8, Math.min(VH - h - 8, y)); }
    e.style.transform = `translate(${x}px,${y}px)`; if (tx < 4 || tx > VW - 4 || ty < 4 || ty > VH - 4) { e.hidden = true; return; }
    const ex = Math.max(x, Math.min(x + w, tx)), ey = Math.max(y, Math.min(y + h, ty)); g.beginPath(); g.moveTo(ex, ey); g.lineTo(tx, ty); g.lineWidth = 3.4; g.strokeStyle = 'rgba(255,255,255,.75)'; g.stroke(); g.lineWidth = 1.3; g.strokeStyle = '#04204b'; g.stroke(); g.beginPath(); g.arc(tx, ty, 3.6, 0, 7); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 1.6; g.stroke(); });
}
/* ---- overview strip ---- */
let base = null, OW = 1100, OH = 78;
function over(force) {
  const zx = OW / X1; if (!base || force) { base = document.createElement('canvas'); base.width = OW * D; base.height = OH * D; const b = base.getContext('2d'), f = full; full = true; const c = { x: X1 / 2, y: -470, z: zx }, vh2 = OH / (phone ? 1.7 : 1); const tmp = document.createElement('canvas'); tmp.width = OW * D * (phone ? 2 : 1); tmp.height = vh2 * D * (phone ? 2 : 1); scene(tmp.getContext('2d'), c, OW, vh2, D * (phone ? 2 : 1), false); full = f; b.drawImage(tmp, 0, 0, base.width, base.height); }
  og.setTransform(1, 0, 0, 1, 0, 0); og.drawImage(base, 0, 0); og.setTransform(D, 0, 0, D, 0, 0); if (flow) { og.fillStyle = 'rgba(243,245,249,.72)'; og.fillRect(0, 0, OW, OH); flows(og, { x: X1 / 2, y: -470, z: zx, zy: zx * (phone ? 1.7 : 1) }, OW, OH, [flow], 1.8, 0, D, false); }
  const zy = zx * (phone ? 1.7 : 1), x = (cam.x - VW / 2 / cam.z) * zx, w = VW / cam.z * zx, y = Math.max(1, (cam.y - VH / 2 / cam.z + 470) * zy + OH / 2), y2 = Math.min(OH - 1, (cam.y + VH / 2 / cam.z + 470) * zy + OH / 2);
  og.fillStyle = 'rgba(255,255,255,.3)'; og.fillRect(0, 0, x, OH); og.fillRect(x + w, 0, OW - x - w, OH); og.lineWidth = 2; og.strokeStyle = '#0b4fc0'; og.beginPath(); og.roundRect(Math.max(1, x), y, Math.max(6, Math.min(w, OW - 2)), y2 - y, 3); og.stroke();
}
/* ---- camera moves ---- */
const fit = (s) => { let w = s.w, x = s.x, y = s.y, h = s.h || w * 0.5; if (phone) { w = s.pw || w * 0.5; x = s.px ?? x; y = s.py ?? y; h = s.ph || Math.min(h, w * 1.2); } const z = Math.min(VW / w, VH / h); return { x, y, z }; };
const mainShot = (s) => fit(solo && s.solo && !phone ? s.solo : s.shots[s.main || 0]);
function between(a, b, u) { // log zoom with a pull back that grows with the distance
  const e = K.ease(u), zm = Math.min(a.z, b.z), dist = Math.hypot(a.x - b.x, a.y - b.y) * zm / VW, dip = Math.max(0, Math.log(Math.max(1, dist / 1.5))) * 0.62; return { x: K.lerp(a.x, b.x, e), y: K.lerp(a.y, b.y, e), z: Math.exp(K.lerp(Math.log(a.z), Math.log(b.z), e) - dip * Math.sin(Math.PI * e)) };
}
const clampCam = () => { cam.z = Math.max(phone ? 0.1 : 0.17, Math.min(9, cam.z)); cam.x = solo ? cam.x : Math.max(0, Math.min(X1, cam.x)); cam.y = Math.max(Y0 + 80, Math.min(Y1 - 60, cam.y)); if (solo) { const c = mainShot(W.stations[cur]), a = VW / c.z * 0.45, b = VH / c.z * 0.45; cam.z = Math.max(c.z * 0.8, cam.z); cam.x = Math.max(c.x - a, Math.min(c.x + a, cam.x)); cam.y = Math.max(c.y - b, Math.min(c.y + b, cam.y)); } };
function setText() {
  if (solo) return;
  const s = W.stations[cur]; if (flow) { const f = W.flowText[flow]; txt.innerHTML = `<h4><span>${f.n}</span></h4><p>${f.p}</p>`; } else txt.innerHTML = `<h4><em>${cur + 1}</em><span>${s.name}</span></h4><p>${s.text}</p><dl><dt>In</dt><dd>${s.in}</dd><dt>Out</dt><dd>${s.out}</dd></dl>`;
  root.querySelectorAll('.w-tick').forEach((b, i) => { b.classList.toggle('on', i === cur); b.setAttribute('aria-current', i === cur ? 'step' : 'false'); }); $('.w-prev').disabled = cur === 0; $('.w-next').disabled = cur === W.route - 1;
}
function setCur(i, at) { if (i === cur) return; cur = i; arrive = at ?? clock; setText(); }
function go(i, instant) { i = Math.max(0, Math.min((solo ? W.stations.length : W.route) - 1, i)); stopTour(); const to = mainShot(W.stations[i]); if (instant || REDUCED) { Object.assign(cam, to); fly = null; cur = -1; setCur(i); } else { const d = Math.hypot(to.x - cam.x, to.y - cam.y) * Math.min(cam.z, to.z) / VW; const dur = Math.min(3.4, 0.9 + Math.sqrt(d) * 0.8); fly = { a: { ...cam }, b: to, t: 0, dur, u: 0 }; cur = -1; setCur(i, clock + dur - 0.5); } dirty = true; }
/* ---- tour ---- */
let TL = null; function timeline() { const a = []; let t = 0, prev = null; W.stations.slice(0, W.route).forEach((s, i) => s.shots.forEach((sh, j) => { const c = fit(sh); if (prev) { const d = sh.move ?? 2; a.push({ t0: t, t1: t + d, a: prev, b: c, i, j }); t += d; } const e = { x: c.x + (sh.dx || 0), y: c.y + (sh.dy || 0), z: c.z * (sh.dz || 1.05) }; a.push({ t0: t, t1: t + sh.hold, a: c, b: e, hold: 1, i, j }); t += sh.hold; prev = e; })); const st = []; for (const q of a) if (q.i !== undefined && st[q.i] === undefined) st[q.i] = q.t1 - (q.hold ? sholdLead(q) : 0.6); return { a, T: t, st }; }
const sholdLead = (q) => q.t1 - q.t0;
function tourAt(t) { TL ||= timeline(); const q = TL.a.find((e) => t < e.t1) || TL.a[TL.a.length - 1], u = K.clamp((t - q.t0) / (q.t1 - q.t0), 0, 1), c = q.hold ? { x: K.lerp(q.a.x, q.b.x, u), y: K.lerp(q.a.y, q.b.y, u), z: K.lerp(q.a.z, q.b.z, u) } : between(q.a, q.b, u); Object.assign(cam, c); const i = q.hold || u > 0.45 ? q.i : Math.max(0, TL.a[TL.a.indexOf(q) - 1].i); clock = t + 100; if (i !== cur) { cur = i; setText(); } arrive = TL.st[cur] + 100; fly = q.hold ? null : { u: q.j ? 0 : u, fake: 1 }; }
function stopTour() { if (tour) { tour = null; $('.w-play').textContent = 'Play the run'; fly = null; } }
function startTour() { TL = timeline(); const s = TL.a.find((q) => q.i === cur && q.hold); tour = { t: cur >= W.route - 1 ? 0 : s ? s.t0 : 0 }; $('.w-play').textContent = 'Pause'; fly = null; if (flow) setFlow(null); }
/* ---- flows ---- */
function setFlow(k) { flow = k; root.querySelectorAll('.w-flow button').forEach((b) => { const o = (b.dataset.v || null) === k; b.classList.toggle('on', o); b.setAttribute('aria-pressed', o); }); if (k && tour) stopTour(); if (k && cam.z > VW / (phone ? 1500 : 3000)) { fly = { a: { ...cam }, b: { x: cam.x, y: phone ? -330 : -440, z: VW / (phone ? 1600 : 3300) }, t: 0, dur: 0.9, u: 0 }; } setText(); dirty = true; }
/* ---- main loop ---- */
let last = 0, cooldown = 0, moving = 0, slow = 16;
function frame(now) {
  requestAnimationFrame(frame); if (W.film || !visible) { last = now; return; } const dt = Math.min(0.05, (now - last) / 1000); if (running && !miss && !first && now - last < 400) { slow += (now - last - slow) * 0.04; if (slow > 48 && maxD > 1) { maxD = maxD > 1.5 ? 1.5 : 1; slow = 16; size(); } } last = now;
  if (running && !REDUCED) { clock += dt; dirty = true; }
  if (tour) { const dtt = Math.min(dt, 0.05); tour.t += dtt; if (tour.t >= TL.T) { stopTour(); } else { tourAt(tour.t); if (REDUCED) { const q = TL.a.find((e) => tour && tour.t < e.t1); if (q) Object.assign(cam, q.b); } } dirty = true; }
  else if (fly && !fly.fake) { fly.t += dt; fly.u = Math.min(1, fly.t / fly.dur); Object.assign(cam, between(fly.a, fly.b, fly.u)); if (fly.u >= 1) fly = null; dirty = true; }
  else if (vel.x || vel.y) { cam.x += vel.x * dt / cam.z; cam.y += vel.y * dt / cam.z; const f = Math.exp(-dt * 5); vel.x *= f; vel.y *= f; if (Math.abs(vel.x) + Math.abs(vel.y) < 6) vel.x = vel.y = 0; clampCam(); near(); dirty = true; }
  if (keys.size) { const v = 620 * dt / cam.z; if (keys.has('ArrowLeft')) cam.x -= v; if (keys.has('ArrowRight')) cam.x += v; if (keys.has('ArrowUp')) cam.y -= v; if (keys.has('ArrowDown')) cam.y += v; clampCam(); near(); dirty = true; }
  made = 0; most = first ? 16 : fly || tour || drag.size ? 3 : 6; budget = first ? performance.now() + 60 : now + (fly || tour || drag.size ? 14 : 30); if (dirty || miss) { dirty = false; draw(); if (!miss && !drag.size) ahead(performance.now() + (fly || tour ? 3 : 6)); }
}
const vel = { x: 0, y: 0 }, keys = new Set(), drag = new Map();
function near() { if (solo) return; let b = 0, bd = 1e9; W.stations.slice(0, W.route).forEach((s, i) => { const d = Math.abs(s.shots[s.main || 0].x - cam.x); if (d < bd) { bd = d; b = i; } }); if (b !== cur) setCur(b); }
function zoomAt(px, py, f) { const wx = cam.x + (px - VW / 2) / cam.z, wy = cam.y + (py - VH / 2) / cam.z; cam.z *= f; clampCam(); cam.x = wx - (px - VW / 2) / cam.z; cam.y = wy - (py - VH / 2) / cam.z; clampCam(); near(); dirty = true; }
function zoomBtn(f) { stopTour(); fly = { a: { ...cam }, b: { x: cam.x, y: cam.y, z: Math.max(0.17, Math.min(9, cam.z * f)) }, t: 0, dur: 0.35, u: 0 }; if (REDUCED) { Object.assign(cam, fly.b); fly = null; dirty = true; } }
cv.addEventListener('pointerdown', (e) => { cv.setPointerCapture(e.pointerId); drag.set(e.pointerId, [e.offsetX, e.offsetY, performance.now()]); stopTour(); fly = null; vel.x = vel.y = 0; stage.classList.add('drag'); });
cv.addEventListener('pointermove', (e) => { const p = drag.get(e.pointerId); if (!p) { hover(e); return; } const nx = e.offsetX, ny = e.offsetY; if (drag.size === 1) { const dx = nx - p[0], dy = ny - p[1], n = performance.now(), dt = Math.max(8, n - p[2]) / 1000; cam.x -= dx / cam.z; if (e.pointerType !== 'touch') cam.y -= dy / cam.z; vel.x = K.lerp(vel.x, -dx / dt, 0.35); vel.y = e.pointerType !== 'touch' ? K.lerp(vel.y, -dy / dt, 0.35) : 0; clampCam(); near(); } else if (drag.size === 2) { const o = [...drag.entries()].find((q) => q[0] !== e.pointerId)[1], d0 = Math.hypot(p[0] - o[0], p[1] - o[1]), d1 = Math.hypot(nx - o[0], ny - o[1]); cam.x -= (nx - p[0]) / 2 / cam.z; cam.y -= (ny - p[1]) / 2 / cam.z; zoomAt((nx + o[0]) / 2, (ny + o[1]) / 2, d1 / Math.max(10, d0)); } drag.set(e.pointerId, [nx, ny, performance.now()]); dirty = true; });
const up = (e) => { const p = drag.get(e.pointerId); if (p && performance.now() - p[2] > 70) vel.x = vel.y = 0; drag.delete(e.pointerId); if (!drag.size) stage.classList.remove('drag'); }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
cv.addEventListener('dblclick', (e) => { stopTour(); const z = cam.z * 2.2, b = { x: cam.x + (e.offsetX - VW / 2) / cam.z, y: cam.y + (e.offsetY - VH / 2) / cam.z, z: Math.min(9, z) }; fly = { a: { ...cam }, b, t: 0, dur: 0.6, u: 0 }; });
cv.addEventListener('wheel', (e) => { if (!e.ctrlKey && !e.metaKey && Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); stopTour(); fly = null; if (e.ctrlKey || e.metaKey) zoomAt(e.offsetX, e.offsetY, Math.exp(-e.deltaY * 0.004)); else { cam.x += e.deltaX / cam.z; clampCam(); near(); dirty = true; } }, { passive: false });
stage.addEventListener('keydown', (e) => { if (solo && /^(PageDown|PageUp|n|p| )$/.test(e.key)) return; if (/^Arrow/.test(e.key)) { keys.add(e.key); stopTour(); fly = null; e.preventDefault(); } else if (e.key === 'PageDown' || e.key === 'n') { go(cur + 1); e.preventDefault(); } else if (e.key === 'PageUp' || e.key === 'p') { go(cur - 1); e.preventDefault(); } else if (e.key === '+' || e.key === '=') zoomBtn(1.5); else if (e.key === '-') zoomBtn(1 / 1.5); else if (e.key === ' ') { tour ? stopTour() : startTour(); e.preventDefault(); } });
stage.addEventListener('keyup', (e) => keys.delete(e.key)); stage.addEventListener('blur', () => keys.clear());
/* ---- names of parts under the pointer ---- */
const tip = $('.w-tip'); function hover(e) { if (e.pointerType === 'touch' || flow) { tip.hidden = true; return; } const x = cam.x + (e.offsetX - VW / 2) / cam.z, y = cam.y + (e.offsetY - VH / 2) / cam.z; let b = null, ba = 1e12; for (const n of W.names || []) if (x > n[0] && x < n[2] && y > n[1] && y < n[3]) { const a = (n[2] - n[0]) * (n[3] - n[1]); if (a < ba) { ba = a; b = n; } } if (!b || (b[2] - b[0]) * cam.z < 12) { tip.hidden = true; return; } tip.hidden = false; tip.textContent = b[4]; const w = tip.offsetWidth; tip.style.transform = `translate(${Math.min(VW - w - 6, e.offsetX + 14)}px,${Math.min(VH - 30, e.offsetY + 16)}px)`; }
cv.addEventListener('pointerleave', () => { tip.hidden = true; });
ov.addEventListener('pointerdown', (e) => { ov.setPointerCapture(e.pointerId); const f = (q) => { stopTour(); const x = K.clamp((q.offsetX) / OW * X1, 0, X1); cam.x = x; cam.y = -330; if (cam.z > VW / 1500) cam.z = VW / 2400; clampCam(); near(); dirty = true; }; fly = null; f(e); ov.onpointermove = f; ov.onpointerup = ov.onpointercancel = () => { ov.onpointermove = null; }; });
/* ---- controls ---- */
const ticks = $('.w-ticks'); if (!solo) W.stations.slice(0, W.route).forEach((s, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'w-tick'; b.textContent = i + 1; b.title = s.name; b.setAttribute('aria-label', 'Station ' + (i + 1) + ': ' + s.name); b.style.left = (s.shots[s.main || 0].x / X1 * 100) + '%'; b.onclick = () => go(i); ticks.append(b); });
if (!solo) { $('.w-prev').onclick = () => go(cur - 1); $('.w-next').onclick = () => go(cur + 1); $('.w-play').onclick = () => tour ? stopTour() : startTour(); } $('.w-in').onclick = () => zoomBtn(1.6); $('.w-out').onclick = () => zoomBtn(1 / 1.6);
const lg = $('.w-big'); if (lg) { const set = (o) => { if (o === big) return; big = o; const c = { ...cam }, wv = VW; root.classList.toggle('big', o); document.documentElement.classList.toggle('w-lock', o); lg.textContent = o ? 'Close' : 'Full window'; lg.setAttribute('aria-pressed', o); size(); cam.x = c.x; cam.y = c.y; cam.z = c.z * VW / wv; if (!tour) go(cur < 0 ? 0 : cur, true); clampCam(); dirty = true; if (o) stage.focus({ preventScroll: true }); else root.scrollIntoView({ block: 'center' }); }; lg.onclick = () => set(!big); addEventListener('keydown', (e) => { if (e.key === 'Escape' && big) set(false); }); addEventListener('resize', () => { if (big) { size(); clampCam(); } }); }
const mo = $('.w-run'); mo.onclick = () => { if (running) { frozen = clock; running = false; } else { frozen = null; running = true; } mo.classList.toggle('on', running); mo.setAttribute('aria-pressed', running); dirty = true; }; if (REDUCED) mo.hidden = true;
root.querySelectorAll('.w-flow button').forEach((b) => b.onclick = () => setFlow(b.dataset.v || null));
let maxD = 2, big = false;
function size() { VW = stage.clientWidth; phone = VW < 620; VH = phone ? (solo ? 380 : 430) : Math.round(Math.min(600, Math.max(solo ? 330 : 400, VW * (solo ? 0.54 : 0.51)))); OW = solo ? 10 : ov.parentNode.clientWidth; OH = phone ? 46 : Math.min(big ? 90 : 1e3, Math.round(OW / X1 * 1500)); ov.style.width = OW + 'px'; ov.style.height = OH + 'px'; if (big) VH = stage.clientHeight; D = Math.min(maxD, devicePixelRatio || 1); stage.style.height = big ? '' : VH + 'px'; cv.width = VW * D; cv.height = VH * D; cv.style.width = VW + 'px'; cv.style.height = VH + 'px'; ov.width = OW * D; ov.height = OH * D; spread(); base = null; TL = null; maxTiles = Math.round((phone ? 90 : 200) * (D > 1 ? 1.4 : 1)); els.forEach((e) => { e.dataset.k = ''; }); dirty = true; }
function spread() { const t = [...root.querySelectorAll('.w-tick')]; if (!t.length || phone) return; const G = 27, x = t.map((_, i) => W.stations[i].shots[W.stations[i].main || 0].x / X1 * OW); for (let k = 0; k < 40; k++) for (let i = 1; i < x.length; i++) { const d = G - (x[i] - x[i - 1]); if (d > 0) { x[i] += d / 2; x[i - 1] -= d / 2; } } t.forEach((b, i) => { b.style.left = x[i] + 'px'; }); }
let sz; new ResizeObserver(() => { if (big || stage.clientWidth === VW) return; clearTimeout(sz); sz = setTimeout(() => { size(); go(cur < 0 ? 0 : cur, true); }, 80); }).observe(stage);
new IntersectionObserver((e) => { visible = e[0].isIntersecting; }, { rootMargin: '80px' }).observe(stage);
size(); cur = -1; go(+(root.dataset.station || 1) - 1, true); if (root.dataset.flow) setFlow(root.dataset.flow);
requestAnimationFrame(frame);
return { cam, go, setFlow, size, draw, tourAt, startTour, get TL() { return TL ||= timeline(); }, setClock(v) { clock = v; arrive = 0; }, get cur() { return cur; }, get ready() { return !first; }, cache };
};
})();
