<p class="da-part">Part<strong>Who trades with whom</strong></p>

<h2 id="trade" data-rail="What can be known">Nobody counts what one German company sells to another</h2>

When a machine leaves Stuttgart for Shanghai, a customs form is filled in and a statistician can read it. When the same machine leaves Stuttgart for Munich, nothing is reported to anyone outside the two companies and their tax office. There is no customs border inside Germany, so there is no trade statistic for it. **No open source lists the sales between German companies, and no official table gives the trade in euros between the 16 states.**

That sounds like a small gap. It covers most of the industrial economy. The national accounts say that German producers bought goods and services worth 3,538 billion euros from other German producers in 2023, while exports of all German goods and services came to 1,532 billion euros. {% ref eio %} So the trade that is watched closely, state by state and week by week, is less than half as large as the trade that is only known as one national sum.

What can be done is to look at the same network through several windows, each of which shows one side of it.

| Window | What it counts | Unit | Newest year | What it misses |
|---|---|---|---|---|
| Lorry survey of the Federal Motor Transport Authority (KBA) | goods loaded in one state and unloaded in another | tonnes | 2025 | lorries registered abroad {% ref ekba %} |
| Rail freight by region (Eurostat) | the same, by train | tonnes | 2020 | a few confidential cells {% ref erail %} |
| Inland ships (Eurostat) | the same, by barge | tonnes | 2025 | {% ref eship %} |
| Employment register | who lives in one state and works in another | people | 2024 | civil servants, the self-employed {% ref epend %} |
| Input-output table (Destatis) | which branch buys from which | euros | 2023 | where the buyer and seller are {% ref eio %} |
| Foreign trade by state | exports and imports of each state | euros | 2025, and 2026 to September | everything inside Germany {% ref eby25 eby26 %} |
| Company reports | single pairs of supplier and customer | euros or parts | 2025 | nearly all pairs |

**A tonne is not a euro.** A lorry with 25 tonnes of gravel may carry goods worth a few hundred euros. A lorry with 2 tonnes of car electronics may carry a million. Tonnes show who is tied to whom by roads, plants and habit. They say little about who earns the money. Every number below says which of the two it is.

There is a finer data set. The transport ministry's forecast for 2040 has goods flows from district to district for 2019. It is free of charge, but only under an agreement that forbids passing the data on, so it is not used here. {% ref evp %} Economists have used older data of this kind. Oliver Krebs of the University of Tübingen turned shipments between 402 districts in 2010 into an estimated table of trade in euros. {% ref ekrebs %} It is a model, with one more assumption at each step from tonnes to euros, and it is by now 16 years old.

One view is in euros and official: the branches. The next figure takes the German economy as 24 branches. Choose one and see what it needs and where its goods end up.

@@FIG id="e-sectors" js="sectors" kind="explorer" title="Who buys from whom, by branch" h="560" caption="Choose a branch. Left: what it buys from producers in Germany, with imports of the same goods in amber. Right: who takes its output. Billion euros in 2023 at basic prices, my grouping into 24 branches; trade counts only its margin. Source: Destatis, input-output tables 81511-02 and 81511-03."@@

Three things stand out. First, **the best customer of most branches is the branch itself**. Car makers and their suppliers bought 63 billion euros of car parts from inside Germany and another 42 billion from abroad in 2023. {% ref eio %} A gearbox goes from one car company to another before it becomes a car. Second, the car branch bought more electronics from abroad (19 billion euros) than from Germany (7 billion). Third, services are everywhere: engineers, software, temporary workers, lawyers and lorry drivers stand behind each product.

Per 100 euros of output, the car branch spent about 24 euros on imported goods and services in 2023, and about 23 euros were left as its own added value: wages, profit and wear of its machines. {% ref eio %} The rest went mainly to other German producers. That rest is the network this part is about.
{: .da-bridge}

Euros tell which branches are tied together; to see which places are, we have to follow the lorries.

<h2 id="states" data-rail="State to state">The map of ties: most goods stay close to home</h2>

German lorries moved 2,705 million tonnes inside Germany in 2025. {% ref ekba %} Add the train and the barge and the picture is clear: **about 72 percent of the tonnes never leave the state they were loaded in.** (I add lorries and ships of 2025 to trains of 2020, the last year with regions, so this is a rounded sum.) {% ref ekba erail eship %}

The reason is weight. Sand, gravel and stone make up more than a quarter of what lorries carry, and 91 percent of it stays inside one state. Nobody drives gravel 400 kilometres. For food, drink and wood the share is 65 percent, for machines and appliances 72 percent, for parcels, mixed loads and containers 64 percent. {% ref ekba %} The more a kilogram is worth, the further it can travel.

@@FIG id="e-states" js="states" kind="explorer" title="Goods and people between the 16 states" h="640" caption="Rows send, columns receive; dark means a lot. Choose what to count, then click a cell or a state. Dots mark cells the KBA calls less reliable, hatched cells are withheld because the sample is too small. The commuter table names seven states of residence only. SH Schleswig-Holstein, HH Hamburg, HB Bremen, NI Lower Saxony, MV Mecklenburg-Western Pomerania, BB Brandenburg, BE Berlin, ST Saxony-Anhalt, NW North Rhine-Westphalia, HE Hesse, TH Thuringia, SN Saxony, RP Rhineland-Palatinate, SL Saarland, BW Baden-Württemberg, BY Bavaria. Sources: KBA VD2 2025; Eurostat rail 2020 and inland waterways 2025; Bavarian statistical office, June 2024."@@

Between states, geography rules. The strongest pairs are neighbours:

| Pair of states | Million tonnes, both ways | Of which by lorry |
|---|---:|---:|
| Lower Saxony and North Rhine-Westphalia | 66.1 | 59.3 |
| Baden-Württemberg and Bavaria | 62.8 | 60.0 |
| North Rhine-Westphalia and Rhineland-Palatinate | 34.5 | 30.0 |
| Hesse and North Rhine-Westphalia | 31.4 | 29.3 |
| Baden-Württemberg and Rhineland-Palatinate | 30.7 | 28.1 |
| Hamburg and Lower Saxony | 30.5 | 18.5 |

Sources: {% ref ekba erail eship %}, my sums of lorries and barges in 2025 and trains in 2020. The first two pairs together carry about 15 percent of all tonnes that cross a state line. Look at Hamburg: more than a third of its exchange with Lower Saxony goes by train or barge, because a harbour works in blocks of thousands of tonnes.

### Who sends more than it gets

In tonnes, Saxony-Anhalt sends 63 million tonnes to other states and receives 51 million. Hamburg sends 56 and receives 45: much of this has just come off a ship. Lower Saxony receives 14 million tonnes more than it sends, Berlin about 7 million more. The two big southern states are close to balance: Baden-Württemberg sends 78 and gets 79, Bavaria sends 83 and gets 87. {% ref ekba erail eship %} A deficit in tonnes is no sign of weakness. A place that turns 1,000 tonnes of steel into 700 tonnes of machines has a deficit in tonnes and a large surplus in euros.

There is one flow of money between states that is counted to the last million: the equalisation of tax power. In 2025 Bavaria gave up 11.7 billion euros of its share of value-added tax, and Baden-Württemberg and Hesse 4.0 billion each. Berlin received 4.2 billion and Saxony 3.5 billion through the same channel. {% ref elfa %} This is tax money and no payment for goods, but it shows where the income of the network ends up being taxed.
{: .da-bridge}

Neighbours come first, yet a country also needs its long axes, and the longest one runs between the harbours and the Alps.

<h2 id="south-north" data-rail="South and north">South and north: where the train earns its keep</h2>

Take Bavaria and Baden-Württemberg as the south, and Bremen, Hamburg, Lower Saxony, Mecklenburg-Western Pomerania and Schleswig-Holstein, together with North Rhine-Westphalia as the north and west.

| Direction | Lorry 2025 | Train 2020 | Barge 2025 | Sum, million tonnes |
|---|---:|---:|---:|---:|
| South to north and west | 18.9 | 10.9 | 1.8 | 31.5 |
| North and west to south | 21.8 | 12.2 | 1.2 | 35.2 |

Sources: {% ref ekba erail eship %}, my sums; cells the KBA withholds are missing. Both directions are nearly the same size, and the south receives a little more than it sends.

The split between the means of transport is the real finding. Between Baden-Württemberg and Bavaria, next door to each other, the train carries under 4 percent. **On the long axis to the north, train and barge carry about 40 percent.** A train is slow to load and cheap to run, so its advantage grows with every kilometre. The rails, locks and motorways of this axis are explained in the sister post on [how Germany moves its goods](/blog/2026/german-transport/).

What do the lorries carry on this axis? In both directions the largest group is parcels, mixed loads and containers, 6.1 million tonnes each way, followed by food, drink and wood with 4.7 million tonnes southwards and 4.4 northwards. Then the north sends more chemical and mineral products (2.4 against 1.6 million tonnes) and more metal (1.9 against 1.0), the raw side of industry. Machines and long-lived goods are nearly even, with 2.0 and 1.8 million tonnes. {% ref ekba %}

The last station of many northbound loads is a harbour. Bremerhaven handled about 1.25 million finished vehicles in 2025, some 4 percent fewer than a year before, and the United States is its largest route. {% ref eblg %}

Power moves the same way. After the last nuclear plants closed, the south makes less electricity than it uses. In 2024 Bavaria generated about 60 terawatt hours and used an estimated 79.6. {% ref epower %} The difference, about 20 terawatt hours or a quarter, came from other states and from neighbouring countries (my subtraction). I found no official table with every state's power balance, so I leave this at one state.

### East and west

A border that has been gone since 1990 can still be seen. Studies of freight between regions found that trade across the former inner-German border was still markedly lower than distance and size would suggest, twenty years after unification, and one estimate gave it 33 to 40 years to fade. {% ref enitsch %} By weight the two sides are now closely tied (again with trains of 2020): about 85 million tonnes go from the ten western states to the east including Berlin, and about 98 million go back. {% ref ekba erail eship %} Building material and other heavy goods weigh a lot in that sum, so it is no measure of who earns more.
{: .da-bridge}

The strongest tie of the south, however, runs along its own inner border.

<h2 id="bw-bavaria" data-rail="BW and Bavaria">Baden-Württemberg and Bavaria: one workshop with a state line through it</h2>

These are the two states that export the most: goods worth 241 billion euros from Baden-Württemberg and 227 billion from Bavaria in 2025. {% ref eby25 %} They like to be seen as rivals. The numbers look like one industrial region.

**Goods.** German lorries carried 29.5 million tonnes from Baden-Württemberg to Bavaria in 2025 and 30.5 million back. {% ref ekba %} Averaged over all lorry loads in the country, a load weighs about 12.6 tonnes. That makes roughly 4.8 million loaded trips a year between the two states, or about 16,000 on each of 300 working days (my calculation). Few flows of this size are so even.

**Where.** The heart of it is a strip of land about 100 kilometres wide. The largest single flow runs between the region of Tübingen, which reaches from Reutlingen to Lake Constance and Ulm, and Bavarian Swabia: 7.3 million tonnes one way and 6.1 the other. The Stuttgart region and Swabia follow with 4.6 and 4.9 million. {% ref ekba %} Ulm lies on one bank of the Danube, Neu-Ulm on the other. A state line runs along the river, and the working day crosses it.

**People.** In June 2024, 138,618 employees lived in Bavaria and worked in Baden-Württemberg, and 117,554 did the opposite. {% ref epend %} Each is the largest single flow out of its state. A quarter of a million people cross this line for work.

@@FIG id="e-pair" js="pair" kind="explorer" title="Two states side by side" h="620" caption="Pick two states. The bars show what goes each way: tonnes by lorry (2025), train (2020) and barge (2025), the lorry goods by kind, and commuters (June 2024, where the table has them). A dash means withheld or not in the table. Sources: KBA; Eurostat; Bavarian statistical office; exports: Bavarian ministry of economics from Destatis."@@

What is inside the lorries? In both directions the largest groups are parcels, mixed loads and containers (7.3 and 7.2 million tonnes) and food, drink and wood (4.7 going east, 7.1 going west). Chemical and mineral products come next. Machines and long-lived goods are only 1.4 and 1.9 million tonnes. {% ref ekba %} In euros they would probably stand near the top.

### The same companies on both sides

Many groups that count as Swabian have large works in Bavaria, and the other way round.

| Group | Baden-Württemberg | Bavaria |
|---|---|---|
| Audi | Neckarsulm: 15,509 employees, 181,454 cars in 2025 {% ref eaudin %} | Ingolstadt: head office and largest plant {% ref eaudig %} |
| ZF | Friedrichshafen: head office, about 9,000 employees {% ref ezf %} | Schweinfurt: just under 10,000 employees {% ref ezfs %} |
| Bosch | Gerlingen and Stuttgart-Feuerbach | Bamberg, which supplies fuel-cell stacks to Feuerbach; also Nuremberg, Ansbach and Blaichach {% ref ebosch ebosch2 %} |
| Daimler Buses | Mannheim: city buses, about 3,300 employees in 2023 | Neu-Ulm: coaches of Mercedes-Benz and Setra {% ref ebus %} |

So a part of the traffic between the two states is no sale at all. It is one company moving its own parts from one plant to the next. Destatis counts deliveries inside a company in the input-output table as well: 20 billion euros in the car branch in 2023. {% ref eio %}

There is one clear difference, in new money. Bavaria has drawn more of the new money: its start-ups raised about 3.3 billion euros of venture capital in 2025, against 2.7 billion in Berlin and 0.85 billion in Baden-Württemberg. {% ref estart %}
{: .da-bridge}

The city that led that list for years has another kind of tie to the south.

<h2 id="berlin" data-rail="Berlin">Berlin: buys goods, sends ideas and laws</h2>

Berlin has many people and little land. By weight it is a city that is fed: German lorries brought in at least 14.6 million tonnes from other states in 2025 and took out 12.0 million. The balance is thin because so much of what leaves is rubble, earth and waste. Food and drink show the direction better: 3.1 million tonnes came in, 0.9 went out. {% ref ekba %} These sums cover only the cells the KBA publishes.

And nearly all of it comes from next door. Of the 14.6 million tonnes, 10.4 million were loaded in Brandenburg. {% ref ekba %} Many large warehouses that serve the city stand just outside it. Bavaria sent about 0.3 million tonnes, a number with a wide margin of error. For Baden-Württemberg the sample was too small to publish anything.

**People** tell the same story. In 2025, 408,900 employees commuted into Berlin and 229,800 out of it. 241,700 of those coming in lived in Brandenburg, and 101,000 went the other way. {% ref eberlin %} Another 22,456 people lived in Bavaria and had a job registered in Berlin in June 2024, many of them probably without a daily journey, since the register notes the place of the workplace and not how often someone goes there. {% ref epend %}

**What Berlin makes.** Industry is only 6.6 percent of Berlin's economic output, measured as value added. Its 760 plants with at least 20 employees sold goods worth 36.0 billion euros in 2025, half of it abroad. Medicines come first with 6.6 billion euros, then electronics and optics with 3.7 billion. {% ref eberlinind %} The city is a supplier to the south and its partners in exactly this field. The former Berliner Glas, since 2020 ASML Berlin, makes wafer and mask holders and optical modules for chip machines. It had 1,729 employees and sales of 471 million euros in 2025, all as a contract maker for its Dutch owner. {% ref easmlb %}

**What the south buys from Berlin** is seldom on a lorry: software, media, advertising, consulting, research, and the rules that the federal ministries and parliament write. No statistic shows such services between states. The start-up money is the best hint. In the first half of 2026 Berlin was again ahead of the other states in venture capital, and Berlin, Baden-Württemberg and Bavaria each passed one billion euros. {% ref estart26 %}

So the honest summary is this. The south and Berlin exchange few tonnes and a lot of people, money, orders and rules, and the second list is badly measured.
{: .da-bridge}

To see how the pieces join up, it helps to leave the totals and follow one product at a time.

<h2 id="chains" data-rail="Two value chains">Two chains, step by step: a car and a chip machine</h2>

A value chain is the row of companies through which a product passes, each adding something. Below are two of them on the map. Every tie shown is documented in a company report or by the trade press. The list is a selection, since a car has thousands of parts and Audi's plant in Neckarsulm alone names about 1,000 suppliers. {% ref eaudin %}

@@FIG id="e-chains" js="chains" kind="step by step" title="Follow a car and a chip machine across the country" h="620" caption="Switch between the car and the chip machine, then step through. Lines join places with a documented tie; they are drawn straight and do not show the road. The car is put together from the ties of several makers. Sources: Thyssenkrupp, BASF, electrive, BMW, Audi, BLG; Zeiss, Trumpf, ASML."@@

### The car

Steel sheet comes from Duisburg, where Thyssenkrupp makes flat steel. It agreed to supply BMW with steel of a lower carbon footprint from 2026, for body panels and the battery housing of the iX3. {% ref etks %} Paint is developed and made in Münster by Surventis. Until June 2026 this was BASF Coatings; BASF still holds 40 percent. {% ref ebasf %} Battery cells come from Arnstadt in Thuringia, where the Chinese company CATL employs about 1,700 people. The cells go to Ingolstadt for the Audi Q6 e-tron and to Leipzig for the Porsche Macan. {% ref ecatl %} Bumpers, sills and spoilers are moulded at BMW in Leipzig, over a million a year, and sent to the BMW plants in Dingolfing and Regensburg as well as to Leipzig's own line. {% ref etek %}

Two lessons sit in this chain. The new parts of the car, battery and software, often come from newcomers and from the east of the country. And the old picture, in which the south builds the car from the south's parts, was never quite right.

### The chip machine

The most advanced chips are printed with extreme ultraviolet light, EUV for short: light with a wavelength of 13.5 nanometres that is swallowed even by air. One company in the world builds the machines, ASML in the Netherlands. Its two hardest parts come from Baden-Württemberg.

**The light.** Trumpf in Ditzingen near Stuttgart builds the drive laser. It fires at tiny drops of tin, which turn into a glowing gas that sends out the EUV light. The newest version has more than 450,000 parts and weighs over 20 tonnes. {% ref etrumpfn %}

**The mirrors.** Lenses do not work with EUV, so the light is led by mirrors. They come from Zeiss SMT, whose optical columns are built only in Oberkochen and Wetzlar. ASML says in its annual report that the number of machines it can make is limited by what Zeiss can deliver. {% ref etoms %}

Here is one of the rare cases where a sale between two companies can be read in a report. **ASML bought goods and services for 4.41 billion euros from Zeiss SMT and its subsidiaries in 2025**, after 3.95 billion in 2024. {% ref easml %} Zeiss SMT's sales for the year to September 2026 were 6.14 billion euros. {% ref eoptics %} ASML also owns 24.9 percent of the holding company of Zeiss SMT. {% ref easml %} So supplier and customer hold each other: the one cannot build without the other, and neither could easily find a replacement.

Such ties by ownership are the strong threads of the graph. In Dresden, TSMC of Taiwan holds 70 percent of the chip factory ESMC, and Bosch, Infineon and NXP hold 10 percent each: three customers who bought themselves a place at the source. Its main building was finished in September 2026, and mass production is planned for the end of 2027. {% ref eesmc %} At the tank maker KNDS, the German state completed its purchase of 50 percent in December 2026 and now holds the same share as France. {% ref eknds %}
{: .da-bridge}

A chain like this looks calm on a map. On the factory floor it is a race against the clock.

<h2 id="logistics" data-rail="How plants supply each other">Four hours to build an axle: how plants feed each other</h2>

Think of a kitchen that serves 1,000 different dishes a day and has no larder. Each ingredient arrives a few minutes before it goes into the pan. That is a modern car plant. Two neighbouring cars on the line rarely match: colour, seats, cables and axles differ. Storing each version beside the line would need a second factory.

There are three ways to feed such a line.

**1. The store.** Screws, clips and other cheap small parts arrive by the pallet and wait. When a box is empty, it triggers the next one.

**2. Just in time.** Larger parts arrive when they are needed, several times a day. To fill the lorry, a haulier makes a round: supplier A, B and C, then the plant, then back with the empty boxes. This is called a **milk run**, after the milkman who left full bottles and took the empty ones. One example of steady traffic: the haulier Schuon feeds the Mercedes hall "Factory 56" in Sindelfingen around the clock, with 20 large trailers in constant use in 2023. {% ref eschuon %}

**3. Just in sequence.** The largest and most varied parts, such as seats, cockpits, bumpers and axles, arrive in the exact order of the cars on the line. When a car body enters final assembly, the supplier receives an electronic call: this car, this axle. Thyssenkrupp's axle works have, depending on the customer, **240 minutes** from that call to build the axle and bring it to the right spot. {% ref etk %} If one part is missing, the line stands.

Four hours decide geography. A supplier who has 240 minutes cannot sit 300 kilometres away. That is why **supplier parks** grew at the fence of the car plants. At Ingolstadt the logistics centre beside the Audi plant opened in 1995 and has grown to 16 halls with about 450,000 square metres. A covered bridge of 400 metres leads from there to the assembly halls. A trade journal counted 650 lorries a day arriving at the Ingolstadt plant in 2014, together with 25 to 30 loads by rail; I found no newer number. {% ref eaudig %}

So the network has two rings. The inner ring, within an hour or so, delivers the big parts that differ for each car. The outer ring, across Germany and Europe, delivers steel, chips, engines and cells with days of stock in between. This is one reason why three quarters of the tonnes stay in the state, and why a plant closure hurts the district around it first.

**The price of having no larder** is that a small failure travels fast. A closed motorway bridge, a low Rhine or a missing chip worth a few euros can stop a plant hundreds of kilometres away. Since 2020 many companies keep more stock and a second supplier, which costs money in quiet years and saves it in bad ones.
{: .da-bridge}

At the end of the last German line the finished product leaves the country, and here the statistics become exact again.

<h2 id="foreign-trade" data-rail="Exports">Exports: the weight shifts from China and America to the neighbours</h2>

Half of what German industry sells goes abroad: 51.2 percent of its sales in 2025. {% ref eberlinind %} The three largest exporting states, Baden-Württemberg, Bavaria and North Rhine-Westphalia, sent out goods worth 686 billion euros in 2025. {% ref eby25 %}

@@FIG id="e-exports" js="exports" kind="explorer" title="Exports by state and by customer" h="600" caption="First view: exports of each state in 2025, in billion euros, with the change on 2024 or, for January to September 2026, on the same months of 2025. Second and third view: the ten largest customers of Baden-Württemberg and Bavaria, January to September 2026. Goods of foreign origin and goods without a known state are left out. Sources: Bavarian ministry of economics and IHK, from Destatis data."@@

The year 2025 was flat for the south: plus 0.6 percent for Baden-Württemberg, plus 0.9 percent for Bavaria, minus 1.0 percent for North Rhine-Westphalia, all without taking out price rises. {% ref eby25 %} In the first nine months of 2026 it went better. German exports rose by 4.5 percent to 1,235 billion euros, and those of Baden-Württemberg and Bavaria by 4.0 and 3.9 percent. {% ref eby26 ebwp %} Behind these calm totals, two customers are shrinking.

**China.** Bavaria's exports to China fell by 10.8 percent in 2025 and by another 11.1 percent in January to September 2026. {% ref eby25 eby26 %} Baden-Württemberg lost 15.3 percent in those nine months; China is now only its seventh customer, behind Britain and Italy. {% ref ebwp %} For Germany as a whole, exports to China fell by 12.2 percent to 36.4 billion euros in the first half of 2026, while imports from China rose by 8.8 percent to 89.1 billion. {% ref eh126 %} China now makes the cars and machines it used to buy.

**The United States** stayed the largest customer. In April 2025 the American government put high tariffs on goods from the European Union. A deal brought 15 percent on most goods, and on cars from August 2025. {% ref ecars %} In the first half of 2026 German exports to the United States were 73.1 billion euros, 6.1 percent less than a year before, and cars and car parts fell by 17.2 percent. {% ref eh126 %} The states differ. Bavaria, with its car plants, lost 9.8 percent in 2025 and a further 2.1 percent up to September 2026. {% ref eby25 eby26 %} Baden-Württemberg's American exports were 2.3 percent up in the same nine months. {% ref ebwp %}

**The neighbours** fill much of the gap. From January to September 2026, Bavaria sold 17.2 percent more to Poland, 16.5 percent more to Czechia and 13.0 percent more to Austria than a year before. {% ref eby26 %} Baden-Württemberg sold 15.7 percent more to Switzerland and 22.3 percent more to Britain. {% ref ebwp %} Some of this is trade inside the same value chains: a part goes to a plant in Czechia or Austria and comes back as a larger part.

A caution on these numbers. Exports by state count where a good was made or last worked on. A car assembled in Bavaria counts as a Bavarian export in full, even if its cells come from Thuringia and its steel from Duisburg. The state at the end of the chain gets the credit for the work of all others.
{: .da-bridge}

That is the lesson of this part: the states compete for the last step, and every one of them lives from the steps before it.
