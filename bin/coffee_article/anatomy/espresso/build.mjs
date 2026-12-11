// An espresso machine with its side panel off, as a bench model: water tank at the back, a vibratory pump on
// rubber mounts with its over-pressure valve (OPV) and return line, a horizontal boiler with the heating element's
// flange on its end cap, an E61 group on the front with its lever, a portafilter with spouts, a cup on the drip
// tray and a brew-pressure gauge. A second panel cuts the group open (shower screen, gasket, basket holes, the
// 18 g puck) and a trace plots pressure, flow and mass. Pulling a shot runs model.mjs's simulation in real time.
//   node build.mjs            -> assets/coffee-article/anatomy/espresso-light.html (light only)
//   node build.mjs --audit    -> geometry audit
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
const OUT = join(HERE, "..", "..", "..", "..", "assets", "coffee-article", "anatomy");
const OIL = join(HERE, "..", "..", "..", "..", "assets", "oil-article", "anatomy");
const FIG = (process.argv.find((a) => a.startsWith("--fig=")) || "--fig=Espresso").slice(6);

// ---------- world: millimetres, x across the machine, y toward the front, z up ----------
const AZIMUTH = 40;
const ELEVATION = 28;
const W = 600;
const BODY = { x0: 0, x1: 260, y0: 0, y1: 380, z0: 8, z1: 340 };
const PLINTH = { x: -6, y: -6, w: 272, d: 486, r: 6 };
const PLINTH_H = 8;
const FOOT_H = 12;
const GX = 130; // group axis
const GY = 426;
const TANK = { x: 12, y: 10, w: 234, d: 94, r: 4, z0: 8, z1: 300, water: 236 };
const PUMP = { x: 205, z: 44, y0: 140, y1: 230, r: 17, coil: [158, 212], rc: 21 };
const BLOCK = { x0: 197, x1: 213, y0: 240, y1: 256, z0: 34, z1: 54 };
const BOIL = { x0: 50, x1: 214, y: 248, z: 236, r: 64 };
const GAUGE = { x: 210, z: 292, r: 24, y0: 380, y1: 394 };
const TRAY = { x: 74, y: 382, w: 112, d: 92, r: 4, z0: 8, z1: 34 };
const GRATE_Z = 37;
const CUP = { z0: 41, h: 50, r: 31, rin: 28, floor: 47, saucer: 44 };
const PF = { z0: 106, z1: 134, r: 37 }; // portafilter body
const SPOUT = { z0: 99, dx: 9 };
const GROUP = { z0: 134 };

const FIT = [...k.boxCorners(PLINTH, -PLINTH_H - FOOT_H, 0), [BODY.x0, BODY.y0, BODY.z1 + 14], [BODY.x1, BODY.y0, BODY.z1 + 14], [70, 130, BODY.z1 + 42], [GX, 620, 150], [GX, GY, 300], [BODY.x1 + 10, 250, 236]];
const P = (() => {
  const unit = { origin: [0, 0], scale: 1, azimuth: AZIMUTH, elevation: ELEVATION };
  const pts = FIT.map((p) => k.iso(p, unit));
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const pad = 26;
  const scale = (W - pad * 2) / (Math.max(...xs) - Math.min(...xs));
  return { origin: [pad - Math.min(...xs) * scale, 18 - Math.min(...ys) * scale], scale, azimuth: AZIMUTH, elevation: ELEVATION, _h: (Math.max(...ys) - Math.min(...ys)) * scale + 18 + 22 };
})();
const H = Math.ceil(P._h);
const V = G.viewOf(P);
const KS = G.scaleOf(P);
const at = (p) => k.iso(p, P);
const S = (paths, style) => k.solidSvg(paths, style);
const Ln = (d, style) => k.lineSvg(d, style);
const Dots = (points, style) => k.dotsSvg(points, style);
const path3 = (points, closed = false) => k.pathOf(points.map(at), closed);
const f2 = (v) => Math.round(v * 100) / 100;
const UP = [0, 0, 1];
const zF = (x, y, z) => G.frameOf([x, y, z], [0, 0, 1], [1, 0, 0], [0, 1, 0]);

const R = A.recorder(P);
const record = R.solid;
function put(name, ref, svg, shapes = [], { bias = 0, attrs = "", ...rest } = {}) {
  return R.put({ name: R.nameFor(name), at: ref, bias, svg, shapes, piece: "machine", attrs, ...rest });
}
function box(name, [x0, y0, z0], [x1, y1, z1], style = {}, { r = 0.6, steps = 2, bevel = 0, extra = "", inner = "", bias = 0, attrs = "", owner } = {}) {
  const plan = { x: x0, y: y0, w: x1 - x0, d: y1 - y0, r };
  const shape = record(A.slab(plan, z0, z1 - z0, { name, owner }, steps));
  put(name, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], S(k.slabOf(plan, z0, z1 - z0, P, steps, bevel), { tone: "mid", ...style, inner }) + extra, [shape], { bias, attrs });
  return shape;
}
function turned(name, F, profile, style = {}, { extra = "", inner = "", bias = 0, smooth, bevel = 0, owner, seated, cut, attrs = "" } = {}) {
  const opts = { bevel, ...(smooth !== undefined ? { smooth } : {}) };
  const paths = G.solidOf(profile, F, P, opts);
  const mid = (profile[0][0] + profile[profile.length - 1][0]) / 2;
  const shape = record(A.solid(F, profile, { name, owner, seated, cut }));
  put(name, G.add3(F.o, G.mul3(F.a, mid)), S(paths, { tone: "mid", ...style, inner }) + extra, [shape], { bias, attrs });
  return shape;
}
const disc = (name, F, s0, s1, r, style = {}, options = {}) => turned(name, F, [[s0, r], [s1, r]], style, options);
function flangeAt(name, centre, axis, r, thick, { tone = "mid", owner, bias = 0 } = {}) {
  const F = G.frameAlong(centre, axis);
  put(name, centre, S(G.disc(-thick / 2, thick / 2, r, F, P), { tone }), [record(A.disc(F, -thick / 2, thick / 2, r, { name, owner }))], { bias });
}
// a pipe: control points -> filleted route with a flange (fitting) at each end; `core` draws the water inside it
function pipe(name, control, r, { bend = 2.6, flanges = [true, true], flangeR = 1.5, ends = [true, true], core = "", maxLength = 40, touch } = {}) {
  const line = G.fillet(control, Math.max(r * bend, 4), 10, { P, tube: r });
  const total = G.pathLength(line);
  const collars = [];
  [[0, -1], [total, 1]].forEach(([along, sign], index) => {
    if (!flanges[index]) return;
    const thick = Math.max(1.6, r * 0.7);
    const tangent = G.tangentAlong(line, along);
    collars.push({ centre: G.add3(G.pointAlong(line, along), G.mul3(tangent, (-sign * thick) / 2)), tangent, radius: r * flangeR, thick, gap: sign < 0 ? [0, thick] : [total - thick, total] });
  });
  const gaps = collars.map(({ gap }) => gap);
  R.route(name, line, r, { owner: name, gaps, ends, touch, rims: [0, 1].map((i) => (flanges[i] ? r * flangeR : r)), piece: "machine" });
  tubePieces(line, r, P, { maxLength, spacing: Math.max(1.2, Math.min(4, r * 1.3)), gaps }).forEach((piece, index) => {
    const coreSvg = core ? `<path class="cf-core" data-core="${core}" d="${k.pathOf(piece.points.map(at))}"/>` : "";
    put(`${name}:${index}`, piece.mid, tubeSvg(piece, { tone: "hi" }).replace(/<\/g>$/, `${coreSvg}</g>`), [A.tube(piece.points, piece.radii)], { route: name, chunk: index });
  });
  collars.forEach(({ centre, tangent, radius, thick }, index) => flangeAt(`${name}.fit${index}`, centre, tangent, radius, thick, { owner: name }));
  return line;
}

// ---------- the bench: plinth and feet (static back layer) ----------
const back = [];
back.push(`<path class="iso-halo" d="${k.haloOf(PLINTH, -PLINTH_H - FOOT_H, PLINTH_H, P)}"/>`);
const byDepth = (points) => [...points].sort((a, b) => k.depthOf([a[0], a[1], 0], P) - k.depthOf([b[0], b[1], 0], P));
for (const [x, y] of byDepth(k.corners(PLINTH, 18))) {
  back.push(S(k.cylinder(x, y, 9, -PLINTH_H - FOOT_H, 2, P, 28), { tone: "lo" }));
  back.push(S(k.cylinder(x, y, 7, -PLINTH_H - FOOT_H + 2, FOOT_H - 2, P, 28), { tone: "mid" }));
}
back.push(S(k.slabOf(PLINTH, -PLINTH_H, PLINTH_H, P, 6, 1.2), { tone: "mid", inner: Ln(k.sideSeam(PLINTH, -3, P, 6), { tone: "faint" }) }));
record(A.slab(PLINTH, -PLINTH_H, PLINTH_H, { name: "stand.plinth", ground: true }, 6));
// chassis floor inside the body, a little proud of the plinth
const FLOOR = { x: BODY.x0, y: BODY.y0, w: BODY.x1 - BODY.x0, d: BODY.y1 - BODY.y0, r: 3 };

// ---------- body: floor, back, left side, top and front panels; the right side panel is off ----------
box("stand.floor", [0, 0, 0], [260, 380, 8], { tone: "lo" }, { r: 3, steps: 3, inner: Ln(k.sideSeam(FLOOR, 4, P, 3), { tone: "faint" }), extra: Dots([30, 120, 210, 300, 360].map((y) => at([255, y, 8])), { size: 0.45 }) });
// a row of screw dots along the open edge of the floor
const TZ = BODY.z1 - 8; // underside of the top plate
box("panel.back", [0, 0, 8], [260, 5, TZ], { tone: "mid" });
box("panel.left", [0, 5, 8], [5, 372, TZ], { tone: "mid" });
// the top: a cup-warmer plate with a raised rail
const TOP = { x: 0, y: 0, w: 260, d: 380, r: 3 };
box("panel.top", [0, 0, TZ], [260, 380, BODY.z1], { tone: "mid" }, { r: 3, steps: 3, bevel: 0.8, extra: Ln(k.planOutline(k.insetPlan(TOP, 18), BODY.z1, P, 4), { tone: "lo" }) + Dots(k.corners(TOP, 7).map(([x, y]) => at([x, y, BODY.z1])), { size: 0.45 }) });
// the cup rail: four posts and a bent tube resting on them
const RAILZ = BODY.z1 + 12;
for (const [x, y] of [[70, 10], [190, 10], [70, 370], [190, 370], [10, 120], [10, 260], [250, 120], [250, 260]]) box("rail.post", [x - 2.4, y - 2.4, BODY.z1], [x + 2.4, y + 2.4, RAILZ - 2.2], { tone: "mid" }, { r: 2, steps: 3, owner: "rail" });
{
  const [xa, xb, ya, yb] = [10, 250, 10, 370];
  const ring = G.fillet([[130, ya, RAILZ], [xb, ya, RAILZ], [xb, yb, RAILZ], [xa, yb, RAILZ], [xa, ya, RAILZ], [130, ya, RAILZ]], 26, 10, { P, tube: 2.2 }).slice(0, -1);
  R.route("rail", ring, 2.2, { owner: "rail", closed: true, piece: "machine" });
  tubePieces(ring, 2.2, P, { maxLength: 60, closed: true }).forEach((piece, index) => put(`rail:${index}`, piece.mid, tubeSvg(piece, { tone: "hi" }), [A.tube(piece.points, piece.radii)], { route: "rail", chunk: index }));
}
// two spare shot glasses upside down on the cup warmer
for (const [x, y] of [[70, 130], [128, 160]]) {
  const F = zF(x, y, BODY.z1);
  const prof = [[0, 24], [38, 24], [40, 23]];
  put("spare.glass", [x, y, BODY.z1 + 25], `<g class="cf-glass">${S(G.solidOf(prof, F, P), { tone: "hi", crease: "none" })}</g>` + Ln(G.circleOf(F, 40, 21, P, 64), { tone: "faint" }) + Ln(G.solidOf(prof, F, P).outline, { tone: "mid" }), [record(A.solid(F, prof, { name: "spare.glass" }))]);
}
// front panel with the group bracket, the gauge, a steam knob and the power lamp
const FRONT = { x: 0, y: 372, w: 260, d: 8, r: 0.6 };
box("panel.front", [0, 372, 8], [260, 380, TZ], { tone: "mid" }, {
  inner: Ln(k.sideSeam(FRONT, TZ - 6, P, 2), { tone: "faint" }),
  extra: Dots([[8, TZ - 12], [252, TZ - 12], [8, 16], [252, 16]].map(([x, z]) => at([x, 380, z])), { size: 0.45 }),
});
// ---------- water tank at the back (translucent, with the water inside) ----------
{
  const plan = { x: TANK.x, y: TANK.y, w: TANK.w, d: TANK.d, r: TANK.r };
  const tank = k.slabOf(plan, TANK.z0, TANK.z1 - TANK.z0, P, 4, 0.6);
  const water = k.slabOf(k.insetPlan(plan, 2.4), TANK.z0 + 3, TANK.water - TANK.z0 - 3, P, 4);
  const marks = [120, 170, 220, 270].map((z) => k.pathOf([at([TANK.x + TANK.w, TANK.y + 20, z]), at([TANK.x + TANK.w, TANK.y + 34, z])])).join("");
  const svg = `<g class="cf-tank">${S(tank, { tone: "mid" })}</g><g class="cf-water">${S(water, { tone: "lo", crease: "none" })}</g>` +
    Ln(tank.outline, { tone: "mid" }) + Ln(k.ringSeam(k.ringOf(plan, 4), TANK.water, P), { tone: "faint", className: "cf-waterline" }) +
    `<path class="cf-scale" d="${k.pathOf([at([TANK.x + TANK.w, TANK.y + 20, 110]), at([TANK.x + TANK.w, TANK.y + 20, 280])])}"/>` + Ln(marks, { tone: "lo", free: true });
  put("tank", [TANK.x + TANK.w / 2, TANK.y + TANK.d / 2, (TANK.z0 + TANK.z1) / 2], svg, [record(A.slab(plan, TANK.z0, TANK.z1 - TANK.z0, { name: "tank" }, 4))]);
  box("tank.lid", [TANK.x - 2, TANK.y - 2, TANK.z1], [TANK.x + TANK.w + 2, TANK.y + TANK.d + 2, TANK.z1 + 6], { tone: "mid" }, { r: 4, steps: 3, bevel: 0.5 });
  box("tank.handle", [TANK.x + 90, TANK.y + 40, TANK.z1 + 6], [TANK.x + 144, TANK.y + 54, TANK.z1 + 12], { tone: "mid" }, { r: 3, steps: 3 });
}
// ---------- vibratory pump on two rubber mounts, the tee block and the OPV ----------
const PF_PUMP = G.frameOf([PUMP.x, 0, PUMP.z], [0, 1, 0], [1, 0, 0], [0, 0, 1]);
for (const y of [174, 196]) box("pump.mount", [PUMP.x - 8, y - 6, 8], [PUMP.x + 8, y + 6, PUMP.z - PUMP.rc + 0.1], { tone: "lo" }, { r: 2, steps: 3 });
const pumpCoil = G.solidOf([[PUMP.coil[0], PUMP.rc], [PUMP.coil[1], PUMP.rc]], PF_PUMP, P);
{
  const tube = G.solidOf([[PUMP.y0, 9], [PUMP.y0 + 8, 9], [PUMP.y0 + 8, PUMP.r], [PUMP.coil[0], PUMP.r]], PF_PUMP, P);
  const tube2 = G.solidOf([[PUMP.coil[1], PUMP.r], [PUMP.y1 - 8, PUMP.r], [PUMP.y1 - 8, 9], [PUMP.y1, 9]], PF_PUMP, P);
  put("pump.back", [PUMP.x, (PUMP.y0 + PUMP.coil[0]) / 2, PUMP.z], `<g data-vib>${S(tube, { tone: "mid" })}</g>`, [record(A.solid(PF_PUMP, [[PUMP.y0, 9], [PUMP.y0 + 8, 9], [PUMP.y0 + 8, PUMP.r], [PUMP.coil[0], PUMP.r]], { name: "pump.back" }))]);
  const ribs = k.fadedSvg(G.ribsOf(PF_PUMP, PUMP.coil[0], PUMP.coil[1], PUMP.rc, 40, P, { fade: [0.05, 0.45], seams: true }), { tone: "lo" });
  put("pump.coil", [PUMP.x, (PUMP.coil[0] + PUMP.coil[1]) / 2, PUMP.z], `<g data-vib class="cf-coil">${S(pumpCoil, { tone: "hi", inner: ribs })}</g>`, [record(A.solid(PF_PUMP, [[PUMP.coil[0], PUMP.rc], [PUMP.coil[1], PUMP.rc]], { name: "pump.coil" }))]);
  put("pump.front", [PUMP.x, (PUMP.coil[1] + PUMP.y1) / 2, PUMP.z], `<g data-vib>${S(tube2, { tone: "mid" })}</g>`, [record(A.solid(PF_PUMP, [[PUMP.coil[1], PUMP.r], [PUMP.y1 - 8, PUMP.r], [PUMP.y1 - 8, 9], [PUMP.y1, 9]], { name: "pump.front" }))]);
}
box("block", [BLOCK.x0, BLOCK.y0 - 10, BLOCK.z0], [BLOCK.x1, BLOCK.y1, BLOCK.z1], { tone: "mid" }, { r: 1, steps: 2, bevel: 0.5, extra: Dots([[BLOCK.x0 + 3, BLOCK.y0 - 7], [BLOCK.x0 + 3, BLOCK.y1 - 3]].map(([x, y]) => at([x, y, BLOCK.z1])), { size: 0.45 }) });
// the OPV stands on the block: body, spring housing, adjusting cap
const OPVF = zF(205, 248, BLOCK.z1);
turned("opv", OPVF, [[0, 6], [10, 6], [10, 5], [22, 5], [22, 7], [28, 7]], { tone: "hi" });
// ---------- boiler on two saddles, the element on its end cap, the safety valve on top ----------
const BF = G.frameOf([BOIL.x0, BOIL.y, BOIL.z], [1, 0, 0], [0, 1, 0], [0, 0, 1]);
const BL = BOIL.x1 - BOIL.x0;
for (const x of [74, 150]) box("boiler.leg", [x - 6, BOIL.y - 6, 8], [x + 6, BOIL.y + 6, BOIL.z - BOIL.r + 0.25], { tone: "lo" });
turned("boiler", BF, [[0, BOIL.r - 6], [5, BOIL.r], [BL - 5, BOIL.r], [BL, BOIL.r - 6]], { tone: "mid" }, {
  inner: Ln([28, 82, 136].map((s) => G.arcOf(BF, s, BOIL.r, P)).join(""), { tone: "faint" }),
});
const ELEM = G.frameOf([BOIL.x1, BOIL.y, BOIL.z], [1, 0, 0], [0, 1, 0], [0, 0, 1]);
turned("element.flange", ELEM, [[0, 36], [5, 36]], { tone: "mid" }, { extra: Dots(G.dotsOf(ELEM, 5, 30, 8, P, { all: true }), { size: 0.45 }) });
for (const dy of [-14, 14]) {
  const F = G.frameOf([BOIL.x1 + 5, BOIL.y + dy, BOIL.z], [1, 0, 0], [0, 1, 0], [0, 0, 1]);
  turned("element.terminal", F, [[0, 5], [3, 5], [3, 3], [12, 3]], { tone: "hi" }, { attrs: ' data-heat=""' });
}
const SAFE = zF(100, BOIL.y, BOIL.z + BOIL.r);
turned("boiler.safety", SAFE, [[0, 7], [8, 7], [8, 5], [16, 5], [16, 7.5], [22, 7.5]], { tone: "hi" });
// ---------- the E61 group on the front: bracket, body, top cap, cam housing; lever drawn by the page ----------
box("group.bracket", [GX - 8, 380, 156], [GX + 8, GY - 35 + 0.1, 188], { tone: "mid" }, { r: 0.6 });
const GF = zF(GX, GY, GROUP.z0);
// E61 shape: bayonet collar, cast body, a flange, the narrower neck and the mushroom cap (rounded top)
const cap = (u) => [84 + 14 * Math.sin(u), 30 * Math.cos(u), 1];
const capArc = Array.from({ length: 10 }, (_, i) => cap((Math.PI / 2) * (0.1 + (i * 0.88) / 9)));
const GPARTS = [
  ["group.collar", [[0, 42], [12, 42]], { inner: Ln(G.arcOf(GF, 5, 42, P), { tone: "faint" }) }],
  ["group.body", [[12, 35], [58, 35]], { inner: Ln(G.arcOf(GF, 36, 35, P), { tone: "faint" }) }],
  ["group.flange", [[58, 38], [64, 38]], { extra: Dots(G.dotsOf(GF, 64, 33, 8, P, { all: true }), { size: 0.4 }) }],
  ["group.neck", [[64, 25], [84, 25]], {}],
  ["group", [[84, 30], ...capArc, [98, 0]], {}],
];
for (const [name, prof, opts] of GPARTS) turned(name, GF, prof, { tone: "hi" }, opts);
// ---------- portafilter: lugs, body, spouts and handle ----------
const PFF = zF(GX, GY, PF.z0);
const PF_SHAPE = turned("pf", PFF, [[0, 14], [4, 24], [6, 31.4], [PF.z1 - PF.z0 - 6, 32], [PF.z1 - PF.z0 - 6, PF.r], [PF.z1 - PF.z0, PF.r]], { tone: "hi" }, {
  inner: Ln(G.arcOf(PFF, PF.z1 - PF.z0 - 3, PF.r, P), { tone: "faint" }), attrs: ' data-part="pf"',
});
for (const sx of [-1, 1]) box("pf.lug", sx > 0 ? [GX + 36.6, GY - 6, PF.z1 - 6] : [GX - 44, GY - 6, PF.z1 - 6], sx > 0 ? [GX + 44, GY + 6, PF.z1] : [GX - 36.6, GY + 6, PF.z1], { tone: "mid" }, { r: 1 });
turned("pf.spoutblock", zF(GX, GY, SPOUT.z0 + 3), [[0, 8], [1.5, 8], [1.5, 13], [PF.z0 - SPOUT.z0 - 3, 13]], { tone: "mid" });
for (const sx of [-1, 1]) turned("pf.spout", zF(GX + sx * SPOUT.dx, GY, SPOUT.z0), [[0, 2.8], [3, 3.4]], { tone: "mid" });
const HD = G.unit3([0, 1, 0.14]);
const HF = G.frameAlong([GX, GY + 31.5, 121], HD);
turned("pf.neck", HF, [[0, 5.5], [22, 5.5]], { tone: "hi" }, { seated: true, cut: [PF_SHAPE], bias: 0.4 });
turned("pf.handle", HF, [[22, 9], [26, 11], [100, 12.5], [116, 11], [122, 6]], { tone: "mid" }, { inner: Ln(G.arcOf(HF, 26, 11, P), { tone: "faint" }) });
// ---------- drip tray, grate, saucer and cup ----------
box("tray", [TRAY.x, TRAY.y, TRAY.z0], [TRAY.x + TRAY.w, TRAY.y + TRAY.d, TRAY.z1], { tone: "mid" }, { r: 4, steps: 3, bevel: 0.6, inner: Ln(k.sideSeam(TRAY, 26, P, 3), { tone: "faint" }) });
{
  const G0 = k.insetPlan(TRAY, 3);
  const slots = [];
  for (let x = G0.x + 7; x < G0.x + G0.w - 8; x += 9) slots.push(k.planOutline({ x, y: G0.y + 6, w: 3.4, d: G0.d - 12, r: 1.7 }, GRATE_Z, P, 3));
  box("tray.grate", [G0.x, G0.y, TRAY.z1], [G0.x + G0.w, G0.y + G0.d, GRATE_Z], { tone: "mid" }, { r: 2, steps: 3, extra: `<path class="cf-slot" d="${slots.join("")}"/>` + Ln(slots.join(""), { tone: "lo" }) });
}
const CF = zF(GX, GY, GRATE_Z);
turned("saucer", CF, [[0, 34], [2, 44], [CUP.z0 - GRATE_Z, 46]], { tone: "hi" });
// a double-walled shot glass, so the coffee and its crema show from the side
const CUPF = zF(GX, GY, CUP.z0);
const CUPP = [[0, CUP.r - 1], [2, CUP.r], [CUP.h, CUP.r]];
const cupPaths = G.solidOf(CUPP, CUPF, P);
const rimF = zF(GX, GY, CUP.z0 + CUP.h);
const mouth = G.circleOf(rimF, 0, CUP.rin, P, 96);
const glassFloor = G.circleOf(zF(GX, GY, CUP.floor), 0, CUP.rin, P, 96);
const cupSvg = `<g class="cf-glass">${S(cupPaths, { tone: "hi", crease: "none" })}</g>` +
  `<path class="cf-glassin" d="${mouth}"/>` + Ln(glassFloor, { tone: "faint" }) +
  `<g data-liquid><path class="cf-brew" data-brew d=""/><path class="cf-cremaside" data-cside d=""/><path class="cf-crema" data-crema d=""/></g>` +
  Ln(mouth, { tone: "mid" }) + Ln(G.arcOf(CUPF, 2, CUP.r, P), { tone: "faint" }) +
  `<path class="cf-glint" d="${k.pathOf([at([GX + CUP.r * Math.cos(1.2), GY + CUP.r * Math.sin(1.2), CUP.z0 + 6]), at([GX + CUP.r * Math.cos(1.2), GY + CUP.r * Math.sin(1.2), CUP.z0 + CUP.h - 6])])}"/>` +
  Ln(cupPaths.outline, { tone: "mid" });
put("cup", [GX, GY, CUP.z0 + CUP.h / 2], cupSvg, [record(A.solid(CUPF, CUPP, { name: "cup" }))]);
// ---------- gauge, steam knob and power lamp on the front panel ----------
const GAF = G.frameOf([GAUGE.x, GAUGE.y0, GAUGE.z], [0, 1, 0], [1, 0, 0], [0, 0, 1]);
turned("gauge", GAF, [[0, GAUGE.r + 3], [4, GAUGE.r + 3], [4, GAUGE.r + 1], [GAUGE.y1 - GAUGE.y0, GAUGE.r + 1]], { tone: "hi" }, {
  extra: (() => {
    // the dial, drawn in the plane of the glass (local x along world x, local y down)
    const m = k.sideMatrix([GAUGE.x, GAUGE.y1 + 0.1], GAUGE.z, P, "left");
    const R0 = GAUGE.r - 1;
    const ticks = [];
    const ang = (bar) => (-225 + (270 * bar) / 16) * Math.PI / 180; // 0 bar at lower left, 16 at lower right
    for (let b = 0; b <= 16; b += 1) {
      const a = ang(b);
      const r1 = b % 4 === 0 ? R0 - 4.2 : R0 - 2.4;
      ticks.push(`M${f2(R0 * Math.cos(a))} ${f2(R0 * Math.sin(a))}L${f2(r1 * Math.cos(a))} ${f2(r1 * Math.sin(a))}`);
    }
    const arc = (b0, b1, r) => { const a0 = ang(b0); const a1 = ang(b1); return `M${f2(r * Math.cos(a0))} ${f2(r * Math.sin(a0))}A${r} ${r} 0 0 1 ${f2(r * Math.cos(a1))} ${f2(r * Math.sin(a1))}`; };
    const nums = [0, 4, 8, 12, 16].map((b) => { const a = ang(b); return `<text x="${f2((R0 - 8.4) * Math.cos(a))}" y="${f2((R0 - 8.4) * Math.sin(a) + 1.6)}">${b}</text>`; }).join("");
    return `<g transform="${m}" class="cf-dial"><circle class="cf-dialface" r="${R0}"/><path class="cf-zone" d="${arc(8, 10, R0 - 1.2)}"/><path class="cf-tick" d="${ticks.join("")}"/>${nums}<text class="cf-unit" y="11">bar</text><g data-needle><path class="cf-needle" d="M0 3.2L0 ${-(R0 - 3)}"/></g><circle class="cf-hub" r="1.6"/><circle class="cf-rim" r="${R0}"/></g>`;
  })(),
});
const KNOB = G.frameOf([46, 380, 292], [0, 1, 0], [1, 0, 0], [0, 0, 1]);
turned("steam.knob", KNOB, [[0, 14], [3, 14], [3, 11], [16, 11]], { tone: "mid" }, { inner: k.fadedSvg(G.ribsOf(KNOB, 3, 16, 11, 30, P, { fade: [0.05, 0.42], seams: "last" }), { tone: "lo" }) });
const LAMP = G.frameOf([46, 380, 240], [0, 1, 0], [1, 0, 0], [0, 0, 1]);
turned("lamp", LAMP, [[0, 7], [4, 7], [4, 4.6], [7, 4.6]], { tone: "mid" }, { extra: `<path class="cf-lamp" data-lamp d="${G.circleOf(LAMP, 7, 4.6, P, 32)}"/>` });
// ---------- water lines ----------
pipe("line.inlet", [[PUMP.x, TANK.y + TANK.d, PUMP.z], [PUMP.x, PUMP.y0, PUMP.z]], 4, { core: "in" });
pipe("line.return", [[205, 248, BLOCK.z1 + 28], [205, 248, 112], [205, 150, 112], [205, TANK.y + TANK.d, 112]], 2.4, { core: "opv" });
pipe("line.feed", [[BLOCK.x1, 248, 44], [242, 248, 44], [242, 248, 140], [190, 248, 140], [190, 248, BOIL.z - BOIL.r + 0.05]], 3.2, { core: "feed" });
pipe("line.gauge", [[206, BLOCK.y1, 46], [206, 344, 46], [206, 344, GAUGE.z], [206, 372, GAUGE.z]], 1.6, { core: "gauge" });
// thermosiphon: hot water rises from the boiler into the group top and returns from its bottom
const yAt = (z) => BOIL.y + Math.sqrt(BOIL.r ** 2 - (z - BOIL.z) ** 2) - 0.6;
const onB = (deg, out = 0) => { const a = (deg * Math.PI) / 180; return [GX, BOIL.y + (BOIL.r - 0.12 + out) * Math.cos(a), BOIL.z + (BOIL.r - 0.12 + out) * Math.sin(a)]; };
pipe("siphon.top", [onB(14), onB(14, 22), [GX, 352, onB(14, 22)[2]], [GX, 352, 218], [GX, 372, 218]], 5, { core: "siphon", flangeR: 1.15 });
pipe("siphon.bottom", [[GX, 372, 160], [GX, 340, 160], onB(-30, 26), onB(-30)], 5, { core: "siphon", flangeR: 1.15 });

// the controller (pressurestat and relay) on the floor, wired to the element's two terminals
box("controller", [214, 286, 8], [252, 340, 40], { tone: "mid" }, { r: 1.2, steps: 2, bevel: 0.5, extra: Dots([[218, 290], [248, 290], [218, 336], [248, 336]].map(([x, y]) => at([x, y, 40])), { size: 0.45 }) + Ln(k.planOutline({ x: 222, y: 296, w: 14, d: 10, r: 1 }, 40, P, 2), { tone: "lo" }) });
for (const [dy, i] of [[-14, 0], [14, 1]]) {
  const y = BOIL.y + dy;
  pipe(`cable.${i}`, [[BOIL.x1 + 17, y, BOIL.z], [250 - i * 6, y, BOIL.z], [250 - i * 6, 314 + i * 12, BOIL.z], [250 - i * 6, 314 + i * 12, 40]], 1.3, { flanges: [false, false], core: "" });
}
A.settle(R, P);
R.items.sort((a, b) => a.key - b.key);
const groups = R.items.map((item) => `<g class="it" data-name="${item.name}"${item.attrs ?? ""}>${item.svg}</g>`);

// ---------- live overlays the page writes into: streams from the spouts, the lever ----------
const spoutTips = [-1, 1].map((sx) => at([GX + sx * SPOUT.dx, GY, SPOUT.z0]));
const leverPivot = [GX, GY, GROUP.z0 + 92];
const LEVER = { m: k.sideMatrix([GX, GY], leverPivot[2], P, "right"), len: 64 };
// insert the streams right after the cup (they fall into it) and the lever after the group
const iCup = groups.findIndex((g) => g.includes('data-name="cup"'));
groups.splice(iCup + 1, 0, `<g class="cf-streams" data-streams>${spoutTips.map(() => `<path class="cf-stream" d=""/>`).join("")}</g>`);
const iGroup = groups.findIndex((g) => g.includes('data-name="group"'));
groups.splice(iGroup + 1, 0, `<g transform="${LEVER.m}" class="cf-lever"><g data-lever><path class="cf-lever-arm" d="M0 0L${-LEVER.len} 0"/><path class="cf-lever-arm2" d="M0 -0.6L${-LEVER.len + 4} -0.6"/><circle class="cf-lever-ball" cx="${-LEVER.len}" r="6"/></g><circle class="cf-lever-hub" r="5"/></g>`);

const svgMain = k.figureSvg({
  width: W,
  height: H,
  label: "An espresso machine with its side panel off: the water tank at the back, a vibratory pump with its over-pressure valve, a horizontal boiler with the heating element on its end cap, an E61 group on the front with a portafilter, a cup on the drip tray and a pressure gauge. Pulling a shot moves the gauge needle to 9 bar and fills the cup.",
  body: [...back, ...groups],
});

// ---------- the group in section (2D) ----------
const DW = 300;
const DH = 250;
const D = { cx: 150, screen: 70, gasketTop: 56, puckTop: 96, puckBot: 146, basketBot: 150, rIn: 92, rBot: 84, holes: 15 };
function sectionSvg() {
  const o = [];
  const { cx } = D;
  const rect = (x0, y0, x1, y1, cls, extra = "") => `<rect class="${cls}" x="${f2(x0)}" y="${f2(y0)}" width="${f2(x1 - x0)}" height="${f2(y1 - y0)}"${extra}/>`;
  // group body (cut), the bell over the screen, the gasket in its groove
  o.push(`<path class="cs-cut" d="M${cx - 128} 8H${cx + 128}V${D.gasketTop + 12}H${cx + 110}V${D.gasketTop}H${cx + 98}V${D.screen - 8}H${cx - 98}V${D.gasketTop}H${cx - 110}V${D.gasketTop + 12}H${cx - 128}Z M${cx - 8} 8V${D.screen - 22}H${cx + 8}V8Z"/>`);
  o.push(rect(cx - 8, 8, cx + 8, D.screen - 22, "cs-water", ' data-dspray'));
  o.push(`<path class="cs-water" data-dbell d="M${cx - 98} ${D.screen - 8}H${cx + 98}V${D.screen}H${cx - 98}Z"/>`);
  o.push(rect(cx - 110, D.gasketTop, cx - 98, D.gasketTop + 12, "cs-gasket") + rect(cx + 98, D.gasketTop, cx + 110, D.gasketTop + 12, "cs-gasket"));
  // dispersion screw and the shower screen (a perforated plate)
  o.push(rect(cx - 6, D.screen - 14, cx + 6, D.screen, "cs-cut"));
  const screenHoles = [];
  for (let x = cx - 94; x <= cx + 94; x += 6) screenHoles.push(`M${x} ${D.screen}V${D.screen + 3}`);
  o.push(rect(cx - 98, D.screen, cx + 98, D.screen + 3, "cs-screen") + `<path class="cs-screenholes" d="${screenHoles.join("")}"/>`);
  // headspace water, puck, basket and portafilter
  o.push(`<path class="cs-water cs-head" data-dhead d="M${cx - D.rIn} ${D.screen + 3}H${cx + D.rIn}V${D.puckTop}H${cx - D.rIn}Z"/>`);
  o.push(`<defs><linearGradient id="cf-wet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--cf-wet)"/><stop data-wetstop offset="0" stop-color="var(--cf-wet)"/><stop data-drystop offset="0" stop-color="var(--cf-dry)"/><stop offset="1" stop-color="var(--cf-dry)"/></linearGradient>
  <clipPath id="cf-puckclip"><path d="M${cx - D.rIn} ${D.puckTop}H${cx + D.rIn}L${cx + D.rBot} ${D.puckBot}H${cx - D.rBot}Z"/></clipPath></defs>`);
  o.push(`<path class="cs-puck" fill="url(#cf-wet)" d="M${cx - D.rIn} ${D.puckTop}H${cx + D.rIn}L${cx + D.rBot} ${D.puckBot}H${cx - D.rBot}Z"/>`);
  o.push(`<g clip-path="url(#cf-puckclip)" data-dmove></g>`);
  // basket wall, with holes in its floor (gaps in the cut)
  const holeW = 3.2;
  const span = 2 * D.rBot - 8;
  const holeX = Array.from({ length: D.holes }, (_, i) => cx - D.rBot + 4 + (span * (i + 0.5)) / D.holes);
  let floor = `M${cx - D.rBot - 4} ${D.puckBot}`;
  for (const x of holeX) floor += `H${f2(x - holeW / 2)}V${D.basketBot}H${f2(x + holeW / 2)}V${D.puckBot}`;
  floor += `H${cx + D.rBot + 4}V${D.basketBot}`;
  for (const x of [...holeX].reverse()) floor += `H${f2(x + holeW / 2)}`;
  o.push(`<path class="cs-basket" d="M${cx - D.rIn - 6} ${D.puckTop - 26}H${cx - D.rIn - 2}L${cx - D.rBot - 2} ${D.basketBot}H${cx - D.rBot - 6}Z M${cx + D.rIn + 6} ${D.puckTop - 26}H${cx + D.rIn + 2}L${cx + D.rBot + 2} ${D.basketBot}H${cx + D.rBot + 6}Z"/>`);
  const segs = [];
  let x0 = cx - D.rBot - 4;
  for (const x of holeX) { segs.push(rect(x0, D.puckBot, x - holeW / 2, D.basketBot, "cs-basketfloor")); x0 = x + holeW / 2; }
  segs.push(rect(x0, D.puckBot, cx + D.rBot + 4, D.basketBot, "cs-basketfloor"));
  o.push(segs.join(""));
  // portafilter body under the basket, the chamber where the coffee gathers, the spout channels
  o.push(`<path class="cs-cut" d="M${cx - 110} ${D.gasketTop + 12}H${cx - D.rIn - 6}L${cx - D.rBot - 6} ${D.basketBot}V${D.basketBot + 4}H${cx + D.rBot + 6}V${D.basketBot}L${cx + D.rIn + 6} ${D.gasketTop + 12}H${cx + 110}V${D.basketBot + 6}L${cx + 70} ${D.basketBot + 28}H${cx + 20}V${D.basketBot + 52}H${cx + 12}V${D.basketBot + 22}H${cx - 12}V${D.basketBot + 52}H${cx - 20}V${D.basketBot + 28}H${cx - 70}L${cx - 110} ${D.basketBot + 6}Z"/>`);
  o.push(`<path class="cs-brewpool" data-dpool d=""/>`);
  o.push(`<g data-ddrops></g>`);
  return `<svg class="cs-detail" viewBox="0 0 ${DW} ${DH}" role="img" aria-label="The group and portafilter cut through the middle: water from the boiler sprays through the shower screen into the headspace, presses through the 18 gram puck, leaves through the holes in the basket floor and runs out of the two spouts.">${o.join("")}</svg>`;
}
const DETAIL_LABELS = [
  { t: "from the boiler", x: D.cx + 14, y: 22, a: "start", cls: "dim" },
  { t: "shower screen ↓", x: D.cx - 122, y: D.screen - 16, a: "start" },
  { t: "gasket", x: D.cx + 114, y: D.gasketTop - 6, a: "start" },
  { t: "headspace", x: D.cx, y: (D.screen + D.puckTop) / 2 + 2, a: "middle", cls: "head" },
  { t: `puck, ${M.DOSE} g`, x: D.cx, y: (D.puckTop + D.puckBot) / 2, a: "middle", cls: "in" },
  { t: "basket holes", x: D.cx + D.rBot + 20, y: D.basketBot + 24, a: "start" },
  { t: "spouts", x: D.cx + 26, y: D.basketBot + 44, a: "start" },
];
// trace chart (pressure, flow, mass against time)
const TW = 300;
const TH = 250;
const T = { x0: 30, x1: 270, y0: 22, y1: 214, tMax: 30, pMax: 10, mMax: 40, qMax: 3 };
function traceSvg() {
  const o = [];
  const X = (t) => T.x0 + ((T.x1 - T.x0) * t) / T.tMax;
  const grid = [];
  for (let t = 0; t <= T.tMax; t += 5) grid.push(`M${f2(X(t))} ${T.y0}V${T.y1}`);
  for (let i = 0; i <= 5; i++) { const y = T.y1 - ((T.y1 - T.y0) * i) / 5; grid.push(`M${T.x0} ${f2(y)}H${T.x1}`); }
  o.push(`<path class="ct-grid" d="${grid.join("")}"/>`);
  o.push(`<path class="ct-axis" d="M${T.x0} ${T.y0}V${T.y1}H${T.x1}V${T.y0}"/>`);
  const ticksL = [0, 2, 4, 6, 8, 10].map((p, i) => `<text class="ct-n ct-p" x="${T.x0 - 5}" y="${f2(T.y1 - ((T.y1 - T.y0) * i) / 5 + 3)}" text-anchor="end">${p}</text>`).join("");
  const ticksR = [0, 8, 16, 24, 32, 40].map((m, i) => `<text class="ct-n ct-m" x="${T.x1 + 5}" y="${f2(T.y1 - ((T.y1 - T.y0) * i) / 5 + 3)}">${m}</text>`).join("");
  const ticksT = [0, 5, 10, 15, 20, 25, 30].map((t) => `<text class="ct-n" x="${f2(X(t))}" y="${T.y1 + 14}" text-anchor="middle">${t}</text>`).join("");
  o.push(ticksL + ticksR + ticksT);
  o.push(`<text class="ct-u ct-p" x="${T.x0 - 5}" y="${T.y0 - 9}" text-anchor="end">bar</text><text class="ct-u ct-m" x="${T.x1 + 5}" y="${T.y0 - 9}">g</text><text class="ct-u" x="${(T.x0 + T.x1) / 2}" y="${T.y1 + 30}" text-anchor="middle">seconds</text>`);
  // target and the 9 bar line
  const yM = (m) => T.y1 - ((T.y1 - T.y0) * m) / T.mMax;
  o.push(`<path class="ct-target" d="M${T.x0} ${f2(yM(M.TARGET))}H${T.x1}"/><text class="ct-tl" x="${T.x0 + 4}" y="${f2(yM(M.TARGET) - 4)}">${M.TARGET} g target (1:${M.RATIO})</text>`);
  o.push(`<path class="ct-q" data-tq d=""/><path class="ct-pline" data-tp d=""/><path class="ct-mline" data-tm d=""/><path class="ct-cursor" data-tcur d=""/>`);
  return `<svg class="cs-trace" viewBox="0 0 ${TW} ${TH}" role="img" aria-label="Shot trace: pressure in bar, flow in grams per second and mass in the cup in grams against time.">${o.join("")}</svg>`;
}

// ---------- page ----------
const SITE_LIGHT = (() => {
  const s = readFileSync(join(OIL, "refinery-light.html"), "utf8");
  const i = s.indexOf('<style id="oil-site-light">');
  return s.slice(i, s.indexOf("</style>", i) + 8).replace('id="oil-site-light"', 'id="cf-site-light"');
})();
const CSS = readFileSync(join(HERE, "style.css"), "utf8");
const shot = M.pull({ dt: 0.05 });
const pct = ([x, y]) => [f2((x / W) * 100), f2((y / H) * 100)];
const brewY = (mass) => {
  const ml = mass / 0.98 * 1.25; // a shot is ~25 % crema by volume when fresh (typical)
  return CUP.floor + (ml * 1000) / (Math.PI * CUP.rin * CUP.rin);
};
const DATA = {
  P, W, H,
  trace: shot.trace.map((s) => [s.t, s.p, s.q, s.m, s.tds, s.ey, s.wet, s.fill]),
  dt: shot.dt, tDrip: shot.tDrip, tStop: shot.tStop,
  cup: { x: GX, y: GY, rin: CUP.rin, floor: CUP.floor, rim: CUP.z0 + CUP.h },
  spouts: [-1, 1].map((sx) => [GX + sx * SPOUT.dx, GY, SPOUT.z0]),
  levelAt: Array.from({ length: 41 }, (_, i) => f2(brewY(i))),
  detail: D, trace2: T, dose: M.DOSE, target: M.TARGET,
};
const detailLabels = DETAIL_LABELS.map((l) => `<span class="cs-dl${l.cls ? ` cs-dl-${l.cls}` : ""}" style="left:${f2((l.x / DW) * 100)}%;top:${f2((l.y / DH) * 100)}%;--a:${l.a === "middle" ? "-50%" : l.a === "end" ? "-100%" : "0"}">${l.t}</span>`).join("");
const MAIN_LABELS = [
  { t: "water tank", p: [TANK.x + TANK.w, TANK.y + TANK.d / 2, 200], a: "middle" },
  { t: "pump + OPV", p: [PUMP.x + 26, 198, 20], a: "start" },
  { t: "boiler + element", p: [BOIL.x1 + 6, BOIL.y - 44, BOIL.z + 22], a: "start" },
  { t: "E61 group", p: [GX - 60, GY + 20, GROUP.z0 + 60], a: "end" },
  { t: "gauge", p: [GAUGE.x - 2, GAUGE.y1, GAUGE.z + 46], a: "middle" },
  { t: "portafilter", p: [GX, 560, 150], a: "start" },
  { t: "drip tray", p: [TRAY.x - 4, TRAY.y + TRAY.d, 20], a: "end" },
];
const mainLabels = MAIN_LABELS.map((l) => { const [x, y] = pct(at(l.p)); return `<span class="cf-ml" style="left:${x}%;top:${y}%;--a:${l.a === "end" ? "-100%" : l.a === "middle" ? "-50%" : "0"}">${l.t}</span>`; }).join("");
const cells = [["t", "Time"], ["p", "Pressure"], ["q", "Flow"], ["m", "In the cup"], ["tds", "TDS"], ["ey", "Extraction"]]
  .map(([id, name]) => `<div class="cf-cell"><span class="cf-cn">${name}</span><span class="cf-cv" data-v="${id}">–</span></div>`).join("");
const end = shot.end;
const body = `<style>${CSS}</style>` + k.plateHtml({
  fig: FIG,
  title: "",
  hint: "",
  readout: "",
  keys: [
    { mark: "lit", label: "Gauge and trace: pressure at the group" },
    { mark: "raised", label: "Cup and stream: colour from dark first drops to pale crema" },
    { mark: "edge", label: "Section: water (blue) soaks the puck, coffee leaves through the basket holes" },
  ],
  caption: "CAPTION",
  body: `<div class="iso-stage cf-stage" tabindex="0" role="group" aria-label="Espresso machine. Press the button, Enter or Space to pull a shot.">
<div class="cf-bar"><button type="button" class="cf-go" data-go>Pull a shot</button><span class="cf-phase" data-phase>Ready: ${M.DOSE} g in the basket, water at ${M.T_WATER} °C</span></div>
<div class="cf-art"><div class="cf-art-in">${svgMain}<div class="cf-over">${mainLabels}</div></div></div>
<div class="cf-cells">${cells}</div>
<div class="cf-panels"><div class="cf-panel"><div class="cf-ph">The group, cut open</div><div class="cs-detail-art">${sectionSvg()}<div class="cs-over">${detailLabels}</div></div></div>
<div class="cf-panel"><div class="cf-ph"><span class="ct-key ct-kp">pressure</span><span class="ct-key ct-kq">flow ×10</span><span class="ct-key ct-km">mass</span></div>${traceSvg()}</div></div>
<span class="cs-sr" role="status" aria-live="polite" data-status></span></div>`,
});
const CAPTION = `A typical double espresso, simulated: ${M.DOSE} g of coffee, water at ${M.T_WATER} °C, about ${M.P_PRE} bar of pre-infusion for ${M.T_PRE} s, then ${M.P_BREW} bar. Flow through the puck follows Darcy's law (flow ∝ pressure × permeability ÷ viscosity, the puck's permeability falling ${Math.round(M.K_FALL * 100)} % over the shot); first drops at ${shot.tDrip.toFixed(1)} s, pump off at ${shot.tStop.toFixed(0)} s with ${end.m.toFixed(0)} g in the cup (1:${M.RATIO}), TDS ${end.tds.toFixed(1)} %, extraction yield ${end.ey.toFixed(1)} % (= mass × TDS ÷ dose). Typical values after the SCA's 18–22 % extraction band, Illy & Viani's "Espresso Coffee" and Cameron et al. (Matter, 2020); the permeability and dissolution rates are fitted to them, not measured.`;
const LIVE = readFileSync(join(HERE, "live.js"), "utf8").replace("__DATA__", () => JSON.stringify(DATA));
const page = k
  .pageHtml({ title: "Espresso machine", theme: "light", body: body.replace("CAPTION", () => CAPTION), script: kitScript() + LIVE, width: 720 })
  .replace("</style></head>", `</style>${SITE_LIGHT}</head>`);
mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, "espresso-light.html"), page);
console.log("wrote", join(OUT, "espresso-light.html"), `${(page.length / 1024).toFixed(0)} KB`, `${R.items.length} items`, `${R.solids.length} solids`, `scale ${KS.toFixed(3)}`, `H ${H}`, `drip ${shot.tDrip.toFixed(2)} stop ${shot.tStop.toFixed(2)}`, end);
A.auditOrExit(R, P, { allow: [["pf.neck", "pf"]] }); // the neck is seated on the portafilter (cut by it): the 6 px² sliver is its seam
