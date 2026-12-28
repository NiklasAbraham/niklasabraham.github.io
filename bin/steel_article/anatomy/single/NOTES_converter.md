# Converter (28 Dec 2026)

## Idea

A converter cut open at the scale of its works: vessel in its trunnion ring with bearing and tilting drive, lance on its guide, hood, gas duct and cooler, scrap chute on a car, charging ladle at the crane, steel ladle on its car, slag pot. The two old charts are a chart recorder on the plate: temperature above, carbon, silicon and phosphorus below, grey bands for the target, the forecast as a dashed line. It replaces `blow:` in `assets/js/steel-figs.js` and station 7 of `works/`.

Round: Charge the converter (scrap, then liquid iron, the vessel stands up) → Start the oxygen → Stop the oxygen → a good heat taps itself after 2 s, any other waits for "Start the oxygen" or "Tap it" → slag into the pot → next heat. The minute slider sets any moment by hand and follows the clock. The blow runs at 1.3 minutes per second and slows to 0.5 when the carbon is nearly gone; at full speed the good window lasted 0.9 s.

`blow()` comes unchanged from `assets/js/steel-phys-core.js`. **With the starting value of 12 % scrap no heat is ever good, it is always too hot**; that is the lesson, and the sentence says so. 20 % scrap and 0.45 % silicon is good from minute 14.2 to 15.3.

## Numbers and where they come from

- 380 tonnes, oxygen over 99 %, gas mostly carbon monoxide, 30 to 40 minutes from tap to tap: `prose/30_furnaces.md:67-87`. "Faster than sound" and the other corrections: `notes/170_check_drawing.md`.
- Vessel 11 m high, 11 m across with ring, 270 m³, up to 400 t; lining 750 to 800 mm; at least 3,000 heats: `notes/110_plant_steel.md` section A.
- Steel ladle 4.9 x 5.6 m for 320 t: same file, section B (Port Talbot).
- Target carbon below about 0.12 %, 1,640 to 1,690 °C, verdict sentences: the old figure.

## Without a source line

"Takes the heat out of the gas" (cooler), "the lance rides up and down on it" (guide), and the sizes of hood, duct, cooler, drive, crane, charging floor, slag pot, charging ladle: by eye. Said in the caption: recorder far too large, lance shorter than real, front bearing and front of the hood left out.

## Checks

Build: `converter: 76 items · 148 solids · 833 shapes · fragment 241 KB`.
Audit: `audit failed: 13 problems`; clearance, pipe ends, loose ends, folds, crowding, stand-ins: 0. Left:
- 4 loose: lance and chute. They move, their shapes are recorded as swept boxes, so they stand on nothing.
- 6 sunk pairs: chute x charging ladle (never there at the same time), hood x its hangers (2; the hood is a cone recorded as a box), hood x lance (goes through the open hood), flame x vessel and hood (meant).
- 3 depth cycles: two pieces of the duct's bend; car x chute (one moves on the other); chute x charging ladle (as above). Looked at in the pictures of charging, blowing, tapping and slag: nothing wrong to be seen.
Line check (`--plain`, 1 px): `2 of 1808 ends float`, the ropes of the crane, which end on the top of its beam.
Browsers: Chromium and WebKit, 1280 and 390 px, `shots/converter_test.py`: no error, no overflow, 22 of 22 part names by key, hover, tap, reduced motion (stands still, every press shows the next moment), three figures on a page (no id twice, only the pressed one runs). Headless frame rates say little (Chromium 61, WebKit 1 to 7 on the capped CPU, the finished furnace and mill are just as slow there). Not tried on a real phone or in real Safari.

## Proposals for the shared files

- `live.js`: let `read()` return values for sliders (`set: { min: 8.3 }`). The converter now finds its own slider through `document`, because the page script only knows the way from slider to state.
- `geo.mjs`: `pot` and `skin` (tilting brick-lined vessel, cut) stand twice, in `converter.live.js` and `ladle.live.js`.
- `pan(state)` should get `dt`; a pan that moves a share per frame stands half way in a slow browser. Both files now use the clock.
- The soft shadow under the plate is a CSS `filter: blur` inside the SVG. WebKit draws it as a hard grey edge, on the ladle and the converter alike. An SVG filter or a few steps of opacity would fix it for all machines.
