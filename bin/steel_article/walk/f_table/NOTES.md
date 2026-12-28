# Version F: the works on a table

A heavy base plate carries nine machines, from the ore pile to the finished coil, back row left to right, front row right to left.
One charge of iron runs through all nine in 60 seconds; the camera goes with it, and each machine does its real work when the charge arrives.
Colour is heat and nothing else. Untouched, the whole table is shown.

## Files

| File | What |
|---|---|
| `index.html`, `fragment.html` | the page on its own; markup, style and script for the article |
| `build.mjs` | `node build.mjs [--audit] [--only=furnace,wagon]` |
| `model.mjs` | stations, words, temperatures, timetable |
| `machines/*.mjs` | one machine per file: geometry, names of its parts, its drive |
| `bench.mjs`, `geo.mjs` | the tools a machine is built with, at build time and in the page |
| `live.js`, `sf.css` | clock, camera, input |
| `check.mjs`, `test.sh`, `fps.sh`, `layers.sh`, `webkit*.mjs`, `sheet.sh` | the checks below |

Size: `index.html` 1,267,598 bytes raw, 232,612 gzip. `fragment.html` 1,266,309 raw, 232,051 gzip.

## One machine drawn alone

A file in `machines/` exports `machine(P, at, scale, opts)`. `P` is the kit's camera, `at` the place, `scale` the table units per metre. The machine is built in its own metres and knows nothing of the table. It returns its parts and `drive(m, s)`, where `s.u` runs from 0 to 1 through its work.

`node alone.mjs furnace 0.7` writes `shots/alone_furnace.html`. In code: `const { svg } = await alone('furnace', 0.7, { s: 3 })`. All nine were drawn this way: `shots/alone.png`. The wagon follows a line given in metres from the furnace spout, so it needs that line too (default in its file).

## Numbers shown, and where they stand

| Shown | Source (under `bin/steel_article/`) |
|---|---|
| 1.4 t ore, 0.6 t coal per t of steel | `notes/60_co2_hydrogen_cost.md:128` (1.370, 0.600) |
| coke over 1,000 °C, most of a day | `prose/20_inputs.md:24` (1,000 to 1,100 °C, 14 to 28 h) |
| solids sink five to eight hours | `prose/30_furnaces.md:11` |
| over 2,000 °C at the nozzles | `prose/30_furnaces.md:15` |
| iron about 1,500 °C at the furnace | `notes/170_check_drawing.md:13` (1,440 to 1,500) |
| up to 300 t in the wagon | `prose/25_works.md:20` |
| iron still about 1,350 °C, "a hundred degrees or more" | `notes/100_plant_iron.md:143`, `notes/170_check_drawing.md:13` |
| 1,300 to nearly 1,700 °C, silicon before carbon | `prose/30_furnaces.md:76`, `notes/30_steelmaking_rolling.md:26` |
| ladle above 1,600 °C | `notes/30_steelmaking_rolling.md:12` (1,600 to 1,700; that line is about the converter) |
| poured at 1,540 °C | `notes/110_plant_steel.md:85` |
| slab 230 mm, about a metre a minute | `notes/30_steelmaking_rolling.md:112` (0.6 to 1.2 m/min) |
| slab heated to 1,250 °C | `notes/110_plant_steel.md:227`, `prose/40_shaping.md:26` |
| 35 mm bar | `prose/40_shaping.md:36` |
| 2 mm at 10 m/s behind the last stand | the model; between 9.1 m/s (`notes/30_steelmaking_rolling.md:129`) and 11.5 m/s (`notes/110_plant_steel.md:250`). The article's own strip figure ends at 12 m/s |
| wound at about 600 °C | `notes/110_plant_steel.md:258` (560 to 610) |
| coils of 20 to 35 t | `notes/170_check_drawing.md:50` |

Values used only for colour and for the mark on the heat bar, never printed: quenched coke 120 °C, ladle 1,620 °C, cut slab 1,000 °C, strip in the mill 1,100 to 900 °C, strip before the water 880 °C.

## Checks, as printed

- **Geometry** (`node build.mjs --audit`): `audit failed: 19 problems`. **Not zero.** Zero in clearance, terminals, loose ends, folds, unsupported parts and stand-in shapes. Left over:
  - 10 sunk pairs, all meant: the bucket wheel digs in the pile (8), the iron falls into the wagon (2).
  - 7 depth order: wheel and pile, stream and wagon, furnace gallery against the shell (9 and 4 px²), upper caster rollers against the strand (17, 31, 36 px²).
  - 2 crowding: the end of the hot blast pipe beside a furnace post (0.03 px apart), two ladle cables (0.19 px overlap).
- **Line ends**: `line ends: 0 of 6048 ends on 318 lines float`.
- **Model** (`check.mjs`): `all rules hold`. Thickness times speed is the same at every stand, 35.0 mm at 0.57 m/s to 2.0 mm at 10.00 m/s; the run lasts 60.2 s; the charge never goes backwards; no em dash.
- **Input** (`test.sh`): click, hover, tap, arrows, Escape and space work. `off screen the clock moves by 0.00 s`. Reduced motion: `nothing moves in 1.5 s`, stations step by button. Console clean.
- **Two layers** (`layers.sh`): the split picture against the single one at 27 moments. At most 866 of 637,482 pixels differ, in the three places looked at only moving sparks, dashes and ticks at another phase.
- **Two figures on one page, WebKit**: independent, 0 ids, no errors.
- **Phone, 390 px**: page width 390, `touch-action: pan-y`. Real finger scrolling was not tried on a device.

## Frame rate

Headless, no graphics card, 1.3 of 8 shared cores. The runs scatter.

| | Chromium | WebKit (Safari's engine) |
|---|---|---|
| whole table | 44 to 59 fps | 60 fps, but the machines rest (see below) |
| flight | 27 to 50 fps | one to three frames of 0.3 to 2.5 s at the start, then 16 ms with a longer frame now and then |
| station 3 | 58 to 60 fps | about 90 ms a frame |
| station 5 | 58 to 60 fps | 5 to 8 fps |
| station 8 | 57 to 60 fps | 12 to 14 fps |

WebKit repaints a whole SVG for any change in it. Three things answer that: a flight moves one finished picture; the moving parts of the machine at work, and what stands in front of them, lie in a second small picture; and where the whole table takes more than 60 ms a frame, the machines rest there and only work at their station. **How it runs in Safari on a real Mac or iPhone is not measured.** It is the first thing to try.

## Simplified or missing

- The table as a whole is not to scale. Each machine has its own scale, with a ten-metre bar and people of 1.75 m. The machines stand far too close together. The caption says so.
- Slab and strip are drawn too thick, hours pass in seconds.
- Five finishing stands, real mills have six or seven. The text says so.
- Left out: front housings of the mill, front bearing of the converter, one furnace post, halls, cranes, most pipes, desulphurisation, the way of the slag, the vacuum plant, a second caster strand.
- The three electrodes stand in a row, in reality in a triangle. The liquid core of the strand ends too early.
- The caster steps aside at the coke ovens; converter, ladle and caster step aside at the blast furnace.
- While the camera zooms, lines are thinner than at rest, because the finished picture is scaled. They return to full weight on arrival.
- In one contact sheet the first picture came out in tiles. It did not come back in the later captures, three fresh starts among them. Taken for a slip of the capture, not proven.
