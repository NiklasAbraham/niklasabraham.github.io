// Picture pipeline: HDR scene with MSAA, ambient occlusion from depth, bloom from what is hotter than white, filmic curve.
import * as THREE from 'three';
const VS = 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }';
export class Post {
  constructor(r, tier) {
    this.r = r; this.tier = tier; this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.sc = new THREE.Scene(); this.q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.q.frustumCulled = false; this.sc.add(this.q);
    const H = { type: THREE.HalfFloatType, depthBuffer: false }, M = (fs, u) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms: u, depthTest: false, depthWrite: false });
    this.main = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: tier > 0 ? 4 : 2 }); if (tier > 0) { this.main.depthTexture = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType); }
    this.ao = new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false }); this.ao2 = new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false });
    this.N = 5; this.dn = []; this.up = []; for (let i = 0; i < this.N; i++) { this.dn.push(new THREE.WebGLRenderTarget(4, 4, H)); this.up.push(new THREE.WebGLRenderTarget(4, 4, H)); }
    this.mAO = M(`varying vec2 v; uniform sampler2D tD; uniform vec2 uK,uP; uniform vec2 uR;
      float Z(vec2 u){ float d=texture2D(tD,u).x; return uP.x*uP.y/(uP.y-d*(uP.y-uP.x)); } vec3 P(vec2 u){ float z=Z(u); return vec3((u*2.-1.)*uK*z,-z); }
      void main(){ vec3 p=P(v); if(-p.z>uP.y*.6){ gl_FragColor=vec4(1.); return; } vec2 e=uR;
        vec3 a=P(v+vec2(e.x,0.))-p,b=p-P(v-vec2(e.x,0.)),c=P(v+vec2(0.,e.y))-p,d=p-P(v-vec2(0.,e.y)); vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
        float ph=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832,o=0.;
        for(int i=0;i<12;i++){ float f=(float(i)+.5)/12.,R=.25+5.*f*f,an=ph+float(i)*2.39996; vec2 s=vec2(cos(an),sin(an))*R*.5/(uK*-p.z); s=clamp(s,-.22,.22); vec3 q=P(v+s)-p; float l=dot(q,q); o+=max(0.,dot(n,q)/sqrt(l+1e-4)-.1)/(1.+l/(R*R)); }
        o=clamp(1.-o*.24,0.,1.); gl_FragColor=vec4(o*o,clamp(-p.z/200.,0.,1.),0.,1.); }`, { tD: { value: null }, uK: { value: new THREE.Vector2() }, uP: { value: new THREE.Vector2() }, uR: { value: new THREE.Vector2() } });
    this.mBl = M(`varying vec2 v; uniform sampler2D t; uniform vec2 uR; void main(){ vec2 c=texture2D(t,v).xy; float s=0.,w=0.; for(int i=-2;i<2;i++) for(int j=-2;j<2;j++){ vec2 q=texture2D(t,v+(vec2(float(i),float(j))+.5)*uR).xy; float k=max(.001,1.-abs(q.y-c.y)*60.); s+=q.x*k; w+=k; } gl_FragColor=vec4(s/w,c.y,0.,1.); }`, { t: { value: null }, uR: { value: new THREE.Vector2() } });
    this.mDn = M(`varying vec2 v; uniform sampler2D t; uniform vec2 uR; uniform float uF; vec3 g(vec2 o){ vec3 c=texture2D(t,v+o*uR).rgb; c=vec3(c.r>=0.?min(c.r,24.):0.,c.g>=0.?min(c.g,24.):0.,c.b>=0.?min(c.b,24.):0.); if(uF>.5){ float l=max(c.r,max(c.g,c.b)); c*=smoothstep(1.05,2.2,l); c/=1.+l*.12; } return c; } void main(){ gl_FragColor=vec4(g(vec2(0.))*.25+(g(vec2(1.,1.))+g(vec2(-1.,1.))+g(vec2(1.,-1.))+g(vec2(-1.,-1.)))*.125+(g(vec2(1.,0.))+g(vec2(-1.,0.))+g(vec2(0.,1.))+g(vec2(0.,-1.)))*.0625,1.); }`, { t: { value: null }, uR: { value: new THREE.Vector2() }, uF: { value: 0 } });
    this.mUp = M(`varying vec2 v; uniform sampler2D t,b; uniform vec2 uR; uniform float uW; void main(){ vec3 s=vec3(0.); for(int i=-1;i<2;i++) for(int j=-1;j<2;j++) s+=texture2D(b,v+vec2(float(i),float(j))*uR).rgb*(i==0?2.:1.)*(j==0?2.:1.); gl_FragColor=vec4(texture2D(t,v).rgb+s/16.*uW,1.); }`, { t: { value: null }, b: { value: null }, uR: { value: new THREE.Vector2() }, uW: { value: 1 } });
    this.mOut = M(`varying vec2 v; uniform sampler2D tC,tB,tA; uniform float uE,uB,uAO,uS,uV,uG; uniform vec2 uR;
      vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
      void main(){ vec3 c=texture2D(tC,v).rgb; float l=max(c.r,max(c.g,c.b)); float a=mix(1.,texture2D(tA,v).x,uAO); c*=mix(a,1.,smoothstep(.7,1.6,l)); c+=texture2D(tB,v).rgb*uB; c*=uE; c=aces(c*.82);
        float y=dot(c,vec3(.3,.6,.1)); c=mix(vec3(y),c,1.06); vec2 q=v-.5; c*=1.-uV*dot(q,q)*1.1; c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));
        float g=fract(sin(dot(gl_FragCoord.xy+uS,vec2(12.9898,78.233)))*43758.5453)-.5; gl_FragColor=vec4(c+g*uG,1.); }`, { tC: { value: null }, tB: { value: null }, tA: { value: null }, uE: { value: 1 }, uB: { value: .42 }, uAO: { value: tier > 0 ? .92 : 0 }, uS: { value: 0 }, uV: { value: .55 }, uG: { value: .014 }, uR: { value: new THREE.Vector2() } });
  }
  size(w, h) { this.w = w; this.h = h; this.main.setSize(w, h); const a = w >> 1, b = h >> 1; this.ao.setSize(a, b); this.ao2.setSize(a, b); let x = a, y = b; for (let i = 0; i < this.N; i++) { this.dn[i].setSize(Math.max(2, x), Math.max(2, y)); this.up[i].setSize(Math.max(2, x), Math.max(2, y)); x >>= 1; y >>= 1; } }
  pass(m, t) { this.q.material = m; this.r.setRenderTarget(t); this.r.render(this.sc, this.cam); }
  render(scene, cam, exposure) {
    const r = this.r; r.setRenderTarget(this.main); r.render(scene, cam); this.info = { calls: r.info.render.calls, tris: r.info.render.triangles };
    const au = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false;
    if (this.tier > 0) { const u = this.mAO.uniforms, t = Math.tan(cam.fov * Math.PI / 360); u.tD.value = this.main.depthTexture; u.uK.value.set(t * cam.aspect, t); u.uP.value.set(cam.near, cam.far); u.uR.value.set(2 / this.w, 2 / this.h); this.pass(this.mAO, this.ao); this.mBl.uniforms.t.value = this.ao.texture; this.mBl.uniforms.uR.value.set(2 / this.w, 2 / this.h); this.pass(this.mBl, this.ao2); }
    let src = this.main; for (let i = 0; i < this.N; i++) { const u = this.mDn.uniforms; u.t.value = src.texture; u.uR.value.set(1 / src.width, 1 / src.height); u.uF.value = i ? 0 : 1; this.pass(this.mDn, this.dn[i]); src = this.dn[i]; }
    let b = this.dn[this.N - 1]; for (let i = this.N - 2; i >= 0; i--) { const u = this.mUp.uniforms; u.t.value = this.dn[i].texture; u.b.value = b.texture; u.uR.value.set(1 / b.width, 1 / b.height); u.uW.value = .85; this.pass(this.mUp, this.up[i]); b = this.up[i]; }
    const o = this.mOut.uniforms; o.tC.value = this.main.texture; o.tB.value = b.texture; o.tA.value = this.ao2.texture; o.uE.value = exposure; o.uS.value = (o.uS.value + 1.37) % 61; this.pass(this.mOut, null); r.shadowMap.autoUpdate = au;
  }
}
