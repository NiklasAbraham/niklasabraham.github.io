// A tunnel boring machine built from its dimensions (/blog/2026/tunnel-boring-machine/). buildTBM(params) returns a THREE.Group of
// named parts in metres: x runs from the face (0) backwards, y is up. Sizes follow DAUB, Crossrail and SELI/Lovat data where there are
// any (bin/tbm_article/notes/010_machine.md); the rest is chosen for the drawing.
import * as THREE from '../vendor/three/three.module.min.js';
export { THREE };
export const TAU = Math.PI * 2;
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
const { cos, sin, PI, max, min, round, sqrt, asin, abs, atan2 } = Math;

// ------------------------------------------------------------------ closed solids as { p, n, i }
const flat = (a) => new Float32Array(a);
const solid = (p, n, i) => ({ p: flat(p), n: flat(n), i: new Uint32Array(i) });
export const M4 = () => new THREE.Matrix4();
export const move = (x, y = 0, z = 0) => M4().makeTranslation(x, y, z);
export const rotX = (a) => M4().makeRotationX(a);
export const ringM = (x, r, a) => rotX(a).multiply(move(x, r, 0)); // local y = outward, z = tangential, x = along the tunnel; a = 0 at the crown
const mul = (...m) => m.reduce((a, b) => a.clone().multiply(b));
const X2Y = M4().makeRotationZ(PI / 2), X2Z = M4().makeRotationY(-PI / 2);

// Turned part around x. prof = [[x, r], …] runs so that the outside is on the left when x points right (outer skin in +x). a0..a1 for a sector with end faces.
export function lathe(prof, seg = 48, closed = true, a0 = 0, a1 = TAU) {
  const P = [], N = [], I = [], full = a1 - a0 > TAU - 1e-6, m = prof.length, last = closed ? m : m - 1;
  for (let k = 0; k < last; k++) {
    const [x0, r0] = prof[k], [x1, r1] = prof[(k + 1) % m], dx = x1 - x0, dr = r1 - r0, L = Math.hypot(dx, dr); if (L < 1e-7 || (r0 < 1e-6 && r1 < 1e-6)) continue;
    const nx = -dr / L, nr = dx / L, b = P.length / 3;
    for (let j = 0; j <= seg; j++) { const a = lerp(a0, a1, j / seg), c = cos(a), s = sin(a); P.push(x0, r0 * c, r0 * s, x1, r1 * c, r1 * s); N.push(nx, nr * c, nr * s, nx, nr * c, nr * s); }
    for (let j = 0; j < seg; j++) { const A = b + 2 * j; if (r0 > 1e-6) I.push(A, A + 2, A + 1); if (r1 > 1e-6) I.push(A + 2, A + 3, A + 1); }
  }
  if (!full) {
    const tri = THREE.ShapeUtils.triangulateShape(prof.map(([x, r]) => new THREE.Vector2(x, r)), []);
    for (const [a, sg] of [[a0, -1], [a1, 1]]) { const c = cos(a), s = sin(a), b = P.length / 3; prof.forEach(([x, r]) => { P.push(x, r * c, r * s); N.push(0, -s * sg, c * sg); });
      for (const t of tri) { const [A, B, C] = t.map((q) => prof[q]), ar = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]); (ar > 0) === (sg > 0) ? I.push(b + t[0], b + t[1], b + t[2]) : I.push(b + t[0], b + t[2], b + t[1]); } }
  }
  return solid(P, N, I);
}
export const cyl = (x0, x1, r, seg = 20, c = 0) => lathe(c ? [[x0, 0], [x0, r - c], [x0 + c, r], [x1 - c, r], [x1, r - c], [x1, 0]] : [[x0, 0], [x0, r], [x1, r], [x1, 0]], seg, false);
export const tube = (x0, x1, ri, ro, seg = 48, c = 0) => lathe(c ? [[x0, ri], [x0, ro - c], [x0 + c, ro], [x1 - c, ro], [x1, ro - c], [x1, ri]] : [[x0, ri], [x0, ro], [x1, ro], [x1, ri]], seg);
export const arc = (x0, x1, ri, ro, a0, a1, seg = 12, c = 0) => lathe(c ? [[x0, ri], [x0, ro - c], [x0 + c, ro], [x1 - c, ro], [x1, ro - c], [x1, ri]] : [[x0, ri], [x0, ro], [x1, ro], [x1, ri]], seg, true, a0, a1);

// Straight extrusion along x of a polygon in (y, z), front edge chamfered by c; edges that turn by less than 25 degrees are shaded round.
export function prism(pts, x0, x1, c = 0) {
  let ar = 0; const n = pts.length; for (let i = 0; i < n; i++) { const a = pts[i], b = pts[(i + 1) % n]; ar += a[0] * b[1] - b[0] * a[1]; }
  if (ar < 0) pts = [...pts].reverse();
  const en = pts.map((a, i) => { const b = pts[(i + 1) % n], dy = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dy, dz) || 1; return [dz / L, -dy / L]; }); // outward, polygon counter-clockwise in (y, z)
  const vn = pts.map((_, i) => { const a = en[(i + n - 1) % n], b = en[i], d = a[0] * b[0] + a[1] * b[1]; const k = 1 / max(0.35, 1 + d); return [(a[0] + b[0]) * k, (a[1] + b[1]) * k, d]; });
  const inset = pts.map((q, i) => [q[0] - vn[i][0] * c, q[1] - vn[i][1] * c]);
  const P = [], N = [], I = [];
  const band = (A, xa, B, xb, nx) => { for (let i = 0; i < n; i++) { const j = (i + 1) % n, b = P.length / 3, s = 1 / Math.hypot(1, nx); const nn = (v, e) => { const q = vn[v][2] > 0.9 ? vn[v] : en[e], L = Math.hypot(q[0], q[1]); return [nx * s, q[0] / L * s, q[1] / L * s]; };
    P.push(xa, ...A[i], xa, ...A[j], xb, ...B[i], xb, ...B[j]); N.push(...nn(i, i), ...nn(j, i), ...nn(i, i), ...nn(j, i)); I.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); } };
  if (c) band(inset, x0, pts, x0 + c, -1);
  band(pts, x0 + c, pts, x1, 0);
  const tri = THREE.ShapeUtils.triangulateShape(pts.map((q) => new THREE.Vector2(...q)), []);
  for (const [Q, x, sg] of [[c ? inset : pts, x0, -1], [pts, x1, 1]]) { const b = P.length / 3; Q.forEach((q) => { P.push(x, ...q); N.push(sg, 0, 0); }); for (const t of tri) { const [A, B, C] = t.map((k) => pts[k]), ar = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]); ar * sg > 0 ? I.push(b + t[0], b + t[1], b + t[2]) : I.push(b + t[0], b + t[2], b + t[1]); } }
  return solid(P, N, I);
}
// Box with chamfered edges, centred
export function box(w, h, d, c = min(w, h, d) * 0.12) {
  const s = [w / 2, h / 2, d / 2], P = [], N = [], I = [], V = (sx, sy, sz, ax) => { const g = [sx, sy, sz]; return g.map((q, k) => q * (k === ax ? s[k] : s[k] - c)); };
  const quad = (a, b, e, f, n) => { const L = Math.hypot(...n), k = P.length / 3; for (const v of [a, b, e, f]) { P.push(...v); N.push(n[0] / L, n[1] / L, n[2] / L); } const u = b.map((q, i) => q - a[i]), v = e.map((q, i) => q - a[i]); const cr = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; cr[0] * n[0] + cr[1] * n[1] + cr[2] * n[2] > 0 ? I.push(k, k + 1, k + 2, k, k + 2, k + 3) : I.push(k, k + 2, k + 1, k, k + 3, k + 2); };
  for (let ax = 0; ax < 3; ax++) for (const q of [-1, 1]) { const u = (ax + 1) % 3, v = (ax + 2) % 3, f = (a, b) => { const g = [0, 0, 0]; g[ax] = q; g[u] = a; g[v] = b; return V(...g, ax); }, n = [0, 0, 0]; n[ax] = q; quad(f(-1, -1), f(1, -1), f(1, 1), f(-1, 1), n); }
  for (let ax = 0; ax < 3; ax++) { const u = (ax + 1) % 3, v = (ax + 2) % 3; for (const a of [-1, 1]) for (const b of [-1, 1]) { const f = (e, w2) => { const g = [0, 0, 0]; g[ax] = e; g[u] = a; g[v] = b; return V(...g, w2); }, n = [0, 0, 0]; n[u] = a; n[v] = b; quad(f(-1, u), f(1, u), f(1, v), f(-1, v), n); } }
  for (const a of [-1, 1]) for (const b of [-1, 1]) for (const e of [-1, 1]) { const A = V(a, b, e, 0), B = V(a, b, e, 1), C = V(a, b, e, 2); quad(A, B, C, C, [a, b, e]); }
  return solid(P, N, I);
}
// Bar between two points
export const barM = (p, q) => { const a = new THREE.Vector3(...p), b = new THREE.Vector3(...q), d = b.clone().sub(a), L = d.length(); return { L, m: M4().compose(a, new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1, 0, 0), d.normalize()), new THREE.Vector3(1, 1, 1)) }; };
export function pipe(pts, r, seg = 8, n = 24) { const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((q) => new THREE.Vector3(...q)), false, 'centripetal'), n, r, seg, false); return { p: g.attributes.position.array, n: g.attributes.normal.array, i: new Uint32Array(g.index.array) }; }
function gear(z, m, x0, x1, ext, back) { // ext: outside teeth on a disc; otherwise an inside-toothed ring with outer radius back
  const rp = (z * m) / 2, tip = ext ? rp + m : rp - m, root = ext ? rp - 1.25 * m : rp + 1.25 * m, w = PI / z, pts = [];
  for (let i = 0; i < z; i++) for (const [u, r] of [[-0.78, root], [-0.27, tip], [0.27, tip], [0.78, root]]) { const a = (i * 2 + u) * w; pts.push([r * cos(a), r * sin(a)]); }
  if (ext) return prism(pts, x0, x1, 0);
  const P = [], N = [], I = [], n = pts.length;
  const O = pts.map(([y, q]) => { const L = Math.hypot(y, q); return [y / L * back, q / L * back]; });
  for (let i = 0; i < n; i++) { const j = (i + 1) % n, A = pts[i], B = pts[j], C = O[i], E = O[j]; let b = P.length / 3; const dy = B[0] - A[0], dz = B[1] - A[1], L = Math.hypot(dy, dz);
    P.push(x0, ...A, x0, ...B, x1, ...A, x1, ...B); for (let k = 0; k < 4; k++) N.push(0, -dz / L, dy / L); I.push(b, b + 2, b + 1, b + 1, b + 2, b + 3); b += 4;
    P.push(x0, ...C, x0, ...E, x1, ...C, x1, ...E); N.push(0, C[0] / back, C[1] / back, 0, E[0] / back, E[1] / back, 0, C[0] / back, C[1] / back, 0, E[0] / back, E[1] / back); I.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); b += 4;
    for (const [x, s] of [[x0, -1], [x1, 1]]) { P.push(x, ...A, x, ...B, x, ...C, x, ...E); for (let k = 0; k < 4; k++) N.push(s, 0, 0); s > 0 ? I.push(b, b + 2, b + 1, b + 1, b + 2, b + 3) : I.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); b += 4; } }
  return solid(P, N, I);
}

// ------------------------------------------------------------------ materials
// name: [colour, metalness, roughness, mottling, section colour]
export const MATS = {
  head: ['#0f7a6c', 0.25, 0.5, 0.35, '#0e5f54'], tool: ['#d89c14', 0.35, 0.42, 0.3, '#a37a12'], steel: ['#c9d1da', 0.85, 0.32, 0.15, '#8f9aa8'], carbide: ['#e9edf2', 0.7, 0.28, 0.1, '#9aa4b0'],
  dark: ['#2c353f', 0.5, 0.55, 0.3, '#222a33'], black: ['#1d2329', 0.2, 0.8, 0.2, '#101418'], shield: ['#d9dee4', 0.15, 0.48, 0.22, '#7d8a99'], frame: ['#8d9db0', 0.3, 0.5, 0.25, '#66758a'],
  drive: ['#1450bd', 0.25, 0.42, 0.2, '#0b3f9c'], bearing: ['#9fb4d6', 0.75, 0.3, 0.1, '#5d7bb0'], thrust: ['#b84a1e', 0.25, 0.42, 0.25, '#8a3c1c'], chrome: ['#f1f4f7', 1, 0.12, 0, '#aab4bf'],
  muck: ['#8a6242', 0, 0.95, 0.9, '#6f4c30'], muckmove: ['#c48f12', 0.25, 0.45, 0.25, '#94700f'], slurry: ['#a98b63', 0, 0.35, 0.5, '#8d7048'], concrete: ['#a9aaa6', 0, 0.86, 0.55, '#a5a6a1'], concrete2: ['#bab9b3', 0, 0.86, 0.55, '#b0afa8'],
  grout: ['#7b8089', 0, 0.95, 0.7, '#7d818b'], rubber: ['#20262c', 0, 0.75, 0.05, '#14181c'], support: ['#3d5877', 0.3, 0.48, 0.25, '#38506b'], erector: ['#d97b12', 0.25, 0.42, 0.2, '#a5610f'], brush: ['#b58a4a', 0.6, 0.5, 0.6, '#7d5b26'], grease: ['#b9a24a', 0, 0.35, 0.3, '#8f7a28'],
  cabin: ['#f6f8fa', 0.1, 0.4, 0.1, '#c2ccd6'], glass: ['#7fb0d8', 0.3, 0.08, 0, '#4d7ea6'], red: ['#c5382d', 0.1, 0.5, 0.1, '#8a1e16'], duct: ['#e9c84f', 0, 0.75, 0.3, '#b0901e'], vest: ['#f08a1d', 0, 0.8, 0.05, '#b05d08'], skin: ['#c99874', 0, 0.8, 0, '#a07050'], rock: ['#9a968f', 0, 0.95, 0.8, '#7c7871'], hose: ['#2b3138', 0, 0.6, 0, '#14181c'], belt: ['#3c434b', 0, 0.85, 0.2, '#22282e'],
};
export const CUT = { value: 0 };
const NOISE = `
float h31(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float vn(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }`;
// Clipping planes live in the shader as two uniforms (one compiled variant with them, one without), so that opening the machine or moving a
// plane never compiles anything: three.js counts its own planes into the program, and those programs cannot be prepared ahead.
export class ClipPlane extends THREE.Vector4 {
  constructor(n, c = 0) { super(n.x, n.y, n.z, c); }
  get constant() { return this.w; } set constant(v) { this.w = v; }
  distanceToPoint(p) { return this.x * p.x + this.y * p.y + this.z * p.z + this.w; }
}
const PASS = new THREE.Vector4(0, 0, 0, 1);
const clipV = (s) => s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWC;').replace('#include <project_vertex>', `#include <project_vertex>
    { vec4 wc = vec4(transformed, 1.);
    #ifdef USE_INSTANCING
      wc = instanceMatrix * wc;
    #endif
    vWC = (modelMatrix * wc).xyz; }`);
const clipF = (s) => s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWC; uniform vec4 uClA, uClB;').replace('#include <clipping_planes_fragment>', 'if (dot(uClA.xyz, vWC) + uClA.w < 0. || dot(uClB.xyz, vWC) + uClB.w < 0.) discard;');
export function setClip(m, planes) {
  const on = !!planes?.length; m.clips = on ? planes : null; m.clipU.uClA.value = planes?.[0] || PASS; m.clipU.uClB.value = planes?.[1] || PASS;
  if (on !== 'TBM_CLIP' in m.defines) { if (on) m.defines.TBM_CLIP = 1; else delete m.defines.TBM_CLIP; m.needsUpdate = true; }
}
function depthOf(m) {
  if (m.depthM) return m.depthM; const q = (m.depthM = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }));
  q.onBeforeCompile = (s) => { Object.assign(s.uniforms, m.clipU); clipV(s); clipF(s); }; q.customProgramCacheKey = () => 'tbmdepth'; return q;
}
const clipShadow = { configurable: true, get() { return this.material.clips ? depthOf(this.material) : undefined; } };
export function makeMat(name, uni) {
  const [c, metalness, roughness, mott, cap] = MATS[name];
  const m = new THREE.MeshStandardMaterial({ color: c, metalness, roughness, side: THREE.DoubleSide }); m.name = name; m.shadowSide = THREE.FrontSide; m.forceSinglePass = true; m.clipU = { uClA: { value: PASS }, uClB: { value: PASS } };
  const cc = new THREE.Color(cap), rgb = [cc.r, cc.g, cc.b].map((v) => (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055));
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uHue: uni.hue, uGhost: uni.ghost, uGlow: uni.glow, uCut: CUT, uMot: { value: mott }, uCap: { value: new THREE.Vector3(...rgb) } }); if ('TBM_CLIP' in m.defines) { Object.assign(s.uniforms, m.clipU); clipV(s); clipF(s); }
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vOP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvOP = position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vOP; uniform float uGhost, uGlow, uCut, uMot; uniform vec3 uHue; uniform vec3 uCap;' + NOISE)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        float nA = vn(vOP*1.7)*.5 + vn(vOP*6.3)*.32 + vn(vOP*24.)*.18; diffuseColor.rgb *= 1. + (nA-.5)*uMot*.55; roughnessFactor = clamp(roughnessFactor + (nA-.5)*uMot*.5, .05, 1.);`)
      .replace('#include <dithering_fragment>', `#include <dithering_fragment>
        if (!gl_FrontFacing && uCut > .5) gl_FragColor.rgb = uCap * (.97 + .06*step(.5, fract((gl_FragCoord.x+gl_FragCoord.y)/9.)));
        gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(.925,.94,.96) - (1.-dot(gl_FragColor.rgb, vec3(.333)))*.1, uGhost*.6);
        if (uGlow > .5) { float L = dot(gl_FragColor.rgb, vec3(.3,.5,.2)), rim = pow(1.-abs(dot(normal, normalize(vViewPosition))), 2.2); gl_FragColor.rgb = mix(gl_FragColor.rgb, uHue*(.55+L*1.3), clamp((.34-L)*2.6, 0., .85)); gl_FragColor.rgb = gl_FragColor.rgb*1.07 + uHue*.05 + uHue*rim*.28; }`);
  };
  m.customProgramCacheKey = () => 'tbm2';
  return m;
}

// ------------------------------------------------------------------ a part: solids collected per material, merged or instanced at the end
export class Part {
  constructor(id, row = 0, pool = null) { this.id = id; this.row = row; this.g = new THREE.Group(); this.g.name = id; this.uni = { hue: { value: new THREE.Vector3(1, 1, 1) }, ghost: { value: 0 }, glow: { value: 0 } }; this.mats = {}; if (pool) { const q = (pool[id] ||= { uni: this.uni, mats: {} }); this.uni = q.uni; this.all = q.mats; } this.bags = new Map(); this.off = [0, 0, 0]; }
  mat(n) { return (this.mats[n] ||= this.all ? (this.all[n] ||= makeMat(n, this.uni)) : makeMat(n, this.uni)); } // a pool keeps the materials, and with them the compiled programs, from one build to the next
  add(mat, geo, m, to = this.g) { if (!this.bags.has(to)) this.bags.set(to, new Map()); const b = this.bags.get(to); if (!b.has(mat)) b.set(mat, new Map()); const e = b.get(mat); if (!e.has(geo)) e.set(geo, []); e.get(geo).push(m || null); return this; }
  ring(mat, geo, x, r, a, to) { return this.add(mat, geo, ringM(x, r, a), to); }
  bar(mat, p, q, r, seg = 12, to) { const { L, m } = barM(p, q); return this.add(mat, cyl(0, L, r, seg), m, to); }
  sub(name) { const g = new THREE.Group(); g.name = this.id + '.' + name; this.g.add(g); return g; }
  finish() { for (const _ of this.finishing()); return this; }
  * finishing() {
    for (const [to, bag] of this.bags) for (const [mat, geos] of bag) { yield;
      const small = []; let np = 0, ni = 0;
      for (const [g, ms] of geos) {
        if (ms.length >= 6 && ms.length * g.i.length > 6000) {
          const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.BufferAttribute(g.p, 3)); bg.setAttribute('normal', new THREE.BufferAttribute(g.n, 3)); bg.setIndex(new THREE.BufferAttribute(g.i, 1));
          const im = new THREE.InstancedMesh(bg, this.mat(mat), ms.length), id = M4(); ms.forEach((m, k) => im.setMatrixAt(k, m || id)); im.castShadow = im.receiveShadow = true; Object.defineProperty(im, 'customDepthMaterial', clipShadow); im.name = `${this.id}.${mat}`; to.add(im);
        } else for (const m of ms) { small.push([g, m]); np += g.p.length; ni += g.i.length; }
      }
      if (!small.length) continue;
      const P = new Float32Array(np), N = new Float32Array(np), I = new Uint32Array(ni); let o = 0, q = 0;
      for (const [g, m] of small) {
        if (!m) { P.set(g.p, o); N.set(g.n, o); } else { const e = m.elements, { p, n } = g; for (let k = 0; k < p.length; k += 3) { const x = p[k], y = p[k + 1], z = p[k + 2], a = n[k], b = n[k + 1], c = n[k + 2];
          P[o + k] = e[0] * x + e[4] * y + e[8] * z + e[12]; P[o + k + 1] = e[1] * x + e[5] * y + e[9] * z + e[13]; P[o + k + 2] = e[2] * x + e[6] * y + e[10] * z + e[14]; N[o + k] = e[0] * a + e[4] * b + e[8] * c; N[o + k + 1] = e[1] * a + e[5] * b + e[9] * c; N[o + k + 2] = e[2] * a + e[6] * b + e[10] * c; } }
        const b = o / 3; for (let k = 0; k < g.i.length; k++) I[q + k] = g.i[k] + b; o += g.p.length; q += g.i.length;
      }
      const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.BufferAttribute(P, 3)); bg.setAttribute('normal', new THREE.BufferAttribute(N, 3)); bg.setIndex(new THREE.BufferAttribute(I, 1));
      const me = new THREE.Mesh(bg, this.mat(mat)); me.castShadow = me.receiveShadow = true; Object.defineProperty(me, 'customDepthMaterial', clipShadow); me.name = `${this.id}.${mat}`; to.add(me);
    }
    this.bags = null;
  }
}

// ------------------------------------------------------------------ dimensions
export const DEFAULTS = { type: 'epb', D: 7.1, spokes: 8, opening: 0.38, discs: 0.35, spacing: 0.1, jacks: 0, segments: 0, ringW: 0, motors: 0, gantries: 3 };
export function dims(q = {}) {
  const p = { ...DEFAULTS, ...(q.type === 'gripper' || q.type === 'dshield' ? { opening: 0.12, spacing: 0.09 } : {}), ...q }, D = p.D, R = D / 2, soft = p.type === 'epb' || p.type === 'slurry', d = { ...p, D, R, soft, lined: p.type !== 'gripper' };
  d.t = 0.03 + 0.0035 * D; d.Rs = R - 0.012 - 0.0015 * D; d.Rin = d.Rs - d.t;
  d.Ro = R - (0.06 + 0.0125 * D); d.ts = clamp(0.05 + 0.0345 * D, 0.2, 0.75); d.Ri = d.Ro - d.ts;
  d.W = p.ringW || round(clamp(D < 8 ? 0.35 + 0.176 * D : 1.76 + 0.03 * (D - 8), 0.75, 2.25) * 20) / 20;
  d.N = p.segments || (D < 5 ? 6 : D < 6.6 ? 7 : D < 12 ? 8 : D < 15 ? 9 : 10);
  d.nJ = p.jacks || max(10, round(D * 1.7) * 2);
  d.nM = p.motors || clamp(round(D * 1.4), 4, 26);
  // stations along the machine
  d.x0 = 0.17; d.hT = 0.3 + 0.045 * D; d.x1 = d.x0 + d.hT; d.Lc = 0.5 + 0.07 * D;
  d.xW = d.x1 + 0.12 + d.Lc; // submerged wall of the slurry machine
  d.xB = d.xW + (p.type === 'slurry' ? 0.45 + 0.085 * D : 0); d.tB = 0.05 + 0.006 * D;
  d.rb = (soft ? 0.255 : 0.29) * D; d.qb = (D / 7.1) ** 0.85; d.LD = 0.75 * d.qb;
  d.xS1 = d.xB + 0.75 + 0.14 * D; d.stroke = d.W * 1.45 + 0.05; d.Lj = d.stroke + 0.35; d.rJ = d.Ro - d.ts / 2; d.rc = min(0.08 + 0.0105 * D, (d.rJ * PI / d.nJ) * 0.84, (d.Rin - d.rJ) * 0.8);
  d.xS2 = d.xS1 + d.Lj + 0.45;
  if (p.type === 'dshield') { d.xT = d.xS1; d.tel = d.W * 1.15; d.xG0 = d.xT + d.tel + 0.7; d.xG1 = d.xG0 + 0.36 * D + 0.6; d.xS2 = d.xG1 + d.Lj + 0.25; }
  d.xR0 = d.xS2 + 0.12 + 0.45 * d.W; // front of the newest ring right after it is built
  d.xBr = d.xR0 + d.W + 0.15; d.br = 0.26 + 0.008 * D; d.xS3 = d.xBr + 3 * d.br + 0.12;
  d.rSc = min(0.06 * D, 0.78, (d.Rin - d.rb - 0.3 * d.qb) * 0.4);
  d.yBelt = 0.42 * d.Ri; d.wBelt = clamp(0.12 * D, 0.5, 1.4);
  d.Lg = 5 + 0.45 * D;
  if (p.type === 'gripper') { d.xS2 = d.xB + 0.35 * D + 1; d.xS3 = d.xB + 2.35 * D + 2; d.Ri = R - 0.12; d.yBelt = 0.36 * R; }
  d.xBack = d.xS3 + (d.lined ? 1.0 * d.W + 0.8 : 1);
  d.rd = D < 4.5 ? 0.197 : D < 8 ? 0.216 : 0.241; d.inch = D < 4.5 ? 15.5 : D < 8 ? 17 : 19;
  d.len = d.xBack + p.gantries * (d.Lg + 0.6);
  return d;
}

// ------------------------------------------------------------------ the cutterhead
// Where every disc cutter sits: radius from the spacing, angle where there is room
export function layoutTools(d) {
  const { R, soft, spokes: n, D } = d, out = { discs: [], scr: [], n };
  d.ws = (0.115 * R + 0.2) * clamp(sqrt(8 / n), 0.8, 1.25); d.rh = max(0.17 * R, (n * d.ws) / TAU * 1.02); d.Rr = 0.905 * R;
  const P = TAU / n;
  const solidFrac = (s) => { let a = 0; for (let k = 0; k < 90; k++) { const r = (k + 0.5) / 90 * R; let f = 1; if (r > d.rh && r < d.Rr) { const sp = asin(min(1, d.ws / 2 / r)), pl = d.ws / 2 + s < r ? max(0, P / 2 - asin((d.ws / 2 + s) / r)) : 0; f = min(1, (sp + pl) / (P / 2)); } a += f * 2 * (k + 0.5) / 8100; } return a; };
  if (soft) {
    let lo = 0.05, hi = R; for (let k = 0; k < 30; k++) { const m = (lo + hi) / 2; 1 - solidFrac(m) < d.opening ? (lo = m) : (hi = m); }
    d.slot = lo; d.open = 1 - solidFrac(lo); d.ra = (d.ws / 2 + d.slot) / sin(P / 2); d.plate = d.ra < 0.8 * d.Rr;
  } else { d.nB = clamp(n, 4, 16); d.r1 = 0.58 * R; const want = clamp(d.opening, 0.04, 0.3); d.slotA = clamp((want * TAU) / d.nB / (1 - 0.336), 0.06, (TAU / d.nB) * 0.5); d.open = (d.slotA * d.nB / TAU) * (1 - 0.336); }
  // disc cutters
  const hw = d.rd * 2 + 0.17, hr = 0.4, put = out.discs, share = soft ? d.discs : 1;
  const drop = (r) => (soft ? 0 : 1) * (r < 0.82 * R ? 0 : ((r - 0.82 * R) / (0.18 * R)) ** 2 * 0.2 * min(1, R / 3.5));
  const tilt = (r) => (r < 0.86 * R ? 0 : ((r - 0.86 * R) / (0.14 * R)) * 0.95);
  const cand = []; if (soft) for (let k = 0; k < n; k++) { cand.push([k * P, 0]); if (d.plate) cand.push([(k + 0.5) * P, 1]); } else for (let k = 0; k < d.nB * 4; k++) cand.push([(k + 0.5) * TAU / d.nB / 4, 0]);
  const load = cand.map(() => 0);
  const rs = []; for (let r = R - 0.004; r > R * 0.9; r -= d.spacing * 0.62) rs.push(r); for (let r = R * 0.9 - d.spacing * 0.4; r > (soft ? d.rh * 0.35 : 6.3 * d.spacing); r -= d.spacing) rs.push(r);
  if (!soft) for (let i = 0; i < 6; i++) put.push({ r: (i + 0.5) * d.spacing, a: i % 2 ? PI : 0, tilt: 0, x: 0.015, pl: 0, center: 1 });
  let asked = 0, miss = 0;
  rs.forEach((r, i) => {
    if (share < 1 && ((i + 0.5) * share) % 1 >= share) return; asked++;
    let best = -1, bs = 1e9;
    cand.forEach(([a, pl], k) => {
      if (soft && pl && r * sin(P / 2) - d.ws / 2 - d.slot < hw * 0.62) return; // plate too narrow here
      if (soft && r < d.rh * 0.6) return;
      const y = r * cos(a), z = r * sin(a);
      if (!soft && r < 6.3 * d.spacing + 0.27 && min(abs(a), abs(a - PI), abs(a - TAU)) * r < hw + 0.08) return;
      for (const q of put) { if (q.center) continue; const dy = y - q.r * cos(q.a), dz = z - q.r * sin(q.a), rad = abs(dy * cos(a) + dz * sin(a)), tan = abs(-dy * sin(a) + dz * cos(a)); if (rad < hr + 0.05 && tan < hw + 0.05) return; }
      if (!soft && r > d.r1 - 0.25) { const m = ((a % (TAU / d.nB)) + TAU / d.nB) % (TAU / d.nB), w = min(m, TAU / d.nB - m) * r - (d.slotA / 2) * r; if (w < hw / 2 + 0.03) return; }
      const s = load[k] * 1.0 + abs(((k * 0.618 + i * 0.382) % 1) - 0.5) * 1.2; if (s < bs) { bs = s; best = k; }
    });
    if (best < 0) { miss++; return; }
    load[best]++; put.push({ r, a: cand[best][0], tilt: tilt(r), x: 0.015 + drop(r), pl: cand[best][1] });
  });
  out.miss = miss; out.asked = asked;
  // scrapers along both edges of every spoke (soft ground) or bucket lips (rock)
  const ps = 0.27 * clamp((R / 3.55) ** 0.5, 0.66, 1.6); out.ps = ps;
  if (soft) { const dens = 1; for (let k = 0; k < n; k++) for (const s of [-1, 1]) for (let r = d.rh * 1.08; r < d.Rr * 0.985; r += ps / dens) out.scr.push({ r: r + (s > 0 ? ps / 2 : 0), a: k * P, s }); }
  return out;
}

function buildHead(d, T, add) {
  const { R, x0, x1, hT, soft, D } = d, discs = add('discs'), tools = add('tools'), ports = add('ports'), body = add('head'), P = TAU / d.spokes, S = clamp(round(60 + D * 5), 72, 128);
  const k = clamp(R / 3.55, 0.6, 1.8), xb = x1 + 0.1;
  const bolt = cyl(-0.022 * k, 0.01, 0.028 * k, 6, 0.004);
  if (soft) {
    const ws = d.ws, spoke = prism([[d.rh * 0.8, -ws / 2], [d.Rr + 0.03, -ws / 2], [d.Rr + 0.03, ws / 2], [d.rh * 0.8, ws / 2]], x0, x1, 0.03);
    // spoke seen from the side: a box girder with a weld seam plate on its flanks
    const rib = box(hT * 0.62, d.Rr - d.rh - 0.25, 0.02, 0.006);
    for (let i = 0; i < d.spokes; i++) { body.add('head', spoke, rotX(i * P)); for (const s of [-1, 1]) body.add('head', rib, mul(rotX(i * P), move(x0 + hT * 0.55, (d.Rr + d.rh) / 2, s * (ws / 2 + 0.008)))); }
    // face plates between the slots
    if (d.plate) {
      const o = d.ws / 2 + d.slot, pts = [], n = 14, H = P / 2, e = H - asin(o / (d.Rr + 0.03)); // wedge around the bisector (local y)
      const r0 = max(d.ra, d.rh * 0.95), a0 = max(0, H - asin(min(1, o / r0)));
      if (a0 > 0.01) for (let j = 0; j <= 4; j++) { const a = lerp(-a0, a0, j / 4); pts.push([r0 * cos(a), r0 * sin(a)]); } else pts.push([d.ra + 0.12, -0.03], [d.ra + 0.12, 0.03]);
      for (let j = 0; j <= n; j++) { const a = lerp(e, -e, j / n); pts.push([(d.Rr + 0.03) * cos(a), (d.Rr + 0.03) * sin(a)]); }
      const pl = prism(pts, x0 + 0.02, x0 + 0.02 + hT * 0.4, 0.025);
      for (let i = 0; i < d.spokes; i++) { const M = rotX((i + 0.5) * P); body.add('head', pl, M);
        const h = (d.Rr - r0) * 0.8; body.add('head', box(hT * 0.55, h, 0.05, 0.01), mul(M, move(x0 + hT * 0.68, d.Rr - h / 2, 0)));
        for (const a of [-e * 0.82, e * 0.82, -e * 0.4, e * 0.4]) ports.add('steel', bolt, mul(M, rotX(a), move(x0 + 0.02, d.Rr * 0.965, 0))); }
    }
    const web = 0.6 * R; body.add('head', tube(x0 + hT * 0.45, x1, web - 0.05 * k, web + 0.05 * k, S, 0.01)); // inner stiffening ring behind the face
    body.add('head', lathe([[x0, d.Rr], [x0, 0.955 * R], [x0 + 0.1 * k, R - 0.035], [xb, R - 0.035], [xb, d.Rr]], S));
    // hub with its bolted boss and the centre cutter
    body.add('head', lathe([[x0 - 0.0, 0], [x0, d.rh - 0.03], [x0 + 0.03, d.rh], [x1, d.rh], [x1, 0]], S, false));
    const rb = d.rh * 0.62; body.add('dark', lathe([[x0 - 0.045, 0], [x0 - 0.045, rb - 0.02], [x0 - 0.02, rb], [x0 + 0.01, rb], [x0 + 0.01, 0]], 48, false));
    body.add('tool', tube(x0 - 0.058, x0 - 0.02, rb * 0.72, rb * 0.86, 48, 0.008));
    for (let i = 0; i < 16; i++) ports.add('steel', bolt, ringM(x0 - 0.045, rb * 0.93, (i / 16) * TAU));
    const cc = d.rh * 0.5; // fishtail: a stepped blade with carbide edges
    for (const s of [0, PI]) { tools.add('dark', prism([[0, -cc * 0.18], [cc, -cc * 0.12], [cc, cc * 0.12], [0, cc * 0.18]], x0 - 0.13, x0 - 0.02, 0.02), rotX(s + 0.4)); for (let j = 0; j < 4; j++) tools.add('carbide', box(0.09, cc * 0.2, cc * 0.1, 0.012), mul(rotX(s + 0.4), move(x0 - 0.15 - (3 - j) * 0.012, cc * (0.14 + j * 0.24), cc * 0.11))); }
  } else {
    const nb = d.nB, pA = TAU / nb, prof = [[x0, d.r1], [x0, 0.82 * R], [x0 + 0.045 * k, 0.9 * R], [x0 + 0.13 * k, 0.965 * R], [x0 + 0.22 * k, R - 0.035], [xb + 0.05, R - 0.035], [xb + 0.05, d.r1]];
    const petal = lathe(prof, max(6, round(S / nb)), true, d.slotA / 2, pA - d.slotA / 2);
    body.add('head', lathe([[x0, 0], [x0, d.r1 + 0.01], [x1, d.r1 + 0.01], [x1, 0]], S, false));
    for (let i = 0; i < nb; i++) { body.add('head', petal, rotX(i * pA)); // bucket: sloping chute behind each slot, lips on both sides
      const wO = d.slotA * R * 0.98, wI = d.slotA * d.r1; body.add('dark', prism([[d.r1, -wI / 2], [R * 0.97, -wO / 2], [R * 0.97, wO / 2], [d.r1, wI / 2]], x1 - 0.03, x1 + 0.04), rotX(i * pA));
      for (const s of [-1, 1]) { const M = rotX(i * pA + s * d.slotA / 2), cnt = max(3, round((R - d.r1) / (0.26 * k))); for (let j = 0; j < cnt; j++) { const r = lerp(d.r1 + 0.12 * k, R * 0.95, j / (cnt - 1)), dx = r < 0.82 * R ? 0 : ((r - 0.82 * R) / (0.18 * R)) ** 2 * 0.2 * k; tools.add('tool', box(0.17, 0.2 * k, 0.05, 0.012), mul(M, move(x0 + 0.03 + dx, r, s * 0.0))); tools.add('carbide', box(0.05, 0.17 * k, 0.022, 0.006), mul(M, move(x0 - 0.06 + dx, r, -s * 0.022))); } } }
    for (let i = 0; i < nb * 2; i++) for (const r of [0.33, 0.52]) ports.add('steel', bolt, ringM(x0, r * R, (i + 0.25) * pA / 2));
    body.add('head', tube(x1 - 0.02, x1 + 0.12, d.r1 * 0.5, d.r1 * 0.6, S, 0.01));
  }
  // scrapers: profile in (x, away from the spoke), extruded along the radius
  const toR = new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 1, 0), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 0, -1)), toL = new THREE.Matrix4().makeBasis(new THREE.Vector3(0, -1, 0), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 0, 1));
  const ks = clamp((R / 3.55) ** 0.6, 0.6, 1.5), w = T.ps * 0.62, base = prism([[0.11, 0.1], [-0.02, 0.1], [-0.075, 0.0], [-0.075, -0.045], [0.11, -0.045]].map(([x, t]) => [x, t]), -w / 2, w / 2, 0.008), tip = prism([[-0.03, -0.012], [-0.125, -0.012], [-0.135, -0.055], [-0.03, -0.062]], -w * 0.46, w * 0.46, 0.004);
  for (const q of T.scr) { const M = mul(rotX(q.a), move(x0, q.r, (q.s * d.ws) / 2)); const F = mul(q.s > 0 ? toL : toR, M4().makeScale(ks, ks, 1)); tools.add('tool', base, mul(M, F)); tools.add('carbide', tip, mul(M, F)); }
  // gauge tools and wear plates on the rim
  const ng = soft ? d.spokes * 2 : d.nB * 2, gg = box(0.16, 0.13 * k, 0.17 * k, 0.02), gt = box(0.06, 0.1 * k, 0.15 * k, 0.012);
  if (soft) for (let i = 0; i < ng; i++) { const a = (i + (i % 2 ? 0.28 : -0.28)) * TAU / ng; tools.add('tool', gg, mul(rotX(a), move(x0 + 0.02, R * 0.955, 0), M4().makeRotationZ(-0.5))); tools.add('carbide', gt, mul(rotX(a), move(x0 + 0.02, R * 0.955, 0), M4().makeRotationZ(-0.5), move(-0.09, 0.012, 0))); }
  const nw = round(TAU * R / 0.42), wp = arc(0, 0.12, R - 0.04, R - 0.012, -0.33 / nw * TAU, 0.33 / nw * TAU, 3, 0.008);
  for (let i = 0; i < nw; i++) for (const x of [x0 + 0.24 * k, xb - 0.14]) if (x < xb - 0.13) { const a = (i / nw) * TAU; if (!soft) { const m = ((a + d.slotA) % (TAU / d.nB)); if (m < 2 * d.slotA) continue; } ports.add('steel', wp, mul(move(x), rotX(a))); }
  // disc cutters: ring, hub, shaft with its retaining blocks, and the housing
  const rd = d.rd, ringG = lathe([[-0.04, rd * 0.7], [-0.036, rd * 0.86], [-0.011, rd - 0.004], [-0.006, rd], [0.006, rd], [0.011, rd - 0.004], [0.036, rd * 0.86], [0.04, rd * 0.7]], 30), hub = lathe([[-0.09, 0], [-0.09, rd * 0.5], [-0.07, rd * 0.62], [-0.04, rd * 0.72], [0.04, rd * 0.72], [0.07, rd * 0.62], [0.09, rd * 0.5], [0.09, 0]], 24, false), shaft = cyl(-0.165, 0.165, rd * 0.27, 16, 0.01), blk = box(0.045, rd * 0.85, rd * 0.72, 0.012);
  const hl = rd * 2 + 0.12, bA = box(0.09, 0.05, hl + 0.06, 0.012), bB = box(0.09, 0.36, 0.05, 0.012), floor = box(0.02, 0.33, hl, 0.004);
  if (!soft) { const L = 12.4 * d.spacing, F = move(x0 - 0.005, 0, 0); body.add('black', box(0.02, L, hl, 0.004), F); for (const s of [-1, 1]) { body.add('dark', box(0.09, L + 0.1, 0.05, 0.012), move(x0, 0, s * (hl / 2 + 0.01))); body.add('dark', box(0.09, 0.05, hl + 0.06, 0.012), move(x0, s * (L / 2 + 0.02), 0)); } discs.add('steel', cyl(-L / 2 + 0.02, L / 2 - 0.02, rd * 0.4, 18, 0.01), mul(move(0.015 + rd, 0, 0), X2Y)); }
  for (const c of T.discs) {
    if (c.center) { const A = mul(rotX(c.a), move(c.x + rd, c.r, 0), X2Y); discs.add('steel', ringG, A); discs.add('dark', tube(-0.042, 0.042, rd * 0.35, rd * 0.72, 24, 0.01), A); continue; }
    const M = mul(rotX(c.a), move(c.x, c.r, 0), M4().makeRotationZ(-c.tilt), move(rd, 0, 0)), A = mul(M, X2Y);
    discs.add('steel', ringG, A); discs.add('dark', hub, A); discs.add('steel', shaft, A); for (const s of [-1, 1]) discs.add('dark', blk, mul(A, move(s * 0.135)));
    const F = mul(rotX(c.a), move(c.x, c.r, 0), M4().makeRotationZ(-c.tilt), move(0.155, 0, 0)); body.add('black', floor, mul(F, move(-0.005))); for (const s of [-1, 1]) { body.add('dark', bA, mul(F, move(0, s * 0.18, 0))); body.add('dark', bB, mul(F, move(0, 0, s * (hl / 2 + 0.01)))); }
  }
  // foam and water ports: black collar with a brass nozzle
  const np = clamp(round(R * 1.6) + 2, 4, 14), collar = lathe([[-0.05, 0.03], [-0.05, 0.075], [-0.02, 0.1], [0.01, 0.1], [0.01, 0.03]], 20), noz = tube(-0.055, 0, 0.014, 0.034, 14); d.nPort = np;
  for (let i = 0, got = 0; i < 200 && got < np; i++) { const f = (got + 0.5) / np, r = lerp(d.rh * 1.25, 0.86 * R, sqrt(f)), a0 = soft ? (i % d.spokes) * P + (d.plate && r > d.ra + 0.5 ? P / 2 : 0) : (i * 0.382 % 1) * TAU, a = a0;
    if (!soft && r > d.r1 - 0.1 && (((a + d.slotA) % (TAU / d.nB)) < 2 * d.slotA)) continue; if (T.discs.some((q) => Math.hypot(r * cos(a) - q.r * cos(q.a), r * sin(a) - q.r * sin(q.a)) < hl / 2 + 0.16)) continue; got++; const M = ringM(x0 + (soft && a0 % P > 0.01 ? 0.02 : 0), r, a); ports.add('black', collar, M); ports.add('tool', noz, M); }
  // arms that carry the head on the drive ring, and the rotating mixing bars behind it
  const nA = clamp(d.spokes, 4, 8), rA = 0.055 * D * (soft ? 1 : 1.15) * 0.62, xe = d.xB - 0.02;
  if (soft) for (let i = 0; i < nA; i++) { const a = round(i * d.spokes / nA) * P, r = d.rb - 0.12 * d.qb; body.bar('head', [x1 - 0.06, r * 1.12 * cos(a), r * 1.12 * sin(a)], [xe, r * cos(a), r * sin(a)], rA, 20); }
  else body.add('head', lathe([[x1 - 0.02, d.rb * 0.86], [x1 - 0.02, d.rb * 1.08], [xe, d.rb], [xe, d.rb * 0.86]], S));
}

// ------------------------------------------------------------------ one segment: a curved block with bolt pockets, a gasket frame and slanted joints
export function segGeo(d, f0, f1, b0, b1, key) {
  const { Ro, Ri, W } = d, g = 0.006, P = [], N = [], I = [], span = (f1 - f0) * Ri, nu = key ? 6 : max(10, round(span / 0.32)) + 4;
  const ang = (u, v) => lerp(lerp(f0, b0, v) + g / Ri, lerp(f1, b1, v) - g / Ri, u), X = (v) => lerp(0.004, W - 0.004, v);
  const pt = (u, v, r) => { const a = ang(u, v); return [X(v), r * cos(a), r * sin(a)]; }, nr = (u, v, s) => { const a = ang(u, v); return [0, s * cos(a), s * sin(a)]; };
  const quad = (a, b, c, e, n) => { const k = P.length / 3, nn = Array.isArray(n[0]) ? n : [n, n, n, n]; [a, b, c, e].forEach((q, j) => { P.push(...q); N.push(...nn[j]); }); const u = b.map((q, i) => q - a[i]), v = c.map((q, i) => q - a[i]), m = nn[0], cr = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; cr[0] * m[0] + cr[1] * m[1] + cr[2] * m[2] > 0 ? I.push(k, k + 1, k + 2, k, k + 2, k + 3) : I.push(k, k + 2, k + 1, k, k + 3, k + 2); };
  const pw = min(0.17, span * 0.12), ph = 0.13, pd = min(0.13, d.ts * 0.42), pk = []; // pockets as [u0,u1,v0,v1]
  const U = (m) => m / span, V = (m) => m / W;
  if (!key) { for (const c of [0.27, 0.73]) for (const s of [0, 1]) { const u = s ? 1 - U(0.14) - U(pw) : U(0.14); pk.push([u, u + U(pw), c - V(ph) / 2, c + V(ph) / 2]); } for (const c of [0.27, 0.73]) pk.push([c - U(0.07), c + U(0.07), 1 - V(0.12) - V(0.17), 1 - V(0.12)]); }
  const us = [...new Set([...Array.from({ length: nu + 1 }, (_, i) => i / nu), ...pk.flatMap((q) => [q[0], q[1]])].map((v) => +v.toFixed(5)))].sort((a, b) => a - b), vs = [...new Set([0, 1, ...pk.flatMap((q) => [q[2], q[3]])].map((v) => +v.toFixed(5)))].sort((a, b) => a - b);
  const inP = (u, v) => pk.some((q) => u > q[0] && u < q[1] && v > q[2] && v < q[3]);
  const dep = us.slice(0, -1).map((u, i) => vs.slice(0, -1).map((v, j) => (inP((u + us[i + 1]) / 2, (v + vs[j + 1]) / 2) ? pd : 0)));
  for (let i = 0; i < us.length - 1; i++) {
    const u = us[i], w = us[i + 1]; quad(pt(u, 0, Ro), pt(w, 0, Ro), pt(w, 1, Ro), pt(u, 1, Ro), [nr(u, 0, 1), nr(w, 0, 1), nr(w, 1, 1), nr(u, 1, 1)]);
    quad(pt(u, 0, Ri), pt(w, 0, Ri), pt(w, 0, Ro), pt(u, 0, Ro), [-1, 0, 0]); quad(pt(u, 1, Ri), pt(w, 1, Ri), pt(w, 1, Ro), pt(u, 1, Ro), [1, 0, 0]);
    for (let j = 0; j < vs.length - 1; j++) { const v = vs[j], z = vs[j + 1], q = dep[i][j], r = Ri + q; quad(pt(u, v, r), pt(w, v, r), pt(w, z, r), pt(u, z, r), [nr(u, v, -1), nr(w, v, -1), nr(w, z, -1), nr(u, z, -1)]);
      if (q) { const a = ang(u, v), t = [0, -sin(a), cos(a)], o = t.map((e) => -e); if (!i || !dep[i - 1][j]) quad(pt(u, v, Ri), pt(u, z, Ri), pt(u, z, r), pt(u, v, r), t); if (!dep[i + 1]?.[j]) quad(pt(w, v, Ri), pt(w, z, Ri), pt(w, z, r), pt(w, v, r), o); if (!dep[i][j - 1]) quad(pt(u, v, Ri), pt(w, v, Ri), pt(w, v, r), pt(u, v, r), [1, 0, 0]); if (!dep[i][j + 1]) quad(pt(u, z, Ri), pt(w, z, Ri), pt(w, z, r), pt(u, z, r), [-1, 0, 0]); } }
  }
  for (const [u, s] of [[0, -1], [1, 1]]) { const a = ang(u, 0.5); quad(pt(u, 0, Ri), pt(u, 1, Ri), pt(u, 1, Ro), pt(u, 0, Ro), [0, -sin(a) * s, cos(a) * s]); }
  // gasket: four strips a little proud of the joint faces
  const gk = { P: [], N: [], I: [] }, sP = P.length, rg = Ro - d.ts * 0.24, hg = 0.016; const cs = solid(P, N, I); P.length = N.length = I.length = 0;
  const strip = (fn) => { for (let i = 0; i < 8; i++) { const A = fn(i / 8), B = fn((i + 1) / 8); const a = [A(0, 0), A(1, 0), A(1, 1), A(0, 1)], b = [B(0, 0), B(1, 0), B(1, 1), B(0, 1)], c = a.concat(b).reduce((q, v) => q.map((e, k) => e + v[k] / 8), [0, 0, 0]); for (let k = 0; k < 4; k++) { const l = (k + 1) % 4, m = [a[k], a[l], b[l], b[k]], o = m.reduce((q, v) => q.map((e, j) => e + v[j] / 4), [0, 0, 0]).map((e, j) => e - c[j]), L = Math.hypot(...o); quad(...m, o.map((e) => e / L)); } } };
  for (const s of [0, 1]) { strip((t) => (h, o) => { const q = pt(t, s, rg + (h - 0.5) * 2 * hg); q[0] += (s ? 1 : -1) * (o ? 0.004 : -0.02); return q; }); strip((t) => (h, o) => { const a = ang(s, t) + (s ? 1 : -1) * (o ? 0.004 : -0.02) / Ro, r = rg + (h - 0.5) * 2 * hg; return [X(t), r * cos(a), r * sin(a)]; }); }
  const gs = solid(P, N, I);
  // bolts and the grouting / lifting socket
  const bolts = []; for (const q of pk.slice(0, 4)) { const u = (q[0] + q[1]) / 2, v = (q[2] + q[3]) / 2, s = u < 0.5 ? -1 : 1; bolts.push(mul(rotX(ang(u, v)), move(X(v), Ri + pd * 0.55, 0), M4().makeRotationX(s * -0.45), X2Z, move(-0.05))); }
  const am = ang(0.5, 0.5); return { cs, gs, bolts, sock: ringM(X(0.5), Ri, am), mid: am };
}
export function ringPlan(d) {
  const n = d.N - 1, k = 0.42, w = TAU / (n + k), kw = (k * w) / 2, s = min(0.16 * d.W / d.Ro, kw * 0.4), out = [];
  for (let i = 0; i < n; i++) { const a = kw + i * w, b = a + w; out.push([a + (i ? 0 : s), b - (i === n - 1 ? s : 0), a - (i ? 0 : s), b + (i === n - 1 ? s : 0), false]); }
  out.push([-kw - s, kw + s, -kw + s, kw - s, true]);
  const mids = out.map((q) => (q[0] + q[1]) / 2); // build order: from the invert upwards, sides in turn, key last
  const order = mids.map((a, i) => [abs(a - PI) - (i % 2 ? 1e-3 : 0), i]).slice(0, n).sort((a, b) => a[0] - b[0]).map((q) => q[1]); order.push(n);
  return { segs: out, order, rot: w / 4, mids };
}

// ------------------------------------------------------------------ people, for scale (1.75 m)
export function person(part, M, to) {
  const J = (m, g, x, y, z, r) => part.add(m, g, mul(M, move(x, y, z), r || M4()), to), up = X2Y;
  for (const s of [-1, 1]) { J('support', lathe([[0, 0], [0, 0.07], [0.42, 0.085], [0.84, 0.1], [0.84, 0]], 12, false), 0, 0.06, s * 0.095, up); J('black', box(0.27, 0.09, 0.1, 0.03), -0.05, 0.045, s * 0.095); J('vest', lathe([[0, 0], [0, 0.045], [0.6, 0.06], [0.6, 0]], 10, false), 0, 0.82, s * 0.24, mul(M4().makeRotationX(s * -0.06), up)); J('skin', cyl(-0.05, 0.05, 0.045, 10, 0.02), 0, 0.79, s * 0.245, up); }
  J('vest', lathe([[0, 0], [0, 0.14], [0.2, 0.155], [0.5, 0.18], [0.6, 0.13], [0.64, 0.06], [0.64, 0]], 16, false), 0, 0.86, 0, up); J('carbide', tube(0, 0.05, 0.1, 0.176, 16), 0, 1.12, 0, up); J('skin', lathe([[0, 0], [0, 0.05], [0.06, 0.085], [0.16, 0.095], [0.24, 0.06], [0.24, 0]], 14, false), 0, 1.47, 0, up); J('cabin', lathe([[0, 0], [0, 0.135], [0.02, 0.118], [0.09, 0.1], [0.14, 0.045], [0.14, 0]], 16, false), 0, 1.62, 0, up);
}

// ------------------------------------------------------------------ the whole machine
// The same build in one go (buildTBM) or in slices of a few milliseconds that leave the page free to scroll (buildTBMAsync).
export function buildTBM(q = {}, pool) { const g = steps(q, pool); let r; while (!(r = g.next()).done); return r.value; }
const breathe = () => new Promise((r) => { const c = new MessageChannel(); c.port1.onmessage = () => { c.port1.close(); r(); }; c.port2.postMessage(0); });
export async function sliced(g, ms = 7) { let t = performance.now(), r; while (!(r = g.next()).done) if (performance.now() - t > ms) { const b = performance.now(); await breathe(); t = performance.now(); ms = Math.max(ms, (t - b) * 0.6); } return r.value; } // where the pauses themselves are long (no graphics card), the slices grow with them
// The lining alone, for the launch shaft
export function* liningOnly(q) {
  const d = dims(q), parts = {}, mv = {}, add = (id) => (parts[id] = new Part(id)); yield* buildRings(d, add, mv, parts); yield* parts.lining.finishing(); mv.linE.position.x = d.xR0 + d.W; mv.linO.position.x = d.xR0 + 2 * d.W; return { d, lining: parts.lining };
}
export const buildTBMAsync = (q = {}, pool) => sliced(steps(q, pool));
export function* steps(q, pool) {
  const d = dims(q), T = layoutTools(d), parts = {}, order = [], root = new THREE.Group(); root.name = 'TBM';
  const { D, R, Rs, Rin, Ro, Ri, W, type, soft } = d, S = D > 11 ? 128 : 96, k = clamp(D / 7.1, 0.5, 2), qb = d.qb;
  const add = (id, row = 0) => { const p = (parts[id] = new Part(id, row, pool)); order.push(id); return p; };
  const mv = {}; // moving groups
  const bolts = (p, mat, x, r, n, s = 0.03 * k, to) => { const b = cyl(-0.02 * k, 0.012, s, 6, 0.004); for (let i = 0; i < n; i++) p.ring(mat, b, x, r, ((i + 0.5) / n) * TAU, to); };
  yield; buildHead(d, T, add); yield;
  if (q.only === 'head') { for (const id of order) root.add(parts[id].finish().g); const Mh = { root, parts, order, d, tools: T, setHead: (a) => { for (const id of order) parts[id].g.rotation.x = a; }, dispose: () => { root.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); if (o.isInstancedMesh) o.dispose(); } }); if (!pool) for (const id of order) for (const m of Object.values(parts[id].mats)) m.dispose(); } }; root.userData.model = Mh; return root; }
  // -------- chamber: bars that rotate with the head, bars that stand on the bulkhead
  const xDrv = d.xB + d.tB;
  if (soft) {
    const p = add('chamber'), rot = p.sub('rot'), bar = cyl(0, d.Lc * 0.62, 0.055 * k, 16, 0.02), foot = tube(-0.02, 0.05, 0.05 * k, 0.1 * k, 16, 0.01); mv.chamberRot = rot;
    const nb = clamp(d.spokes >> 1, 3, 5); for (let i = 0; i < nb; i++) for (const [f, o] of [[0.62, 0], [0.84, 0.5]]) { const a = round((i + o) * d.spokes / nb) * TAU / d.spokes; p.ring('support', bar, d.x1 - 0.02, f * R, a, rot); p.ring('steel', foot, d.x1 + 0.02, f * R, a, rot); }
    const st = cyl(0, d.Lc * 0.55, 0.055 * k, 16, 0.02); for (let i = 0; i < 5; i++) { const a = PI + (i - 2) * 0.62 + 0.3; p.ring('support', st, d.xW - d.Lc * 0.55, 0.73 * R, a); p.ring('steel', foot, d.xW - 0.06, 0.73 * R, a); }
  }
  const flange = (p, x, r = Rin, w = 0.09 * k, t = 0.16 * k, mat = 'frame') => { p.add(mat, tube(x - w, x + w * 0, r - t, r + 0.01, S, 0.01)); bolts(p, 'steel', x - w, r - t * 0.45, round(TAU * r / 0.34)); };
  yield;
  // -------- front shield
  {
    const p = add('frontshield', 1), x0 = d.x1 + 0.13, x1 = d.xS1;
    p.add('shield', lathe([[x0 + 0.12 * k, Rin], [x0, Rs - 0.03], [x0 + 0.03, Rs], [x1, Rs], [x1, Rin]], S));
    p.add('head', lathe([[x0 - 0.004, Rs - 0.032], [x0 + 0.028, Rs + 0.006], [x0 + 0.16 * k, Rs + 0.006], [x0 + 0.16 * k, Rs - 0.03]], S)); // hard-faced cutting edge
    flange(p, x1); for (const f of [0.35, 0.7]) p.add('frame', tube(lerp(xDrv, x1, f), lerp(xDrv, x1, f) + 0.03 * k, Rin - 0.17 * k, Rin + 0.01, S));
    for (let i = 0; i < 24; i++) p.ring('frame', box((x1 - xDrv) * 0.94, 0.15 * k, 0.028 * k, 0.005), (xDrv + x1) / 2 - 0.05, Rin - 0.07 * k, (i + 0.5) / 24 * TAU);
    skin(p, x0 + 0.2 * k, x1, Rs, 6, 0, true);
    if (type === 'dshield') { const xe = d.xT + d.tel + 0.5; p.add('shield', tube(x1 - 0.02, xe, Rs - d.t * 0.62, Rs, S, 0.01)); }
  }
  // welded plates, bolted joints and lubrication ports on the outside of a shield
  function skin(p, xa, xb, r, np, rot, ports) {
    const sm = arc(xa, xb, r - 0.01, r + 0.0018, -0.006 / r, 0.006 / r, 1), nb = round((TAU * r) / (0.42 * k)), hole = lathe([[-0.004, 0], [-0.004, 0.026 * k], [0.004, 0.026 * k], [0.004, 0]], 8, false), cap = lathe([[-0.012, 0], [-0.012, 0.05 * k], [0, 0.066 * k], [0.01, 0.066 * k], [0.01, 0]], 18, false), out = M4().makeRotationZ(-PI / 2);
    for (let i = 0; i < np; i++) p.add('dark', sm, rotX(((i + 0.5) / np) * TAU + rot));
    for (const x of [xa + 0.1 * k, xb - 0.1 * k]) for (let i = 0; i < nb; i++) p.add('dark', hole, mul(ringM(x, r, (i / nb) * TAU), out));
    p.add('dark', tube(xb - 0.012, xb, r - 0.01, r + 0.002, S)); if (ports) for (let i = 0; i < np; i++) p.add('steel', cap, mul(ringM(lerp(xa, xb, 0.55), r, (i / np) * TAU + rot), out));
  }
  if (type === 'gripper') delete parts.frontshield, order.splice(order.indexOf('frontshield'), 1);
  yield;
  // -------- submerged wall, crusher, slurry pipes
  if (type === 'slurry') {
    const p = add('subwall'), yb = -0.52 * R, pts = []; // plate with its opening at the invert
    for (let i = 0; i <= 60; i++) { const a = lerp(-1, 1, i / 60) * (PI - acosc(-yb / (Rin + 0.01))); pts.push([(Rin + 0.01) * cos(a), (Rin + 0.01) * sin(a)]); }
    const inner = d.rb + 0.16 * qb; p.add('frame', holed(pts, inner, d.xW, d.xW + 0.05 * k)); p.add('steel', tube(d.xW - 0.03, d.xW + 0.09, inner - 0.02, inner + 0.07 * k, 72, 0.01));
    for (let i = 0; i < 10; i++) { const a = (i - 4.5) * 0.46; p.ring('frame', box(0.12 * k, Rin - inner - 0.1, 0.03 * k, 0.005), d.xW + 0.1 * k, (Rin + inner) / 2, a); }
    const lip = 2 * sqrt(Rin * Rin - yb * yb) * 0.98; p.add('steel', box(0.12 * k, 0.1 * k, lip, 0.02), move(d.xW + 0.03, yb + 0.03, 0));
    const c = add('crusher', -1), xc = (d.xW + d.xB) / 2 + 0.05, yc = -0.72 * R; mv.jaw = [c.sub('jaw1'), c.sub('jaw2')]; // jaw crusher between the walls
    const jw = 0.17 * R; mv.jaw.forEach((g, i) => { const s = i ? 1 : -1; g.position.set(xc, yc + 0.17 * R, s * jw * 1.1); c.add('thrust', prism([[0.05 * R, -0.03 * R * s], [0.05 * R, 0.05 * R * s], [-0.16 * R, 0.035 * R * s], [-0.2 * R, -0.03 * R * s]], -0.13 * k, 0.13 * k, 0.02), null, g); for (let j = 0; j < 4; j++) c.add('carbide', box(0.22 * k, 0.03 * R, 0.022 * R, 0.006), move(0, 0.03 * R - j * 0.05 * R, -s * 0.036 * R), g); });
    for (const s of [-1, 1]) { c.bar('thrust', [xc, yc + 0.02 * R, s * 0.52 * R], [xc, yc + 0.03 * R, s * 0.3 * R], 0.055 * k); c.bar('chrome', [xc, yc + 0.03 * R, s * 0.32 * R], [xc, yc + 0.03 * R, s * 0.215 * R], 0.03 * k); c.add('dark', box(0.2 * k, 0.12 * k, 0.12 * k), move(xc, yc + 0.02 * R, s * 0.53 * R)); }
    const gw = 0.34 * R; for (let i = -4; i <= 4; i++) c.add('steel', box(0.03 * k, 0.17 * R, 0.022 * k, 0.005), move(d.xB - 0.05 * k, yc - 0.06 * R, i * gw / 8)); for (const s of [-1, 1]) c.add('steel', box(0.05 * k, 0.02 * R, gw * 1.1, 0.006), move(d.xB - 0.05 * k, yc - 0.06 * R + s * 0.085 * R, 0)); // intake screen
    const pi = add('pipes', -1), rf = clamp(0.028 * D, 0.1, 0.25), xe = d.xBack + d.gantries * (d.Lg + 0.6); d.rPipe = rf; // feed in blue, return in brown
    const feed = (z, y0) => pi.add('drive', pipe([[d.xW - 0.1, y0, z], [d.xB + 0.4, y0, z], [d.xB + 1.4 * k + 0.4, y0 * 0.8, z * 1.05], [d.xS2, -0.12 * R, -0.42 * R], [d.xS3, -0.1 * R, -0.5 * Ri], [d.xBack, -0.08 * R, -0.52 * Ri]].map((v) => v), rf, 16, 60)); feed(-0.3 * R, 0.68 * R);
    pi.add('drive', cyl(d.xBack, xe, rf, 16), move(0, -0.08 * R, -0.52 * Ri));
    pi.add('muckmove', pipe([[d.xB - 0.02, -0.8 * R, 0], [d.xB + 0.5, -0.8 * R, 0], [d.xB + 1.5 * k + 0.6, -0.62 * R, 0.1 * R], [d.xS2, -0.36 * R, 0.4 * R], [d.xS3, -0.2 * R, 0.52 * Ri], [d.xBack, -0.12 * R, 0.52 * Ri]], rf * 1.12, 16, 60)); pi.add('muckmove', cyl(d.xBack, xe, rf * 1.12, 16), move(0, -0.12 * R, 0.52 * Ri));
    const fl = tube(-0.035, 0.035, rf, rf * 1.4, 20, 0.008); for (let x = d.xBack + 0.4; x < xe; x += 2.6) { pi.add('steel', fl, move(x, -0.08 * R, -0.52 * Ri)); pi.add('steel', fl, move(x, -0.12 * R, 0.52 * Ri)); }
    const pu = d.xBack + 1.1; pi.add('drive', lathe([[0, 0], [0, rf * 2.2], [0.05, rf * 2.5], [rf * 2, rf * 2.5], [rf * 2 + 0.05, rf * 2], [rf * 2 + 0.05, 0]], 28, false), move(pu, -0.12 * R - rf * 0.4, 0.52 * Ri)); pi.add('drive', cyl(0, 1.1 * k, rf * 1.4, 20, 0.02), move(pu + rf * 2 + 0.1, -0.12 * R - rf * 1.9, 0.52 * Ri));
  }
  yield;
  // -------- bulkhead, sensors, man lock
  const inB = d.rb + 0.16 * qb, ySc = -(Rin - d.rSc * 1.12 - 0.05 * k);
  if (soft) {
    const p = add('bulkhead'), pts = Array.from({ length: S }, (_, i) => [(Rin + 0.01) * cos((i / S) * TAU), (Rin + 0.01) * sin((i / S) * TAU)]);
    p.add('frame', holed(pts, inB, d.xB, xDrv)); p.add('steel', tube(d.xB - 0.03, xDrv + 0.05, inB - 0.02, inB + 0.08 * k, 80, 0.012));
    bolts(p, 'steel', d.xB - 0.03, inB + 0.045 * k, round(TAU * inB / 0.3));
    for (let i = 0; i < 16; i++) { const a = (i + 0.5) / 16 * TAU; if (type === 'epb' && abs(a - PI) < 0.42) continue; p.ring('frame', box(0.2 * k, Rin - inB - 0.1, 0.03 * k, 0.006), xDrv + 0.1 * k, (Rin + inB) / 2, a); }
    const cell = lathe([[-0.05, 0], [-0.05, 0.075], [-0.03, 0.1], [0.03, 0.1], [0.03, 0]], 24, false), nC = clamp(round(4 + D * 0.4), 5, 11); d.nCell = nC;
    for (let i = 0; i < nC; i++) { const a = [0.35, 0.95, 1.55, 2.2, 2.75][i % 5] * (i % 2 ? -1 : 1) + (i > 4 ? 0.28 * (i % 2 ? 1 : -1) : 0), x = type === 'slurry' ? d.xW : d.xB; p.ring('red', cell, x, 0.79 * R, a); p.ring('carbide', cyl(-0.058, 0, 0.05, 20, 0.006), x, 0.79 * R, a); p.ring('hose', cyl(0, 0.35, 0.018, 8), xDrv, 0.79 * R, a); }
    const l = add('lock'), rl = min(0.42 + 0.02 * D, (Rin - inB) * 0.47), aL = 0.62, yl = (Rin + inB) / 2, Ll = 0.32 * D < 1.6 ? 1.6 : min(0.32 * D, 3.2), M = ringM(0, yl, aL), xl = xDrv; // pressure vessel, two doors
    l.add('cabin', lathe([[xl - 0.1, rl * 0.6], [xl - 0.1, rl], [xl + Ll, rl], [xl + Ll + rl * 0.22, rl * 0.7], [xl + Ll + rl * 0.22, rl * 0.6], [xl + Ll - 0.03, rl * 0.93], [xl - 0.05, rl * 0.93]], 40), M); for (const x of [0.02, Ll * 0.52, Ll]) l.add('support', tube(xl + x, xl + x + 0.05, rl - 0.01, rl + 0.05, 40, 0.01), M);
    for (const [x, o] of [[xl - 0.07, 0], [xl + Ll * 0.52, 0.0]]) { l.add('support', lathe([[x, 0], [x, rl * 0.62], [x + 0.05, rl * 0.62], [x + 0.05, 0]], 32, false), mul(M, move(0, o, 0))); }
    const xo = xl + Ll + rl * 0.22; l.add('support', lathe([[0, 0], [0, rl * 0.6], [0.05, rl * 0.6], [0.05, 0]], 32, false), mul(M, move(xo + 0.02, 0, 0))); l.add('red', tube(0.1, 0.13, rl * 0.2, rl * 0.26, 24, 0.005), mul(M, move(xo, 0, 0))); for (let i = 0; i < 3; i++) l.add('red', box(0.02, rl * 0.44, 0.03, 0.004), mul(M, move(xo + 0.115, 0, 0), rotX(i * PI / 3)));
    l.add('glass', cyl(0, 0.03, rl * 0.12, 16), mul(M, move(xo + 0.055, rl * 0.36, 0)));
  } else {
    const p = add('muckring', 0), rm = d.rb * 0.62, x = d.x1 + 0.1; // ring and chute that catch the muck in the centre
    p.add('muckmove', lathe([[x, rm * 0.92], [x, rm], [d.xB + 0.1, rm * 0.95], [d.xB + 0.1, rm * 0.87]], 56)); p.add('steel', tube(x - 0.02, x + 0.08, rm * 0.9, rm * 1.08, 56, 0.01));
    p.add('muckmove', prism([[-0.05 * R, -0.13 * R], [-0.09 * R, -0.13 * R], [-0.2 * R, -0.06 * R], [-0.2 * R, 0.06 * R], [-0.09 * R, 0.13 * R], [-0.05 * R, 0.13 * R], [-0.17 * R, 0.05 * R], [-0.17 * R, -0.05 * R]], x + 0.1, d.xB + 0.3 * k));
    const h = parts.frontshield ? add('bulkhead') : add('support1'); // support that carries the bearing
    if (type === 'dshield') { const pts = Array.from({ length: S }, (_, i) => [(Rin + 0.01) * cos((i / S) * TAU), (Rin + 0.01) * sin((i / S) * TAU)]); h.add('frame', holed(pts, inB, d.xB, xDrv)); h.add('steel', tube(d.xB - 0.03, xDrv + 0.05, inB - 0.02, inB + 0.08 * k, 80, 0.012)); for (let i = 0; i < 20; i++) h.ring('frame', box(0.24 * k, Rin - inB - 0.06, 0.035 * k, 0.006), xDrv + 0.12 * k, (Rin + inB) / 2, (i + 0.5) / 20 * TAU); bolts(h, 'steel', d.xB - 0.03, inB + 0.045 * k, round(TAU * inB / 0.3)); }
  }
  yield;
  // -------- main bearing with its seals: outer ring fixed, inner ring turns
  const xb = xDrv - 0.03, wB = 0.46 * qb, b0 = d.rb, mod = clamp(0.0031 * D, 0.012, 0.032), rIn = b0 - 0.17 * qb, zP = 15, zR = round((2 * rIn) / mod) - 3, rpR = (zR * mod) / 2, rpP = (zP * mod) / 2; Object.assign(d, { mod, zP, zR, ratio: zR / zP, Db: 2 * (b0 + 0.13 * qb) });
  {
    const p = add('bearing'), g = p.sub('rot'), s = qb; mv.bearing = g;
    // outer ring in two halves round a nose of the inner ring; three roller rows
    p.add('bearing', lathe([[xb, b0 - 0.055 * s], [xb, b0 + 0.13 * s], [xb + wB, b0 + 0.13 * s], [xb + wB, b0 - 0.055 * s], [xb + wB * 0.74, b0 - 0.055 * s], [xb + wB * 0.74, b0 + 0.055 * s], [xb + wB * 0.26, b0 + 0.055 * s], [xb + wB * 0.26, b0 - 0.055 * s]], 112));
    p.add('steel', lathe([[xb - 0.02 * s, b0 - 0.17 * s], [xb - 0.02 * s, b0 - 0.065 * s], [xb + wB * 0.4, b0 - 0.065 * s], [xb + wB * 0.4, b0 + 0.02 * s], [xb + wB * 0.6, b0 + 0.02 * s], [xb + wB * 0.6, b0 - 0.065 * s], [xb + wB, b0 - 0.065 * s], [xb + wB, b0 - 0.17 * s]], 112), null, g);
    const nr = round((TAU * b0) / (0.078 * s)), ax = cyl(-0.036 * s, 0.036 * s, wB * 0.066, 10), rr = cyl(-wB * 0.085, wB * 0.085, 0.0155 * s, 8);
    for (let i = 0; i < nr; i++) { const a = (i / nr) * TAU; for (const x of [0.33, 0.67]) p.add('chrome', ax, mul(ringM(xb + wB * x, b0 - 0.017 * s, a), X2Y), g); p.ring('chrome', rr, xb + wB * 0.5, b0 + 0.0365 * s, a, g); }
    bolts(p, 'support', xb, b0 + 0.09 * s, round(TAU * b0 / 0.2), 0.022 * s); bolts(p, 'dark', xb - 0.02 * s, b0 - 0.115 * s, round(TAU * b0 / 0.2), 0.022 * s, g);
    if (soft) { p.add('support', tube(d.xB - 0.1 * s, xb + 0.0, b0 + 0.02 * s, b0 + 0.15 * s, 96, 0.012)); p.add('steel', tube(d.xB - 0.12 * s, xb - 0.02 * s, b0 - 0.15 * s, b0 - 0.045 * s, 96, 0.012), null, g); for (let i = 0; i < 4; i++) p.add(i % 2 ? 'grease' : 'rubber', tube(d.xB - 0.085 * s + i * 0.026 * s, d.xB - 0.068 * s + i * 0.026 * s, b0 - 0.05 * s, b0 + 0.025 * s, 96)); }
  }
  yield;
  // -------- ring gear and pinions
  const bot = type === 'epb' ? 0.5 : 0, np = d.nM, rc = rpR - rpP, thP = [];
  for (let i = 0; i < np; i++) { const f = (i + 0.5) / np, a = bot ? (f < 0.5 ? f * 2 * (PI - bot) : -(1 - f) * 2 * (PI - bot)) : f * TAU; thP.push(round(a / (TAU / zR)) * (TAU / zR)); }
  const xg0 = xb + wB * 0.18, xg1 = xb + wB * 0.86;
  {
    const p = add('gear'), g = p.sub('ring'); mv.gear = g; mv.pin = [];
    p.add('drive', gear(zR, mod, xg0, xg1, false, rIn - 0.004), null, g);
    const pg = gear(zP, mod, xg0 - 0.01, xg1 + 0.01, true), hub = cyl(xg0 - 0.05, xg1 + 0.16 * qb, rpP * 0.5, 16, 0.008), cap = tube(xg0 - 0.03, xg0 - 0.012, rpP * 0.3, rpP * 0.8, 20);
    for (const a of thP) { const s = new THREE.Group(); s.name = 'gear.pinion'; s.position.set(0, rc * cos(a), rc * sin(a)); s.userData.a = a + PI / zP; s.rotation.x = s.userData.a; p.g.add(s); mv.pin.push(s); p.add('muckmove', pg, null, s); p.add('steel', hub, null, s); p.add('dark', cap, null, s); }
  }
  yield;
  // -------- motors with planetary gearboxes on a back plate
  {
    const p = add('motors'), x = xb + wB, rm = min(rpP * 1.75, (PI * rc) / np * (bot ? 0.8 : 0.94), 0.3 * k + 0.06), L = rm * 3, Lm = rm * 4.2;
    p.add('support', tube(x + 0.0, x + 0.07 * qb, max(rc - rm * 1.15, rc * 0.5), b0 + 0.13 * qb, 96, 0.01)); if (soft) p.add('support', tube(xDrv + 0.05, x + 0.01, b0 + 0.135 * qb, b0 + 0.165 * qb, 96, 0.01)); bolts(p, 'steel', x + 0.09 * qb, b0 + 0.05 * qb, round(TAU * b0 / 0.24), 0.024 * qb);
    const x2 = x + 0.07 * qb, gb = lathe([[0, 0], [0, rm], [L * 0.09, rm], [L * 0.09, rm * 0.86], [L * 0.38, rm * 0.86], [L * 0.38, rm * 0.95], [L * 0.45, rm * 0.95], [L * 0.45, rm * 0.78], [L * 0.8, rm * 0.72], [L * 0.8, rm * 0.92], [L * 0.88, rm * 0.92], [L * 0.88, 0]], 28, false), mo = lathe([[0, 0], [0, rm * 0.74], [Lm * 0.86, rm * 0.74], [Lm * 0.86, rm * 0.8], [Lm * 0.97, rm * 0.8], [Lm, rm * 0.7], [Lm, 0]], 28, false), fin = box(Lm * 0.7, rm * 0.13, rm * 0.05, 0.003), tb = box(Lm * 0.26, rm * 0.4, rm * 0.62), xm = x2 + L * 0.88; d.motL = L + Lm;
    for (const a of thP) { const M = ringM(0, rc, a); p.add('drive', gb, mul(M, move(x2))); p.add('drive', mo, mul(M, move(xm))); for (let j = 0; j < 18; j++) p.add('drive', fin, mul(M, move(xm + Lm * 0.45, 0, 0), rotX((j / 18) * TAU), move(0, rm * 0.78, 0))); p.add('dark', tb, mul(M, move(xm + Lm * 0.3, -rm * 0.92, 0))); bolts2(p, x2 + L * 0.09, rm * 0.93, 10, M, 0.012 * k + 0.004); }
    d.xM = xm + Lm;
  }
  function bolts2(p, x, r, n, M, s) { const b = cyl(-0.006, 0.02, s, 6); for (let i = 0; i < n; i++) p.add('steel', b, mul(M, ringM(x, r, (i / n) * TAU))); }
  yield;
  // ======== gripper machine: head support, main beam, grippers, support tools
  if (type === 'gripper') buildGripper(d, add, mv, parts, S, k);
  // ======== double shield: telescope, gripper shield
  if (type === 'dshield') buildDouble(d, add, mv, S, k, flange, skin);
  if (d.lined) {
    // -------- middle shield with the pressure ring the jacks stand on
    if (type !== 'dshield') { const p = add('midshield', 1); p.add('shield', tube(d.xS1, d.xS2, Rin, Rs - 0.004, S, 0.006)); flange(p, d.xS1 + 0.1 * k); for (const f of [0.36, 0.7]) p.add('frame', tube(lerp(d.xS1, d.xS2, f), lerp(d.xS1, d.xS2, f) + 0.03 * k, d.rJ + d.rc * 1.5, Rin + 0.01, S));
      p.add('head', tube(d.xS2 - 0.16 * k, d.xS2 - 0.02, Rs - 0.006, Rs + 0.002, S)); skin(p, d.xS1, d.xS2 - 0.16 * k, Rs - 0.004, 6, 0.5, true); }
    yield;
    // -------- thrust cylinders
    const xj = d.xS2 - 0.1 - d.Lj, rc2 = d.rc; d.xJ = xj; d.xShoe0 = d.xS2 + 0.12; { // retracted shoe face; stroke brings it to xR0 + W
      const p = add('jacks'); mv.rods = p.sub('rods'); mv.shoes = p.sub('shoes'); const t = 0.09 * k;
      p.add('frame', tube(xj - t, xj, d.rJ - rc2 * 1.9, Rin - 0.012, S, 0.012)); p.add('frame', tube(d.xS2 - 0.22 * k, d.xS2 - 0.22 * k + t * 0.7, d.rJ - rc2 * 1.45, Rin - 0.012, S, 0.012));
      const brl = lathe([[0, 0], [0, rc2 * 1.12], [0.12 * k, rc2 * 1.12], [0.12 * k, rc2], [d.Lj - 0.2 * k, rc2], [d.Lj - 0.2 * k, rc2 * 1.14], [d.Lj - 0.04, rc2 * 1.14], [d.Lj - 0.02, rc2 * 1.0], [d.Lj - 0.02, 0]], 22, false), band = tube(-0.03 * k, 0.03 * k, rc2, rc2 * 1.07, 22), pb = box(0.09 * k, 0.05 * k, 0.06 * k), rrod = rc2 * 0.68;
      d.jackA = Array.from({ length: d.nJ }, (_, i) => ((i + 0.5) / d.nJ) * TAU); d.rRod = rrod;
      d.jackA.forEach((a, i) => { p.ring('thrust', brl, xj, d.rJ, a); for (const f of [0.35, 0.62]) p.ring('dark', band, xj + d.Lj * f, d.rJ, a); p.ring('dark', pb, xj + 0.2 * k, d.rJ - rc2 * 1.05, a); p.ring('dark', pb, xj + d.Lj - 0.32 * k, d.rJ - rc2 * 1.05, a);
        const c = cos(a), s = sin(a), q0 = d.rJ - rc2 * 1.35, h = (x, r) => [x, r * c, r * s]; if (i % 2 === 0) p.add('hose', pipe([h(xj + 0.2 * k, q0), h(xj + 0.5 * k, q0 - 0.1 * k), h(xj + d.Lj * 0.5, q0 - 0.03 * k), h(xj + d.Lj - 0.6 * k, q0 - 0.1 * k), h(xj + d.Lj - 0.32 * k, q0)], 0.016 * k, 6, 14)); });
      const L = d.stroke + 0.32, rod = cyl(-L, 0, rrod, 18, 0), wS = min(d.ts * 0.92, rc2 * 2.2), aS = (TAU / d.nJ) * 0.86, shoe = arc(-0.09, -0.035, d.rJ - wS / 2, d.rJ + wS / 2, -aS / 2, aS / 2, 5, 0.012), pad = arc(-0.036, 0, d.rJ - wS / 2 + 0.01, d.rJ + wS / 2 - 0.01, -aS / 2 + 0.004, aS / 2 - 0.004, 5), ball = cyl(-0.17, -0.08, rrod * 1.25, 18, 0.015);
      const inst = (mat, g, to) => { const n = d.nJ; const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.BufferAttribute(g.p, 3)); bg.setAttribute('normal', new THREE.BufferAttribute(g.n, 3)); bg.setIndex(new THREE.BufferAttribute(g.i, 1)); const m = new THREE.InstancedMesh(bg, p.mat(mat), n); m.castShadow = m.receiveShadow = true; Object.defineProperty(m, 'customDepthMaterial', clipShadow); m.frustumCulled = false; m.name = 'jacks.' + mat; to.add(m); return m; };
      mv.jr = [[inst('chrome', rod, mv.rods), 1], [inst('thrust', ball, mv.shoes), 1], [inst('dark', shoe, mv.shoes), 0], [inst('rubber', pad, mv.shoes), 0]];
    }
    yield;
    // -------- articulation between middle and tail shield
    if (type === 'epb' || type === 'slurry') { const p = add('artic'), n = clamp(round(D * 1.7), 8, 30), ra = d.rJ - d.rc * 1.9 - 0.09 * k, r = 0.055 * k, x0 = d.xS2 - 0.95 * k - 0.2, x1 = d.xS2 + 0.1; d.nA = n;
      const b = lathe([[0, 0], [0, r * 1.15], [0.62 * k, r * 1.15], [0.66 * k, r * 0.9], [0.66 * k, 0]], 16, false), lug = box(0.12 * k, 0.24 * k, 0.05 * k, 0.012); for (let i = 0; i < n; i++) { const a = ((i + 0.5) / n) * TAU; if (type === 'epb' && abs(a - PI) < 0.3 && d.rSc > ra) continue; p.ring('thrust', b, x0 + 0.05, ra, a); p.ring('chrome', cyl(0, x1 - x0 - 0.66 * k, r * 0.6, 12), x0 + 0.68 * k, ra, a); for (const x of [x0, x1]) for (const s of [-1, 1]) p.add('dark', lug, mul(ringM(x, ra + 0.04 * k, a), move(0, 0, s * 0.055 * k))); }
      p.add('rubber', tube(d.xS2 - 0.02, d.xS2 + 0.03, Rin - 0.02, Rs - 0.02, S)); p.add('steel', tube(d.xS2 + 0.03, d.xS2 + 0.06, Rin - 0.03, Rs - 0.015, S)); }
    yield;
    // -------- screw conveyor
    if (type === 'epb') buildScrew(d, add('screw', -1), mv, ySc, xDrv, k);
    yield;
    // -------- tail skin, brushes, grout lines
    { const p = add('tailskin', 1), t = d.t * 0.72; p.add('shield', lathe([[d.xS2 + 0.06, Rs - 0.004 - t], [d.xS2 + 0.06, Rs - 0.004], [d.xS3, Rs - 0.004], [d.xS3, Rs - 0.004 - t * 0.6], [d.xS3 - 0.1, Rs - 0.004 - t]], S)); d.rTail = Rs - 0.004 - t; skin(p, d.xS2 + 0.06, d.xS3, Rs - 0.004, 6, 0.2, false);
      const n = clamp(2 * round(D * 0.55), 4, 12); d.nG = n; for (let i = 0; i < n; i++) { const a = ((i + 0.5) / n) * TAU; p.add('grout', arc(d.xS2 + 0.3, d.xS3 + 0.004, Rs - 0.004 - t * 0.5, Rs + 0.012, a - 0.11 / R, a + 0.11 / R, 3, 0.006)); }
      const b = add('brushes'); for (let r = 0; r < 3; r++) { const x = d.xBr + r * d.br, h = d.rTail - Ro, nb = round((TAU * Ro) / (0.11 * clamp(k, 0.8, 1.6))), w = (TAU / nb) * 0.485; const pl = arc(0, d.br * 0.2, d.rTail - 0.03, d.rTail, 0, TAU, S); b.add('dark', pl, move(x));
        const bri = lathe([[d.br * 0.02, d.rTail - 0.012], [d.br * 0.24, d.rTail - 0.012], [d.br * 0.86, Ro + 0.012], [d.br * 0.72, Ro + 0.004]], 3, true, -w, w); for (let i = 0; i < nb; i++) b.add('brush', bri, mul(move(x), rotX((i / nb) * TAU))); if (r < 2) b.add('grease', lathe([[d.br * 0.95, Ro + 0.006], [d.br * 0.5, d.rTail - 0.004], [d.br * 0.99, d.rTail - 0.004], [d.br * 1.3, Ro + h * 0.4], [d.br * 1.45, Ro + 0.006]], S), move(x)); } }
    yield; buildErector(d, add, mv, k); yield; yield* buildRings(d, add, mv, parts); yield;
  }
  yield* buildBackup(d, add, mv, k); yield;
  buildMuck(d, add, mv, k, ySc);
  for (const id of order) { const p = parts[id]; yield* p.finishing(); root.add(p.g); }

  // ------------------------------------------------------------------ motion
  const tmp = M4(), Mdl = { root, parts, order, d, tools: T, mv, state: { head: 0, screw: 0, ext: 0, erA: 0, erR: 1, erX: 0, belt: 0 } };
  Mdl.setHead = (a) => { for (const id of ['head', 'tools', 'discs', 'ports']) parts[id].g.rotation.x = a; if (mv.chamberRot) mv.chamberRot.rotation.x = a; mv.bearing.rotation.x = a; mv.gear.rotation.x = a; mv.pin.forEach((p) => (p.rotation.x = p.userData.a + a * d.ratio)); };
  Mdl.setScrew = (a) => { if (mv.auger) mv.auger.rotation.x = a; };
  Mdl.setJacks = (f) => { if (!mv.jr) return; for (let i = 0; i < d.nJ; i++) { const x = typeof f === 'function' ? f(i, d.jackA[i]) : f; for (const [m, off] of mv.jr) m.setMatrixAt(i, off ? ringM(x - 0.08, d.rJ, d.jackA[i]) : tmp.copy(rotX(d.jackA[i])).multiply(move(x))); } for (const [m] of mv.jr) m.instanceMatrix.needsUpdate = true; };
  Mdl.setExt = (e, parity = 0) => { if (!mv.ring) return; const s = parity ? -1 : 1; mv.ring.position.x = d.xR0 + e; mv.ring.rotation.x = s * d.plan.rot; mv.linE.position.x = d.xR0 + W + e + (parity ? W : 0); mv.linO.position.x = d.xR0 + W + e + (parity ? 0 : W); };
  Mdl.setErector = (a, r, x) => { if (!mv.er) return; mv.er.rotation.x = a; mv.erC.position.x = x; mv.erArm.position.y = r; mv.erRod.forEach((m) => (m.position.y = r)); };
  Mdl.setBelt = (s) => { const f = mv.lumps; if (f) for (const L of f) L.g.position.x = ((s % L.pitch) + L.pitch) % L.pitch; };
  Mdl.setHead(0); Mdl.setExt(0); Mdl.setJacks(d.lined ? d.xR0 : 0); Mdl.setErector(PI, 0, 0); Mdl.setBelt(0);
  // -------- where everything goes when it is pulled apart
  const bb = {}, B = new THREE.Box3(); root.updateMatrixWorld(true);
  for (const id of order) { yield; B.makeEmpty(); parts[id].g.traverse((o) => { if (o.isInstancedMesh) { o.computeBoundingBox(); B.union(new THREE.Box3().copy(o.boundingBox).applyMatrix4(o.matrixWorld)); } else if (o.isMesh) { o.geometry.computeBoundingBox(); B.union(new THREE.Box3().copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld)); } }); bb[id] = B.clone(); }
  Mdl.bb = bb; const gap = 0.2 * D + 0.25, cur = { 0: 0, 1: 0, '-1': 0 }; let head = 0;
  for (const id of order) { const p = parts[id], b = bb[id]; if (id === 'muck') continue; if (id === 'gantries' || id === 'belt') { cur[1] = max(cur[1], 0); }
    const r = p.row; let x = cur[r]; if (r !== 0) x = max(x, cur[0] - (b.max.x - b.min.x) * 0.55); if (id === 'gantries' || id === 'pipes') x = max(x, cur[0], id === 'pipes' ? 0 : cur[1]);
    if (id === 'pipes') { p.off = [d.xB * 0.9, -1.25 * D, 0]; continue; }
    p.off = [x - b.min.x, r * 1.22 * D * (r < 0 ? 0.98 : 1), 0]; cur[r] = x + (b.max.x - b.min.x) + gap; }
  Mdl.explode = (e) => { for (const id of order) { const p = parts[id]; p.g.position.set(p.off[0] * e, p.off[1] * e, p.off[2] * e); } if (parts.muck) parts.muck.g.visible = e < 0.004 && !Mdl.noMuck; Mdl.e = e; };
  Mdl.box = (id, e = Mdl.e || 0) => { const p = parts[id]; return bb[id].clone().translate(new THREE.Vector3(...p.off).multiplyScalar(e)); };
  Mdl.explode(0);
  Mdl.tris = () => { let n = 0; root.traverse((o) => { if (o.isMesh) n += (o.geometry.index.count / 3) * (o.isInstancedMesh ? o.count : 1); }); return n; };
  Mdl.dispose = () => { root.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); if (o.isInstancedMesh) o.dispose(); } }); if (!pool) for (const id of order) for (const m of Object.values(parts[id].mats)) m.dispose(); };
  root.userData.model = Mdl; return root;
}
const acosc = (v) => Math.acos(clamp(v, -1, 1));
// Plate with a round hole: outline (star-shaped round 0) against a circle
export function holed(pts, r, x0, x1) {
  const P = [], N = [], I = [], n = pts.length; let ar = 0; for (let i = 0; i < n; i++) { const a = pts[i], b = pts[(i + 1) % n]; ar += a[0] * b[1] - b[0] * a[1]; } if (ar < 0) pts = [...pts].reverse();
  for (let i = 0; i < n; i++) { let A = pts[i], B = pts[(i + 1) % n]; const st = 1 + (Math.hypot(A[0] - B[0], A[1] - B[1]) > r * 0.3 ? 23 : 0);
    for (let j = 0; j < st; j++) { const a = [lerp(A[0], B[0], j / st), lerp(A[1], B[1], j / st)], b = [lerp(A[0], B[0], (j + 1) / st), lerp(A[1], B[1], (j + 1) / st)], u = (q) => { const L = Math.hypot(...q); return [q[0] / L * r, q[1] / L * r]; }, c = u(a), e = u(b), dy = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dy, dz) || 1; let k = P.length / 3;
      P.push(x0, ...a, x0, ...b, x1, ...a, x1, ...b); for (let q = 0; q < 4; q++) N.push(0, dz / L, -dy / L); I.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); k += 4;
      P.push(x0, ...c, x0, ...e, x1, ...c, x1, ...e); for (const q of [c, e, c, e]) N.push(0, -q[0] / r, -q[1] / r); I.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); k += 4;
      for (const [x, s] of [[x0, -1], [x1, 1]]) { P.push(x, ...a, x, ...b, x, ...c, x, ...e); for (let q = 0; q < 4; q++) N.push(s, 0, 0); s > 0 ? I.push(k, k + 1, k + 2, k + 1, k + 3, k + 2) : I.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); k += 4; } } }
  return solid(P, N, I);
}

function buildScrew(d, p, mv, y0, xDrv, k) {
  const { D, rSc: r } = d, xe = d.xBack + 1.2, yE = d.yBelt + r * 2.4 + 0.15, x0 = d.xB - d.Lc * 0.62, g = p.sub('frame'), dy = yE - y0; // lower end dips into the chamber
  const L = Math.hypot(xe - x0, dy), th = atan2(dy, xe - x0); g.position.set(x0, y0, 0); g.rotation.z = th; d.LSc = L; d.thSc = th;
  const t = 0.018 * k + 0.008, xc = (xDrv - x0) / cos(th) - 0.05; // the casing starts at the bulkhead
  p.add('muckmove', lathe([[xc, r], [xc, r + t], [L - 0.35 * k, r + t], [L - 0.35 * k, r]], 40), null, g);
  for (let x = xc + 0.1; x < L - 0.4 * k; x += (L - xc) / 6.01) { p.add('muckmove', tube(x, x + 0.035 * k, r + t * 0.9, r + t + 0.07 * k, 40, 0.006), null, g); for (let i = 0; i < 14; i++) p.ring('steel', cyl(-0.014, 0.05 * k, 0.014 * k + 0.004, 6), x, r + t + 0.04 * k, i / 14 * TAU, g); }
  const a = new THREE.Group(); a.name = 'screw.auger'; g.add(a); mv.auger = a; const sh = r * 0.3, pitch = r * 1.7, xa1 = L - 0.75 * k; p.add('steel', cyl(0.1 * k, L - 0.3 * k, sh, 20, 0.02), null, a);
  { const n = round((xa1 - 0.12 * k) / pitch * 26), P = [], N = [], I = [], th2 = 0.022 * k + 0.006, ro = r - 0.02; for (let i = 0; i <= n; i++) { const f = i / 26 * TAU, x = 0.12 * k + (i / 26) * pitch, c = cos(f), s = sin(f), hN = pitch / TAU; for (const [rr, dx, nx] of [[sh * 0.9, -th2, -1], [ro, -th2 * 0.7, -1], [sh * 0.9, th2, 1], [ro, th2 * 0.7, 1]]) { P.push(x + dx, rr * c, rr * s); const m = Math.hypot(1, hN / rr); N.push(nx / m, (nx * hN / rr * s) / m, (-nx * hN / rr * c) / m); } P.push(x - th2 * 0.7, ro * c, ro * s, x + th2 * 0.7, ro * c, ro * s); N.push(0, c, s, 0, c, s);
      if (i) { const b = (i - 1) * 6, e = i * 6; I.push(b, b + 1, e, b + 1, e + 1, e, b + 2, e + 2, b + 3, b + 3, e + 2, e + 3, b + 4, b + 5, e + 4, b + 5, e + 5, e + 4); } } fixWind(P, N, I); p.add('steel', solid(P, N, I), null, a); }
  // drive at the upper end: gear housing, motors, discharge box with its slide gate
  const x1 = L - 0.35 * k; p.add('drive', lathe([[x1, 0], [x1, r * 1.3], [x1 + 0.3 * k, r * 1.3], [x1 + 0.36 * k, r * 1.05], [x1 + 0.36 * k, 0]], 40, false), null, g); for (let i = 0; i < 4; i++) { const f = i / 4 * TAU + PI / 4; p.ring('drive', cyl(0, 0.75 * k, r * 0.3, 18, 0.015), x1 + 0.36 * k, r * 0.72, f, g); p.ring('dark', tube(0.12 * k, 0.17 * k, r * 0.29, r * 0.36, 18), x1 + 0.36 * k, r * 0.72, f, g); }
  const xd = x1 - r * 1.25; p.add('muckmove', box(r * 1.7, r * 1.1, r * 1.7, 0.03), mul(move(xd, -r * 1.2, 0)), g); p.add('dark', box(r * 2.4, 0.05 * k, r * 1.5, 0.01), move(xd + r * 0.5, -r * 1.72, 0), g); p.bar('thrust', [xd + r * 1.3, -r * 1.5, 0], [xd + r * 2.6, -r * 1.5, 0], r * 0.13, 14, g);
  for (const f of [0.3, 0.55]) for (const s of [-1, 1]) p.bar('thrust', [lerp(xc, L, f), r * 0.6, s * r * 1.1], [lerp(xc, L, f) - 0.5 * k, r * 2.2, s * r * 1.5], 0.035 * k, 12, g); // hangers
  d.pitch = pitch;
}
function fixWind(P, N, I) { for (let i = 0; i < I.length; i += 3) { const [a, b, c] = [I[i] * 3, I[i + 1] * 3, I[i + 2] * 3], u = [0, 1, 2].map((k) => P[b + k] - P[a + k]), v = [0, 1, 2].map((k) => P[c + k] - P[a + k]); if ((u[1] * v[2] - u[2] * v[1]) * N[a] + (u[2] * v[0] - u[0] * v[2]) * N[a + 1] + (u[0] * v[1] - u[1] * v[0]) * N[a + 2] < 0) [I[i + 1], I[i + 2]] = [I[i + 2], I[i + 1]]; } }

function buildErector(d, add, mv, k) {
  const { Ri, W, R, D } = d, p = add('erector'), re = 0.5 * R, xr = d.xR0 + W * 0.5, xs = d.xS2 - 0.1; // two cantilever beams carry a ring on rollers
  const zb = re * 0.93, yb = re * 0.62, bl = d.xR0 + 2.95 * W - xs, bs = 0.13 * k + 0.03; d.re = re;
  for (const s of [-1, 1]) { p.add('support', box(bl, bs * 1.7, bs, 0.015), move(xs + bl / 2, -yb * 0.0, s * (re + bs * 1.7))); p.add('steel', box(bl * 0.98, 0.035 * k, bs * 0.45, 0.006), move(xs + bl / 2, bs * 0.9, s * (re + bs * 1.7))); p.add('support', box(0.09 * k, bs * 3.4, (Rin2(d) - re) * 0.96, 0.012), move(xs + 0.02, 0, s * (re + (Rin2(d) - re) / 2))); }
  const C = p.sub('carriage'); mv.erC = C;
  for (const s of [-1, 1]) { p.add('erector', box(0.62 * k, bs * 2.6, bs * 0.8, 0.02), move(xr, 0, s * (re + bs * 0.75)), C); for (const x of [-0.24 * k, 0.24 * k]) for (const y of [-0.5, 0.5]) { p.add('dark', cyl(-0.05 * k, 0.05 * k, 0.075 * k, 16, 0.01), mul(move(xr + x, bs * 2.1 * y * 1.25, s * (re + bs * 0.4))), C); } }
  p.bar('chrome', [xs + 0.2, bs * 1.6, re + bs * 1.7], [xr - 0.1, bs * 1.6, re + bs * 1.7], 0.03 * k, 12, C); p.bar('thrust', [xs + 0.1, bs * 1.6, re + bs * 1.7], [xs + 0.1 + W * 0.7, bs * 1.6, re + bs * 1.7], 0.05 * k, 14);
  const E = new THREE.Group(); E.name = 'erector.ring'; C.add(E); mv.er = E; const wr = 0.16 * k;
  p.add('erector', lathe([[xr - wr, re - 0.13 * k], [xr - wr, re], [xr - wr * 0.6, re + 0.02 * k], [xr - wr * 0.45, re - 0.045 * k], [xr + wr * 0.45, re - 0.045 * k], [xr + wr * 0.6, re + 0.02 * k], [xr + wr, re], [xr + wr, re - 0.13 * k]], 96), null, E);
  for (let i = 0; i < 28; i++) p.ring('steel', cyl(-0.012, 0.012, 0.018 * k + 0.004, 6), xr - wr, re - 0.065 * k, (i + 0.5) / 28 * TAU, E);
  const pad = 0.05, rp = Ri - pad - 0.06 * k, tr = 0.3 * k + d.ts + 0.08; d.erTravel = tr; // reach when placed; arm slides inward by tr
  const zA = re * 0.5, yA = sqrt(re * re - zA * zA); for (const s of [-1, 1]) { p.add('erector', box(0.24 * k, rp - yA - tr * 0.6 + 0.24 * k, 0.17 * k, 0.02), move(xr, (rp + yA - tr * 1.35) / 2 - 0.05 * k, s * zA), E); p.add('erector', box(0.3 * k, 0.16 * k, 0.24 * k, 0.02), move(xr, yA - 0.03 * k, s * zA), E); }
  mv.erRod = []; const A = new THREE.Group(); A.name = 'erector.arm'; E.add(A); mv.erArm = A; for (const s of [-1, 1]) p.bar('chrome', [xr, yA - tr * 0.1, s * zA], [xr, rp - 0.05 * k, s * zA], 0.055 * k, 14, A);
  const wP = min(0.52 * W, 1), aP = min(0.62 * TAU / d.N, (1.15 * zA * 2) / Ri), xP = xr; // vacuum plate with sealing frame and shear pins
  p.add('erector', box(0.3 * k, 0.15 * k, zA * 2 + 0.3 * k, 0.02), move(xP, rp - 0.09 * k, 0), A); p.add('support', arc(xP - wP / 2, xP + wP / 2, rp - 0.03 * k, Ri - 0.035, -aP / 2, aP / 2, 10, 0.01), null, A); for (const f of [-1, 1]) p.add('rubber', arc(xP + f * (wP / 2 - 0.03) - 0.02, xP + f * (wP / 2 - 0.03) + 0.02, Ri - 0.036, Ri - 0.003, -aP / 2 + 0.01, aP / 2 - 0.01, 10), null, A); for (const f of [-1, 0, 1]) p.add('rubber', arc(xP - wP / 2 + 0.03, xP + wP / 2 - 0.03, Ri - 0.036, Ri - 0.003, f * (aP / 2 - 0.02) - 0.012, f * (aP / 2 - 0.02) + 0.012, 2), null, A);
  p.add('erector', arc(xr - 0.2 * k, xr + 0.2 * k, re - 0.24 * k, re - 0.12 * k, PI - 0.55, PI + 0.55, 14, 0.015), null, E); // counterweight
  // segment feeder on the invert
  const f = add('feeder', -1), xf0 = d.xR0 + 2.05 * W, Lf = 3.3 * W, zr = 0.36 * Ri, yr = -sqrt(Ri * Ri - zr * zr); d.xF = xf0;
  for (const s of [-1, 1]) { f.add('support', box(Lf, 0.16 * k, 0.14 * k, 0.015), move(xf0 + Lf / 2, yr + 0.12 * k, s * zr)); f.add('steel', box(Lf * 0.98, 0.03 * k, 0.07 * k, 0.005), move(xf0 + Lf / 2, yr + 0.215 * k, s * zr)); for (let i = 0; i < 6; i++) f.add('dark', cyl(-0.04 * k, 0.04 * k, 0.075 * k, 16, 0.01), mul(move(xf0 + (i + 0.5) / 6 * Lf, yr + 0.05 * k, s * (zr + 0.09 * k)), X2Z)); }
  for (let i = 0; i < 5; i++) f.add('support', box(0.12 * k, 0.1 * k, zr * 2, 0.01), move(xf0 + (i + 0.5) / 5 * Lf, yr + 0.1 * k, 0)); for (const s of [-1, 1]) f.bar('thrust', [xf0 + Lf * 0.2, yr + 0.18 * k, s * zr * 0.4], [xf0 + Lf * 0.7, yr + 0.18 * k, s * zr * 0.4], 0.045 * k, 14);
  const w = TAU / (d.N - 1 + 0.42), sg = segGeo(d, PI - w / 2, PI + w / 2, PI - w / 2, PI + w / 2), lift = 0.3 * k + d.ts + (Ri - Ri * cos(w / 2)) * 0; mv.feed = f.sub('stock'); d.lift = lift;
  for (const i of [0, 1]) { const M = move(xf0 + 0.1 + i * (W + 0.25), Ri - Ri + lift + 0.02, 0); f.add('concrete', sg.cs, M, mv.feed); f.add('rubber', sg.gs, M, mv.feed); }
}
const Rin2 = (d) => d.rJ - d.rc * 1.9;

function* buildRings(d, add, mv, parts) {
  const pl = (d.plan = ringPlan(d)), geos = []; for (const s of pl.segs) { geos.push(segGeo(d, ...s)); yield; } const p = add('ring'); mv.ring = p.sub('ring'); mv.seg = [];
  geos.forEach((g, i) => { const s = new THREE.Group(); s.name = `ring.segment${i + 1}`; mv.ring.add(s); mv.seg.push(s); const m = i === d.N - 1 ? 'concrete2' : i % 2 ? 'concrete' : 'concrete2'; p.add(i === d.N - 1 ? 'erector' : m, g.cs, null, s); p.add('rubber', g.gs, null, s); for (const b of g.bolts) p.add('steel', BOLT, b, s); if (i < d.N - 1) p.add('dark', SOCK, g.sock, s); });
  d.mids = geos.map((g) => g.mid);
  const l = add('lining'), n = d.lineRings || 5; mv.linE = l.sub('even'); mv.linO = l.sub('odd'); d.nLin = n;
  const col = (i) => (i === d.N - 1 ? 'concrete2' : i % 2 ? 'concrete' : 'concrete2');
  for (let r = 0; r < n + 1; r++) { yield; const to = r % 2 ? mv.linO : mv.linE, M = mul(move((r - (r % 2)) * d.W), rotX((r % 2 ? 1 : -1) * pl.rot)); geos.forEach((g, i) => { l.add(col(i), g.cs, M, to); if (r === 0) l.add('rubber', g.gs, M, to); for (const b of g.bolts) l.add('steel', BOLT, mul(M, b), to); if (i < d.N - 1) l.add('dark', SOCK, mul(M, g.sock), to); }); }
  d.xLin1 = d.xR0 + (n + 1) * d.W; const g = add('grout'); g.add('grout', tube(d.xS3 + 0.01, d.xLin1 - 0.02, d.Ro + 0.003, d.R, 96)); d.xBack = max(d.xBack, d.xS3 + 0.8);
}
const BOLT = lathe([[-0.02, 0], [-0.02, 0.026], [0.012, 0.026], [0.012, 0.014], [0.12, 0.014], [0.12, 0]], 10, false), SOCK = mul0(lathe([[-0.004, 0.022], [-0.004, 0.05], [0.03, 0.05], [0.03, 0.022]], 16));
function mul0(g) { const m = M4().makeRotationZ(PI / 2), v = new THREE.Vector3(), p = g.p.slice(), n = g.n.slice(); for (const a of [p, n]) for (let i = 0; i < a.length; i += 3) { v.set(a[i], a[i + 1], a[i + 2]).applyMatrix4(m); a[i] = v.x; a[i + 1] = v.y; a[i + 2] = v.z; } return { p, n, i: g.i }; }

function buildDouble(d, add, mv, S, k, flange, skin) {
  const { D, R, Rs, Rin, W } = d;
  { const p = add('telescope', 1), ri = Rs - d.t * 0.62 - 0.012; p.add('frame', lathe([[d.xT + 0.35, ri - d.t * 0.6], [d.xT + 0.35, ri - 0.01], [d.xT + 0.38, ri], [d.xG0 + 0.1, ri], [d.xG0 + 0.1, ri - d.t * 0.6]], S)); for (const x of [d.xT + 0.42, d.xT + 0.52]) p.add('rubber', tube(x, x + 0.04, ri - 0.004, ri + 0.012, S)); }
  { const p = add('mainthrust'), n = 2 * clamp(round(D * 0.85), 3, 9), r0 = Rin - 0.32 * k, x0 = d.xS1 + 0.02, x1 = d.xG0 + 0.12, rc = 0.075 * k; d.nMT = n; // inclined pairs: they push and hold the torque
    const lug = box(0.2 * k, 0.2 * k, 0.07 * k, 0.015); for (let i = 0; i < n; i++) { const a = ((i + 0.5) / n) * TAU, da = (i % 2 ? 1 : -1) * 0.3 * TAU / n, P0 = [x0, r0 * cos(a + da), r0 * sin(a + da)], P1 = [x1, r0 * cos(a - da * 0.2), r0 * sin(a - da * 0.2)], f = 0.62, Pm = P0.map((v, j) => lerp(v, P1[j], f)); p.bar('thrust', P0, Pm, rc, 18); p.bar('dark', P0.map((v, j) => lerp(v, P1[j], f - 0.05)), Pm, rc * 1.12, 18); p.bar('chrome', Pm, P1, rc * 0.62, 14); p.ring('dark', lug, x0 + 0.02, r0 + 0.02, a + da); p.ring('dark', lug, x1, r0 + 0.02, a - da * 0.2); } }
  { const p = add('gripshield', 1), x0 = d.xG0, x1 = d.xG1, aw = 0.44, xw0 = x0 + 0.28 * k, xw1 = x1 - 0.28 * k; d.gw = [xw0, xw1, aw]; // windows left and right for the shoes
    for (const s of [0, 1]) p.add('shield', arc(x0, x1, Rin, Rs - 0.004, s * PI - PI / 2 + aw, s * PI + PI / 2 - aw, S / 2 - 8)); for (const s of [-1, 1]) for (const [a, b] of [[x0, xw0], [xw1, x1]]) p.add('shield', arc(a, b, Rin, Rs - 0.004, s * PI / 2 - aw, s * PI / 2 + aw, 16)); flange(p, x0 + 0.1 * k); flange(p, x1 - 0.02);
    p.add('shield', tube(d.xG1, d.xS2, Rin, Rs - 0.004, S, 0.006)); skin(p, d.xG1, d.xS2, Rs - 0.004, 6, 0.3, true); }
  { const p = add('gripper'), [xa, xb, aw] = d.gw, xm = (xa + xb) / 2; mv.shoeL = []; for (const s of [-1, 1]) { const G = p.sub(s > 0 ? 'right' : 'left'); mv.shoeL.push([G, s]); const a0 = s * PI / 2 - aw * 0.94, a1 = s * PI / 2 + aw * 0.94; p.add('thrust', arc(xa + 0.03, xb - 0.03, Rs - 0.16 * k, Rs + 0.004, a0, a1, 16, 0.02), null, G); for (let i = 0; i < 5; i++) for (let j = 0; j < 7; j++) p.ring('carbide', box(0.05 * k, 0.03, 0.05 * k, 0.008), lerp(xa + 0.2 * k, xb - 0.2 * k, i / 4), Rs + 0.012, lerp(a0 + 0.06, a1 - 0.06, j / 6), G); for (const f of [-0.5, 0.5]) p.add('dark', box((xb - xa) * 0.7, 0.05 * k, 0.24 * k, 0.01), move(xm, f * R * 0.36, s * (Rs - 0.3 * k)), G); }
    const rc = 0.11 * k + 0.03; for (const y of [-0.2 * R, 0.2 * R]) for (const x of [lerp(xa, xb, 0.3), lerp(xa, xb, 0.7)]) { p.bar('thrust', [x, y, -0.52 * R], [x, y, 0.52 * R], rc, 24); for (const s of [-1, 1]) { p.bar('dark', [x, y, s * 0.46 * R], [x, y, s * 0.53 * R], rc * 1.13, 24); p.bar('chrome', [x, y, s * 0.5 * R], [x, y, s * (Rs - 0.2 * k)], rc * 0.7, 18); } } for (const s of [-1, 1]) p.add('support', box((xb - xa) * 0.9, 0.62 * R, 0.1 * k, 0.02), move(xm, 0, s * 0.3 * R)); }
}

function buildGripper(d, add, mv, parts, S, k) {
  const { D, R } = d, x0 = d.x1 + 0.13, x1 = d.xS2, h = parts.support1, seg = (a0, a1, xa, xb, r0, r1, m = 'shield', c = 0.03) => h.add(m, arc(xa, xb, r0, r1, a0, a1, max(4, round(abs(a1 - a0) * 12)), c)); h.id = 'support1';
  const inB = d.rb + 0.16 * d.qb, pts = Array.from({ length: 80 }, (_, i) => [0.72 * R * cos(i / 80 * TAU), 0.72 * R * sin(i / 80 * TAU)]); h.add('frame', holed(pts, inB, d.xB, d.xB + 0.08 * k)); h.add('steel', tube(d.xB - 0.03, d.xB + 0.14, inB - 0.02, inB + 0.09 * k, 80, 0.012)); h.add('frame', tube(d.xB, d.xM || d.xB + 0.75 * d.qb, 0.7 * R, 0.72 * R, 80));
  seg(-0.82, 0.82, x0, x1 - 0.2, R - 0.12 * k, R - 0.03); seg(PI - 0.5, PI + 0.5, x0, x1, R - 0.17 * k, R - 0.012); for (const s of [-1, 1]) seg(s * PI / 2 - 0.52, s * PI / 2 + 0.52, x0, x1 - 0.2, R - 0.12 * k, R - 0.03);
  for (let i = 0; i < 9; i++) { const a = -0.76 + i * 0.19; seg(a - 0.07, a + 0.07, x1 - 0.21, x1 + 0.9 * k, R - 0.075 * k, R - 0.03, 'support', 0.01); } // roof fingers
  for (const a of [0.42, -0.42, PI / 2, -PI / 2, PI - 0.26, PI + 0.26]) { const b = (f, r) => [f, r * cos(a), r * sin(a)]; for (const x of [d.xB + 0.25 * k, d.xB + 0.25 * k + 0.24 * R]) { h.bar('thrust', b(x, 0.71 * R), b(x, 0.86 * R), 0.075 * k, 16); h.bar('chrome', b(x, 0.8 * R), b(x, R - 0.11 * k), 0.05 * k, 14); } }
  const b = add('beam'), hb = 0.17 * R + 0.12, xb0 = d.xB + 0.32 * k, xb1 = d.xS3 - 0.4; d.hb = hb; // box girder with the belt inside
  const wall = [[hb, -hb], [hb, hb], [-hb, hb], [-hb, -hb]]; b.add('frame', holed(wall.map((v) => v), hb * 0.0 + hb * 0.93 * 0.98, xb0 + 0.02, xb0 + 0.1 * k)); const tw = 0.05 * k; for (const s of [-1, 1]) { b.add('frame', box(xb1 - xb0, 2 * hb, tw, 0.01), move((xb0 + xb1) / 2, 0, s * (hb - tw / 2))); b.add('frame', box(xb1 - xb0, tw, 2 * hb, 0.01), move((xb0 + xb1) / 2, s * (hb - tw / 2), 0)); b.add('steel', box((xb1 - xb0) * 0.72, 0.09 * k, 0.07 * k, 0.01), move(lerp(xb0, xb1, 0.52), 0, s * (hb + 0.03 * k))); }
  for (let x = xb0 + 0.4; x < xb1; x += 0.9 * k) for (const s of [-1, 1]) b.add('frame', box(0.04 * k, 0.8 * hb, 0.05 * k, 0.008), move(x, -hb * 0.55, s * (hb + 0.012)));
  const xc = d.xB + 1.42 * D + 0.6, g = add('gripper'), Lp = 0.34 * D + 0.6; d.xGr = xc; mv.gripG = g.sub('carrier'); mv.shoeL = []; const G = mv.gripG; // carrier with the two shoes
  for (const s of [-1, 1]) { g.add('support', box(Lp * 0.5, hb * 1.5, 0.16 * k, 0.03), move(xc, 0, s * (hb + 0.14 * k)), G); g.add('support', box(Lp * 0.5, 0.16 * k, hb * 0.7, 0.03), move(xc, s * hb * 1.22, 0), G); }
  for (const s of [-1, 1]) g.add('support', box(Lp * 0.5, hb * 1.0, 0.14 * k, 0.03), move(xc, -hb * 0.75 * 1, s * (hb + 0.14 * k)), G);
  for (const y of [-hb * 1.62]) for (const x of [xc - Lp * 0.22, xc + Lp * 0.22]) { const rc = 0.13 * k + 0.02; g.bar('thrust', [x, y, -0.5 * R], [x, y, 0.5 * R], rc, 26, G); for (const s of [-1, 1]) g.bar('dark', [x, y, s * 0.45 * R], [x, y, s * 0.515 * R], rc * 1.12, 26, G); }
  for (const y of [hb * 1.62]) for (const x of [xc]) { const rc = 0.12 * k + 0.02; g.bar('thrust', [x, y, -0.5 * R], [x, y, 0.5 * R], rc, 26, G); for (const s of [-1, 1]) g.bar('dark', [x, y, s * 0.45 * R], [x, y, s * 0.515 * R], rc * 1.12, 26, G); }
  for (const s of [-1, 1]) { const H = new THREE.Group(); H.name = 'gripper.shoe'; G.add(H); mv.shoeL.push([H, s]); const a = s * PI / 2, aw = 0.6; g.add('thrust', arc(xc - Lp / 2, xc + Lp / 2, R - 0.2 * k, R - 0.02, a - aw, a + aw, 18, 0.03), null, H); for (let i = 0; i < 6; i++) for (let j = 0; j < 8; j++) g.ring('carbide', box(0.05 * k, 0.035, 0.05 * k, 0.008), lerp(xc - Lp * 0.42, xc + Lp * 0.42, i / 5), R - 0.012, a + lerp(-aw + 0.08, aw - 0.08, j / 7), H);
    for (const y of [-hb * 1.62, hb * 1.62]) for (const x of y < 0 ? [xc - Lp * 0.22, xc + Lp * 0.22] : [xc]) { const zz = sqrt((R - 0.2 * k) ** 2 - y * y) + 0.03; g.bar('chrome', [x, y, s * 0.4 * R], [x, y, s * zz], 0.085 * k + 0.012, 18, H); g.bar('dark', [x, y, s * (zz - 0.16 * k)], [x, y, s * zz], 0.16 * k + 0.02, 18, H); } for (const y of [-0.32, 0, 0.32]) g.add('dark', box(Lp * 0.86, 0.05 * k, 0.16 * k, 0.01), move(xc, y * R, s * (R * cos(y * 0.9) - 0.26 * k)), H); }
  const pr = add('propel'); mv.prop = []; for (const s of [-1, 1]) for (const y of [-0.62, 0.62]) { const P0 = [d.xB + 0.42 * k, y * hb * 1.0, s * (hb + 0.24 * k)], P1 = [xc - Lp * 0.42, y * hb * 0.9, s * (R - 0.52 * k)], m = P0.map((v, j) => lerp(v, P1[j], 0.56)); pr.bar('thrust', P1, m, 0.085 * k + 0.01, 20); pr.bar('dark', m, P0.map((v, j) => lerp(v, P1[j], 0.52)), 0.1 * k + 0.012, 20); pr.bar('chrome', m, P0, 0.058 * k + 0.006, 16); for (const P of [P0, P1]) pr.add('dark', box(0.2 * k, 0.2 * k, 0.2 * k, 0.03), move(...P)); }
  const l = add('rearleg'), xl = xb1 - 0.5 * k; for (const s of [-1, 1]) { const z = s * 0.42 * R, yb = -sqrt(R * R - z * z) + 0.05; l.add('support', box(0.3 * k, 0.26 * k, 0.42 * R, 0.02), move(xl, -hb * 0.55, s * (hb + 0.14 * R))); l.bar('thrust', [xl, hb * 0.4, z], [xl, yb * 0.62, z], 0.11 * k, 20); l.bar('chrome', [xl, yb * 0.5, z], [xl, yb + 0.1, z], 0.075 * k, 16); l.add('dark', box(0.62 * k, 0.12 * k, 0.5 * k, 0.03), mul(move(xl, yb + 0.06 * k, z), M4().makeRotationX(s * -0.43))); }
  // support: ring beams, mesh, bolts, and the drills that set them
  const su = add('support'), xs0 = d.xS2 + 0.95 * k, stp = clamp(0.17 * D, 0.7, 1.5), ns = Math.floor((d.xS3 + 2 - xs0) / stp); d.stp = stp; const hh = 0.075 * k, ib = lathe([[-hh, R - 0.03 - 2 * hh], [-hh, R - 0.02 - 1.72 * hh], [-hh * 0.16, R - 0.02 - 1.72 * hh], [-hh * 0.16, R - 0.012 - 0.3 * hh], [-hh, R - 0.012 - 0.3 * hh], [-hh, R - 0.006], [hh, R - 0.006], [hh, R - 0.012 - 0.3 * hh], [hh * 0.16, R - 0.012 - 0.3 * hh], [hh * 0.16, R - 0.02 - 1.72 * hh], [hh, R - 0.02 - 1.72 * hh], [hh, R - 0.03 - 2 * hh]], 72); for (let i = 0; i < ns; i++) { const x = xs0 + i * stp; if (abs(x - xc) < Lp / 2 + 0.05) { for (const s of [0, 1]) su.add('support', arc(x - hh, x + hh, R - 0.03 - hh, R - 0.006, s * PI - 0.93, s * PI + 0.93, 24), null); continue; } su.add('support', ib, move(x)); }
  const wire = (x) => tube(x - 0.004, x + 0.004, R - 0.022, R - 0.012, 40); const xE = xs0 + (ns - 1) * stp; for (let x = xs0; x < xE; x += 0.18 * k) su.add('dark', arc(x - 0.005, x + 0.005, R - 0.02, R - 0.01, -0.9, 0.9, 20)); for (let i = -9; i <= 9; i++) su.ring('dark', cyl(xs0, xE, 0.005 + 0.002 * k, 5), 0, R - 0.016, i * 0.1);
  const pl = box(0.16, 0.012, 0.16, 0.003), nut = cyl(-0.03, 0.02, 0.022, 6); for (let i = 0; i < ns - 1; i++) for (let j = -2; j <= 2; j++) { const M = ringM(xs0 + (i + 0.5) * stp, R - 0.028, j * 0.38 + (i % 2) * 0.12); su.add('steel', pl, M); su.add('steel', nut, mul(M, X2Y)); }
  const dr = add('drill'), xd = d.xS2 + 0.25 * k, rr = 0.6 * R; dr.add('erector', arc(xd - 0.06 * k, xd + 0.06 * k, rr - 0.07 * k, rr, -2.0, 2.0, 60, 0.012)); for (const s of [-1, 1]) dr.add('support', box(0.4 * k, 0.12 * k, rr - hb + 0.02, 0.015), move(xd - 0.0, 0.1 * R, s * (hb + rr) / 2)); for (const a of [-0.62, 0.62]) { const M = ringM(xd, rr, a); dr.add('erector', box(0.24 * k, 0.24 * k, 0.24 * k, 0.03), mul(M, move(0.05 * k, 0, 0))); dr.add('muckmove', box(0.12 * k, 0.36 * R, 0.1 * k, 0.015), mul(M, move(0.2 * k, 0.05 * R, 0))); dr.add('dark', box(0.16 * k, 0.1 * R, 0.14 * k, 0.02), mul(M, move(0.33 * k, -0.05 * R, 0))); dr.add('chrome', cyl(0, 0.38 * R, 0.018 * k, 8), mul(M, move(0.33 * k, 0, 0), X2Y)); }
}

function* buildBackup(d, add, mv, k) {
  const { D, R, Ri, gantries: n } = d, wb = d.wBelt, rock = !d.soft, xb0 = type2x(d), xE = d.xBack + max(n, 0.2) * (d.Lg + 0.6), y = d.yBelt; mv.lumps = [];
  if (d.type !== 'slurry') {
    const p = add('belt', -1), run = (x0, x1, y0, y1, hw) => { const L = Math.hypot(x1 - x0, y1 - y0), g = p.sub('run'); g.position.set(x0, y0, 0); g.rotation.z = atan2(y1 - y0, x1 - x0); const tr = [[0.12 * hw * 2, -hw], [0, -hw * 0.45], [0, hw * 0.45], [0.12 * hw * 2, hw], [0.12 * hw * 2 + 0.02, hw], [0.022, hw * 0.45], [0.022, -hw * 0.45], [0.12 * hw * 2 + 0.02, -hw]]; p.add('belt', prism(tr, 0.1, L - 0.1), null, g); p.add('belt', box(L - 0.2, 0.014, hw * 1.9, 0.003), move(L / 2, -0.3 * hw - 0.1, 0), g);
      const rol = cyl(-hw * 0.45, hw * 0.45, 0.045, 10, 0.006), rs = cyl(0, hw * 0.55, 0.045, 10, 0.006); for (let x = 0.4; x < L; x += 1.1) { p.add('steel', rol, mul(move(x, -0.05, 0), X2Z), g); for (const s of [-1, 1]) p.bar('steel', [x, -0.05, s * hw * 0.47], [x, 0.24 * hw - 0.05, s * hw], 0.042, 10, g); }
      for (const x of [0.1, L - 0.1]) p.add('dark', cyl(-hw * 0.95, hw * 0.95, 0.15 * hw + 0.05, 20, 0.01), mul(move(x, -0.15 * hw - 0.045, 0), X2Z), g); for (const s of [-1, 1]) { p.add('muckmove', box(L, 0.11, 0.05, 0.008), move(L / 2, -0.12 * hw, s * hw * 1.12), g); }
      const M = p.sub2 || (p.sub2 = []); const lg = p.sub('lumps'); g.add(lg); lg.position.set(0, 0, 0); M.push([lg, L, hw]); return g; };
    if (rock) { run(xb0, d.xBack - 0.3, -0.2 * R + 0.05, y, wb * 0.4); run(d.xBack - 0.9, xE, y - 0.45 * k, y, wb / 2); } else run(d.xBack - 0.2, xE, y, y, wb / 2);
    let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647), ico = (() => { const g = new THREE.IcosahedronGeometry(1, 1), P = g.attributes.position.array.slice(); for (let i = 0; i < P.length; i += 3) { const s = 1 + 0.3 * sin(P[i] * 5 + P[i + 1] * 7) * cos(P[i + 2] * 6); P[i] *= s; P[i + 1] *= s * 0.72; P[i + 2] *= s; } g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.computeVertexNormals(); return { p: P, n: g.attributes.normal.array, i: Uint32Array.from({ length: P.length / 3 }, (_, i) => i) }; })();
    for (const [lg, L, hw] of p.sub2) { const pitch = 1.2, inner = new THREE.Group(); lg.add(inner); mv.lumps.push({ g: inner, pitch }); const base = Array.from({ length: 11 }, () => [rnd() * pitch, (rnd() - 0.5) * hw * 1.1, 0.055 + rnd() * 0.11 * hw * 2]); for (let q = 0; q < L / pitch - 1.6; q++) for (const [x, z, s] of base) p.add(rock ? 'rock' : 'muck', ico, mul(move(x + q * pitch + 0.25, 0.04 + s * 0.45, z), M4().makeRotationY(x * 9), M4().makeScale(s, s, s)), inner); }
  }
  yield; if (!n) return;
  const p = add('gantries'), zi = 0.4 * Ri, zo = 0.82 * Ri, y1 = -0.36 * Ri, y2 = 0.3 * Ri, zw = 0.58 * Ri, yw = -sqrt(Ri * Ri - zw * zw), b = 0.11 * k + 0.03, L = d.Lg, zt = 0.72 * Ri, wh = 0.12 * k + 0.04; // portal frames, open in the middle for the segments
  const rail = 0.03;
  for (let g = 0; g < n; g++) { const X = d.xBack + g * (L + 0.6), G = p.sub('gantry' + (g + 1)); G.position.x = X; const A = (m, geo, M) => p.add(m, geo, M, G);
    for (const s of [-1, 1]) {
      A('support', box(L, b * 1.5, b, 0.015), move(L / 2, y1 - b * 0.7, s * zi)); A('support', box(L, b * 1.5, b, 0.015), move(L / 2, y1 - b * 0.7, s * zo * 0.97)); A('frame', box(L, 0.035, zo - zi + b, 0.006), move(L / 2, y1 + 0.02, s * (zi + zo) / 2));
      for (const x of [0.5, L / 2, L - 0.5]) { A('support', box(b, y2 - y1, b, 0.015), move(x, (y1 + y2) / 2, s * zt)); A('support', box(b * 1.3, y1 - yw - wh, b * 1.1, 0.015), move(x, (y1 + yw + wh) / 2, s * zw)); A('dark', cyl(-0.05 * k, 0.05 * k, wh, 22, 0.012), mul(move(x, yw + wh + rail, s * zw), X2Z)); A('support', box(b * 0.9, b * 0.9, zo - zi, 0.012), move(x, y1 - b * 0.7, s * (zi + zo) / 2)); }
      A('support', box(L, b * 1.4, b, 0.015), move(L / 2, y2 - b * 0.7, s * zt)); A('steel', box(L, rail * 1.4, 0.07 * k, 0.005), move(L / 2, yw + 0.01, s * zw));
      for (const h of [0.55, 1.05]) if (y1 + h < y2) p.bar('duct', [0.1, y1 + h, s * (zi + 0.02)], [L - 0.1, y1 + h, s * (zi + 0.02)], 0.018, 8, G); if (y1 + 1.05 < y2) for (let x = 0.12; x < L; x += (L - 0.24) / 5) p.bar('duct', [x, y1, s * (zi + 0.02)], [x, y1 + 1.05, s * (zi + 0.02)], 0.018, 8, G);
    }
    for (const x of [0.5, L / 2, L - 0.5]) A('support', box(b, b * 1.4, zt * 2, 0.015), move(x, y2 - b * 0.7, 0)); for (const s of [-1, 1]) A('frame', box(L, 0.03, zt * 0.42, 0.006), move(L / 2, y2 + 0.02, s * zt * 0.8));
    for (let x = 0.5; x <= L; x += (L - 1) / 4) for (const s of [-1, 1]) A('muckmove', box(0.06 * k, max(0.05, y - y2 - 0.12), 0.05 * k, 0.006), move(x, (y + y2) / 2 - 0.08, s * wb * 0.56));
    yield; // equipment
    const h = min(y2 - y1 - b * 1.6 - 0.08, 2.4), dz = (zo - zi) * 0.8, zc = (zi + zo) / 2 + 0.05 * Ri, base = y1 + 0.04, cz = min(dz, 2 * (sqrt(Ri * Ri - (base + h) ** 2) - 0.08 - zc)), Y = base + h / 2, kind = g % 3, cab = (x, w, m, s, hh = h) => A(m, box(w, hh, cz, 0.03), move(x, base + hh / 2, s * zc));
    if (kind === 0) { // control cabin; hydraulic power pack
      cab(1.9 + 0.3, 3.2, 'cabin', 1); const zf = zc - cz / 2, zo2 = zc + cz / 2; A('glass', box(1.7, h * 0.36, 0.03, 0.005), move(1.65, base + h * 0.66, zo2 + 0.004)); A('support', box(0.72, h * 0.8, 0.03, 0.005), move(3.25, base + h * 0.42, zo2 + 0.004)); A('support', box(3.22, h * 0.05, 0.02, 0.004), move(2.2, base + h * 0.2, zo2 + 0.006)); for (let i = 0; i < 7; i++) A('dark', box(L - 6 > 0.8 ? 1.5 : 0.8, 0.03, 0.02, 0.003), move(L - 2.2, base + h * (0.3 + i * 0.07), zo2 + 0.004)); A('glass', box(2.4, h * 0.42, 0.03, 0.005), move(2.1, base + h * 0.64, zf - 0.005)); A('glass', box(0.03, h * 0.42, cz * 0.66, 0.005), move(0.59, base + h * 0.64, zc)); A('support', box(0.75, h * 0.84, 0.03, 0.005), move(3.35, base + h * 0.44, zf - 0.006));
      const Lp = L - 1.2; cab(L / 2, Lp * 0.86, 'thrust', -1, h * 0.36); for (let i = 0; i < 4; i++) { const x = lerp(1.3, L - 1.3, i / 3); A('drive', cyl(-0.42 * k, 0.42 * k, h * 0.13, 20, 0.015), move(x, base + h * 0.52, -zc)); A('dark', cyl(0.42 * k, 0.62 * k, h * 0.08, 14, 0.01), move(x, base + h * 0.52, -zc)); } cab(L - 2.2, L - 6 > 0.8 ? 2 : 1.2, 'frame', 1, h * 0.9);
    } else if (kind === 1) { // transformer, switchgear
      const Lt = min(3, L * 0.42); cab(0.7 + Lt / 2, Lt, 'support', -1, h * 0.86); for (let i = 0; i < 16; i++) A('support', box(0.03, h * 0.6, 0.12, 0.004), move(0.7 + (i + 0.5) / 16 * Lt, Y - h * 0.06, -zc + cz / 2 + 0.05)); for (let i = 0; i < 3; i++) A('cabin', lathe([[0, 0], [0, 0.07], [0.05, 0.04], [0.1, 0.07], [0.15, 0.04], [0.2, 0.05], [0.2, 0]], 14, false), mul(move(0.7 + (i + 1) / 4 * Lt, base + h * 0.86, -zc), X2Y)); const nc = Math.floor((L - 1.2) / 0.85); for (let i = 0; i < nc; i++) { const x = 0.95 + i * 0.85; A('frame', box(0.81, h * 0.92, cz * 0.8, 0.015), move(x, base + h * 0.46, zc)); A('dark', box(0.4, h * 0.1, 0.02, 0.003), move(x, base + h * 0.74, zc - cz * 0.4 - 0.005)); A('red', box(0.05, 0.05, 0.03, 0.006), move(x + 0.27, base + h * 0.6, zc - cz * 0.4 - 0.01)); for (let q = 0; q < 3; q++) A('dark', box(0.5, 0.025, 0.02, 0.003), move(x, base + h * (0.18 + q * 0.05), zc + cz * 0.4 + 0.004)); }
      const xr = L - 1.6; A('dark', tube(-cz * 0.3, cz * 0.3, h * 0.12, h * 0.34, 32, 0.01), mul(move(xr, base + h * 0.42, -zc), X2Z)); for (const s of [-1, 1]) A('muckmove', tube(-0.02, 0.02, h * 0.1, h * 0.42, 32, 0.005), mul(move(xr, base + h * 0.42, -zc + s * cz * 0.33), X2Z));
    } else { // grout tank with agitator, pumps, ventilation
      const rt = min(cz * 0.5, h * 0.46), Lt = min(3.4, L * 0.45); A('cabin', lathe([[0, 0], [0, rt * 0.7], [0.12, rt], [Lt - 0.12, rt], [Lt, rt * 0.7], [Lt, 0]], 32, false), move(0.8, base + rt + 0.12, -zc)); for (const x of [1.3, 0.8 + Lt - 0.5]) A('support', box(0.12, rt, cz * 0.8, 0.01), move(x, base + rt * 0.5, -zc)); A('drive', cyl(0, 0.5, rt * 0.36, 18, 0.01), move(0.8 + Lt, base + rt + 0.12, -zc)); for (let i = 0; i < 3; i++) { const x = 1.2 + Lt + i * 0.75 + 0.6; if (x < L - 0.3) { A('drive', cyl(-0.2, 0.2, h * 0.11, 16, 0.01), mul(move(x, base + h * 0.2, -zc), X2Z)); A('support', box(0.5, h * 0.1, cz * 0.7, 0.01), move(x, base + h * 0.05, -zc)); } } for (let i = 0; i < 3; i++) { const x = 1.3 + i * (cz * 1.12); A(i % 2 ? 'drive' : 'support', lathe([[0, 0], [0, cz * 0.42], [h * 0.62, cz * 0.42], [h * 0.68, cz * 0.3], [h * 0.68, 0]], 28, false), mul(move(x, base, zc), X2Y)); } cab(L - 1.6, 1.8, 'frame', 1, h * 0.8);
    }
    const rv = 0.1 * Ri + 0.08, yv = 0.74 * Ri, zv = -0.3 * Ri; for (let x = 0; x < L + (g < n - 1 ? 0.6 : 0); x += 0.5) A('duct', lathe([[0, rv - 0.015], [0, rv], [0.02, rv + 0.012], [0.04, rv], [0.5, rv], [0.5, rv - 0.015]], 24), move(x, yv, zv)); for (const x of [1, L - 1]) p.bar('support', [x, y2, zv - rv * 0.9], [x, yv, zv - rv], 0.025 * k, 8, G);
    if (Ri > 1.9 && g === 0) person(p, move(L * 0.62, y1 + 0.04, zi + 0.28), G);
  }
}
const type2x = (d) => d.x1 + 0.2;

// Muck in the chamber (EPB: full; slurry: full in front of the submerged wall, half behind it with air above)
function buildMuck(d, add, mv, k, ySc) {
  if (!d.soft) return; const p = add('muck'), { Rin, R } = d, S = 96, disc = (yT, r) => { const pts = []; if (yT >= r) for (let i = 0; i < S; i++) pts.push([r * cos(i / S * TAU), r * sin(i / S * TAU)]); else { const a = acosc(yT / r); for (let i = 0; i <= 60; i++) { const b = lerp(a, TAU - a, i / 60); pts.push([r * cos(b), r * sin(b)]); } } return pts; };
  if (d.type === 'epb') p.add('muck', prism(disc(9e9, Rin - 0.012), d.x1 + 0.16, d.xB - 0.03)); else { p.add('slurry', prism(disc(9e9, Rin - 0.012), d.x1 + 0.16, d.xW - 0.03)); p.add('slurry', prism(disc(0.02 * R, Rin - 0.012), d.xW + 0.05 * k + 0.01, d.xB - 0.03)); }
}
