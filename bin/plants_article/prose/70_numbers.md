<p class="da-part">Part<strong>How many, how big, where</strong></p>

<h2 id="numbers" data-rail="The world">What the world has built</h2>

Two numbers describe a power plant, and most confusion about electricity comes from mixing them up. **Capacity** is how fast it can deliver at full power, in megawatts (MW) or gigawatts (GW, a thousand megawatts). **Generation** is what it did deliver over a year, in terawatt-hours (TWh, a billion kilowatt-hours). A car with a top speed of 200 km/h does not travel 200 km every hour of the year. The ratio of the two is the **capacity factor**: the share of the year the plant would have needed at full power to make what it made.

At the end of 2025 the world's plants added up to about 10,200 GW, and in the course of that year they made 31,985 TWh {% ref gEmber %}. Here is how both split up. The last column is calculated from the other two, with the capacity taken in the middle of the year (own calculation).

| Kind | Capacity, end of 2025 (GW) | Generation in 2025 (TWh) | Share of generation | Capacity factor |
|---|---:|---:|---:|---:|
| Coal | 2,242 | 10,597 | 33 % | 55 % |
| Gas | 2,088 | 6,911 | 22 % | 38 % |
| Hydro | 1,296 | 4,459 | 14 % | 40 % |
| Solar | 2,391 | 2,875 | 9 % | 15 % |
| Nuclear | 407 | 2,805 | 9 % | 79 % |
| Wind | 1,291 | 2,703 | 8 % | 25 % |
| Bioenergy | 131 | 654 | 2 % | 58 % |
| Oil, other | 349 | 981 | 3 % | 32 % |

Data: Ember {% ref gEmber %}; hydro without pumped storage. Its 1,296 GW of hydropower is a little more than the 1,269 GW in the part on [water](#water), which comes from the International Hydropower Association, a separate count. Other collectors arrive at slightly different values. The World Nuclear Association gives 2,702 TWh and a capacity factor of 83.7 % for nuclear power, because it leaves out what the plants use themselves and corrects for reactors that stood still for the whole year or were new.

Read the solar and the nuclear line together. The world has almost six times as much solar capacity as nuclear capacity, and the two made nearly the same amount of electricity. A reactor runs day and night. A solar panel has nights, clouds and winters. Neither number is wrong, but anyone who compares gigawatts of solar with gigawatts of nuclear power compares a top speed with a top speed, and forgets the distance travelled.

Coal is the largest source, and it has stopped growing. In 2025 coal plants made 10,597 TWh after 10,647 the year before, while solar alone added 670 TWh {% ref gEmber %}. That solar increase is more than Germany generates in a year. The chart below lets you go through this for 36 countries and regions.

@@FIG id="plants-numbers-gen" js="generation" kind="to explore" title="What makes the electricity, country by country, since 2000" h="520" caption="Pick a country, then change between terawatt-hours and shares. Compare France after 2000, China after 2010 and the United Kingdom after 2012. Annual generation by kind; the last year is 2025. Source: Ember, yearly electricity data (CC BY 4.0)."@@

A few patterns are worth looking for. **China** makes 10,506 TWh, a third of all electricity in the world and more than the United States, the EU and India together. More than half of it comes from coal. The **United States** has moved from coal to gas: 40 % gas, 17 % nuclear, 16 % coal. **India** makes 70 % of its electricity from coal {% ref gEmber %}.

{: .da-bridge}
Those are sums over whole countries. Behind them stand single plants, some the size of a garage roof and some the size of a town.

<h2 id="numbers-plants" data-rail="Number and size">How many plants, and how big they are</h2>

Nobody has a complete list of the world's power plants. The best open one that covers all kinds is the Global Power Plant Database of the World Resources Institute. It was last updated in 2021 and holds 34,936 plants in 167 countries and territories with 5,707 GW {% ref gWri %}. That was roughly three quarters of the capacity of the time. It misses many small plants, almost every rooftop and much of what China has built since. For the question of typical size it still works well.

@@FIG id="plants-numbers-size" js="size" title="Number and size of plants by kind" h="430" caption="Switch between the number of plants, their mean size and their total capacity. The order turns almost upside down. Source: World Resources Institute, Global Power Plant Database v1.3, state of 2021 (CC BY 4.0); own evaluation."@@

The database counts 10,665 solar farms with a mean size of 18 MW, and 195 nuclear plants with a mean of 2,092 MW. One average nuclear plant therefore has the capacity of 118 average solar farms, and after the capacity factor is taken into account it makes as much electricity as several hundred. The mean coal plant has 844 MW, the mean gas plant 373 MW, the mean hydro plant 147 MW {% ref gWri %}.

Mean values hide something, though. For hydropower the mean is 147 MW and the **median**, the plant in the middle when all are lined up by size, only 20 MW {% ref gWri %}. A few giants pull the mean up. Dams are built for the valley they stand in, so they come in every size. Coal and nuclear plants are built around large standard machines, because a big boiler loses less heat per kilowatt-hour than a small one and a big reactor needs hardly more staff.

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

Source: Wikipedia's list, which rests on operator data {% ref gWiki %}. The Japanese plant Kashiwazaki-Kariwa is larger than Kori on paper, with 7,965 MW. After Fukushima all its reactors stood still. One of the seven has been back in commercial operation since 16 April 2026 {% ref gAns %}. The solar and wind entries are clusters of many separate parks with one name, so they are not quite the same kind of thing as one dam.

@@FIG id="plants-numbers-map" js="worldmap" kind="map" title="Where the power plants of the world stand" h="560" caption="One dot per plant of 80 MW and more, area by capacity. Filter by kind and size, zoom in, touch a dot. The database is from 2021: plants built since then are missing, above all in China, and closed ones are still shown, among them the last German reactors. Source: World Resources Institute, Global Power Plant Database v1.3 (CC BY 4.0)."@@

Switch the kinds on one at a time and you see geology and history. Coal plants crowd the coalfields and coasts of eastern China, India and the American Midwest. Hydropower follows mountains and big rivers: the Alps, Norway, the Andes, the upper Yangtze. Nuclear plants stand on coasts and large rivers of rich countries, because they need cooling water and money. Gas is found almost anywhere, since a pipeline or a tanker can bring it.

{: .da-bridge}
The map is five years old, and in those five years one country has built more than all others together.

<h2 id="numbers-china" data-rail="China">China: everything at once</h2>

China has 3,727 GW of power plants, more than a third of the world's {% ref gEmber %}. In 2025 alone it added 533 GW net, meaning new plants minus closed ones. That is almost 1.5 GW a day, or one and a half Datteln-size coal plants every day in capacity. The EU added 68 GW, India 50 GW, the United States 39 GW {% ref gEmber %}.

@@FIG id="plants-numbers-added" js="added" kind="to explore" title="What China, the EU, the United States and India added each year" h="500" caption="Net change in capacity in gigawatts, new plants minus closed ones. All four share one scale; switch between all kinds and a single kind. The bar for solar in China in 2025 is higher than all plants of all kinds added in the other three together. Source: Ember, yearly electricity data (CC BY 4.0); differences between years: own calculation."@@

Of these 533 GW, 315 GW were solar, 119 GW wind and 70 GW coal {% ref gEmber %}. In 2026 the solar boom cooled down after China changed the way new solar farms are paid. From January to November about 142 GW were added, 48 % less than in the same months of 2025, along with 83 GW of wind {% ref gTaiyang %}. At the end of November the country had 1,344 GW of solar, about 720 GW of wind and 4,200 GW in total {% ref gMercom %}.

### Coal plants: new ones every week

In 2025 China brought 78 GW of new coal plants into operation, the most in a decade. Among them were 52 units of 1 GW or more {% ref gCreaB %}. The whole world opened 97 GW that year, so four fifths of it was Chinese {% ref gBoom %}. Seventy-eight gigawatts in 52 weeks are 1.5 GW a week.

These plants come from decisions made three years earlier. In 2021 and 2022 several provinces ran short of electricity, and the authorities answered with a wave of permits {% ref gCreaB %}. The figure shows that wave moving through: permits first, then construction, then operation.

@@FIG id="plants-numbers-coalpipe" js="coalpipe" title="Coal power in China: permitted, started, finished" h="400" caption="Gigawatts of coal power per year. The peak in permits in 2022 and 2023 becomes a peak in construction starts in 2023 and 2024 and in finished plants in 2025. Values for 2025 as printed in the report; earlier years read off its chart, so they are good to about 2 GW. Source: CREA and Global Energy Monitor, February 2026; own reading."@@

The first half of 2026 brought another 30 GW, 43 % more than the first half of 2025, and work began on 25.4 GW. New permits fell to 8.6 GW. About 204 GW were under construction in the middle of the year, and only 2.7 GW were closed in those six months {% ref gCreaA %}. The operating fleet had 1,263 GW {% ref gCreaA %}, more than half of the coal capacity of the world.

Why build coal plants beside the largest solar programme in history? The official answer is **backup**: coal should fill the gaps when wind and sun are weak. Part of the numbers fits. In 2025 China had 6 % more coal capacity than a year before and made 1.2 % less electricity with it {% ref gBoom %}. The average plant ran for only about 2,000 hours in the first half of 2026, out of 4,344 {% ref gCreaA %}. But the authors of the same report point out that these plants have long-term contracts that pay them to run. They estimate that 26 % of the possible wind and solar electricity went unused in that half-year, counting reported and unreported losses {% ref gCreaA %}. That is their estimate, and official figures are lower. In the first half of 2026 coal generation also rose again, by 3.4 % {% ref gCreaA %}.

### Coal mines: 4,000 of them

A coal plant is a customer of a mine. China has about **4,000 coal mines**, after years in which small ones were closed, and the large ones hold 85 % of the capacity {% ref gXinhua %}. Together they bring up about 4.85 billion tonnes a year {% ref gXinhua %}. The average mine thus delivers about 1.2 million tonnes a year. The example plant of 1,000 MW from the part on [coal](#coal) burns 7,700 tonnes a day at full power, or 2.8 million tonnes in a full year without a pause. It would need more than two average Chinese mines (own calculation).

The totals differ a little between sources. The International Energy Agency gives 4.71 billion tonnes for 2025 {% ref gIea %}, the Chinese figure for large companies alone is 4.83 billion {% ref gCaixin %}. They do not count exactly the same companies and the same kind of coal, raw or washed. By either figure China mines more than half of the world's coal {% ref gCnyes gIea %}.

New mines are planned as well. Global Energy Monitor lists proposed mines with 1,321 million tonnes a year in China, more than half of the world's total. Of these, 557 million tonnes a year are already under construction or in trial operation {% ref gDig %}. What opened in 2025 was little by comparison: 113 million tonnes a year in the whole world, the lowest value in a decade {% ref gDig %}. About 15 % of the Chinese plans belong to chemical plants that make plastics and fuels from coal {% ref gDig %}, so coal mining would not end with the last coal plant.

### Nuclear and hydro

China has 66 operable reactors with 66 GW, and **41 under construction with 47 GW**. The world has 445 operable reactors and 81 under construction, so half of all building sites are Chinese {% ref gWna %}. The United States still has the most reactors, 94, and none under construction in this count {% ref gWna %}. China's five-year plan aims at 110 GW by 2030 {% ref gWnaChina %}. All that still gives only 5 % of its electricity, 485 TWh in 2025 {% ref gEmber %}.

In hydropower, Global Energy Monitor counts 247 GW under construction in China, two thirds of what it already operates {% ref gGipt %}. Most of it is **pumped storage**, which stores electricity and does not add any. How that works is told in the part on [water](#water). In July 2025 work began on the lower Yarlung Tsangpo in Tibet, a chain of five stations for 1.2 trillion yuan, about 167 billion dollars {% ref gBloom gNbc %}. It is planned for about 60 GW {% ref gScmp %} and 300 TWh a year {% ref gRfa %}, more than all power plants in Spain make. It should start in the 2030s. India and Bangladesh lie downstream and are worried about the water.

{: .da-bridge}
China builds the most, but it is not alone. The other large builders have made quite different choices.

<h2 id="numbers-build" data-rail="Who builds what">Who else is building what</h2>

The Global Integrated Power Tracker of Global Energy Monitor follows single projects. This is what was physically under construction in its September 2026 edition {% ref gGipt %}. It leaves out rooftop solar and small plants, so its solar figures are far below the national totals.

| Under construction (GW) | China | India | United States |
|---|---:|---:|---:|
| Coal | 204 | 41 | 0 |
| Oil and gas | 24 | 0 | 52 |
| Nuclear | 43 | 7 | 1 |
| Hydro, with pumped storage | 247 | 25 | 0 |
| Wind | 213 | 26 | 17 |
| Solar farms | 236 | 99 | 23 |

**India** looks like China ten or fifteen years ago, with a difference: it has cheap solar panels from the start. In 2025 it opened 10 GW of coal plants {% ref gBoom %}, and in the financial year to March 2026 a record 44.6 GW of solar and 6 GW of wind {% ref gIndia %}. Like China, it had more coal capacity at the end of 2025 than at the start and made less electricity from it, 2.9 % less {% ref gBoom %}.

The **United States** builds gas plants, solar farms and batteries. Developers planned to connect 86 GW in 2026, a record if all of it was finished: 43.4 GW solar, 24 GW batteries, 11.8 GW wind and 6.3 GW gas {% ref gEia %}. The year before it had been 53 GW {% ref gEia %}. These are power figures. A battery of 1 GW can deliver as much as a power plant, but only for a few hours, and then it has to be filled again. No coal plant is under construction.

{: .da-bridge}
Europe builds less, because it needs hardly more electricity than twenty years ago. It mostly replaces, and every country does so from a different starting point.

<h2 id="numbers-europe" data-rail="Europe">Europe: one grid, thirty recipes</h2>

The EU made 2,797 TWh in 2025. Nuclear power was the largest single source with 23 %, wind and gas had 17 % each, solar 13 %, hydro 12 % and coal 9 % {% ref gEmber %}. Hardly any country looks like that average.

| Country, 2025 | Generation (TWh) | First source | Second | Third |
|---|---:|---|---|---|
| France | 574 | nuclear 68 % | hydro 10 % | wind 9 % |
| Germany | 497 | wind 27 % | coal 21 % | solar 18 % |
| United Kingdom | 294 | gas 31 % | wind 29 % | biomass 14 % |
| Spain | 288 | solar 22 % | gas 22 % | wind 20 % |
| Italy | 265 | gas 47 % | solar 17 % | hydro 16 % |
| Poland | 173 | coal 51 % | gas 14 % | wind 14 % |
| Sweden | 170 | hydro 40 % | nuclear 27 % | wind 23 % |
| Norway | 161 | hydro 90 % | wind 8 % | gas 1 % |
| Austria | 73 | hydro 52 % | solar 14 % | gas 12 % |
| Denmark | 33 | wind 57 % | biomass 21 % | solar 14 % |

Data: Ember {% ref gEmber %}.

Three things explain most of the table. The first is **landscape**: Norway and Austria have mountains and rain. The second is **what lies in the ground**: Poland has coal, and the United Kingdom had coal and then North Sea gas. The third is **one political decision that lasts fifty years**: France chose nuclear power after the oil crisis of 1973, and most of the reactors from then are still running. A power plant outlives the government that ordered it, often by decades.

These countries share one grid that hums at one frequency, apart from the British Isles, the Nordic countries and a few islands, which are connected by direct-current cables. They can help each other out, and they do so all day long. The older post on the German market shows [how that trade works](/blog/2026/german-energy-market/#europe).

{: .da-bridge}
Germany sits in the middle of this grid, and it has one of the most detailed registers of power plants in the world. So we can look at it almost machine by machine.

<h2 id="numbers-germany" data-rail="Germany">Germany, plant by plant</h2>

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

Data: solar and wind, gross capacity, end of November 2026 {% ref gEestat %}. All others: list of power plants, net capacity, 5 November 2026, which names units at sites from 10 MW and adds up smaller ones by state {% ref gKwl %}. Pumped storage includes 3.6 GW in Austria and Luxembourg, and hydro 0.85 GW in Austria and Switzerland, that are connected directly to the German grid {% ref gKwl %}. The end of nuclear power is told [above](#nuclear-germany).

**A register entry is a machine or an installation, and rarely a whole power plant.** Six and a half million solar installations sounds like a revolution of its own, and for the most part they are roofs and balconies. The average one has 20 kW. The 34 lignite units stand at only a dozen or so sites, and the 20 largest of them make up 97 % of the capacity {% ref gKwl %}.

So a few very large machines work beside millions of small ones. That changes the job of the grid. It was built to carry electricity from a few hundred points outwards, and now has to collect it from millions of roofs as well.

@@FIG id="plants-numbers-de" js="demap" kind="map" title="Germany's power plants by kind" h="640" caption="Switch the kinds on and off. Fuel, water and battery plants: units of 10 MW and more, added up per site, drawn at the centre of their postcode, reserve plants included. Wind and solar: added up in squares of about 14 km; solar only from 1 MW, so the millions of roofs are missing. Source: Marktstammdatenregister, Bundesnetzagentur, 31 December 2026 (data licence dl-de/by-2-0); postcodes: GeoNames (CC BY 4.0); own evaluation."@@

### The biggest ones

The largest German power stations all burn lignite. **Boxberg** in Lusatia has 2,470 MW in four units, **Niederaussem** west of Cologne 2,235 MW, **Neurath** close by 2,120 MW in two, and **Jänschwalde** in Brandenburg 2,000 MW including a unit that is being closed. **Lippendorf** near Leipzig has 1,782 MW and **Schwarze Pumpe** 1,510 MW {% ref gMastr %}. Neurath F and G, with 1,060 MW each, are the largest single units in the country, just ahead of the hard-coal unit Datteln 4 with 1,052 MW {% ref gKwl %}.

The largest hard-coal station is the Grosskraftwerk Mannheim with 1,958 MW, part of it in reserve. The largest gas station is Emsland in Lingen with 1,877 MW in three blocks {% ref gKwl %}, and the largest pumped-storage plant inside Germany is Goldisthal in Thuringia with 1,060 MW, or 1,052 MW net {% ref gMastr %}. The largest single solar entries have 144 MW each, two parks in Märkisch-Oderland, east of Berlin {% ref gMastr %}. A solar park of that size makes in a year about as much as Neurath F at full power in six days (own calculation, with 1,000 full-load hours).

### Why they stand where they stand

Four rules explain the map.

- **Lignite cannot travel.** Half of it is water, so hauling it far would mean hauling water. The plants stand beside the pits: 5.9 GW in the Rhineland, 7.3 GW in Brandenburg and Saxony, mostly in Lusatia, and 1.0 GW in Saxony-Anhalt {% ref gKwl %}. The part on [lignite](#lignite) shows what that means for the machine.
- **Hard coal travels by ship.** The plants line the Rhine, the Neckar, the Main, the canals of the Ruhr and the coast. The old mines of the Ruhr and the Saar have closed, the last one in 2018, but the plants stayed where the customers and the water are.
- **Wind power wants the north.** Lower Saxony has 14.5 GW on land, Schleswig-Holstein 10.2, North Rhine-Westphalia 10.1 and Brandenburg 9.7. Bavaria, the largest state, has 2.9 {% ref gKwl %}. North of the 52nd parallel, which passes just south of Hanover and Berlin, stands about 62 % of all German wind power, land and sea together {% ref gMastr %}.
- **Solar power wants the south, and roofs.** Bavaria alone has 31.4 GW, Baden-Württemberg 14.7, North Rhine-Westphalia 14.3 and Lower Saxony 10.7 {% ref gKwl %}. The south gets more sun and has many farms with large barns.

This is also the origin of the German grid problem: the wind is in the north, much of the industry in the south and west, and the lines between them are too few. The older post describes [what that costs](/blog/2026/german-energy-market/#redispatch).

{: .da-bridge}
One group on this map is meant to disappear by law. It is already smaller than the map suggests.

<h2 id="numbers-exit" data-rail="Coal exit">The coal exit, where it stands</h2>

In 2020 Germany decided to stop making electricity from coal by 2038 at the latest {% ref gKvbg %}. The hard-coal plants were bought out by auction: seven rounds, 41 plants, 10.7 GW {% ref gKohle %}. For lignite the law sets a date for each unit.

According to the register, coal units with 14.3 GW were closed for good between 2020 and the autumn of 2026: 6.3 GW of lignite and 8.0 GW of hard coal {% ref gKwl %}. The two largest steps came in 2021 and in 2024. What is still in the market is 14.3 GW of lignite and 7.6 GW of hard coal.

Then there is the third group, and it is the reason why sources disagree by several gigawatts. Another 7.4 GW of hard coal is in **reserve** {% ref gKwl %}. Those plants no longer sell electricity. They are kept ready, and paid for it, in case the grid needs a push in the right place on a windy day with full lines, or in an emergency. Counting them, Germany has about 28 GW of coal, which is the figure of Global Energy Monitor and still the largest coal fleet in the EU {% ref gBoom %}. Without them it is about 22 GW.

For 2029 the agency again did not have to order any closure, because more plants had left on their own than the law demanded {% ref gKohle %}. The reason is money. A coal plant pays for the coal and for a permit for every tonne of carbon dioxide, and on many days of the year the electricity price does not cover that. The market post explains [who gets to run](/blog/2026/german-energy-market/#merit).

{: .da-bridge}
A plant in the register may stand still for months. What really counts is who carries the load hour by hour.

<h2 id="numbers-cover" data-rail="Who carries the load">Who carries the load</h2>

The **load** is what Germany draws from the grid at this moment. In 2026 it was 54 GW on average. The lowest value was 33.6 GW, early on the morning of Whit Sunday, 24 May, and the highest 78.4 GW, on 3 February at a quarter to six in the evening {% ref gEc %}. In every one of those moments the same amount had to be fed in.

Here is how much of the year's load each kind covered between 1 January and 27 December 2026, compared with its share of capacity in the table above:

| Kind | Generation (TWh) | Compared with the load |
|---|---:|---:|
| Wind on land | 110.9 | 23.8 % |
| Solar | 78.3 | 16.8 % |
| Lignite | 69.1 | 14.8 % |
| Gas | 61.3 | 13.2 % |
| Biomass and waste | 45.9 | 9.8 % |
| Hard coal | 30.5 | 6.5 % |
| Wind at sea | 29.3 | 6.3 % |
| Hydro, without pumped storage | 13.9 | 3.0 % |
| Oil and other gases | 8.3 | 1.8 % |

Data: Fraunhofer ISE, Energy-Charts {% ref gEc %}, added up from quarter-hour values (own calculation, preliminary). The load was 466 TWh. The lines do not add up to it exactly, because load and generation are measured separately and factories that supply themselves are only partly included. Solar power used in the house that makes it is missing too.

Now compare capacity and work. Lignite has about a tenth of the capacity of solar and made almost as much electricity. A gigawatt of lignite worked about 4,800 hours, a gigawatt of solar about 600 in this count, and between 700 and 800 when the solar power that never reaches the grid is included. On the other hand the sun sends no bill for fuel.

The yearly average hides the interesting part. Move through the year in the figure and look at single days.

@@FIG id="plants-numbers-day" js="day" kind="to explore" title="A German day in 2026: who carries the load" h="560" caption="Move the slider through the year or jump to a marked day. Each column is one hour, the black line is the load. Where the columns rise above the line, electricity flows abroad or into pumped storage. Hours in German winter time. Source: Fraunhofer ISE, Energy-Charts (CC BY 4.0); data to 27 December 2026, preliminary."@@

Two days show the range. On **24 October** the wind blew across the whole country, and wind and solar together made 51 GW on average over the day, a little more than the load of just under 50 GW. Germany exported 12 GW, and lignite ran at 2.3 GW. On **4 December** the air stood still under a grey sky. Wind and solar managed 3.4 GW, 5 % of a load of 65 GW. Gas plants delivered 19 GW, lignite 12, hard coal 6.5, and another 10.7 GW came from abroad {% ref gEc %}.

Both days belong to the same system with the same plants. In 459 hours of 2026 wind and sun made more than the whole country used, and in 550 hours less than a tenth of it (own calculation from {% ref gEc %}). This is why Germany keeps coal and gas plants with far more capacity than it needs on average, and why batteries are now built so fast.

**Imports** need a careful word. In 2025 Germany bought 76.2 TWh abroad and sold 54.3 TWh, a net import of 21.9 TWh {% ref gIse %}. In the first half of 2026 the balance was down to 1.3 TWh {% ref gIseH %}, and for the year to 27 December it was close to zero, with a slight surplus of exports of 1.7 TWh (own sum, preliminary) {% ref gEc %}. Net imports are not a sign that there were too few plants. Traders buy where electricity is cheapest at that hour. In summer that is often the solar power at home, and on a windless evening nuclear power from France or hydropower from Norway.

{: .da-bridge}
That closes the circle, from the magnet and the coil to 54 gigawatts on an ordinary day. What is worth keeping from it fits on one page.
