// 3D molecule figures of the coffee long read (/blog/2026/coffee/): the adenosine A2A receptor pocket with caffeine
// or adenosine (PDB 5MZP and 2YDO), and a shelf of the molecules of the post (PubChem 3D conformers).
// Data: assets/coffee-article/mol.json, built by bin/coffee_article/mol/build_mol.py. three.js is vendored (MIT).
import * as THREE from '../vendor/three/three.module.min.js';
import { OrbitControls } from '../vendor/three/OrbitControls.js';

const REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const EL = { C: 0x3d4656, N: 0x0b4fc0, O: 0xc23b22, S: 0xc99a1e, H: 0xe9ebef, P: 0xd08a2c };
const RAD = { C: 0.36, N: 0.35, O: 0.34, S: 0.42, H: 0.22, P: 0.4 };

let MOL = null;
export async function molData(base) {
  if (!MOL) MOL = fetch(base + 'mol.json').then((r) => r.json());
  return MOL;
}

// one viewer per figure: renderer, camera, controls, a loop that runs only while visible
export function viewer(host, { dist = 16, fov = 32, auto = 0.6 } = {}) {
  const r = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'low-power' });
  r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  r.setClearColor(0xffffff, 1);
  r.outputColorSpace = THREE.SRGBColorSpace;
  host.append(r.domElement);
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(fov, 1, 0.1, 400);
  cam.position.set(0, 0, dist);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xd9dde6, 1.6));
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(5, 8, 10); scene.add(key);
  const rim = new THREE.DirectionalLight(0xffffff, 0.7); rim.position.set(-8, -3, -6); scene.add(rim);
  const ctl = new OrbitControls(cam, r.domElement);
  ctl.enableDamping = true; ctl.dampingFactor = 0.08; ctl.enablePan = false; ctl.minDistance = dist * 0.35; ctl.maxDistance = dist * 2.2;
  ctl.autoRotate = !REDUCED; ctl.autoRotateSpeed = auto;
  ctl.addEventListener('start', () => { ctl.autoRotate = false; });
  const v = { r, scene, cam, ctl, host, onFrame: null, visible: false, labels: [] };
  const fit = () => { const w = host.clientWidth || 600, hh = host.clientHeight || 340; r.setSize(w, hh, false); cam.aspect = w / hh; cam.updateProjectionMatrix(); };
  fit(); new ResizeObserver(fit).observe(host);
  const tmp = new THREE.Vector3();
  function loop() {
    if (!v.visible) { v.raf = 0; return; }
    ctl.update(); v.onFrame && v.onFrame();
    r.render(scene, cam);
    const w = host.clientWidth, hh = host.clientHeight;
    for (const L of v.labels) {
      if (!L.obj.visible) { L.el.style.display = 'none'; continue; }
      L.obj.getWorldPosition(tmp); tmp.project(cam);
      L.el.style.display = tmp.z < 1 ? '' : 'none';
      L.el.style.transform = `translate(${((tmp.x + 1) / 2) * w}px, ${((1 - tmp.y) / 2) * hh}px) translate(-50%, -50%)`;
    }
    v.raf = requestAnimationFrame(loop);
  }
  new IntersectionObserver((es) => { const e = es[es.length - 1]; v.visible = e.isIntersecting; if (v.visible && !v.raf) v.raf = requestAnimationFrame(loop); }, { rootMargin: '80px' }).observe(host);
  v.label = (obj, text, cls) => { const el = document.createElement('span'); el.className = 'cf-3dlab' + (cls ? ' ' + cls : ''); el.textContent = text; host.append(el); v.labels.push({ obj, el }); return el; };
  return v;
}

const sphereGeo = new THREE.SphereGeometry(1, 24, 16);
const cylGeo = new THREE.CylinderGeometry(1, 1, 1, 14, 1);
const mats = {};
const mat = (c, o = 1) => { const k = c + ':' + o; if (!mats[k]) mats[k] = new THREE.MeshStandardMaterial({ color: c, roughness: 0.42, metalness: 0.05, transparent: o < 1, opacity: o }); return mats[k]; };
const up = new THREE.Vector3(0, 1, 0);

// ball and stick from [[el,x,y,z]] and [[i,j,order]]
export function ballStick(m, { scale = 1, bondR = 0.11, hide = new Set(), tint = null, opacity = 1, noH = false } = {}) {
  const g = new THREE.Group();
  const P = m.at.map((a) => new THREE.Vector3(a[1], a[2], a[3]));
  m.at.forEach((a, i) => {
    if (hide.has(i) || (noH && a[0] === 'H')) return;
    const s = new THREE.Mesh(sphereGeo, mat(tint ?? EL[a[0]] ?? 0x888888, opacity));
    s.scale.setScalar((RAD[a[0]] || 0.35) * scale); s.position.copy(P[i]); s.userData.i = i; g.add(s);
  });
  for (const [i, j, o] of m.bd) {
    if (hide.has(i) || hide.has(j)) continue;
    if (noH && (m.at[i][0] === 'H' || m.at[j][0] === 'H')) continue;
    const a = P[i], b = P[j], d = new THREE.Vector3().subVectors(b, a), L = d.length();
    const offs = o === 2 ? [-0.09, 0.09] : o === 3 ? [-0.13, 0, 0.13] : [0];
    // offset double bonds in a plane: perpendicular to the bond and to the view-independent z
    const perp = new THREE.Vector3().crossVectors(d, new THREE.Vector3(0.3, 0.2, 1)).normalize();
    for (const off of offs) {
      // each half of a bond takes its atom's colour
      for (const [p0, el] of [[a, m.at[i][0]], [b, m.at[j][0]]]) {
        const c = new THREE.Mesh(cylGeo, mat(tint ?? EL[el] ?? 0x888888, opacity));
        const r = (offs.length > 1 ? bondR * 0.62 : bondR) * scale;
        c.scale.set(r, L / 2, r);
        c.position.copy(p0).addScaledVector(d, p0 === a ? 0.25 : -0.25).addScaledVector(perp, off * scale);
        c.quaternion.setFromUnitVectors(up, d.clone().normalize());
        g.add(c);
      }
    }
  }
  return g;
}

function dashed(a, b, color = 0x138374) {
  const geo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(...a), new THREE.Vector3(...b)]);
  const l = new THREE.Line(geo, new THREE.LineDashedMaterial({ color, dashSize: 0.18, gapSize: 0.12, linewidth: 2 }));
  l.computeLineDistances(); return l;
}

// ------------------------------------------------------------------------------------------------- receptor pocket
export async function figPocket(root, stage, ctrl, legend, base, ui) {
  const D = await molData(base);
  const R = D.rec;
  const box = ui.h('div', { class: 'cf-3d' }); stage.append(box);
  const v = viewer(box, { dist: 30, fov: 30, auto: 0.45 });
  // receptor: a C-alpha tube in segments (gaps where residues are missing), translucent
  const ca = R.ca, segs = [];
  let cur = [];
  for (let k = 0; k < ca.length; k++) {
    if (k && ca[k][0] - ca[k - 1][0] > 1) { if (cur.length > 3) segs.push(cur); cur = []; }
    cur.push(new THREE.Vector3(ca[k][1], ca[k][2], ca[k][3]));
  }
  if (cur.length > 3) segs.push(cur);
  const rec = new THREE.Group();
  for (const s of segs) {
    const curve = new THREE.CatmullRomCurve3(s, false, 'centripetal');
    rec.add(new THREE.Mesh(new THREE.TubeGeometry(curve, s.length * 4, 0.42, 8, false), new THREE.MeshStandardMaterial({ color: 0xb9c3d3, roughness: 0.6, transparent: true, opacity: 0.38, depthWrite: false })));
  }
  v.scene.add(rec);
  const KEY = { 168: 'Phe168', 169: 'Glu169', 253: 'Asn253', 277: 'Ser277', 278: 'His278', 250: 'His250', 246: 'Trp246', 270: 'Met270', 274: 'Ile274', 249: 'Leu249' };
  const build = (which) => {
    const g = new THREE.Group();
    for (const res of R.pocket[which]) {
      const hot = res.n in KEY;
      const sticks = ballStick(res, { scale: hot ? 0.75 : 0.55, bondR: 0.16, tint: hot ? null : 0x9aa5b6, opacity: hot ? 1 : 0.75 });
      g.add(sticks);
      if (hot) {
        const ci = res.an.indexOf(res.an.includes('CB') ? 'CB' : 'CA');
        const o = new THREE.Object3D(); o.position.set(res.at[ci][1], res.at[ci][2], res.at[ci][3]); g.add(o);
        g.userData.labs = (g.userData.labs || []).concat([[o, KEY[res.n]]]);
      }
    }
    const lig = ballStick(R[which], { scale: 1.25, bondR: 0.15, tint: null });
    // the ligand's carbons in the article's warm colour, so it stands out from the protein
    lig.children.forEach((c) => { if (c.material.color.getHex() === EL.C) c.material = mat(which === 'cff' ? 0xd49a1a : 0x138374); });
    g.add(lig);
    for (const [n, an, la] of R.hb[which]) {
      const res = R.pocket[which].find((x) => x.n === n);
      const a = res.at[res.an.indexOf(an)], b = R[which].at[R[which].an.indexOf(la)];
      g.add(dashed(a.slice(1), b.slice(1), 0x04204b));
    }
    return g;
  };
  const groups = { cff: build('cff'), adn: build('adn') };
  const labs = {};
  for (const k of ['cff', 'adn']) {
    v.scene.add(groups[k]);
    labs[k] = (groups[k].userData.labs || []).map(([o, t]) => { const el = v.label(o, t); el.dataset.g = k; return el; });
  }
  const read = ui.h('div', { class: 'cf-read' }); legend.append(read);
  const TXT = {
    cff: `<b>Caffeine</b> (5MZP, 2.1 Å). One hydrogen bond (dashed), from Asn253 to a carbonyl oxygen; the flat xanthine ring is sandwiched by Phe168 above and Leu249 / Ile274 below. Nothing reaches the bottom of the pocket, where the receptor is switched on.`,
    adn: `<b>Adenosine</b> (2YDO). The adenine sits where caffeine sits and makes the same contacts to Asn253 and Glu169, but its ribose reaches down to Ser277 and His278 (five hydrogen bonds in all). Those ribose contacts pull helices 3 and 7 together, the first move of activation.`,
  };
  let cur2 = 'cff';
  const show = (k) => {
    cur2 = k;
    groups.cff.visible = k !== 'adn'; groups.adn.visible = k !== 'cff';
    if (k === 'both') { groups.cff.visible = groups.adn.visible = true; }
    for (const g of ['cff', 'adn']) labs[g].forEach((el) => { el.hidden = !(groups[g].visible && (k !== 'both' || g === 'adn')); });
    read.innerHTML = k === 'both' ? `<b>Both</b>, superposed by the receptor's Cα atoms (RMSD ${R.rms} Å over 285 residues; 2YDO is a partly active state, 5MZP inactive). Caffeine (gold) covers the adenine of adenosine (teal) and stops short of the ribose site.` : TXT[k];
  };
  ctrl.append(ui.lbl('ligand'), ui.seg([['cff', 'caffeine'], ['adn', 'adenosine'], ['both', 'both']], 'cff', show));
  show('cff');
  const center = new THREE.Vector3(0, 0, 0); v.ctl.target.copy(center);
  v.cam.position.set(-8, 10, 40);
}

// ------------------------------------------------------------------------------------------------- molecule shelf
const SHELF = [
  ['caffeine', 'Caffeine', '1,3,7-trimethylxanthine, C₈H₁₀N₄O₂, 194.19 g/mol. Three methyl groups on a xanthine (a purine with two oxygens). Arabica beans hold 0.8–1.4 % of their dry mass, robusta 1.7–4 %.'],
  ['adenosine', 'Adenosine', 'The body\'s own messenger that caffeine imitates: adenine (the same purine skeleton) on a ribose sugar. Shown superposed in caffeine\'s frame: the purine rings sit on top of each other; caffeine has no sugar.'],
  ['paraxanthine', 'Paraxanthine', '1,7-dimethylxanthine. About 84 % of caffeine is turned into this by the liver enzyme CYP1A2, which removes the methyl on N3 (the one missing here). It also blocks adenosine receptors.'],
  ['theobromine', 'Theobromine', '3,7-dimethylxanthine, the main alkaloid of cocoa. About 12 % of caffeine ends here (N1 demethylated). It is also caffeine\'s precursor in the coffee plant: the last enzyme, DXMT, adds the methyl at N1.'],
  ['theophylline', 'Theophylline', '1,3-dimethylxanthine, about 4 % of caffeine\'s metabolites (N7 demethylated); a drug for asthma in its own right.'],
  ['xanthosine', 'Xanthosine', 'The start of the plant\'s pathway: a xanthine on a ribose. XMT puts the first methyl on N7, a nucleosidase removes the sugar, MXMT and DXMT add the other two methyls.'],
  ['trigonelline', 'Trigonelline', 'N-methylnicotinic acid, about 1 % of green coffee. Roasting breaks it mostly into N-methylpyridinium and partly into nicotinic acid (niacin, vitamin B3).'],
  ['chlorogenic', 'Chlorogenic acid', '5-O-caffeoylquinic acid, the main chlorogenic acid: caffeic acid esterified to quinic acid. About 6.5 % of arabica and twice that in robusta. Roasting turns it into bitter lactones and phenylindanes.'],
  ['sucrose', 'Sucrose', 'Table sugar, Roughly 6–9 % of arabica, less in robusta. Nearly all of it is consumed by caramelisation and the Maillard reaction during roasting.'],
  ['furfurylthiol', '2-Furfurylthiol', 'C₅H₆OS. The key "roasted coffee" odorant, made in roasting from sugars and the amino acid cysteine; the most important single odorant of roasted arabica in Grosch\'s studies, and one of the first to fade.'],
];
export async function figShelf(root, stage, ctrl, legend, base, ui) {
  const D = await molData(base);
  const box = ui.h('div', { class: 'cf-3d cf-3d-s' }); stage.append(box);
  const v = viewer(box, { dist: 17, fov: 32, auto: 0.9 });
  const read = ui.h('div', { class: 'cf-read' }); legend.append(read);
  let g = null, ghost = null;
  const st = { k: 'caffeine', ghost: false };
  const show = () => {
    if (g) v.scene.remove(g); if (ghost) v.scene.remove(ghost);
    const m = D.mols[st.k];
    g = ballStick(m, { scale: 1 }); v.scene.add(g);
    if (st.ghost && st.k !== 'caffeine' && m.pu) { ghost = ballStick(D.mols.caffeine, { scale: 0.9, tint: 0xb4552f, opacity: 0.28 }); v.scene.add(ghost); } else ghost = null;
    const s = SHELF.find((x) => x[0] === st.k);
    read.innerHTML = `<b>${s[1]}</b>. ${s[2]}`;
  };
  const sel = ui.h('select', { class: 'bx-select', 'aria-label': 'molecule', onchange: (e) => { st.k = e.target.value; show(); } }, ...SHELF.map(([k, n]) => ui.h('option', { value: k }, n)));
  const ch = ui.chip('caffeine as a ghost', false, (on) => { st.ghost = on; show(); });
  ctrl.append(ui.lbl('molecule'), sel, ch);
  const key = ui.h('div', { class: 'cf-elkey' }, ...[['C', 'carbon'], ['N', 'nitrogen'], ['O', 'oxygen'], ['S', 'sulphur'], ['H', 'hydrogen']].map(([e, n]) => ui.h('span', {}, ui.h('i', { style: `background:#${EL[e].toString(16).padStart(6, '0')}` }), n)));
  legend.append(key);
  show();
}
