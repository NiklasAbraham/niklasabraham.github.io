// Truth for the wet-mill figure ("wetmill"): one batch of 100 kg ripe cherries through a small farm wet mill
// (washed process), from the siphon tank to bagged dry parchment, about 12 calendar days.
// Pure module, no DOM. build.mjs inlines CONST and the functions below into the page; every number the readout shows
// comes from state(t). All values are TYPICAL values for a small washed-arabica farm, not measurements of one farm.
//
// Sources (named in the README and the caption):
//   [W]   Wintgens, J.N. (ed.), Coffee: Growing, Processing, Sustainable Production, 2nd ed., Wiley-VCH 2009,
//         chapters on wet processing and drying (cherry composition, fermentation 12-48 h, wet parchment ~55 %
//         moisture, drying to 10-12 %, 8-12 days on raised beds in good sun, hulling losses).
//   [SCA] Specialty Coffee Association, green coffee grading: moisture 9-13 % accepted, 10-12 % the usual target.
//   [dMP] de Melo Pereira, G.V. et al. 2019, "Exploring the impacts of postharvest processing on the aroma formation
//         of coffee beans - A review", Food Chemistry 272: 441-452; and Avallone, S. et al. 2001, "Microbiological
//         and biochemical study of coffee fermentation", Current Microbiology 42: 252-256: during wet fermentation
//         lactic and acetic acid bacteria and yeasts break down the pectin-rich mucilage and the pH of the mass falls
//         from about 5.5-6.0 to about 4.0-4.5.
//   [ICO] International Coffee Organization conversion rule of thumb: 5-6 kg fresh cherry per kg green coffee.

export const CONST = {
  cherryKg: 100, // the batch: ripe cherries that sank in the siphon tank (floaters skimmed off, not counted)
  cherryMoisture: 65, // % water in a ripe arabica cherry, typical 60-70 [W]
  floatersPct: [2, 10], // floaters (unripe, insect-damaged, dried) as % of delivered cherry, typical range [W]
  pulpKg: 43, // skin + pulp (exocarp + mesocarp) removed by the pulper: 40-45 % of fresh cherry mass [W]
  fermentDrainKg: 11, // mucilage broken down and drained with its water during fermentation (model's split) [W]
  washKg: 6, // remaining mucilage residue and free water washed off in the channel (model's split)
  // -> washed wet parchment: 100 - 43 - 11 - 6 = 40 kg at 55 % moisture [W]: 18.0 kg dry matter
  wetParchmentMoisture: 55, // % at the start of drying [W]
  targetMoisture: 11, // % where drying stops; SCA accepts 9-13, target 10-12 [SCA]
  equilibriumMoisture: 9, // % the parchment would approach in dry sunny weather (desorption EMC at ~60-65 % RH, [W])
  hullYield: 0.83, // green / dry parchment by mass: hulling removes parchment and silver skin, ~17-20 % [W]
  // fermentation pH: logistic fall from ~5.8 to ~4.2 [dMP]; the drop is fastest after about 15 h
  ph: { start: 5.8, end: 4.2, mid: 15, width: 4 },
  mucilage: { mid: 20, width: 4.5 }, // mucilage left: logistic, mostly gone by ~30 h [dMP], [W]
};

// The clock, in hours from midnight before day 1 (the batch's schedule is the model's choice, typical of a farm
// that picks in the morning and pulps the same afternoon).
export const T = {
  arrive: 16, // day 1, 16:00: cherries tipped into the siphon tank, floaters skimmed
  pulp: 16.5, // pulping 16:30-18:00
  ferment: 18, // fermentation tank 18:00 day 1 to 06:00 day 3: 36 h (typical 12-48 h [W], pH fall over ~24-36 h [dMP])
  wash: 54, // day 3, 06:00-08:00 washing channel
  dry: 56, // day 3, 08:00 onto the raised bed
  dryEnd: 11 * 24 + 13, // day 12, 13:00: reaches 11 % (calibrates k below; 9.2 days on the bed, typical 8-12 [W])
  bag: 11 * 24 + 13,
  end: 11 * 24 + 18, // day 12, 18:00: rested and bagged, off to the dry mill
};

// Sun weight for drying: the parchment dries in the day and is covered at night (rate follows the sun's height).
export function sun(h) {
  const hod = ((h % 24) + 24) % 24;
  return hod > 6 && hod < 18 ? Math.sin((Math.PI * (hod - 6)) / 12) : 0;
}
// Effective drying hours since the parchment went onto the bed (numerical integral of sun()).
export function sunHours(t) {
  if (t <= T.dry) return 0;
  const dt = 0.05;
  let s = 0;
  for (let h = T.dry; h < t; h += dt) s += sun(h + dt / 2) * Math.min(dt, t - h);
  return s;
}
// Exponential (Lewis / Newton) thin-layer drying toward equilibrium moisture: m = me + (m0 - me) e^(-k tau),
// tau in sun-weighted hours. k is calibrated so the run reaches the target at T.dryEnd.
const ME = CONST.equilibriumMoisture, M0 = CONST.wetParchmentMoisture, MT = CONST.targetMoisture;
export const K = Math.log((M0 - ME) / (MT - ME)) / sunHours(T.dryEnd);

export const DRY_MATTER = (CONST.cherryKg - CONST.pulpKg - CONST.fermentDrainKg - CONST.washKg) * (1 - M0 / 100);

const logistic = (x, mid, width) => 1 / (1 + Math.exp((x - mid) / width));
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

export function state(t) {
  const C = CONST;
  const s = { t, day: Math.floor(t / 24) + 1, hour: t % 24 };
  if (t < T.pulp) {
    s.stage = "reception";
    s.label = "Siphon tank: ripe cherries sink, floaters skimmed";
    s.kg = C.cherryKg;
    s.moisture = C.cherryMoisture;
  } else if (t < T.ferment) {
    const f = (t - T.pulp) / (T.ferment - T.pulp);
    s.stage = "pulping";
    s.label = "Pulper: skin and pulp off";
    s.kg = C.cherryKg - C.pulpKg * f;
    s.pulped = f;
  } else if (t < T.wash) {
    const h = t - T.ferment;
    const m0 = logistic(0, C.mucilage.mid, C.mucilage.width);
    const left = logistic(h, C.mucilage.mid, C.mucilage.width) / m0;
    s.stage = "fermentation";
    s.label = "Fermentation tank: microbes break down the mucilage";
    s.ph = C.ph.end + (C.ph.start - C.ph.end) * logistic(h, C.ph.mid, C.ph.width) / logistic(0, C.ph.mid, C.ph.width);
    s.mucilage = left;
    s.hours = h;
    s.kg = C.cherryKg - C.pulpKg - C.fermentDrainKg * (1 - left);
  } else if (t < T.dry) {
    const f = (t - T.wash) / (T.dry - T.wash);
    s.stage = "washing";
    s.label = "Washing channel: last mucilage rinsed off";
    s.kg = C.cherryKg - C.pulpKg - C.fermentDrainKg - C.washKg * f;
    s.moisture = M0;
  } else if (t < T.bag) {
    s.stage = "drying";
    s.label = "Raised bed: parchment dries in the sun";
    s.moisture = ME + (M0 - ME) * Math.exp(-K * sunHours(t));
    s.kg = DRY_MATTER / (1 - s.moisture / 100);
    s.sun = sun(t);
  } else {
    s.stage = "bagged";
    s.label = "Dry parchment bagged, off to the dry mill";
    s.moisture = MT;
    s.kg = DRY_MATTER / (1 - MT / 100);
    s.green = s.kg * C.hullYield;
  }
  s.kg = clamp(s.kg, 0, C.cherryKg);
  return s;
}

// A precomputed table for the page (every 0.25 h), so the page needs no integral.
export function table(step = 0.25) {
  const rows = [];
  for (let t = T.arrive; t <= T.end + 1e-9; t += step) {
    const s = state(t);
    rows.push([+s.kg.toFixed(2), s.moisture == null ? null : +s.moisture.toFixed(2), s.ph == null ? null : +s.ph.toFixed(3),
      s.mucilage == null ? null : +s.mucilage.toFixed(3)]);
  }
  return { step, from: T.arrive, rows };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log("dry matter", DRY_MATTER.toFixed(2), "kg; k", K.toFixed(4), "per sun-hour");
  for (const t of [16, 17, 18, 30, 42, 48, 54, 56, 80, 128, 176, 224, 277, 282]) {
    const s = state(t);
    console.log(`day ${s.day} ${String(Math.floor(s.hour)).padStart(2, "0")}:00 ${s.stage.padEnd(12)} kg ${s.kg.toFixed(1)}` +
      (s.moisture != null ? ` m ${s.moisture.toFixed(1)}%` : "") + (s.ph != null ? ` pH ${s.ph.toFixed(2)}` : "") + (s.green ? ` green ${s.green.toFixed(1)}` : ""));
  }
  const s = state(T.end);
  console.log("cherry per kg green:", (CONST.cherryKg / s.green).toFixed(2));
}
