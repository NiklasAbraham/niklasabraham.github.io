# roaster: shop drum roaster, cut open (anatomy figure)

One medium roast on a ~15 kg shop drum roaster (Probat / Giesen style). The housing and the drum are cut by a
vertical plane through the drum axis (the faceplate is cut a little further out, so the drum interior is not
hidden behind it). The figure shows the gas burner rail under the drum, the drum's inside (perforated rear
plate, welded courses, four mixing paddles turning, the bean bed lifted up the back wall, a curtain of beans
falling off the paddles), the bean-mass probe in the bed (in the cut plane) and its head on the faceplate, the
hopper with its slide gate, the exhaust outlet and duct to a chaff cyclone with its chaff bin, the exhaust-air
probe on the riser, the faceplate with sight glass, trier, drop door and a control panel whose display shows BT,
the chute and the round cooling tray (fan casing, perforated floor, spindle, three stirring arms).

Light only (BRIEF.md): output `assets/coffee-article/anatomy/roaster-light.html`.

## Interaction

A roast curve under the drawing is the slider (drag or hover along it; arrow keys ±10 s, Shift ±60 s,
Home/End). It runs from −0:30 (batch in the hopper, drum at 200 °C) through charge, turning point, yellowing,
first crack, development and the drop at 10:45 to 14:45 (4 min in the cooling tray). An idle tour plays the
roast (slower at charge, first crack and the drop) and resumes 9 s after the last input; it pauses offscreen and
holds still under reduced motion (frozen at first crack + 20 s).

Driven by the model: bean colour (green bean → yellow → roast-brown ramp), bed volume (bean size and bed height
grow with volume), burner flame height (gas setting), the hopper emptying and the slide gate opening at charge,
small pops on the bed during first crack, the drop door opening and the beans pouring down the chute into the
tray, the tray arms turning while the beans cool, steam off the tray, CO2/smoke out of the cyclone stack.
Readout: time, BT, phase, moisture, mass loss (and development time after first crack).

## Files

| File | What it is |
|---|---|
| `model.mjs` | The truth: times, temperatures, BT and exhaust-air curves, gas, colour, moisture, mass loss, volume, phases, readout. Pure; inlined into the page. |
| `build.mjs` | Geometry (anatomy kit: `iso-kit`, `lathe`, `tube`, `audit`), labels, roast-curve strip, page. |
| `live.js` | Paddles, bed, curtain, pops, chute, tray, flames, display, scrubbing, tour, height `postMessage` (`cfFig: "roaster"`). `window.rsSet(t)` holds a roast time for headless checks. |
| `style.css` | Page and SVG styles. |
| `shots/` | Headless checks. |

Build: `node build.mjs` (`--audit`: must end `audit passed`). Line ends:
`node ~/.claude/skills/anatomy/scripts/lines.mjs ../../../../assets/coffee-article/anatomy/roaster-light.html`.

## Numbers (all typical, not one machine's log)

| Quantity | Value | Source |
|---|---|---|
| Charge temperature | 200 °C | SCA roasting material (typical 180–220) |
| Turning point | ~95 °C at 1:30 | Rao 2014 (TP ~1–2 min) |
| Yellowing / end of drying | ~153 °C at 4:30 | SCA (150–160 °C, 4–5 min) |
| First crack | ~196 °C at 8:45 | Schenker & Rothgerber 2017; SCA |
| Drop (medium) | 209 °C at 10:45, development 2:00 (18.6 %) | Schenker & Rothgerber 2017 (205–212); Rao 2014 (15–25 %) |
| Second crack | ~224 °C, darker roasts only (marked on the curve, not reached) | Schenker & Rothgerber 2017 |
| Rate of rise | falls from ~22 to ~6 °C/min (monotone Hermite through the knots) | Rao 2014 |
| Exhaust air | dips after charge, ~20–30 °C above BT, ~235 °C at drop | typical shop-roaster logs |
| Moisture | 11 % → 2.0 % at drop | Schenker & Rothgerber 2017 |
| Mass loss | ~13.8 % at drop (water + ~4.5 % dry matter) | Illy & Viani 2005; Schenker & Rothgerber 2017 (12–16 % medium) |
| Volume | +65 % at drop | Illy & Viani 2005; Schenker & Rothgerber 2017 (+50–80 %) |
| Cooling | exponential, τ 75 s: ~80 °C after 1:30, ~32 °C after 4 min | SCA (cool within ~4 min) |
| Drum speed | ~50 rpm real; drawn at ~12 rpm | manufacturer class data |

Schematic choices (not data): beans drawn ~2× size, drum and tray-arm speeds slowed, gas steps
(100 / 80 / 60 / 45 %) are one plausible profile, mass loss is computed from moisture and dry-matter loss so the
two stay consistent.

## Checks (11 Dec 2026)

- `node build.mjs --audit`: `audit passed` (4 tubes, 70 solids, 72 items).
- `lines.mjs`: `line ends: 0`.
- Console clean at 720 and 390 px, reduced motion; no horizontal scroll. Body height ≈ 1140 px at 720.
