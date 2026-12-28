# The hydrogen route (`hydrogen`, 28 Dec 2026)

## Object and idea

Station 13 as one plate: electrolysis with its cells open, heater, shaft cut open, scrubber and compressor for the gas that goes round again, bucket elevator and bin for the ore, hot conveyor, and the arc furnace of the other figure.
Four buttons (Everything, Hydrogen, Water, Iron) let the reader follow one stream; the rest turns pale. Hydrogen is navy dashes, water and steam grey dots and rings, oxygen white bubbles. Only hot things have colour, from `heat()`.
In the shaft every pellet has a dark core of ore that shrinks on the way down, then pores. On a phone the view goes to the side where the chosen stream runs.

## Numbers and where they come from (files in `bin/steel_article/`)

- 1.504 t of pellets and 51 kg of hydrogen for one tonne of liquid steel, no scrap, hydrogen losses not counted: `notes/60_co2_hydrogen_cost.md:48`.
- 3.48 MWh, about two thirds for the electrolysis, without pelletising and without everything after the furnace: `:49`, `prose/80_coalfree.md:30`. The cell is therefore called "electricity, to liquid steel" and the caption names what is left out.
- Water split, about 460 kg: worked out here, 51 kg x 8.94 (18.015 / 2.016). Not in the notes. It is the water that is split, not the water a plant takes in; part of it comes back at the scrubber.
- Shaft at 800 °C, unused hydrogen goes round after the water is taken out: `notes/60_co2_hydrogen_cost.md:47`. Hot charging at 600 °C: `:113`.
- Pores, sponge iron: `prose/80_coalfree.md:16`. At least 67 % iron in the pellets: `:29`. Caption (schematic, squeezed together, hundreds of kilometres away, far larger): `:24`.
- Hydrogen enters in the lower part of the shaft, not at the bottom: `notes/170_check_drawing.md:14`. Other words: `works/extra.js:103` and `:120-122`.

## Statements without a source line

- The amount of water (own calculation, see above). Water tank, basin, bin and bucket elevator as machines, and that the oxygen simply leaves through a pipe.
- Temperatures along the shaft between 800 °C and the top, and the height at which a pellet has become iron, are drawn, not calculated.

## Drawing assumptions

- All sizes are chosen by eye, the ruler on the plate only gives the scale of the drawing. Pellets, cells and bubbles are much too large, the electrolysis is much too small. The label on the plate says SCHEMATIC.
- The arc furnace is a still of `arc` at 17.9 s (everything liquid) with moving arcs, foam and falling iron.
- The speeds of dashes, pellets and buckets are chosen so that the eye can follow them.

## Checks, printed results

- Build: `hydrogen: 100 items · 94 solids · 1010 shapes, 77 repeated ones shared · stage 820 x 780 · 23.7 px per metre · fragment 304 KB`.
- Audit: `audit failed: 22 problems`. Clearance, loose, hanging, sunk, wobble, stand-in: 0. What stays:
  - 7 `terminals`: the oxygen pipe is open on purpose; the ring main ends at the cut; the other five are within 0.6 px of what they join.
  - 2 `screen folds` and 2 `self-overlap`: the two tightest bends, of the fresh hydrogen and of the return pipe.
  - 4 `cycle`: fresh hydrogen with the end plate, shaft with two galleries, shaft with the top gas pipe. 6 to 99 px² each, look right in the close-up.
  - 7 `crowding`: supports and stubs that pass close to a pipe on screen, 0.25 to 6.3 px.
- Lines (`--plain`, tolerance 1 px): `line ends: 4 of 4414 ends on 127 lines float`. The four slats of the power supply end at the corner of the cabinet, where two tones meet without a line. They touch it. Marks on cut faces carry `data-free`; taking that off gave no further ends.
- `shots/arc_test.py webkit|chromium arc,hydrogen` at 1280 and 390: errors 0, no sideways overflow, no NaN, all four buttons, 21 names by arrow keys, Escape, hover, tap, the same height for all streams, reduced motion stands still and the buttons still work.
- Several figures on one page: see `NOTES_arc.md`.
- Speed, headless, capped, no graphics card: Chromium 17 to 34 ms a picture. WebKit about 200 ms at 1 device pixel, 670 to 1,300 ms at 2, like the mill. That is painting in software and does not say how Safari does.

## Missing

- Not tried in Safari itself or on a real phone.
- Where the slag goes, the compaction to briquettes, and losses of hydrogen are not shown.

## Proposals for the shared files

- `live.js`: a button group needs a pressed state. Here a `<span data-k="sw-...">` inside the button and `:has()` do the look, and an `aria-label` on that span says "shown now". `buttons: { key: { on: true } }` with `aria-pressed` would be right.
- A pipe with a stream in it (`stream()` in `hydrogen.mjs`, dashes that keep their phase across chunks) could go into `bench.mjs`.
- `softplate()` for the shadow, see `NOTES_arc.md`.
