// Fig: a supercritical-CO2 decaffeination plant (Zosel process) as a bench model.
// A thick-walled, insulated extractor full of moist green beans, a washing column where the caffeine passes from the
// CO2 into water, a circulation compressor, a heat exchanger, valves, a pressure gauge, and a small caffeine-water tank.
// Scrubbing the hour rule runs one batch: CO2 dots circulate, the gauge rises to 250 bar, the beans lose their caffeine.
//   node build.mjs           -> assets/coffee-article/anatomy/decaf-light.html
//   node build.mjs --audit   -> geometry audit
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as k from "/home/niklas/.claude/skills/anatomy/kit/iso-kit.mjs";
import * as G from "/home/niklas/.claude/skills/anatomy/kit/lathe.mjs";
import * as A from "/home/niklas/.claude/skills/anatomy/kit/audit.mjs";
import { tubePieces, tubeSvg } from "/home/niklas/.claude/skills/anatomy/kit/tube.mjs";
import { kitScript } from "/home/niklas/.claude/skills/anatomy/scripts/inline-kit.mjs";
import * as M from "./model.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, "..", "..", "..", "..", "assets", "coffee-article", "anatomy");
const FIG = (process.argv.find((a) => a.startsWith("--fig=")) || "--fig=Zosel process").slice(6);

const W = 600;
const H = 560;
const AZIMUTH = 55;
const ELEVATION = 28;
const UP = [0, 0, 1];

// ---------- world plan (units ~ px of a bench model; proportions schematic) ----------
const PLATE = { x: -110, y: -80, w: 226, d: 140, r: 10 };
const PLATE_H = 10;
const FOOT_H = 5;
const EX = { x: -62, y: -12, r: 20, skirt: 26, top: 150, fl: 5, head: 10, headR: 18 }; // extractor
const WS = { x: 38, y: -12, r: 10, skirt: 26, top: 140, head: 5 }; // washing column
const CT = { x: 86, y: 30, r: 9, z0: 14, z1: 42, head: 3.2 }; // caffeine-water tank
const HX = { y: -58, z: 13, x0: -50, x1: -12, r: 7 }; // heat exchanger
const CP = { y: -58, z: 13, x0: 34, r: 6 }; // compressor casing
const LOOP_R = 1.8;
const WATER_R = 1.2;

const P = k.fitProjection(
  [...k.boxCorners(PLATE, -PLATE_H - FOOT_H, 0), [EX.x, EX.y, 196], [16, -12, 196], [-62, -12, 196]],
  W,
  H,
  { pad: 22, azimuth: AZIMUTH, elevation: ELEVATION },
);
const V = G.viewOf(P);
const KS = G.scaleOf(P);
const at = (p) => k.iso(p, P);
const S = (paths, style) => k.solidSvg(paths, style);
const Ln = (d, style) => k.lineSvg(d, style);
const Dots = (points, style) => k.dotsSvg(points, style);
const path3 = (points, closed = false) => k.pathOf(points.map(at), closed);
const f2 = (v) => Math.round(v * 100) / 100;
const towardA = Math.atan2(k.towardViewer(P)[1], k.towardViewer(P)[0]);

const R = A.recorder(P);
const record = R.solid;
function put(name, ref, svg, shapes = [], { bias = 0, attrs = "", ...rest } = {}) {
  return R.put({ name: R.nameFor(name), at: ref, bias, svg, shapes, piece: "plant", attrs, ...rest });
}

// ---------- helpers that draw and record (after the refinery figure of the oil post) ----------
function box(name, [x0, y0, z0], [x1, y1, z1], style = {}, { r = 0.4, steps = 2, bevel = 0, extra = "", inner = "", bias = 0, attrs = "" } = {}) {
  const plan = { x: x0, y: y0, w: x1 - x0, d: y1 - y0, r };
  const shape = record(A.slab(plan, z0, z1 - z0, { name }, steps));
  put(name, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], S(k.slabOf(plan, z0, z1 - z0, P, steps, bevel), { tone: "mid", ...style, inner }) + extra, [shape], { bias, attrs });
  return shape;
}
function cyl(name, cx, cy, r, z0, z1, style = {}, { extra = "", inner = "", bias = 0, steps = 32, bevel = 0, attrs = "", owner, seated, cut } = {}) {
  const shape = record(A.cylinder(cx, cy, r, z0, z1 - z0, { name, owner, seated, cut }));
  put(name, [cx, cy, (z0 + z1) / 2], S(k.cylinder(cx, cy, r, z0, z1 - z0, P, steps, bevel), { tone: "mid", ...style, inner }) + extra, [shape], { bias, attrs });
  return shape;
}
function turned(name, F, profile, style = {}, { extra = "", inner = "", bias = 0, smooth, rims, bevel = 0, owner, seated, cut, attrs = "" } = {}) {
  const opts = { bevel, ...(smooth !== undefined ? { smooth } : {}), ...(rims ? { rims } : {}) };
  const paths = G.solidOf(profile, F, P, opts);
  const mid = (profile[0][0] + profile[profile.length - 1][0]) / 2;
  const shape = record(A.solid(F, profile, { name, owner, seated, cut, radius: smooth && smooth.radius ? smooth.radius : null }));
  put(name, G.add3(F.o, G.mul3(F.a, mid)), S(paths, { tone: "mid", ...style, inner }) + extra, [shape], { bias, attrs });
  return shape;
}
const disc = (name, F, s0, s1, r, style = {}, options = {}) => turned(name, F, [[s0, r], [s1, r]], style, options);
function ball(name, c, r, style = {}, { bias = 0, owner, attrs = "" } = {}) {
  const shape = record(A.ball(c, r, { name, owner }));
  put(name, c, S(G.sphereOf(c, r, P, { steps: 28 }), { tone: "mid", ...style }), [shape], { bias, attrs });
  return shape;
}
// a saddle pad on a curved host: `point` on the host surface, `outward` its normal. Returns the face centre.
function pad(name, hosts, point, outward, a, h, style = {}, { ring = true } = {}) {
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
  const face = ring && G.dot3(axis, V) > 0.15 ? Ln(G.circleOf(F, h, a * 0.55, P, 16), { tone: "faint" }) : "";
  put(name, G.add3(point, G.mul3(axis, h / 2)), S(G.saddleOf(F, a, start, h, P), { tone: "mid", ...style }) + face, [record(A.disc(F, low - 0.05, h, a, { name, seated: true, cut: hosts }))], { bias: 0.05 });
  return G.add3(point, G.mul3(axis, h));
}
function flangeAt(name, centre, axis, r, thick, { bolts = 0, tone = "mid", owner, attrs = "", bias = 0 } = {}) {
  const F = G.frameAlong(centre, axis);
  const towards = G.dot3(F.a, V) > 0 ? thick / 2 : -thick / 2;
  const face = Math.abs(G.dot3(F.a, V)) > 0.15 && bolts ? Dots(G.dotsOf(F, towards, r * 0.74, bolts, P, { all: true }), { size: 0.38, tone: "lo" }) : "";
  put(name, centre, S(G.disc(-thick / 2, thick / 2, r, F, P), { tone }) + face, [record(A.disc(F, -thick / 2, thick / 2, r, { name, owner }))], { bias, attrs });
}
// screen-space running length of the flow dots, so the dash pattern runs on through every chunk joint
const flowStart = new Map();
// a pipe: control points -> filleted route, flanges at its ends, optional valves (ball body + stem + handwheel)
function pipe(name, control, r, { valves = [], bend = 2.6, flanges = [true, true], flangeR = 1.6, ends = [true, true], flow = "", touch, maxLength = 22, blind = [false, false], dots = false } = {}) {
  const line = G.fillet(control, Math.max(r * bend, 3), 10, { P, tube: r });
  const total = G.pathLength(line);
  const collars = [];
  [[0, -1], [total, 1]].forEach(([along, sign], index) => {
    if (!flanges[index] && !blind[index]) return;
    const thick = Math.max(0.8, r * 0.45);
    const tangent = G.tangentAlong(line, along);
    collars.push({ kind: blind[index] ? "blind" : "flange", centre: G.add3(G.pointAlong(line, along), G.mul3(tangent, (-sign * thick) / 2)), tangent, radius: r * flangeR, thick, gap: sign < 0 ? [0, thick] : [total - thick, total] });
  });
  const gaps = collars.map(({ gap }) => gap);
  for (const v of valves) {
    const along = total * v.at;
    const g = Math.sqrt(v.R ** 2 - r ** 2);
    gaps.push([along - g, along + g]);
    const c = G.pointAlong(line, along);
    ball(`${name}.valve`, c, v.R, { tone: "mid" }, { owner: name });
    // bonnet stem straight up and a handwheel (spokes on its top face)
    const F = G.frameAlong(c, UP);
    const s0 = Math.sqrt(v.R ** 2 - 0.55 ** 2) - 0.15;
    disc(`${name}.stem`, F, s0, v.R + 2.6, 0.55, { tone: "mid" }, { owner: name });
    const hw = v.R + 2.6;
    const rw = v.R * 1.05;
    const spokes = Ln(G.spokesOf(F, hw + 0.5, 0.6, rw - 0.45, 4, P, { phase: 0.4 }), { tone: "lo" });
    put(`${name}.wheel`, G.add3(c, [0, 0, hw + 0.25]), S(G.ringBand(hw, hw + 0.5, rw - 0.5, rw, F, P, { steps: 36, hole: [hw + 0.5, rw - 0.5] }), { tone: "mid" }) + spokes + S(G.solidOf([[hw, 0.7], [hw + 0.7, 0.7]], F, P), { tone: "mid" }),
      [record(A.ring(F, hw, hw + 0.5, rw - 0.5, rw, { name: `${name}.wheel`, owner: name })), record(A.disc(F, hw, hw + 0.7, 0.7, { name: `${name}.hub`, owner: name })),
        ...[0, 1, 2, 3].map((i) => { const t = 0.4 + (i * Math.PI) / 2; const SF = G.frameAlong(G.add3(c, [0, 0, hw + 0.3]), [Math.cos(t) * F.u[0] + Math.sin(t) * F.v[0], Math.cos(t) * F.u[1] + Math.sin(t) * F.v[1], 0]); return record(A.disc(SF, 0.6, rw - 0.4, 0.18, { name: `${name}.spoke${i}`, owner: name })); })], { bias: 0.3 });
  }
  R.route(name, line, r, { owner: name, gaps, ends, touch, rims: [0, 1].map((i) => (flanges[i] || blind[i] ? r * flangeR : r)), piece: "plant" });
  const attrs = flow ? ` data-flow="${flow}"` : "";
  let run = flowStart.get(flow) ?? 0;
  tubePieces(line, r, P, { maxLength, spacing: Math.max(1.2, Math.min(4, r * 1.3)), gaps }).forEach((piece, index) => {
    let extra = "";
    if (dots) {
      const pts = piece.points.map(at);
      let len = 0;
      for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      extra = `<path class="dc-dots" data-free="both" data-o="${f2(run)}" d="${k.pathOf(pts)}"/>`;
      run += len;
    }
    put(`${name}:${index}`, piece.mid, tubeSvg(piece, { tone: "hi" }) + extra, [A.tube(piece.points, piece.radii)], { route: name, chunk: index, attrs });
  });
  flowStart.set(flow, run);
  collars.forEach(({ kind, centre, tangent, radius, thick }, index) =>
    flangeAt(`${name}.${kind}${index}`, centre, tangent, radius, thick, { bolts: kind === "flange" && r > 1.5 ? 6 : 0, owner: name, tone: "mid", attrs: kind === "blind" ? attrs : "" }),
  );
  return line;
}
// a vessel profile along its axis: elliptical heads of depth hd at both ends (or only `ends`)
function vessel(len, r, hd, ends = [true, true]) {
  const radius = (s) => (ends[0] && s < hd ? r * Math.sqrt(Math.max(0, 1 - ((hd - s) / hd) ** 2)) : ends[1] && s > len - hd ? r * Math.sqrt(Math.max(0, 1 - ((s - (len - hd)) / hd) ** 2)) : r);
  const slope = (s) => {
    if (ends[0] && s < hd) { const u = (hd - s) / hd; return u >= 1 ? 1e3 : (r * u) / (hd * Math.sqrt(1 - u * u)); }
    if (ends[1] && s > len - hd) { const u = (s - (len - hd)) / hd; return u >= 1 ? -1e3 : (-r * u) / (hd * Math.sqrt(1 - u * u)); }
    return 0;
  };
  const prof = [];
  if (ends[0]) {
    for (let i = 0; i <= 12; i++) { const s = hd * (1 - Math.cos((i / 12) * (Math.PI / 2))); prof.push([s, radius(s), 1]); }
    prof[0] = [0, 0, 1];
  } else prof.push([0, r]);
  if (ends[1]) {
    for (let i = 1; i <= 12; i++) { const s = len - hd + hd * Math.sin((i / 12) * (Math.PI / 2)); prof.push([s, radius(s), 1]); }
    prof[prof.length - 1] = [len, 0, 1];
  } else prof.push([len, r]);
  return { prof, radius, slope };
}
// a dome (upper half of an elliptical head) standing on z0, radius r, height hd
function dome(name, cx, cy, z0, r, hd, style = {}, options = {}) {
  const hr = (q) => r * Math.sqrt(Math.max(0, 1 - (q / hd) ** 2));
  const hs = (q) => (q >= hd ? -1e3 : (-r * (q / hd ** 2)) / Math.sqrt(Math.max(1e-6, 1 - (q / hd) ** 2)));
  const prof = Array.from({ length: 25 }, (_, i) => { const q = hd * Math.sin((i / 24) * (Math.PI / 2)); return [q, hr(q), 1]; });
  prof[24] = [hd, 0, 1];
  return turned(name, G.frameOf([cx, cy, z0], UP, [1, 0, 0], [0, 1, 0]), prof, { tone: "hi", crease: "lo", ...style }, { smooth: { slope: hs, radius: hr }, ...options });
}
// a seeded random stream for the bean bed and the packing
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

// ---------- the bench: plate, feet, hour rule, label plate (static back layer) ----------
const back = [];
back.push(`<path class="iso-halo" d="${k.haloOf(PLATE, -PLATE_H - FOOT_H, PLATE_H, P)}"/>`);
const byDepth = (points) => [...points].sort((a, b) => k.depthOf([a[0], a[1], 0], P) - k.depthOf([b[0], b[1], 0], P));
for (const [x, y] of byDepth(k.corners(PLATE, 22))) {
  back.push(S(k.cylinder(x, y, 7, -PLATE_H - FOOT_H, 1.6, P, 28), { tone: "lo" }));
  back.push(S(k.cylinder(x, y, 5.4, -PLATE_H - FOOT_H + 1.6, FOOT_H - 1.6, P, 28), { tone: "mid" }));
}
back.push(S(k.slabOf(PLATE, -PLATE_H, PLATE_H, P, 8, 1.6), { tone: "mid", inner: Ln(k.sideSeam(PLATE, -4, P, 8), { tone: "faint" }) }));
back.push(Ln(k.planOutline(k.insetPlan(PLATE, 5), 0, P), { tone: "lo" }));
const plateScrews = k.corners(PLATE, 10);
back.push(Ln(plateScrews.map(([x, y]) => k.ring(x, y, 2.2, 0, P, 16)).join(""), { tone: "lo" }));
back.push(Dots(plateScrews.map(([x, y]) => at([x, y, 0])), { size: 0.5 }));
record(A.slab(PLATE, -PLATE_H, PLATE_H, { name: "stand.plate", ground: true }, 8));

// hour rule on the plate's front face: 0 .. 11 h, a tick every half hour, major every hour; a red tick where the
// beans pass the EU limit; a lit slider rides on it
const YF = PLATE.y + PLATE.d;
const STRIP = { x0: PLATE.x + 58, x1: PLATE.x + PLATE.w - 22, z0: -8.4, z1: -1.6, t: 0.7 };
const xOfHour = (h) => STRIP.x0 + 4 + (h / M.T_END) * (STRIP.x1 - STRIP.x0 - 8);
{
  const plan = { x: STRIP.x0, y: YF, w: STRIP.x1 - STRIP.x0, d: STRIP.t, r: 0.3 };
  const minor = [];
  const major = [];
  for (let i = 0; i <= M.T_END * 2; i++) {
    const x = xOfHour(i / 2);
    (i % 2 === 0 ? major : minor).push(k.segment([x, YF + STRIP.t, STRIP.z1], [x, YF + STRIP.t, STRIP.z1 - (i % 2 === 0 ? 3.4 : 1.8)], P));
  }
  const xe = xOfHour(M.T_EU);
  const red = k.segment([xe, YF + STRIP.t, STRIP.z0], [xe, YF + STRIP.t, STRIP.z0 + 2.4], P);
  back.push(S(k.slabOf(plan, STRIP.z0, STRIP.z1 - STRIP.z0, P, 2), { tone: "lo", crease: "none", inner: Ln(minor.join(""), { tone: "lo" }) + Ln(major.join(""), { tone: "mid" }) + Ln(red, { tone: "red" }) }));
  back.push(Dots([at([STRIP.x0 + 1.6, YF + STRIP.t, (STRIP.z0 + STRIP.z1) / 2]), at([STRIP.x1 - 1.6, YF + STRIP.t, (STRIP.z0 + STRIP.z1) / 2])], { size: 0.4 }));
}
const CURSOR0 = xOfHour(0);
const cursorSvg = (() => {
  const plan = { x: CURSOR0 - 1.3, y: YF + STRIP.t, w: 2.6, d: 1.2, r: 0.3 };
  return S(k.slabOf(plan, STRIP.z0 - 0.8, STRIP.z1 - STRIP.z0 + 1.6, P, 2, 0.2), { tone: "hi", lit: true }) + Ln(k.segment([CURSOR0, YF + STRIP.t + 1.2, STRIP.z0 - 0.4], [CURSOR0, YF + STRIP.t + 1.2, STRIP.z1 + 0.4], P), { tone: "lit" });
})();
// label plate at the front-left corner, one engraved label
{
  const label = { x: PLATE.x + 12, y: PLATE.y + PLATE.d - 26, w: 40, d: 16, r: 1.5 };
  back.push(S(k.slabOf(label, 0, 0.8, P, 4), { tone: "lo" }));
  back.push(Ln(k.planOutline(k.insetPlan(label, 1.6), 0.8, P, 4), { tone: "faint" }));
  back.push(k.faceTextSvg(k.topMatrix([label.x + 5, label.y + 7], 0.8, P, "x"), "SC-CO2", { size: 4.2, tone: "mid" }));
  back.push(Ln([[label.x + 5, label.y + 10.5, 26], [label.x + 5, label.y + 13, 18]].map(([x, y, len]) => k.lineOnTop([x, y], [x + len, y], 0.8, P)).join(""), { tone: "lo", free: true }));
  back.push(Dots([at([label.x + label.w - 3, label.y + 3, 0.8]), at([label.x + label.w - 3, label.y + label.d - 3, 0.8])], { size: 0.45 }));
}

// ---------- extractor: skirt, insulated shell with a cut-away window onto the bean bed, bolted closure ----------
const EF = G.frameOf([EX.x, EX.y, 0], UP, [1, 0, 0], [0, 1, 0]);
cyl("ex.base", EX.x, EX.y, EX.r + 3.5, 0, 2.5, { tone: "lo" }, { steps: 72, extra: Dots(G.dotsOf(EF, 2.5, EX.r + 2, 12, P, { all: true }), { size: 0.55, tone: "mid" }) });
const skirtOpen = (() => {
  const t0 = towardA + 0.55;
  const rr = EX.r + 0.05;
  const pts = [];
  for (let i = 0; i <= 12; i++) { const t = t0 - 0.22 + (0.44 * i) / 12; pts.push([EX.x + rr * Math.cos(t), EX.y + rr * Math.sin(t), 6]); }
  for (let i = 0; i <= 12; i++) { const t = t0 + 0.22 - (0.44 * i) / 12; pts.push([EX.x + rr * Math.cos(t), EX.y + rr * Math.sin(t), 20]); }
  return `<path class="dc-cavity" d="${path3(pts, true)}"/>` + Ln(path3(pts, true), { tone: "lo" });
})();
const EXSKIRT = cyl("ex.skirt", EX.x, EX.y, EX.r, 2.5, EX.skirt, { tone: "mid" }, { steps: 72, inner: skirtOpen + Ln(k.sideArc(EX.x, EX.y, EX.r, EX.skirt - 3, P, 40), { tone: "faint" }) });
// shell courses (cladding over the insulation); the middle course carries the window
const WIN = { z0: 64, z1: 126, t0: towardA - 0.62, t1: towardA + 0.62 };
const WALL = { clad: 0.6, insul: 3.2, steel: 3.4 }; // drawn thicknesses: cladding, insulation, steel wall (schematic)
const BEANS = [];
function extractorWindow() {
  const rr = EX.r;
  const n = 28;
  const ringPts = (z, r = rr, a0 = WIN.t0, a1 = WIN.t1) => Array.from({ length: n + 1 }, (_, i) => { const t = a0 + ((a1 - a0) * i) / n; return [EX.x + r * Math.cos(t), EX.y + r * Math.sin(t), z]; });
  const opening = [...ringPts(WIN.z0), ...ringPts(WIN.z1).reverse()];
  const parts = [`<clipPath id="dc-exwin"><path d="${path3(opening, true)}"/></clipPath>`, `<g clip-path="url(#dc-exwin)">`, `<path class="dc-bed" d="${path3(opening, true)}"/>`];
  // the bean bed: beans seen through the cut, back rows first (drawn smaller and darker), each with its crease
  const box2 = opening.map(at);
  const xs = box2.map((p) => p[0]);
  const ys = box2.map((p) => p[1]);
  const [minX, maxX, minY, maxY] = [Math.min(...xs) - 4, Math.max(...xs) + 4, Math.min(...ys) - 4, Math.max(...ys) + 4];
  const bw = 2.5 * KS;
  const beans = [];
  for (let layer = 0; layer < 2; layer++) {
    const step = bw * (layer ? 1.9 : 2.1);
    for (let y = minY; y < maxY; y += step * 0.62) for (let x = minX + ((Math.round(y / step) % 2) * step) / 2; x < maxX; x += step) {
      const cx = x + (rnd() - 0.5) * step * 0.5;
      const cy = y + (rnd() - 0.5) * step * 0.4;
      const rx = bw * (0.95 + rnd() * 0.2) * (layer ? 1 : 0.92);
      const ry = rx * 0.68;
      const a = (rnd() - 0.5) * 120;
      beans.push({ cx, cy, rx, ry, a, layer });
    }
  }
  const bean = ({ cx, cy, rx, ry, a, layer }) => {
    const t = (a * Math.PI) / 180;
    const ux = Math.cos(t);
    const uy = Math.sin(t);
    const c0 = [cx - ux * rx * 0.62, cy - uy * rx * 0.62];
    const c1 = [cx + ux * rx * 0.62, cy + uy * rx * 0.62];
    const bend = ry * 0.22;
    const m = [cx - uy * bend, cy + ux * bend];
    return `<g class="dc-bean" data-layer="${layer}"><ellipse cx="${f2(cx)}" cy="${f2(cy)}" rx="${f2(rx)}" ry="${f2(ry)}" transform="rotate(${f2(a)} ${f2(cx)} ${f2(cy)})"/><path class="dc-crease" data-free="both" d="M${f2(c0[0])} ${f2(c0[1])}Q${f2(m[0])} ${f2(m[1])} ${f2(c1[0])} ${f2(c1[1])}"/></g>`;
  };
  parts.push(beans.map(bean).join(""));
  // CO2 rising through the bed (dots moved by the page)
  for (let i = 0; i < 7; i++) {
    const t = WIN.t0 + 0.12 + ((WIN.t1 - WIN.t0 - 0.24) * (i + 0.5)) / 7;
    const r = rr - 4 - (i % 3) * 2.5;
    const a = [EX.x + r * Math.cos(t), EX.y + r * Math.sin(t), WIN.z1 + 2];
    const b = [EX.x + r * Math.cos(t), EX.y + r * Math.sin(t), WIN.z0 - 2];
    parts.push(`<path class="dc-rise" data-free="both" data-o="${f2(i * 3.7)}" d="${path3([b, a])}"/>`);
  }
  parts.push(`</g>`);
  // the cut through the wall: the sill and the left jamb in three layers (steel, insulation, cladding)
  const layers = [[rr, rr - WALL.clad, "dc-clad"], [rr - WALL.clad, rr - WALL.clad - WALL.insul, "dc-insul"], [rr - WALL.clad - WALL.insul, rr - WALL.clad - WALL.insul - WALL.steel, "dc-steel"]];
  for (const [r0, r1, cls] of layers) parts.push(`<path class="${cls}" data-face="sill" d="${path3([...ringPts(WIN.z0, r0), ...ringPts(WIN.z0, r1).reverse()], true)}"/>`);
  const ja = WIN.t0;
  const jp = (r, z) => [EX.x + r * Math.cos(ja), EX.y + r * Math.sin(ja), z];
  for (const [r0, r1, cls] of layers) parts.push(`<path class="${cls}" data-face="jamb" d="${path3([jp(r0, WIN.z0), jp(r0, WIN.z1), jp(r1, WIN.z1), jp(r1, WIN.z0)], true)}"/>`);
  // layer seams on the sill and jamb, ending on the opening outline
  const seams = layers.slice(1).map(([r0]) => path3(ringPts(WIN.z0, r0)) + path3([jp(r0, WIN.z0), jp(r0, WIN.z1)])).join("");
  parts.push(Ln(seams, { tone: "lo" }));
  parts.push(Ln(path3(opening, true), { tone: "mid" }));
  BEANS.push(beans.length);
  return parts.join("");
}
const EXC = [EX.skirt, 64, 126, EX.top];
const EXSHELL = [];
for (let i = 0; i < EXC.length - 1; i++) {
  const [z0, z1] = [EXC[i], EXC[i + 1]];
  const win = z0 === WIN.z0 ? extractorWindow() : "";
  // cladding bands (stainless straps over the insulation)
  const bands = [];
  const f = Math.atan2(k.towardViewer(P)[1], k.towardViewer(P)[0]);
  const arc = (z, a0, a1) => path3(Array.from({ length: 13 }, (_, j) => { const t = a0 + ((a1 - a0) * j) / 12; return [EX.x + EX.r * Math.cos(t), EX.y + EX.r * Math.sin(t), z]; }));
  for (let z = z0 + 10; z < z1 - 4; z += 12) {
    if (z0 === WIN.z0) bands.push(arc(z, f - Math.PI / 2, WIN.t0), arc(z, WIN.t1, f + Math.PI / 2));
    else bands.push(k.sideArc(EX.x, EX.y, EX.r, z, P, 40));
  }
  EXSHELL.push(cyl(`ex.course${i}`, EX.x, EX.y, EX.r, z0, z1, { tone: "hi", crease: "lo" }, { steps: 80, inner: Ln(bands.join(""), { tone: "faint" }), extra: win }));
}
// bolted closure: body flange, head flange, stud nuts on top, a domed head
const FL0 = EX.top;
const FL1 = EX.top + EX.fl;
const FL2 = FL1 + EX.fl;
cyl("ex.bodyflange", EX.x, EX.y, EX.r + 3.2, FL0, FL1, { tone: "mid" }, { steps: 80, inner: Ln(k.sideArc(EX.x, EX.y, EX.r + 3.2, FL0 + 1.2, P, 40), { tone: "faint" }) });
cyl("ex.headflange", EX.x, EX.y, EX.r + 3.2, FL1, FL2, { tone: "mid" }, { steps: 80, inner: Ln(k.sideArc(EX.x, EX.y, EX.r + 3.2, FL2 - 1.2, P, 40), { tone: "faint" }) });
{
  const n = 16;
  const studs = [];
  for (let i = 0; i < n; i++) { const t = (i / n) * Math.PI * 2 + 0.1; studs.push([EX.x + (EX.r + 1.2) * Math.cos(t), EX.y + (EX.r + 1.2) * Math.sin(t)]); }
  for (const [x, y] of byDepth(studs)) {
    cyl("ex.nut", x, y, 1.05, FL2, FL2 + 1.6, { tone: "mid" }, { steps: 12 });
    cyl("ex.stud", x, y, 0.5, FL2 + 1.6, FL2 + 2.4, { tone: "mid" }, { steps: 8 });
  }
}
const exHead = dome("ex.head", EX.x, EX.y, FL2, EX.headR, EX.head);
const exTop = (() => {
  const s0 = 8.4;
  const F = G.frameAlong([EX.x, EX.y, FL2 + s0], UP);
  disc("ex.topboss", F, 0, 9.6, 3.6, { tone: "mid" }, { seated: true, cut: [exHead] });
  disc("ex.topflange", F, 9.6, 10.8, 4.6, { tone: "mid" }, { extra: Dots(G.dotsOf(F, 10.8, 3.9, 8, P, { all: true }), { size: 0.38, tone: "lo" }) });
  return [EX.x, EX.y, FL2 + s0 + 10.8];
})();
// a relief valve on the head
{
  const p = [EX.x + 9 * Math.cos(towardA - 1.6), EX.y + 9 * Math.sin(towardA - 1.6), 0];
  const zr = FL2 + EX.head * Math.sqrt(Math.max(0, 1 - (9 / EX.headR) ** 2));
  const face = pad("ex.relief.pad", exHead, [p[0], p[1], zr], UP, 1.6, 1.2);
  const F = G.frameAlong(face, UP);
  disc("ex.relief.body", F, 0, 3.4, 1.4, { tone: "mid" }, {});
  disc("ex.relief.bonnet", F, 3.4, 5.2, 0.95, { tone: "mid" }, {});
  disc("ex.relief.cap", F, 5.2, 6, 1.2, { tone: "mid" }, {});
}
// pressure gauge high on the shell (dial 0–300 bar, needle set by the page) and a thermometer
const GAUGE = {};
{
  const ang = towardA + 0.95;
  const n = [Math.cos(ang), Math.sin(ang), 0];
  const face = pad("ex.pi.pad", EXSHELL, [EX.x + EX.r * n[0], EX.y + EX.r * n[1], 138], n, 1.6, 1.2);
  const SF = G.frameAlong(face, n);
  disc("ex.pi.stem", SF, 0, 1, 0.8, { tone: "mid" }, {});
  disc("ex.pi.stem2", SF, 2.2, 3, 0.8, { tone: "mid" }, {});
  disc("ex.pi.nut", SF, 1, 2.2, 1.3, { tone: "mid" }, {});
  const GF = G.frameOf(G.add3(face, G.mul3(n, 3)), n, [0, 0, -1], G.cross3(n, [0, 0, -1]));
  const from = Math.PI / 4;
  const to = (Math.PI * 7) / 4;
  const dial = Ln(G.circleOf(GF, 1.8, 3.4, P, 40), { tone: "lo" }) + Ln(G.spokesOf(GF, 1.8, 2.6, 3.4, 7, P, { from, to: to + (to - from) / 6 }), { tone: "lo" }) +
    `<path class="iso-line" data-tone="hi" data-free="end" data-part="needle" d=""/>` + Dots([at(G.pointOf(GF, 1.8, 0, 0))], { size: 0.5, tone: "hi" });
  disc("ex.pi", GF, 0, 1.8, 4, { tone: "hi" }, { extra: dial });
  Object.assign(GAUGE, { F: GF, s: 1.8, r: 2.9, from, to, max: 300 });
}
{
  const ang = towardA + 1.0;
  const n = [Math.cos(ang), Math.sin(ang), 0];
  const face = pad("ex.ti.pad", EXSHELL, [EX.x + EX.r * n[0], EX.y + EX.r * n[1], 44], n, 1.3, 1);
  const TF = G.frameAlong(face, n);
  disc("ex.ti.well", TF, 0, 2.4, 0.6, { tone: "mid" }, {});
  const DF = G.frameOf(G.add3(face, G.mul3(n, 2.4)), n, [0, 0, -1], G.cross3(n, [0, 0, -1]));
  disc("ex.ti", DF, 0, 1.4, 2.4, { tone: "mid" }, { extra: Ln(G.circleOf(DF, 1.4, 1.9, P, 28), { tone: "lo" }) });
}
// manway on the lowest course: pad, bolted cover, davit arm
{
  const ang = towardA - 0.15;
  const n = [Math.cos(ang), Math.sin(ang), 0];
  const face = pad("ex.manway.pad", EXSHELL, [EX.x + EX.r * n[0], EX.y + EX.r * n[1], 45], n, 6, 2.2);
  const F = G.frameAlong(face, n);
  disc("ex.manway.flange", F, 0, 1.2, 7.2, { tone: "mid" }, {});
  disc("ex.manway.cover", F, 1.2, 2.6, 7.2, { tone: "hi" }, { extra: Dots(G.dotsOf(F, 2.6, 6.3, 14, P, { all: true }), { size: 0.4, tone: "lo" }) + Ln(G.circleOf(F, 2.6, 4.4, P, 40), { tone: "faint" }) });
  disc("ex.manway.boss", F, 2.6, 3.6, 1.4, { tone: "mid" }, {});
}
// CO2 inlet low on the shell, facing the heat exchanger
const exIn = pad("ex.in", EXSKIRT, [EX.x + EX.r, EX.y, HX.z], [1, 0, 0], 3.2, 3);
// ---------- washing column: skirt, shell with a window onto the packing, heads, nozzles ----------
const WF = G.frameOf([WS.x, WS.y, 0], UP, [1, 0, 0], [0, 1, 0]);
cyl("ws.base", WS.x, WS.y, WS.r + 2.6, 0, 2, { tone: "lo" }, { steps: 48, extra: Dots(G.dotsOf(WF, 2, WS.r + 1.4, 8, P, { all: true }), { size: 0.5, tone: "mid" }) });
const wsSkirt = cyl("ws.skirt", WS.x, WS.y, WS.r, 2, WS.skirt, { tone: "mid" }, { steps: 48, inner: Ln(k.sideArc(WS.x, WS.y, WS.r, WS.skirt - 2.5, P, 28), { tone: "faint" }) });
const WWIN = { z0: 76, z1: 126, t0: towardA - 0.7, t1: towardA + 0.7 };
function washerWindow() {
  const rr = WS.r;
  const n = 20;
  const ringPts = (z, r = rr) => Array.from({ length: n + 1 }, (_, i) => { const t = WWIN.t0 + ((WWIN.t1 - WWIN.t0) * i) / n; return [WS.x + r * Math.cos(t), WS.y + r * Math.sin(t), z]; });
  const opening = [...ringPts(WWIN.z0), ...ringPts(WWIN.z1).reverse()];
  const parts = [`<clipPath id="dc-wswin"><path d="${path3(opening, true)}"/></clipPath>`, `<g clip-path="url(#dc-wswin)">`, `<path class="dc-water" d="${path3(opening, true)}"/>`];
  // random packing (rings seen at all angles)
  const pts = opening.map(at);
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const rs = 1.25 * KS;
  const rings = [];
  for (let y = Math.min(...ys); y < Math.max(...ys) + rs; y += rs * 1.9) for (let x = Math.min(...xs) - rs; x < Math.max(...xs) + rs; x += rs * 2.2) {
    const cx = x + (rnd() - 0.5) * rs;
    const cy = y + (rnd() - 0.5) * rs;
    const ry = rs * (0.35 + rnd() * 0.65);
    rings.push(`<ellipse class="dc-ring" cx="${f2(cx)}" cy="${f2(cy)}" rx="${f2(rs)}" ry="${f2(ry)}" transform="rotate(${f2((rnd() - 0.5) * 90)} ${f2(cx)} ${f2(cy)})"/>`);
  }
  parts.push(rings.join(""));
  // water trickling down over the packing, CO2 rising through it
  for (let i = 0; i < 5; i++) {
    const t = WWIN.t0 + 0.15 + ((WWIN.t1 - WWIN.t0 - 0.3) * (i + 0.5)) / 5;
    const r = rr - 2.5 - (i % 2) * 2;
    const a = [WS.x + r * Math.cos(t), WS.y + r * Math.sin(t), WWIN.z1 + 2];
    const b = [WS.x + r * Math.cos(t), WS.y + r * Math.sin(t), WWIN.z0 - 2];
    parts.push(`<path class="${i % 2 ? "dc-rise" : "dc-fall"}" data-free="both" data-o="${f2(i * 2.9)}" d="${path3(i % 2 ? [b, a] : [a, b])}"/>`);
  }
  parts.push(`</g>`);
  const sill = [...ringPts(WWIN.z0, rr), ...ringPts(WWIN.z0, rr - 1.6).reverse()];
  parts.push(`<path class="dc-steel" data-face="sill" d="${path3(sill, true)}"/>`);
  const ja = WWIN.t0;
  const jp = (r, z) => [WS.x + r * Math.cos(ja), WS.y + r * Math.sin(ja), z];
  parts.push(`<path class="dc-steel" data-face="jamb" d="${path3([jp(rr, WWIN.z0), jp(rr, WWIN.z1), jp(rr - 1.6, WWIN.z1), jp(rr - 1.6, WWIN.z0)], true)}"/>`);
  parts.push(Ln(path3(opening, true), { tone: "mid" }));
  return parts.join("");
}
const WSC = [WS.skirt, WWIN.z0, WWIN.z1, WS.top];
const WSSHELL = [];
for (let i = 0; i < WSC.length - 1; i++) {
  const [z0, z1] = [WSC[i], WSC[i + 1]];
  WSSHELL.push(cyl(`ws.course${i}`, WS.x, WS.y, WS.r, z0, z1, { tone: "hi", crease: "lo" }, { steps: 56, extra: z0 === WWIN.z0 ? washerWindow() : "" }));
}
const wsHead = dome("ws.head", WS.x, WS.y, WS.top, WS.r, WS.head);
const wsTop = (() => {
  const F = G.frameAlong([WS.x, WS.y, WS.top + 3.6], UP);
  disc("ws.topboss", F, 0, 4.4, 2.6, { tone: "mid" }, { seated: true, cut: [wsHead] });
  return [WS.x, WS.y, WS.top + 8];
})();
const WS_IN_Z = 66;
const wsIn = pad("ws.in", WSSHELL, [WS.x - WS.r, WS.y, WS_IN_Z], [-1, 0, 0], 3.2, 2.6);
const wsWaterIn = pad("ws.waterin", WSSHELL, [WS.x, WS.y + WS.r, 130], [0, 1, 0], 2, 2.2);
const wsWaterOut = pad("ws.waterout", WSSHELL, [WS.x, WS.y + WS.r, 31], [0, 1, 0], 2, 2.2);

// ---------- caffeine-water tank: legs, vessel, sight glass, nozzles ----------
const CF = G.frameOf([CT.x, CT.y, CT.z0], UP, [1, 0, 0], [0, 1, 0]);
const ctv = vessel(CT.z1 - CT.z0, CT.r, CT.head);
const SIGHT = { t0: towardA - 0.18, t1: towardA + 0.18, z0: CT.z0 + CT.head + 2, z1: CT.z1 - CT.head - 2 };
let sightSvg = "";
{
  const n = 8;
  const rr = CT.r + 0.02;
  const arc = (z) => Array.from({ length: n + 1 }, (_, i) => { const t = SIGHT.t0 + ((SIGHT.t1 - SIGHT.t0) * i) / n; return [CT.x + rr * Math.cos(t), CT.y + rr * Math.sin(t), z]; });
  const slot = [...arc(SIGHT.z0), ...arc(SIGHT.z1).reverse()];
  // liquid: the slot clipped by a hull that rises with the level (moved by the page)
  const hull = k.cylinder(CT.x, CT.y, CT.r + 1, -60, 60, P, 40).fill;
  sightSvg =
    `<path class="dc-glass" d="${path3(slot, true)}"/>` +
    `<clipPath id="dc-level"><path data-part="level" d="${hull}" transform="${k.translateAlong(P, [0, 0, SIGHT.z0])}"/></clipPath>` +
    `<path class="dc-cafwater" clip-path="url(#dc-level)" d="${path3(slot, true)}"/>` +
    Ln(path3(slot, true), { tone: "mid" });
}
const ctBody = turned("ct.body", CF, ctv.prof, { tone: "hi", crease: "lo" }, { smooth: { slope: ctv.slope, radius: ctv.radius }, extra: sightSvg, inner: Ln(k.sideArc(CT.x, CT.y, CT.r, CT.z0 + CT.head + 0.3, P, 28) + k.sideArc(CT.x, CT.y, CT.r, CT.z1 - CT.head - 0.3, P, 28), { tone: "faint" }) });
for (let i = 0; i < 3; i++) {
  const t = towardA + Math.PI / 2 + (i * Math.PI * 2) / 3;
  // legs stand under the bottom head; each top meets the head's surface at radius 6.5
  const rho = 6.5;
  const c = [CT.x + rho * Math.cos(t), CT.y + rho * Math.sin(t)];
  const zTop = CT.z0 + CT.head * (1 - Math.sqrt(1 - (rho / CT.r) ** 2)) - 0.1;
  box("ct.leg", [c[0] - 0.7, c[1] - 0.7, 0.8], [c[0] + 0.7, c[1] + 0.7, zTop], { tone: "mid" }, { r: 0.2 });
  box("ct.foot", [c[0] - 1.6, c[1] - 1.6, 0], [c[0] + 1.6, c[1] + 1.6, 0.8], { tone: "lo" }, { r: 0.3 });
}
const ctIn = pad("ct.in", ctBody, [CT.x - CT.r, CT.y, 31], [-1, 0, 0], 2.2, 2);
const ctOut = pad("ct.out", ctBody, [CT.x, CT.y + CT.r, CT.z0 + CT.head + 2.6], [0, 1, 0], 2.2, 2);
{
  const F = G.frameAlong([CT.x, CT.y, CT.z1 - 1.2], UP);
  disc("ct.vent", F, 0, 3, 1, { tone: "mid" }, { seated: true, cut: [ctBody] });
  disc("ct.ventcap", F, 3, 3.8, 1.6, { tone: "mid" }, {});
}

// ---------- heat exchanger (shell and tube) on two saddles ----------
const HF = G.frameOf([HX.x0, HX.y, HX.z], [1, 0, 0], [0, 1, 0], [0, 0, 1]);
const hxv = vessel(HX.x1 - HX.x0, HX.r, 3, [true, false]);
const hxShell = turned("hx.shell", HF, hxv.prof, { tone: "hi", crease: "lo" }, { smooth: { slope: hxv.slope, radius: hxv.radius }, inner: Ln(G.arcOf(HF, 3.2, HX.r, P) + G.arcOf(HF, 20, HX.r, P), { tone: "faint" }) });
disc("hx.flange", HF, HX.x1 - HX.x0, HX.x1 - HX.x0 + 1.4, HX.r + 1.3, { tone: "mid" }, { extra: Dots(G.dotsOf(HF, HX.x1 - HX.x0 + 1.4, HX.r + 0.6, 12, P, { fade: [0.04, 0.42] }), { size: 0.35, tone: "lo" }) });
const hxc = vessel(9, HX.r - 0.6, 3, [false, true]);
const hxChannel = turned("hx.channel", G.frameOf([HX.x1 + 1.4, HX.y, HX.z], [1, 0, 0], [0, 1, 0], [0, 0, 1]), hxc.prof, { tone: "hi", crease: "lo" }, { smooth: { slope: hxc.slope, radius: hxc.radius } });
const hxIn = (() => {
  const F = G.frameAlong([HX.x1 + 1.4 + 7.6, HX.y, HX.z], [1, 0, 0]);
  disc("hx.inboss", F, 0, 3.2, 3.2, { tone: "mid" }, { seated: true, cut: [hxChannel] });
  return [HX.x1 + 1.4 + 7.6 + 3.2, HX.y, HX.z];
})();
const hxOut = pad("hx.out", hxShell, [-30, HX.y + HX.r, HX.z], [0, 1, 0], 3.2, 1.6);
for (const x of [HX.x0 + 7, HX.x1 - 7]) {
  box("hx.saddle", [x - 1.6, HX.y - 3.4, 1.2], [x + 1.6, HX.y + 3.4, HX.z - HX.r], { tone: "lo" }, { r: 0.2 });
  box("hx.saddlefoot", [x - 2.6, HX.y - 6.4, 0], [x + 2.6, HX.y + 6.4, 1.2], { tone: "lo" }, { r: 0.3 });
}
// heating-water connections on the shell (in and out), each a short stub closed by a blind flange
for (const x of [-20, -42]) {
  const f = pad("hx.hw", hxShell, [x, HX.y - HX.r, HX.z], [0, -1, 0], 1.3, 1.2);
  pipe("hx.hwline", [f, G.add3(f, [0, -5, 0])], 0.9, { flanges: [true, false], blind: [false, true], ends: [true, false], flow: "heat" });
}

// ---------- circulation compressor with its motor on a skid ----------
box("cp.skid", [CP.x0 - 6, CP.y - 9, 0], [CP.x0 + 40, CP.y + 9, 3], { tone: "lo" }, { r: 1.2, steps: 3, bevel: 0.4, extra: Dots([[CP.x0 - 3, CP.y - 6], [CP.x0 + 37, CP.y - 6], [CP.x0 - 3, CP.y + 6], [CP.x0 + 37, CP.y + 6]].map(([x, y]) => at([x, y, 3])), { size: 0.45 }) });
box("cp.pedestal", [CP.x0 + 2, CP.y - 4, 3], [CP.x0 + 6, CP.y + 4, CP.z - CP.r], { tone: "mid" });
const PX = G.frameOf([CP.x0, CP.y, CP.z], [1, 0, 0], [0, 1, 0], [0, 0, 1]);
const casing = disc("cp.casing", PX, 0, 8, CP.r, { tone: "hi" }, { bevel: 0.4, extra: Dots(G.dotsOf(PX, 0, CP.r - 1, 10, P, { fade: [0.04, 0.42] }), { size: 0.35, tone: "lo" }) });
disc("cp.bearing", PX, 8, 10, 3, { tone: "mid" }, {});
box("cp.guard", [CP.x0 + 10, CP.y - 3.5, 3], [CP.x0 + 15, CP.y + 3.5, CP.z + 4], { tone: "mid" }, { r: 0.6, extra: Ln(path3([[CP.x0 + 10, CP.y + 3.5, CP.z], [CP.x0 + 15, CP.y + 3.5, CP.z]]), { tone: "faint" }) });
box("cp.motorfeet", [CP.x0 + 17, CP.y - 5, 3], [CP.x0 + 27, CP.y + 5, 5.8], { tone: "lo" });
{
  const MF = G.frameOf([CP.x0 + 15, CP.y, CP.z], [1, 0, 0], [0, 1, 0], [0, 0, 1]);
  const ribs = k.fadedSvg(G.ribsOf(MF, 1.2, 13.8, 5.4, 28, P, { fade: [0.1, 0.55], seams: true }), { tone: "lo" });
  disc("cp.motor", MF, 0, 15, 5.4, { tone: "mid" }, { extra: ribs });
  disc("cp.motorcap", MF, 15, 16.4, 4.2, { tone: "mid" }, {});
  box("cp.terminal", [CP.x0 + 20, CP.y - 2, CP.z + 5.2], [CP.x0 + 24, CP.y + 2, CP.z + 8], { tone: "mid" });
}
const cpIn = pad("cp.suction", casing, [CP.x0 + 4, CP.y, CP.z + CP.r], UP, 3.2, 1.4);
const cpOut = (() => {
  const F = G.frameAlong([CP.x0 + 0.4, CP.y, CP.z], [-1, 0, 0]);
  disc("cp.discharge", F, 0, 2.6, 3.2, { tone: "mid" }, { seated: true, cut: [casing] });
  return [CP.x0 - 2.2, CP.y, CP.z];
})();

// ---------- the CO2 loop ----------
// 1. extractor top -> over -> down beside the washer -> washer bottom inlet (CO2 loaded with caffeine)
const RUN1 = 194;
pipe("co2.loaded", [exTop, [EX.x, EX.y, RUN1], [16, EX.y, RUN1], [16, EX.y, WS_IN_Z], wsIn], LOOP_R, { flow: "co2", dots: true, bend: 3.2, valves: [{ at: 0.2, R: 2.8 }], flanges: [false, true] });
// 2. washer top -> back -> down to the compressor suction (washed CO2)
const RUN2 = 160;
pipe("co2.washed", [wsTop, [WS.x, WS.y, RUN2], [WS.x, CP.y, RUN2], [WS.x, CP.y, cpIn[2] + 14], [CP.x0 + 4, CP.y, cpIn[2] + 14], cpIn], LOOP_R, { flow: "co2", dots: true, bend: 3, flanges: [false, true] });
// 3. compressor discharge -> heat exchanger channel
pipe("co2.discharge", [cpOut, hxIn], LOOP_R, { flow: "co2", dots: true, valves: [{ at: 0.45, R: 2.8 }] });
// 4. heat exchanger -> extractor bottom inlet (hot, supercritical CO2)
pipe("co2.feed", [hxOut, [hxOut[0], EX.y, HX.z], exIn], LOOP_R, { flow: "co2", dots: true, bend: 3, valves: [{ at: 0.62, R: 2.8 }] });

// ---------- water: fresh water into the washer top, caffeine water out to the tank, tank to sale ----------
pipe("water.in", [wsWaterIn, G.add3(wsWaterIn, [0, 14, 0])], WATER_R, { flow: "water", flanges: [true, false], blind: [false, true], ends: [true, false], valves: [{ at: 0.5, R: 2 }], dots: true });
pipe("water.out", [wsWaterOut, [WS.x, CT.y, ctIn[2]], ctIn], WATER_R, { flow: "caf", dots: true, bend: 3, valves: [{ at: 0.3, R: 2 }] });
pipe("caf.sale", [ctOut, G.add3(ctOut, [0, 13, 0])], WATER_R, { flow: "caf", flanges: [true, false], blind: [false, true], ends: [true, false], valves: [{ at: 0.45, R: 2 }] });

// ---------- order, page ----------
A.settle(R, P);
R.items.sort((a, b) => a.key - b.key);
const groups = R.items.map((item) => `<g class="it" data-name="${item.name}"${item.attrs ?? ""}>${item.svg}</g>`);
const LABEL =
  "A bench model of a supercritical-CO2 decaffeination plant: a tall, insulated extractor with a bolted, domed lid, cut open to show the moist green beans inside; a washing column beside it, cut open to show its packing, where water takes the caffeine out of the CO2; a circulation compressor and a heat exchanger at the back; and a small tank in front that collects the caffeine water. Dots show the CO2 going round. A rule on the front edge runs through the hours of one batch.";
const svg = k.figureSvg({ width: W, height: H, label: LABEL, body: [...back, `<g data-part="cursor">${cursorSvg}</g>`, ...groups] });

const CSS = readFileSync(join(HERE, "style.css"), "utf8");
const SITE = `
.iso,.iso:not([data-theme]){
  --anatomy-page:#ffffff;--anatomy-card:#fbfbfa;--anatomy-text:#57575a;--anatomy-strong:#18181a;--anatomy-muted:#8c8c90;
  --anatomy-paper:#fbfbfa;--anatomy-face:#ffffff;--anatomy-top:#ffffff;
  --anatomy-shade-0:#dcdcd9;--anatomy-shade-1:#e5e5e2;--anatomy-shade-2:#ededea;--anatomy-shade-3:#f4f4f1;
  --anatomy-lit-top:#ffffff;--anatomy-lit-shade:#eeeeeb;
  --anatomy-hi:#26262a;--anatomy-mid:#8a8a8f;--anatomy-lo:#b4b4b8;--anatomy-faint:#d4d4d6;--anatomy-lit:#000000;
  --anatomy-halo:#8a8a80;--anatomy-halo-opacity:.32;--anatomy-dot:#3a3a3e;
  --anatomy-red:#e5484d;--anatomy-green:#30a46c;--anatomy-blue:#3e63dd;
  --anatomy-lift:inset 0 1px 0 0 #ffffff,0 0 0 1px #0000000f,0 1px 1px -.5px #0000000a,0 3px 3px -1.5px #0000000a,0 6px 6px -3px #0000000a,0 12px 12px -6px #0000000a;
}
body{background:#fff}
`;
const DATA = {
  P,
  C: M.C,
  tEU: M.T_EU,
  gauge: GAUGE,
  strip: { x0: xOfHour(0), x1: xOfHour(M.T_END), y: YF + STRIP.t, z: STRIP.z1 },
  sight: { z0: SIGHT.z0, z1: SIGHT.z1 },
};
const LIVE = readFileSync(join(HERE, "live.js"), "utf8").replace("__DATA__", JSON.stringify(DATA)).replace("__STATE__", M.stateAt.toString());
const body =
  `<style id="cf-site-light">${SITE}</style><style>${CSS}</style>` +
  k.plateHtml({
    fig: FIG,
    title: "Decaffeination with CO2",
    hint: "Drag or ← → through the hours",
    readout: M.readout(0),
    keys: [
      { mark: "lit", label: "Hour rule: one batch of 11 h; red tick, beans below the EU limit of 0.1 % caffeine" },
      { mark: "raised", label: "Extractor (left) with moist green beans; washing column (right): caffeine goes from CO2 into water" },
      { mark: "dotted", label: "CO2 loop: compressor and heat exchanger at the back; caffeine water collects in the tank in front" },
    ],
    caption: M.caption(),
    body: `<div class="iso-stage dc-stage" tabindex="0" role="slider" aria-label="Hours into one decaffeination batch; left and right arrows step a quarter hour" aria-valuemin="0" aria-valuemax="${M.T_END}" aria-valuenow="0" aria-valuetext="${M.readout(0)}">${svg}</div>`,
  });
const page = k.pageHtml({ title: "Decaffeination with supercritical CO2", theme: "light", body, script: kitScript() + LIVE, width: 720 });
mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, "decaf-light.html"), page);
console.log("wrote decaf-light.html", `${(page.length / 1024).toFixed(0)} KB`, `${R.items.length} items`, `${R.solids.length} solids`, `${BEANS[0]} beans`, `scale ${KS.toFixed(3)}`);
A.auditOrExit(R, P, {});
