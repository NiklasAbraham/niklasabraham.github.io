# espresso — an E61 machine with its side panel off (anatomy figure)

How a shot is pulled. A small single-boiler machine on a plinth, right side panel removed: the water tank
(translucent, water inside) at the back, a vibratory pump on two rubber mounts with its tee block, the over-pressure
valve (OPV) and the return line to the tank, the feed line up into a horizontal boiler on two legs, the heating
element's flange and terminals on the boiler's end cap, wired to the controller on the floor, the safety valve on top,
the two thermosiphon pipes to the group, and the capillary to the brew-pressure gauge. On the front: an E61 group
(bayonet collar, body, flange, neck, mushroom cap, lever), the portafilter with lugs, spouts and handle, a double-walled
shot glass on the drip tray's grate, the gauge, steam knob and power lamp; a cup rail with two spare glasses on top.
Below the art: six readout cells, the group cut open in 2D (shower screen, gasket, headspace, puck, basket floor with
holes, spouts) and a trace of pressure, flow and mass.

Light only. Output: `assets/coffee-article/anatomy/espresso-light.html` (embedded with
`{% include cf-anat.html name="espresso" %}`, posts `{ cfFig: "espresso", h }`).

## Files

| File | What it is |
|---|---|
| `model.mjs` | The truth: every constant with its source, `pull()` simulates one shot in 0.05 s steps (pressure profile, Darcy flow, wetting, two-pool dissolution). `node model.mjs` prints the trace. |
| `build.mjs` | Geometry (anatomy kit: `iso-kit`, `lathe`, `tube`, `audit`), the section and trace SVGs, labels, page. Runs `pull()` once and ships the trace to the page. |
| `style.css` | Page and SVG styles (site palette, glass, water, coffee). |
| `live.js` | Plays the trace: gauge needle, lever, pump hum, water moving in the lines (OPV return only near 9 bar), streams from the spouts, the glass filling (coffee body, crema band, crema top), the section (headspace fills, wetting front runs down the puck, particles at a speed ∝ flow, drops from the basket holes), the trace, readout, idle tour, offscreen pause, reduced motion (final state), `?t=12` freezes the shot at 12 s for checks. |
| `shots/` | Headless checks (gitignored). |

Build: `node build.mjs` (`--audit` for the geometry audit). Line ends:
`node ~/.claude/skills/anatomy/scripts/lines.mjs ../../../../assets/coffee-article/anatomy/espresso-light.html`.

## The model (typical values, not one machine)

| Quantity | Value | Source |
|---|---|---|
| Dose, ratio, yield | 18 g in, 1:2, 36 g out | typical double; Cameron et al. 2020 use ~20 g as the barista norm |
| Water at the group | 93 °C | typical; Illy & Viani ch. 1.7 give about 90 ± 5 °C |
| Brew pressure | 9 bar at the group (OPV opens ~9.5 bar pump side) | Illy & Viani (about 9 bar) |
| Pre-infusion | ~2 bar for 4 s, then a 4 s ramp to 9 bar | typical passive E61 pre-infusion chamber |
| Viscosity, density of water at 93 °C | 0.305 mPa·s, 963 kg/m³ | NIST Webbook |
| Basket, puck | 58 mm (E61 standard), puck 11 mm tall | typical |
| Wetting before the first drop | 6 g headspace + 16 g soaked into the puck, pumped in at 3.4 g/s | typical (spent pucks hold ~1 g water per g coffee) |
| Flow | Darcy: Q = k·A·ΔP / (μ·L), k falling 15 % over 20 s of flow | the brief's assumption; k0 = 2.84e-15 m² is fitted |
| Solubles | 28 % of the dose; 60 % fast (0.3 /s), 40 % slow (0.02 /s), mixing into 10 g of bed liquid | typical 25–30 % soluble; rates fitted |
| Extraction band | 18–22 % | SCA brewing control chart (written for filter, used for espresso) |

Result of `pull()`: first drops at 6.5 s, pump off at 27.0 s, 36.1 g in the glass after the drip-out, TDS 9.5 %,
extraction yield 19.1 % (= mass × TDS ÷ dose), peak flow 1.9 g/s. The first drops run at ~16 % TDS and the cup's TDS
falls as the shot thins.

Fitted, not measured: k0, the wetting volume and fill rate, the two dissolution rates and the bed liquid are tuned so
the shot lands on the typical numbers above (drops at 6–8 s, 36 g at ~27 s, TDS 9–10 %, EY 18–22 %). Honest caveat:
real pucks often show the opposite of the falling permeability late in the shot (flow rises as solids dissolve and the
extract gets thinner); the model follows the brief. Crema is drawn as ~25 % of the volume and its colour runs along the
site's roast ramp from dark to pale as the shot blondes: a picture, not a measurement. Water level in the tank does not
move (a shot takes ~60 g from ~2 L).

Sources: SCA, Brewing Control Chart; A. Illy & R. Viani (eds.), *Espresso Coffee: The Science of Quality*, 2nd ed.,
Elsevier 2005; W. T. Cameron et al., "Systematically improving espresso: insights from mathematical modeling and
experiment", *Matter* 2 (2020) 631–648; NIST Chemistry Webbook (water properties).

## Checks (11 Dec 2026)

- `node build.mjs --audit`: `audit passed` (9 tubes, 67 solids, 125 items). One pair excused: the portafilter
  neck is seated on (cut by) the portafilter body; its 6 px² seam sliver is listed as allowed.
- `lines.mjs`: `line ends: 0` at 760 px and 390 px.
- Console clean on desktop, phone, reduced motion; no horizontal scroll. Idle tour pulls a shot after 2.5 s, holds the
  result 6 s, empties the glass and pulls again; a click or Enter/Space restarts at once.
