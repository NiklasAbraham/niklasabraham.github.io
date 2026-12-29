# Winch groomer, cut open (`groomer`, 29 Dec 2026)

## Object and idea
A PistenBully 600 Polar W on a block of piste. Everything nearer than the plane y = 1.7 m is cut away, so snow layers, blade profile, crossbars and tiller show in one cut. The machine stands, the ground runs under it; the snow keeps its place on the ground (`u = x + run`).
"Run one pass": tools go down on rough snow, 25 m, tools go up. The start line of the groomed snow travels back under the machine. Without the button it runs on endlessly.

## Numbers and sources
Sheet = data sheet PB 600 Polar W, 15 April 2026: https://www.pistenbully.com/_Resources/Persistent/4/f/5/d/4f5dc53c4b0e4af9c38d7e8c9a45e91fdc4f4bd9/260415__Datenblatt_PB600_Polar_W_EN.pdf (read for this figure; the notes, `20_operations.md` section D, have the older 600 W: 339 kW, 13,190 kg, blade 1.17 m)
- 8.92 m long, 3.32 m high with winch, blade 1.23 m high and 4.61 m wide, tracks 1.648 m wide and 4.21 m over both, seven belts, tiller 5.5 m, 13,490 kg ready to work, 382 kW, 11.8 l, six cylinders: sheet. Places of wheels, cab, winch and arm measured off its side view.
- Winch 45 kN, rope 11 mm, 1,050 m (1,000 usable), breaks at 135 kN: sheet, and notes section D.
- Pumps and two track motors: notes section D (drive circuit).
- SLF handbook "Slope Preparation and Grooming" (https://www.stnet.ch/app/uploads/2025/10/PDF.pdf, also cited in `40_snow.md`), printed pages: depth from satellite height minus snow-free terrain, p. 181 footnote 3; faster means less pressed and more uneven, p. 110 and table 3.2; the winch keeps tracks from tearing out snow, p. 111 and 114; tiller depths 40 and 60 mm (cross-country example), p. 141; at least about 8 hours of rest, section 3.3.3.3; track pressure 3.5 to 5 kPa, section 3.2.1.1 (not used: it does not fit the machine drawn); grains and bonding, sections 3.2 and 3.4.3.

## Calculated in groomer.live.js (`forces`, `read`)
- Slope pull = 13.49 t x 9.81 x sin. Snow holds = 2 kPa x 11.9 m2 of track + 0.4 x weight x cos. **2 kPa, 0.4 and the 3.6 m contact length are assumptions without a source**; they put the limit near 31 degrees. The sheet says "up to 100 %" (45 degrees) climbing ability, on snow it does not describe.
- Winch = what is missing, 32 kN at 45 degrees. Rolling resistance and the push of blade and tiller are left out. In practice the winch also pulls where the tracks would hold.
- Hectares = (5.5 m - 0.5 m overlap, assumed) x speed, no turns. Power for the slope = pull x speed, against 382 kW.

- Pressure under the tracks = 13.49 t x 9.81 / 11.9 m2 = 11.1 kPa, weight of the machine only, blade and tiller lifted. Driver training quotes 4.4 to 6.7 kPa as a general range (`20_operations.md`), which needs a longer contact or a lighter machine than drawn.
- Without turns: tests measured 2.1 to 2.2 worked ha per working hour (`20_operations.md`).

## Assumptions of the drawing
Inside of the machine (engine place, pumps, hoses, frame of the winch, seat) by eye. Bumps, heap, stones, ground and the 47 to 75 cm of snow are invented. Pressed step of 3.5 cm and corduroy spacing (10 cm) are coarser than real. Half speed; tiller about half a turn a second. Slider ranges are ours. The dashed line in the cut marks the measured depth.
Without a source in the notes: the driver's two hands (sheet: joystick and steering wheel), exhaust, cooler, cab protection (sheet names ROPS).

## Checks
- `shots/groomer_test.py chromium|webkit` at 1280 and 390 px: errors 0, no overflow, no NaN over five settings, button twice, whole pass 25.3 m, 28 names by key, hover, tap, reduced motion still (button shows the middle of a pass), two on one page without double ids.
- Speed, headless and capped: Chromium 38 (desk) and 45 (phone) pictures a second, WebKit 25 and 32, about 9 ms a picture.
- `--audit`: `audit failed: 59 problems`: 34 "loose" (engine, deck, winch frame: the hand-drawn cab, tracks and tub they stand on are not recorded as solids), 24 items without recorded shape for the same reason, 1 depth cycle engine / winch frame, looked at in the close-up and right. So the audit says little here; the order is set by tiers in `raw()` and was checked by eye.
- 8 pictures by `layers.mjs`. If the item count changes, run it again.

## Missing
Not tried on a real phone or in Safari itself. On a phone the anchor is cut by the edge and a second board stands in the lower corner.
