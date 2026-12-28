// The run as a pure function of time. No imports, no DOM: the build, the page and the checks use the same numbers.
// Sources are quoted in NOTES.md. Temperatures in °C.
export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const ease = (v) => { const u = clamp(v); return u * u * (3 - 2 * u); };
export const span = (u, a, b) => clamp((u - a) / (b - a));
export const soft = (u, a, b) => ease(span(u, a, b));
export const mix = (a, b, u) => a + (b - a) * u;

// finishing train: five stands drawn, equal relative reduction from a 35 mm bar to 2 mm strip, 10 m/s at the end
export const BAR = 35, SHEET = 2, VOUT = 10, STANDS = 5;
export const THICK = Array.from({ length: STANDS + 1 }, (_, i) => BAR * Math.pow(SHEET / BAR, i / STANDS));
export const SPEED = THICK.map((h) => (SHEET * VOUT) / h); // thickness times speed is the same everywhere

// cam: centre of the view on the table [x, y, z], width of the view in table units, the same for a phone
export const STATIONS = [
  { id: 'yard', name: 'Stockyard', cam: [-214, -60, 4], w: 185, pw: 120, hold: 3.2, T: () => 20, read: () => 'ore and coal, cold',
    text: 'The bucket wheel digs across the layers of the pile, so that every load is an even mix. About 1.4 tonnes of ore and 0.6 tonnes of coal go into one tonne of steel.' },
  { id: 'coke', name: 'Coke ovens', cam: [-74, -62, 21], w: 206, pw: 112, hold: 5, T: (u) => (u < 0.62 ? 1050 : mix(1050, 120, soft(u, 0.62, 0.8))), read: (u) => (u < 0.1 ? 'one door open, coke at over 1,000 °C' : u < 0.5 ? 'the ram pushes out coke at over 1,000 °C' : u < 0.62 ? 'the glowing load rides to the tower' : u < 0.86 ? 'water puts it out before it burns away' : 'grey coke, ready for the furnace'),
    text: 'Coal was baked in here without air for most of a day. The end wall is cut away: a ram pushes the whole glowing cake out of one narrow oven, the only one with its doors off.' },
  { id: 'furnace', name: 'Blast furnace', cam: [142, -72, 46], w: 322, pw: 204, hold: 5.6, T: (u) => (u < 0.42 ? 2000 : 1500), read: (u) => (u < 0.2 ? 'ore and coke sink in layers' : u < 0.42 ? 'over 2,000 °C at the nozzles' : 'iron runs out at about 1,500 °C'),
    text: 'Ore and coke go in at the top in turns and sink for five to eight hours. Hot air burns the coke at the nozzles, the gas takes the oxygen out of the ore, and iron collects at the bottom.' },
  { id: 'wagon', name: 'Torpedo wagon', cam: [226, 0, 8], w: 205, pw: 118, hold: 4.4, T: (u) => mix(1500, 1350, u), read: (u) => (u < 0.12 ? 'filled with iron at about 1,500 °C' : u < 0.8 ? 'liquid iron on its way' : 'iron, still at about 1,350 °C'),
    text: 'A steel cigar lined with brick carries up to 300 tonnes of liquid iron to the steel shop. On the way it cools by a hundred degrees or more.' },
  { id: 'converter', name: 'Converter', cam: [176, 58, 57], w: 214, pw: 108, hold: 7.4, T: (u) => mix(1300, 1690, soft(u, 0.42, 0.72)), read: (u) => (u < 0.1 ? 'it tilts to be filled' : u < 0.3 ? 'iron goes in at about 1,300 °C' : u < 0.42 ? 'the oxygen lance comes down' : u < 0.52 ? 'silicon burns first' : u < 0.74 ? 'now the carbon burns' : u < 0.84 ? 'it tips to the other side' : u < 0.96 ? 'steel at nearly 1,700 °C' : 'empty again'),
    text: 'A lance blows pure oxygen onto the iron for 15 to 20 minutes. Silicon burns first, then carbon, and that fire alone brings the heat. The steel leaves through a hole in the side, and the slag stays behind.' },
  { id: 'ladle', name: 'Ladle', cam: [124, 58, 32], w: 150, pw: 96, hold: 4, T: () => 1620, read: (u) => (u < 0.25 ? 'the ladle rolls under the electrodes' : u < 0.85 ? 'arcs keep it hot, argon stirs' : 'alloyed and ready to cast'),
    text: 'The steel is finished in the ladle, drawn cut open. Three electrodes keep it hot, alloys go in, and argon bubbles up through a plug in the floor to stir it.' },
  { id: 'caster', name: 'Continuous caster', cam: [44, 58, 40], w: 212, pw: 120, hold: 5.4, T: (u) => (u < 0.4 ? 1540 : 1000), read: (u) => (u < 0.4 ? 'poured at 1,540 °C' : u < 0.62 ? 'a solid skin, a liquid core' : 'the torch cuts a slab, 230 mm thick'),
    text: 'Steel runs through a buffer into a copper mould that has no bottom. A skin freezes, rollers bend the strand round to the horizontal at about a metre a minute, and a torch cuts it into slabs.' },
  { id: 'mill', name: 'Hot strip mill', cam: [-86, 58, 12], w: 200, pw: 118, hold: 5.6, T: (u) => (u < 0.22 ? 1250 : mix(1100, 900, soft(u, 0.22, 0.7))), read: (u) => { if (u < 0.22) return 'the slab, heated again to 1,250 °C'; if (u < 0.34) return 'roughed down to a 35 mm bar'; const i = Math.min(STANDS, 1 + Math.floor(span(u, 0.34, 0.74) * STANDS)); return `behind stand ${i}: ${THICK[i].toFixed(THICK[i] < 10 ? 1 : 0)} mm at ${SPEED[i].toFixed(1)} m/s`; },
    text: 'Each stand squeezes the strip thinner, and what gets thinner must run faster: thickness times speed is the same at every stand. Five finishing stands are drawn, real mills have six or seven.' },
  { id: 'coiler', name: 'Coiler', cam: [-230, 58, 8], w: 190, pw: 112, hold: 4.2, T: (u) => mix(880, 600, soft(u, 0.1, 0.45)), read: (u) => (u < 0.4 ? 'water cools the strip in seconds' : u < 0.86 ? 'wound up at about 600 °C' : 'coils of 20 to 35 tonnes'),
    text: 'Curtains of water cool the strip within seconds, and how fast it cools sets its strength. Then it is wound into a coil, which goes on cooling in the store.' },
];
export const HOME = { cam: [5, -5, -3], w: 602, pw: 602 };

// timetable of the whole run in seconds
export const LEAD = 1.4, GLIDE = 1.2, TAIL = 2;
export const TABLE = (() => { let t = LEAD; return STATIONS.map((s, i) => { const from = t, at = t + GLIDE, to = at + s.hold; t = to; return { i, from, at, to }; }); })();
export const TOTAL = TABLE[TABLE.length - 1].to + GLIDE + TAIL;

// where the run is at time t: active station, its own progress u, and the camera between two views (a → b, share v)
export function runAt(t) {
  if (t < LEAD) return { at: -1, u: 1, a: -1, b: -1, v: 0 };
  for (const q of TABLE) if (t < q.to) return { at: q.i, u: clamp((t - q.at + 0.35) / (q.to - q.at + 0.1)), a: q.i - 1, b: q.i, v: clamp((t - q.from) / GLIDE) };
  const e = TABLE[TABLE.length - 1].to;
  return { at: -1, u: 1, a: STATIONS.length - 1, b: -1, v: clamp((t - e) / (GLIDE * 1.3)) };
}
// progress of every machine: finished behind the charge, waiting ahead of it, all finished in the overview
export const progress = (at, u) => STATIONS.map((_, i) => (at < 0 ? 1 : i < at ? 1 : i === at ? u : 0));
