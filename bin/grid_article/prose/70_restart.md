<p class="da-part">Part VII<strong>The restart</strong></p>

<h2 id="blackstart" data-rail="Black start">How to start a grid from nothing</h2>

A large power plant needs electricity to make electricity. Before a coal unit delivers its first kilowatt-hour, pumps, fans, mills and conveyors have to run, and they need 7 to 8 % of the unit's rated power, 35 to 40 MW for a 500 MW block {% ref r:ornl %}. After a blackout that supply is gone. The problem is a circle: the plants need the grid, and the grid needs the plants.

The way out is a small number of plants that can start on their own, called **black-start** units.

{% include gr-fig.html src="grid-article/media/grid_blackstart.webp" kind="3D" title="The chain of a restart" wide=true caption="A pumped-storage or hydro plant starts with its own batteries and stored water. It makes one line live, the line feeds the pumps of a large plant, and once that is running, districts are switched in one by one. Schematic, not to scale." %}

- **Hydro and [pumped storage](/blog/2026/power-plants/#pumped)** are the best starters. Opening the gates and exciting the generator takes only 0.5 to 1 % of rated power, which a battery or a small diesel can provide {% ref r:ornl %}. The energy is in the water, already uphill.
- **Gas turbines** need 1.5 to 2 %, usually from a diesel engine {% ref r:ornl %}.
- **Coal and nuclear plants** cannot do it alone. A reactor needs outside power for its safety systems first of all, and the International Atomic Energy Agency considers a restart within 24 hours of a trip unlikely {% ref r:iaea %}. One reason is xenon, a fission product that swallows neutrons and peaks around ten hours after a shutdown {% ref r:xe %}. The article on power plants explains [how a reactor is controlled](/blog/2026/power-plants/#nuclear-control) and [why it must be cooled even when it is off](/blog/2026/power-plants/#nuclear-safety).
- **Ordinary wind and solar plants** wait for a grid they can follow. With grid-forming control they can start one: a Scottish wind farm of 69 MW did so in a trial in 2020 {% ref r:ders %}, and a battery of 8 MW in 2023 {% ref r:red %}.

There are two strategies, and European law requires every transmission operator to have a plan for both {% ref r:ncer %}. **Top-down** means that a neighbour who still has power energises a line across the border. **Bottom-up** means that islands are started inside the dark area and later joined. Neighbours are obliged to help unless they would endanger themselves.

<h2 id="steps" data-rail="Why it takes hours">Why it takes hours</h2>

Once the first generator is running, the difficult part begins. The young island is small, and everything that is switched on shakes it.

**The empty line.** A long line without load pushes the voltage up at its far end, the same effect that broke Spain. So the operators energise short sections, with coils connected, and avoid what they would like to use first, the big 380 kV lines.

**The first customers.** Load must be added in small blocks, because each one pulls the frequency down. A rule of thumb from Ontario allows 5 % of the connected generation per step {% ref r:ieso %}. A 400 MW island can take a small town, not a city.

**The cold load.** A district that has been dark for hours comes back hungry. Normally refrigerators and heat pumps take turns; after an outage they all start together. Measurements in Germany and Austria found an initial current about 1.6 times the usual level, most of which faded within ten minutes or so {% ref r:clpu %}. Today there is a second effect: when the voltage returns, thousands of solar roofs reconnect too, and the operator cannot see them.

Try it.

{% include gr.html kind="restart" title="Bring back <em>1,000 megawatts</em>" caption="A simplified island: machines with inertia, a governor with 5 % droop and a delay of 5 seconds, a trip below 49 Hz. Each block of customers takes 15 minutes, a gas turbine 20 minutes and a coal unit two hours after it gets power. The numbers are chosen for the game; a real island has voltage limits, several plants and people on the telephone." %}

**Joining islands.** Two islands can be connected only when their frequency, voltage and phase match. If they do not, the breaker closes onto a jolt that can throw both back into the dark. Ontario allows a difference of 0.1 Hz at most {% ref r:ieso %}. In Spain two hydro islands on the river Duero could not be joined at first, because their frequencies would not come together {% ref r:iberia %}.

**Talking.** All of this is coordinated by telephone and data line, between control rooms, power plants, substations and distribution companies, in a country whose mobile network is failing. European rules therefore require that the communication systems and the key substations work for at least 24 hours without the grid {% ref r:ncer %}. In Andalusia, trouble with communications delayed the reconnection of customers although the lines were already live {% ref r:iberia %}.

<h2 id="iberia-restart" data-rail="Spain's way back">Spain's way back</h2>

{% include gr-fig.html src="grid-article/media/restore_iberia.webp" title="The return of the light, 28 and 29 April 2025" wide=true caption="Power supplied as a share of the demand that was lost, 25,638 MW in Spain and 5,900 MW in Portugal. Points from the figures of the ENTSO-E final report; the last Spanish point is the operator's own statement, and the dashed line only connects two known points. Demand at night is lower than at noon, so the share of customers with power was higher than the curve in the late hours." %}

Spain had the best conditions a dark country can have: a living neighbour on each side, many hydro plants, mild weather and daylight. Ten minutes after the collapse France put voltage on the first line. Twenty minutes later Morocco did the same in the south. In parallel, hydro plants were started inside the country, and by half past three eight islands were running {% ref r:facts %}. Some attempts failed and had to be repeated. The nuclear plants had outside power for their cooling by 15:07. At 19:32 the northern half, hanging on France, was joined with the southern half, hanging on Morocco. The transmission grid was complete at 04:00, and at 07:00 the operator reported 99.95 % of demand supplied {% ref r:ree %}.

Portugal shows the other side. Its only land neighbour was dark as well, so it had to begin alone, with one hydro and one gas plant. The hydro plant tripped twice and the gas plant once {% ref b:fin %}. Six hours after the collapse the country supplied 120 megawatts, 2 % of its demand. Then a line from Spain brought a stable frequency, and less than six hours later it was at 72 %.

The lesson is in the difference between the two curves. **What decides the speed of a restart is whether someone next door still has power.**
