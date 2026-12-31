<p class="da-part">Part I<strong>What a grid is made of</strong></p>

<h2 id="machine" data-rail="One machine">One machine, thousands of kilometres wide</h2>

A water pipe can be half full. A gas pipeline is a store that lasts for hours. An alternating-current grid stores next to nothing: the electricity that a kettle in Freiburg uses is made while the kettle runs, and if nobody makes it, every generator in the network is braked a little. The companion article follows [that second at the kettle](/blog/2026/power-plants/#kettle) step by step. Since all of these generators turn in step, a grid behaves less like a network of roads and more like a single machine with thousands of shafts, coupled by magnetic force through the wires.

That one fact explains most of this article. It is why frequency matters, why a fault in northern Germany once switched off the light in Portugal, why Spain's collapse took seconds and its repair took most of a day, and why the question "will only Germany go dark?" has a physical answer before it has a political one.

Where the power comes from, plant by plant, is the subject of [How power plants work](/blog/2026/power-plants/). This article begins where the wires leave the plant. Three words will come back often. **Power** (watts, or gigawatts for a country) is how much is flowing right now. **Voltage** is the electrical pressure that pushes it, and it is a local property: it can be too high in Seville and normal in Madrid. **Frequency** is how fast the voltage swings back and forth, 50 times a second in Europe, and it is a shared property: it is the same from Lisbon to Istanbul, apart from tiny swings.

{: .da-bridge}
Before the physics, the parts. Grids come in a few types, and they can be sorted in four ways.

<h2 id="types" data-rail="Types of grid">The types of grid</h2>

**By task and voltage.** The **transmission grid** moves large amounts of power over long distances at 220 kV and above. The **distribution grid** hands it out to customers, in Germany at 110 kV, around 20 kV and 0.4 kV. Many countries count a layer in between as **subtransmission**. The comparison with motorways and side streets is fair for the sizes; it fails for the traffic, because nobody steers a kilowatt-hour onto a route.

{% include gr-fig.html src="energy-article/media/grid_overview.webp" kind="3D" title="The chain of voltages, from plant to socket" wide=true caption="Schematic, not to scale. The four voltage levels of the German grid: extra-high (violet), high (blue), medium (green), low (orange). The article on the <a href='/blog/2026/german-energy-market/#grid'>German energy market</a> walks through each of these stations in detail, and <a href='/blog/2026/power-plants/#way'>How power plants work</a> follows one kettle's current along the whole way." %}

**By shape.** How the wires are connected decides who loses power when one of them fails.

{% include gr.html kind="types" title="Three ways to connect a town: <em>cut a cable</em>" caption="Tap any cable to cut it, and tap again to repair it. The radial network is the cheapest. The open ring is the usual shape of medium-voltage networks in towns: a switch stays open so that only one feeder is loaded, and someone, or a motor drive, closes it after a fault. The mesh is the shape of transmission grids." %}

- A **radial** network has one path to each customer. It is cheap and easy to protect, and it is what the last stretch to a house looks like nearly everywhere {% ref p:network %}.
- An **open ring** has a second path that is normally switched off. After a fault the broken piece is isolated and the rest is fed from the other side, in minutes if the switches can be operated remotely and in an hour or so if a van has to drive out.
- A **mesh** has several paths in use at all times. Nobody notices the loss of one line. The price is more expensive protection, because a fault is now fed from several sides, and flows that no one can direct by hand.

**By current.** Nearly all grids use **alternating current** (AC), because a transformer can change its voltage cheaply and because a current that passes through zero a hundred times a second is easy to interrupt. **High-voltage direct current** (HVDC) is used where AC is weak: under the sea, over very long distances, and between grids that do not run in step.

**By size.** All machines that turn together form a **synchronous area**. The largest ones span continents. An **island grid** on a real island may have three diesel engines. A **microgrid** is a small network with its own generation that can run connected to the large one or separate from it {% ref p:microgrid %}.

And then there are grids that most people never think of as grids. German railways run their own, with more than 7,900 km of line at **16.7 hertz**, a third of the usual frequency {% ref p:rail %}. Early traction motors sparked badly at 50 Hz, so the railways chose a slower current, and once thousands of locomotives were built for it, it stayed. Rotating machines and electronic converters connect the two worlds.

{: .da-bridge}
The hardware that all of these share is a short list, and most of it stands in places people drive past.

<h2 id="hardware" data-rail="The hardware">The hardware</h2>

**Lines** carry the power. A higher voltage means less current for the same power, and the loss in the wire grows with the square of the current:

$$\frac{P_{\text{loss}}}{P} = \frac{R\,P}{U^2\cos^2\varphi}$$

Ten times the voltage means a hundredth of the relative loss. This is the whole reason for pylons. The [loss calculator in the companion article](/blog/2026/power-plants/#stepup) shows how far a gigawatt gets at 27 kV and at 380 kV.

{% include gr-fig.html src="energy-article/media/grid_line.webp" kind="3D" title="A 380 kV line" wide=true caption="Two circuits of three phases, each phase a bundle of conductors, with an earth wire on top against lightning. Schematic; spans shortened." %}

**Transformers** change the voltage; [how two coils do that](/blog/2026/power-plants/#stepup) is explained in the article on power plants. The large ones between 380 and 110 kV weigh hundreds of tonnes, are built to order, and are the part of the grid that is hardest to replace. If several are destroyed at once, the wait is counted in months or longer, not days. Of all the parts, they decide how bad a physical attack can get.

**Substations** are the junctions. Their **circuit breakers** can interrupt the enormous current of a short circuit within a few cycles, and their **busbars** let the operator decide which lines are connected to which.

{% include gr-fig.html src="energy-article/media/grid_sub380.webp" kind="3D" title="A substation: 380 kV in, 110 kV out" wide=true caption="Busbars, bays with breakers, and two transformers. There are at least two because any one may fail." %}

**Protection relays** are the reflexes. Each line, transformer and generator has a device that measures current and voltage and opens the breaker by itself when the values mean a fault. No human and no control room is involved: a short circuit has to be gone in roughly a tenth of a second, before machines fall out of step. Remember these reflexes. In almost every large blackout they did what they were built to do, each one protecting its own piece of equipment, and together they took down the system.

**Control centres** are the brain. They receive measurements from every substation every few seconds, run a model of the network that asks "what if this line failed now?", and send switching commands and set points. The software is called SCADA (the part that collects and commands) and EMS (the part that calculates).

<h2 id="hvdc" data-rail="Direct current">Direct current, the bridge between grids</h2>

{% include gr-fig.html src="grid-article/media/grid_hvdc.webp" kind="3D" title="A converter station: from three phases to two poles" wide=true caption="Alternating current arrives at the left, passes special transformers and enters a hall in which stacks of power transistors hang from the ceiling, away from the floor and from each other because of the voltage. Direct current leaves at the right. The roof and one wall are removed; nothing is to scale." %}

A direct-current link needs an expensive converter station at each end, and between them it is the better line. It needs two conductors instead of three. It has no alternating field to feed, so a cable can be as long as you like. A European review puts the distance at which it becomes cheaper at roughly 300 to 800 km for overhead lines and only 50 to 100 km for cables {% ref p:cost %}. One of the largest, from Changji to Guquan in China, was built for 12 GW at 1,100 kV over 3,293 km {% ref p:xinjiang %}, enough for about a sixth of Germany's peak demand on a single line. Losses are around 3 % per 1,000 km plus some 0.6 % in each converter station {% ref p:dc-loss %}.

{% include gr-fig.html src="grid-article/media/cable_reach.webp" title="Why long AC cables do not work" caption="Computed here from the charging current of a 380 kV circuit, 1,000 MVA, fed from one end without compensation. A cable is a long capacitor: it has to be filled and emptied 100 times a second, and that current uses up its capacity. About 9 Mvar per kilometre for the cable and 0.6 for an overhead line are typical textbook values; reactors along the route stretch the limit." %}

There are two kinds. The older **line-commutated** converters use thyristors and need a strong AC grid at both ends to work at all. **Voltage-source** converters, used for most new links in Europe, use transistors, control voltage and power separately, and can even feed a grid that is dead {% ref p:hvdc %}. That ability returns in [the chapter on the restart](#blackstart).

The most important property of an HVDC link for this article is a negative one: **it does not transmit frequency.** The power it carries is a number set in a computer. If the grid at one end collapses, the other end loses a supply or a customer, but it is not pulled along. Britain, Scandinavia and the Continent are connected only in this way.

{: .da-bridge}
These are the parts. How they manage to run in step, without anyone keeping time for them, is the subject of the second part.
