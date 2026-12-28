// House style of the steel article's moving figures (anatomy skill, light theme). One file for all: camera, inks, heat, small shared parts, frame.
// Runs in Node (build) and in the page (live). Kit: ~/.claude/skills/anatomy/kit (MIT, (c) 2026 Ryan).
export const CAMERA = { azimuth: 45, elevation: 30 }; // the same for every figure; a long machine is laid along x and may use azimuth 38, never anything else
export const LINE = 0.6;                              // px, every outline and seam

// inks: the kit's light tones, moved a little towards the article's navy (#04204b). Set on .iso, so the kit's classes pick them up
export const INK = { page: '#ffffff', card: '#ffffff', text: '#4a5670', strong: '#04204b', muted: '#7d889d', paper: '#ffffff', face: '#ffffff', top: '#ffffff',
  'shade-0': '#d9dee7', 'shade-1': '#e3e7ee', 'shade-2': '#eceff4', 'shade-3': '#f5f7fa', 'lit-top': '#ffffff', 'lit-shade': '#e9edf4',
  hi: '#1c2b48', mid: '#7f8aa0', lo: '#adb5c4', faint: '#d2d8e2', lit: '#04204b', halo: '#7f8aa0', 'halo-opacity': '.28', dot: '#33415e' };

// heat: the only colour. fill = body, edge = outline, core = the brightest inner part. Pale colours vanish on white paper, so hot metal always has its darker rim
const RAMP = [ // degrees C, fill, edge, core
  [20, '#e8ebf1', '#7f8aa0', '#f5f7fa'], [450, '#d9d3d6', '#77707d', '#e6e1e3'], [600, '#b98a83', '#6d4247', '#c79b93'], [750, '#b8452c', '#7a2415', '#cc5a3a'], [900, '#dd5f27', '#96300f', '#ee7a38'],
  [1100, '#f5862a', '#b5430b', '#ffa347'], [1300, '#fca93c', '#c95a08', '#ffc766'], [1500, '#ffc951', '#d9730a', '#ffe08c'], [1650, '#ffdd7c', '#e2850f', '#fff2c2']];
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), hex = (a) => '#' + a.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
export function heat(T) { const t = Math.max(20, Math.min(1650, T)); let i = 1; while (RAMP[i][0] < t) i++; const a = RAMP[i - 1], b = RAMP[i], u = (t - a[0]) / (b[0] - a[0]); const m = (k) => { const p = rgb(a[k]), q = rgb(b[k]); return hex(p.map((v, j) => v + (q[j] - v) * u)); }; return { fill: m(1), edge: m(2), core: m(3) }; }
// four side tones of a hot body: like the kit's shades, but in its own colour (0 darkest side … 3 lightest), and its top
export function heatTones(T) { const h = heat(T), f = rgb(h.fill), e = rgb(h.edge), c = rgb(h.core), mix = (p, q, u) => hex(p.map((v, j) => v + (q[j] - v) * u)); return { shade: [mix(f, e, 0.34), mix(f, e, 0.2), mix(f, e, 0.08), h.fill], top: h.core, edge: h.edge }; }

// css: everything under one root class, so nothing leaks into the article. Use: <div class="iso stl-iso" data-theme="light">
export const HOUSE_CSS = `.stl-iso{${Object.entries(INK).map(([k, v]) => `--anatomy-${k}:${v}`).join(';')};--anatomy-weight:${LINE}px;--anatomy-mono:'JetBrains Mono',ui-monospace,"SF Mono",Menlo,monospace}
.stl-iso{position:relative;background:#fff;color:#4a5670}
.stl-iso .si-stage{position:relative;overflow:hidden;touch-action:pan-y;-webkit-user-select:none;user-select:none}
.stl-iso .si-stage svg{display:block;width:100%;height:auto}
.stl-iso .si-foot{display:flex;flex-wrap:wrap;justify-content:space-between;gap:.2rem 1.2rem;padding:.55rem .9rem .6rem;font:500 .72rem/1.5 var(--anatomy-mono);border-top:1px solid #e6eaf1}
.stl-iso .si-hint{color:#7d889d}.stl-iso .si-read{color:#04204b;font-variant-numeric:tabular-nums}.stl-iso .si-read b{font-weight:600}
.stl-iso .si-ctrl{display:flex;flex-wrap:wrap;align-items:center;gap:.45rem 1.1rem;padding:.6rem .9rem;font:500 .72rem/1.4 var(--anatomy-mono);border-bottom:1px solid #e6eaf1}
.stl-iso .si-ctrl button{font:inherit;color:#04204b;background:#fff;border:1px solid #cfd6e2;border-radius:8px;padding:.32rem .7rem;cursor:pointer}
.stl-iso .si-ctrl button:hover{border-color:#04204b}.stl-iso .si-ctrl button[aria-pressed=true]{border-color:#04204b;background:#f4f6fa}
.stl-iso .si-ctrl label{display:inline-flex;align-items:center;gap:.5rem}.stl-iso .si-ctrl output{min-width:5.2em;color:#04204b;font-variant-numeric:tabular-nums}
.stl-iso .si-ctrl input[type=range]{width:132px;accent-color:#04204b}
.stl-iso :focus-visible{outline:2px solid #0b4fc0;outline-offset:2px}
@media (max-width:620px){.stl-iso .si-ctrl button{padding:.5rem .75rem}.stl-iso .si-foot{font-size:.7rem}}`;

// frame: what goes inside the article's own figure card (its header carries number and title, its figcaption the caption)
export const frame = ({ ctrl = '', svg, hint = '', read = '' }) => `<div class="iso stl-iso" data-theme="light">${ctrl ? `<div class="si-ctrl">${ctrl}</div>` : ''}<div class="si-stage">${svg}</div><div class="si-foot"><span class="si-hint">${hint}</span><span class="si-read" aria-live="off">${read}</span></div></div>`;

// shared parts, so a person, a roller or a ladle looks the same in every figure. k = the kit, P = the projection, s = world units per metre
export const PERSON = 1.75; // m
export function person(k, P, x, y, z, s) { const h = PERSON * s, r = 0.15 * h; return k.solidSvg(k.cylinder(x, y, r * 0.62, z, h * 0.46, P, 12), { tone: 'mid' }) + k.solidSvg(k.cylinder(x, y, r, z + h * 0.46, h * 0.34, P, 14, r * 0.35), { tone: 'mid' }) + k.solidSvg(k.cylinder(x, y, r * 0.86, z + h * 0.82, h * 0.18, P, 14, r * 0.5), { tone: 'hi' }); }
// plays, stops off screen, respects reduced motion. tick(t, dt) in seconds. Returns { stop, still }
export function loop(el, tick) { const still = matchMedia('(prefers-reduced-motion: reduce)').matches; let on = false, last = 0, t = 0, id = 0; const f = (n) => { if (!on) return; const dt = Math.min(0.05, (n - last) / 1000 || 0); last = n; t += dt; tick(t, dt); id = requestAnimationFrame(f); }; if (still) { tick(0, 0); return { stop() {}, still }; } const o = new IntersectionObserver((e) => { const v = e[e.length - 1].isIntersecting; if (v && !on) { on = true; last = performance.now(); id = requestAnimationFrame(f); } else if (!v) { on = false; cancelAnimationFrame(id); } }, { rootMargin: '60px' }); o.observe(el); return { stop() { on = false; o.disconnect(); }, still }; }
