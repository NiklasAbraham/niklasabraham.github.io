---
layout: default
title: "The electrical grid: how it works, how it fails and how it is started again"
description: "The electrical grid in one long read. The types of grid, how frequency, voltage and power flows hold together, why grids differ around the world, how the European and German grid is run and regulated, what happened in Spain in April 2025, which parts are exposed to cyberattacks, whether only Germany or all of Europe would go dark, and how a dead grid is started again. With simulators, maps and 3D scenes"
date: 2026-12-26
tags: [energy, electricity-grid, infrastructure, cybersecurity, regulation, 3D]
image: /assets/blog-thumbs/electrical-grid.webp
categories: [long-read]
read_time: 65 # the word count would include the inlined map SVGs
---
<article class="da en grd" markdown="1" data-stations="off" data-rail="parts" data-brand="The electrical grid" data-brand-sub="how it works, fails and restarts · a long read" data-contact="https://www.linkedin.com/in/niklas-abraham-05983b247">

<p class="da-eyebrow">Blog · Long read · simulators, maps and 3D scenes</p>
<h1 class="da-title">The electrical grid</h1>
<p class="da-lede">It is the largest machine people have built, it stores almost nothing, and it has to be in balance every second. How it is put together, why it looks different in Texas and Tokyo, who runs it in Europe, how it fell in Spain in a dozen seconds, what an attacker could and could not do, and how one starts it again from nothing.</p>
<p class="da-meta">Written by an AI, published by Niklas Abraham · 26 December 2026 · about 65 minutes · 27 figures, 7 of them to play with · 171 sources</p>

<div class="da-note ai-note" markdown="1">
**This article was written by an AI.** Niklas Abraham wanted to understand how the electrical grid works and asked Claude (an AI model from Anthropic) to research, write and code it. Statements carry a tag that leads to their source. The simulators are simplified models, and the text says so where it matters. There may be mistakes, so check what you rely on at the source. If you find one, [message Niklas on LinkedIn](https://www.linkedin.com/in/niklas-abraham-05983b247). The article is the companion to [How Germany's energy market works](/blog/2026/german-energy-market/), which covers prices, laws and the energy mix.
</div>

**The question.** If someone switched off the German grid tomorrow, by accident or on purpose, would only Germany go dark, or everyone? How long would it last? The answer needs most of what there is to know about grids, so this article builds it up in order: the parts, the physics, the differences around the world, the European system and its rules, the great failures, the attack and the restart.

**The short version.** A grid is one synchronised machine, and its borders are not political ones. A small failure in Germany would stay in Germany, or go unnoticed. A very large one would be felt on the whole continent within seconds, would probably split it along overloaded lines, and would take parts of the neighbouring countries with it, while Britain, Ireland and Scandinavia, connected only by direct current, would stay up. A cyberattack could be the trigger, though so far trees, ships and wrong settings have done far more damage. A restart takes about half a day to two days if nothing is broken, and it goes fastest where a neighbour still has power.

<nav class="da-toc tb-toc" markdown="0">
<span class="lbl">Contents</span>
<span class="grp">Part I · What a grid is made of</span>
<ol>
<li value="1"><a href="#machine">One machine, thousands of kilometres wide</a></li>
<li value="2"><a href="#types">The types of grid</a></li>
<li value="3"><a href="#hardware">The hardware</a></li>
<li value="4"><a href="#hvdc">Direct current, the bridge between grids</a></li>
</ol>
<span class="grp">Part II · How it works</span>
<ol>
<li value="5"><a href="#phases">Three phases and a rotating field</a></li>
<li value="6"><a href="#frequency">Frequency: the balance of the whole</a></li>
<li value="7"><a href="#voltage">Voltage: the balance of each place</a></li>
<li value="8"><a href="#flows">Power takes every path at once</a></li>
<li value="9"><a href="#inverters">Machines and inverters</a></li>
</ol>
<span class="grp">Part III · Grids around the world</span>
<ol>
<li value="10"><a href="#fifty-sixty">Fifty hertz, sixty hertz and one country with both</a></li>
<li value="11"><a href="#areas">The great machines</a></li>
<li value="12"><a href="#countries">Six designs, six sets of problems</a></li>
<li value="13"><a href="#last-mile">The last hundred metres</a></li>
</ol>
<span class="grp">Part IV · Europe and Germany</span>
<ol>
<li value="14"><a href="#europe">One machine from Lisbon to Istanbul</a></li>
<li value="15"><a href="#germany">The German grid in numbers</a></li>
<li value="16"><a href="#rules">Who writes the rules</a></li>
</ol>
<span class="grp">Part V · How grids fail</span>
<ol>
<li value="17"><a href="#fail">Five ways to lose a grid</a></li>
<li value="18"><a href="#spain">Spain and Portugal, 28 April 2025</a></li>
<li value="19"><a href="#split">4 November 2006: Europe in three parts</a></li>
<li value="20"><a href="#others">Six more, and what each one taught</a></li>
</ol>
<span class="grp">Part VI · The attack</span>
<ol>
<li value="21"><a href="#cyber-cases">What has actually happened</a></li>
<li value="22"><a href="#exposed">Which parts are exposed</a></li>
<li value="23"><a href="#spread">Only Germany, or all of Europe?</a></li>
<li value="24"><a href="#defence">What is being done about it</a></li>
</ol>
<span class="grp">Part VII · The restart</span>
<ol>
<li value="25"><a href="#blackstart">How to start a grid from nothing</a></li>
<li value="26"><a href="#steps">Why it takes hours</a></li>
<li value="27"><a href="#iberia-restart">Spain's way back</a></li>
<li value="28"><a href="#germany-restart">How Germany would do it</a></li>
<li value="29"><a href="#dark">What a long blackout means</a></li>
</ol>
<span class="grp">Part VIII · Where it is heading</span>
<ol>
<li value="30"><a href="#outlook">More fragile or more robust?</a></li>
<li value="31"><a href="#limits">What is uncertain here</a></li>
<li value="32"><a href="#sources">Sources</a></li>
</ol>
</nav>

<p class="da-part">Part I<strong>What a grid is made of</strong></p>

<h2 id="machine" data-rail="One machine"><span class="num">01</span>One machine, thousands of kilometres wide</h2>

A water pipe can be half full. A gas pipeline is a store that lasts for hours. An alternating-current grid stores next to nothing: the electricity that a kettle in Freiburg uses is made while the kettle runs, and if nobody makes it, every generator in the network is braked a little. The companion article follows [that second at the kettle](/blog/2026/power-plants/#kettle) step by step. Since all of these generators turn in step, a grid behaves less like a network of roads and more like a single machine with thousands of shafts, coupled by magnetic force through the wires.

That one fact explains most of this article. It is why frequency matters, why a fault in northern Germany once switched off the light in Portugal, why Spain's collapse took seconds and its repair took most of a day, and why the question "will only Germany go dark?" has a physical answer before it has a political one.

Where the power comes from, plant by plant, is the subject of [How power plants work](/blog/2026/power-plants/). This article begins where the wires leave the plant. Three words will come back often. **Power** (watts, or gigawatts for a country) is how much is flowing right now. **Voltage** is the electrical pressure that pushes it, and it is a local property: it can be too high in Seville and normal in Madrid. **Frequency** is how fast the voltage swings back and forth, 50 times a second in Europe, and it is a shared property: it is the same from Lisbon to Istanbul, apart from tiny swings.

{: .da-bridge}
Before the physics, the parts. Grids come in a few types, and they can be sorted in four ways.

<h2 id="types" data-rail="Types of grid"><span class="num">02</span>The types of grid</h2>

**By task and voltage.** The **transmission grid** moves large amounts of power over long distances at 220 kV and above. The **distribution grid** hands it out to customers, in Germany at 110 kV, around 20 kV and 0.4 kV. Many countries count a layer in between as **subtransmission**. The comparison with motorways and side streets is fair for the sizes; it fails for the traffic, because nobody steers a kilowatt-hour onto a route.

{% include gr-fig.html src="energy-article/media/grid_overview.webp" kind="3D" title="The chain of voltages, from plant to socket" wide=true caption="Schematic, not to scale. The four voltage levels of the German grid: extra-high (violet), high (blue), medium (green), low (orange). The article on the <a href='/blog/2026/german-energy-market/#grid'>German energy market</a> walks through each of these stations in detail, and <a href='/blog/2026/power-plants/#way'>How power plants work</a> follows one kettle's current along the whole way." %}

**By shape.** How the wires are connected decides who loses power when one of them fails.

{% include gr.html kind="types" title="Three ways to connect a town: <em>cut a cable</em>" caption="Tap any cable to cut it, and tap again to repair it. The radial network is the cheapest. The open ring is the usual shape of medium-voltage networks in towns: a switch stays open so that only one feeder is loaded, and someone, or a motor drive, closes it after a fault. The mesh is the shape of transmission grids." %}

- A **radial** network has one path to each customer. It is cheap and easy to protect, and it is what the last stretch to a house looks like nearly everywhere{% include gr-ref.html k="p-network" %}.
- An **open ring** has a second path that is normally switched off. After a fault the broken piece is isolated and the rest is fed from the other side, in minutes if the switches can be operated remotely and in an hour or so if a van has to drive out.
- A **mesh** has several paths in use at all times. Nobody notices the loss of one line. The price is more expensive protection, because a fault is now fed from several sides, and flows that no one can direct by hand.

**By current.** Nearly all grids use **alternating current** (AC), because a transformer can change its voltage cheaply and because a current that passes through zero a hundred times a second is easy to interrupt. **High-voltage direct current** (HVDC) is used where AC is weak: under the sea, over very long distances, and between grids that do not run in step.

**By size.** All machines that turn together form a **synchronous area**. The largest ones span continents. An **island grid** on a real island may have three diesel engines. A **microgrid** is a small network with its own generation that can run connected to the large one or separate from it{% include gr-ref.html k="p-microgrid" %}.

And then there are grids that most people never think of as grids. German railways run their own, with more than 7,900 km of line at **16.7 hertz**, a third of the usual frequency{% include gr-ref.html k="p-rail" %}. Early traction motors sparked badly at 50 Hz, so the railways chose a slower current, and once thousands of locomotives were built for it, it stayed. Rotating machines and electronic converters connect the two worlds.

{: .da-bridge}
The hardware that all of these share is a short list, and most of it stands in places people drive past.

<h2 id="hardware" data-rail="The hardware"><span class="num">03</span>The hardware</h2>

**Lines** carry the power. A higher voltage means less current for the same power, and the loss in the wire grows with the square of the current:

$$\frac{P_{\text{loss}}}{P} = \frac{R\,P}{U^2\cos^2\varphi}$$

Ten times the voltage means a hundredth of the relative loss. This is the whole reason for pylons. The [loss calculator in the companion article](/blog/2026/power-plants/#stepup) shows how far a gigawatt gets at 27 kV and at 380 kV.

{% include gr-fig.html src="energy-article/media/grid_line.webp" kind="3D" title="A 380 kV line" wide=true caption="Two circuits of three phases, each phase a bundle of conductors, with an earth wire on top against lightning. Schematic; spans shortened." %}

**Transformers** change the voltage; [how two coils do that](/blog/2026/power-plants/#stepup) is explained in the article on power plants. The large ones between 380 and 110 kV weigh hundreds of tonnes, are built to order, and are the part of the grid that is hardest to replace. If several are destroyed at once, the wait is counted in months or longer, not days. Of all the parts, they decide how bad a physical attack can get.

**Substations** are the junctions. Their **circuit breakers** can interrupt the enormous current of a short circuit within a few cycles, and their **busbars** let the operator decide which lines are connected to which.

{% include gr-fig.html src="energy-article/media/grid_sub380.webp" kind="3D" title="A substation: 380 kV in, 110 kV out" wide=true caption="Busbars, bays with breakers, and two transformers. There are at least two because any one may fail." %}

**Protection relays** are the reflexes. Each line, transformer and generator has a device that measures current and voltage and opens the breaker by itself when the values mean a fault. No human and no control room is involved: a short circuit has to be gone in roughly a tenth of a second, before machines fall out of step. Remember these reflexes. In almost every large blackout they did what they were built to do, each one protecting its own piece of equipment, and together they took down the system.

**Control centres** are the brain. They receive measurements from every substation every few seconds, run a model of the network that asks "what if this line failed now?", and send switching commands and set points. The software is called SCADA (the part that collects and commands) and EMS (the part that calculates).

<h2 id="hvdc" data-rail="Direct current"><span class="num">04</span>Direct current, the bridge between grids</h2>

{% include gr-fig.html src="grid-article/media/grid_hvdc.webp" kind="3D" title="A converter station: from three phases to two poles" wide=true caption="Alternating current arrives at the left, passes special transformers and enters a hall in which stacks of power transistors hang from the ceiling, away from the floor and from each other because of the voltage. Direct current leaves at the right. The roof and one wall are removed; nothing is to scale." %}

A direct-current link needs an expensive converter station at each end, and between them it is the better line. It needs two conductors instead of three. It has no alternating field to feed, so a cable can be as long as you like. A European review puts the distance at which it becomes cheaper at roughly 300 to 800 km for overhead lines and only 50 to 100 km for cables{% include gr-ref.html k="p-cost" %}. One of the largest, from Changji to Guquan in China, was built for 12 GW at 1,100 kV over 3,293 km{% include gr-ref.html k="p-xinjiang" %}, enough for about a sixth of Germany's peak demand on a single line. Losses are around 3 % per 1,000 km plus some 0.6 % in each converter station{% include gr-ref.html k="p-dc-loss" %}.

{% include gr-fig.html src="grid-article/media/cable_reach.webp" title="Why long AC cables do not work" caption="Computed here from the charging current of a 380 kV circuit, 1,000 MVA, fed from one end without compensation. A cable is a long capacitor: it has to be filled and emptied 100 times a second, and that current uses up its capacity. About 9 Mvar per kilometre for the cable and 0.6 for an overhead line are typical textbook values; reactors along the route stretch the limit." %}

There are two kinds. The older **line-commutated** converters use thyristors and need a strong AC grid at both ends to work at all. **Voltage-source** converters, used for most new links in Europe, use transistors, control voltage and power separately, and can even feed a grid that is dead{% include gr-ref.html k="p-hvdc" %}. That ability returns in [the chapter on the restart](#blackstart).

The most important property of an HVDC link for this article is a negative one: **it does not transmit frequency.** The power it carries is a number set in a computer. If the grid at one end collapses, the other end loses a supply or a customer, but it is not pulled along. Britain, Scandinavia and the Continent are connected only in this way.

{: .da-bridge}
These are the parts. How they manage to run in step, without anyone keeping time for them, is the subject of the second part.

<p class="da-part">Part II<strong>How it works</strong></p>

<h2 id="phases" data-rail="Three phases"><span class="num">05</span>Three phases and a rotating field</h2>

A generator is a magnet that turns inside a ring of coils. You can [turn one by hand](/blog/2026/power-plants/#induction) in the companion article. As a pole passes a coil, the voltage rises, falls, reverses and returns: one turn, one cycle. With one coil the power would pulse with every half turn, and the shaft would shake. So the ring holds three coils, a third of a turn apart, and each feeds its own wire. That is what the three conductors on a pylon are.

{% include gr.html kind="phases" title="Three waves, <em>one turning field</em>" caption="Pull the slider or let it run. The three voltages add up to zero at every moment, so a balanced system needs no return wire, and the total power is constant although each phase pulses. Three coils fed with these currents make a magnetic field that turns: put a piece of metal inside and it follows. That is an electric motor." %}

Three phases do three things at once. The power is smooth. The return currents cancel, so three wires do the work that would otherwise take six. And three coils fed from the grid produce a **rotating magnetic field**, which is all a simple motor needs. It also works in reverse: a generator connected to a live grid is held by that field as if by a spring. Push its shaft harder and it runs a few degrees ahead and delivers power. Brake it and it lags and draws power. In normal operation it cannot run at a speed of its own. How a plant is [brought into step and connected](/blog/2026/power-plants/#sync) can be tried out in the article on power plants.

If the push becomes too great, the spring snaps. The machine slips past the field, currents swing violently, and protection disconnects it. This is called **loss of synchronism**, and it can happen between two halves of a continent as well as between one machine and the grid. It happened to Spain at 12:33:19.

<h2 id="frequency" data-rail="Frequency"><span class="num">06</span>Frequency: the balance of the whole</h2>

If more power is taken out than put in, the difference comes from the only store there is, the turning mass of all the machines. They slow down, and the frequency falls. The rule is short:

$$\frac{df}{dt} = \frac{f_0}{2\,E_{\text{kin}}}\,(P_{\text{generated}} - P_{\text{used}}), \qquad E_{\text{kin}} = H\,S$$

$$H$$ is the **inertia constant**: the number of seconds a machine could deliver its rated power from its spinning mass alone. European planners use averages of 5.9 seconds for nuclear units, around 4 for coal and gas and 2.7 to 3.7 for hydropower{% include gr-ref.html k="p-h" %}. A one-gigawatt unit with five seconds holds 1.4 megawatt-hours, about the battery capacity of 25 electric cars. That is not much. It buys seconds, and seconds are what the control needs.

{% include en-concept.html id="a03_frequency" %}

What happens after a sudden loss is a relay race. First inertia slows the fall. Then **frequency containment reserve** (FCR) takes over: plants and batteries across the whole area that measure the frequency themselves and respond without being asked. The European rule sizes this reserve for the sudden loss of **3,000 MW**, about two of the largest nuclear units at once, and demands half of it within 15 seconds and all of it within 30{% include gr-ref.html k="e-sogl" %}. Automatic and manual restoration reserves then bring the frequency back to 50 Hz and set the first reserve free for the next event.

If that is not enough, customers are cut. In continental Europe automatic **load shedding** begins at 49.0 Hz with 5 % of the national load and reaches about 45 % by 48.0 Hz{% include gr-ref.html k="e-ncer" %}. Germany's plan has ten steps, from 49.0 to 48.1 Hz{% include gr-ref.html k="e-defence" %}. Below 47.5 Hz power plants may disconnect to save their turbines, and then the grid is lost. The device that does the shedding sits in a substation, measures the frequency itself and cuts whole districts. It is brutal, and it is the last thing between a disturbance and a blackout.

{% include gr.html kind="freq" title="Take away some power and <em>watch the frequency</em>" caption="A textbook model with a single frequency for the whole area: inertia, a reserve that is fully used at 0.2 Hz, load that falls by 1 % per hertz, six steps of load shedding between 49.0 and 48.0 Hz, and generators that cut their output above 50.2 Hz. As a check on the scale: with 10 GW missing the model stops near 49.0 Hz, as western Europe did in November 2006 with about 9 GW missing. Real systems have regions, voltages and protection that the model leaves out." %}

Try the presets. The design case barely moves. Ten gigawatts lost in all of Europe cost a slice of the customers. The same ten gigawatts lost in **Germany alone** cost far more, since the area is five times smaller. This is the first half of the answer to the question whether being connected to the neighbours is a risk or a protection.

<h2 id="voltage" data-rail="Voltage"><span class="num">07</span>Voltage: the balance of each place</h2>

Voltage is harder to picture, and it is what failed in Spain. Every wire surrounds itself with an electric field, like a capacitor, and with a magnetic field, like a coil. The two fields are filled and emptied a hundred times a second. The power that sloshes back and forth for this purpose is called **reactive power**, measured in var. It does no work at the customer, but it occupies the wires and, above all, it sets the voltage: a surplus pushes it up, a shortage lets it sink.

A line does both. With little load the electric field wins and the line produces reactive power. With a heavy load the magnetic field wins and the line consumes it. In between lies one level, the natural load, about 600 MW for a 380 kV circuit, at which the two cancel.

{% include gr.html kind="line" title="A long line, <em>empty and full</em>" caption="Computed from the equations of a lossless overhead line, 380 kV at the sending end, natural load 580 MW, no compensation. Set the load to zero and lengthen the line: the voltage at the far end climbs above the permitted range. This is the Ferranti effect, first noticed on a cable in London around 1890. Then add load until the voltage collapses." %}

Frequency can be repaired from anywhere. Voltage must be repaired on the spot, because reactive power does not travel well. The tools are generators, whose [excitation](/blog/2026/power-plants/#generator) can be turned up or down; coils and capacitors that are switched in; and power electronics. If a region has too few of them, it does not help that there are plenty elsewhere.

<h2 id="flows" data-rail="Power flows"><span class="num">08</span>Power takes every path at once</h2>

Between two points of a mesh, power divides over all paths in inverse proportion to their impedance. Nobody chooses a route. A sale from a wind farm in Schleswig-Holstein to a factory in Bavaria flows partly through Poland and Czechia, and partly through the Netherlands and France. The neighbours call these loop flows and have built special transformers at their borders to push them back.

{% include gr.html kind="flow" title="Load a mesh, <em>then break it</em>" caption="An invented network of eight regions, solved with the linear load flow that operators use for quick checks. Blue regions produce, yellow ones consume, numbers in GW. Raise the wind until the network is no longer (n−1) secure, cut a line, and then let protection remove whatever is overloaded." %}

The defence against surprises is the **(n−1) rule**: at every moment the grid must be able to lose any single element without another one being overloaded{% include gr-ref.html k="e-sogl" %}. This is why a line that looks half empty is, for the operator, full. The other half is reserved for the neighbour's failure. When the rule is broken, for a few minutes or because of a wrong assumption, one fault can start a **cascade**: a line trips, its power moves to the others, the next one trips. In the figure it takes two or three clicks. In 2006 it took a quarter of a minute from the first line to a Europe in three parts{% include gr-ref.html k="b-uct" %}.

<h2 id="inverters" data-rail="Machines and inverters"><span class="num">09</span>Machines and inverters</h2>

{% include gr-fig.html src="grid-article/media/grid_machine.webp" kind="3D" title="Two ways to make the same three phases" wide=true caption="Left, a synchronous machine cut open: a rotating electromagnet inside three sets of coils, and the mass on its shaft. Right, a battery and an inverter, which cuts direct current into pieces and assembles them into the same three waves. Schematic." %}

Everything so far was built around heavy rotating machines. Solar panels, batteries and most modern wind turbines are connected through **inverters**, which assemble the waves electronically. [How switches build a wave](/blog/2026/power-plants/#inverter) is shown step by step in the companion article. They differ in three ways that matter.

- **No mass.** An inverter has no inertia unless it is programmed to imitate it and has energy at hand to do so.
- **Little fault current.** A synchronous machine pushes five to six times its rated current into a short circuit, and the relays use that surge to recognise the fault. A typical inverter manages about 1.5 times before it must protect its transistors{% include gr-ref.html k="p-fault" %}.
- **Following or forming.** Nearly all inverters installed today are **grid-following**: they measure the voltage wave that is already there and feed current in step with it. With no wave there is nothing to follow, and they switch off. **Grid-forming** inverters make the wave themselves. They can hold up a grid and even start one.

A grid with many inverters is not doomed to be weak. A battery reacts in milliseconds, faster than any turbine valve. But stability used to come free with every power plant, and now it has to be specified, ordered and paid for. What happens when the rules lag behind the hardware is one way to read the Spanish case.

{% include gr-fig.html src="grid-article/media/clock.webp" title="Who acts when" wide=true caption="The layers of defence on a logarithmic clock, from the first milliseconds after a fault to the decades of planning. Times are typical ranges for continental Europe. Everything left of the dashed line happens without a human." %}

{: .da-bridge}
The physics is the same everywhere. What people built with it differs a great deal from one country to the next.

<p class="da-part">Part III<strong>Grids around the world</strong></p>

<h2 id="fifty-sixty" data-rail="50 or 60 hertz"><span class="num">10</span>Fifty hertz, sixty hertz and one country with both</h2>

{% include gr-map.html file="grid-article/map_world.svg" title="Two frequencies divide the world" wide=true caption="Household supply by country. Where a country uses both or has regional exceptions, the map shows the more common one. The voltage ranges are rough: Brazil has 127 and 220 V side by side, South Korea has 60 Hz with 220 V." %}

There is no deep reason for either number. In the 1880s and 1890s every manufacturer had its own, and those that sold the most machines set the standard. Fifty hertz spread through Europe with the products of the German company AEG{% include gr-ref.html k="p-lv" %}, sixty through North America with those of Westinghouse{% include gr-ref.html k="p-history" %}. The often repeated story that AEG chose 50 because it is a "round" number is hearsay{% include gr-ref.html k="p-lv" %}. At 40 Hz lamps flicker visibly, and at much higher frequencies the losses in lines and iron grow, so both choices sit in the sensible range.

Once chosen, a frequency can hardly be changed, because every motor, clock and transformer in the country depends on it. **Japan** shows what that means. Tokyo bought its first machines from Germany and Osaka from the United States, so the east runs at 50 Hz and the west at 60{% include gr-ref.html k="p-japan-hz" %}. The two halves can only help each other through converters. When the tsunami of 2011 knocked out power plants in the east, the west had power to spare and only 1.2 GW of converters to send it through. Today there are 2.1 GW, and 3 GW are planned, now for 2031{% include gr-ref.html k="p-fc" %}, in a country whose summer peak is around 159 GW{% include gr-ref.html k="p-japan" %}. **Saudi Arabia** (60 Hz) and its Gulf neighbours (50 Hz) are joined in the same way{% include gr-ref.html k="x-gccia" %}, and at the **Itaipu** dam between Brazil and Paraguay ten generators turn at one speed and ten at the other{% include gr-ref.html k="p-itaipu" %}.

<h2 id="areas" data-rail="The great machines"><span class="num">11</span>The great machines</h2>

What matters more than the frequency is how many people share one. The table lists the largest synchronous areas and a few small ones for comparison.

| Area | Frequency | Peak demand | Remarks |
|---|---|---|---|
| China | 50 Hz | above 1,550 GW for the whole country, August 2026{% include gr-ref.html k="x-china" %} | several areas: six regional grids by official plan{% include gr-ref.html k="p-china" %}, with many direct-current lines between them |
| Eastern Interconnection, North America | 60 Hz | about 556 GW (sum of regional peaks){% include gr-ref.html k="p-eastern" %} | from Florida to the prairies of Canada |
| Continental Europe | 50 Hz | roughly 500 GW (estimate){% include gr-ref.html k="e-peak" %} | about 30 countries, over 400 million customers{% include gr-ref.html k="e-baltic" %} |
| India | 50 Hz | 271 GW, 2026{% include gr-ref.html k="p-india-review" %} | one national machine since 31 December 2013{% include gr-ref.html k="p-india-sync" %} |
| Western Interconnection, North America | 60 Hz | 168 GW, July 2024{% include gr-ref.html k="p-west-pop" %} | from British Columbia to Mexico |
| Russia | 50 Hz | 166 GW, December 2025{% include gr-ref.html k="p-russia" %} | without the other countries on the same grid |
| Brazil | 60 Hz | 112 GW, 14 December 2026{% include gr-ref.html k="x-brazil" %} | long lines from Amazon dams |
| Texas (ERCOT) | 60 Hz | 91 GW, July 2026{% include gr-ref.html k="p-texas" %} | an island by political choice |
| Nordic countries | 50 Hz | 66 GW, January 2019{% include gr-ref.html k="x-nordic" %} | without western Denmark |
| Great Britain | 50 Hz | 47 GW, January 2026{% include gr-ref.html k="p-gb" %} | a true island |
| Eastern Australia | 50 Hz | 34 GW, January 2026{% include gr-ref.html k="p-nem" %} | thousands of kilometres of coast on a string |
| Ireland | 50 Hz | 7.5 GW, January 2025{% include gr-ref.html k="p-irl" %} | small, with a great deal of wind |

Size buys two things. A large area barely notices the loss of one power plant, and its members can share reserves. It costs one thing: a disturbance can travel further. Every region has made its own trade.

<h2 id="countries" data-rail="Six designs"><span class="num">12</span>Six designs, six sets of problems</h2>

**The United States** has no national grid. It has three main interconnections that run independently of each other, joined by small direct-current links. Inside the eastern and western ones, regional organisations run the network and the market in much of the country, while in the south-east and much of the west the utilities do so themselves. The federal regulator FERC oversees interstate transmission and wholesale markets{% include gr-ref.html k="p-ferc" %}, a body called NERC writes binding reliability rules{% include gr-ref.html k="p-nerc" %}, and each state regulates its own utilities{% include gr-ref.html k="p-doe-grid" %}. A line that crosses three states needs permission from all of them. That is one reason why long lines are rare.

**Texas** keeps its grid inside the state, which keeps most federal regulation out{% include gr-ref.html k="p-ercot-market" %}. The price of that independence came due in February 2021, when gas wells, pipelines and power plants froze at once and hardly any help could be imported. More in [the chapter on other blackouts](#others).

**China** puts its power plants where the coal, sun and water are, in the west and north, and its factories on the coast. To connect them it has built lines at 800 kV and above that exist almost nowhere else. The grid is state-owned, by two companies{% include gr-ref.html k="p-cn-reg" %}, and is planned from the top down. Reported losses are the lowest of the large countries, about 3 %{% include gr-ref.html k="p-wdi" %}.

**India** joined its five regional grids into one machine step by step, the last one at the end of 2013. In July 2012, with the integration nearly complete, the largest blackouts in history by number of people hit it on two days in a row. Demand is growing fast. Supply averaged 22.6 hours a day in rural areas in the last fiscal year{% include gr-ref.html k="p-india-review" %}, and about 14.5 % of the electricity is lost between plant and meter{% include gr-ref.html k="p-wdi" %}, part of it to theft and unmetered use.

**South Africa** showed what happens when the problem is power plants, not wires. For years the utility Eskom had too few that worked, and to save the grid it switched off districts in rotation, by published timetable. This is **load shedding** as a way of life. In December 2026 it reported 587 days in a row without it{% include gr-ref.html k="p-eskom" %}.

**Australia** strings its cities along a coast. The eastern grid is long and thin, with few links between states. If one link opens, a state is on its own within a second. South Australia went dark that way in 2016. It now has some of the world's largest batteries and synchronous condensers, and operates with very high shares of wind and sun.

<h2 id="last-mile" data-rail="The last mile"><span class="num">13</span>The last hundred metres</h2>

The differences continue up to the socket. A **European** street is fed from one transformer of a few hundred kilowatts, with a three-phase 230/400-volt cable to which dozens or hundreds of homes are connected{% include gr-ref.html k="p-lv" %}. Why the same cable gives [both 230 and 400 volts](/blog/2026/power-plants/#socket) is explained in the article on power plants. In **North America** 7,200 or so volts run along the street on poles, and a grey can on every few poles serves six to ten customers{% include gr-ref.html k="p-customer" %} with a single phase, split into 120 volts for lamps and 240 for the dryer{% include gr-ref.html k="p-split" %}. The low voltage cannot carry power far, so the transformer has to come close.

Neither is wrong. The European way needs fewer transformers and gives every house three phases, enough for a strong car charger. The American way is cheap for scattered houses. What makes the visible difference is burial. About 84 % of all German circuits are cables, counting every voltage level{% include gr-ref.html k="p-german-cables" %}; in the United States some 18 % of distribution lines were underground in 2009, the last broad count{% include gr-ref.html k="p-eia-ug" %}. Trees, ice and hurricanes do the rest.

{% include gr-fig.html src="grid-article/media/saidi.webp" title="Minutes without power per year" wide=true caption="Average per customer. The definitions differ: Germany leaves out planned cuts and force majeure, France exceptional events, Britain cuts under three minutes. The US value is shown without and with major storms, the Australian one contains them. Good for the order of magnitude, not for ranking neighbours. Sources: Bundesnetzagentur and expert commission, OCCTO, Ofgem, Enedis, EIA, AER." %}

A German customer was without power for about 10.5 minutes in 2025{% include gr-ref.html k="e-expert" %}, an American for a little over two hours, and more than four with storms{% include gr-ref.html k="p-eia" %}. Nearly all of these minutes come from the distribution grid: an excavator, a storm, a failed joint. The great blackouts of the coming chapters hardly show in the statistics of a normal year. They are a different kind of event, with a different cause.

{: .da-bridge}
Among all these machines the European one is unusual. It is one physical object with dozens of owners, and no one in charge of all of it.

<p class="da-part">Part IV<strong>Europe and Germany</strong></p>

<h2 id="europe" data-rail="The European machine"><span class="num">14</span>One machine from Lisbon to Istanbul</h2>

{% include gr-map.html file="grid-article/map_europe_sync.svg" title="The synchronous areas of Europe" wide=true caption="All countries in one colour turn in step. Brown lines are direct-current links, which carry power across a boundary without carrying the frequency; end points approximate, only links between areas are drawn. Morocco, Algeria and Tunisia are connected through the Strait of Gibraltar. Occupied Crimea is left uncoloured; it has been wired to the Russian grid since 2015 and 2016." %}

Continental Europe is one synchronous area with about 30 countries{% include gr-ref.html k="e-soc" %}. A steelworks that starts an arc furnace in Duisburg slows generators in Portugal and Greece by an immeasurably small amount. Great Britain, Ireland and the Nordic countries are areas of their own. Denmark is split: the west runs with Germany, the east with Sweden.

The area has grown for seventy years, and its last two enlargements were political events. On **16 March 2022**, three weeks after the Russian invasion, Ukraine and Moldova were synchronised in an emergency procedure that had been planned for the following year{% include gr-ref.html k="e-ua" %}. On **9 February 2025** at 14:05 local time Estonia, Latvia and Lithuania followed, a day after leaving the grid controlled from Moscow, having run as an island in between{% include gr-ref.html k="e-baltic" %}.

**Who steers it?** Nobody, in the sense of one control room. Each transmission system operator (TSO) is responsible for balance and safety in its own area. The association **ENTSO-E**, 40 operators from 36 countries{% include gr-ref.html k="e-members" %}, writes common rules and plans. Two operators watch over the frequency of the whole: **Amprion** near Cologne for the north{% include gr-ref.html k="e-north" %} and **Swissgrid** for the south{% include gr-ref.html k="e-south" %}. **Regional coordination centres** calculate from a year to an hour ahead where the network will be tight, but their results are recommendations. The last word, and the switch, belong to the national control room{% include gr-ref.html k="e-regions" %}.

This works because of a simple bargain. Every operator promises to cover its own imbalance, to keep the network (n−1) secure, to hold its share of the common reserve, and to help its neighbours unless that would endanger itself. The promises are now European law.

<h2 id="germany" data-rail="The German grid"><span class="num">15</span>The German grid in numbers</h2>

{% include gr-map.html file="energy-article/map_grid.svg" title="Four operators and the corridors under construction" wide=true caption="From the first article: control areas shown by state, although the real borders cut through several states; end points of the direct-current lines approximate. SuedOstLink is due in 2027, SuedLink at the end of 2028." %}

Germany lies in the middle and has nine neighbours. Its network has just under two million kilometres of circuits{% include gr-ref.html k="e-monitor" %}, enough to go around the Earth almost fifty times. Two thirds of it is the low-voltage network in the streets.

| Level | Voltage | Circuit length, 2025 | Run by |
|---|---|---|---|
| Extra-high | 380 and 220 kV | 38,600 km | 4 transmission operators |
| High | 110 kV | 96,000 km | regional distribution operators |
| Medium | 10 to 30 kV | 536,800 km | regional and municipal operators |
| Low | 0.4 kV | 1,304,900 km | regional and municipal operators |

Below the four transmission operators there are **842 distribution system operators**{% include gr-ref.html k="e-monitor" %}, a number that surprises engineers from other countries. Some serve millions of people, some a single small town. Around 600,000 small transformer stations{% include gr-ref.html k="e-stations" %} stand between them and the houses.

| Transmission operator | Area | Circuits | Owners in 2026 |
|---|---|---|---|
| TenneT Germany | North Sea to Bavaria | 14,702 km, with offshore{% include gr-ref.html k="e-ten-length" %} | TenneT 28.9 %, German state 25.1 %, pension and wealth funds up to 46 %{% include gr-ref.html k="e-ten-sale" %} |
| 50Hertz | the east and Hamburg | 10,708 km{% include gr-ref.html k="e-hz-length" %} | Elia (Belgium) 80 %, German state 20 %{% include gr-ref.html k="e-hz-owners" %} |
| Amprion | the west and south-west | 10,148 km{% include gr-ref.html k="e-am-length" %} | insurers and pension funds 74.9 %, RWE and Apollo 25.1 %{% include gr-ref.html k="e-am-owners" %} |
| TransnetBW | Baden-Württemberg | 3,111 km{% include gr-ref.html k="e-bw-length" %} | EnBW 50.1 %, German state and a savings-bank group 24.95 % each{% include gr-ref.html k="e-bw-sw" %}{% include gr-ref.html k="e-bw-sale" %} |

The federal government bought its way in through the state bank KfW, last with TenneT in July 2026 for about €3.3 billion{% include gr-ref.html k="e-ten-sale" %}. It bought its first share, in 50Hertz, in 2018, after China's State Grid had shown interest. With TenneT the motive was money: the Dutch state no longer wanted to pay for the expansion of the German grid.

**The problem of the map.** Wind power is made in the north and east, and much of the industry sits in the south and west. The lines between were built for a country in which power plants stood near the factories. On windy days the market sells more than the network can carry, and the operators have to correct it: plants before the bottleneck are turned down, plants behind it are turned up. This is **redispatch**, and since October 2021 it includes wind and solar plants under the same rules{% include gr-ref.html k="e-monitor" %}.

{% include en-concept.html id="a04_redispatch" %}

**The repair.** The plan confirmed by the regulator on 10 December 2026 adds about 2,850 km of new lines and 2,250 km of reinforcements to what was already decided{% include gr-ref.html k="e-nep" %}. The operators' estimate for everything until 2045, made before that decision, is €365 to 392 billion{% include gr-ref.html k="e-cost" %}. The backbone is direct current. **Ultranet**, 340 km on existing towers, carried its first current in December 2026{% include gr-ref.html k="e-ultra" %}. **SuedOstLink** and **A-Nord** are due in 2027{% include gr-ref.html k="e-east" %}{% include gr-ref.html k="e-anord-date" %}, and **SuedLink**, 700 km under the ground with 4 GW, at the end of 2028{% include gr-ref.html k="e-sued-size" %}{% include gr-ref.html k="e-sued" %}.

**The queue.** A new kind of customer is waiting at the door. By autumn 2025 the four operators had 545 applications from large batteries with 211 GW together{% include gr-ref.html k="e-batt" %}, almost three times Germany's peak demand of 74.8 GW{% include gr-ref.html k="e-monitor" %}. Most will never be built. Since April 2026 the operators no longer serve whoever comes first but whoever is furthest along.

**The missing mass.** The [last nuclear plants](/blog/2026/power-plants/#nuclear-germany) closed in April 2023{% include gr-ref.html k="e-exit" %} and [coal is on the way out](/blog/2026/power-plants/#numbers-exit), and with them go inertia and voltage control. Three things replace them. **Synchronous condensers** are generators without a turbine. A **grid booster**, a battery of 250 MW under construction in Kupferzell, will step in for a failed line so that the lines beside it can be loaded more in normal operation{% include gr-ref.html k="e-boost" %}. And since 22 January 2026 the operators pay a fixed price for inertia, from machines or from batteries that form the grid{% include gr-ref.html k="e-inertia" %}. For high-voltage batteries above 10 MW that ability is mandatory since December 2026, with a transition period{% include gr-ref.html k="e-forming" %}. What used to come free with every power plant now has a price.

<h2 id="rules" data-rail="Who regulates it"><span class="num">16</span>Who writes the rules</h2>

An electricity grid is a **natural monopoly**: nobody will lay a second cable into the same street to compete for customers. So the rules have to do what competition does elsewhere. They must keep the owner from charging too much, from favouring its own power plants, and from saving on maintenance. In Germany they come in four layers.

| Layer | Who | What it decides |
|---|---|---|
| European law | Parliament, Council, Commission | market rules, separation of grids from generation, technical **network codes** |
| European coordination | ACER, ENTSO-E | common methods, disputes between national regulators, ten-year plans |
| National law | Bundestag; Ministry for Economic Affairs | the Energy Industry Act (EnWG), expansion laws, crisis law |
| The regulator | Bundesnetzagentur | revenue and tariffs, access, network plan, approval of cross-state lines, security catalogue |
| Technical rules | VDE FNN | what a device must be able to do before it may be connected |

**Separation.** Whoever runs a transmission grid may not control power generation or sales; the law offers a few constructions for this{% include gr-ref.html k="e-enwg-8" %}. Distribution companies above a certain size need separate legal entities.

**Independence.** Until 2021 the German government told its regulator by ordinance how to calculate tariffs. The European Court of Justice ruled that this power belongs to an independent authority{% include gr-ref.html k="e-court" %}. Since then the Bundesnetzagentur has been rewriting the system itself, and in December 2025{% include gr-ref.html k="e-nest" %} and December 2026 it adopted the core of it.

**The money.** A network operator does not set its price. The regulator sets the **revenue** it may earn: the efficient cost, plus a return on the capital, with a comparison between operators as pressure to save{% include gr-ref.html k="e-enwg-21" %}. Households with typical consumption paid 9.17 cents per kilowatt-hour for the network in 2026, a quarter or so of the price, and 14 % less than the year before{% include gr-ref.html k="e-monitor" %}, because the federal budget covered €6.5 billion of the transmission cost{% include gr-ref.html k="e-grant" %}. From 2029 a new tariff system applies, adopted three days before this article: large customers will book a capacity, pay for it, and pay extra when they exceed it{% include gr-ref.html k="e-agnes" %}.

**The duties.** The law tells operators to run a safe, reliable network, to connect everyone on fair terms, and to expand it as needed{% include gr-ref.html k="e-enwg-11" %}{% include gr-ref.html k="e-enwg-17" %}. When security is at risk, § 13 gives the transmission operators an escalation ladder: first switching in their own network, then paid measures such as redispatch and reserves, and if that is not enough, orders to power plants and the disconnection of customers{% include gr-ref.html k="e-enwg-13" %}.

**The physics as law.** The European **System Operation Guideline** fixes what this article described as engineering{% include gr-ref.html k="e-sogl" %}: a standard range of ±50 millihertz, a reserve for 3,000 megawatts, the (n−1) rule, and the voltage bands. The **Emergency and Restoration Code** demands a defence plan and a restoration plan from every country{% include gr-ref.html k="e-ncer" %}. The **connection rules** prescribe how plants must behave. They have to stay connected between 47.5 and 51.5 Hz{% include gr-ref.html k="e-rfg" %}. That sounds dry, and it is the most valuable lesson of 2006 in one sentence: back then many small plants switched themselves off at the first sign of trouble, and made it worse. For years, German solar roofs all disconnected at exactly 50.2 Hz. On a sunny day that would have taken several nuclear plants' worth of power away in one stroke, and hundreds of thousands of inverters had to be refitted{% include gr-ref.html k="e-legacy" %}.

{: .da-bridge}
Rules are written after accidents. The next part looks at the accidents.

<p class="da-part">Part V<strong>How grids fail</strong></p>

<h2 id="fail" data-rail="Five ways to fail"><span class="num">17</span>Five ways to lose a grid</h2>

Most power cuts are local. A cable breaks, a street goes dark, a van arrives. A **blackout** in the sense of this part is something else: a large area loses its supply because the system itself can no longer hold together. It almost never has a single cause. The usual pattern is a network that is already strained, one ordinary fault, and then a chain in which each protective device acts correctly for its own equipment and wrongly for the whole.

The chain can run through any of the quantities from Part II.

- **Overload.** A line trips, its power moves to the others, they trip. Italy 2003, North America 2003, India 2012, Turkey 2015.
- **Frequency.** Too much generation is lost at once and the reserve is too small. Britain 2019, in a mild form: 1.1 million customers for up to 45 minutes{% include gr-ref.html k="b-gb" %}.
- **Voltage, too low.** Long, heavily loaded lines and too little reactive power, usually on a hot afternoon with many air conditioners. The western Balkans 2024{% include gr-ref.html k="b-balr" %}.
- **Voltage, too high.** Lightly loaded lines and nobody to absorb the surplus. Spain and Portugal in April 2025, and North Macedonia three weeks later{% include gr-ref.html k="b-macr" %}.
- **Lack of energy.** There are not enough working power plants or not enough fuel, for hours or days. Here the operator can still choose, and switches off districts in turn to save the rest. Texas 2021, South Africa for years.

In practice they mix. An overload pulls down the voltage, plants trip, the frequency falls. The case that shows the most of this, with the best documentation, happened on a spring day in Spain.

<h2 id="spain" data-rail="Spain, April 2025"><span class="num">18</span>Spain and Portugal, 28 April 2025</h2>

At 12:33 on a mild, sunny Monday, the whole of mainland Spain and Portugal lost power. It was the most severe blackout in Europe in more than twenty years, and an unusual one: what drove the cascade was not a lack of power but a voltage that was too **high**. An expert panel of European grid operators and regulators spent eleven months on it and published its final report in March 2026{% include gr-ref.html k="b-fin" %}. What follows is taken from there unless another source is named.

**The situation.** At 12:30 renewables made 82 % of Spain's electricity, nuclear 10 % and gas 3 %{% include gr-ref.html k="b-gov" %}. In the south-west alone, plants produced 18.7 GW, most of it solar, against 8.3 GW of local demand, and the difference travelled north over long lines. Eleven large thermal units were running with the job of holding the voltage{% include gr-ref.html k="b-gov" %}. Most wind and solar plants had no such job. By the Spanish rules of the time they ran at a **fixed power factor**: they produced or absorbed reactive power in proportion to their output, whatever the voltage was doing.

**The oscillations.** From 12:03 the grid began to swing. The first oscillation, at 0.63 Hz, came from the control of converters in Iberia itself. The second, at 0.2 Hz, was an old acquaintance: the whole continent rocking, with Spain at one end and the east at the other. The operators did what the handbook says. They cut exports to France, connected more lines and changed the mode of the direct-current link. The swings died down. But less flow and more lines meant lightly loaded lines, and lightly loaded lines raise the voltage. You can see that effect [in the line simulator above](#voltage).

**The collapse.** Then it went very fast.

{% include gr.html kind="spain" title="Twelve seconds, <em>one step at a time</em>" caption="Generation losses as listed in the event table of the ENTSO-E final report (March 2026); many smaller trips after 12:33:19 are not itemised there, so the true curve lies higher at the end. Frequency is shown at the moments when load shedding triggered. The operators' own count of load shed is higher, 10.7 GW without pumps; the report could not fully reconcile the two." %}

{% include gr-map.html file="grid-article/map_iberia.svg" title="Where it started" wide=true caption="The first large losses, numbered in order, and the borders that opened. Positions within a province are approximate; Huelva is the unlabelled dot in the south-west. The Balearic Islands, connected by a direct-current cable, are not part of the synchronous mainland." %}

The mechanism is a feedback loop, and it needs no villain. A solar plant that absorbs reactive power trips because the voltage is too high. Now the absorption is missing, so the voltage goes higher. The next plant trips. Frequency falls as well, because generation is disappearing, and at 49 Hz the last line of defence cuts customers. That is the right answer to a lack of power, and it was the wrong answer here: every district that is cut unloads more lines and lifts the voltage further. The panel's verdict is that the defence plan worked as designed and could not have stopped this{% include gr-ref.html k="b-fin" %}.

**What the report blames.** It names several causes that had to come together and ranks none of them.

- Several conventional power plants did not absorb as much reactive power as they were meant to, and the rules gave them little reason to.
- Renewables were not allowed or not required to control voltage.
- Reactors, the coils that pull voltage down, were switched by hand, which takes minutes.
- Some plants disconnected earlier than their settings should have allowed.
- Spain permits a wider voltage range on its 400 kV grid than other countries, which left less distance between "high" and "too high".

**What it does not blame.** Three explanations spread within hours, and none of them holds up.

- **A cyberattack.** Over 75 experts went through 133 GB of data from the operator, the control centres and the plants and found no trace of one{% include gr-ref.html k="b-mi" %}.
- **Lack of inertia.** Inertia slows a fall of frequency. The voltage cascade was running before the frequency had moved much. More machines would have helped, chiefly because machines control voltage.
- **"Too much solar."** This is half right. The solar plants tripped, and they were not helping with the voltage. They were not helping because nobody had asked them to; the equipment can do it.

That last point has been put into practice. The rule that lets renewables control voltage was approved in June 2025, five years after it was first requested{% include gr-ref.html k="b-volt" %}, and by December 2026 some 16.5 GW of wind and solar were reported to be qualified for it{% include gr-ref.html k="b-voltn" %}. Spain is also building synchronous condensers, large machines that spin without producing power, only to hold the voltage{% include gr-ref.html k="b-sync2x" %}.

**The bill.** Eight deaths were linked directly to the outage, seven in Spain and one in Portugal; a statistical study estimates about 167 additional deaths in Spain over three days, with a wide range from 28 to 300{% include gr-ref.html k="b-death" %}. Estimates of the economic damage run from about €400 million net to €1.6 billion of losses for companies{% include gr-ref.html k="b-law" %}. The competition authority opened 20 proceedings against seven companies in April 2026, the grid operator among them{% include gr-ref.html k="b-vict2" %}, and companies are suing each other. No court had decided anything by December 2026.

{: .da-bridge}
The rest of Europe hardly noticed. That was no accident either, and it is the key to the question of who goes down with whom.

<h2 id="split" data-rail="Europe in three parts"><span class="num">19</span>4 November 2006: Europe in three parts</h2>

The cruise ship *Norwegian Pearl* was to travel from its shipyard down the river Ems to the sea. A 380 kV line crosses the river, and as usual for tall ships the operator E.ON Netz switched it off, at 21:38. It had moved the time forward at short notice and had not checked properly whether the remaining grid was still (n−1) secure{% include gr-ref.html k="b-uct" %}. The flows shifted south. Half an hour later one connection between two operators was close to its limit, and the two had set different limits at their two ends without knowing it. An attempt to relieve it by joining two busbars made it worse. The line tripped at 22:10:13. Fifteen seconds later the grid of the Continent was in three pieces.

{% include gr-map.html file="grid-article/map_split2006.svg" title="The Continent in three parts, 22:10:28" wide=true caption="Schematic borders after the UCTE final report. The line ran straight through Germany and Austria. Ukraine's western tip belonged to the network even then; Albania, Turkey and the Baltics did not." %}

The west was missing about 9 GW. Then small plants, mostly wind and cogeneration, switched off because the frequency was out of their range, and another 10.9 GW were gone. At 49.0 Hz the last line of defence cut some 17 GW of customers and 1.6 GW of storage pumps, from Germany to Portugal, and the fall stopped{% include gr-ref.html k="b-uct" %}. In the north-east the opposite happened: too much wind power, a frequency of 51.4 Hz, and lines close to overload. More than **15 million households** lost supply. After 38 minutes the three parts were one again.

Two things in this story bear on the question of who goes dark with whom. The split followed the overloaded lines and **not a single national border**. And the customers in France and Spain who lost power paid for a mistake in Lower Saxony, while the same connection kept Lower Saxony from a much worse evening.

It has happened several times since, more gently for most. On 8 January 2021 a busbar coupler in Croatia opened and cut off the south-east; contracted factories in France and Italy went off the grid as agreed, and hardly anyone else noticed{% include gr-ref.html k="b-ce2" %}. On 24 July 2021 a wildfire in southern France separated Spain and Portugal, which shed 4.9 GW of customers and were back after 33 minutes{% include gr-ref.html k="b-jul" %}. On 31 January 2026 part of the Ukrainian and Moldovan grid broke away with large outages and was rejoined after 20 minutes{% include gr-ref.html k="b-newe" %}.

<h2 id="others" data-rail="Other blackouts"><span class="num">20</span>Six more, and what each one taught</h2>

{% include gr-fig.html src="grid-article/media/incidents.webp" title="Blackouts compared: how much, how long" wide=true caption="Load lost at the worst moment and time until supply was largely restored, both on logarithmic scales. The definitions of 'restored' differ from report to report, so read the positions as approximate. Orange: the two cyberattacks with published figures, both in Ukraine. Sources: the investigation reports in the list at the end." %}

**Italy, 28 September 2003.** A tree touches a Swiss line at three in the morning, a second line overheats and sags into another tree, and Italy, which imports much of its night-time power, loses all its connections. Its frequency collapses within two and a half minutes. About 56 million people were affected{% include gr-ref.html k="b-heads2" %}; the last region, Sicily, was back after some 18 hours{% include gr-ref.html k="b-ita" %}. The lesson: when a line fails, a neighbour has minutes to act, and it has to know that.

**North America, 14 August 2003.** In Ohio the alarm software of a utility had stalled without anyone noticing, and for over an hour its operators steered a network that existed only on their screens. Lines sagged into untrimmed trees. In the end 50 million people and 61.8 GW were off{% include gr-ref.html k="b-us" %}. The reliability rules, until then voluntary, became law. This case matters for the next part too: no one attacked that computer. Operators who do not know that they are blind are dangerous whatever the reason.

**India, 30 and 31 July 2012.** Weakened by maintenance, with states drawing more than agreed, one overloaded line took the north down. The next day it happened again and took three regions with 48 GW{% include gr-ref.html k="r-india" %}. Newspapers wrote of 620 million people{% include gr-ref.html k="b-india" %}. It was back within a day, because neighbouring grids and hydropower were at hand.

**South Australia, 28 September 2016.** Tornadoes felled pylons. The voltage dips made some wind farms reduce their output, because of a setting that the operator had not known about. The one strong link to the neighbour state was overloaded and opened, and the state went dark within seconds; 850,000 connections were affected{% include gr-ref.html k="b-sa" %}{% include gr-ref.html k="b-sastat" %}. The lesson was about settings: thousands of small devices with the same software setting act like one very large device.

**Texas, February 2021.** Frost, and not enough of anything. The operator ordered 20 GW of customers off, 4.5 million lost power, some for days, and the state counted 246 deaths from the storm{% include gr-ref.html k="b-txd" %}. In the first night the grid was **4 minutes and 37 seconds** away from a point at which more plants would have been allowed to disconnect{% include gr-ref.html k="b-tx" %}. During the storm, 82 % of the capacity meant for a black start had an outage or a failed start at some point{% include gr-ref.html k="r-tx" %}. Luckily nobody had to try.

**The Czech Republic, 4 July 2025.** A conductor broke, a power plant unit failed to respond as expected, an overloaded line was opened, and a part of the north became an island with too little generation and collapsed. A million people, five and a half hours{% include gr-ref.html k="b-czr" %}{% include gr-ref.html k="b-czp" %}. The rest of the country and the neighbours held. That is how it should go: the fault stayed small.

{: .da-bridge}
In all of these cases a storm, a tree, a ship or a setting was enough. What if someone does it on purpose, and from a distance?

<p class="da-part">Part VI<strong>The attack</strong></p>

<h2 id="cyber-cases" data-rail="What has happened"><span class="num">21</span>What has actually happened</h2>

Attacks on the computers of energy companies are frequent. Attacks that switched off the light are rare, and every documented one happened in Ukraine. This part stays with published investigations and with policy; it describes consequences and defences, and no methods.

- **23 December 2015, western Ukraine.** Attackers operated the control systems of three distribution companies and opened breakers. About **225,000 customers** were dark for one to six hours{% include gr-ref.html k="c-ua4" %}, and some 135 megawatts were lost{% include gr-ref.html k="c-ua" %}. The crews drove to the substations and switched by hand. The supply was back the same evening; the remote control took much longer.
- **17 December 2016, Kyiv.** A piece of software written for substations cut about 200 megawatts, part of the capital's supply, for around an hour{% include gr-ref.html k="c-ua" %}.
- **April 2022.** A third attempt, with a successor of that software, was stopped before it did damage{% include gr-ref.html k="c-ua2" %}. In October 2022 a further attack caused a power cut at the same time as missiles were hitting the grid; its size was never published{% include gr-ref.html k="c-ua3" %}. The missiles did far more.
- **24 February 2022, Central Europe.** An hour before the invasion a satellite network failed under attack. The manufacturer Enercon lost contact with 5,800 wind turbines, 11 GW{% include gr-ref.html k="c-wind" %}. The turbines **kept running**. What was gone was the view of them.
- **May 2023, Denmark.** Attackers got into 22 energy companies. Several cut themselves off from the internet and ran on their own. No customer noticed{% include gr-ref.html k="c-dk" %}.
- **29 December 2025, Poland.** More than 30 wind and solar parks and a large heating plant that serves nearly half a million people were hit in the cold between the years. The parks lost their connection to the grid operator and kept producing; the attack on the heating plant failed{% include gr-ref.html k="c-pl" %}. In a second, smaller plant the turbine stopped briefly{% include gr-ref.html k="c-pl2" %}. Poland's computer emergency team, a security company and the British government agree that the trail leads to Russia and name different units{% include gr-ref.html k="c-pl" %}{% include gr-ref.html k="c-polb" %}{% include gr-ref.html k="c-gb" %}.
- **Germany.** Utilities in Darmstadt and Mainz, the turbine maker Nordex, the service company Deutsche Windtechnik and, in November 2026, the municipal utility of Achim lost office systems, customer portals or remote maintenance. In every case the electricity kept flowing{% include gr-ref.html k="c-ent4" %}{% include gr-ref.html k="c-nw" %}{% include gr-ref.html k="c-dw" %}{% include gr-ref.html k="c-sta" %}.

Look again at the [comparison of blackouts](#others). The largest cyberattack with published figures cut 200 megawatts. The tree in Switzerland cut a hundred times as much. That is no proof that it will stay this way, but it puts the headlines in proportion.

<h2 id="exposed" data-rail="What is exposed"><span class="num">22</span>Which parts are exposed</h2>

{% include gr-fig.html src="grid-article/media/grid_computers.webp" kind="3D" title="The grid's second network" wide=true caption="Every part of the power grid has a part in the data network. From left to right the distance to the public internet shrinks. Schematic." %}

The power grid can run for a while without computers, since inertia, governors and protection work locally. Computers are needed to see, to coordinate and to optimise. So the first question about each system is what the grid loses if it fails, and the second what happens if it gives wrong orders.

| System | What it does | If it fails | If it is misused |
|---|---|---|---|
| Control centre of a transmission operator | sees and switches the whole area | operators are blind; plants and protection continue; neighbours and backup centres help | the most serious case, and the best protected |
| Control centre of a distribution operator | switches a city or region | switching by hand, slower repairs | regional outage, as in Ukraine |
| Substation automation and protection | opens breakers in case of a fault | the station is switched off or run by hand | local outage; at worst damaged equipment, with long repair times |
| Large power plants | several hundred megawatts per unit | one unit trips; the reserve is made for two | the same |
| Small plants through a maker's cloud: solar, batteries, wind, chargers | remote maintenance, trading, control | usually nothing at first, they continue locally | **many small ones at once act like one very large one** |
| Virtual power plants, traders | bundle and sell small plants | schedules go wrong, reserves fill the gap | a sudden imbalance |
| Smart meters | measure; in Germany also a secured gateway for control | billing trouble | limited by the central gateway design |
| Satellite links and precise time | contact with remote plants, comparison of measurements | loss of view | wrong measurements |
| Office IT | mail, billing, customer portals | annoying and expensive, power stays on | data theft; a way in, if badly separated |

Two rows deserve more words.

**Protected but powerful: the control rooms.** Transmission operators keep their control systems apart from office networks and have second control rooms, and people who can switch by hand. An attacker needs a long time, a lot of knowledge about this particular grid, and has to stay unnoticed. Ukraine shows that states can do it. It also shows the limit: a region, for hours.

**Exposed and numerous: the small devices.** Here the balance has shifted. Germany's millions of solar roofs, batteries and wall boxes are mostly connected to the servers of their manufacturers. Between 2015 and 2023 inverters for 350 GW were delivered to Europe, 168 GW of them from just two Chinese companies, Huawei and Sungrow{% include gr-ref.html k="c-inv11" %}. How many of them could be reached at one time is unknown, and the often quoted figure of "168 GW under remote control" confuses deliveries with access. But the study that counted them reckons that seven manufacturers could each influence **more than 10 GW** in Europe if most of their devices are reachable{% include gr-ref.html k="c-inv11" %}. The reserve of the whole continent is 3 GW. A faulty update would be enough; it does not take an enemy. The Federal Office for Information Security warned about badly secured systems of this kind in autumn 2026{% include gr-ref.html k="c-inv7" %}.

{% include gr-fig.html src="grid-article/media/fleet.webp" title="Three gigawatts of reserve, and what stands behind one login" caption="Green, the loss for which continental Europe keeps its fast reserve. Orange, inverter capacities. Capacity is an upper limit: at night a solar fleet produces nothing, and nobody has shown that a whole fleet could be switched at once. Sources: SOGL, ENTSO-E, SolarPower Europe / DNV 2025." %}

**The hands-on way.** The longest blackout in Berlin since the war involved no computer. In September 2025 arson had already cut off some 50,000 customers in the south-east for up to 60 hours{% include gr-ref.html k="b-ber" %}. On 3 January 2026 a cable bridge over the Teltow canal burned. It left **45,400 households** and 2,200 businesses in the south-west without power, in frost{% include gr-ref.html k="b-berjan3" %}, many of them for days and the last for about a hundred hours{% include gr-ref.html k="b-jan" %}. The authorities treat it as arson; a letter claiming responsibility came from the far left{% include gr-ref.html k="x-tsp" %}. Two fires have cost German customers more hours of darkness than all cyberattacks so far, which have cost them none that is documented. Cables, transformers and pylons stand in the open. And in Ukraine the difference is of another order: Russian missiles and drones destroyed or damaged 8.5 GW of capacity in the winter of 2025/26 alone, and in early February 2026 the average household was without power for almost twelve hours a day{% include gr-ref.html k="b-ukr" %}.

<h2 id="spread" data-rail="Only Germany, or all?"><span class="num">23</span>Only Germany, or all of Europe?</h2>

So suppose the worst, whatever the cause: a large part of the German grid fails. Does the border hold?

**There is no switch at the border.** Germany is woven into the grid with dozens of AC lines to all sides. They have no special separating device that says "German problem, disconnect". What decides is the size and the speed of the disturbance, and it falls into one of four steps.

1. **Local.** A city or a region is cut off. For the European frequency this is noise. Berlin in January 2026, Ukraine in 2015. *Only the affected region is dark.*
2. **Up to about 3 GW at once.** This is what the common reserve is made for. The frequency dips by a few tenths of a hertz at most and settles within a fifth of a hertz of the target, plants from Portugal to Turkey add a little, and no customer notices. Here the connection is pure **protection**.
3. **Ten gigawatts or more at once.** At 49.0 Hz automatic load shedding starts, and it starts **everywhere in continental Europe**, because the frequency is the same everywhere. Customers in France, Poland and Italy are cut to save a grid that failed in Germany. In the [simulator](#gr-freq) 10 GW lost in the whole area trigger one step of load shedding out of six; if Germany had to bear a loss of 15 GW alone, it would take four. A step always cuts a fixed share of the load, so more customers may lose power than was strictly necessary.
4. **The flows tear the network.** If the loss is unevenly spread, power rushes in from all sides, lines overload, and the area **splits** along the weakest lines, as in 2006. Parts with a surplus speed up, parts with a deficit slow down, and each has to save itself. Some will manage and some will not.

The answer is therefore: **neither only Germany nor all of Europe.** A disturbance of this size would probably be felt on the entire continent for minutes, would take parts of the neighbouring countries with it, and would leave other parts standing. Which ones depends on the flows in that minute. Portugal shared Spain's fate in 2025, because it hangs on Spain. France, connected by a few lines, cut the link and carried on; about ten gigawatts of load shed in Spain had not been enough to hold the rest.

Behind a direct-current link things are different. **Great Britain, Ireland and the Nordic countries** would not be pulled down, since the cables do not transmit frequency. They would lose an import or an export of a few gigawatts, which hurts but is planned for.

**How likely is step four?** ENTSO-E has simulated what happens if the area splits. Its warning criterion is a frequency that changes faster than one hertz per second in both halves, since then the automatic defences may not act in time and there may be no healthy neighbour left to help. In scenarios for 2040 more of the possible splits exceed it than in those for 2030, unless something is done, because there is less rotating mass and more power is travelling further{% include gr-ref.html k="c-pi2" %}{% include gr-ref.html k="c-pi" %}. These are numbers about scenarios, and no forecasts. The recommended remedies are the ones already mentioned: synchronous condensers, grid-forming batteries, limits on the largest flows. The final report of the study appeared on 4 December 2026{% include gr-ref.html k="x-inertia26" %}.

Nobody can say how much would have to fail for all of continental Europe to go dark at once. It has never happened in the seventy years of the interconnected grid. No published study gives a reliable threshold, and I would distrust an article that names one.

<h2 id="defence" data-rail="The defence"><span class="num">24</span>What is being done about it</h2>

**Physics first.** The best protection against a hacked control room is a grid that survives the loss of any control room: local protection, local governors, spare transformers, and people who can operate a substation by hand. All of it also helps against storms.

**Duties.** § 5c of the Energy Industry Act obliges operators of grids and plants, and since the last reform also providers of digital energy services, to protect the systems needed for safe operation, starting with procurement; the regulator and the Federal Office for Information Security write the catalogue of requirements{% include gr-ref.html k="c-ger3" %}. The European **NIS2** directive, German law since 6 December 2025{% include gr-ref.html k="c-ger6" %}, extends registration and reporting duties to many more companies: a first warning within 24 hours, a report within 72{% include gr-ref.html k="c-nis" %}. A European **network code for cybersecurity** covers cross-border electricity flows{% include gr-ref.html k="c-ncc" %}. The **KRITIS umbrella act**, in force since 17 March 2026, is the first federal law on the physical protection of critical infrastructure across sectors. The ordinance that says who is covered was still pending in December{% include gr-ref.html k="c-ger5" %}.

**Radio that survives.** German network operators are building their own mobile network at 450 MHz for control and crisis communication, with batteries designed for at least 72 hours{% include gr-ref.html k="c-tele" %}. In Spain the failing telephones cost hours.

**Suppliers.** Lithuania bars remote control from states it regards as a threat for plants above 100 kW{% include gr-ref.html k="c-lt" %}. Since November 2026 the EU no longer funds projects with inverters from high-risk suppliers, with exceptions{% include gr-ref.html k="c-invc" %}. A general ban does not exist. The more interesting idea is technical: devices should receive orders only through a secured channel, change their output gradually and not all at the same second, and keep running sensibly when the server is silent.

**Honesty about the gap.** Grid operators are well protected, small municipal utilities less, and owners of a solar roof do not know that they are part of the question.

{: .da-bridge}
Suppose all of this fails and a large area is dark. Then the longest part of the story begins.

<p class="da-part">Part VII<strong>The restart</strong></p>

<h2 id="blackstart" data-rail="Black start"><span class="num">25</span>How to start a grid from nothing</h2>

A large power plant needs electricity to make electricity. Before a coal unit delivers its first kilowatt-hour, pumps, fans, mills and conveyors have to run, and they need 7 to 8 % of the unit's rated power, 35 to 40 MW for a 500 MW block{% include gr-ref.html k="r-ornl" %}. After a blackout that supply is gone. The problem is a circle: the plants need the grid, and the grid needs the plants.

The way out is a small number of plants that can start on their own, called **black-start** units.

{% include gr-fig.html src="grid-article/media/grid_blackstart.webp" kind="3D" title="The chain of a restart" wide=true caption="A pumped-storage or hydro plant starts with its own batteries and stored water. It makes one line live, the line feeds the pumps of a large plant, and once that is running, districts are switched in one by one. Schematic, not to scale." %}

- **Hydro and [pumped storage](/blog/2026/power-plants/#pumped)** are the best starters. Opening the gates and exciting the generator takes only 0.5 to 1 % of rated power, which a battery or a small diesel can provide{% include gr-ref.html k="r-ornl" %}. The energy is in the water, already uphill.
- **Gas turbines** need 1.5 to 2 %, usually from a diesel engine{% include gr-ref.html k="r-ornl" %}.
- **Coal and nuclear plants** cannot do it alone. A reactor needs outside power for its safety systems first of all, and the International Atomic Energy Agency considers a restart within 24 hours of a trip unlikely{% include gr-ref.html k="r-iaea" %}. One reason is xenon, a fission product that swallows neutrons and peaks around ten hours after a shutdown{% include gr-ref.html k="r-xe" %}. The article on power plants explains [how a reactor is controlled](/blog/2026/power-plants/#nuclear-control) and [why it must be cooled even when it is off](/blog/2026/power-plants/#nuclear-safety).
- **Ordinary wind and solar plants** wait for a grid they can follow. With grid-forming control they can start one: a Scottish wind farm of 69 MW did so in a trial in 2020{% include gr-ref.html k="r-ders" %}, and a battery of 8 MW in 2023{% include gr-ref.html k="r-red" %}.

There are two strategies, and European law requires every transmission operator to have a plan for both{% include gr-ref.html k="r-ncer" %}. **Top-down** means that a neighbour who still has power energises a line across the border. **Bottom-up** means that islands are started inside the dark area and later joined. Neighbours are obliged to help unless they would endanger themselves.

<h2 id="steps" data-rail="Why it takes hours"><span class="num">26</span>Why it takes hours</h2>

Once the first generator is running, the difficult part begins. The young island is small, and everything that is switched on shakes it.

**The empty line.** A long line without load pushes the voltage up at its far end, the same effect that broke Spain. So the operators energise short sections, with coils connected, and avoid what they would like to use first, the big 380 kV lines.

**The first customers.** Load must be added in small blocks, because each one pulls the frequency down. A rule of thumb from Ontario allows 5 % of the connected generation per step{% include gr-ref.html k="r-ieso" %}. A 400 MW island can take a small town, not a city.

**The cold load.** A district that has been dark for hours comes back hungry. Normally refrigerators and heat pumps take turns; after an outage they all start together. Measurements in Germany and Austria found an initial current about 1.6 times the usual level, most of which faded within ten minutes or so{% include gr-ref.html k="r-clpu" %}. Today there is a second effect: when the voltage returns, thousands of solar roofs reconnect too, and the operator cannot see them.

Try it.

{% include gr.html kind="restart" title="Bring back <em>1,000 megawatts</em>" caption="A simplified island: machines with inertia, a governor with 5 % droop and a delay of 5 seconds, a trip below 49 Hz. Each block of customers takes 15 minutes, a gas turbine 20 minutes and a coal unit two hours after it gets power. The numbers are chosen for the game; a real island has voltage limits, several plants and people on the telephone." %}

**Joining islands.** Two islands can be connected only when their frequency, voltage and phase match. If they do not, the breaker closes onto a jolt that can throw both back into the dark. Ontario allows a difference of 0.1 Hz at most{% include gr-ref.html k="r-ieso" %}. In Spain two hydro islands on the river Duero could not be joined at first, because their frequencies would not come together{% include gr-ref.html k="b-fin" %}.

**Talking.** All of this is coordinated by telephone and data line, between control rooms, power plants, substations and distribution companies, in a country whose mobile network is failing. European rules therefore require that the communication systems and the key substations work for at least 24 hours without the grid{% include gr-ref.html k="r-ncer" %}. In Andalusia, trouble with communications delayed the reconnection of customers although the lines were already live{% include gr-ref.html k="b-fin" %}.

<h2 id="iberia-restart" data-rail="Spain's way back"><span class="num">27</span>Spain's way back</h2>

{% include gr-fig.html src="grid-article/media/restore_iberia.webp" title="The return of the light, 28 and 29 April 2025" wide=true caption="Power supplied as a share of the demand that was lost, 25,638 MW in Spain and 5,900 MW in Portugal. Points from the figures of the ENTSO-E final report; the last Spanish point is the operator's own statement, and the dashed line only connects two known points. Demand at night is lower than at noon, so the share of customers with power was higher than the curve in the late hours." %}

Spain had the best conditions a dark country can have: a living neighbour on each side, many hydro plants, mild weather and daylight. Ten minutes after the collapse France put voltage on the first line. Twenty minutes later Morocco did the same in the south. In parallel, hydro plants were started inside the country, and by half past three eight islands were running{% include gr-ref.html k="r-facts" %}. Some attempts failed and had to be repeated. The nuclear plants had outside power for their cooling by 15:07. At 19:32 the northern half, hanging on France, was joined with the southern half, hanging on Morocco. The transmission grid was complete at 04:00, and at 07:00 the operator reported 99.95 % of demand supplied{% include gr-ref.html k="r-ree" %}.

Portugal shows the other side. Its only land neighbour was dark as well, so it had to begin alone, with one hydro and one gas plant. The hydro plant tripped twice and the gas plant once{% include gr-ref.html k="b-fin" %}. Six hours after the collapse the country supplied 120 megawatts, 2 % of its demand. Then a line from Spain brought a stable frequency, and less than six hours later it was at 72 %.

The lesson is in the difference between the two curves. **What decides the speed of a restart is whether someone next door still has power.**

<h2 id="germany-restart" data-rail="Germany's restart"><span class="num">28</span>How Germany would do it</h2>

There has never been a nationwide blackout in the Federal Republic, so what follows is the plan. Each of the four transmission operators keeps a restoration plan for its area{% include gr-ref.html k="r-tso" %}, and European law requires that it can work in both directions, from a neighbour or from within{% include gr-ref.html k="r-ncer" %}.

**If a neighbour stands,** the way is top-down. The operators sort the dead grid into sections, switch off the customers in them, and take voltage from Austria, France, Denmark or whoever has it. Germany's position in the middle, which makes it a carrier of disturbances, is an advantage here: with nine neighbours and several direct-current links to other synchronous areas, it is unlikely that all of them are dark. It has been practised. In December 2020 a coal unit in Rostock was started with voltage from Denmark over a sea link that also carries offshore wind power{% include gr-ref.html k="r-rostock" %}, and in April 2024 operators built a trial island from pumped storage in the Austrian Vorarlberg{% include gr-ref.html k="r-tbn" %}.

**If nobody stands,** it starts from within. In January 2020 the government counted **174 units** of at least 10 MW that can start without outside help, 26 of which the operators had chosen for the restoration{% include gr-ref.html k="e-inventory" %}. Pumped storage and gas turbines are the usual candidates. Pumped-storage plants in the southern Black Forest have been started from nothing in a trial and their islands joined, with the pumps playing the part of the customers{% include gr-ref.html k="r-amp" %}. The operators now buy this ability in regional tenders. The awards made public for 2025 comprise four plants with 887 MW{% include gr-ref.html k="r-tso" %}. That sounds little compared with a peak demand of 75 GW, but the first plants do not need to supply the country. They need to supply the pumps of the next ones. In newer tenders 50Hertz asks for at least 150 to 200 MW per region, able to serve for 16 hours{% include gr-ref.html k="r-tender" %}.

**Roughly how long?** No one can promise a number. The government of North Rhine-Westphalia considered a return to regular operation within 24 hours possible under favourable conditions{% include gr-ref.html k="r-nrw" %}, and the Austrian operator expects 10 to 24 hours for its country{% include gr-ref.html k="r-apg" %}. Britain has made it a duty: 60 % of demand within 24 hours and all of it within five days, from the end of 2026{% include gr-ref.html k="x-esrs" %}. Spain had its transmission grid back after some 16 hours and practically all customers after 18, under good conditions and with two living neighbours. Turkey was at 95 % after nine{% include gr-ref.html k="r-tr" %}, New York at 56 % after fourteen and complete after thirty{% include gr-ref.html k="r-ny" %}, Italy done after eighteen{% include gr-ref.html k="b-ita" %}. If the grid is undamaged, the honest range is therefore **half a day to two days**, with the first cities supplied after a few hours. If transformers are destroyed, it is a matter of weeks in the affected places, with rotating supply for the rest.

**After a cyberattack** one more thing is missing: trust. After a storm the operators know what is broken. After an attack they have to ask whether the picture on the screen is true, whether the attacker is still inside, and whether a system that is brought back will be attacked again. In Ukraine the supply returned after hours because people in the substations did it by hand, while the computers stayed out of use for much longer. A grid that has been automated to the last station and has no one left who can do that would lose the shortcut. It is the strongest argument for keeping a few "unnecessary" people.

**Then the market.** During a restoration there is no exchange price. Operators give orders, and the market reopens by a fixed procedure when the grid is stable. If there is too little electricity for days, the Bundesnetzagentur becomes the national **load dispatcher** and allocates it under the Energy Security Act{% include gr-ref.html k="e-rota" %}, and the network operators switch off areas in turn. This is a managed shortage. It is often confused with a blackout, and it is the measure that prevents one.

<h2 id="dark" data-rail="A country without power"><span class="num">29</span>What a long blackout means</h2>

The Office of Technology Assessment at the German Bundestag described it in 2011, and its study is still the reference{% include gr-ref.html k="b-tabpdf" %}.

- **Minutes.** Traffic lights, lifts, trains and card payments stop. Mobile phone cells are overloaded at once and most fail when their batteries are empty.
- **Hours.** Water pressure falls where pumps are needed, and toilets no longer flush. Most petrol stations cannot pump. Heating stops, including gas and district heating, since their pumps run on electricity.
- **A day.** Water towers are empty after a few hours to a day. Hospitals have fuel for one to two days and work in a reduced mode; care homes and dialysis centres have to close or move patients.
- **A week.** Food and medicines become scarce, and the deliveries that would help need fuel, telephones and open roads. The study expects medical care to be close to collapse unless help comes from outside.

The study's conclusion was that a blackout of this length and size would come close to a national catastrophe, and that it is improbable. Both halves of the sentence still hold. The Spanish one lasted most of a day, in mild weather. It was linked directly to eight deaths, and a statistical estimate runs to many more.

What a household can do is dull and useful. The Federal Office of Civil Protection recommends supplies for ten days, says that three already help, and counts two litres of water per person and day{% include gr-ref.html k="b-bbk" %}. Add a torch, a battery radio, a charged power bank, cash, blankets, the medicines one needs, and a neighbour one knows.

{: .da-bridge}
One question remains: is all of this getting better or worse?

<p class="da-part">Part VIII<strong>Where it is heading</strong></p>

<h2 id="outlook" data-rail="Better or worse?"><span class="num">30</span>More fragile or more robust?</h2>

Both, depending on what is done with it.

**What makes it harder.** There is less rotating mass, and voltage control is no longer a by-product of power generation. Power travels further. Demand is growing in large blocks, such as data centres, which can also disappear in a block when their protection reacts to a voltage dip. Millions of devices are controlled through a few servers. And the grid is a target in a way it was not ten years ago.

**What makes it better.** Batteries react in milliseconds and are being built by the gigawatt. Inverters that form a grid have moved from the laboratory to a German connection rule. Direct-current lines can be controlled exactly and do not pass on disturbances. A region with many small plants could in principle keep itself alive when the large grid fails, if someone plans for it and pays for the switches.

**What it comes down to.** The four big lessons of this article are old, and each was paid for.

1. A blackout is decided in seconds, by devices that were set years before. **Settings are politics.**
2. Interconnection spreads small disturbances so thin that nobody sees them, and passes on large ones. **For almost every day of the year it is protection.** The exception is why defence plans exist.
3. Voltage is local. A continent full of reserve does not help a region without reactors.
4. The speed of the return depends on living neighbours, on machines that start without help, and on people who can switch by hand.

In Spain the rule that would have let solar plants help was requested in 2020 and approved in June 2025, two months after the blackout. The technology had been there all along. It usually is.

<h2 id="limits" data-rail="What is uncertain"><span class="num">31</span>What is uncertain here</h2>

- The **simulators** are teaching models. They have one frequency, a handful of nodes or a single line. They show mechanisms and orders of magnitude, and must not be used to judge a real grid.
- **Peak demands** in the table come from different years and definitions. The figure for the Eastern Interconnection adds regional peaks that did not occur at the same time, and the one for continental Europe is an estimate from a presentation.
- **Reliability figures** are defined differently in each country.
- The Spanish **causes** are taken from the final report of an expert panel. Courts and the competition authority are still at work, and the companies dispute parts of it.
- **Attribution** of cyberattacks rests on assessments by authorities and companies that can only be checked in part.
- The step model in [the chapter on spreading](#spread) is my reading of the 2006, 2021 and 2025 events and of the rules. It is an argument, not a simulation of the European grid.

<h2 id="sources" data-rail="Sources"><span class="num">32</span>Sources</h2>

<div class="da-note" markdown="1">
**How to read the tags.** Each tag in the text leads to an entry here. *Primary* means that the original document was opened, *opened* that a report about it was, *snippet* that only a search excerpt or abstract was available. Maps are drawn with Natural Earth outlines. The other 3D scenes, maps, plots and simulators were made for this article; three of the scenes, the map of the German operators and two animations come from [the first one](/blog/2026/german-energy-market/). The code is in `bin/grid_article/` of the site's repository.
</div>

{% include gr-refs.html %}

</article>
<script defer src="{{ '/assets/js/concepts.js' | relative_url }}?v={{ site.time | date: '%s' }}"></script>
<script defer src="{{ '/assets/js/figure-tools.js' | relative_url }}?v={{ site.time | date: '%s' }}"></script>
<script defer src="{{ '/assets/js/da-guide.js' | relative_url }}?v={{ site.time | date: '%s' }}"></script>
<script type="module" src="{{ '/assets/js/grid-figs.js' | relative_url }}?v={{ site.time | date: '%s' }}"></script>
