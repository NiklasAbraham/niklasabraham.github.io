<p class="da-part">Part IV<strong>Europe and Germany</strong></p>

<h2 id="europe" data-rail="The European machine">One machine from Lisbon to Istanbul</h2>

{% include gr-map.html file="grid-article/map_europe_sync.svg" title="The synchronous areas of Europe" wide=true caption="All countries in one colour turn in step. Brown lines are direct-current links, which carry power across a boundary without carrying the frequency; end points approximate, only links between areas are drawn. Morocco, Algeria and Tunisia are connected through the Strait of Gibraltar. Occupied Crimea is left uncoloured; it has been wired to the Russian grid since 2015 and 2016." %}

Continental Europe is one synchronous area with about 30 countries {% ref e:soc %}. A steelworks that starts an arc furnace in Duisburg slows generators in Portugal and Greece by an immeasurably small amount. Great Britain, Ireland and the Nordic countries are areas of their own. Denmark is split: the west runs with Germany, the east with Sweden.

The area has grown for seventy years, and its last two enlargements were political events. On **16 March 2022**, three weeks after the Russian invasion, Ukraine and Moldova were synchronised in an emergency procedure that had been planned for the following year {% ref e:ua %}. On **9 February 2025** at 14:05 local time Estonia, Latvia and Lithuania followed, a day after leaving the grid controlled from Moscow, having run as an island in between {% ref e:baltic %}.

**Who steers it?** Nobody, in the sense of one control room. Each transmission system operator (TSO) is responsible for balance and safety in its own area. The association **ENTSO-E**, 40 operators from 36 countries {% ref e:members %}, writes common rules and plans. Two operators watch over the frequency of the whole: **Amprion** near Cologne for the north {% ref e:north %} and **Swissgrid** for the south {% ref e:south %}. **Regional coordination centres** calculate from a year to an hour ahead where the network will be tight, but their results are recommendations. The last word, and the switch, belong to the national control room {% ref e:regions %}.

This works because of a simple bargain. Every operator promises to cover its own imbalance, to keep the network (n−1) secure, to hold its share of the common reserve, and to help its neighbours unless that would endanger itself. The promises are now European law.

<h2 id="germany" data-rail="The German grid">The German grid in numbers</h2>

{% include gr-map.html file="energy-article/map_grid.svg" title="Four operators and the corridors under construction" wide=true caption="From the first article: control areas shown by state, although the real borders cut through several states; end points of the direct-current lines approximate. SuedOstLink is due in 2027, SuedLink at the end of 2028." %}

Germany lies in the middle and has nine neighbours. Its network has just under two million kilometres of circuits {% ref e:monitor %}, enough to go around the Earth almost fifty times. Two thirds of it is the low-voltage network in the streets.

| Level | Voltage | Circuit length, 2025 | Run by |
|---|---|---|---|
| Extra-high | 380 and 220 kV | 38,600 km | 4 transmission operators |
| High | 110 kV | 96,000 km | regional distribution operators |
| Medium | 10 to 30 kV | 536,800 km | regional and municipal operators |
| Low | 0.4 kV | 1,304,900 km | regional and municipal operators |

Below the four transmission operators there are **842 distribution system operators** {% ref e:monitor %}, a number that surprises engineers from other countries. Some serve millions of people, some a single small town. Around 600,000 small transformer stations {% ref e:stations %} stand between them and the houses.

| Transmission operator | Area | Circuits | Owners in 2026 |
|---|---|---|---|
| TenneT Germany | North Sea to Bavaria | 14,702 km, with offshore {% ref e:ten-length %} | TenneT 28.9 %, German state 25.1 %, pension and wealth funds up to 46 % {% ref e:ten-sale %} |
| 50Hertz | the east and Hamburg | 10,708 km {% ref e:hz-length %} | Elia (Belgium) 80 %, German state 20 % {% ref e:hz-owners %} |
| Amprion | the west and south-west | 10,148 km {% ref e:am-length %} | insurers and pension funds 74.9 %, RWE and Apollo 25.1 % {% ref e:am-owners %} |
| TransnetBW | Baden-Württemberg | 3,111 km {% ref e:bw-length %} | EnBW 50.1 %, German state and a savings-bank group 24.95 % each {% ref e:bw-sw e:bw-sale %} |

The federal government bought its way in through the state bank KfW, last with TenneT in July 2026 for about €3.3 billion {% ref e:ten-sale %}. It bought its first share, in 50Hertz, in 2018, after China's State Grid had shown interest. With TenneT the motive was money: the Dutch state no longer wanted to pay for the expansion of the German grid.

**The problem of the map.** Wind power is made in the north and east, and much of the industry sits in the south and west. The lines between were built for a country in which power plants stood near the factories. On windy days the market sells more than the network can carry, and the operators have to correct it: plants before the bottleneck are turned down, plants behind it are turned up. This is **redispatch**, and since October 2021 it includes wind and solar plants under the same rules {% ref e:monitor %}.

{% include en-concept.html id="a04_redispatch" %}

**The repair.** The plan confirmed by the regulator on 10 December 2026 adds about 2,850 km of new lines and 2,250 km of reinforcements to what was already decided {% ref e:nep %}. The operators' estimate for everything until 2045, made before that decision, is €365 to 392 billion {% ref e:cost %}. The backbone is direct current. **Ultranet**, 340 km on existing towers, carried its first current in December 2026 {% ref e:ultra %}. **SuedOstLink** and **A-Nord** are due in 2027 {% ref e:east e:anord-date %}, and **SuedLink**, 700 km under the ground with 4 GW, at the end of 2028 {% ref e:sued-size e:sued %}.

**The queue.** A new kind of customer is waiting at the door. By autumn 2025 the four operators had 545 applications from large batteries with 211 GW together {% ref e:batt %}, almost three times Germany's peak demand of 74.8 GW {% ref e:monitor %}. Most will never be built. Since April 2026 the operators no longer serve whoever comes first but whoever is furthest along.

**The missing mass.** The [last nuclear plants](/blog/2026/power-plants/#nuclear-germany) closed in April 2023 {% ref e:exit %} and [coal is on the way out](/blog/2026/power-plants/#numbers-exit), and with them go inertia and voltage control. Three things replace them. **Synchronous condensers** are generators without a turbine. A **grid booster**, a battery of 250 MW under construction in Kupferzell, will step in for a failed line so that the lines beside it can be loaded more in normal operation {% ref e:boost %}. And since 22 January 2026 the operators pay a fixed price for inertia, from machines or from batteries that form the grid {% ref e:inertia %}. For high-voltage batteries above 10 MW that ability is mandatory since December 2026, with a transition period {% ref e:forming %}. What used to come free with every power plant now has a price.

<h2 id="rules" data-rail="Who regulates it">Who writes the rules</h2>

An electricity grid is a **natural monopoly**: nobody will lay a second cable into the same street to compete for customers. So the rules have to do what competition does elsewhere. They must keep the owner from charging too much, from favouring its own power plants, and from saving on maintenance. In Germany they come in four layers.

| Layer | Who | What it decides |
|---|---|---|
| European law | Parliament, Council, Commission | market rules, separation of grids from generation, technical **network codes** |
| European coordination | ACER, ENTSO-E | common methods, disputes between national regulators, ten-year plans |
| National law | Bundestag; Ministry for Economic Affairs | the Energy Industry Act (EnWG), expansion laws, crisis law |
| The regulator | Bundesnetzagentur | revenue and tariffs, access, network plan, approval of cross-state lines, security catalogue |
| Technical rules | VDE FNN | what a device must be able to do before it may be connected |

**Separation.** Whoever runs a transmission grid may not control power generation or sales; the law offers a few constructions for this {% ref e:enwg-8 %}. Distribution companies above a certain size need separate legal entities.

**Independence.** Until 2021 the German government told its regulator by ordinance how to calculate tariffs. The European Court of Justice ruled that this power belongs to an independent authority {% ref e:court %}. Since then the Bundesnetzagentur has been rewriting the system itself, and in December 2025 {% ref e:nest %} and December 2026 it adopted the core of it.

**The money.** A network operator does not set its price. The regulator sets the **revenue** it may earn: the efficient cost, plus a return on the capital, with a comparison between operators as pressure to save {% ref e:enwg-21 %}. Households with typical consumption paid 9.17 cents per kilowatt-hour for the network in 2026, a quarter or so of the price, and 14 % less than the year before {% ref e:monitor %}, because the federal budget covered €6.5 billion of the transmission cost {% ref e:grant %}. From 2029 a new tariff system applies, adopted three days before this article: large customers will book a capacity, pay for it, and pay extra when they exceed it {% ref e:agnes %}.

**The duties.** The law tells operators to run a safe, reliable network, to connect everyone on fair terms, and to expand it as needed {% ref e:enwg-11 e:enwg-17 %}. When security is at risk, § 13 gives the transmission operators an escalation ladder: first switching in their own network, then paid measures such as redispatch and reserves, and if that is not enough, orders to power plants and the disconnection of customers {% ref e:enwg-13 %}.

**The physics as law.** The European **System Operation Guideline** fixes what this article described as engineering {% ref e:sogl %}: a standard range of ±50 millihertz, a reserve for 3,000 megawatts, the (n−1) rule, and the voltage bands. The **Emergency and Restoration Code** demands a defence plan and a restoration plan from every country {% ref e:ncer %}. The **connection rules** prescribe how plants must behave. They have to stay connected between 47.5 and 51.5 Hz {% ref e:rfg %}. That sounds dry, and it is the most valuable lesson of 2006 in one sentence: back then many small plants switched themselves off at the first sign of trouble, and made it worse. For years, German solar roofs all disconnected at exactly 50.2 Hz. On a sunny day that would have taken several nuclear plants' worth of power away in one stroke, and hundreds of thousands of inverters had to be refitted {% ref e:legacy %}.

{: .da-bridge}
Rules are written after accidents. The next part looks at the accidents.
