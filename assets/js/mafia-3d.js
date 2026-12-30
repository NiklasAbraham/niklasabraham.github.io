// 3D models of the cartels-and-mafias long read: <div class="m3" data-model="vessels|box">. Why each exists: bin/mafia_article/FIGURES.md.
// One small stage per figure, built when it comes near the window, drawn only while something moves. Metres, x along the boat (bow at +x), y up.
import * as THREE from '../vendor/three/three.module.min.js';
import { OrbitControls } from '../vendor/three/OrbitControls.js';
const V3 = THREE.Vector3, { PI, sin, cos, abs, max, min, sign, pow, exp } = Math;
const clamp = (v, a, b) => max(a, min(b, v)), lerp = (a, b, t) => a + (b - a) * t, ease = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const C = { hull: '#6f839c', hullIn: '#d5dce6', deck: '#8496ad', ink: '#04204b', load: '#b4552f', fuel: '#4f7fc9', eng: '#33455f', crew: '#138374', pale: '#eef1f6', wood: '#c9b79c', sea: '#7fa3c7', steel: '#9aa8ba' };
const mats = {};
const mat = (c, o = {}) => { const k = c + JSON.stringify(o); return (mats[k] ||= new THREE.MeshStandardMaterial({ color: c, roughness: 0.82, metalness: 0, ...o })); };
const h = (tag, a = {}, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(a)) k.startsWith('on') ? e.addEventListener(k.slice(2), v) : v === false || v == null ? 0 : e.setAttribute(k, v === true ? '' : v); for (const c of kids.flat()) if (c != null) e.append(c); return e; };

// ------------------------------------------------------------------ solids
function mesh(geo, m, x = 0, y = 0, z = 0) { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; return o; }
// a box with softly broken edges
function rbox(w, hh, d, r = 0.03) {
  r = min(r, w / 2.01, hh / 2.01, d / 2.01); const s = new THREE.Shape(), a = w / 2 - r, b = hh / 2 - r;
  s.absarc(a, b, r, 0, PI / 2); s.absarc(-a, b, r, PI / 2, PI); s.absarc(-a, -b, r, PI, 1.5 * PI); s.absarc(a, -b, r, 1.5 * PI, 2 * PI); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: max(1e-3, d - 2 * r), bevelEnabled: true, bevelSize: 0, bevelThickness: r, bevelSegments: 2, curveSegments: 3 }); g.translate(0, 0, -(d / 2 - r)); return g;
}
const box = (w, hh, d, m, x, y, z, r) => mesh(rbox(w, hh, d, r), m, x, y, z);
const rod = (r, l, m, x, y, z, ax = 'x', r2 = r, seg = 28) => { const g = new THREE.CylinderGeometry(r2, r, l, seg); if (ax === 'x') g.rotateZ(-PI / 2); if (ax === 'z') g.rotateX(PI / 2); return mesh(g, m, x, y, z); };
// Hull of stations. P(t), t = 0 stern .. 1 bow, gives { b half beam, k keel y, d deck y, w y of the widest point, n fullness above, m fullness below }.
// side = -1 far half, +1 near half. Outer skin, inner skin and the clean cut face on the middle plane.
function hull(L, P, side, th = 0.05, open = false, NT = 72, NA = 26) {
  const out = [], pt = (t, a, inn) => {
    const s = P(t), q = inn ? th : 0, b = max(0.004, s.b - q), up = max(0.004, s.d - s.w - q), dn = max(0.004, s.w - s.k - q), c = cos(a), z = b * pow(abs(sin(a)), 2 / (c > 0 ? s.n : s.m)), y = s.w + (c > 0 ? up : -dn) * pow(abs(c), 2 / (c > 0 ? s.n : s.m));
    return [lerp(inn ? th - L / 2 : -L / 2, inn ? L / 2 - th * 2 : L / 2, t), y, side * z];
  };
  const a0 = open ? PI / 2 : 0, grid = (f, nu, nv, flip) => { const p = [], ix = []; for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) p.push(...f(i / nu, j / nv)); for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j, b = a + nv + 1; flip ? ix.push(a, b, a + 1, b, b + 1, a + 1) : ix.push(a, a + 1, b, b, a + 1, b + 1); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); return g; };
  const A = (v) => lerp(a0, PI, v), T = (u) => 1 - pow(1 - u, 1.35); // stations closer together at the bow
  out.push(grid((u, v) => pt(T(u), A(v)), NT, NA, side < 0)); out.push(grid((u, v) => pt(T(u), A(v), 1), NT, NA, side > 0));
  for (const a of [a0, PI]) out.push(grid((u, v) => { const p = pt(T(u), a), q = pt(T(u), a, 1); return [lerp(p[0], q[0], v), lerp(p[1], q[1], v), lerp(p[2], q[2], v)]; }, NT, 1, (a === PI) !== side < 0)); // cut faces, or the gunwale
  const cap = (x, inn) => grid((u, v) => { const p = pt(0, A(v), inn), y = lerp(pt(0, a0, inn)[1], pt(0, PI, inn)[1], v); return [p[0], lerp(y, p[1], u), p[2] * u]; }, 1, NA, inn ? side < 0 : side > 0);
  out.push(cap(0, 0), cap(0, 1));
  out.push(grid((u, v) => { const y0 = pt(0, a0)[1], y1 = pt(0, PI)[1]; return [lerp(-L / 2, th - L / 2, u), lerp(y0, y1, v), 0]; }, 1, 1, side < 0));
  return out;
}
const half = (L, P, side, mo, mi, th, open) => { const g = new THREE.Group(); hull(L, P, side, th, open).forEach((q, i) => { const m = (i === 1 || i === 5 ? mi : mo).clone(); m.side = THREE.DoubleSide; g.add(mesh(q, m)); }); return g; };
// a wall across the hull, on the far side only or on both
function bulkhead(L, P, x, m, th = 0.05) { const t = (x + L / 2) / L, s = P(t), sh = new THREE.Shape(), N = 40; for (let i = 0; i <= N; i++) { const a = (i / N) * 2 * PI, c = cos(a), e = 2 / (c > 0 ? s.n : s.m), z = (s.b - th) * sign(sin(a)) * pow(abs(sin(a)), e), y = s.w + (c > 0 ? s.d - s.w - th : -(s.w - s.k - th)) * pow(abs(c), e); i ? sh.lineTo(z, y) : sh.moveTo(z, y); } const g = new THREE.ExtrudeGeometry(sh, { depth: 0.04, bevelEnabled: false }); g.rotateY(PI / 2); return mesh(g, m, x, 0, 0); }
// a person, 1.75 m standing; pose 'sit' or 'stand'
function person(pose = 'stand', m = mat(C.crew)) {
  const g = new THREE.Group(), skin = mat('#d9b799'), limb = (a, b, r, mm = m) => { const A = new V3(...a), B = new V3(...b), d = B.clone().sub(A), c = new THREE.CapsuleGeometry(r, d.length(), 5, 12), o = mesh(c, mm); o.position.copy(A).add(B).multiplyScalar(0.5); o.quaternion.setFromUnitVectors(new V3(0, 1, 0), d.normalize()); g.add(o); };
  const dk = mat(C.ink), sit = pose === 'sit', hy = sit ? 0.12 : 0.9;
  for (const s of [-1, 1]) { sit ? (limb([0, hy, 0.09 * s], [0.42, hy + 0.1, 0.1 * s], 0.075, dk), limb([0.42, hy + 0.1, 0.1 * s], [0.52, hy - 0.3 + 0.22, 0.1 * s], 0.055, dk)) : (limb([0, 0.9, 0.09 * s], [0, 0.48, 0.1 * s], 0.075, dk), limb([0, 0.48, 0.1 * s], [0, 0.07, 0.1 * s], 0.058, dk)); limb([0, hy + 0.5, 0.2 * s], [0.1, hy + 0.24, 0.25 * s], 0.045); limb([0.1, hy + 0.24, 0.25 * s], [0.32, hy + 0.2, 0.17 * s], 0.038); }
  limb([0, hy + 0.08, 0], [0, hy + 0.46, 0], 0.15); limb([0, hy + 0.6, 0], [0, hy + 0.66, 0], 0.05, skin); const hd = mesh(new THREE.SphereGeometry(0.108, 20, 16), skin, 0.01, hy + 0.755, 0); hd.scale.set(1, 1.18, 0.92); g.add(hd); return g;
}

// ------------------------------------------------------------------ the sea: one wave function for the shader and for the boats that ride on it
const W = [[0.13, 0.9, 0.28, 0], [0.08, -0.5, 0.55, 1.7], [0.05, 1.35, -0.62, 4.1], [0.035, 0.7, 1.9, 2.6]]; // amplitude m, kx, kz, phase. Crest to trough about half a metre
const wave = (x, z, t, a) => a * W.reduce((s, [A, kx, kz, p]) => s + A * sin(kx * x + kz * z - Math.sqrt(9.81 * Math.hypot(kx, kz)) * t + p), 0);
const U = () => ({ uT: { value: 0 }, uA: { value: 0.35 } });
function seaMat(u, o) {
  const m = new THREE.MeshStandardMaterial({ color: C.sea, roughness: 0.38, metalness: 0, transparent: true, ...o });
  m.onBeforeCompile = (s) => {
    s.uniforms.uT = u.uT; s.uniforms.uA = u.uA;
    const terms = W.map(([A, kx, kz, p]) => `{ float w = ${Math.sqrt(9.81 * Math.hypot(kx, kz)).toFixed(5)}, q = ${kx.toFixed(3)} * p.x + ${kz.toFixed(3)} * p.y - w * uT + ${p.toFixed(3)}; h.x += ${A.toFixed(4)} * sin(q); h.y += ${(A * kx).toFixed(5)} * cos(q); h.z += ${(A * kz).toFixed(5)} * cos(q); }`).join('\n');
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nuniform float uT, uA; attribute float top; varying float vH;\nvec3 sea(vec2 p) { vec3 h = vec3(0.0); ${terms} return h * uA; }`)
      .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>\nvec3 sw = sea(position.xz); if (normal.y > 0.5) objectNormal = normalize(vec3(-sw.y, 1.0, -sw.z));`).replace('#include <begin_vertex>', `#include <begin_vertex>\ntransformed.y += sw.x * top; vH = sw.x * top;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vH;').replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= 1.0 + clamp(vH, -0.3, 0.3) * 0.9;');
  };
  return m;
}
function sheet(xs, zs) { const p = [], n = [], q = [], ix = []; for (const z of zs) for (const x of xs) { p.push(x, 0, z); n.push(0, 1, 0); q.push(1); } const w = xs.length; for (let i = 0; i < zs.length - 1; i++) for (let j = 0; j < w - 1; j++) { const a = i * w + j; ix.push(a, a + w, a + 1, a + 1, a + w, a + w + 1); } return geom(p, n, q, ix); }
function geom(p, n, q, ix) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('top', new THREE.Float32BufferAttribute(q, 1)); g.setIndex(ix); return g; }
function wall(xs, z, depth, nz, axis = 'x', at = 0) { const p = [], n = [], q = [], ix = []; xs.forEach((v) => { for (const b of [1, 0]) { axis === 'x' ? p.push(v, b ? 0 : -depth, z) : p.push(at, b ? 0 : -depth, v); axis === 'x' ? n.push(0, 0, nz) : n.push(nz, 0, 0); q.push(b); } }); for (let i = 0; i < xs.length - 1; i++) { const a = i * 2; ix.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); } return geom(p, n, q, ix); }
const steps = (a, b, d) => { const n = Math.ceil((b - a) / d); return Array.from({ length: n + 1 }, (_, i) => lerp(a, b, i / n)); };

// ------------------------------------------------------------------ one stage
const LIVE = new Set();
class Stage {
  constructor(host, label) {
    this.host = host; const r = (this.r = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })); r.setClearColor(0xffffff, 0); r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 1.02; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
    this.cv = r.domElement; this.cv.setAttribute('role', 'img'); this.cv.setAttribute('aria-label', label); this.lab = h('div', { class: 'm3-labels', 'aria-hidden': 'true' }); host.append(this.cv, this.lab);
    this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(26, 1.8, 0.1, 2400); this.scene.add(new THREE.HemisphereLight(0xffffff, 0xb9c4d4, 1.55));
    const s = (this.sun = new THREE.DirectionalLight(0xfff6ea, 2.3)); s.castShadow = true; s.shadow.mapSize.setScalar(2048); s.shadow.bias = -0.0006; s.shadow.normalBias = 0.03; s.shadow.radius = 4; this.scene.add(s, s.target); const f = new THREE.DirectionalLight(0xd7e4ff, 0.7); f.position.set(8, 3, 6); this.scene.add(f);
    const oc = (this.oc = new OrbitControls(this.cam, this.cv)); oc.enableDamping = true; oc.dampingFactor = 0.12; oc.enableZoom = false; oc.enablePan = false; oc.maxPolarAngle = PI * 0.62; oc.minPolarAngle = 0.25; this.cv.style.touchAction = 'pan-y';
    oc.addEventListener('change', () => this.kick()); oc.addEventListener('start', () => { this.tw = null; });
    host.append(h('div', { class: 'm3-zoom' }, h('button', { type: 'button', 'aria-label': 'zoom in', onclick: () => this.dolly(0.8) }, '+'), h('button', { type: 'button', 'aria-label': 'zoom out', onclick: () => this.dolly(1.25) }, '−')));
    this.labels = []; this.vis = false; this.t = 0; new ResizeObserver(() => this.size()).observe(host); new IntersectionObserver((e) => { this.vis = e[e.length - 1].isIntersecting; this.kick(); }, { rootMargin: '80px 0px' }).observe(host); LIVE.add(this); this.size();
  }
  size() { const w = this.host.clientWidth, hh = this.host.clientHeight; if (!w || !hh) return; this.w = w; this.h = hh; this.r.setPixelRatio(this.lean ? 1 : min(devicePixelRatio || 1, 2)); this.r.setSize(w, hh, false); this.cam.aspect = w / hh; this.cam.updateProjectionMatrix(); this.onsize?.(); this.kick(); }
  light(r, c = [0, 0, 0]) { const s = this.sun; s.target.position.set(...c); s.position.set(c[0] - 0.5 * r, c[1] + 1.25 * r, c[2] + 1.05 * r); Object.assign(s.shadow.camera, { left: -r, right: r, top: r, bottom: -r, near: 0.1, far: r * 4 }); s.shadow.camera.updateProjectionMatrix(); }
  // distance at which a box w x h (seen flat on) fills the picture
  far(w, hh, fov) { const v = Math.tan((fov * PI) / 360); return max(hh / 2 / v, w / 2 / (v * this.cam.aspect)); }
  go(p, t, fov = this.cam.fov, ms = 1300) { const a = { p: this.cam.position.clone(), t: this.oc.target.clone(), f: this.cam.fov }, b = { p: new V3(...p), t: new V3(...t), f: fov }; if (REDUCED || !ms) { this.set(b); return; } this.tw = { a, b, t0: performance.now(), ms }; this.kick(); }
  set({ p, t, f }) { this.cam.position.copy(p); this.oc.target.copy(t); this.cam.fov = f; this.cam.updateProjectionMatrix(); this.oc.update(); this.kick(); }
  dolly(k) { const t = this.oc.target.clone(); this.go(this.cam.position.clone().sub(t).multiplyScalar(k).add(t).toArray(), t.toArray(), this.cam.fov, 260); }
  label(txt, at, cls = '', up = 34) { const e = h('span', { class: 'm3-l ' + cls + (up < 0 ? ' dn' : ''), style: `--h:${abs(up)}px` }, h('b', {}, txt)); this.lab.append(e); const l = { e, at, up, on: false }; this.labels.push(l); return l; }
  kick() { if (!this.raf && (this.vis || !this.drawn)) this.raf = requestAnimationFrame((n) => this.loop(n)); }
  loop(now) {
    this.raf = 0; const gap = now - (this.last || now), dt = clamp(gap / 1000, 0, 0.1); this.last = now; let more = false;
    // a computer without a graphics chip: fewer pixels first, then a still sea
    this.slow = gap > 85 ? (this.slow || 0) + 1 : max(0, (this.slow || 0) - 0.5); if (this.slow > 8 && !window.__film) { this.slow = 0; if (!this.lean) { this.lean = 1; this.sun.shadow.map?.dispose(); this.sun.shadow.map = null; this.sun.shadow.mapSize.setScalar(1024); this.size(); } else this.calm = true; }
    if (this.tw) { const w = this.tw, k = min(1, (now - w.t0) / w.ms), e = ease(k), t = w.a.t.clone().lerp(w.b.t, e), da = w.a.p.clone().sub(w.a.t), db = w.b.p.clone().sub(w.b.t), la = da.length(), lb = db.length(), d = exp(lerp(Math.log(la), Math.log(lb), e)), dir = da.normalize().lerp(db.normalize(), e).normalize(); // the distance runs on a log scale and the lens follows, so the object keeps its size on the way out
      const va = Math.tan((w.a.f * PI) / 360) * la, vb = Math.tan((w.b.f * PI) / 360) * lb; this.cam.fov = (Math.atan(exp(lerp(Math.log(va), Math.log(vb), e)) / d) * 360) / PI; this.cam.position.copy(t).addScaledVector(dir, d); this.oc.target.copy(t); this.cam.updateProjectionMatrix(); if (k >= 1) { this.tw = null; this.set(w.b); } more = true; }
    if (this.oc.update()) more = true; if (this.tick?.(dt, now)) more = true;
    const D = this.cam.position.distanceTo(this.oc.target); this.cam.near = max(0.1, D * 0.05); this.cam.updateProjectionMatrix(); this.r.render(this.scene, this.cam); this.drawn = true; this.place();
    if (more && this.vis) this.kick(); else this.last = 0;
  }
  // labels stand over their part; where two would overlap, the later one moves further out, and none leaves the picture
  place() { const taken = [[], []]; for (const l of this.labels) { const p = l.at.clone(); l.of?.localToWorld(p); p.project(this.cam); const x = (p.x * 0.5 + 0.5) * this.w, y = (-p.y * 0.5 + 0.5) * this.h; const on = !!l.on && x > 8 && x < this.w - 8 && y > 8 && y < this.h - 8; l.e.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`; l.e.classList.toggle('on', on); if (!on) continue;
      const b = l.e.firstChild, W = (l.wd ||= b.offsetWidth + 6), dn = l.up < 0, T = taken[+dn], dx = clamp(x, W / 2 + 4, this.w - W / 2 - 4) - x; let hh = abs(l.up); const y1 = () => (dn ? y + hh : y - hh - 22); while (T.some(([a, c, d]) => abs(a - x - dx) < (c + W) / 2 && abs(d - y1()) < 23) && hh < 170) hh += 6; T.push([x + dx, W, y1()]); const key = hh + '|' + dx.toFixed(0); if (l.key !== key) { l.key = key; l.e.style.setProperty('--h', hh + 'px'); l.e.style.setProperty('--dx', dx.toFixed(0) + 'px'); } } }
}
const seg = (label, opts, cur, fn) => { const w = h('span', { class: 'm3-seg', role: 'group', 'aria-label': label }); const set = (v) => [...w.children].forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === v)); for (const [v, t] of opts) w.append(h('button', { type: 'button', 'data-v': v, onclick: () => { set(v); fn(v); } }, t)); set(cur); w.set = set; return w; };
const reads = (root) => { const all = [...root.querySelectorAll('[data-read]')]; return (v) => all.forEach((e) => { e.hidden = e.dataset.read !== v; }); };

// ------------------------------------------------------------------ the boats. Waterline at y = 0
const bow = (t, a, q) => (t < a ? 1 : pow(clamp(1 - (t - a) / (1 - a), 0, 1), q));
const low = (b, dr, fb, o = {}) => (t) => ({ b: b * lerp(o.st ?? 0.8, 1, ease(t / 0.3)) * bow(t, o.a ?? 0.5, o.q ?? 0.62), k: -dr * lerp(o.kst ?? 0.72, 1, ease(t / 0.3)) * (1 - 0.8 * pow(clamp((t - 0.62) / 0.38, 0, 1), 2.2)), d: fb * (1 + 0.25 * pow(t, 4)), w: -0.12, n: o.n ?? 3.4, m: o.m ?? 1.75 });
const BOATS = {
  fast: { L: 14, P: (t) => ({ b: 1.3 * lerp(0.86, 1, ease(t / 0.4)) * bow(t, 0.5, 0.55), k: -0.55 * (1 - pow(clamp((t - 0.55) / 0.45, 0, 1), 2) * 1.5), d: 0.95 + 0.4 * t * t, w: 0.75 + 0.35 * t * t, n: 2, m: 1.55 }), open: true, load: 0.775, fuel: 0, crew: 3, parts(b) { b.floor(-6.4, 4.2, 0.12); b.bales(0.4, 0.775, 0.14); b.men([[-3.4, 0.2, 0.35, 'stand'], [-2.6, 0.2, -0.5, 'stand'], [-4.6, 0.2, -0.2, 'stand']]); b.box(-3, 0.75, 0, 0.7, 1.1, 0.9, C.pale); b.outboards(3, 0.72); b.tag('load', 'cocaine', [1.3, 0.85, 0.2]); b.tag('eng', 'three outboards', [-7.2, 1.1, 0]); } },
  lpv: { L: 18, bz: 0.34, P: low(0.9, 1.5, 0.4, { st: 0.9, a: 0.5, q: 0.66, m: 2, kst: 0.8 }), load: 3, fuel: 2.7, parts(b) { b.wall(-5.6); b.men([[-7.9, -0.95, -0.36, 'sit'], [-7.0, -0.95, -0.4, 'sit'], [-6.2, -0.95, -0.36, 'sit']]); let x = b.fuel(-5.5, 1.8); b.wall(x + 0.04); x = b.hold(x + 0.12, 3); b.wall(x + 0.02); b.fuel(x + 0.1, 0.9); b.cabin(-6.7, 2.2, 0.45, 1.05); b.outboards(3, 0.72); b.tag('crew', 'three people', [-6.9, -0.25, 0]); b.tag('fuel', 'petrol', [-4.8, -0.7, 0], -46); b.tag('load', 'cocaine', [-2.4, -0.4, 0]); b.tag('eng', 'outboards', [-9.3, 0.7, 0]); } },
  spss: { L: 20, bz: 0.29, P: low(0.75, 1.7, 0.4, { st: 0.8, a: 0.62, q: 0.6, m: 2.3, kst: 0.8 }), load: 3.068, fuel: 20, parts(b) { b.engine(-8.2, -0.8, 0.8); b.prop(-10, -0.85, 0.4); b.wall(-7.1); b.men([[-6.75, -1.1, -0.3, 'sit'], [-5.75, -1.1, -0.36, 'sit'], [-4.75, -1.1, -0.3, 'sit']]); b.wall(-3.95); let x = b.hold(-3.85, 3.068); b.wall(x + 0.02); b.fuel(x + 0.1, 20); b.cabin(-5.7, 1.8, 0.42, 0.9); b.pipe(-7.8, -0.3); b.pipe(-7.8, 0.3); b.tag('eng', 'diesel', [-8.2, -0.5, 0]); b.tag('crew', 'three people', [-5.7, -0.35, 0]); b.tag('load', 'cocaine', [-2.4, -0.5, 0]); b.tag('fuel', 'fuel', [4.0, -0.7, 0], 58); } },
  sub: { L: 23, y: -2.35, P: (t) => { const f = 1.75 * pow(clamp(t / 0.2, 0, 1) * (2 - clamp(t / 0.2, 0, 1)), 0.5), g = 1.75 * bow(t, 0.62, 0.55), r = max(0.02, min(f, g)) * lerp(0.92, 1, ease(t / 0.4)), y = -0.35 * pow(clamp((t - 0.7) / 0.3, 0, 1), 2) + 0.5 * pow(clamp(1 - t / 0.25, 0, 1), 1.6); return { b: r, k: y - r, d: y + r, w: y, n: 2, m: 2 }; }, load: 12, fuel: 14.6, parts(b) { b.ballast(-10.6, -8.35); b.wall(-8.3); b.engine(-7.1, -0.75, 0.72); b.engine(-5.6, -0.75, 0.72); b.wall(-4.7); b.batt(-4.55, 2.6); b.wall(-1.85); b.men([[-1.2, -0.95, -0.7, 'sit'], [0.2, -1.05, -0.5, 'stand'], [0.9, -0.95, -0.75, 'sit']]); b.wall(1.6); const x = b.hold(1.7, 12); b.wall(x + 0.02); b.ballast(x + 0.1, 10.6); b.tag('ball', 'water ballast', [(x + 9.6) / 2, -0.25, 0]); b.tankLow(-4.6, 6.1); b.tower(0.15); b.prop(-11.1, 0.35, 0.5, 0.75); b.prop(-11.1, 0.35, 0.5, -0.75); b.planes(); b.tag('eng', 'two engines, two electric motors', [-6.4, -0.55, 0], -62); b.tag('batt', 'batteries', [-3.3, 0.2, 0], 70); b.tag('crew', 'crew', [0.2, 0.1, 0], 92); b.tag('load', 'room for 12 t', [3.2, 0.2, 0], 88); b.tag('fuel', 'fuel', [-1.2, -1.35, 0], -40); } },
  drone: { L: 11.8, bz: 0.29, P: low(0.75, 1.7, 0.3, { st: 0.55, a: 0.42, q: 0.6, kst: 0.6, m: 1.9 }), load: 1.5, fuel: 2, parts(b) { b.engine(-3.6, -0.95, 0.72); b.prop(-5.95, -0.8, 0.34); b.wall(-2.4); b.box(-3.6, -0.12, -0.3, 1.5, 0.22, 0.45, C.pale); b.tankLow(-2.3, 1.75, -0.75); b.bales(-2.25, 0.42, -0.7, true); b.hold(-0.42, 1.08); b.cabin(-0.4, 0.95, 0.28, 0.75); b.pipe(1.3, 0, 0.5); b.pipe(1.6, 0, 0.5); b.dish(-0.4); b.tag('eng', 'diesel', [-3.6, -0.9, 0], -56); b.tag('batt', 'autopilot', [-3.6, -0.1, 0], 44); b.tag('load', 'room for 1.5 t', [0.4, -0.6, 0], 92); b.tag('fuel', 'fuel', [-1.4, -1.1, 0], -48); b.tag('crew', 'satellite aerials', [-0.4, 0.5, 0]); } },
};
const M3T = 28 / 12; // cubic metres of hold per tonne, from the San Lorenzo boat: 28 m3 for 12 t
function buildBoat(id) {
  const B = BOATS[id], { L, P } = B, g = new THREE.Group(), near = new THREE.Group(), inner = new THREE.Group(), tags = [], th = 0.075; g.position.y = B.y || 0;
  const hm = mat(id === 'sub' ? '#5d7087' : id === 'fast' ? '#7d90a8' : C.hull), hi = mat(C.hullIn), T = (x) => clamp((x + L / 2) / L, 0, 1);
  const farHalf = half(L, P, -1, hm, hi, th, B.open), nearHalf = half(L, P, 1, hm, hi, th, B.open); farHalf.children.slice(2, B.open ? 4 : 4).forEach((m, i) => { if (!B.open || i === 1) m.material = mat(C.ink, { side: THREE.DoubleSide }); }); g.add(farHalf, inner); near.add(nearHalf); g.add(near);
  const area = (x, ins) => { const s = P(T(x)); let a = 0, yp = null, zp = 0; for (let i = 0; i <= 24; i++) { const q = (i / 24) * PI, c = cos(q), e = 2 / (c > 0 ? s.n : s.m), z = max(0, s.b - ins) * pow(abs(sin(q)), e), y = s.w + (c > 0 ? s.d - s.w - ins : -(s.w - s.k - ins)) * pow(abs(c), e); if (yp !== null) a += (yp - y) * (z + zp); yp = y; zp = z; } return a; };
  const run = (x0, vol, ins = 0.12, lim = L / 2 - 0.4) => { let x = x0, v = 0; while (v < vol && x < lim) { v += area(x, ins) * 0.02; x += 0.02; } return x; };
  // a solid that fills the far half of the hull between two walls, with a flat face where the boat is cut
  const slab = (x0, x1, m, ins = 0.12, cap = 9) => { const p = (u, v) => { const x = lerp(x0, x1, u), s = P(T(x)), q = v * PI, c = cos(q), e = 2 / (c > 0 ? s.n : s.m); return [x, min(cap, s.w + (c > 0 ? s.d - s.w - ins : -(s.w - s.k - ins)) * pow(abs(c), e)), -max(0.01, s.b - ins) * pow(abs(sin(q)), e)]; }; const gg = (f, nu, nv) => { const a = [], ix = []; for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) a.push(...f(i / nu, j / nv)); for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const k = i * (nv + 1) + j, l = k + nv + 1; ix.push(k, l, k + 1, l, l + 1, k + 1); } const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(a, 3)); q.setIndex(ix); q.computeVertexNormals(); return q; }; const mm = m.clone(); mm.side = THREE.DoubleSide; const o = new THREE.Group(), flat = (u, v) => { const a = p(u, 0), b = p(u, 1); return [a[0], lerp(a[1], b[1], v), 0]; }; o.add(mesh(gg(p, 40, 24), mm), mesh(gg(flat, 40, 1), mm)); for (const u of [0, 1]) o.add(mesh(gg((w, v) => { const a = p(u, v); return [a[0], a[1], a[2] * w]; }, 1, 24), mm)); inner.add(o); return o; };
  const bales = (x0, tonnes, y0, stack) => { const vol = tonnes * M3T, bx = 0.5, by = 0.28, bz = B.bz || 0.36, gap = 0.02, list = []; let v = 0; const fits = (x, y, z) => { const s = P(T(x)); for (const yy of [y - by / 2, y + by / 2]) { const up = yy > s.w, H = up ? s.d - s.w - 0.13 : s.w - s.k - 0.13, e = up ? s.n : s.m, k = abs(yy - s.w) / max(0.01, H); if (k >= 1) return false; if (abs(z) + bz / 2 > (s.b - 0.12) * pow(1 - pow(k, e), 1 / e)) return false; } return true; };
    const bot = (x) => y0 ?? P(T(x)).k + 0.14, x1 = B.open ? 1e9 : run(x0, stack ? vol * 1.9 : vol), nx = max(1, Math.round((x1 - x0) / (bx + gap))), dx = B.open ? bx + gap : (x1 - x0) / nx; // stack: the load lies above a tank and has about half the section
    for (let i = 0; B.open ? v < vol : i < nx; i++) { const x = x0 + dx * (i + 0.5), s = P(T(x)); for (let y = bot(x) + by / 2; y < s.d - (B.open ? 0.05 : 0.12); y += by + gap) for (let z = bz / 2 + gap / 2; z < 1.8; z += bz + gap) for (const sd of [-1, 1]) if (B.open ? v < vol && z < s.b - 0.45 : fits(x, y, z)) { list.push([x, y, z * sd]); v += bx * by * bz * 1.18; } }
    const im = new THREE.InstancedMesh(rbox(bx, by, bz, 0.05), mat(C.load), list.length), M = new THREE.Matrix4(), col = new THREE.Color(); im.castShadow = im.receiveShadow = true; list.forEach((q, i) => { im.setMatrixAt(i, M.makeTranslation(...q)); im.setColorAt(i, col.set('#ffffff').multiplyScalar(0.88 + 0.12 * abs(sin(i * 12.9)))); }); inner.add(im); return B.open ? 0 : x1; };
  const add = (o, side = inner) => { side.add(o); return o; }, tag = (k, t, at, up) => tags.push({ k, t, at, up });
  const b = {
    tag, box: (x, y, z, w, hh, d, c) => add(box(w, hh, d, mat(c), x, y, z)), floor: (x0, x1, y) => add(box(x1 - x0, 0.04, 2.0, mat(C.hullIn), (x0 + x1) / 2, y, 0)), wall: (x) => { const s = P(T(x)); add(slab(x, x + 0.05, mat('#aab6c6'), 0.07)); },
    fuel: (x0, v) => { const x1 = run(x0, v); slab(x0, x1, mat(C.fuel)); return x1; }, hold: (x0, t) => bales(x0, t), bales: (x0, t, y0) => bales(x0, t, y0),
    batt: (x0, w) => { for (let i = 0; i < Math.floor(w / 0.42); i++) for (let j = 0; j < 3; j++) for (let k = 0; k < 3; k++) add(box(0.36, 0.3, 0.36, mat('#c3cddb'), x0 + 0.2 + i * 0.42, -0.62 + j * 0.42, -0.24 - k * 0.42)); },
    tankLow: (x0, w, cap = -1.05) => slab(x0, x0 + w, mat(C.fuel), 0.12, cap),
    men: (l) => l.forEach(([x, y, z, pose]) => { const p = person(pose); p.position.set(x, y, z); add(p); }),
    ballast: (x0, x1) => slab(x0, x1, mat('#b7cfe6')),
    engine: (x, y, s) => { const e = new THREE.Group(), d = mat(C.eng), l = mat(C.steel); e.add(box(1.3, 0.62, 0.55, d, 0, 0, 0, 0.05), box(1.1, 0.2, 0.36, l, 0, 0.42, 0, 0.04), rod(0.26, 0.16, d, 0.74, -0.05, 0), rod(0.09, 0.12, l, 0.86, -0.05, 0), rod(0.22, 0.4, l, -0.82, -0.08, 0), rod(0.045, 1.2, l, -1.5, -0.12, 0)); for (let i = 0; i < 4; i++) e.add(rod(0.07, 0.14, d, -0.42 + i * 0.28, 0.57, 0, 'y')); e.scale.setScalar(s); e.position.set(x, y, -0.36 * s); add(e); },
    prop: (x, y, r, z = 0) => { const e = new THREE.Group(), d = mat('#a38a4d'); for (let i = 0; i < 4; i++) { const q = box(0.05, r * 0.92, r * 0.42, d, 0, r * 0.5, 0, 0.02); q.rotation.y = 0.55; const a = new THREE.Group(); a.add(q); a.rotation.x = (i * PI) / 2; e.add(a); } e.add(rod(0.08, 0.22, d, 0, 0, 0)); e.position.set(x - 0.12, y, z); g.add(e); (g.userData.spin ||= []).push(e); if (!z) g.add(box(0.5, r * 2.3, 0.05, hm, x - 0.62, y, 0)); },
    planes: () => { for (const s of [-1, 1]) { g.add(box(1.0, 0.07, 1.1, hm, -10.2, 0.35, s * 1.45), box(0.9, 0.07, 0.8, hm, 8.6, -0.3, s * 1.5)); } g.add(box(0.9, 1.4, 0.07, hm, -10.7, 1.2, 0)); },
    // cabin roof with its windows, half on each side
    cabin: (x, w, hh, d) => { const y = P(T(x)).d - 0.04; for (const s of [-1, 1]) { const o = box(w, hh, d / 2, s < 0 ? hm : hm, x, y + hh / 2, (s * d) / 4, 0.05), q = s < 0 ? g : near; q.add(o); q.add(box(w * 0.5, hh * 0.34, 0.02, mat(C.ink), x, y + hh * 0.62, s * (d / 2 + 0.005), 0.005)); if (s > 0) q.add(box(0.02, hh * 0.34, d * 0.32, mat(C.ink), x + w / 2 + 0.005, y + hh * 0.62, d * 0.2, 0.005)); } },
    tower: (x) => { for (const s of [-1, 1]) { const q = s < 0 ? g : near; const c = new THREE.CylinderGeometry(0.62, 0.8, 1.15, 40, 1, false, s < 0 ? PI / 2 : -PI / 2, PI); const mm = hm.clone(); mm.side = THREE.DoubleSide; q.add(mesh(c, mm, x, 2.25, 0)); } g.add(rod(0.09, 1.9, mat(C.eng), x, 3.75, -0.05, 'y'), rod(0.05, 1.5, mat(C.eng), x - 0.35, 3.4, -0.1, 'y')); },
    pipe: (x, z, hh = 0.42) => { const y = P(T(x)).d; g.add(rod(0.05, hh, mat(C.eng), x, y + hh / 2, z, 'y'), rod(0.05, 0.24, mat(C.eng), x - 0.1, y + hh, z)); },
    dish: (x) => { const y = P(T(x)).d + 0.27; for (const s of [-0.2, 0.2]) g.add(box(0.3, 0.04, 0.26, mat('#ffffff'), x + s, y, 0, 0.015)); },
    outboards: (n, s) => { for (let i = 0; i < n; i++) { const z = (i - (n - 1) / 2) * 0.62, e = new THREE.Group(); e.add(box(0.5, 0.62, 0.4, mat(C.ink), 0, 0.62, 0, 0.09), box(0.2, 0.9, 0.12, mat(C.eng), -0.02, -0.05, 0, 0.04), rod(0.08, 0.42, mat(C.eng), -0.05, -0.5, 0)); e.scale.setScalar(s * 1.25); e.position.set(-L / 2 - 0.28, id === 'fast' ? 0.45 : 0.1, z); g.add(e); } },
  };
  B.parts(b); g.userData = { ...g.userData, id, L, near, inner, tags, boat: B }; return g;
}
const mixOpacity = (grp, k) => grp.traverse((o) => { if (!o.isMesh) return; if (!o.userData.own) { o.material = o.material.clone(); o.userData.own = 1; } if (o.material.transparent !== k < 1) { o.material.transparent = k < 1; o.material.needsUpdate = true; } o.material.opacity = k; o.castShadow = k > 0.6; o.material.depthWrite = k > 0.6; });

function vessels(root) {
  const host = root.querySelector('.m3-stage'), st = new Stage(host, 'A 3D model of a smuggling vessel at sea, which can be turned, cut open and seen from a ship'), read = reads(root), bar = root.querySelector('.m3-bar'), u = U();
  let id = 'spss', cut = 1, view = 'side', cur = null, k = 1, amp = 0.35, sea = [], tags = [];
  const make = {}, clear = () => { for (const m of sea) { st.scene.remove(m); m.geometry.dispose(); } sea = []; };
  st.scene.fog = new THREE.Fog(0xffffff, 520, 860); st.light(16);
  function water() {
    clear(); const top = seaMat(u, { opacity: view === 'ship' ? 1 : cut ? 0.55 : 0.8, side: view === 'ship' ? THREE.FrontSide : THREE.DoubleSide }), body = seaMat(u, { opacity: 0.3, side: THREE.DoubleSide, depthWrite: false }), L = BOATS[id].L, X = L / 2 + 4.5, dp = id === 'sub' ? 6.2 : 3.4, zf = cut ? 0 : 4.5; top.depthWrite = view === 'ship';
    const put = (g, m, ro) => { const o = new THREE.Mesh(g, m); o.renderOrder = ro; sea.push(o); st.scene.add(o); };
    if (view === 'ship') { const near = steps(-70, 70, 0.7), z = [...steps(-330, -40, 2.4).slice(0, -1), ...steps(-40, 60, 0.7), ...steps(60, 470, 1.6).slice(1)]; put(sheet(near, z), top, 1); return; }
    const xs = steps(-X, X, 0.35), zs = steps(-5.5, zf, 0.35); put(wall(xs, -5.5, dp, 1), body, 1); put(wall(zs, 0, dp, 1, 'z', X), body, 2); put(wall(zs, 0, dp, -1, 'z', -X), body, 2); if (!cut) put(wall(xs, zf, dp, 1), body, 6); put(sheet(xs, zs), top, 5);
  }
  function cam(ms = 1300) {
    const L = BOATS[id].L, dp = id === 'sub' ? -1.5 : -0.35, phone = st.w < 560;
    if (view === 'ship') { const d = 500, f = (Math.atan((phone ? 18 : 32) / st.cam.aspect / d) * 360) / PI; st.go([0, 12, d], [0, 2.2, 0], f, ms); }
    else { const f = 24, w = (phone ? L + 0.8 : L + 1.8), d = st.far(w, id === 'sub' ? 8.5 : 6, f) * 1.02; const a = cut ? [0.2, 0.27, 1] : [0.42, 0.36, 1], n = Math.hypot(...a); st.go(a.map((q, i) => (q / n) * d + (i === 1 ? dp : 0)), [0, dp, 0], f, ms); }
  }
  function show(v) {
    id = v; if (cur) st.scene.remove(cur); cur = make[id] ||= buildBoat(id); st.scene.add(cur); st.labels.forEach((l) => l.e.remove()); st.labels = []; tags = cur.userData.tags.map((t) => { const l = st.label(t.t, new V3(...t.at), 'k-' + t.k, t.up); l.of = cur; return l; }); k = cut; apply(); water(); read(id);
  }
  const apply = () => { const n = cur.userData.near, q = 1 - ease(k); n.visible = q > 0.01; n.position.z = ease(k) * 2.2; mixOpacity(n, q); tags.forEach((l) => { l.on = k > 0.9 && view === 'side'; }); };
  bar.append(seg('Vessel', [['fast', 'Speedboat'], ['lpv', 'Low-profile boat'], ['spss', 'Ocean semi-submersible'], ['sub', 'Submarine'], ['drone', 'Uncrewed']], id, (v) => { show(v); cam(700); }));
  bar.append(seg('View', [['cut', 'Cut open'], ['whole', 'Closed'], ['ship', 'Binoculars, 500 m']], 'cut', (v) => { const was = view; view = v === 'ship' ? 'ship' : 'side'; cut = v === 'cut' ? 1 : 0; apply(); water(); cam(view === was ? 1000 : 1700); st.kick(); }));
  st.tick = (dt) => {
    if (k !== cut) { k = REDUCED ? cut : clamp(k + sign(cut - k) * dt / 0.9, 0, 1); if (abs(k - cut) < 0.01) k = cut; apply(); }
    amp += ((view === 'ship' ? 1 : 0.3) - amp) * min(1, dt * 2.5); u.uA.value = amp; const run = !REDUCED && !st.calm; if (run) st.t += dt; u.uT.value = st.t; const T = st.t, L = cur.userData.L, ride = id === 'sub' ? 0.15 : 0.55, a = wave(-L * 0.3, 0, T, amp), b = wave(L * 0.3, 0, T, amp);
    cur.position.y = (BOATS[id].y || 0) + ((a + b) / 2) * ride; cur.rotation.z = Math.atan2((b - a) * ride, L * 0.6); cur.rotation.x = view === 'ship' && id !== 'sub' ? wave(0, 1.2, T, amp) * 0.12 : 0; for (const p of cur.userData.spin || []) p.rotation.x = T * 5; return run || k !== cut || abs(amp - (view === 'ship' ? 1 : 0.3)) > 0.01;
  };
  show(id); st.onsize = () => cam(0); cam(0); return st;
}

// ------------------------------------------------------------------ a 40-foot refrigerated container, 12.19 x 2.44 x 2.90 m, doors at +x
function container(root) {
  const host = root.querySelector('.m3-stage'), st = new Stage(host, 'A 3D model of a refrigerated container that opens to show three places where cocaine is found'), read = reads(root), bar = root.querySelector('.m3-bar'), G = new THREE.Group(); st.scene.add(G);
  const L = 12.19, Wd = 2.44, H = 2.9, wm = mat('#8b9bb1'), im = mat('#e8ecf2'), rail = mat(C.eng), y0 = 0.16;
  const ribs = (g, sgn, m) => { for (let i = 0; i < 40; i++) g.add(box(0.14, H - 0.42, 0.035, m, -L / 2 + 0.42 + i * ((L - 0.84) / 39), H / 2, sgn * 0.045, 0.012)); };
  const panel = (sgn) => { const g = new THREE.Group(); g.add(box(L - 0.2, H - 0.3, 0.06, wm, 0, H / 2, 0, 0.01)); ribs(g, sgn, wm); g.position.z = sgn * (Wd / 2 - 0.04); return g; };
  const far = panel(-1), near = panel(1), roof = new THREE.Group(), floor = new THREE.Group(), frameG = new THREE.Group(); G.add(far, near, roof, floor, frameG);
  roof.add(box(L - 0.16, 0.07, Wd - 0.12, wm, 0, H - 0.05, 0, 0.01)); for (let i = 0; i < 24; i++) roof.add(box(0.12, 0.03, Wd - 0.3, wm, -L / 2 + 0.5 + i * ((L - 1) / 23), H, 0, 0.01));
  for (const z of [-1, 1]) for (const x of [-1, 1]) frameG.add(box(0.13, H, 0.13, rail, x * (L / 2 - 0.065), H / 2, z * (Wd / 2 - 0.065), 0.015)); for (const z of [-1, 1]) { frameG.add(box(L, 0.13, 0.09, rail, 0, 0.065, z * (Wd / 2 - 0.05), 0.012)); const t = box(L, 0.1, 0.09, rail, 0, H - 0.05, z * (Wd / 2 - 0.05), 0.012); (z > 0 ? roof : frameG).add(t); } for (const x of [-1, 1]) frameG.add(box(0.11, 0.13, Wd, rail, x * (L / 2 - 0.06), 0.065, 0, 0.012));
  floor.add(box(L - 0.3, 0.05, Wd - 0.2, im, 0, y0, 0, 0.01)); for (let i = 0; i < 46; i++) floor.add(box(0.05, 0.05, Wd - 0.22, mat('#c8d0dc'), -L / 2 + 0.95 + i * ((L - 1.2) / 45), y0 + 0.04, 0, 0.01)); const under = box(L - 0.3, 0.03, Wd - 0.2, rail, 0, 0.03, 0, 0.005); G.add(under);
  const unit = new THREE.Group(); unit.add(box(0.5, H - 0.2, Wd - 0.2, im, 0, H / 2, 0, 0.03), box(0.05, 0.9, 1.5, rail, -0.26, 0.85, 0, 0.02)); for (const z of [-0.5, 0.5]) { const r = rod(0.36, 0.05, rail, -0.27, 2.1, z); unit.add(r, rod(0.1, 0.08, im, -0.28, 2.1, z)); } unit.position.x = -L / 2 + 0.33; G.add(unit);
  const doors = [-1, 1].map((s) => { const d = new THREE.Group(), w = Wd / 2 - 0.02; d.add(box(0.07, H - 0.2, w, wm, 0, H / 2, (-s * w) / 2, 0.012)); for (const f of [0.3, 0.72]) { d.add(rod(0.022, H - 0.3, mat('#dfe5ee'), 0.075, H / 2, -s * w * f, 'y')); d.add(box(0.03, 0.05, 0.3, rail, 0.09, 1.1, -s * w * (f - 0.08), 0.01)); } d.position.set(L / 2 - 0.02, 0, s * (Wd / 2 - 0.01)); d.userData.s = s; G.add(d); return d; });
  // 20 pallets of banana cartons, 48 each; a few cartons carry the load
  const list = [], hot = [], cx = 0.5, cy = 0.245, cz = 0.4, rnd = (i) => { const v = sin(i * 127.1 + 3.7) * 43758.5; return v - Math.floor(v); }; let n = 0;
  for (let p = 0; p < 10; p++) for (const s of [-1, 1]) { const px = -L / 2 + 1.2 + p * 1.03, pz = s * 0.53; G.add(box(0.98, 0.12, 0.98, mat(C.wood), px, y0 + 0.14, pz, 0.01)); for (let l = 0; l < 8; l++) for (let a = 0; a < 2; a++) for (let c = 0; c < 2; c++) { const h1 = (p === 3 || p === 4 || p === 7) && rnd(n++) > 0.62; (h1 ? hot : list).push([px + (a - 0.5) * 0.49, y0 + 0.2 + cy * (l + 0.5), pz + (c - 0.5) * 0.49]); } }
  const many = (arr, w, hh, d, col, r = 0.02) => { const o = new THREE.InstancedMesh(rbox(w, hh, d, r), new THREE.MeshStandardMaterial({ color: col, roughness: 0.85 }), arr.length), M = new THREE.Matrix4(), k = new THREE.Color(); arr.forEach((q, i) => { M.makeRotationY(q[3] || 0).setPosition(q[0], q[1], q[2]); o.setMatrixAt(i, M); o.setColorAt(i, k.set('#ffffff').multiplyScalar(0.9 + 0.1 * rnd(i + 5))); }); o.castShadow = o.receiveShadow = true; G.add(o); return o; };
  const goods = many(list, cx - 0.02, cy - 0.012, cz + 0.07, '#e6d9bf'), hotGoods = many(hot, cx - 0.02, cy - 0.012, cz + 0.07, C.load);
  const bags = new THREE.Group(); [[5.35, 0.42, -0.72, 0.1], [5.32, 0.42, 0.02, -0.1], [5.36, 0.42, 0.74, 0.12], [5.34, 0.83, -0.4, 0.05], [5.35, 0.83, 0.36, -0.12], [5.33, 1.24, -0.05, 0.08]].forEach(([x, y, z, r]) => { const c = new THREE.CapsuleGeometry(0.21, 0.36, 8, 18); c.rotateX(PI / 2); const o = mesh(c, mat(C.load), x, y, z); o.rotation.y = r; bags.add(o, (() => { const q = mesh(new THREE.TorusGeometry(0.13, 0.015, 8, 20, PI), rail, x, y + 0.2, z); q.rotation.y = PI / 2 + r; return q; })()); }); G.add(bags);
  const packs = []; for (let i = 0; i < 34; i++) for (const z of [-0.78, -0.26, 0.26, 0.78]) if (rnd(i * 4 + z * 10) > 0.35) packs.push([-L / 2 + 1.0 + i * 0.32, 0.085, z]); const hid = many(packs, 0.27, 0.07, 0.44, C.load, 0.02); const wallPacks = []; for (let i = 0; i < 12; i++) for (let j = 0; j < 4; j++) if (rnd(i * 7 + j) > 0.45) wallPacks.push([-L / 2 + 1.2 + i * 0.85, 0.65 + j * 0.55, -Wd / 2 + 0.02]); const hidW = many(wallPacks, 0.42, 0.3, 0.06, C.load, 0.02);
  const man = person(); man.position.set(L / 2 + 1.5, 0, -2.2); man.rotation.y = 2.2; G.add(man);
  const g = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ opacity: 0.16 })); g.rotation.x = -PI / 2; g.receiveShadow = true; st.scene.add(g); st.light(9, [0, 1.2, 0]);
  const lab = { goods: st.label('among the cartons', new V3(-L / 2 + 1.2 + 3.55 * 1.03, 2.0, 1.05), 'k-load'), doors: st.label('bags behind the doors', new V3(5.45, 1.35, 0.2), 'k-load'), walls: st.label('under the floor, in the wall', new V3(-0.6, 0.12, 1.1), 'k-load') };
  const S = { goods: { near: 1, roof: 1, door: 0, ex: 0, ghost: 0 }, doors: { near: 0, roof: 0, door: 1, ex: 0, ghost: 0 }, walls: { near: 1, roof: 1, door: 0, ex: 1, ghost: 1 } }, now = { near: 0, roof: 0, door: 0, ex: 0, ghost: 0 }; let id = 'goods', done = 0;
  const apply = () => {
    const e = {}; for (const q in now) e[q] = ease(now[q]); near.visible = e.near < 0.99; near.position.z = Wd / 2 - 0.04 + e.near * 1.4; mixOpacity(near, 1 - e.near); roof.visible = e.roof < 0.99; roof.position.y = e.roof * 1.1; mixOpacity(roof, 1 - e.roof);
    doors.forEach((d) => { d.rotation.y = d.userData.s * e.door * 1.95; }); const up = e.ex * 0.75; for (const o of [floor, goods, hotGoods, frameG, unit, ...G.children.filter((c) => c.isMesh && c !== under && c !== hid && c !== hidW && c !== goods && c !== hotGoods)]) o.position.y = (o.userData.y ??= o.position.y) + up; for (const d of doors) d.position.y = up; near.position.y = up; bags.position.y = up; hid.position.y = e.ex * 0.3;
    far.position.z = -(Wd / 2 - 0.04) - e.ex * 1.1; far.position.y = up; hidW.position.z = -e.ex * 0.5; hidW.position.y = up; const s = e.ghost; for (const o of [goods, hotGoods]) { if (o.material.transparent !== s > 0) { o.material.transparent = s > 0; o.material.needsUpdate = true; } o.material.opacity = 1 - 0.86 * s; o.material.depthWrite = s < 0.5; o.castShadow = s < 0.5; } hotGoods.visible = s < 0.9; bags.visible = e.door > 0.01;
  };
  const cam = (ms = 1300) => { const P = { goods: [[0.32, 0.42, 1], [0.9, 1.3, 0], 16.4, 5.2], doors: [[1, 0.36, 0.62], [5.3, 1.3, -0.1], 8.8, 4.7], walls: [[0.3, 0.3, 1], [0.6, 1.45, 0], 16.0, 6.0] }[id], f = 24, d = st.far(P[2], P[3], f), n = Math.hypot(...P[0]); st.go(P[0].map((q, i) => (q / n) * d + P[1][i]), P[1], f, ms); };
  const pick = (v, ms) => { id = v; read(v); root.querySelectorAll('[data-row]').forEach((r) => r.classList.toggle('on', r.dataset.row === v)); for (const q in lab) lab[q].on = false; done = 0; cam(ms); st.kick(); };
  bar.append(seg('Place', [['goods', 'Among the goods'], ['doors', 'Behind the doors'], ['walls', 'In the box itself']], id, (v) => pick(v)));
  st.tick = (dt) => { let mv = false; for (const q in now) { const g = S[id][q]; if (now[q] !== g) { mv = true; now[q] = REDUCED ? g : clamp(now[q] + sign(g - now[q]) * dt / 1.3, 0, 1); if (abs(now[q] - g) < 0.005) now[q] = g; } } if (mv || !done) apply(); if (!mv && !done) { done = 1; lab[id].on = true; } return mv; };
  pick(id, 0); st.onsize = () => cam(0); return st;
}

// ------------------------------------------------------------------ start
const KINDS = { vessels, box: container };
export function start(root = document) {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; io.unobserve(e.target); const el = e.target; try { el.stage3 = KINDS[el.dataset.model](el); el.classList.add('live'); } catch (err) { el.classList.add('no3d'); console.warn('3D figure not available', err); } }), { rootMargin: '500px 0px' });
  root.querySelectorAll('.m3[data-model]').forEach((e) => io.observe(e));
}
start();
