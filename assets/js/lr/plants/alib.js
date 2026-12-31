// Helpers for the figures of the parts "One machine" and "From the plant to your socket".
/** Redraws on width changes and keeps the present step. build(w) returns on(i, p). */
export const scene = (stage, K, build) => { let on = () => {}, cur = -1; K.fit(stage, (w) => { on = build(w) || (() => {}); if (cur >= 0) on(cur, cur); }); return (i, p) => { cur = i; on(i, p); }; };
/** Camera over a wide drawing: to([x, y, w]) glides the viewBox there. */
export const camera = (svg, K, ratio) => { let now = null, id = 0; const set = (v) => { now = v; svg.setAttribute('viewBox', `${v[0]} ${v[1]} ${v[2]} ${v[2] * ratio}`); };
  return { to(v) { cancelAnimationFrame(id); if (!now || K.still()) return set(v); const a = now.slice(), t0 = performance.now(), go = (t) => { const u = Math.min(1, Math.max(0, (t - t0) / 700)), e = u * u * (3 - 2 * u); set(a.map((q, i) => q + (v[i] - q) * e)); if (u < 1) id = requestAnimationFrame(go); }; id = requestAnimationFrame(go); } }; };
/** Sets the opacity of named groups: names in the list bright, the rest calm. */
export const light = (G, list, low = 0.28) => { for (const k in G) { G[k].style.transition = 'opacity .45s'; G[k].style.opacity = !list || list.includes(k) ? 1 : low; } };
export const wave = (f, x0, x1, y, amp, n = 160) => { let d = ''; for (let i = 0; i <= n; i++) { const u = i / n; d += (i ? 'L' : 'M') + (x0 + (x1 - x0) * u).toFixed(1) + ' ' + (y - amp * f(u)).toFixed(1); } return d; };
