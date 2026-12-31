<p class="da-part">Part<strong>Water, storage and the rest</strong></p>

<h2 id="water" data-rail="Water">Falling water: the oldest power plant, and the quickest</h2>

A water power plant burns nothing and boils nothing. The sun has already done the hard work: it lifted water out of the sea and dropped it on a mountain. The plant sits in the way as the water runs back down.

How much electricity is in that? Three things decide it, and you can multiply them in your head. How far the water falls is called the **head** ($$H$$, in metres). How much water comes each second is the **flow** ($$Q$$, in cubic metres per second). Gravity pulls with 9.81. One cubic metre of water weighs 1,000 kg, so the power in kilowatts is

$$P = 9.81 \cdot Q \cdot H \cdot \eta$$

where $$\eta$$ is the share that the machine catches, about 0.9 for a large modern plant. A worked example: let one cubic metre of water, a tonne, fall 100 metres. That gives 981 kilojoules, or about 0.25 kWh after losses. It boils roughly two and a half litres of tea water. {% ref Eown %} That is little. This is why water power needs either a great deal of water or a great height, and best of all both.

Now the same sum for a giant. At Itaipu, on the border of Brazil and Paraguay, about 700 cubic metres of water per second go through a single machine and fall 118 metres. {% ref Eitaipu %} That is 9.81 × 700 × 118 = 810,000 kW in the water. At 90 % the generator would deliver about 730 MW; its rated power is 700 MW. {% ref Eitaipu Eown %} The formula is as simple as it looks.

### Two ways to catch a river

A **run-of-river plant** stands in the river itself. A low weir lifts the water by a few metres and the turbines take whatever the river brings, day and night. It can store almost nothing, so its output follows rain and snow melt. Most German plants on the Rhine, Inn, Danube or Lech are of this kind.

A **reservoir plant** has a dam high enough to keep weeks or months of water. The lake is a store of energy with a tap. The operator lets the water down when electricity is scarce. The dam therefore does two jobs: it creates the head, and it moves the energy from the wet season to the dry one.

### Through a dam, step by step

@@FIG id="e-dam" js="e_dam" kind="step by step" title="Inside a dam and its powerhouse" h="560" caption="Follow one drop from the lake to the river. The block is cut open along the water path. Sizes are those of a typical 100 m concrete dam, simplified and not one real plant; the turbine and generator are drawn larger than true. Blue is water, orange is what makes or carries electricity. Own drawing; sum with P = 9.81 × Q × H × efficiency."@@

Three of these parts deserve a second look, because their purpose is not obvious.

**The spillway is the dam's most important safety part.** A flood may bring many times the water that the turbines can swallow. If the lake ran over the crest of the dam where nothing is prepared for it, the falling water would dig away the foot. So there is a separate, armoured way down with its own gates. Itaipu's spillway can pass 62,200 cubic metres per second, 40 times the average flow of the nearby Iguaçu Falls. {% ref Eitaipu %}

**The draft tube is a widening pipe below the turbine.** Water leaves the turbine still moving fast, and speed is energy that would be lost in the river. As the pipe widens, the water slows down. The pressure directly below the wheel falls below that of the air outside, so the wheel is pushed from above and drawn from below. Without it, a plant with a small head would waste a good part of its water.

**The surge tank** is missing in the figure, because a turbine at the foot of its dam has only a short pipe. In the mountains the pipe can be kilometres long, and then the moving water becomes dangerous. Picture 2 km of pipe with water flowing at 5 metres per second. Each square metre of cross-section carries 2,000 tonnes, as much as a loaded goods train, at the speed of a cyclist. Slam a valve shut and that train has to stop at once. The pressure jumps by about 5 megapascals, as if 500 metres of water had been added on top, and the pipe may burst. {% ref Eown %} This is called **water hammer**; a mild form of it makes old house pipes knock. The cure is an open shaft near the end of the long tunnel. When the turbine closes, the water runs up the shaft, slows down and swings back. The valves also close slowly, over many seconds.

### Which turbine for which river

A turbine is a wheel that takes the push of the water and turns it into rotation. There are three main shapes, named after Lester Pelton, James Francis and Viktor Kaplan. The head decides which one fits.

- **Pelton**, for great height and little water. A nozzle turns the pressure into a free jet, and the jet hits cups on the rim of a wheel that turns in air. The cup is split down the middle and throws the water back almost the way it came. If the cup moves at about half the speed of the jet, the water drops out of it nearly standing still, which means that it has given up its energy. In Bieudron in Switzerland the water falls 1,869 metres. Each of three wheels makes 423 MW from only 25 cubic metres per second, at an efficiency of more than 92 %. {% ref Ebieudron %}
- **Francis**, for the middle. The wheel sits fully under water. Water comes in from the side all around, bends between curved blades and leaves downwards. Movable guide vanes around the wheel set the flow. The largest are at Baihetan in China, with 1,000 MW per machine {% ref Ebaihetan %} and a wheel 8.6 metres wide that weighs 353 tonnes. {% ref Ebairunner %}
- **Kaplan**, for little height and a lot of water. It looks like a ship's propeller, and its blades can be turned while running. That keeps it efficient when a river falls to a third of its usual flow. Laid flat inside a streamlined housing it is called a **bulb turbine**.

The manufacturer Voith gives the limits of what it builds: Kaplan up to 90 metres of head, Francis up to 600 metres, Pelton up to 1,500 metres. {% ref Evoith %} The areas overlap, and there money, sand in the water and part-load decide.

@@FIG id="e-turbines" js="e_turbines" kind="move the sliders" title="Three wheels: which one fits this river?" h="560" caption="Set the head and the flow. The figure picks the usual turbine and gives the power at 90 % efficiency. The borders between the types are rounded (Kaplan below about 40 m, Pelton above about 500 m, Francis between); real ranges overlap, up to the limits stated by Voith. Source of the limits: Voith; power: own calculation."@@

### The quickest start of all

A coal plant has to heat thick steel slowly before it can work. In a water plant nothing is hot. Open the vanes and the wheel turns. The US energy agency EIA found that most American hydro turbines go from cold to full power in under ten minutes, combined-cycle gas plants in 1 to 12 hours, and almost all nuclear plants in more than 12 hours. {% ref Eeia45956 %} Pumped-storage plants, which are built for speed, are faster still: Goldisthal in Thuringia needs about 100 seconds from standstill to full power. {% ref Egold %} Dinorwig in Wales reaches 1,800 MW in about 16 seconds if its wheels are already spinning in air. {% ref Edinorwig %}

This also makes water the natural helper after a blackout. Most power plants need electricity to start: for pumps, fans, controls. A hydro plant needs only a little, to move the vanes and to feed the magnet of the generator, and a small diesel engine or battery can give that. Wehr, in the southern Black Forest, keeps a separate machine of around 4 MW for exactly this case. Its operator calls it a possible starting point for rebuilding the German system. {% ref Ewehr %} How the grid is brought back piece by piece from such an island is told in [the post on the electrical grid](/blog/2026/electrical-grid/#blackstart).

### The giants

At the end of 2025 the world had 1,269 GW of ordinary hydropower and 201 GW of pumped storage. Together they made 4,495 TWh in that year. {% ref Eiha %} It is still the largest renewable source of electricity.

@@FIG id="e-giants" js="e_charts:giants" kind="chart" title="The largest plants, by power and by yearly output" h="360" caption="Power in GW, output in TWh. Three Gorges and Baihetan: output in 2025. Itaipu: output in 2025. Medog: planned values, under construction since July 2025. Sources: China Yangtze Power, Itaipu Binacional through press reports, Wikipedia for the capacities, Wikipedia for Medog."@@

Three Gorges on the Yangtze has 22.5 GW, {% ref Etgd %} as much as 16 large nuclear reactors. In 2025 it made 95.7 TWh, 15 % more than the year before, and Baihetan, with 16 GW, made 60.1 TWh. {% ref Ecypc %} Itaipu has only 14 GW and still reached 72.9 TWh in 2025. {% ref Eitaipu25 %} The Paraná is a steadier river than the Yangtze, so its machines run at full load for a larger part of the year: 59 % against 49 %. {% ref Eown %}

The next one would outgrow them all. In July 2025 China began building on the lower **Yarlung Tsangpo** in Tibet, near Medog. There the river runs around a mountain in a great bend and falls about 2,000 metres. The plan is to send part of the water through tunnels of about 20 km under the mountain, with five power stations one after another. {% ref Emedog %} The International Hydropower Association gives an expected yearly output of 300 TWh, about three times Three Gorges. {% ref Emedog %} That is well over half of what Germany uses in a year. Planned capacity is 60 GW and the budget is put at 1 to 1.2 trillion yuan, about 140 to 170 billion dollars. {% ref Emedog Emedogcost %} These are plans. The river is called Brahmaputra further down, and India and Bangladesh fear for its water and its mud. Few details have been published.

The price of the giants is paid on the ground. For Three Gorges between 1.13 and about 1.4 million people had to leave their homes. {% ref Etgd %} A dam also holds back the sand and mud that feed the river banks below it. In warm lakes, plants rot under water and give off methane, which is why the climate figures for hydropower vary so widely (see [the comparison](#differ)).

### Europe, and why Germany has little

Norway is the hydropower country of Europe: 1,791 plants with 33.9 GW and 137.6 TWh in a normal year. Its lakes hold 87 TWh, half of the reservoir storage of Europe. {% ref Enorway %} Switzerland has 706 plants above 300 kW, with an expected 37.2 TWh a year, close to 60 % of its electricity. {% ref Ech %}

Germany had 5.4 GW at the end of 2025. In that very dry year they made 17.1 TWh, 24 % less than in 2024. {% ref Euba %} That covers about 3 % of consumption in most years. The reason is in the formula. North of the Alps the land is flat, so $$H$$ is missing. There are about 8,300 plants, 95 % of them smaller than one megawatt, while large ones make more than 90 % of the electricity. And most of the good places are taken: the environment agency puts the usable total at about 25 TWh a year, and up to 23 TWh have already been reached in good years. {% ref Eubawater %}

### Fish

A weir is a wall for a fish. Salmon want to go up to spawn, eels want to go down to the sea. A **fish ladder** or a small bypass stream helps those going up. Those going down follow the strongest current, and that leads into the turbine. An analysis of field studies at 122 sites found that on average 22.3 % of the fish passing through a turbine were killed or badly hurt. {% ref Efish Efish2 %} The spread is wide: long fish suffer more than short ones, and slowly turning wheels harm less than fast ones. Narrow screens in front of the intake with a bypass beside them are the usual remedy.

### The tide

The sea rises and falls twice a day, so one can build a dam across a bay. The gates let the flood in, close at high water, and as the sea falls outside, the water runs out through bulb turbines. La Rance in Brittany has done this since 1966, with 240 MW, an average tide of 8 metres and about 500 GWh a year. {% ref Erance %} Sihwa in South Korea is slightly larger, at 254 MW. {% ref Esihwa %} Tides can be predicted for centuries, but few bays have enough of them, and closing one off changes everything that lives in it.

{: .da-bridge}
A dam decides when the water falls. Add a pump, and it can also decide when the water rises, which turns the plant into a battery made of a mountain.

<h2 id="pumped" data-rail="Pumped storage">Pumped storage: a battery made of a mountain</h2>

Take two lakes, one above the other. When electricity is plentiful and cheap, pump water up. When it is scarce and dear, let it down through the turbine. That is the whole idea, and it has stored more electricity than anything else for a century.

In most plants pump and turbine are the same wheel. A Francis turbine turned backwards by its generator, which now works as a motor, pushes water up. This is a **pump-turbine**. Some older plants have a separate pump and turbine on one shaft. That costs more, and it changes over faster.

**Goldisthal** in Thuringia, in service since 2003 and 2004, is the largest in Germany: 1,060 MW from four pump-turbines, 302 metres of head and 103.3 cubic metres per second through each. {% ref Egold %} Put into the formula, the water carries 1,224 MW, so about 87 % arrives as electricity. {% ref Eown %} The upper lake holds about 13 million cubic metres, enough for around nine hours at full power. {% ref Egold %} Two of the four machines can change their speed, which lets them pump with exactly as much power as is left over. {% ref Egoldvoith %}

**Wehr** in the Black Forest is smaller in water and greater in height: 910 MW from 180 cubic metres per second and 625 metres. {% ref Ewehrrwe %} Its machine hall is a cavern 219 metres long and 35 metres high inside the mountain. {% ref Ewehr %} **Vianden** is in Luxembourg, but its cables lead into the German grid. It has eleven machines and about 1,300 MW. {% ref Evianden %} Plants in Luxembourg and Austria add 3.6 GW to the more than 6 GW inside Germany. {% ref Ebdew %}

What goes in does not all come out. Water rubs in the pipes, pumps and motors warm up, and the same happens on the way down. At best 80 % of the electricity comes back. {% ref Ebdew %} So a plant earns money only if the dear hour costs at least a quarter more than the cheap one.

@@FIG id="e-pumped" js="e_pumped" kind="move the sliders" title="One real day: when to pump, when to let go" h="600" caption="Prices are the real German day-ahead prices of Thursday, 28 May 2026, in quarter hours. The plant is a model with the size of Goldisthal: 1,060 MW both ways, 9 hours of water, 80 % of the electricity returned, upper lake one third full at midnight. Money is sales minus purchases, without grid fees or other costs. Below it: what all pumped storage in Germany really did that day. Source: SMARD, Bundesnetzagentur; own calculation."@@

On that day in May the price stood at zero around midday, with solar power everywhere, and reached 468 euros per MWh in the evening. The German plants bought 41.5 GWh and sold 40.2 GWh. {% ref Esmard %} (The two do not give the efficiency, since the lakes held a different amount at the end of the day than at its start.)

All pumped storage in Germany holds a little over 135 GWh, {% ref Ebdew %} about two and a half hours of the country's average consumption. {% ref Eown %} That is good for a night and far too little for a week without wind. New plants are rare here, because they need a mountain, a second lake and the neighbours' consent. Elsewhere they are being built at record speed: 11.7 GW were added in the world in 2025, the most ever. {% ref Eihapress %}

{: .da-bridge}
A mountain is a fine battery, if you have one. The other kind comes on a lorry.

<h2 id="storage" data-rail="Batteries">Batteries: a power plant that comes on a lorry</h2>

A large battery makes no electricity. It moves it, from noon to evening, or from one second to the next. It counts as a power plant all the same, because for the grid it behaves like one: on command it delivers megawatts.

The smallest part is the **cell**. It has two electrodes with a liquid between them. While charging, lithium ions wander from one electrode into the other, and the electrons take the long way round through the cable. While discharging, both run back. In grid storage one electrode is today mostly made of lithium iron phosphate, called **LFP**. It stores a little less per kilogram than the cells of many cars, but it is cheap, lasts for thousands of cycles and catches fire less easily. A battery on a field may be heavy.

@@FIG id="e-battery" js="e_battery" kind="step by step" title="From one cell to the grid" h="540" caption="One 20-foot container of the common 5 MWh class, opened: 4,992 cells in 12 racks. The number of cells and the voltages follow a data sheet (Suntech STE-5ML); the drawing is simplified. The size of the station at the end is the one RWE is building at Hambach. Own drawing."@@

A container of the common size holds 4,992 cells and about 5 MWh. {% ref Esuntech %} RWE is setting up 128 battery containers at Hambach for 236 MW and 470 MWh. {% ref Ehambach %} A cell gives 3.2 volts of **direct current**, DC: it always flows the same way. The grid wants **alternating current**, AC, which changes direction 100 times a second. Between them stands the **inverter**, a box of very fast electronic switches that chop the direct current into pieces and shape them into a wave. It works in both directions, so the same box also charges.

This is the great difference from everything with a turbine. A steam or water plant has tonnes of spinning steel that carry the grid through the first moment of a fault. A battery has none. In exchange its inverter can change the power in a fraction of a second. Newer **grid-forming** inverters set the beat of the wave themselves and can copy the calming effect of the spinning steel; the grid post explains [why that matters](/blog/2026/electrical-grid/).

Two numbers describe a battery, and they are often mixed up. **Megawatts** say how quickly it can deliver, **megawatt-hours** how much is in it. A station with 100 MW and 200 MWh runs for two hours at full power. About 85 to 90 % of the electricity put in comes back out. {% ref Eenbw Eise %}

### The German boom

For years batteries in Germany stood mostly in cellars beside solar roofs. Now the large ones are catching up. The solar and battery association BSB counted about 5 GWh of new large storage in 2026 up to December, four times as much as in the same months of 2025. That roughly doubled the stock. {% ref Epvmag %}

| When | Large batteries in Germany | Counted by |
|---|---|---|
| early 2026 | 2.6 GW, 3.9 GWh | dena, energy agency {% ref Edena %} |
| June 2026 | 552 sites, 5.9 GWh | EnBW {% ref Eenbw %} |
| December 2026 | about 700 sites, about 10 GWh | BSB, RWTH Aachen {% ref Epvmag %} |

The counts are not fully comparable: "large" starts at 1 MW for some and at 1 MWh for others. With the nearly 3 million small ones at home, there are about 37 GWh. {% ref Epvmag %} The largest group in service, according to its owner Münch Energie, is at Leuna in Saxony-Anhalt, with 250 MW and about 500 MWh. {% ref Eleuna %}

Two things drive this. The price gap within a day is wide, as the day in May shows. And batteries became cheap: a complete system for the grid cost 140 dollars per kWh in 2025, 95 % less than in 2010. {% ref Eirena %} The fall is not a law of nature. In 2026 the price of the battery racks rose by 23 %. {% ref Ebnef %}

Requests for grid connections reach more than 700 GW. {% ref Edena %} That is a queue and no forecast: several investors ask for the same place, and asking is cheap. Commitments already given come to about 80 GW. {% ref Edena %} Even so, a battery of two or four hours does nothing for two dark weeks in January. For those one still needs something that can be stored by the month.

{: .da-bridge}
Water, wind, sun and batteries leave gaps, and a handful of smaller plant kinds help to fill them. Most of them are old acquaintances: a fire, steam and a turbine.

<h2 id="other" data-rail="The rest">Biogas, wood, waste and heat from below</h2>

**Biogas** is made by bacteria. Farmers fill maize silage, slurry and manure into a closed, warm tank without air. Within weeks bacteria turn a part of it into a gas that is about half methane, the same substance as natural gas. The gas collects under the rubber dome and feeds an engine much like that of a lorry, which drives a generator. The cooling water heats stables, houses or the tank itself. At the end of 2025 Germany had 9,315 such plants with engines, 6.8 GW together, {% ref Ebiogas %} and they made 27.7 TWh. {% ref Euba %} That is more than all German hydropower. About 40 % of the energy in the gas becomes electricity. {% ref Eise %} The gas can be kept for some hours, so many plants now have larger engines that run only when the price is high.

The weak point is land. Plants catch only a tiny share of the sunlight. A study of real sites puts crops grown for burning at 58,000 hectares for one TWh a year, against 2,000 hectares for solar panels on open ground. {% ref Elovering %} Slurry and kitchen waste do not have this problem, and there is only so much of them.

**Wood and other solid biomass** are burnt in a boiler like coal, only smaller: grate, steam, turbine. German plants made 10.0 TWh from it in 2025. {% ref Euba %} About a third of the energy becomes electricity, {% ref Eise %} so such a plant makes sense mainly where the heat is needed too. It counts as climate-friendly only as far as the wood grows back or would have rotted anyway.

**Waste** is burnt on a slowly moving grate at more than 850 °C, hot enough to destroy most poisons. {% ref Ebimschv %} The steam goes to a turbine, and very often to a heating network. The plants keep their steam cooler than coal plants do, because the smoke contains chlorine, which eats hot steel. So their electric efficiency is low. Counting power, steam and heat, German plants use about half of the energy in the rubbish. The plants for household waste can take about 19.6 million tonnes a year. {% ref Ewaste %} Making electricity is a by-product here. The first purpose is to get rid of the rubbish and to make it small and harmless; the filter house behind the boiler is usually larger than the boiler.

**Geothermal** plants take heat from the ground. In Germany it gets about 3 °C warmer with every 100 metres. {% ref Egeo %} Two holes are drilled a few kilometres deep. Hot water comes up through one, gives off its heat and goes down again through the other, or the ground would run dry. In volcanic countries such as Iceland the steam is hot enough to drive a turbine directly. In Bavaria the water has some 100 to 150 °C, which is too cool. There the heat boils another liquid that turns to vapour at a lower temperature, and that vapour drives the turbine. Because the heat is so mild, only about a tenth of it becomes electricity {% ref Ezarrouk %}; [the first part of this post explains why cooler heat gives less](#steam). Germany had 47 MW of electric geothermal power in June 2026, but 442 MW of heat, {% ref Egeo %} and the heat is what it is best at.

{: .da-bridge}
That was the last kind. Now all of them can stand side by side.

<h2 id="differ" data-rail="All compared">All plants side by side</h2>

Every plant in this post does one of three things. It turns a shaft with steam, hot gas, water or wind. It lets light push electrons directly. Or it gives back what was stored. Choose two or three kinds below and compare them.

@@FIG id="e-compare" js="e_compare" kind="choose and compare" title="Compare the plants" h="640" caption="Choose up to three kinds. Bars show one measure each, with a range where the source gives one. The bars rest on different bases, so compare them with care. CO2: median and range of the IPCC (2014) over the whole life, not the German fleet figures of the fire part. Cost: new plants in Germany in euro cents (Fraunhofer ISE, 2024), but water and geothermal are world averages of 2025 in US cents (IRENA). Share of the year at full power: ISE assumptions for new German plants for coal, gas and biomass; world averages of new plants for wind, sun, water and geothermal (IRENA); US reactors in 2025 for nuclear (EIA). The real German fleet in 2025 was lower, for example 10 % for solar and 19 % for wind on land, and reactors worldwide reached 79 to 84 %. Efficiency: ISE assumptions for new plants; water is turbine and generator alone; geothermal from Zarrouk and Moon (2014). Start: coal and gas from hot to cold, up to minimum load (Agora, 2017); nuclear and water to full power (EIA); where it says estimate, I have no source. Land: median of real sites, Lovering and others (2022)."@@

| Plant | What it uses | Comes out as | Typical size | Electric efficiency | Lifetime assumed |
|---|---|---|---|---|---|
| Lignite | brown coal | AC | 800 to 1,000 MW per site | 38 % | 40 years |
| Hard coal | coal | AC | 600 to 800 MW per site | 39 % | 30 years |
| Gas, combined cycle | natural gas | AC | 400 to 600 MW per site | 60 % | 30 years |
| Gas turbine alone | natural gas | AC | 200 MW | 40 % | 30 years |
| Nuclear | uranium | AC | 1,200 MW | 35 % | 45 years |
| Water | falling water | AC | under 1 MW to 22,500 MW | about 90 % | 30 to 80 years |
| Wind on land | wind | AC, through an inverter | 2 to 5 MW each | no fuel | 25 years |
| Wind at sea | wind | AC, through an inverter | whole parks of hundreds of MW | no fuel | 25 years |
| Solar field | light | DC, then an inverter | from 1 MW | no fuel | 30 years |
| Biogas | maize, slurry | AC | 0.5 MW | 40 % | 25 years |
| Wood | wood chips | AC | from 0.5 MW | 33 % | 25 years |
| Battery | electricity | DC, then an inverter | 1 to some 100 MW | about 90 % returned | 15 years |

Sizes, efficiencies and lifetimes are the assumptions for new plants in Germany by Fraunhofer ISE, {% ref Eise %} except water, where about 90 % is the turbine and generator figure used above and the lifetime comes from IRENA. {% ref Eirena %} The lifetimes are those used for the cost sum; many plants run longer. Efficiency matters where fuel costs money or makes CO2. Nobody pays for the wind that passes by.

### What comes out of the wall of the plant

Generators with a shaft make alternating current at a middling voltage; the machines at Goldisthal give 18,000 volts. {% ref Egoldvoith %} A transformer beside the building lifts that to as much as 380,000 volts for the long lines. Solar panels and batteries make direct current, at up to about 1,500 volts, and need an inverter first. Modern wind turbines stand between the two. Their generator makes alternating current with a frequency that follows the wind, so electronics turn it into direct current and then into clean 50 hertz.

### CO2 over the whole life

@@FIG id="e-co2" js="e_charts:co2" kind="chart" title="CO2 per kilowatt-hour, from mine to scrapyard" h="420" caption="Grams of CO2 equivalent per kWh, including building, fuel supply and operation. Bars: median of studies in the IPCC report of 2014. Dots: the value from the UNECE study of 2021. Sources: IPCC AR5 WG3 Annex III; UNECE through Our World in Data."@@

The gap between the two groups is much larger than the dispute within them. Coal is at about 820 grams and gas at 490; water, wind, sun and nuclear lie between 11 and 48. {% ref Eipcc %} The UNECE study from 2021 gives 970 for coal, 439 for gas, 52 for solar fields, 11 for wind on land and 5.6 for nuclear. {% ref Eunece %}

Hydropower is the strange one: 24 grams as the median, with single cases up to 2,200. {% ref Eipcc %} A deep, cold mountain lake gives off almost nothing. A shallow lake over a drowned rain forest can be worse than coal.

### Cost, and why one number is not enough

For a new plant in Germany, Fraunhofer ISE worked out these costs per kWh in 2024: solar fields 4.1 to 6.9 cents, wind on land 4.3 to 9.2, wind at sea 5.5 to 10.3, combined-cycle gas 10.9 to 18.1, lignite 15.1 to 25.7, biogas 20.2 to 32.5 and nuclear 13.6 to 49. {% ref Eise %} For new hydropower the world average in 2025 was 6.2 US cents, for geothermal 8.9. {% ref Eirena %}

These are costs per kilowatt-hour made **at any time**. A kWh at noon in June and a kWh on a still evening in January are different goods. Wind and sun are the cheapest source of energy and bring no promise about the hour. A gas turbine is dear per kWh and is paid for being there. The range for nuclear is so wide because almost all of its cost lies in building it: spread over many hours a year it is bearable, over few it is not.

### What each is good and bad at

| Plant | Strong at | Weak at |
|---|---|---|
| Coal | steady power, fuel can be piled up in the yard, heavy spinning mass | CO2, dirty smoke, slow to start |
| Gas | quick, needs little land, can fill long gaps | CO2, dear and imported fuel |
| Nuclear | very little CO2 and land, runs at full power for nine hours out of ten in the USA {% ref Eeiacf %} | dear and slow to build, waste, lives badly from few hours |
| Water | quick, cheap over a long life, starts after a blackout | needs mountains and rain, drowns valleys, blocks fish |
| Pumped storage | large, long-lived, gives spinning mass | needs a mountain, hours and not weeks |
| Wind | cheap, strong in winter | comes when it wants, seen from far away |
| Sun | cheapest, quickly built, fits on roofs | no output at night, little in winter, all at the same hour |
| Battery | reacts in a fraction of a second, stands anywhere | full or empty after a few hours, shortest life |
| Biogas, wood | can be stored, gives heat as well | dear, land or limited wood |
| Waste | solves another problem on the way | low efficiency, CO2 from plastic |
| Geothermal | steady day and night | electricity only where the ground is hot |

No row has only good entries. That is why no country runs on one kind of plant alone, unless, like Norway, it has been given both mountains and rain.

{: .da-bridge}
Each plant answers a different question: how cheap, how clean, how fast, how long. The grid needs all four answers in every second.
