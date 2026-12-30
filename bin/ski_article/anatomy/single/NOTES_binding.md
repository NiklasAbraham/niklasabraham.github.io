# binding: "Binding with boot, cut open" (29 Dec 2026)

Files: machines/binding.mjs, binding.live.js, binding.layers.json. 1 unit = 1 cm. Boot, binding and ski in true size; toe and heel piece in front 2.5 : 1.

## Numbers -> source
- Settings, twisting torque and forward torque: ISO 11088:1993 table B.1, column for soles of 311 to 330 mm (data/body_iso11088_1993.csv, sample of the standard at iteh, read 29 Dec 2026). Straight lines between entries. The edition in force is of 2023 and was not seen.
- Force at the toe: torque / about 0.29 m, upward force at the heel: torque / about 0.30 m.
- Third fall: a side force under the heel passes the axis of the shin, so the torque at the toe is zero; the knee sits about 0.5 m higher. BFU, "Skibindung stösst an ihre Grenzen" (ref x:bfuknee), describes the case in words.

## Assumed
- Mechanism: wings with cross-bar and spring in front, turning body with roller and cam at the back. A common principle, no maker's drawing; it was not checked against a patent.
- Travel to release 2 cm at the tip of the boot. The first 35 % of the torque moves nothing.
- Sizes of springs, axles and housings are drawn, not measured.

## Motion (30 Dec 2026)
- Niklas: the way the boot comes out looked wrong. It had stopped halfway with its heel still held, and "Fall forward" never reached the release torque, because the slider stood at 70 N m.
- Now each button turns the slider up to what its fall needs and plays it to the end: the open half lets go, the boot leaves the other half and stands beside the ski, the brake drops. 1.7 s, slowed down. Untouched, the boot steps in again and the twist repeats. Slider up to 400 N m (DIN 10 needs 380).
- The path of the free boot is drawn, not calculated.

## Checks
- 562 shapes, 172 KB, three pictures. States hold, twist open, lean, lean open and side at 1000 and 390 px in Chromium without console messages; page loads in WebKit.
- Audit reports 9 pairs of parts inside each other (toe and heel lugs against the boot), because the boot is entered as one box. Depth order 0, crowding 0.
