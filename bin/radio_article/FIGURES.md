# Figures as wide as the screen in the radio and phone texts

Rule: `bin/LONG_READS.md`, section 5. Built 1 January 2027 after Niklas: "the spectrum in the phone thing should be the main angle and needs a better visualization, please make it full width in the screen".
Switch: `full="1"` in the figure line; styles between `/*FULL*/` and `/*END FULL*/` in `_sass/_lr.scss`; `lr.js` moves the contents rail aside while such a figure is in view.

| Figure | The question | What the reader moves, what changes | Source, and what is assumed | Verdict |
|---|---|---|---|---|
| `wall.js` (`default`, `phone`) | Who lives where in the spectrum, and which slices does my phone use? | A thing (phone, car, home, airliner, space): its uses light up, a line says what each slice does. A block opens its card | `20_bands.py`: German frequency plan, August 2026; reach and rates are typical values; the wave on top is a picture, said in the caption | chart, explorer |
| `skyline.js` | Why does a phone need eight bands? | Place, walls and distance: blocks shrink, pale ones no longer arrive, megahertz left per company | Blocks: Bundesnetzagentur, 29 January 2026. Reach: 3GPP TR 38.901 without free view, `36_reach.mjs` prints the table; same power per megahertz in every band is an assumption | fits: the trade between reach and room is the heart of the subject |
| `tenants.js` | Who had to leave, so that phones got their bands? | Nothing but the pointer (details) | Wikipedia (de), Bundesnetzagentur, heise; years in the list `BARS` | flat chart |
