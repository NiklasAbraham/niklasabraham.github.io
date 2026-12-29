# resort: a ski area over 24 hours (29 December 2026)

One solid block of ground (height field in `machines/resort.live.js`, function `H`), 120 x 76 m of model ground, on the usual plate. The ground never hides itself from the camera, so
everything on it is painted in bands from the ridge to the front edge (`draw(ord, ...)`, `ORD(band, x, y)`), not by the solver. Moving things have one slot per band.
Changing the hours: `DAY`. Changing the ground: `FALL`, `crest`, `RUN`, `FLAT`. After any change of the items run `layers.mjs resort 9` (takes more than a minute, start it in the background).

## Numbers and sources (files in `bin/ski_article/notes/`)
- Groomer 4.21 m over the tracks, blade up to 5.25 m, tiller 5.48 m, 10.8 t (words say about 11 t): 20_operations.md, section D, PistenBully 600. Drawn length by eye.
- Winch rope 11 mm, pull 45 kN, about 4.6 t: same section, 600 W.
- Groomers from the afternoon until midnight, early work after fresh snow: 20_operations.md, Silvretta Montafon interview 2019.
- About eight quiet hours for groomed snow to set: 20_operations.md, SLF 2018 timing guidance.
- Last sweep after the lifts stop, check before opening: 20_operations.md, Tyrol quality seal section 6 and Saint Sorlin d'Arves.
- Avalanche tower with up to 12 or 24 charges, remote release on closed terrain: 20_operations.md, Wyssen brochure 2026 and Swiss hazard-control overview.
- Lance about 10 m, fan throw 20 to 45 m: 40_snow.md, section B (SLF handbook).
- Carpet 1.2 m/s: 30_lifts.md, Almwiese at See.
- Wet bulb: same formula as `wetBulb()` in `ski-phys-core.js`, copied into the live file, because that function calls `esat`, which the kit does not carry into the page through USES.

## Assumed, not sourced
- All clock times except the pattern above (lifts 8:30 to 16:30, guns 20:00 to 6:00, charges at 6:00), the air temperature curve (-0 to -8 degrees C), 75 % humidity.
- Number of machines, sizes of reservoir, pump house, stations, hotel, trees; rock layers are drawn, not mapped.
- Level of the reservoir and size of the snow heaps follow the clock, they are not calculated.
- No cell for power: the notes give single lifts (Joechle 326 kW), nothing for a whole area by the hour.
- `--audit` reports the parts as loose, because the ground is not a solid the audit knows.
