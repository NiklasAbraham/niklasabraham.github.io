<p class="da-part">Part II<strong>How it works</strong></p>

<h2 id="phases" data-rail="Three phases">Three phases and a rotating field</h2>

A generator is a magnet that turns inside a ring of coils. You can [turn one by hand](/blog/2026/power-plants/#induction) in the companion article. As a pole passes a coil, the voltage rises, falls, reverses and returns: one turn, one cycle. With one coil the power would pulse with every half turn, and the shaft would shake. So the ring holds three coils, a third of a turn apart, and each feeds its own wire. That is what the three conductors on a pylon are.

{% include gr.html kind="phases" title="Three waves, <em>one turning field</em>" caption="Pull the slider or let it run. The three voltages add up to zero at every moment, so a balanced system needs no return wire, and the total power is constant although each phase pulses. Three coils fed with these currents make a magnetic field that turns: put a piece of metal inside and it follows. That is an electric motor." %}

Three phases do three things at once. The power is smooth. The return currents cancel, so three wires do the work that would otherwise take six. And three coils fed from the grid produce a **rotating magnetic field**, which is all a simple motor needs. It also works in reverse: a generator connected to a live grid is held by that field as if by a spring. Push its shaft harder and it runs a few degrees ahead and delivers power. Brake it and it lags and draws power. In normal operation it cannot run at a speed of its own. How a plant is [brought into step and connected](/blog/2026/power-plants/#sync) can be tried out in the article on power plants.

If the push becomes too great, the spring snaps. The machine slips past the field, currents swing violently, and protection disconnects it. This is called **loss of synchronism**, and it can happen between two halves of a continent as well as between one machine and the grid. It happened to Spain at 12:33:19.

<h2 id="frequency" data-rail="Frequency">Frequency: the balance of the whole</h2>

If more power is taken out than put in, the difference comes from the only store there is, the turning mass of all the machines. They slow down, and the frequency falls. The rule is short:

$$\frac{df}{dt} = \frac{f_0}{2\,E_{\text{kin}}}\,(P_{\text{generated}} - P_{\text{used}}), \qquad E_{\text{kin}} = H\,S$$

$$H$$ is the **inertia constant**: the number of seconds a machine could deliver its rated power from its spinning mass alone. European planners use averages of 5.9 seconds for nuclear units, around 4 for coal and gas and 2.7 to 3.7 for hydropower {% ref p:h %}. A one-gigawatt unit with five seconds holds 1.4 megawatt-hours, about the battery capacity of 25 electric cars. That is not much. It buys seconds, and seconds are what the control needs.

{% include en-concept.html id="a03_frequency" %}

What happens after a sudden loss is a relay race. First inertia slows the fall. Then **frequency containment reserve** (FCR) takes over: plants and batteries across the whole area that measure the frequency themselves and respond without being asked. The European rule sizes this reserve for the sudden loss of **3,000 MW**, about two of the largest nuclear units at once, and demands half of it within 15 seconds and all of it within 30 {% ref e:sogl %}. Automatic and manual restoration reserves then bring the frequency back to 50 Hz and set the first reserve free for the next event.

If that is not enough, customers are cut. In continental Europe automatic **load shedding** begins at 49.0 Hz with 5 % of the national load and reaches about 45 % by 48.0 Hz {% ref e:ncer %}. Germany's plan has ten steps, from 49.0 to 48.1 Hz {% ref e:defence %}. Below 47.5 Hz power plants may disconnect to save their turbines, and then the grid is lost. The device that does the shedding sits in a substation, measures the frequency itself and cuts whole districts. It is brutal, and it is the last thing between a disturbance and a blackout.

{% include gr.html kind="freq" title="Take away some power and <em>watch the frequency</em>" caption="A textbook model with a single frequency for the whole area: inertia, a reserve that is fully used at 0.2 Hz, load that falls by 1 % per hertz, six steps of load shedding between 49.0 and 48.0 Hz, and generators that cut their output above 50.2 Hz. As a check on the scale: with 10 GW missing the model stops near 49.0 Hz, as western Europe did in November 2006 with about 9 GW missing. Real systems have regions, voltages and protection that the model leaves out." %}

Try the presets. The design case barely moves. Ten gigawatts lost in all of Europe cost a slice of the customers. The same ten gigawatts lost in **Germany alone** cost far more, since the area is five times smaller. This is the first half of the answer to the question whether being connected to the neighbours is a risk or a protection.

<h2 id="voltage" data-rail="Voltage">Voltage: the balance of each place</h2>

Voltage is harder to picture, and it is what failed in Spain. Every wire surrounds itself with an electric field, like a capacitor, and with a magnetic field, like a coil. The two fields are filled and emptied a hundred times a second. The power that sloshes back and forth for this purpose is called **reactive power**, measured in var. It does no work at the customer, but it occupies the wires and, above all, it sets the voltage: a surplus pushes it up, a shortage lets it sink.

A line does both. With little load the electric field wins and the line produces reactive power. With a heavy load the magnetic field wins and the line consumes it. In between lies one level, the natural load, about 600 MW for a 380 kV circuit, at which the two cancel.

{% include gr.html kind="line" title="A long line, <em>empty and full</em>" caption="Computed from the equations of a lossless overhead line, 380 kV at the sending end, natural load 580 MW, no compensation. Set the load to zero and lengthen the line: the voltage at the far end climbs above the permitted range. This is the Ferranti effect, first noticed on a cable in London around 1890. Then add load until the voltage collapses." %}

Frequency can be repaired from anywhere. Voltage must be repaired on the spot, because reactive power does not travel well. The tools are generators, whose [excitation](/blog/2026/power-plants/#generator) can be turned up or down; coils and capacitors that are switched in; and power electronics. If a region has too few of them, it does not help that there are plenty elsewhere.

<h2 id="flows" data-rail="Power flows">Power takes every path at once</h2>

Between two points of a mesh, power divides over all paths in inverse proportion to their impedance. Nobody chooses a route. A sale from a wind farm in Schleswig-Holstein to a factory in Bavaria flows partly through Poland and Czechia, and partly through the Netherlands and France. The neighbours call these loop flows and have built special transformers at their borders to push them back.

{% include gr.html kind="flow" title="Load a mesh, <em>then break it</em>" caption="An invented network of eight regions, solved with the linear load flow that operators use for quick checks. Blue regions produce, yellow ones consume, numbers in GW. Raise the wind until the network is no longer (n−1) secure, cut a line, and then let protection remove whatever is overloaded." %}

The defence against surprises is the **(n−1) rule**: at every moment the grid must be able to lose any single element without another one being overloaded {% ref e:sogl %}. This is why a line that looks half empty is, for the operator, full. The other half is reserved for the neighbour's failure. When the rule is broken, for a few minutes or because of a wrong assumption, one fault can start a **cascade**: a line trips, its power moves to the others, the next one trips. In the figure it takes two or three clicks. In 2006 it took a quarter of a minute from the first line to a Europe in three parts {% ref b:uct %}.

<h2 id="inverters" data-rail="Machines and inverters">Machines and inverters</h2>

{% include gr-fig.html src="grid-article/media/grid_machine.webp" kind="3D" title="Two ways to make the same three phases" wide=true caption="Left, a synchronous machine cut open: a rotating electromagnet inside three sets of coils, and the mass on its shaft. Right, a battery and an inverter, which cuts direct current into pieces and assembles them into the same three waves. Schematic." %}

Everything so far was built around heavy rotating machines. Solar panels, batteries and most modern wind turbines are connected through **inverters**, which assemble the waves electronically. [How switches build a wave](/blog/2026/power-plants/#inverter) is shown step by step in the companion article. They differ in three ways that matter.

- **No mass.** An inverter has no inertia unless it is programmed to imitate it and has energy at hand to do so.
- **Little fault current.** A synchronous machine pushes five to six times its rated current into a short circuit, and the relays use that surge to recognise the fault. A typical inverter manages about 1.5 times before it must protect its transistors {% ref p:fault %}.
- **Following or forming.** Nearly all inverters installed today are **grid-following**: they measure the voltage wave that is already there and feed current in step with it. With no wave there is nothing to follow, and they switch off. **Grid-forming** inverters make the wave themselves. They can hold up a grid and even start one.

A grid with many inverters is not doomed to be weak. A battery reacts in milliseconds, faster than any turbine valve. But stability used to come free with every power plant, and now it has to be specified, ordered and paid for. What happens when the rules lag behind the hardware is one way to read the Spanish case.

{% include gr-fig.html src="grid-article/media/clock.webp" title="Who acts when" wide=true caption="The layers of defence on a logarithmic clock, from the first milliseconds after a fault to the decades of planning. Times are typical ranges for continental Europe. Everything left of the dashed line happens without a human." %}

{: .da-bridge}
The physics is the same everywhere. What people built with it differs a great deal from one country to the next.
