---
layout: default
title: "How power plants work: coal, gas, nuclear, wind, sun and water, and the way to the socket"
description: "Coal, gas, nuclear, wind, solar and water power taken apart step by step: what happens inside, whether direct or alternating current comes out, how it is converted and brought into the grid, how many plants there are, how big they are and who builds them, in the world, China, Europe and Germany. The companion of the article on the electrical grid"
date: 2026-12-31
tags: [energy, power plants, electricity, engineering, Germany, China]
image: /assets/blog-thumbs/power-plants.webp
categories: [long-read]
read_time: 225
body_class: lr-page lr-page-plants
---
<article class="da en stl lr lr-plants" markdown="1" data-stations="off" data-rail="parts" data-lr-post="plants" data-brand="How power plants work" data-brand-sub="fire, atoms, wind, sun, water and the way to the socket · a long read" data-contact="https://www.linkedin.com/in/niklas-abraham-05983b247">

<p class="da-eyebrow">Blog · Long read · step-by-step drawings, maps and models</p>
<h1 class="da-title">How power plants work</h1>
<p class="da-lede" markdown="1">You switch on the kettle, and somewhere a coal mill, a reactor, a river or a gust of wind has to make up for it in the same instant. How a magnet and a coil turn motion into electricity, what happens inside a coal, gas and nuclear plant step by step, how a wind turbine, a solar panel and a dam do the same job without fire, how all of them join one common rhythm and reach your socket, and how many plants there are in the world, in China and in Germany, how big they are, where they stand, and who carries the load on a given day.</p>
<p class="da-meta">Written by an AI, published by Niklas Abraham · 31 December 2026 · about 225 minutes · 48 figures, 48 of them to play with · 216 sources</p>

<div class="da-note ai-note" markdown="1">
**This article was written by an AI.** Claude, an AI model from Anthropic, did the research, the writing and the code, and Niklas Abraham published it. Statements carry a tag that leads to their source. The drawings and simulators are simplified models, and the text says so where it matters. There may be mistakes, so check what you rely on at the source. If you find one, [message Niklas on LinkedIn](https://www.linkedin.com/in/niklas-abraham-05983b247).
</div>

**The question.** How does a power plant turn coal, uranium, water, wind or light into what comes out of the socket, and which plants actually do that work? This article begins with the one machine that nearly all plants share, the generator. Then it walks through the plants one after another: fire, the atom, wind and sun, water and storage. After that it follows the electricity over the lines into the house, and at the end it counts: the plants of the world, of China, of Europe and of Germany. No knowledge is needed to start, and each part can be read on its own.

**The short version.** Almost every power plant is a way of turning a shaft. Coal, gas and nuclear plants make heat, the heat makes steam or hot gas, and that pushes a turbine. Falling water and wind push theirs directly. On the shaft sits a magnet that turns inside coils of copper, and so a voltage appears. Only the solar cell does without any motion: light pushes the electrons themselves.

Heat can never be turned into electricity completely. A very good coal plant manages 45 %, the best gas plants, which use one flame twice, about 64 %. A coal plant of 1,000 megawatts needs 7,700 tonnes of coal a day. A nuclear plant is a steam plant with another source of heat, and its difficulty is that this heat goes on after it has been switched off. A wind turbine can take at most 59 % of the power in the wind, and twice the wind speed carries eight times the power. An average new solar module turns 23 % of the light into electricity.

All plants on the grid have to turn, or pretend to turn, in the same rhythm of 50 times a second. The wires store nothing worth mentioning, so what is used must be made at that very moment. Transformers raise the voltage up to 380,000 volts for the journey and lower it again to 230 volts for the socket. About 6 % is lost on the way.

In 2025 the world made 31,985 terawatt-hours of electricity, a third of it from coal. China makes a third of all electricity, and in that one year it added 533 gigawatts of new plants, mostly solar and wind, but also 78 gigawatts of new coal plants. Germany has 6.6 million solar installations, more than 32,000 wind turbines and a few dozen coal units. In 2026 wind and sun together made as much as 47 % of what the German grid used over the year. On 24 October it was more than all of it, on 4 December only 5 %. The rest of the system exists for days like that one.

<nav class="da-toc tb-toc" markdown="0">
<span class="lbl">Contents</span>
<span class="grp">Part I · One machine behind almost all of them</span>
<ol>
<li value="1"><a href="#kwh">Two words that get mixed up: power and energy</a></li>
<li value="2"><a href="#induction">A magnet, a coil and a voltage</a></li>
<li value="3"><a href="#generator">The generator in the power plant</a></li>
<li value="4"><a href="#steam">From heat to motion: the steam loop</a></li>
<li value="5"><a href="#acdc">Four roads to the same wave</a></li>
</ol>
<span class="grp">Part II · Fire: coal and gas</span>
<ol>
<li value="6"><a href="#coal">The coal plant, step by step</a></li>
<li value="7"><a href="#lignite">Lignite: half water, next to the mine</a></li>
<li value="8"><a href="#gas">Gas: the flame that turns the wheel itself</a></li>
<li value="9"><a href="#exhaust">Burning without the carbon</a></li>
</ol>
<span class="grp">Part III · Splitting atoms</span>
<ol>
<li value="10"><a href="#nuclear">What splitting an atom gives</a></li>
<li value="11"><a href="#nuclear-control">Why a reactor can be controlled</a></li>
<li value="12"><a href="#nuclear-pwr">A walk through a pressurised water reactor</a></li>
<li value="13"><a href="#nuclear-bwr">Boiling water reactors and other kinds</a></li>
<li value="14"><a href="#nuclear-fuel">From ore to a glowing pellet</a></li>
<li value="15"><a href="#nuclear-safety">The heat that cannot be switched off</a></li>
<li value="16"><a href="#nuclear-waste">What is left over</a></li>
<li value="17"><a href="#nuclear-germany">The German exit and taking a plant apart</a></li>
<li value="18"><a href="#nuclear-build">What a new one gives, and what it costs</a></li>
<li value="19"><a href="#nuclear-fusion">And fusion?</a></li>
</ol>
<span class="grp">Part IV · Wind and sun</span>
<ol>
<li value="20"><a href="#wind">Wind: why a blade turns</a></li>
<li value="21"><a href="#wind-power">How much power is in the wind</a></li>
<li value="22"><a href="#nacelle">Inside the nacelle: from slow turns to grid current</a></li>
<li value="23"><a href="#wind-size">On land and at sea: sizes, foundations, building</a></li>
<li value="24"><a href="#wind-year">What a turbine yields in a year</a></li>
<li value="25"><a href="#solar">Sun: what light does in silicon</a></li>
<li value="26"><a href="#solar-system">From the module to the grid: direct current becomes alternating</a></li>
<li value="27"><a href="#solar-year">Tilt, direction and the year in Germany</a></li>
<li value="28"><a href="#solar-making">How a cell is made, and where</a></li>
<li value="29"><a href="#converter-power">What comes out, and what it means for the grid</a></li>
</ol>
<span class="grp">Part V · Water, storage and the rest</span>
<ol>
<li value="30"><a href="#water">Falling water: the oldest power plant, and the quickest</a></li>
<li value="31"><a href="#pumped">Pumped storage: a battery made of a mountain</a></li>
<li value="32"><a href="#storage">Batteries: a power plant that comes on a lorry</a></li>
<li value="33"><a href="#other">Biogas, wood, waste and heat from below</a></li>
<li value="34"><a href="#differ">All plants side by side</a></li>
</ol>
<span class="grp">Part VI · From the plant to your socket</span>
<ol>
<li value="35"><a href="#way">The whole way, in nine steps</a></li>
<li value="36"><a href="#stepup">Up to 380,000 volts</a></li>
<li value="37"><a href="#sync">Joining a dance that is already going on</a></li>
<li value="38"><a href="#inverter">The inverter: building a wave out of switches</a></li>
<li value="39"><a href="#levels">Who feeds in at which height</a></li>
<li value="40"><a href="#socket">Down to the socket</a></li>
<li value="41"><a href="#kettle">What happens in the second you switch on the kettle</a></li>
</ol>
<span class="grp">Part VII · How many, how big, where</span>
<ol>
<li value="42"><a href="#numbers">What the world has built</a></li>
<li value="43"><a href="#numbers-plants">How many plants, and how big they are</a></li>
<li value="44"><a href="#numbers-china">China: everything at once</a></li>
<li value="45"><a href="#numbers-build">Who else is building what</a></li>
<li value="46"><a href="#numbers-europe">Europe: one grid, thirty recipes</a></li>
<li value="47"><a href="#numbers-germany">Germany, plant by plant</a></li>
<li value="48"><a href="#numbers-exit">The coal exit, where it stands</a></li>
<li value="49"><a href="#numbers-cover">Who carries the load</a></li>
</ol>
<span class="grp">Part VIII · At the end</span>
<ol>
<li value="50"><a href="#remember">What to remember</a></li>
<li value="51"><a href="#unsure">What is uncertain</a></li>
<li value="52"><a href="#sources">Sources</a></li>
</ol>
</nav>

<p class="da-part">Part I<strong>One machine behind almost all of them</strong></p>

<h2 id="kwh" data-rail="Power and energy"><span class="num">01</span>Two words that get mixed up: power and energy</h2>

Every number about power plants is one of two things, and the news mixes them up all the time. **Power** says how fast energy is flowing at this moment. It is measured in watts. **Energy** says how much has flowed in total. It is measured in watt-hours. Power is the speed on the dial of a car, energy is the distance on the odometer.

Take a kettle. The label on its base says something like 2,200 watts, or 2.2 kilowatts (kW). That is its power, and it is the same whether the kettle runs for a second or for an hour. Bringing one litre of water from 15 °C to the boil takes about 0.1 kilowatt-hours (kWh) of energy<sup class="oil-ref tb-ref"><a href="#r-aOwn" title="Own calculations of the parts on the machine and on the socket; the steps are given in the text">[own calculation]</a></sup>. The kettle needs a little under three minutes for it. A kettle with half the power would need twice as long and the same energy.

Power plants are the same thing with more zeros.

| Unit | Is | A picture of it |
|---|---|---|
| 1 kW, kilowatt | power, 1,000 watts | half a kettle |
| 1 MW, megawatt | power, 1,000 kW | about 450 kettles running at once |
| 1 GW, gigawatt | power, 1,000 MW | about 450,000 kettles; one large nuclear or coal unit |
| 1 kWh | energy | ten litres of water brought to the boil |
| 1 GWh | energy, 1 million kWh | a 1 GW plant for one hour |
| 1 TWh, terawatt-hour | energy, 1 billion kWh | a 1 GW plant for almost six weeks |

A sentence such as "the new wind farm has 1 GW" therefore tells you only how much it can deliver in its best moment. How much energy comes out in a year depends on how often that moment comes. A year has 8,760 hours, so a plant of 1 GW that never stopped would make 8.76 TWh. The share of this that a plant really makes is its **capacity factor**.

<figure class="lr-fig" id="plants-hours" data-lr="machine:hours" markdown="0"><header><span class="lr-title">One gigawatt, and what it makes in a year</span><span class="lr-kind">chart</span></header><div class="lr-stage" style="min-height:300px"></div><figcaption>Energy that 1 GW of each kind delivered in Germany in 2025, and the capacity factor behind it. Nuclear is shown for 2021, the last year in which the German units ran normally. The dashed line is a plant that never stops. Source: Fraunhofer ISE, January 2026; the step from per cent to TWh is my own calculation.</figcaption></figure>
In Germany in 2025, solar panels reached 10.1 % of their theoretical year, wind turbines on land 18.7 % and at sea 31.7 %. Lignite plants came to 53 %, gas plants to 26 % and hard coal to 20 %<sup class="oil-ref tb-ref"><a href="#r-aIse" title="Stromerzeugung in Deutschland im Jahr 2025, detailed slides (full-load hours, pages 51 and 52)">[Fraunhofer ISE 2026]</a></sup>. In 2021 the last nuclear plants reached 92 %<sup class="oil-ref tb-ref"><a href="#r-aIse" title="Stromerzeugung in Deutschland im Jahr 2025, detailed slides (full-load hours, pages 51 and 52)">[Fraunhofer ISE 2026]</a></sup>. The reasons differ. The sun sets, and the wind drops. A gas plant *could* run nearly all year, but it is switched on only when its electricity is worth more than its fuel. A low capacity factor can mean "cannot" or "need not", and the number alone does not say which.

This is why a country counts both. In GW it asks whether there is enough at seven in the evening in January. In TWh it asks where the year's energy came from.

{: .da-bridge}
So a plant is a machine that delivers power for a number of hours. Almost all of them do it with the same trick, found in 1831 with a magnet and a coil of wire.

<h2 id="induction" data-rail="Magnet and wire"><span class="num">02</span>A magnet, a coil and a voltage</h2>

Copper is full of electrons that are free to move. To make a current you only have to push them all the same way. A battery pushes with chemistry. A generator pushes with a moving magnet.

In 1831 Michael Faraday found that a magnet moved inside a coil of wire makes a current flow in the wire<sup class="oil-ref tb-ref"><a href="#r-aEia" title="Electricity explained: how electricity is generated">[EIA]</a></sup>. Hold the magnet still and nothing happens, however strong it is. The push comes from the **change** in the magnetism that passes through the coil. This is called **induction**, and as a rule it reads:

$$U = -N\,\frac{\Delta\Phi}{\Delta t}$$

$$U$$ is the voltage, the strength of the push. $$N$$ is the number of turns in the coil. $$\Delta\Phi / \Delta t$$ is how quickly the magnetism through the coil changes. More turns, a stronger magnet or a faster movement all give more voltage. The minus sign has a meaning too: the current that flows makes its own magnetism, and that works *against* the movement. You feel it as a brake. A generator with nothing connected to it spins freely, and the more current is drawn, the harder it is to turn. That resistance is the whole reason why a power plant needs fuel.

### Why it alternates

Now let the magnet turn instead of moving it in and out. When its north pole sweeps past the coil, the electrons are pushed one way. Half a turn later the south pole sweeps past, and they are pushed back. In between, for an instant, there is no push at all. Drawn over time, the voltage is a smooth wave that goes up, down and up again. That is **alternating current**, AC. Nobody had to invent the back and forth. It is what a turning magnet does by itself.

One full wave per turn, 50 turns per second: that is the 50 hertz in every European socket. It also means that the electrons in the cable of your kettle never arrive from the power plant. At 9.6 amperes in an ordinary household wire they shiver to and fro by a few thousandths of a millimetre<sup class="oil-ref tb-ref"><a href="#r-aOwn" title="Own calculations of the parts on the machine and on the socket; the steps are given in the text">[own calculation]</a></sup>. What travels from the plant is the push, and it travels at nearly the speed of light, as a knock runs through a long row of railway wagons although each wagon hardly moves.

### Why three coils

With a single coil, the power would drop to nothing twice in every turn and the shaft would be jolted a hundred times a second. So the coils are placed in three groups, each a third of a turn from the next. Each gives the same wave, one third of a cycle later than its neighbour. These are the **three phases**. When one is at zero, the other two are working, and the sum of their power is the same at every instant. The article on the grid shows [how the three waves add up and why three wires are enough](/blog/2026/electrical-grid/#phases).

<figure class="lr-fig" id="plants-generator" data-lr="generator" markdown="0"><header><span class="lr-title">Turn the generator by hand</span><span class="lr-kind">step by step</span></header><div class="lr-stage" style="min-height:520px"></div><figcaption>A generator seen from the end of its shaft, in the simplest form with one pair of poles and one coil per phase. Drag the slider to turn the rotor and watch the three voltages. The waves are calculated from the angle of the rotor. In a real machine each phase has many conductors spread over dozens of slots, and the gap between rotor and stator is much narrower.</figcaption></figure>
{: .da-bridge}
The machine in the drawing would fit on a desk. The one in a power plant works in the same way. It fills a hall, and its magnet is made with electricity.

<h2 id="generator" data-rail="The generator"><span class="num">03</span>The generator in the power plant</h2>

The turning part is the **rotor**, the ring of coils around it is the **stator**. It is the stator that delivers the electricity, because it stands still and thick bars can be bolted to it. In the large plants of this article the numbers look like this:

| Plant | Voltage at the generator | Turns per minute | Rating |
|---|---|---|---|
| Flamanville 3, France, nuclear | 23 kV | 1,500 | 2,000 MVA<sup class="oil-ref tb-ref"><a href="#r-aFla" title="Full steam ahead (turbine and generator data of Flamanville 3)">[NEI on Flamanville 3]</a></sup> |
| Neurath F, Germany, lignite | 27 kV | 3,000 | transformers for up to 1,100 MVA<sup class="oil-ref tb-ref"><a href="#r-aNeu" title="Transformers and line bay of Block F, Neurath power station">[KuLaDig: Neurath F]</a></sup> |
| Itaipu, Brazil and Paraguay, hydro | not given in my source | 90.9 or 92.3 | turbines of 715 MW<sup class="oil-ref tb-ref"><a href="#r-aIta" title="Data of the Itaipu units">[Itaipu]</a></sup> |

MVA, megavolt-ampere, is the size of the electrical machine: volts times amperes. It is a little larger than the megawatts of useful power, because some of the current only [swings back and forth to hold the voltage](/blog/2026/electrical-grid/#voltage).

### The magnet is an electromagnet

No permanent magnet of this size exists that you could also switch off. So the rotor carries a winding of its own, and a direct current through it turns the steel into a magnet. The device that supplies this current is the **exciter**. It is a small generator on the same shaft or a set of electronics beside it, and it is the plant's volume knob: more exciter current, a stronger magnet, a higher voltage. The turbine valve sets how much *power* goes out, the exciter sets the *voltage*.

It also explains an oddity. A plant whose exciter has no supply cannot make electricity, even with steam up. Most plants need [some electricity before they can make any](/blog/2026/electrical-grid/#blackstart).

### Why 3,000, 1,500 or 91 turns a minute

The grid runs at 50 waves a second, and the rotor has to match it exactly. A magnet with one north and one south pole gives one wave per turn. It must therefore turn 50 times a second, 3,000 times a minute. Put two pairs of poles on the rotor and every turn gives two waves, so half the speed is enough. The rule is

$$n = \frac{60 \cdot f}{p}$$

with $$n$$ in turns per minute, $$f$$ the frequency and $$p$$ the number of pole pairs. Because the rotor keeps step with the grid in this way, the machine is called a **synchronous generator**.

| Pole pairs | Turns per minute at 50 Hz | Used with |
|---|---|---|
| 1 | 3,000 | steam turbines in coal plants, gas turbines |
| 2 | 1,500 | steam turbines in large nuclear plants |
| 33 | 90.9 | the 50 Hz units of the Itaipu dam<sup class="oil-ref tb-ref"><a href="#r-aIta" title="Data of the Itaipu units">[Itaipu]</a></sup><sup class="oil-ref tb-ref"><a href="#r-aOwn" title="Own calculations of the parts on the machine and on the socket; the steps are given in the text">[own calculation]</a></sup> |

Why not always the fastest? Because of the turbine. Nuclear plants make cooler steam than coal plants and need far more of it for the same power, so the last wheel of the turbine has to be enormous. At Flamanville 3 its blades are 1.75 m long and the wheel, blades included, measures about 6.4 m across<sup class="oil-ref tb-ref"><a href="#r-aFla" title="Full steam ahead (turbine and generator data of Flamanville 3)">[NEI on Flamanville 3]</a></sup><sup class="oil-ref tb-ref"><a href="#r-aOwn" title="Own calculations of the parts on the machine and on the socket; the steps are given in the text">[own calculation]</a></sup>. At 1,500 turns the tips move at about 500 metres per second. At 3,000 it would be 1,000, and the force that pulls each blade outwards would be four times as large. Water in a river turbine is slow by nature, so its generator is slow, wide and full of poles.

A large generator is one of the most efficient machines ever built. It turns about 99 % of the shaft's work into electricity<sup class="oil-ref tb-ref"><a href="#r-aMel" title="Hydrogen-cooled turbine generators, data">[Mitsubishi Electric]</a></sup>. The remaining one per cent of a gigawatt is still 10 MW of heat inside a closed steel case, which is why large ones are cooled with hydrogen gas and with water flowing through the copper itself<sup class="oil-ref tb-ref"><a href="#r-aFla" title="Full steam ahead (turbine and generator data of Flamanville 3)">[NEI on Flamanville 3]</a></sup>.

{: .da-bridge}
So the generator wastes almost nothing. The great loss happens one step earlier, where heat has to become motion.

<h2 id="steam" data-rail="Heat to motion"><span class="num">04</span>From heat to motion: the steam loop</h2>

Coal, gas, uranium, wood, rubbish and hot rock have one thing in common: they give heat, and a generator wants to be turned. The usual go-between is water. Steam turbines make most of the world's electricity<sup class="oil-ref tb-ref"><a href="#r-aEia" title="Electricity explained: how electricity is generated">[EIA]</a></sup>.

The reason is that water swells enormously when it boils. If it is boiled in a closed vessel it cannot swell, and the pressure rises instead. Let the steam out through a ring of nozzles and it rushes against the blades of a wheel. All the rest of the plant is there to do this without a break, with the same water, round and round.

<figure class="lr-fig" id="plants-steam" data-lr="steam" markdown="0"><header><span class="lr-title">Once round the loop with a kilogram of water</span><span class="lr-kind">step by step</span></header><div class="lr-stage" style="min-height:540px"></div><figcaption>The loop that coal, nuclear, biomass and solar-thermal plants share, with the temperatures and pressures of the nuclear unit Flamanville 3. The fire is left open on purpose. Simplified: the real loop dries and reheats the steam on its way and warms the feedwater in several stages. Source: Nuclear Engineering International 2010; volumes from steam tables.</figcaption></figure>
### Why throw the heat away?

The strangest part of the loop is the **condenser**. After the turbine, the steam still carries most of the heat of the fire. The plant cools it with river water, sea water or a cooling tower and gives this heat away. It looks like madness. Why not send the steam straight back into the boiler?

There are two answers. The first is that a pump has to push it back in against the pressure of the boiler, and pushing steam back up would take at least as much work as the turbine has just gained. Water takes up so little room that the pump needs only a small part of it.

The second is that the turbine is driven by a *difference*. Steam flows because the pressure is high in front and low behind. When steam turns to water in a closed vessel it leaves almost nothing behind, a near vacuum. At Flamanville the pressure is 75 bar in front of the turbine and 0.046 bar behind it, less than a twentieth of the air around us<sup class="oil-ref tb-ref"><a href="#r-aFla" title="Full steam ahead (turbine and generator data of Flamanville 3)">[NEI on Flamanville 3]</a></sup>. On its way through, each kilogram of steam grows to about a thousand times its volume<sup class="oil-ref tb-ref"><a href="#r-aOwn" title="Own calculations of the parts on the machine and on the socket; the steps are given in the text">[own calculation]</a></sup>. The condenser pulls while the boiler pushes. If the steam left at normal air pressure instead, it would leave at 100 °C, and as the next section shows, about a quarter of the possible work would be lost.

### The limit nobody can beat

In 1824 the French engineer Sadi Carnot asked how much motion a given heat can yield at the very best. His answer depends on two temperatures only, that of the hot side and that of the cold side, both counted from absolute zero at −273 °C:

$$\eta_{\text{max}} = 1 - \frac{T_{\text{cold}}}{T_{\text{hot}}}$$

For the nuclear unit, 290 °C is 563 kelvin and the condenser at 31.5 °C is 305 kelvin. That gives a limit of 46 %. The real plant was designed for a little more than 38 %<sup class="oil-ref tb-ref"><a href="#r-aFla" title="Full steam ahead (turbine and generator data of Flamanville 3)">[NEI on Flamanville 3]</a></sup>. The rest is friction, leaks and heat that arrives at less than the top temperature. With steam leaving at 100 °C the limit would be 34 %.

So the way to a better plant is a hotter one. Karlsruhe's coal unit RDK 8 drives its turbine with steam at 600 and 620 °C and reaches 47.5 %<sup class="oil-ref tb-ref"><a href="#r-aRdk" title="The World-Class Coal Power Efficiency of Rheinhafen-Dampfkraftwerk Block 8">[POWER 2019]</a></sup>. Beyond that, the steel of the boiler tubes gives way. A gas turbine avoids the tubes by letting the flame itself blow against the blades, at up to 1,650 °C in the hottest machines<sup class="oil-ref tb-ref"><a href="#r-aTp2" title="MHPS&#x27;s T-Point 2 enters commercial operation with 60 Hz gas turbine">[Turbomachinery on T-Point 2]</a></sup>. Add a steam loop that uses its exhaust and you get the present record of 64.18 %, measured in 2024 at Keadby 2 in England<sup class="oil-ref tb-ref"><a href="#r-aKea" title="Most efficient combined cycle power plant (Keadby 2)">[Guinness 2024]</a></sup>.

<figure class="lr-fig" id="plants-carnot" data-lr="machine:carnot" markdown="0"><header><span class="lr-title">The hotter, the better: the limit and three real plants</span><span class="lr-kind">try it</span></header><div class="lr-stage" style="min-height:430px"></div><figcaption>Curve: Carnot's limit for the cold side you choose. Dots: real plants at the temperature with which the steam or gas enters the turbine. For the combined-cycle plant I assume 1,600 °C, since the operator's figure is not public. Source: Nuclear Engineering International, POWER, Guinness World Records; limit calculated.</figcaption></figure>
Move the cold side in the figure and you see why plants stand beside rivers and seas, and why a hot summer costs them power. At the same time, the heat that is thrown away is only useless for making electricity. At 60 to 100 °C it warms houses very well. Plants that let their steam out a little earlier and send it into a district heating network lose some electricity and gain far more usable heat.

{: .da-bridge}
Wind and water do not have this limit, since they are motion already, and sunlight on a solar cell needs no motion at all. This is why plants deliver their electricity in different forms.

<h2 id="acdc" data-rail="Which plant delivers what"><span class="num">05</span>Four roads to the same wave</h2>

**Direct current**, DC, always flows the same way, as from a battery. **Alternating current**, AC, turns round 100 times a second. The grid is AC for a practical reason: a [transformer](#stepup), the device that raises and lowers voltage with almost no loss, works only when the current keeps changing. Anything that wants to feed the grid must deliver AC with exactly the right rhythm. Some plants do this by nature. Others need an **inverter**, a box of electronic switches that builds the wave.

<figure class="lr-fig" id="plants-roads" data-lr="roads" markdown="0"><header><span class="lr-title">Five kinds of plant and their current</span><span class="lr-kind">compare</span></header><div class="lr-stage" style="min-height:430px"></div><figcaption>Choose a plant and follow the current from left to right. The little screens show the voltage as it is at each point. Drawn to show the shape of the wave; heights are not to scale.</figcaption></figure>
- **Steam, gas and water turbines** turn a synchronous generator. It delivers three-phase AC at the frequency of the grid. No electronics stands in the main path.
- **Wind turbines** turn with the wind, faster in a gale and slower in a breeze. A generator fixed to the grid's 50 Hz would not allow that. In the *full-converter* type, the generator makes AC of whatever frequency the wind gives, a rectifier turns it into DC, and an inverter makes clean 50 Hz AC from it. In the older *doubly-fed* type, the stator is connected directly to the grid and only about 30 % of the power passes through a converter, which feeds the rotor<sup class="oil-ref tb-ref"><a href="#r-aSie" title="Full-converter wind turbine technology (lecture slides, Iowa State University)">[Siemens 2014]</a></sup>. That saves money on electronics. The machine room of a wind turbine has [its own section](#nacelle).
- **Solar cells** have no moving part. Light knocks electrons loose and an electric field inside the cell pushes them all one way: DC from the start. An inverter does the rest.
- **Batteries** are DC as well, and need the inverter in both directions, to charge and to discharge.

| Plant | What it delivers at first | What stands before the grid |
|---|---|---|
| Coal, gas, nuclear, biomass | AC, 50 Hz, three phases | transformer |
| Hydro, pumped storage | AC, 50 Hz, from a slow generator with many poles | transformer |
| Wind, full converter | AC of varying frequency | rectifier, inverter, transformer |
| Wind, doubly fed | AC, 50 Hz from the stator, about 30 % through a converter | transformer |
| Solar | DC | inverter, transformer in large parks |
| Battery | DC | inverter, transformer in large ones |

Why does it matter how the wave is made? A heavy rotor that turns in step with the grid resists every change of rhythm by its sheer weight. An inverter weighs little and does only what its program says. The grid article explains [what that means for stability](/blog/2026/electrical-grid/#inverters).

{: .da-bridge}
That is the common frame. The next parts fill it in, one plant at a time, beginning with the oldest: something burns, and water boils.

<p class="da-part">Part II<strong>Fire: coal and gas</strong></p>

<h2 id="coal" data-rail="Hard coal"><span class="num">06</span>The coal plant, step by step</h2>

A coal plant is a very large kettle. It burns coal to boil water, lets the steam push a wheel round, and the wheel turns a generator. The idea fits in one sentence. The size of the building comes from two facts: a kilogram of coal holds only so much heat, and less than half of that heat can be turned into electricity.

Start with one kilogram. Good hard coal, the black kind that now reaches Germany mostly by ship, gives off about 25 megajoules when it burns. That is 6.9 kilowatt-hours of heat (kWh, the unit on the electricity bill; one kWh keeps a 1,000-watt heater going for an hour). A very good plant turns 45 percent of it into electricity, so the kilogram becomes about 3.1 kWh, enough to bring some 30 litres of cold water to the boil in an electric kettle. Turned round: **one kWh takes about 320 grams of coal**, a good handful.

Now scale it up. This part uses a round example plant that delivers 1,000 megawatts (MW) to the grid at that efficiency. It needs 320 tonnes of coal every hour and 7,700 tonnes a day. A large German coal wagon carries at most 65 tonnes<sup class="oil-ref tb-ref"><a href="#r-bWagon" title="Freight wagon catalogue: Falns 183, load table">[DB Cargo]</a></sup>, so that is about 120 full wagons a day, three trains of 40. A real plant fits the picture: Datteln 4 on the Dortmund-Ems canal, with 1,052 MW net and in service since 2020, is listed with a demand of 360 tonnes an hour, and most of its coal comes by barge<sup class="oil-ref tb-ref"><a href="#r-bDatWiki" title="Kraftwerk Datteln">[Wikipedia: Datteln]</a></sup>.

<figure class="lr-fig" id="plants-coal" data-lr="coal" markdown="0"><header><span class="lr-title">From the coal heap to the chimney</span><span class="lr-kind">step by step</span></header><div class="lr-stage" style="min-height:560px"></div><figcaption>Follow the coal, then the steam, then the smoke. The drawing is simplified: distances are shortened and the machines are drawn larger than the buildings around them. Numbers are for a plant of 1,000 MW with 45 percent efficiency (own calculation); steam values are those of Neurath F and G. Source: NS Energy on Neurath, EPA on nitrogen oxide removal, own calculation.</figcaption></figure>
### From the heap to the flame

The coal first goes on an open **stockyard**. The heap is a buffer: ships and trains arrive in lumps, the fire wants a steady stream. A heap of 300,000 tonnes would last our example plant about 39 days (own calculation).

Conveyor belts carry the coal into bunkers high up in the boiler house, and from there it drops into the **mills**. A mill is a slowly turning bowl with heavy rollers that crush the coal to a powder like flour. This matters because only the surface of a piece of coal can burn. Ground to dust, the same kilogram has thousands of times more surface, and a grain burns out in the second or two it spends flying through the flame. Hot air blows through the mill, dries the dust and carries it along a pipe to the burners. The hard coal unit RDK 8 in Karlsruhe has four such mills and can run on a single one when little power is needed, down to 15 percent of full load<sup class="oil-ref tb-ref"><a href="#r-aRdk" title="The World-Class Coal Power Efficiency of Rheinhafen-Dampfkraftwerk Block 8">[POWER 2019]</a></sup>.

### The boiler

The **boiler** is a tower, square in plan, with a fire at the bottom. It has no kettle inside. Its walls *are* the kettle: thousands of steel tubes welded side by side, with water rushing up through them. At Neurath, among the largest, this building is around 170 metres high<sup class="oil-ref tb-ref"><a href="#r-bNs" title="Neurath F and G set new benchmarks">[NS Energy 2008]</a></sup>, taller than Cologne Cathedral. Datteln 4 manages with about 110 metres<sup class="oil-ref tb-ref"><a href="#r-bDatWiki" title="Kraftwerk Datteln">[Wikipedia: Datteln]</a></sup>. The boiler hangs from its roof, because a tower of steel that heats up by hundreds of degrees grows by tens of centimetres, and a hanging tower can grow downwards without breaking anything.

Fire is mostly air. Each kilogram of coal needs roughly 10 kilograms of it, so our plant draws in about 3,200 tonnes of air an hour (my estimate, from the usual rule of thumb for how much air each unit of coal heat needs, plus some spare air so that everything burns). Large fans push it in, preheated by the smoke on its way out.

As the hot gas climbs, it meets hanging bundles of tubes. In the walls, water turns to steam. In the first bundles, the **superheater**, the steam is heated further, far above boiling. In others, the **reheater**, steam that has already done some work comes back for a second warming. Near the top the gas has cooled enough to warm the incoming water. Every stage takes the heat it can use, so that as little as possible goes up the chimney.

### Why the steam has to be so hot

The newest boilers at Neurath, the units called F and G, were designed to send out steam at 600 °C and 272 bar<sup class="oil-ref tb-ref"><a href="#r-bNs" title="Neurath F and G set new benchmarks">[NS Energy 2008]</a></sup>. A car tyre holds a little over 2 bar. At this pressure water no longer bubbles: above 221 bar, liquid and steam stop being two different things, and the water simply becomes thinner and thinner as it warms. Plants above that line are called *supercritical*.

The heat is worth the trouble because of a law of nature. An engine that turns heat into motion can never use all of it; some has to flow on into something cold. The upper limit depends only on the two temperatures, counted from absolute zero:

$$\eta_{\max} = 1 - \frac{T_{\text{cold}}}{T_{\text{hot}}} = 1 - \frac{305\ \text{K}}{873\ \text{K}} \approx 65\,\%$$

Here 873 kelvin is 600 °C and 305 kelvin is 32 °C, the cold end of the plant. Real plants reach 45 percent, because the water is warmed gradually and most of the heat goes in well below 600 °C. Hotter steam raises the limit. What stops the engineers is the steel, which at these temperatures slowly stretches under load, like toffee. RDK 8 runs at 600 °C and, after reheating, 620 °C, and reports 47.5 percent net efficiency<sup class="oil-ref tb-ref"><a href="#r-aRdk" title="The World-Class Coal Power Efficiency of Rheinhafen-Dampfkraftwerk Block 8">[POWER 2019]</a></sup>, about as good as coal has become.

### The turbine

The steam now enters the **turbine**: a long shaft with rows of blades, each row a wheel. Between the moving wheels stand fixed rows that steer the steam onto the next wheel at the right angle. A pair of a fixed and a moving row is called a *stage*, and a large turbine has dozens. One stage alone could not do it: the steam would shoot through far too fast, and most of its energy would leave with it.

As the steam pushes, it loses pressure and swells, so the turbine is built in sections that grow larger:

| Section | Steam goes in | Steam comes out |
|---|---|---|
| High pressure | 272 bar, 600 °C | 58.7 bar, 356 °C |
| (back to the boiler for reheating) | 356 °C | 605 °C |
| Intermediate and low pressure | 605 °C | 0.048 bar, about 32 °C |

These are the design figures for Neurath F and G, published in 2008 while the units were being built<sup class="oil-ref tb-ref"><a href="#r-bNs" title="Neurath F and G set new benchmarks">[NS Energy 2008]</a></sup>. One kilogram of steam fills about 13 litres at the entrance and about 26,000 litres at the end, two thousand times as much (own calculation from steam tables). That is why the last blades are more than a metre long while the first ones would fit in a hand.

### The cold end

Behind the last wheel sits the **condenser**, a steel box full of thin tubes with cold water inside. Steam touches the tubes and turns back into water. Because the water takes up almost no room, a near-vacuum forms, one twentieth of the pressure outside. This is a gift: the steam can fall much further, and the turbine gets more out of every kilogram. The water is pumped back to the boiler, warmed in steps on the way, and starts again. It is the same water, cleaned to extreme purity, going round for weeks.

The heat it gave up must go somewhere, and it is a lot: about as much energy as the plant sends out as electricity. Plants on large rivers can use river water. Others have a **cooling tower**. The warm cooling water rains down inside, a small part evaporates, and that carries the heat away. The hollow tower works as a chimney for moist air, which needs no fans but a great height: about 170 metres at Neurath<sup class="oil-ref tb-ref"><a href="#r-bNs" title="Neurath F and G set new benchmarks">[NS Energy 2008]</a></sup> and 180 at Datteln<sup class="oil-ref tb-ref"><a href="#r-bDatWiki" title="Kraftwerk Datteln">[Wikipedia: Datteln]</a></sup>. **The white cloud over a cooling tower is water vapour turned to droplets, and no smoke from the fire touches the water.** Our example plant evaporates in the order of 1,000 to 1,500 tonnes of water an hour (own estimate).

### Where the energy of a kilogram goes

<figure class="lr-fig" id="plants-balance" data-lr="energy" markdown="0"><header><span class="lr-title">One kilogram of fuel, and where its energy goes</span><span class="lr-kind">chart to switch</span></header><div class="lr-stage" style="min-height:430px"></div><figcaption>Band width is energy. Switch between fuels to compare the shares. Typical modern plants without use of the waste heat; the split of the losses is an own calculation from efficiency and flue-gas temperature, rounded to whole percent, and differs from plant to plant.</figcaption></figure>
In every plant without a town to heat, a very wide band goes to the condenser and out through the cooling tower. With coal it is as wide as the electricity. This is the price of the law above. The only way to rescue that heat is to use it as heat, which is the subject of a later section.

### Cleaning the smoke

What leaves the boiler at about 350 °C is mostly nitrogen from the air, with carbon dioxide, water vapour, fine ash and two harmful gases. Germany's large plants clean it in three steps.

1. **Nitrogen oxides (DeNOx).** They form in the flame, irritate the lungs and help make smog. A little ammonia is sprayed into the gas, which then flows through a honeycomb of catalyst. There the two react to plain nitrogen and water. It works between about 250 and 430 °C<sup class="oil-ref tb-ref"><a href="#r-bScr" title="Air Pollution Control Cost Manual, chapter Selective Catalytic Reduction">[EPA 2016]</a></sup>, which is why the catalyst stands directly behind the boiler, before the gas has cooled. Together with well-adjusted burners it can take out more than 90 percent<sup class="oil-ref tb-ref"><a href="#r-bScr" title="Air Pollution Control Cost Manual, chapter Selective Catalytic Reduction">[EPA 2016]</a></sup>.
2. **Dust.** In the **electrostatic filter** the gas flows between plates and wires at tens of thousands of volts. The ash grains become charged and stick to the plates, like dust to an old television screen. Every few minutes hammers knock the plates and the ash falls into hoppers. With 10 percent ash in the coal that is 32 tonnes an hour (own calculation). Much of it goes into cement and concrete.
3. **Sulphur (desulphurisation).** Coal contains sulphur, which burns to sulphur dioxide, the gas behind the acid rain of the 1970s and 1980s. In a tall washing tower a slurry of ground limestone rains through the smoke. Limestone, sulphur dioxide, oxygen and water become **gypsum**, the material of plasterboard. The design for Neurath F and G catches over 90 percent of the sulphur dioxide this way<sup class="oil-ref tb-ref"><a href="#r-bNs" title="Neurath F and G set new benchmarks">[NS Energy 2008]</a></sup>.

For our plant with 0.8 percent sulphur in the coal, the washing uses about 8 tonnes of limestone an hour and yields nearly 14 tonnes of gypsum (own calculation from the chemistry). So a coal plant is also a quarry. German coal plants produced about 3.4 million tonnes of it in 2023, and it covers about half of what the country's gypsum industry needs. A study made for that industry expects 2.9 million tonnes in 2030 and only 0.2 million in 2045<sup class="oil-ref tb-ref"><a href="#r-bGips" title="Gips wird knapp: wie der Kohleausstieg einen unsichtbaren Baustoff bedroht (figures of the gypsum industry association, BGR and RWI)">[ingenieur.de]</a></sup>, so the makers of plasterboard now have to find a replacement.

The clean gas often leaves through the cooling tower, whose rising air lifts it high. This is done at Datteln 4<sup class="oil-ref tb-ref"><a href="#r-bDatWiki" title="Kraftwerk Datteln">[Wikipedia: Datteln]</a></sup>, and it is why some modern coal plants have no tall chimney at all.

### What cleaning does not catch

Carbon dioxide passes through all three steps. It is no impurity but the very product of burning carbon. Each kilogram of coal becomes about 2.4 kilograms of CO2, more than the coal weighed, because every carbon atom picks up two heavier oxygen atoms. Per kWh this makes about 755 grams at our example plant; RDK 8 states 740<sup class="oil-ref tb-ref"><a href="#r-aRdk" title="The World-Class Coal Power Efficiency of Rheinhafen-Dampfkraftwerk Block 8">[POWER 2019]</a></sup>. The average German hard coal plant is older: the environment agency puts it at 860 grams per kWh used, for 2025<sup class="oil-ref tb-ref"><a href="#r-bUba" title="Entwicklung der spezifischen Treibhausgas-Emissionen des deutschen Strommix 1990 bis 2025, Climate Change 16/2026">[UBA 2026]</a></sup>.

You can size your own plant here.

<figure class="lr-fig" id="plants-calc" data-lr="calc" markdown="0"><header><span class="lr-title">A plant for a day: fuel, wagons, smoke</span><span class="lr-kind">calculator</span></header><div class="lr-stage" style="min-height:470px"></div><figcaption>Move the size and the hours. Fuel, train wagons and CO2 follow from heating value, efficiency and the emission factors of the German environment agency. Wagons of 60 t are for comparison only: lignite plants stand beside their mine and gas comes by pipe. Source: UBA March 2026, own calculation.</figcaption></figure>
### Slow to wake

A coal plant dislikes being switched on. Its thick steel parts must warm slowly, or the inside grows faster than the outside and the metal cracks. After a night's rest (a *hot start*) a typical hard coal plant needs 2.5 to 3 hours, after a long weekend or more (a *cold start*) 5 to 10 hours<sup class="oil-ref tb-ref"><a href="#r-bAgora" title="Flexibility in thermal power plants, table 1">[Agora 2017]</a></sup>. It is lit with oil or gas until the coal flame burns by itself. That was no problem when coal ran day and night. Beside wind and sun, which change by the hour, it is.
{: .da-bridge}
All this counts for the black coal that comes by ship. Germany's own coal is brown, and its plants had to be built around a wetter, poorer fuel.

<h2 id="lignite" data-rail="Lignite"><span class="num">07</span>Lignite: half water, next to the mine</h2>

**Lignite**, or brown coal, is younger than hard coal. It was never pressed as deep, and it is still soft, crumbly and wet: in the Rhineland 48 to 60 percent of it is water<sup class="oil-ref tb-ref"><a href="#r-bNs" title="Neurath F and G set new benchmarks">[NS Energy 2008]</a></sup>. A kilogram gives only about 9 megajoules, roughly a third of hard coal. Nobody ships water across the world to burn it, so lignite plants stand beside their mine.

### Moving a landscape

Lignite in Germany lies under loose sand and clay, too soft for tunnels. It is dug from the top, in **open-cast mines**. Bucket-wheel excavators, more than 240 metres long and 100 metres high, move up to 240,000 cubic metres a day each<sup class="oil-ref tb-ref"><a href="#r-bEpf" title="Rekultivierung im Rheinischen Braunkohlenrevier, Exkursionsführer Teil III: Tagebautechnik und Kraftwerke">[Rekultivierung III]</a></sup>. Most of what they move is not coal: in 2025 it took about five cubic metres of sand and clay for each tonne<sup class="oil-ref tb-ref"><a href="#r-bDrweb" title="Braunkohle">[Dr. Web 2026]</a></sup>. Belts carry the sand to the other side of the pit, where it fills the hole behind the excavators, so the mine wanders slowly through the land. Villages in its path had to go. Groundwater has to be pumped down below the floor of the pit for decades.

| Mining district, 2025 | Lignite | Sand and clay moved |
|---|---|---|
| Rhineland (RWE: Garzweiler, Hambach) | 38.3 million t | 195.6 million m³ |
| Lusatia (LEAG: Nochten, Reichwalde and others) | 34.6 million t | 193.3 million m³ |
| Central Germany (MIBRAG and others) | 11.5 million t | 39.3 million m³ |

The district figures come from the industry's statistics, as quoted by a trade site<sup class="oil-ref tb-ref"><a href="#r-bDrweb" title="Braunkohle">[Dr. Web 2026]</a></sup>. Together they are 84.4 million tonnes. Garzweiler alone yields 20 to 25 million tonnes a year, and falling<sup class="oil-ref tb-ref"><a href="#r-bGarz" title="Tagebau Garzweiler">[RWE Garzweiler]</a></sup>. Hambach was dug up to 411 metres deep; its coal ends in 2029, and the hole is to become a lake<sup class="oil-ref tb-ref"><a href="#r-bHam" title="Tagebau Hambach">[RWE Hambach]</a></sup>.

### What is different in the plant

The machine is the same as before, with three changes.

- **It eats far more.** Block K at Niederaußem, about 1,000 MW, burns some 850 tonnes an hour and makes over 2,500 tonnes of steam from it<sup class="oil-ref tb-ref"><a href="#r-bNied" title="Kraftwerk Niederaußem">[RWE Niederaußem]</a></sup>. That is a loaded lorry every two minutes. The four units at Boxberg in Lusatia, 2,575 MW together, take about 65,000 tonnes a day at full load<sup class="oil-ref tb-ref"><a href="#r-bBox" title="Kraftwerk Boxberg">[LEAG Boxberg]</a></sup>: 1.05 kilograms per kWh.
- **It dries its fuel first.** The mills suck hot gas of the furnace itself through the coal, which drives the water out as the lignite is crushed<sup class="oil-ref tb-ref"><a href="#r-bNs" title="Neurath F and G set new benchmarks">[NS Energy 2008]</a></sup>. The heat spent on that water is mostly lost.
- **It burns cooler and bigger.** The flame is around 1,200 °C<sup class="oil-ref tb-ref"><a href="#r-bNs" title="Neurath F and G set new benchmarks">[NS Energy 2008]</a></sup>, and the extra water vapour makes more gas, so the furnace needs more room. The boiler houses of Neurath F and G are the 170-metre towers mentioned above.

With care even this fuel can be used well. Neurath F and G, 1,100 MW each and in service since 2012, state more than 43 percent<sup class="oil-ref tb-ref"><a href="#r-bNeu" title="Kraftwerk Neurath">[RWE Neurath]</a></sup>; Boxberg's unit R, 675 MW, 43.7 percent<sup class="oil-ref tb-ref"><a href="#r-bBox" title="Kraftwerk Boxberg">[LEAG Boxberg]</a></sup>. The fleet average is lower. For 2025 the environment agency gives lignite **1,119 grams of CO2 per kWh** used, against 860 for hard coal and 394 for natural gas<sup class="oil-ref tb-ref"><a href="#r-bUba" title="Entwicklung der spezifischen Treibhausgas-Emissionen des deutschen Strommix 1990 bis 2025, Climate Change 16/2026">[UBA 2026]</a></sup>.

<figure class="lr-fig" id="plants-co2" data-lr="charts:co2" markdown="0"><header><span class="lr-title">Carbon dioxide per kilowatt-hour</span><span class="lr-kind">chart</span></header><div class="lr-stage" style="min-height:300px"></div><figcaption>Grams of CO2 per kWh of electricity used in Germany, 2025, preliminary. Only the burning in the plant counts, without mining, transport and methane leaks. The best new plants lie well below their fuel's average. Source: Umweltbundesamt, March 2026.</figcaption></figure>
Lignite still made 67.2 TWh of net electricity in 2025, 3.9 TWh less than the year before<sup class="oil-ref tb-ref"><a href="#r-bIse" title="Öffentliche Stromerzeugung 2025">[Fraunhofer ISE 2026]</a></sup>. It is cheap to dig, and the plants run for many hours. By law coal power in Germany ends in 2038 at the latest<sup class="oil-ref tb-ref"><a href="#r-bEnbw" title="Rheinhafen-Dampfkraftwerk Karlsruhe">[EnBW]</a></sup>; in the Rhineland RWE's last three large units are due to leave the market at the end of March 2030, with the option of holding them in reserve until 2033 at the latest<sup class="oil-ref tb-ref"><a href="#r-bNeu" title="Kraftwerk Neurath">[RWE Neurath]</a></sup><sup class="oil-ref tb-ref"><a href="#r-bDeal" title="Verständigung auf beschleunigten Kohleausstieg 2030">[BMWK 2022]</a></sup>.
{: .da-bridge}
Coal has to boil water because its ash would grind any engine to pieces. A gas burns clean enough to do without the detour, and that changes the whole machine.

<h2 id="gas" data-rail="Gas"><span class="num">08</span>Gas: the flame that turns the wheel itself</h2>

A **gas turbine** is a jet engine that stays on the ground. It sucks in air, squeezes it, burns gas in it and lets the hot, swollen gas push a set of blades. No water, no boiler. Three parts sit on one shaft.

<figure class="lr-fig" id="plants-gas" data-lr="gas" markdown="0"><header><span class="lr-title">One flame used twice: the combined-cycle plant</span><span class="lr-kind">step by step</span></header><div class="lr-stage" style="min-height:560px"></div><figcaption>Steps 1 to 5 follow the air through the gas turbine, 6 to 11 the heat that is left. Drawn cut open and shortened; the number of blade rows is reduced. Values are those of a plant with a Siemens SGT5-9000HL gas turbine where the maker states them; temperatures marked as about are own estimates. Source: Siemens Energy 2021, own calculation.</figcaption></figure>
### Squeeze, burn, push

The **compressor** at the front is a row of wheels like fans, each pressing the air a little tighter. In one of the largest machines, Siemens Energy's SGT5-9000HL, the air ends at 24 times normal pressure<sup class="oil-ref tb-ref"><a href="#r-bHl" title="SGT-9000HL series fact sheet">[Siemens Energy 2021]</a></sup>. Squeezing heats it, as a bicycle pump gets warm: to nearly 500 °C (own calculation).

In the **combustor** natural gas is mixed into this air and burns. The pressure hardly rises. The gas gets hot and wants several times the space. The trick with the flame is to mix gas and air *before* they burn, with plenty of extra air. A flame with a hot heart would weld nitrogen and oxygen of the air together into nitrogen oxides.

Then the gas shoots through the **turbine**, four rows of blades, and drives them. Large industrial machines have been designed for about 1,500 °C at the entrance since the 1990s<sup class="oil-ref tb-ref"><a href="#r-bOsti" title="Study on the turbine vane and blade for a 1,500 °C class industrial gas turbine">[OSTI: 1,500 °C class]</a></sup>. A little under half of the power the turbine makes goes straight back down the shaft to drive its own compressor (own calculation). The rest, 593 MW in this machine, turns the generator<sup class="oil-ref tb-ref"><a href="#r-bHl" title="SGT-9000HL series fact sheet">[Siemens Energy 2021]</a></sup>.

### Blades in a fire hotter than their melting point

Nickel, the main metal of the blades, melts at 1,455 °C. The gas around them is hotter. At the same time they spin at 3,000 turns a minute, and at a radius of 1.3 metres every kilogram of blade pulls outwards with the weight of 13 tonnes (own calculation). Three things keep them alive:

- **Air inside.** Some air from the compressor, already "cool" at a few hundred degrees, is led through narrow winding channels in the hollow blade.
- **Air outside.** It leaves through rows of tiny holes and lies over the blade as a thin film between metal and flame<sup class="oil-ref tb-ref"><a href="#r-bBlade" title="Turbine blade">[Wikipedia: Turbine blade]</a></sup>.
- **A ceramic coat and special metal.** A coat of ceramic, a fraction of a millimetre thick, holds back more heat. The front blades are cast so that the metal has no weak boundaries between crystals, in the best case as one single crystal.

<figure class="lr-fig" id="plants-blade" data-lr="gas:blade" markdown="0"><header><span class="lr-title">How a blade survives</span><span class="lr-kind">try it</span></header><div class="lr-stage" style="min-height:430px"></div><figcaption>Switch the three protections on and off and watch the metal temperature. A simple heat balance for one spot on a first-row blade, own model with assumed values: gas 1,500 °C, cooling air 450 °C. It shows the order of the effects and is no design calculation.</figcaption></figure>
### Using the flame a second time

The gas leaves the turbine at 670 °C<sup class="oil-ref tb-ref"><a href="#r-bHl" title="SGT-9000HL series fact sheet">[Siemens Energy 2021]</a></sup>. That is hotter than the steam in the best coal plant. Letting it blow away would waste more than half of the fuel, and this is what a simple gas turbine does: alone it reaches about 43 percent<sup class="oil-ref tb-ref"><a href="#r-bHl" title="SGT-9000HL series fact sheet">[Siemens Energy 2021]</a></sup>.

In a **combined-cycle plant** (in German *GuD*, gas and steam) the exhaust flows through a **waste-heat boiler**, a tall box full of tubes without any fire of its own. It makes steam at up to about 600 °C, and the steam drives a second turbine. From there on everything is as in the coal plant: condenser, pump, back to the boiler. The gas leaves the chimney at around 80 to 100 °C.

Add it up for 100 units of heat in the gas. The gas turbine makes 43 of electricity. Of the 57 that are left, the steam part turns about 21 into electricity. Together that is 64, the figure the maker states for a plant of 880 MW with this machine<sup class="oil-ref tb-ref"><a href="#r-bHl" title="SGT-9000HL series fact sheet">[Siemens Energy 2021]</a></sup>. The deeper reason is the formula above. The combined plant takes its heat in at around 1,500 °C and gives it off at 30 °C, a far taller waterfall than steam alone can use.

### Real plants

| Plant | Power | Efficiency | What is special |
|---|---|---|---|
| Irsching 4, Bavaria | 578 MW in the test | 60.75 % | world record, May 2011<sup class="oil-ref tb-ref"><a href="#r-bIrs4" title="Weltrekord mit Ansage">[Irsching 4]</a></sup> |
| Lausward "Fortuna", Düsseldorf | about 600 MW | about 61.5 % | also up to 300 MW of district heat<sup class="oil-ref tb-ref"><a href="#r-bH8" title="SGT-8000H gas turbine series, with the Lausward reference">[Siemens SGT-8000H]</a></sup> |
| Irsching 6, Bavaria | 300 MW | not a goal | gas turbine alone, only for emergencies in the grid, since 2023<sup class="oil-ref tb-ref"><a href="#r-bIrs6" title="Irsching 6">[Uniper Irsching 6]</a></sup> |
| Kiel coastal power plant | 190 MW | about 45 % | 20 gas engines, plus 192 MW of heat<sup class="oil-ref tb-ref"><a href="#r-bKiel" title="Küstenkraftwerk Kiel (brochure)">[Stadtwerke Kiel]</a></sup> |

A plant like Fortuna burns, at full load, about 98,000 cubic metres of natural gas an hour, what fifty well-used family houses need for heating in a year (own calculation, 2,000 cubic metres per house). It emits about 330 grams of CO2 per kWh, less than half of the best coal plant. Two reasons add up: methane holds more hydrogen and less carbon for the same heat, and the plant is more efficient. Gas that leaks unburnt on its way is a strong greenhouse gas itself and is not in this figure.

### Quick to wake

<figure class="lr-fig" id="plants-start" data-lr="charts:start" markdown="0"><header><span class="lr-title">From standstill to power</span><span class="lr-kind">chart</span></header><div class="lr-stage" style="min-height:380px"></div><figcaption>Time from start to minimum load for the plant types most common in 2017, as ranges. Hot start: standing for less than 8 hours. Cold start: more than 48 hours. Source: Agora Energiewende and Fichtner 2017, table 1.</figcaption></figure>
A gas turbine alone is usually ready in 5 to 11 minutes (some large ones need up to half an hour), while a combined-cycle plant has to warm its steam part first<sup class="oil-ref tb-ref"><a href="#r-bAgora" title="Flexibility in thermal power plants, table 1">[Agora 2017]</a></sup>. Fortuna goes from zero to full power in about 40 minutes after a short stop<sup class="oil-ref tb-ref"><a href="#r-bH8" title="SGT-8000H gas turbine series, with the Lausward reference">[Siemens SGT-8000H]</a></sup>.

This makes gas the partner of wind and sun. A plant that runs only for the few hundred hours when power is short is called a **peaker**. For it, low building cost counts more than efficiency, so it is often a gas turbine without a steam part. Another choice are **gas engines**, large relatives of a car engine. Kiel has twenty of about 9.5 MW each. They reach full power in under five minutes, and when little is needed some simply stay off while the others run at their best point<sup class="oil-ref tb-ref"><a href="#r-bKiel" title="Küstenkraftwerk Kiel (brochure)">[Stadtwerke Kiel]</a></sup>.

### Heat and power together

In Kiel the engines' heat warms homes. About 45 percent of the fuel becomes electricity and another 45 percent hot water for the city's pipes<sup class="oil-ref tb-ref"><a href="#r-bKiel" title="Küstenkraftwerk Kiel (brochure)">[Stadtwerke Kiel]</a></sup>. This is **combined heat and power** (CHP, German *KWK*). In a steam plant it costs something: hot water for heating at 90 °C needs steam taken out before the last wheels, so the plant loses some electricity and gains several times as much heat. Fortuna uses about 85 percent of its gas this way<sup class="oil-ref tb-ref"><a href="#r-bH8" title="SGT-8000H gas turbine series, with the Lausward reference">[Siemens SGT-8000H]</a></sup>. Two limits remain. Heat travels only some tens of kilometres, so the plant must stand near a town, and nobody needs heating in July. Kiel helps itself with a tank of 30,000 cubic metres of hot water that holds about 1,500 MWh<sup class="oil-ref tb-ref"><a href="#r-bKiel" title="Küstenkraftwerk Kiel (brochure)">[Stadtwerke Kiel]</a></sup>, so electricity and heat need not be wanted at the same hour.

### And oil

**Oil** can do everything gas does, in turbines, engines and boilers. It is dear, and dirtier: light heating oil gives 74 kilograms of CO2 per gigajoule, gas 56<sup class="oil-ref tb-ref"><a href="#r-bUba" title="Entwicklung der spezifischen Treibhausgas-Emissionen des deutschen Strommix 1990 bis 2025, Climate Change 16/2026">[UBA 2026]</a></sup>. Its strength is that it stands in a tank next to the machine. So it survives as reserve, on islands and in the emergency diesel engines of hospitals.
{: .da-bridge}
Fast, clean of soot and twice as good as old coal, a gas plant still blows its carbon into the air. The last question is whether that can be stopped.

<h2 id="exhaust" data-rail="Without CO2?"><span class="num">09</span>Burning without the carbon</h2>

There are two ways: catch the CO2 after the fire, or burn something without carbon.

### Catching it

In **carbon capture** the cooled smoke passes through one more washing tower. The liquid in it, water with amines (relatives of ammonia), grabs CO2 while cool and lets go of it when heated. The pure CO2 is then compressed to a dense fluid and piped to a store deep under ground or sea.

Letting go needs heat, taken from the steam that would otherwise drive the turbine. The US energy laboratory NETL has worked this out for new plants with 90 percent capture. A hard coal plant falls from 40.3 to 31.5 percent, a combined-cycle gas plant from 53.6 to 47.7<sup class="oil-ref tb-ref"><a href="#r-bNetl" title="Sensitivity to CO2 capture rate in coal-fired power plants">[NETL 2020]</a></sup><sup class="oil-ref tb-ref"><a href="#r-bNetlg" title="Update of the cost and performance baseline studies (T. Fout)">[NETL baseline]</a></sup>. (American figures use a different heating value and look lower than European ones; the drop is what counts.) For the same electricity the coal plant must then burn 28 percent more coal, the gas plant 12 percent more gas. Boundary Dam in Canada, the first large coal unit with capture, makes 160 MW at the generator and has 110 left for the grid<sup class="oil-ref tb-ref"><a href="#r-bBd" title="Boundary Dam Fact Sheet">[MIT: Boundary Dam]</a></sup>.

### Burning hydrogen

**Hydrogen** burns to water. It suits a gas turbine in principle, with three catches.

- A cubic metre holds less than a third of the energy of natural gas<sup class="oil-ref tb-ref"><a href="#r-bH2" title="A literature review of hydrogen and natural gas turbines">[NETL 2022]</a></sup>. Pipes, valves and burners must pass three times the volume. It also means that mixing in half hydrogen by volume saves only about 24 percent of the CO2 (own calculation).
- Its flame runs about ten times as fast, roughly 3 metres a second against 0.3<sup class="oil-ref tb-ref"><a href="#r-bH2" title="A literature review of hydrogen and natural gas turbines">[NETL 2022]</a></sup>. It can jump back into the burner where gas and air are mixed. So the burners have to be designed anew.
- It must first be made. Splitting water with green electricity keeps about 70 percent of the energy, and the plant turns 60 percent of that back into power. Four kWh out of ten survive (own calculation with assumed round values; published estimates of the whole round trip range from about 2 to 5 kWh out of ten<sup class="oil-ref tb-ref"><a href="#r-bRound" title="Hydrogen technology faces efficiency disadvantage in power storage race">[S&amp;P Global 2021]</a></sup>). That is poor for every day and may be acceptable for two dark, windless weeks in January.

A plant like Fortuna would need about 29 tonnes of hydrogen for each hour at full power (own calculation).

### Where Germany stands

Germany wants new gas plants that can later change to hydrogen, to step in when wind and sun fall short. On 3 November 2026 the Federal Network Agency announced the first awards for subsidised plants, eleven in all. Ten went to RWE, LEAG and their subsidiaries. They get paid for 15 years for being ready, and must be available from 2031<sup class="oil-ref tb-ref"><a href="#r-bZdf" title="Netzagentur bewilligt Zuschläge: Milliarden für neue Kraftwerke">[ZDF 2026]</a></sup>. How often they will run, and when hydrogen will reach them, is open.

### What comes out

Whatever the fire, the last machine is the same. The shaft turns at 3,000 revolutions a minute, 50 a second, and the [generator](#generator) on it makes three-phase alternating current of 50 hertz. The voltage at its terminals is some 20,000 to 30,000 volts, and a transformer beside the building lifts it to 380,000 for the long lines. Because these heavy shafts all turn in step with the grid, they also steady it: when demand jumps, their momentum gives the first push, before anyone opens a valve.
{: .da-bridge}
Every plant in this part makes its heat by breaking chemical bonds. The next one splits the atom's core instead, needs a millionth of the fuel, and then boils water like all the rest.

<p class="da-part">Part III<strong>Splitting atoms</strong></p>

<h2 id="nuclear" data-rail="Fission"><span class="num">10</span>What splitting an atom gives</h2>

A nuclear power plant is a steam power plant. It has a turbine, a condenser, a cooling tower or a river, and a generator, like a coal plant. Only the source of the heat is different: in place of a boiler full of burning coal there is a steel vessel full of water with metal rods in it, and nothing in it burns.

Burning is chemistry. Atoms change partners, and only their outer electrons take part. **Fission** happens in the **nucleus**, the tiny heavy centre of the atom, made of protons and neutrons. The forces there are far stronger, and so is the energy set free when a nucleus breaks.

Almost all reactors use **uranium-235**. The number counts the protons and neutrons in the nucleus. Its much more common sister, uranium-238, has three neutrons more and hardly splits in a normal reactor. Uranium-235 has a rare property: a slow neutron that drifts into it makes it wobble and break in two. The two fragments fly apart, two or three new neutrons are thrown out (2.45 on average), and about 200 million electronvolts of energy are released, which is 3.2 × 10⁻¹¹ joules<sup class="oil-ref tb-ref"><a href="#r-cPhys" title="Physics of Uranium and Nuclear Energy">[WNA physics 2026]</a></sup>.

For one atom that is a lot. For a kettle it is nothing: heating a litre of water from 20 °C to boiling takes about 335,000 joules, so about ten million billion fissions. But a gram of uranium holds many atoms. **One kilogram of uranium-235, completely split, gives about 82 million megajoules**<sup class="oil-ref tb-ref"><a href="#r-cPhys" title="Physics of Uranium and Nuclear Energy">[WNA physics 2026]</a></sup>. A large plant with 3,900 megawatts of heat therefore splits about 4 kilograms of uranium-235 and plutonium in a day<sup class="oil-ref tb-ref"><a href="#r-cOwn" title="Calculated for this post from the values named in the text">[own calculation]</a></sup>.

Most of the energy starts as the speed of the two fragments. They are stopped by the uranium around them within a tiny fraction of a millimetre, and that braking makes the fuel hot. The rest of the machine exists to carry this heat away.

<figure class="lr-fig" id="nuc-chain" data-lr="nuclear_chain" markdown="0"><header><span class="lr-title">From one neutron to the next</span><span class="lr-kind">step by step</span></header><div class="lr-stage" style="min-height:420px"></div><figcaption>Schematic, not to scale: a nucleus is about ten thousand times smaller than its atom. In a steady reactor exactly one neutron from each fission causes the next fission; the others are swallowed or escape. Numbers for uranium-235 and slow neutrons. Source: World Nuclear Association, 2026.</figcaption></figure>
The new neutrons are the key to everything that follows. If one of them splits another nucleus, which again releases neutrons, there is a **chain reaction**. There is a catch, though. Fresh neutrons race along at about 7 % of the speed of light, and at that speed they mostly miss: the chance of splitting uranium-235 rises steeply when a neutron is slow<sup class="oil-ref tb-ref"><a href="#r-cPhys" title="Physics of Uranium and Nuclear Energy">[WNA physics 2026]</a></sup>. So the neutrons must be braked, from about 20,000 kilometres per second to about 2<sup class="oil-ref tb-ref"><a href="#r-cPhys" title="Physics of Uranium and Nuclear Energy">[WNA physics 2026]</a></sup>.

The brake is called the **moderator**. The best thing to stop a billiard ball is another billiard ball of the same weight, and the best thing to stop a neutron is a hydrogen nucleus, which weighs almost the same. Water is full of hydrogen. In most reactors ordinary water therefore does two jobs at once: it slows the neutrons, and it carries the heat away.

This double role is also a built-in brake. If the water gets hotter, it becomes thinner; if it boils away, there is hardly any left. Then the neutrons stay too fast, fewer nuclei split, and the power falls by itself. Engineers call these negative temperature and void coefficients, and power reactors are designed to have them<sup class="oil-ref tb-ref"><a href="#r-cPhys" title="Physics of Uranium and Nuclear Energy">[WNA physics 2026]</a></sup>. The reactor at Chernobyl did not, as we shall see.

{: .da-bridge}
A chain that feeds itself sounds like something that must run away. Whether it does hangs on less than one neutron in a hundred.

<h2 id="nuclear-control" data-rail="Control"><span class="num">11</span>Why a reactor can be controlled</h2>

One number describes the state of a reactor. Take all neutrons of one generation and ask how many fissions they cause in the next. This is the **multiplication factor k**. With k = 1 each fission causes exactly one more, and the power stays the same: the reactor is **critical**, which in this trade is the word for normal operation. Below 1 the reaction dies out, above 1 it grows.

Now the worry. In a water-cooled reactor a neutron lives only about a ten-thousandth of a second before it is absorbed<sup class="oil-ref tb-ref"><a href="#r-cChain" title="Nuclear chain reaction (prompt neutron lifetime, after Duderstadt)">[Chain reaction]</a></sup>. So 10,000 generations fit into one second. If k were 1.001, a tenth of a per cent too much, the power would grow by a factor of about 22,000 in a single second<sup class="oil-ref tb-ref"><a href="#r-cOwn" title="Calculated for this post from the values named in the text">[own calculation]</a></sup>. No machine and no human could steer that.

What saves the day is a small delay. Of all neutrons, 99.35 % appear at the moment of fission. They are called **prompt**. The other **0.65 %** come late: they are thrown out by some of the fragments when these decay, after a fraction of a second up to more than a minute. These are the **delayed neutrons**, and physicists sort them into six groups with half-lives from 0.2 to 56 seconds<sup class="oil-ref tb-ref"><a href="#r-cGroups" title="Delayed neutron (table of the six groups for uranium-235, after Duderstadt and Hamilton 1976)">[Delayed neutrons]</a></sup><sup class="oil-ref tb-ref"><a href="#r-cPhys" title="Physics of Uranium and Nuclear Energy">[WNA physics 2026]</a></sup>.

A reactor is run so that the prompt neutrons alone are not quite enough to keep the chain going. It always has to wait for the late ones. The average delay is about 13 seconds, and even though it applies to only 0.65 % of the neutrons, it stretches the average time between generations from 0.0001 to about 0.085 seconds<sup class="oil-ref tb-ref"><a href="#r-cOwn" title="Calculated for this post from the values named in the text">[own calculation]</a></sup>. With k = 1.001 the power now needs about 38 seconds to double. That is slow enough for a motor that pulls a rod.

Only if k rises by more than those 0.65 %, above about 1.0065, are the prompt neutrons enough on their own. That state is called **prompt critical**, and it is the border no power reactor may cross.

<figure class="lr-fig" id="nuc-kinetics" data-lr="nuclear_kinetics" markdown="0"><header><span class="lr-title">Hold a reactor steady</span><span class="lr-kind">try it</span></header><div class="lr-stage" style="min-height:540px"></div><figcaption>Move the rods and watch the power. The curve is calculated live from the point kinetics equations with six groups of delayed neutrons for uranium-235 (total share 0.65 %) and a neutron lifetime of 0.0001 s. Assumed for the third setting: k falls by 0.0001 for each per cent of power, with a delay of 4 s. The rod position in the picture is schematic. Own calculation; group data after Duderstadt and Hamilton.</figcaption></figure>
Try the first setting, in which all neutrons are prompt: the smallest touch sends the line off the chart. The second shows the real thing, slow and polite. In the third, the fuel heats up as the power rises. Hot uranium-238 swallows more neutrons, k falls back to 1, and the power settles at a new, slightly higher level without anyone doing anything.

Three tools set k in daily operation:

- **Control rods** contain materials that swallow neutrons greedily: boron, cadmium or hafnium<sup class="oil-ref tb-ref"><a href="#r-cReact" title="Nuclear Power Reactors">[WNA reactors 2026]</a></sup>. Pushing them in lowers k, pulling them out raises it. A pressurised water reactor typically has about 70 clusters of such rods<sup class="oil-ref tb-ref"><a href="#r-cRods" title="Control Rods">[Control rod data]</a></sup>. Held up by electromagnets, they drop in by their own weight within seconds if the current fails. This fast shutdown is called a **scram**.
- **Boron in the water.** Boric acid dissolved in the cooling water swallows neutrons evenly throughout the core. Fresh fuel is too lively, so the water starts with much boron, which is slowly removed as the fuel is used up<sup class="oil-ref tb-ref"><a href="#r-cPhys" title="Physics of Uranium and Nuclear Energy">[WNA physics 2026]</a></sup>.
- **Burnable poisons** such as gadolinium are mixed into some of the fuel. They swallow neutrons at first and are used up along with the uranium<sup class="oil-ref tb-ref"><a href="#r-cPhys" title="Physics of Uranium and Nuclear Energy">[WNA physics 2026]</a></sup>.

{: .da-bridge}
So the heat can be set. Next it has to get out of the vessel and into a turbine, without the water that touched the fuel ever leaving the building.

<h2 id="nuclear-pwr" data-rail="Pressurised water"><span class="num">12</span>A walk through a pressurised water reactor</h2>

More than 300 of the world's power reactors are **pressurised water reactors**, PWR for short<sup class="oil-ref tb-ref"><a href="#r-cReact" title="Nuclear Power Reactors">[WNA reactors 2026]</a></sup>. Germany's last three were of this kind, and so are all the reactors in France. The idea fits in one sentence: water heats up in the reactor under such high pressure that it cannot boil, and hands its heat to a second water circuit, which does boil and drives the turbine.

There are three circuits, and their water never mixes.

| Circuit | What flows | Pressure | Temperature | Where |
|---|---|---|---|---|
| Primary | water that touches the fuel rods | about 155 bar | 290 °C in, 325 °C out | only inside the containment |
| Secondary | water and steam for the turbine | 60 to 70 bar | steam at about 275 to 280 °C | steam generator to turbine and back |
| Cooling | river, sea or tower water | close to atmospheric | near the outside temperature | condenser to cooling tower or river |

The numbers are typical values for a plant with about 3,400 megawatts of heat and 1,100 megawatts of electricity<sup class="oil-ref tb-ref"><a href="#r-cPwr" title="Pressurized Water Reactor">[PWR data]</a></sup><sup class="oil-ref tb-ref"><a href="#r-cSg" title="Steam Generator">[Steam generator data]</a></sup><sup class="oil-ref tb-ref"><a href="#r-cWpwr" title="Pressurized water reactor">[PWR overview]</a></sup>.

<figure class="lr-fig" id="nuc-pwr" data-lr="nuclear_pwr" markdown="0"><header><span class="lr-title">Three circuits that never touch</span><span class="lr-kind">step by step</span></header><div class="lr-stage" style="min-height:620px"></div><figcaption>A pressurised water reactor cut open. Shapes simplified and pulled apart so that each circuit can be followed; one of two to four loops is drawn, and pipes are drawn thicker than in reality. Warm colour: primary water that touched the fuel. Teal: secondary water and steam. Grey: cooling water. Values are typical for plants of 1,100 to 1,400 MW. Sources: US NRC; nuclear-power.com; World Nuclear Association.</figcaption></figure>
**Why 155 bar?** Water boils at 100 °C only at normal air pressure. In a pressure cooker, at 2 bar, it boils at 120 °C. At 155 bar it boils only at 345 °C, and the hottest water leaves the core at about 325 °C, so it stays liquid with a margin<sup class="oil-ref tb-ref"><a href="#r-cWpwr" title="Pressurized water reactor">[PWR overview]</a></sup>. 155 bar is the pressure under 1.5 kilometres of sea. It pushes on every hand-sized patch of the vessel wall with the weight of about 20 tonnes.

That is why the **reactor pressure vessel** is such a massive piece of steel. For a German-style plant of 1,300 megawatts it is about 12 metres high and 5 metres wide inside, with a wall 25 centimetres thick, and it weighs about 530 tonnes empty<sup class="oil-ref tb-ref"><a href="#r-cVessel" title="Glossary: Pressure vessel (1,300 MWe pressurised water reactor)">[ENS vessel]</a></sup>.

**The pressuriser** keeps the pressure. It is a tall tank attached to the primary circuit, half full of water, with a cushion of steam above. If the pressure falls, electric heaters boil a little water and the cushion grows. If it rises, a fine spray of cooler water makes some of the steam collapse<sup class="oil-ref tb-ref"><a href="#r-cWpwr" title="Pressurized water reactor">[PWR overview]</a></sup>.

**The steam generator** is where the heat changes circuits. Hot primary water runs through thousands of thin tubes bent like hairpins, each about 19 millimetres wide. Secondary water flows around them and boils. A steam generator can be 21 metres tall and weigh up to 800 tonnes, more than the reactor vessel, and a plant has two to six of them<sup class="oil-ref tb-ref"><a href="#r-cSg" title="Steam Generator">[Steam generator data]</a></sup>. The tube wall is the border: heat passes, water does not.

**The turbine** is larger and slower than in a coal plant of the same output, because the steam is cooler. Steam at 280 °C carries less useful work than steam at 600 °C, so the efficiency is only about **33 %**<sup class="oil-ref tb-ref"><a href="#r-cPwr" title="Pressurized Water Reactor">[PWR data]</a></sup>. Of three units of heat one becomes electricity, and two go to the river or the cooling tower. The cloud above the tower is water from the third circuit. It has never been near the fuel.

**The containment** wraps the whole primary circuit. In the European EPR it is a shell of prestressed concrete with walls 1.3 metres thick and a steel lining, with a second concrete shell around it<sup class="oil-ref tb-ref"><a href="#r-cWall" title="Paper on the EPR containment (wall 1.3 m, dome 1.0 m)">[EPR containment]</a></sup>. If a primary pipe breaks, the water flashes to steam, and this building has to hold it.

Between the fuel and the outside there are thus several closed skins, one inside the other: the ceramic pellet, which holds most of the radioactive atoms in its own crystals, the metal tube around it, the steel of the primary circuit, and the containment.

{: .da-bridge}
The second circuit costs money, space and some efficiency. One type of reactor leaves it out.

<h2 id="nuclear-bwr" data-rail="Other reactors"><span class="num">13</span>Boiling water reactors and other kinds</h2>

In a **boiling water reactor**, BWR, the water boils in the vessel itself, at about 75 bar and 285 °C. The steam goes straight to the turbine<sup class="oil-ref tb-ref"><a href="#r-cReact" title="Nuclear Power Reactors">[WNA reactors 2026]</a></sup>. Steam generators and the pressuriser are not needed, and the vessel only has to stand half the pressure.

The price is that the steam has touched the fuel. It carries traces of radioactive atoms, mainly a form of nitrogen made from the oxygen of the water, which disappears within minutes. So the turbine hall has to be shielded during operation<sup class="oil-ref tb-ref"><a href="#r-cWbwr" title="Boiling water reactor">[BWR overview]</a></sup>. The top of the vessel is full of equipment that dries the steam, so the control rods come from **below** and are pushed up; they cannot simply fall. Power is set mostly with the pumps: more flow sweeps the steam bubbles out of the core, more water means better braking of neutrons, and the power rises<sup class="oil-ref tb-ref"><a href="#r-cWbwr" title="Boiling water reactor">[BWR overview]</a></sup>. Germany had both kinds. Fukushima Daiichi had boiling water reactors.

<figure class="lr-fig" id="nuc-bwr" data-lr="nuclear_bwr" markdown="0"><header><span class="lr-title">Pressurised and boiling water, side by side</span><span class="lr-kind">compare</span></header><div class="lr-stage" style="min-height:520px"></div><figcaption>The same five questions put to both types. Warm: water or steam that touched the fuel. Teal: clean water and steam. Simplified sections, not to scale. Sources: World Nuclear Association, 2026; Boiling water reactor, Wikipedia.</figcaption></figure>
Other types change the moderator or the coolant:

| Type | Moderator | Coolant | Why build it | Where |
|---|---|---|---|---|
| CANDU, pressurised heavy water | heavy water | heavy water | runs on natural uranium, no enrichment | Canada, India<sup class="oil-ref tb-ref"><a href="#r-cReact" title="Nuclear Power Reactors">[WNA reactors 2026]</a></sup> |
| AGR, gas-cooled | graphite | carbon dioxide | hot gas, about 41 % efficiency | eight left in the United Kingdom<sup class="oil-ref tb-ref"><a href="#r-cReact" title="Nuclear Power Reactors">[WNA reactors 2026]</a></sup><sup class="oil-ref tb-ref"><a href="#r-cAgr" title="World Nuclear Outlook Report: United Kingdom">[WNA UK 2026]</a></sup> |
| High-temperature, HTR-PM | graphite | helium | fuel in balls, very hot gas | China, 210 MW, commercial since late 2023<sup class="oil-ref tb-ref"><a href="#r-cHtr" title="HTR-PM">[HTR-PM]</a></sup> |
| Fast reactor | none | mostly liquid sodium | turns uranium-238 into new fuel | Russia; India's prototype started its chain reaction on 6 April 2026<sup class="oil-ref tb-ref"><a href="#r-cReact" title="Nuclear Power Reactors">[WNA reactors 2026]</a></sup><sup class="oil-ref tb-ref"><a href="#r-cPfbr" title="Prototype Fast Breeder Reactor at Kalpakkam attains first criticality">[India DAE 2026]</a></sup> |

**Heavy water** contains deuterium, hydrogen with an extra neutron. It swallows fewer neutrons than normal water, so even natural uranium with its 0.7 % of uranium-235 can keep a chain going. A **fast reactor** does without a brake. Fast neutrons are caught more often by uranium-238, which then turns into plutonium-239, and that can be split. Some of this happens in every reactor: about a third of the energy of a normal plant comes from plutonium made on the spot<sup class="oil-ref tb-ref"><a href="#r-cPhys" title="Physics of Uranium and Nuclear Energy">[WNA physics 2026]</a></sup>.

**Small modular reactors**, SMR, are not another physics. They are reactors of up to about 300 megawatts<sup class="oil-ref tb-ref"><a href="#r-cSmr" title="Small Nuclear Power Reactors">[WNA SMR 2026]</a></sup>, which are meant to be made in series in a factory. The hope is that series production saves more than small size costs. So far there is little to measure this by. Russia has run two small reactors on a barge in the Arctic since 2020<sup class="oil-ref tb-ref"><a href="#r-cLom" title="Akademik Lomonosov begins commercial operation">[NEI Lomonosov]</a></sup>. China's Linglong One completed its test runs without nuclear heat in December 2025, with commissioning expected during 2026; in mid-December the association still listed it as under construction<sup class="oil-ref tb-ref"><a href="#r-cChina" title="Nuclear Power in China">[WNA China]</a></sup>. In Canada the first of four at Darlington is expected to miss both its 2030 date and its budget of 7.7 billion Canadian dollars for 300 megawatts<sup class="oil-ref tb-ref"><a href="#r-cOpg" title="OPG says Darlington SMR won&#x27;t meet 2030 start date or cost target">[Darlington SMR]</a></sup>.

{: .da-bridge}
All of them need fuel, and here the numbers become hard to believe.

<h2 id="nuclear-fuel" data-rail="Fuel"><span class="num">14</span>From ore to a glowing pellet</h2>

Uranium is a metal found in many rocks, usually in traces. It is mined, milled and sold as a yellow or brown powder of uranium oxide. Natural uranium is 0.7 % uranium-235 and 99.3 % uranium-238. For normal reactors the share of uranium-235 is raised to about 3.5 to 5 %; this step is called enrichment<sup class="oil-ref tb-ref"><a href="#r-cCycle" title="Nuclear Fuel Cycle Overview">[WNA fuel cycle]</a></sup>. Then the uranium becomes a black ceramic powder, uranium dioxide, which is pressed and baked at about 1,750 °C into **pellets** just under one centimetre wide and about as long<sup class="oil-ref tb-ref"><a href="#r-cFab" title="Nuclear Fuel and its Fabrication">[WNA fuel 2026]</a></sup>.

<figure class="lr-fig" id="nuc-fuel" data-lr="nuclear_fuel" markdown="0"><header><span class="lr-title">From pellet to core</span><span class="lr-kind">step by step</span></header><div class="lr-stage" style="min-height:470px"></div><figcaption>Each step shows the previous part inside the next. Sizes for a pressurised water reactor of about 1,100 MW: 193 assemblies, more than 50,000 rods, some 18 million pellets. Energy per pellet is an own calculation with 5 g of uranium, 45 MWd of heat per kg and 33 % efficiency. Source: World Nuclear Association, 2026.</figcaption></figure>
The pellets are stacked in thin tubes of a zirconium alloy, a metal that lets neutrons pass. The tubes, filled with helium and welded shut, are the **fuel rods**. A square bundle of 17 by 17 positions makes a **fuel assembly**: four to five metres high, about 20 centimetres wide, half a tonne or more<sup class="oil-ref tb-ref"><a href="#r-cFab" title="Nuclear Fuel and its Fabrication">[WNA fuel 2026]</a></sup>. The core of a large reactor holds 150 to 250 of them, with 80 to 100 tonnes of uranium in all<sup class="oil-ref tb-ref"><a href="#r-cReact" title="Nuclear Power Reactors">[WNA reactors 2026]</a></sup>. Fresh fuel is only weakly radioactive. It becomes dangerous in the reactor, through the fragments of fission.

In operation the middle of a pellet is far hotter than the water a few millimetres away. The average is about 1,250 °C, and uranium dioxide melts at 2,865 °C<sup class="oil-ref tb-ref"><a href="#r-cFab" title="Nuclear Fuel and its Fabrication">[WNA fuel 2026]</a></sup>. That works only because water carries the heat off without a pause.

**Refuelling.** Every 12 to 18 months the plant stops for a few weeks. The vessel is opened under water, a third of the assemblies is taken out, the others are moved around, and fresh ones are added<sup class="oil-ref tb-ref"><a href="#r-cCycle" title="Nuclear Fuel Cycle Overview">[WNA fuel cycle]</a></sup>. An assembly stays in the core for about three years.

**How much per year?** A 1,000 megawatt reactor needs about **27.6 tonnes** of fresh uranium dioxide a year<sup class="oil-ref tb-ref"><a href="#r-cCycle" title="Nuclear Fuel Cycle Overview">[WNA fuel cycle]</a></sup>. By weight, two lorries could carry it. The electricity made from it, about 8.7 terawatt-hours, would take about **2.8 million tonnes of hard coal** in a good modern plant (45 % efficiency, 25 megajoules per kilogram)<sup class="oil-ref tb-ref"><a href="#r-cOwn" title="Calculated for this post from the values named in the text">[own calculation]</a></sup>. That is a goods train of 2,000 tonnes nearly four times a day, all year.

The honest comparison starts at the mine. For those 27.6 tonnes, 249 tonnes of uranium oxide concentrate are needed, and for that between 20,000 and 400,000 tonnes of ore, depending on how rich the ore is<sup class="oil-ref tb-ref"><a href="#r-cCycle" title="Nuclear Fuel Cycle Overview">[WNA fuel cycle]</a></sup>. Even so, it is seven times less rock than coal at the worst, and more than a hundred times less at the best.

{: .da-bridge}
So much energy in so little material has a dark side. When the chain reaction stops, the heat does not.

<h2 id="nuclear-safety" data-rail="Safety"><span class="num">15</span>The heat that cannot be switched off</h2>

When the rods fall in, fission ends within seconds. But the fuel is now full of fragments, and most of them are radioactive. They go on decaying, and every decay gives off heat. This is **decay heat**. In the first second after shutdown it is still 6 to 7 % of full power, after an hour a little over 1 %, after a day about half a per cent<sup class="oil-ref tb-ref"><a href="#r-cDecay" title="Decay heat (Way-Wigner approximation)">[Decay heat]</a></sup><sup class="oil-ref tb-ref"><a href="#r-cPhys" title="Physics of Uranium and Nuclear Energy">[WNA physics 2026]</a></sup>.

These sound like small numbers. For a reactor with 3,900 megawatts of heat, the 1.12 % left after an hour is about 44 megawatts. That is about 20,000 kettles, in a vessel the size of a small house, an hour *after* switching off. It would boil away about 60 tonnes of water an hour<sup class="oil-ref tb-ref"><a href="#r-cOwn" title="Calculated for this post from the values named in the text">[own calculation]</a></sup>. If nobody replaces this water, the fuel is uncovered, heats up and melts.

<figure class="lr-fig" id="nuc-decay" data-lr="nuclear_decay" markdown="0"><header><span class="lr-title">After the shutdown</span><span class="lr-kind">try it</span></header><div class="lr-stage" style="min-height:480px"></div><figcaption>Decay heat of a reactor with 3,900 MW of heat after three years at full power, from the Way-Wigner approximation P/P0 = 0.066 (t^-0.2 - (t+T)^-0.2), good from about 10 seconds to 100 days and only roughly. Water loss: heating from 25 °C and boiling away at normal pressure. Own calculation; formula: Decay heat, Wikipedia.</figcaption></figure>
The whole safety technology of nuclear power can be read as an answer to three tasks: **stop** the chain reaction, **cool** the fuel for as long as it takes, and **enclose** the radioactive material. Every important system exists several times, in separate rooms, with its own diesel generators, so that one fault or one fire cannot take out all of them. The three best-known accidents show what happens when one of the tasks fails.

**Three Mile Island, 28 March 1979: cooling lost by a misunderstanding.** At about four in the morning a feedwater pump failed in this American pressurised water reactor. The reactor shut down as planned. A relief valve on the pressuriser opened, as it should, and then stuck open, while the control room showed it as closed. Water poured out unseen. The operators read the signs the wrong way round and throttled the emergency cooling<sup class="oil-ref tb-ref"><a href="#r-cNrcTmi" title="Backgrounder on the Three Mile Island Accident">[NRC Three Mile Island]</a></sup>. At least 45 % of the core melted, 62 tonnes<sup class="oil-ref tb-ref"><a href="#r-cTmi" title="Three Mile Island Accident">[WNA Three Mile Island]</a></sup>. The vessel and the containment held. The two million people around the plant received on average about 0.01 millisievert, less than from a chest X-ray, and no health effects were detected<sup class="oil-ref tb-ref"><a href="#r-cNrcTmi" title="Backgrounder on the Three Mile Island Accident">[NRC Three Mile Island]</a></sup>.

**Chernobyl, 26 April 1986: the chain reaction itself ran away.** The Soviet RBMK reactor used graphite as its moderator and water only as coolant. If the water boiled away, the braking went on, but the neutrons that the water used to swallow were now free. So more steam meant more power, which is a **positive** void coefficient. During a test at night the reactor was at only 200 of its 3,200 megawatts of heat, an unstable state, with almost all rods pulled out<sup class="oil-ref tb-ref"><a href="#r-cSeq" title="Sequence of Events, Chernobyl Accident Appendix 1">[Chernobyl sequence]</a></sup><sup class="oil-ref tb-ref"><a href="#r-cChern" title="Chernobyl Accident 1986">[WNA Chernobyl]</a></sup>. At 1:23:40 the emergency button was pressed. The rods had graphite sections at their lower ends, and as they moved in they first *raised* the reaction at the bottom of the core<sup class="oil-ref tb-ref"><a href="#r-cInsag" title="The Chernobyl Accident: Updating of INSAG-1 (INSAG-7)">[IAEA INSAG-7]</a></sup><sup class="oil-ref tb-ref"><a href="#r-cSeq" title="Sequence of Events, Chernobyl Accident Appendix 1">[Chernobyl sequence]</a></sup>. Within seconds the power shot up, the fuel burst, and a steam explosion lifted the 1,000 tonne lid. There was no containment of the Western kind. The graphite burned for days.

Two workers died from the explosion, and 28 more people died of acute radiation sickness within months<sup class="oil-ref tb-ref"><a href="#r-cChern" title="Chernobyl Accident 1986">[WNA Chernobyl]</a></sup>. About 5,000 cases of thyroid cancer in people who were children or teenagers at the time are probably due to radiation; the uncertainty is large<sup class="oil-ref tb-ref"><a href="#r-cChern" title="Chernobyl Accident 1986">[WNA Chernobyl]</a></sup>. For the later deaths from cancer there are only estimates. In 2005 a group of UN agencies named up to about 4,000 among the most exposed people<sup class="oil-ref tb-ref"><a href="#r-cWho" title="Chernobyl: the true scale of the accident">[WHO 2005]</a></sup>; others arrive at far higher numbers, because they count very small doses in very many people. Some 350,000 people had to leave their homes<sup class="oil-ref tb-ref"><a href="#r-cChern" title="Chernobyl Accident 1986">[WNA Chernobyl]</a></sup>.

**Fukushima Daiichi, 11 March 2011: decay heat without power.** An earthquake of magnitude 9.0 cut the power lines. The reactors shut down correctly, and the diesel generators started. About 41 minutes later the tsunami arrived, about 15 metres high, at a plant standing 10 metres above the sea. It flooded 12 of the 13 generators<sup class="oil-ref tb-ref"><a href="#r-cFuku" title="Fukushima Daiichi Accident">[WNA Fukushima]</a></sup>. Without pumps the water boiled away, just as in the figure above, and in the first three days the cores of units 1, 2 and 3 largely melted. Hot zirconium tubes react with steam and make hydrogen, which blew up the buildings. Nobody died of acute radiation sickness. The evacuation of about 160,000 people had victims, though: authorities count 2,313 deaths in the prefecture among evacuees, from stress, interrupted care and similar causes<sup class="oil-ref tb-ref"><a href="#r-cFuku" title="Fukushima Daiichi Accident">[WNA Fukushima]</a></sup>. TEPCO does not expect full-scale removal of the melted fuel before 2037<sup class="oil-ref tb-ref"><a href="#r-cDebris" title="Japan&#x27;s Fukushima nuclear plant faces new delay in removing melted fuel debris">[Fukushima debris]</a></sup>.

The lessons can be seen in newer designs: basins under the vessel that catch and cool a melted core, devices that turn hydrogen back into water without electricity, and water tanks placed high up that flow by gravity alone.

{: .da-bridge}
Decay heat fades over months and years. The radioactivity behind it takes much longer, and it needs a place.

<h2 id="nuclear-waste" data-rail="Waste"><span class="num">16</span>What is left over</h2>

Used fuel looks like fresh fuel. About 95 % of it is still uranium-238 and about 1 % uranium-235. Almost 1 % is plutonium, and only about 3 % are fission products and other heavy atoms<sup class="oil-ref tb-ref"><a href="#r-cCycle" title="Nuclear Fuel Cycle Overview">[WNA fuel cycle]</a></sup>. The small part is what matters. Next to an unshielded assembly fresh from the core a person would receive a deadly dose within a very short time.

The path is always the same at first. The assemblies stand under several metres of water, which cools and shields them, for some years. After ten years a tonne still gives off about one kilowatt, like a small electric heater<sup class="oil-ref tb-ref"><a href="#r-cPhys" title="Physics of Uranium and Nuclear Energy">[WNA physics 2026]</a></sup>, and air is enough. Then they are moved into thick casks of cast iron or steel, in Germany often called by the brand name Castor, and stored in halls.

Some countries, above all France, cut used fuel up and recover uranium and plutonium. This reduces the volume. The fission products remain and are melted into glass.

Not all nuclear waste is alike. In Germany the highly radioactive part is expected to be **about 28,000 cubic metres in some 1,900 casks**. That is 5 to 10 % of the volume of all nuclear waste and holds more than 99 % of the radioactivity<sup class="oil-ref tb-ref"><a href="#r-cBge" title="Atommüll: Kommission schließt weitere Flächen für Endlagerung aus">[evangelisch.de, epd]</a></sup>. Fuel makes up 10,038 tonnes of it, counted as heavy metal at the end of 2023<sup class="oil-ref tb-ref"><a href="#r-cNapro" title="Nationales Entsorgungsprogramm 2025">[NaPro 2025]</a></sup>. All of it would fit on a football pitch, four metres high. The rest is low and intermediate level waste such as filters, tools and rubble. Up to 303,000 cubic metres of it are to go into the former iron mine **Konrad** near Salzgitter from the early 2030s<sup class="oil-ref tb-ref"><a href="#r-cNapro" title="Nationales Entsorgungsprogramm 2025">[NaPro 2025]</a></sup>.

**How long?** After about 100,000 years the radioactivity has fallen to about that of the ore the fuel came from<sup class="oil-ref tb-ref"><a href="#r-cOnk" title="Finland nearing opening of world&#x27;s first permanent nuclear waste repository">[Onkalo licence]</a></sup>. German law asks for a site that is safe for a million years<sup class="oil-ref tb-ref"><a href="#r-cZdf" title="Atomendlager: Bericht grenzt mögliche Gebiete deutlich ein">[ZDF 2025]</a></sup>. No building lasts that long, but some rocks have not moved for much longer. The plan of all countries is therefore to put the waste deep into old, dry, quiet rock.

<figure class="lr-fig" id="nuc-waste" data-lr="nuclear_waste" markdown="0"><header><span class="lr-title">Barriers in the rock</span><span class="lr-kind">step by step</span></header><div class="lr-stage" style="min-height:470px"></div><figcaption>The principle of the Finnish repository Onkalo, simplified and not to scale. Each barrier has its own job, and each should be enough for a long time if another fails. Sources: Posiva, 2026; Al Jazeera, 23 October 2026.</figcaption></figure>
**Finland** is the furthest. On the island of Olkiluoto, more than 400 metres down in granite, lies **Onkalo**. On 22 October 2026 the government granted the world's first operating licence for a repository for used fuel, 22 years after digging began<sup class="oil-ref tb-ref"><a href="#r-cOnk" title="Finland nearing opening of world&#x27;s first permanent nuclear waste repository">[Onkalo licence]</a></sup><sup class="oil-ref tb-ref"><a href="#r-cPosiva" title="Final disposal">[Posiva]</a></sup><sup class="oil-ref tb-ref"><a href="#r-cOnk2" title="Finland greenlights final nuclear waste disposal facility, first on Earth">[Balkan Green Energy News]</a></sup>. It covers up to 6,500 tonnes of uranium and runs until 2070<sup class="oil-ref tb-ref"><a href="#r-cOnk2" title="Finland greenlights final nuclear waste disposal facility, first on Earth">[Balkan Green Energy News]</a></sup>. The regulator must still approve the last tests, and I found no report that a real canister had been placed by the end of December 2026.

**Germany** chose a place early and lost it again. In 1977 the government of Lower Saxony named the salt dome at **Gorleben**, close to the border with East Germany. Decades of protest followed, and about 1.5 billion euros went into exploring it between 1979 and 2000<sup class="oil-ref tb-ref"><a href="#r-cGer" title="Nuclear Power in Germany">[WNA Germany]</a></sup>. The site had been picked in a way that many people never accepted. In 2013 the search was started afresh by law, from a blank map. In September 2020 Gorleben was dropped for geological reasons: the rock above the salt does not protect it well enough<sup class="oil-ref tb-ref"><a href="#r-cGer" title="Nuclear Power in Germany">[WNA Germany]</a></sup><sup class="oil-ref tb-ref"><a href="#r-cBge" title="Atommüll: Kommission schließt weitere Flächen für Endlagerung aus">[evangelisch.de, epd]</a></sup>.

The new search looks at salt, clay and crystalline rock such as granite. The host rock must be at least 100 metres thick and lie at least 300 metres deep<sup class="oil-ref tb-ref"><a href="#r-cZdf" title="Atomendlager: Bericht grenzt mögliche Gebiete deutlich ein">[ZDF 2025]</a></sup>. The area still in play has shrunk from 54 % of the country in 2020 to 25 % in November 2025 and **less than 5 %** in October 2026<sup class="oil-ref tb-ref"><a href="#r-cZdf" title="Atomendlager: Bericht grenzt mögliche Gebiete deutlich ein">[ZDF 2025]</a></sup><sup class="oil-ref tb-ref"><a href="#r-cBge" title="Atommüll: Kommission schließt weitere Flächen für Endlagerung aus">[evangelisch.de, epd]</a></sup>. By the end of 2027 the federal company BGE wants to name a handful or two of regions for exploration, and parliament decides<sup class="oil-ref tb-ref"><a href="#r-cBge" title="Atommüll: Kommission schließt weitere Flächen für Endlagerung aus">[evangelisch.de, epd]</a></sup>. The law still names 2031 for the final choice; the BGE itself now speaks of the middle of the century<sup class="oil-ref tb-ref"><a href="#r-cZdf" title="Atomendlager: Bericht grenzt mögliche Gebiete deutlich ein">[ZDF 2025]</a></sup><sup class="oil-ref tb-ref"><a href="#r-cBge" title="Atommüll: Kommission schließt weitere Flächen für Endlagerung aus">[evangelisch.de, epd]</a></sup>. Until then the casks stand in 16 halls across the country<sup class="oil-ref tb-ref"><a href="#r-cZdf" title="Atomendlager: Bericht grenzt mögliche Gebiete deutlich ein">[ZDF 2025]</a></sup>.

{: .da-bridge}
Germany is thus looking for a grave for an industry that it has already closed.

<h2 id="nuclear-germany" data-rail="German exit"><span class="num">17</span>The German exit and taking a plant apart</h2>

In 2010 Germany had 17 reactors, which supplied 133 terawatt-hours, more than a quarter of its electricity<sup class="oil-ref tb-ref"><a href="#r-cGer" title="Nuclear Power in Germany">[WNA Germany]</a></sup>. The exit had by then been decided once: an agreement of 2000 and 2001 between the government and the operators gave each plant a remaining amount of electricity, about 32 years of operation on average. In September 2010 a new government extended the running times by 8 to 14 years. Six months later came Fukushima. Eight reactors were closed at once, and in the summer of 2011 parliament decided on an end by 2022<sup class="oil-ref tb-ref"><a href="#r-cGer" title="Nuclear Power in Germany">[WNA Germany]</a></sup>.

Because of the gas crisis after Russia's attack on Ukraine the last three, **Isar 2, Emsland and Neckarwestheim 2**, were allowed to run a few months longer. They were switched off on **15 April 2023**<sup class="oil-ref tb-ref"><a href="#r-cGer" title="Nuclear Power in Germany">[WNA Germany]</a></sup>. In 2022 the three had still supplied 32.7 terawatt-hours<sup class="oil-ref tb-ref"><a href="#r-cLast" title="A guide: The end of Germany&#x27;s nuclear power">[WNN 2023]</a></sup>. Whether this was wise is a question of values as well as numbers. Those in favour of the exit point to the risk of a severe accident, the waste and the cost of new plants. Those against point to paid-off plants with low emissions that were replaced for some years partly by coal and gas.

**Taking a plant apart** is a slow job, worked from the clean parts towards the hot ones:

1. The fuel leaves the reactor and cools in the pool for some years, then goes into casks. With it goes by far the greatest part of the radioactivity.
2. The pipes of the primary circuit are cleaned with chemicals.
3. Turbine hall, pipes and tanks are taken out. The space is used as a workshop.
4. The reactor vessel and the parts inside it have become radioactive themselves, because neutrons hit them for decades. They are sawn up under water by remote control.
5. The concrete surfaces are ground off and measured, square metre by square metre. When the authority releases the building, it is an ordinary building and can be demolished or used.

The controlled area of a German nuclear plant weighs about 200,000 tonnes, and only **about 3 %** of it is radioactive waste for a repository<sup class="oil-ref tb-ref"><a href="#r-cGrs" title="Stilllegung kerntechnischer Anlagen">[GRS 2026]</a></sup>. The rest can be released after measurement and is recycled or goes to landfill. About 30 such projects are under way in Germany, and experience says each takes years to decades<sup class="oil-ref tb-ref"><a href="#r-cGrs" title="Stilllegung kerntechnischer Anlagen">[GRS 2026]</a></sup>. RWE expects to finish Emsland by 2038<sup class="oil-ref tb-ref"><a href="#r-cAbbau" title="AKW-Rückbau: So geht es mit dem Abbau der Kernkraftwerke weiter">[t-online]</a></sup>. The operators pay for the dismantling. For storage and final disposal they paid 24.1 billion euros into a public fund in 2017, which held 27.6 billion in June 2026<sup class="oil-ref tb-ref"><a href="#r-cGer" title="Nuclear Power in Germany">[WNA Germany]</a></sup>. If the disposal costs more, the state pays.

{: .da-bridge}
Other countries decided the other way. Whether they get what they hope for depends on two numbers: how long a new plant takes, and what it costs.

<h2 id="nuclear-build" data-rail="Building new"><span class="num">18</span>What a new one gives, and what it costs</h2>

A large reactor delivers **1.0 to 1.65 gigawatts** of electricity. What it makes in a year depends on how much it runs. The **capacity factor** compares the real output with the output at full power all year round. For the reactors of the world it was **83.7 %** in 2025, which is high for a power plant<sup class="oil-ref tb-ref"><a href="#r-cWnor" title="World Nuclear Outlook Report 2026">[WNA Outlook 2026]</a></sup>. One gigawatt then gives about 7.3 terawatt-hours a year<sup class="oil-ref tb-ref"><a href="#r-cOwn" title="Calculated for this post from the values named in the text">[own calculation]</a></sup>. The reason is partly technical and partly money: the fuel is cheap and the building is dear, so an idle reactor is a loss. Reactors can follow demand. French rules allow changes of up to 5 % of full power per minute<sup class="oil-ref tb-ref"><a href="#r-cRamp" title="Article on load following of French reactors">[EPJ Nuclear 2022]</a></sup>. But they earn less when they do.

In December 2026 the World Nuclear Association counts 445 operable reactors with 408 gigawatts in 32 countries, and 81 under construction<sup class="oil-ref tb-ref"><a href="#r-cToday" title="Nuclear Power in the World Today">[WNA world 2026]</a></sup>. The IAEA's database counts fewer in operation, 415 in January 2026, mainly because it lists 23 idle units separately<sup class="oil-ref tb-ref"><a href="#r-cPris" title="Power Reactor Information System, world statistics">[IAEA PRIS 2026]</a></sup>. In 2025 all together made 2,702 terawatt-hours, a record, and about **9 %** of the world's electricity. In the middle of the 1990s it was 17 %<sup class="oil-ref tb-ref"><a href="#r-cWnor" title="World Nuclear Outlook Report 2026">[WNA Outlook 2026]</a></sup>. Output is flat while the world uses more and more. France is the exception with 57 reactors and about two thirds of its electricity from them<sup class="oil-ref tb-ref"><a href="#r-cFra" title="Nuclear Power in France">[WNA France]</a></sup>.

<figure class="lr-fig" id="nuc-build" data-lr="nuclear_build" markdown="0"><header><span class="lr-title">Years from first concrete to the grid</span><span class="lr-kind">chart</span></header><div class="lr-stage" style="min-height:560px"></div><figcaption>A selection of large reactors connected since 2018, and Hinkley Point C with its present date of 2030. For comparison, Germany's last three. The mark shows the time planned at the start, where I found it. Counted from the start of construction to the first electricity in the grid. Source: World Nuclear Association Reactor Database, December 2026; plans: Euronews, Europe 1, US EIA, Construction Enquirer.</figcaption></figure>
The chart shows two worlds. In China, plants of a proven series were built in about five years: Zhangzhou 2 took 62 months<sup class="oil-ref tb-ref"><a href="#r-cWnor" title="World Nuclear Outlook Report 2026">[WNA Outlook 2026]</a></sup>. The same country needed 8.6 and 9.2 years for its first two EPR, a European design that was new to everyone<sup class="oil-ref tb-ref"><a href="#r-cDb" title="Reactor Database: construction start and first grid connection of each unit">[WNA reactor database]</a></sup>. In Europe and the United States, where hardly anything had been built for a generation, single first units took 10 to 17 years.

| Plant | Net output | Planned | Latest cost | Per kilowatt |
|---|---|---|---|---|
| Olkiluoto 3, Finland | 1.58 GW | about €3 billion | about €11 billion, estimate by experts<sup class="oil-ref tb-ref"><a href="#r-cOlk" title="Finland&#x27;s new nuclear reactor: What does it mean for climate goals and energy security?">[Euronews 2023]</a></sup> | about €7,000 |
| Flamanville 3, France | 1.63 GW | €3.3 billion | €23.7 billion in 2023 euros, with financing, Court of Auditors<sup class="oil-ref tb-ref"><a href="#r-cFla" title="Construction de réacteurs EPR: la Cour des comptes alerte sur le risque de nouvelles dérives">[Europe 1, AFP]</a></sup> | about €14,500 |
| Hinkley Point C, United Kingdom | 2 × 1.63 GW | £18 billion | £35 billion in 2015 prices, £48 billion in today's<sup class="oil-ref tb-ref"><a href="#r-cHpc" title="M&amp;E delay pushes Hinkley C first reactor start up back a year">[Construction Enquirer]</a></sup> | about £10,700 (2015) |
| Vogtle 3 and 4, United States | 2 × 1.12 GW | 14 billion dollars | more than 30 billion dollars<sup class="oil-ref tb-ref"><a href="#r-cVog" title="Plant Vogtle Unit 4 begins commercial operation">[EIA 2024]</a></sup>, nearly 35 billion with a contractor's payment<sup class="oil-ref tb-ref"><a href="#r-cVog2" title="Georgia&#x27;s second new nuclear reactor comes online, most expensive power plant ever built at around $35B">[AP 2024]</a></sup> | about 15,700 dollars |
| Hualong One, China | 1.13 GW | | no audited total; older estimates<sup class="oil-ref tb-ref"><a href="#r-cChina" title="Nuclear Power in China">[WNA China]</a></sup> | 2,600 to 3,500 dollars |

The figures per kilowatt are my own division, and they **do not compare exactly**: some contain interest during construction and some do not, and the price years differ. The pattern is clear all the same.

Why so expensive? Four reasons are often given. The designs were not finished when building began. Suppliers and welders had lost practice. Every fault in nuclear-grade steel or concrete has to be proven, repaired and documented. And during all the years of delay the loans cost interest while nothing is earned. A series built by the same teams, one after another, is the best-known cure, and China shows it.

France wants to try this. In December 2026 EDF's board approved six **EPR2** reactors for 72.8 billion euros in 2020 prices, subject to the approval of state aid by the European Commission. The first, at Penly, is meant to run in 2038<sup class="oil-ref tb-ref"><a href="#r-cEpr2" title="The EDF Board of Directors authorises the final investment decision for the first 6 reactors of the EPR2 programme">[EDF 2026]</a></sup>. China alone has 41 reactors under construction<sup class="oil-ref tb-ref"><a href="#r-cChina" title="Nuclear Power in China">[WNA China]</a></sup>, about half of all in the world.

{: .da-bridge}
There is one more way to get energy from the nucleus. It has been promised for longer than most reactors have been running.

<h2 id="nuclear-fusion" data-rail="Fusion"><span class="num">19</span>And fusion?</h2>

Heavy nuclei give energy when they break, very light ones when they **merge**. That is how the sun shines. On Earth the easiest pair is deuterium and tritium, two heavy forms of hydrogen. Together they make helium and a fast neutron, and release 17.6 million electronvolts<sup class="oil-ref tb-ref"><a href="#r-cFus" title="Nuclear Fusion Power">[WNA fusion]</a></sup>. That is less than a tenth of a fission, but the partners are so light that a kilogram gives about four times as much.

The two nuclei repel each other, and to touch they have to collide at tens of millions of degrees. At that temperature the gas is a **plasma**, too hot for any wall. One way is to hold it with magnets in a ring, as in the tokamak **ITER** in France or the stellarator **Wendelstein 7-X** in Greifswald. The other is to crush a tiny pellet with lasers so fast that it burns before it flies apart.

There is real progress. The laser facility NIF in California first got more energy from the pellet than the laser light put in, 3.15 megajoules in December 2022, and reached 8.6 in April 2025. The lasers themselves draw far more from the grid than that. JET in England released 69 megajoules in five seconds in 2023, enough to boil about 200 litres of water. The French tokamak WEST held a plasma for 1,337 seconds in February 2025, without fusing tritium<sup class="oil-ref tb-ref"><a href="#r-cFus" title="Nuclear Fusion Power">[WNA fusion]</a></sup>.

No machine has yet delivered electricity. ITER, which is itself only an experiment, plans its first research operation for 2034 and deuterium with tritium for 2039<sup class="oil-ref tb-ref"><a href="#r-cFus" title="Nuclear Fusion Power">[WNA fusion]</a></sup>. Several start-ups name earlier dates. A power plant would also have to breed its own tritium and survive years of fast neutrons, and neither has been shown. Fusion cannot run away like Chernobyl, and it leaves no fission products, although its walls become radioactive. For the electricity supply of the next two decades it should not be counted on.

{: .da-bridge}
So far every machine in this post has made heat first and moved steam or gas second. The next ones do without any heat at all.

<p class="da-part">Part IV<strong>Wind and sun</strong></p>

<h2 id="wind" data-rail="Why a blade turns"><span class="num">20</span>Wind: why a blade turns</h2>

Every plant so far in this post boiled water or burned gas to push a turbine round. A wind turbine skips all of that. The air is already moving, because the sun heats the ground unevenly, and the machine only has to slow it down.

The simplest wind machine would be a paddle that the wind pushes along. It works badly: a paddle can never move faster than the wind behind it. A modern blade works like the wing of an aircraft. Its cross-section is rounded in front, sharp behind and curved on one side. Air streaming past it is bent off its course. The pressure on one side falls, the pressure on the other side is higher, and the difference pulls the blade sideways, across the stream. This pull is called **lift**. There is also **drag**, the friction that holds the blade back, but on a good blade the lift is far stronger<sup class="oil-ref tb-ref"><a href="#r-ddoe" title="How do wind turbines work?">[US DOE]</a></sup>.

The trick is what the blade "feels". Cycle on a calm day and you feel a headwind that you make yourself. A blade tip does the same. The wind comes from the front of the rotor, but the blade also races sideways through the air, so the air seems to come almost from ahead of it, along its path. The sum of the two is the **apparent wind**. Lift stands at right angles to the apparent wind. Because that wind comes in at a slant, the lift points mostly downwind (this part bends the blade and pushes against the tower) and a little forwards, in the direction of turning. That small forward part does all the work.

<figure class="lr-fig" id="d-lift" data-lr="wind_lift" markdown="0"><header><span class="lr-title">What a blade feels, from root to tip</span><span class="lr-kind">model</span></header><div class="lr-stage" style="min-height:330px"></div><figcaption>A slice through the blade, seen from its tip. Move along the blade or change the wind. The apparent wind is the sum of the real wind (slowed to two thirds at the rotor, as in Betz's ideal case) and the blade's own motion. Lift is drawn at right angles to it, drag is left out. The rotor has the data of the IEA 15 MW reference turbine; the angle of attack is fixed at 6 degrees. Source: own calculation, NREL / IEA Wind 2020.</figcaption></figure>
This also explains why blades are twisted. Near the hub a blade moves slowly and the air comes nearly from the front. At the tip it races, and the air comes almost edge-on. To meet the air at the same small angle everywhere, the blade has to be turned steeply at the root and lie almost flat in the plane of the rotor at the tip.

Lift can drive the blade faster than the wind itself. The ratio of the two is the **tip-speed ratio**: the speed of the blade tip divided by the wind speed. If the rotor turns too slowly, much of the air slips through between the blades without being used. If it turns too fast, each blade ploughs through the churned air of the one before, and drag eats the gain. For a rotor with three blades the best value is somewhere between 7 and 9<sup class="oil-ref tb-ref"><a href="#r-dnre" title="Definition of a 5-MW Reference Wind Turbine for Offshore System Development">[NREL 2009]</a></sup><sup class="oil-ref tb-ref"><a href="#r-diea" title="Definition of the IEA 15-Megawatt Offshore Reference Wind Turbine">[NREL / IEA Wind 2020]</a></sup>. The 15 MW reference turbine that researchers of the International Energy Agency published in 2020 is designed for 9, with a tip speed of at most 95 metres per second<sup class="oil-ref tb-ref"><a href="#r-diea" title="Definition of the IEA 15-Megawatt Offshore Reference Wind Turbine">[NREL / IEA Wind 2020]</a></sup>. That is 342 km/h, at only 7.6 turns a minute.

**Why three blades?** One blade would be cheapest, but it needs a counterweight and shakes. Two blades catch almost as much wind as three, but a two-bladed rotor is easy to swing round when the blades stand upright and hard when they lie level, so it jerks every time the machine turns to follow the wind. With three blades that resistance is the same in every position. A fourth blade would add weight and cost and hardly any energy.

A blade that is pulled along by its own lift is a neat idea, but how much is there to win?
{: .da-bridge}

<h2 id="wind-power" data-rail="Power in the wind"><span class="num">21</span>How much power is in the wind</h2>

Think of the air that passes through the circle swept by the blades in one second. It is a cylinder of air: its base is the swept area $$A$$, its length is the wind speed $$v$$. It has a mass, and moving mass carries energy. Written out, the power in the wind is

$$P_{wind} = \tfrac{1}{2}\,\rho\,A\,v^3$$

where $$\rho$$ is the density of air, about 1.225 kg per cubic metre at sea level and 15 °C. Three things follow from this short line.

- **The size counts twice.** The area grows with the square of the diameter. A rotor twice as wide sweeps four times the area. This is the reason why turbines keep growing.
- **The wind counts three times.** Twice the wind speed brings twice as much air per second, and each kilogram carries four times the energy. Together that is **eight times the power**. A site with 8 m/s offers more than twice the power of one with 6 m/s.
- **Height helps.** The ground, trees and houses brake the wind. Higher up it blows faster and more steadily, so a tall tower pays.

A worked example. The average turbine that went into operation on land in Germany in 2025 had a rotor of 151 m, a hub at 146 m and a generator of 5.46 MW<sup class="oil-ref tb-ref"><a href="#r-dwgy" title="Status des Windenergieausbaus an Land in Deutschland, Jahr 2025">[Deutsche WindGuard / FA Wind und Solar 2026]</a></sup>. Its rotor sweeps 17,900 square metres, about two and a half football pitches. In a wind of 8 m/s (a fresh breeze that moves small trees), 5.6 MW of wind flow through that circle<sup class="oil-ref tb-ref"><a href="#r-down" title="Own calculation from the formulas and data named in the text (bin/plants_article/40_solar_wind_data.py)">[own calculation]</a></sup>.

The machine cannot have all of it. To take all the energy it would have to stop the air, and then the air would pile up behind the rotor and no more could follow. If it hardly brakes the air, it hardly takes any energy. In between there is a best point: slow the air to **one third** of its speed. Then the rotor takes 16/27, or **59.3 %**, of the power in the wind. The German physicist Albert Betz published this in 1919, others found it at about the same time, and it holds for any shape of blade in an open stream<sup class="oil-ref tb-ref"><a href="#r-dbet" title="Betz&#x27;s law, with the derivation">[Wikipedia, Betz]</a></sup>. The share that a real rotor takes is called its **power coefficient**. The design value of the 15 MW reference turbine is 0.489, or 49 %<sup class="oil-ref tb-ref"><a href="#r-diea" title="Definition of the IEA 15-Megawatt Offshore Reference Wind Turbine">[NREL / IEA Wind 2020]</a></sup>. After losses in bearings, gears, generator and converter about 44 % may reach the cable. So of our 5.6 MW about 2.5 MW become electricity, enough for 1,200 kettles of 2 kW<sup class="oil-ref tb-ref"><a href="#r-down" title="Own calculation from the formulas and data named in the text (bin/plants_article/40_solar_wind_data.py)">[own calculation]</a></sup>.

At 10.4 m/s our turbine reaches the full 5.46 MW. If the wind blows harder still, it must not take more, because the generator, the cables and the blades are built for this figure. It lets the surplus pass.

<figure class="lr-fig" id="d-power" data-lr="wind_power" markdown="0"><header><span class="lr-title">One turbine, any wind</span><span class="lr-kind">model</span></header><div class="lr-stage" style="min-height:330px"></div><figcaption>Move the wind. Left: the rotor, seen from the side the wind comes from, turns at its true speed. Right: the electric power against the wind speed, and the wind's own power for comparison. Below rated wind the rotor follows the wind at a constant tip-speed ratio; above it the blades turn out of the wind (pitch) and hold the power. Formula: P = ½ ρ A v³ × 0.44, stopped at the rated power. The pitch angle is solved from a common textbook formula for the power coefficient, not from a maker's data. Data: WindGuard 2026 (average turbine of 2025), NREL / IEA Wind 2020 (15 MW).</figcaption></figure>
The curve has four parts, and every turbine has the same four.

| Wind speed | What the turbine does |
|---|---|
| below about 3 m/s | It idles. The wind has too little force to cover the machine's own needs. Around **3 m/s** it **cuts in**<sup class="oil-ref tb-ref"><a href="#r-dves" title="V172-7.2 MW, product page">[Vestas 2026]</a></sup><sup class="oil-ref tb-ref"><a href="#r-dnor" title="Technische Beschreibung Nordex N163/6.X">[Nordex 2023]</a></sup>. |
| 3 to about 10 or 11 m/s | Part load. Every bit more wind gives much more power. The blades stand at their best angle, and the speed of the rotor follows the wind. |
| about 11 to 25 m/s | Full load at the **rated power**. The blades turn a few degrees about their own length, so that they catch less lift. |
| above 25 m/s, a storm | **Cut-out.** The blades turn edge-on to the wind (feathering), lift disappears, and the rotor trundles to a halt or idles<sup class="oil-ref tb-ref"><a href="#r-dves" title="V172-7.2 MW, product page">[Vestas 2026]</a></sup>. |

The shut-down in a storm loses little energy, because such hours are rare. On a grid with many turbines the sudden stop is a problem of its own, so newer machines reduce their power step by step instead of stopping all at once. Vestas, for example, offers this high-wind operation as standard on its V172<sup class="oil-ref tb-ref"><a href="#r-dves" title="V172-7.2 MW, product page">[Vestas 2026]</a></sup>.

Now we know what the rotor can take. The next question is how a turning hub becomes a current in a cable.
{: .da-bridge}

<h2 id="nacelle" data-rail="Inside the nacelle"><span class="num">22</span>Inside the nacelle: from slow turns to grid current</h2>

The house on top of the tower is called the **nacelle**. It is as large as a bus or, at sea, as a detached house. Everything that turns wind into electricity sits in it. The figure walks along the path of the energy, from the air to the cable.

<figure class="lr-fig" id="d-turbine" data-lr="wind_turbine" markdown="0"><header><span class="lr-title">From the wind to the grid in twelve steps</span><span class="lr-kind">step by step</span></header><div class="lr-stage" style="min-height:440px"></div><figcaption>A geared turbine of the 5 to 7 MW class with the housing taken off. The order of the parts follows the Nordex N163 (gearbox, generator with converter and transformer in the nacelle). Shapes are simplified and the shafts are drawn thicker than they are. The slow side turns slowly, the fast side quickly, but the real ratio of about 1 to 100 is not shown. Sources: Nordex 2023, NREL 2009.</figcaption></figure>
**The hub and the pitch drives.** The three blades are bolted to a cast-iron hub. Each stands on a large ring bearing and can be turned about its own long axis by an electric motor with a small gearbox and an emergency power supply<sup class="oil-ref tb-ref"><a href="#r-dnor" title="Technische Beschreibung Nordex N163/6.X">[Nordex 2023]</a></sup>. This **pitch system** is the throttle and at the same time the main brake. If the grid fails, the blades turn out of the wind on stored energy, each by itself. The mechanical brake is only there to hold the rotor still for maintenance<sup class="oil-ref tb-ref"><a href="#r-dnor" title="Technische Beschreibung Nordex N163/6.X">[Nordex 2023]</a></sup>.

**The gearbox.** Large rotors turn slowly, and generators like to turn fast. In the published 5 MW reference turbine of the American laboratory NREL, the rotor makes 12.1 turns a minute and the generator 1,174. Between them sits a gearbox with a ratio of 97 to 1<sup class="oil-ref tb-ref"><a href="#r-dnre" title="Definition of a 5-MW Reference Wind Turbine for Offshore System Development">[NREL 2009]</a></sup>. Why not turn slowly all the way? Power is turning force (torque) times speed. The slower the shaft, the greater the torque for the same power, and the size of a generator follows its torque. A fast generator is small and light. The price is a gearbox: heavy, full of oil, and expensive to change at 150 m above ground.

**Direct drive.** The other way is to leave out the gearbox and build a very large, slow generator with strong permanent magnets on a ring. This is common at sea, where every repair needs a ship. In the 15 MW reference design, a direct-drive machine, the generator alone holds 181 tonnes of iron, 9 tonnes of copper and 24 tonnes of magnets<sup class="oil-ref tb-ref"><a href="#r-diea" title="Definition of the IEA 15-Megawatt Offshore Reference Wind Turbine">[NREL / IEA Wind 2020]</a></sup>. Siemens Gamesa gives 500 tonnes for the nacelle of its 14 MW direct-drive turbine<sup class="oil-ref tb-ref"><a href="#r-dsgr" title="Siemens Gamesa launches 14-MW offshore direct drive turbine">[CompositesWorld 2020]</a></sup>. Both designs are built, and neither has driven out the other.

**The generator and the converter.** Here is the point that sets a wind turbine apart from a coal, gas or nuclear unit. A large steam turbine turns at exactly 3,000 turns a minute, locked to the 50 hertz of the grid. A wind rotor must be free to turn faster and slower with the wind. So its generator gives alternating current whose **frequency goes up and down**. No grid could take that. The current first has to be rebuilt by power electronics, and there are two ways:

- **Full converter.** All of the current is turned into direct current and then cut into a clean 50 hertz alternating current. The generator is completely decoupled from the grid. The Vestas V172 with 7.2 MW works this way ("full scale")<sup class="oil-ref tb-ref"><a href="#r-dves" title="V172-7.2 MW, product page">[Vestas 2026]</a></sup>, and so do direct-drive machines.
- **Doubly fed generator** (DFIG). The outer, fixed winding is connected to the grid directly. Only the current of the turning winding runs through a converter, which adds the missing turns electrically. So only part of the power has to pass the electronics, which saves money and losses. The Nordex N163 works this way<sup class="oil-ref tb-ref"><a href="#r-dnor" title="Technische Beschreibung Nordex N163/6.X">[Nordex 2023]</a></sup>.

**The transformer.** The generator and converter of the Nordex machine work at 950 volts<sup class="oil-ref tb-ref"><a href="#r-dnor" title="Technische Beschreibung Nordex N163/6.X">[Nordex 2023]</a></sup>. At 5 MW that would mean more than 3,000 amperes, far too much for a long cable. A transformer lifts the voltage to the medium voltage of the wind farm, usually 20 to 36 thousand volts on land<sup class="oil-ref tb-ref"><a href="#r-dnor" title="Technische Beschreibung Nordex N163/6.X">[Nordex 2023]</a></sup>, and the current falls in proportion. Then the power runs down the tower.

**Yaw.** A wind vane on the roof measures where the wind comes from. If the direction changes, electric motors with small cog wheels turn the whole nacelle on a toothed ring on top of the tower<sup class="oil-ref tb-ref"><a href="#r-dnor" title="Technische Beschreibung Nordex N163/6.X">[Nordex 2023]</a></sup>. This happens slowly, with the full weight of the nacelle on the ring. The cables hang freely in the tower and can take a few twists. After that the turbine turns back and untwists them.

The same machine is built on a hill in Hesse and in the middle of the North Sea. What changes is the size, and what it stands on.
{: .da-bridge}

<h2 id="wind-size" data-rail="Land and sea"><span class="num">23</span>On land and at sea: sizes, foundations, building</h2>

<figure class="lr-fig" id="d-size" data-lr="wind_sizes" markdown="0"><header><span class="lr-title">How large they are</span><span class="lr-kind">drawing to scale</span></header><div class="lr-stage" style="min-height:320px"></div><figcaption>All at the same scale. Reference 2009: NREL 5 MW design. Land 2025: average of the 958 turbines commissioned in Germany in 2025. Sea: Vestas V236 of the wind farm He Dreiht. For comparison Cologne Cathedral (157 m). Point at a turbine for its data. Sources: NREL 2009, WindGuard 2026, EnBW 2026.</figcaption></figure>
In ten years the average new turbine on land in Germany doubled its power, from 2.7 MW in 2015 to 5.46 MW in 2025. Those approved in 2025 already average 6.3 MW, with hubs above 158 m<sup class="oil-ref tb-ref"><a href="#r-dwgy" title="Status des Windenergieausbaus an Land in Deutschland, Jahr 2025">[Deutsche WindGuard / FA Wind und Solar 2026]</a></sup>. At sea it goes faster. The turbines commissioned in German waters in the first half of 2026 had on average 12.8 MW, a rotor of 213 m and a hub at 143 m<sup class="oil-ref tb-ref"><a href="#r-doff" title="Status of Offshore Wind Energy Development, First Half 2026">[Deutsche WindGuard 2026]</a></sup>. The hub is no higher than on land, because the sea is smooth and hardly brakes the wind.

The wind farm He Dreiht, about 90 km north-west of Borkum, was opened in September 2026. It has 64 turbines of 15 MW each, with rotors of 236 m<sup class="oil-ref tb-ref"><a href="#r-denb" title="The He Dreiht North Sea wind farm at a glance">[EnBW 2026]</a></sup>. In a wind of 10 m/s about 540 tonnes of air pass through one such rotor **every second**<sup class="oil-ref tb-ref"><a href="#r-down" title="Own calculation from the formulas and data named in the text (bin/plants_article/40_solar_wind_data.py)">[own calculation]</a></sup>. One full turn takes about 8 seconds and at full power yields around 33 kWh, as much as four households use in a day<sup class="oil-ref tb-ref"><a href="#r-down" title="Own calculation from the formulas and data named in the text (bin/plants_article/40_solar_wind_data.py)">[own calculation]</a></sup><sup class="oil-ref tb-ref"><a href="#r-denb" title="The He Dreiht North Sea wind farm at a glance">[EnBW 2026]</a></sup>.

What does such a thing weigh? For the 15 MW reference turbine the figures are public<sup class="oil-ref tb-ref"><a href="#r-diea" title="Definition of the IEA 15-Megawatt Offshore Reference Wind Turbine">[NREL / IEA Wind 2020]</a></sup>:

| Part of the 15 MW reference turbine | Tonnes |
|---|---|
| One blade, 117 m long | 65 |
| Rotor and nacelle together | 1,017 |
| Tower | 860 |
| Monopile, the steel tube in the seabed | 1,318 |

**Foundations.** The wind pushes at the top of a tower more than 100 m high, so the foundation mainly has to stop the turbine from **tipping over**. On land that is done by weight and width: a round slab of reinforced concrete, buried so that only the ring for the tower can be seen. Published figures for one foundation run from 650 to 1,300 cubic metres of concrete, depending on turbine and ground<sup class="oil-ref tb-ref"><a href="#r-dcor" title="Faktencheck: Trotz Zement im Fundament, Windkraft spart CO2">[Correctiv]</a></sup>, plus roughly 100 to 200 tonnes of steel<sup class="oil-ref tb-ref"><a href="#r-dmim" title="Falsche Zahlen: Für das Fundament einer Windenergieanlage werden 100 bis 200 Tonnen Stahl benötigt">[Mimikama]</a></sup>.

At sea most turbines stand on a **monopile**, a single steel tube driven into the seabed. Those of He Dreiht are 70 m long, 9.2 m wide and weigh about 1,350 tonnes each. A floating crane drove all 64 of them in about three months<sup class="oil-ref tb-ref"><a href="#r-dfou" title="All 64 foundations of offshore wind farm He Dreiht are installed">[EnBW 2024]</a></sup>. Here the seabed holds the tube on all sides, like a post in the ground. In deeper water, lattice frames on several legs (jackets) take over, and beyond that floating platforms on anchor chains.

**How one is put up on land.** First come the road and a firm pad for the crane, then the foundation, which needs weeks to harden. The tower follows, ring by ring. After that the nacelle, often in several lifts, and the hub. The blades come last, one at a time, held level in a cradle, and are bolted to the hub at full height. This needs calm air. On a wind farm in Brandenburg with hubs at 179 m, built in 2025, three cranes of the 800-tonne class worked with a device that holds the blade steady with two propellers, and could go on in winds of up to 30 km/h<sup class="oil-ref tb-ref"><a href="#r-dlie" title="Three Liebherr 800-tonne cranes at a wind farm">[Liebherr 2026]</a></sup>. The place with the best wind is therefore the place where the builders wait the longest.

**From sea to shore.** At sea the turbines hang on common cables in the seabed, the **inter-array cables**, like lamps on a chain. In He Dreiht these add up to about 100 km<sup class="oil-ref tb-ref"><a href="#r-denb" title="The He Dreiht North Sea wind farm at a glance">[EnBW 2026]</a></sup>. They used to run to a transformer platform first. In the newest German farms they go at 66,000 volts straight to a **converter platform**<sup class="oil-ref tb-ref"><a href="#r-dbor" title="TenneT, offshore grid connection BorWin5">[TenneT / Power Technology]</a></sup>. There the alternating current becomes direct current, because a long cable for alternating current would spend much of its capacity on charging and discharging itself, fifty times a second. The platform for He Dreiht weighs about 12,300 tonnes on its upper part alone<sup class="oil-ref tb-ref"><a href="#r-dall" title="Pioneering Spirit vessel sets down North Sea BorWin converter station">[Offshore Magazine 2025]</a></sup>. From there the power runs 120 km under the sea and 110 km under land<sup class="oil-ref tb-ref"><a href="#r-denb" title="The He Dreiht North Sea wind farm at a glance">[EnBW 2026]</a></sup>. Why direct current wins over long distances, and how the converters work, is told in the post on the grid, in the section on [high-voltage direct current](/blog/2026/electrical-grid/#hvdc).

**Wakes.** A turbine takes energy out of the air, so the air behind it is slower and full of eddies. This **wake** can be felt many rotor widths downwind. In the Danish wind farm Horns Rev the turbines stand seven rotor diameters apart. When the wind blows exactly along a row, the second turbine was measured to give about 38 % less than the first<sup class="oil-ref tb-ref"><a href="#r-dlin" title="Evaluating wind flow fields using remote sensing devices, citing the Horns Rev measurements">[Patent US 9,519,056]</a></sup>. As the wind turns, the loss falls quickly<sup class="oil-ref tb-ref"><a href="#r-dwak" title="Effects of Wind Direction on Turbine Wakes and Power Losses in a Large Wind Farm">[Porté-Agel et al. 2013]</a></sup>. Averaged over the year it is much smaller, but it is the reason why turbines stand hundreds of metres apart and why neighbouring wind farms at sea take wind from each other.

A big turbine in a good place is one thing. What does it bring over a whole year?
{: .da-bridge}

<h2 id="wind-year" data-rail="A year of wind"><span class="num">24</span>What a turbine yields in a year</h2>

The number on the turbine, 5.46 MW, is what it **can** give in strong wind. What it gives over the year is energy, in megawatt hours. The bridge between the two is the **capacity factor**: the energy of a year divided by the energy it would have made at full power for all 8,760 hours. The same thing is often given in hours, as **full-load hours**.

From 2015 to 2025, wind turbines on land in Germany reached on average 1,759 full-load hours a year, a capacity factor of 20.1 %. At sea it was 3,197 hours or 36.5 %, and for solar plants 965 hours or 11.0 %<sup class="oil-ref tb-ref"><a href="#r-aIse" title="Stromerzeugung in Deutschland im Jahr 2025, detailed slides (full-load hours, pages 51 and 52)">[Fraunhofer ISE 2026]</a></sup>. These are averages of the whole fleet, old machines included, and after everything that is switched off when the grid is full.

The place makes the difference. I took ten years of hourly wind speeds from the weather archive ERA5 (2016 to 2025) and ran them through the same power curve for eight places.

<figure class="lr-fig" id="d-places" data-lr="wind_places" markdown="0"><header><span class="lr-title">The same wind turbine in eight places</span><span class="lr-kind">map and chart</span></header><div class="lr-stage" style="min-height:440px"></div><figcaption>Capacity factor in per cent, before wakes, faults, ice, noise limits and shut-downs, so clearly above what a real farm feeds in. On land the average turbine of 2025 (5.46 MW, rotor 151 m, hub 146 m), at sea the 15 MW reference turbine (hub 150 m). ERA5 has a grid of about 30 km and does not see hills, so a good ridge in the south is better than shown here. Click a place to see how many hours a year each wind speed blows. Source: own calculation from ERA5 (Open-Meteo), 2016 to 2025.</figcaption></figure>
The mean wind speed at hub height is about 8 m/s near Husum in the north and 5.1 m/s near Regensburg in the south. The calculated yield differs by a factor of two and a half<sup class="oil-ref tb-ref"><a href="#r-down" title="Own calculation from the formulas and data named in the text (bin/plants_article/40_solar_wind_data.py)">[own calculation]</a></sup><sup class="oil-ref tb-ref"><a href="#r-down" title="Own calculation from the formulas and data named in the text (bin/plants_article/40_solar_wind_data.py)">[own calculation]</a></sup>. That is the cube of the wind speed at work, softened because the turbine cannot use strong wind beyond its rated power. In the south, makers answer with a large rotor on a modest generator and with taller towers. In Bavaria the new turbines of 2025 had hubs at 163 m on average, in Schleswig-Holstein at 110 m<sup class="oil-ref tb-ref"><a href="#r-dwgy" title="Status des Windenergieausbaus an Land in Deutschland, Jahr 2025">[Deutsche WindGuard / FA Wind und Solar 2026]</a></sup>.

At the end of June 2026, 29,248 turbines with almost 70 GW stood on land in Germany<sup class="oil-ref tb-ref"><a href="#r-dwgh" title="Status of Onshore Wind Energy Development in Germany, first half of 2026">[FA Wind und Solar 2026]</a></sup>, and 1,764 turbines with 10.8 GW at sea<sup class="oil-ref tb-ref"><a href="#r-doff" title="Status of Offshore Wind Energy Development, First Half 2026">[Deutsche WindGuard 2026]</a></sup>. In 2025 they produced about 106 TWh on land and 26 TWh at sea<sup class="oil-ref tb-ref"><a href="#r-aIse" title="Stromerzeugung in Deutschland im Jahr 2025, detailed slides (full-load hours, pages 51 and 52)">[Fraunhofer ISE 2026]</a></sup>. The year had an unusually weak spring for wind. In the first half of 2026 wind supplied 30 % of Germany's public net electricity<sup class="oil-ref tb-ref"><a href="#r-dhal" title="Press release on the first half of 2026">[Fraunhofer ISE 2026]</a></sup>.

Wind blows more in winter, by night as well as by day, and comes in waves of a few days. The other great newcomer keeps an entirely different timetable.
{: .da-bridge}

<h2 id="solar" data-rail="Light in silicon"><span class="num">25</span>Sun: what light does in silicon</h2>

A solar cell has no moving parts, no steam, no flame. Light falls in and current comes out. It is the only large power source in this post that manages **without a generator**.

Light comes in small packets, called **photons**. Blue light has photons with much energy, red ones carry less, and invisible infrared less still. Silicon is a crystal in which every atom holds on to its neighbours with its outer electrons. In the dark these electrons are tied up in the bonds and cannot conduct a current. A photon with enough energy can knock one loose. It takes at least 1.12 electronvolts<sup class="oil-ref tb-ref"><a href="#r-dsil" title="General properties of silicon">[PVEducation]</a></sup>, the **band gap** of silicon. An electronvolt is the energy an electron gains when it crosses a voltage of one volt. Photons with a wavelength longer than about 1,100 nanometres, in the infrared, carry less than that and pass straight through.

Where the electron has left, a gap remains in the bond. A neighbouring electron can slip into it, so the gap wanders, like the empty square in a sliding puzzle. This **hole** behaves like a positive charge. Left alone, electron and hole would soon meet again and turn back into heat. The art of the solar cell is to pull them apart in time.

That is done with a built-in slope for charges. One side of the silicon gets a trace of phosphorus, which brings one electron too many (**n-type**). The other gets a trace of boron, which has one too few (**p-type**). Where the two layers touch, electrons spill over and leave fixed electric charges behind. The result is an electric field that points one way only: the **p-n junction**. Electrons that get there are swept to the n-side, holes to the p-side. Connect the two sides with a wire, and the electrons take the way round through it. That is the current.

<figure class="lr-fig" id="d-cell" data-lr="solar_cell" markdown="0"><header><span class="lr-title">From a ray of light to a current</span><span class="lr-kind">step by step</span></header><div class="lr-stage" style="min-height:370px"></div><figcaption>A cut through a cell. In reality the wafer is about 0.14 mm thick and the n-layer at the top less than a thousandth of a millimetre; it is drawn far too thick here so that it can be seen. This is the classic form with boron in the wafer. Most cells made today use an n-type wafer with the junction the other way round; the principle is the same. Sources: PVEducation, Fraunhofer ISE PV Report 2026.</figcaption></figure>
One cell gives a bit more than 0.6 volts, no matter how large it is. The voltage is set by the material, the current by the area and the light. That is why many cells have to be connected in a chain.

**Why not 100 %?** Two losses cannot be avoided with a single material. About 19 % of the sun's energy comes in photons that are too weak for silicon. Of the stronger ones only 1.12 electronvolts can be used, and the rest shakes the crystal and becomes heat. That costs roughly another 33 %<sup class="oil-ref tb-ref"><a href="#r-dsho" title="Shockley–Queisser limit">[Wikipedia, Shockley–Queisser]</a></sup>. A third loss comes on top: a warm body that takes in light must also give some back, so some electrons and holes always find each other again. In 1961 William Shockley and Hans-Joachim Queisser worked out how to calculate what is left. With today's figures for sunlight the best possible material, with a band gap of 1.34 electronvolts, reaches **33.7 %**<sup class="oil-ref tb-ref"><a href="#r-dtno" title="Photovoltaic materials: Present efficiencies and future challenges">[Polman et al. 2016]</a></sup>. For silicon, with its own additional losses, the accepted limit is 29.4 %<sup class="oil-ref tb-ref"><a href="#r-dric" title="Reassessment of the Limiting Efficiency for Crystalline Silicon Solar Cells">[Richter et al. 2013]</a></sup>.

Real cells come remarkably close. The laboratory record stood at 28.13 % in April 2026<sup class="oil-ref tb-ref"><a href="#r-dlon" title="Longi announces world record efficiency of 28.13% for silicon solar cell">[pv magazine 2026]</a></sup>. Modules on sale had 23.3 % on average, weighted by sales, with a range from 22.0 to 25.5 %<sup class="oil-ref tb-ref"><a href="#r-dpvr" title="Photovoltaics Report">[Fraunhofer ISE, PV Report 2026]</a></sup>. A module loses against a cell because of its frame, the gaps between cells, the glass and the wiring. To get beyond the limit one needs two materials on top of each other, one for the blue and one for the red part of the light. Such **tandem cells** of perovskite on silicon have passed 35 % in the laboratory<sup class="oil-ref tb-ref"><a href="#r-dpvr" title="Photovoltaics Report">[Fraunhofer ISE, PV Report 2026]</a></sup>.

<figure class="lr-fig" id="d-split" data-lr="solar_split" markdown="0"><header><span class="lr-title">Where the sunlight goes in a silicon module</span><span class="lr-kind">chart</span></header><div class="lr-stage" style="min-height:90px"></div><figcaption>Shares of the energy of sunlight, rounded. The first two losses follow from the band gap. The rest is what remains between them and an average module of 23.3 %: recombination, voltage, reflection, frame and wiring. Sources: Shockley–Queisser article, Fraunhofer ISE PV Report 2026, own subtraction.</figcaption></figure>
A cell makes 0.6 volts. The grid wants hundreds of thousands, and it wants them alternating.
{: .da-bridge}

<h2 id="solar-system" data-rail="Module to grid"><span class="num">26</span>From the module to the grid: direct current becomes alternating</h2>

What a solar cell gives is **direct current**: it always flows the same way, like that of a battery. The grid runs on alternating current that changes direction a hundred times a second (50 full waves). So every solar plant, from the balcony to the largest field, needs an **inverter**.

<figure class="lr-fig" id="d-grid" data-lr="solar_grid" markdown="0"><header><span class="lr-title">From one cell to the grid</span><span class="lr-kind">step by step</span></header><div class="lr-stage" style="min-height:360px"></div><figcaption>The numbers are for a common 450 W module with 144 cut cells, 1.76 by 1.13 m, under full sun at 25 °C. The string of 26 is my own calculation for a plant with a limit of 1,500 volts and a coldest morning of minus 10 °C. In the step on the best operating point the curve is calculated from the module's data with the simple diode formula. Sources: Trina 2025, Fraunhofer ISE Fakten 2026.</figcaption></figure>
**Module.** The example is a module of the 450 watt class. It has 144 cut cells and gives 44.6 volts and 10.1 amperes at its best point. It weighs 21.8 kg<sup class="oil-ref tb-ref"><a href="#r-dtri" title="Vertex S+ NEG9RC.27, 425 to 450 W, data sheet">[Trina 2025]</a></sup>. With a size of about two square metres, that is an efficiency of 22.5 %<sup class="oil-ref tb-ref"><a href="#r-down" title="Own calculation from the formulas and data named in the text (bin/plants_article/40_solar_wind_data.py)">[own calculation]</a></sup>.

**String.** Modules are plugged one behind the other, plus to minus, into a **string**. The voltages add up, the current stays the same. High voltage is welcome, because it keeps the current and the cable losses small. The limit for this module is 1,500 volts<sup class="oil-ref tb-ref"><a href="#r-dtri" title="Vertex S+ NEG9RC.27, 425 to 450 W, data sheet">[Trina 2025]</a></sup>. Cold matters here: a module gives **more** voltage when it is cold, so the number of modules is set by the coldest bright morning of the year. With minus 10 °C as the lowest cell temperature, 26 modules fit<sup class="oil-ref tb-ref"><a href="#r-down" title="Own calculation from the formulas and data named in the text (bin/plants_article/40_solar_wind_data.py)">[own calculation]</a></sup>.

**The best operating point.** A module can be run at any voltage between zero and its open-circuit value. With no load there is voltage but no current. In a short circuit there is current but no voltage. In both cases the power is zero. In between lies one point with the greatest product of the two, and it moves with every cloud and every degree. The inverter searches for it all the time, by changing the voltage a little and keeping what brings more. This is **maximum power point tracking**, or MPPT.

**Inverter.** Fast electronic switches chop the direct voltage many thousand times a second into pulses of changing width, first in one direction, then in the other. A coil smooths the pulses, and a sine wave of 50 hertz remains. New inverters pass on around 98 % of the power<sup class="oil-ref tb-ref"><a href="#r-dfak" title="Aktuelle Fakten zur Photovoltaik in Deutschland">[Fraunhofer ISE, Fakten 2026]</a></sup>. They watch the grid as well: they start in step with its rhythm and have to help hold its voltage.

**Transformer.** The current of a roof goes straight into the low-voltage grid of the street. A solar park needs a transformer first, which lifts the voltage to that of the regional grid.

**One more thing about heat.** Solar cells like light and dislike warmth. The module of our example loses 0.29 % of its power for each degree above 25 °C<sup class="oil-ref tb-ref"><a href="#r-dtri" title="Vertex S+ NEG9RC.27, 425 to 450 W, data sheet">[Trina 2025]</a></sup>. On a hot day, with cells at 60 °C, that adds up to about 10 %<sup class="oil-ref tb-ref"><a href="#r-down" title="Own calculation from the formulas and data named in the text (bin/plants_article/40_solar_wind_data.py)">[own calculation]</a></sup>. A cool, bright day in May can therefore beat a hot one in July.

Power under full sun is what the label says. How often is there full sun in Germany?
{: .da-bridge}

<h2 id="solar-year" data-rail="A year of sun"><span class="num">27</span>Tilt, direction and the year in Germany</h2>

A module catches most when the light falls on it at right angles. The sun, however, wanders. In Kassel, in the middle of Germany, it stands 62 degrees above the horizon at midday in June and only 15 degrees in December<sup class="oil-ref tb-ref"><a href="#r-down" title="Own calculation from the formulas and data named in the text (bin/plants_article/40_solar_wind_data.py)">[own calculation]</a></sup>. In winter the day is short, the light comes in flat and has a long way through the air, and clouds are frequent.

Not all light comes from the disc of the sun. A large part in Germany is **diffuse**: it comes from the whole sky, scattered by clouds and haze. A module makes electricity from this too, which is why there is output under a grey sky, only much less.

<figure class="lr-fig" id="d-yield" data-lr="solar_yield" markdown="0"><header><span class="lr-title">What a module yields, by tilt, direction and month</span><span class="lr-kind">model</span></header><div class="lr-stage" style="min-height:330px"></div><figcaption>Yield per kilowatt of module power in Kassel (51.3° north). The sky is seen from the south-east. For every month and hour the position of the sun is calculated, and the mean beam and diffuse light of 2016 to 2025 is laid on the tilted plane. 15 % are taken off for heat, dirt, cables and inverter. No shade. Check: for Freiburg the same calculation gives 70 % for a wall facing south and 76 to 78 % for east and west roofs at 40°, against the best roof; Fraunhofer ISE has 71 % and 76 to 78 %. Source: own calculation, radiation from ERA5 (Open-Meteo).</figcaption></figure>
Three things can be learned from playing with it.

1. **The best is flat.** Facing south at 35 to 40 degrees gives most, about 1,080 kWh a year for each kilowatt of module power<sup class="oil-ref tb-ref"><a href="#r-down" title="Own calculation from the formulas and data named in the text (bin/plants_article/40_solar_wind_data.py)">[own calculation]</a></sup>. Fraunhofer ISE reckons with about the same for a new solar park facing south at a shallow angle<sup class="oil-ref tb-ref"><a href="#r-dfak" title="Aktuelle Fakten zur Photovoltaik in Deutschland">[Fraunhofer ISE, Fakten 2026]</a></sup>. But 20 degrees more or less costs only a few per cent.
2. **East and west are fine.** They lose about a fifth of the yearly yield, but deliver more in the morning and the evening, when people need power and the noon peak of all the others is missing.
3. **Winter stays weak.** A south roof in Kassel yields over five times as much in June as in December<sup class="oil-ref tb-ref"><a href="#r-down" title="Own calculation from the formulas and data named in the text (bin/plants_article/40_solar_wind_data.py)">[own calculation]</a></sup>. No tilt can heal this. A steep plane or a wall narrows the gap, at the cost of the summer.

Solar power therefore has a capacity factor of about 11 % in Germany<sup class="oil-ref tb-ref"><a href="#r-aIse" title="Stromerzeugung in Deutschland im Jahr 2025, detailed slides (full-load hours, pages 51 and 52)">[Fraunhofer ISE 2026]</a></sup>. By the end of 2025, 107.6 GW were installed<sup class="oil-ref tb-ref"><a href="#r-dpvr" title="Photovoltaics Report">[Fraunhofer ISE, PV Report 2026]</a></sup>, more than wind on land and at sea together. In the first half of 2026 they fed in 43.2 TWh<sup class="oil-ref tb-ref"><a href="#r-dhal" title="Press release on the first half of 2026">[Fraunhofer ISE 2026]</a></sup>. Wind and sun complement one another over the year: one is strong in winter, the other in summer.

**Roof or field?** A roof costs no land, and part of the power is used in the house. But each roof is a small job of its own, with scaffolding and an odd shape. In the field the same work is done a thousand times over, the modules are better cooled, and the plant is cheaper per kilowatt. About one megawatt fits on a hectare today<sup class="oil-ref tb-ref"><a href="#r-dfak" title="Aktuelle Fakten zur Photovoltaik in Deutschland">[Fraunhofer ISE, Fakten 2026]</a></sup>, which makes roughly a gigawatt hour a year, or the use of some 300 households<sup class="oil-ref tb-ref"><a href="#r-down" title="Own calculation from the formulas and data named in the text (bin/plants_article/40_solar_wind_data.py)">[own calculation]</a></sup>.

**Light on both sides.** Many new modules have glass at the back as well and use the light that the ground throws up. They are called **bifacial**. The maker of our example speaks of 10 to 20 % additional power, depending on the ground<sup class="oil-ref tb-ref"><a href="#r-dtri" title="Vertex S+ NEG9RC.27, 425 to 450 W, data sheet">[Trina 2025]</a></sup>. That is the upper end, for bright ground and a good height. Such modules can even stand upright like a fence, facing east and west, with peaks in the morning and the evening.

**Following the sun.** In large fields the rows can be turned about a long axis, from east in the morning to west in the evening. This **tracking** gives more energy and a broader day. In Germany the rows are often still fixed, while in sunny countries tracking is the rule.

All of these modules begin as sand, and nearly all of them come from one country.
{: .da-bridge}

<h2 id="solar-making" data-rail="How a cell is made"><span class="num">28</span>How a cell is made, and where</h2>

1. **Quartz to raw silicon.** Quartz (silicon and oxygen) is heated with carbon in an electric arc furnace to more than 1,500 °C. The carbon takes the oxygen away. What is left is silicon with a purity of 98 to 99 %<sup class="oil-ref tb-ref"><a href="#r-dupm" title="How are silicon solar cells manufactured?">[UPM 2022]</a></sup>.
2. **Purifying.** That is far too dirty. The silicon is turned into a liquid, trichlorosilane, which can be distilled like brandy. After that it is turned back into solid silicon, now more than 99.9999 % pure<sup class="oil-ref tb-ref"><a href="#r-dupm" title="How are silicon solar cells manufactured?">[UPM 2022]</a></sup>. This **polysilicon** takes a great deal of electricity.
3. **Growing a crystal.** The pieces are melted at over 1,400 °C. A thin seed crystal touches the melt and is slowly drawn upwards while turning. The atoms join on in the pattern of the seed, and a round bar grows, a single crystal<sup class="oil-ref tb-ref"><a href="#r-dupm" title="How are silicon solar cells manufactured?">[UPM 2022]</a></sup><sup class="oil-ref tb-ref"><a href="#r-dcry" title="Crystalline Silicon Photovoltaics Research">[US DOE, silicon]</a></sup>.
4. **Sawing.** Wires set with diamond cut the bar into **wafers**<sup class="oil-ref tb-ref"><a href="#r-dcry" title="Crystalline Silicon Photovoltaics Research">[US DOE, silicon]</a></sup>, today about 0.14 mm thick, not much more than a sheet of paper. One watt of module needs about 2 grams of silicon. In 2004 it took 16<sup class="oil-ref tb-ref"><a href="#r-dpvr" title="Photovoltaics Report">[Fraunhofer ISE, PV Report 2026]</a></sup>.
5. **The cell.** The surface is roughened so that it reflects less. The p-n junction is made in a furnace with a gas that contains the doping atoms. A thin layer of silicon nitride gives the blue colour and swallows reflections. Fine silver lines are printed on as contacts<sup class="oil-ref tb-ref"><a href="#r-dupm" title="How are silicon solar cells manufactured?">[UPM 2022]</a></sup>.
6. **The module.** The cells are soldered into chains, embedded in plastic film, laid under glass and pressed together under heat.

China has made itself the workshop for this. In 2023 it held more than 80 % of world capacity in **every** step of the chain, from polysilicon to the finished module<sup class="oil-ref tb-ref"><a href="#r-dfak" title="Aktuelle Fakten zur Photovoltaik in Deutschland">[Fraunhofer ISE, Fakten 2026]</a></sup>. For wafers and polysilicon, the International Energy Agency expects its share to be still above 80 % in 2030<sup class="oil-ref tb-ref"><a href="#r-detp" title="Energy Technology Perspectives 2026: manufacturing and trade">[IEA ETP 2026]</a></sup>. This is the reason why modules are so cheap, and also a dependence. Fraunhofer ISE calculates that an all-European module would cost about twice as much, some 10 cents more per watt<sup class="oil-ref tb-ref"><a href="#r-dfak" title="Aktuelle Fakten zur Photovoltaik in Deutschland">[Fraunhofer ISE, Fakten 2026]</a></sup>.

**The other way to use the sun: mirrors.** A **solar thermal** power plant makes no use of silicon. Hundreds or thousands of mirrors follow the sun and throw its light on one point at the top of a tower, or on long pipes. Molten salt or oil is heated there, boils water, and from then on everything is as in a coal plant: steam, turbine, generator. The advantage is the heat store. In Noor III in Morocco, with 150 MW and a tower of about 250 m, the hot salt keeps the turbine going for about seven hours after sunset<sup class="oil-ref tb-ref"><a href="#r-dnoo" title="Ouarzazate Solar Power Station (Noor III: 150 MW, tower 250 m, 7 hours of storage)">[Wikipedia: Ouarzazate]</a></sup>. The drawback: mirrors can only focus direct sunlight. Under the hazy sky of Germany they are of little use, and even in sunny countries most new projects now use modules, more and more often with batteries.

Two very different machines, one shared feature: neither delivers what the grid needs without help.
{: .da-bridge}

<h2 id="converter-power" data-rail="What the grid gets"><span class="num">29</span>What comes out, and what it means for the grid</h2>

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

**Electronics can learn it.** A **grid-forming** inverter makes the wave itself and reacts at once when the frequency slips, provided it has some energy in reserve. In January 2026 the four German transmission grid operators began to buy such inertia, with grid-forming batteries as the first candidates<sup class="oil-ref tb-ref"><a href="#r-dine" title="Germany&#x27;s TSOs begin inertia procurement with long-term contracts for grid-forming BESS">[Energy-Storage.news 2026]</a></sup>. The technical requirements such units have to meet come from the association VDE FNN<sup class="oil-ref tb-ref"><a href="#r-dfnn" title="Requirements for system stability">[VDE FNN 2026]</a></sup>.

**The weather sets the output.** Wind and sun can be turned **down** in seconds, faster than any coal unit. Nobody can turn them up. A gigawatt of wind or solar capacity therefore says how much there can be at best, never how much there will be at six o'clock on a January evening. The gap has to be filled by storage, other plants, neighbours and users who can wait.

So the wind turbine and the solar cell save the fuel, and leave the question of the right moment to the rest of the system.
{: .da-bridge}

<p class="da-part">Part V<strong>Water, storage and the rest</strong></p>

<h2 id="water" data-rail="Water"><span class="num">30</span>Falling water: the oldest power plant, and the quickest</h2>

A water power plant burns nothing and boils nothing. The sun has already done the hard work: it lifted water out of the sea and dropped it on a mountain. The plant sits in the way as the water runs back down.

How much electricity is in that? Three things decide it, and you can multiply them in your head. How far the water falls is called the **head** ($$H$$, in metres). How much water comes each second is the **flow** ($$Q$$, in cubic metres per second). Gravity pulls with 9.81. One cubic metre of water weighs 1,000 kg, so the power in kilowatts is

$$P = 9.81 \cdot Q \cdot H \cdot \eta$$

where $$\eta$$ is the share that the machine catches, about 0.9 for a large modern plant. A worked example: let one cubic metre of water, a tonne, fall 100 metres. That gives 981 kilojoules, or about 0.25 kWh after losses. It boils roughly two and a half litres of tea water.<sup class="oil-ref tb-ref"><a href="#r-aOwn" title="Own calculations of the parts on the machine and on the socket; the steps are given in the text">[own calculation]</a></sup> That is little. This is why water power needs either a great deal of water or a great height, and best of all both.

Now the same sum for a giant. At Itaipu, on the border of Brazil and Paraguay, about 700 cubic metres of water per second go through a single machine and fall 118 metres.<sup class="oil-ref tb-ref"><a href="#r-Eitaipu" title="Itaipu Dam">[Wikipedia: Itaipu]</a></sup> That is 9.81 × 700 × 118 = 810,000 kW in the water. At 90 % the generator would deliver about 730 MW; its rated power is 700 MW.<sup class="oil-ref tb-ref"><a href="#r-Eitaipu" title="Itaipu Dam">[Wikipedia: Itaipu]</a></sup><sup class="oil-ref tb-ref"><a href="#r-aOwn" title="Own calculations of the parts on the machine and on the socket; the steps are given in the text">[own calculation]</a></sup> The formula is as simple as it looks.

### Two ways to catch a river

A **run-of-river plant** stands in the river itself. A low weir lifts the water by a few metres and the turbines take whatever the river brings, day and night. It can store almost nothing, so its output follows rain and snow melt. Most German plants on the Rhine, Inn, Danube or Lech are of this kind.

A **reservoir plant** has a dam high enough to keep weeks or months of water. The lake is a store of energy with a tap. The operator lets the water down when electricity is scarce. The dam therefore does two jobs: it creates the head, and it moves the energy from the wet season to the dry one.

### Through a dam, step by step

<figure class="lr-fig" id="e-dam" data-lr="e_dam" markdown="0"><header><span class="lr-title">Inside a dam and its powerhouse</span><span class="lr-kind">step by step</span></header><div class="lr-stage" style="min-height:560px"></div><figcaption>Follow one drop from the lake to the river. The block is cut open along the water path. Sizes are those of a typical 100 m concrete dam, simplified and not one real plant; the turbine and generator are drawn larger than true. Blue is water, orange is what makes or carries electricity. Own drawing; sum with P = 9.81 × Q × H × efficiency.</figcaption></figure>
Three of these parts deserve a second look, because their purpose is not obvious.

**The spillway is the dam's most important safety part.** A flood may bring many times the water that the turbines can swallow. If the lake ran over the crest of the dam where nothing is prepared for it, the falling water would dig away the foot. So there is a separate, armoured way down with its own gates. Itaipu's spillway can pass 62,200 cubic metres per second, 40 times the average flow of the nearby Iguaçu Falls.<sup class="oil-ref tb-ref"><a href="#r-Eitaipu" title="Itaipu Dam">[Wikipedia: Itaipu]</a></sup>

**The draft tube is a widening pipe below the turbine.** Water leaves the turbine still moving fast, and speed is energy that would be lost in the river. As the pipe widens, the water slows down. The pressure directly below the wheel falls below that of the air outside, so the wheel is pushed from above and drawn from below. Without it, a plant with a small head would waste a good part of its water.

**The surge tank** is missing in the figure, because a turbine at the foot of its dam has only a short pipe. In the mountains the pipe can be kilometres long, and then the moving water becomes dangerous. Picture 2 km of pipe with water flowing at 5 metres per second. Each square metre of cross-section carries 2,000 tonnes, as much as a loaded goods train, at the speed of a cyclist. Slam a valve shut and that train has to stop at once. The pressure jumps by about 5 megapascals, as if 500 metres of water had been added on top, and the pipe may burst.<sup class="oil-ref tb-ref"><a href="#r-aOwn" title="Own calculations of the parts on the machine and on the socket; the steps are given in the text">[own calculation]</a></sup> This is called **water hammer**; a mild form of it makes old house pipes knock. The cure is an open shaft near the end of the long tunnel. When the turbine closes, the water runs up the shaft, slows down and swings back. The valves also close slowly, over many seconds.

### Which turbine for which river

A turbine is a wheel that takes the push of the water and turns it into rotation. There are three main shapes, named after Lester Pelton, James Francis and Viktor Kaplan. The head decides which one fits.

- **Pelton**, for great height and little water. A nozzle turns the pressure into a free jet, and the jet hits cups on the rim of a wheel that turns in air. The cup is split down the middle and throws the water back almost the way it came. If the cup moves at about half the speed of the jet, the water drops out of it nearly standing still, which means that it has given up its energy. In Bieudron in Switzerland the water falls 1,869 metres. Each of three wheels makes 423 MW from only 25 cubic metres per second, at an efficiency of more than 92 %.<sup class="oil-ref tb-ref"><a href="#r-Ebieudron" title="Bieudron Hydroelectric Power Station">[Wikipedia: Bieudron]</a></sup>
- **Francis**, for the middle. The wheel sits fully under water. Water comes in from the side all around, bends between curved blades and leaves downwards. Movable guide vanes around the wheel set the flow. The largest are at Baihetan in China, with 1,000 MW per machine<sup class="oil-ref tb-ref"><a href="#r-Ebaihetan" title="Baihetan Dam">[Wikipedia: Baihetan]</a></sup> and a wheel 8.6 metres wide that weighs 353 tonnes.<sup class="oil-ref tb-ref"><a href="#r-Ebairunner" title="Report on the first 1,000 MW runner for Baihetan">[China Daily 2019]</a></sup>
- **Kaplan**, for little height and a lot of water. It looks like a ship's propeller, and its blades can be turned while running. That keeps it efficient when a river falls to a third of its usual flow. Laid flat inside a streamlined housing it is called a **bulb turbine**.

The manufacturer Voith gives the limits of what it builds: Kaplan up to 90 metres of head, Francis up to 600 metres, Pelton up to 1,500 metres.<sup class="oil-ref tb-ref"><a href="#r-Evoith" title="Turbines: technical data by type">[Voith]</a></sup> The areas overlap, and there money, sand in the water and part-load decide.

<figure class="lr-fig" id="e-turbines" data-lr="e_turbines" markdown="0"><header><span class="lr-title">Three wheels: which one fits this river?</span><span class="lr-kind">move the sliders</span></header><div class="lr-stage" style="min-height:560px"></div><figcaption>Set the head and the flow. The figure picks the usual turbine and gives the power at 90 % efficiency. The borders between the types are rounded (Kaplan below about 40 m, Pelton above about 500 m, Francis between); real ranges overlap, up to the limits stated by Voith. Source of the limits: Voith; power: own calculation.</figcaption></figure>
### The quickest start of all

A coal plant has to heat thick steel slowly before it can work. In a water plant nothing is hot. Open the vanes and the wheel turns. The US energy agency EIA found that most American hydro turbines go from cold to full power in under ten minutes, combined-cycle gas plants in 1 to 12 hours, and almost all nuclear plants in more than 12 hours.<sup class="oil-ref tb-ref"><a href="#r-Eeia45956" title="About a quarter of U.S. power plants can start up within an hour">[EIA 2020]</a></sup> Pumped-storage plants, which are built for speed, are faster still: Goldisthal in Thuringia needs about 100 seconds from standstill to full power.<sup class="oil-ref tb-ref"><a href="#r-Egold" title="Goldisthal power plant">[Vattenfall]</a></sup> Dinorwig in Wales reaches 1,800 MW in about 16 seconds if its wheels are already spinning in air.<sup class="oil-ref tb-ref"><a href="#r-Edinorwig" title="Dinorwig Power Station">[Wikipedia: Dinorwig]</a></sup>

This also makes water the natural helper after a blackout. Most power plants need electricity to start: for pumps, fans, controls. A hydro plant needs only a little, to move the vanes and to feed the magnet of the generator, and a small diesel engine or battery can give that. Wehr, in the southern Black Forest, keeps a separate machine of around 4 MW for exactly this case. Its operator calls it a possible starting point for rebuilding the German system.<sup class="oil-ref tb-ref"><a href="#r-Ewehr" title="Wehr cavern power plant, information panel">[Schluchseewerk]</a></sup> How the grid is brought back piece by piece from such an island is told in [the post on the electrical grid](/blog/2026/electrical-grid/#blackstart).

### The giants

At the end of 2025 the world had 1,269 GW of ordinary hydropower and 201 GW of pumped storage. Together they made 4,495 TWh in that year.<sup class="oil-ref tb-ref"><a href="#r-Eiha" title="2026 World Hydropower Outlook">[IHA 2026]</a></sup> It is still the largest renewable source of electricity.

<figure class="lr-fig" id="e-giants" data-lr="e_charts:giants" markdown="0"><header><span class="lr-title">The largest plants, by power and by yearly output</span><span class="lr-kind">chart</span></header><div class="lr-stage" style="min-height:360px"></div><figcaption>Power in GW, output in TWh. Three Gorges and Baihetan: output in 2025. Itaipu: output in 2025. Medog: planned values, under construction since July 2025. Sources: China Yangtze Power, Itaipu Binacional through press reports, Wikipedia for the capacities, Wikipedia for Medog.</figcaption></figure>
Three Gorges on the Yangtze has 22.5 GW,<sup class="oil-ref tb-ref"><a href="#r-Etgd" title="Three Gorges Dam">[Wikipedia: Three Gorges]</a></sup> as much as 16 large nuclear reactors. In 2025 it made 95.7 TWh, 15 % more than the year before, and Baihetan, with 16 GW, made 60.1 TWh.<sup class="oil-ref tb-ref"><a href="#r-Ecypc" title="Announcement on electricity generation in 2025">[China Yangtze Power 2026]</a></sup> Itaipu has only 14 GW and still reached 72.9 TWh in 2025.<sup class="oil-ref tb-ref"><a href="#r-Eitaipu25" title="Itaipú generó en 2025 energía suficiente para abastecer al mundo por un día">[La Nación 2026]</a></sup> The Paraná is a steadier river than the Yangtze, so its machines run at full load for a larger part of the year: 59 % against 49 %.<sup class="oil-ref tb-ref"><a href="#r-aOwn" title="Own calculations of the parts on the machine and on the socket; the steps are given in the text">[own calculation]</a></sup>

The next one would outgrow them all. In July 2025 China began building on the lower **Yarlung Tsangpo** in Tibet, near Medog. There the river runs around a mountain in a great bend and falls about 2,000 metres. The plan is to send part of the water through tunnels of about 20 km under the mountain, with five power stations one after another.<sup class="oil-ref tb-ref"><a href="#r-Emedog" title="Medog Hydropower Station">[Wikipedia: Medog]</a></sup> The International Hydropower Association gives an expected yearly output of 300 TWh, about three times Three Gorges.<sup class="oil-ref tb-ref"><a href="#r-Emedog" title="Medog Hydropower Station">[Wikipedia: Medog]</a></sup> That is well over half of what Germany uses in a year. Planned capacity is 60 GW and the budget is put at 1 to 1.2 trillion yuan, about 140 to 170 billion dollars.<sup class="oil-ref tb-ref"><a href="#r-Emedog" title="Medog Hydropower Station">[Wikipedia: Medog]</a></sup><sup class="oil-ref tb-ref"><a href="#r-Emedogcost" title="China starts construction of world’s biggest hydropower dam in Tibet">[Al Jazeera 2025]</a></sup> These are plans. The river is called Brahmaputra further down, and India and Bangladesh fear for its water and its mud. Few details have been published.

The price of the giants is paid on the ground. For Three Gorges between 1.13 and about 1.4 million people had to leave their homes.<sup class="oil-ref tb-ref"><a href="#r-Etgd" title="Three Gorges Dam">[Wikipedia: Three Gorges]</a></sup> A dam also holds back the sand and mud that feed the river banks below it. In warm lakes, plants rot under water and give off methane, which is why the climate figures for hydropower vary so widely (see [the comparison](#differ)).

### Europe, and why Germany has little

Norway is the hydropower country of Europe: 1,791 plants with 33.9 GW and 137.6 TWh in a normal year. Its lakes hold 87 TWh, half of the reservoir storage of Europe.<sup class="oil-ref tb-ref"><a href="#r-Enorway" title="Electricity production">[Energifakta Norge 2025]</a></sup> Switzerland has 706 plants above 300 kW, with an expected 37.2 TWh a year, close to 60 % of its electricity.<sup class="oil-ref tb-ref"><a href="#r-Ech" title="Statistik der Wasserkraftanlagen der Schweiz, Stand 1.1.2026">[BFE 2026]</a></sup>

Germany had 5.4 GW at the end of 2025. In that very dry year they made 17.1 TWh, 24 % less than in 2024.<sup class="oil-ref tb-ref"><a href="#r-Euba" title="Erneuerbare Energien in Zahlen">[UBA 2026]</a></sup> That covers about 3 % of consumption in most years. The reason is in the formula. North of the Alps the land is flat, so $$H$$ is missing. There are about 8,300 plants, 95 % of them smaller than one megawatt, while large ones make more than 90 % of the electricity. And most of the good places are taken: the environment agency puts the usable total at about 25 TWh a year, and up to 23 TWh have already been reached in good years.<sup class="oil-ref tb-ref"><a href="#r-Eubawater" title="Nutzung der Wasserkraft">[UBA: Wasserkraft]</a></sup>

### Fish

A weir is a wall for a fish. Salmon want to go up to spawn, eels want to go down to the sea. A **fish ladder** or a small bypass stream helps those going up. Those going down follow the strongest current, and that leads into the turbine. An analysis of field studies at 122 sites found that on average 22.3 % of the fish passing through a turbine were killed or badly hurt.<sup class="oil-ref tb-ref"><a href="#r-Efish" title="One in five fish dies from passing hydroelectric turbines">[IGB 2022]</a></sup><sup class="oil-ref tb-ref"><a href="#r-Efish2" title="Evident but context-dependent mortality of fish passing hydroelectric turbines">[Radinger and others 2022]</a></sup> The spread is wide: long fish suffer more than short ones, and slowly turning wheels harm less than fast ones. Narrow screens in front of the intake with a bypass beside them are the usual remedy.

### The tide

The sea rises and falls twice a day, so one can build a dam across a bay. The gates let the flood in, close at high water, and as the sea falls outside, the water runs out through bulb turbines. La Rance in Brittany has done this since 1966, with 240 MW, an average tide of 8 metres and about 500 GWh a year.<sup class="oil-ref tb-ref"><a href="#r-Erance" title="Rance Tidal Power Station">[Wikipedia: La Rance]</a></sup> Sihwa in South Korea is slightly larger, at 254 MW.<sup class="oil-ref tb-ref"><a href="#r-Esihwa" title="Sihwa Lake Tidal Power Station">[Wikipedia: Sihwa]</a></sup> Tides can be predicted for centuries, but few bays have enough of them, and closing one off changes everything that lives in it.

{: .da-bridge}
A dam decides when the water falls. Add a pump, and it can also decide when the water rises, which turns the plant into a battery made of a mountain.

<h2 id="pumped" data-rail="Pumped storage"><span class="num">31</span>Pumped storage: a battery made of a mountain</h2>

Take two lakes, one above the other. When electricity is plentiful and cheap, pump water up. When it is scarce and dear, let it down through the turbine. That is the whole idea, and it has stored more electricity than anything else for a century.

In most plants pump and turbine are the same wheel. A Francis turbine turned backwards by its generator, which now works as a motor, pushes water up. This is a **pump-turbine**. Some older plants have a separate pump and turbine on one shaft. That costs more, and it changes over faster.

**Goldisthal** in Thuringia, in service since 2003 and 2004, is the largest in Germany: 1,060 MW from four pump-turbines, 302 metres of head and 103.3 cubic metres per second through each.<sup class="oil-ref tb-ref"><a href="#r-Egold" title="Goldisthal power plant">[Vattenfall]</a></sup> Put into the formula, the water carries 1,224 MW, so about 87 % arrives as electricity.<sup class="oil-ref tb-ref"><a href="#r-aOwn" title="Own calculations of the parts on the machine and on the socket; the steps are given in the text">[own calculation]</a></sup> The upper lake holds about 13 million cubic metres, enough for around nine hours at full power.<sup class="oil-ref tb-ref"><a href="#r-Egold" title="Goldisthal power plant">[Vattenfall]</a></sup> Two of the four machines can change their speed, which lets them pump with exactly as much power as is left over.<sup class="oil-ref tb-ref"><a href="#r-Egoldvoith" title="Goldisthal, Germany">[Voith: Goldisthal]</a></sup>

**Wehr** in the Black Forest is smaller in water and greater in height: 910 MW from 180 cubic metres per second and 625 metres.<sup class="oil-ref tb-ref"><a href="#r-Ewehrrwe" title="Pumpspeicherkraftwerke der Schluchseewerk AG">[RWE: Schluchseewerk]</a></sup> Its machine hall is a cavern 219 metres long and 35 metres high inside the mountain.<sup class="oil-ref tb-ref"><a href="#r-Ewehr" title="Wehr cavern power plant, information panel">[Schluchseewerk]</a></sup> **Vianden** is in Luxembourg, but its cables lead into the German grid. It has eleven machines and about 1,300 MW.<sup class="oil-ref tb-ref"><a href="#r-Evianden" title="Vianden Pumped Storage Plant">[Wikipedia: Vianden]</a></sup> Plants in Luxembourg and Austria add 3.6 GW to the more than 6 GW inside Germany.<sup class="oil-ref tb-ref"><a href="#r-Ebdew" title="Pumpspeicherkraftwerke">[BDEW]</a></sup>

What goes in does not all come out. Water rubs in the pipes, pumps and motors warm up, and the same happens on the way down. At best 80 % of the electricity comes back.<sup class="oil-ref tb-ref"><a href="#r-Ebdew" title="Pumpspeicherkraftwerke">[BDEW]</a></sup> So a plant earns money only if the dear hour costs at least a quarter more than the cheap one.

<figure class="lr-fig" id="e-pumped" data-lr="e_pumped" markdown="0"><header><span class="lr-title">One real day: when to pump, when to let go</span><span class="lr-kind">move the sliders</span></header><div class="lr-stage" style="min-height:600px"></div><figcaption>Prices are the real German day-ahead prices of Thursday, 28 May 2026, in quarter hours. The plant is a model with the size of Goldisthal: 1,060 MW both ways, 9 hours of water, 80 % of the electricity returned, upper lake one third full at midnight. Money is sales minus purchases, without grid fees or other costs. Below it: what all pumped storage in Germany really did that day. Source: SMARD, Bundesnetzagentur; own calculation.</figcaption></figure>
On that day in May the price stood at zero around midday, with solar power everywhere, and reached 468 euros per MWh in the evening. The German plants bought 41.5 GWh and sold 40.2 GWh.<sup class="oil-ref tb-ref"><a href="#r-Esmard" title="Day-ahead price DE/LU, generation and consumption of pumped storage, 28 May 2026">[SMARD 28 May 2026]</a></sup> (The two do not give the efficiency, since the lakes held a different amount at the end of the day than at its start.)

All pumped storage in Germany holds a little over 135 GWh,<sup class="oil-ref tb-ref"><a href="#r-Ebdew" title="Pumpspeicherkraftwerke">[BDEW]</a></sup> about two and a half hours of the country's average consumption.<sup class="oil-ref tb-ref"><a href="#r-aOwn" title="Own calculations of the parts on the machine and on the socket; the steps are given in the text">[own calculation]</a></sup> That is good for a night and far too little for a week without wind. New plants are rare here, because they need a mountain, a second lake and the neighbours' consent. Elsewhere they are being built at record speed: 11.7 GW were added in the world in 2025, the most ever.<sup class="oil-ref tb-ref"><a href="#r-Eihapress" title="Global pumped storage capacity surpasses 200 GW">[IHA press 2026]</a></sup>

{: .da-bridge}
A mountain is a fine battery, if you have one. The other kind comes on a lorry.

<h2 id="storage" data-rail="Batteries"><span class="num">32</span>Batteries: a power plant that comes on a lorry</h2>

A large battery makes no electricity. It moves it, from noon to evening, or from one second to the next. It counts as a power plant all the same, because for the grid it behaves like one: on command it delivers megawatts.

The smallest part is the **cell**. It has two electrodes with a liquid between them. While charging, lithium ions wander from one electrode into the other, and the electrons take the long way round through the cable. While discharging, both run back. In grid storage one electrode is today mostly made of lithium iron phosphate, called **LFP**. It stores a little less per kilogram than the cells of many cars, but it is cheap, lasts for thousands of cycles and catches fire less easily. A battery on a field may be heavy.

<figure class="lr-fig" id="e-battery" data-lr="e_battery" markdown="0"><header><span class="lr-title">From one cell to the grid</span><span class="lr-kind">step by step</span></header><div class="lr-stage" style="min-height:540px"></div><figcaption>One 20-foot container of the common 5 MWh class, opened: 4,992 cells in 12 racks. The number of cells and the voltages follow a data sheet (Suntech STE-5ML); the drawing is simplified. The size of the station at the end is the one RWE is building at Hambach. Own drawing.</figcaption></figure>
A container of the common size holds 4,992 cells and about 5 MWh.<sup class="oil-ref tb-ref"><a href="#r-Esuntech" title="STE-5ML-DC data sheet">[Suntech]</a></sup> RWE is setting up 128 battery containers at Hambach for 236 MW and 470 MWh.<sup class="oil-ref tb-ref"><a href="#r-Ehambach" title="236 MW at Hambach, 300 MW at Förderstedt">[Börse Express 2026]</a></sup> A cell gives 3.2 volts of **direct current**, DC: it always flows the same way. The grid wants **alternating current**, AC, which changes direction 100 times a second. Between them stands the **inverter**, a box of very fast electronic switches that chop the direct current into pieces and shape them into a wave. It works in both directions, so the same box also charges.

This is the great difference from everything with a turbine. A steam or water plant has tonnes of spinning steel that carry the grid through the first moment of a fault. A battery has none. In exchange its inverter can change the power in a fraction of a second. Newer **grid-forming** inverters set the beat of the wave themselves and can copy the calming effect of the spinning steel; the grid post explains [why that matters](/blog/2026/electrical-grid/).

Two numbers describe a battery, and they are often mixed up. **Megawatts** say how quickly it can deliver, **megawatt-hours** how much is in it. A station with 100 MW and 200 MWh runs for two hours at full power. About 85 to 90 % of the electricity put in comes back out.<sup class="oil-ref tb-ref"><a href="#r-Eenbw" title="Großbatteriespeicher">[EnBW 2026]</a></sup><sup class="oil-ref tb-ref"><a href="#r-Eise" title="Stromgestehungskosten Erneuerbare Energien">[Fraunhofer ISE 2024]</a></sup>

### The German boom

For years batteries in Germany stood mostly in cellars beside solar roofs. Now the large ones are catching up. The solar and battery association BSB counted about 5 GWh of new large storage in 2026 up to December, four times as much as in the same months of 2025. That roughly doubled the stock.<sup class="oil-ref tb-ref"><a href="#r-Epvmag" title="2026 bereits mehr als 500.000 Batteriespeicher installiert">[pv magazine 21 Dec 2026]</a></sup>

| When | Large batteries in Germany | Counted by |
|---|---|---|
| early 2026 | 2.6 GW, 3.9 GWh | dena, energy agency<sup class="oil-ref tb-ref"><a href="#r-Edena" title="Analyse Großbatteriespeicher">[dena 2026]</a></sup> |
| June 2026 | 552 sites, 5.9 GWh | EnBW<sup class="oil-ref tb-ref"><a href="#r-Eenbw" title="Großbatteriespeicher">[EnBW 2026]</a></sup> |
| December 2026 | about 700 sites, about 10 GWh | BSB, RWTH Aachen<sup class="oil-ref tb-ref"><a href="#r-Epvmag" title="2026 bereits mehr als 500.000 Batteriespeicher installiert">[pv magazine 21 Dec 2026]</a></sup> |

The counts are not fully comparable: "large" starts at 1 MW for some and at 1 MWh for others. With the nearly 3 million small ones at home, there are about 37 GWh.<sup class="oil-ref tb-ref"><a href="#r-Epvmag" title="2026 bereits mehr als 500.000 Batteriespeicher installiert">[pv magazine 21 Dec 2026]</a></sup> The largest group in service, according to its owner Münch Energie, is at Leuna in Saxony-Anhalt, with 250 MW and about 500 MWh.<sup class="oil-ref tb-ref"><a href="#r-Eleuna" title="Größter Batteriespeicher Deutschlands startet bei Leuna">[Volksstimme 2026]</a></sup>

Two things drive this. The price gap within a day is wide, as the day in May shows. And batteries became cheap: a complete system for the grid cost 140 dollars per kWh in 2025, 95 % less than in 2010.<sup class="oil-ref tb-ref"><a href="#r-Eirena" title="Renewable Power Generation Costs in 2025">[IRENA 2026]</a></sup> The fall is not a law of nature. In 2026 the price of the battery racks rose by 23 %.<sup class="oil-ref tb-ref"><a href="#r-Ebnef" title="Battery pack prices rise 5% to $117 per kilowatt-hour">[BloombergNEF 2026]</a></sup>

Requests for grid connections reach more than 700 GW.<sup class="oil-ref tb-ref"><a href="#r-Edena" title="Analyse Großbatteriespeicher">[dena 2026]</a></sup> That is a queue and no forecast: several investors ask for the same place, and asking is cheap. Commitments already given come to about 80 GW.<sup class="oil-ref tb-ref"><a href="#r-Edena" title="Analyse Großbatteriespeicher">[dena 2026]</a></sup> Even so, a battery of two or four hours does nothing for two dark weeks in January. For those one still needs something that can be stored by the month.

{: .da-bridge}
Water, wind, sun and batteries leave gaps, and a handful of smaller plant kinds help to fill them. Most of them are old acquaintances: a fire, steam and a turbine.

<h2 id="other" data-rail="The rest"><span class="num">33</span>Biogas, wood, waste and heat from below</h2>

**Biogas** is made by bacteria. Farmers fill maize silage, slurry and manure into a closed, warm tank without air. Within weeks bacteria turn a part of it into a gas that is about half methane, the same substance as natural gas. The gas collects under the rubber dome and feeds an engine much like that of a lorry, which drives a generator. The cooling water heats stables, houses or the tank itself. At the end of 2025 Germany had 9,315 such plants with engines, 6.8 GW together,<sup class="oil-ref tb-ref"><a href="#r-Ebiogas" title="Biogasbranche 2025: neue Zahlen">[top agrar 2026]</a></sup> and they made 27.7 TWh.<sup class="oil-ref tb-ref"><a href="#r-Euba" title="Erneuerbare Energien in Zahlen">[UBA 2026]</a></sup> That is more than all German hydropower. About 40 % of the energy in the gas becomes electricity.<sup class="oil-ref tb-ref"><a href="#r-Eise" title="Stromgestehungskosten Erneuerbare Energien">[Fraunhofer ISE 2024]</a></sup> The gas can be kept for some hours, so many plants now have larger engines that run only when the price is high.

The weak point is land. Plants catch only a tiny share of the sunlight. A study of real sites puts crops grown for burning at 58,000 hectares for one TWh a year, against 2,000 hectares for solar panels on open ground.<sup class="oil-ref tb-ref"><a href="#r-Elovering" title="Land-use intensity of electricity production and tomorrow’s energy landscape">[Lovering and others 2022]</a></sup> Slurry and kitchen waste do not have this problem, and there is only so much of them.

**Wood and other solid biomass** are burnt in a boiler like coal, only smaller: grate, steam, turbine. German plants made 10.0 TWh from it in 2025.<sup class="oil-ref tb-ref"><a href="#r-Euba" title="Erneuerbare Energien in Zahlen">[UBA 2026]</a></sup> About a third of the energy becomes electricity,<sup class="oil-ref tb-ref"><a href="#r-Eise" title="Stromgestehungskosten Erneuerbare Energien">[Fraunhofer ISE 2024]</a></sup> so such a plant makes sense mainly where the heat is needed too. It counts as climate-friendly only as far as the wood grows back or would have rotted anyway.

**Waste** is burnt on a slowly moving grate at more than 850 °C, hot enough to destroy most poisons.<sup class="oil-ref tb-ref"><a href="#r-Ebimschv" title="17. BImSchV, § 6 Verbrennungsbedingungen">[17. BImSchV]</a></sup> The steam goes to a turbine, and very often to a heating network. The plants keep their steam cooler than coal plants do, because the smoke contains chlorine, which eats hot steel. So their electric efficiency is low. Counting power, steam and heat, German plants use about half of the energy in the rubbish. The plants for household waste can take about 19.6 million tonnes a year.<sup class="oil-ref tb-ref"><a href="#r-Ewaste" title="Thermische Behandlung">[UBA: waste]</a></sup> Making electricity is a by-product here. The first purpose is to get rid of the rubbish and to make it small and harmless; the filter house behind the boiler is usually larger than the boiler.

**Geothermal** plants take heat from the ground. In Germany it gets about 3 °C warmer with every 100 metres.<sup class="oil-ref tb-ref"><a href="#r-Egeo" title="Geothermie in Deutschland">[EnBW 2026: geothermal]</a></sup> Two holes are drilled a few kilometres deep. Hot water comes up through one, gives off its heat and goes down again through the other, or the ground would run dry. In volcanic countries such as Iceland the steam is hot enough to drive a turbine directly. In Bavaria the water has some 100 to 150 °C, which is too cool. There the heat boils another liquid that turns to vapour at a lower temperature, and that vapour drives the turbine. Because the heat is so mild, only about a tenth of it becomes electricity<sup class="oil-ref tb-ref"><a href="#r-Ezarrouk" title="Efficiency of geothermal power plants: A worldwide review">[Zarrouk and Moon 2014]</a></sup>; [the first part of this post explains why cooler heat gives less](#steam). Germany had 47 MW of electric geothermal power in June 2026, but 442 MW of heat,<sup class="oil-ref tb-ref"><a href="#r-Egeo" title="Geothermie in Deutschland">[EnBW 2026: geothermal]</a></sup> and the heat is what it is best at.

{: .da-bridge}
That was the last kind. Now all of them can stand side by side.

<h2 id="differ" data-rail="All compared"><span class="num">34</span>All plants side by side</h2>

Every plant in this post does one of three things. It turns a shaft with steam, hot gas, water or wind. It lets light push electrons directly. Or it gives back what was stored. Choose two or three kinds below and compare them.

<figure class="lr-fig" id="e-compare" data-lr="e_compare" markdown="0"><header><span class="lr-title">Compare the plants</span><span class="lr-kind">choose and compare</span></header><div class="lr-stage" style="min-height:640px"></div><figcaption>Choose up to three kinds. Bars show one measure each, with a range where the source gives one. The bars rest on different bases, so compare them with care. CO2: median and range of the IPCC (2014) over the whole life, not the German fleet figures of the fire part. Cost: new plants in Germany in euro cents (Fraunhofer ISE, 2024), but water and geothermal are world averages of 2025 in US cents (IRENA). Share of the year at full power: ISE assumptions for new German plants for coal, gas and biomass; world averages of new plants for wind, sun, water and geothermal (IRENA); US reactors in 2025 for nuclear (EIA). The real German fleet in 2025 was lower, for example 10 % for solar and 19 % for wind on land, and reactors worldwide reached 79 to 84 %. Efficiency: ISE assumptions for new plants; water is turbine and generator alone; geothermal from Zarrouk and Moon (2014). Start: coal and gas from hot to cold, up to minimum load (Agora, 2017); nuclear and water to full power (EIA); where it says estimate, I have no source. Land: median of real sites, Lovering and others (2022).</figcaption></figure>
| Plant | What it uses | Comes out as | Typical size | Electric efficiency | Lifetime assumed |
|---|---|---|---|---|---|
| Lignite | brown coal | AC | 800 to 1,000 MW per site | 38 % | 40 years |
| Hard coal | coal | AC | 600 to 800 MW per site | 39 % | 30 years |
| Gas, combined cycle | natural gas | AC | 400 to 600 MW per site | 60 % | 30 years |
| Gas turbine alone | natural gas | AC | 200 MW | 40 % | 30 years |
| Nuclear | uranium | AC | 1,200 MW | 35 % | 45 years |
| Water | falling water | AC | under 1 MW to 22,500 MW | about 90 % | 30 to 80 years |
| Wind on land | wind | AC, through an inverter | 2 to 5 MW each | no fuel | 25 years |
| Wind at sea | wind | AC, through an inverter | whole parks of hundreds of MW | no fuel | 25 years |
| Solar field | light | DC, then an inverter | from 1 MW | no fuel | 30 years |
| Biogas | maize, slurry | AC | 0.5 MW | 40 % | 25 years |
| Wood | wood chips | AC | from 0.5 MW | 33 % | 25 years |
| Battery | electricity | DC, then an inverter | 1 to some 100 MW | about 90 % returned | 15 years |

Sizes, efficiencies and lifetimes are the assumptions for new plants in Germany by Fraunhofer ISE,<sup class="oil-ref tb-ref"><a href="#r-Eise" title="Stromgestehungskosten Erneuerbare Energien">[Fraunhofer ISE 2024]</a></sup> except water, where about 90 % is the turbine and generator figure used above and the lifetime comes from IRENA.<sup class="oil-ref tb-ref"><a href="#r-Eirena" title="Renewable Power Generation Costs in 2025">[IRENA 2026]</a></sup> The lifetimes are those used for the cost sum; many plants run longer. Efficiency matters where fuel costs money or makes CO2. Nobody pays for the wind that passes by.

### What comes out of the wall of the plant

Generators with a shaft make alternating current at a middling voltage; the machines at Goldisthal give 18,000 volts.<sup class="oil-ref tb-ref"><a href="#r-Egoldvoith" title="Goldisthal, Germany">[Voith: Goldisthal]</a></sup> A transformer beside the building lifts that to as much as 380,000 volts for the long lines. Solar panels and batteries make direct current, at up to about 1,500 volts, and need an inverter first. Modern wind turbines stand between the two. Their generator makes alternating current with a frequency that follows the wind, so electronics turn it into direct current and then into clean 50 hertz.

### CO2 over the whole life

<figure class="lr-fig" id="e-co2" data-lr="e_charts:co2" markdown="0"><header><span class="lr-title">CO2 per kilowatt-hour, from mine to scrapyard</span><span class="lr-kind">chart</span></header><div class="lr-stage" style="min-height:420px"></div><figcaption>Grams of CO2 equivalent per kWh, including building, fuel supply and operation. Bars: median of studies in the IPCC report of 2014. Dots: the value from the UNECE study of 2021. Sources: IPCC AR5 WG3 Annex III; UNECE through Our World in Data.</figcaption></figure>
The gap between the two groups is much larger than the dispute within them. Coal is at about 820 grams and gas at 490; water, wind, sun and nuclear lie between 11 and 48.<sup class="oil-ref tb-ref"><a href="#r-Eipcc" title="AR5 Working Group III, Annex III, table A.III.2">[IPCC 2014]</a></sup> The UNECE study from 2021 gives 970 for coal, 439 for gas, 52 for solar fields, 11 for wind on land and 5.6 for nuclear.<sup class="oil-ref tb-ref"><a href="#r-Eunece" title="Greenhouse gas emissions of energy sources (UNECE life cycle assessment)">[UNECE 2021 via OWID]</a></sup>

Hydropower is the strange one: 24 grams as the median, with single cases up to 2,200.<sup class="oil-ref tb-ref"><a href="#r-Eipcc" title="AR5 Working Group III, Annex III, table A.III.2">[IPCC 2014]</a></sup> A deep, cold mountain lake gives off almost nothing. A shallow lake over a drowned rain forest can be worse than coal.

### Cost, and why one number is not enough

For a new plant in Germany, Fraunhofer ISE worked out these costs per kWh in 2024: solar fields 4.1 to 6.9 cents, wind on land 4.3 to 9.2, wind at sea 5.5 to 10.3, combined-cycle gas 10.9 to 18.1, lignite 15.1 to 25.7, biogas 20.2 to 32.5 and nuclear 13.6 to 49.<sup class="oil-ref tb-ref"><a href="#r-Eise" title="Stromgestehungskosten Erneuerbare Energien">[Fraunhofer ISE 2024]</a></sup> For new hydropower the world average in 2025 was 6.2 US cents, for geothermal 8.9.<sup class="oil-ref tb-ref"><a href="#r-Eirena" title="Renewable Power Generation Costs in 2025">[IRENA 2026]</a></sup>

These are costs per kilowatt-hour made **at any time**. A kWh at noon in June and a kWh on a still evening in January are different goods. Wind and sun are the cheapest source of energy and bring no promise about the hour. A gas turbine is dear per kWh and is paid for being there. The range for nuclear is so wide because almost all of its cost lies in building it: spread over many hours a year it is bearable, over few it is not.

### What each is good and bad at

| Plant | Strong at | Weak at |
|---|---|---|
| Coal | steady power, fuel can be piled up in the yard, heavy spinning mass | CO2, dirty smoke, slow to start |
| Gas | quick, needs little land, can fill long gaps | CO2, dear and imported fuel |
| Nuclear | very little CO2 and land, runs at full power for nine hours out of ten in the USA<sup class="oil-ref tb-ref"><a href="#r-Eeiacf" title="Capacity factors, Electric Power Monthly table 6.07.B">[EIA 2026]</a></sup> | dear and slow to build, waste, lives badly from few hours |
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

<p class="da-part">Part VI<strong>From the plant to your socket</strong></p>

<h2 id="way" data-rail="The whole way"><span class="num">35</span>The whole way, in nine steps</h2>

The generator in the plant and the kettle in the kitchen are joined by metal, without a gap that anyone could point to. (There are places where the wire ends and only magnetism carries the power across. They are the transformers, and they come next.) Along the way the voltage goes up once and comes down three times. Here is the whole journey; the sections after it take the difficult steps one by one.

<figure class="lr-fig" id="plants-chain" data-lr="chain" markdown="0"><header><span class="lr-title">From the generator to the kettle</span><span class="lr-kind">step by step</span></header><div class="lr-stage" style="min-height:560px"></div><figcaption>Follow the 2.2 kilowatts of one kettle. The voltage is typical for Germany; the current is what this kettle alone adds to each wire, calculated for three phases; the losses are averages for all electricity in the German grid in 2025. Not to scale. Source: Bundesnetzagentur Monitoringbericht 2026, KuLaDig on Neurath, own calculation.</figcaption></figure>
Of every 100 units that leave the power plants, about 98 are left after the long lines of the transmission grid, and about 94 arrive at the customer. This is my calculation from the balance for 2025: the four transmission operators lost 9.9 TWh, the local networks 17.6 TWh, together 27.5 TWh, while customers took 428 TWh out of the grid<sup class="oil-ref tb-ref"><a href="#r-aMon" title="Monitoringbericht 2026, electricity balance 2025">[Monitoring report 2026]</a></sup><sup class="oil-ref tb-ref"><a href="#r-aOwn" title="Own calculations of the parts on the machine and on the socket; the steps are given in the text">[own calculation]</a></sup>. The larger loss is not on the big pylons. It is in the local and regional networks, where the voltage is lower and the wires are many.

{: .da-bridge}
Two thirds of the loss in the local and regional networks and one third on lines that cross the country: the reason is a single idea, high voltage.

<h2 id="stepup" data-rail="Stepping up"><span class="num">36</span>Up to 380,000 volts</h2>

A generator makes between about 10 and 27 kilovolts (kV). At Neurath it is 27 kV, and two transformers raise it to the 380 kV of the line<sup class="oil-ref tb-ref"><a href="#r-aNeu" title="Transformers and line bay of Block F, Neurath power station">[KuLaDig: Neurath F]</a></sup>. Why bother?

Power is voltage times current. The same power can travel as a lot of current at low voltage or as a little current at high voltage. The wire heats up only because of the **current**, and it does so with the square: double the current, four times the heat. So the current has to be small, and for that the voltage has to be high.

**The sum, once in full.** Send 1,000 MW, the output of one large unit, through a normal 380 kV line in Germany. Each of its three phases is a bundle of four cables, and a kilometre of the bundle has a resistance of 0.0295 ohm<sup class="oil-ref tb-ref"><a href="#r-aOsw" title="Expert opinion on a 380 kV underground cable: line resistances and losses, tables 4.1 and 4.3">[Oswald 2011]</a></sup>.

1. Current in each phase: $$1{,}000\ \text{MW} / (\sqrt{3} \times 380\ \text{kV}) = 1{,}519$$ amperes. (The $$\sqrt{3}$$ comes from the three phases.)
2. Heat per kilometre: three phases, each resistance times current squared, $$3 \times 0.0295 \times 1{,}519^2 = 204{,}000$$ watts. An expert opinion for a German line gives the same 204 kW<sup class="oil-ref tb-ref"><a href="#r-aOsw" title="Expert opinion on a 380 kV underground cable: line resistances and losses, tables 4.1 and 4.3">[Oswald 2011]</a></sup>.
3. Over 100 km that is 20.4 MW, or **2 %** of the power. Bearable.

Now the same power through the same wires at the generator's 27 kV. The current is 14 times as high, 21,400 amperes, the heat about 200 times as high: 40 MW in every single kilometre. After 25 km there would be nothing left to deliver, if the wires had not melted long before.

<figure class="lr-fig" id="plants-loss" data-lr="loss" markdown="0"><header><span class="lr-title">How far does a gigawatt get?</span><span class="lr-kind">calculator</span></header><div class="lr-stage" style="min-height:500px"></div><figcaption>Set the voltage, the power and the distance. The line is always the same: one circuit, four cables of aluminium and steel per phase, 0.0295 ohm per kilometre, no reactive power. The formula is the one in the text, so it leaves out corona losses and assumes that the voltage holds up along the way. Source of the resistance: Oswald 2011; the rest is calculated.</figcaption></figure>
This is how long-distance electricity began. In 1891 three-phase current travelled 175 km from Lauffen on the Neckar to an exhibition in Frankfurt, and three quarters of the power arrived<sup class="oil-ref tb-ref"><a href="#r-aLau" title="International Electrotechnical Exhibition">[Wikipedia: Frankfurt 1891]</a></sup>.

### The transformer

The device that swaps current for voltage has no moving part. Two coils sit on the same ring of iron. The alternating current in the first makes a magnetism that keeps changing, and by [Faraday's rule](#induction) this makes a voltage in the second. If the second coil has 14 times as many turns, it gets 14 times the voltage and a fourteenth of the current. With direct current the magnetism would stand still and nothing would come out. That is why the grid was built with alternating current.

It is also remarkably good. European law demands that a new transformer of 100 MVA or more reach at least 99.77 % at its best point<sup class="oil-ref tb-ref"><a href="#r-aEco" title="Ecodesign requirements for power transformers, table I.7 (minimum peak efficiency, stage of July 2021)">[Regulation 548/2014]</a></sup>. The small ones in the street are allowed to lose somewhat more.

Why stop at 380 kV? Because the air has to insulate the wires. Higher voltage needs taller towers, longer insulators and more land, and at some point these cost more than the loss they save. For very long distances there is another way, [direct current](/blog/2026/electrical-grid/#hvdc).

{: .da-bridge}
The voltage is right. The plant still cannot simply be switched on, because the grid is already running, and it does not wait.

<h2 id="sync" data-rail="Joining in"><span class="num">37</span>Joining a dance that is already going on</h2>

Beside every large plant lies a **switchyard**: a field of gravel with steel frames, insulators and the **circuit breaker**, a switch that can cut the full current of the plant. On one side of the breaker is the grid with its wave. On the other side the generator turns with a wave of its own. Before the breaker closes, the two waves must lie exactly on top of one another. Four things have to agree:

1. **The sequence.** The three phases must follow each other in the same order on both sides. This is checked once, when the plant is built or rewired.
2. **The voltage.** Set with the exciter.
3. **The frequency.** Set with the turbine valve.
4. **The phase.** The two waves must reach their peaks at the same moment. Even with equal frequencies they can be apart by half a wave.

The usual limits for large machines are narrow: at the moment of closing not more than 10 degrees apart (a full wave has 360), the generator's voltage 0 to 5 % above the grid's, and the frequencies no more than 0.067 Hz apart<sup class="oil-ref tb-ref"><a href="#r-aPsrc" title="Practices for generator synchronizing systems">[IEEE PSRC 2024]</a></sup>. In practice the generator is run a shade faster than the grid. Its wave then slides slowly past the other one. At a difference of 0.067 Hz it slides past once in 15 seconds, and the breaker closes as the two meet.

<figure class="lr-fig" id="plants-sync" data-lr="sync" markdown="0"><header><span class="lr-title">Bring the generator in step, then close the breaker</span><span class="lr-kind">try it</span></header><div class="lr-stage" style="min-height:560px"></div><figcaption>Teal is the grid, orange-red your generator. Set speed and voltage, wait until the pointer comes up to twelve o'clock, then close. The waves are shown frozen, as if lit by a strobe lamp at 50 hertz, so that only their shift is visible; the pointer turns at its real speed. The limits are those of the IEEE standards for large generators; the voltage across the open breaker is calculated from the two waves. Source: IEEE PSRC 2024.</figcaption></figure>
And if it closes at the wrong moment? The voltage across the breaker is the difference between the two waves. If they are exactly opposite, it is twice the normal voltage. The current that follows can be larger than in a short circuit at the generator's own terminals, and it tries to wrench tonnes of rotor into place within a fraction of a turn. This happens in reality. At a Canadian hydro plant a measuring wire had been connected the wrong way round, so the instruments showed "in step" when the machine was 180 degrees out. It was closed that way twice. Tests found no damage, but nobody could say how much life the machine had lost<sup class="oil-ref tb-ref"><a href="#r-aBch" title="A tale of two out-of-phase synchronizing events at BC Hydro">[BC Hydro case 2022]</a></sup>.

Once the breaker is closed, the grid holds the rotor in step [as if by a spring](/blog/2026/electrical-grid/#phases). Now the operator opens the steam valve a little further. The rotor cannot run faster. It pushes a few degrees ahead of the grid instead, and power begins to flow.

{: .da-bridge}
A rotor joins the dance with its whole weight. Solar panels and batteries have no rotor, so for them a machine without moving parts has to do the dancing.

<h2 id="inverter" data-rail="The inverter"><span class="num">38</span>The inverter: building a wave out of switches</h2>

A solar cell delivers direct current. The grid wants a wave. The inverter makes one from the other, and it can only do one thing: switch on and off, very fast.

<figure class="lr-fig" id="plants-inverter" data-lr="inverter" markdown="0"><header><span class="lr-title">From the solar panel to a clean wave</span><span class="lr-kind">step by step</span></header><div class="lr-stage" style="min-height:540px"></div><figcaption>One phase is shown in full; a real three-phase inverter has three such pairs of switches. The number of pulses is kept low so that they can be seen, a real device uses many more. The average is calculated from the pulses that are drawn.</figcaption></figure>
What a solar roof looks like from the module to the meter stands in [the part on the sun](#solar-system). Here is only the heart of the box. The switches are transistors without any moving contact. The trick is that a switch that is open carries no current and one that is closed has almost no voltage across it. Either way it wastes very little. New solar inverters turn about 98 % of the direct current into alternating current<sup class="oil-ref tb-ref"><a href="#r-dfak" title="Aktuelle Fakten zur Photovoltaik in Deutschland">[Fraunhofer ISE, Fakten 2026]</a></sup>. One common model for solar parks accepts up to 1,500 V of DC, gives out three-phase AC at 800 V and reaches 99.0 % at its best point<sup class="oil-ref tb-ref"><a href="#r-aSun" title="SG350HX-US, multi-MPPT string inverter for 1500 V DC systems, data sheet">[Sungrow SG350HX]</a></sup>. From there a transformer takes over, exactly as in a coal plant.

### Following and forming

How does the inverter know when the wave should rise? There are two answers, and the difference matters more each year.

- A **grid-following** inverter listens. It measures the voltage of the grid, finds its rhythm with a circuit called a phase-locked loop, and pushes its current in step. Most inverters work like this today<sup class="oil-ref tb-ref"><a href="#r-aGfm" title="On control schemes for grid-forming inverters">[Sadeque and Fateh]</a></sup>. If the grid goes silent, there is nothing to follow and the inverter switches off. This is why an ordinary solar roof does not light the house in a power cut.
- A **grid-forming** inverter sets the rhythm itself. It behaves like a voltage source and needs no other wave to copy<sup class="oil-ref tb-ref"><a href="#r-aGfm" title="On control schemes for grid-forming inverters">[Sadeque and Fateh]</a></sup>. Behind it there must be energy that can be called up at once, so it is usually a battery.

The grid article shows [why a grid needs enough machines or inverters of the second kind](/blog/2026/electrical-grid/#inverters).

{: .da-bridge}
A coal unit and a solar roof now make the same wave. They do not, however, join the grid in the same place.

<h2 id="levels" data-rail="Who joins where"><span class="num">39</span>Who feeds in at which height</h2>

The German grid has four levels of voltage: 380 and 220 kV for the long distances, 110 kV for a region, 10 to 30 kV for a town, 400 V in the street. The article on the grid gives [their lengths and owners](/blog/2026/electrical-grid/#germany). A plant is connected where its power fits. A gigawatt at 400 V would need a current of 1.4 million amperes. Ten kilowatts from a roof at 380 kV would be absurd, since the transformer alone would cost more than the house.

<figure class="lr-fig" id="plants-levels" data-lr="machine:levels" markdown="0"><header><span class="lr-title">Where renewable plants are connected</span><span class="lr-kind">chart</span></header><div class="lr-stage" style="min-height:330px"></div><figcaption>Installed capacity in gigawatts at the end of 2019, plants supported under the Renewable Energy Act. This is the last official table that splits it by voltage level; solar capacity has more than doubled since then. Each step between two levels is counted with the lower one. Source: Bundesnetzagentur, EEG in Zahlen 2019.</figcaption></figure>
- **Extra-high voltage, 380 and 220 kV:** large coal, nuclear and gas units, large pumped storage, and the wind farms at sea.
- **High voltage, 110 kV:** large wind farms, town power stations, the largest solar parks.
- **Medium voltage, 10 to 30 kV:** most wind farms on land, solar parks, biogas plants.
- **Low voltage, 400 V:** solar roofs. In 2019 more than half of all solar capacity was connected here<sup class="oil-ref tb-ref"><a href="#r-aEeg" title="EEG in Zahlen 2019, table 5.2.1, installed capacity by voltage level">[EEG in Zahlen 2019]</a></sup>, and most installations still are<sup class="oil-ref tb-ref"><a href="#r-dfak" title="Aktuelle Fakten zur Photovoltaik in Deutschland">[Fraunhofer ISE, Fakten 2026]</a></sup>.

This turns the old picture upside down. The grid was built like a river system in reverse: a few large sources, then ever finer branches. Now millions of small sources sit at the tips of the branches. On a sunny noon a village can produce more than it uses, and the transformer at its edge then [passes power back up](/blog/2026/electrical-grid/#germany) to the medium voltage<sup class="oil-ref tb-ref"><a href="#r-dfak" title="Aktuelle Fakten zur Photovoltaik in Deutschland">[Fraunhofer ISE, Fakten 2026]</a></sup>. A transformer does not mind. It works in both directions.

{: .da-bridge}
Whatever its origin, the power now has to come down again, and the last stretch is the one you can see from your window.

<h2 id="socket" data-rail="The last kilometres"><span class="num">40</span>Down to the socket</h2>

**First step down, 380 to 110 kV.** In a large substation outside the city. From here the power supplies a region or a very large factory.

**Second step, 110 to around 20 kV.** At the edge of a town. Behind it the lines usually disappear under the ground. In many cities it is 10 kV, for shorter distances.

**Third step, 20 kV to 400 volts.** This is the grey or green box on the corner, or a small brick house with a humming sound: the **local substation**. One of them serves a few streets. There are [several hundred thousand of them in Germany](/blog/2026/electrical-grid/#germany).

**The house connection.** From the box a cable with four wires runs under the pavement, and every house taps it: three phases and the **neutral**, the common way back. In the cellar it ends in the service box with the main fuses. By law the connection delivers three-phase current at about 400 or 230 volts, at about 50 hertz<sup class="oil-ref tb-ref"><a href="#r-aNav" title="Niederspannungsanschlussverordnung, section 7, type of connection">[NAV § 7]</a></sup>. Then come the meter and the small fuses for each room.

### Why 230 and 400 volts at once?

Both are in the same cable. Between any phase and the neutral there are 230 volts. Between two phases there are 400, because the two waves are shifted against each other: 230 times $$\sqrt{3}$$ is 398. A socket gets one phase and the neutral. A cooker or a car charger gets all three phases and can draw three times as much. The electrician spreads the rooms over the three phases so that they carry roughly the same load.

The 230 volts are themselves a kind of average. The wave really climbs to 325 volts and falls to −325, a hundred peaks a second. A kettle on 230 volts AC gets exactly as hot as it would on 230 volts of steady DC, and that is how the number is defined.

{: .da-bridge}
The way is now complete, metal and magnetism from the turbine to the kitchen. Time to press the switch.

<h2 id="kettle" data-rail="One second"><span class="num">41</span>What happens in the second you switch on the kettle</h2>

You press the lever. Nobody at any power plant is told.

| Time after the click | What happens |
|---|---|
| at once | 230 volts lie across the heating element. A current of 9.6 amperes begins to flow<sup class="oil-ref tb-ref"><a href="#r-aOwn" title="Own calculations of the parts on the machine and on the socket; the steps are given in the text">[own calculation]</a></sup>. The voltage in your kitchen sags by a volt or two. |
| within thousandths of a second | The change runs up the wires at nearly the speed of light, through three transformers. On the 380 kV line it is an extra 0.003 amperes<sup class="oil-ref tb-ref"><a href="#r-aOwn" title="Own calculations of the parts on the machine and on the socket; the steps are given in the text">[own calculation]</a></sup>. |
| in the same moment | Every generator between Portugal and Turkey feels a slightly stronger brake. The missing energy comes from the spinning weight of all of them. They slow down, by far too little to measure. |
| within seconds | Plants and batteries in the [first reserve](/blog/2026/electrical-grid/#frequency) notice when many such changes add up, and give a little more. |
| within minutes | A control computer at the grid operator raises the output of a few chosen plants and brings the frequency back to 50 hertz. |
| about three minutes | The water boils and the lever clicks back. Everything runs in reverse. |

How little is "too little to measure"? The first reserve in continental Europe is sized so that after a sudden loss of 3,000 MW the frequency settles no more than 0.2 Hz low, after a deeper dip of at most 0.8 Hz<sup class="oil-ref tb-ref"><a href="#r-aSogl" title="Regulation (EU) 2017/1485, guideline on electricity transmission system operation">[SOGL]</a></sup>. On that scale, a kettle of 2.2 kW shifts the frequency of a continent by about 0.00000015 Hz<sup class="oil-ref tb-ref"><a href="#r-aOwn" title="Own calculations of the parts on the machine and on the socket; the steps are given in the text">[own calculation]</a></sup>. A million kettles at once would be 2.2 GW, and that is something the control rooms would see.

They hardly ever get such a surprise. Kettles, fridges and lifts are switched on and off by millions of people who do not know of each other, and the chance ups and downs cancel out. What remains is a curve that can be forecast well a day ahead. Plants are booked for it by the hour and the quarter of an hour, and the small rest is left to the reserves.

### The balance

This is the last rule, and the one from which everything else in this article follows: **what is used must be made in the same instant**. The wires store nothing worth mentioning. If more is made than used, all machines speed up. If less, they slow down. The frequency in your socket is the needle that shows it, the same needle in Lisbon and in Warsaw.

So follow one litre of tea water back to its source. The kettle takes about 0.11 kWh, a little more than the water itself needs. With 6 % lost on the way, the plant has to send out 0.117 kWh<sup class="oil-ref tb-ref"><a href="#r-aOwn" title="Own calculations of the parts on the machine and on the socket; the steps are given in the text">[own calculation]</a></sup>. If it is a very good hard coal plant, that is about 37 grams of coal, burnt within those three minutes. If it is the sun, it takes the light on about twelve square metres of panels for those three minutes around a summer noon, at 200 watts from each square metre<sup class="oil-ref tb-ref"><a href="#r-aOwn" title="Own calculations of the parts on the machine and on the socket; the steps are given in the text">[own calculation]</a></sup>. In both cases it is the same wave that arrives.

{: .da-bridge}
A click in the kitchen, and somewhere a valve opens or a battery gives. That is how one kettle is served. The next part counts the plants that serve all of them: how many there are, how big they are, where they stand, and who carries the load.

<p class="da-part">Part VII<strong>How many, how big, where</strong></p>

<h2 id="numbers" data-rail="The world"><span class="num">42</span>What the world has built</h2>

Two numbers describe a power plant, and most confusion about electricity comes from mixing them up. **Capacity** is how fast it can deliver at full power, in megawatts (MW) or gigawatts (GW, a thousand megawatts). **Generation** is what it did deliver over a year, in terawatt-hours (TWh, a billion kilowatt-hours). A car with a top speed of 200 km/h does not travel 200 km every hour of the year. The ratio of the two is the **capacity factor**: the share of the year the plant would have needed at full power to make what it made.

At the end of 2025 the world's plants added up to about 10,200 GW, and in the course of that year they made 31,985 TWh<sup class="oil-ref tb-ref"><a href="#r-gEmber" title="Yearly electricity data: generation and capacity by country and source, 2000 to 2025 (CC BY 4.0)">[Ember 2026]</a></sup>. Here is how both split up. The last column is calculated from the other two, with the capacity taken in the middle of the year (own calculation).

| Kind | Capacity, end of 2025 (GW) | Generation in 2025 (TWh) | Share of generation | Capacity factor |
|---|---:|---:|---:|---:|
| Coal | 2,242 | 10,597 | 33 % | 55 % |
| Gas | 2,088 | 6,911 | 22 % | 38 % |
| Hydro | 1,296 | 4,459 | 14 % | 40 % |
| Solar | 2,391 | 2,875 | 9 % | 15 % |
| Nuclear | 407 | 2,805 | 9 % | 79 % |
| Wind | 1,291 | 2,703 | 8 % | 25 % |
| Bioenergy | 131 | 654 | 2 % | 58 % |
| Oil, other | 349 | 981 | 3 % | 32 % |

Data: Ember<sup class="oil-ref tb-ref"><a href="#r-gEmber" title="Yearly electricity data: generation and capacity by country and source, 2000 to 2025 (CC BY 4.0)">[Ember 2026]</a></sup>; hydro without pumped storage. Its 1,296 GW of hydropower is a little more than the 1,269 GW in the part on [water](#water), which comes from the International Hydropower Association, a separate count. Other collectors arrive at slightly different values. The World Nuclear Association gives 2,702 TWh and a capacity factor of 83.7 % for nuclear power, because it leaves out what the plants use themselves and corrects for reactors that stood still for the whole year or were new.

Read the solar and the nuclear line together. The world has almost six times as much solar capacity as nuclear capacity, and the two made nearly the same amount of electricity. A reactor runs day and night. A solar panel has nights, clouds and winters. Neither number is wrong, but anyone who compares gigawatts of solar with gigawatts of nuclear power compares a top speed with a top speed, and forgets the distance travelled.

Coal is the largest source, and it has stopped growing. In 2025 coal plants made 10,597 TWh after 10,647 the year before, while solar alone added 670 TWh<sup class="oil-ref tb-ref"><a href="#r-gEmber" title="Yearly electricity data: generation and capacity by country and source, 2000 to 2025 (CC BY 4.0)">[Ember 2026]</a></sup>. That solar increase is more than Germany generates in a year. The chart below lets you go through this for 36 countries and regions.

<figure class="lr-fig" id="plants-numbers-gen" data-lr="generation" markdown="0"><header><span class="lr-title">What makes the electricity, country by country, since 2000</span><span class="lr-kind">to explore</span></header><div class="lr-stage" style="min-height:520px"></div><figcaption>Pick a country, then change between terawatt-hours and shares. Compare France after 2000, China after 2010 and the United Kingdom after 2012. Annual generation by kind; the last year is 2025. Source: Ember, yearly electricity data (CC BY 4.0).</figcaption></figure>
A few patterns are worth looking for. **China** makes 10,506 TWh, a third of all electricity in the world and more than the United States, the EU and India together. More than half of it comes from coal. The **United States** has moved from coal to gas: 40 % gas, 17 % nuclear, 16 % coal. **India** makes 70 % of its electricity from coal<sup class="oil-ref tb-ref"><a href="#r-gEmber" title="Yearly electricity data: generation and capacity by country and source, 2000 to 2025 (CC BY 4.0)">[Ember 2026]</a></sup>.

{: .da-bridge}
Those are sums over whole countries. Behind them stand single plants, some the size of a garage roof and some the size of a town.

<h2 id="numbers-plants" data-rail="Number and size"><span class="num">43</span>How many plants, and how big they are</h2>

Nobody has a complete list of the world's power plants. The best open one that covers all kinds is the Global Power Plant Database of the World Resources Institute. It was last updated in 2021 and holds 34,936 plants in 167 countries and territories with 5,707 GW<sup class="oil-ref tb-ref"><a href="#r-gWri" title="Global Power Plant Database v1.3 (CC BY 4.0)">[WRI 2021]</a></sup>. That was roughly three quarters of the capacity of the time. It misses many small plants, almost every rooftop and much of what China has built since. For the question of typical size it still works well.

<figure class="lr-fig" id="plants-numbers-size" data-lr="size" markdown="0"><header><span class="lr-title">Number and size of plants by kind</span><span class="lr-kind"></span></header><div class="lr-stage" style="min-height:430px"></div><figcaption>Switch between the number of plants, their mean size and their total capacity. The order turns almost upside down. Source: World Resources Institute, Global Power Plant Database v1.3, state of 2021 (CC BY 4.0); own evaluation.</figcaption></figure>
The database counts 10,665 solar farms with a mean size of 18 MW, and 195 nuclear plants with a mean of 2,092 MW. One average nuclear plant therefore has the capacity of 118 average solar farms, and after the capacity factor is taken into account it makes as much electricity as several hundred. The mean coal plant has 844 MW, the mean gas plant 373 MW, the mean hydro plant 147 MW<sup class="oil-ref tb-ref"><a href="#r-gWri" title="Global Power Plant Database v1.3 (CC BY 4.0)">[WRI 2021]</a></sup>.

Mean values hide something, though. For hydropower the mean is 147 MW and the **median**, the plant in the middle when all are lined up by size, only 20 MW<sup class="oil-ref tb-ref"><a href="#r-gWri" title="Global Power Plant Database v1.3 (CC BY 4.0)">[WRI 2021]</a></sup>. A few giants pull the mean up. Dams are built for the valley they stand in, so they come in every size. Coal and nuclear plants are built around large standard machines, because a big boiler loses less heat per kilowatt-hour than a small one and a big reactor needs hardly more staff.

These are the largest of each kind in operation:

| Kind | Plant | Country | Capacity (MW) |
|---|---|---|---:|
| Hydro | Three Gorges | China | 22,500 |
| Solar | Gonghe Talatan, a cluster of parks | China | about 21,000 |
| Wind | Gansu, a cluster of farms | China | about 10,000 (2021) |
| Gas | Jebel Ali | United Arab Emirates | 8,695 |
| Nuclear | Kori | South Korea | 7,489 |
| Coal | Beilun | China | 7,340 |
| Pumped storage | Fengning | China | 3,600 |
| Wind at sea, single farm | Hornsea 2 | United Kingdom | 1,386 |

Source: Wikipedia's list, which rests on operator data<sup class="oil-ref tb-ref"><a href="#r-gWiki" title="List of largest power stations">[Wikipedia: largest power stations]</a></sup>. The Japanese plant Kashiwazaki-Kariwa is larger than Kori on paper, with 7,965 MW. After Fukushima all its reactors stood still. One of the seven has been back in commercial operation since 16 April 2026<sup class="oil-ref tb-ref"><a href="#r-gAns" title="Japan&#x27;s TEPCO resumes operations; Monday earthquake triggers response">[ANS 2026]</a></sup>. The solar and wind entries are clusters of many separate parks with one name, so they are not quite the same kind of thing as one dam.

<figure class="lr-fig" id="plants-numbers-map" data-lr="worldmap" markdown="0"><header><span class="lr-title">Where the power plants of the world stand</span><span class="lr-kind">map</span></header><div class="lr-stage" style="min-height:560px"></div><figcaption>One dot per plant of 80 MW and more, area by capacity. Filter by kind and size, zoom in, touch a dot. The database is from 2021: plants built since then are missing, above all in China, and closed ones are still shown, among them the last German reactors. Source: World Resources Institute, Global Power Plant Database v1.3 (CC BY 4.0).</figcaption></figure>
Switch the kinds on one at a time and you see geology and history. Coal plants crowd the coalfields and coasts of eastern China, India and the American Midwest. Hydropower follows mountains and big rivers: the Alps, Norway, the Andes, the upper Yangtze. Nuclear plants stand on coasts and large rivers of rich countries, because they need cooling water and money. Gas is found almost anywhere, since a pipeline or a tanker can bring it.

{: .da-bridge}
The map is five years old, and in those five years one country has built more than all others together.

<h2 id="numbers-china" data-rail="China"><span class="num">44</span>China: everything at once</h2>

China has 3,727 GW of power plants, more than a third of the world's<sup class="oil-ref tb-ref"><a href="#r-gEmber" title="Yearly electricity data: generation and capacity by country and source, 2000 to 2025 (CC BY 4.0)">[Ember 2026]</a></sup>. In 2025 alone it added 533 GW net, meaning new plants minus closed ones. That is almost 1.5 GW a day, or one and a half Datteln-size coal plants every day in capacity. The EU added 68 GW, India 50 GW, the United States 39 GW<sup class="oil-ref tb-ref"><a href="#r-gEmber" title="Yearly electricity data: generation and capacity by country and source, 2000 to 2025 (CC BY 4.0)">[Ember 2026]</a></sup>.

<figure class="lr-fig" id="plants-numbers-added" data-lr="added" markdown="0"><header><span class="lr-title">What China, the EU, the United States and India added each year</span><span class="lr-kind">to explore</span></header><div class="lr-stage" style="min-height:500px"></div><figcaption>Net change in capacity in gigawatts, new plants minus closed ones. All four share one scale; switch between all kinds and a single kind. The bar for solar in China in 2025 is higher than all plants of all kinds added in the other three together. Source: Ember, yearly electricity data (CC BY 4.0); differences between years: own calculation.</figcaption></figure>
Of these 533 GW, 315 GW were solar, 119 GW wind and 70 GW coal<sup class="oil-ref tb-ref"><a href="#r-gEmber" title="Yearly electricity data: generation and capacity by country and source, 2000 to 2025 (CC BY 4.0)">[Ember 2026]</a></sup>. In 2026 the solar boom cooled down after China changed the way new solar farms are paid. From January to November about 142 GW were added, 48 % less than in the same months of 2025, along with 83 GW of wind<sup class="oil-ref tb-ref"><a href="#r-gTaiyang" title="China Adds 142 GW Of Solar PV In January-November 2026">[TaiyangNews 2026]</a></sup>. At the end of November the country had 1,344 GW of solar, about 720 GW of wind and 4,200 GW in total<sup class="oil-ref tb-ref"><a href="#r-gMercom" title="China&#x27;s Installed Solar Capacity Rises 15.7% YoY to 1,344 GW in November">[Mercom 2026]</a></sup>.

### Coal plants: new ones every week

In 2025 China brought 78 GW of new coal plants into operation, the most in a decade. Among them were 52 units of 1 GW or more<sup class="oil-ref tb-ref"><a href="#r-gCreaB" title="Built to peak: coal power expansion runs out of room in China (review of the second half of 2025)">[CREA and GEM, Feb 2026]</a></sup>. The whole world opened 97 GW that year, so four fifths of it was Chinese<sup class="oil-ref tb-ref"><a href="#r-gBoom" title="Boom and Bust Coal 2026">[GEM: Boom and Bust 2026]</a></sup>. Seventy-eight gigawatts in 52 weeks are 1.5 GW a week.

These plants come from decisions made three years earlier. In 2021 and 2022 several provinces ran short of electricity, and the authorities answered with a wave of permits<sup class="oil-ref tb-ref"><a href="#r-gCreaB" title="Built to peak: coal power expansion runs out of room in China (review of the second half of 2025)">[CREA and GEM, Feb 2026]</a></sup>. The figure shows that wave moving through: permits first, then construction, then operation.

<figure class="lr-fig" id="plants-numbers-coalpipe" data-lr="coalpipe" markdown="0"><header><span class="lr-title">Coal power in China: permitted, started, finished</span><span class="lr-kind"></span></header><div class="lr-stage" style="min-height:400px"></div><figcaption>Gigawatts of coal power per year. The peak in permits in 2022 and 2023 becomes a peak in construction starts in 2023 and 2024 and in finished plants in 2025. Values for 2025 as printed in the report; earlier years read off its chart, so they are good to about 2 GW. Source: CREA and Global Energy Monitor, February 2026; own reading.</figcaption></figure>
The first half of 2026 brought another 30 GW, 43 % more than the first half of 2025, and work began on 25.4 GW. New permits fell to 8.6 GW. About 204 GW were under construction in the middle of the year, and only 2.7 GW were closed in those six months<sup class="oil-ref tb-ref"><a href="#r-gCreaA" title="Built for backup, contracted to run: review of coal power in China, first half of 2026">[CREA and GEM, Aug 2026]</a></sup>. The operating fleet had 1,263 GW<sup class="oil-ref tb-ref"><a href="#r-gCreaA" title="Built for backup, contracted to run: review of coal power in China, first half of 2026">[CREA and GEM, Aug 2026]</a></sup>, more than half of the coal capacity of the world.

Why build coal plants beside the largest solar programme in history? The official answer is **backup**: coal should fill the gaps when wind and sun are weak. Part of the numbers fits. In 2025 China had 6 % more coal capacity than a year before and made 1.2 % less electricity with it<sup class="oil-ref tb-ref"><a href="#r-gBoom" title="Boom and Bust Coal 2026">[GEM: Boom and Bust 2026]</a></sup>. The average plant ran for only about 2,000 hours in the first half of 2026, out of 4,344<sup class="oil-ref tb-ref"><a href="#r-gCreaA" title="Built for backup, contracted to run: review of coal power in China, first half of 2026">[CREA and GEM, Aug 2026]</a></sup>. But the authors of the same report point out that these plants have long-term contracts that pay them to run. They estimate that 26 % of the possible wind and solar electricity went unused in that half-year, counting reported and unreported losses<sup class="oil-ref tb-ref"><a href="#r-gCreaA" title="Built for backup, contracted to run: review of coal power in China, first half of 2026">[CREA and GEM, Aug 2026]</a></sup>. That is their estimate, and official figures are lower. In the first half of 2026 coal generation also rose again, by 3.4 %<sup class="oil-ref tb-ref"><a href="#r-gCreaA" title="Built for backup, contracted to run: review of coal power in China, first half of 2026">[CREA and GEM, Aug 2026]</a></sup>.

### Coal mines: 4,000 of them

A coal plant is a customer of a mine. China has about **4,000 coal mines**, after years in which small ones were closed, and the large ones hold 85 % of the capacity<sup class="oil-ref tb-ref"><a href="#r-gXinhua" title="Coal industry plan for 2026 to 2030 published">[Xinhua, Aug 2026]</a></sup>. Together they bring up about 4.85 billion tonnes a year<sup class="oil-ref tb-ref"><a href="#r-gXinhua" title="Coal industry plan for 2026 to 2030 published">[Xinhua, Aug 2026]</a></sup>. The average mine thus delivers about 1.2 million tonnes a year. The example plant of 1,000 MW from the part on [coal](#coal) burns 7,700 tonnes a day at full power, or 2.8 million tonnes in a full year without a pause. It would need more than two average Chinese mines (own calculation).

The totals differ a little between sources. The International Energy Agency gives 4.71 billion tonnes for 2025<sup class="oil-ref tb-ref"><a href="#r-gIea" title="Coal Mid-Year Update 2026: production">[IEA, mid-2026]</a></sup>, the Chinese figure for large companies alone is 4.83 billion<sup class="oil-ref tb-ref"><a href="#r-gCaixin" title="China&#x27;s coal output hits record as growth slows under clampdown">[Caixin 2026]</a></sup>. They do not count exactly the same companies and the same kind of coal, raw or washed. By either figure China mines more than half of the world's coal<sup class="oil-ref tb-ref"><a href="#r-gCnyes" title="China&#x27;s coal output sets another record: 4.83 billion tonnes, 54.6 percent of the world total">[Anue 2026]</a></sup><sup class="oil-ref tb-ref"><a href="#r-gIea" title="Coal Mid-Year Update 2026: production">[IEA, mid-2026]</a></sup>.

New mines are planned as well. Global Energy Monitor lists proposed mines with 1,321 million tonnes a year in China, more than half of the world's total. Of these, 557 million tonnes a year are already under construction or in trial operation<sup class="oil-ref tb-ref"><a href="#r-gDig" title="Still Digging 2026: tracking global coal mine proposals">[GEM: Still Digging 2026]</a></sup>. What opened in 2025 was little by comparison: 113 million tonnes a year in the whole world, the lowest value in a decade<sup class="oil-ref tb-ref"><a href="#r-gDig" title="Still Digging 2026: tracking global coal mine proposals">[GEM: Still Digging 2026]</a></sup>. About 15 % of the Chinese plans belong to chemical plants that make plastics and fuels from coal<sup class="oil-ref tb-ref"><a href="#r-gDig" title="Still Digging 2026: tracking global coal mine proposals">[GEM: Still Digging 2026]</a></sup>, so coal mining would not end with the last coal plant.

### Nuclear and hydro

China has 66 operable reactors with 66 GW, and **41 under construction with 47 GW**. The world has 445 operable reactors and 81 under construction, so half of all building sites are Chinese<sup class="oil-ref tb-ref"><a href="#r-gWna" title="World Nuclear Power Reactors and Uranium Requirements">[WNA, Dec 2026]</a></sup>. The United States still has the most reactors, 94, and none under construction in this count<sup class="oil-ref tb-ref"><a href="#r-gWna" title="World Nuclear Power Reactors and Uranium Requirements">[WNA, Dec 2026]</a></sup>. China's five-year plan aims at 110 GW by 2030<sup class="oil-ref tb-ref"><a href="#r-cChina" title="Nuclear Power in China">[WNA China]</a></sup>. All that still gives only 5 % of its electricity, 485 TWh in 2025<sup class="oil-ref tb-ref"><a href="#r-gEmber" title="Yearly electricity data: generation and capacity by country and source, 2000 to 2025 (CC BY 4.0)">[Ember 2026]</a></sup>.

In hydropower, Global Energy Monitor counts 247 GW under construction in China, two thirds of what it already operates<sup class="oil-ref tb-ref"><a href="#r-gGipt" title="Global Integrated Power Tracker, summary tables by country and status">[GEM: power tracker, Sep 2026]</a></sup>. Most of it is **pumped storage**, which stores electricity and does not add any. How that works is told in the part on [water](#water). In July 2025 work began on the lower Yarlung Tsangpo in Tibet, a chain of five stations for 1.2 trillion yuan, about 167 billion dollars<sup class="oil-ref tb-ref"><a href="#r-gBloom" title="China Advances $167 Billion Tibetan Mega-Dam Despite Risks">[Bloomberg 2025]</a></sup><sup class="oil-ref tb-ref"><a href="#r-gNbc" title="China starts construction on world&#x27;s largest hydropower dam in Tibet">[NBC 2025]</a></sup>. It is planned for about 60 GW<sup class="oil-ref tb-ref"><a href="#r-gScmp" title="Global hydropower outlook report puts China at head of pack">[SCMP 2026]</a></sup> and 300 TWh a year<sup class="oil-ref tb-ref"><a href="#r-gRfa" title="China approves construction of mega-dam in Tibet">[RFA 2024]</a></sup>, more than all power plants in Spain make. It should start in the 2030s. India and Bangladesh lie downstream and are worried about the water.

{: .da-bridge}
China builds the most, but it is not alone. The other large builders have made quite different choices.

<h2 id="numbers-build" data-rail="Who builds what"><span class="num">45</span>Who else is building what</h2>

The Global Integrated Power Tracker of Global Energy Monitor follows single projects. This is what was physically under construction in its September 2026 edition<sup class="oil-ref tb-ref"><a href="#r-gGipt" title="Global Integrated Power Tracker, summary tables by country and status">[GEM: power tracker, Sep 2026]</a></sup>. It leaves out rooftop solar and small plants, so its solar figures are far below the national totals.

| Under construction (GW) | China | India | United States |
|---|---:|---:|---:|
| Coal | 204 | 41 | 0 |
| Oil and gas | 24 | 0 | 52 |
| Nuclear | 43 | 7 | 1 |
| Hydro, with pumped storage | 247 | 25 | 0 |
| Wind | 213 | 26 | 17 |
| Solar farms | 236 | 99 | 23 |

**India** looks like China ten or fifteen years ago, with a difference: it has cheap solar panels from the start. In 2025 it opened 10 GW of coal plants<sup class="oil-ref tb-ref"><a href="#r-gBoom" title="Boom and Bust Coal 2026">[GEM: Boom and Bust 2026]</a></sup>, and in the financial year to March 2026 a record 44.6 GW of solar and 6 GW of wind<sup class="oil-ref tb-ref"><a href="#r-gIndia" title="Record renewable capacity additions in the financial year 2025-26">[Government of India 2026]</a></sup>. Like China, it had more coal capacity at the end of 2025 than at the start and made less electricity from it, 2.9 % less<sup class="oil-ref tb-ref"><a href="#r-gBoom" title="Boom and Bust Coal 2026">[GEM: Boom and Bust 2026]</a></sup>.

The **United States** builds gas plants, solar farms and batteries. Developers planned to connect 86 GW in 2026, a record if all of it was finished: 43.4 GW solar, 24 GW batteries, 11.8 GW wind and 6.3 GW gas<sup class="oil-ref tb-ref"><a href="#r-gEia" title="Planned additions of generating capacity in 2026">[EIA 2026]</a></sup>. The year before it had been 53 GW<sup class="oil-ref tb-ref"><a href="#r-gEia" title="Planned additions of generating capacity in 2026">[EIA 2026]</a></sup>. These are power figures. A battery of 1 GW can deliver as much as a power plant, but only for a few hours, and then it has to be filled again. No coal plant is under construction.

{: .da-bridge}
Europe builds less, because it needs hardly more electricity than twenty years ago. It mostly replaces, and every country does so from a different starting point.

<h2 id="numbers-europe" data-rail="Europe"><span class="num">46</span>Europe: one grid, thirty recipes</h2>

The EU made 2,797 TWh in 2025. Nuclear power was the largest single source with 23 %, wind and gas had 17 % each, solar 13 %, hydro 12 % and coal 9 %<sup class="oil-ref tb-ref"><a href="#r-gEmber" title="Yearly electricity data: generation and capacity by country and source, 2000 to 2025 (CC BY 4.0)">[Ember 2026]</a></sup>. Hardly any country looks like that average.

| Country, 2025 | Generation (TWh) | First source | Second | Third |
|---|---:|---|---|---|
| France | 574 | nuclear 68 % | hydro 10 % | wind 9 % |
| Germany | 497 | wind 27 % | coal 21 % | solar 18 % |
| United Kingdom | 294 | gas 31 % | wind 29 % | biomass 14 % |
| Spain | 288 | solar 22 % | gas 22 % | wind 20 % |
| Italy | 265 | gas 47 % | solar 17 % | hydro 16 % |
| Poland | 173 | coal 51 % | gas 14 % | wind 14 % |
| Sweden | 170 | hydro 40 % | nuclear 27 % | wind 23 % |
| Norway | 161 | hydro 90 % | wind 8 % | gas 1 % |
| Austria | 73 | hydro 52 % | solar 14 % | gas 12 % |
| Denmark | 33 | wind 57 % | biomass 21 % | solar 14 % |

Data: Ember<sup class="oil-ref tb-ref"><a href="#r-gEmber" title="Yearly electricity data: generation and capacity by country and source, 2000 to 2025 (CC BY 4.0)">[Ember 2026]</a></sup>.

Three things explain most of the table. The first is **landscape**: Norway and Austria have mountains and rain. The second is **what lies in the ground**: Poland has coal, and the United Kingdom had coal and then North Sea gas. The third is **one political decision that lasts fifty years**: France chose nuclear power after the oil crisis of 1973, and most of the reactors from then are still running. A power plant outlives the government that ordered it, often by decades.

These countries share one grid that hums at one frequency, apart from the British Isles, the Nordic countries and a few islands, which are connected by direct-current cables. They can help each other out, and they do so all day long. The older post on the German market shows [how that trade works](/blog/2026/german-energy-market/#europe).

{: .da-bridge}
Germany sits in the middle of this grid, and it has one of the most detailed registers of power plants in the world. So we can look at it almost machine by machine.

<h2 id="numbers-germany" data-rail="Germany"><span class="num">47</span>Germany, plant by plant</h2>

Everything that feeds electricity into the German grid has to be entered in one register, the **Marktstammdatenregister** of the Federal Network Agency, from the lignite unit down to the panel on a balcony. This is what stands in it:

| Kind | Capacity (GW) | What is counted | Number |
|---|---:|---|---:|
| Solar | 134.3 | installations | 6,574,705 |
| Wind on land | 72.5 | turbines | 30,648 |
| Wind at sea | 11.8 | turbines | 1,826 |
| Gas | 30.2, and 3.9 in reserve | units listed singly | 869 |
| Lignite | 14.3, and 0.5 in the process of closing | units listed singly | 34 |
| Hard coal | 7.6, and 7.4 in reserve | units listed singly | 33, and 17 |
| Pumped storage | 9.9 | machines | 102 |
| Biomass | 8.9 | mostly farm size | not listed singly |
| Hydro | 5.3 | mostly small | not listed singly |
| Large batteries | 4.8 | sites of 10 MW and more | not comparable |
| Nuclear | 0 | last three closed on 15 April 2023 | 0 |

Data: solar and wind, gross capacity, end of November 2026<sup class="oil-ref tb-ref"><a href="#r-gEestat" title="Statistics on renewable generating capacity from the Marktstammdatenregister, November 2026">[BNetzA, Dec 2026]</a></sup>. All others: list of power plants, net capacity, 5 November 2026, which names units at sites from 10 MW and adds up smaller ones by state<sup class="oil-ref tb-ref"><a href="#r-gKwl" title="Kraftwerksliste, state of 5 November 2026">[BNetzA: plant list, Nov 2026]</a></sup>. Pumped storage includes 3.6 GW in Austria and Luxembourg, and hydro 0.85 GW in Austria and Switzerland, that are connected directly to the German grid<sup class="oil-ref tb-ref"><a href="#r-gKwl" title="Kraftwerksliste, state of 5 November 2026">[BNetzA: plant list, Nov 2026]</a></sup>. The end of nuclear power is told [above](#nuclear-germany).

**A register entry is a machine or an installation, and rarely a whole power plant.** Six and a half million solar installations sounds like a revolution of its own, and for the most part they are roofs and balconies. The average one has 20 kW. The 34 lignite units stand at only a dozen or so sites, and the 20 largest of them make up 97 % of the capacity<sup class="oil-ref tb-ref"><a href="#r-gKwl" title="Kraftwerksliste, state of 5 November 2026">[BNetzA: plant list, Nov 2026]</a></sup>.

So a few very large machines work beside millions of small ones. That changes the job of the grid. It was built to carry electricity from a few hundred points outwards, and now has to collect it from millions of roofs as well.

<figure class="lr-fig" id="plants-numbers-de" data-lr="demap" markdown="0"><header><span class="lr-title">Germany's power plants by kind</span><span class="lr-kind">map</span></header><div class="lr-stage" style="min-height:640px"></div><figcaption>Switch the kinds on and off. Fuel, water and battery plants: units of 10 MW and more, added up per site, drawn at the centre of their postcode, reserve plants included. Wind and solar: added up in squares of about 14 km; solar only from 1 MW, so the millions of roofs are missing. Source: Marktstammdatenregister, Bundesnetzagentur, 31 December 2026 (data licence dl-de/by-2-0); postcodes: GeoNames (CC BY 4.0); own evaluation.</figcaption></figure>
### The biggest ones

The largest German power stations all burn lignite. **Boxberg** in Lusatia has 2,470 MW in four units, **Niederaussem** west of Cologne 2,235 MW, **Neurath** close by 2,120 MW in two, and **Jänschwalde** in Brandenburg 2,000 MW including a unit that is being closed. **Lippendorf** near Leipzig has 1,782 MW and **Schwarze Pumpe** 1,510 MW<sup class="oil-ref tb-ref"><a href="#r-gMastr" title="Marktstammdatenregister, public view of generating units, own query (dl-de/by-2-0)">[Marktstammdatenregister]</a></sup>. Neurath F and G, with 1,060 MW each, are the largest single units in the country, just ahead of the hard-coal unit Datteln 4 with 1,052 MW<sup class="oil-ref tb-ref"><a href="#r-gKwl" title="Kraftwerksliste, state of 5 November 2026">[BNetzA: plant list, Nov 2026]</a></sup>.

The largest hard-coal station is the Grosskraftwerk Mannheim with 1,958 MW, part of it in reserve. The largest gas station is Emsland in Lingen with 1,877 MW in three blocks<sup class="oil-ref tb-ref"><a href="#r-gKwl" title="Kraftwerksliste, state of 5 November 2026">[BNetzA: plant list, Nov 2026]</a></sup>, and the largest pumped-storage plant inside Germany is Goldisthal in Thuringia with 1,060 MW, or 1,052 MW net<sup class="oil-ref tb-ref"><a href="#r-gMastr" title="Marktstammdatenregister, public view of generating units, own query (dl-de/by-2-0)">[Marktstammdatenregister]</a></sup>. The largest single solar entries have 144 MW each, two parks in Märkisch-Oderland, east of Berlin<sup class="oil-ref tb-ref"><a href="#r-gMastr" title="Marktstammdatenregister, public view of generating units, own query (dl-de/by-2-0)">[Marktstammdatenregister]</a></sup>. A solar park of that size makes in a year about as much as Neurath F at full power in six days (own calculation, with 1,000 full-load hours).

### Why they stand where they stand

Four rules explain the map.

- **Lignite cannot travel.** Half of it is water, so hauling it far would mean hauling water. The plants stand beside the pits: 5.9 GW in the Rhineland, 7.3 GW in Brandenburg and Saxony, mostly in Lusatia, and 1.0 GW in Saxony-Anhalt<sup class="oil-ref tb-ref"><a href="#r-gKwl" title="Kraftwerksliste, state of 5 November 2026">[BNetzA: plant list, Nov 2026]</a></sup>. The part on [lignite](#lignite) shows what that means for the machine.
- **Hard coal travels by ship.** The plants line the Rhine, the Neckar, the Main, the canals of the Ruhr and the coast. The old mines of the Ruhr and the Saar have closed, the last one in 2018, but the plants stayed where the customers and the water are.
- **Wind power wants the north.** Lower Saxony has 14.5 GW on land, Schleswig-Holstein 10.2, North Rhine-Westphalia 10.1 and Brandenburg 9.7. Bavaria, the largest state, has 2.9<sup class="oil-ref tb-ref"><a href="#r-gKwl" title="Kraftwerksliste, state of 5 November 2026">[BNetzA: plant list, Nov 2026]</a></sup>. North of the 52nd parallel, which passes just south of Hanover and Berlin, stands about 62 % of all German wind power, land and sea together<sup class="oil-ref tb-ref"><a href="#r-gMastr" title="Marktstammdatenregister, public view of generating units, own query (dl-de/by-2-0)">[Marktstammdatenregister]</a></sup>.
- **Solar power wants the south, and roofs.** Bavaria alone has 31.4 GW, Baden-Württemberg 14.7, North Rhine-Westphalia 14.3 and Lower Saxony 10.7<sup class="oil-ref tb-ref"><a href="#r-gKwl" title="Kraftwerksliste, state of 5 November 2026">[BNetzA: plant list, Nov 2026]</a></sup>. The south gets more sun and has many farms with large barns.

This is also the origin of the German grid problem: the wind is in the north, much of the industry in the south and west, and the lines between them are too few. The older post describes [what that costs](/blog/2026/german-energy-market/#redispatch).

{: .da-bridge}
One group on this map is meant to disappear by law. It is already smaller than the map suggests.

<h2 id="numbers-exit" data-rail="Coal exit"><span class="num">48</span>The coal exit, where it stands</h2>

In 2020 Germany decided to stop making electricity from coal by 2038 at the latest<sup class="oil-ref tb-ref"><a href="#r-gKvbg" title="Kohleausstieg">[BNetzA: coal exit]</a></sup>. The hard-coal plants were bought out by auction: seven rounds, 41 plants, 10.7 GW<sup class="oil-ref tb-ref"><a href="#r-gKohle" title="Kohleausstieg: Erneut kein Kohleverfeuerungsverbot erforderlich">[BNetzA, Sep 2026]</a></sup>. For lignite the law sets a date for each unit.

According to the register, coal units with 14.3 GW were closed for good between 2020 and the autumn of 2026: 6.3 GW of lignite and 8.0 GW of hard coal<sup class="oil-ref tb-ref"><a href="#r-gKwl" title="Kraftwerksliste, state of 5 November 2026">[BNetzA: plant list, Nov 2026]</a></sup>. The two largest steps came in 2021 and in 2024. What is still in the market is 14.3 GW of lignite and 7.6 GW of hard coal.

Then there is the third group, and it is the reason why sources disagree by several gigawatts. Another 7.4 GW of hard coal is in **reserve**<sup class="oil-ref tb-ref"><a href="#r-gKwl" title="Kraftwerksliste, state of 5 November 2026">[BNetzA: plant list, Nov 2026]</a></sup>. Those plants no longer sell electricity. They are kept ready, and paid for it, in case the grid needs a push in the right place on a windy day with full lines, or in an emergency. Counting them, Germany has about 28 GW of coal, which is the figure of Global Energy Monitor and still the largest coal fleet in the EU<sup class="oil-ref tb-ref"><a href="#r-gBoom" title="Boom and Bust Coal 2026">[GEM: Boom and Bust 2026]</a></sup>. Without them it is about 22 GW.

For 2029 the agency again did not have to order any closure, because more plants had left on their own than the law demanded<sup class="oil-ref tb-ref"><a href="#r-gKohle" title="Kohleausstieg: Erneut kein Kohleverfeuerungsverbot erforderlich">[BNetzA, Sep 2026]</a></sup>. The reason is money. A coal plant pays for the coal and for a permit for every tonne of carbon dioxide, and on many days of the year the electricity price does not cover that. The market post explains [who gets to run](/blog/2026/german-energy-market/#merit).

{: .da-bridge}
A plant in the register may stand still for months. What really counts is who carries the load hour by hour.

<h2 id="numbers-cover" data-rail="Who carries the load"><span class="num">49</span>Who carries the load</h2>

The **load** is what Germany draws from the grid at this moment. In 2026 it was 54 GW on average. The lowest value was 33.6 GW, early on the morning of Whit Sunday, 24 May, and the highest 78.4 GW, on 3 February at a quarter to six in the evening<sup class="oil-ref tb-ref"><a href="#r-gEc" title="Energy-Charts: public net electricity generation in Germany in 2026, quarter-hour values (CC BY 4.0)">[Energy-Charts 2026]</a></sup>. In every one of those moments the same amount had to be fed in.

Here is how much of the year's load each kind covered between 1 January and 27 December 2026, compared with its share of capacity in the table above:

| Kind | Generation (TWh) | Compared with the load |
|---|---:|---:|
| Wind on land | 110.9 | 23.8 % |
| Solar | 78.3 | 16.8 % |
| Lignite | 69.1 | 14.8 % |
| Gas | 61.3 | 13.2 % |
| Biomass and waste | 45.9 | 9.8 % |
| Hard coal | 30.5 | 6.5 % |
| Wind at sea | 29.3 | 6.3 % |
| Hydro, without pumped storage | 13.9 | 3.0 % |
| Oil and other gases | 8.3 | 1.8 % |

Data: Fraunhofer ISE, Energy-Charts<sup class="oil-ref tb-ref"><a href="#r-gEc" title="Energy-Charts: public net electricity generation in Germany in 2026, quarter-hour values (CC BY 4.0)">[Energy-Charts 2026]</a></sup>, added up from quarter-hour values (own calculation, preliminary). The load was 466 TWh. The lines do not add up to it exactly, because load and generation are measured separately and factories that supply themselves are only partly included. Solar power used in the house that makes it is missing too.

Now compare capacity and work. Lignite has about a tenth of the capacity of solar and made almost as much electricity. A gigawatt of lignite worked about 4,800 hours, a gigawatt of solar about 600 in this count, and between 700 and 800 when the solar power that never reaches the grid is included. On the other hand the sun sends no bill for fuel.

The yearly average hides the interesting part. Move through the year in the figure and look at single days.

<figure class="lr-fig" id="plants-numbers-day" data-lr="day" markdown="0"><header><span class="lr-title">A German day in 2026: who carries the load</span><span class="lr-kind">to explore</span></header><div class="lr-stage" style="min-height:560px"></div><figcaption>Move the slider through the year or jump to a marked day. Each column is one hour, the black line is the load. Where the columns rise above the line, electricity flows abroad or into pumped storage. Hours in German winter time. Source: Fraunhofer ISE, Energy-Charts (CC BY 4.0); data to 27 December 2026, preliminary.</figcaption></figure>
Two days show the range. On **24 October** the wind blew across the whole country, and wind and solar together made 51 GW on average over the day, a little more than the load of just under 50 GW. Germany exported 12 GW, and lignite ran at 2.3 GW. On **4 December** the air stood still under a grey sky. Wind and solar managed 3.4 GW, 5 % of a load of 65 GW. Gas plants delivered 19 GW, lignite 12, hard coal 6.5, and another 10.7 GW came from abroad<sup class="oil-ref tb-ref"><a href="#r-gEc" title="Energy-Charts: public net electricity generation in Germany in 2026, quarter-hour values (CC BY 4.0)">[Energy-Charts 2026]</a></sup>.

Both days belong to the same system with the same plants. In 459 hours of 2026 wind and sun made more than the whole country used, and in 550 hours less than a tenth of it (own calculation from<sup class="oil-ref tb-ref"><a href="#r-gEc" title="Energy-Charts: public net electricity generation in Germany in 2026, quarter-hour values (CC BY 4.0)">[Energy-Charts 2026]</a></sup>). This is why Germany keeps coal and gas plants with far more capacity than it needs on average, and why batteries are now built so fast.

**Imports** need a careful word. In 2025 Germany bought 76.2 TWh abroad and sold 54.3 TWh, a net import of 21.9 TWh<sup class="oil-ref tb-ref"><a href="#r-gIse" title="Public electricity generation 2025: wind and solar on top together for the first time">[Fraunhofer ISE, Jan 2026]</a></sup>. In the first half of 2026 the balance was down to 1.3 TWh<sup class="oil-ref tb-ref"><a href="#r-dhal" title="Press release on the first half of 2026">[Fraunhofer ISE 2026]</a></sup>, and for the year to 27 December it was close to zero, with a slight surplus of exports of 1.7 TWh (own sum, preliminary)<sup class="oil-ref tb-ref"><a href="#r-gEc" title="Energy-Charts: public net electricity generation in Germany in 2026, quarter-hour values (CC BY 4.0)">[Energy-Charts 2026]</a></sup>. Net imports are not a sign that there were too few plants. Traders buy where electricity is cheapest at that hour. In summer that is often the solar power at home, and on a windless evening nuclear power from France or hydropower from Norway.

{: .da-bridge}
That closes the circle, from the magnet and the coil to 54 gigawatts on an ordinary day. What is worth keeping from it fits on one page.

<p class="da-part">Part VIII<strong>At the end</strong></p>

<h2 id="remember" data-rail="What to remember"><span class="num">50</span>What to remember</h2>

- **Power is not energy.** Megawatts say how fast a plant can deliver, megawatt-hours how much it has delivered. A gigawatt of nuclear power makes about five times as much electricity in a year as a gigawatt of solar power, taken over the whole world.
- **Nearly all plants share one machine.** A magnet turns inside coils. Coal, gas, uranium, water and wind are different ways of pushing the shaft. Solar cells and batteries deliver direct current and need an inverter to join in.
- **Heat always leaves a remainder.** Every plant that runs on steam gives part of its heat to a river or to the air. The hotter the start and the colder the end, the smaller that part. This is why steam is heated to 600 °C and why cooling towers exist.
- **Each kind has its own weak point.** With coal it is the smoke, with gas the price of the fuel and the carbon, with nuclear power the heat after shutdown, the waste and the cost of building, with wind and sun the weather, with water the valley it needs.
- **High voltage is there to save copper and losses.** Ten times the voltage means a tenth of the current and a hundredth of the heat lost in the same wire.
- **Making and using happen at the same moment.** The frequency shows the balance. Heavy rotating machines steady it by themselves, inverters have to be programmed to do so.
- **China builds more than everybody else.** In 2025 it added more solar and wind power than the EU, the United States and India together, and four fifths of the world's new coal plants as well. The new coal plants run less and less.
- **Germany lives with two extremes.** There are days with more wind and sun than demand, and days with almost none. The plants for the second kind of day stand still on the first. How to pay for them, and how much batteries can take over, is the open question of the coming years.

{: .da-bridge}
Not all of this is equally certain.

<h2 id="unsure" data-rail="What is uncertain"><span class="num">51</span>What is uncertain</h2>

- **The number of the world's power plants.** No complete list exists. The open database used here is from 2021 and knows 34,936 plants with about three quarters of the capacity of that time. It is weakest where most has been built since, in China. The map therefore shows an older world.
- **Capacity figures.** Some registers count what the generator makes, others what is left after the plant's own use. Solar capacity is sometimes given for the panels and sometimes for the inverter. Differences of 5 to 10 % between two honest sources are normal.
- **Chinese figures.** The totals come from Chinese authorities, the figures on coal projects from Global Energy Monitor, which collects single plants from permits and reports. How much wind and solar power goes unused in China is an estimate by outside researchers, higher than what is reported officially. The number of coal mines, about 4,000, is a rounded official figure.
- **The coal chart.** The yearly values for Chinese coal projects before 2025 were read off a printed chart and are good to about 2 GW.
- **The year 2026.** The German values run to 27 December and are preliminary. They are my own sums from quarter-hour data. Generation, trade and load come from different measurements and do not add up exactly, and solar power that is used in the same house hardly appears in them. Most figures for the world end with 2025, because those for 2026 do not exist yet.
- **German coal.** Whether the country still has 22 or 28 gigawatts depends on whether plants in reserve are counted. By law the end comes in 2038 at the latest. When the last plant really stops depends on prices and on what replaces it.
- **The drawings.** The machines in the figures are simplified: shortened, cut open, with fewer blades and pipes than real ones. The models calculate with round values that are named in the captions. They show how something works and do not replace a design calculation.

**Read on.** What happens to the electricity after the plant is the subject of [the post on the electrical grid](/blog/2026/electrical-grid/). Who trades it and at what price is in [the post on the energy market](/blog/2026/german-energy-market/).

<h2 id="sources" data-rail="Sources"><span class="num">52</span>Sources</h2>

A small tag after a statement names its source, and a click leads to the entry here. Status: primary (the original was opened), opened (a report about it was opened), snippet (only the excerpt in a search result), data (computed from this data set), own (my own calculation, explained beside the statement). Statements without a tag are common knowledge or simple arithmetic. Outlines of countries and states: Natural Earth, public domain.

<ol class="oil-refs tb-refs">
<li id="r-Ebimschv"><span class="k">[17. BImSchV]</span> Bundesministerium der Justiz, <a href="https://www.gesetze-im-internet.de/bimschv_17_2013/__6.html" rel="noopener">17. BImSchV, § 6 Verbrennungsbedingungen</a>, 2013.<span class="st primary">primary</span></li>
<li id="r-bAgora"><span class="k">[Agora 2017]</span> Agora Energiewende, Prognos, Fichtner, <a href="https://www.agora-energiewende.org/fileadmin/Projekte/2017/Flexibility_in_thermal_plants/115_flexibility-report-WEB.pdf" rel="noopener">Flexibility in thermal power plants, table 1</a>, 2017-06.<span class="st primary">primary</span></li>
<li id="r-Emedogcost"><span class="k">[Al Jazeera 2025]</span> Al Jazeera, <a href="https://www.aljazeera.com/news/2025/7/22/china-starts-construction-of-worlds-biggest-hydropower-dam-in-tibet" rel="noopener">China starts construction of world’s biggest hydropower dam in Tibet</a>, 2025-07.<span class="st opened">opened</span></li>
<li id="r-gAns"><span class="k">[ANS 2026]</span> American Nuclear Society, <a href="https://www.ans.org/news/2026-04-20/article-7962/japans-tepco-resumes-operations-monday-earthquake-triggers-response/" rel="noopener">Japan&#x27;s TEPCO resumes operations; Monday earthquake triggers response</a>, 2026-04-20.<span class="st snippet">snippet</span></li>
<li id="r-gCnyes"><span class="k">[Anue 2026]</span> Anue (cnyes.com, in Chinese), <a href="https://hao.cnyes.com/post/229957" rel="noopener">China&#x27;s coal output sets another record: 4.83 billion tonnes, 54.6 percent of the world total</a>, 2026-01.<span class="st snippet">snippet</span></li>
<li id="r-cVog2"><span class="k">[AP 2024]</span> AP, Fox News, <a href="https://www.foxnews.com/us/georgias-second-new-nuclear-reactor-comes-online-most-expensive-power-plant-ever-built-around-35b.print" rel="noopener">Georgia&#x27;s second new nuclear reactor comes online, most expensive power plant ever built at around $35B</a>, 2024-04.<span class="st snippet">snippet</span></li>
<li id="r-cOnk2"><span class="k">[Balkan Green Energy News]</span> Balkan Green Energy News, <a href="https://balkangreenenergynews.com/finland-greenlights-final-nuclear-waste-disposal-facility-first-on-earth/" rel="noopener">Finland greenlights final nuclear waste disposal facility, first on Earth</a>, 2026-10.<span class="st snippet">snippet</span></li>
<li id="r-aBch"><span class="k">[BC Hydro case 2022]</span> R. Chowdhury and M. Thompson, SEL, and others, Western Protective Relay Conference, <a href="https://esic.wsu.edu/documents/2023/10/western-protective-relay-conference-2022-a-tale-of-two-out-of-phase-synchronizing-events-at-bc-hydro.pdf" rel="noopener">A tale of two out-of-phase synchronizing events at BC Hydro</a>, 2022.<span class="st opened">opened</span></li>
<li id="r-Ebdew"><span class="k">[BDEW]</span> BDEW, <a href="https://www.bdew.de/energie/pumpspeicherkraftwerk/" rel="noopener">Pumpspeicherkraftwerke</a>, 2026.<span class="st primary">primary</span></li>
<li id="r-Ech"><span class="k">[BFE 2026]</span> Swiss Federal Office of Energy, <a href="https://www.admin.ch/de/newnsb/fE2dUJAXwqRaZzBX999Rt" rel="noopener">Statistik der Wasserkraftanlagen der Schweiz, Stand 1.1.2026</a>, 2026-05.<span class="st primary">primary</span></li>
<li id="r-gBloom"><span class="k">[Bloomberg 2025]</span> Bloomberg, <a href="https://www.bloomberg.com/news/articles/2025-07-21/china-moves-ahead-with-167-billion-tibet-mega-dam-despite-risks" rel="noopener">China Advances $167 Billion Tibetan Mega-Dam Despite Risks</a>, 2025-07-21.<span class="st snippet">snippet</span></li>
<li id="r-Ebnef"><span class="k">[BloombergNEF 2026]</span> BloombergNEF, <a href="https://about.bnef.com/insights/clean-transport/battery-pack-prices-rise-5-to-117-per-kilowatt-hour-as-storage-demand-and-policy-changes-push-up-costs-bloombergnef/" rel="noopener">Battery pack prices rise 5% to $117 per kilowatt-hour</a>, 2026-12.<span class="st primary">primary</span></li>
<li id="r-bDeal"><span class="k">[BMWK 2022]</span> Bundesministerium für Wirtschaft und Klimaschutz, <a href="https://www.bundeswirtschaftsministerium.de/Redaktion/DE/Pressemitteilungen/2022/10/20221004-bundeswirtschaftsminister-habeck-landesministerin-neubaur-und-rwe-verstandigen-sich-auf-beschleunigten-kohleausstieg-2030.html" rel="noopener">Verständigung auf beschleunigten Kohleausstieg 2030</a>, 2022-10-04.<span class="st snippet">snippet</span></li>
<li id="r-gEestat"><span class="k">[BNetzA, Dec 2026]</span> Bundesnetzagentur, <a href="https://www.bundesnetzagentur.de/DE/Fachthemen/ElektrizitaetundGas/ErneuerbareEnergien/EE-Statistik/DL/EEStatistikMaStR.html" rel="noopener">Statistics on renewable generating capacity from the Marktstammdatenregister, November 2026</a>, 2026-12-14.<span class="st primary">primary</span></li>
<li id="r-gKohle"><span class="k">[BNetzA, Sep 2026]</span> Bundesnetzagentur, <a href="https://www.bundesnetzagentur.de/SharedDocs/Pressemitteilungen/DE/2026/20260901_Kohle.html" rel="noopener">Kohleausstieg: Erneut kein Kohleverfeuerungsverbot erforderlich</a>, 2026-09-01.<span class="st primary">primary</span></li>
<li id="r-gKvbg"><span class="k">[BNetzA: coal exit]</span> Bundesnetzagentur, <a href="https://www.bundesnetzagentur.de/DE/Fachthemen/ElektrizitaetundGas/Kohleausstieg/start.html" rel="noopener">Kohleausstieg</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-gKwl"><span class="k">[BNetzA: plant list, Nov 2026]</span> Bundesnetzagentur, <a href="https://www.bundesnetzagentur.de/DE/Fachthemen/ElektrizitaetundGas/Versorgungssicherheit/Erzeugungskapazitaeten/Kraftwerksliste/start.html" rel="noopener">Kraftwerksliste, state of 5 November 2026</a>, 2026-11-05.<span class="st data">data</span></li>
<li id="r-cWbwr"><span class="k">[BWR overview]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Boiling_water_reactor" rel="noopener">Boiling water reactor</a>, 2026-12.<span class="st opened">opened</span></li>
<li id="r-Ehambach"><span class="k">[Börse Express 2026]</span> Börse Express, <a href="https://www.boerse-express.com/news/articles/stromspeicher-boom-236-mw-hambach-300-mw-foerderstedt-online-933334" rel="noopener">236 MW at Hambach, 300 MW at Förderstedt</a>, 2026-07.<span class="st opened">opened</span></li>
<li id="r-gCaixin"><span class="k">[Caixin 2026]</span> Caixin Global, <a href="https://www.caixinglobal.com/2026-01-20/chinas-coal-output-hits-record-as-growth-slows-under-clampdown-102405610.html" rel="noopener">China&#x27;s coal output hits record as growth slows under clampdown</a>, 2026-01-20.<span class="st snippet">snippet</span></li>
<li id="r-cChain"><span class="k">[Chain reaction]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Nuclear_chain_reaction" rel="noopener">Nuclear chain reaction (prompt neutron lifetime, after Duderstadt)</a>, 2026-12.<span class="st opened">opened</span></li>
<li id="r-cSeq"><span class="k">[Chernobyl sequence]</span> World Nuclear Association, <a href="https://world-nuclear.org/information-library/safety-and-security/safety-of-plants/appendices/chernobyl-accident-appendix-1-sequence-of-events" rel="noopener">Sequence of Events, Chernobyl Accident Appendix 1</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-Ebairunner"><span class="k">[China Daily 2019]</span> China Daily, <a href="https://www.chinadaily.com.cn/a/201901/12/WS5c39d03ba3106c65c34e40f5.html" rel="noopener">Report on the first 1,000 MW runner for Baihetan</a>, 2019-01.<span class="st opened">opened</span></li>
<li id="r-Ecypc"><span class="k">[China Yangtze Power 2026]</span> China Yangtze Power, <a href="https://www.investegate.co.uk/announcement/rns/china-yangtze-power-co-ltd--cypc/announcement-on-electricity-generation-in-2025/9333457" rel="noopener">Announcement on electricity generation in 2025</a>, 2026-01.<span class="st primary">primary</span></li>
<li id="r-dsgr"><span class="k">[CompositesWorld 2020]</span> CompositesWorld, <a href="https://compositesworld.com/news/siemens-gamesa-launches-14-mw-offshore-direct-drive-turbine-" rel="noopener">Siemens Gamesa launches 14-MW offshore direct drive turbine</a>, 2020-05.<span class="st opened">opened</span></li>
<li id="r-cHpc"><span class="k">[Construction Enquirer]</span> Construction Enquirer, <a href="https://www.constructionenquirer.com/2026/02/22/me-delay-pushes-hinkley-c-first-reactor-start-up-back-a-year/" rel="noopener">M&amp;E delay pushes Hinkley C first reactor start up back a year</a>, 2026-02-22.<span class="st opened">opened</span></li>
<li id="r-cRods"><span class="k">[Control rod data]</span> nuclear-power.com, <a href="https://www.nuclear-power.com/nuclear-power-plant/control-rods/" rel="noopener">Control Rods</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-dcor"><span class="k">[Correctiv]</span> Correctiv, <a href="https://correctiv.org/?p=170840" rel="noopener">Faktencheck: Trotz Zement im Fundament, Windkraft spart CO2</a>, 2023-11.<span class="st opened">opened</span></li>
<li id="r-gCreaA"><span class="k">[CREA and GEM, Aug 2026]</span> Centre for Research on Energy and Clean Air, Global Energy Monitor, <a href="https://energyandcleanair.org/wp/wp-content/uploads/2026/08/CREA_GEM_China_Coal-power_H1-2026.pdf" rel="noopener">Built for backup, contracted to run: review of coal power in China, first half of 2026</a>, 2026-08.<span class="st primary">primary</span></li>
<li id="r-gCreaB"><span class="k">[CREA and GEM, Feb 2026]</span> Centre for Research on Energy and Clean Air, Global Energy Monitor, <a href="https://globalenergymonitor.org/sites/default/files/migration/reports/CREA_GEM_China_Coal-power_H2-2025_3.pdf" rel="noopener">Built to peak: coal power expansion runs out of room in China (review of the second half of 2025)</a>, 2026-02.<span class="st primary">primary</span></li>
<li id="r-cOpg"><span class="k">[Darlington SMR]</span> Power Engineering, <a href="https://www.power-eng.com/nuclear/smrs/darlington-smr-opg-delay-budget/" rel="noopener">OPG says Darlington SMR won&#x27;t meet 2030 start date or cost target</a>, 2026.<span class="st snippet">snippet</span></li>
<li id="r-bWagon"><span class="k">[DB Cargo]</span> DB Cargo, <a href="https://gueterwagenkatalog.dbcargo.com/catalogue/by-wagon-category/f-open-bulk-freight-wagons/Falns-183-9120512" rel="noopener">Freight wagon catalogue: Falns 183, load table</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-cDecay"><span class="k">[Decay heat]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Decay_heat" rel="noopener">Decay heat (Way-Wigner approximation)</a>, 2026-12.<span class="st opened">opened</span></li>
<li id="r-cGroups"><span class="k">[Delayed neutrons]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Delayed_neutron" rel="noopener">Delayed neutron (table of the six groups for uranium-235, after Duderstadt and Hamilton 1976)</a>, 2026-12.<span class="st opened">opened</span></li>
<li id="r-Edena"><span class="k">[dena 2026]</span> Deutsche Energie-Agentur, <a href="https://www.dena.de/fileadmin/dena/Publikationen/PDFs/2026/Analyse_Grossbatteriespeicher_UA.pdf" rel="noopener">Analyse Großbatteriespeicher</a>, 2026.<span class="st primary">primary</span></li>
<li id="r-dwgy"><span class="k">[Deutsche WindGuard / FA Wind und Solar 2026]</span> Fachagentur Wind und Solar, <a href="https://www.fachagentur-wind-solar.de/fileadmin/Veroeffentlichungen/Wind/Analysen/FA_Wind_Solar_Status_des_Windenergieausbaus_an_Land_Jahr_2025.pdf" rel="noopener">Status des Windenergieausbaus an Land in Deutschland, Jahr 2025</a>, 2026-01.<span class="st primary">primary</span></li>
<li id="r-doff"><span class="k">[Deutsche WindGuard 2026]</span> Stiftung Offshore-Windenergie, <a href="https://offshore-stiftung.de/dokumente/publikationen/Status_of_Offshore_Wind_Energy_Development_First_Half_2026.pdf" rel="noopener">Status of Offshore Wind Energy Development, First Half 2026</a>, 2026-07.<span class="st primary">primary</span></li>
<li id="r-bDrweb"><span class="k">[Dr. Web 2026]</span> drweb.de, after Statistik der Kohlenwirtschaft, <a href="https://www.drweb.de/braunkohle/" rel="noopener">Braunkohle</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-cEpr2"><span class="k">[EDF 2026]</span> EDF, <a href="https://www.edf.fr/en/the-edf-group/dedicated-sections/journalists/all-press-releases/the-edf-board-of-directors-authorises-the-final-investment-decision-for-the-first-6-reactors-of-the-epr2-programme-and-the-launch-of-studies-for-8-additional-reactors" rel="noopener">The EDF Board of Directors authorises the final investment decision for the first 6 reactors of the EPR2 programme</a>, 2026-12.<span class="st snippet">snippet</span></li>
<li id="r-aEeg"><span class="k">[EEG in Zahlen 2019]</span> Bundesnetzagentur, <a href="https://data.bundesnetzagentur.de/Bundesnetzagentur/SharedDocs/Downloads/DE/Sachgebiete/Energie/Unternehmen_Institutionen/ErneuerbareEnergien/ZahlenDatenInformationen/eeginzahlen_2019.xlsx" rel="noopener">EEG in Zahlen 2019, table 5.2.1, installed capacity by voltage level</a>, 2021-04.<span class="st data">data</span></li>
<li id="r-aEia"><span class="k">[EIA]</span> US Energy Information Administration, <a href="https://www.eia.gov/energyexplained/electricity/how-electricity-is-generated.php" rel="noopener">Electricity explained: how electricity is generated</a>, 2023.<span class="st opened">opened</span></li>
<li id="r-Eeia45956"><span class="k">[EIA 2020]</span> U.S. Energy Information Administration, <a href="https://www.eia.gov/todayinenergy/detail.php?id=45956" rel="noopener">About a quarter of U.S. power plants can start up within an hour</a>, 2020-11.<span class="st primary">primary</span></li>
<li id="r-cVog"><span class="k">[EIA 2024]</span> US Energy Information Administration, <a href="https://www.eia.gov/todayinenergy/detail.php?id=61963" rel="noopener">Plant Vogtle Unit 4 begins commercial operation</a>, 2024-05-01.<span class="st snippet">snippet</span></li>
<li id="r-Eeiacf"><span class="k">[EIA 2026]</span> U.S. Energy Information Administration, <a href="https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=table_6_07_b" rel="noopener">Capacity factors, Electric Power Monthly table 6.07.B</a>, 2026.<span class="st primary">primary</span></li>
<li id="r-gEia"><span class="k">[EIA 2026]</span> US Energy Information Administration, <a href="https://www.eia.gov/todayinenergy/detail.php?id=67205" rel="noopener">Planned additions of generating capacity in 2026</a>, 2026-02-20.<span class="st opened">opened</span></li>
<li id="r-gEmber"><span class="k">[Ember 2026]</span> Ember, <a href="https://ember-energy.org/data/yearly-electricity-data/" rel="noopener">Yearly electricity data: generation and capacity by country and source, 2000 to 2025 (CC BY 4.0)</a>, 2026.<span class="st data">data</span></li>
<li id="r-bEnbw"><span class="k">[EnBW]</span> EnBW, <a href="https://www.enbw.com/unternehmen/themen/kohleausstieg/rheinhafen-dampfkraftwerk-karlsruhe/" rel="noopener">Rheinhafen-Dampfkraftwerk Karlsruhe</a>, 2026.<span class="st primary">primary</span></li>
<li id="r-dfou"><span class="k">[EnBW 2024]</span> EnBW, <a href="https://www.enbw.com/press/all-64-foundations-of-offshore-wind-farm-he-dreiht-are-installed.html" rel="noopener">All 64 foundations of offshore wind farm He Dreiht are installed</a>, 2024.<span class="st primary">primary</span></li>
<li id="r-denb"><span class="k">[EnBW 2026]</span> EnBW, <a href="https://www.enbw.com/company/topics/wind-power/our-offshore-wind-farms/he-dreiht/" rel="noopener">The He Dreiht North Sea wind farm at a glance</a>, 2026-09.<span class="st primary">primary</span></li>
<li id="r-Eenbw"><span class="k">[EnBW 2026]</span> EnBW, <a href="https://www.enbw.com/unternehmen/eco-journal/batteriespeicher.html" rel="noopener">Großbatteriespeicher</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-Egeo"><span class="k">[EnBW 2026: geothermal]</span> EnBW, <a href="https://www.enbw.com/unternehmen/themen/geothermie/geothermie-in-deutschland.html" rel="noopener">Geothermie in Deutschland</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-Enorway"><span class="k">[Energifakta Norge 2025]</span> Norwegian Ministry of Energy, <a href="https://energifaktanorge.no/en/norsk-energiforsyning/kraftproduksjon/" rel="noopener">Electricity production</a>, 2025.<span class="st primary">primary</span></li>
<li id="r-gEc"><span class="k">[Energy-Charts 2026]</span> Fraunhofer ISE, <a href="https://www.energy-charts.info/charts/power/chart.htm?l=en&amp;c=DE&amp;interval=year&amp;year=2026" rel="noopener">Energy-Charts: public net electricity generation in Germany in 2026, quarter-hour values (CC BY 4.0)</a>, 2026-12-31.<span class="st data">data</span></li>
<li id="r-dine"><span class="k">[Energy-Storage.news 2026]</span> Energy-Storage.news, <a href="https://www.energy-storage.news/germanys-tso-begin-inertia-procurement-with-long-term-contracts-for-grid-forming-bess/" rel="noopener">Germany&#x27;s TSOs begin inertia procurement with long-term contracts for grid-forming BESS</a>, 2026-01.<span class="st snippet">snippet</span></li>
<li id="r-cVessel"><span class="k">[ENS vessel]</span> European Nuclear Society, <a href="https://www.euronuclear.org/glossary/pressure-vessel/" rel="noopener">Glossary: Pressure vessel (1,300 MWe pressurised water reactor)</a>, 2026.<span class="st snippet">snippet</span></li>
<li id="r-bScr"><span class="k">[EPA 2016]</span> US EPA, <a href="https://www.epa.gov/sites/default/files/2017-12/documents/scrcostmanualchapter7thedition_2016revisions2017.pdf" rel="noopener">Air Pollution Control Cost Manual, chapter Selective Catalytic Reduction</a>, 2016.<span class="st primary">primary</span></li>
<li id="r-cRamp"><span class="k">[EPJ Nuclear 2022]</span> EPJ Nuclear Sciences and Technologies, <a href="https://www.epj-n.org/10.1051/epjn/2022005" rel="noopener">Article on load following of French reactors</a>, 2022.<span class="st snippet">snippet</span></li>
<li id="r-cWall"><span class="k">[EPR containment]</span> NCSU, SMiRT-22, <a href="https://repository.lib.ncsu.edu/server/api/core/bitstreams/768c2990-b022-4f4f-abfa-0f4072d3d154/content" rel="noopener">Paper on the EPR containment (wall 1.3 m, dome 1.0 m)</a>, 2013.<span class="st snippet">snippet</span></li>
<li id="r-cOlk"><span class="k">[Euronews 2023]</span> Euronews, <a href="https://www.euronews.com/green/2023/04/17/finlands-new-nuclear-reactor-what-does-it-mean-for-climate-goals-and-energy-security" rel="noopener">Finland&#x27;s new nuclear reactor: What does it mean for climate goals and energy security?</a>, 2023-04-17.<span class="st snippet">snippet</span></li>
<li id="r-cFla"><span class="k">[Europe 1, AFP]</span> Europe 1, <a href="https://www.europe1.fr/economie/construction-de-reacteurs-epr-la-cour-des-comptes-alerte-sur-le-risque-de-nouvelles-derives-240381" rel="noopener">Construction de réacteurs EPR: la Cour des comptes alerte sur le risque de nouvelles dérives</a>, 2025-01-14.<span class="st snippet">snippet</span></li>
<li id="r-cBge"><span class="k">[evangelisch.de, epd]</span> epd, <a href="https://www.evangelisch.de/inhalte/260393/27-10-2026/atommuell-kommission-schliesst-weitere-flaechen-fuer-endlagerung-aus" rel="noopener">Atommüll: Kommission schließt weitere Flächen für Endlagerung aus</a>, 2026-10-27.<span class="st opened">opened</span></li>
<li id="r-dwgh"><span class="k">[FA Wind und Solar 2026]</span> Fachagentur Wind und Solar, <a href="https://www.fachagentur-wind-solar.de/fileadmin/Veroeffentlichungen/Wind/Daten/FA_Wind_Solar_Status_of_Onshore_Wind_Energy_Development_in_Germany_first_half_2026.pdf" rel="noopener">Status of Onshore Wind Energy Development in Germany, first half of 2026</a>, 2026-07.<span class="st primary">primary</span></li>
<li id="r-Eise"><span class="k">[Fraunhofer ISE 2024]</span> Fraunhofer ISE, <a href="https://www.ise.fraunhofer.de/content/dam/ise/de/documents/publications/studies/DE2024_ISE_Studie_Stromgestehungskosten_Erneuerbare_Energien.pdf" rel="noopener">Stromgestehungskosten Erneuerbare Energien</a>, 2024-07.<span class="st primary">primary</span></li>
<li id="r-aIse"><span class="k">[Fraunhofer ISE 2026]</span> Fraunhofer ISE, <a href="https://www.ise.fraunhofer.de/content/dam/ise/de/documents/presseinformationen/2026/Stromerzeugung_2025_ausfuehrliche%20Daten.pdf" rel="noopener">Stromerzeugung in Deutschland im Jahr 2025, detailed slides (full-load hours, pages 51 and 52)</a>, 2026-01.<span class="st primary">primary</span></li>
<li id="r-bIse"><span class="k">[Fraunhofer ISE 2026]</span> Fraunhofer ISE, <a href="https://www.ise.fraunhofer.de/de/presse-und-medien/presseinformationen/2026/oeffentliche-stromerzeugung-2025-wind-und-solar-erstmals-als-doppelspitze.html" rel="noopener">Öffentliche Stromerzeugung 2025</a>, 2026-01.<span class="st primary">primary</span></li>
<li id="r-dhal"><span class="k">[Fraunhofer ISE 2026]</span> Fraunhofer ISE, <a href="https://www.ise.fraunhofer.de/content/dam/ise/de/documents/presseinformationen/2026/1826_ISE_d_PI_Halbjahresauswertung.pdf" rel="noopener">Press release on the first half of 2026</a>, 2026-07.<span class="st primary">primary</span></li>
<li id="r-dfak"><span class="k">[Fraunhofer ISE, Fakten 2026]</span> Fraunhofer ISE, <a href="https://www.ise.fraunhofer.de/content/dam/ise/de/documents/publications/studies/aktuelle-fakten-zur-photovoltaik-in-deutschland.pdf" rel="noopener">Aktuelle Fakten zur Photovoltaik in Deutschland</a>, 2026-12.<span class="st primary">primary</span></li>
<li id="r-gIse"><span class="k">[Fraunhofer ISE, Jan 2026]</span> Fraunhofer ISE, <a href="https://www.ise.fraunhofer.de/content/dam/ise/de/documents/presseinformationen/2026/0126_ISE_d_PI_Jahreszahlen%202025.pdf" rel="noopener">Public electricity generation 2025: wind and solar on top together for the first time</a>, 2026-01.<span class="st primary">primary</span></li>
<li id="r-dpvr"><span class="k">[Fraunhofer ISE, PV Report 2026]</span> Fraunhofer ISE, <a href="https://www.ise.fraunhofer.de/content/dam/ise/de/documents/publications/studies/Photovoltaics-Report.pdf" rel="noopener">Photovoltaics Report</a>, 2026.<span class="st primary">primary</span></li>
<li id="r-cDebris"><span class="k">[Fukushima debris]</span> PBS, AP, <a href="https://www.pbs.org/newshour/world/japans-fukushima-nuclear-plant-faces-new-delay-in-removing-melted-fuel-debris" rel="noopener">Japan&#x27;s Fukushima nuclear plant faces new delay in removing melted fuel debris</a>, 2025-07.<span class="st snippet">snippet</span></li>
<li id="r-gBoom"><span class="k">[GEM: Boom and Bust 2026]</span> Global Energy Monitor, <a href="https://globalenergymonitor.org/research/boom-and-bust-coal-2026" rel="noopener">Boom and Bust Coal 2026</a>, 2026-05.<span class="st primary">primary</span></li>
<li id="r-gGipt"><span class="k">[GEM: power tracker, Sep 2026]</span> Global Energy Monitor, <a href="https://globalenergymonitor.org/projects/global-integrated-power-tracker" rel="noopener">Global Integrated Power Tracker, summary tables by country and status</a>, 2026-09.<span class="st data">data</span></li>
<li id="r-gDig"><span class="k">[GEM: Still Digging 2026]</span> Global Energy Monitor, <a href="https://globalenergymonitor.org/sites/default/files/2026-08/GEM%20Still%20Digging%202026.pdf" rel="noopener">Still Digging 2026: tracking global coal mine proposals</a>, 2026-08.<span class="st primary">primary</span></li>
<li id="r-gIndia"><span class="k">[Government of India 2026]</span> Press Information Bureau, Ministry of New and Renewable Energy, <a href="https://pib.gov.in/PressReleasePage.aspx?PRID=2250039" rel="noopener">Record renewable capacity additions in the financial year 2025-26</a>, 2026-04.<span class="st snippet">snippet</span></li>
<li id="r-cGrs"><span class="k">[GRS 2026]</span> Gesellschaft für Anlagen- und Reaktorsicherheit, <a href="https://www.grs.de/sites/default/files/publications/GRS_Stilllegungsbroschuere_2026_Web_FINAL.pdf" rel="noopener">Stilllegung kerntechnischer Anlagen</a>, 2026.<span class="st primary">primary</span></li>
<li id="r-aKea"><span class="k">[Guinness 2024]</span> Guinness World Records, <a href="https://www.guinnessworldrecords.com/world-records/431420-most-efficient-combined-cycle-power-plant" rel="noopener">Most efficient combined cycle power plant (Keadby 2)</a>, 2024-05.<span class="st opened">opened</span></li>
<li id="r-cHtr"><span class="k">[HTR-PM]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/HTR-PM" rel="noopener">HTR-PM</a>, 2026-11.<span class="st opened">opened</span></li>
<li id="r-cInsag"><span class="k">[IAEA INSAG-7]</span> International Atomic Energy Agency, <a href="https://pub.iaea.org/MTCD/publications/PDF/Pub913e_web.pdf" rel="noopener">The Chernobyl Accident: Updating of INSAG-1 (INSAG-7)</a>, 1992.<span class="st primary">primary</span></li>
<li id="r-cPris"><span class="k">[IAEA PRIS 2026]</span> International Atomic Energy Agency, <a href="https://pris.iaea.org/pris/" rel="noopener">Power Reactor Information System, world statistics</a>, 2026-01.<span class="st snippet">snippet</span></li>
<li id="r-detp"><span class="k">[IEA ETP 2026]</span> IEA, <a href="https://www.iea.org/reports/energy-technology-perspectives-2026/energy-technology-manufacturing-and-trade" rel="noopener">Energy Technology Perspectives 2026: manufacturing and trade</a>, 2026.<span class="st snippet">snippet</span></li>
<li id="r-gIea"><span class="k">[IEA, mid-2026]</span> International Energy Agency, <a href="https://www.iea.org/reports/coal-mid-year-update-2026/production" rel="noopener">Coal Mid-Year Update 2026: production</a>, 2026-07.<span class="st snippet">snippet</span></li>
<li id="r-aPsrc"><span class="k">[IEEE PSRC 2024]</span> IEEE Power System Relaying and Control Committee, Working Group J20, <a href="https://pes-psrc.org/kb/report/119.pdf" rel="noopener">Practices for generator synchronizing systems</a>, 2024-04.<span class="st primary">primary</span></li>
<li id="r-Efish"><span class="k">[IGB 2022]</span> Leibniz Institute of Freshwater Ecology, <a href="https://igb-berlin.de/en/node/11019" rel="noopener">One in five fish dies from passing hydroelectric turbines</a>, 2022-01.<span class="st primary">primary</span></li>
<li id="r-Eiha"><span class="k">[IHA 2026]</span> International Hydropower Association, <a href="https://www.hydropower.org/publications/2026-world-hydropower-outlook" rel="noopener">2026 World Hydropower Outlook</a>, 2026-06.<span class="st primary">primary</span></li>
<li id="r-Eihapress"><span class="k">[IHA press 2026]</span> International Hydropower Association, <a href="https://www.hydropower.org/news/year-of-the-water-battery-global-pumped-storage-capacity-surpasses-200-gw" rel="noopener">Global pumped storage capacity surpasses 200 GW</a>, 2026-06.<span class="st opened">opened</span></li>
<li id="r-cPfbr"><span class="k">[India DAE 2026]</span> Department of Atomic Energy, India, <a href="https://dae.gov.in/prototype-fast-breeder-reactor-at-kalpakkam-tamil-nadu-attains-first-criticality" rel="noopener">Prototype Fast Breeder Reactor at Kalpakkam attains first criticality</a>, 2026-04.<span class="st snippet">snippet</span></li>
<li id="r-bGips"><span class="k">[ingenieur.de]</span> ingenieur.de, <a href="https://www.ingenieur.de/fachmedien/bauingenieur/baustoffe/gips-wird-knapp-wie-der-kohleausstieg-einen-unsichtbaren-baustoff-bedroht/" rel="noopener">Gips wird knapp: wie der Kohleausstieg einen unsichtbaren Baustoff bedroht (figures of the gypsum industry association, BGR and RWI)</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-Eipcc"><span class="k">[IPCC 2014]</span> IPCC, <a href="https://www.ipcc.ch/site/assets/uploads/2018/02/ipcc_wg3_ar5_annex-iii.pdf" rel="noopener">AR5 Working Group III, Annex III, table A.III.2</a>, 2014.<span class="st primary">primary</span></li>
<li id="r-Eirena"><span class="k">[IRENA 2026]</span> IRENA, <a href="https://www.irena.org/-/media/Files/IRENA/Agency/Publication/2026/Jul/IRENA_TEC_RPGC_in_2025_2026.pdf" rel="noopener">Renewable Power Generation Costs in 2025</a>, 2026-07.<span class="st primary">primary</span></li>
<li id="r-bIrs4"><span class="k">[Irsching 4]</span> wissenschaft.de, <a href="https://wissenschaft.de/artikel/weltrekord-mit-ansage" rel="noopener">Weltrekord mit Ansage</a>, 2011.<span class="st opened">opened</span></li>
<li id="r-aIta"><span class="k">[Itaipu]</span> International Water Power, <a href="https://waterpowermagazine.com/?p=7957" rel="noopener">Data of the Itaipu units</a>, undated.<span class="st opened">opened</span></li>
<li id="r-aNeu"><span class="k">[KuLaDig: Neurath F]</span> Landschaftsverband Rheinland, KuLaDig, <a href="https://www.kuladig.de/Objektansicht/Drucken/BKM-20304168" rel="noopener">Transformers and line bay of Block F, Neurath power station</a>, 2026.<span class="st snippet">snippet</span></li>
<li id="r-Eitaipu25"><span class="k">[La Nación 2026]</span> La Nación (Paraguay), <a href="https://www.lanacion.com.py/negocios/2026/01/04/itaipu-genero-en-2025-energia-suficiente-para-abastecer-al-mundo-por-un-dia/" rel="noopener">Itaipú generó en 2025 energía suficiente para abastecer al mundo por un día</a>, 2026-01.<span class="st opened">opened</span></li>
<li id="r-bBox"><span class="k">[LEAG Boxberg]</span> LEAG, <a href="https://www.leag.de/de/geschaeftsfelder/kraftwerke/kraftwerk-boxberg/" rel="noopener">Kraftwerk Boxberg</a>, 2026.<span class="st primary">primary</span></li>
<li id="r-dlie"><span class="k">[Liebherr 2026]</span> Liebherr, <a href="https://www.liebherr.com/en-gb/n/three-liebherr-800-tonne-cranes-at-a-wind-farm-224704-4715716" rel="noopener">Three Liebherr 800-tonne cranes at a wind farm</a>, 2026-02.<span class="st opened">opened</span></li>
<li id="r-Elovering"><span class="k">[Lovering and others 2022]</span> PLoS ONE, <a href="https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0270155" rel="noopener">Land-use intensity of electricity production and tomorrow’s energy landscape</a>, 2022-07.<span class="st primary">primary</span></li>
<li id="r-gMastr"><span class="k">[Marktstammdatenregister]</span> Bundesnetzagentur, <a href="https://www.marktstammdatenregister.de/MaStR/Einheit/Einheiten/OeffentlicheEinheitenuebersicht" rel="noopener">Marktstammdatenregister, public view of generating units, own query (dl-de/by-2-0)</a>, 2026-12-31.<span class="st data">data</span></li>
<li id="r-gMercom"><span class="k">[Mercom 2026]</span> Mercom India, after China&#x27;s National Energy Administration, <a href="https://mercomindia.com/chinas-installed-solar-capacity-rises-15-7-yoy-to-1344-gw-in-november" rel="noopener">China&#x27;s Installed Solar Capacity Rises 15.7% YoY to 1,344 GW in November</a>, 2026-12.<span class="st opened">opened</span></li>
<li id="r-dmim"><span class="k">[Mimikama]</span> Mimikama, <a href="https://www.mimikama.org/windrad-fundament-stahlbedarf/" rel="noopener">Falsche Zahlen: Für das Fundament einer Windenergieanlage werden 100 bis 200 Tonnen Stahl benötigt</a>, 2025.<span class="st snippet">snippet</span></li>
<li id="r-bBd"><span class="k">[MIT: Boundary Dam]</span> MIT CCS programme, filed with the California Air Resources Board, <a href="https://ww2.arb.ca.gov/system/files/webform/public_comments/4796/BD3%20Factsheet%20-%20MIT%2009%2030%2016.pdf" rel="noopener">Boundary Dam Fact Sheet</a>, 2016-09.<span class="st opened">opened</span></li>
<li id="r-aMel"><span class="k">[Mitsubishi Electric]</span> Mitsubishi Electric, <a href="https://mitsubishielectric.com/eig/energysystems/products/pg/generator/index_02.html" rel="noopener">Hydrogen-cooled turbine generators, data</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-aMon"><span class="k">[Monitoring report 2026]</span> Bundesnetzagentur and Bundeskartellamt, <a href="https://data.bundesnetzagentur.de/Bundesnetzagentur/SharedDocs/Mediathek/Monitoringberichte/monitoringberichtenergie2026.pdf" rel="noopener">Monitoringbericht 2026, electricity balance 2025</a>, 2026-11.<span class="st primary">primary</span></li>
<li id="r-cNapro"><span class="k">[NaPro 2025]</span> Bundesumweltministerium, <a href="https://www.bundesumweltministerium.de/fileadmin/Daten_BMU/Download_PDF/Nukleare_Sicherheit/napro_2025_bf.pdf" rel="noopener">Nationales Entsorgungsprogramm 2025</a>, 2025.<span class="st primary">primary</span></li>
<li id="r-aNav"><span class="k">[NAV § 7]</span> German Federal Ministry of Justice, <a href="https://www.gesetze-im-internet.de/nav/BJNR247710006.html" rel="noopener">Niederspannungsanschlussverordnung, section 7, type of connection</a>, 2026.<span class="st primary">primary</span></li>
<li id="r-gNbc"><span class="k">[NBC 2025]</span> NBC News, <a href="https://www.nbcnews.com/news/amp/rcna219940" rel="noopener">China starts construction on world&#x27;s largest hydropower dam in Tibet</a>, 2025-07.<span class="st snippet">snippet</span></li>
<li id="r-cLom"><span class="k">[NEI Lomonosov]</span> Nuclear Engineering International, <a href="https://www.neimagazine.com/news/newsakademik-lomonosov-begins-commercial-operation-7938482" rel="noopener">Akademik Lomonosov begins commercial operation</a>, 2020-05.<span class="st snippet">snippet</span></li>
<li id="r-aFla"><span class="k">[NEI on Flamanville 3]</span> Nuclear Engineering International, <a href="https://www.neimagazine.com/analysis/full-steam-ahead/" rel="noopener">Full steam ahead (turbine and generator data of Flamanville 3)</a>, 2010.<span class="st opened">opened</span></li>
<li id="r-bNetl"><span class="k">[NETL 2020]</span> NETL, <a href="https://www.osti.gov/servlets/purl/1573492" rel="noopener">Sensitivity to CO2 capture rate in coal-fired power plants</a>, 2020-12.<span class="st primary">primary</span></li>
<li id="r-bH2"><span class="k">[NETL 2022]</span> NETL, <a href="https://netl.doe.gov/sites/default/files/publication/A-Literature-Review-of-Hydrogen-and-Natural-Gas-Turbines-081222.pdf" rel="noopener">A literature review of hydrogen and natural gas turbines</a>, 2022-08.<span class="st primary">primary</span></li>
<li id="r-bNetlg"><span class="k">[NETL baseline]</span> NETL, <a href="https://www.netl.doe.gov/sites/default/files/netl-file/T-Fout-NETL-SEA-Update.pdf" rel="noopener">Update of the cost and performance baseline studies (T. Fout)</a>, 2018.<span class="st primary">primary</span></li>
<li id="r-dnor"><span class="k">[Nordex 2023]</span> Nordex, <a href="https://uvp-verbund.de/documents-ige-ng/igc_nw/c07acf07-955e-40c1-bed7-6c611ecbcd8b/04.1_Technische%20Beschreibung_N163_6.X.pdf" rel="noopener">Technische Beschreibung Nordex N163/6.X</a>, 2023-05.<span class="st primary">primary</span></li>
<li id="r-cNrcTmi"><span class="k">[NRC Three Mile Island]</span> US Nuclear Regulatory Commission, <a href="https://web.archive.org/web/20200601/https://www.nrc.gov/reading-rm/doc-collections/fact-sheets/3mile-isle.html" rel="noopener">Backgrounder on the Three Mile Island Accident</a>, archived 2020.<span class="st primary">primary</span></li>
<li id="r-diea"><span class="k">[NREL / IEA Wind 2020]</span> NREL, <a href="https://www.osti.gov/servlets/purl/1603478" rel="noopener">Definition of the IEA 15-Megawatt Offshore Reference Wind Turbine</a>, 2020-03.<span class="st primary">primary</span></li>
<li id="r-dnre"><span class="k">[NREL 2009]</span> NREL, <a href="https://www.osti.gov/servlets/purl/947422" rel="noopener">Definition of a 5-MW Reference Wind Turbine for Offshore System Development</a>, 2009-02.<span class="st primary">primary</span></li>
<li id="r-bNs"><span class="k">[NS Energy 2008]</span> NS Energy (Modern Power Systems), <a href="https://www.nsenergybusiness.com/?p=164011" rel="noopener">Neurath F and G set new benchmarks</a>, 2008-05.<span class="st opened">opened</span></li>
<li id="r-dall"><span class="k">[Offshore Magazine 2025]</span> Offshore Magazine, <a href="https://www.offshore-mag.com/renewable-energy/news/55295781/allseas-pioneering-spirit-vessel-sets-down-north-sea-borwin-converter-station" rel="noopener">Pioneering Spirit vessel sets down North Sea BorWin converter station</a>, 2025-05.<span class="st snippet">snippet</span></li>
<li id="r-cOnk"><span class="k">[Onkalo licence]</span> Al Jazeera, <a href="https://www.aljazeera.com/news/2026/10/23/finland-nearing-opening-of-worlds-first-permanent-nuclear-waste-repository" rel="noopener">Finland nearing opening of world&#x27;s first permanent nuclear waste repository</a>, 2026-10-23.<span class="st opened">opened</span></li>
<li id="r-bOsti"><span class="k">[OSTI: 1,500 °C class]</span> OSTI, <a href="https://www.osti.gov/biblio/7130419" rel="noopener">Study on the turbine vane and blade for a 1,500 °C class industrial gas turbine</a>, 1994.<span class="st opened">opened</span></li>
<li id="r-aOsw"><span class="k">[Oswald 2011]</span> Prof. B. R. Oswald, Leibniz University Hannover, <a href="https://uvp-verbund.de/documents-ige-ng/igc_ni/0431E457-A7FB-41CC-927C-3AE2506FED59/Auslegung%2FAuslegungsunterlagen%2FOrdner%201%2FAnlage%201%20Erl%C3%A4uterungsbericht%2F01.1%20Gutachten%20Oswald.pdf" rel="noopener">Expert opinion on a 380 kV underground cable: line resistances and losses, tables 4.1 and 4.3</a>, 2011-08.<span class="st opened">opened</span></li>
<li id="r-aOwn"><span class="k">[own calculation]</span> this article, <a href="" rel="noopener">Own calculations of the parts on the machine and on the socket; the steps are given in the text</a>, 2026-12.<span class="st own">own</span></li>
<li id="r-cOwn"><span class="k">[own calculation]</span> Own calculation, <a href="https://niklas-abraham.de/" rel="noopener">Calculated for this post from the values named in the text</a>, 2026-12-31.<span class="st own">own</span></li>
<li id="r-down"><span class="k">[own calculation]</span> this post, <a href="https://open-meteo.com/en/docs/historical-weather-api" rel="noopener">Own calculation from the formulas and data named in the text (bin/plants_article/40_solar_wind_data.py)</a>, 2026-12-31.<span class="st own">own</span></li>
<li id="r-dlin"><span class="k">[Patent US 9,519,056]</span> US patent 9,519,056, <a href="https://patents.google.com/patent/US9519056" rel="noopener">Evaluating wind flow fields using remote sensing devices, citing the Horns Rev measurements</a>, 2016.<span class="st snippet">snippet</span></li>
<li id="r-dtno"><span class="k">[Polman et al. 2016]</span> Science, <a href="https://publications.tno.nl/publication/34633785/C3aD09/w16016.pdf" rel="noopener">Photovoltaic materials: Present efficiencies and future challenges</a>, 2016.<span class="st opened">opened</span></li>
<li id="r-dwak"><span class="k">[Porté-Agel et al. 2013]</span> Energies, <a href="https://www.mdpi.com/1996-1073/6/10/5297" rel="noopener">Effects of Wind Direction on Turbine Wakes and Power Losses in a Large Wind Farm</a>, 2013-10.<span class="st opened">opened</span></li>
<li id="r-cPosiva"><span class="k">[Posiva]</span> Posiva, <a href="https://www.posiva.fi/en/index/finaldisposal.html" rel="noopener">Final disposal</a>, 2026.<span class="st primary">primary</span></li>
<li id="r-aRdk"><span class="k">[POWER 2019]</span> POWER Magazine, <a href="https://www.powermag.com/the-world-class-coal-power-efficiency-of-rheinhafen-dampfkraftwerk-block-8/" rel="noopener">The World-Class Coal Power Efficiency of Rheinhafen-Dampfkraftwerk Block 8</a>, 2019.<span class="st opened">opened</span></li>
<li id="r-dlon"><span class="k">[pv magazine 2026]</span> pv magazine, <a href="https://www.pv-magazine.com/2026/04/28/longi-announces-world-record-efficiency-of-28-13-for-silicon-solar-cell/" rel="noopener">Longi announces world record efficiency of 28.13% for silicon solar cell</a>, 2026-04-28.<span class="st opened">opened</span></li>
<li id="r-Epvmag"><span class="k">[pv magazine 21 Dec 2026]</span> pv magazine, <a href="https://www.pv-magazine.de/2026/12/21/2026-bereits-mehr-als-500-000-batteriespeicher-installiert/" rel="noopener">2026 bereits mehr als 500.000 Batteriespeicher installiert</a>, 2026-12.<span class="st opened">opened</span></li>
<li id="r-dsil"><span class="k">[PVEducation]</span> PVEducation, <a href="https://www.pveducation.org/pvcdrom/materials/general-properties-of-silicon" rel="noopener">General properties of silicon</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-cPwr"><span class="k">[PWR data]</span> nuclear-power.com, <a href="https://www.nuclear-power.com/pwr-pressurized-water-reactor/" rel="noopener">Pressurized Water Reactor</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-cWpwr"><span class="k">[PWR overview]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Pressurized_water_reactor" rel="noopener">Pressurized water reactor</a>, 2026-12.<span class="st opened">opened</span></li>
<li id="r-Efish2"><span class="k">[Radinger and others 2022]</span> Conservation Biology, <a href="https://doi.org/10.1111/cobi.13870" rel="noopener">Evident but context-dependent mortality of fish passing hydroelectric turbines</a>, 2022.<span class="st snippet">snippet</span></li>
<li id="r-aEco"><span class="k">[Regulation 548/2014]</span> European Commission, <a href="https://www.legislation.gov.uk/eur/2014/548/annex/I/division/2/adopted" rel="noopener">Ecodesign requirements for power transformers, table I.7 (minimum peak efficiency, stage of July 2021)</a>, 2014.<span class="st primary">primary</span></li>
<li id="r-bEpf"><span class="k">[Rekultivierung III]</span> Forschungsstelle Rekultivierung, <a href="https://epflicht.ulb.uni-bonn.de/download/pdf/373270" rel="noopener">Rekultivierung im Rheinischen Braunkohlenrevier, Exkursionsführer Teil III: Tagebautechnik und Kraftwerke</a>, n.d..<span class="st opened">opened</span></li>
<li id="r-gRfa"><span class="k">[RFA 2024]</span> Radio Free Asia, <a href="https://rfa.org/english/tibet/2024/12/27/tibet-china-approves-mega-dam-construction/" rel="noopener">China approves construction of mega-dam in Tibet</a>, 2024-12-27.<span class="st snippet">snippet</span></li>
<li id="r-dric"><span class="k">[Richter et al. 2013]</span> IEEE Journal of Photovoltaics, <a href="https://publica.fraunhofer.de/signposting/describedby/5be112ff-7397-4af7-8062-82c7123ebf85" rel="noopener">Reassessment of the Limiting Efficiency for Crystalline Silicon Solar Cells</a>, 2013.<span class="st snippet">snippet</span></li>
<li id="r-bGarz"><span class="k">[RWE Garzweiler]</span> RWE, <a href="https://www.rwe.com/unser-portfolio-leistungen/betriebsstandorte-finden/tagebau-garzweiler" rel="noopener">Tagebau Garzweiler</a>, 2026.<span class="st primary">primary</span></li>
<li id="r-bHam"><span class="k">[RWE Hambach]</span> RWE, <a href="https://www.rwe.com/der-konzern/laender-und-standorte/tagebau-hambach/" rel="noopener">Tagebau Hambach</a>, 2026.<span class="st primary">primary</span></li>
<li id="r-bNeu"><span class="k">[RWE Neurath]</span> RWE, <a href="https://www.rwe.com/der-konzern/laender-und-standorte/kraftwerk-neurath/" rel="noopener">Kraftwerk Neurath</a>, 2026.<span class="st primary">primary</span></li>
<li id="r-bNied"><span class="k">[RWE Niederaußem]</span> RWE, <a href="https://www.rwe.com/der-konzern/laender-und-standorte/kraftwerk-niederaussem/" rel="noopener">Kraftwerk Niederaußem</a>, 2026.<span class="st primary">primary</span></li>
<li id="r-Ewehrrwe"><span class="k">[RWE: Schluchseewerk]</span> RWE, <a href="https://www.rwe.com/unser-portfolio-leistungen/betriebsstandorte-finden/pumpspeicherkraftwerk-schluchseewerk" rel="noopener">Pumpspeicherkraftwerke der Schluchseewerk AG</a>, 2026-12.<span class="st primary">primary</span></li>
<li id="r-bRound"><span class="k">[S&amp;P Global 2021]</span> S&amp;P Global Market Intelligence, <a href="https://www.spglobal.com/market-intelligence/en/news-insights/articles/2021/6/hydrogen-technology-faces-efficiency-disadvantage-in-power-storage-race-65162028" rel="noopener">Hydrogen technology faces efficiency disadvantage in power storage race</a>, 2021-06.<span class="st snippet">snippet</span></li>
<li id="r-aGfm"><span class="k">[Sadeque and Fateh]</span> Kansas State University, via OSTI, <a href="https://www.osti.gov/servlets/purl/1905752" rel="noopener">On control schemes for grid-forming inverters</a>, 2022.<span class="st opened">opened</span></li>
<li id="r-Ewehr"><span class="k">[Schluchseewerk]</span> Schluchseewerk AG, <a href="https://www.schluchseewerk.de/info/qr09-tafel-kavernenkraftwerk-wehr/kavernenkraftwerk-wehr-en" rel="noopener">Wehr cavern power plant, information panel</a>, 2026-12.<span class="st primary">primary</span></li>
<li id="r-gScmp"><span class="k">[SCMP 2026]</span> South China Morning Post, <a href="https://scmp.com/economy/china-economy/article/3358452/global-hydropower-outlook-report-puts-china-head-pack" rel="noopener">Global hydropower outlook report puts China at head of pack</a>, 2026.<span class="st snippet">snippet</span></li>
<li id="r-aSie"><span class="k">[Siemens 2014]</span> Siemens Energy, <a href="https://home.engineering.iastate.edu/~jdm/wesep594/Full-converter%20WTG%20Technology.pdf" rel="noopener">Full-converter wind turbine technology (lecture slides, Iowa State University)</a>, 2014.<span class="st opened">opened</span></li>
<li id="r-bHl"><span class="k">[Siemens Energy 2021]</span> Siemens Energy, <a href="https://assets.siemens-energy.com/dam/6a81abd9-6c46-42c9-9034-b036013f322b/210923-HL-ClassFactSheet-05-pdf_Original%20file.pdf" rel="noopener">SGT-9000HL series fact sheet</a>, 2021-09.<span class="st primary">primary</span></li>
<li id="r-bH8"><span class="k">[Siemens SGT-8000H]</span> Siemens, <a href="https://assets.new.siemens.com/siemens/assets/api/uuid:13a463f34cfb80b549bf3f46da7a552e5e11c349/sgt-8000h-gas-turbine-series-en.pdf" rel="noopener">SGT-8000H gas turbine series, with the Lausward reference</a>, 2016.<span class="st primary">primary</span></li>
<li id="r-Esmard"><span class="k">[SMARD 28 May 2026]</span> Bundesnetzagentur, <a href="https://www.smard.de/" rel="noopener">Day-ahead price DE/LU, generation and consumption of pumped storage, 28 May 2026</a>, 2026-05.<span class="st data">data</span></li>
<li id="r-aSogl"><span class="k">[SOGL]</span> European Commission, <a href="https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=CELEX%3A32017R1485" rel="noopener">Regulation (EU) 2017/1485, guideline on electricity transmission system operation</a>, 2017-08.<span class="st opened">opened</span></li>
<li id="r-bKiel"><span class="k">[Stadtwerke Kiel]</span> Stadtwerke Kiel, <a href="https://www.stadtwerke-kiel.de/fileadmin/user_upload/Medien/Dokumente/Publikationen/stadtwerke-kiel-unternehmensbroschueren-kuestenkraftwerk-kiel.pdf" rel="noopener">Küstenkraftwerk Kiel (brochure)</a>, 2020.<span class="st primary">primary</span></li>
<li id="r-cSg"><span class="k">[Steam generator data]</span> nuclear-power.com, <a href="https://www.nuclear-power.com/nuclear-power-plant/steam-generator/" rel="noopener">Steam Generator</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-aSun"><span class="k">[Sungrow SG350HX]</span> Sungrow, <a href="https://info-support.sungrowpower.com/datasheet-materials/726ad188-2cca-4dde-8673-7e05c65dec80.pdf" rel="noopener">SG350HX-US, multi-MPPT string inverter for 1500 V DC systems, data sheet</a>, undated.<span class="st primary">primary</span></li>
<li id="r-Esuntech"><span class="k">[Suntech]</span> Suntech, <a href="https://www.suntech-power.com/download/STE-5ML-DC_EN.pdf" rel="noopener">STE-5ML-DC data sheet</a>, 2026.<span class="st primary">primary</span></li>
<li id="r-cAbbau"><span class="k">[t-online]</span> t-online, <a href="https://www.t-online.de/klima/verkehr-energie/id_100161504/akw-rueckbau-so-geht-es-mit-dem-abbau-der-kernkraftwerke-weiter.html" rel="noopener">AKW-Rückbau: So geht es mit dem Abbau der Kernkraftwerke weiter</a>, 2023.<span class="st snippet">snippet</span></li>
<li id="r-gTaiyang"><span class="k">[TaiyangNews 2026]</span> TaiyangNews, after China&#x27;s National Energy Administration, <a href="https://taiyangnews.info/markets/china-adds-142-gw-solar-pv-january-november-2026" rel="noopener">China Adds 142 GW Of Solar PV In January-November 2026</a>, 2026-12.<span class="st snippet">snippet</span></li>
<li id="r-dbor"><span class="k">[TenneT / Power Technology]</span> Power Technology, <a href="https://www.power-technology.com/news/tennet-offshore-grid-connection-system-borwin5/" rel="noopener">TenneT, offshore grid connection BorWin5</a>, 2020.<span class="st snippet">snippet</span></li>
<li id="r-Ebiogas"><span class="k">[top agrar 2026]</span> top agrar / Fachverband Biogas, <a href="https://www.topagrar.com/energie/news/biogasbranche-2025-neue-zahlen-zeigen-grosses-potenzial-politik-bremst-ausbau-a-20023918.html" rel="noopener">Biogasbranche 2025: neue Zahlen</a>, 2026-03.<span class="st opened">opened</span></li>
<li id="r-dtri"><span class="k">[Trina 2025]</span> Trina Solar, <a href="https://www-cdn.trinasolar.com/wwwstorage/sites/5/DT-M-0069-AUS-EN-G-Datasheet_VertexS_NEG9RC.27_425-450-2025_B-web.pdf" rel="noopener">Vertex S+ NEG9RC.27, 425 to 450 W, data sheet</a>, 2025.<span class="st primary">primary</span></li>
<li id="r-aTp2"><span class="k">[Turbomachinery on T-Point 2]</span> Turbomachinery Magazine, <a href="https://www.turbomachinerymag.com/view/mhps-t-point-2-enters-commercial-operation-with-60-hz-gas-turbine" rel="noopener">MHPS&#x27;s T-Point 2 enters commercial operation with 60 Hz gas turbine</a>, 2020.<span class="st opened">opened</span></li>
<li id="r-bUba"><span class="k">[UBA 2026]</span> Umweltbundesamt, <a href="https://www.umweltbundesamt.de/system/files/medien/11850/publikationen/2026-03/16_2026_CC.pdf" rel="noopener">Entwicklung der spezifischen Treibhausgas-Emissionen des deutschen Strommix 1990 bis 2025, Climate Change 16/2026</a>, 2026-03.<span class="st primary">primary</span></li>
<li id="r-Euba"><span class="k">[UBA 2026]</span> Umweltbundesamt, <a href="https://www.umweltbundesamt.de/themen/klima-energie/erneuerbare-energien/erneuerbare-energien-in-zahlen" rel="noopener">Erneuerbare Energien in Zahlen</a>, 2026.<span class="st primary">primary</span></li>
<li id="r-Eubawater"><span class="k">[UBA: Wasserkraft]</span> Umweltbundesamt, <a href="https://www.umweltbundesamt.de/themen/klima-energie/erneuerbare-energien/nutzung-der-wasserkraft" rel="noopener">Nutzung der Wasserkraft</a>, 2026.<span class="st primary">primary</span></li>
<li id="r-Ewaste"><span class="k">[UBA: waste]</span> Umweltbundesamt, <a href="https://www.umweltbundesamt.de/themen/abfall-ressourcen/entsorgung/thermische-behandlung" rel="noopener">Thermische Behandlung</a>, 2026.<span class="st primary">primary</span></li>
<li id="r-Eunece"><span class="k">[UNECE 2021 via OWID]</span> Our World in Data, <a href="https://ourworldindata.org/grapher/impacts-of-energy-sources" rel="noopener">Greenhouse gas emissions of energy sources (UNECE life cycle assessment)</a>, 2021.<span class="st data">data</span></li>
<li id="r-bIrs6"><span class="k">[Uniper Irsching 6]</span> Uniper, <a href="https://www.uniper.energy/de/deutschland/kraftwerke-deutschland/irsching/irsching-6" rel="noopener">Irsching 6</a>, 2023.<span class="st snippet">snippet</span></li>
<li id="r-dupm"><span class="k">[UPM 2022]</span> Universidad Politécnica de Madrid, <a href="https://blogs.upm.es/mastersolar/en/2022/06/02/how-are-silicon-solar-cells-manufactured/" rel="noopener">How are silicon solar cells manufactured?</a>, 2022-06.<span class="st opened">opened</span></li>
<li id="r-ddoe"><span class="k">[US DOE]</span> US Department of Energy, <a href="https://www.energy.gov/eere/wind/how-do-wind-turbines-work" rel="noopener">How do wind turbines work?</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-dcry"><span class="k">[US DOE, silicon]</span> US Department of Energy, <a href="https://www.energy.gov/eere/solar/crystalline-silicon-photovoltaics-research" rel="noopener">Crystalline Silicon Photovoltaics Research</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-Egold"><span class="k">[Vattenfall]</span> Vattenfall, <a href="https://powerplants.vattenfall.com/goldisthal" rel="noopener">Goldisthal power plant</a>, 2026-12.<span class="st primary">primary</span></li>
<li id="r-dfnn"><span class="k">[VDE FNN 2026]</span> VDE FNN, <a href="https://www.vde.com/en/fnn/topics/requirements-for-system-stability" rel="noopener">Requirements for system stability</a>, 2026.<span class="st snippet">snippet</span></li>
<li id="r-dves"><span class="k">[Vestas 2026]</span> Vestas, <a href="https://vestas.com/en/products/enventus-platform/V172-7-2-MW" rel="noopener">V172-7.2 MW, product page</a>, 2026.<span class="st primary">primary</span></li>
<li id="r-Evoith"><span class="k">[Voith]</span> Voith Hydro, <a href="https://voith.com/corp-en/products-services/hydropower-components/turbines.html" rel="noopener">Turbines: technical data by type</a>, 2026-12.<span class="st primary">primary</span></li>
<li id="r-Egoldvoith"><span class="k">[Voith: Goldisthal]</span> Voith Hydro, <a href="https://voith.com/corp-en/industry-solutions/hydropower/pumped-storage-plants/goldisthal-germany.html" rel="noopener">Goldisthal, Germany</a>, 2026-12.<span class="st primary">primary</span></li>
<li id="r-Eleuna"><span class="k">[Volksstimme 2026]</span> Volksstimme / dpa, <a href="https://www.volksstimme.de/panorama/grosster-batteriespeicher-deutschlands-startet-bei-leuna-4301060" rel="noopener">Größter Batteriespeicher Deutschlands startet bei Leuna</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-cWho"><span class="k">[WHO 2005]</span> World Health Organization, <a href="https://www.who.int/news/item/05-09-2005-chernobyl-the-true-scale-of-the-accident" rel="noopener">Chernobyl: the true scale of the accident</a>, 2005-09-05.<span class="st snippet">snippet</span></li>
<li id="r-dbet"><span class="k">[Wikipedia, Betz]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Betz%27s_law" rel="noopener">Betz&#x27;s law, with the derivation</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-dsho"><span class="k">[Wikipedia, Shockley–Queisser]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Shockley%E2%80%93Queisser_limit" rel="noopener">Shockley–Queisser limit</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-Ebaihetan"><span class="k">[Wikipedia: Baihetan]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Baihetan_Dam" rel="noopener">Baihetan Dam</a>, 2026-12.<span class="st opened">opened</span></li>
<li id="r-Ebieudron"><span class="k">[Wikipedia: Bieudron]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Bieudron_Hydroelectric_Power_Station" rel="noopener">Bieudron Hydroelectric Power Station</a>, 2026-12.<span class="st opened">opened</span></li>
<li id="r-bDatWiki"><span class="k">[Wikipedia: Datteln]</span> Wikipedia (de), <a href="https://de.wikipedia.org/wiki/Kraftwerk_Datteln" rel="noopener">Kraftwerk Datteln</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-Edinorwig"><span class="k">[Wikipedia: Dinorwig]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Dinorwig_Power_Station" rel="noopener">Dinorwig Power Station</a>, 2026-12.<span class="st opened">opened</span></li>
<li id="r-aLau"><span class="k">[Wikipedia: Frankfurt 1891]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/International_Electrotechnical_Exhibition" rel="noopener">International Electrotechnical Exhibition</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-Eitaipu"><span class="k">[Wikipedia: Itaipu]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Itaipu_Dam" rel="noopener">Itaipu Dam</a>, 2026-12.<span class="st opened">opened</span></li>
<li id="r-Erance"><span class="k">[Wikipedia: La Rance]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Rance_Tidal_Power_Station" rel="noopener">Rance Tidal Power Station</a>, 2026-12.<span class="st opened">opened</span></li>
<li id="r-gWiki"><span class="k">[Wikipedia: largest power stations]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/List_of_largest_power_stations" rel="noopener">List of largest power stations</a>, 2026-12.<span class="st opened">opened</span></li>
<li id="r-Emedog"><span class="k">[Wikipedia: Medog]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Medog_Hydropower_Station" rel="noopener">Medog Hydropower Station</a>, 2026-12.<span class="st opened">opened</span></li>
<li id="r-dnoo"><span class="k">[Wikipedia: Ouarzazate]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Ouarzazate_Solar_Power_Station" rel="noopener">Ouarzazate Solar Power Station (Noor III: 150 MW, tower 250 m, 7 hours of storage)</a>, 2026-12.<span class="st opened">opened</span></li>
<li id="r-Esihwa"><span class="k">[Wikipedia: Sihwa]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Sihwa_Lake_Tidal_Power_Station" rel="noopener">Sihwa Lake Tidal Power Station</a>, 2026-12.<span class="st opened">opened</span></li>
<li id="r-Etgd"><span class="k">[Wikipedia: Three Gorges]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Three_Gorges_Dam" rel="noopener">Three Gorges Dam</a>, 2026-12.<span class="st opened">opened</span></li>
<li id="r-bBlade"><span class="k">[Wikipedia: Turbine blade]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Turbine_blade" rel="noopener">Turbine blade</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-Evianden"><span class="k">[Wikipedia: Vianden]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Vianden_Pumped_Storage_Plant" rel="noopener">Vianden Pumped Storage Plant</a>, 2026-12.<span class="st opened">opened</span></li>
<li id="r-cChern"><span class="k">[WNA Chernobyl]</span> World Nuclear Association, <a href="https://world-nuclear.org/information-library/safety-and-security/safety-of-plants/chernobyl-accident" rel="noopener">Chernobyl Accident 1986</a>, 2026-11-20.<span class="st opened">opened</span></li>
<li id="r-cChina"><span class="k">[WNA China]</span> World Nuclear Association, <a href="https://world-nuclear.org/information-library/country-profiles/countries-a-f/china-nuclear-power" rel="noopener">Nuclear Power in China</a>, 2026-12-14.<span class="st opened">opened</span></li>
<li id="r-cFra"><span class="k">[WNA France]</span> World Nuclear Association, <a href="https://world-nuclear.org/information-library/country-profiles/countries-a-f/france" rel="noopener">Nuclear Power in France</a>, 2026-12-22.<span class="st opened">opened</span></li>
<li id="r-cFab"><span class="k">[WNA fuel 2026]</span> World Nuclear Association, <a href="https://world-nuclear.org/information-library/nuclear-fuel-cycle/conversion-enrichment-and-fabrication/fuel-fabrication" rel="noopener">Nuclear Fuel and its Fabrication</a>, 2026-12-23.<span class="st opened">opened</span></li>
<li id="r-cCycle"><span class="k">[WNA fuel cycle]</span> World Nuclear Association, <a href="https://world-nuclear.org/information-library/nuclear-fuel-cycle/introduction/nuclear-fuel-cycle-overview" rel="noopener">Nuclear Fuel Cycle Overview</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-cFuku"><span class="k">[WNA Fukushima]</span> World Nuclear Association, <a href="https://world-nuclear.org/information-library/safety-and-security/safety-of-plants/fukushima-daiichi-accident" rel="noopener">Fukushima Daiichi Accident</a>, 2026-12-23.<span class="st opened">opened</span></li>
<li id="r-cFus"><span class="k">[WNA fusion]</span> World Nuclear Association, <a href="https://world-nuclear.org/information-library/current-and-future-generation/nuclear-fusion-power" rel="noopener">Nuclear Fusion Power</a>, 2026-12-23.<span class="st opened">opened</span></li>
<li id="r-cGer"><span class="k">[WNA Germany]</span> World Nuclear Association, <a href="https://world-nuclear.org/information-library/country-profiles/countries-g-n/germany" rel="noopener">Nuclear Power in Germany</a>, 2026-12-23.<span class="st opened">opened</span></li>
<li id="r-cWnor"><span class="k">[WNA Outlook 2026]</span> World Nuclear Association, <a href="https://world-nuclear.org/images/articles/World-Nuclear-Outlook-Report_1e247e19.pdf" rel="noopener">World Nuclear Outlook Report 2026</a>, 2026.<span class="st primary">primary</span></li>
<li id="r-cPhys"><span class="k">[WNA physics 2026]</span> World Nuclear Association, <a href="https://world-nuclear.org/information-library/nuclear-fuel-cycle/introduction/physics-of-nuclear-energy" rel="noopener">Physics of Uranium and Nuclear Energy</a>, 2026-03-30.<span class="st opened">opened</span></li>
<li id="r-cDb"><span class="k">[WNA reactor database]</span> World Nuclear Association, <a href="https://world-nuclear.org/nuclear-reactor-database/details/OLKILUOTO-3" rel="noopener">Reactor Database: construction start and first grid connection of each unit</a>, 2026-12.<span class="st data">data</span></li>
<li id="r-cReact"><span class="k">[WNA reactors 2026]</span> World Nuclear Association, <a href="https://world-nuclear.org/information-library/nuclear-fuel-cycle/nuclear-power-reactors/nuclear-power-reactors" rel="noopener">Nuclear Power Reactors</a>, 2026-12-08.<span class="st opened">opened</span></li>
<li id="r-cSmr"><span class="k">[WNA SMR 2026]</span> World Nuclear Association, <a href="https://world-nuclear.org/information-library/nuclear-fuel-cycle/nuclear-power-reactors/small-nuclear-power-reactors" rel="noopener">Small Nuclear Power Reactors</a>, 2026-10-23.<span class="st opened">opened</span></li>
<li id="r-cTmi"><span class="k">[WNA Three Mile Island]</span> World Nuclear Association, <a href="https://world-nuclear.org/information-library/safety-and-security/safety-of-plants/three-mile-island-accident" rel="noopener">Three Mile Island Accident</a>, 2026-03-23.<span class="st opened">opened</span></li>
<li id="r-cAgr"><span class="k">[WNA UK 2026]</span> World Nuclear Association, <a href="https://world-nuclear.org/our-association/publications/world-nuclear-outlook-report/united-kingdom---world-nuclear-outlook-report" rel="noopener">World Nuclear Outlook Report: United Kingdom</a>, 2026.<span class="st snippet">snippet</span></li>
<li id="r-cToday"><span class="k">[WNA world 2026]</span> World Nuclear Association, <a href="https://world-nuclear.org/information-library/current-and-future-generation/nuclear-power-in-the-world-today" rel="noopener">Nuclear Power in the World Today</a>, 2026-12-22.<span class="st opened">opened</span></li>
<li id="r-gWna"><span class="k">[WNA, Dec 2026]</span> World Nuclear Association, <a href="https://world-nuclear.org/information-library/facts-and-figures/world-nuclear-power-reactors-and-uranium-requireme" rel="noopener">World Nuclear Power Reactors and Uranium Requirements</a>, 2026-12-22.<span class="st opened">opened</span></li>
<li id="r-cLast"><span class="k">[WNN 2023]</span> World Nuclear News, <a href="https://world-nuclear-news.org/articles/a-guide-the-end-of-germany%E2%80%99s-nuclear-power" rel="noopener">A guide: The end of Germany&#x27;s nuclear power</a>, 2023-04.<span class="st snippet">snippet</span></li>
<li id="r-gWri"><span class="k">[WRI 2021]</span> World Resources Institute, <a href="https://github.com/wri/global-power-plant-database" rel="noopener">Global Power Plant Database v1.3 (CC BY 4.0)</a>, 2021.<span class="st data">data</span></li>
<li id="r-gXinhua"><span class="k">[Xinhua, Aug 2026]</span> Xinhua (in Chinese), <a href="https://www.news.cn/fortune/20260811/e6942559227e44aabc77cf9fe175156f/c.html" rel="noopener">Coal industry plan for 2026 to 2030 published</a>, 2026-08-11.<span class="st opened">opened</span></li>
<li id="r-Ezarrouk"><span class="k">[Zarrouk and Moon 2014]</span> Geothermics 51, <a href="https://doi.org/10.1016/j.geothermics.2013.11.001" rel="noopener">Efficiency of geothermal power plants: A worldwide review</a>, 2014.<span class="st snippet">snippet</span></li>
<li id="r-cZdf"><span class="k">[ZDF 2025]</span> ZDFheute, <a href="https://www.zdfheute.de/politik/deutschland/atom-muell-endlager-suche-schneider-100.html" rel="noopener">Atomendlager: Bericht grenzt mögliche Gebiete deutlich ein</a>, 2025-11-03.<span class="st opened">opened</span></li>
<li id="r-bZdf"><span class="k">[ZDF 2026]</span> ZDFheute, <a href="https://www.zdfheute.de/wirtschaft/bundesnetzagentur-milliardenhilfe-kraftwerke-100.html" rel="noopener">Netzagentur bewilligt Zuschläge: Milliarden für neue Kraftwerke</a>, 2026-11-03.<span class="st opened">opened</span></li>
</ol>


</article>
<script defer src="{{ '/assets/js/da-guide.js' | relative_url }}?v={{ site.time | date: '%s' }}"></script>
<script type="module" src="{{ '/assets/js/lr/lr.js' | relative_url }}?v={{ site.time | date: '%s' }}"></script>
