<p class="da-part">Part<strong>The masts</strong></p>

<h2 id="tower" data-rail="The mast">What is on the mast</h2>

A mast is how a network uses the same slice of spectrum once more. Everything on it serves that purpose: the height, the tilt, the three directions, the modest power. People say "tower", but in towns most sites are roofs. Either way the parts are the same. The drawing takes one apart from the top down.

@@FIG id="radio-mast" js="mast" kind="step by step" title="A mobile mast, part by part" h="560" caption="Next goes from part to part: the lit part is the one the text is about. Shapes follow common lattice masts with three sectors; the mast is shortened, the parts at the top are drawn larger than life so that they can be seen. Source: own drawing." @@

Follow the signal of your phone. It arrives at one of the tall panels with perhaps a millionth of a millionth of a watt. A **radio unit** behind the panel strengthens it and turns it into numbers. The numbers run down the mast through a glass fibre to the **baseband unit**, a computer in the cabinet, which removes the echoes and repairs the errors. What is left goes on through the ground to the core. The answer takes the same way back and leaves the panel as a wave again.

The power behind that wave is smaller than most people expect. The standard model for planning a 4G cell assumes 20 watts for a narrow channel and 40 watts for a channel of 10 to 20 megahertz, from an antenna 30 metres above the ground in town and 45 in the country {% ref c942 %}. With two or four transmitters per sector, 40 to 80 watts per channel are common. That is an old light bulb. It is enough because the antenna is a mirror. It squeezes the power into a flat beam, about 32 times stronger in its main direction than if it went out evenly (15 decibels {% ref c942 %}). In that beam it looks like a source of 1,300 watts {% ref cown %}. From the side or below there is little.

Only a small part of the electricity leaves the antenna as radio. The rest becomes heat in the amplifiers, the computers and the cooling.

**The way back** from the mast to the network is called **backhaul**. At the end of 2025 about 60 per cent of antenna sites in Germany were on glass fibre and about 41 per cent on a microwave link, the round drum on many masts. Some have both, so the sum is above 100 {% ref cjb %}.

{: .da-bridge}
The drawing shows a steel mast in a field. Most antennas in towns hang somewhere else.

<h2 id="kinds" data-rail="Kinds of mast">Where an antenna can stand</h2>

An antenna wants one thing, a free view over the roofs and trees around it. How it gets up there matters little to the phone. So the network uses whatever is high already, and builds only where nothing is.

@@FIG id="radio-kinds" js="m_kinds" kind="compare" title="Eight ways to get an antenna up, at one scale" h="400" caption="Choose a kind. Lattice mast, pole and roof are drawn at the middle height of the phone masts mapped on OpenStreetMap; the other five are examples of their kind, without a count behind them. Source: OpenStreetMap contributors (ODbL), own count, 1 January 2027; Deutsche Telekom; own drawing." @@

About half of Telekom's masts are steel lattice, the other half concrete {% ref mtkmast %}. The concrete is spun in a round mould until it is dense, a German technique more than a hundred years old. Both send equally well. The lorry decides: concrete comes in long, heavy pieces that need a good road, steel bars can be carried up a forest track {% ref mtkmast %}. Simple steel tubes are used only for small masts of about ten metres, because they sway {% ref mtkmast %}.

Telekom says that most of its masts are 30 to 40 metres high {% ref mtkmast %}. My count on OpenStreetMap agrees roughly. For 3,880 phone masts somebody has entered a height. The middle value is 40 metres, and eight out of ten lie between 15 and 63 {% ref mosm %}. Higher is better in the country and worse in town. A high antenna is heard far away, and in town the next mast, a few streets on, uses the same frequencies.

Some antennas are hidden. In Eggesin, a small town near the Polish border, one sits in the church tower behind wooden slats {% ref megg %}. Wood lets most of the signal through, metal would stop it. In tunnels no antenna sees far, so a cable does the work. It has slots in its metal skin and leaks a little signal along its whole length {% ref mleaky %}.

Sharing is normal as well. On about half of the masts of Telekom's tower company the antennas of competitors hang beside those of Telekom {% ref mtkmast %}. Each has its own panels, radio units and computers. Only the steel, the power line and the fence are common.

{: .da-bridge}
On every one of them hangs the same tall, narrow box. Its shape has a reason.

<h2 id="beam" data-rail="Aiming the signal">Why the panel is tall, and how it aims</h2>

Open the grey box and you find no single antenna. You find a column of small ones, one above the other, each about half a wavelength from the next. At 800 megahertz half a wavelength is 19 centimetres, and in practice the gap is somewhat larger. Eight of them make a panel of about two and a half metres {% ref mown %}.

All of them send the same signal at the same instant. Straight ahead the eight waves arrive in step and add up. Above and below, each has a slightly different way to go, they fall out of step, and most of the signal cancels. So a **tall** column makes a **flat** beam. The rule: an antenna that is large in one direction makes a beam that is narrow in that direction. The box is narrow from side to side because the beam should be wide from side to side, to cover a third of the circle.

A flat beam that leaves a mast horizontally passes over everybody's head and ends in the next cell. Therefore it is pointed down by a few degrees, the **tilt**.

@@FIG id="radio-tilt" js="m_array:tilt" kind="try it" title="A few degrees decide where the cell ends" h="480" caption="Side view. Upper part: the beam of a column of small antennas. Lower part: the strength on the ground, for every distance from the mast, in decibels. Change the tilt and the number of rows and watch the edge of the cell. Calculated for 800 MHz, rows 0.8 wavelengths apart, and the usual loss over open country. Source: own calculation." @@

From a mast of 30 metres, a beam tilted by 6 degrees meets the ground at 270 metres, one of 3 degrees at 540 and one of 2 degrees at 820 {% ref mown %}. A single degree moves the edge of a cell by hundreds of metres. In modern panels nobody has to climb for it: small motors change the delays between the rows, and the beam bends down while the box hangs still.

### Sixty-four small transmitters

An ordinary panel makes one wide beam and leaves it where it is. Everybody in the sector gets the same. For 5G on the fast bands the idea was taken further. The panel is a field of many small transmitters, for example 64, and each can be given its own delay, in every thousandth of a second anew. The section on [sharing the air](#share-air) showed that such a row makes a beam. Here you can aim it.

@@FIG id="radio-array" js="m_array" kind="try it" title="Aim the beam, then serve two people at once" h="560" caption="View from above. The pink bars show how long each small transmitter waits. Move the phone, add transmitters, then switch to two phones. The pattern is calculated for antennas half a wavelength apart at 3.6 GHz. In the second view each transmitter sends a mixture, chosen so that either phone gets its own signal and nothing of the other. Echoes are left out. Source: own calculation." @@

The delays are tiny. For a phone 25 degrees to the side, each of eight transmitters waits 59 picoseconds longer than its neighbour {% ref mown %}. In that time light covers less than two centimetres. The eight waves arrive in step, and the signal is eight times stronger than if the same power had left through a single one. With 64 it is 64 times.

The second view is the real gain. The panel sends to two people **at the same moment on the same frequency**. Each transmitter sends the sum of two signals with different delays. The sums are chosen so that the signal for A cancels where B stands, and the other way round. A piece of air that could carry one video now carries two. This is called **massive MIMO**, and good panels do it with many people at once. In a benchmark in a live 5G network in Seoul, panels with 64 transmitters beat those with 32 by a clear margin, and the gain grew with the load {% ref csrg %}.

Push the two phones close together and the trick fails. The beams merge, and to keep them apart the panel has to waste most of its power. People who stand side by side have to take turns.

How does the panel know where you are? It does not need to. Your phone sends a short known pattern, every small antenna receives it a little earlier or later, and the panel answers with the same differences in reverse. This works best where both directions use the same frequency and take turns, as they do on the 5G band at 3.6 gigahertz.

{: .da-bridge}
Beams divide the air within one cell. The larger gain comes from having many cells.

<h2 id="cell" data-rail="Cells">Why the country is cut into cells</h2>

One strong mast for a large area can use its frequencies only once, like the [giant mast](#air-again) from before. That was the state of the art until the 1970s.

The way out was written down at Bell Labs in December 1947 {% ref ccell %}. Use many weak masts. Each serves a small patch, a **cell**. Far enough away the signal has faded and the same frequency can be used again for somebody else. Capacity then depends on the number of masts, and that can grow.

Plans draw cells as **hexagons**, because hexagons tile a surface without gaps and come close to circles. Real cells look like ink blots. The map shows how far apart the drawing and the town are.

@@FIG id="radio-town" js="m_town" kind="map" title="Two towns cut up by their masts" h="620" caption="Every dot is a place with phone antennas that volunteers have mapped. The lines lie halfway between neighbours, so each patch is the ground closer to this place than to any other. The textbook view puts the same number of places on a regular grid. All operators together; hills, houses and sectors are left out. Hamburg is mapped well, Tübingen only in part. Source: OpenStreetMap contributors (ODbL), own calculation, 1 January 2027." @@

In the middle of Hamburg I count 306 places on 84 square kilometres {% ref mosm %}. Half of them have a neighbour within 208 metres. The smallest patch is about one hectare, a football pitch and a half, and the largest 260. The middle one has 18. The antennas crowd where people crowd, around the station and the shopping streets, and thin out along the river and the parks. Three networks share these places, so one operator's cells are larger than the patches.

Tübingen looks emptier than it is. Volunteers have entered only eight places in the picture. The regulator's own map, the [EMF map](https://www.bundesnetzagentur.de/emf-karte), shows more {% ref memf %}. I come back to this gap [below](#towers-map).

Even this map flatters. A hill, a river or a row of houses pushes the real border by hundreds of metres. And one mast usually makes three cells, since its three antennas each cover a third of the circle, 120 degrees {% ref cizmf %}.

Early networks gave neighbouring cells different frequencies, like a map on which no two neighbours share a colour. In 4G and 5G every cell uses all frequencies. The price is noise at the borders, and it takes a lot of computing to live with it.

| Kind of cell | Reach | Where |
|---|---|---|
| Large rural cell | up to about 10 km | low frequencies, high masts |
| Town cell | a few hundred metres | roofs |
| Small cell | 50 to 150 m, under 10 W effective power | lamp posts, bus stops, stations |

The reaches are from the German industry's information centre {% ref cizmf %}, the power limit from the regulator {% ref csmall %}. At the end of 2025 there were small cells at 3,464 places in Germany {% ref cjb %}.

### Handover: changing masts in a moving train

A train at 300 kilometres an hour covers 83 metres a second. If the masts stand two kilometres apart, it needs a new one every 24 seconds {% ref cown %}, and the call must survive. The phone measures the neighbours all the time and reports. The network decides. Drag the train and see when it does.

@@FIG id="radio-handover" js="handover" kind="try it" title="The call moves to the next mast" h="400" caption="Move the train. The curves are the signal each mast delivers, from a standard formula for path loss (falls by 38 dB for every tenfold distance). The change comes only when the new mast is better by the margin you set. Own calculation; the interruption is from drive tests by Aalborg University and Nokia." @@

The margin looks like hesitation. Without it, a phone on the border would jump back and forth with every flicker of the signal. On this track a margin of 4 decibels still gives three changes on one trip, and 6 give a single one. In drive tests around a Danish city the gap in the data was 24 to 29 milliseconds on average, with single cases above 100 {% ref cho %}. One packet of voice is 20 milliseconds, so you lose a fraction of a syllable. The train itself is a harder problem: its metal body and coated windows swallow much of the signal.

{: .da-bridge}
Handover explains why you can move. The next question is how so many can talk at once.

<h2 id="crowd" data-rail="A full stadium">How can 70,000 people call at once?</h2>

All phones in a cell share the same air. They do not disturb each other because the network cuts frequency and time into small tiles and gives each tile to one phone.

In 4G a tile is called a **resource block**. It is 180 kilohertz wide and lasts half a millisecond {% ref c211 %}. Blocks are handed out in pairs, so the smallest portion is 180 kilohertz for one millisecond. A channel of 20 megahertz has 100 blocks side by side {% ref crb %}. In 5G the usual tile on the fast bands is twice as wide and half as long, 360 kilohertz for half a millisecond {% ref c38 %}.

The **scheduler**, a program in the base station, decides a thousand times a second who gets which tiles. It knows how well each phone hears the mast, who has waited how long, and who is on a call.

@@FIG id="radio-grid" js="grid" kind="try it" title="Twenty milliseconds of air" h="430" caption="One column is a thousandth of a second, one row 180 kHz. Add calls and videos and watch the scheduler fill the tiles. A voice packet needs about two tiles every 20 ms, videos share whatever is left (at an assumed 3 bits per second and hertz). Simplified: signalling and repeats are left out. Own calculation." @@

### The sum

Take one megahertz. It holds five blocks side by side, and 20 milliseconds hold 20 of them in a row: 100 tiles. In good conditions a voice packet fits into two. So one megahertz carries about **50 calls** {% ref cown %}. A doctoral thesis in Aachen simulated this in detail, with interference from neighbours, and found 41 to 48 calls per megahertz and cell {% ref crwth %}. I use 45.

- An ordinary mast, one channel of 20 megahertz, three sectors: 45 × 20 × 3 = **2,700 calls** at a time.
- A stadium with 14 sectors and 60 megahertz in each direction: 45 × 60 × 14 = **37,800 calls**, in one operator's network. Three such networks together: 113,400. The 14 is what Telekom built in Leverkusen (below); the 60 megahertz is my assumption.

So 70,000 calls at once do fit, about 23,000 in each of the three networks, in a stadium that was built for it, as long as nobody does anything else. With three ordinary masts, one per operator, there is room for only 8,100. The number of sectors does the work. In Leverkusen Telekom hung 41 antennas over the stands in the summer of 2026 and cut the ground, where more than 30,000 phones log on during a sold-out match, into 14 sectors {% ref cbay %}.

@@FIG id="radio-stadium" js="stadium" kind="try it" title="Who gets through?" h="520" caption="Each dot stands for 100 spectators. Calls possible = 45 per MHz and sector × MHz × sectors × three networks × the share of the air left for voice. The figure starts with ordinary masts (20 MHz, three sectors each: 8,100 calls); Everybody calls switches to the stadium (60 MHz, 14 sectors: 113,400). Own calculation with the Aachen figure; that is a ceiling for the radio, real equipment may limit earlier, and sectors that overlap disturb each other." @@

In normal life far fewer people call. A planning exercise at the Swedish university KTH reckons with 25 thousandths of a line per person in the busiest hour {% ref ckth %}, meaning that at any moment one person in 40 is on the phone. For 70,000 people that is 1,750 calls. Across Germany people spoke for 131.6 billion minutes from mobile phones in 2025 {% ref cjb %}. Spread evenly, that is about 250,000 calls at any moment, fewer than three per antenna site {% ref cown %}.

### Why it still fails

**Pictures fill the air.** A call needs around 20 kilobits a second. Uploading a video at 5 megabits a second takes as much as 250 calls {% ref cown %}. After a goal, thousands do it in the same minute. Voice goes first, but messages and pictures wait.

**Everybody knocks at the same second.** Before a phone is given a tile it must send a first short burst. A cell offers 64 different ones at a time {% ref c211 %}. With, say, 100 such moments a second that is 6,400 slots. If phones choose at random, at most 37 per cent can be used without collision, about 2,350 a second {% ref cown %}. When 8,000 people under one antenna press call together, most collide, try again, and collide again. The queue at the door is full while the hall is half empty.

**New Year's Eve** joins both. Between midnight and one o'clock Telekom counted almost 20 times as many calls as usual for that hour. In the whole night there were twelve million, against five million on a normal night {% ref csil %}. That hour alone works out at about 1,600 calls a second {% ref cown %}. O2 saw 21,000 gigabytes of uploads in the quarter of an hour before midnight and 55,000 in the one after {% ref csilv %}. The networks bear it far better than they did in the days of the SMS.

### What operators do before a big event

They build a small town's network and take it down again. The Munich Oktoberfest of 2026 is well documented. For 16 days Telekom added 14 sites to the ones around the ground, four inside the beer tents and ten on the open ground. It used an extra band at 1,500 megahertz there for the first time, laid two lines of 10 gigabits a second, and kept a crew on the spot in a container {% ref mokt %}. O2 put up 21 extra sites with 51 pieces of radio equipment, some of it inside street lamps {% ref mokt3 %}.

The reason is in the traffic. Telekom's network alone carried 449,000 gigabytes from the festival, half as much again as the year before, and more than half of it over 5G {% ref mokt2 %}. No beam and no clever scheduler makes up for that. It needs more sectors, each serving fewer people.

Most events are smaller, and for them the mast comes on wheels. Telekom set up 191 mobile sites at 98 events in 2025 {% ref cins %}.

{: .da-bridge}
After two weeks the festival ground is an empty field again. Where do the antennas stand on ordinary days?

<h2 id="towers-map" data-rail="Germany's masts">Where are the phone masts?</h2>

There is an official answer and an open one. The official one is the regulator's [EMF map](https://www.bundesnetzagentur.de/emf-karte). Every transmitter site with a certificate is on it, with the height of each antenna, its direction and its safety distance {% ref memf %}. If you want to know what stands on the roof across your street, look there. It is made for looking up single places, one at a time.

The open answer is OpenStreetMap, the map that volunteers draw. I took every mast, tower and antenna in Germany from it on 1 January 2027, and merged what stands within 15 metres of each other {% ref mosm %}.

@@FIG id="radio-masts-map" js="m_map" kind="map" title="14,862 mapped phone masts, and the squares where a network is missing" h="720" caption="Zoom in, or jump to a place, and tap a dot for its height and kind. Masts: places that volunteers have marked as used for mobile phones, far from all that exist; the chips also show 17,100 radio masts whose use nobody has entered. Missing networks: number of the three large networks with 4G or 5G in each square, end of June 2026, as reported by the operators; the darkest squares have none. Grey lines are motorways. Sources: OpenStreetMap contributors (ODbL), own count, 1 January 2027; © Bundesnetzagentur, Mobilfunk-Monitoring; outlines © BKG, dl-de/by-2-0." @@

**What the map does not know.** It shows 14,862 places marked as phone masts. The regulator had certified 73,095 places at the start of 2025 {% ref cemf %}. So volunteers have marked about one in five, at best {% ref mown %}. Another 17,100 radio masts are drawn without a word about their use. Many of them will carry phone antennas, others belong to the police, the railway or radio amateurs.

The gaps lie in the mapping. Hamburg has 750 marked places. Berlin, with more land and twice the people, has 225. No network is built like that, so Hamburg must have the busier mappers. Roofs are missed most, because nobody sees them from the street: of the marked places, 11,114 are masts or towers of their own (or of no recorded kind) and only 3,748 stand on a roof, a chimney or another building {% ref mosm %}. So the map is good for patterns and bad for counting. One pattern stands out when you zoom in: strings of dots along the motorways. Every fifth mapped mast stands within a kilometre of one, on 7 per cent of the country's ground {% ref mown %}.

How many masts are there, then? It depends on what is counted, and the official numbers differ for good reasons.

| What is counted | Number | Date |
|---|---:|---|
| Places with a site certificate from the regulator {% ref cemf %} | 73,095 | 1 Jan 2025 |
| Antenna sites, a shared one counted once per operator {% ref cjb %} | 93,395 | end of 2025 |
| Base stations, one per site and generation {% ref cjb %} | 238,820 | end of 2025 |
| Small cells, places {% ref cjb %} | 3,464 | end of 2025 |

Spread evenly, the certified places would give one for every five square kilometres and one for every 1,140 people {% ref mown %}.

@@FIG id="radio-stations" js="charts30:stations" kind="chart" title="Base stations in Germany by generation" caption="Number at the end of each year. A site with 2G, 4G and 5G counts three times. Source: Bundesnetzagentur, Jahresbericht Telekommunikation 2025." @@

By operator, in their own numbers for the end of 2025: Telekom 36,450 sites, O2 29,000, Vodafone more than 27,000, 1&1 around 2,000 {% ref cins %}.

{: .da-bridge}
Switch the map to the missing networks. The dark squares sit in hills and forests. The next figure shows why.

<h2 id="valley" data-rail="Why your valley has nothing">Why your valley has nothing</h2>

A mast reaches as far as it can see, and a little further. What it cannot see, it reaches badly. Below is real ground: 17 by 13 kilometres of the Swabian Alb south of Reutlingen, a high plain cut by deep valleys, with heights from 352 to 867 metres {% ref mdem %}. One mast of 30 metres stands on the plain. The phone is in Honau, in the valley, 1.3 kilometres away.

@@FIG id="radio-plan" js="m_plan" kind="try it" title="Put up a mast and see what it reaches" h="760" caption="Drag the mast and the phone. The cut below the map runs from the best mast to the phone. Fill the map lets the computer add masts until about 95 per cent of the ground has a signal. The second view shows the real network. Assumed: 40 W on 10 MHz, 15 dB gain from the antenna, a phone 1.5 m above ground that needs −109 dBm, with 4 dB in reserve. Left out: trees, houses, reflections, the weak way back from the phone, and disturbance by other cells. Sources: Copernicus DEM © DLR and Airbus, provided by the European Union and ESA; formulas of 3GPP and ITU; © Bundesnetzagentur, June 2026; OpenStreetMap contributors (ODbL); own calculation." @@

With this one mast, 41 of 231 square kilometres have a signal, less than a fifth of the map {% ref mown %}. Honau has none, although the mast is close enough to walk to.

Two things weaken the signal. The first is **distance**. In open country the standard model takes away 103 decibels over the 1.3 kilometres {% ref m901 %}. That alone would be harmless. The second is the **hill**. Where the edge of the plain cuts off the view, the wave has to bend down over it. Physics allows this, at a price. The price depends on how far the edge sticks up into the line of sight, measured in the units of the wavelength. Engineers write it as one number, $$v$$, and the loss in decibels is {% ref m526 %}

$$J = 6.9 + 20 \log_{10}\left(\sqrt{(v-0.1)^2+1} + v - 0.1\right)$$

For the path to Honau $$v$$ is 20, and the formula gives 39 decibels. The method adds another 10, because real country is rougher than a single edge. Together the hill takes 49 decibels, so a hundred-thousandth of the signal is left {% ref mown %}. The phone would need 13 decibels more than it gets.

Now try three things.

**Change the band.** Low frequencies have long waves, lose less on the way and bend more easily. With masts of 30 metres, covering 95 per cent of this ground takes 8 masts at 700 megahertz, 12 at 1,800 and 16 at 3,600 {% ref mown %}. This is why the low bands are called coverage bands.

**Go indoors.** Modern windows are coated with a thin layer of metal that keeps the heat in, and radio out. For such a house the standard loss is 18 decibels at 700 megahertz and 27 at 3,600 {% ref m901 %}. To serve people in such houses everywhere on the map, 17 masts are needed at 700 megahertz and 27 at 1,800. At 3,600 even 60 do not reach the 95 per cent {% ref mown %}.

**Raise the mast.** From 30 to 50 metres saves one to three masts out of sixteen, no more. Better to put a second mast into the valley. That is the button "Mast where the phone is", and it is what really happens: a place behind a hill needs a mast of its own, even if it is a single village.

### How good is this calculation?

I tested it against the real network. OpenStreetMap shows eleven phone masts in this frame. I let all eleven send at 700 megahertz, from 30 metres where no height is entered, and compared the result with the regulator's map. Where the regulator lists three networks, my sum finds a signal on 91 per cent of the ground. Where it lists none, my sum still finds one on 42 per cent {% ref mown %}. So it gets the good places right and is far too kind to the bad ones. Most ground without a signal in Germany is forest (next section), and trees are missing from my sum. Operators calculate with trees, houses and the true power of every antenna, and then drive out to measure.

The real network fills the frame better than one would think from my numbers. In 2.4 per cent of the squares there is no 4G or 5G at all, in 81.2 per cent all three networks are there {% ref mnet %}.

{: .da-bridge}
One valley is a sum. The whole country is a list of obligations, and somebody has to check them.

<h2 id="gaps" data-rail="The missing signal">What is missing, and who has to fix it</h2>

The regulator asks operators for the signal strength in every square of 100 by 100 metres, outdoors, 1.5 metres above ground {% ref cmon %}. A square counts as served if the operator's computer expects at least −109 dBm there {% ref mpar %}. That is 13 millionths of a billionth of a watt, and it is enough for about 2 megabits a second. A **white spot** has neither 4G nor 5G from anybody. A **grey spot** has it from at least one but not from all three.

@@FIG id="radio-coverage" js="cover" kind="map" title="Mobile coverage in the 400 German districts" h="640" caption="Share of each district's area, June 2026. Choose what to show, point at a district for its numbers. The data are reported by the operators for outdoors, and indoors it is worse. Sources: Bundesnetzagentur, Mobilfunk-Monitoring; outlines © BKG 2026, dl-de/by-2-0, simplified." @@

In June 2026, 1.7 per cent of Germany's area was white, 12.6 per cent grey, and 0.2 per cent had no network at all, not even for a call {% ref cmon %}. Counted by households the white share is 0.04 per cent. The worst district is Berchtesgadener Land with 21.2 per cent, followed by Garmisch-Partenkirchen with 14.0. In 66 districts there is no white square at all {% ref cmon %}.

A federal study in 2025 found that 83 per cent of the white area is forest, against 29 per cent of the country {% ref cwhite %}. Mountains throw radio shadows, nature reserves limit building, and few customers pay for a mast with a long power line. "95 per cent of the population" can therefore be true while your valley has nothing.

Between operators the gap is wide. Telekom's 5G reached 89.9 per cent of the area, O2's 80.2 and Vodafone's 77.2 {% ref canb %}. As a check, 60,000 volunteers measured with an app for a week in the summer of 2026. Fewer than one in a hundred of nearly 20 million points had no signal {% ref cweek %}. Volunteers measure where people go, so this says little about the forest.

### Seven years of closing gaps

@@FIG id="radio-history" js="m_charts:history" kind="chart" title="The gaps shrank fast, then slowly" h="300" caption="Share of Germany's area, outdoors, reported by the operators. The figure for January 2024 is rounded in the source, so the small step up after it means nothing; The value for January 2025 is from a federal study. Sources: Bundesnetzagentur, press releases of 2021 to 2025 and Mobilfunk-Monitoring, June 2026; Federal Ministry for Digital, study of white spots, 2025." @@

Before 2020 nobody had a proper map. A federal study put 4G at 90 per cent of the area in 2019. The first official survey, in October 2020, found 96.5 per cent, and 0.3 per cent of the country without any network {% ref mw20 %}. The rules of counting were widened in 2021, so the years before and after cannot be compared exactly {% ref mpar %}.

A year later 3.9 per cent was white {% ref mw21 %}. By January 2024 it was about 2 {% ref mw24 %}, and by June 2026 it was 1.74 {% ref cmon %}. The first half of the gap closed in little more than two years. Since then it has moved by a few tenths. What is left is the expensive rest. 5G went the other way and raced from 53 per cent of the area to 96 in less than five years {% ref mw21 cmon %}, largely because it was switched on at masts that already stood. The steps between are in the chart {% ref mw24b cwhite mw25b %}.

### What operators have promised

Operators do not own their frequencies. They hold them for some years, and the state attaches conditions. This is the list so far.

| By | What has to be reached | Set in |
|---|---|---|
| start of 2020 | 98 % of households with 50 Mbit/s per sector, motorways and fast railway lines {% ref mobl21 %} | auction of 2015 |
| end of 2022 | 98 % of households in every state, all motorways, the main federal roads and railways with 100 Mbit/s; 1,000 5G stations and 500 stations in white spots {% ref mobl23 %} | auction of 2019 |
| end of 2024 | the other federal roads with 100 Mbit/s; state roads, seaports, main waterways and other railways with 50 {% ref mobl23 %} | auction of 2019 |
| 2029 | 99 % of households in thinly settled municipalities and all federal roads with 100 Mbit/s; state roads and inland waterways with 50 {% ref mobl25 %} | extension of 2025 |
| 2030 | 99.5 % of the area and all district roads with 50 Mbit/s {% ref mobl25 %} | extension of 2025 |

The first deadline was missed. The regulator threatened penalties, and by November 2021 all three had caught up {% ref mobl21 %}. At the next one the operators reported the roads as almost complete, with holes above all in tunnels {% ref mobl23 %}. The last line of the table is the new idea. Until now obligations counted households and roads. From 2030 they count **ground**, and then a wooded slope weighs as much as a market square. In June 2026 the best single network had 4G on 92.6 per cent of the ground, and all together on 97.8 {% ref cmon %}.

### Roads and railways

@@FIG id="radio-ways" js="m_charts:roads" kind="chart" title="Where a traveller loses the network" h="380" caption="Share of the length, or of the area in the last row, that each operator reports as not served outdoors, June 2026. Inside a car or train it is worse. Source: Bundesnetzagentur, Mobilfunk-Monitoring, June 2026; own subtraction from 100." @@

Motorways are nearly closed, down to a quarter of a per cent without 4G. On federal roads and along railways about 2 per cent is missing in each network, and on small roads 5 to 7 {% ref cmon %}. On a drive of 50 kilometres over district roads that is about three kilometres without 4G, and they are the same three every day.

These are the operators' own calculations. To check them, the regulator sends out cars. Eight phones sit in a holder inside the car, four for calls and four for data {% ref mmess %}. A phone call is held for four minutes, a download for 30 seconds. At 120 kilometres an hour that is one kilometre of road, so a short hole can hide in an average. The phones are inside the car on purpose, because that is where people use them.

{: .da-bridge}
Most holes that remain need a new mast. That takes longer than one would think.

<h2 id="build" data-rail="Building a mast">How a mast gets built, and why it takes two years</h2>

The steel stands within days. The papers take the rest.

@@FIG id="radio-build" js="m_build" kind="step by step" title="From a circle on the map to the first call" h="600" caption="Next goes from step to step. An invented hill with an ordinary lattice mast of 40 metres. Steps after the German tower company's own description; sizes of trees and machines only roughly to scale. Sources: Deutsche Funkturm; Deutsche Telekom; own drawing." @@

It begins with a **search circle**. The planners see a hole in the coverage and draw a circle round it. The mast must stand inside. The law says that the municipality is asked early, and it may propose places {% ref mdfmg %}. Then somebody has to say yes: a farmer, a parish, the owner of a tall house. Deutsche Funkturm asks for about 150 square metres of ground and a power line for 8 kilowatts, or 10 square metres on a roof and 3 kilowatts {% ref mdfmg %}.

**What does the owner get?** There is no official list. A farmers' magazine advises not to sign for less than 3,000 euros a year and reports that offers are often 2,000 or below {% ref mrent %}. A property portal calls 3,000 to 10,000 realistic, depending on the place {% ref mimmo %}. Contracts run mostly for about 15 years {% ref mtkmast %}.

**How long does it take?**

| Step | Time |
|---|---|
| Radio planning and choosing the place | 3 to 12 months {% ref mdfmg %} |
| Building permit | about 12 months in many cases {% ref mvatm %}; up to 14, depending on the state {% ref mbitkom %} |
| Building, from the empty plot | about three months, the mast itself a few days {% ref mtkmast %} |
| From search to switch-on | often two years and more {% ref mvatm %} |

These numbers come from the industry, which wants faster permits. The federal government's own programme tells the same story, and worse. It pays for masts where no operator would build. It began in June 2021 and had approved 267 by the end of 2024, most of them in the last year. In May 2026 five were on the air, and for 225 no digger had arrived {% ref mbrh %}. None was finished within the 14 months that the rules allow. The building permits alone took six and a half months on average. The programme's own list of reasons names objections from municipalities, owners who change their mind, nature protection and objections from the armed forces {% ref mbrh %}.

**What does it cost?** The 267 approved masts cost 301 million euros, seven years of operation included. That is 1.1 million each, with a range from 370,000 to 3.8 million {% ref mbrh mown %}. These are the hard places, far from power and fibre, so the average is no price for an ordinary mast. I found no official figure for one. In the meantime the operators closed most of the gap by themselves. The auditors now ask why more than 250 masts should be paid for to reach the last 0.02 per cent of households {% ref mbrh %}.

### The certificate, and what arrives at your window

Before a site with more than 10 watts of effective power may send, it needs a **site certificate** {% ref csmall %}. The regulator takes all transmitters on the mast, old and new, assumes that all send at full power, and works out how far away a person has to stay. Inside that distance nobody may be able to stand. On a mast that is easy, since the air in front of the antennas is empty. On a roof it can mean a locked door.

You can do the sum. Take one antenna with one channel, an effective power of 1,265 watts in its beam. The field at a distance $$d$$ is

$$E = \frac{\sqrt{30 \cdot P}}{d} = \frac{195}{d}\ \text{volts per metre}$$

with $$d$$ in metres. At 800 megahertz the German limit is 38.9 volts per metre {% ref ebim %}. So the safety distance is 195 / 38.9 = **5 metres**, straight ahead of the antenna {% ref mown %}. A real certificate from October 2025, chosen because it is small, has three antennas at a height of 10.3 metres. Its distance is 6.87 metres in the beam and 1.04 metres above and below {% ref mcert %}.

And at your window, 200 metres away, right in the beam? 195 / 200 is about 1 volt per metre, or 2.5 thousandths of a watt on a square metre. The limit is about 4 watts, 1,600 times as much {% ref mown %}. With ten such channels on the mast it would still be 160 times. Directly under the mast it is usually less than at 200 metres, because the beam passes overhead. What this means for the body is the subject of the section on [whether it is dangerous](#health).

{: .da-bridge}
The mast is on the air. It now depends on a cable in the ground.

<h2 id="blackout" data-rail="When the power fails">What happens when the power fails?</h2>

For a moment, nothing. Batteries take over. In Germany many sites have enough for only about 30 minutes {% ref cbat cbat2 %}. That fits the usual fault: in 2024 the average customer was without power for 11.7 minutes in the whole year {% ref mres26 %}.

Long failures are rare, and then the network goes at the moment when everybody needs it. In January 2026 a fire on a cable bridge in Berlin cut off about 45,000 households, and it took about 100 hours until the last had electricity again {% ref mres26 %}. Afterwards an expert commission asked for 72 hours of reserve. The federal government has declined to prescribe it {% ref cbat2 %}. The sum explains the reluctance. A site draws about 5.5 kilowatts ([below](#owners)). Half an hour needs 2.75 kilowatt-hours, a box of batteries. 72 hours need almost 400, as much as five or six electric cars hold, at tens of thousands of places {% ref mown %}.

A diesel generator would do it, as long as somebody brings it and keeps filling the tank.

### The flood of July 2021

In a flood nobody can bring anything. In the night to 15 July 2021 the rivers Ahr and Erft destroyed whole villages. 300 of Telekom's mobile sites went silent at once. 160 came back quickly. 133 were hit harder, and what they lacked was mostly power, and a road to get there {% ref mflood %}. Vodafone reported a station that stood two metres under water {% ref mflood2 %}.

What helped was radio itself. Streets and bridges had been torn away together with the cables in them {% ref mflood %}. Where a site could not be repaired, the technicians set up a mobile one and linked it by microwave to the next place that still worked. The regulator allowed such provisional links at short notice {% ref mres22 %}. By 21 July over 90 per cent of Telekom's sites in the region were back {% ref mflood %}. Vodafone had 80 per cent of its sites running again on 19 July, and on the 27th about 99 per cent of its customers in the area had reception {% ref mflood2 %}.

The regulator has drawn lessons, and updated them in November 2026 {% ref mres26 %}. After a flood it is hard to bring fuel or generators even to sites that are still whole. One idea in the paper is a **skeleton network**: pick out those existing masts that are enough for basic service, give them the better reserves and start them first. Another is to let every phone use any network that still works. For emergency calls this is the law already. Both are proposals, nothing has been decided.

{: .da-bridge}
Batteries, steel and cables belong to somebody. It is seldom the name on your bill.

<h2 id="owners" data-rail="Owners, makers, energy">Who owns the masts, who builds the radios, who pays for the power</h2>

Operators have sold or spun off most of their masts to **tower companies**. These rent out space, and one mast with three tenants earns three rents.

| Company | Sites | Owners |
|---|---|---|
| GD Towers (Deutsche Funkturm, DFMG) | about 44,600 in Germany and Austria {% ref cdfmg %} | investors 51 %, Deutsche Telekom 49 % |
| Vantage Towers | 20,436 large sites in Germany, March 2026 {% ref cvt %} | Vodafone and investors |
| American Tower (ATC) | 15,501 in Germany, end of 2025 {% ref catc %} | listed in New York, partners in Europe |

The radios come from very few makers. By revenue the order in 2025 was **Huawei, Ericsson, Nokia, ZTE, Samsung** {% ref comd %}. The five share about 95 per cent of a world market of 35 billion dollars {% ref comd %}.

In Germany Huawei is said to be on about 58 per cent of the sites, an estimate by the consultancy Strand {% ref chw %}. The government and the operators agreed in 2024 that Chinese parts leave the core by the end of 2026 and critical functions of the radio network by the end of 2029 {% ref chw2 %}. The worry is less about listening in, since the traffic is encrypted, than about dependence: whoever maintains the software could switch it off.

### Two or three kettles that never switch off

The German radio networks use an estimated 4 to 5 terawatt-hours of electricity a year, just under one per cent of the country's consumption {% ref cwik %}. Divided by 93,395 antenna sites, that is about 48,000 kilowatt-hours each, as much as 14 households with 3,500 {% ref cown %}. Every site draws 5.5 kilowatts on average, whether or not anybody calls. Where do they go?

@@FIG id="radio-energy" js="m_charts:energy" kind="chart" title="Where the watts of a site go" h="330" caption="Shares named by the operators' alliance NGMN, applied to the German average of 5,500 watts. Cooling is the upper end of their range; sites with equipment in the open air need far less. Sources: NGMN, Network Energy Efficiency, 2023; WIK 2025; own calculation." @@

The largest share goes into the radio units with their amplifiers, and up to as much again into cooling the site {% ref mngmn %}. The computers need little. That is why new radio units hang at the top of the mast in the wind, where no fan has to run, and why newer stations put their amplifiers to sleep for fractions of a millisecond when there is nothing to send.

A site that draws nearly the same power empty or full gets more efficient with every gigabyte. The worldwide average was about 0.12 kilowatt-hours per gigabyte in 2024, down from 0.24 in 2020 {% ref cwik %}.

{: .da-bridge}
So much for Germany. How does it compare?

<h2 id="world" data-rail="The world">Masts around the world</h2>

Every country counts its masts, and no two count the same thing. I have sorted the numbers into three groups and divided by the population {% ref mwb %}. Beside Germany's they come from France {% ref mfr %}, the United States {% ref mus %}, India {% ref min %}, Japan {% ref mjp %}, South Korea {% ref mkr %}, China {% ref mcn %} and Britain {% ref muk %}.

@@FIG id="radio-world" js="m_charts:world" kind="chart" title="Places, stations, 5G: three ways to count" h="400" caption="Per 10,000 people. The note under the bars says what each country counts. Sources: ANFR, Bundesnetzagentur, WIA, Government of India, data.go.kr, MCA, Chinese Ministry of Industry, Ofcom (read in a search result only); population 2025, World Bank; own division." @@

In **places** the four countries lie close together, between six and eleven for every 10,000 people. In **stations** they lie far apart, and much of that is bookkeeping. South Korea licenses every single station, so 1.6 million of them serve 52 million people. Germany counts one per site and generation.

**China** builds on another scale. It had 4.83 million 5G base stations at the end of November 2025, 37 per cent of all its base stations, and 579,000 more than eleven months earlier {% ref ccn %}. In eleven months China added more than eight times what Germany has. Per person the gap is smaller: about 34 per 10,000 people in China and 8 in Germany {% ref cown %}.

**India** runs 863,000 towers and 3.4 million base stations, a third fewer places per person than Germany.

| | Germany | World |
|---|---|---|
| Lines | 106.4 million SIM profiles in use, 2025 {% ref cjb %} | 8.8 billion connections {% ref cgsma %} |
| People with a phone | | 5.8 billion, about 70 per cent {% ref cgsma %} |
| 5G | 67,272 base stations, end of 2025 {% ref cjb %} | over 3.4 billion subscriptions, autumn 2026 {% ref cemr %} |
| Data per month | 8.4 GB per SIM, 2025 {% ref cjb %} | 25 GB per smartphone, 2026 {% ref cemr %} |

Registered SIM profiles in Germany are far more numerous, 230.9 million in the third quarter of 2026 {% ref csim %}. That figure includes cars, meters and other machines. Of the 10.9 billion gigabytes that Germany moved in 2025, voice was less than one per cent: about 250,000 calls at 24 kilobits per second make 6 gigabits a second, while the average data stream is 2,750 {% ref cown cjb %}. The telephone network has become a data network on which one can also telephone.

### What a gigabyte costs

The last large comparison is from 2023. The website Cable.co.uk took tariffs in 237 countries and worked out the price of one gigabyte {% ref mgb %}.

| Country | 1 GB, 2023 |
|---|---:|
| Israel, the cheapest | $0.02 |
| Italy | $0.09 |
| France | $0.20 |
| United Kingdom | $0.62 |
| Germany | $2.14 |
| World average | $2.59 |
| Japan | $3.48 |
| United States | $6.00 |
| Zimbabwe, the dearest | $43.75 |

Read it with care. The number is the middle of all tariffs on offer, including bad ones that few people buy, and large contracts are much cheaper per gigabyte.

### How Africa skipped the landline

@@FIG id="radio-skip" js="m_charts:skip" kind="chart" title="One per cent had a landline, and then came the mast" h="400" caption="Lines per 100 people. Africa* is Africa south of the Sahara. Mobile lines are SIM cards, and many people have two, so 96 lines do not mean 96 people. Source: World Bank, from data of the ITU, 1990 to 2025." @@

A landline needs a wire to every house. South of the Sahara that network was never built. At its peak, in 2009, there were 1.6 lines for every 100 people, against more than 60 in Germany {% ref mwb %}. Then came the mast, which reaches a whole valley without a single wire. Mobile lines went from 2 per 100 people in 2000 to 44 in 2010 and 96 in 2025 {% ref mwb %}. Most of a continent went straight to the next technology.

The network is there now, and something else is missing. In the whole of Africa 9 per cent of the people live where no mast offers internet. Another 63 per cent live within reach of one and do not use it {% ref mafr %}. The industry names the price of phones first, then skills {% ref mafr %}.

{: .da-bridge}
Nine per cent in Africa, and the wooded slope behind your village: some places will never get a mast. For them the antenna has to go higher than any steel can carry it.
