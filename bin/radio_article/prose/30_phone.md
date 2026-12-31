<p class="da-part">Part<strong>The phone network</strong></p>

<h2 id="phone" data-rail="The phone wakes">What a phone does when you switch it on</h2>

A mobile phone is a small radio that can both listen and speak. Alone it reaches a few kilometres at best, less in a town. It can call Australia because the radio path is only the first and the last step. Somewhere near you stands a mast, and from the mast onwards the call runs through cables. The **phone network** is these masts, the cables between them, and the computers that know where every phone is.

When you switch the phone on, it knows nothing about where it is. It works through a fixed list.

1. **It listens.** It tunes through the frequencies it knows, one after another. Every mast repeats a short, known signal many times a second, like a lighthouse. The phone looks for the strongest one.
2. **It reads the notice board.** On the same frequency the mast broadcasts which operator it belongs to, which cell this is, and when and how a phone may answer.
3. **It asks its SIM card who it is.** The **SIM** (subscriber identity module) is a tiny computer on a chip. It holds a subscriber number and a secret key. An **eSIM** is the same thing soldered into the phone, with the content loaded over the internet in place of a plastic card.
4. **It registers.** It sends its number to the network. In a full 5G network the personal part of the number is encrypted first, so that a listener on the air cannot read it {% ref c501 %}.
5. **Both sides prove who they are.** The network sends a random number. The SIM mixes it with its secret key by a fixed recipe and sends back the result. The network, which holds a copy of the key, does the same sum and compares. The key itself never travels through the air. In the same exchange the network proves that it is genuine, and both sides derive fresh keys to encrypt what follows.
6. **It is entered in the book.** The core of the network notes the group of cells in which this phone was last seen.

Then the phone does the most important thing for its battery: it goes to sleep. In this **idle** state it holds no connection. It wakes for a moment at agreed times to hear whether somebody wants it. The interval is broadcast by the mast {% ref c304 %}. A common choice is 1.28 seconds, so the radio is off almost all the time.

The network therefore does not know exactly which mast you are near. It knows the group, often dozens of cells, called a **tracking area**. When you leave the group, the phone reports once. When a call comes in, the network has all cells of the group call out the phone's temporary number. This is **paging**, the same as an announcement in a railway station: everybody hears it, one person gets up.

It is a bargain between two costs. Were the area a single cell, a phone in a train would have to report at every mast. Were it the whole country, every call would be announced on every mast.

{: .da-bridge}
A sleeping phone that can be woken is all the network needs, so now you can press the green button.

<h2 id="call" data-rail="One call">What happens when you press call</h2>

Between the tap and the ringing tone lie one to four seconds. In a worldwide comparison published in October 2026 the median was 1.87 seconds for calls over 4G {% ref cook %}. In that time two phones, two masts and several computer centres have to agree. The walk-through follows one call between two sleeping phones.

@@FIG id="radio-call" js="call" kind="step by step" title="One call, from thumb to ear" h="420" caption="Go through the steps and watch the clock. The total of 3.7 seconds for two sleeping phones is a field measurement (UiTM); the split into single steps is my own estimate, fitted to the four measured cases below. The drawing is a scheme, not to scale." @@

Three things in it are worth a second look.

**The phone has to ask for permission to speak.** Nobody may transmit whenever they like, or all would drown each other. The first message is a short burst at a moment meant for everybody. If two phones pick the same burst, both fail and try again after a random pause. This will matter in the stadium.

**Voice is data.** In 4G and 5G there is no line held open for a call. Your voice is cut into pieces of 20 thousandths of a second. Each is squeezed to a few hundred bits: at a usual quality of 12.65 kilobits per second, a finished packet with its labels is 424 bits {% ref cvolte %}. Fifty such packets a second go each way. The system is called **VoLTE**, voice over LTE, and in 5G **VoNR**. The computers that find the other person, set up the call and end it are the **IMS** (IP multimedia subsystem). Think of it as the exchange with the plugs, rewritten as software.

**Voice has right of way.** The network marks these packets, so that they pass before a video. This is the main difference from a call in WhatsApp, which travels as ordinary data and queues with everything else.

Waking up costs more than the distance. The field trial measured all four cases {% ref cuitm %}:

@@FIG id="radio-setup" js="charts30:setup" kind="chart" title="Sleeping phones make a call slower" caption="Time from the first call message to the ringing tone, in seconds, over 4G. One field trial, so take the pattern and not the exact values. Source: UiTM." @@

Light in glass covers about 200 kilometres in a thousandth of a second. From Hamburg to Munich, roughly 800 kilometres of cable, the signal needs 4 milliseconds {% ref cown %}. So the wait is spent on waking, asking and agreeing.

### A message and a web page

A **text message** (SMS) is much simpler. It has room for 160 characters and slips into the same signalling channel that is used for paging and call set-up. It goes to a message centre, which stores it. If the other phone is off, the centre waits and tries later. A message in WhatsApp or Signal is ordinary internet data instead, sent to a server of that company. Germans sent 2.9 billion SMS in 2025, down from 7.8 billion in 2021 {% ref cjb %}.

A **web page** begins like a call: the phone wakes and gets a connection. Then it asks a name server for the address of the site, opens an encrypted link and requests the page. Each of these is a question and an answer, a **round trip**, of perhaps 30 to 50 milliseconds over 4G. A page of 2 megabytes is 16 million bits. At 50 megabits a second it takes 0.3 seconds {% ref cown %}. A page often feels slow because of the many round trips, even when the bits flow fast.

{: .da-bridge}
In all of these the phone talked to one thing only: the grey box and the panels on the nearest roof.

<h2 id="tower" data-rail="The mast">What is on the mast</h2>

People say "tower", but in towns most sites are roofs. Either way the parts are the same. The drawing takes one apart from the top down.

@@FIG id="radio-mast" js="mast" kind="step by step" title="A mobile mast, part by part" h="560" caption="Next goes from part to part: the lit part is the one the text is about. Shapes follow common lattice masts with three sectors; the mast is shortened, the parts at the top are drawn larger than life so that they can be seen." @@

The numbers behind it are smaller than most people expect. The standard model for planning a 4G cell assumes 20 watts for a narrow channel and 40 watts for a channel of 10 to 20 megahertz, from an antenna 30 metres above the ground in town and 45 in the country {% ref c942 %}. With two or four transmitters per sector, 40 to 80 watts per channel are common. That is an old light bulb. It is enough because the antenna is a mirror. It squeezes the power into a flat beam, about 32 times stronger in its main direction than if it went out evenly (15 decibels {% ref c942 %}). In that beam it looks like a source of 1,300 watts {% ref cown %}. From the side or below there is little.

A small part of the input leaves the antenna as radio. The rest becomes heat in the amplifiers, the computers and the cooling.

**The way back** from the mast to the network is called **backhaul**. At the end of 2025 about 60 per cent of antenna sites in Germany were on glass fibre and about 41 per cent on a microwave link, the round drum on many masts. Some have both, so the sum is above 100 {% ref cjb %}.

**If the power fails**, the battery takes over. In Germany many sites have a buffer of only about 30 minutes {% ref cbat cbat2 %}. After the Berlin power cut of January 2026 an expert commission asked for 72 hours. The federal government has declined to prescribe it {% ref cbat2 %}.

{: .da-bridge}
A transmitter this weak covers a small patch, and that is on purpose.

<h2 id="cell" data-rail="Cells">Why the country is cut into cells</h2>

Suppose Germany had one giant mast in the middle. Its frequencies could be used once. With room for a thousand calls, a thousand people in the whole country could talk. That was the state of the art until the 1970s.

The way out was written down at Bell Labs in December 1947 {% ref ccell %}. Use many weak masts. Each serves a small patch, a **cell**. Far enough away the signal has faded and the same frequency can be used again for somebody else. Capacity then depends on the number of masts, and that can grow.

Plans draw cells as **hexagons**, because hexagons tile a surface without gaps and come close to circles. Real cells look like ink blots. A hill, a river or a row of houses pushes the border by hundreds of metres. One mast usually makes three cells, since its three antennas each cover a third of the circle, 120 degrees {% ref cizmf %}.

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

**Everybody knocks at the same second.** Before a phone is given a tile it must send that first short burst. A cell offers 64 different ones at a time {% ref c211 %}. With, say, 100 such moments a second that is 6,400 slots. If phones choose at random, at most 37 per cent can be used without collision, about 2,350 a second {% ref cown %}. When 8,000 people under one antenna press call together, most collide, try again, and collide again. The queue at the door is full while the hall is half empty.

**New Year's Eve** joins both. Between midnight and one o'clock Telekom counted almost 20 times as many calls as usual for that hour. In the whole night there were twelve million, against five million on a normal night {% ref csil %}. That hour alone works out at about 1,600 calls a second {% ref cown %}. O2 saw 21,000 gigabytes of uploads in the quarter of an hour before midnight and 55,000 in the one after {% ref csilv %}. The networks bear it far better than they did in the days of the SMS.

### More room without more frequencies

The strongest tool is **massive MIMO** (many inputs, many outputs). The antenna panel holds many small transmitters, for example 64. By delaying the signal of each a little, the waves add up in one direction and cancel in others. The panel forms narrow beams and points several at different people at the same time, on the same tiles. In a benchmark in a live 5G network in Seoul, panels with 64 transmitters beat those with 32 by a clear margin, and the gain grew with the load {% ref csrg %}. The other tools are the old ones: more megahertz, and more, smaller cells. For one-off events operators bring masts on trucks: Telekom set up 191 mobile sites at 98 events in 2025 {% ref cins %}.

{: .da-bridge}
The antennas divide the air. What they hand over still has to find its way to one phone among billions.

<h2 id="core" data-rail="The core">The core, and how the network finds you</h2>

Behind the masts sit a handful of computer centres, the **core network**. It has four jobs.

- **The register.** Who is a customer, with which key and which contract, and in which tracking area each phone was last seen.
- **The gatekeeper.** It checks the SIM and follows the phone from cell to cell.
- **The gateway.** All data passes here to and from the internet.
- **The exchange.** The IMS from the call above, for voice.

**Roaming** is the same register used across borders. Abroad, a foreign mast hears your phone and sees from the SIM number which operator you belong to. It asks your home network whether it knows you and will pay. The proof with the secret key runs back to your home register, so the foreign network never sees the key. In the EU roaming costs customers no extra since 2017 within fair-use limits, and the rules were extended in 2022 {% ref croam %}. Inside Germany the youngest operator, 1&1, uses the same mechanism: its own masts covered 3.0 per cent of the area with 4G in June 2026 {% ref canb %}, and its customers use another network elsewhere.

### How the network knows where you are

In rising order of precision:

1. **The cell.** The network knows which sector serves an active phone. That is a wedge of some hundred metres in town and several kilometres in the country.
2. **The echo time.** Phones further away must send slightly earlier, so that all bursts arrive in step. The mast tells each phone how much. In 4G one step is 0.52 microseconds there and back, which is 78 metres {% ref cown c211 %}.
3. **Several masts.** With distances to three masts one can work out a point.
4. **The phone itself.** Satellite navigation and the names of nearby Wi-Fi networks give a few metres. The network does not see this unless the phone sends it.

### 112, and the warning that needs no number

An **emergency call** gets priority and may use any network that can be received, including those of other operators. In Germany a SIM card must be in the phone, a rule since 2009 {% ref c112 %}. On a call to 112, modern phones switch on their positioning and send the result by a hidden text message. The system is called AML. Since 2024 all 234 German control centres can use it {% ref caml %}. It does not work when the call goes through a foreign network because your own is missing there {% ref caml %}.

**Cell broadcast** turns the principle round. One mast sends one message, and every phone in the cell shows it, as with a radio station. No list of numbers is needed, nobody learns who received it, and a crowded cell does not slow it down. Germany introduced it on 23 February 2023 {% ref ccb %}.

{: .da-bridge}
All this has been rebuilt from scratch about every ten years, and each time the number before the G went up.

<h2 id="generations" data-rail="1G to 6G">From 1G to 6G</h2>

A **generation** is a set of rules for how phone and mast speak. A new one needs new phones and new equipment, so the old one runs alongside for years.

@@FIG id="radio-generations" js="charts30:generations" kind="compare" title="What each generation changed" h="330" caption="Choose a generation. The bar shows the width of one channel on a logarithmic scale, the bandwidth on which everything else rests. Start and end are for Germany. Sources: C-Netz, D-Netz and LTE articles in Wikipedia; 3GPP; Bundesnetzagentur; ComputerBase." @@

**5G** is often a mixture. Most sites called 5G share their frequencies with 4G (82 per cent of 5G-capable base stations at the end of 2025), and many still lean on the 4G core {% ref cjb %}. **Standalone** means that the core is 5G too. Only then do the promised short delays and reserved lanes, called slices, become possible. Worldwide almost 100 of 390 operators with 5G had launched it by November 2026 {% ref cemr %}.

**6G** is being written now. The first set of specifications is due at the end of 2028 {% ref c6g %}, and first networks are expected around 2030. Ericsson, which wants to sell them, forecasts 590 million 6G subscriptions by the end of 2032 {% ref cemr %}.

### Why old networks are switched off

Frequencies used by an old network are missing in the new one. Telekom and Vodafone ended **3G** on 30 June 2021, O2 by the end of that year {% ref c3g %}. Hardly anybody noticed, because 4G was already better.

**2G** is harder. It is older, but it is the network of last resort and of machines. Telekom plans to end it on 30 June 2028, Vodafone by the end of September 2028, with critical machines served until the end of 2030, and O2 by the end of 2028 {% ref c2g %}. Affected are:

- old mobile phones, and some newer ones that can use 4G for data but not for calls,
- emergency phones in lifts, alarm systems, older meters,
- **eCall**, the automatic emergency call built into cars, where it uses 2G or 3G. It will fall silent. The car remains legal and passes its inspection {% ref c2g %}.

{: .da-bridge}
In June 2026 2G still reached 99.8 per cent of Germany's area, more than 4G with 97.8 {% ref cmon %}. The last two per cent are the point of the next section.

<h2 id="towers-map" data-rail="Germany's masts">Where the masts are, and where they are missing</h2>

How many masts does Germany have? It depends on what is counted, and the official numbers differ for good reasons.

| What is counted | Number | Date |
|---|---:|---|
| Places with a site certificate from the regulator {% ref cemf %} | 73,095 | 1 Jan 2025 |
| Antenna sites, a shared one counted once per operator {% ref cjb %} | 93,395 | end of 2025 |
| Base stations, one per site and generation {% ref cjb %} | 238,820 | end of 2025 |
| Small cells, places {% ref cjb %} | 3,464 | end of 2025 |

@@FIG id="radio-stations" js="charts30:stations" kind="chart" title="Base stations in Germany by generation" caption="Number at the end of each year. A site with 2G, 4G and 5G counts three times. Source: Bundesnetzagentur, Jahresbericht Telekommunikation 2025." @@

By operator, in their own numbers for the end of 2025: Telekom 36,450 sites, O2 29,000, Vodafone more than 27,000, 1&1 around 2,000 {% ref cins %}. The regulator publishes each certified site on a public map, the EMF database, with the safety distance for every antenna.

The map below shows what they achieve. The regulator asks operators for the signal strength in every square of 100 by 100 metres, outdoors, 1.5 metres above ground {% ref cmon %}. A **white spot** has neither 4G nor 5G from anybody. A **grey spot** has it from at least one but not from all three.

@@FIG id="radio-coverage" js="cover" kind="map" title="Mobile coverage in the 400 German districts" h="640" caption="Share of each district's area, June 2026. Choose what to show, point at a district for its numbers. The data are reported by the operators for outdoors, and indoors it is worse. Sources: Bundesnetzagentur, Mobilfunk-Monitoring; outlines © BKG 2026, dl-de/by-2-0, simplified." @@

In June 2026, 1.7 per cent of Germany's area was white, 12.6 per cent grey, and 0.2 per cent had no network at all, not even for a call {% ref cmon %}. Counted by households the white share is 0.04 per cent. The worst district is Berchtesgadener Land with 21.2 per cent, followed by Garmisch-Partenkirchen with 14.0. In 66 districts there is no white square at all {% ref cmon %}.

The reasons are visible on the map. A federal study in 2025 found that 83 per cent of the white area is forest, against 29 per cent of the country {% ref cwhite %}. Mountains throw radio shadows, nature reserves limit building, and few customers pay for a mast with a long power line. "95 per cent of the population" can therefore be true while your valley has nothing.

Between operators the gap is wide. Telekom's 5G reached 89.9 per cent of the area, O2's 80.2 and Vodafone's 77.2 {% ref canb %}. As a check, 60,000 volunteers measured with an app for a week in the summer of 2026. Fewer than one in a hundred of nearly 20 million points had no signal {% ref cweek %}. Volunteers measure where people go, so this says little about the forest.

{: .da-bridge}
Somebody owns all this steel, and it is seldom the name on your bill.

<h2 id="owners" data-rail="Owners and makers">Who owns the masts, who builds the radios</h2>

Operators have sold or spun off most of their masts to **tower companies**. These rent out space, and one mast with three tenants earns three rents.

| Company | Sites | Owners |
|---|---|---|
| GD Towers (Deutsche Funkturm, DFMG) | about 44,600 in Germany and Austria {% ref cdfmg %} | investors 51 %, Deutsche Telekom 49 % |
| Vantage Towers | 20,436 large sites in Germany, March 2026 {% ref cvt %} | Vodafone and investors |
| American Tower (ATC) | 15,501 in Germany, end of 2025 {% ref catc %} | listed in New York, partners in Europe |

The radios come from very few makers. By revenue the order in 2025 was **Huawei, Ericsson, Nokia, ZTE, Samsung** {% ref comd %}. The five share about 95 per cent of a world market of 35 billion dollars {% ref comd %}.

In Germany Huawei is said to be on about 58 per cent of the sites, an estimate by the consultancy Strand {% ref chw %}. The government and the operators agreed in 2024 that Chinese parts leave the core by the end of 2026 and critical functions of the radio network by the end of 2029 {% ref chw2 %}. The worry is less about listening in, since the traffic is encrypted, than about dependence: whoever maintains the software could switch it off.

{: .da-bridge}
These radios also have to be fed, day and night.

<h2 id="world" data-rail="Energy and the world">Energy, and the rest of the world</h2>

The German radio networks use an estimated 4 to 5 terawatt-hours of electricity a year, just under one per cent of the country's consumption {% ref cwik %}. Divided by 93,395 antenna sites, that is about 48,000 kilowatt-hours each, as much as 14 households with 3,500 {% ref cown %}. Every site draws 5.5 kilowatts on average, two or three kettles that never switch off, whether or not anybody calls.

That is why the energy per gigabyte falls as traffic grows: a worldwide average of about 0.12 kilowatt-hours in 2024, down from 0.24 in 2020 {% ref cwik %}. Newer base stations put amplifiers to sleep for fractions of a millisecond when there is nothing to send.

Germany's traffic was 10.9 billion gigabytes in 2025. Of all that, voice is less than one per cent: about 250,000 calls at 24 kilobits per second make 6 gigabits a second, while the average data stream is 2,750 {% ref cown cjb %}. The telephone network has become a data network on which one can also telephone.

| | Germany | World |
|---|---|---|
| Lines | 106.4 million SIM profiles in use, 2025 {% ref cjb %} | 8.8 billion connections {% ref cgsma %} |
| People with a phone | | 5.8 billion, about 70 per cent {% ref cgsma %} |
| 5G | 67,272 base stations, end of 2025 {% ref cjb %} | over 3.4 billion subscriptions, autumn 2026 {% ref cemr %} |
| Data per month | 8.4 GB per SIM, 2025 {% ref cjb %} | 25 GB per smartphone, 2026 {% ref cemr %} |

Registered SIM profiles in Germany are far more numerous, 230.9 million in the third quarter of 2026 {% ref csim %}. That figure includes cars, meters and other machines.

**China** builds on another scale. It had 4.83 million 5G base stations at the end of November 2025, 37 per cent of all its base stations, and 579,000 more than eleven months earlier {% ref ccn %}. In eleven months China added more than eight times what Germany has. Per person the gap is smaller: about 34 per 10,000 people in China and 8 in Germany {% ref cown %}. Even that comparison is rough, since the countries do not count a station in quite the same way.

{: .da-bridge}
A mast speaks to each phone separately and has to know roughly where it is. The oldest use of radio works without any of this: one transmitter, and everybody who cares to listen.
