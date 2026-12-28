# Electric arc furnace, one heat (`arc`, 28 Dec 2026)

## Object and idea

The furnace of station 12, cut along its middle, with ladle, transformer behind its wall, fume duct, cooling water and manipulator on one plate.
One button runs a heat of 31.5 s and stops it at any point: roof and electrodes swing aside, a basket drops its scrap, the roof closes, the rods come down, the arcs eat into the pile, the pile sinks into a pool, slag foams, the furnace tilts, the steel runs into the ladle, the ladle rolls out and is changed.
The first picture stands in the middle of a heat with flickering arcs. With reduced motion the button goes through ten still moments. On a phone the view follows the basket and the ladle.
Every piece of scrap has its own shape (beams, sheets, turnings, coils, angles, tubes, bales, wheels) and its own temperature through `heat()`.

## Numbers and where they come from (files in `bin/steel_article/`)

- Shell 6.80 m, two baskets for 130 t, tapping hole off centre in the floor, alternating current: `notes/110_plant_steel.md:280`. Electrodes 610 mm on a circle of 1,250 mm: `:281`. Injectors that double as burners, foaming slag: `:282`. Manipulator for samples and temperature: `:283`. Cooling water carries heat away: `:312`.
- 340 to 390 kWh per tonne: `prose/30_furnaces.md:99`, `notes/30_steelmaking_rolling.md:44`. "So far" is this range times the share of the power-on time that has passed.
- 50 to 60 minutes, a bit over 1,600 °C, thunder, far hotter than the steel, oxygen and burners after the collapse: `prose/30_furnaces.md:93`, `notes/30_steelmaking_rolling.md:46`. Scrap shields the walls: `:49`.
- Roof, basket, tilt: caption in `prose/30_furnaces.md:95`. Electrodes burn away: `:103`. Fine work in the ladle: `:133`.
- One rod for each phase, slag stays behind, transformer, filter: `works/extra.js`, checked in `notes/170_check_drawing.md`.

## Statements without a source line

- The feet are curved and the furnace rolls on them like a rocking chair; the cables hang loose because arms and furnace move; the hoses follow the furnace; the basket floor opens like two jaws (drawn in `works/`, not in the notes); the masts move the electrodes; the arms carry the current; a crane takes the ladle away and brings an empty one.
- A pool of liquid steel lies in the furnace before the scrap falls in. That is common practice, but no line in the notes says so. The sentence about it was taken out, the pool is still drawn. With a source, this would fit the moment when the roof opens: "A little steel has stayed in from the last heat."

## Drawing assumptions

- By eye: all heights, bowl, wall thickness, tubes, roof, arms, masts, transformer, duct, ladle (its filling fits its drawn size, not 130 t by calculation), block and cradle, tilt of 0.23 rad.
- The course of melting, the glow of the pieces, foam and the level of the bath are drawn by hand. Only the level in the leaning bowl is worked out, from the area that is left.
- One basket instead of two. The hall and the crane are missing, only ropes and hook show.

## Checks, printed results

- Build: `arc: 44 items · 76 solids · 1216 shapes, 63 repeated ones shared · stage 820 x 760 · 33.1 px per metre · fragment 385 KB`.
- Audit: `audit failed: 4 problems`. (1) `terminals`: the duct begins 0.44 px off its ring, the gap where the roof elbow leaves, meant so. (2) `cycle` between duct and ring, 0.73 px deep, looks right. (3) `self-overlap` at the bend of the duct, a wide pipe in a tight bend. (4) `stand-in`: `arc.furnace` covers 0 %. The whole moving furnace is one item whose slots are empty when the audit runs, so **the audit says nothing about the order inside the furnace**. That was checked by eye at twelve moments.
- Lines (`--plain`, tolerance 1 px): `line ends: 0 of 3184 ends on 97 lines float`. Marks on cut faces carry `data-free`; with that taken off it is 1 of 3384, a joint on the wall behind.
- `shots/arc_test.py webkit|chromium arc,hydrogen` at 1280 and 390: errors 0, no sideways overflow, no NaN over the whole heat, start, stop, go on and next heat work, 21 names by arrow keys, Escape, hover and tap work, the figure keeps its height, reduced motion stands still and steps.
- Five figures on one page (arc, hydrogen, mill, arc, hydrogen): all run, no id twice, starting the first arc furnace leaves the second alone.
- Speed, headless, capped, no graphics card: Chromium 18 to 34 ms a picture. WebKit 120 to 170 ms at 1 device pixel, 330 to 790 ms at 2. Mill, blast furnace and hydrogen are in the same range there, the converter is faster. The own work of the figure is about 10 ms, the rest is WebKit painting in software, so this does not say how Safari does.

## Missing

- Not tried in Safari itself or on a real phone.
- The second basket, the change of an electrode, the opening of the slag door.

## Proposals for the shared files

- `softplate()` in `arc.mjs` replaces the blurred shadow of the plate by ten outlines (steps from `mill.mjs`). WebKit drew the blurred one as a hard grey slab. It belongs into `b.base`.
- `live.js`: below 20 pictures a second the clock of `loop` runs slower than the real one, so a heat takes longer on a weak machine.
- The audit needs a way to look at a live item at chosen moments.
