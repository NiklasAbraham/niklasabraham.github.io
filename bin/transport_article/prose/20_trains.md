<p class="da-part">Part<strong>The trains and who runs them</strong></p>

<h2 id="trains" data-rail="Steel on steel">Steel on steel: why one locomotive can pull 2,000 tonnes</h2>

A railway rests on one odd bargain. It takes a hard, smooth wheel and puts it on a hard, smooth rail. The two touch on a patch about as big as a thumbnail. Two things follow, and they pull in opposite directions.

**The good half: almost nothing holds the train back.** A lorry tyre is squeezed flat at the bottom at every turn, and the rubber gives back less than was put in. The lost part becomes heat. A steel wheel hardly deforms. Engineers express this as the rolling resistance coefficient $$c_r$$, the pull needed on the flat divided by the weight. It is roughly 0.001 to 0.0015 for a steel wheel on a rail and 0.0045 to 0.008 for the tyres of a heavy lorry {% ref brr %}. To keep one tonne rolling slowly on the flat, you pull with a force of about 1 to 1.5 kilograms on the railway and about 4.5 to 8 kilograms on the road.

**The bad half: almost nothing holds the wheel either.** A wheel can only push the train forward as hard as the rail lets it before it slips. This grip is called **adhesion**, and it is a share of the weight on the wheel. Clean dry rail gives about 0.35 at a standstill, wet rail about 0.25 {% ref badh %}. Leaves crushed to a film can bring it down to 0.05 {% ref bleaf %}. Good rubber on dry asphalt gives about 0.8.

One worked number. A Siemens Vectron, the most common new electric locomotive in Europe, weighs up to 90 tonnes, and all four axles are driven {% ref bwvec %}. Its weight presses on the rail with 883 kilonewtons (kN; 1 kN is the weight of about 100 kilograms). At an adhesion of 0.35 the most it can pull before the wheels spin is $$0.35 \times 883 \approx 309$$ kN. The data sheet says 300 to 350 kN {% ref bwvec %}. The locomotive is as strong as its own weight allows. That is why it is heavy on purpose, why it carries sand to blow under the wheels, and why computers watch each axle and take power away as soon as one starts to slip.

On the flat, 300 kN would set far more than 5,000 tonnes in motion. On a hill the picture changes. A slope of one per cent adds one per cent of the train's weight to the pull, which is about seven times its rolling resistance. The same locomotive can then start only about 2,300 tonnes {% ref bown %}. This is the reason railways wind through valleys and bore tunnels where a road simply climbs.

@@FIG id="b-energy" js="energy" kind="try it" title="The same tonne by rail and by road" h="520" caption="Pull and energy for each tonne of goods, calculated from published resistance formulas. Start on the flat, then tilt the track. Train: electric locomotive of 90 t and 30 wagons of 22 t each, up to 60 t of load per wagon. Lorry: 15 t empty, up to 25 t of load. Assumed: 85 % of the electricity reaches the train's wheels, 42 % of the diesel's energy the lorry's; air drag area of the lorry 5.5 m². Losses in power stations and refineries are not in the model. Source: wagon resistance after AAR RP-548, tyre coefficients from the text, own calculation."@@

On the flat the lorry needs nearly ten times the energy. On a slope of 20 metres per kilometre it needs only three times as much, because lifting a tonne costs the same on steel and on rubber. The model shows the ideal case: full vehicles at a steady speed. {% ref bszanto brr %} Real life has empty return trips, small lorries and losses in power stations. The Federal Environment Agency counts all of that: in 2024 moving one tonne of goods one kilometre took **0.22 megajoules by rail and 1.64 by lorry** {% ref buba %}. A kettle boiling one litre of water uses about 0.4 megajoules. With that energy the railway carries a tonne nearly two kilometres and the lorry 240 metres. Greenhouse gases follow: 14 grams per tonne-kilometre by rail against 118 by lorry in 2024, with the making of fuel and electricity included {% ref bubaco2 %}.

The steel wheel saves the energy only once the energy has reached it, and that journey starts at a wire more than five metres above the track.
{: .da-bridge}

<h2 id="physics" data-rail="From wire to wheel">From the wire to the wheel</h2>

An electric train carries no fuel and no engine in the sense of a car. It is a very long extension lead with motors at the end. In Germany the wire carries **15,000 volts of alternating current that swings 16.7 times a second**, a third of the frequency in your wall socket. The choice is more than a hundred years old: early motors sparked badly at 50 swings. New high-speed lines abroad use 25,000 volts at 50, so a train that crosses borders must accept both. Where the railway gets this odd current from is told in [a power grid of its own](#power); how ordinary power stations make theirs is the subject of [the post on power plants](/blog/2026/power-plants/).

Why such a high voltage? Power is voltage times current. A Vectron draws 6.4 megawatts at full power {% ref bwvec %}, as much as 3,200 kettles. At 15,000 volts that is about 430 amperes, which a thin carbon strip can pick up while sliding along at 200 km/h. At 230 volts it would be 28,000 amperes, and the wire would have to be as thick as a leg.

The rest of the way has five stations. Walk through them.

@@FIG id="b-loco" js="loco" kind="step by step" title="Inside an electric locomotive" h="520" caption="A modern four-axle electric locomotive, about 19 m long, with the side wall taken away. Layout simplified: the big blocks stand in the right order and at about the right size, cables and most small parts are left out. Power, voltage and mass are those of a Siemens Vectron AC. Source: Siemens Vectron data, own drawing."@@

The heart of it is the **converter**. The current in the wire always swings at 16.7 times a second. The motor needs a current that swings slowly when the train crawls and fast when it runs. The converter first turns the alternating current into direct current and stores it for a moment in a bank of capacitors. Then fast electronic switches cut that direct current into three new waves, each a third of a turn behind the last. In the motor these three waves make a magnetic field that rotates, and the rotor follows it. No brushes, no sparks, hardly any wear. By choosing how fast the waves swing, the computer chooses how fast the train goes.

**High-speed trains spread this over the whole length.** The ICE 1 and ICE 2 still have separate power cars at the end. In the ICE 3 the transformers, converters and motors hang under the floor, and half of all axles are driven: 16 of 32 in the ICE 3neo, with 8 megawatts together {% ref bneo %}. More driven axles mean more grip, room for seats from end to end, and less weight on each axle, under 17 tonnes {% ref bneo %}. That is kind to the track.

Speed is paid for mostly in air. Air drag grows with the square of the speed. At 300 km/h it is nine times what it is at 100, and the power to overcome it is 27 times as much. A big freight train and a big ICE have locomotives of similar power, and for opposite reasons: one spends it on weight, the other on wind.

All this energy must also be taken out again, and that is the harder half of running a train.
{: .da-bridge}

<h2 id="brakes" data-rail="Stopping">How to stop 2,000 tonnes</h2>

A freight train of 2,000 tonnes at 100 km/h holds 214 kilowatt-hours of motion. An ICE 3neo with passengers, about 500 tonnes, at 300 km/h holds 480 {% ref bown %}, what a two-person household uses in about two months. Every stop has to put that somewhere. (Why a train must be told so early that it has to stop is in the part on [signals](#signals).)

**First choice: back into the wire.** The three-phase motor also works as a generator. The converter lets its field turn a little slower than the wheels, the motor pushes back, and current flows up through the pantograph to other trains. This is **regenerative braking**. It wears nothing. But a locomotive can only brake with its own four axles, and behind it hang forty wagons with no motor and, on ordinary freight trains, no electric cable at all.

**For them there is the air brake**, and its logic, from the nineteenth century, is beautiful. The obvious design would be: driver sends air, brakes press. If the hose then tore, the brakes would be gone. So it was turned round. Air pressure in the pipe holds the brakes *off*. Losing the air puts them *on*. A torn train stops itself, both halves of it.

@@FIG id="b-airbrake" js="airbrake" kind="step by step" title="The air brake: pressure keeps it off" h="430" caption="Two wagons and the locomotive, schematic. Blue is air under pressure, red is a brake that bites. The main pipe holds 5 bar; the wagon's own reservoir does the pressing. Source: description of the automatic air brake, own drawing."@@

The weak point of this design is time. The message to brake is the falling pressure itself, and it travels along the pipe no faster than sound. In a train of 740 metres the last wagon hears it seconds after the first. If the front brakes hard while the rear still pushes, the wagons run up on each other, and wagons can be lifted off the rail. So long freight trains are set to brake slowly on purpose. The gentle start costs distance.

How far does it take in all? With a steady deceleration $$a$$ and a speed $$v$$, the way to a standstill is

$$s = v\,t_0 + \frac{v^2}{2a}$$

where $$t_0$$ is the time until the brakes bite. Twice the speed means four times the second part.

@@FIG id="b-stop" js="stop" kind="try it" title="How far until it stands?" h="520" caption="Emergency stops on a straight track or road, from the formula above. Assumed, before the limits of grip: car 8 m/s², lorry 5 m/s² (the legal minimum), ICE 1.25 m/s², freight train 0.45 m/s² at 3,600 t, which is about 65 brake percentages and gives the 1,000 m within which a German main-line train must be able to stop. The freight train has 40 wagons, each able to brake as if it weighed 58 t. Time until the brakes bite: road 1 s, ICE 2 s, freight 5 s. Own model, average values, not a safety tool."@@

Move the freight train's mass and something appears that cars do not teach. Up to a point the mass makes no difference: twice the weight, twice the brake force, same distance. Beyond it the brakes have given all they have, and every further tonne adds distance. Railways put this into one number, the **brake percentage**: how many tonnes the brakes can handle for each 100 tonnes of train. German main lines give 700 or 1,000 metres from the first warning signal to the stop signal {% ref bbrh %}. A train that cannot stop within that must drive slower. This, and not the locomotive, is what keeps most freight trains at 100 km/h.

An ICE at 300 km/h needs close to 3 kilometres to stop, at the braking rate assumed in the model above {% ref bown %}. No driver can see that far, so above 160 km/h a German train is told its speed limit by a cable or radio in the cab instead of by lights beside the track.

With grip, power and brakes understood, the trains themselves are easy to read: each type is a different way of spending the same three budgets.
{: .da-bridge}

<h2 id="ice" data-rail="The fleet">The trains, side by side</h2>

@@FIG id="b-explorer" js="explorer" kind="to explore" title="Every train at the same scale" h="560" caption="Lengths are drawn to one scale. Choose what the bar behind each train measures. Weights are empty trains; the freight train is full. Prices are contract values divided by the number of trains, in the money of the year of the order, and some contracts contain more than the train. Ages are counted from the middle of the building years to the end of 2026. Sources: DB, Siemens, Wikipedia articles on each type, own calculation."@@

**The ICE family** is six designs from 35 years.

- **ICE 1** (built 1988 to 1993, 58 trains left): two power cars with coaches between. It has been rebuilt with nine coaches instead of twelve, 279 metres and 503 seats, 280 km/h {% ref bw1 %}.
- **ICE 2** (1994 to 1998): half a train with one power car, made so that two can run coupled and part on the way. 44 were built, 26 still run {% ref bw2 %}.
- **ICE 3** (from 1997): the first with motors under the floor, up to 330 km/h by design {% ref bw3 %}. The class 406 for the Netherlands and Belgium is gone, the class 407 has 17 trains.
- **ICE T** (1996 to 2005): it leaned into curves to go faster on old winding lines, 230 km/h. The five-car trains left service in 2026, and DB is considering doing the same with the seven-car trains between 2028 and 2030 {% ref bwt %}.
- **ICE 4** (2013 to 2023, 137 trains): built for seats more than for speed. The longest has 13 cars, 374 metres and 918 seats, 265 km/h {% ref bw4 bicegraf %}. This is the backbone.
- **ICE 3neo** (from 2022): eight cars, 201 metres, 460 tonnes empty, 439 seats, 320 km/h {% ref bneo bneodb %}. 90 are ordered; 39 were running at the end of 2025 {% ref bfleet %} and 44 in May 2026 {% ref bw3 %}; DB planned to take 16 during 2026 {% ref bic1 %}. 17 of them cost 600 million euros in 2023, about **35 million each** {% ref bneoprice %}.
- **ICE L** (from December 2025): low floor without steps, pulled by a locomotive, 230 km/h, made by Talgo. DB cut the order from 79 to 60 trains in 2025 because of the delays {% ref bwl %}. Nine were there by the end of June 2026 {% ref bwl %}.

The old **Intercity** with single-deck coaches was retired in 2026. The Intercity 2, a double-deck regional train in white paint, runs 160 km/h and was cheap: 17 million euros for the first trains {% ref bwic2 %}. DB has about 70 {% ref bic1 %}.

**Regional trains and S-Bahn** live by other rules. They stop every few minutes, so what counts is acceleration, wide doors and standing room. The S-Bahn class 423 is 67 metres long, seats 192, takes 352 standing passengers and gains 1 metre per second every second, twice as fast as an ICE 4 {% ref bw423 bw4 %}. Newer families are kits from which each region orders its own length: Siemens **Mireo** (47 to 140 metres) {% ref bwmireo %}, Stadler **Flirt**, of which 450 run in Germany {% ref bwflirt %}, Alstom **Coradia**, and double-deck trains where platforms cannot be made longer. Buyers now pay for decades: 90 trains for the Cologne S-Bahn cost over 4 billion euros *with 34 years of maintenance* {% ref bcologne %}; 26 double-deckers for Baden-Württemberg about 500 million, also with maintenance {% ref bcormax %}.

They share the rails with something that looks as if it came from another century, and partly does.
{: .da-bridge}

<h2 id="freight-train" data-rail="The freight train">The freight train and its hook</h2>

A German freight train may be at most **740 metres** long, locomotive included. The limit comes from the sidings: a slow train must be able to pull over completely to let a fast one pass. Only about one train in ten uses the full length, because on many routes such sidings are missing or occupied {% ref b740 %}.

Weight has three limits, one inside the other.

1. **The axle.** On main lines each axle may press on the track with 22.5 tonnes. A wagon with four axles may weigh 90 tonnes. The empty wagon takes 20 to 25 of them; 65 to 70 are load, nearly three lorries' worth.
2. **The slope and the locomotive**, as we saw.
3. **The coupling.** This is the surprising one. European wagons are still joined by hand, with a hook and a threaded steel link of up to 36 kilograms {% ref bwcoupl %}. For every joint a worker climbs between two wagons, lifts the link over the hook, winds it tight, joins the brake hose and climbs out again, in any weather.

The link breaks at 850 to 980 kN {% ref bwcoupl %}, and for daily work DB InfraGO counts with only **450 kN**, against 850 for an automatic coupling {% ref bcoupl %}. The network's own handbook gives an example. On the climb from Bebra to Cornberg in Hesse, a strong locomotive could haul 2,670 tonnes. The hook allows 2,360 {% ref bcoupl %}. More than 300 tonnes stay in the yard because of a piece of steel as long as an arm. Ore trains from the port of Hamburg to the steelworks in Salzgitter, among the heaviest in Germany, therefore use special automatic couplings {% ref bwcoupl %}.

The average is far from these limits. In 2025 a freight train in Germany carried **553 tonnes of goods** {% ref bmu %}. That mean includes empty returns and trains full of light things such as cars. It still equals 22 full lorries.

**The digital automatic coupling** would end the handwork: wagons roll together and hook, air, electricity and data connect by themselves. With electricity on board, brakes could bite in all wagons at once and the train could check itself. North America changed its couplings by law in the 1890s. Europe has tried since the 1950s and has always failed at the same place: nearly every wagon must change within a short time, about 500,000 of them, and the owner who pays is often not the one who gains. An estimate from 2021 put it at 8.5 billion euros {% ref bdakcost %}. In 2026 Germany started a programme of nearly 36 million euros for first trains in daily service {% ref bdak %}. A date for all of Europe does not exist in any binding form.

**What pulls it.** Two families dominate. Siemens has sold nearly 3,000 **Vectrons** {% ref bvec3000 %}: 84 to 90 tonnes, up to 6.4 megawatts, with a price reported at 3 to 5 million euros {% ref bwvec %}. In September 2026 the leasing company Railpool ordered up to 100 of the successor, Vectron X {% ref bvecx %}. Alstom builds the **Traxx**, 80 tonnes and more, whose German classes 145, 146, 185 and 187 are everywhere; one published order came to 5 million euros each, 24 for 120 million {% ref bwtraxx %}. Many small railways own no locomotive. They rent one by the month, and that made it possible for so many to exist.

A locomotive bought today will probably still run in 2060. That makes the age of the fleet a question worth asking.
{: .da-bridge}

<h2 id="fleet-age" data-rail="How old">How old the trains are, who builds and mends them</h2>

At the end of 2026 DB has about 400 ICE trains, and it says that half are younger than ten years {% ref bic1 %}. I counted type by type, using the latest figure I had for each (some from the middle of 2026), and get 399 trains with an average age of roughly **17 years**, and 48 per cent under ten {% ref bown %}. The average hides two fleets: one from the 1990s and early 2000s, one from after 2017. In between, for ten years, DB took delivery of only 17 new ICE trains.

@@FIG id="b-age" js="charts:age" kind="chart" title="The ICE fleet by age" h="330" caption="ICE trains in service in 2026 and their age in years, counted from the middle of each type's building years. Own count from DB and Wikipedia: ICE 1 58, ICE 2 26, ICE 3 class 403 49, class 407 17, ICE T 59, ICE 4 137, ICE 3neo 44 (May), ICE L 9 (June)."@@

For other fleets, current ages are hard to find. The last figures I found from the government are for 2019: 19 years on average at DB Regio and 23 at DB Fernverkehr {% ref bage19 %}. DB Cargo ran 64,800 wagons and 2,340 locomotives in 2025 across Europe, about 10,100 of the wagons rented {% ref bcargopr %}. In 2020 the federal government expected DB Cargo's wagons to average 32 years in 2024 {% ref bwagon30 %}. A wagon is a steel frame on wheels, and it can last 40 years. Old wagons with cast-iron brake blocks were also the noisy ones: the blocks roughened the wheels, and rough wheels roar. They have been banned from the German network since the end of 2020.

**Three names build nearly all of it.** Siemens Mobility makes the ICE and the Mireo in Krefeld, the frames under them in Graz, and tests on its own ring at Wegberg-Wildenrath {% ref bneo %}; its locomotives come from Munich. Alstom took over Bombardier's rail business in 2021 and with it Hennigsdorf near Berlin and Bautzen, where the Cologne S-Bahn is built {% ref bcologne %}. Stadler, from Switzerland, builds in Berlin-Pankow. Talgo from Spain is the newcomer.

**A train is cheap to buy and dear to keep.** An ICE goes to a depot every few days for a short check, and after years on the road the bogies come off and the whole train is taken apart. The biggest new works is in Cottbus, in a former lignite region. One hall has been working since January 2024; the main hall is to take in its first train in February 2027 {% ref bcottbus %}. All 137 ICE 4 are to be overhauled there, by up to 1,200 people {% ref bcottbus24 %}. It pays off: DB says its newest trains are ready for service about 90 per cent of the time, and that failed drives at the start of the day fell by 56 per cent from 2019 to 2025 {% ref bic1 %}.

So the trains have become better. Whether one is ordered at all, and by whom, is decided elsewhere.
{: .da-bridge}

<h2 id="operators" data-rail="Who runs them">Three railways on one track</h2>

The rails belong to the state. Who may drive on them is open to anybody with a licence. In 2025, **551 railway companies held a German licence, and 352 told the regulator that they were active** {% ref bmu %}. No other country in Europe has so many. They work in three markets with three sets of rules.

**Long distance: at your own risk.** Nobody orders an ICE from Hamburg to Munich. The operator picks route, time and price, pays for the track and keeps the profit or the loss. In theory that invites competition. In practice **93 per cent** of the passenger-kilometres of 2025 were travelled with companies owned by the federal state, unchanged from 2024 {% ref bmu %}. (A passenger-kilometre is one person moved one kilometre.) The entry ticket is high: trains cost tens of millions each, and slots at the big stations are taken. The best-known rival is **FlixTrain**, which plans up to 65 new trains from Talgo with Siemens locomotives, 30 of them firm, for up to 2.4 billion euros with maintenance, starting in 2028 {% ref bflix %}.

**Regional trains: ordered like a public service.** Since 1996 the sixteen states decide which regional trains run. They have set up 27 public bodies, the *Aufgabenträger*, with names such as BEG in Bavaria or VRR on the Ruhr. Such a body writes down the timetable, the number of seats and often the colour of the trains, asks for bids, and signs a contract for 10 to 15 years. The winner is paid per train-kilometre and fined for late or missing trains. The passenger sees a DB or a red-and-yellow train; the customer is the state. DB still carries 64 per cent of the regional passenger-kilometres {% ref bmu %}, and runs 59 per cent of the ordered train-kilometres {% ref bmu %}.

**Freight: an open fight, which the old champion is losing.**

@@FIG id="b-share" js="charts:share" kind="chart" title="Who carries the goods" h="340" caption="Share of rail freight in Germany, in per cent of tonne-kilometres. State-owned means the companies of the DB group. Source: Bundesnetzagentur, Marktuntersuchung Eisenbahnen 2026, figure 12."@@

In 2025 the DB companies carried **32 per cent** of the tonne-kilometres, after 40 in 2024 and 50 in 2019 {% ref bmu %}. Of the rest, foreign state railways hold about a fifth of the whole market under other names: TX Logistik belongs to the Italian railway, Captrain to the French, Rail Cargo to the Austrian {% ref bmu %}. Private owners hold 39 per cent and public ones, such as the Cologne port railway HGK, 8 per cent at home. So a "private competitor" of DB is quite often somebody else's state railway.

The market splits along the kind of work. In **container trains** between the ports and inland terminals, full trains that go from A to B and back, DB has only 13 per cent {% ref bmu %}. What is left to DB is mostly **single-wagon traffic**: collecting one wagon here and three there, sorting them in a yard, building trains, sorting again, delivering. For steel, chemicals and paper it is often the only alternative to lorries, and it hardly ever pays.

DB Cargo's traffic fell by 24 per cent in one year, from 45.7 to 34.7 billion tonne-kilometres {% ref bcargo %}. That was partly the plan. The European Commission had examined how DB covered its subsidiary's losses year after year. It treats that as state aid, and set the condition that DB Cargo must earn its own money from 2026. DB Cargo is cutting about 6,200 of 14,000 full-time jobs in Germany. In September 2026 its head said that the target would be missed again, because of a write-down of about 260 million euros on a British subsidiary {% ref bcargo26 %}.

Behind all three markets stands the same question: who pays for a train?
{: .da-bridge}

<h2 id="money" data-rail="Who earns what">Where the money of a ticket goes</h2>

All rail operators in Germany together took in **27.3 billion euros** in 2025: 14.1 in regional traffic, 6.2 on long distance and 7.1 in freight {% ref bmu %}. Follow 100 euros of each.

@@FIG id="b-flow" js="flow" kind="to explore" title="Follow 100 euros" h="460" caption="Where 100 euros of turnover come from and where they go, 2025. Track and stations: average of all operators in each market. Staff, depreciation and result: DB Fernverkehr, DB Regio and DB Cargo, so the two sources are combined. The rest is what remains: electricity, repairs, sales, rent and other things. Before value-added tax. Sources: Bundesnetzagentur 2026, annual reports 2025 of the three companies, own calculation."@@

**Long distance.** DB Fernverkehr took 6.41 billion euros from 134.5 million journeys {% ref bfv %}. That is about 44 euros per journey {% ref bown %}. One kilometre brings in 12.6 cents per passenger, and an average train carries 294 {% ref bmu %}. Track and stations take 29 per cent {% ref bmu %}. The company still lost 290 million after tax {% ref bfv %}. The group's own favourite measure, profit from operations before special items, was plus 45 million {% ref bir %}. Both are true; they count different things.

**Regional.** A train-kilometre brings in 17.80 euros, and only 39 per cent of the money comes from passengers {% ref bmu %}. The states paid **11.7 billion euros** for ordered trains in 2025. Of this, 10.5 billion came from *regionalisation funds* {% ref bmu %}, money that the federal government has passed to the states every year since the reform, 11.9 billion in 2026 according to a finance ministry table {% ref bregmit %}. The **Deutschlandticket**, one ticket for all local transport, is a second stream. About 14.5 million people have it. It cost 63 euros a month in 2026 and costs 66.80 from 1 January 2027. The federal government and the states each add 1.5 billion a year to cover the lost fares {% ref bdt %}.

**Freight.** A train-kilometre earns 29.60 euros {% ref bmu %}. A run of 500 kilometres thus brings about 14,800 euros for 553 tonnes, or 27 euros per tonne {% ref bown %}. DB Cargo lost only 54 million in 2025 after 468 million the year before. The accounts show how: it earned 258 million by selling locomotives, wagons and land, and rents many of them back {% ref bcargo %}. That can be done once.

**The toll.** For every kilometre, a train pays the network. The averages for 2025 were 9.64 euros on long distance, 6.18 in regional traffic and 4.07 in freight, or 2.96 after a federal subsidy {% ref bmu %}. In 2026 the scheme was turned upside down. A German law had capped the rise for regional trains, so the others paid for it. On 19 March 2026 the European Court of Justice ruled against the cap. In July the regulator set new prices for the running year: regional up 9 per cent, long distance down 17, freight down 12. That moved about 400 million euros {% ref btps %}. For 2027 prices rise again by about 8 per cent on average {% ref btps27 %}.

**Where the group stands.** DB is a company with one shareholder, the federal government.

| 2025 | Turnover, € million | Result after tax, € million | What it does |
|---|---|---|---|
| DB Fernverkehr | 6,407 | −290 | ICE and Intercity |
| DB Regio | 7,871 | +87 | ordered regional trains |
| DB Cargo | 3,199 | −54 | freight |
| DB InfraGO | 8,987 | −392 | track and stations |
| DB group | about 27,000 | −2,300 | all together, without the sold Schenker |

Sources: the companies' annual reports {% ref bfv bregio bcargo binfra bir %}. The lines do not add up to the group, because the units bill each other and the group holds more companies. 1.4 billion of the group's loss is a write-down, mostly on DB Fernverkehr: its trains will earn less than hoped, because the repairs of the network last longer {% ref bir %}. The sale of the logistics company Schenker brought the group a surplus of 5.3 billion on paper and cut its net debt by 11.9 to 20.7 billion {% ref bir %}. The family silver paid the bill.

**What changes.** Since October 2025 DB has had a new head, Evelyn Palla. Her strategy drops the promise to double the number of passengers. It aims for 80 per cent punctuality on long distance in 2035, savings of over 500 million euros a year, and a profit from 2026 {% ref bstrat %}. The infrastructure company InfraGO stays inside the group but is to serve the common good, and from January 2027 the federal government means to steer it directly with set targets {% ref bowner %}. Whether track and trains should be split entirely has been argued since 1994.

Money explains much. The number every passenger knows is a different one.
{: .da-bridge}

<h2 id="punctual" data-rail="Punctuality">Late: how bad, and why</h2>

First the ruler. In Germany a stop counts as on time if the train is **less than six minutes** late. Cancelled trains are not in the figure. The unit is the stop, so one late ICE counts at every station it calls at.

@@FIG id="b-punct" js="charts:punctual" kind="chart" title="On time, 2019 to 2025" h="350" caption="Share of stops (passenger trains) or arriving trains (freight) that were on time, all operators in Germany, in per cent. Source: Bundesnetzagentur, Marktuntersuchung Eisenbahnen 2026, figure 5."@@

For DB's own long-distance trains 2025 ended at **60.1 per cent**, after 62.5 the year before {% ref bir %}. In 2026 the months ran from 52.1 per cent in January to a best of 64.4 in April; November had 55.0 {% ref bpunct %}. The full year was not published when this was written, and it will hardly be better than 2025. Counted by travellers who reach their booked station less than 15 minutes late, with missed connections included, November had 60.9 per cent {% ref bpunct %}. The best year of the chart, 2020, had few passengers and empty tracks, which says something about the cause.

@@FIG id="b-causes" js="charts:causes" kind="chart" title="What makes trains late" h="380" caption="Minutes of delay per 1,000 train-kilometres in the DB network, all kinds of trains, by the area where the delay arose. Freight weighs heavily in it. Source: Bundesnetzagentur, Marktuntersuchung Eisenbahnen 2026, figure 33."@@

Together that was 236.5 million minutes in 2025 {% ref bmu %}. Two bars tower above the rest. **Operation** is mostly freight trains that were not ready to leave: 64 million minutes alone. **Following trains** means that a train was late because another was in its way. It rose by 21.5 per cent in one year {% ref bmu %}. Broken points, signals and wires look small, though they rose by 63 per cent. The two belong together. On a full line, one broken set of points delays the first train, that train delays the next five, and those are booked as *following trains*. A crowded network multiplies every small fault.

The network is crowded, old and under repair at once. Trains run about as many kilometres as ever, around 1.1 billion a year {% ref binfra %}, and the group's gross investment reached a record of 22 billion euros in 2025, 19 of them for infrastructure {% ref bir %}. Every building site takes away track. DB itself says it will take about ten more years to put the network in order {% ref bir %}.

Before the comparison with the neighbours, one look at the demand.

@@FIG id="b-volume" js="charts:volume" kind="chart" title="What the railway carries" h="350" caption="Billion passenger-kilometres and billion tonne-kilometres in Germany. Source: Bundesnetzagentur, Marktuntersuchung Eisenbahnen 2026, figure 9."@@

Passenger traffic set records in 2025 in spite of the delays: 66 billion passenger-kilometres regional and 49 long distance {% ref bmu %}. Rail had 10.5 per cent of all passenger traffic. Goods went the other way, down to 130 billion tonne-kilometres from 150 in 2022. Rail had 19.7 per cent of the goods traffic, the lorry 71.4 {% ref bmu %}.

| 2025 unless noted | Germany | Switzerland | Austria | France |
|---|---|---|---|---|
| Trains on time | 60.1 % long distance, under 6 min | 94.1 % all SBB passenger trains, under 3 min | 81.6 % long distance | 86.6 % TGV, SNCF's count |
| Rail km per person, 2023 | 1,215 | 2,466 | 1,576 | 1,481 |
| State money for track per person | €222 | €594 | €359 | no figure found |
| Rail share of goods | 19.7 % | 35 % | 26 % | no figure found |

Sources: {% ref bir bsbb bsbbdef boebb bsncf blitra23 baps bmu bbfs bwko %}. The first row must be read with care, since every railway sets its own ruler and mixes other trains into its figure. The Swiss threshold is stricter than the German one {% ref bsbbdef %}, and the gap is still enormous. The third row gives a reason, though not the whole of it: Switzerland and Austria have spent more per head year after year, and Germany caught up only lately. A second reason is the way they plan. The Swiss drew the timetable first and built the track that this timetable needs. A third is reach: few Swiss trains come from far away, while a German ICE collects delays over 800 kilometres and through four crowded hubs. The TGV mostly has tracks of its own, which freight and local trains never touch.

**What to remember.** Steel on steel makes the railway the cheapest way to move weight, and the hardest vehicle to stop. The trains are younger than their reputation. The regional ones are bought by the states, the freight ones belong to hundreds of firms, and the long-distance ones still to one. All of them meet on the 33,500 kilometres of the federal network {% ref bmu %}, and that is where the time is lost.

Rails, though, carry only a fifth of the goods. The rest goes by road.
{: .da-bridge}
