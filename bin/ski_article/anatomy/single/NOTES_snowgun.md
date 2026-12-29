# snowgun: fan snow gun, cut open, and its droplets (29 Dec 2026)

Files: `machines/snowgun.mjs`, `machines/snowgun.live.js`, `machines/snowgun.layers.json`, tests `shots/snowgun_test.cjs` (Chromium: names, sliders, errors, reduced motion) and `shots/snowgun_webkit.py`.

**Physics in the page.** build.mjs copies the functions of ski-phys-core.js by `toString`, without what stands beside them. USES therefore also lists `G0` and `esat`, and `bind()` in snowgun.live.js puts all of them and `clamp` back into one scope with `new Function`. A page with a Content-Security-Policy without `unsafe-eval` would block that; the site has none.

## Numbers and where they come from (`bin/ski_article/`)

- Wet-bulb temperature, freezing time, share frozen: `wetBulb`, `droplet`, `frozen` in `assets/js/ski-phys-core.js`, unchanged, at 850 hPa, water 2 °C, freezing starts at −2 °C (defaults of the core).
- Fall of 10 m: single-drop model of the SLF handbook 2019, Fig. 1.35, in `notes/40_snow.md` ("Heat budget and the race against fall time"). Time in the air = 10 m / fall speed.
- Check against the same table (its reading / ours, s). Fall: 200 µm 14.7 / 13.6, 300 µm 8.7 / 8.2, 600 µm 4.6 / 4.0. Freezing at −4 °C: 300 µm 6.3 / 6.8, 400 µm 11.9 / 10.0; at −9 °C: 400 µm 4.6 / 4.7, 600 µm 7.8 / 8.1; at −16 °C: 500 µm 3.7 / 3.8.
- Throw of 20 to 45 m, lance about 10 m up, seeds from the nucleators, water left in the beads: same file, section B.
- Lances at Davos, 3 to 18 m³ an hour (measured, wet bulb −3.1 to −11.3 °C): `notes/data/snowgun_output.csv`. All twelve rows are lances, none is a fan gun, so there is no cell with snow per hour.
- 24 water nozzles, 8 nucleators, about 1.8 x 1.5 x 2.0 m, one motor for fan and compressor, heating: TechnoAlpin TR10, from search results for its brochures (technoalpin.com itself refused the page). Not in the notes; check before quoting in the text.

## Assumed

- The gun starts at a wet-bulb temperature of −2 °C (search result for a TechnoAlpin article, not in the notes; the sentence says "in this model"). States: below 50 % frozen "slush", 50 to 85 % "wet snow", above "good"; more than 17 s in the air (under about 170 µm) "too fine". These borders are ours.
- Jet and pile are pressed together, the pile grows in seconds, the fan turns slowly. Balls on the stands grow with the square root of the droplet size. The ice shell is even, which real droplets are not. The compressor stands apart, as in many guns; inside of the tube, mount and carriage are drawn from general knowledge, not from a plan.

## Checks, printed results
```
snowgun: 93 items · 126 solids · 1180 shapes, 111 repeated ones shared · stage 820 x 654 · 106.2 px per metre · fragment 348 KB · 1.2 s · 6 pictures
chromium 1280  errors: none js per picture 2.6 ms overflow 0 
2.0 °C | never | 8.2 s | 0 % > Too warm. The gun stays off, because water stays water in this air. Drier air would help: droplets cool as they evaporate.
−17.2 °C | 0.3 s | 39 s | 100 % > Too fine. The droplets freeze at once, but they fall so slowly that wind carries them off the piste. About 6 % of the water evaporates.
−15.0 °C | 7.4 s | 3.0 s | 38 % > Slush. Most of the water is still liquid when it lands. Below about 570 µm they would freeze in time.
−7.5 °C | 5.4 s | 6.0 s | 100 % > Good snow. The droplets are frozen through before they land. 
−5.2 °C | 2.7 s | 14 s | 100 % > Good snow. The air is not even below zero, but it is dry, and droplets cool as they evaporate. There is time to spare, so the drops could be larger.
−7.4 °C | 3.7 s | 8.2 s | 100 % > Good snow. The droplets are frozen through before they land. 
chromium 390  errors: none js per picture 2.3 ms overflow 0 
chromium 1280 reduced motion errors: none js per picture 2.7 ms overflow 0 
webkit 1280 errors none pictures per second 42
webkit 390 errors none pictures per second 46
snowgun: 93 items · 126 solids · 1180 shapes, 111 repeated ones shared · stage 820 x 654 · 106.2 px per metre · fragment 348 KB · 1.3 s · 6 pictures
clearance: 0 problems
clearance apart: 0 problems
terminals: 8 ends not on a mount
loose ends: 0
screen folds: 0
support: 0 unsupported solids · 0 hanging tubes · 0 sunk pairs
depth order: 3 problems
through in mid-flight: 0 pairs
self-overlap: 0 chunks whose outline crosses itself on screen
wobble: 0 smoothed profiles whose slope turns between its ends
saddles off their host apart: 0
stand-in shapes: 0 items whose recorded shape covers too little of what it draws
crowding: 2 pairs where a bend or end touches another line on screen
items with no shape: 5  snowgun.waterflow#54, snowgun.ampflow#60, snowgun.cups#66, snowgun.lspray#73, snowgun.jet#90
audit · 7 tubes · 126 solids · 93 items · 1 depth states · 249 overlaps · 246 order rules · 11.8 s
audit failed: 18 problems

```
Of the audit's list: pipe ends that sit inside their mount, a few pixels where the feed pipes meet the nozzle ring, and two crossings with a person's legs that stand far behind.
