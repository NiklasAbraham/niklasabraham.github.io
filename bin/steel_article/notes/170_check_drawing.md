# Fact check of the drawn steelworks texts (27 Dec 2026)

Rows group related claims of one field. Read-only check; nothing else changed.

| File and field | Claim | Verdict | Evidence | Corrected wording |
|---|---|---|---|---|
| st_furnace W.stations[3].text; labels[0].s | layers sink for about six and a half hours | unsupported | 30_furnaces.md:19 "Solids sink for five to eight hours"; :33 "more than five and a half hours"; 100_plant_iron.md:105 "5.68 h" | sink for five to eight hours |
| st_steel W.stations[6].text | carbon burns off and that fire alone heats 380 t by almost 400 °C | contradicts | 30_furnaces.md:73 "Silicon burns first and gives a great deal of heat ... Then the carbon burns" | silicon and carbon burn, and that fire alone heats up to 380 t of metal by almost 400 °C |
| 30_furnaces works-7 caption | the fire is the carbon in the iron | contradicts | 30_furnaces.md:73, silicon gives heat too | the fire is the silicon and carbon in the iron |
| st_iron W.stations[1] labels Quench car.s | about 40 t of glowing coke | unsupported | 25_works.md item 2: Schwelgern takes "79 tonnes of coal"; 100_plant_iron.md:57-58 "~55 t coke", "56.6 t coke/push". No source for 40 t (it may fit the smaller drawn oven) | tens of tonnes of glowing coke |
| st_mill W.stations[9].text | each of seven stands squeezes with about 10 MN | misleading | 40_shaping.md:40 says ~10 MN "for a strip only 65 cm wide"; 110_plant_steel.md:240-246 loads 22.4 down to 8.8 MN (1.16 m strip); st-fig caption: last stands press less | Each squeezes it with 10 to 20 MN, the weight of one to two thousand tonnes |
| st_furnace skip bridge label "two buckets, up and down"; flows iron label "up the skip bridge" | furnace is charged by a skip bridge | contradicts | 25_works.md item 4 "A belt climbs to the top"; no note mentions a skip. The drawing shows a skip, so the prose is the easier fix | prose: "A belt or a skip bridge climbs to the top" |
| st_furnace W.stations[5].out | the same iron, only a little cooler | misleading | tapped at 1,440-1,500 (20_ore_coal_ironmaking.md:109); 100_plant_iron.md (torpedo cycle) "temperature from 1,350 to 1,327 °C"; converter input about 1,300 (30_furnaces.md:73) | the same iron, a hundred degrees or more cooler |
| extra stations[12].more Hot hydrogen.s | enters half way up | unsupported | No prose or note. In the drawing the inlet (y -372) is about a quarter up the shaft (-236 to -742). Web patents place the bustle variously (e.g. USPTO 6146442, 6602317), none says half way for this drawing | enters in the lower part |
| st_mill W.stations[10].text | cools from orange to grey within seconds | misleading | 110 data: strip about 590 °C after the table; same drawing: "Fresh coils still glowing dully", "about 600 °C inside" | from orange to a dull red within seconds |
| flows flowText.iron.p | about a third of the ore's weight is oxygen | unsupported | No source. Pure Fe2O3 is 30 %, Fe3O4 28 %, real ore less (arithmetic) | More than a quarter of the ore's weight is oxygen |
| flows label BF gas | a quarter of it still burns | misleading | 30_furnaces.md:65 "20 to 28 % carbon monoxide"; wording reads as if a quarter of the gas gets burned | about a quarter of it is fuel (CO) |
| st_iron W.stations[2].out | sinter lumps the size of a walnut | misleading | No note. Web: Wikipedia "Sinter plant": "Blast furnace-grade sinter consists of particles sized 5 to 12 mm as well as 20 mm and above" | porous lumps, mostly 5 to 50 mm |
| st_iron W.stations[0].text | a bucket wheel lays the ore and coal down and digs them up | misleading | 100_plant_iron.md:47 "The boom belt builds a pile. A bucket wheel at its tip recovers the stock" | a stacker-reclaimer lays ... and its bucket wheel digs them up |
| st_steel W.stations[7].text | vacuum vessel in which the last dissolved gases bubble out | misleading | 30_furnaces.md (ladle) "Hydrogen is drawn out in a vacuum, and a little of the nitrogen"; H ends at 2 ppm, not zero | in which dissolved gases bubble out |
| flows flowText.gas.p | coke-oven and furnace gas heat the stoves, sinter bed and reheating furnaces | misleading | 30_furnaces.md:65 "It heats the stoves and the coke ovens"; no source for furnace gas at the sinter bed or reheating; coke ovens are left out | heat the stoves and coke ovens, coke-oven gas also lights the sinter bed and reheats slabs |
| st_furnace W.stations[5].text | furnace gas is used to drive the blowers | unsupported | No source; 100_plant_iron.md:114 model blower consumes 69 kWh/t (electric) | washed, and used to heat the stoves and make power |
| flows label heat (converter to vacuum) | Steam makes the vacuum | unsupported | No prose or note on how the vacuum is made | Steam can drive the vacuum pumps |
| flows label sinter cooler | Warm cooler air goes back to the hood | unsupported | No prose or note | keep only with a source, or drop the label |
| flows label gas | Coke-oven gas: hydrogen and methane | unsupported | No prose or note on its composition (no number) | Coke-oven gas |
| st_steel W.stations[7] labels Graphite electrodes.s | arcs heat the steel through the slag | unsupported | 30_furnaces.md ladle: "Electrodes keep it warm"; nothing on slag | arcs keep the steel hot |
| st_steel labels Oxygen lance.s | blows at twice the speed of sound | misleading | 30_furnaces.md:67 "in one study at about twice"; 110_plant_steel.md:24 another design Mach 1.5 | blows faster than sound |
| 40_shaping works-10 caption | strip drawn about forty times too thick | misleading | st_mill.js hd(mm)=0.62*mm^0.44 at ~10 units/m: about 40x at 2 mm, about 12x at 19 mm | The thin end of the strip is drawn about forty times too thick |
| st_iron labels Ore carrier.s | its hold is 30 m wide | unsupported | No note or prose. It matches the drawing (hold about 308 units = 31 m); Capesize beam is about 45 m, so this is a smaller ship. No false claim found | its drawn hold is 30 m wide |
| st_iron labels Ore pile.s (and name()) | 15 m high | unsupported | No note or prose; matches the drawn heap (152 units = 15 m); web search gave no typical figure | drawn 15 m high, or "as high as a house of five floors" |
| st_iron st0.text | ore by sea, grab bites of tens of tonnes | supported | 25_works.md item 1 "25 tonnes ... largest 40" | - |
| st_iron st0.text | long flat layers, taken across them, even mix | supported | 25_works.md item 1 | - |
| st_iron st0.in | 1.4 t ore and 0.6 t coal per t steel | supported | 60_co2...md:128 "1.370 / 0.600"; data/sankey_mass: ore 1.29, coal 0.64 | - |
| st_iron st1.text | baked without air most of a day; half a metre wide; ram; water | supported | 20_inputs.md "14 to 28 hours"; 25_works.md item 2 "59 centimetres" | - |
| st_iron st1 label | coal becomes coke at over 1,000 °C | supported | 20_inputs.md "1,000 to 1,100 °C" | - |
| st_iron st2.text/in/labels | moving grate, lit from above, fans pull flame down; fines, coke dust, limestone | supported | 25_works.md item 3 | - |
| st_furnace st3.text/in/out/labels | hot blast 900-1,350, over 2,000 °C, gas reduces and melts; softening zone | supported | 30_furnaces.md "900 to 1,350 °C ... exceeds 2,000 °C" | - |
| st_furnace st4.text | clay plug drilled, couple of hours, slag held back by a wall | supported | 30_furnaces.md "for one to four hours" and wall across the channel | - |
| st_furnace st4.out | 1,500 °C, 4-5 % C, 12,000 t/day | supported | 30_furnaces.md:13, :19, :35 | - |
| st_furnace st4 label Taphole | drilled open, later plugged with clay | supported | 30_furnaces.md casthouse; 100_plant_iron.md:130-131 | - |
| st_furnace st5.in | up to a few hundred tonnes a wagon | supported | 25_works.md item 6 "up to 300 tonnes"; 100_plant_iron.md 380 t car | - |
| st_steel st6.text/in/out | scrap then iron, lance, 15-20 min, 1,300 to nearly 1,700, gas CO, O2 > 99 % | supported | 30_furnaces.md:67,73; 30_steelmaking_rolling.md:9,22 | - |
| st_steel st7.out | carbon down to 20 ppm | supported | 30_steelmaking_rolling.md:91 "carbon to 0.0020 wt% (20 ppm)" | - |
| st_steel st8.text/out | bottomless copper mould, thin skin, slabs 230-250 mm, 0.6-1.2 m/min | supported | 40_shaping.md:14 | - |
| st_steel st8 labels | slab about ten metres long; tundish; mould; strand | supported | 40_shaping.md strip simulator "10 metres long" | - |
| st_mill st9.in/out | 250 mm, about 1,200 °C; 250 to 35 to 2 mm | supported | 40_shaping.md "1,050 and 1,300 °C", "bar of 20 to 50 mm" | - |
| st_mill st9.out + boards | 19 mm at 1.1 m/s ... 2 mm at 10 m/s; "1 m/s after first stand" | supported | mass flow: 19x1.05 = 11x1.8 = ... = 2x10 = 20; 1.05 rounds to 1. Speeds themselves are illustrative (trial: 0.89 to 7.58 m/s) | - |
| st_mill st9 labels | roughing five passes; thinner runs faster; last stand ten times as fast | supported | 110_plant_steel.md:232 "5 or 7 passes"; boards 10/1.05 | - |
| st_mill st10.in | strip at nearly 900 °C | supported | data/unit_dimensions.csv finish 860; 110_plant_steel.md:246 917 | - |
| st_mill st10.out | coils of 20 to 35 t | supported | 30_steelmaking_rolling.md:132 "35 t"; web salzgitter-flachstahl.de coil weight table "1151 - 1250 20.8 26.3" (lower bound) | - |
| st_mill st10 label Coil | two metres across when full | supported | drawing 2.1 m; web Tata Steel outer diameter limit 2200 mm (search summary) | - |
| extra eaf labels | three electrodes, one per grid phase (AC furnace) | supported | 30_furnaces.md "Three graphite rods"; 110_plant_steel.md:280 "AC supply" | - |
| extra eaf labels | tap hole in the floor, slag stays behind | supported | 110_plant_steel.md:280 "eccentric bottom tapping" | - |
| extra st12 labels/more | shaft, pellets never melt, electrolysis, arc furnace, scrubber | supported | 80_coalfree.md hydrogen | - |
| extra st12.more Store | cavern lined with steel, tried in Sweden | supported | 80_coalfree.md HYBRIT; 60_co2...md:56 | - |
| 80_coalfree works-13 caption | route; electrolysis far away and larger | supported | 80_coalfree.md | - |
| 25_works works-run caption | one scale, 1.75 m people, three exaggerations | supported | describes the drawing | - |
| 30_furnaces works-4, works-12 captions; 40_shaping works-9 caption | process descriptions; works-12 = 20 s, works-7 = quarter minute | supported | 30_furnaces.md; code periods 19/0.95 = 20 s, 17/1.35 = 12.6 s | - |
| clips tap, ladlepour, slab captions | Russia 2007; steel shop 2011; US film 1936 | supported | walk/d_footage/credits.json | - |
| flows flowText coal/heat/water | coal route, heat reuse, water mostly in circles | supported | 30_furnaces.md, 80_coalfree.md CO2; 100_plant_iron.md:20 "up to 40 uses"; 110_plant_steel.md:228 "97% recirculation" | - |
| flows gas labels | converter gas mostly CO, O2 above 99 %, hot blast up to 1,350, electricity tens of MW | supported | 30_furnaces.md:67,95; 30_steelmaking_rolling.md:156 105 kWh/t x ~4 Mt/yr = about 48 MW | - |
| flows remaining route labels | ore, sinter, coke, scrap, liquid steel, water labels | supported | match prose and drawing | - |
| extra hood/lining/ring main/hearth/ladle/fume duct; other equipment labels | descriptive labels without numbers | supported | prose chapters 30, 40 | - |
