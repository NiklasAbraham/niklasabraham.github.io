# Ladle furnace and vacuum plant (28 Dec 2026)

## Idea

Two machines on one plate, both with the same cut ladle on its car. Left the ladle furnace: three electrodes through the roof, arcs, alloys from bins over a chute, argon from bottles through a plug in the floor. Right the vacuum plant with two tubes (RH): the ladle is lifted, the pumps draw the steel up into the vessel, gas in one tube keeps it going round. One switch per machine; both work when the figure opens. On a phone the view goes back and forth between them until a button is pressed, then stays at that machine. Replaces station 8 of `works/`.

## Numbers and where they come from

- Ladle 4.9 x 5.6 m, 320 t; lining 140 + 77 mm (another plant); 4.5 °C a minute for 150-tonne ladles; manganese: `notes/110_plant_steel.md` section B.
- Below 0.5 mbar, hydrogen to 2 ppm, carbon to 20 ppm: `notes/30_steelmaking_rolling.md:91`; arcs and argon `:92`; how the two tubes work `:93`.
- Arcs replace the lost heat while the alloys go in, boiling, alumina floats into the slag, hundredths of a per cent: `prose/30_furnaces.md:133-139`, wording checked in `notes/170_check_drawing.md`.
- "Less than a thousandth of the air outside" is arithmetic (0.5 of 1,013 mbar).

## Without a source line

"Keeps the dust away from the pumps", "hang loose, so that these can move" (cables), "closes the ladle while the arcs burn" (roof), the lift under the ladle, and all sizes except the ladle's.

## Checks

Build: `ladle: 97 items · 145 solids · 938 shapes · fragment 258 KB`.
Audit: `audit failed: 26 problems`; loose ends, folds, loose solids, stand-ins: 0. Left:
- 1 clearance, 4 of the 8 depth cycles and 3 sunk pairs: tubes, gas pipe and steel dip into the lifted ladle, which is open but recorded as a full box. 1 sunk pair and 1 cycle: the steel in the vessel, likewise.
- 6 sunk pairs: electrodes x roof and ladle, meant. 2 sunk pairs and 1 cycle: vessel x its collar, round in a square box.
- 2 cycles: roof x falling lumps, which drop into the funnel; the gas pipe x the flow line inside it.
- 4 pipe ends: hose at the round bottle, suction pipe at the round side of the dust catcher and on the round pump, gas pipe inside the rising tube. They touch, the mounts are not flat.
- 1 crowding: the hose passes a sleeper, 0.7 px.
Line check (`--plain`, 1 px): `5 of 2374 ends float`, 1.0 to 1.4 px, faint seams.
Browsers: same script and widths as the converter: no error, no overflow, 25 of 25 names, reduced motion shows each end state at once.

**A trap for every machine:** `for (const [i, e] of [a, b, c].entries())` in `draw` crashed the page in WebKit after about 100 frames, every time (Playwright's WebKit 2311; real Safari not tried). Plain loops run. No other machine file uses it now.

A ladle is worked out again only when it moves or its level changes (`kept`), which cut one step and draw by about half.
