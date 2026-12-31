<p class="da-part">Part III<strong>Grids around the world</strong></p>

<h2 id="fifty-sixty" data-rail="50 or 60 hertz">Fifty hertz, sixty hertz and one country with both</h2>

{% include gr-map.html file="grid-article/map_world.svg" title="Two frequencies divide the world" wide=true caption="Household supply by country. Where a country uses both or has regional exceptions, the map shows the more common one. The voltage ranges are rough: Brazil has 127 and 220 V side by side, South Korea has 60 Hz with 220 V." %}

There is no deep reason for either number. In the 1880s and 1890s every manufacturer had its own, and those that sold the most machines set the standard. Fifty hertz spread through Europe with the products of the German company AEG {% ref p:lv %}, sixty through North America with those of Westinghouse {% ref p:history %}. The often repeated story that AEG chose 50 because it is a "round" number is hearsay {% ref p:lv %}. At 40 Hz lamps flicker visibly, and at much higher frequencies the losses in lines and iron grow, so both choices sit in the sensible range.

Once chosen, a frequency can hardly be changed, because every motor, clock and transformer in the country depends on it. **Japan** shows what that means. Tokyo bought its first machines from Germany and Osaka from the United States, so the east runs at 50 Hz and the west at 60 {% ref p:japan-hz %}. The two halves can only help each other through converters. When the tsunami of 2011 knocked out power plants in the east, the west had power to spare and only 1.2 GW of converters to send it through. Today there are 2.1 GW, and 3 GW are planned, now for 2031 {% ref p:fc %}, in a country whose summer peak is around 159 GW {% ref p:japan %}. **Saudi Arabia** (60 Hz) and its Gulf neighbours (50 Hz) are joined in the same way {% ref x:gccia %}, and at the **Itaipu** dam between Brazil and Paraguay ten generators turn at one speed and ten at the other {% ref p:itaipu %}.

<h2 id="areas" data-rail="The great machines">The great machines</h2>

What matters more than the frequency is how many people share one. The table lists the largest synchronous areas and a few small ones for comparison.

| Area | Frequency | Peak demand | Remarks |
|---|---|---|---|
| China | 50 Hz | above 1,550 GW for the whole country, August 2026 {% ref x:china %} | several areas: six regional grids by official plan {% ref p:china %}, with many direct-current lines between them |
| Eastern Interconnection, North America | 60 Hz | about 556 GW (sum of regional peaks) {% ref p:eastern %} | from Florida to the prairies of Canada |
| Continental Europe | 50 Hz | roughly 500 GW (estimate) {% ref e:peak %} | about 30 countries, over 400 million customers {% ref e:baltic %} |
| India | 50 Hz | 271 GW, 2026 {% ref p:india-review %} | one national machine since 31 December 2013 {% ref p:india-sync %} |
| Western Interconnection, North America | 60 Hz | 168 GW, July 2024 {% ref p:west-pop %} | from British Columbia to Mexico |
| Russia | 50 Hz | 166 GW, December 2025 {% ref p:russia %} | without the other countries on the same grid |
| Brazil | 60 Hz | 112 GW, 14 December 2026 {% ref x:brazil %} | long lines from Amazon dams |
| Texas (ERCOT) | 60 Hz | 91 GW, July 2026 {% ref p:texas %} | an island by political choice |
| Nordic countries | 50 Hz | 66 GW, January 2019 {% ref x:nordic %} | without western Denmark |
| Great Britain | 50 Hz | 47 GW, January 2026 {% ref p:gb %} | a true island |
| Eastern Australia | 50 Hz | 34 GW, January 2026 {% ref p:nem %} | thousands of kilometres of coast on a string |
| Ireland | 50 Hz | 7.5 GW, January 2025 {% ref p:irl %} | small, with a great deal of wind |

Size buys two things. A large area barely notices the loss of one power plant, and its members can share reserves. It costs one thing: a disturbance can travel further. Every region has made its own trade.

<h2 id="countries" data-rail="Six designs">Six designs, six sets of problems</h2>

**The United States** has no national grid. It has three main interconnections that run independently of each other, joined by small direct-current links. Inside the eastern and western ones, regional organisations run the network and the market in much of the country, while in the south-east and much of the west the utilities do so themselves. The federal regulator FERC oversees interstate transmission and wholesale markets {% ref p:ferc %}, a body called NERC writes binding reliability rules {% ref p:nerc %}, and each state regulates its own utilities {% ref p:doe-grid %}. A line that crosses three states needs permission from all of them. That is one reason why long lines are rare.

**Texas** keeps its grid inside the state, which keeps most federal regulation out {% ref p:ercot-market %}. The price of that independence came due in February 2021, when gas wells, pipelines and power plants froze at once and hardly any help could be imported. More in [the chapter on other blackouts](#others).

**China** puts its power plants where the coal, sun and water are, in the west and north, and its factories on the coast. To connect them it has built lines at 800 kV and above that exist almost nowhere else. The grid is state-owned, by two companies {% ref p:cn-reg %}, and is planned from the top down. Reported losses are the lowest of the large countries, about 3 % {% ref p:wdi %}.

**India** joined its five regional grids into one machine step by step, the last one at the end of 2013. In July 2012, with the integration nearly complete, the largest blackouts in history by number of people hit it on two days in a row. Demand is growing fast. Supply averaged 22.6 hours a day in rural areas in the last fiscal year {% ref p:india-review %}, and about 14.5 % of the electricity is lost between plant and meter {% ref p:wdi %}, part of it to theft and unmetered use.

**South Africa** showed what happens when the problem is power plants, not wires. For years the utility Eskom had too few that worked, and to save the grid it switched off districts in rotation, by published timetable. This is **load shedding** as a way of life. In December 2026 it reported 587 days in a row without it {% ref p:eskom %}.

**Australia** strings its cities along a coast. The eastern grid is long and thin, with few links between states. If one link opens, a state is on its own within a second. South Australia went dark that way in 2016. It now has some of the world's largest batteries and synchronous condensers, and operates with very high shares of wind and sun.

<h2 id="last-mile" data-rail="The last mile">The last hundred metres</h2>

The differences continue up to the socket. A **European** street is fed from one transformer of a few hundred kilowatts, with a three-phase 230/400-volt cable to which dozens or hundreds of homes are connected {% ref p:lv %}. Why the same cable gives [both 230 and 400 volts](/blog/2026/power-plants/#socket) is explained in the article on power plants. In **North America** 7,200 or so volts run along the street on poles, and a grey can on every few poles serves six to ten customers {% ref p:customer %} with a single phase, split into 120 volts for lamps and 240 for the dryer {% ref p:split %}. The low voltage cannot carry power far, so the transformer has to come close.

Neither is wrong. The European way needs fewer transformers and gives every house three phases, enough for a strong car charger. The American way is cheap for scattered houses. What makes the visible difference is burial. About 84 % of all German circuits are cables, counting every voltage level {% ref p:german-cables %}; in the United States some 18 % of distribution lines were underground in 2009, the last broad count {% ref p:eia-ug %}. Trees, ice and hurricanes do the rest.

{% include gr-fig.html src="grid-article/media/saidi.webp" title="Minutes without power per year" wide=true caption="Average per customer. The definitions differ: Germany leaves out planned cuts and force majeure, France exceptional events, Britain cuts under three minutes. The US value is shown without and with major storms, the Australian one contains them. Good for the order of magnitude, not for ranking neighbours. Sources: Bundesnetzagentur and expert commission, OCCTO, Ofgem, Enedis, EIA, AER." %}

A German customer was without power for about 10.5 minutes in 2025 {% ref e:expert %}, an American for a little over two hours, and more than four with storms {% ref p:eia %}. Nearly all of these minutes come from the distribution grid: an excavator, a storm, a failed joint. The great blackouts of the coming chapters hardly show in the statistics of a normal year. They are a different kind of event, with a different cause.

{: .da-bridge}
Among all these machines the European one is unusual. It is one physical object with dozens of owners, and no one in charge of all of it.
