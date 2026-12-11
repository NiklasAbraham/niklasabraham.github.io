// A shop drum roaster (~15 kg batch, Probat / Giesen style), cut open by a vertical plane through the drum
// axis: gas burner rail under a rotating drum with mixing paddles and a tumbling bean bed, the bean-mass
// probe and the exhaust-air probe, the hopper with its slide gate, the faceplate with sight glass, trier and
// drop door, the exhaust duct to a chaff cyclone, and the round cooling tray with stirring arms and a
// perforated floor. A roast curve under the drawing is the slider: one ~11 min medium roast plus cooling.
//   node build.mjs           -> assets/coffee-article/anatomy/roaster-light.html (light only, BRIEF.md)
//   node build.mjs --audit   -> geometry audit
//   node build.mjs --fig="Fig 7"
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as k from "/home/niklas/.claude/skills/anatomy/kit/iso-kit.mjs";
import * as G from "/home/niklas/.claude/skills/anatomy/kit/lathe.mjs";
import { tubePieces, tubeSvg } from "/home/niklas/.claude/skills/anatomy/kit/tube.mjs";
import * as A from "/home/niklas/.claude/skills/anatomy/kit/audit.mjs";
import { kitScript } from "/home/niklas/.claude/skills/anatomy/scripts/inline-kit.mjs";
import * as M from "./model.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..", "..", "..", "..");
const OUT = join(ROOT, "assets", "coffee-article", "anatomy");
const FIG = (process.argv.find((a) => a.startsWith("--fig=")) || "--fig=The roaster").slice(6);

// ---------- camera ----------
const AZIMUTH = 60;
const ELEVATION = 30;
const W = 640;

// ---------- world plan (1 unit ≈ 1 cm; the machine is to scale only roughly, beans are drawn ~2× size) ----------
const PLATE = { x: -114, y: -48, w: 244, d: 96, r: 10 };
const PLATE_H = 6;
const FOOT_H = 4;
const HOUS = { x0: -50, x1: 32, y0: -40, z0: 14, z1: 120, wall: 4, roof: 6, floor: 4 };
const FP = { x0: 32, x1: 37, y0: -42, y1: 14, z0: 14, z1: 124 }; // faceplate, cut at y = 14 so the drum shows
const DR = { zc: 65, r: 31, t: 1.2, x0: -42, x1: 28 }; // drum: axis along x at y = 0
const RIN = DR.r - DR.t;
const BURN = { y: -8, z: 24, r: 2.2, x0: -40 };
const PROBE = { z: 37, x0: 10 }; // bean-mass probe tip, in the cut plane
const DOOR = { y: 0, z: 59, r: 13 };
const GLASS = { y: 0, z: 90, r: 5.5 };
const TRIER = { y: -15, z: 86 };
const PANEL = { y0: -40, y1: -21, z0: 98, z1: 116 };
const HOP = { x: 12, y: -18, b: 6, t: 17, z0: 127, z1: 152 };
const GATE = { z0: 124, z1: 127 };
const CY = { x: -86, y: -22, rBin: 11, rCone0: 4, r: 15, zBin: [2, 46], zNeck: [46, 54], zCone: [54, 114], zCyl: [114, 158] };
const TRAY = { x: 88, y: 4, r: 34, z0: 22, floor: 25, z1: 32, arms: 3 };
const CHUTE = { x0: 37, z0: 44, x1: 59, z1: 35.5, half: 7 };
const DUCT = { x: -34, y: -22, r: 5.5, z: 150 };

// ---------- projection ----------
const FIT = [
  ...k.boxCorners(PLATE, -PLATE_H - FOOT_H, 0), [CY.x, CY.y, 190], [HOP.x - HOP.t, HOP.y - HOP.t, HOP.z1 + 2], [HOP.x + HOP.t, HOP.y + HOP.t, HOP.z1],
];
const P = (() => {
  const unit = { origin: [0, 0], scale: 1, azimuth: AZIMUTH, elevation: ELEVATION };
  const pts = FIT.map((p) => k.iso(p, unit));
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const pad = 8;
  const scale = (W - pad * 2) / (Math.max(...xs) - Math.min(...xs));
  return { origin: [pad - Math.min(...xs) * scale, 14 - Math.min(...ys) * scale], scale, azimuth: AZIMUTH, elevation: ELEVATION, _h: (Math.max(...ys) - Math.min(...ys)) * scale + 14 + 10 };
})();
const H = Math.ceil(P._h);
const V = G.viewOf(P);
const L = G.lightOf(P);
const KS = G.scaleOf(P);
const at = (p) => k.iso(p, P);
const S = (paths, style) => k.solidSvg(paths, style);
const Ln = (d, style) => k.lineSvg(d, style);
const Dots = (points, style) => k.dotsSvg(points, style);
const path3 = (points, closed = false) => k.pathOf(points.map(at), closed);
const f2 = (v) => Math.round(v * 100) / 100;
const UP = [0, 0, 1];
const X = [1, 0, 0];
const Y = [0, 1, 0];

const R = A.recorder(P);
const record = R.solid;
function put(name, ref, svg, shapes = [], { bias = 0, attrs = "", ...rest } = {}) {
  return R.put({ name: R.nameFor(name), at: ref, bias, svg, shapes, piece: "roaster", attrs, ...rest });
}

// ---------- helpers that draw and record ----------
function box(name, [x0, y0, z0], [x1, y1, z1], style = {}, { r = 0.4, steps = 2, bevel = 0, extra = "", inner = "", bias = 0, attrs = "" } = {}) {
  const plan = { x: x0, y: y0, w: x1 - x0, d: y1 - y0, r };
  const shape = record(A.slab(plan, z0, z1 - z0, { name }, steps));
  put(name, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], S(k.slabOf(plan, z0, z1 - z0, P, steps, bevel), { tone: "mid", ...style, inner }) + extra, [shape], { bias, attrs });
  return shape;
}
function cyl(name, cx, cy, r, z0, z1, style = {}, { extra = "", inner = "", bias = 0, steps = 32, bevel = 0, attrs = "" } = {}) {
  const shape = record(A.cylinder(cx, cy, r, z0, z1 - z0, { name }));
  put(name, [cx, cy, (z0 + z1) / 2], S(k.cylinder(cx, cy, r, z0, z1 - z0, P, steps, bevel), { tone: "mid", ...style, inner }) + extra, [shape], { bias, attrs });
  return shape;
}
function turned(name, F, profile, style = {}, { extra = "", inner = "", bias = 0, smooth, owner, seated, cut, attrs = "" } = {}) {
  const paths = G.solidOf(profile, F, P, smooth !== undefined ? { smooth } : {});
  const mid = (profile[0][0] + profile[profile.length - 1][0]) / 2;
  const shape = record(A.solid(F, profile, { name, owner, seated, cut }));
  put(name, G.add3(F.o, G.mul3(F.a, mid)), S(paths, { tone: "mid", ...style, inner }) + extra, [shape], { bias, attrs });
  return shape;
}
const disc = (name, F, s0, s1, r, style = {}, options = {}) => turned(name, F, [[s0, r], [s1, r]], style, options);
// a convex solid from its corner points (hull) with faces: hopper, chute
function hullSolid(faces) {
  const all = faces.flat();
  const c = all.reduce((s, p) => G.add3(s, p), [0, 0, 0]).map((v) => v / all.length);
  const buckets = [[], [], [], [], []];
  const edges = new Map();
  for (const face of faces) {
    let n = G.unit3(G.cross3(G.sub3(face[1], face[0]), G.sub3(face[2], face[0])));
    const fc = face.reduce((s, p) => G.add3(s, p), [0, 0, 0]).map((v) => v / face.length);
    if (G.dot3(n, G.sub3(fc, c)) < 0) n = G.mul3(n, -1);
    if (G.dot3(n, V) <= 1e-6) continue;
    buckets[G.bandOf(G.dot3(n, L))].push(path3(face, true));
    face.forEach((p, i) => {
      const q = face[(i + 1) % face.length];
      const key = [p, q].map((v) => v.map((x) => x.toFixed(3)).join(",")).sort().join("|");
      edges.set(key, [(edges.get(key)?.[0] ?? 0) + 1, p, q]);
    });
  }
  const hull = G.hullOf(all.map(at));
  const crease = [...edges.values()].filter(([n]) => n === 2).map(([, p, q]) => path3([p, q])).join("");
  return { fill: k.pathOf(hull, true), outline: k.pathOf(hull, true), crease, top: buckets[4].join(""), shades: buckets.slice(0, 4).map((l) => l.join("")) };
}
function flangeAt(name, centre, axis, r, thick, { bolts = 0, tone = "mid", owner, bias = 0 } = {}) {
  const F = G.frameAlong(centre, axis);
  const towards = G.dot3(F.a, V) > 0 ? thick / 2 : -thick / 2;
  const face = Math.abs(G.dot3(F.a, V)) > 0.15 && bolts ? Dots(G.dotsOf(F, towards, r * 0.74, bolts, P, { all: true }), { size: 0.38, tone: "lo" }) : "";
  put(name, centre, S(G.disc(-thick / 2, thick / 2, r, F, P), { tone }) + face, [record(A.disc(F, -thick / 2, thick / 2, r, { name, owner }))], { bias });
}
function pad(name, hosts, point, outward, a, h, style = {}) {
  hosts = [hosts].flat();
  const inside = (p) => hosts.some((shape) => A.sdf(shape, p) < 0);
  const axis = G.unit3(outward);
  const F = G.frameAlong(point, axis);
  const start = (angle) => {
    let lo = -2.5 * a;
    let hi = h;
    if (!inside(G.pointOf(F, lo, a, angle))) return 0;
    for (let step = 0; step < 40; step++) {
      const mid = (lo + hi) / 2;
      if (inside(G.pointOf(F, mid, a, angle))) lo = mid;
      else hi = mid;
    }
    return hi;
  };
  const low = Math.min(...Array.from({ length: 48 }, (_, index) => start((index / 48) * Math.PI * 2)));
  put(name, G.add3(point, G.mul3(axis, h / 2)), S(G.saddleOf(F, a, start, h, P), { tone: "mid", ...style }), [record(A.disc(F, low - 0.05, h, a, { name, seated: true, cut: hosts }))], { bias: 0.05 });
  return G.add3(point, G.mul3(axis, h));
}
function pipe(name, control, r, { bend = 2.6, flanges = [true, true], flangeR = 1.45, bands = [], ends = [true, true], cls = "", maxLength = 24, bias = 0, touch } = {}) {
  const line = G.fillet(control, Math.max(r * bend, 3), 10, { P, tube: r });
  const total = G.pathLength(line);
  const collars = [];
  [[0, -1], [total, 1]].forEach(([along, sign], index) => {
    if (!flanges[index]) return;
    const thick = Math.max(0.8, r * 0.4);
    const tangent = G.tangentAlong(line, along);
    collars.push({ kind: "flange", centre: G.add3(G.pointAlong(line, along), G.mul3(tangent, (-sign * thick) / 2)), tangent, radius: r * flangeR, thick, gap: sign < 0 ? [0, thick] : [total - thick, total] });
  });
  for (const share of bands) {
    const thick = Math.max(0.7, r * 0.45);
    const along = total * share;
    collars.push({ kind: "band", centre: G.pointAlong(line, along), tangent: G.tangentAlong(line, along), radius: r * 1.22, thick, gap: [along - thick / 2, along + thick / 2] });
  }
  const gaps = collars.map(({ gap }) => gap);
  R.route(name, line, r, { owner: name, gaps, ends, touch, rims: [0, 1].map((i) => (flanges[i] ? r * flangeR : r)), piece: "roaster" });
  tubePieces(line, r, P, { maxLength, spacing: Math.max(1.2, Math.min(4, r * 1.3)), gaps }).forEach((piece, index) => {
    const svg = tubeSvg(piece, { tone: "hi" });
    put(`${name}:${index}`, piece.mid, cls ? svg.replace('<g class="tb', `<g class="${cls} tb`) : svg, [A.tube(piece.points, piece.radii)], { bias, route: name, chunk: index });
  });
  collars.forEach(({ kind, centre, tangent, radius, thick }, index) =>
    flangeAt(`${name}.${kind}${index}`, centre, tangent, radius, thick, { bolts: kind === "flange" && r > 3 ? 8 : 0, owner: name, tone: kind === "band" ? "lo" : "mid" }));
  return line;
}

// ---------- the floor plate (static back layer) ----------
const back = [];
back.push(`<path class="iso-halo" d="${k.haloOf(PLATE, -PLATE_H - FOOT_H, PLATE_H, P)}"/>`);
const byDepth = (points) => [...points].sort((a, b) => k.depthOf([a[0], a[1], 0], P) - k.depthOf([b[0], b[1], 0], P));
for (const [x, y] of byDepth(k.corners(PLATE, 16))) {
  back.push(S(k.cylinder(x, y, 6, -PLATE_H - FOOT_H, 1.4, P, 28), { tone: "lo" }));
  back.push(S(k.cylinder(x, y, 4.6, -PLATE_H - FOOT_H + 1.4, FOOT_H - 1.4, P, 28), { tone: "mid" }));
}
back.push(S(k.slabOf(PLATE, -PLATE_H, PLATE_H, P, 8, 1.4), { tone: "mid", inner: Ln(k.sideSeam(PLATE, -3, P, 8), { tone: "faint" }) }));
back.push(Ln(k.planOutline(k.insetPlan(PLATE, 5), 0, P), { tone: "lo" }));
const plateScrews = k.corners(PLATE, 9);
back.push(Ln(plateScrews.map(([x, y]) => k.ring(x, y, 2, 0, P, 16)).join(""), { tone: "lo" }));
back.push(Dots(plateScrews.map(([x, y]) => at([x, y, 0])), { size: 0.5 }));
record(A.slab(PLATE, -PLATE_H, PLATE_H, { name: "stand.plate", ground: true }, 8));
{ // label plate, front left of the floor plate
  const label = { x: -104, y: 27, w: 40, d: 13, r: 1.4 };
  back.push(S(k.slabOf(label, 0, 0.8, P, 4), { tone: "lo" }));
  back.push(Ln(k.planOutline(k.insetPlan(label, 1.5), 0.8, P, 4), { tone: "faint" }));
  back.push(k.faceTextSvg(k.topMatrix([label.x + 4.5, label.y + 5.8], 0.8, P, "x"), "15 kg drum", { size: 3.6, tone: "mid" }));
  back.push(Ln([[label.x + 4.5, label.y + 9, 26], [label.x + 4.5, label.y + 11, 18]].map(([x, y, len]) => k.lineOnTop([x, y], [x + len, y], 0.8, P)).join(""), { tone: "lo", free: true }));
  back.push(Dots([at([label.x + label.w - 3, label.y + 3, 0.8]), at([label.x + label.w - 3, label.y + label.d - 3, 0.8])], { size: 0.45 }));
}

// ---------- roaster: legs, housing (cut at y = 0), faceplate ----------
for (const [x, y] of [[HOUS.x0 + 4, HOUS.y0 + 4], [HOUS.x0 + 4, FP.y1 - 4], [HOUS.x1 - 4, HOUS.y0 + 4], [HOUS.x1 - 4, FP.y1 - 4]]) {
  cyl("leg.pad", x, y, 4.2, 0, 1.4, { tone: "lo" }, { steps: 24 });
  cyl("leg", x, y, 2.6, 1.4, HOUS.z0, { tone: "mid" }, { steps: 20, inner: Ln(k.sideArc(x, y, 2.6, 4, P, 12), { tone: "faint" }) });
}
const zf = HOUS.z0 + HOUS.floor; // inside floor level
box("hous.floor", [HOUS.x0, HOUS.y0, HOUS.z0], [HOUS.x1, FP.y1, zf], { tone: "mid" }, { r: 1, steps: 3, bevel: 0.6 });
// cut faces show the double wall: two sheets and the insulation between (hatched band)
const cutBand = (pts) => `<path class="rs-insul" d="${path3(pts, true)}"/>`;
box("hous.back", [HOUS.x0, HOUS.y0, zf], [HOUS.x1, HOUS.y0 + HOUS.wall, HOUS.z1 - HOUS.roof], { tone: "mid" }, {
  inner: Ln([40, 70, 100].map((z) => path3([[HOUS.x0 + HOUS.wall, HOUS.y0 + HOUS.wall, z], [HOUS.x1, HOUS.y0 + HOUS.wall, z]])).join(""), { tone: "faint" }),
});
box("hous.rear", [HOUS.x0, HOUS.y0 + HOUS.wall, zf], [HOUS.x0 + HOUS.wall, 0, HOUS.z1 - HOUS.roof], { tone: "mid" }, {
  extra: cutBand([[HOUS.x0 + 1, 0, zf + 0.6], [HOUS.x0 + HOUS.wall - 1, 0, zf + 0.6], [HOUS.x0 + HOUS.wall - 1, 0, HOUS.z1 - HOUS.roof], [HOUS.x0 + 1, 0, HOUS.z1 - HOUS.roof]]),
});
box("hous.roof", [HOUS.x0, HOUS.y0, HOUS.z1 - HOUS.roof], [HOUS.x1, 0, HOUS.z1], { tone: "mid" }, {
  bevel: 0.5,
  extra: cutBand([[HOUS.x0 + 1, 0, HOUS.z1 - HOUS.roof + 1.2], [HOUS.x1, 0, HOUS.z1 - HOUS.roof + 1.2], [HOUS.x1, 0, HOUS.z1 - 1.2], [HOUS.x0 + 1, 0, HOUS.z1 - 1.2]]) +
    Dots([-44, -20, 4, 26].map((x) => at([x, HOUS.y0 + 3, HOUS.z1])), { size: 0.45 }),
});

// ---------- the drum, cut open (one item, painted back to front inside) ----------
const yz = (phi, r) => [r * Math.sin(phi), DR.zc - r * Math.cos(phi)]; // phi = 0 at the bottom, < 0 toward the back
const D2R = Math.PI / 180;
function drumSvg() {
  const o = [];
  const N = 36;
  // rear end plate, inner face (+x), perforated: hot air comes in through it
  const rear = [];
  for (let i = 0; i <= N; i++) { const phi = -Math.PI + (Math.PI * i) / N; const [y, z] = yz(phi, RIN); rear.push([DR.x0, y, z]); }
  o.push(`<path class="iso-shade rs-in" data-shade="${G.toneOf(X, P)}" d="${path3(rear, true)}"/>`);
  const holes = [];
  for (let y = -RIN + 3; y < -1.5; y += 3.2) for (let z = DR.zc - RIN + 3; z < DR.zc + RIN - 2; z += 3.2) {
    if (Math.hypot(y, z - DR.zc) < RIN - 2.5) holes.push(at([DR.x0 + 0.05, y, z]));
  }
  o.push(Dots(holes, { size: 0.42, tone: "lo" }));
  o.push(Ln(path3(rear, true), { tone: "mid" }));
  // inner shell strips (inner faces we can see), then the live paddles, bed and beans
  for (let i = 0; i < N; i++) {
    const p0 = -Math.PI + (Math.PI * i) / N, p1 = -Math.PI + (Math.PI * (i + 1)) / N, pm = (p0 + p1) / 2;
    const nIn = [0, -Math.sin(pm), Math.cos(pm)];
    if (G.dot3(nIn, V) <= 0) continue;
    const [ya, za] = yz(p0, RIN), [yb, zb] = yz(p1, RIN);
    o.push(`<path class="iso-shade rs-in" data-shade="${Math.min(3, G.toneOf(nIn, P))}" d="${path3([[DR.x0, ya, za], [DR.x1, ya, za], [DR.x1, yb, zb], [DR.x0, yb, zb]], true)}"/>`);
  }
  // seams of the shell's welded courses, inside, where they show
  const seam = (x) => {
    const pts = [];
    for (let i = 0; i <= N; i++) { const phi = -Math.PI + (Math.PI * i) / N; const [y, z] = yz(phi, RIN - 0.02); pts.push([x, y, z]); }
    return path3(pts);
  };
  o.push(Ln([-30, -18, -6, 6, 18].map(seam).join(""), { tone: "lo" }));
  o.push(`<g data-live="paddles"></g><g data-live="bed"></g><g data-live="curtain"></g><g data-live="pops"></g>`);
  // outer shell where it shows above the cut (the near top half of the back)
  for (let i = 0; i < N; i++) {
    const p0 = -Math.PI + (Math.PI * i) / N, p1 = -Math.PI + (Math.PI * (i + 1)) / N, pm = (p0 + p1) / 2;
    const nOut = [0, Math.sin(pm), -Math.cos(pm)];
    if (G.dot3(nOut, V) <= 0) continue;
    const [ya, za] = yz(p0, DR.r), [yb, zb] = yz(p1, DR.r);
    o.push(`<path class="iso-shade" data-shade="${Math.min(3, G.toneOf(nOut, P))}" d="${path3([[DR.x0 - 1.5, ya, za], [DR.x1, ya, za], [DR.x1, yb, zb], [DR.x0 - 1.5, yb, zb]], true)}"/>`);
  }
  {
    // outline of the outer shell's top: the limb line and the rings at both ends
    const limb = Array.from({ length: 41 }, (_, i) => -Math.PI + (i / 40) * (Math.PI * 0.2)).filter((p) => G.dot3([0, Math.sin(p), -Math.cos(p)], V) > 0);
    const pl = limb[limb.length - 1];
    const ends = [DR.x0 - 1.5, DR.x1].map((x) => path3(limb.map((p) => { const [y, z] = yz(p, DR.r); return [x, y, z]; }))).join("");
    const [yl, zl] = yz(pl, DR.r);
    o.push(Ln(ends + path3([[DR.x0 - 1.5, yl, zl], [DR.x1, yl, zl]]), { tone: "mid" }));
    // two stiffening rings on the outside
    o.push(Ln([-26, 12].map((x) => path3(limb.map((p) => { const [y, z] = yz(p, DR.r + 0.01); return [x, y, z]; }))).join(""), { tone: "lo" }));
  }
  // the bean bed's cut face and the probe in it (live), then the cut of the shell wall itself
  o.push(`<g data-live="cut"></g>`);
  {
    const F = G.frameOf([0, 0, PROBE.z], X, Y, UP);
    o.push(S(G.disc(PROBE.x0, FP.x0, 1.0, F, P), { tone: "hi", className: "rs-probe" }));
    o.push(S(G.disc(PROBE.x0 + 9, PROBE.x0 + 10.4, 1.6, F, P), { tone: "hi", className: "rs-probe" }));
  }
  const cut = (x0, x1, z0, z1) => `<path class="rs-cut" d="${path3([[x0, 0, z0], [x1, 0, z0], [x1, 0, z1], [x0, 0, z1]], true)}"/>`;
  o.push(cut(DR.x0, DR.x1, DR.zc + RIN, DR.zc + DR.r), cut(DR.x0, DR.x1, DR.zc - DR.r, DR.zc - RIN), cut(DR.x0 - 1.5, DR.x0, DR.zc - DR.r, DR.zc + DR.r));
  // front throat ring of the drum where it meets the faceplate seal
  o.push(cut(DR.x1, FP.x0, DR.zc + RIN - 2, DR.zc + DR.r + 1), cut(DR.x1, FP.x0, DR.zc - DR.r - 1, DR.zc - RIN + 2));
  return o.join("");
}
{
  const F = G.frameOf([0, 0, DR.zc], X, Y, UP);
  const half = Array.from({ length: 13 }, (_, i) => { const a = Math.PI / 2 + (Math.PI * i) / 12; return [DR.r * Math.cos(a), DR.r * Math.sin(a)]; });
  put("drum", [DR.x0 + 10, -DR.r / 2, DR.zc], `<g class="rs-drum">${drumSvg()}</g>`, [record(A.prism(F, half, DR.x0 - 1.5, FP.x0, { name: "drum" }))]);
}
// drive shaft and hub through the rear wall (shafts are drawn whole in a section)
{
  const F = G.frameOf([0, 0, DR.zc], X, Y, UP);
  disc("drive.shaft", F, HOUS.x0 + HOUS.wall, DR.x0 - 3, 2.6, { tone: "mid" });
  disc("drive.hub", F, DR.x0 - 3, DR.x0 - 1.5, 6, { tone: "mid" });
}
// gas burner rail under the drum, with its flames (live height)
{
  const F = G.frameOf([0, BURN.y, BURN.z], X, Y, UP);
  disc("burner.rail", F, BURN.x0, FP.x0, BURN.r, { tone: "mid" }, { inner: "" });
  disc("burner.cap", F, BURN.x0 - 1.2, BURN.x0, BURN.r + 0.5, { tone: "lo" });
  const flames = [];
  for (let x = BURN.x0 + 3; x < DR.x1 - 2; x += 5.5) {
    const base = at([x, BURN.y, BURN.z + BURN.r]);
    const tip = at([x, BURN.y, BURN.z + BURN.r + 7]);
    const w = 1.5 * KS, h = base[1] - tip[1];
    const d = `M${f2(base[0] - w)} ${f2(base[1])}C${f2(base[0] - w)} ${f2(base[1] - h * 0.5)} ${f2(base[0] - w * 0.2)} ${f2(base[1] - h * 0.75)} ${f2(tip[0])} ${f2(tip[1])}C${f2(base[0] + w * 0.2)} ${f2(base[1] - h * 0.75)} ${f2(base[0] + w)} ${f2(base[1] - h * 0.5)} ${f2(base[0] + w)} ${f2(base[1])}Z`;
    const di = d.replace(/-?\d+(\.\d+)?/g, (v) => v); // same outline; the core is scaled in CSS
    flames.push(`<g class="rs-flame" style="transform-origin:${f2(base[0])}px ${f2(base[1])}px;animation-delay:${f2(-((x * 37) % 13) / 10)}s"><path class="rs-flame-o" d="${d}"/><path class="rs-flame-i" style="transform-origin:${f2(base[0])}px ${f2(base[1])}px" d="${di}"/></g>`);
    flames.push(Dots([at([x, BURN.y, BURN.z + BURN.r])], { size: 0.4, tone: "mid" }));
  }
  put("burner.flames", [0, BURN.y, BURN.z + 5], `<g data-live="flames">${flames.join("")}</g>`, [record(A.box([BURN.x0, BURN.y - 1.5, BURN.z + BURN.r], [DR.x1 - 2, BURN.y + 1.5, BURN.z + BURN.r + 7], { name: "burner.flames" }))], { bias: 0.1 });
}

// ---------- faceplate and what sits on it ----------
{
  const plan = { x: FP.x0, y: FP.y0, w: FP.x1 - FP.x0, d: FP.y1 - FP.y0, r: 0.8 };
  const seams = Ln([path3([[FP.x1, FP.y0 + 4, FP.z0], [FP.x1, FP.y0 + 4, FP.z1]]), path3([[FP.x1, FP.y1 - 4, FP.z0], [FP.x1, FP.y1 - 4, FP.z1]])].join(""), { tone: "faint" });
  const bolts = Dots([FP.y0 + 2, FP.y1 - 2].flatMap((y) => [24, 50, 76, 102, 120].map((z) => at([FP.x1, y, z]))), { size: 0.42, tone: "lo" });
  box("face.plate", [FP.x0, FP.y0, FP.z0], [FP.x1, FP.y1, FP.z1], { tone: "mid" }, { r: 0.8, steps: 3, bevel: 0.6, inner: seams, extra: bolts });
}
const FF = (y, z) => G.frameOf([FP.x1, y, z], X, Y, UP); // frames on the faceplate, s = 0 on its face
// sight glass: bezel ring, glass tinted by the beans tumbling behind it
{
  const F = FF(GLASS.y, GLASS.z);
  disc("glass.bezel", F, 0, 1.6, GLASS.r + 2, { tone: "mid" }, { extra: Dots(G.dotsOf(F, 1.6, GLASS.r + 1.1, 6, P, { all: true }), { size: 0.4, tone: "lo" }) });
  const ring = Array.from({ length: 33 }, (_, i) => { const a = (i / 32) * Math.PI * 2; return G.pointOf(F, 1.62, GLASS.r, a); });
  put("glass", G.add3(F.o, [1.7, 0, 0]), `<path class="rs-glass" d="${path3(ring, true)}"/><path class="rs-glass-shine" d="${path3([G.pointOf(F, 1.63, GLASS.r * 0.7, 2.2), G.pointOf(F, 1.63, GLASS.r * 0.7, 2.9)])}"/>` + Ln(path3(ring, true), { tone: "mid" }), [record(A.disc(F, 1.6, 1.7, GLASS.r, { name: "glass" }))], { bias: 0.05 });
}
// trier: collar, the slide rod pulled to sample beans, a ball knob
{
  const F = FF(TRIER.y, TRIER.z);
  disc("trier.collar", F, 0, 2.2, 3.6, { tone: "mid" });
  disc("trier.rod", F, 2.2, 11, 1.2, { tone: "mid" });
  disc("trier.grip", F, 11, 14, 2.1, { tone: "lo" }, { inner: "" });
}
// drop door: hinge block, round door with a handle; open variant shown at the drop
{
  const F = FF(DOOR.y, DOOR.z);
  box("door.hinge", [FP.x1, DOOR.y - DOOR.r - 4, DOOR.z - 6], [FP.x1 + 2.6, DOOR.y - DOOR.r - 0.1, DOOR.z + 6], { tone: "lo" }, { r: 0.4 });
  const closed = S(G.disc(0, 2.4, DOOR.r, F, P), { tone: "mid" }) + Ln(G.circleOf(F, 2.4, DOOR.r - 2.2, P, 48), { tone: "faint" }) + Dots(G.dotsOf(F, 2.4, DOOR.r - 1.1, 10, P, { all: true }), { size: 0.38, tone: "lo" });
  const handle = (() => { const H0 = FF(DOOR.y + DOOR.r - 4, DOOR.z); return S(G.disc(2.4, 7, 1.1, H0, P), { tone: "mid" }) + S(G.disc(7, 9.5, 1.9, H0, P), { tone: "lo" }); })();
  // open: the door swung ~ 100° about the hinge (vertical axis on its left), seen edge-on-ish
  const hingeAt = [FP.x1 + 1.3, DOOR.y - DOOR.r - 1.5, DOOR.z];
  const swing = 100 * D2R;
  const dirOpen = [Math.sin(swing), Math.cos(swing) * 1, 0]; // where the door's +y radius points once open
  const nOpen = [Math.cos(swing), -Math.sin(swing), 0];
  const Fo = G.frameOf(G.add3(hingeAt, G.mul3(dirOpen, DOOR.r + 1.5)), nOpen, G.unit3(dirOpen), UP);
  const open = `<path class="rs-mouth" d="${path3(Array.from({ length: 41 }, (_, i) => G.pointOf(F, 0.02, DOOR.r - 1, (i / 40) * Math.PI * 2)), true)}"/>` +
    `<path class="rs-mouth-beans" d="${path3(Array.from({ length: 21 }, (_, i) => G.pointOf(F, 0.03, DOOR.r - 1.2, -Math.PI / 2 - 1.1 + (i / 20) * 2.2)), true)}"/>` +
    S(G.disc(-1.2, 1.2, DOOR.r, Fo, P), { tone: "mid" });
  put("door", G.add3(F.o, [2, 0, 0]), `<g data-door="closed">${closed}${handle}</g><g data-door="open" style="opacity:0">${open}</g>`, [record(A.disc(F, 0, 2.4, DOOR.r, { name: "door" })), record(A.disc(Fo, -1.2, 1.2, DOOR.r, { name: "door.open" }))], { bias: 0.1 });
}
// bean-mass probe head under the door: boss, thermocouple head, connector
{
  const F = FF(0, PROBE.z);
  disc("probe.boss", F, 0, 1.6, 2.6, { tone: "lo" });
  disc("probe.head", F, 1.6, 5.4, 1.8, { tone: "mid" });
  disc("probe.plug", F, 5.4, 7.2, 1.2, { tone: "lo" });
}
// control panel with the BT display
{
  box("panel", [FP.x1, PANEL.y0, PANEL.z0], [FP.x1 + 3, PANEL.y1, PANEL.z1], { tone: "mid" }, { r: 0.5,
    extra: (() => {
      const win = [[FP.x1 + 3.02, PANEL.y1 - 2, PANEL.z1 - 2.5], [FP.x1 + 3.02, PANEL.y0 + 2, PANEL.z1 - 2.5], [FP.x1 + 3.02, PANEL.y0 + 2, PANEL.z1 - 9], [FP.x1 + 3.02, PANEL.y1 - 2, PANEL.z1 - 9]];
      const m = k.sideMatrix([FP.x1 + 3.03, PANEL.y1 - 3.2], PANEL.z1 - 7.6, P, "right");
      const text = `<text class="rs-lcd" transform="${m}" font-size="4.6" data-live="lcd">200</text>`;
      const knobs = Dots([PANEL.y1 - 4, PANEL.y1 - 9, PANEL.y1 - 14].map((y) => at([FP.x1 + 3.02, y, PANEL.z0 + 4])), { size: 0.75, tone: "mid" });
      return `<path class="rs-lcd-bg" d="${path3(win, true)}"/>${text}` + Ln(path3(win, true), { tone: "mid" }) + knobs;
    })() });
}
// gas valve train on the faceplate, supply down to the floor plate
{
  box("gas.valve", [FP.x1, -34, 18], [FP.x1 + 5, -22, 28], { tone: "mid" }, { r: 0.6, extra: Dots([at([FP.x1 + 5, -28, 25])], { size: 0.5 }) });
  cyl("gas.coil", FP.x1 + 2.5, -28, 2.4, 28, 33, { tone: "lo" }, { steps: 20 });
  pipe("gas.feed", [[FP.x1 + 2.5, -28, 18], [FP.x1 + 2.5, -28, 0]], 1.2, { flanges: [true, true], ends: [true, true], maxLength: 30 });
}
// discharge chute from the drop door into the cooling tray: a sloped plate with two side walls (prisms
// in a frame along the slope)
{
  const a = G.unit3([CHUTE.x1 - CHUTE.x0, 0, CHUTE.z1 - CHUTE.z0]);
  const v = G.cross3(a, Y); // up, normal to the chute floor
  const len = Math.hypot(CHUTE.x1 - CHUTE.x0, CHUTE.z1 - CHUTE.z0);
  const F = G.frameOf([CHUTE.x0 + 0.56, 0, CHUTE.z0 - 0.4], a, Y, v); // the low back corner sits on the faceplate
  const rect = (u0, u1, v0, v1) => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]];
  const mid = [(CHUTE.x0 + CHUTE.x1) / 2, 0, (CHUTE.z0 + CHUTE.z1) / 2];
  const floor = rect(-CHUTE.half, CHUTE.half, -1.4, 0);
  put("chute", mid, S(G.prismOf(F, floor, 0, len, P), { tone: "mid" }) + `<g data-live="chute"></g>`, [record(A.prism(F, floor, 0, len, { name: "chute" }))], { bias: 0.1 });
  for (const s of [-1, 1]) {
    const side = s < 0 ? rect(-CHUTE.half - 1, -CHUTE.half, -1.4, 3) : rect(CHUTE.half, CHUTE.half + 1, -1.4, 3);
    put("chute.side", G.add3(mid, [0, s * (CHUTE.half + 0.5), 1]), S(G.prismOf(F, side, 0, len, P), { tone: "mid" }), [record(A.prism(F, side, 0, len, { name: "chute.side" }))], { bias: s > 0 ? 0.2 : 0 });
  }
}

// ---------- hopper with slide gate on the roof ----------
{
  box("hop.neck", [HOP.x - 5, HOP.y - 5, HOUS.z1], [HOP.x + 5, HOP.y + 5, GATE.z0], { tone: "mid" }, { r: 0.4 });
  box("gate.top", [HOP.x - 8, HOP.y - 8, GATE.z1 - 0.6], [HOP.x + 8, HOP.y + 8, GATE.z1], { tone: "lo" }, { r: 0.4, extra: Dots([[-7, -7], [7, -7], [-7, 7], [7, 7]].map(([dx, dy]) => at([HOP.x + dx, HOP.y + dy, GATE.z1])), { size: 0.4 }) });
  box("gate.frame", [HOP.x - 8, HOP.y - 8, GATE.z0], [HOP.x + 8, HOP.y + 8, GATE.z0 + 1.4], { tone: "lo" }, { r: 0.4 });
  // the gate: a plate that slides out along +x (live translate), with a pull knob
  const gx0 = HOP.x - 6, gx1 = HOP.x + 12;
  const gz0 = GATE.z0 + 1.4, gz1 = GATE.z1 - 0.6;
  const gate = S(k.slabOf({ x: gx0, y: HOP.y - 6, w: gx1 - gx0, d: 12, r: 0.3 }, gz0, gz1 - gz0, P, 2), { tone: "mid" }) +
    S(k.cylinder(gx1 + 1.6, HOP.y, 1.6, gz0 - 0.4, 1.8, P, 16), { tone: "lo" });
  put("gate", [gx1, HOP.y, gz0 + 0.5], `<g data-live="gate">${gate}</g>`, [record(A.slab({ x: gx0, y: HOP.y - 6, w: gx1 - gx0, d: 12, r: 0.3 }, gz0, gz1 - gz0, { name: "gate" }, 2)), record(A.cylinder(gx1 + 1.6, HOP.y, 1.6, gz0 - 0.4, 1.8, { name: "gate.knob", owner: "gate" }))], { bias: 0.3 });
  const sq = (h, z) => [[HOP.x - h, HOP.y - h, z], [HOP.x + h, HOP.y - h, z], [HOP.x + h, HOP.y + h, z], [HOP.x - h, HOP.y + h, z]];
  const lo = sq(HOP.b, HOP.z0), hi = sq(HOP.t, HOP.z1);
  const faces = [lo, hi, ...[0, 1, 2, 3].map((i) => [lo[i], lo[(i + 1) % 4], hi[(i + 1) % 4], hi[i]])];
  const inset = sq(HOP.t - 1.2, HOP.z1);
  const beansTop = sq(HOP.t - 3.2, HOP.z1 - 2);
  const pile = Array.from({ length: 26 }, (_, i) => { const a = i * 2.39996, rr = Math.sqrt((i + 0.5) / 26) * (HOP.t - 5); return at([HOP.x + rr * Math.cos(a), HOP.y + rr * Math.sin(a), HOP.z1 - 1.5]); });
  const hopIn = `<path class="rs-cavity" d="${path3(inset, true)}"/>` + Ln(path3(inset, true), { tone: "lo" }) +
    `<g data-live="hopper"><path class="rs-bean-fill" d="${path3(beansTop, true)}"/>${pile.map(([x, y], i) => `<ellipse class="rs-bean" cx="${f2(x)}" cy="${f2(y)}" rx="${f2(1.0 * KS)}" ry="${f2(0.65 * KS)}" transform="rotate(${(i * 47) % 180} ${f2(x)} ${f2(y)})"/>`).join("")}</g>`;
  put("hopper", [HOP.x, HOP.y, (HOP.z0 + HOP.z1) / 2], S(hullSolid(faces), { tone: "mid", inner: hopIn }) + Dots(sq(HOP.t - 0.6, HOP.z1).map(at), { size: 0.4 }), [record(A.box([HOP.x - HOP.t, HOP.y - HOP.t, HOP.z0], [HOP.x + HOP.t, HOP.y + HOP.t, HOP.z1], { name: "hopper" }))]);
}

// ---------- exhaust: outlet on the roof, duct to the cyclone, exhaust-air probe ----------
let cycBody;
{
  cyl("ex.outlet", DUCT.x, DUCT.y, DUCT.r + 2, HOUS.z1, HOUS.z1 + 3, { tone: "lo" }, { steps: 32, extra: Dots(G.dotsOf(G.frameOf([DUCT.x, DUCT.y, HOUS.z1 + 3], UP, X, Y), 0, DUCT.r + 1.1, 8, P, { all: true }), { size: 0.38, tone: "mid" }) });
  // cyclone: bin, neck, cone, barrel, roof, stack
  const F = G.frameOf([CY.x, CY.y, 0], UP, X, Y);
  cyl("cyc.bin", CY.x, CY.y, CY.rBin, CY.zBin[0], CY.zBin[1], { tone: "mid" }, { steps: 40, inner: Ln(k.sideArc(CY.x, CY.y, CY.rBin, 30, P, 30), { tone: "faint" }) });
  cyl("cyc.binlid", CY.x, CY.y, CY.rBin + 1, CY.zBin[1], CY.zBin[1] + 1.6, { tone: "lo" }, { steps: 40 });
  box("cyc.binhandle", [CY.x + CY.rBin * 0.5 - 2, CY.y + CY.rBin - 0.6, 24], [CY.x + CY.rBin * 0.5 + 2, CY.y + CY.rBin + 1.4, 28], { tone: "lo" });
  turned("cyc.neck", F, [[CY.zBin[1] + 1.6, CY.rCone0], [CY.zNeck[1], CY.rCone0]], { tone: "mid" });
  turned("cyc.cone", F, [[CY.zCone[0], CY.rCone0], [CY.zCone[1], CY.r]], { tone: "mid" }, { inner: Ln(G.arcOf(F, 84, CY.rCone0 + ((CY.r - CY.rCone0) * 30) / 60, P, { slope: (CY.r - CY.rCone0) / 60 }), { tone: "faint" }) });
  cycBody = turned("cyc.barrel", F, [[CY.zCyl[0], CY.r], [CY.zCyl[1], CY.r]], { tone: "mid" }, { inner: Ln(G.arcOf(F, 136, CY.r, P), { tone: "faint" }) });
  disc("cyc.roof", F, CY.zCyl[1], CY.zCyl[1] + 1.8, CY.r + 1.4, { tone: "lo" }, { extra: Dots(G.dotsOf(F, CY.zCyl[1] + 1.8, CY.r + 0.6, 12, P, { all: true }), { size: 0.38, tone: "mid" }) });
  disc("cyc.stack", F, CY.zCyl[1] + 1.8, 184, 6, { tone: "mid" }, { inner: Ln(G.arcOf(F, 172, 6, P), { tone: "faint" }) });
  disc("cyc.lip", F, 184, 186, 7, { tone: "mid" }, { extra: Ln(G.circleOf(F, 186, 5.2, P, 40), { tone: "lo" }) + `<g data-live="smoke"></g>` });
  // three legs under the barrel to the floor plate
  for (const a of [0.5, 2.6, 4.7]) {
    const lx = CY.x + (CY.r + 1.5) * Math.cos(a), ly = CY.y + (CY.r + 1.5) * Math.sin(a);
    cyl("cyc.leg", lx, ly, 1.3, 0, CY.zCyl[0] + 4, { tone: "mid" }, { steps: 14 });
  }
  const inletFace = pad("cyc.inlet", cycBody, [CY.x + CY.r - 3, CY.y, DUCT.z], X, DUCT.r * 1.3, 6.5, { tone: "mid" });
  // duct: up from the outlet, across to the cyclone
  pipe("ex.duct", [[DUCT.x, DUCT.y, HOUS.z1 + 3], [DUCT.x, DUCT.y, DUCT.z], inletFace], DUCT.r, { flangeR: 1.3, bands: [0.25, 0.75], bend: 2.2, touch: ["ex.probe*"] });
  // exhaust-air probe on the riser, facing the reader
  const probeZ = HOUS.z1 + 14;
  const duct = A.tube([[DUCT.x, DUCT.y, HOUS.z1], [DUCT.x, DUCT.y, DUCT.z]], DUCT.r, { name: "ex.duct", piece: "roaster" });
  const face = pad("ex.probe.boss", duct, [DUCT.x, DUCT.y + DUCT.r - 1, probeZ], Y, 1.6, 2.6, { tone: "lo" });
  const Fp = G.frameAlong(face, Y);
  disc("ex.probe.head", Fp, 0, 3.6, 1.8, { tone: "mid" });
  disc("ex.probe.plug", Fp, 3.6, 5.2, 1.1, { tone: "lo" });
}

// ---------- cooling tray: fan casing, tray, perforated floor, stirring arms (live), beans (live) ----------
{
  cyl("tray.base", TRAY.x, TRAY.y, 24, 0, 2, { tone: "lo" }, { steps: 56 });
  cyl("tray.fan", TRAY.x, TRAY.y, 20, 2, TRAY.z0, { tone: "mid" }, { steps: 56, inner: Ln(k.sideArc(TRAY.x, TRAY.y, 20, 12, P, 40), { tone: "faint" }),
    extra: Ln([0, 1, 2, 3, 4, 5].map((i) => { const a = Math.PI * 0.08 + (i / 5) * Math.PI * 0.55; const q = (da, z) => [TRAY.x + 20.02 * Math.cos(a + da), TRAY.y + 20.02 * Math.sin(a + da), z]; return path3([q(-0.035, 6), q(-0.035, 11), q(0.035, 11), q(0.035, 6)], true); }).join(""), { tone: "lo" }) });
  // tray shell; inside drawn as the far inner wall plus the floor seen through the rim
  const Ft = G.frameOf([TRAY.x, TRAY.y, 0], UP, X, Y);
  const rimIn = TRAY.r - 1.2;
  const circle = (r, z, n = 72) => Array.from({ length: n + 1 }, (_, i) => { const a = (i / n) * Math.PI * 2; return [TRAY.x + r * Math.cos(a), TRAY.y + r * Math.sin(a), z]; });
  const open = path3(circle(rimIn, TRAY.z1), true);
  const floorD = path3(circle(rimIn, TRAY.floor), true);
  const perf = [];
  for (let x = -rimIn + 2; x < rimIn; x += 2.6) for (let y = -rimIn + 2; y < rimIn; y += 2.6) if (Math.hypot(x, y) < rimIn - 1.5 && Math.hypot(x, y) > 4.5) perf.push(at([TRAY.x + x, TRAY.y + y, TRAY.floor]));
  const inside = `<clipPath id="rs-trayclip"><path d="${open}"/></clipPath><g clip-path="url(#rs-trayclip)"><path class="iso-shade" data-shade="1" d="${open}"/><path class="rs-floor" d="${floorD}"/>${Dots(perf, { size: 0.36, tone: "lo" })}<g data-live="trayBeans"></g>` +
    S(k.cylinder(TRAY.x, TRAY.y, 3.2, TRAY.floor, 9, P, 24), { tone: "mid" }) + `<g data-live="arms"></g></g>` + Ln(open, { tone: "mid" });
  const shell = S(k.cylinder(TRAY.x, TRAY.y, TRAY.r, TRAY.z0, TRAY.z1 - TRAY.z0, P, 96, 0), { tone: "mid", inner: Ln(k.sideArc(TRAY.x, TRAY.y, TRAY.r, TRAY.z0 + 3, P, 80), { tone: "faint" }) });
  put("tray", [TRAY.x, TRAY.y, (TRAY.z0 + TRAY.z1) / 2], shell + inside + Dots(G.dotsOf(Ft, TRAY.z1, TRAY.r - 0.6, 16, P, { all: true }), { size: 0.36, tone: "lo" }) + `<g data-live="steam"></g>`, [record(A.cylinder(TRAY.x, TRAY.y, TRAY.r, TRAY.z0, TRAY.z1 - TRAY.z0, { name: "tray" }))]);
  // spindle drive box on the tray's side with a discharge flap
  box("tray.gate", [TRAY.x - 5, TRAY.y + TRAY.r - 0.45, TRAY.z0 + 1], [TRAY.x + 5, TRAY.y + TRAY.r + 3, TRAY.z1 - 1], { tone: "lo" }, { r: 0.4, extra: Dots([at([TRAY.x, TRAY.y + TRAY.r + 3, TRAY.z1 - 4])], { size: 0.5 }) });
}

// ---------- settle and assemble ----------
A.settle(R, P);
R.items.sort((a, b) => a.key - b.key);
const groups = R.items.map((item) => `<g class="it" data-name="${item.name}"${item.attrs ?? ""}>${item.svg}</g>`);
const LABEL_ART =
  "A shop drum roaster cut open along the drum's axis. Under the drum a gas burner rail; inside the drum mixing paddles turn and the bean bed tumbles, with the bean-mass probe reaching into it. On the roof sit the hopper with its slide gate and the exhaust outlet, whose duct runs to a chaff cyclone on the left with a probe for the exhaust air. The faceplate carries a sight glass, the trier, the drop door and a control panel; a chute leads from the door into the round cooling tray with its stirring arms and perforated floor.";
const svgMain = k.figureSvg({ width: W, height: H, label: LABEL_ART, body: [...back, `<g class="rs-items">${groups.join("")}</g>`] });

// ---------- part labels (HTML over the art) ----------
const pct = ([x, y]) => [f2((x / W) * 100), f2((y / H) * 100)];
const LABELS = [
  { t: "hopper", p: [HOP.x + HOP.t, HOP.y - HOP.t, HOP.z1], a: "r" },
  { t: "slide gate", p: [HOP.x + 14, HOP.y, GATE.z0 + 1.5], a: "r", phone: false },
  { t: "exhaust-air probe", p: [DUCT.x + 2, DUCT.y + DUCT.r + 5, HOUS.z1 + 14], a: "l" },
  { t: "chaff cyclone", p: [CY.x - CY.r, CY.y, 132], a: "l" },
  { t: "drum with paddles", p: [-20, 0, DR.zc + DR.r + 3], a: "c", phone: false },
  { t: "bean probe", p: [PROBE.x0 + 5, 0, PROBE.z + 3.6], a: "c" },
  { t: "gas burner", p: [BURN.x0 - 1.5, BURN.y, BURN.z], a: "l" },
  { t: "sight glass", p: [FP.x1 + 2, GLASS.y, GLASS.z + GLASS.r + 7], a: "c", phone: false },
  { t: "trier", p: [FP.x1 + 15, TRIER.y, TRIER.z], a: "r", phone: false },
  { t: "drop door", p: [FP.x1 + 3, DOOR.y - DOOR.r - 5, DOOR.z - 13], a: "r", phone: false },
  { t: "cooling tray", p: [TRAY.x + 6, TRAY.y - TRAY.r, TRAY.z1 + 7], a: "c" },
];
const labelHtml = LABELS.map((l) => {
  const [x, y] = pct(at(l.p));
  return `<span class="rs-lab rs-lab-${l.a}${l.phone === false ? " rs-lab-wide" : ""}" style="left:${x}%;top:${y}%">${l.t}</span>`;
}).join("");

// ---------- the roast curve: the slider ----------
const CV = { w: 1000, h: 200, x0: 0, x1: 1000, y0: 26, y1: 192, t0: M.T.pre, t1: M.T.end, c0: 20, c1: 240 };
const cx = (t) => CV.x0 + ((t - CV.t0) / (CV.t1 - CV.t0)) * (CV.x1 - CV.x0);
const cy = (c) => CV.y1 - ((c - CV.c0) / (CV.c1 - CV.c0)) * (CV.y1 - CV.y0);
const sample = (fn, from, to, step = 3) => { const pts = []; for (let t = from; t <= to; t += step) pts.push([cx(t), cy(fn(t))]); pts.push([cx(to), cy(fn(to))]); return pts; };
const dOf = (pts) => pts.map(([x, y], i) => `${i ? "L" : "M"}${f2(x)} ${f2(y)}`).join("");
const btPath = dOf(sample(M.bt, CV.t0, CV.t1));
const etPath = dOf(sample(M.et, CV.t0, M.T.drop));
const bands = M.PHASES.map((p) => `<rect class="rs-band rs-band-${p.id}" x="${f2(cx(p.from))}" y="0" width="${f2(cx(p.to) - cx(p.from))}" height="${CV.h}" data-band="${p.id}"/>`).join("");
const grid = [50, 100, 150, 200].map((c) => `<path class="rs-grid" d="M0 ${f2(cy(c))}H1000"/>`).join("");
const scLine = `<path class="rs-sc" d="M${f2(cx(M.T.charge))} ${f2(cy(M.TEMP.sc))}H1000"/>`;
const curveSvg = `<svg class="rs-curve-svg" viewBox="0 0 ${CV.w} ${CV.h}" preserveAspectRatio="none" aria-hidden="true">${bands}${grid}${scLine}<path class="rs-et" d="${etPath}"/><path class="rs-bt" d="${btPath}"/></svg>`;
const pc = (t, c) => `left:${f2((cx(t) / CV.w) * 100)}%;top:${f2((cy(c) / CV.h) * 100)}%`;
const marks = [
  { t: M.T.tp, c: M.TEMP.tp, label: `turning point ${M.TEMP.tp} °C`, cls: "below" },
  { t: M.T.dryEnd, c: M.TEMP.dryEnd, label: `yellow ${M.TEMP.dryEnd} °C`, cls: "above" },
  { t: M.T.fc, c: M.TEMP.fc, label: `first crack ${M.TEMP.fc} °C`, cls: "above" },
  { t: M.T.drop, c: M.TEMP.drop, label: `drop ${M.TEMP.drop} °C`, cls: "right" },
].map((m) => `<span class="rs-mark rs-mark-${m.cls}" style="${pc(m.t, m.c)}"><i></i><b>${m.label}</b></span>`).join("");
const phaseNames = M.PHASES.filter((p) => p.id !== "charge").map((p) => `<span class="rs-pname rs-pname-${p.id}" style="left:${f2(((cx(p.from) + cx(p.to)) / 2 / CV.w) * 100)}%">${p.name}</span>`).join("");
const axis = [0, 2, 4, 6, 8, 10, 12, 14].map((m) => `<span class="rs-tick" style="left:${f2((cx(m * 60) / CV.w) * 100)}%">${m}</span>`).join("");
const yAxis = [100, 200].map((c) => `<span class="rs-ytick" style="top:${f2((cy(c) / CV.h) * 100)}%">${c} °C</span>`).join("");
const curve = `<div class="rs-curve" role="slider" tabindex="0" aria-label="Roast time" aria-valuemin="${M.T.pre}" aria-valuemax="${M.T.end}" aria-valuenow="0" aria-valuetext="0:00">
<div class="rs-curve-plot">${curveSvg}<span class="rs-sc-label" style="${pc(M.T.end, M.TEMP.sc)}">second crack ≈ ${M.TEMP.sc} °C<span class="rs-wide">, darker roasts only</span></span>${marks}${yAxis}<span class="rs-et-label" style="${pc(170, M.et(170))}">exhaust air</span><span class="rs-bt-label" style="${pc(250, M.bt(250))}">beans (BT)</span><span class="rs-cursor" data-cursor><i></i></span><span class="rs-dot" data-dot></span></div>
<div class="rs-pnames">${phaseNames}</div><div class="rs-axis">${axis}<span class="rs-axis-unit">min</span></div></div>`;

// ---------- page ----------
const CSS = readFileSync(join(HERE, "style.css"), "utf8");
const SITE_LIGHT = (() => {
  const s = readFileSync(join(ROOT, "assets", "oil-article", "anatomy", "refinery-light.html"), "utf8");
  const i = s.indexOf('<style id="oil-site-light">');
  return s.slice(i, s.indexOf("</style>", i) + 8).replace('id="oil-site-light"', 'id="cf-site-light"');
})();
const DATA = {
  W, H, P,
  drum: { ...DR, rin: RIN, probe: PROBE },
  chute: CHUTE,
  door: DOOR,
  tray: { ...TRAY, rin: TRAY.r - 1.2 },
  hop: HOP,
  cyc: { x: CY.x, y: CY.y, top: 186 },
  curve: { t0: CV.t0, t1: CV.t1, c0: CV.c0, c1: CV.c1, y0: CV.y0, y1: CV.y1, h: CV.h },
  ks: KS,
};
const MODEL_SRC = (() => {
  const src = readFileSync(join(HERE, "model.mjs"), "utf8");
  const names = [...src.matchAll(/^export (?:function|const) (\w+)/gm)].map((m) => m[1]);
  return `const MD = (() => {\n${src.replace(/^export /gm, "")}\nreturn { ${names.join(", ")} };\n})();`;
})();
const LIVE = readFileSync(join(HERE, "live.js"), "utf8").replace("__DATA__", () => JSON.stringify(DATA)).replace("__MODEL__", () => MODEL_SRC);

const art = `<div class="rs-art">${svgMain}<div class="rs-over">${labelHtml}</div></div>`;
const CAPTION = `One medium roast on a ~${M.BATCH.kg} kg shop drum roaster, with typical values: charged at ${M.TEMP.charge} °C, the probe in the beans falls to a turning point of ~${M.TEMP.tp} °C at 1:30, the beans turn yellow at ~${M.TEMP.dryEnd} °C (4:30), first crack starts at ~${M.TEMP.fc} °C (8:45) and the batch drops at ${M.TEMP.drop} °C after ${M.clock(M.T.drop - M.T.fc)} of development (10:45); second crack (~${M.TEMP.sc} °C) belongs to darker roasts. Moisture falls from ${M.BATCH.moistureGreen} % to ~${Math.round(M.AT_DROP.moisture)} %, the batch loses ~${Math.round(M.AT_DROP.massLoss)} % of its mass and the beans swell by ~${Math.round(M.AT_DROP.volume)} % in volume (typical ranges from Schenker & Rothgerber 2017, Illy & Viani 2005, Rao 2014 and SCA roasting material). The drum is drawn turning much slower than its real ~${M.BATCH.drumRpm} rpm, and the beans larger than to scale.`;
const body =
  `<style>${CSS}</style>` +
  k.plateHtml({
    fig: FIG,
    title: "Drum roaster, cut open",
    hint: "Drag along the roast curve · ← →",
    readout: M.readout(0),
    keys: [
      { mark: "lit", label: "Bean temperature (BT): probe in the bean mass" },
      { mark: "raised", label: "Exhaust air: probe in the duct" },
      { mark: "dashed", label: "Bean colour follows the roast (green, yellow, cinnamon, medium brown)" },
    ],
    caption: "CAPTION",
    body: `<div class="iso-stage rs-stage" tabindex="-1" role="group" aria-label="Drum roaster cut open. Drag along the roast curve or use the left and right arrow keys to move through one roast.">${art}${curve}<span class="rs-sr" role="status" aria-live="polite" data-status></span></div>`,
  });
const page = k
  .pageHtml({ title: "Drum roaster", theme: "light", body: body.replace("CAPTION", () => CAPTION), script: kitScript() + LIVE, width: 720 })
  .replace("</style></head>", `</style>${SITE_LIGHT}</head>`);
mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, "roaster-light.html"), page);
console.log("wrote", join(OUT, "roaster-light.html"), `${(page.length / 1024).toFixed(0)} KB`, `${R.items.length} items`, `${R.solids.length} solids`, `scale ${KS.toFixed(3)}`, `H ${H}`);
A.auditOrExit(R, P, {});
