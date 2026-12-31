<p class="da-part">Part<strong>Wind and sun</strong></p>

<h2 id="wind" data-rail="Why a blade turns">Wind: why a blade turns</h2>

Every plant so far in this post boiled water or burned gas to push a turbine round. A wind turbine skips all of that. The air is already moving, because the sun heats the ground unevenly, and the machine only has to slow it down.

The simplest wind machine would be a paddle that the wind pushes along. It works badly: a paddle can never move faster than the wind behind it. A modern blade works like the wing of an aircraft. Its cross-section is rounded in front, sharp behind and curved on one side. Air streaming past it is bent off its course. The pressure on one side falls, the pressure on the other side is higher, and the difference pulls the blade sideways, across the stream. This pull is called **lift**. There is also **drag**, the friction that holds the blade back, but on a good blade the lift is far stronger {% ref ddoe %}.

The trick is what the blade "feels". Cycle on a calm day and you feel a headwind that you make yourself. A blade tip does the same. The wind comes from the front of the rotor, but the blade also races sideways through the air, so the air seems to come almost from ahead of it, along its path. The sum of the two is the **apparent wind**. Lift stands at right angles to the apparent wind. Because that wind comes in at a slant, the lift points mostly downwind (this part bends the blade and pushes against the tower) and a little forwards, in the direction of turning. That small forward part does all the work.

@@FIG id="d-lift" js="wind_lift" kind="model" title="What a blade feels, from root to tip" h="330" caption="A slice through the blade, seen from its tip. Move along the blade or change the wind. The apparent wind is the sum of the real wind (slowed to two thirds at the rotor, as in Betz's ideal case) and the blade's own motion. Lift is drawn at right angles to it, drag is left out. The rotor has the data of the IEA 15 MW reference turbine; the angle of attack is fixed at 6 degrees. Source: own calculation, NREL / IEA Wind 2020."@@

This also explains why blades are twisted. Near the hub a blade moves slowly and the air comes nearly from the front. At the tip it races, and the air comes almost edge-on. To meet the air at the same small angle everywhere, the blade has to be turned steeply at the root and lie almost flat in the plane of the rotor at the tip.

Lift can drive the blade faster than the wind itself. The ratio of the two is the **tip-speed ratio**: the speed of the blade tip divided by the wind speed. If the rotor turns too slowly, much of the air slips through between the blades without being used. If it turns too fast, each blade ploughs through the churned air of the one before, and drag eats the gain. For a rotor with three blades the best value is somewhere between 7 and 9 {% ref dnre diea %}. The 15 MW reference turbine that researchers of the International Energy Agency published in 2020 is designed for 9, with a tip speed of at most 95 metres per second {% ref diea %}. That is 342 km/h, at only 7.6 turns a minute.

**Why three blades?** One blade would be cheapest, but it needs a counterweight and shakes. Two blades catch almost as much wind as three, but a two-bladed rotor is easy to swing round when the blades stand upright and hard when they lie level, so it jerks every time the machine turns to follow the wind. With three blades that resistance is the same in every position. A fourth blade would add weight and cost and hardly any energy.

A blade that is pulled along by its own lift is a neat idea, but how much is there to win?
{: .da-bridge}

<h2 id="wind-power" data-rail="Power in the wind">How much power is in the wind</h2>

Think of the air that passes through the circle swept by the blades in one second. It is a cylinder of air: its base is the swept area $$A$$, its length is the wind speed $$v$$. It has a mass, and moving mass carries energy. Written out, the power in the wind is

$$P_{wind} = \tfrac{1}{2}\,\rho\,A\,v^3$$

where $$\rho$$ is the density of air, about 1.225 kg per cubic metre at sea level and 15 °C. Three things follow from this short line.

- **The size counts twice.** The area grows with the square of the diameter. A rotor twice as wide sweeps four times the area. This is the reason why turbines keep growing.
- **The wind counts three times.** Twice the wind speed brings twice as much air per second, and each kilogram carries four times the energy. Together that is **eight times the power**. A site with 8 m/s offers more than twice the power of one with 6 m/s.
- **Height helps.** The ground, trees and houses brake the wind. Higher up it blows faster and more steadily, so a tall tower pays.

A worked example. The average turbine that went into operation on land in Germany in 2025 had a rotor of 151 m, a hub at 146 m and a generator of 5.46 MW {% ref dwgy %}. Its rotor sweeps 17,900 square metres, about two and a half football pitches. In a wind of 8 m/s (a fresh breeze that moves small trees), 5.6 MW of wind flow through that circle {% ref down %}.

The machine cannot have all of it. To take all the energy it would have to stop the air, and then the air would pile up behind the rotor and no more could follow. If it hardly brakes the air, it hardly takes any energy. In between there is a best point: slow the air to **one third** of its speed. Then the rotor takes 16/27, or **59.3 %**, of the power in the wind. The German physicist Albert Betz published this in 1919, others found it at about the same time, and it holds for any shape of blade in an open stream {% ref dbet %}. The share that a real rotor takes is called its **power coefficient**. The design value of the 15 MW reference turbine is 0.489, or 49 % {% ref diea %}. After losses in bearings, gears, generator and converter about 44 % may reach the cable. So of our 5.6 MW about 2.5 MW become electricity, enough for 1,200 kettles of 2 kW {% ref down %}.

At 10.4 m/s our turbine reaches the full 5.46 MW. If the wind blows harder still, it must not take more, because the generator, the cables and the blades are built for this figure. It lets the surplus pass.

@@FIG id="d-power" js="wind_power" kind="model" title="One turbine, any wind" h="330" caption="Move the wind. Left: the rotor, seen from the side the wind comes from, turns at its true speed. Right: the electric power against the wind speed, and the wind's own power for comparison. Below rated wind the rotor follows the wind at a constant tip-speed ratio; above it the blades turn out of the wind (pitch) and hold the power. Formula: P = ½ ρ A v³ × 0.44, stopped at the rated power. The pitch angle is solved from a common textbook formula for the power coefficient, not from a maker's data. Data: WindGuard 2026 (average turbine of 2025), NREL / IEA Wind 2020 (15 MW)."@@

The curve has four parts, and every turbine has the same four.

| Wind speed | What the turbine does |
|---|---|
| below about 3 m/s | It idles. The wind has too little force to cover the machine's own needs. Around **3 m/s** it **cuts in** {% ref dves dnor %}. |
| 3 to about 10 or 11 m/s | Part load. Every bit more wind gives much more power. The blades stand at their best angle, and the speed of the rotor follows the wind. |
| about 11 to 25 m/s | Full load at the **rated power**. The blades turn a few degrees about their own length, so that they catch less lift. |
| above 25 m/s, a storm | **Cut-out.** The blades turn edge-on to the wind (feathering), lift disappears, and the rotor trundles to a halt or idles {% ref dves %}. |

The shut-down in a storm loses little energy, because such hours are rare. On a grid with many turbines the sudden stop is a problem of its own, so newer machines reduce their power step by step instead of stopping all at once. Vestas, for example, offers this high-wind operation as standard on its V172 {% ref dves %}.

Now we know what the rotor can take. The next question is how a turning hub becomes a current in a cable.
{: .da-bridge}

<h2 id="nacelle" data-rail="Inside the nacelle">Inside the nacelle: from slow turns to grid current</h2>

The house on top of the tower is called the **nacelle**. It is as large as a bus or, at sea, as a detached house. Everything that turns wind into electricity sits in it. The figure walks along the path of the energy, from the air to the cable.

@@FIG id="d-turbine" js="wind_turbine" kind="step by step" title="From the wind to the grid in twelve steps" h="440" caption="A geared turbine of the 5 to 7 MW class with the housing taken off. The order of the parts follows the Nordex N163 (gearbox, generator with converter and transformer in the nacelle). Shapes are simplified and the shafts are drawn thicker than they are. The slow side turns slowly, the fast side quickly, but the real ratio of about 1 to 100 is not shown. Sources: Nordex 2023, NREL 2009."@@

**The hub and the pitch drives.** The three blades are bolted to a cast-iron hub. Each stands on a large ring bearing and can be turned about its own long axis by an electric motor with a small gearbox and an emergency power supply {% ref dnor %}. This **pitch system** is the throttle and at the same time the main brake. If the grid fails, the blades turn out of the wind on stored energy, each by itself. The mechanical brake is only there to hold the rotor still for maintenance {% ref dnor %}.

**The gearbox.** Large rotors turn slowly, and generators like to turn fast. In the published 5 MW reference turbine of the American laboratory NREL, the rotor makes 12.1 turns a minute and the generator 1,174. Between them sits a gearbox with a ratio of 97 to 1 {% ref dnre %}. Why not turn slowly all the way? Power is turning force (torque) times speed. The slower the shaft, the greater the torque for the same power, and the size of a generator follows its torque. A fast generator is small and light. The price is a gearbox: heavy, full of oil, and expensive to change at 150 m above ground.

**Direct drive.** The other way is to leave out the gearbox and build a very large, slow generator with strong permanent magnets on a ring. This is common at sea, where every repair needs a ship. In the 15 MW reference design, a direct-drive machine, the generator alone holds 181 tonnes of iron, 9 tonnes of copper and 24 tonnes of magnets {% ref diea %}. Siemens Gamesa gives 500 tonnes for the nacelle of its 14 MW direct-drive turbine {% ref dsgr %}. Both designs are built, and neither has driven out the other.

**The generator and the converter.** Here is the point that sets a wind turbine apart from a coal, gas or nuclear unit. A large steam turbine turns at exactly 3,000 turns a minute, locked to the 50 hertz of the grid. A wind rotor must be free to turn faster and slower with the wind. So its generator gives alternating current whose **frequency goes up and down**. No grid could take that. The current first has to be rebuilt by power electronics, and there are two ways:

- **Full converter.** All of the current is turned into direct current and then cut into a clean 50 hertz alternating current. The generator is completely decoupled from the grid. The Vestas V172 with 7.2 MW works this way ("full scale") {% ref dves %}, and so do direct-drive machines.
- **Doubly fed generator** (DFIG). The outer, fixed winding is connected to the grid directly. Only the current of the turning winding runs through a converter, which adds the missing turns electrically. So only part of the power has to pass the electronics, which saves money and losses. The Nordex N163 works this way {% ref dnor %}.

**The transformer.** The generator and converter of the Nordex machine work at 950 volts {% ref dnor %}. At 5 MW that would mean more than 3,000 amperes, far too much for a long cable. A transformer lifts the voltage to the medium voltage of the wind farm, usually 20 to 36 thousand volts on land {% ref dnor %}, and the current falls in proportion. Then the power runs down the tower.

**Yaw.** A wind vane on the roof measures where the wind comes from. If the direction changes, electric motors with small cog wheels turn the whole nacelle on a toothed ring on top of the tower {% ref dnor %}. This happens slowly, with the full weight of the nacelle on the ring. The cables hang freely in the tower and can take a few twists. After that the turbine turns back and untwists them.

The same machine is built on a hill in Hesse and in the middle of the North Sea. What changes is the size, and what it stands on.
{: .da-bridge}

<h2 id="wind-size" data-rail="Land and sea">On land and at sea: sizes, foundations, building</h2>

@@FIG id="d-size" js="wind_sizes" kind="drawing to scale" title="How large they are" h="320" caption="All at the same scale. Reference 2009: NREL 5 MW design. Land 2025: average of the 958 turbines commissioned in Germany in 2025. Sea: Vestas V236 of the wind farm He Dreiht. For comparison Cologne Cathedral (157 m). Point at a turbine for its data. Sources: NREL 2009, WindGuard 2026, EnBW 2026."@@

In ten years the average new turbine on land in Germany doubled its power, from 2.7 MW in 2015 to 5.46 MW in 2025. Those approved in 2025 already average 6.3 MW, with hubs above 158 m {% ref dwgy %}. At sea it goes faster. The turbines commissioned in German waters in the first half of 2026 had on average 12.8 MW, a rotor of 213 m and a hub at 143 m {% ref doff %}. The hub is no higher than on land, because the sea is smooth and hardly brakes the wind.

The wind farm He Dreiht, about 90 km north-west of Borkum, was opened in September 2026. It has 64 turbines of 15 MW each, with rotors of 236 m {% ref denb %}. In a wind of 10 m/s about 540 tonnes of air pass through one such rotor **every second** {% ref down %}. One full turn takes about 8 seconds and at full power yields around 33 kWh, as much as four households use in a day {% ref down denb %}.

What does such a thing weigh? For the 15 MW reference turbine the figures are public {% ref diea %}:

| Part of the 15 MW reference turbine | Tonnes |
|---|---|
| One blade, 117 m long | 65 |
| Rotor and nacelle together | 1,017 |
| Tower | 860 |
| Monopile, the steel tube in the seabed | 1,318 |

**Foundations.** The wind pushes at the top of a tower more than 100 m high, so the foundation mainly has to stop the turbine from **tipping over**. On land that is done by weight and width: a round slab of reinforced concrete, buried so that only the ring for the tower can be seen. Published figures for one foundation run from 650 to 1,300 cubic metres of concrete, depending on turbine and ground {% ref dcor %}, plus roughly 100 to 200 tonnes of steel {% ref dmim %}.

At sea most turbines stand on a **monopile**, a single steel tube driven into the seabed. Those of He Dreiht are 70 m long, 9.2 m wide and weigh about 1,350 tonnes each. A floating crane drove all 64 of them in about three months {% ref dfou %}. Here the seabed holds the tube on all sides, like a post in the ground. In deeper water, lattice frames on several legs (jackets) take over, and beyond that floating platforms on anchor chains.

**How one is put up on land.** First come the road and a firm pad for the crane, then the foundation, which needs weeks to harden. The tower follows, ring by ring. After that the nacelle, often in several lifts, and the hub. The blades come last, one at a time, held level in a cradle, and are bolted to the hub at full height. This needs calm air. On a wind farm in Brandenburg with hubs at 179 m, built in 2025, three cranes of the 800-tonne class worked with a device that holds the blade steady with two propellers, and could go on in winds of up to 30 km/h {% ref dlie %}. The place with the best wind is therefore the place where the builders wait the longest.

**From sea to shore.** At sea the turbines hang on common cables in the seabed, the **inter-array cables**, like lamps on a chain. In He Dreiht these add up to about 100 km {% ref denb %}. They used to run to a transformer platform first. In the newest German farms they go at 66,000 volts straight to a **converter platform** {% ref dbor %}. There the alternating current becomes direct current, because a long cable for alternating current would spend much of its capacity on charging and discharging itself, fifty times a second. The platform for He Dreiht weighs about 12,300 tonnes on its upper part alone {% ref dall %}. From there the power runs 120 km under the sea and 110 km under land {% ref denb %}. Why direct current wins over long distances, and how the converters work, is told in the post on the grid, in the section on [high-voltage direct current](/blog/2026/electrical-grid/#hvdc).

**Wakes.** A turbine takes energy out of the air, so the air behind it is slower and full of eddies. This **wake** can be felt many rotor widths downwind. In the Danish wind farm Horns Rev the turbines stand seven rotor diameters apart. When the wind blows exactly along a row, the second turbine was measured to give about 38 % less than the first {% ref dlin %}. As the wind turns, the loss falls quickly {% ref dwak %}. Averaged over the year it is much smaller, but it is the reason why turbines stand hundreds of metres apart and why neighbouring wind farms at sea take wind from each other.

A big turbine in a good place is one thing. What does it bring over a whole year?
{: .da-bridge}

<h2 id="wind-year" data-rail="A year of wind">What a turbine yields in a year</h2>

The number on the turbine, 5.46 MW, is what it **can** give in strong wind. What it gives over the year is energy, in megawatt hours. The bridge between the two is the **capacity factor**: the energy of a year divided by the energy it would have made at full power for all 8,760 hours. The same thing is often given in hours, as **full-load hours**.

From 2015 to 2025, wind turbines on land in Germany reached on average 1,759 full-load hours a year, a capacity factor of 20.1 %. At sea it was 3,197 hours or 36.5 %, and for solar plants 965 hours or 11.0 % {% ref dise %}. These are averages of the whole fleet, old machines included, and after everything that is switched off when the grid is full.

The place makes the difference. I took ten years of hourly wind speeds from the weather archive ERA5 (2016 to 2025) and ran them through the same power curve for eight places.

@@FIG id="d-places" js="wind_places" kind="map and chart" title="The same wind turbine in eight places" h="440" caption="Capacity factor in per cent, before wakes, faults, ice, noise limits and shut-downs, so clearly above what a real farm feeds in. On land the average turbine of 2025 (5.46 MW, rotor 151 m, hub 146 m), at sea the 15 MW reference turbine (hub 150 m). ERA5 has a grid of about 30 km and does not see hills, so a good ridge in the south is better than shown here. Click a place to see how many hours a year each wind speed blows. Source: own calculation from ERA5 (Open-Meteo), 2016 to 2025."@@

The mean wind speed at hub height is about 8 m/s near Husum in the north and 5.1 m/s near Regensburg in the south. The calculated yield differs by a factor of two and a half {% ref down dera %}. That is the cube of the wind speed at work, softened because the turbine cannot use strong wind beyond its rated power. In the south, makers answer with a large rotor on a modest generator and with taller towers. In Bavaria the new turbines of 2025 had hubs at 163 m on average, in Schleswig-Holstein at 110 m {% ref dwgy %}.

At the end of June 2026, 29,248 turbines with almost 70 GW stood on land in Germany {% ref dwgh %}, and 1,764 turbines with 10.8 GW at sea {% ref doff %}. In 2025 they produced about 106 TWh on land and 26 TWh at sea {% ref dise %}. The year had an unusually weak spring for wind. In the first half of 2026 wind supplied 30 % of Germany's public net electricity {% ref dhal %}.

Wind blows more in winter, by night as well as by day, and comes in waves of a few days. The other great newcomer keeps an entirely different timetable.
{: .da-bridge}

<h2 id="solar" data-rail="Light in silicon">Sun: what light does in silicon</h2>

A solar cell has no moving parts, no steam, no flame. Light falls in and current comes out. It is the only large power source in this post that manages **without a generator**.

Light comes in small packets, called **photons**. Blue light has photons with much energy, red ones carry less, and invisible infrared less still. Silicon is a crystal in which every atom holds on to its neighbours with its outer electrons. In the dark these electrons are tied up in the bonds and cannot conduct a current. A photon with enough energy can knock one loose. It takes at least 1.12 electronvolts {% ref dsil %}, the **band gap** of silicon. An electronvolt is the energy an electron gains when it crosses a voltage of one volt. Photons with a wavelength longer than about 1,100 nanometres, in the infrared, carry less than that and pass straight through.

Where the electron has left, a gap remains in the bond. A neighbouring electron can slip into it, so the gap wanders, like the empty square in a sliding puzzle. This **hole** behaves like a positive charge. Left alone, electron and hole would soon meet again and turn back into heat. The art of the solar cell is to pull them apart in time.

That is done with a built-in slope for charges. One side of the silicon gets a trace of phosphorus, which brings one electron too many (**n-type**). The other gets a trace of boron, which has one too few (**p-type**). Where the two layers touch, electrons spill over and leave fixed electric charges behind. The result is an electric field that points one way only: the **p-n junction**. Electrons that get there are swept to the n-side, holes to the p-side. Connect the two sides with a wire, and the electrons take the way round through it. That is the current.

@@FIG id="d-cell" js="solar_cell" kind="step by step" title="From a ray of light to a current" h="370" caption="A cut through a cell. In reality the wafer is about 0.14 mm thick and the n-layer at the top less than a thousandth of a millimetre; it is drawn far too thick here so that it can be seen. This is the classic form with boron in the wafer. Most cells made today use an n-type wafer with the junction the other way round; the principle is the same. Sources: PVEducation, Fraunhofer ISE PV Report 2026."@@

One cell gives a bit more than 0.6 volts, no matter how large it is. The voltage is set by the material, the current by the area and the light. That is why many cells have to be connected in a chain.

**Why not 100 %?** Two losses cannot be avoided with a single material. About 19 % of the sun's energy comes in photons that are too weak for silicon. Of the stronger ones only 1.12 electronvolts can be used, and the rest shakes the crystal and becomes heat. That costs roughly another 33 % {% ref dsho %}. A third loss comes on top: a warm body that takes in light must also give some back, so some electrons and holes always find each other again. In 1961 William Shockley and Hans-Joachim Queisser worked out how to calculate what is left. With today's figures for sunlight the best possible material, with a band gap of 1.34 electronvolts, reaches **33.7 %** {% ref dtno %}. For silicon, with its own additional losses, the accepted limit is 29.4 % {% ref dric %}.

Real cells come remarkably close. The laboratory record stood at 28.13 % in April 2026 {% ref dlon %}. Modules on sale had 23.3 % on average, weighted by sales, with a range from 22.0 to 25.5 % {% ref dpvr %}. A module loses against a cell because of its frame, the gaps between cells, the glass and the wiring. To get beyond the limit one needs two materials on top of each other, one for the blue and one for the red part of the light. Such **tandem cells** of perovskite on silicon have passed 35 % in the laboratory {% ref dpvr %}.

@@FIG id="d-split" js="solar_split" kind="chart" title="Where the sunlight goes in a silicon module" h="90" caption="Shares of the energy of sunlight, rounded. The first two losses follow from the band gap. The rest is what remains between them and an average module of 23.3 %: recombination, voltage, reflection, frame and wiring. Sources: Shockley–Queisser article, Fraunhofer ISE PV Report 2026, own subtraction."@@

A cell makes 0.6 volts. The grid wants hundreds of thousands, and it wants them alternating.
{: .da-bridge}

<h2 id="solar-system" data-rail="Module to grid">From the module to the grid: direct current becomes alternating</h2>

What a solar cell gives is **direct current**: it always flows the same way, like that of a battery. The grid runs on alternating current that changes direction a hundred times a second (50 full waves). So every solar plant, from the balcony to the largest field, needs an **inverter**.

@@FIG id="d-grid" js="solar_grid" kind="step by step" title="From one cell to the grid" h="360" caption="The numbers are for a common 450 W module with 144 cut cells, 1.76 by 1.13 m, under full sun at 25 °C. The string of 26 is my own calculation for a plant with a limit of 1,500 volts and a coldest morning of minus 10 °C. In the step on the best operating point the curve is calculated from the module's data with the simple diode formula. Sources: Trina 2025, Fraunhofer ISE Fakten 2026."@@

**Module.** The example is a module of the 450 watt class. It has 144 cut cells and gives 44.6 volts and 10.1 amperes at its best point. It weighs 21.8 kg {% ref dtri %}. With a size of about two square metres, that is an efficiency of 22.5 % {% ref down %}.

**String.** Modules are plugged one behind the other, plus to minus, into a **string**. The voltages add up, the current stays the same. High voltage is welcome, because it keeps the current and the cable losses small. The limit for this module is 1,500 volts {% ref dtri %}. Cold matters here: a module gives **more** voltage when it is cold, so the number of modules is set by the coldest bright morning of the year. With minus 10 °C as the lowest cell temperature, 26 modules fit {% ref down %}.

**The best operating point.** A module can be run at any voltage between zero and its open-circuit value. With no load there is voltage but no current. In a short circuit there is current but no voltage. In both cases the power is zero. In between lies one point with the greatest product of the two, and it moves with every cloud and every degree. The inverter searches for it all the time, by changing the voltage a little and keeping what brings more. This is **maximum power point tracking**, or MPPT.

**Inverter.** Fast electronic switches chop the direct voltage many thousand times a second into pulses of changing width, first in one direction, then in the other. A coil smooths the pulses, and a sine wave of 50 hertz remains. New inverters pass on around 98 % of the power {% ref dfak %}. They watch the grid as well: they start in step with its rhythm and have to help hold its voltage.

**Transformer.** The current of a roof goes straight into the low-voltage grid of the street. A solar park needs a transformer first, which lifts the voltage to that of the regional grid.

**One more thing about heat.** Solar cells like light and dislike warmth. The module of our example loses 0.29 % of its power for each degree above 25 °C {% ref dtri %}. On a hot day, with cells at 60 °C, that adds up to about 10 % {% ref down %}. A cool, bright day in May can therefore beat a hot one in July.

Power under full sun is what the label says. How often is there full sun in Germany?
{: .da-bridge}

<h2 id="solar-year" data-rail="A year of sun">Tilt, direction and the year in Germany</h2>

A module catches most when the light falls on it at right angles. The sun, however, wanders. In Kassel, in the middle of Germany, it stands 62 degrees above the horizon at midday in June and only 15 degrees in December {% ref down %}. In winter the day is short, the light comes in flat and has a long way through the air, and clouds are frequent.

Not all light comes from the disc of the sun. A large part in Germany is **diffuse**: it comes from the whole sky, scattered by clouds and haze. A module makes electricity from this too, which is why there is output under a grey sky, only much less.

@@FIG id="d-yield" js="solar_yield" kind="model" title="What a module yields, by tilt, direction and month" h="330" caption="Yield per kilowatt of module power in Kassel (51.3° north). The sky is seen from the south-east. For every month and hour the position of the sun is calculated, and the mean beam and diffuse light of 2016 to 2025 is laid on the tilted plane. 15 % are taken off for heat, dirt, cables and inverter. No shade. Check: for Freiburg the same calculation gives 70 % for a wall facing south and 76 to 78 % for east and west roofs at 40°, against the best roof; Fraunhofer ISE has 71 % and 76 to 78 %. Source: own calculation, radiation from ERA5 (Open-Meteo)."@@

Three things can be learned from playing with it.

1. **The best is flat.** Facing south at 35 to 40 degrees gives most, about 1,080 kWh a year for each kilowatt of module power {% ref down %}. Fraunhofer ISE reckons with about the same for a new solar park facing south at a shallow angle {% ref dfak %}. But 20 degrees more or less costs only a few per cent.
2. **East and west are fine.** They lose about a fifth of the yearly yield, but deliver more in the morning and the evening, when people need power and the noon peak of all the others is missing.
3. **Winter stays weak.** A south roof in Kassel yields over five times as much in June as in December {% ref down %}. No tilt can heal this. A steep plane or a wall narrows the gap, at the cost of the summer.

Solar power therefore has a capacity factor of about 11 % in Germany {% ref dise %}. By the end of 2025, 107.6 GW were installed {% ref dpvr %}, more than wind on land and at sea together. In the first half of 2026 they fed in 43.2 TWh {% ref dhal %}. Wind and sun complement one another over the year: one is strong in winter, the other in summer.

**Roof or field?** A roof costs no land, and part of the power is used in the house. But each roof is a small job of its own, with scaffolding and an odd shape. In the field the same work is done a thousand times over, the modules are better cooled, and the plant is cheaper per kilowatt. About one megawatt fits on a hectare today {% ref dfak %}, which makes roughly a gigawatt hour a year, or the use of some 300 households {% ref down %}.

**Light on both sides.** Many new modules have glass at the back as well and use the light that the ground throws up. They are called **bifacial**. The maker of our example speaks of 10 to 20 % additional power, depending on the ground {% ref dtri %}. That is the upper end, for bright ground and a good height. Such modules can even stand upright like a fence, facing east and west, with peaks in the morning and the evening.

**Following the sun.** In large fields the rows can be turned about a long axis, from east in the morning to west in the evening. This **tracking** gives more energy and a broader day. In Germany the rows are often still fixed, while in sunny countries tracking is the rule.

All of these modules begin as sand, and nearly all of them come from one country.
{: .da-bridge}

<h2 id="solar-making" data-rail="How a cell is made">How a cell is made, and where</h2>

1. **Quartz to raw silicon.** Quartz (silicon and oxygen) is heated with carbon in an electric arc furnace to more than 1,500 °C. The carbon takes the oxygen away. What is left is silicon with a purity of 98 to 99 % {% ref dupm %}.
2. **Purifying.** That is far too dirty. The silicon is turned into a liquid, trichlorosilane, which can be distilled like brandy. After that it is turned back into solid silicon, now more than 99.9999 % pure {% ref dupm %}. This **polysilicon** takes a great deal of electricity.
3. **Growing a crystal.** The pieces are melted at over 1,400 °C. A thin seed crystal touches the melt and is slowly drawn upwards while turning. The atoms join on in the pattern of the seed, and a round bar grows, a single crystal {% ref dupm dcry %}.
4. **Sawing.** Wires set with diamond cut the bar into **wafers** {% ref dcry %}, today about 0.14 mm thick, not much more than a sheet of paper. One watt of module needs about 2 grams of silicon. In 2004 it took 16 {% ref dpvr %}.
5. **The cell.** The surface is roughened so that it reflects less. The p-n junction is made in a furnace with a gas that contains the doping atoms. A thin layer of silicon nitride gives the blue colour and swallows reflections. Fine silver lines are printed on as contacts {% ref dupm %}.
6. **The module.** The cells are soldered into chains, embedded in plastic film, laid under glass and pressed together under heat.

China has made itself the workshop for this. In 2023 it held more than 80 % of world capacity in **every** step of the chain, from polysilicon to the finished module {% ref dfak %}. For wafers and polysilicon, the International Energy Agency expects its share to be still above 80 % in 2030 {% ref detp %}. This is the reason why modules are so cheap, and also a dependence. Fraunhofer ISE calculates that an all-European module would cost about twice as much, some 10 cents more per watt {% ref dfak %}.

**The other way to use the sun: mirrors.** A **solar thermal** power plant makes no use of silicon. Hundreds or thousands of mirrors follow the sun and throw its light on one point at the top of a tower, or on long pipes. Molten salt or oil is heated there, boils water, and from then on everything is as in a coal plant: steam, turbine, generator. The advantage is the heat store. In Noor III in Morocco, with 150 MW and a tower of about 250 m, the hot salt keeps the turbine going for about seven hours after sunset {% ref dnoo %}. The drawback: mirrors can only focus direct sunlight. Under the hazy sky of Germany they are of little use, and even in sunny countries most new projects now use modules, more and more often with batteries.

Two very different machines, one shared feature: neither delivers what the grid needs without help.
{: .da-bridge}

<h2 id="converter-power" data-rail="What the grid gets">What comes out, and what it means for the grid</h2>

| Plant | What the machine itself makes | On the way to the grid |
|---|---|---|
| Coal, gas, nuclear, large hydro | alternating current, exactly 50 Hz, from a rotor locked to the grid | transformer |
| Wind, full converter | alternating current of changing frequency | to direct current, to 50 Hz, transformer |
| Wind, doubly fed | stator at 50 Hz, rotor current of changing frequency | converter for the rotor part, transformer |
| Wind far out at sea | as above | also through direct current in the sea cable |
| Solar cells | direct current | inverter, then transformer for larger plants |
| Solar thermal | alternating current, 50 Hz, from a steam turbine | transformer |

Almost all wind and solar power thus reaches the grid through **power electronics**. This has three consequences.

**There is no heavy rotor behind it.** In an old power plant hundreds of tonnes of steel turn in step with the grid. If a large plant fails, this mass gives up some of its motion in the first seconds and slows the fall of the frequency. This **inertia** comes free of charge. A solar cell has nothing that turns, and the heavy rotor of a wind turbine is hidden behind its converter. Most inverters today **follow** the grid: they measure its wave and add their current in step. Without a wave given by someone else, they switch off.

**Electronics can learn it.** A **grid-forming** inverter makes the wave itself and reacts at once when the frequency slips, provided it has some energy in reserve. In January 2026 the four German transmission grid operators began to buy such inertia, with grid-forming batteries as the first candidates {% ref dine %}. The technical requirements such units have to meet come from the association VDE FNN {% ref dfnn %}.

**The weather sets the output.** Wind and sun can be turned **down** in seconds, faster than any coal unit. Nobody can turn them up. A gigawatt of wind or solar capacity therefore says how much there can be at best, never how much there will be at six o'clock on a January evening. The gap has to be filled by storage, other plants, neighbours and users who can wait.

So the wind turbine and the solar cell save the fuel, and leave the question of the right moment to the rest of the system.
{: .da-bridge}
