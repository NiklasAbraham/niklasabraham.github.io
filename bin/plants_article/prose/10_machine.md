<p class="da-part">Part<strong>One machine behind almost all of them</strong></p>

<h2 id="kwh" data-rail="Power and energy">Two words that get mixed up: power and energy</h2>

Every number about power plants is one of two things, and the news mixes them up all the time. **Power** says how fast energy is flowing at this moment. It is measured in watts. **Energy** says how much has flowed in total. It is measured in watt-hours. Power is the speed on the dial of a car, energy is the distance on the odometer.

Take a kettle. The label on its base says something like 2,200 watts, or 2.2 kilowatts (kW). That is its power, and it is the same whether the kettle runs for a second or for an hour. Bringing one litre of water from 15 °C to the boil takes about 0.1 kilowatt-hours (kWh) of energy {% ref aOwn %}. The kettle needs a little under three minutes for it. A kettle with half the power would need twice as long and the same energy.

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

@@FIG id="plants-hours" js="machine:hours" kind="chart" title="One gigawatt, and what it makes in a year" h="300" caption="Energy that 1 GW of each kind delivered in Germany in 2025, and the capacity factor behind it. Nuclear is shown for 2021, the last year in which the German units ran normally. The dashed line is a plant that never stops. Source: Fraunhofer ISE, January 2026; the step from per cent to TWh is my own calculation."@@

In Germany in 2025, solar panels reached 10.1 % of their theoretical year, wind turbines on land 18.7 % and at sea 31.7 %. Lignite plants came to 53 %, gas plants to 26 % and hard coal to 20 % {% ref aIse %}. In 2021 the last nuclear plants reached 92 % {% ref aIse %}. The reasons differ. The sun sets, and the wind drops. A gas plant *could* run nearly all year, but it is switched on only when its electricity is worth more than its fuel. A low capacity factor can mean "cannot" or "need not", and the number alone does not say which.

This is why a country counts both. In GW it asks whether there is enough at seven in the evening in January. In TWh it asks where the year's energy came from.

{: .da-bridge}
So a plant is a machine that delivers power for a number of hours. Almost all of them do it with the same trick, found in 1831 with a magnet and a coil of wire.

<h2 id="induction" data-rail="Magnet and wire">A magnet, a coil and a voltage</h2>

Copper is full of electrons that are free to move. To make a current you only have to push them all the same way. A battery pushes with chemistry. A generator pushes with a moving magnet.

In 1831 Michael Faraday found that a magnet moved inside a coil of wire makes a current flow in the wire {% ref aEia %}. Hold the magnet still and nothing happens, however strong it is. The push comes from the **change** in the magnetism that passes through the coil. This is called **induction**, and as a rule it reads:

$$U = -N\,\frac{\Delta\Phi}{\Delta t}$$

$$U$$ is the voltage, the strength of the push. $$N$$ is the number of turns in the coil. $$\Delta\Phi / \Delta t$$ is how quickly the magnetism through the coil changes. More turns, a stronger magnet or a faster movement all give more voltage. The minus sign has a meaning too: the current that flows makes its own magnetism, and that works *against* the movement. You feel it as a brake. A generator with nothing connected to it spins freely, and the more current is drawn, the harder it is to turn. That resistance is the whole reason why a power plant needs fuel.

### Why it alternates

Now let the magnet turn instead of moving it in and out. When its north pole sweeps past the coil, the electrons are pushed one way. Half a turn later the south pole sweeps past, and they are pushed back. In between, for an instant, there is no push at all. Drawn over time, the voltage is a smooth wave that goes up, down and up again. That is **alternating current**, AC. Nobody had to invent the back and forth. It is what a turning magnet does by itself.

One full wave per turn, 50 turns per second: that is the 50 hertz in every European socket. It also means that the electrons in the cable of your kettle never arrive from the power plant. At 9.6 amperes in an ordinary household wire they shiver to and fro by a few thousandths of a millimetre {% ref aOwn %}. What travels from the plant is the push, and it travels at nearly the speed of light, as a knock runs through a long row of railway wagons although each wagon hardly moves.

### Why three coils

With a single coil, the power would drop to nothing twice in every turn and the shaft would be jolted a hundred times a second. So the coils are placed in three groups, each a third of a turn from the next. Each gives the same wave, one third of a cycle later than its neighbour. These are the **three phases**. When one is at zero, the other two are working, and the sum of their power is the same at every instant. The article on the grid shows [how the three waves add up and why three wires are enough](/blog/2026/electrical-grid/#phases).

@@FIG id="plants-generator" js="generator" kind="step by step" title="Turn the generator by hand" h="520" caption="A generator seen from the end of its shaft, in the simplest form with one pair of poles and one coil per phase. Drag the slider to turn the rotor and watch the three voltages. The waves are calculated from the angle of the rotor. In a real machine each phase has many conductors spread over dozens of slots, and the gap between rotor and stator is much narrower."@@

{: .da-bridge}
The machine in the drawing would fit on a desk. The one in a power plant works in the same way. It fills a hall, and its magnet is made with electricity.

<h2 id="generator" data-rail="The generator">The generator in the power plant</h2>

The turning part is the **rotor**, the ring of coils around it is the **stator**. It is the stator that delivers the electricity, because it stands still and thick bars can be bolted to it. In the large plants of this article the numbers look like this:

| Plant | Voltage at the generator | Turns per minute | Rating |
|---|---|---|---|
| Flamanville 3, France, nuclear | 23 kV | 1,500 | 2,000 MVA {% ref aFla %} |
| Neurath F, Germany, lignite | 27 kV | 3,000 | transformers for up to 1,100 MVA {% ref aNeu %} |
| Itaipu, Brazil and Paraguay, hydro | not given in my source | 90.9 or 92.3 | turbines of 715 MW {% ref aIta %} |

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
| 33 | 90.9 | the 50 Hz units of the Itaipu dam {% ref aIta aOwn %} |

Why not always the fastest? Because of the turbine. Nuclear plants make cooler steam than coal plants and need far more of it for the same power, so the last wheel of the turbine has to be enormous. At Flamanville 3 its blades are 1.75 m long and the wheel, blades included, measures about 6.4 m across {% ref aFla aOwn %}. At 1,500 turns the tips move at about 500 metres per second. At 3,000 it would be 1,000, and the force that pulls each blade outwards would be four times as large. Water in a river turbine is slow by nature, so its generator is slow, wide and full of poles.

A large generator is one of the most efficient machines ever built. It turns about 99 % of the shaft's work into electricity {% ref aMel %}. The remaining one per cent of a gigawatt is still 10 MW of heat inside a closed steel case, which is why large ones are cooled with hydrogen gas and with water flowing through the copper itself {% ref aFla %}.

{: .da-bridge}
So the generator wastes almost nothing. The great loss happens one step earlier, where heat has to become motion.

<h2 id="steam" data-rail="Heat to motion">From heat to motion: the steam loop</h2>

Coal, gas, uranium, wood, rubbish and hot rock have one thing in common: they give heat, and a generator wants to be turned. The usual go-between is water. Steam turbines make most of the world's electricity {% ref aEia %}.

The reason is that water swells enormously when it boils. If it is boiled in a closed vessel it cannot swell, and the pressure rises instead. Let the steam out through a ring of nozzles and it rushes against the blades of a wheel. All the rest of the plant is there to do this without a break, with the same water, round and round.

@@FIG id="plants-steam" js="steam" kind="step by step" title="Once round the loop with a kilogram of water" h="540" caption="The loop that coal, nuclear, biomass and solar-thermal plants share, with the temperatures and pressures of the nuclear unit Flamanville 3. The fire is left open on purpose. Simplified: the real loop dries and reheats the steam on its way and warms the feedwater in several stages. Source: Nuclear Engineering International 2010; volumes from steam tables."@@

### Why throw the heat away?

The strangest part of the loop is the **condenser**. After the turbine, the steam still carries most of the heat of the fire. The plant cools it with river water, sea water or a cooling tower and gives this heat away. It looks like madness. Why not send the steam straight back into the boiler?

There are two answers. The first is that a pump has to push it back in against the pressure of the boiler, and pushing steam back up would take at least as much work as the turbine has just gained. Water takes up so little room that the pump needs only a small part of it.

The second is that the turbine is driven by a *difference*. Steam flows because the pressure is high in front and low behind. When steam turns to water in a closed vessel it leaves almost nothing behind, a near vacuum. At Flamanville the pressure is 75 bar in front of the turbine and 0.046 bar behind it, less than a twentieth of the air around us {% ref aFla %}. On its way through, each kilogram of steam grows to about a thousand times its volume {% ref aOwn %}. The condenser pulls while the boiler pushes. If the steam left at normal air pressure instead, it would leave at 100 °C, and as the next section shows, about a quarter of the possible work would be lost.

### The limit nobody can beat

In 1824 the French engineer Sadi Carnot asked how much motion a given heat can yield at the very best. His answer depends on two temperatures only, that of the hot side and that of the cold side, both counted from absolute zero at −273 °C:

$$\eta_{\text{max}} = 1 - \frac{T_{\text{cold}}}{T_{\text{hot}}}$$

For the nuclear unit, 290 °C is 563 kelvin and the condenser at 31.5 °C is 305 kelvin. That gives a limit of 46 %. The real plant was designed for a little more than 38 % {% ref aFla %}. The rest is friction, leaks and heat that arrives at less than the top temperature. With steam leaving at 100 °C the limit would be 34 %.

So the way to a better plant is a hotter one. Karlsruhe's coal unit RDK 8 drives its turbine with steam at 600 and 620 °C and reaches 47.5 % {% ref aRdk %}. Beyond that, the steel of the boiler tubes gives way. A gas turbine avoids the tubes by letting the flame itself blow against the blades, at up to 1,650 °C in the hottest machines {% ref aTp2 %}. Add a steam loop that uses its exhaust and you get the present record of 64.18 %, measured in 2024 at Keadby 2 in England {% ref aKea %}.

@@FIG id="plants-carnot" js="machine:carnot" kind="try it" title="The hotter, the better: the limit and three real plants" h="430" caption="Curve: Carnot's limit for the cold side you choose. Dots: real plants at the temperature with which the steam or gas enters the turbine. For the combined-cycle plant I assume 1,600 °C, since the operator's figure is not public. Source: Nuclear Engineering International, POWER, Guinness World Records; limit calculated."@@

Move the cold side in the figure and you see why plants stand beside rivers and seas, and why a hot summer costs them power. At the same time, the heat that is thrown away is only useless for making electricity. At 60 to 100 °C it warms houses very well. Plants that let their steam out a little earlier and send it into a district heating network lose some electricity and gain far more usable heat.

{: .da-bridge}
Wind and water do not have this limit, since they are motion already, and sunlight on a solar cell needs no motion at all. This is why plants deliver their electricity in different forms.

<h2 id="acdc" data-rail="Which plant delivers what">Four roads to the same wave</h2>

**Direct current**, DC, always flows the same way, as from a battery. **Alternating current**, AC, turns round 100 times a second. The grid is AC for a practical reason: a [transformer](#stepup), the device that raises and lowers voltage with almost no loss, works only when the current keeps changing. Anything that wants to feed the grid must deliver AC with exactly the right rhythm. Some plants do this by nature. Others need an **inverter**, a box of electronic switches that builds the wave.

@@FIG id="plants-roads" js="roads" kind="compare" title="Five kinds of plant and their current" h="430" caption="Choose a plant and follow the current from left to right. The little screens show the voltage as it is at each point. Drawn to show the shape of the wave; heights are not to scale."@@

- **Steam, gas and water turbines** turn a synchronous generator. It delivers three-phase AC at the frequency of the grid. No electronics stands in the main path.
- **Wind turbines** turn with the wind, faster in a gale and slower in a breeze. A generator fixed to the grid's 50 Hz would not allow that. In the *full-converter* type, the generator makes AC of whatever frequency the wind gives, a rectifier turns it into DC, and an inverter makes clean 50 Hz AC from it. In the older *doubly-fed* type, the stator is connected directly to the grid and only about 30 % of the power passes through a converter, which feeds the rotor {% ref aSie %}. That saves money on electronics. The machine room of a wind turbine has [its own section](#nacelle).
- **Solar cells** have no moving part. Light knocks electrons loose and an electric field inside the cell pushes them all one way: DC from the start. An inverter does the rest.
- **Batteries** are DC as well, and need the inverter in both directions, to charge and to discharge.

| Plant | What it delivers at first | What stands before the grid |
|---|---|---|
| Coal, gas, nuclear, biomass | AC, 50 Hz, three phases | transformer |
| Hydro, pumped storage | AC, 50 Hz, from a slow generator with many poles | transformer |
| Wind, full converter | AC of varying frequency | rectifier, inverter, transformer |
| Wind, doubly fed | AC, 50 Hz from the stator, about 30 % through a converter | transformer |
| Solar | DC | inverter, transformer in large parks |
| Battery | DC | inverter, transformer in large ones |

Why does it matter how the wave is made? A heavy rotor that turns in step with the grid resists every change of rhythm by its sheer weight. An inverter weighs little and does only what its program says. The grid article explains [what that means for stability](/blog/2026/electrical-grid/#inverters).

{: .da-bridge}
That is the common frame. The next parts fill it in, one plant at a time, beginning with the oldest: something burns, and water boils.
