<p class="da-part">Part<strong>Fire: coal and gas</strong></p>

<h2 id="coal" data-rail="Hard coal">The coal plant, step by step</h2>

A coal plant is a very large kettle. It burns coal to boil water, lets the steam push a wheel round, and the wheel turns a generator. The idea fits in one sentence. The size of the building comes from two facts: a kilogram of coal holds only so much heat, and less than half of that heat can be turned into electricity.

Start with one kilogram. Good hard coal, the black kind that now reaches Germany mostly by ship, gives off about 25 megajoules when it burns. That is 6.9 kilowatt-hours of heat (kWh, the unit on the electricity bill; one kWh keeps a 1,000-watt heater going for an hour). A very good plant turns 45 percent of it into electricity, so the kilogram becomes about 3.1 kWh, enough to bring some 30 litres of cold water to the boil in an electric kettle. Turned round: **one kWh takes about 320 grams of coal**, a good handful.

Now scale it up. This part uses a round example plant that delivers 1,000 megawatts (MW) to the grid at that efficiency. It needs 320 tonnes of coal every hour and 7,700 tonnes a day. A large German coal wagon carries at most 65 tonnes {% ref bWagon %}, so that is about 120 full wagons a day, three trains of 40. A real plant fits the picture: Datteln 4 on the Dortmund-Ems canal, with 1,052 MW net and in service since 2020, is listed with a demand of 360 tonnes an hour, and most of its coal comes by barge {% ref bDatWiki %}.

@@FIG id="plants-coal" js="coal" kind="step by step" title="From the coal heap to the chimney" h="560" caption="Follow the coal, then the steam, then the smoke. The drawing is simplified: distances are shortened and the machines are drawn larger than the buildings around them. Numbers are for a plant of 1,000 MW with 45 percent efficiency (own calculation); steam values are those of Neurath F and G. Source: NS Energy on Neurath, EPA on nitrogen oxide removal, own calculation."@@

### From the heap to the flame

The coal first goes on an open **stockyard**. The heap is a buffer: ships and trains arrive in lumps, the fire wants a steady stream. A heap of 300,000 tonnes would last our example plant about 39 days (own calculation).

Conveyor belts carry the coal into bunkers high up in the boiler house, and from there it drops into the **mills**. A mill is a slowly turning bowl with heavy rollers that crush the coal to a powder like flour. This matters because only the surface of a piece of coal can burn. Ground to dust, the same kilogram has thousands of times more surface, and a grain burns out in the second or two it spends flying through the flame. Hot air blows through the mill, dries the dust and carries it along a pipe to the burners. The hard coal unit RDK 8 in Karlsruhe has four such mills and can run on a single one when little power is needed, down to 15 percent of full load {% ref bPowRdk %}.

### The boiler

The **boiler** is a tower, square in plan, with a fire at the bottom. It has no kettle inside. Its walls *are* the kettle: thousands of steel tubes welded side by side, with water rushing up through them. At Neurath, among the largest, this building is around 170 metres high {% ref bNs %}, taller than Cologne Cathedral. Datteln 4 manages with about 110 metres {% ref bDatWiki %}. The boiler hangs from its roof, because a tower of steel that heats up by hundreds of degrees grows by tens of centimetres, and a hanging tower can grow downwards without breaking anything.

Fire is mostly air. Each kilogram of coal needs roughly 10 kilograms of it, so our plant draws in about 3,200 tonnes of air an hour (my estimate, from the usual rule of thumb for how much air each unit of coal heat needs, plus some spare air so that everything burns). Large fans push it in, preheated by the smoke on its way out.

As the hot gas climbs, it meets hanging bundles of tubes. In the walls, water turns to steam. In the first bundles, the **superheater**, the steam is heated further, far above boiling. In others, the **reheater**, steam that has already done some work comes back for a second warming. Near the top the gas has cooled enough to warm the incoming water. Every stage takes the heat it can use, so that as little as possible goes up the chimney.

### Why the steam has to be so hot

The newest boilers at Neurath, the units called F and G, were designed to send out steam at 600 °C and 272 bar {% ref bNs %}. A car tyre holds a little over 2 bar. At this pressure water no longer bubbles: above 221 bar, liquid and steam stop being two different things, and the water simply becomes thinner and thinner as it warms. Plants above that line are called *supercritical*.

The heat is worth the trouble because of a law of nature. An engine that turns heat into motion can never use all of it; some has to flow on into something cold. The upper limit depends only on the two temperatures, counted from absolute zero:

$$\eta_{\max} = 1 - \frac{T_{\text{cold}}}{T_{\text{hot}}} = 1 - \frac{305\ \text{K}}{873\ \text{K}} \approx 65\,\%$$

Here 873 kelvin is 600 °C and 305 kelvin is 32 °C, the cold end of the plant. Real plants reach 45 percent, because the water is warmed gradually and most of the heat goes in well below 600 °C. Hotter steam raises the limit. What stops the engineers is the steel, which at these temperatures slowly stretches under load, like toffee. RDK 8 runs at 600 °C and, after reheating, 620 °C, and reports 47.5 percent net efficiency {% ref bPowRdk %}, about as good as coal has become.

### The turbine

The steam now enters the **turbine**: a long shaft with rows of blades, each row a wheel. Between the moving wheels stand fixed rows that steer the steam onto the next wheel at the right angle. A pair of a fixed and a moving row is called a *stage*, and a large turbine has dozens. One stage alone could not do it: the steam would shoot through far too fast, and most of its energy would leave with it.

As the steam pushes, it loses pressure and swells, so the turbine is built in sections that grow larger:

| Section | Steam goes in | Steam comes out |
|---|---|---|
| High pressure | 272 bar, 600 °C | 58.7 bar, 356 °C |
| (back to the boiler for reheating) | 356 °C | 605 °C |
| Intermediate and low pressure | 605 °C | 0.048 bar, about 32 °C |

These are the design figures for Neurath F and G, published in 2008 while the units were being built {% ref bNs %}. One kilogram of steam fills about 13 litres at the entrance and about 26,000 litres at the end, two thousand times as much (own calculation from steam tables). That is why the last blades are more than a metre long while the first ones would fit in a hand.

### The cold end

Behind the last wheel sits the **condenser**, a steel box full of thin tubes with cold water inside. Steam touches the tubes and turns back into water. Because the water takes up almost no room, a near-vacuum forms, one twentieth of the pressure outside. This is a gift: the steam can fall much further, and the turbine gets more out of every kilogram. The water is pumped back to the boiler, warmed in steps on the way, and starts again. It is the same water, cleaned to extreme purity, going round for weeks.

The heat it gave up must go somewhere, and it is a lot: about as much energy as the plant sends out as electricity. Plants on large rivers can use river water. Others have a **cooling tower**. The warm cooling water rains down inside, a small part evaporates, and that carries the heat away. The hollow tower works as a chimney for moist air, which needs no fans but a great height: about 170 metres at Neurath {% ref bNs %} and 180 at Datteln {% ref bDatWiki %}. **The white cloud over a cooling tower is water vapour turned to droplets, and no smoke from the fire touches the water.** Our example plant evaporates in the order of 1,000 to 1,500 tonnes of water an hour (own estimate).

### Where the energy of a kilogram goes

@@FIG id="plants-balance" js="energy" kind="chart to switch" title="One kilogram of fuel, and where its energy goes" h="430" caption="Band width is energy. Switch between fuels to compare the shares. Typical modern plants without use of the waste heat; the split of the losses is an own calculation from efficiency and flue-gas temperature, rounded to whole percent, and differs from plant to plant."@@

In every plant without a town to heat, a very wide band goes to the condenser and out through the cooling tower. With coal it is as wide as the electricity. This is the price of the law above. The only way to rescue that heat is to use it as heat, which is the subject of a later section.

### Cleaning the smoke

What leaves the boiler at about 350 °C is mostly nitrogen from the air, with carbon dioxide, water vapour, fine ash and two harmful gases. Germany's large plants clean it in three steps.

1. **Nitrogen oxides (DeNOx).** They form in the flame, irritate the lungs and help make smog. A little ammonia is sprayed into the gas, which then flows through a honeycomb of catalyst. There the two react to plain nitrogen and water. It works between about 250 and 430 °C {% ref bScr %}, which is why the catalyst stands directly behind the boiler, before the gas has cooled. Together with well-adjusted burners it can take out more than 90 percent {% ref bScr %}.
2. **Dust.** In the **electrostatic filter** the gas flows between plates and wires at tens of thousands of volts. The ash grains become charged and stick to the plates, like dust to an old television screen. Every few minutes hammers knock the plates and the ash falls into hoppers. With 10 percent ash in the coal that is 32 tonnes an hour (own calculation). Much of it goes into cement and concrete.
3. **Sulphur (desulphurisation).** Coal contains sulphur, which burns to sulphur dioxide, the gas behind the acid rain of the 1970s and 1980s. In a tall washing tower a slurry of ground limestone rains through the smoke. Limestone, sulphur dioxide, oxygen and water become **gypsum**, the material of plasterboard. The design for Neurath F and G catches over 90 percent of the sulphur dioxide this way {% ref bNs %}.

For our plant with 0.8 percent sulphur in the coal, the washing uses about 8 tonnes of limestone an hour and yields nearly 14 tonnes of gypsum (own calculation from the chemistry). So a coal plant is also a quarry. German coal plants produced about 3.4 million tonnes of it in 2023, and it covers about half of what the country's gypsum industry needs. A study made for that industry expects 2.9 million tonnes in 2030 and only 0.2 million in 2045 {% ref bGips %}, so the makers of plasterboard now have to find a replacement.

The clean gas often leaves through the cooling tower, whose rising air lifts it high. This is done at Datteln 4 {% ref bDatWiki %}, and it is why some modern coal plants have no tall chimney at all.

### What cleaning does not catch

Carbon dioxide passes through all three steps. It is no impurity but the very product of burning carbon. Each kilogram of coal becomes about 2.4 kilograms of CO2, more than the coal weighed, because every carbon atom picks up two heavier oxygen atoms. Per kWh this makes about 755 grams at our example plant; RDK 8 states 740 {% ref bPowRdk %}. The average German hard coal plant is older: the environment agency puts it at 860 grams per kWh used, for 2025 {% ref bUba %}.

You can size your own plant here.

@@FIG id="plants-calc" js="calc" kind="calculator" title="A plant for a day: fuel, wagons, smoke" h="470" caption="Move the size and the hours. Fuel, train wagons and CO2 follow from heating value, efficiency and the emission factors of the German environment agency. Wagons of 60 t are for comparison only: lignite plants stand beside their mine and gas comes by pipe. Source: UBA March 2026, own calculation."@@

### Slow to wake

A coal plant dislikes being switched on. Its thick steel parts must warm slowly, or the inside grows faster than the outside and the metal cracks. After a night's rest (a *hot start*) a typical hard coal plant needs 2.5 to 3 hours, after a long weekend or more (a *cold start*) 5 to 10 hours {% ref bAgora %}. It is lit with oil or gas until the coal flame burns by itself. That was no problem when coal ran day and night. Beside wind and sun, which change by the hour, it is.
{: .da-bridge}
All this counts for the black coal that comes by ship. Germany's own coal is brown, and its plants had to be built around a wetter, poorer fuel.

<h2 id="lignite" data-rail="Lignite">Lignite: half water, next to the mine</h2>

**Lignite**, or brown coal, is younger than hard coal. It was never pressed as deep, and it is still soft, crumbly and wet: in the Rhineland 48 to 60 percent of it is water {% ref bNs %}. A kilogram gives only about 9 megajoules, roughly a third of hard coal. Nobody ships water across the world to burn it, so lignite plants stand beside their mine.

### Moving a landscape

Lignite in Germany lies under loose sand and clay, too soft for tunnels. It is dug from the top, in **open-cast mines**. Bucket-wheel excavators, more than 240 metres long and 100 metres high, move up to 240,000 cubic metres a day each {% ref bEpf %}. Most of what they move is not coal: in 2025 it took about five cubic metres of sand and clay for each tonne {% ref bDrweb %}. Belts carry the sand to the other side of the pit, where it fills the hole behind the excavators, so the mine wanders slowly through the land. Villages in its path had to go. Groundwater has to be pumped down below the floor of the pit for decades.

| Mining district, 2025 | Lignite | Sand and clay moved |
|---|---|---|
| Rhineland (RWE: Garzweiler, Hambach) | 38.3 million t | 195.6 million m³ |
| Lusatia (LEAG: Nochten, Reichwalde and others) | 34.6 million t | 193.3 million m³ |
| Central Germany (MIBRAG and others) | 11.5 million t | 39.3 million m³ |

The district figures come from the industry's statistics, as quoted by a trade site {% ref bDrweb %}. Together they are 84.4 million tonnes. Garzweiler alone yields 20 to 25 million tonnes a year, and falling {% ref bGarz %}. Hambach was dug up to 411 metres deep; its coal ends in 2029, and the hole is to become a lake {% ref bHam %}.

### What is different in the plant

The machine is the same as before, with three changes.

- **It eats far more.** Block K at Niederaußem, about 1,000 MW, burns some 850 tonnes an hour and makes over 2,500 tonnes of steam from it {% ref bNied %}. That is a loaded lorry every two minutes. The four units at Boxberg in Lusatia, 2,575 MW together, take about 65,000 tonnes a day at full load {% ref bBox %}: 1.05 kilograms per kWh.
- **It dries its fuel first.** The mills suck hot gas of the furnace itself through the coal, which drives the water out as the lignite is crushed {% ref bNs %}. The heat spent on that water is mostly lost.
- **It burns cooler and bigger.** The flame is around 1,200 °C {% ref bNs %}, and the extra water vapour makes more gas, so the furnace needs more room. The boiler houses of Neurath F and G are the 170-metre towers mentioned above.

With care even this fuel can be used well. Neurath F and G, 1,100 MW each and in service since 2012, state more than 43 percent {% ref bNeu %}; Boxberg's unit R, 675 MW, 43.7 percent {% ref bBox %}. The fleet average is lower. For 2025 the environment agency gives lignite **1,119 grams of CO2 per kWh** used, against 860 for hard coal and 394 for natural gas {% ref bUba %}.

@@FIG id="plants-co2" js="charts:co2" kind="chart" title="Carbon dioxide per kilowatt-hour" h="300" caption="Grams of CO2 per kWh of electricity used in Germany, 2025, preliminary. Only the burning in the plant counts, without mining, transport and methane leaks. The best new plants lie well below their fuel's average. Source: Umweltbundesamt, March 2026."@@

Lignite still made 67.2 TWh of net electricity in 2025, 3.9 TWh less than the year before {% ref bIse %}. It is cheap to dig, and the plants run for many hours. By law coal power in Germany ends in 2038 at the latest {% ref bEnbw %}; in the Rhineland RWE's last three large units are due to leave the market at the end of March 2030, with the option of holding them in reserve until 2033 at the latest {% ref bNeu bDeal %}.
{: .da-bridge}
Coal has to boil water because its ash would grind any engine to pieces. A gas burns clean enough to do without the detour, and that changes the whole machine.

<h2 id="gas" data-rail="Gas">Gas: the flame that turns the wheel itself</h2>

A **gas turbine** is a jet engine that stays on the ground. It sucks in air, squeezes it, burns gas in it and lets the hot, swollen gas push a set of blades. No water, no boiler. Three parts sit on one shaft.

@@FIG id="plants-gas" js="gas" kind="step by step" title="One flame used twice: the combined-cycle plant" h="560" caption="Steps 1 to 5 follow the air through the gas turbine, 6 to 11 the heat that is left. Drawn cut open and shortened; the number of blade rows is reduced. Values are those of a plant with a Siemens SGT5-9000HL gas turbine where the maker states them; temperatures marked as about are own estimates. Source: Siemens Energy 2021, own calculation."@@

### Squeeze, burn, push

The **compressor** at the front is a row of wheels like fans, each pressing the air a little tighter. In one of the largest machines, Siemens Energy's SGT5-9000HL, the air ends at 24 times normal pressure {% ref bHl %}. Squeezing heats it, as a bicycle pump gets warm: to nearly 500 °C (own calculation).

In the **combustor** natural gas is mixed into this air and burns. The pressure hardly rises. The gas gets hot and wants several times the space. The trick with the flame is to mix gas and air *before* they burn, with plenty of extra air. A flame with a hot heart would weld nitrogen and oxygen of the air together into nitrogen oxides.

Then the gas shoots through the **turbine**, four rows of blades, and drives them. Large industrial machines have been designed for about 1,500 °C at the entrance since the 1990s {% ref bOsti %}. A little under half of the power the turbine makes goes straight back down the shaft to drive its own compressor (own calculation). The rest, 593 MW in this machine, turns the generator {% ref bHl %}.

### Blades in a fire hotter than their melting point

Nickel, the main metal of the blades, melts at 1,455 °C. The gas around them is hotter. At the same time they spin at 3,000 turns a minute, and at a radius of 1.3 metres every kilogram of blade pulls outwards with the weight of 13 tonnes (own calculation). Three things keep them alive:

- **Air inside.** Some air from the compressor, already "cool" at a few hundred degrees, is led through narrow winding channels in the hollow blade.
- **Air outside.** It leaves through rows of tiny holes and lies over the blade as a thin film between metal and flame {% ref bBlade %}.
- **A ceramic coat and special metal.** A coat of ceramic, a fraction of a millimetre thick, holds back more heat. The front blades are cast so that the metal has no weak boundaries between crystals, in the best case as one single crystal.

@@FIG id="plants-blade" js="gas:blade" kind="try it" title="How a blade survives" h="430" caption="Switch the three protections on and off and watch the metal temperature. A simple heat balance for one spot on a first-row blade, own model with assumed values: gas 1,500 °C, cooling air 450 °C. It shows the order of the effects and is no design calculation."@@

### Using the flame a second time

The gas leaves the turbine at 670 °C {% ref bHl %}. That is hotter than the steam in the best coal plant. Letting it blow away would waste more than half of the fuel, and this is what a simple gas turbine does: alone it reaches about 43 percent {% ref bHl %}.

In a **combined-cycle plant** (in German *GuD*, gas and steam) the exhaust flows through a **waste-heat boiler**, a tall box full of tubes without any fire of its own. It makes steam at up to about 600 °C, and the steam drives a second turbine. From there on everything is as in the coal plant: condenser, pump, back to the boiler. The gas leaves the chimney at around 80 to 100 °C.

Add it up for 100 units of heat in the gas. The gas turbine makes 43 of electricity. Of the 57 that are left, the steam part turns about 21 into electricity. Together that is 64, the figure the maker states for a plant of 880 MW with this machine {% ref bHl %}. The deeper reason is the formula above. The combined plant takes its heat in at around 1,500 °C and gives it off at 30 °C, a far taller waterfall than steam alone can use.

### Real plants

| Plant | Power | Efficiency | What is special |
|---|---|---|---|
| Irsching 4, Bavaria | 578 MW in the test | 60.75 % | world record, May 2011 {% ref bIrs4 %} |
| Lausward "Fortuna", Düsseldorf | about 600 MW | about 61.5 % | also up to 300 MW of district heat {% ref bH8 %} |
| Irsching 6, Bavaria | 300 MW | not a goal | gas turbine alone, only for emergencies in the grid, since 2023 {% ref bIrs6 %} |
| Kiel coastal power plant | 190 MW | about 45 % | 20 gas engines, plus 192 MW of heat {% ref bKiel %} |

A plant like Fortuna burns, at full load, about 98,000 cubic metres of natural gas an hour, what fifty well-used family houses need for heating in a year (own calculation, 2,000 cubic metres per house). It emits about 330 grams of CO2 per kWh, less than half of the best coal plant. Two reasons add up: methane holds more hydrogen and less carbon for the same heat, and the plant is more efficient. Gas that leaks unburnt on its way is a strong greenhouse gas itself and is not in this figure.

### Quick to wake

@@FIG id="plants-start" js="charts:start" kind="chart" title="From standstill to power" h="380" caption="Time from start to minimum load for the plant types most common in 2017, as ranges. Hot start: standing for less than 8 hours. Cold start: more than 48 hours. Source: Agora Energiewende and Fichtner 2017, table 1."@@

A gas turbine alone is usually ready in 5 to 11 minutes (some large ones need up to half an hour), while a combined-cycle plant has to warm its steam part first {% ref bAgora %}. Fortuna goes from zero to full power in about 40 minutes after a short stop {% ref bH8 %}.

This makes gas the partner of wind and sun. A plant that runs only for the few hundred hours when power is short is called a **peaker**. For it, low building cost counts more than efficiency, so it is often a gas turbine without a steam part. Another choice are **gas engines**, large relatives of a car engine. Kiel has twenty of about 9.5 MW each. They reach full power in under five minutes, and when little is needed some simply stay off while the others run at their best point {% ref bKiel %}.

### Heat and power together

In Kiel the engines' heat warms homes. About 45 percent of the fuel becomes electricity and another 45 percent hot water for the city's pipes {% ref bKiel %}. This is **combined heat and power** (CHP, German *KWK*). In a steam plant it costs something: hot water for heating at 90 °C needs steam taken out before the last wheels, so the plant loses some electricity and gains several times as much heat. Fortuna uses about 85 percent of its gas this way {% ref bH8 %}. Two limits remain. Heat travels only some tens of kilometres, so the plant must stand near a town, and nobody needs heating in July. Kiel helps itself with a tank of 30,000 cubic metres of hot water that holds about 1,500 MWh {% ref bKiel %}, so electricity and heat need not be wanted at the same hour.

### And oil

**Oil** can do everything gas does, in turbines, engines and boilers. It is dear, and dirtier: light heating oil gives 74 kilograms of CO2 per gigajoule, gas 56 {% ref bUba %}. Its strength is that it stands in a tank next to the machine. So it survives as reserve, on islands and in the emergency diesel engines of hospitals.
{: .da-bridge}
Fast, clean of soot and twice as good as old coal, a gas plant still blows its carbon into the air. The last question is whether that can be stopped.

<h2 id="exhaust" data-rail="Without CO2?">Burning without the carbon</h2>

There are two ways: catch the CO2 after the fire, or burn something without carbon.

### Catching it

In **carbon capture** the cooled smoke passes through one more washing tower. The liquid in it, water with amines (relatives of ammonia), grabs CO2 while cool and lets go of it when heated. The pure CO2 is then compressed to a dense fluid and piped to a store deep under ground or sea.

Letting go needs heat, taken from the steam that would otherwise drive the turbine. The US energy laboratory NETL has worked this out for new plants with 90 percent capture. A hard coal plant falls from 40.3 to 31.5 percent, a combined-cycle gas plant from 53.6 to 47.7 {% ref bNetl bNetlg %}. (American figures use a different heating value and look lower than European ones; the drop is what counts.) For the same electricity the coal plant must then burn 28 percent more coal, the gas plant 12 percent more gas. Boundary Dam in Canada, the first large coal unit with capture, makes 160 MW at the generator and has 110 left for the grid {% ref bBd %}.

### Burning hydrogen

**Hydrogen** burns to water. It suits a gas turbine in principle, with three catches.

- A cubic metre holds less than a third of the energy of natural gas {% ref bH2 %}. Pipes, valves and burners must pass three times the volume. It also means that mixing in half hydrogen by volume saves only about 24 percent of the CO2 (own calculation).
- Its flame runs about ten times as fast, roughly 3 metres a second against 0.3 {% ref bH2 %}. It can jump back into the burner where gas and air are mixed. So the burners have to be designed anew.
- It must first be made. Splitting water with green electricity keeps about 70 percent of the energy, and the plant turns 60 percent of that back into power. Four kWh out of ten survive (own calculation with assumed round values; published estimates of the whole round trip range from about 2 to 5 kWh out of ten {% ref bRound %}). That is poor for every day and may be acceptable for two dark, windless weeks in January.

A plant like Fortuna would need about 29 tonnes of hydrogen for each hour at full power (own calculation).

### Where Germany stands

Germany wants new gas plants that can later change to hydrogen, to step in when wind and sun fall short. On 3 November 2026 the Federal Network Agency announced the first awards for subsidised plants, eleven in all. Ten went to RWE, LEAG and their subsidiaries. They get paid for 15 years for being ready, and must be available from 2031 {% ref bZdf %}. How often they will run, and when hydrogen will reach them, is open.

### What comes out

Whatever the fire, the last machine is the same. The shaft turns at 3,000 revolutions a minute, 50 a second, and the [generator](#generator) on it makes three-phase alternating current of 50 hertz. The voltage at its terminals is some 20,000 to 30,000 volts, and a transformer beside the building lifts it to 380,000 for the long lines. Because these heavy shafts all turn in step with the grid, they also steady it: when demand jumps, their momentum gives the first push, before anyone opens a valve.
{: .da-bridge}
Every plant in this part makes its heat by breaking chemical bonds. The next one splits the atom's core instead, needs a millionth of the fuel, and then boils water like all the rest.
