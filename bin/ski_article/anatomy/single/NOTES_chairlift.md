# Chairlift: how a chair lets go of the rope (29 Dec 2026)

Files: `machines/chairlift.mjs`, `chairlift.live.js`, `chairlift.layers.json`; tests `shots/chairlift_test.cjs` (Chromium), `shots/chairlift_webkit.py`.

## Numbers and where they come from
- People per hour = 3,600 x 6 / interval; distance on the line = speed x interval: `notes/30_lifts.md`, section B, the line "Q = 3,600 n v / s".
- Power: `lift()` in `assets/js/ski-phys-core.js`, 1,500 m long, 400 m of height (its own defaults). Worked out in the build for all 9 x 31 slider settings, because `build.mjs` copies the function without its constant `G0`. Compared with the Jöchle Bahn (2,335 people an hour, 963 m, 305 m): lift() gives 277 kW, the engineers' schedule 326 kW operating power (`notes/30_lifts.md`, B). So the model may be on the low side.
- Speeds of real six-seaters 5 and 6 m/s, intervals 9 to 9.25 s: `notes/30_lifts.md`, A and B.
- Motor, planetary gearbox and movable frame; direct drive as the other way; service brake on the motor side, emergency brake on the wheel: `notes/30_lifts.md`, B (LEITNER, Drive).
- NOT in the notes, from the web on 29 Dec 2026: station speed about 200 ft/min = 1.0 m/s, and a ramp that opens a spring-loaded jaw which closes again after letting go (Poma; in Doppelmayr grips it stays open until the exit): https://en.wikipedia.org/wiki/Detachable_chairlift . Tension by hydraulic rams, moving walkway for boarding: https://en.wikipedia.org/wiki/Chairlift .

## Assumed
- Station speed fixed at 1.0 m/s for every rope speed; even braking and speeding up over 10 m; tyres geared to the rope (no source found, said as "in this model"); stop 0.9 m/s2, start 0.6 m/s2; belt 0.55 m/s.
- After a sudden rise of the rope speed the tyres keep chairs at least 4 m apart; at rest settings this never acts.
- Rope 50 mm (from which "24 x" for the large grip follows). All sizes of station, chair, tower and wheel are by eye. Slope of the line and distance of the tower fit the plate. Rope and grips drawn too thick.
- The large grip is a principle: two coil springs, one lever, one pin. The rope running past it is slowed down.
- The inlay "whole line" shows the chairs of 1,500 m to scale along the line, not across it.
- Pictured upward chairs are full, downward empty. Skiers have no poles.

## Known
- Audit prints "failed: 127 problems". clearance, terminals, loose ends, folds 0. Left: tyres, sheave bars and ramp posts reported as "loose" (they hang from thin girders beside them), 12 pairs that touch where beams are joined, 9 depth cycles around the bullwheel and brakes, 1 bend of the oil pipe; checked by eye.
