# Fact check of the new moving figures (28 Dec 2026)

**Summary:** 25 rows. No corrected mistake from `170_check_drawing.md` has come back and there are no em dashes. The most important: the table figure's caption says the wrong machines step aside, it omits that the sinter strand is not drawn, "black coke" and "only this one door is open" are wrong, "above 1,600 °C" in the ladle has no source, the new furnace caption lost the article's CO₂ boundary, and the car figure in the cost chart (900 kg) does not match the article (1.5 t). Not checked: converter, ladle, arc, hydrogen and caster single figures.

Paths are relative to `bin/steel_article/`.

| File and field | Claim | Verdict | Evidence | Corrected wording |
|---|---|---|---|---|
| anatomy/page/texts.py:6, works-run caption | "those in front of the blast furnace step aside while it is shown" | contradicts | walk/f_table/live.js:39 `gone = { 1: [6], 2: [4, 5, 6] }`: the caster also steps aside at the coke ovens. build.mjs caption has it right | those that would hide the coke ovens or the blast furnace step aside |
| texts.py:6 (and walk/f_table/build.mjs caption) | left out: "halls, cranes and most pipes" | missing caveat | No sinter strand among the nine machines (build.mjs PLAN); prose/25_works.md item 3 has it. A reader sees ore go straight to the furnace | the sinter strand, halls, cranes and most pipes are left out |
| texts.py:6, works-run caption | silent on two shapes a reader could take as fact | missing caveat | walk/f_table/NOTES.md: "The three electrodes stand in a row, in reality in a triangle. The liquid core of the strand ends too early." | Optional, add: The liquid core of the strand ends too early. |
| texts.py:6, works-run caption | every machine's scale is "shown by the ten-metre bar on its plate" | contradicts (minor) | build.mjs PLAN: the torpedo wagon has no plinth (`null`), so no plate and no bar | every machine has its own scale, shown by the people, who are 1.75 m tall, and by the ten-metre bars |
| texts.py:12, works-9 caption | the earlier sentence "The slab is drawn about twice as thick as it is." is gone | missing caveat (check against the new caster) | prose/40_shaping.md:9. Caster geometry not checked | If still true, add back: The slab is drawn about twice as thick as it is. |
| single/machines/furnace.mjs:9, CAPTION | "The CO₂ is what the furnace's carbon turns into in the end, wherever it is burnt." | missing caveat | prose/30_furnaces.md:42 also said "It does not include coke ovens, sinter plant or steelmaking."; that chart is now dropped (texts.py DROP) | CO₂ counts only the furnace's carbon, without coke ovens, sinter or steelmaking. |
| furnace.live.js:77, "Too little coke" sentence | "Around 260 to 300 kg is the practical floor." | contradicts article (minor) | prose/20_inputs.md: "The best reach 270 to 300". 260 is only the model's threshold (steel-phys-core.js:27). Reached at coal 250 kg, default ore and blast: coke 254 kg | The best furnaces need 270 to 300 kg. |
| furnace.live.js:60, PARTS pot | "slag is later quenched and ground, and replaces cement clinker" | misleading | prose/30_furnaces.md:57: slag for cement is shattered by water jets at the runner, not taken from a pot | for cement, slag is instead shattered by water jets and ground |
| coke.mjs:10, CAPTION | "of the 70 metre tower only the foot is drawn" | missing caveat | coke.mjs `tower()`: a whole small tower, top at 18.6 m, steam leaving its mouth, 11.8 m wide against a 16 × 16 m outlet (notes/100_plant_iron.md:64). Reads as a true-size foot | and the 70 metre tower is drawn far too small. |
| coke.live.js:28, PARTS tower | "only its foot is drawn" | missing caveat | as above | drawn far too small. The real one at Schwelgern is 70 metres high |
| coke.live.js:16, PARTS slots | "half a metre wide" | differs (minor) | Same figure's caption and prose/25_works.md item 2: 59 cm | 59 cm wide, 8.43 metres high and 20.8 metres long, side by side like books on a shelf |
| coke.live.js:54, SAY | water cools the load "from about 1,100 to 80 °C" | differs (minor) | The readout beside it shows 1,050, then 990 °C before the water (coke.live.js `stateOf`, `hot`). 1,100 is the general BREF value (100_plant_iron.md:65) | from over 1,000 to 80 °C |
| coke.live.js:20 and :55 | "four holes above every oven" | unsupported | No hole count in prose, notes or coke_battery.csv; four is what is drawn | holes above every oven let the coal in / The holes in the roof fill the oven to the top. |
| single/machines/mill.mjs:11, CAPTION | sliders give thickness and speed with no limit named | missing caveat | Sliders allow 12 mm at 20 m/s (entry 6.9 m/s, by steel-phys-core.js:55), which is not a realistic setting (textbook judgement, no source line). Replaces the unsourced "The stands really sink into a pit," | Replace "The stands really sink into a pit, the way" with: Not every slider setting is one a mill could run. The way |
| walk/f_table/model.mjs:19, coke text | "only this one door is open" | misleading | Both ends of an oven open for a push (coke.live.js PARTS door; notes/100_plant_iron.md:62) | a ram pushes the whole glowing cake out of one narrow oven, the only one with its doors off. |
| model.mjs:18, coke readout | "black coke, ready for the furnace" | contradicts | prose/20_inputs.md: coke is "a hard, porous, silvery-grey foam"; single figure says "Grey and cold" | grey coke, ready for the furnace |
| model.mjs:18, coke readout | "water puts it out before it burns" | misleading (minor) | It already burns in open air (100_plant_iron.md:62; coke.live.js SAY) | water puts it out before it burns away |
| model.mjs:26, ladle readout | "arcs keep it above 1,600 °C" | unsupported | NOTES.md cites notes/30_steelmaking_rolling.md:12, which is about the converter. Poured at 1,540 °C (110_plant_steel.md:85) | arcs keep it hot, argon stirs |
| walk/f_table/machines/coke.mjs:9, part name | "flues under the ovens" | contradicts (textbook) | Heating flues are in the walls between ovens; the single coke figure shows "Brick chambers" under them | brick chambers under the ovens |
| model.mjs:10, mill readout | 2 mm strip at 10 m/s behind the last stand | differs (decision) | The article's mill figure starts at 12 m/s (mill.live.js CONTROLS). 10 is within documented speeds (NOTES.md) | Either keep, or `VOUT = 12` (all speeds follow) |
| anatomy/charts/steel-charts.js:58, phase remark | cementite, "most of it in the fine layers called pearlite" | misleading above about 1.4 % C | Lever rule with the code's own numbers: at 2 % C, free cementite 0.21, cementite inside pearlite about 0.09 | much of it in the fine layers called pearlite. |
| steel-charts.js:77, quench remark | martensite is "very hard and, untempered, brittle" | misleading at low carbon (minor) | Slider goes to 0.08 % C, where the model gives about 340 HV in water; prose/10_metal.md:41: hardness grows with carbon | hard, the more carbon the harder, and, untempered, brittle. |
| steel-charts.js:85, copper chart | curve is capped at 0.6 % | missing caveat | `Math.min(0.6, v)`: start 0.4, pickup 0.06 gives 1.0 %, drawn flat at 0.6. The sentence below gives the true number | axis label: Copper in the steel, % (scale ends at 0.6) |
| steel-charts.js:102, cost remark | "For a car with 900 kg of steel the difference is €X." | differs from article | prose/80_coalfree.md:47 uses 1.5 t bought per car (about 240 euros); 900 kg is what ends up in the car (notes/10_science_history.md:185) | For the 1.5 t of steel bought for a car it is €X. (code: `d * 1.5`) |
| assets/steel-article/steel.json, cost preset (button on the chart) | "Study values" | misleading (minor) | prose/80_coalfree.md:39: study inputs "with rounded assumptions of this article"; coking coal 170 against the study's 179 (notes/60:111) | Base case |

## Model values worked out by hand

- Furnace at 62 % ore, 1,200 °C, 150 kg coal: ore 1,524 kg, coke about 344, slag about 315, CO₂ about 1,372 kg. Words fit. At 56 % ore slag is about 650 kg, well above the article's 150 to 350; the words still hold.
- Mill at 2 mm, 12 m/s: each stand takes off 34 %, entry 0.69 m/s, 1.25 km, 43 km/h, 17.5 times, 104 s. Words fit. At 12 mm: 14 %, 208 m.
- Cost, base: blast furnace €586, hydrogen €733, level at about €172 CO₂; at 8.50 €/kg about €318. Matches the article (170 and 320).
- Flow data against its sentences (1.3 t blast, 2.0 t gas, 21 GJ, three tenths back) and the race year notes: fit.

## Counts (approximate)

| File | Statements checked | Fine |
|---|---|---|
| anatomy/page/texts.py | 20 | 15 |
| furnace.mjs + furnace.live.js | 50 | 47 |
| coke.mjs + coke.live.js | 50 | 44 |
| mill.mjs + mill.live.js | 40 | 39 |
| walk/f_table (model, live, build, machine names) | 110 | 103 |
| anatomy/charts/steel-charts.js (with flow.json and steel.json words) | 70 | 65 |

## Could not check

- Converter, ladle, arc, hydrogen and caster single figures (on request, not yet).
- Nothing was looked at in a browser; drawing claims come from the code. No web search.
- Textbook statements without a source line, left as they are: brick chambers preheat the air; peephole on the nozzle; the real ring main is grey; looper, hydraulic cylinder, bearing blocks, spindles, gearbox, one motor per stand, switch cabinets; the stands reach into a pit; converter tapping through a hole in the side.
- Quench chart landmarks (car body 130, rail 300, knife 600 HV) and the copper limit 0.25 % for beams have no source line in prose or notes.
- The coefficients of the hardness model (the article says so itself).

# Part 2: arc furnace and hydrogen route (28 Dec 2026)

**Summary:** no statement contradicts the article or notes, and no mistake from `170_check_drawing.md` has come back. Four small rows. The hot heel now has a source.

| File and field | Claim | Verdict | Evidence | Corrected wording |
|---|---|---|---|---|
| single/machines/arc.live.js:87, SAY "the roof swings aside" | the pool in the furnace before the scrap falls is drawn but never explained | missing caveat | NOTES_arc.md: "no line in the notes says so". Source below | `<b>The roof swings aside</b> with the electrodes. A little steel has stayed in from the last heat.` |
| arc.live.js:88, SAY "the basket opens" | "takes two such loads for 130 tonnes, one has to do" | hard to understand | arc.mjs CAPTION says it plainly | takes two such loads for 130 tonnes; only one is shown. |
| arc.live.js:93, SAY status at 18.6 | "flat bath under foam" | hard to understand | "flat bath" is shop jargon | all melted, under foaming slag |
| hydrogen.live.js:49 readout against prose/80_coalfree.md "The price of the last oxygen atom" and the cost chart | figure: "51 kg" of hydrogen; article: "Every euro per kilogram adds 53 euros to the tonne" (steel.json `h2`: 53) | differs (decision) | Two studies: Vogl 2018 (notes/60_co2_hydrogen_cost.md:48) and the IEAGHG 2024 inputs (:131) | Keep the figure; in the prose: Every euro per kilogram adds 53 euros to the tonne, as this study counts 53 kg. |

## Source for the hot heel

Carlsson, Samuelsson and Jönsson, "Modeling the Effect of Scrap on the Electrical Energy Consumption of an Electric Arc Furnace", *Processes* 8(9), 1044, MDPI, 26 August 2020, <https://www.mdpi.com/2227-9717/8/9/1044>. Exact sentence (checked in the page source):

> "The EAF does not use a pre-heater but uses a hot heel, which is molten steel left over from each previous heat."

It describes the one plant studied (heel of 5 to 10 t), and the same paper says that the plant empties the furnace now and then to inspect the bottom. So it supports the wording above for this figure, not "all furnaces always". A general sentence, without a date on the page: IspatGuru, "Understanding Electric Arc Furnace Steel Making Operations", <https://www.ispatguru.com/understanding-electric-arc-furnace-steel-making-operations/>: "In a modern EAF, which is operating with a hot heel of liquid steel and slag retained from the previous heat, …".

## Numbers by hand

- 51 kg hydrogen: matches notes:48. Cross-check: 54 kg per tonne of pure iron (prose), about 0.97 t of iron, part of the reduction left to the arc furnace. Plausible.
- About 460 kg water: 51 × 18.015 / 2.016 = 455.7. Fits.
- 3.5 MWh: notes give 3.48; electrolysis 51 kg × 33.33 kWh / 0.72 = 2.36 MWh = 68 %, "about two thirds". Fits the article.
- 1.5 t of pellets: notes give 1.504; at 67 % iron that is about 1.0 t of iron. Fits.
- "electricity so far, per tonne" ending at "340 to 390 kWh": the same range as prose/30_furnaces.md:99, and the caption says it is spread evenly over the power-on time. Fits.

## Counts (approximate)

| File | Statements checked | Fine |
|---|---|---|
| arc.mjs + arc.live.js | 55 | 52 |
| hydrogen.mjs + hydrogen.live.js | 45 | 44 |

Not checked: converter, ladle and caster single figures; nothing was looked at in a browser.

# Part 3: converter and ladle (28 Dec 2026)

12 rows. No em dashes, no mistake from 170_check_drawing.md has come back. The good heat fits its words; the bad heat (12 %) gets wrong advice part of the way. Files are in anatomy/single/machines/.

| File and field | Claim | Verdict | Evidence | Corrected wording, ready to paste |
|---|---|---|---|---|
| converter.live.js:91 verdict(), carbon above 0.12 % | "Too much carbon is left. Blow longer." | contradicts | blow(), 12 % scrap: minute 13 has C 0.64 % and already 1,709 °C. Blowing longer only makes it hotter | `q.C > 0.12 ? (q.T > 1690 ? 'Too hot already. Charge more scrap next time.' : 'Too much carbon is left. Blow longer.')` |
| converter.live.js:97 verdict after tapping | "Blow longer." stays in the text once the steel is poured | contradicts | A bad heat can be tapped by button; then "Blow longer. It is in the ladle." | In the 'tap' and 'tapped' sentences add `.replace('Blow longer.', 'Tapped too early.')` |
| converter.live.js:94 say, scrap | "It will keep the bath from getting too hot." | contradicts | At the starting value, 12 %, no heat is ever in the window: 1,783 °C when carbon reaches 0.12 % | It is the coolant: it takes up spare heat. |
| converter.live.js:94 say, iron | "about 4.5 % carbon, and that is the fuel" | misleading | 170: silicon AND carbon fire; caption in prose/30_furnaces.md:73 "the fire is the silicon and the carbon" | It carries about 4.5 % carbon: fuel, like its silicon. |
| converter.live.js:91 verdict, below 1,640 °C | "Too cold to cast." | unsupported | Steel is poured at 1,540 °C (notes/110, Yawata); tapping range 1,600 to 1,700 (notes/30:31). 1,620 is below the target, not uncastable | Too cold. Charge less scrap. |
| converter.mjs:9 CAPTION | "carbon below about 0.12 %" | missing caveat | The band and good() also need at least 0.03 %; below it the verdict says "Blown too long" | carbon between 0.03 and 0.12 % |
| converter.live.js:18 PARTS lining | "75 to 80 centimetres thick" as a general fact | missing caveat | prose/30_furnaces.md converter: "in one well-described case 75 to 80 centimetres" | magnesia and carbon, in one works 75 to 80 cm thick, meant to last 3,000 heats or more |
| converter.live.js:37 PARTS paper (decision) | The grey dashed line is not explained anywhere | missing caveat | converter.mjs:90 draws 'ghost' (temperature and carbon still to come) | temperature above, carbon, silicon, phosphorus below. Grey bands: target. Dashed: forecast |
| converter.live.js:29 PARTS chute (decision) | Starting charge is 12 % scrap; nothing in the figure says what is usual | missing caveat | prose/30_furnaces.md:73 "15 to 25 % of the charge" | the coolant, in practice 15 to 25 % of a charge. It goes in first |
| ladle.live.js:13 PARTS lining | "14 centimetres ... about 8" as true of this ladle | missing caveat | notes/110 B: IJmuiden sidewall, another plant than the 320 t ladle | in one works, a wearing layer of 14 cm and behind it one of 8 cm that stays |
| ladle.live.js:49 readout "argon in the ladle" (decision) | Says "off" as soon as the electrodes are lifted | misleading | Arcs and stirring share one switch in the drawing; notes/30:92 names both, nothing says stirring ends with the arcs; caption does not name this | Cheapest: cell value 'off here' instead of 'off' |
| ladle.live.js:28 PARTS gas | "inert gas for the rising tube" (lay word) | missing caveat | notes/110 B: "1,200 L/min Ar up one snorkel" | argon for the rising tube |

## Heats worked out with blow() (silicon 0.45 %)

| Scrap | Minute | C % | T °C | Iron burnt kg | What the figure says | Fits? |
|---|---|---|---|---|---|---|
| 20 % | 14.2 to 15.3 | 0.12 to 0.03 | about 1,640 to 1,690 | about 6 to 17 | A good heat, taps itself | yes |
| 20 % | 14.5 | 0.064 | 1,654 | 10 | A good heat | yes |
| 12 % | 13 | 0.64 | 1,709 | 0 | Too much carbon, blow longer | no (row 1) |
| 12 % | about 15 | 0.12 | about 1,780 | about 5 | Too hot, charge more scrap | yes |

Also run: silicon 1 % gives no good heat (too hot), 0.2 % none (too cold at the window), 25 % and 35 % scrap none (too cold): the sentences fit, except as in rows 1 and 5. NOTES_converter's "14.2 to 15.3" and "12 % never good" are confirmed.

## Counts (approximate)

| File | Statements checked | Fine |
|---|---|---|
| converter.mjs + converter.live.js | 60 | 51 |
| ladle.mjs + ladle.live.js | 45 | 42 |

Not checked: the caster single figure; nothing was looked at in a browser; no web search. No source in the notes for the lift that raises the ladle, the cooler, the guide and the roof (the builders' NOTES say the same).

# Part 4: continuous caster (28 Dec 2026)

4 rows. The slab is **not** drawn to scale: its thickness is drawn 5 times too large (walk/g_caster/shape.mjs:6, EX = 5). The caption must say so. The readout numbers are right; no mistake from 170_check_drawing.md has come back.

| File and field | Claim | Verdict | Evidence | Corrected wording, ready to paste |
|---|---|---|---|---|
| anatomy/page/texts.py:12 caption of works-9 | Nothing on scale, model or speed of time | missing caveat (needed) | shape.mjs:6 EX = 5; model.mjs:20 one page second is one minute; shape.mjs:29 cut pieces 3.6 m, article says slabs are about 10 m; live.js:23 swelling drawn 0.4 m; model.mjs:38 "Colours only. Not measured ... Said so in the caption" but it is not. The old caption in prose/40_shaping.md:9 said "about twice as thick", which is wrong now | Steel flows from the ladle through a buffer into a copper mould without a bottom. A skin freezes, and rollers guide the strand down and level until a torch cuts it. A simple model: the skin grows with the square root of time. The slab is drawn 5 times too thick and its pieces too short, minutes pass in seconds, the swelling is exaggerated, the colours are not measured. |
| walk/g_caster/shape.mjs:35 PARTS ladle | "so the strand never stops" | says more than source | prose/40_shaping.md:19 "can run on for many hours" | brings the liquid steel. One pours, the next one waits, so casting can go on for hours |
| walk/g_caster/live.js:131 readout (decision) | "core 20.3 m of 29.8 held" | hard for a lay reader | 29.8 m is the design length held by rollers (notes/110:95); "held" alone does not say by what | `<b>liquid to ${w.tip.toFixed(1)} m</b>` and, when steady, `, rollers to ${M.HELD}` in place of ` of ${M.HELD} held` |
| prose/40_shaping.md:9 include caption | "The slab is drawn about twice as thick as it is." | contradicts | EX = 5 | If this caption is still shown anywhere: The slab is drawn five times as thick as it is. |

## Readout by hand (width 1,500 mm, skin below the mould = 21 x sqrt(0.8 / v))

| Speed m/min | Slab mm | Skin mm | Core m | m/h | t/h |
|---|---|---|---|---|---|
| 1.00 | 250 | 19 (18.8) | 20.3 (20.28) | 60 | 175 (176.6) |
| 0.60 | 250 | 24 | 12.3 | 36 | 105 |
| 1.60 | 250 | 15 | 32.2, past the 29.8 m | 96 | 285 |
| 0.60 | 170 | 24 | 5.9 | 36 | 70 |
| 1.60 | 170 | 15 | 15.1 | 96 | 190 |

The 250 mm core passes the last rollers above about 1.48 m/min, where the hint warns. All four numbers asked for (19 mm, 20.3 m, 60 m/h, 175 t/h) are confirmed.

Checked about 45 statements (live.js, model.mjs, build.mjs, shape.mjs PARTS, texts.py); about 41 fine. Both buttons match the two gauges of the reference machine (notes/110:96). Not checked: nothing was viewed in a browser; the builder was still editing walk/g_caster/; no source for the movable upper roller halves.
