<p class="da-part">Part VI<strong>The attack</strong></p>

<h2 id="cyber-cases" data-rail="What has happened">What has actually happened</h2>

Attacks on the computers of energy companies are frequent. Attacks that switched off the light are rare, and every documented one happened in Ukraine. This part stays with published investigations and with policy; it describes consequences and defences, and no methods.

- **23 December 2015, western Ukraine.** Attackers operated the control systems of three distribution companies and opened breakers. About **225,000 customers** were dark for one to six hours {% ref c:ua4 %}, and some 135 megawatts were lost {% ref c:ua %}. The crews drove to the substations and switched by hand. The supply was back the same evening; the remote control took much longer.
- **17 December 2016, Kyiv.** A piece of software written for substations cut about 200 megawatts, part of the capital's supply, for around an hour {% ref c:ua %}.
- **April 2022.** A third attempt, with a successor of that software, was stopped before it did damage {% ref c:ua2 %}. In October 2022 a further attack caused a power cut at the same time as missiles were hitting the grid; its size was never published {% ref c:ua3 %}. The missiles did far more.
- **24 February 2022, Central Europe.** An hour before the invasion a satellite network failed under attack. The manufacturer Enercon lost contact with 5,800 wind turbines, 11 GW {% ref c:wind %}. The turbines **kept running**. What was gone was the view of them.
- **May 2023, Denmark.** Attackers got into 22 energy companies. Several cut themselves off from the internet and ran on their own. No customer noticed {% ref c:dk %}.
- **29 December 2025, Poland.** More than 30 wind and solar parks and a large heating plant that serves nearly half a million people were hit in the cold between the years. The parks lost their connection to the grid operator and kept producing; the attack on the heating plant failed {% ref c:pl %}. In a second, smaller plant the turbine stopped briefly {% ref c:pl2 %}. Poland's computer emergency team, a security company and the British government agree that the trail leads to Russia and name different units {% ref c:pl c:polb c:gb %}.
- **Germany.** Utilities in Darmstadt and Mainz, the turbine maker Nordex, the service company Deutsche Windtechnik and, in November 2026, the municipal utility of Achim lost office systems, customer portals or remote maintenance. In every case the electricity kept flowing {% ref c:ent4 c:nw c:dw c:sta %}.

Look again at the [comparison of blackouts](#others). The largest cyberattack with published figures cut 200 megawatts. The tree in Switzerland cut a hundred times as much. That is no proof that it will stay this way, but it puts the headlines in proportion.

<h2 id="exposed" data-rail="What is exposed">Which parts are exposed</h2>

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

**Exposed and numerous: the small devices.** Here the balance has shifted. Germany's millions of solar roofs, batteries and wall boxes are mostly connected to the servers of their manufacturers. Between 2015 and 2023 inverters for 350 GW were delivered to Europe, 168 GW of them from just two Chinese companies, Huawei and Sungrow {% ref c:inv11 %}. How many of them could be reached at one time is unknown, and the often quoted figure of "168 GW under remote control" confuses deliveries with access. But the study that counted them reckons that seven manufacturers could each influence **more than 10 GW** in Europe if most of their devices are reachable {% ref c:inv11 %}. The reserve of the whole continent is 3 GW. A faulty update would be enough; it does not take an enemy. The Federal Office for Information Security warned about badly secured systems of this kind in autumn 2026 {% ref c:inv7 %}.

{% include gr-fig.html src="grid-article/media/fleet.webp" title="Three gigawatts of reserve, and what stands behind one login" caption="Green, the loss for which continental Europe keeps its fast reserve. Orange, inverter capacities. Capacity is an upper limit: at night a solar fleet produces nothing, and nobody has shown that a whole fleet could be switched at once. Sources: SOGL, ENTSO-E, SolarPower Europe / DNV 2025." %}

**The hands-on way.** The longest blackout in Berlin since the war involved no computer. In September 2025 arson had already cut off some 50,000 customers in the south-east for up to 60 hours {% ref b:ber %}. On 3 January 2026 a cable bridge over the Teltow canal burned. It left **45,400 households** and 2,200 businesses in the south-west without power, in frost {% ref b:berjan3 %}, many of them for days and the last for about a hundred hours {% ref b:jan %}. The authorities treat it as arson; a letter claiming responsibility came from the far left {% ref x:tsp %}. Two fires have cost German customers more hours of darkness than all cyberattacks so far, which have cost them none that is documented. Cables, transformers and pylons stand in the open. And in Ukraine the difference is of another order: Russian missiles and drones destroyed or damaged 8.5 GW of capacity in the winter of 2025/26 alone, and in early February 2026 the average household was without power for almost twelve hours a day {% ref b:ukr %}.

<h2 id="spread" data-rail="Only Germany, or all?">Only Germany, or all of Europe?</h2>

So suppose the worst, whatever the cause: a large part of the German grid fails. Does the border hold?

**There is no switch at the border.** Germany is woven into the grid with dozens of AC lines to all sides. They have no special separating device that says "German problem, disconnect". What decides is the size and the speed of the disturbance, and it falls into one of four steps.

1. **Local.** A city or a region is cut off. For the European frequency this is noise. Berlin in January 2026, Ukraine in 2015. *Only the affected region is dark.*
2. **Up to about 3 GW at once.** This is what the common reserve is made for. The frequency dips by a few tenths of a hertz at most and settles within a fifth of a hertz of the target, plants from Portugal to Turkey add a little, and no customer notices. Here the connection is pure **protection**.
3. **Ten gigawatts or more at once.** At 49.0 Hz automatic load shedding starts, and it starts **everywhere in continental Europe**, because the frequency is the same everywhere. Customers in France, Poland and Italy are cut to save a grid that failed in Germany. In the [simulator](#gr-freq) 10 GW lost in the whole area trigger one step of load shedding out of six; if Germany had to bear a loss of 15 GW alone, it would take four. A step always cuts a fixed share of the load, so more customers may lose power than was strictly necessary.
4. **The flows tear the network.** If the loss is unevenly spread, power rushes in from all sides, lines overload, and the area **splits** along the weakest lines, as in 2006. Parts with a surplus speed up, parts with a deficit slow down, and each has to save itself. Some will manage and some will not.

The answer is therefore: **neither only Germany nor all of Europe.** A disturbance of this size would probably be felt on the entire continent for minutes, would take parts of the neighbouring countries with it, and would leave other parts standing. Which ones depends on the flows in that minute. Portugal shared Spain's fate in 2025, because it hangs on Spain. France, connected by a few lines, cut the link and carried on; about ten gigawatts of load shed in Spain had not been enough to hold the rest.

Behind a direct-current link things are different. **Great Britain, Ireland and the Nordic countries** would not be pulled down, since the cables do not transmit frequency. They would lose an import or an export of a few gigawatts, which hurts but is planned for.

**How likely is step four?** ENTSO-E has simulated what happens if the area splits. Its warning criterion is a frequency that changes faster than one hertz per second in both halves, since then the automatic defences may not act in time and there may be no healthy neighbour left to help. In scenarios for 2040 more of the possible splits exceed it than in those for 2030, unless something is done, because there is less rotating mass and more power is travelling further {% ref c:pi2 c:pi %}. These are numbers about scenarios, and no forecasts. The recommended remedies are the ones already mentioned: synchronous condensers, grid-forming batteries, limits on the largest flows. The final report of the study appeared on 4 December 2026 {% ref x:inertia26 %}.

Nobody can say how much would have to fail for all of continental Europe to go dark at once. It has never happened in the seventy years of the interconnected grid. No published study gives a reliable threshold, and I would distrust an article that names one.

<h2 id="defence" data-rail="The defence">What is being done about it</h2>

**Physics first.** The best protection against a hacked control room is a grid that survives the loss of any control room: local protection, local governors, spare transformers, and people who can operate a substation by hand. All of it also helps against storms.

**Duties.** § 5c of the Energy Industry Act obliges operators of grids and plants, and since the last reform also providers of digital energy services, to protect the systems needed for safe operation, starting with procurement; the regulator and the Federal Office for Information Security write the catalogue of requirements {% ref c:ger3 %}. The European **NIS2** directive, German law since 6 December 2025 {% ref c:ger6 %}, extends registration and reporting duties to many more companies: a first warning within 24 hours, a report within 72 {% ref c:nis %}. A European **network code for cybersecurity** covers cross-border electricity flows {% ref c:ncc %}. The **KRITIS umbrella act**, in force since 17 March 2026, is the first federal law on the physical protection of critical infrastructure across sectors. The ordinance that says who is covered was still pending in December {% ref c:ger5 %}.

**Radio that survives.** German network operators are building their own mobile network at 450 MHz for control and crisis communication, with batteries designed for at least 72 hours {% ref c:tele %}. In Spain the failing telephones cost hours.

**Suppliers.** Lithuania bars remote control from states it regards as a threat for plants above 100 kW {% ref c:lt %}. Since November 2026 the EU no longer funds projects with inverters from high-risk suppliers, with exceptions {% ref c:invc %}. A general ban does not exist. The more interesting idea is technical: devices should receive orders only through a secured channel, change their output gradually and not all at the same second, and keep running sensibly when the server is silent.

**Honesty about the gap.** Grid operators are well protected, small municipal utilities less, and owners of a solar roof do not know that they are part of the question.

{: .da-bridge}
Suppose all of this fails and a large area is dark. Then the longest part of the story begins.
