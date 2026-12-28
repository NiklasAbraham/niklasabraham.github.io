# Finishing train of a hot strip mill (`mill`, 28 Dec 2026)

## Object and idea

Seven four-high stands on one plate, 6 m apart, from the water jets in front to the coiler behind. The front frames of the first three stands are cut off low, so rolls and strip lie open.
Two sliders (final thickness 1.2 to 12 mm, speed at the end 4 to 20 m/s) change the gaps of the rolls, the thickness of the strip, the speeds and the boards.
The picture runs in real time. One bar is 71.4 m long (10 m x 250 mm / 35 mm), so with 2 mm and 12 m/s it takes 104 s; then its end runs out, the full coil goes to the front on a car, and the next strip is threaded in.
On a phone the view travels along the train and back (40 s), and a small table under the sentence shows thickness and speed behind all seven stands at once.

## Numbers and where they come from (files in `bin/steel_article/`)

- Thickness, speeds, share taken off, length, time: `strip()` from `assets/js/steel-phys-core.js`, unchanged, with its defaults (35 mm bar, slab 250 mm x 10 m, seven stands). Sentence after `strip:` in `assets/js/steel-figs.js`.
- Place of the marks and how much bar is between the stands: volume balance from the same thicknesses (`store`, `place` in `mill.live.js`).
- Coil: cross-section 2.5 m2 (250 mm x 10 m), so the full coil is 1.94 m across for every thickness. True to scale. `notes/170_check_drawing.md:51` (two metres).
- Colours, not a model: 1,050 °C at the entry (`notes/30_steelmaking_rolling.md:129`); 1,034, 994, 970, 956, 946, 933, 917 °C behind the stands (`notes/data/mill_pass_schedule.csv`, trial with HP295 steel, estimate of the mill computer); 610 °C behind the water (`notes/110_plant_steel.md:257`). The coils in store (about 480, 330, 60 °C) are only shown as colour.
- 150 bar: `notes/110_plant_steel.md:230`, prose `40_shaping.md:26`. Cooling water on the rolls: same line of the notes.
- 10 to 20 meganewtons, one to two thousand tonnes: correction in `notes/170_check_drawing.md:11`.
- 118 metres, ten seconds: `notes/110_plant_steel.md:250`, prose `25_works.md:25`. Water curtains within seconds to a chosen temperature: prose `40_shaping.md:44`.
- 8 megawatts for each motor: `notes/110_plant_steel.md:232` (six motors on the finisher of CST, Brazil). Coils of 20 to 35 tonnes: `notes/170_check_drawing.md:50`.
- Rolls changed while the strip is running: `notes/110_plant_steel.md:262`. Backup rolls support the two that touch the strip: `notes/90_industrial_age.md:95`.
- X-ray gauge, control pulpit, pinch rolls: texts of station 10 and 11 in `works/st_mill.js`.

Words without a source line in the notes, textbook knowledge: looper keeps the strip tight; hydraulic cylinder sets the gap; bearing blocks slide in the frame; spindles and gearbox drive the two work rolls; one motor for every stand (fits CST's six motors); switch cabinets feed the motors; finished coils cool down on their own; the stands sink into a pit (caption).

## Drawing assumptions

- The strip is 15 times too thick (`THICKER`), everywhere the same, so the proportion from stand to stand is right. The old drawing used forty times at the thin end and less at the thick one.
- Sized by eye: distance of the stands (6 m), rolls (0.76 and 1.44 m thick, 2.2 m long), strip 1.8 m wide (inside the 725 to 2,150 mm of `notes/30_steelmaking_rolling.md:132`), frames, motors, gearboxes, coiler. Way to the coiler about 13 m instead of 118.
- Strip speed at the rolls is taken as roll speed, no slip. The bar comes 6.5 s after the one before. The marks are 45 cm apart on the bar.
- The lower rolls move with the gap as well, so the middle of the strip stays at one height.
- "Real time" holds from 20 pictures a second on; below that the shared clock (`loop` in `house.mjs`) cuts time off and the strip runs slower than true.

## Checks, printed results

- Build: `mill: 235 items · 540 solids · 2224 shapes, 507 repeated ones shared · stage 820 x 534 · 15.4 px per metre · fragment 318 KB`.
- Audit: `audit failed: 5 problems`. Four `loose`: `mill.jets` and three `mill.falls`, falling water stands on nothing. One crowding: the branch of the last stand's cooling pipe touches the bend of the main it comes from (0.14 px), a real joint. Clearance, terminals, loose ends, folds, sunk pairs, depth order: 0.
- The audit did not see one wrong order (a thin spray bar was painted behind the rolls); found in the close-up and corrected by putting the bar into the group of the rolls. Close-ups are needed besides the audit.
- Declarations that keep the audit quiet: all parts of one stand have one owner; `touch` for the strip on work rolls, loopers, rollers and pinch rolls, and for the two mains on their brackets.
- Lines (`--plain`, tolerance 1 px): `line ends: 0 of 576 ends on 219 lines float`.
- `shots/mill_test.py webkit` and `chromium`, 1280 and 390 px: errors 0, no sideways overflow, 60 states per width (five slider settings, twelve phases of a strip each) without NaN, 24 arrow presses name 24 parts, Escape, hover and tap work, reduced motion stands still and the slider still answers, three figures on one page (mill, coke, mill): 160 ids, 0 twice, each keeps its own state.
- Speed (`shots/mill_perf.py`, headless, capped, no graphics card, 2 device pixels): Chromium 30 pictures a second at 1280 and 60 at 390 (furnace 32 and 22). WebKit 1.6 and 2.4 (furnace 1.6 and 2.0). Headless WebKit paints everything in software, so this says little about Safari, but it is a reason to try all machines on a real Mac and iPhone.

## Proposals for the shared files

- The blurred halo (`.iso-halo`, `filter: blur`) is computed again with every picture when something moves near it. Here it is replaced by ten plain outlines (`grow` in `mill.mjs`); in Chromium removing the filter gave 25 instead of 17 pictures a second. `bench.base()` could do the same for all.
- `bench.group()` and `bench.moving()` drop the name `n` of parts inside them. `tag('work')` in `mill.mjs` puts it back.
- `pan` runs by itself; a finger cannot move the view along the train.

## Missing

- Not tried in Safari itself or on a phone.
- With reduced motion a phone shows only the first stands; the table gives the numbers of all seven.
- In stands four to seven the strip shows only in the gaps between the frames, as it would in reality.
