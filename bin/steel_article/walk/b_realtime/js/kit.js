// Kit of the real-time steelworks: noise, weathered materials, a builder that merges thousands of parts into a few draw calls,
// building parts (I-beams, trusses, handrails, stairs, halls, cranes, people), particles (sparks, steam, grains) and hot metal.
import * as THREE from 'three';
export { THREE };
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const mix = (a, b, t) => a + (b - a) * t;
export const ss = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
export function rng(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export const U = { t: { value: 0 }, wet: { value: 0 } };   // shared uniforms: process time

/* ---------- textures ---------- */
function tileNoise(n, f, oct, seed, fy = f) {
  const out = new Float32Array(n * n); let amp = 1, tot = 0;
  for (let o = 0; o < oct; o++, f *= 2, fy *= 2, amp *= 0.5) {
    const r = rng(seed + o * 77), g = new Float32Array(f * fy); for (let i = 0; i < g.length; i++) g[i] = r();
    tot += amp;
    for (let y = 0; y < n; y++) {
      const v = y / n * fy, y0 = v | 0, ty = v - y0, sy = ty * ty * (3 - 2 * ty), y1 = (y0 + 1) % fy;
      for (let x = 0; x < n; x++) {
        const u = x / n * f, x0 = u | 0, tx = u - x0, sx = tx * tx * (3 - 2 * tx), x1 = (x0 + 1) % f;
        const a = g[y0 * f + x0], b = g[y0 * f + x1], c = g[y1 * f + x0], d = g[y1 * f + x1];
        out[y * n + x] += amp * (a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy);
      }
    }
  }
  for (let i = 0; i < out.length; i++) out[i] /= tot;
  return out;
}
function dataTex(n, fn, srgb) {
  const d = new Uint8Array(n * n * 4);
  for (let i = 0; i < n * n; i++) { const c = fn(i, i % n, (i / n) | 0); d[i * 4] = c[0]; d[i * 4 + 1] = c[1]; d[i * 4 + 2] = c[2]; d[i * 4 + 3] = c[3] ?? 255; }
  const t = new THREE.DataTexture(d, n, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t;
}
export const TEX = {};
export function textures() {
  const n = 256, a = tileNoise(n, 6, 5, 11), b = tileNoise(n, 4, 6, 23), s = tileNoise(n, 24, 3, 37, 2), g = tileNoise(n, 48, 2, 51), k = (v) => clamp((v - 0.22) / 0.56) * 255;
  TEX.n = dataTex(n, (i) => [k(a[i]), k(b[i]), k(s[i]), k(g[i])]);
  // soft puff for steam and glow
  const m = 128, p = tileNoise(m, 5, 4, 91);
  TEX.puff = dataTex(m, (i, x, y) => { const dx = (x + .5) / m * 2 - 1, dy = (y + .5) / m * 2 - 1, r = Math.hypot(dx, dy), e = clamp(1 - r); const w = clamp(e * e * (3 - 2 * e) * (0.35 + 1.3 * p[i]) - 0.06 * (1 - e)); return [255, 255, 255, w * 255]; });
  TEX.glow = dataTex(64, (i, x, y) => { const r = Math.hypot((x + .5) / 32 - 1, (y + .5) / 32 - 1), e = clamp(1 - r); return [255, 255, 255, e * e * e * 255]; });
}

/* ---------- weathered standard material ---------- */
const HEAT = `
vec3 heat(float T){ // colour of glowing steel, T in 1000 K-ish units of °C/1000; linear HDR
  float a=smoothstep(.48,.80,T), b=smoothstep(.70,1.12,T), c=smoothstep(.98,1.50,T), d=smoothstep(1.32,1.75,T);
  return vec3(.36,.040,.003)*a + vec3(1.05,.20,.012)*b + vec3(1.05,.66,.075)*c + vec3(1.5,1.35,.72)*d; }`;
export function heatRGB(T) { const f = (a, b) => ss(a, b, T), a = f(.48, .8), b = f(.7, 1.12), c = f(.98, 1.5), d = f(1.32, 1.75); return [.36 * a + 1.05 * b + 1.05 * c + 1.5 * d, .04 * a + .2 * b + .66 * c + 1.35 * d, .002 * a + .012 * b + .075 * c + .72 * d]; }
function weather(m, o) {
  m.vertexColors = true; m.defines = { ...(m.defines || {}), USE_UV: '' };
  m.onBeforeCompile = (s) => {
    s.uniforms.uN = { value: TEX.n }; s.uniforms.uW = { value: new THREE.Vector4(o.soot ?? .6, o.rust ?? .4, o.dust ?? .3, o.bump ?? .5) }; s.uniforms.uDust = { value: new THREE.Color(o.dustCol ?? '#4a3d34') }; s.uniforms.uCor = { value: o.cor ?? 0 }; s.uniforms.uWet = { value: o.wet ?? 0 };
    s.uniforms.uT = U.t; s.uniforms.uHot = { value: new THREE.Vector4(o.amp ?? .3, o.freq ?? .4, o.flow ?? 0, o.streak ?? 1) };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vUp;').replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nvUp=normalize(mat3(modelMatrix)*objectNormal).y;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying float vUp; uniform sampler2D uN; uniform vec4 uW,uHot; uniform vec3 uDust; uniform float uCor,uT,uWet; float wH,wet=0.; ${o.hot ? HEAT : ''}
      vec3 bumpN(vec3 N,float h){ vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition); vec3 r1=cross(py,N),r2=cross(N,px); float det=dot(px,r1); det*=(float(gl_FrontFacing)*2.-1.); vec3 g=sign(det)*(dFdx(h)*r1+dFdy(h)*r2); vec3 q=abs(det)*N-g; return dot(q,q)>1e-20?normalize(q):N; }`)
      .replace('#include <color_fragment>', o.hot ? `
      float wT=vColor.r*2.; vec2 hq=vec2((vUv.x-uT*vColor.g*uHot.z)*uHot.w,vUv.y)*uHot.y; vec4 n1=texture2D(uN,hq*.31),n2=texture2D(uN,mat2(.86,.5,-.5,.86)*hq*.97+.3),n4=texture2D(uN,mat2(.34,-.94,.94,.34)*hq*2.3+.11); n2=mix(n2,n4,.4);
      wH=n2.r; float cr=n1.g*.5+n2.r*.5; wT-=uHot.x*vColor.b*smoothstep(.40,.72,cr); diffuseColor.rgb=vec3(.085,.088,.096)*(.6+.8*n2.g)*(1.-.95*smoothstep(.46,.66,wT));` : `#include <color_fragment>
      vec4 n1=texture2D(uN,vUv*.055),n2=texture2D(uN,vUv*.37+.31),n3=texture2D(uN,mat2(.8,.6,-.6,.8)*vUv*1.35); n3=mix(n3,texture2D(uN,mat2(.45,-.89,.89,.45)*vUv*2.7+.17),.5); float st=texture2D(uN,vec2(vUv.x*.21,vUv.y*.021)).b, wall=1.-abs(vUp);
      float so=smoothstep(.25,.85,n1.g*.55+n2.r*.3+st*.3*wall); diffuseColor.rgb*=mix(1.,.34,uW.x*so)*(.82+.36*n3.a);
      float ru=smoothstep(.52,.74,n1.r*.42+n2.g*.33+st*.36*wall); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.075,.03)*(.45+1.*n2.r),uW.y*ru);
      diffuseColor.rgb=mix(diffuseColor.rgb,uDust,uW.z*smoothstep(.25,.95,vUp)*(.45+.55*n2.g)); wH=n2.r*.5+n3.g*.5; wet=uWet*smoothstep(.95,1.,vUp)*smoothstep(.50,.60,n1.b*.35+n1.g*.4+n2.g*.25); diffuseColor.rgb*=1.-.55*wet; wH=mix(wH,.4,wet*.9);
      ${o.cor ? 'float co=abs(fract(vUv.x*uCor)-.5)*2.; co=mix(smoothstep(.2,.45,co),.62,smoothstep(.18,.5,fwidth(vUv.x*uCor))); diffuseColor.rgb*=.62+.38*co; wH=wH*.12+co*1.6;' : ''}`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(clamp(roughnessFactor+(wH-.5)*.35,.12,1.),.16,wet);')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal=bumpN(normal,wH*' + (o.hot ? '.008' : '.03') + '*uW.w);')
      .replace('#include <emissivemap_fragment>', o.hot ? '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=heat(wT)*(.72+.5*n2.g)*float(' + (o.gain ?? 1).toFixed(3) + ');' : '#include <emissivemap_fragment>');
  };
  m.customProgramCacheKey = () => (o.hot ? 'hot' + (o.gain ?? 1) : 'w') + (o.cor ? 1 : 0);
  return m;
}
const S = (rough, metal, o, extra) => weather(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: rough, metalness: metal, ...extra }), o);
export const MAT = {};
export function materials() {
  Object.assign(MAT, {
    steel: S(.62, .25, { soot: .75, rust: .5, dust: .35, bump: .5 }),
    paint: S(.5, .1, { soot: .55, rust: .28, dust: .3, bump: .3 }),
    bare: S(.34, .85, { soot: .35, rust: .12, dust: .1, bump: .25 }),
    conc: S(.92, 0, { soot: .6, rust: .16, dust: .35, bump: 1, wet: .85 }),
    clad: S(.6, .2, { soot: .8, rust: .24, dust: .1, bump: 1.4, cor: 3 }, { side: THREE.DoubleSide }),
    brick: S(.95, 0, { soot: .45, rust: 0, dust: .1, bump: 1.6 }, { side: THREE.DoubleSide }),
    ground: S(1, 0, { soot: .45, rust: .1, dust: .2, bump: 1.1, dustCol: '#6b5a4c', wet: .9 }),
    rough: S(1, 0, { soot: .5, rust: 0, dust: 0, bump: 3.2 }),
    two: S(.6, .3, { soot: .6, rust: .4, dust: .2, bump: .4 }, { side: THREE.DoubleSide }),
    glass: new THREE.MeshBasicMaterial({ vertexColors: true, fog: true }),
    coil: S(.38, .75, { soot: .3, rust: .05, dust: .05, bump: .15 }),
    far: S(.8, .05, { soot: .55, rust: .3, dust: .1, bump: .5, cor: .45 }),
    lamp: new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }),
  });
}
export const hot = (o = {}) => S(.7, 0, { hot: true, ...o }, { side: o.side ?? THREE.DoubleSide, ...(o.m || {}) });
// colour for the hot material: temperature in °C, flow speed, crust amount
export const tc = (T, v = 0, crust = 1) => [T / 2000, v, crust];
export function clipped(mat, plane) { const m = mat.clone(); m.onBeforeCompile = mat.onBeforeCompile; m.customProgramCacheKey = mat.customProgramCacheKey; m.defines = { ...mat.defines }; m.clippingPlanes = [plane]; m.side = THREE.DoubleSide; m.clipShadows = false; return m; }

/* ---------- builder ---------- */
const C = {}; export const col = (c) => { if (Array.isArray(c)) return c; if (!C[c]) { const q = new THREE.Color(c); C[c] = [q.r, q.g, q.b]; } return C[c]; };
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = V(1, 1, 1), _p = V(0, 0, 0), _a = V(0, 0, 0), _b = V(0, 0, 0), _c = V(0, 0, 0), _d = V(0, 0, 0), _x = V(0, 0, 0), _n = V(0, 0, 0);
const FACES = [[0, 1, 2, 1], [0, 1, 2, -1], [1, 2, 0, 1], [1, 2, 0, -1], [2, 0, 1, 1], [2, 0, 1, -1]];
export class Build {
  constructor() { this.b = {}; this.st = [new THREE.Matrix4()]; this.r = rng(5); this.parts = 0; }
  get M() { return this.st[this.st.length - 1]; }
  at(x, y, z, ry, fn, rx = 0, rz = 0, s = 1) { _q.setFromEuler(_e.set(rx, ry, rz, 'YXZ')); const m = new THREE.Matrix4().compose(V(x, y, z), _q, V(s, s, s)); this.st.push(new THREE.Matrix4().multiplyMatrices(this.M, m)); fn(this); this.st.pop(); return this; }
  buf(mat) { return this.b[mat] ||= { p: [], n: [], u: [], c: [], i: [] }; }
  // unit box through matrix; uv in metres with a random offset per part, so no two parts carry the same dirt
  mbox(mat, c, m, w, h, d) {
    const B = this.buf(mat), k = col(c), M = _m.multiplyMatrices(this.M, m), e = M.elements, ou = this.r() * 40, ov = this.r() * 40, H = [w / 2, h / 2, d / 2], D = [w, h, d]; this.parts++;
    for (const [ax0, ax1, ax2, sg] of [[2, 1, 0, 1], [2, 1, 0, -1], [0, 2, 1, 1], [0, 2, 1, -1], [0, 1, 2, 1], [0, 1, 2, -1]]) {
      const base = B.p.length / 3, nx = e[ax2 * 4] * sg, ny = e[ax2 * 4 + 1] * sg, nz = e[ax2 * 4 + 2] * sg;
      for (const [su, sv] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        const q = [0, 0, 0]; q[ax0] = su * H[ax0]; q[ax1] = sv * H[ax1]; q[ax2] = sg * H[ax2];
        B.p.push(e[0] * q[0] + e[4] * q[1] + e[8] * q[2] + e[12], e[1] * q[0] + e[5] * q[1] + e[9] * q[2] + e[13], e[2] * q[0] + e[6] * q[1] + e[10] * q[2] + e[14]);
        B.n.push(nx, ny, nz); B.u.push(ou + su * D[ax0] / 2, ov + sv * D[ax1] / 2); B.c.push(k[0], k[1], k[2]);
      }
      const f = (ax2 === 2 ? 1 : -1) * sg; if (f > 0) B.i.push(base, base + 1, base + 2, base, base + 2, base + 3); else B.i.push(base, base + 2, base + 1, base, base + 3, base + 2);
    }
    return this;
  }
  box(mat, c, x, y, z, w, h, d, ry = 0, rx = 0, rz = 0) { _q.setFromEuler(_e.set(rx, ry, rz, 'YXZ')); return this.mbox(mat, c, new THREE.Matrix4().compose(_p.set(x, y, z), _q, _s), w, h, d); }
  // box between two points; w across, h along the up side
  _axis(a, b) { _a.set(...a); _b.set(...b); _c.subVectors(_b, _a); const L = _c.length(); _c.divideScalar(L || 1); _x.set(0, 1, 0); if (Math.abs(_c.y) > .999) _x.set(1, 0, 0); _d.crossVectors(_x, _c).normalize(); _x.crossVectors(_c, _d); return new THREE.Matrix4().makeBasis(_d, _x, _c).setPosition((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2).toArray().concat(L); }
  beam(mat, c, a, b, w = .2, h = w) { const r = this._axis(a, b); return this.mbox(mat, c, new THREE.Matrix4().fromArray(r), w, h, r[16]); }
  ibeam(mat, c, a, b, h = .6, w = .3) { const r = this._axis(a, b), m = new THREE.Matrix4().fromArray(r), t = Math.max(.03, h * .07), L = r[16], o = (y) => m.clone().multiply(new THREE.Matrix4().makeTranslation(0, y, 0)); this.mbox(mat, c, o(h / 2 - t / 2), w, t, L); this.mbox(mat, c, o(-h / 2 + t / 2), w, t, L); return this.mbox(mat, c, m, t, h - 2 * t, L); }
  quadgrid(mat, c, nu, nv, fn, o = {}) { // fn(u,v) -> [x,y,z]; smooth normals by differences; colour c or fn(u,v)
    const B = this.buf(mat), base = B.p.length / 3, e = this.M.elements, P = [], ou = o.uv0 ? 0 : this.r() * 40; this.parts++;
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) P.push(fn(i / nu, j / nv));
    const g = (i, j) => P[j * (nu + 1) + i];
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
      const p = g(i, j), i0 = o.loop && i === 0 ? nu - 1 : Math.max(0, i - 1), i1 = o.loop && i === nu ? 1 : Math.min(nu, i + 1), a = g(i0, j), b = g(i1, j), c0 = g(i, Math.max(0, j - 1)), c1 = g(i, Math.min(nv, j + 1));
      let x = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], y = [c1[0] - c0[0], c1[1] - c0[1], c1[2] - c0[2]], n = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]], l = Math.hypot(...n);
      if (l < 1e-9) { const jj = j ? j - 1 : j + 1, a2 = g(i0, jj), b2 = g(i1, jj); x = [b2[0] - a2[0], b2[1] - a2[1], b2[2] - a2[2]]; n = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]]; l = Math.hypot(...n) || 1; } const s = o.flip ? -1 : 1;
      n = n.map((v) => v / l * s);
      B.p.push(e[0] * p[0] + e[4] * p[1] + e[8] * p[2] + e[12], e[1] * p[0] + e[5] * p[1] + e[9] * p[2] + e[13], e[2] * p[0] + e[6] * p[1] + e[10] * p[2] + e[14]);
      B.n.push(e[0] * n[0] + e[4] * n[1] + e[8] * n[2], e[1] * n[0] + e[5] * n[1] + e[9] * n[2], e[2] * n[0] + e[6] * n[1] + e[10] * n[2]);
      const uv = o.uv ? o.uv(i / nu, j / nv, p) : [i / nu * (o.lu || 1), j / nv * (o.lv || 1)]; B.u.push(uv[0] + ou, uv[1] + ou);
      const k = typeof c === 'function' ? c(i / nu, j / nv, p) : col(c); B.c.push(k[0], k[1], k[2]);
    }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = base + j * (nu + 1) + i, b = a + 1, c0 = a + nu + 1, d = c0 + 1; if (o.flip) B.i.push(a, c0, b, b, c0, d); else B.i.push(a, b, c0, b, d, c0); }
    return this;
  }
  cyl(mat, c, a, b, r1, r2 = r1, seg = 12, caps = true) {
    const r = this._axis(a, b), m = new THREE.Matrix4().fromArray(r), L = r[16]; this.st.push(new THREE.Matrix4().multiplyMatrices(this.M, m));
    this.quadgrid(mat, c, seg, 1, (u, v) => { const t = u * Math.PI * 2, R = v ? r2 : r1; return [Math.cos(t) * R, Math.sin(t) * R, (v - .5) * L]; }, { loop: true, lu: Math.PI * 2 * Math.max(r1, r2), lv: L });
    if (caps) { if (r1 > .01) this.disc(mat, c, -L / 2, r1, seg, -1); if (r2 > .01) this.disc(mat, c, L / 2, r2, seg, 1); }
    this.st.pop(); return this;
  }
  disc(mat, c, z, r, seg, s, r0 = 0) { return this.quadgrid(mat, c, seg, 1, (u, v) => { const t = u * Math.PI * 2, R = v ? r : r0; return [Math.cos(t) * R, Math.sin(t) * R, z]; }, { flip: s > 0, uv: (u, v, p) => [p[0], p[1]] }); }
  // surface of revolution about y; profile [[r,y],…]; angles a0..a1 (0 = +x, π/2 = +z)
  lathe(mat, c, prof, o = {}) {
    const seg = o.seg || 32, a0 = o.a0 ?? 0, a1 = o.a1 ?? Math.PI * 2; const sm = o.sharp ? null : 1;
    if (!sm) { for (let i = 0; i < prof.length - 1; i++) this.lathe(mat, typeof c === 'function' ? c : c, [prof[i], prof[i + 1]], { ...o, sharp: false }); return this; }
    const len = [0]; for (let i = 1; i < prof.length; i++) len.push(len[i - 1] + Math.hypot(prof[i][0] - prof[i - 1][0], prof[i][1] - prof[i - 1][1])); const rm = Math.max(...prof.map((p) => p[0]));
    return this.quadgrid(mat, c, seg, prof.length - 1, (u, v) => { const p = prof[Math.round(v * (prof.length - 1))], t = mix(a0, a1, u); return [(o.cx || 0) + Math.cos(t) * p[0], p[1], (o.cz || 0) + Math.sin(t) * p[0]]; }, { loop: Math.abs(a1 - a0 - Math.PI * 2) < 1e-6, flip: !o.inside, uv: (u, v) => [u * (a1 - a0) * rm, len[Math.round(v * (prof.length - 1))]] });
  }
  // pipe through points with rounded bends
  pipe(mat, c, pts, r, seg = 10, bend = 2.2) {
    const P = pts.map((p) => V(...p)), out = [P[0]];
    for (let i = 1; i < P.length - 1; i++) { const a = P[i - 1], p = P[i], b = P[i + 1], k = Math.min(bend * r, a.distanceTo(p) * .48, b.distanceTo(p) * .48), s = p.clone().add(a.clone().sub(p).setLength(k)), e = p.clone().add(b.clone().sub(p).setLength(k)); for (let j = 0; j <= 5; j++) { const t = j / 5; out.push(s.clone().multiplyScalar((1 - t) * (1 - t)).addScaledVector(p, 2 * t * (1 - t)).addScaledVector(e, t * t)); } }
    out.push(P[P.length - 1]); const n = out.length, T = [], N = [], L = [0];
    for (let i = 0; i < n; i++) { T.push(out[Math.min(n - 1, i + 1)].clone().sub(out[Math.max(0, i - 1)]).normalize()); if (i) L.push(L[i - 1] + out[i].distanceTo(out[i - 1])); }
    let nn = Math.abs(T[0].y) < .9 ? V(0, 1, 0) : V(1, 0, 0); for (let i = 0; i < n; i++) { nn = nn.clone().addScaledVector(T[i], -nn.dot(T[i])).normalize(); N.push(nn); }
    return this.quadgrid(mat, c, seg, n - 1, (u, v) => { const i = Math.round(v * (n - 1)), t = u * Math.PI * 2, b = _n.crossVectors(T[i], N[i]), q = out[i], a = Math.cos(t) * r, d = Math.sin(t) * r; return [q.x + N[i].x * a + b.x * d, q.y + N[i].y * a + b.y * d, q.z + N[i].z * a + b.z * d]; }, { loop: true, uv: (u, v) => [u * 6.283 * r, L[Math.round(v * (n - 1))]] });
  }
  ring(mat, c, y, R, r, o = {}) { return this.quadgrid(mat, c, 8, o.seg || 40, (u, v) => { const t = mix(o.a0 ?? 0, o.a1 ?? Math.PI * 2, v), p = u * Math.PI * 2, q = R + Math.cos(p) * r; return [Math.cos(t) * q, y + Math.sin(p) * r, Math.sin(t) * q]; }, { loop: true, lu: 6.28 * r, lv: 6.28 * R }); }
  poly(mat, c, pts, h0, h1) { // prism over a convex xz polygon
    const n = pts.length; for (let i = 0; i < n; i++) { const a = pts[i], b = pts[(i + 1) % n]; this.quadgrid(mat, c, 1, 1, (u, v) => [mix(a[0], b[0], u), v ? h1 : h0, mix(a[1], b[1], u)], { lu: Math.hypot(a[0] - b[0], a[1] - b[1]), lv: h1 - h0 }); }
    const cx = pts.reduce((s, p) => s + p[0], 0) / n, cz = pts.reduce((s, p) => s + p[1], 0) / n;
    return this.quadgrid(mat, c, n, 1, (u, v) => { const p = pts[Math.round(u * n) % n]; return v ? [p[0], h1, p[1]] : [cx, h1, cz]; }, { flip: true, uv: (u, v, p) => [p[0], p[2]] });
  }
  /* --- steelwork --- */
  rail(pts, c = '#b98a1c', h = 1.1) { for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n = Math.max(1, Math.round(L / 1.8)); for (let k = 0; k <= n; k++) { const t = k / n, p = [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)]; this.beam('paint', c, p, [p[0], p[1] + h, p[2]], .05); } for (const q of [h, h * .55]) this.beam('paint', c, [a[0], a[1] + q, a[2]], [b[0], b[1] + q, b[2]], .045); this.beam('steel', '#3b3c3e', [a[0], a[1] + .07, a[2]], [b[0], b[1] + .07, b[2]], .02, .14); } return this; }
  deck(x0, x1, z0, z1, y, o = {}) { const c = o.c || '#4a4c4e'; this.box('steel', c, (x0 + x1) / 2, y - .04, (z0 + z1) / 2, x1 - x0, .08, z1 - z0); for (const z of [z0, z1]) this.ibeam('steel', o.b || '#3d4043', [x0, y - .25, z], [x1, y - .25, z], .35, .16); const n = Math.max(1, Math.round((x1 - x0) / 3)); for (let i = 0; i <= n; i++) this.beam('steel', '#3d4043', [mix(x0, x1, i / n), y - .2, z0], [mix(x0, x1, i / n), y - .2, z1], .1, .22); const r = o.r ?? 'nsew'; if (r.includes('s')) this.rail([[x0, y, z1], [x1, y, z1]]); if (r.includes('n')) this.rail([[x0, y, z0], [x1, y, z0]]); if (r.includes('w')) this.rail([[x0, y, z0], [x0, y, z1]]); if (r.includes('e')) this.rail([[x1, y, z0], [x1, y, z1]]); return this; }
  stair(a, b, w = 1) { const L = Math.hypot(b[0] - a[0], b[2] - a[2]), H = b[1] - a[1], n = Math.max(2, Math.round(Math.abs(H) / .22)), dx = (b[0] - a[0]) / L, dz = (b[2] - a[2]) / L, px = -dz * w / 2, pz = dx * w / 2; for (const s of [-1, 1]) { this.beam('steel', '#3f4245', [a[0] + px * s, a[1], a[2] + pz * s], [b[0] + px * s, b[1], b[2] + pz * s], .06, .28); this.rail([[a[0] + px * s, a[1], a[2] + pz * s], [b[0] + px * s, b[1], b[2] + pz * s]]); } for (let i = 1; i < n; i++) { const t = i / n; this.box('steel', '#55585a', mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t), w, .04, .27, Math.atan2(dx, dz)); } return this; }
  truss(mat, c, a, b, h, o = {}) { const L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n = o.n || Math.max(2, Math.round(L / h)), t = o.t || .18, P = (i, u) => [mix(a[0], b[0], i / n), mix(a[1], b[1], i / n) + u, mix(a[2], b[2], i / n)]; this.beam(mat, c, a, b, t); this.beam(mat, c, P(0, h), P(n, h), t); for (let i = 0; i <= n; i++) { this.beam(mat, c, P(i, 0), P(i, h), t * .6); if (i < n) this.beam(mat, c, i % 2 ? P(i, h) : P(i, 0), i % 2 ? P(i + 1, 0) : P(i + 1, h), t * .6); } return this; }
  gallery(a, b, w, h, o = {}) { // conveyor bridge: two trusses, belt, cover, trestles
    const L = Math.hypot(b[0] - a[0], b[2] - a[2]), px = -(b[2] - a[2]) / L * w / 2, pz = (b[0] - a[0]) / L * w / 2, c = o.c || '#5b5f62';
    for (const s of [-1, 1]) this.truss('steel', c, [a[0] + px * s, a[1], a[2] + pz * s], [b[0] + px * s, b[1], b[2] + pz * s], h, { n: Math.round(Math.hypot(L, b[1] - a[1]) / h / 1.2) });
    this.beam('steel', '#3a3c3e', [a[0], a[1] + .05, a[2]], [b[0], b[1] + .05, b[2]], w, .1); this.beam('rough', o.load || '#5a2b1c', [a[0], a[1] + .75, a[2]], [b[0], b[1] + .75, b[2]], w * .42, .3);
    if (o.cover) { this.beam('clad', o.cover, [a[0], a[1] + h + .1, a[2]], [b[0], b[1] + h + .1, b[2]], w + .5, .12); this.beam('clad', o.cover, [a[0] - px, a[1] + h * .62, a[2] - pz], [b[0] - px, b[1] + h * .62, b[2] - pz], .1, h * .8); this.beam('clad', o.cover, [a[0] + px, a[1] + h * .62, a[2] + pz], [b[0] + px, b[1] + h * .62, b[2] + pz], .1, h * .8); }
    const n = o.legs ?? Math.round(L / 26); for (let i = 0; i <= n; i++) { const t = (i + .5) / (n + 1), x = mix(a[0], b[0], t), y = mix(a[1], b[1], t), z = mix(a[2], b[2], t); if (y > 2) { for (const s of [-1, 1]) this.beam('steel', c, [x + px * s * 1.6, o.y0 || 0, z + pz * s * 1.6], [x + px * s, y, z + pz * s], .35); for (let q = 3; q < y - 2; q += 5) this.beam('steel', c, [x - px * 1.5, q, z - pz * 1.5], [x + px * 1.3, q + 4, z + pz * 1.3], .16); } } return this;
  }
  person(x, y, z, ry = 0, c = '#d8601c', o = {}) { return this.at(x, y, z, ry, (b) => { const l = o.legs || '#27304a', L = (m, k, p, q, r0, r1) => b.cyl(m, k, p, q, r0, r1, 8); L('paint', l, [-.11, .06, .1], [-.1, .9, 0], .075, .1); L('paint', l, [.11, .06, -.12], [.1, .9, 0], .075, .1); for (const [q, w] of [[-.11, .14], [.11, -.08]]) b.box('rough', '#1a1a1a', q, .05, w, .11, .1, .27); b.at(0, .86, 0, 0, (b) => { b.lathe('paint', c, [[.17, 0], [.19, .16], [.21, .42], [.16, .6], [.07, .66]], { seg: 10 }); }); b.at(0, 0, 0, 0, (b) => { for (const y of [1.05, 1.26]) b.lathe('paint', '#d9dbd2', [[.205, y - .02], [.215, y + .02]], { seg: 10 }); }); L('paint', c, [-.21, 1.4, 0], [-.29, 1.12, .05], .075, .06); L('paint', c, [-.29, 1.12, .05], [-.22, .92, .24], .06, .05); L('paint', c, [.21, 1.4, 0], [.3, 1.14, .06], .075, .06); L('paint', c, [.3, 1.14, .06], [.24, 1, .28], .06, .05); L('paint', '#b98a68', [0, 1.48, 0], [0, 1.6, 0], .06, .07); b.at(0, 1.68, .01, 0, (b) => { b.lathe('paint', '#c09372', [[.02, -.12], [.085, -.08], [.1, 0], [.09, .06]], { seg: 10 }); b.lathe('paint', o.hat || '#e9e9e2', [[.15, .02], [.13, .04], [.125, .09], [.08, .15], [.01, .165]], { seg: 12 }); }); if (o.bar) b.beam('steel', '#777', [.26, 1.02, .2], [.8, .55, 3.6], .035); }); }
  // things that stand about in every works: drums, crates, cable reels, beams, barriers, gas bottles
  clutter(x0, x1, z0, z1, n, y = 0, seed = 1) { const r = rng(seed * 97 + 3); for (let i = 0; i < n; i++) { const x = mix(x0, x1, r()), z = mix(z0, z1, r()), k = (r() * 8) | 0, a = r() * 3.14; this.at(x, y, z, a, (b) => {
    if (k === 0) for (let j = 0; j < 4; j++) { b.cyl('paint', ['#2f5b84', '#7a3d28', '#a5821f', '#3f5a4a'][(r() * 4) | 0], [(j % 2) * .64, 0, ((j / 2) | 0) * .64], [(j % 2) * .64, .9, ((j / 2) | 0) * .64], .29, .29, 14); } else if (k === 1) { b.box('rough', '#7d6446', 0, .5, 0, 1.4, .86, 1.1); b.box('rough', '#6a543a', 0, .06, 0, 1.5, .1, 1.2); } else if (k === 2) { for (const s of [-.45, .45]) b.cyl('rough', '#7d6446', [s - .04, .85, 0], [s + .04, .85, 0], .85, .85, 20); b.cyl('rough', '#1a1a1a', [-.42, .85, 0], [.42, .85, 0], .62, .62, 16); } else if (k === 3) for (let j = 0; j < 7; j++) b.ibeam('steel', '#6d4a38', [-3, .2 + ((j / 3) | 0) * .32, (j % 3) * .34], [3, .2 + ((j / 3) | 0) * .32, (j % 3) * .34 + .05], .28, .26); else if (k === 4) for (let j = 0; j < 4; j++) b.box('paint', j % 2 ? '#1d1d1d' : '#c79a1d', -1.5 + j, .45, 0, .98, .9, .12); else if (k === 5) { b.box('steel', '#4b5053', 0, 1, 0, 1.6, 2, .7); b.box('paint', '#7d8488', 0, 1.1, .37, 1.4, 1.5, .04); for (let j = 0; j < 3; j++) b.box('lamp', [[.1, 1, .3], [1.2, .7, .1], [1.2, .1, .05]][j], -.4 + j * .2, 1.7, .4, .06, .06, .03); } else if (k === 6) { b.box('steel', '#6a4a30', 0, .8, 0, 3, 1.4, 1.9); b.box('rough', '#4b3a30', 0, 1.52, 0, 2.7, .12, 1.6); } else for (let j = 0; j < 5; j++) b.cyl('steel', '#5d6265', [-2.6, .16 + (j > 2 ? .28 : 0), (j % 3) * .32 + (j > 2 ? .16 : 0)], [2.6, .16 + (j > 2 ? .28 : 0), (j % 3) * .32 + (j > 2 ? .16 : 0)], .15, .15, 10); }); } return this; }
  line(x0, x1, z, y = .012, c = '#b8952a') { return this.box('paint', c, (x0 + x1) / 2, y, z, x1 - x0, .012, .14); }
  bolts(mat, c, cx, cy, cz, R, n, ax = 'y', s = .09) { for (let i = 0; i < n; i++) { const t = i / n * 6.2832, a = Math.cos(t) * R, b = Math.sin(t) * R; ax === 'y' ? this.box(mat, c, cx + a, cy, cz + b, s, s, s) : ax === 'x' ? this.box(mat, c, cx, cy + a, cz + b, s, s, s) : this.box(mat, c, cx + a, cy + b, cz, s, s, s); } return this; }
  mesh(mats, o = {}) { const out = []; for (const k in this.b) { const B = this.b[k]; if (!B.i.length) continue; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(B.p), 3)); const n = new Int8Array(B.n.length); for (let i = 0; i < n.length; i++) n[i] = clamp(B.n[i], -1, 1) * 127; g.setAttribute('normal', new THREE.BufferAttribute(n, 3, true)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(B.u), 2)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(B.c), 3)); g.setIndex(B.p.length / 3 > 65535 ? new THREE.BufferAttribute(new Uint32Array(B.i), 1) : new THREE.BufferAttribute(new Uint16Array(B.i), 1)); g.computeBoundingSphere(); const m = new THREE.Mesh(g, mats[k] || MAT[k]); m.name = k; const lit = k !== 'glass' && k !== 'lamp' && !mats[k]?.userData.noShadow; m.castShadow = lit && !o.noCast; m.receiveShadow = lit; out.push(m); } this.b = {}; return out; }
}
export function group(b, mats = {}, o) { const g = new THREE.Group(); g.add(...b.mesh(mats, o)); return g; }
export function dyn(fn, mats, o) { const b = new Build(); fn(b); return group(b, mats, o); }

/* ---------- a hall: columns, crane rails, roof trusses, cladding, windows, lamps ---------- */
export function hall(b, x0, x1, z0, z1, H, o = {}) {
  const bay = o.bay || 10, n = Math.round((x1 - x0) / bay), c = o.c || '#4b5054', rc = o.rail || H * .68, y0 = o.y0 || 0, S = o.shell || b;
  if (o.floor !== false) b.box('conc', o.floor || '#5d5a56', (x0 + x1) / 2, y0 - .3, (z0 + z1) / 2, x1 - x0, .6, z1 - z0);
  for (let i = 0; i <= n; i++) {
    const x = mix(x0, x1, i / n);
    for (const z of o.open ? [z0] : [z0, z1]) { const s = z === z0 ? 1 : -1; b.ibeam('steel', c, [x, y0, z + s * .6], [x, y0 + H, z + s * .6], .9, .5); b.ibeam('steel', c, [x, y0, z + s * 1.9], [x, y0 + rc, z + s * 1.9], .6, .4); for (let y = y0 + 1; y < y0 + rc - 2; y += 3) b.beam('steel', c, [x, y, z + s * .8], [x, y + 3, z + s * 1.7], .12); if (i < n && i % 3 === 1) { b.beam('steel', c, [x, y0 + .5, z + s * .5], [x + bay, y0 + rc, z + s * .5], .16); b.beam('steel', c, [x + bay, y0 + .5, z + s * .5], [x, y0 + rc, z + s * .5], .16); } }
    b.truss('steel', c, [x, y0 + H - 1, z0], [x, y0 + H - 1, z1], 2.2, { t: .24, n: Math.round((z1 - z0) / 2.6) });
  }
  for (const z of o.open ? [z0 + 1.9] : [z0 + 1.9, z1 - 1.9]) { b.ibeam('steel', '#6a5b32', [x0, y0 + rc + .5, z], [x1, y0 + rc + .5, z], 1.3, .5); b.beam('bare', '#777', [x0, y0 + rc + 1.2, z], [x1, y0 + rc + 1.2, z], .1, .14); }
  for (let z = z0 + 1; z < z1; z += 4.2) S.beam('steel', c, [x0, y0 + H + 1.3, z], [x1, y0 + H + 1.3, z], .16, .24);
  // cladding with a window band, roof with skylight strips
  const w = o.clad || '#3f454a', lit = o.glass || '#8fa3b0', q = o.glassI ?? .75, gl = col(lit).map((v) => v * q);
  for (const [z, s] of o.open ? [[z0, 1]] : [[z0, 1], [z1, -1]]) { const a = y0 + H * .74, e = y0 + H * .9; S.box('clad', w, (x0 + x1) / 2, (y0 + a) / 2, z, x1 - x0, a - y0, .12); S.box('clad', w, (x0 + x1) / 2, (e + y0 + H + 1.4) / 2, z, x1 - x0, y0 + H + 1.4 - e, .12); for (let x = x0; x < x1 - .1; x += 2) { const pr = .35 + .75 * b.r(); S.box('glass', gl.map((v) => v * pr), x + 1, (a + e) / 2, z, 1.86, e - a - .1, .06); } S.beam('steel', c, [x0, (a + e) / 2, z + s * .06], [x1, (a + e) / 2, z + s * .06], .1); }
  const nz = Math.round((z1 - z0) / 7); for (let i = 0; i < nz; i++) { const za = mix(z0, z1, i / nz), zb = mix(z0, z1, (i + 1) / nz); if (i % 2 === 0) S.box('clad', w, (x0 + x1) / 2, y0 + H + 1.5, (za + zb) / 2, x1 - x0, .1, zb - za, 0); else for (let x = x0; x < x1 - .1; x += bay) { S.box('clad', w, x + 1.2, y0 + H + 1.5, (za + zb) / 2, 2.4, .1, zb - za); S.box('clad', w, x + bay - 1.2, y0 + H + 1.5, (za + zb) / 2, 2.4, .1, zb - za); S.box('glass', gl.map((v) => v * 1.2), x + bay / 2, y0 + H + 1.55, (za + zb) / 2, bay - 4.8, .05, zb - za); } }
  for (let i = 0; i < n; i++) for (const z of [mix(z0, z1, .28), mix(z0, z1, .72)]) { const x = mix(x0, x1, (i + .5) / n), y = y0 + H - 2; b.cyl('steel', '#333', [x, y + .5, z], [x, y, z], .12, .45, 8, false); b.box('lamp', [2.6, 2.1, 1.35], x, y, z, .6, .06, .6); }
  for (const e of o.ends || '') { const x = e === 'e' ? x1 : x0; S.box('clad', w, x, y0 + H * .5 + .7, (z0 + z1) / 2, .14, H + 1.4, z1 - z0); for (let z = z0 + 6; z < z1; z += 7) b.ibeam('steel', c, [x + (e === 'e' ? -.5 : .5), y0, z], [x + (e === 'e' ? -.5 : .5), y0 + H, z], .6, .4); for (let z = z0 + 2; z < z1 - 2; z += 2) { const q2 = .3 + .7 * b.r(); S.box('glass', gl.map((v) => v * q2), x + (e === 'e' ? -.1 : .1), y0 + H * .84, z + 1, .06, H * .12, 1.84); } const gz = (z0 + z1) / 2 + 4; b.box('steel', '#5a5f62', x + (e === 'e' ? -.16 : .16), y0 + 3.6, gz, .1, 7.2, 8); for (let q = 0; q < 6; q++) b.box('steel', '#474c4f', x + (e === 'e' ? -.24 : .24), y0 + .6 + q * 1.2, gz, .1, .1, 8); }
  // services along the back wall
  if (o.pipes !== false) { const z = z0 + 2.6; [['#7d6a22', .28, 6.5], ['#50636f', .36, 7.6], ['#6d3b2a', .2, 8.6], ['#5c6062', .5, 10]].forEach(([k, r, y]) => b.pipe('paint', k, [[x0, y0 + y, z], [x1, y0 + y, z]], r, 8)); for (let x = x0 + 3; x < x1; x += 5) b.beam('steel', c, [x, y0 + 6, z0 + 1], [x, y0 + 6, z0 + 3.4], .14); }
}
export function shafts(g, x0, x1, z0, z1, H, y0 = 0, n = 6, I = .1) { // light falling through the skylights
  const p = [], u = [], r = rng(9); for (let i = 0; i < n; i++) { const x = mix(x0, x1, (i + .5) / n) + r() * 3, w = 3.4, z = mix(z0, z1, .3 + .3 * r()), dz = -H * .34, dx = H * .12; for (const k of [0, 1.6, 3.2]) { const a = [x, y0 + H, z + k], b = [x + w, y0 + H, z + k], c = [x + w + dx + 1.5, y0, z + dz + k], d = [x + dx - 1.5, y0, z + dz + k]; p.push(...a, ...b, ...c, ...a, ...c, ...d); u.push(0, 1, 1, 1, 1, 0, 0, 1, 1, 0, 0, 0); } }
  const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); G.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uT: U.t, uN: { value: TEX.n }, I: { value: I * .8 } }, vertexShader: 'varying vec2 v;varying float d;void main(){v=uv;vec4 p=modelViewMatrix*vec4(position,1.);d=-p.z;gl_Position=projectionMatrix*p;}', fragmentShader: 'varying vec2 v;varying float d;uniform float I,uT;uniform sampler2D uN;void main(){float e=smoothstep(0.,.35,v.x)*(1.-smoothstep(.65,1.,v.x));float n=texture2D(uN,vec2(v.x*.5+uT*.006,v.y*.7+uT*.012)).g;gl_FragColor=vec4(vec3(.62,.74,.86)*I*e*pow(clamp(v.y,0.,1.),.8)*(.45+n)*smoothstep(2.,14.,d),1.);}' });
  const M = new THREE.Mesh(G, m); M.frustumCulled = false; M.renderOrder = 6; g.add(M); return M;
}
export function crane(b, z0, z1, y, x, o = {}) { // bridge crane, two box girders with walkways, trolley
  const c = o.c || '#b78a17'; for (const s of [-1, 1]) { b.box('paint', c, x + s * 2.2, y + 1.1, (z0 + z1) / 2, 1, 2, z1 - z0); b.rail([[x + s * 3.2, y + 1.8, z0 + 1], [x + s * 3.2, y + 1.8, z1 - 1]], '#c9a02a'); b.box('steel', '#444', x + s * 2.95, y + 1.75, (z0 + z1) / 2, .8, .06, z1 - z0); b.beam('bare', '#666', [x + s * 2.2, y + 2.2, z0], [x + s * 2.2, y + 2.2, z1], .12, .16); }
  for (const z of [z0, z1]) { b.box('paint', c, x, y + .6, z, 8, 1.1, .7); for (const s of [-3.2, -2, 2, 3.2]) b.cyl('bare', '#555', [x + s, y + .05, z - .15], [x + s, y + .05, z + .15], .38, .38, 10); }
  b.box('paint', '#dcd8cc', x + 3.6, y - 1.6, z1 - 4, 2, 2.4, 2.4); b.box('glass', [.12, .17, .2], x + 3.6, y - 1.3, z1 - 5.25, 1.7, 1.3, .06);
}
export function trolley(b, c = '#8f6d18') { b.box('paint', c, 0, 2.9, 0, 5.4, .8, 4); b.cyl('steel', '#3c3c3c', [-1.7, 3.7, -1], [1.7, 3.7, -1], .55, .55, 12); b.cyl('steel', '#3c3c3c', [-1.7, 3.7, 1], [1.7, 3.7, 1], .55, .55, 12); b.box('steel', '#555', 2, 3.7, 0, .8, 1, 2.6); }

/* ---------- particles ---------- */
const QUAD = () => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); return g; };
// Sparks (streaks) and grains (lumps): ballistic in the vertex shader. src {x,y,z}+spread, vel +- spread, life
export function spray(o) {
  const n = o.n || 200, g = QUAD(), r = rng(o.seed || 3), a = new Float32Array(n * 4), b = new Float32Array(n * 4), c = new Float32Array(n * 4), sp = o.sp || [.1, .1, .1], sv = o.sv || [1, 1, 1], life = o.life || [.6, 1.6];
  for (let i = 0; i < n; i++) { const L = mix(life[0], life[1], r()), q = o.pts ? o.pts[i % o.pts.length] : [0, 0, 0]; a.set([o.p[0] + q[0] + (r() - .5) * 2 * sp[0], o.p[1] + q[1] + (r() - .5) * 2 * sp[1], o.p[2] + q[2] + (r() - .5) * 2 * sp[2], r()], i * 4); const m = o.burst ? Math.pow(r(), .6) : 1; let vx = r() - .5, vy = r() - .5, vz = r() - .5; if (o.burst) { const l = Math.hypot(vx, vy, vz) || 1; vx /= l; vy /= l; vz /= l; } else { vx *= 2; vy *= 2; vz *= 2; } b.set([o.v[0] + vx * sv[0] * m, o.v[1] + vy * sv[1] * m, o.v[2] + vz * sv[2] * m, L], i * 4); c.set([mix(...(o.size || [.02, .05]), Math.pow(r(), 2)), r(), r(), 0], i * 4); }
  g.setAttribute('a', new THREE.InstancedBufferAttribute(a, 4)); g.setAttribute('b', new THREE.InstancedBufferAttribute(b, 4)); g.setAttribute('c', new THREE.InstancedBufferAttribute(c, 4)); g.instanceCount = n;
  const T = o.T || 1.5, hotc = heatRGB(T), m = new THREE.ShaderMaterial({ side: THREE.DoubleSide, transparent: true, depthWrite: !!o.lump, blending: o.lump ? THREE.NormalBlending : THREE.AdditiveBlending, uniforms: { uT: U.t, uOn: { value: 1 }, uC: { value: new THREE.Vector3(...(o.color ? col(o.color) : hotc)).multiplyScalar(o.I ?? 1) }, uG: { value: o.g ?? -9 }, uS: { value: o.trail ?? .035 }, uF: { value: o.floor ?? -1e3 }, fogColor: { value: new THREE.Color() }, uL: { value: o.lump ? 1 : 0 } },
    vertexShader: `attribute vec4 a,b,c; uniform float uT,uG,uS,uOn,uF,uL; varying vec2 v; varying float k,sd; 
      vec3 P(float t){ vec3 p=a.xyz+b.xyz*t; p.y+=.5*uG*t*t; if(p.y<uF){ p.y=uF+abs(uF-p.y)*.18; } return p; }
      void main(){ float t=fract(uT/b.w+a.w)*b.w; k=1.-t/b.w; sd=c.y; vec4 A=modelViewMatrix*vec4(P(t),1.),B=modelViewMatrix*vec4(P(max(0.,t-uS)),1.); vec2 d=A.xy-B.xy; float l=length(d); d=l>1e-4?d/l:vec2(0.,1.); vec2 q=vec2(-d.y,d.x); float s=uL>.5?c.x:max(c.x,-A.z*.00105); vec4 p=mix(B,A,position.y*.5+.5); if(uL>.5){ float an=c.z*6.+t*5.; p=A; p.xy+=mat2(cos(an),sin(an),-sin(an),cos(an))*position.xy*s*vec2(1.,.75); } else p.xy+=q*position.x*s+d*position.y*s; v=position.xy; gl_Position=step(.001,uOn-c.y+.001)*(projectionMatrix*p); if(uOn<=c.y) gl_Position=vec4(2.,2.,2.,1.); }`,
    fragmentShader: `varying vec2 v; varying float k,sd; uniform vec3 uC; uniform float uL; void main(){ if(uL>.5){ float e=max(abs(v.x)*.8+abs(v.y)*.5,abs(v.y)); if(e>1.) discard; gl_FragColor=vec4(uC*(.55+.6*sd+.25*v.y),1.); } else { float e=1.-abs(v.x); gl_FragColor=vec4(uC*(e*e*(.25+.75*smoothstep(-1.,1.,v.y)))*smoothstep(0.,.35,k)*(.5+sd),1.); } }` });
  const M = new THREE.Mesh(g, m); M.frustumCulled = false; M.renderOrder = o.lump ? 1 : 8; M.on = (v) => { m.uniforms.uOn.value = v; M.visible = v > .001; }; M.u = m.uniforms; return M;
}
// Steam and smoke: soft camera-facing puffs that rise, grow and drift
export function steam(o) {
  const n = o.n || 24, g = QUAD(), r = rng(o.seed || 7), a = new Float32Array(n * 4), b = new Float32Array(n * 4), sp = o.sp || [1, 0, 1];
  for (let i = 0; i < n; i++) { const q = o.pts ? o.pts[i % o.pts.length] : [0, 0, 0]; a.set([o.p[0] + q[0] + (r() - .5) * 2 * sp[0], o.p[1] + q[1] + (r() - .5) * 2 * sp[1], o.p[2] + q[2] + (r() - .5) * 2 * sp[2], (i + r() * .6) / n], i * 4); b.set([r() * 6.28, r(), .7 + .6 * r(), r()], i * 4); }
  g.setAttribute('a', new THREE.InstancedBufferAttribute(a, 4)); g.setAttribute('b', new THREE.InstancedBufferAttribute(b, 4)); g.instanceCount = n;
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: o.add ? THREE.AdditiveBlending : THREE.NormalBlending, uniforms: { uT: U.t, uP: { value: TEX.puff }, uV: { value: V(...(o.v || [0.6, 3, 0])) }, uL: { value: o.life || 8 }, uS: { value: new THREE.Vector2(o.s0 || 1.5, o.s1 || 7) }, uC: { value: new THREE.Vector3(...col(o.color || '#dfe3e6')) }, uB: { value: new THREE.Vector3(...(o.glow || [0, 0, 0])) }, uA: { value: o.a ?? .5 }, uOn: { value: 1 } },
    vertexShader: `attribute vec4 a,b; uniform float uT,uL; uniform vec3 uV; uniform vec2 uS; varying vec2 v,w; varying float k,d; void main(){ k=fract(uT/uL*b.z+a.w); vec3 p=a.xyz+uV*uL*k*(1.-.35*k)+vec3(sin(b.x+k*4.),0.,cos(b.x*1.7+k*3.))*uS.y*.22*k; vec4 q=modelViewMatrix*vec4(p,1.); float s=mix(uS.x,uS.y,sqrt(k))*(.7+.6*b.y),an=b.x+k*(b.y-.5)*2.2; q.xy+=mat2(cos(an),sin(an),-sin(an),cos(an))*position.xy*s; d=-q.z; v=position.xy*.5+.5; w=position.xy; gl_Position=projectionMatrix*q; }`,
    fragmentShader: `varying vec2 v,w; varying float k,d; uniform sampler2D uP; uniform vec3 uC,uB; uniform float uA,uOn; void main(){ float a=texture2D(uP,v).a*uA*uOn*smoothstep(0.,.12,k)*pow(1.-k,1.2)*smoothstep(1.5,9.,d); vec3 c=uC*(${(1 - (o.sh ?? .28)).toFixed(2)}+${(o.sh ?? .28).toFixed(2)}*w.y)+uB*(1.-k)*(1.-k); gl_FragColor=vec4(${o.add ? 'c*a,1.' : 'c,a'}); }` });
  const M = new THREE.Mesh(g, m); M.frustumCulled = false; M.renderOrder = 5; M.on = (v) => { m.uniforms.uOn.value = v; M.visible = v > .002; }; M.u = m.uniforms; return M;
}
// Falling water or a flame sheet: planes with running streaks
export function sheet(o) {
  const b = new Build(); (o.quads || []).forEach(([a, c]) => b.quadgrid('w', [1, 1, 1], 1, 1, (u, v) => [mix(a[0], c[0], u), mix(a[1], c[1], v), mix(a[2], c[2], u)], { uv: (u, v) => [u * Math.hypot(c[0] - a[0], c[2] - a[2]), v], uv0: true }));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: o.flame ? THREE.AdditiveBlending : THREE.NormalBlending, uniforms: { uT: U.t, uN: { value: TEX.n }, uC: { value: new THREE.Vector3(...(o.rgb || [.75, .85, .92])) }, uA: { value: o.a ?? .5 }, uOn: { value: 1 }, uV: { value: o.speed || 1.4 } }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: o.flame ? 'varying vec2 v;uniform sampler2D uN;uniform vec3 uC;uniform float uT,uA,uV,uOn;void main(){float n=texture2D(uN,vec2(v.x*.23,v.y*.35-uT*uV*.5)).g*.6+texture2D(uN,vec2(v.x*.6+.3,v.y*.8-uT*uV)).r*.5;float f=smoothstep(v.y*.9+.05,v.y*.9+.5,n);gl_FragColor=vec4(uC*f*uA*uOn*(1.2-v.y),1.);}' : 'varying vec2 v;uniform sampler2D uN;uniform vec3 uC;uniform float uT,uA,uV,uOn;void main(){float n=texture2D(uN,vec2(v.x*.9,v.y*.12+uT*uV*.35)).a*.6+texture2D(uN,vec2(v.x*2.3+.3,v.y*.2+uT*uV*.6)).a*.6;gl_FragColor=vec4(uC,uA*uOn*smoothstep(.35,.95,n)*(1.-.45*(1.-v.y)));}' });
  const M = b.mesh({ w: m })[0]; M.castShadow = M.receiveShadow = false; M.renderOrder = 4; M.on = (v) => { m.uniforms.uOn.value = v; M.visible = v > .002; }; M.u = m.uniforms; return M;
}
export function glow(x, y, z, s, T, I = 1) { const c = heatRGB(T), m = new THREE.SpriteMaterial({ map: TEX.glow, color: new THREE.Color(c[0] * I, c[1] * I, c[2] * I), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }), q = new THREE.Sprite(m); q.position.set(x, y, z); q.scale.setScalar(s); q.renderOrder = 7; q.base = m.color.clone(); q.on = (v) => { m.color.copy(q.base).multiplyScalar(v); q.visible = v > .002; }; return q; }
// Heap of ore or coal: a ridge with the angle of repose and conical ends
export function heap(b, c, x0, x1, z, w, h, seed = 1, o = {}) { const r = rng(seed), ph = [...Array(8)].map(() => r() * 6.28), nx = o.nx || 90, f = (x, q) => Math.sin(x * .31 + ph[0]) * .5 + Math.sin(x * .83 + ph[1] + q) * .35 + Math.sin(x * 1.9 + ph[2] - q * 2) * .16 + Math.sin(q * 5 + x * .6 + ph[3]) * .22; b.quadgrid('rough', (u, v, p) => { const k = .78 + .3 * f(p[0] * 1.7, p[2] * .5) * .6 + .1 * p[1] / h, q = col(c); return [q[0] * k, q[1] * k, q[2] * k]; }, nx, 22, (u, v) => { const x = mix(x0, x1, u), e = Math.min(1, Math.min(x - x0, x1 - x) / (w / 2)), s = v * 2 - 1, zz = s * w / 2 * Math.max(.02, Math.sqrt(Math.max(0, 1 - (1 - e) * (1 - e)))), top = Math.max(0, h * (1 - Math.max(Math.abs(s) * 1, 0)) * 1.0) * Math.min(1, e * 1.25); const y = Math.min(top, h * .93) + (top > .2 ? f(x, s * 3) * h * .045 : 0); return [x, Math.max(-.05, y), z + zz]; }, { flip: true, uv: (u, v, p) => [p[0], p[2] + p[1] * .7] }); }
