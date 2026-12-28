# Single machines: blast furnace and coke oven (27 Dec 2026)

## Object and idea

**Blast furnace.** A furnace of 5,000 cubic metres on its own plate, a wedge taken out towards the reader. The three sliders change the machine itself, and a tray beside it shows what one tonne of iron takes, at the scale of the furnace.
**Coke oven.** Twelve ovens of the Schwelgern size. The last one is cut along its middle, the front of the others is taken off, so the narrow slots between heated walls show. One button runs a round: doors, push, wagon, quench, wharf, new coal, baking. The same button stops it.

## Adding the next machine

1. Write `machines/<name>.mjs`: TITLE, LABEL, HINT, KEYS, CAPTION, USES, VIEW, DEFS, CSS and `build(b)`, all in metres.
2. Write `machines/<name>.live.js`: CONTROLS, format, PARTS, init, step, read, draw; `act` for buttons, `pan` for a phone view that travels.
3. USES lists functions of `assets/js/steel-phys-core.js`; they are copied in unchanged and arrive as `phys` in init.
4. VIEW.points are the points that must be inside; VIEW.phone is [left, top, right, bottom] in screen metres from the machine's zero.
5. In build: b.base first, then b.box, bar, cyl, rod, turned, pipe, sector, plateX, mesh, man, railing. `n: 'key'` ties a part to its words in PARTS.
6. What changes shape goes into a slot: b.slot(key) inside a drawing, or b.live(key, ...) as its own item; draw fills it with m.html or m.attr.
7. What travels as a whole goes into b.moving(key, ref, way, fn) and is carried by m.move(key, [dx, dy, dz]).
8. Flat cut faces: a group with the matrix of g.lay, paths in metres with single quotes (d='...'), which pack.mjs leaves alone. Hot colours only from heat().
9. `node build.mjs <name>`, then `./shots.sh <name> desk` and `phone`; moments with `sheet.mjs`, any other picture with `shoot.sh`.
10. Checks: `../../walk/capped.sh node $PWD/build.mjs <name> --audit`; for loose line ends build with `--plain` and run `OUT=shots/.plain ./shots.sh <name> lines`.

## Numbers and where they come from (files in `bin/steel_article/`)

Blast furnace
- Ore, coke, slag, CO2, `ok`: `furnace()` from `assets/js/steel-phys-core.js`, unchanged. Sentences and caption from `furnace:` in `assets/js/steel-figs.js`.
- 5,000 m3, hearth 15 m, gas out at 100 to 150 °C, five to eight hours: `notes/100_plant_iron.md:105-107`. Cooling plates 40 to 50 cm: `:103`. Rotating chute: `:101`. Drops, iron taking up carbon: `:109`.
- Cast of one to four hours, clay gun, skimmer: `notes/100_plant_iron.md`, section F. Liquid iron 7.2 and slag 2.3 t/m3, which sets the slag height: same section. Torpedo wagon up to 300 t: same section.
- Over 2,000 °C, 200 metres a second, cave: `prose/30_furnaces.md:15`. Slag for cement: `:21`. Relining after 15 to 25 years: `notes/20_ore_coal_ironmaking.md:145`.
- The gas is used in the works: `prose/25_works.md:42`. Two numbers without a source in the notes (carbon in the iron, carbon monoxide in the gas) were taken out of the words.

Coke oven
- 20.8 x 8.43 x 0.59 m, 93 m3, 79 t, about 25 h, about 55 t, 133 pushes a day (one about every 11 minutes), 140 ovens: `notes/data/coke_battery.csv`, `notes/100_plant_iron.md` (Schwelgern design).
- Heating flues 1,245 °C (Dangjin) and 1,300 °C (Schwelgern): `notes/100_plant_iron.md:59` and the line above it. Push in under a minute, guide, coke starts to burn: BREF 5.1.2.4, same file.
- About 100 m3 of water (98), tower 70 m, 1,100 to 80 °C, part of the water evaporates: same file, BREF table 5.20 and 5.1.2.5.
- Corrections of `notes/170_check_drawing.md` kept: "tens of tonnes" for the glowing coke, gas only called coke-oven gas, "over 1,000 °C".
- Textbook statement without a source line in the notes: burnt gas heats the brick chambers, the bricks heat the air.

## Drawing assumptions

- Furnace: bulk densities 1,800 (ore), 500 (coke), 600 (coal) kg/m3 for layers and heaps; layers fewer and thicker than in reality; temperature field drawn by hand after the known zones, not calculated; one coal grain for every 12 kg. The slag height follows the ratio of volumes, but a real hearth level rises and falls with every cast. "Too little coke" is shown by wavy layers, fading gas and a thin iron stream; that picture is ours, the threshold is the model's.
- Coke oven: distance between ovens (1.6 m), roof, brick chambers, machines, wagon and wharf are sized by eye. The tower is far too small, only its foot is drawn. The middle of the coal warms last, the curve is drawn, not calculated. Coke pieces in the wagon are larger than real ones.

## Checks, printed results

Build: `furnace: 122 items · 189 solids · 1462 shapes · fragment 387 KB`, `coke: 62 items · 176 solids · 828 shapes · fragment 152 KB`.

Audit coke: `audit failed: 1 problem`: `loose coke.water` (falling water stands on nothing).

Audit furnace: `audit failed: 13 problems`. Clearance, loose ends, folds, support, sunk pairs: 0. Left:
- 4 pipe ends not on a mount: 2 are the cut ends of the ring main (meant), 2 are the uptakes on the sloping dome (no collar drawn).
- 2 depth cycles: the cut nozzles go through the cut wall, about 200 px² each; looks right in the close-up.
- 7 crowding pairs, 0.7 to 8 px, at the cut ring main, the ball on top and the hot blast main in front of a trestle tie.

Two declarations keep the audit quiet and should be known: parts of one group count as one welded assembly (same owner), and `touch: 'pipe'` marks a pipe resting on a part (main on its stand, ring main on its hangers, nozzles and collar).

Line check (built with --plain, tolerance 1 px): furnace `3 of 4188 ends float`, 1.1 to 1.2 px, faint seams of the hoppers. Coke `1 of 344`, 1.3 px, the rack line at the ram's head. Loose marks on heaps and lumps carry `data-free` and are not counted.

Browser (Chromium 1228, headless): console clean at 1280 and 390 px, no sideways overflow at 390. Furnace frames median 16.7 ms, p95 33.4 ms; one step and draw 1.5 ms (furnace), 0.5 ms (coke). Button: start, stop holds the time, go on continues. Reduced motion: furnace stands still, the coke button steps from moment to moment. Arrow keys, hover and a simulated tap name the parts; every name has words. Three figures on one page (coke, furnace, coke): 75 ids, 0 double, 0 globals, only the pressed one moves.

## Missing

- Not tried in Safari or WebKit, nor on a real phone; scrolling with a finger is only set by `touch-action: pan-y`, not tried.
- `fragment.html` carries its own copy of the shared script and styles, so every further figure on a page repeats about 20 to 25 KB.
- The caption is only in `index.html`; the article has to set title and caption (TITLE and CAPTION in each machine file).
