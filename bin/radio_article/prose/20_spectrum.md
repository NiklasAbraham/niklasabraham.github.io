<p class="da-part">Part<strong>The whole spectrum, band by band</strong></p>

<h2 id="spectrum" data-rail="The whole spectrum">What is on the air, from 3 hertz to light?</h2>

The air around you is full. A time signal from Mainflingen passes through your kitchen, together with some dozens of radio stations, the phones of the whole street, the position of an aircraft over your head and a whisper from satellites 20,000 km away. They do not collide because each has its own frequency. The list of who may use which one is a public document. In Germany it is called the *Frequenzplan*. Its edition of August 2026 divides everything from 0 kHz to 3,000 GHz into about 2,000 entries {% ref bfp %}. The number is my own count of the entries in the file.

The chart below holds 84 of those uses, and in the last row the things that follow after radio: warmth, light, X-rays. Each row is one stretch of the spectrum, and the crowded stretches have a row of their own. Choose your phone, a car, a home or an airliner to see which slices it lives on. **The scale is logarithmic**: every step to the right multiplies the frequency by the same number. On an ordinary ruler with 1 cm for all of long, medium and short wave together, 5G at 3.6 GHz would sit more than a metre away and car radar at about 26 metres.

@@FIG id="x-spectrum" full="1" js="wall" kind="explorer" title="Everything on the air" h="1500" caption="Eight rows from 3 hertz to X-rays, each on a logarithmic axis. Blocks are as wide as the slice they stand for; the narrowest are drawn a little wider so that you can hit them. Thin lines join the pieces of one use. Tap a block for reach, width, sender and source. The wave at the top shows only that waves get shorter; it is not to scale. Frequencies are those of the German plan of August 2026 where it covers the use; reach, widths and rates are typical values, good to a factor of two or so."@@

Five colours stand for five kinds of use. Violet is talk and data between people or machines with a licence. Red is broadcasting, from one to many. Green is what everybody may use without asking. Dark blue is navigation, radar and time. Grey is where nobody sends a message: astronomers listen, ovens heat, the sun shines.

Two things stand out. The crowd is thickest between about 400 MHz and 6 GHz. And there is hardly a gap: a new service can only come when an old one moves.

{: .da-bridge}
So let us walk along the axis once, from left to right.

<h2 id="spectrum-families" data-rail="Ten families">Ten families of waves, one by one</h2>

Engineers cut the spectrum into bands that each span a factor of ten, from 3 to 30, from 30 to 300 and so on. The names are old and a little comic: low, medium, high, very high, ultra high, super high, extremely high frequency. The cuts are useful, because the behaviour of a wave changes a lot over a factor of ten. I split the busiest one, UHF, in two.

@@FIG id="x-walk" js="spectrum:walk" kind="step by step" title="One band at a time" h="620" caption="Ten steps from the longest wave to light. Above: how the wave reaches the receiver, drawn without scale. Below: who sends there, on a logarithmic axis. In the last rows: the length of the simplest antenna and the width of the whole band."@@

### 3 Hz to 30 kHz: under the sea {#band-vlf}

**How it travels.** At 82 Hz one wave is 3,656 km long {% ref bsub %}. Such a wave does not notice mountains. It runs in the space between the ground and the ionosphere, the electrically charged layer of the upper air, as if in a pipe, and goes round the whole Earth. Lightning makes this space ring by itself, at 7.83 Hz and at multiples near 14, 20 and 26 Hz {% ref bsch %}.

**What runs there.** Salt water conducts electricity and swallows radio, the faster the higher the frequency. I calculate that the wave falls to a third every 2.5 cm at 100 MHz, every 1.6 m at 23 kHz and every 28 m at 82 Hz. This is why navies use the bottom of the spectrum. The German Navy sends to its submarines from Rhauderfehn in East Frisia on 23.4 kHz, from eight masts of 353 m, with up to 800 kW. The signal can be read down to about 30 m {% ref bdho %}. The United States used 76 Hz and Russia used 82 Hz for boats that stay deeper {% ref bsub %}.

**How it is encoded.** By tiny steps in frequency, slowly: four channels with 50 symbols per second at Rhauderfehn {% ref bdho %}, a few characters per *minute* at 76 Hz {% ref bsub %}. At that speed one sends a code that means "come up and listen". The whole family is 30 kHz wide. All of it together would not hold a single FM station.

### 30 to 300 kHz: long wave {#band-lf}

**How it travels.** The wave holds on to the ground and follows its curve for more than a thousand kilometres, day and night.

**What runs there.** The best known user in Germany is **DCF77** on 77.5 kHz. A 50 kW transmitter in Mainflingen, near Frankfurt, sends the time of the atomic clocks of the national metrology institute PTB; about 30 to 35 kW really leave the antenna {% ref bdcf %}. Every radio-controlled alarm clock listens to it.

**How it is encoded.** Almost nothing could be simpler. Once per second the power of the wave drops to about 15 % of its strength. A drop of 0.1 seconds means 0, one of 0.2 seconds means 1 {% ref bdca %}. After a minute the clock has collected 59 signs and knows the time and the date. That is one bit per second.

Long wave was also the first way to reach a whole nation with one mast. That time is ending. The BBC switched off Radio 4 on 198 kHz on 27 June 2026. As of September 2026 only Romania, Poland, Algeria and Mongolia still broadcast there {% ref blw %}. The chips in pets, cattle and car keys sit nearby, around 125 and 134 kHz. They use no real wave at all: the reader makes a magnetic field, a small coil in the chip takes its power from it and answers.

### 300 kHz to 3 MHz: medium wave {#band-mf}

**How it travels.** By day along the ground, for one to three hundred kilometres. After sunset a second way opens. The lowest layer of the ionosphere, which swallows these waves in sunlight, disappears within minutes. The layer above it throws them back to Earth. Then you hear stations from the other end of Europe.

**What runs there.** Broadcasting between 526.5 and 1,606.5 kHz {% ref bfp %}, encoded as AM: the strength of the wave follows the sound. Germany and many neighbours switched off most of their transmitters in the 2010s, because of the cost of power and few listeners {% ref bmw %}. Radio beacons for aircraft and ships, warnings for sailors and the 457 kHz of avalanche transceivers {% ref bfp %} remain. The transceiver uses a frequency this low because snow and bodies are nearly transparent for it.

### 3 to 30 MHz: short wave {#band-hf}

**How it travels.** This is the band of the mirror. The ionosphere sends the wave back to the ground, the ground sends it up again. One hop covers up to about 3,500 km {% ref bsky %}. Frequencies above 10 MHz work better by day, lower ones at night {% ref bsky %}, and the sun decides how good the mirror is.

**What runs there.** International broadcasters, airliners over the ocean, armed forces, ships and radio amateurs. All together they share 27 MHz, about the width of one and a half Wi-Fi channels. So channels are narrow: 10 kHz for a station, 3 kHz for a voice.

**How it is encoded.** By AM for broadcasting, and by *single sideband* for speech, a form of AM that leaves out everything superfluous. Amateurs also use FT8: 77 bits in 15 seconds, readable when the signal is a hundred times weaker than the noise {% ref bft8 %}.

At 13.56 MHz sits something quite different: **NFC**, the contactless bank card. The wave would be 22 m long, but the card is 4 cm away and lives in the magnetic field of the reader. It carries 106 to 848 kbit/s {% ref bnfc %}. And at 26.56 to 27.41 MHz there is CB radio, free for everybody {% ref bfp %}.

### 30 to 300 MHz: as far as you can see {#band-vhf}

**How it travels.** From here on the ionosphere is nearly transparent. The wave flies off into space, so reception ends a little beyond the horizon. That is why transmitters stand on the Brocken and the Feldberg: from a mast 300 m above the plain to a roof at 10 m I calculate about 84 km.

**What runs there.** **FM radio** from 87.5 to 108 MHz, **aircraft voice** from 117.975 to 137 MHz, ships from 156 MHz, **DAB+** from 174 to 230 MHz {% ref bfp %}.

**How it is encoded.** FM moves the frequency up and down with the sound, by up to 75 kHz {% ref bfm %}, which hides the crackle. Pilots still speak in AM, for a good reason. If two people press the button at the same moment, AM lets the tower hear that there are two; FM would drop the weaker one silently. Ships tell each other name, course and speed by AIS, data bursts on 161.975 and 162.025 MHz {% ref bais %}. DAB+ cuts a signal 1.5 MHz wide into 1,536 slow small carriers {% ref bdab %} and packs about 15 stations into it. The first national network reached 192 masts in December 2026, all on the same channel 5C {% ref bmux %}.

### 300 MHz to 1 GHz: the best land in town {#band-uhf}

**How it travels.** The wave is 30 cm to 1 m long. A good antenna fits into a phone, and the wave still passes walls and bends round hills. One mast covers many kilometres. Whoever wants to serve the countryside at low cost wants to be here.

**What runs there.** Police, fire and rescue services talk on **TETRA** between 380 and 395 MHz. Four calls take turns in one channel of 25 kHz {% ref btet %}. The German network has more than 5,000 base stations and covers 99.2 % of the area {% ref bhib %}. At 433 MHz sit garage doors and weather stations. **Television** (DVB-T2) has 470 to 694 MHz {% ref bfp %} and brings about 40 programmes to the cities {% ref bdvb %}. Then come the phones at **700, 800 and 900 MHz**, with a small free strip between them, 863 to 870 MHz, for sensors and smart homes.

There you find **LoRa**. It sends slow sweeps in pitch, 0.3 to 27 kbit/s {% ref blora %}, with 25 milliwatts, and is heard kilometres away. The price is patience: in the usual part of the band a device may send only 1 % of the time {% ref bttn %}, 36 seconds in an hour.

### 1 to 3 GHz: the city and the sky {#band-uhf2}

**How it travels.** Walls cost more, clouds and rain cost almost nothing. So this is the best window for weak signals from space.

**What runs there.** **Satellite navigation**: GPS on 1575.42, 1227.60 and 1176.45 MHz, Galileo on 1575.42, 1176.45, 1207.14 and 1278.75 MHz {% ref bgal bgps %}. A GPS signal is specified to arrive with at least -158.5 dBW {% ref bgps %}, which is 0.00000000000000014 watts. It lies far below the noise, and the receiver finds it only because it knows the code of each satellite by heart. **Aircraft** answer the radar on 1090 MHz {% ref bssr %}. Iridium phones talk to 66 satellites 781 km up {% ref biri %}. Mobile networks hold bands at 1500, 1800, 2100 and 2600 MHz.

Between them lie two curious places. At **1420.4 MHz** cold hydrogen in the galaxy sends by itself, with a wavelength of 21.1 cm {% ref bhl %}. The strip from 1400 to 1427 MHz is kept for listening. And around **2.45 GHz** is the band of the microwave oven, in which Wi-Fi and Bluetooth live as well. Bluetooth copes by jumping 1,600 times per second between 79 channels {% ref bbt %}.

A common story says that 2.45 GHz is a resonance of water. It is not. Water takes up energy over a very wide range, as its molecules try to follow the field. At a much higher frequency the oven would burn the crust and leave the inside cold.

### 3 to 30 GHz: beams {#band-shf}

**How it travels.** In straight lines, like the light of a lamp. A dish of 60 cm makes a narrow beam. Walls are a serious obstacle, and from about 10 GHz upwards heavy rain weakens the signal.

**What runs there.** **5G at 3.4 to 3.7 GHz**, the band with the most room of all in the German networks. **Local 5G networks** at 3.7 to 3.8 GHz, which a factory can request for its own ground: 484 had been granted by November 2025 {% ref bloc %}. **Wi-Fi** at 5 and 6 GHz. The **radio altimeter** at 4.2 to 4.4 GHz, which tells the pilot the last 760 metres above the ground {% ref bra %}. The **weather radar**: 17 sites of the German Weather Service at 5.6 GHz {% ref bdwd %}. **Satellite television** from 10.7 to 12.75 GHz {% ref bku %} and **Starlink**, with 11,146 active satellites on 23 December 2026 {% ref Lmcd %}, of which 9,800 were at their working height a few days later {% ref Lcon %}.

**How it is encoded.** Here comes the big width. A 5G block of 90 MHz is three times as wide as all of long, medium and short wave together. Data are spread over thousands of small carriers (OFDM). Radar sends a pulse or a sweep and listens for the echo.

At 26 GHz (24.25 to 27.5) the plan has 3,250 MHz ready for 5G {% ref bfp %}. Hardly anybody has come: 27 local grants by November 2025 {% ref bloc %}. A leaf or a hand can break the link.

### 30 to 300 GHz: millimetres {#band-ehf}

**How it travels.** Only in sight, and the air itself takes part. Oxygen swallows waves near 60 GHz, water vapour those near 24 and 184 GHz {% ref b60 %}. That sounds bad and is useful: at 60 GHz your neighbour cannot disturb you, so the band is free for everybody, 57 to 71 GHz {% ref bfp %}. Links there reach 20 to 40 Gbit/s over some hundred metres {% ref bay %}.

**What runs there.** Dishes between mobile masts at 71 to 86 GHz. **Car radar** at 76 to 81 GHz: it sweeps its pitch, compares the echo with what it is sending at that moment and reads distance and speed from the difference. A sweep 4 GHz wide separates things that are 3.75 cm apart {% ref bti %}. **Body scanners** at airports work at 70 to 80 GHz and resolve about 2 mm {% ref bqps %}. The wave passes cloth and bounces off skin.

### Above 300 GHz: warmth, light, X-rays {#band-light}

The German plan ends at 3,000 GHz {% ref bfp %}. Above it nothing changes in kind. Your body glows at about 30 THz. The light in a glass fibre swings at about 200 THz, red light at 430 THz, blue at 670. The same rules hold, and so does the trade: far more room, far less ability to go round corners. The fibre solves this by leading the light in glass.

One border does matter. From the ultraviolet on, a single packet of the wave carries enough energy to break a molecule. Radio, at whatever strength, cannot do that; it can only warm.

{: .da-bridge}
Ten families, ten characters. Now it can be answered why each service lives where it lives.

<h2 id="spectrum-why" data-rail="Why there?">Why do the bands lie where they lie?</h2>

Four things change when the frequency goes up. Two get worse, two get better.

@@FIG id="x-why" js="spectrum:why" kind="slider" title="What you lose and what you gain on the way up" h="420" caption="Move the frequency from 10 kHz to 200 GHz. All bars are logarithmic: a little more length means many times more. Own calculations: quarter of the wavelength; depth in sea water with a conductivity of 4 siemens per metre; 1 % of the frequency as a practical width; gain of a dish 1 m across with an efficiency of 60 %."@@

- **The antenna shrinks.** A simple mast antenna is a quarter of a wave long. That is about 970 m for DCF77 (the real one is much shorter and pays with lost power), 75 cm for FM radio and 3 cm for Wi-Fi.
- **The reach shrinks.** First the way along the ground goes, then the mirror in the sky, then the way through walls, at last the way through rain.
- **The room grows.** A transmitter can in practice use a width of about one hundredth of its frequency without great effort. One hundredth of 100 kHz is 1 kHz: a time signal. One hundredth of 3.6 GHz is 36 MHz: a film for everybody in the tram.
- **The focus grows.** The shorter the wave, the sharper the beam from a given size. Radar and satellite dishes need that.

With these four you can almost guess the plan. A signal for every clock in the country needs reach and carries hardly any data, so it goes to the bottom. A phone must work in a cellar and fit in a pocket, so it wants 700 to 900 MHz. The same phone in a full stadium needs room, so it also gets 3.6 GHz. A car radar needs fine resolution and only 250 m of reach, so 77 GHz is ideal. Navigation from space needs clear air and a small antenna, so it lies near 1.5 GHz.

History explains the rest. FM sits at 100 MHz because that was the frontier when it was introduced in Europe around 1950. Television had 470 to 862 MHz because the technology for it was ready in the 1960s, and it has been handing over land from the top ever since: 790 to 862 MHz to 4G, then 694 to 790 MHz to 5G.

{: .da-bridge}
Physics says what is possible. Who gets it is decided by people.

<h2 id="spectrum-who" data-rail="Who decides?">Who divides the air?</h2>

A wave does not stop at a border. So the first decision is made for the whole world, by the **International Telecommunication Union (ITU)** in Geneva, an agency of the United Nations with 194 member states {% ref bitu %}. Its *Radio Regulations* are a treaty. They split the world into three regions and say for each piece of spectrum which kind of service may use it. Every three to four years the members meet to change them. The next conference is planned for Shanghai, from 18 October to 12 November 2027 {% ref bwrc %}. Among the topics are more room for mobile networks and phones that talk directly to satellites.

The second level is **Europe**. The CEPT, the association of the European postal and telecom authorities, works out common band plans, and the European Union makes many of them binding. That is why a phone from Lisbon works in Warsaw, and a garage door opener may be sold everywhere at 433 MHz.

The third level is the state. In Germany the **Bundesnetzagentur** in Bonn writes the *Frequenzplan* under section 90 of the Telecommunications Act {% ref bfp %}. It grants the licences and sends out measuring vans when something disturbs. For each piece the plan names the service, the use, often a limit for the power, and whether it is civil or military. The most frequent use in the plan is a plain one: military radio, with more than 250 entries of its own by my count.

| Kind of permission | How you get it | Examples |
|---|---|---|
| General permission | You do nothing. Buy a device that keeps to the limits | Wi-Fi, Bluetooth, 433 and 868 MHz, DECT, CB, car radar |
| Personal licence | Exam and call sign | Amateur radio, ship and aircraft radio |
| Single grant | Application, fee, checked for each site | Taxi radio, microwave links, local 5G, stage microphones |
| Broadcast | The states choose the programme, the agency grants the frequency | FM, DAB+, DVB-T2 |
| Auction | The highest bid wins, for the whole country, for 15 to 20 years | Mobile networks |
| Passive | Nobody may send | Radio astronomy at 1400 to 1427 MHz |

Only the last but one makes headlines, because it costs billions.

{: .da-bridge}
What does a megahertz cost, and who owns it?

<h2 id="spectrum-money" data-rail="Blocks and billions">Who owns the mobile bands, and what did they pay?</h2>

The four German networks hold **940 MHz** together. Telekom has 320, Vodafone 300, O2 Telefónica 230 and 1&1 has 90 MHz, 20 of them on loan from O2. These are my sums from the official overview of 29 January 2026 {% ref bueb %}. It is about 0.3 % of all radio spectrum up to 300 GHz.

@@FIG id="x-mobile" js="spectrum:mobile" kind="map of the bands" title="Who holds which block" h="560" caption="Each box is a block, its number the width in MHz. In bands with two halves the left one carries the way from the phone to the mast, the right one the way back. Point at a block for the exact frequencies and the year in which the right ends. At 2600 MHz the block of 1&1 is lent by O2. Source: Bundesnetzagentur, 29 January 2026."@@

Below 3 GHz most blocks come in **pairs**: one frequency for phone to mast, another for mast to phone, so that both can speak at once. At 3.6 GHz both directions share one block and take turns, thousands of times per minute. You can also see why 1&1 has a hard time: it has nothing below 1 GHz, where reach is cheap. In the countryside its customers use the network of Vodafone, by contract {% ref bext %}.

In Germany these rights have been auctioned since the UMTS sale of **2000**. Seven bidders fought over twelve paired blocks of 5 MHz in a former barracks in Mainz {% ref b00h %}. The state took **50.8 billion euro** {% ref b00 %}, around 600 euro per inhabitant. Two of the six winners never built a lasting network. Later sales were far calmer:

- **2010:** 4.38 billion euro after 224 rounds, of which 3.58 billion for the 60 MHz at 800 MHz alone {% ref b10 %}.
- **2015:** 5.08 billion euro for 270 MHz at 700, 900, 1500 and 1800 MHz {% ref b15 %}.
- **2019:** 6.55 billion euro for 420 MHz at 2 and 3.6 GHz, after 497 rounds {% ref b19 %}.

@@FIG id="x-auction" js="spectrum:auction" kind="chart" title="What one megahertz cost" h="470" caption="Winning bids divided by the width sold, not corrected for inflation or for the different length of the rights. For 2000 I divided the whole sum by the 120 MHz of paired spectrum. Own calculation from the final rounds of the Bundesnetzagentur; total for 2000 from the ECB."@@

The chart is a price list of physics and of mood. In 2010 a megahertz at 800 MHz cost 60 million euro, one at 2.6 GHz not even 2 million: thirty times more for the wave that passes walls. In 2000 a megahertz at 2 GHz cost 423 million, in 2019 in the same band 20 million. The wave had not changed. The hope had.

In **March 2025** the agency broke with the habit. It did not sell the rights at 800, 1800 and 2600 MHz that ended in 2025, but extended them for five years to the end of 2030. In return the networks must cover 99.5 % of the area with 50 Mbit/s from 2030 and all federal roads with 100 Mbit/s from 2029 {% ref bext %}. Press reports put the fees at about 600 million euro {% ref bdpa %}. Telekom's annual report gives its own share as 200 million {% ref btel %}.

The auction of 2019 is not finished either. A court found its rules unlawful. On 16 December 2026 the agency proposed to decide anew without a second auction. A final decision is planned for May 2027 {% ref bneu %}. Until then the blocks stay where they are.

{: .da-bridge}
The most used frequencies of all, though, cost nothing.

<h2 id="spectrum-free" data-rail="The free bands">The free bands: how can it work without an owner?</h2>

Your router needs no licence. Neither do your headphones, the car key or the heating meter. They all live under a **general permission**: everybody may send who keeps to the limits.

| Band | Limit | Who is there |
|---|---|---|
| 13.553 to 13.567 MHz | 10 mW, or a weak magnetic field | cards, tickets, passports |
| 26.56 to 27.41 MHz | 4 W, single sideband 12 W | CB radio |
| 433.05 to 434.79 MHz | 10 mW | garage doors, weather stations |
| 446.0 to 446.2 MHz | 0.5 W | walkie-talkies |
| 863 to 870 MHz | mostly 25 mW, 0.1 to 1 % of the time | LoRa, Z-Wave, alarms |
| 1880 to 1900 MHz | 4 W, measured in the direction of the beam | cordless phones |
| 2400 to 2483.5 MHz | 100 mW | Wi-Fi, Bluetooth, Zigbee |
| 5150 to 5725 MHz, with a gap | 200 mW, upper part 1 W | Wi-Fi |
| 5945 to 6425 MHz | 200 mW, indoors | Wi-Fi 6E and 7 |
| 57 to 71 GHz | 10 W counted in the beam, more for fixed links | short links, sensors |

The limits come from the plan {% ref bfp %}, those for the time share from the rules for LoRa {% ref bttn %}.

Three rules keep the peace. **Whisper:** little power means that your network ends at the neighbour's wall and the same channel can be used again two houses on. **Listen first:** Wi-Fi waits until the channel is quiet, and at 5 GHz it must leave when it hears a radar. **Do not hog:** at 868 MHz the clock limits you.

There is no protection in return. If the neighbour's baby monitor disturbs your film, no office will help. That is the bargain, and it has been a success. The 2.4 GHz band was given away because it was spoiled by ovens and machines, and nobody would have paid for it. It is only 83.5 MHz wide.

One quarrel shows how much such land is worth today. Mobile networks want the strip from 6425 to 7125 MHz for 6G, the makers of routers want it for Wi-Fi, and both have good reasons. In November 2025 the EU's advisory group on spectrum recommended that mobile should come first from 6585 MHz upwards {% ref brspg %}. The binding decision is still to come.

{: .da-bridge}
That is the whole plan: a narrow strip of nature, cut by physics, treaties and money. Which of these slices are in your pocket?
