<p class="da-part">Part<strong>Your phone's share of the air</strong></p>

<h2 id="air" data-rail="Where your phone lives">Where in the spectrum does your phone live?</h2>

Your phone is about sixteen radios behind one sheet of glass, and each listens to a different slice. Here are the four rows of the [large chart](#spectrum) in which they lie. What is pale belongs to somebody else.

@@FIG id="air-wall" full="1" js="wall:phone" kind="chart" title="The sixteen slices your phone uses" h="620" caption="Four of the eight rows of the large chart, with the uses of a phone in full colour. Blocks are as wide as the slice they stand for, on a logarithmic axis; the narrowest are drawn a little wider so that you can hit them. Tap a block for reach, width, sender and source. Frequencies from the German plan of August 2026, reach and data rates are typical values, good to a factor of two or so."@@

Three things stand out.

**The phone lives in a narrow neighbourhood.** Apart from the chip for paying, everything it does by radio lies between 700 megahertz and 8.3 gigahertz. Further left the antenna would not fit: a simple one is a quarter of a wave long, 75 centimetres for FM radio and 10 for 700 megahertz. And there is little room, since all of long, medium and short wave together is 30 megahertz wide, a tenth of the 5G band. Further right the next wall ends the call.

**It is crowded.** Television, aircraft, police, satellites, radar and the neighbour's router sit wall to wall with the phone. There is hardly a gap in the plan, so a new network can only move in where an old one moves out.

**The share of the mobile networks is small.** The eight bands from 700 to 3,600 megahertz add up to the 940 megahertz of the four German networks {% ref bueb %}, about 0.3 per cent of the radio spectrum. Every call, every film in the train and every map in the whole country has to pass through them.

| Slice | What your phone does there | How far | Whose it is |
|---|---|---|---|
| 13.56 MHz | pays, opens doors, reads passports | 10 centimetres at most | free for everybody |
| 700 to 960 MHz, three bands | reaches a mast from the country, and from deep inside a house | kilometres | auctioned |
| 1,164 to 1,610 MHz, two bands | listens to navigation satellites, never answers | 20,000 kilometres, one way | kept free for navigation |
| 1,452 to 2,690 MHz, four bands | most of the calls and data in towns | a few hundred metres to two kilometres | auctioned |
| 2,400 MHz | Wi-Fi, headphones, watch | a flat | free for everybody |
| 3,400 to 3,700 MHz | 5G with a lot of room | a few streets | auctioned |
| 5,150 to 6,425 MHz | fast Wi-Fi | a room or two | free for everybody |
| 6,240 to 8,240 MHz | measures the way to a lost key or a car | a few dozen metres | free for everybody |

The frequencies are those of the German plan {% ref bfp %}.

{: .da-bridge}
Eight bands for one job look like seven too many. They are not.

<h2 id="air-land" data-rail="Far or roomy">Why does a phone need eight bands?</h2>

Because no band is good at both things that count. A low band carries far and through walls, and is narrow. A high band has a lot of room, and stops early. The next figure puts the two together. Every block is a piece of spectrum that belongs to one company. **Its width is the megahertz it holds, its height is how far it reaches.** The dashed line is you. What stays above the line arrives, what ends below it does not.

@@FIG id="air-skyline" full="1" js="skyline" kind="try it" title="Tall reaches far, wide holds much" h="760" caption="All 940 MHz of the four German networks on a true scale, with the neighbours below. Pale halves carry the way from the phone to the mast. Choose the place, pull the line or the slider. Reach: the distance at which, outdoors in town, three places out of four still get the level the regulator asks for (indoors and in the country the spread is wider, and it is nearer two out of three), with the path loss of 3GPP TR 38.901 without a free view of the mast, 40 watts on 10 MHz, masts of 25 m in town and 35 m in the country, and the same power per megahertz in every band. Real masts give 3,600 MHz aimed beams and more power, which wins back part of the difference. Blocks: Bundesnetzagentur, 29 January 2026. Own calculation."@@

Start in town, outside. In this calculation 700 megahertz reaches 1.9 kilometres and 3,600 megahertz 800 metres {% ref m901 cown %}. Now go behind a window of coated glass, the kind in every new building. The thin layer of metal that keeps the heat in also keeps the radio out. It costs the low band 18 decibels and the high one 27, which leaves 650 metres against 160. Twenty metres further into the building it is 360 against 90.

Distance hides how much that is, because a mast covers an area. Outside, 3,600 megahertz needs about 5 times as many masts as 700 to cover the same town. For people behind coated glass it needs 16 times as many {% ref cown %}.

Then look at the widths. At 700 megahertz each of three companies has 10 megahertz in each direction. At 3,600 Telekom and Vodafone have 90 each. Room is speed, so the fast band is the high one. A network therefore comes in layers: a few tall masts carry the low bands as a floor under the whole country, and many low sites carry the high bands where the people are. Your phone climbs up and down these layers all day without telling you.

The figure also explains a company. 1&1 holds 90 megahertz, and none of it is below 1,900. Stand behind coated glass 500 metres from the mast, and nothing of it arrives. So ten megahertz at the bottom are worth more than ten at the top, and [the auctions](#spectrum-money) showed it.

{: .da-bridge}
None of this land was empty when the phone came. Somebody had to leave.

<h2 id="air-time" data-rail="Who had to leave">Who had to leave, so that you can phone?</h2>

The first car phones of 1958 sat between 156 and 174 megahertz {% ref nanet %}. Every later network moved higher, where there was more room and where the technology had just become cheap enough. Read the chart from left to right. A bar is a slice of spectrum, as thick as its share, and its colour says who lived there.

@@FIG id="air-tenants" full="1" js="tenants" kind="chart" title="Sixty-nine years of moving house" h="640" caption="Mobile bands in Germany and the television band beside them, on a logarithmic axis, so that equal thickness means an equal ratio. Pale parts lie in the future and end with the present rights. Point at a bar for details. Bands shared by several technologies are drawn as one. Sources: Wikipedia on the A-, B-, C- and E-Netz, Bundesnetzagentur, heise. The year television took up the UHF band is that of the second programme, 1961."@@

**Television paid most of the bill.** It had everything from 470 to 862 megahertz, on frequencies it began to use for its second programme in 1961 {% ref ard2 tvch %}. Digital television needs much less room for the same programmes, and so it gave up the top twice: 790 to 862 went to 4G in the auction of 2010 {% ref b10 %}, and 694 to 790 was sold in 2015 {% ref b15 %} and free from July 2019 {% ref t700 %}. What is left ends at 694.

**An old phone band now runs the power grid.** The C-Netz at 450 megahertz was switched off at the end of 2000 {% ref ccnet %}. In March 2021 the regulator gave the band to a company of the energy and water suppliers {% ref t450 %}. A wave this long reaches far into cellars, where the meters hang.

**The phone also takes from itself.** The 2,100 megahertz of the costly auction of 2000 carried 3G until 2021 {% ref c3g %}. Today the same slice carries 4G and 5G. When 2G ends, planned for 2028 {% ref c2g %}, its part of 900 and 1,800 goes the same way.

The next move is the quarrel over the strip at 6 gigahertz from [the free bands](#spectrum-free).

{: .da-bridge}
More spectrum is slow, costly and nearly used up. The real trick is another one.

<h2 id="air-again" data-rail="Using it again">How can 940 megahertz be enough for a whole country?</h2>

They would not be, if each were used once. Imagine a single giant mast for all of Germany, with every megahertz of all four networks. One megahertz in each direction carries about 45 calls {% ref crwth %}, so the giant could hold some 20,000 at a time. On an average moment 250,000 are going on {% ref cjb cown %}. And calls are the small part. Of all the data that moves through the mobile networks they are less than one per cent {% ref cown %}.

So the same slices have to be used again and again, at the same moment, a few streets apart. Nearly everything in the next two parts serves that one purpose. There are four ways to do it.

- **Smaller cells.** A mast is kept weak on purpose, so that the next one can use the same frequencies. Twice as many masts carry about twice as much. This is why there are more than 73,000 places with antennas in Germany {% ref cemf %}, and why [the country is cut into cells](#cell).
- **Smaller tiles.** Time and frequency are cut into tiles that are dealt out anew a thousand times a second. In the gaps of your sentence somebody else gets the air. You can watch it in [the stadium](#crowd).
- **More bits in every swing.** Near the mast one change of the wave can carry ten bits, at the edge of the cell only two or so. How that works is in the section on [symbols](#symbols).
- **Beams.** A panel of many small antennas sends to two people at the same moment on the same frequency, each in their own beam. This is [the newest of the four](#beam).

The network behind the masts has the opposite task. It has to make sure that you notice nothing of all this: that a call survives the move from one cell to the next, and that a message finds the one cell out of many thousands in which you happen to be.

{: .da-bridge}
That is the plan of the whole machine. Now follow one call through it, starting in your hand.
