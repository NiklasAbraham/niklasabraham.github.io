<p class="da-part">Part<strong>From the plant to your socket</strong></p>

<h2 id="way" data-rail="The whole way">The whole way, in nine steps</h2>

The generator in the plant and the kettle in the kitchen are joined by metal, without a gap that anyone could point to. (There are places where the wire ends and only magnetism carries the power across. They are the transformers, and they come next.) Along the way the voltage goes up once and comes down three times. Here is the whole journey; the sections after it take the difficult steps one by one.

@@FIG id="plants-chain" js="chain" kind="step by step" title="From the generator to the kettle" h="560" caption="Follow the 2.2 kilowatts of one kettle. The voltage is typical for Germany; the current is what this kettle alone adds to each wire, calculated for three phases; the losses are averages for all electricity in the German grid in 2025. Not to scale. Source: Bundesnetzagentur Monitoringbericht 2026, KuLaDig on Neurath, own calculation."@@

Of every 100 units that leave the power plants, about 98 are left after the long lines of the transmission grid, and about 94 arrive at the customer. This is my calculation from the balance for 2025: the four transmission operators lost 9.9 TWh, the local networks 17.6 TWh, together 27.5 TWh, while customers took 428 TWh out of the grid {% ref aMon aOwn %}. The larger loss is not on the big pylons. It is in the local and regional networks, where the voltage is lower and the wires are many.

{: .da-bridge}
Two thirds of the loss in the local and regional networks and one third on lines that cross the country: the reason is a single idea, high voltage.

<h2 id="stepup" data-rail="Stepping up">Up to 380,000 volts</h2>

A generator makes between about 10 and 27 kilovolts (kV). At Neurath it is 27 kV, and two transformers raise it to the 380 kV of the line {% ref aNeu %}. Why bother?

Power is voltage times current. The same power can travel as a lot of current at low voltage or as a little current at high voltage. The wire heats up only because of the **current**, and it does so with the square: double the current, four times the heat. So the current has to be small, and for that the voltage has to be high.

**The sum, once in full.** Send 1,000 MW, the output of one large unit, through a normal 380 kV line in Germany. Each of its three phases is a bundle of four cables, and a kilometre of the bundle has a resistance of 0.0295 ohm {% ref aOsw %}.

1. Current in each phase: $$1{,}000\ \text{MW} / (\sqrt{3} \times 380\ \text{kV}) = 1{,}519$$ amperes. (The $$\sqrt{3}$$ comes from the three phases.)
2. Heat per kilometre: three phases, each resistance times current squared, $$3 \times 0.0295 \times 1{,}519^2 = 204{,}000$$ watts. An expert opinion for a German line gives the same 204 kW {% ref aOsw %}.
3. Over 100 km that is 20.4 MW, or **2 %** of the power. Bearable.

Now the same power through the same wires at the generator's 27 kV. The current is 14 times as high, 21,400 amperes, the heat about 200 times as high: 40 MW in every single kilometre. After 25 km there would be nothing left to deliver, if the wires had not melted long before.

@@FIG id="plants-loss" js="loss" kind="calculator" title="How far does a gigawatt get?" h="500" caption="Set the voltage, the power and the distance. The line is always the same: one circuit, four cables of aluminium and steel per phase, 0.0295 ohm per kilometre, no reactive power. The formula is the one in the text, so it leaves out corona losses and assumes that the voltage holds up along the way. Source of the resistance: Oswald 2011; the rest is calculated."@@

This is how long-distance electricity began. In 1891 three-phase current travelled 175 km from Lauffen on the Neckar to an exhibition in Frankfurt, and three quarters of the power arrived {% ref aLau %}.

### The transformer

The device that swaps current for voltage has no moving part. Two coils sit on the same ring of iron. The alternating current in the first makes a magnetism that keeps changing, and by [Faraday's rule](#induction) this makes a voltage in the second. If the second coil has 14 times as many turns, it gets 14 times the voltage and a fourteenth of the current. With direct current the magnetism would stand still and nothing would come out. That is why the grid was built with alternating current.

It is also remarkably good. European law demands that a new transformer of 100 MVA or more reach at least 99.77 % at its best point {% ref aEco %}. The small ones in the street are allowed to lose somewhat more.

Why stop at 380 kV? Because the air has to insulate the wires. Higher voltage needs taller towers, longer insulators and more land, and at some point these cost more than the loss they save. For very long distances there is another way, [direct current](/blog/2026/electrical-grid/#hvdc).

{: .da-bridge}
The voltage is right. The plant still cannot simply be switched on, because the grid is already running, and it does not wait.

<h2 id="sync" data-rail="Joining in">Joining a dance that is already going on</h2>

Beside every large plant lies a **switchyard**: a field of gravel with steel frames, insulators and the **circuit breaker**, a switch that can cut the full current of the plant. On one side of the breaker is the grid with its wave. On the other side the generator turns with a wave of its own. Before the breaker closes, the two waves must lie exactly on top of one another. Four things have to agree:

1. **The sequence.** The three phases must follow each other in the same order on both sides. This is checked once, when the plant is built or rewired.
2. **The voltage.** Set with the exciter.
3. **The frequency.** Set with the turbine valve.
4. **The phase.** The two waves must reach their peaks at the same moment. Even with equal frequencies they can be apart by half a wave.

The usual limits for large machines are narrow: at the moment of closing not more than 10 degrees apart (a full wave has 360), the generator's voltage 0 to 5 % above the grid's, and the frequencies no more than 0.067 Hz apart {% ref aPsrc %}. In practice the generator is run a shade faster than the grid. Its wave then slides slowly past the other one. At a difference of 0.067 Hz it slides past once in 15 seconds, and the breaker closes as the two meet.

@@FIG id="plants-sync" js="sync" kind="try it" title="Bring the generator in step, then close the breaker" h="560" caption="Teal is the grid, orange-red your generator. Set speed and voltage, wait until the pointer comes up to twelve o'clock, then close. The waves are shown frozen, as if lit by a strobe lamp at 50 hertz, so that only their shift is visible; the pointer turns at its real speed. The limits are those of the IEEE standards for large generators; the voltage across the open breaker is calculated from the two waves. Source: IEEE PSRC 2024."@@

And if it closes at the wrong moment? The voltage across the breaker is the difference between the two waves. If they are exactly opposite, it is twice the normal voltage. The current that follows can be larger than in a short circuit at the generator's own terminals, and it tries to wrench tonnes of rotor into place within a fraction of a turn. This happens in reality. At a Canadian hydro plant a measuring wire had been connected the wrong way round, so the instruments showed "in step" when the machine was 180 degrees out. It was closed that way twice. Tests found no damage, but nobody could say how much life the machine had lost {% ref aBch %}.

Once the breaker is closed, the grid holds the rotor in step [as if by a spring](/blog/2026/electrical-grid/#phases). Now the operator opens the steam valve a little further. The rotor cannot run faster. It pushes a few degrees ahead of the grid instead, and power begins to flow.

{: .da-bridge}
A rotor joins the dance with its whole weight. Solar panels and batteries have no rotor, so for them a machine without moving parts has to do the dancing.

<h2 id="inverter" data-rail="The inverter">The inverter: building a wave out of switches</h2>

A solar cell delivers direct current. The grid wants a wave. The inverter makes one from the other, and it can only do one thing: switch on and off, very fast.

@@FIG id="plants-inverter" js="inverter" kind="step by step" title="From the solar panel to a clean wave" h="540" caption="One phase is shown in full; a real three-phase inverter has three such pairs of switches. The number of pulses is kept low so that they can be seen, a real device uses many more. The average is calculated from the pulses that are drawn."@@

What a solar roof looks like from the module to the meter stands in [the part on the sun](#solar-system). Here is only the heart of the box. The switches are transistors without any moving contact. The trick is that a switch that is open carries no current and one that is closed has almost no voltage across it. Either way it wastes very little. New solar inverters turn about 98 % of the direct current into alternating current {% ref aPv %}. One common model for solar parks accepts up to 1,500 V of DC, gives out three-phase AC at 800 V and reaches 99.0 % at its best point {% ref aSun %}. From there a transformer takes over, exactly as in a coal plant.

### Following and forming

How does the inverter know when the wave should rise? There are two answers, and the difference matters more each year.

- A **grid-following** inverter listens. It measures the voltage of the grid, finds its rhythm with a circuit called a phase-locked loop, and pushes its current in step. Most inverters work like this today {% ref aGfm %}. If the grid goes silent, there is nothing to follow and the inverter switches off. This is why an ordinary solar roof does not light the house in a power cut.
- A **grid-forming** inverter sets the rhythm itself. It behaves like a voltage source and needs no other wave to copy {% ref aGfm %}. Behind it there must be energy that can be called up at once, so it is usually a battery.

The grid article shows [why a grid needs enough machines or inverters of the second kind](/blog/2026/electrical-grid/#inverters).

{: .da-bridge}
A coal unit and a solar roof now make the same wave. They do not, however, join the grid in the same place.

<h2 id="levels" data-rail="Who joins where">Who feeds in at which height</h2>

The German grid has four levels of voltage: 380 and 220 kV for the long distances, 110 kV for a region, 10 to 30 kV for a town, 400 V in the street. The article on the grid gives [their lengths and owners](/blog/2026/electrical-grid/#germany). A plant is connected where its power fits. A gigawatt at 400 V would need a current of 1.4 million amperes. Ten kilowatts from a roof at 380 kV would be absurd, since the transformer alone would cost more than the house.

@@FIG id="plants-levels" js="machine:levels" kind="chart" title="Where renewable plants are connected" h="330" caption="Installed capacity in gigawatts at the end of 2019, plants supported under the Renewable Energy Act. This is the last official table that splits it by voltage level; solar capacity has more than doubled since then. Each step between two levels is counted with the lower one. Source: Bundesnetzagentur, EEG in Zahlen 2019."@@

- **Extra-high voltage, 380 and 220 kV:** large coal, nuclear and gas units, large pumped storage, and the wind farms at sea.
- **High voltage, 110 kV:** large wind farms, town power stations, the largest solar parks.
- **Medium voltage, 10 to 30 kV:** most wind farms on land, solar parks, biogas plants.
- **Low voltage, 400 V:** solar roofs. In 2019 more than half of all solar capacity was connected here {% ref aEeg %}, and most installations still are {% ref aPv %}.

This turns the old picture upside down. The grid was built like a river system in reverse: a few large sources, then ever finer branches. Now millions of small sources sit at the tips of the branches. On a sunny noon a village can produce more than it uses, and the transformer at its edge then [passes power back up](/blog/2026/electrical-grid/#germany) to the medium voltage {% ref aPv %}. A transformer does not mind. It works in both directions.

{: .da-bridge}
Whatever its origin, the power now has to come down again, and the last stretch is the one you can see from your window.

<h2 id="socket" data-rail="The last kilometres">Down to the socket</h2>

**First step down, 380 to 110 kV.** In a large substation outside the city. From here the power supplies a region or a very large factory.

**Second step, 110 to around 20 kV.** At the edge of a town. Behind it the lines usually disappear under the ground. In many cities it is 10 kV, for shorter distances.

**Third step, 20 kV to 400 volts.** This is the grey or green box on the corner, or a small brick house with a humming sound: the **local substation**. One of them serves a few streets. There are [several hundred thousand of them in Germany](/blog/2026/electrical-grid/#germany).

**The house connection.** From the box a cable with four wires runs under the pavement, and every house taps it: three phases and the **neutral**, the common way back. In the cellar it ends in the service box with the main fuses. By law the connection delivers three-phase current at about 400 or 230 volts, at about 50 hertz {% ref aNav %}. Then come the meter and the small fuses for each room.

### Why 230 and 400 volts at once?

Both are in the same cable. Between any phase and the neutral there are 230 volts. Between two phases there are 400, because the two waves are shifted against each other: 230 times $$\sqrt{3}$$ is 398. A socket gets one phase and the neutral. A cooker or a car charger gets all three phases and can draw three times as much. The electrician spreads the rooms over the three phases so that they carry roughly the same load.

The 230 volts are themselves a kind of average. The wave really climbs to 325 volts and falls to −325, a hundred peaks a second. A kettle on 230 volts AC gets exactly as hot as it would on 230 volts of steady DC, and that is how the number is defined.

{: .da-bridge}
The way is now complete, metal and magnetism from the turbine to the kitchen. Time to press the switch.

<h2 id="kettle" data-rail="One second">What happens in the second you switch on the kettle</h2>

You press the lever. Nobody at any power plant is told.

| Time after the click | What happens |
|---|---|
| at once | 230 volts lie across the heating element. A current of 9.6 amperes begins to flow {% ref aOwn %}. The voltage in your kitchen sags by a volt or two. |
| within thousandths of a second | The change runs up the wires at nearly the speed of light, through three transformers. On the 380 kV line it is an extra 0.003 amperes {% ref aOwn %}. |
| in the same moment | Every generator between Portugal and Turkey feels a slightly stronger brake. The missing energy comes from the spinning weight of all of them. They slow down, by far too little to measure. |
| within seconds | Plants and batteries in the [first reserve](/blog/2026/electrical-grid/#frequency) notice when many such changes add up, and give a little more. |
| within minutes | A control computer at the grid operator raises the output of a few chosen plants and brings the frequency back to 50 hertz. |
| about three minutes | The water boils and the lever clicks back. Everything runs in reverse. |

How little is "too little to measure"? The first reserve in continental Europe is sized so that after a sudden loss of 3,000 MW the frequency settles no more than 0.2 Hz low, after a deeper dip of at most 0.8 Hz {% ref aSogl %}. On that scale, a kettle of 2.2 kW shifts the frequency of a continent by about 0.00000015 Hz {% ref aOwn %}. A million kettles at once would be 2.2 GW, and that is something the control rooms would see.

They hardly ever get such a surprise. Kettles, fridges and lifts are switched on and off by millions of people who do not know of each other, and the chance ups and downs cancel out. What remains is a curve that can be forecast well a day ahead. Plants are booked for it by the hour and the quarter of an hour, and the small rest is left to the reserves.

### The balance

This is the last rule, and the one from which everything else in this article follows: **what is used must be made in the same instant**. The wires store nothing worth mentioning. If more is made than used, all machines speed up. If less, they slow down. The frequency in your socket is the needle that shows it, the same needle in Lisbon and in Warsaw.

So follow one litre of tea water back to its source. The kettle takes about 0.11 kWh, a little more than the water itself needs. With 6 % lost on the way, the plant has to send out 0.117 kWh {% ref aOwn %}. If it is a very good hard coal plant, that is about 37 grams of coal, burnt within those three minutes. If it is the sun, it takes the light on about twelve square metres of panels for those three minutes around a summer noon, at 200 watts from each square metre {% ref aOwn %}. In both cases it is the same wave that arrives.

{: .da-bridge}
A click in the kitchen, and somewhere a valve opens or a battery gives. That is how one kettle is served. The next part counts the plants that serve all of them: how many there are, how big they are, where they stand, and who carries the load.
