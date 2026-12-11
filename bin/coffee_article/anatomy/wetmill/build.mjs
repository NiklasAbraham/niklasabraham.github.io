// The wet mill: a small farm wet mill for washed coffee as a bench model. Siphon tank (ripe cherries sink, floaters
// are skimmed into a basket), disc pulper (skin and pulp to a heap), tiled fermentation tank with a pH gauge, washing
// channel with grading boards, raised African drying bed, a strip-chart recorder for the drying curve, and a cut-open
// cherry on a specimen pin. One batch of 100 kg cherries runs through it over about 12 days (model.mjs).
// Build: node build.mjs  ->  assets/coffee-article/anatomy/wetmill-light.html
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as k from "/home/niklas/.claude/skills/anatomy/kit/iso-kit.mjs";
import * as G from "/home/niklas/.claude/skills/anatomy/kit/lathe.mjs";
import { kitScript } from "/home/niklas/.claude/skills/anatomy/scripts/inline-kit.mjs";
import { CONST, T, table, DRY_MATTER } from "./model.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, "..", "..", "..", "..", "assets", "coffee-article", "anatomy");
const NAME = "wetmill";
const WIDTH = 640;
const HEIGHT = 300;

// ---------- world: units ~ 5 cm of the real mill (tanks ~3 m, bed ~7.5 m), x right, y toward the front, z up ----------
const BASE = { x: -172, y: -72, w: 334, d: 122, r: 6 };
const BASE_H = 8, FOOT_H = 4;
const SIPHON = { x: -164, y: -66, w: 42, d: 36, r: 0.8 }, SIPHON_H = 38, SIPHON_WATER = 35;
const PULPER = { x: -92, y: -46, stand: { x: -103, y: -55, w: 22, d: 18 }, standH: 10, drumZ: 17, drumR: 6.5, drumY: [-53, -39] };
const HOPPER = { z0: 23.6, z1: 31, r0: 3.6, r1: 9 }; // square funnel, half-sides (r = half-diagonal / sqrt2)
const FT = { x: -64, y: -66, w: 68, d: 44, r: 0.8 }, FT_H = 16, FT_WALL = 3, DIV = [-31, -28.5];
const FT_IN = { x: FT.x + FT_WALL, y: FT.y + FT_WALL, w: DIV[0] - FT.x - FT_WALL, d: FT.d - 2 * FT_WALL, r: 0.4 };
const FT_IN2 = { x: DIV[1], y: FT.y + FT_WALL, w: FT.x + FT.w - FT_WALL - DIV[1], d: FT.d - 2 * FT_WALL, r: 0.4 };
const FT_FLOOR = 2, FT_LEVEL = 11.5;
const CH = { x: 4, y: -56, w: 86, d: 14, r: 0.6 }, CH_H = 7, CH_WALL = 2, CH_WATER = 5;
const CH_IN = { x: CH.x + 0.01, y: CH.y + CH_WALL, w: CH.w - CH_WALL, d: CH.d - 2 * CH_WALL, r: 0.3 };
const GATES = [28, 50, 72];
const BED = { x: -8, y: -16, w: 128, d: 34, r: 0.6 }, BED_Z = 18, RAIL_H = 3.4, RAIL = 3;
const BED_IN = { x: BED.x + RAIL, y: BED.y + RAIL, w: BED.w - 2 * RAIL, d: BED.d - 2 * RAIL, r: 0.2 };
const MESH_Z = BED_Z + 1.6;
const LAYER = { ...k.insetPlan(BED_IN, 0.8), r: 0.6 }, LAYER_H = 1.4;
const LEGS_X = [-7, 25, 57, 89, 117];
const REC = { x: 114, y: 20, w: 42, d: 8, r: 0.8 }, REC_Z = [5, 35];
const WIN = { x0: 117.5, x1: 152.5, z0: 9.5, z1: 31 }; // the paper window on the recorder's front face (y = REC.y + REC.d)
const CHERRY = { x: -102, y: 36, z: 30, r: 17 }; // a ~15 mm cherry, drawn enlarged on a specimen pin
const SACK = { x: 104, y: -62, w: 15, d: 11, r: 4.5 };

const P = k.fitProjection(
  [...k.boxCorners(BASE, -BASE_H - FOOT_H, 0), [SIPHON.x, SIPHON.y, SIPHON_H + 2], [CHERRY.x, CHERRY.y, CHERRY.z + CHERRY.r + 1], [-92, -46, HOPPER.z1 + 2]],
  WIDTH, HEIGHT, { pad: 10, azimuth: 72, elevation: 34 },
);

const at = (p) => k.iso(p, P);
const S = (paths, style) => k.solidSvg(paths, style);
const L = (d, style) => k.lineSvg(d, style);
const Dt = (pts, style) => k.dotsSvg(pts, style);
const slab = (plan, z, h, steps = 2, bevel = 0) => k.slabOf(plan, z, h, P, steps, bevel);
const quad = (pts) => k.pathOf(pts.map(at), true);
const seg = (a, b) => k.pathOf([at(a), at(b)]);
const tint = (c, inner) => `<g class="wm-tint" style="--c:${c}">${inner}</g>`;
const depth = (x, y, z = 0) => k.depthOf([x, y, z], P);
let seed = 7;
const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const COL = { cherry: "#b3261e", pulp: "#5e1a10", green: "#8a9a5b", parch: "#c8a165", water: "#0b4fc0", co2: "#8a93a6", teal: "#138374", warm: "#b4552f", ink: "#04204b" };
let clipN = 0;
const clipped = (d, inner) => { const id = `wm-clip-${++clipN}`; return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`; };

// An open-topped box (tank, channel): far inner walls, floor, contents slot, inner corner line, rim.
// Returns { clip, under, rim } so callers can put contents between floor and rim.
function cavity(inner, zTop, zFloor) {
  const { x, y, w, d } = inner;
  const open = k.planOutline(inner, zTop, P, 2);
  const floor = `<path class="wm-cav" data-k="floor" d="${k.planOutline(inner, zFloor, P, 2)}"/>`;
  const wallX = `<path class="wm-cav" data-k="wx" d="${quad([[x, y, zTop], [x, y + d, zTop], [x, y + d, zFloor], [x, y, zFloor]])}"/>`;
  const wallY = `<path class="wm-cav" data-k="wy" d="${quad([[x, y, zTop], [x + w, y, zTop], [x + w, y, zFloor], [x, y, zFloor]])}"/>`;
  const edge = L(k.planOutline(inner, zFloor, P, 2), { tone: "faint" });
  return { open, under: floor + wallX + wallY + edge, corner: (z0) => L(seg([x, y, z0], [x, y, zTop]), { tone: "faint" }), rim: L(open, { tone: "lo" }) };
}

// tiles on the two visible outer faces (+x and +y) of a box: rows wrap the corner, columns run sill to rim
function tiles(plan, z0, z1, row, col) {
  const out = [];
  for (let z = z0 + row; z < z1 - 0.5; z += row) out.push(k.sideSeam(plan, z, P, 2));
  for (let x = plan.x + col; x < plan.x + plan.w - 1; x += col) out.push(seg([x, plan.y + plan.d, z0], [x, plan.y + plan.d, z1]));
  for (let y = plan.y + col * 0.75; y < plan.y + plan.d - 1; y += col) out.push(seg([plan.x + plan.w, y, z0], [plan.x + plan.w, y, z1]));
  return L(out.join(""), { tone: "faint" });
}

// ---------- base: a concrete pad on a board with levelling feet ----------
function base() {
  const out = [`<path class="iso-halo" d="${k.haloOf(BASE, -BASE_H - FOOT_H, BASE_H, P)}"/>`];
  for (const [x, y] of k.corners(BASE, 12).sort((a, b) => depth(...a) - depth(...b))) {
    out.push(S(k.cylinder(x, y, 5.6, -BASE_H - FOOT_H, 1.2, P, 28), { tone: "lo" }));
    out.push(S(k.cylinder(x, y, 4, -BASE_H - FOOT_H + 1.2, FOOT_H - 1.2, P, 24), { tone: "mid" }));
    out.push(L(k.knurl(x, y, 4, -BASE_H - FOOT_H + 1.2, -BASE_H, 22, P), { tone: "lo" }));
  }
  out.push(S(k.slabOf(BASE, -BASE_H, BASE_H, P, 8, 1.2), { tone: "mid", inner: L(k.sideSeam(BASE, -BASE_H + 2.6, P, 8), { tone: "faint" }) }));
  out.push(L(k.planOutline(k.insetPlan(BASE, 4), 0, P, 8), { tone: "faint" }));
  const screws = k.corners(BASE, 8);
  out.push(L(screws.map(([x, y]) => k.ring(x, y, 1.8, 0, P, 16)).join(""), { tone: "lo" }));
  out.push(Dt(screws.map(([x, y]) => at([x, y, 0])), { size: 0.5 }));
  // a drainage gutter in the pad between the tanks and the bed: a groove from the back edge zone to the front
    return out.join("");
}
// the label plate on the pad's front-left (three rule lines for print)
function labelPlate() {
  const plate = { x: -166, y: 32, w: 26, d: 10, r: 1 };
  const out = [S(slab(plate, 0, 0.7, 3), { tone: "lo", crease: "none" })];
  out.push(L(k.planOutline(k.insetPlan(plate, 1.3), 0.7, P, 3), { tone: "faint" }));
  [[18, 35], [12, 37.4], [15, 39.8]].forEach(([w, y]) => out.push(L(k.lineOnTop([plate.x + 4, y], [plate.x + 4 + w, y], 0.7, P), { tone: "lo", free: true })));
  out.push(Dt([at([plate.x + 2, plate.y + 5, 0.7]), at([plate.x + plate.w - 2, plate.y + 5, 0.7])], { size: 0.4 }));
  return out.join("");
}

// ---------- siphon tank ----------
function siphon() {
  const out = [];
  const plinth = k.insetPlan(SIPHON, -1.5);
  out.push(S(slab(plinth, 0, 2.4, 2, 0.4), { tone: "lo" }));
  out.push(S(slab(SIPHON, 2.4, SIPHON_H - 2.4, 2, 0.5), { tone: "mid", inner: L([12, 24].map((z) => k.sideSeam(SIPHON, z, P, 2)).join(""), { tone: "faint" }) }));
  const inner = { ...k.insetPlan(SIPHON, 2.6), r: 0.3 };
  const cav = cavity(inner, SIPHON_H, SIPHON_WATER - 8);
  const inside = [cav.under];
  // ripe cherries, seen through the water: they sink (live: data-part siphon-sink)
  const sink = [];
  for (let i = 0; i < 46; i++) {
    const x = inner.x + 2 + rnd() * (inner.w - 4), y = inner.y + 2 + rnd() * (inner.d - 4), z = SIPHON_WATER - 7 + rnd() * 5;
    sink.push([x, y, z]);
  }
  sink.sort((a, b) => depth(...a) - depth(...b));
  inside.push(`<g data-part="siphon-sink">${sink.map((p) => { const [sx, sy] = at(p); return `<circle class="wm-cherry" cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="1.25"/>`; }).join("")}</g>`);
  inside.push(`<path class="wm-water" d="${k.planOutline(inner, SIPHON_WATER, P, 2)}"/>`);
  // floaters on the surface (unripe, dried, insect-damaged), skimmed toward the overflow lip
  const fl = [];
  for (let i = 0; i < 16; i++) fl.push([inner.x + inner.w * (0.15 + 0.7 * rnd()), inner.y + inner.d * (0.55 + 0.42 * rnd()), SIPHON_WATER]);
  inside.push(`<g data-part="siphon-float">${fl.map((p) => { const [sx, sy] = at(p); return `<circle class="wm-floater" cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="1.1"/>`; }).join("")}</g>`);
  out.push(clipped(cav.open, inside.join("") + cav.corner(SIPHON_WATER)));
  out.push(cav.rim);
  // the skimming lip: a notch plate on the front wall
  out.push(S(slab({ x: -160, y: SIPHON.y + SIPHON.d - 0.6, w: 8, d: 1.6, r: 0.2 }, SIPHON_H - 4, 4.6, 2), { tone: "mid" }));
  // the sinker gate: a handwheel on the front face, its spindle boss and spokes
  const F = G.frameAlong([-136, SIPHON.y + SIPHON.d, 9], [0, 1, 0]);
  out.push(S(G.disc(0, 1.2, 3, F, P), { tone: "mid" }));
  out.push(S(G.ringBand(2.8, 4, 5.2, 6.4, F, P), { tone: "mid" }));
  out.push(L(G.spokesOf(F, 3.4, 1.2, 5.2, 4, P, { phase: 0.4 }), { tone: "lo" }));
  out.push(S(G.disc(1.2, 4.4, 1.3, F, P), { tone: "hi" }));
  out.push(Dt([at([-160, SIPHON.y + SIPHON.d, 4.4]), at([-126, SIPHON.y + SIPHON.d, 4.4])], { size: 0.45 }));
  return out.join("");
}
// the floater chute from the lip down to a basket
function floaterChute() {
  const out = [];
  const a = [-156, SIPHON.y + SIPHON.d + 1, SIPHON_H - 4], b = [-156, -15, 12.5];
  const dir = [0, b[1] - a[1], b[2] - a[2]], len = Math.hypot(dir[1], dir[2]);
  const ax = [0, dir[1] / len, dir[2] / len], u = [1, 0, 0], v = [0, -ax[2], ax[1]];
  const F = G.frameOf(a, ax, u, v);
  out.push(S(G.prismOf(F, [[-3.4, -0.5], [3.4, -0.5], [3.4, 0.3], [-3.4, 0.3]], 0, len, P), { tone: "mid" }));
  for (const s of [-1, 1]) out.push(S(G.prismOf(F, [[s * 3.4 - 0.5, 0.3], [s * 3.4 + 0.5, 0.3], [s * 3.4 + 0.5, 2], [s * 3.4 - 0.5, 2]], 0, len, P), { tone: "mid" }));
  return out.join("");
}
function basket() {
  const out = [];
  const [x, y] = [-156, -10], r = 7.5, h = 11;
  out.push(S(k.cylinder(x, y, r, 0, h, P, 40), { tone: "mid", inner: L([2.5, 5.5, 8.5].map((z) => k.sideArc(x, y, r, z, P, 28)).join("") + k.knurl(x, y, r, 0, h, 26, P), { tone: "faint" }) }));
  out.push(`<path class="wm-cav" d="${k.planOutline({ x: x - r + 1, y: y - r + 1, w: 2 * r - 2, d: 2 * r - 2, r: r - 1 }, h, P, 10)}"/>`);
  const fl = [];
  for (let i = 0; i < 18; i++) { const a = rnd() * Math.PI * 2, rr = Math.sqrt(rnd()) * (r - 2.2); fl.push([x + rr * Math.cos(a), y + rr * Math.sin(a), h]); }
  out.push(`<g data-part="basket-float">${fl.map((p) => { const [sx, sy] = at(p); return `<circle class="wm-floater" cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="1.1"/>`; }).join("")}</g>`);
  out.push(L(k.ring(x, y, r - 1, h, P, 40), { tone: "lo" }));
  return out.join("");
}
// the duct from the siphon tank's outlet to the pulper hopper, on a post
function duct() {
  const out = [];
  const a = [SIPHON.x + SIPHON.w, -46, 33.6], b = [-94, -46, 30.6];
  const dir = [b[0] - a[0], 0, b[2] - a[2]], len = Math.hypot(dir[0], dir[2]);
  const ax = [dir[0] / len, 0, dir[2] / len], u = [0, 1, 0], v = [-ax[2], 0, ax[0]];
  const F = G.frameOf(a, ax, u, v);
  out.push(S(k.cylinder(-110, -46, 1.1, 0, 31.8, P, 14), { tone: "mid", crease: "none" }));
  out.push(S(slab({ x: -113, y: -49, w: 6, d: 6, r: 0.4 }, 0, 1.2, 2), { tone: "lo" }));
  out.push(S(G.prismOf(F, [[-2.6, -1], [2.6, -1], [2.6, 0], [-2.6, 0]], 0, len, P), { tone: "mid" }));
  for (const s of [-1, 1]) out.push(S(G.prismOf(F, [[s * 2.6 - 0.45, 0], [s * 2.6 + 0.45, 0], [s * 2.6 + 0.45, 1.8], [s * 2.6 - 0.45, 1.8]], 0, len, P), { tone: "mid" }));
  out.push(`<g data-part="duct-cherries">${[0.18, 0.34, 0.5, 0.66, 0.82].map((f) => { const p = at([a[0] + dir[0] * f, -46 + (f * 7 % 2 - 1), a[2] + dir[2] * f + 0.6]); return `<circle class="wm-cherry" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="1.15"/>`; }).join("")}</g>`);
  return out.join("");
}

// ---------- pulper ----------
function pulperBack() {
  const out = [];
  const st = PULPER.stand;
  // four legs and a top plate
  const legs = [[st.x, st.y], [st.x + st.w - 2.4, st.y], [st.x, st.y + st.d - 2.4], [st.x + st.w - 2.4, st.y + st.d - 2.4]].sort((a, b) => depth(...a) - depth(...b));
  for (const [x, y] of legs) out.push(S(slab({ x, y, w: 2.4, d: 2.4, r: 0.2 }, 0, PULPER.standH - 1.4, 2), { tone: "mid" }));
  out.push(S(slab({ ...st, r: 0.4 }, PULPER.standH - 1.4, 1.4, 2, 0.3), { tone: "mid" }));
  out.push(Dt([[st.x + 1.2, st.y + 1.2], [st.x + st.w - 1.2, st.y + st.d - 1.2], [st.x + st.w - 1.2, st.y + 1.2], [st.x + 1.2, st.y + st.d - 1.2]].map(([x, y]) => at([x, y, PULPER.standH])), { size: 0.4 }));
  // bearing pedestals and the drum housing (axis along y)
  for (const y of [PULPER.drumY[0] - 1, PULPER.drumY[1] - 1.6]) out.push(S(slab({ x: PULPER.x - 2.6, y, w: 5.2, d: 2.6, r: 0.3 }, PULPER.standH, PULPER.drumZ - PULPER.standH - 2, 2), { tone: "mid" }));
  const F = G.frameAlong([PULPER.x, PULPER.drumY[0], PULPER.drumZ], [0, 1, 0]);
  const len = PULPER.drumY[1] - PULPER.drumY[0];
  out.push(S(G.disc(0, len, PULPER.drumR, F, P), { tone: "mid", inner: L([2.5, len - 2.5].map((s) => G.arcOf(F, s, PULPER.drumR, P)).join(""), { tone: "faint" }) }));
  out.push(Dt(G.dotsOf(F, len, PULPER.drumR - 1.1, 10, P, { all: true }), { size: 0.4 }));
  // the bean outlet spout on the +x side of the housing
  out.push(S(slab({ x: PULPER.x + 4.5, y: -48.6, w: 5, d: 5.2, r: 0.3 }, 13.2, 3.4, 2), { tone: "mid" }));
  return out.join("");
}
function hopper() {
  const F = G.frameAlong([PULPER.x, -46, HOPPER.z0], [0, 0, 1]);
  const out = [S(G.lathe([[0, HOPPER.r0], [HOPPER.z1 - HOPPER.z0 - 1.2, HOPPER.r1], [HOPPER.z1 - HOPPER.z0, HOPPER.r1]], F, P, { rims: "all" }), { tone: "mid", inner: L(G.arcOf(F, HOPPER.z1 - HOPPER.z0 - 1.2, HOPPER.r1, P), { tone: "faint" }) })];
  out.push(`<path class="wm-cav" d="${k.ring(PULPER.x, -46, HOPPER.r1 - 0.9, HOPPER.z1, P, 48)}"/>`);
  const ch = [];
  for (let i = 0; i < 22; i++) { const a = rnd() * Math.PI * 2, rr = Math.sqrt(rnd()) * (HOPPER.r1 - 2.4); ch.push([PULPER.x + rr * Math.cos(a), -46 + rr * Math.sin(a), HOPPER.z1]); }
  ch.sort((a, b) => depth(...a) - depth(...b));
  out.push(`<g data-part="hopper-cherries">${ch.map((p) => { const [sx, sy] = at(p); return `<circle class="wm-cherry" cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="1.2"/>`; }).join("")}</g>`);
  out.push(L(k.ring(PULPER.x, -46, HOPPER.r1 - 0.9, HOPPER.z1, P, 48), { tone: "lo" }));
  return out.join("");
}
function pulperFront() {
  const out = [];
  // the flywheel and crank on the front end of the shaft
  const F = G.frameAlong([PULPER.x, PULPER.drumY[1], PULPER.drumZ], [0, 1, 0]);
  out.push(S(G.disc(0, 2.2, 1.6, F, P), { tone: "mid" }));
  out.push(S(G.ringBand(2.2, 3.6, 7.2, 8.6, F, P), { tone: "mid" }));
  out.push(L(G.spokesOf(F, 2.9, 1.8, 7.2, 5, P, { phase: 0.3 }), { tone: "mid" }));
  out.push(S(G.disc(2.2, 3.8, 2, F, P), { tone: "mid" }));
  const crank = G.pointOf(F, 3.6, 7.9, 1.1);
  const C2 = G.frameAlong(crank, [0, 1, 0]);
  out.push(S(G.disc(0, 4.2, 0.9, C2, P), { tone: "hi" }));
  return out.join("");
}
// skin chute from the housing to the heap, and the heap of skins and pulp
function skinChute() {
  const out = [];
  const a = [PULPER.x, PULPER.drumY[1] - 3, 11.6], b = [PULPER.x, -24, 4.2];
  const dir = [0, b[1] - a[1], b[2] - a[2]], len = Math.hypot(dir[1], dir[2]);
  const ax = [0, dir[1] / len, dir[2] / len], u = [1, 0, 0], v = [0, -ax[2], ax[1]];
  const F = G.frameOf(a, ax, u, v);
  out.push(S(G.prismOf(F, [[-3.2, -0.5], [3.2, -0.5], [3.2, 0.3], [-3.2, 0.3]], 0, len, P), { tone: "mid" }));
  for (const s of [-1, 1]) out.push(S(G.prismOf(F, [[s * 3.2 - 0.45, 0.3], [s * 3.2 + 0.45, 0.3], [s * 3.2 + 0.45, 1.7], [s * 3.2 - 0.45, 1.7]], 0, len, P), { tone: "mid" }));
  return out.join("");
}
function heap() {
  const F = G.frameAlong([PULPER.x, -12, 0], [0, 0, 1]);
  const prof = [];
  for (let i = 0; i <= 10; i++) { const s = (i / 10) * 8.4; prof.push([s, 14 * Math.sqrt(Math.max(0, 1 - (s / 8.4) ** 1.6)) + (i === 10 ? 0 : 0), i > 0 && i < 10 ? 1 : 0]); }
  prof[10] = [8.4, 0];
  const out = [tint(COL.pulp, S(G.solidOf(prof.slice(0, 10).concat([[8.4, 0]]), F, P), { tone: "hi", crease: "lo" }))];
  // skins on the heap: small dots on the side that faces the viewer
  const dots = [];
  for (let i = 0; i < 40; i++) {
    const a = (rnd() - 0.5) * 2.2 + (P.azimuth * Math.PI) / 180, s = rnd() * 7;
    const r = 14 * Math.sqrt(Math.max(0, 1 - (s / 8.4) ** 1.6)) * (0.55 + 0.4 * rnd());
    dots.push(at([PULPER.x + r * Math.cos(a), -12 + r * Math.sin(a), s + 0.3]));
  }
  out.push(`<g class="wm-skins">${dots.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="0.7"/>`).join("")}</g>`);
  return out.join("");
}
// outlet trough from the pulper to the fermentation tank
function trough() {
  const out = [];
  const t = { x: PULPER.x + 9.5, y: -48.6, w: FT_IN.x + 3 - PULPER.x - 9.5, d: 5.2, r: 0.2 };
  out.push(S(slab(t, 15, 1, 2), { tone: "mid" }));
  out.push(S(slab({ x: t.x, y: t.y, w: t.w, d: 0.8, r: 0.1 }, 16, 1.6, 2), { tone: "mid" }));
  const beans = [];
  for (let i = 0; i < 9; i++) beans.push([t.x + 2 + i * (t.w - 4) / 8, t.y + 1.6 + rnd() * 2, 16.6]);
  out.push(`<g data-part="trough-beans">${beans.map((p) => { const [sx, sy] = at(p); return `<ellipse class="wm-bean" cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" rx="1.25" ry="0.8"/>`; }).join("")}</g>`);
  out.push(S(slab({ x: t.x, y: t.y + t.d - 0.8, w: t.w, d: 0.8, r: 0.1 }, 16, 0.9, 2), { tone: "mid" }));
  // a hanger post under the trough's far end
  out.push(S(slab({ x: t.x + 1, y: -47, w: 2, d: 2, r: 0.2 }, 0, 15, 2), { tone: "mid" }));
  return out.join("");
}

// ---------- fermentation tank ----------
function fermentTank() {
  const out = [];
  out.push(S(slab(FT, 0, FT_H, 2, 0.5), { tone: "mid", inner: tiles(FT, 0, FT_H - 0.6, 3.2, 4.4) }));
  // right compartment: empty, washed and ready for the next batch
  const c2 = cavity(FT_IN2, FT_H, FT_FLOOR);
  out.push(clipped(c2.open, c2.under + L(k.planOutline(k.insetPlan(FT_IN2, 2.6), FT_FLOOR, P, 2), { tone: "faint" }) + c2.corner(FT_FLOOR)));
  out.push(c2.rim);
  // left compartment: the batch
  const c1 = cavity(FT_IN, FT_H, FT_FLOOR);
  const bub = [];
  for (let i = 0; i < 26; i++) bub.push([FT_IN.x + 1.5 + rnd() * (FT_IN.w - 3), FT_IN.y + 1.5 + rnd() * (FT_IN.d - 3), rnd()]);
  out.push(clipped(c1.open, c1.under + c1.corner(FT_FLOOR) + `<g data-part="tank-mass"></g>` + `<g data-part="tank-co2"></g>` + probe()));
  out.push(c1.rim);
  // the divider wall's top
  out.push(L(k.planOutline({ x: DIV[0], y: FT.y + FT_WALL, w: DIV[1] - DIV[0], d: FT.d - 2 * FT_WALL, r: 0 }, FT_H, P, 1), { tone: "faint" }));
  return { svg: out.join(""), bubbles: bub };
}
// pH meter: housing on the front rim, probe into the batch, dial on the front
function probe() {
  // the probe rod drops from under the housing's inner overhang into the batch (its foot is hidden by the mass)
  return S(k.cylinder(GAUGE.probe[0], GAUGE.probe[1], 0.7, FT_FLOOR + 3, FT_H - FT_FLOOR - 3, P, 14), { tone: "mid", crease: "none" });
}
const GAUGE = { x: -54, y: FT.y + FT.d - FT_WALL - 2.5, w: 13, d: 6, z: FT_H, h: 12, probe: [-47.5, FT.y + FT.d - FT_WALL - 1.6] };
const DIAL = { c: [-47.5, GAUGE.y + GAUGE.d, GAUGE.z + 6.4], r: 4.6, a0: -120, a1: 120, ph: [4, 6] };
function gauge() {
  const out = [];
  out.push(S(slab(GAUGE, GAUGE.z, GAUGE.h, 2, 0.4), { tone: "mid", inner: L(k.sideSeam(GAUGE, GAUGE.z + 1.4, P, 2), { tone: "faint" }) }));
  const F = G.frameAlong(DIAL.c, [0, 1, 0]);
  out.push(S(G.disc(0, 0.8, DIAL.r + 0.6, F, P), { tone: "mid" }));
  const face = G.circleOf(F, 0.8, DIAL.r, P);
  out.push(`<path class="wm-dial" d="${face}"/>`);
  const pt = (r, deg) => { const a = (deg * Math.PI) / 180; return at([DIAL.c[0] + r * Math.sin(a), DIAL.c[1] + 0.8, DIAL.c[2] + r * Math.cos(a)]); };
  const minor = [], major = [];
  for (let i = 0; i <= 20; i++) {
    const ph = DIAL.ph[0] + i * 0.1, deg = DIAL.a0 + ((ph - DIAL.ph[0]) / (DIAL.ph[1] - DIAL.ph[0])) * (DIAL.a1 - DIAL.a0);
    (i % 5 === 0 ? major : minor).push(k.pathOf([pt(DIAL.r, deg), pt(DIAL.r - (i % 5 === 0 ? 1.4 : 0.8), deg)]));
  }
  // the acid band 4.0-4.5 where the mucilage is gone: a teal arc on the rim
  const arc = [];
  for (let deg = DIAL.a0; deg <= DIAL.a0 + 60 + 1e-9; deg += 3) arc.push(pt(DIAL.r - 0.35, deg));
  out.push(`<path class="wm-acid" d="${k.pathOf(arc)}"/>`);
  out.push(L(minor.join(""), { tone: "lo" }), L(major.join(""), { tone: "mid" }));
  out.push(L(face, { tone: "lo" }));
  out.push(`<g data-part="ph-needle"></g>`);
  out.push(Dt([at([GAUGE.x + 1.3, GAUGE.y + GAUGE.d, GAUGE.z + GAUGE.h - 1.3]), at([GAUGE.x + GAUGE.w - 1.3, GAUGE.y + GAUGE.d, GAUGE.z + GAUGE.h - 1.3])], { size: 0.4 }));
  return out.join("");
}
// sluice gate between the tank and the channel
function sluice() {
  const out = [];
  const x = FT.x + FT.w - FT_WALL;
  for (const y of [-52.6, -44.6]) out.push(S(slab({ x, y, w: FT_WALL, d: 1.2, r: 0.1 }, FT_H, 9, 2), { tone: "mid" }));
  out.push(S(slab({ x, y: -52.6, w: FT_WALL, d: 9.2, r: 0.1 }, FT_H + 9, 1.4, 2), { tone: "mid" }));
  out.push(S(slab({ x: x + 0.9, y: -51.4, w: 1.2, d: 6.8, r: 0.1 }, FT_H - 2, 6, 2), { tone: "hi", crease: "lo" }));
  out.push(S(k.cylinder(x + 1.5, -48, 0.5, FT_H + 4, 6.4, P, 10), { tone: "mid", crease: "none" }));
  out.push(S(slab({ x: x + 0.6, y: -50.4, w: 1.8, d: 4.8, r: 0.3 }, FT_H + 10.4, 0.9, 2), { tone: "hi", crease: "lo" }));
  return out.join("");
}

// ---------- washing channel ----------
function channel() {
  const out = [];
  out.push(S(slab(CH, 0, CH_H, 2, 0.4), { tone: "mid", inner: tiles(CH, 0, CH_H - 0.5, 2.6, 6) }));
  const cav = cavity(CH_IN, CH_H, 1.5);
  const beans = [];
  for (let i = 0; i < 70; i++) beans.push([CH_IN.x + 1 + rnd() * (CH_IN.w - 2), CH_IN.y + 0.8 + rnd() * (CH_IN.d - 1.6), CH_WATER - 0.2]);
  beans.sort((a, b) => depth(...a) - depth(...b));
  const inside = [cav.under, `<path class="wm-water" d="${k.planOutline(CH_IN, CH_WATER, P, 2)}"/>`,
    `<g data-part="channel-beans">${beans.map((p, i) => { const [sx, sy] = at(p); return `<ellipse class="wm-bean" data-x="${p[0].toFixed(1)}" cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" rx="1.15" ry="0.75"/>`; }).join("")}</g>`, cav.corner(CH_WATER)];
  out.push(clipped(cav.open, inside.join("")));
  out.push(cav.rim);
  for (const x of GATES) {
    out.push(S(slab({ x, y: CH.y, w: 1.4, d: CH.d, r: 0.1 }, 2.5, CH_H + 2.2 - 2.5, 2), { tone: "hi", crease: "lo" }));
    out.push(Dt([at([x + 0.7, CH.y + 2.5, CH_H + 2.2]), at([x + 0.7, CH.y + CH.d - 2.5, CH_H + 2.2])], { size: 0.4 }));
  }
  // end screen where the washed parchment is scooped out
  out.push(S(slab({ x: CH.x + CH.w - 6, y: CH.y + 1.6, w: 1, d: CH.d - 3.2, r: 0.1 }, 1.5, CH_H - 0.5, 2), { tone: "mid" }));
  return out.join("");
}

// ---------- the raised drying bed ----------
function bedLegs(row) {
  const out = [];
  const y = row === "back" ? BED.y + 0.6 : BED.y + BED.d - 3.2;
  out.push(S(slab({ x: BED.x + 1, y: y + 0.6, w: BED.w - 2, d: 1.4, r: 0.1 }, 5, 1.8, 2), { tone: "mid" }));
  for (const x of LEGS_X) {
    out.push(S(slab({ x, y, w: 2.6, d: 2.6, r: 0.2 }, 0, BED_Z, 2), { tone: "mid" }));
    out.push(S(slab({ x: x - 0.8, y: y - 0.8, w: 4.2, d: 4.2, r: 0.3 }, 0, 1, 2), { tone: "lo" }));
  }
  return out.join("");
}
function bedTop() {
  const out = [];
  const back = { x: BED.x, y: BED.y, w: BED.w, d: RAIL, r: 0.2 };
  const front = { x: BED.x, y: BED.y + BED.d - RAIL, w: BED.w, d: RAIL, r: 0.2 };
  const left = { x: BED.x, y: BED.y + RAIL, w: RAIL, d: BED.d - 2 * RAIL, r: 0 };
  const right = { x: BED.x + BED.w - RAIL, y: BED.y + RAIL, w: RAIL, d: BED.d - 2 * RAIL, r: 0 };
  out.push(S(slab(back, BED_Z, RAIL_H, 2, 0.3), { tone: "mid" }));
  out.push(S(slab(left, BED_Z, RAIL_H, 2), { tone: "mid" }));
  // the mesh: a taut sheet with its weave, edge to edge inside the frame; cross bars under it at every leg
  out.push(`<path class="wm-mesh" d="${k.planOutline(BED_IN, MESH_Z, P, 1)}"/>`);
  const weave = [];
  for (let x = BED_IN.x + 2.4; x < BED_IN.x + BED_IN.w - 0.5; x += 2.4) weave.push(k.lineOnTop([x, BED_IN.y], [x, BED_IN.y + BED_IN.d], MESH_Z, P));
  for (let y = BED_IN.y + 2.4; y < BED_IN.y + BED_IN.d - 0.5; y += 2.4) weave.push(k.lineOnTop([BED_IN.x, y], [BED_IN.x + BED_IN.w, y], MESH_Z, P));
  out.push(L(weave.join(""), { tone: "faint" }));
  out.push(L(k.planOutline(BED_IN, MESH_Z, P, 1), { tone: "lo" }));
  for (const x of LEGS_X.slice(1, -1)) out.push(L(k.lineOnTop([x + 1.3, BED_IN.y], [x + 1.3, BED_IN.y + BED_IN.d], MESH_Z, P), { tone: "lo" }));
  // the parchment layer, ~3 cm deep, raked into furrows along the bed (live: colour and opacity)
  const furrows = [];
  for (let y = LAYER.y + 3.2; y < LAYER.y + LAYER.d - 1; y += 3.2) furrows.push(k.lineOnTop([LAYER.x, y], [LAYER.x + LAYER.w, y], MESH_Z + LAYER_H, P));
  out.push(`<g data-part="bed-layer" class="wm-tint wm-layer" style="--c:${COL.parch}">${S(slab(LAYER, MESH_Z, LAYER_H, 2), { tone: "hi", crease: "lo", inner: "" })}${L(furrows.join(""), { tone: "lo", className: "wm-furrow" })}</g>`);
  out.push(S(slab(right, BED_Z, RAIL_H, 2), { tone: "mid" }));
  out.push(S(slab(front, BED_Z, RAIL_H, 2, 0.3), { tone: "mid", inner: L(k.sideSeam(front, BED_Z + 1.2, P, 2), { tone: "faint" }) }));
  out.push(Dt(LEGS_X.map((x) => at([x + 1.3, front.y + 1.5, BED_Z + RAIL_H])), { size: 0.4 }));
  return out.join("");
}
// a wooden rake leaning on the bed's front rail
function rake() {
  const out = [];
  const foot = [30, 30, 0], top = [44, BED.y + BED.d + 0.6, BED_Z + RAIL_H - 0.6];
  const dir = [top[0] - foot[0], top[1] - foot[1], top[2] - foot[2]], len = Math.hypot(...dir);
  const F = G.frameAlong(foot, dir.map((v) => v / len));
  out.push(S(G.disc(0, len, 0.6, F, P), { tone: "mid" }));
  out.push(S(slab({ x: 24, y: 28.6, w: 12, d: 2.4, r: 0.3 }, 0, 1.2, 2), { tone: "mid" }));
  return out.join("");
}

// ---------- strip-chart recorder: the drying curve ----------
function recorder() {
  const out = [];
  for (const x of [REC.x + 3, REC.x + REC.w - 7]) out.push(S(slab({ x, y: REC.y + 1, w: 4, d: 6, r: 0.4 }, 0, REC_Z[0], 2), { tone: "lo" }));
  out.push(S(slab(REC, REC_Z[0], REC_Z[1] - REC_Z[0], 3, 0.5), { tone: "mid", inner: L(k.sideSeam(REC, REC_Z[0] + 1.5, P, 3), { tone: "faint" }) }));
  const fy = REC.y + REC.d;
  const W = (x, z) => at([x, fy, z]);
  const win = [[WIN.x0, WIN.z0], [WIN.x1, WIN.z0], [WIN.x1, WIN.z1], [WIN.x0, WIN.z1]];
  out.push(`<path class="wm-paper" d="${k.pathOf(win.map(([x, z]) => W(x, z)), true)}"/>`);
  // grid: moisture every 10 %, days every day (x maps the drying run, z maps 5-60 % moisture)
  const zOf = (m) => WIN.z0 + ((m - 5) / (60 - 5)) * (WIN.z1 - WIN.z0);
  const xOf = (t) => WIN.x0 + ((t - T.dry) / (T.bag - T.dry)) * (WIN.x1 - WIN.x0);
  const grid = [];
  for (let m = 10; m <= 50; m += 10) grid.push(k.pathOf([W(WIN.x0, zOf(m)), W(WIN.x1, zOf(m))]));
  for (let d = 4; d <= 12; d++) { const x = xOf((d - 1) * 24); if (x > WIN.x0 + 0.3 && x < WIN.x1 - 0.3) grid.push(k.pathOf([W(x, WIN.z0), W(x, WIN.z1)])); }
  out.push(L(grid.join(""), { tone: "faint" }));
  // the target band, 10-12 %
  out.push(`<path class="wm-band" d="${k.pathOf([W(WIN.x0, zOf(10)), W(WIN.x1, zOf(10)), W(WIN.x1, zOf(12)), W(WIN.x0, zOf(12))], true)}"/>`);
  out.push(`<g data-part="rec-curve"></g>`);
  out.push(L(k.pathOf(win.map(([x, z]) => W(x, z)), true), { tone: "lo" }));
  // knob and screws
  const F = G.frameAlong([REC.x + REC.w - 1.8, fy, 18], [0, 1, 0]);
  out.push(Dt([W(REC.x + 1.6, REC_Z[1] - 1.6), W(REC.x + REC.w - 1.6, REC_Z[1] - 1.6), W(REC.x + 1.6, REC_Z[0] + 3), W(REC.x + REC.w - 1.6, REC_Z[0] + 3)], { size: 0.4 }));
  out.push(S(G.disc(0, 1, 1.2, F, P), { tone: "mid" }));
  return { svg: out.join(""), zOf, xOf };
}

// ---------- the sack of dry parchment ----------
function sack() {
  // a jute sack sewn shut along the top: body, the gathered seam ridge with its two ears, a stitch line
  const out = [];
  const body = SACK, ridge = { x: SACK.x + 0.6, y: SACK.y + SACK.d / 2 - 1.2, w: SACK.w - 1.2, d: 2.4, r: 1 };
  out.push(tint("#b9a27a", S(slab(body, 0, 12.5, 8, 0.6), { tone: "hi", crease: "lo", inner: L([3.5, 8].map((z) => k.sideSeam(body, z, P, 8)).join(""), { tone: "lo" }) })));
  out.push(tint("#b9a27a", S(slab(ridge, 12.5, 1.8, 4), { tone: "hi", crease: "lo" })));
  for (const x of [ridge.x - 0.4, ridge.x + ridge.w - 1.6]) out.push(tint("#b9a27a", S(slab({ x, y: ridge.y + 0.2, w: 2, d: 2, r: 0.8 }, 13.2, 1.8, 3), { tone: "hi", crease: "lo" })));
  const st = [];
  for (let x = ridge.x + 2.2; x < ridge.x + ridge.w - 2; x += 1.1) st.push(k.lineOnTop([x, ridge.y + 0.5], [x + 0.5, ridge.y + 1.9], 14.3, P));
  out.push(L(st.join(""), { tone: "hi", free: true }));
  return out.join("");
}

// ---------- the cut-open cherry on a specimen pin (the lit detail) ----------
function specimen() {
  const out = [];
  const { x, y, z, r } = CHERRY;
  out.push(S(k.cylinder(x, y, 11, 0, 1.8, P, 56, 0.4), { tone: "mid" }));
  out.push(S(k.cylinder(x, y, 3.6, 1.8, 1.4, P, 28), { tone: "mid" }));
  out.push(S(k.cylinder(x, y, 0.9, 3.2, z - r * 0.8 - 3.2, P, 12), { tone: "mid", crease: "none" }));
  const a = (P.azimuth * Math.PI) / 180;
  const n = [Math.cos(a), Math.sin(a), 0], u = [-Math.sin(a), Math.cos(a), 0];
  // cut plane 2 units behind the centre, so the back part is a bit less than a hemisphere and its dome shows above
  const c0 = [x - n[0] * 1.2, y - n[1] * 1.2, z];
  const rc = Math.sqrt(r * r - 1.2 * 1.2);
  const onCut = (uu, vv) => at([c0[0] + u[0] * uu, c0[1] + u[1] * uu, c0[2] + vv]);
  const ell = (s, n0 = 72) => { const pts = []; for (let i = 0; i < n0; i++) { const t = (i / n0) * Math.PI * 2; pts.push(onCut(s * rc * Math.cos(t), s * rc * Math.sin(t))); } return pts; };
  // back part of the cherry: a sphere, clipped to what lies above the cut face's lower half
  const outer = ell(1);
  const [ox, oy] = at([x, y, z]);
  const low = outer.filter((p) => p[1] >= oy - 0.01).sort((p, q) => p[0] - q[0]);
  const clip = k.pathOf([[low[0][0] - 0.5, oy - 60], ...low, [low[low.length - 1][0] + 0.5, oy - 60]], true);
  const ball = G.sphereOf([x, y, z], r, P);
  out.push(clipped(clip, tint(COL.cherry, S(ball, { tone: "hi", crease: "none" }))));
  // the cut face, layer by layer (fractions of the radius are typical proportions, schematic)
  const layer = (cls, s) => `<path class="${cls}" d="${k.pathOf(ell(s), true)}"/>`;
  out.push(layer("wm-exo", 1));
  out.push(layer("wm-meso", 0.92));
  out.push(layer("wm-muc", 0.66));
  // two seeds, flat faces together, each in its silver skin and parchment
  const seed = (side, grow) => {
    const pts = [];
    const g = 0.035, w = 0.4 + grow, h = 0.56 + grow;
    for (let i = 0; i <= 24; i++) { const f = (i / 24) * Math.PI; pts.push(onCut(side * rc * (g - grow * 0.6 + w * Math.sin(f)), rc * h * Math.cos(f))); }
    return k.pathOf(pts, true);
  };
  for (const side of [-1, 1]) {
    out.push(`<path class="wm-parch" d="${seed(side, 0.07)}"/>`);
    out.push(`<path class="wm-silver" d="${seed(side, 0.03)}"/>`);
    out.push(`<path class="wm-seed" d="${seed(side, 0)}"/>`);
    // the centre cut: a fold from the flat face into the seed
    const f = [onCut(side * rc * 0.035, rc * 0.04), onCut(side * rc * 0.12, rc * 0.02), onCut(side * rc * 0.16, -rc * 0.06), onCut(side * rc * 0.1, -rc * 0.1)];
    out.push(`<path class="iso-line wm-cut" d="${k.pathOf(f)}" data-free="end"/>`);
  }
  out.push(`<path class="iso-line" data-tone="lit" d="${k.pathOf(outer, true)}"/>`);
  return out.join("");
}

// ---------- assemble, back to front ----------
const tank = fermentTank();
const rec = recorder();
const svg = k.figureSvg({
  width: WIDTH,
  height: HEIGHT,
  label: "A bench model of a small farm wet mill for washed coffee. At the back left a siphon tank where ripe red cherries sink and floaters are skimmed into a basket; a duct feeds a hand-cranked disc pulper whose skin chute drops pulp onto a heap. A trough carries the beans in their parchment into a tiled two-compartment fermentation tank with a pH gauge, a sluice opens into a washing channel with grading boards, and a long raised drying bed with a mesh top carries the parchment layer. A strip-chart recorder in front draws the drying curve, and a cut-open coffee cherry on a specimen pin shows skin, pulp, mucilage, parchment, silver skin and two seeds with their flat faces together.",
  body: [
    base(),
    labelPlate(),
    `<g data-part="sack" style="opacity:0">${sack()}</g>`,
    siphon(),
    duct(),
    pulperBack(),
    hopper(),
    tank.svg,
    trough(),
    sluice(),
    channel(),
    gauge(),
    skinChute(),
    pulperFront(),
    heap(),
    floaterChute(),
    basket(),
    bedLegs("back"),
    bedTop(),
    bedLegs("front"),
    rake(),
    rec.svg,
    specimen(),
  ],
});

// fermentation bubbles in screen space (CO2 from the microbes), positions only; the live code sets the level and opacity
const C = {
  P,
  T,
  table: table(),
  dryMatter: DRY_MATTER,
  hullYield: CONST.hullYield,
  cherryKg: CONST.cherryKg,
  target: CONST.targetMoisture,
  tank: { inner: FT_IN, floor: FT_FLOOR, level: FT_LEVEL, bubbles: tank.bubbles },
  dial: DIAL,
  win: WIN,
  recY: REC.y + REC.d,
  channel: { x0: CH_IN.x, x1: CH_IN.x + CH_IN.w },
  colors: COL,
};
const live = `const C = ${JSON.stringify(C)};\n` + readFileSync(join(HERE, "live.js"), "utf8");

const SITE = `<style id="cf-site-light">/* the blog embeds these pages in its light figure card: every .iso is light, page white */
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
</style>`;

const CSS = `
html,body{margin:0;padding:0;overflow:hidden}
.iso-page{width:100%;max-width:none;margin:0;padding:0}
.iso-figure{margin:0}
.iso-plate{padding:46px 18px 50px}
.iso-stage{outline:none;touch-action:pan-y;cursor:ew-resize}
.iso-stage:focus-visible{box-shadow:0 0 0 1px var(--anatomy-mid)}
.wm-tint{--anatomy-shade-0:color-mix(in srgb,var(--c) 70%,var(--anatomy-card));--anatomy-shade-1:color-mix(in srgb,var(--c) 60%,var(--anatomy-card));--anatomy-shade-2:color-mix(in srgb,var(--c) 50%,var(--anatomy-card));--anatomy-shade-3:color-mix(in srgb,var(--c) 42%,var(--anatomy-card));--anatomy-top:color-mix(in srgb,var(--c) 30%,var(--anatomy-card));--anatomy-hi:color-mix(in srgb,var(--c) 78%,#000);--anatomy-lo:color-mix(in srgb,var(--c) 70%,#000)}
.wm-cav{fill:var(--anatomy-shade-1);stroke:none}
.wm-cav[data-k="floor"]{fill:var(--anatomy-shade-2)}
.wm-cav[data-k="wx"]{fill:var(--anatomy-shade-3)}
.wm-cav[data-k="wy"]{fill:var(--anatomy-shade-0)}
.wm-water{fill:${COL.water};fill-opacity:.13;stroke:none}
.wm-cherry{fill:${COL.cherry};stroke:color-mix(in srgb,${COL.cherry} 70%,#000);stroke-width:.3}
.wm-floater{fill:${COL.green};stroke:color-mix(in srgb,${COL.green} 60%,#000);stroke-width:.3}
.wm-bean{fill:#e3d3a8;stroke:#9c8456;stroke-width:.3}
.wm-skins circle{fill:color-mix(in srgb,${COL.cherry} 80%,#000);opacity:.55}
.wm-mass{stroke:none}
.wm-co2{fill:none;stroke:${COL.co2};stroke-width:.35}
.wm-mesh{fill:var(--anatomy-shade-2);stroke:none}
.wm-layer{transition:none}
.wm-dial{fill:#fff;stroke:none}
.wm-acid{fill:none;stroke:${COL.teal};stroke-width:.9;stroke-opacity:.8}
.wm-needle{stroke:var(--anatomy-lit);stroke-width:.7;fill:none;stroke-linecap:round}
.wm-paper{fill:#fff;stroke:none}
.wm-band{fill:${COL.teal};fill-opacity:.14;stroke:none}
.wm-curve{fill:none;stroke:${COL.warm};stroke-width:.85;stroke-linejoin:round}
.wm-pen{fill:${COL.warm}}
.wm-exo{fill:${COL.cherry}}
.wm-meso{fill:#f0d6b4}
.wm-muc{fill:#f7efd9;stroke:#d9c9a3;stroke-width:.25}
.wm-parch{fill:#e8d9b0;stroke:#b39a68;stroke-width:.3}
.wm-silver{fill:#e9ebee;stroke:#aeb3ba;stroke-width:.2}
.wm-seed{fill:${COL.green};stroke:color-mix(in srgb,${COL.green} 60%,#000);stroke-width:.3}
.iso-line.wm-cut{stroke:color-mix(in srgb,${COL.green} 45%,#000);stroke-width:.4}
.iso-plate-corner[data-corner="readout"]{text-align:right}
.iso-plate-corner[data-corner="readout"] .wm-r1{color:var(--anatomy-strong)}
.wm-r2::before,.wm-r3::before{content:" · ";white-space:pre}
.iso-legend{padding:0 2px}
.iso-swatch[data-mark="red"] path{stroke:${COL.cherry}}
@media (max-width:560px){
  .iso-plate{padding:42px 8px 66px}
  .iso-plate-corner[data-corner="readout"]{display:flex;flex-wrap:wrap;justify-content:flex-end;line-height:1.55;left:0}
  .iso-plate-corner[data-corner="readout"] .wm-r3{flex-basis:100%;text-align:right}
  .wm-r3::before{content:none}
  .iso-stage{overflow:hidden;margin:0 -8px}
  .iso-plate .iso-stage>.iso-svg{width:108%;max-width:none;margin:-2% -4% -3%}
}
.iso-plate-corner[data-corner="hint"]{bottom:auto;top:17px}
`;

const body = k.plateHtml({
  fig: "Wet mill",
  title: "One batch, washed process",
  hint: "Drag or ← → · follow the batch",
  readout: "",
  keys: [
    { mark: "red", label: "Ripe cherries; floaters (olive) are skimmed off" },
    { mark: "lit", label: "Cut cherry: skin, pulp, mucilage, parchment, silver skin, two seeds (enlarged)" },
    { mark: "raised", label: "Recorder: moisture of the parchment on the bed, target band 10–12 %" },
  ],
  caption: `Typical values for a small washed-arabica farm, one batch of ${CONST.cherryKg} kg ripe cherries: pulping removes about ${CONST.pulpKg} kg of skin and pulp, fermentation takes 36 h while the pH falls from about 5.8 to 4.2, and about 9 days on the bed take the parchment from ${CONST.wetParchmentMoisture} % to ${CONST.targetMoisture} % moisture (exponential drying, sun hours only). Sources: Wintgens, Coffee: Growing, Processing, Sustainable Production; de Melo Pereira et al. 2019; SCA grading; ICO.`,
  body: `<div class="iso-stage" tabindex="0" role="slider" aria-label="Wet mill timeline: arrow keys step through the batch" aria-valuemin="0" aria-valuemax="1000" aria-valuenow="0">${svg}</div>`,
});

let html = k.pageHtml({ title: "The wet mill", theme: "light", body, script: kitScript() + live, width: 720 });
html = html.replace("</style>", CSS + "</style>" + SITE);
mkdirSync(OUT, { recursive: true });
const file = join(OUT, `${NAME}-light.html`);
// a degenerate solid (zero-size part) projects to NaN; drop any solid group whose geometry is not finite
const clean = html.replace(/<g class="iso-solid">(?:(?!<\/g>)[\s\S])*?NaN(?:(?!<\/g>)[\s\S])*?<\/g>/g, "");
if (clean !== html) console.log("dropped", (html.match(/<g class="iso-solid">(?:(?!<\/g>)[\s\S])*?NaN/g) || []).length, "NaN solid(s)");
writeFileSync(file, clean);
console.log("wrote", file, `${(html.length / 1024).toFixed(0)} kB`, `${(svg.match(/class="iso-solid/g) || []).length} solids`, `${(svg.match(/<path/g) || []).length} paths`);
