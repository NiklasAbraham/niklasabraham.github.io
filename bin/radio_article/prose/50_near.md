<p class="da-part">Part<strong>At home, in the car, on the air, and under the sea</strong></p>

<h2 id="wifi" data-rail="Wi-Fi">Wi-Fi: a cable replaced by air</h2>

The word Wi-Fi is often used as if it meant the internet. It means something much smaller. **Wi-Fi is the last few metres.** It replaces the cable between a device and a small box in the flat, and at that box its job ends. The internet begins behind the box, on a wire or a glass fibre. This explains a common puzzle: a phone can show full Wi-Fi bars and still load nothing. The bars describe the air between phone and box. They know nothing about the line in the wall.

The box is usually called a **router**, and it is really four devices in one housing. The *modem* speaks the language of the line in the wall. The *router* proper decides which packet goes where: this one to the television, that one out to the world. The *switch* serves the devices that hang on a cable. The *access point* is the radio, and only that part is Wi-Fi.

### Three bands that nobody has to pay for

A mobile operator buys its frequencies. A Wi-Fi router uses ranges that the regulator has opened to everybody, on two conditions: send weakly, and put up with the others. In Germany there are three.

| Band | Range open for Wi-Fi | Strongest signal allowed | Character |
|---|---|---|---|
| 2.4 GHz | 2,400 to 2,483.5 MHz | 0.1 watt | reaches far, goes through walls, crowded: Bluetooth and others live here too |
| 5 GHz | 5,150 to 5,350 and 5,470 to 5,725 MHz | 0.2 watt indoors in the lower part, 1 watt in the upper part | much more room, weaker behind walls; shared with weather radar |
| 6 GHz | 5,945 to 6,425 MHz | 0.2 watt | newest and emptiest, best within one room |

Powers from {% ref ebfsw %}, ranges from {% ref ebfsw emob %}. The figure counts everything the antenna sends in its strongest direction, a measure called EIRP. One watt is the power of a small bicycle lamp. A Wi-Fi router whispers.

Each band is cut into **channels**. A channel is a slice of frequencies, and its width decides how much it can carry: twice the width, twice the data, as the part on [symbols and bandwidth](#capacity) explains. An ordinary channel is 20 MHz wide. Neighbouring slices can be joined to 40, 80, 160 and, in the 6 GHz band, 320 MHz.

The 2.4 GHz band has an old flaw. Its channels are numbered from 1 to 13, but their centres lie only 5 MHz apart, while each needs about 20. So channel 1 and channel 3 are not two channels. They are the same air with a small shift. Only three fit side by side without touching, commonly 1, 6 and 11 {% ref emob %}. Beside a dozen neighbours, three is very few.

### Listen before you talk

Here is the most important fact about Wi-Fi. **On one channel, only one device can speak at a time.** That goes for all devices together: the router, the phone, the television, and the neighbour's router if it is on the same channel and close enough to be heard. Two at once would garble each other.

A mobile network solves this with a conductor: the base station tells each phone when to send. Wi-Fi has no conductor for the whole house. It uses manners.

1. **Listen.** A device that wants to send first checks whether the channel is quiet.
2. **Wait a little.** If it is quiet, the device waits a short fixed time. If somebody is speaking, it waits until that is over.
3. **Draw a number.** It then picks a random number of tiny steps, often of 9 millionths of a second each, and counts down {% ref ewmod %}. The one with the smallest number goes first. The others stop counting and carry on after the next silence.
4. **Send, and wait for the receipt.** The receiver answers every packet with a short "got it". If no receipt comes, two devices probably drew the same number. Both draw again, now from a larger pot {% ref ecsma %}.

The method is called *carrier sense multiple access with collision avoidance*. It is robust, it needs no planning, and it is why a router from any shop works beside any other. The price is time: waiting, counting and receipts carry no data.

@@FIG id="e-wifi" js="wifi" kind="model" title="How much air is left for you?" h="560" caption="Your network is the dark block. Add neighbours, change the band and the width of your channel, and watch the strip of air below: every block is one transmission, and only one can be on the air at a time where channels overlap. The model draws random waiting numbers as real devices do. Assumed: every neighbour within the overlap hears you and wants the air 30 per cent of the time, you want it always, a transmission lasts 2 milliseconds, neighbours use 20 MHz at 2.4 GHz, 80 MHz at 5 and 6 GHz. Source: own simulation of the rules in the text."@@

The model shows why Wi-Fi gets slower in the evening although the router is as good as in the morning. The signal is still strong. The *turns* have become rare. It also shows a trap. A wider channel is faster when the house is quiet, but it touches more neighbours, so in a crowded building the narrow channel can win.

One slow device makes things worse for all. Taking turns is by transmission, and an old tablet two walls away needs far longer for the same amount of data. While it stammers, everybody waits.

What helps, in order of effect: put the television and the desktop computer on a cable, which takes them out of the air. Use 5 or 6 GHz, where there is more room. Place the router in the open and in the middle of the flat. Only then think about a new one.

### From Wi-Fi 4 to Wi-Fi 8

The generations differ mainly in how well they use the same air.

| Name | From | What was new, in one sentence |
|---|---|---|
| Wi-Fi 4 | 2009 | several antennas send different data at the same time, and channels can be 40 MHz wide |
| Wi-Fi 5 | 2013 | 80 and 160 MHz channels at 5 GHz, and a beam aimed at the receiver |
| Wi-Fi 6 and 6E | 2019, 2021 | one transmission is divided among several devices, as in mobile networks {% ref ewf6 %}; 6E adds the 6 GHz band |
| Wi-Fi 7 | 2024 | channels of 320 MHz, and one device can use several bands at once {% ref ewfa %} |
| Wi-Fi 8 | planned for 2028 | hardly more speed; routers coordinate with each other, so that fewer packets are late or lost {% ref eabi %} |

The second draft of Wi-Fi 8 went to a vote in the summer of 2026, and the market researchers of ABI expect the first routers in 2027 {% ref eabi %}. It is the first generation that no longer promises a higher top speed as its main point. That is a sensible sign: the top speed on the box is reached a metre away from the router with nobody else around.

**Mesh** means several access points under one name. The device moves from one to the next as you walk through the house. It cures bad reception, since each hop is short. It does not create air: if the boxes talk to each other by radio, every packet is sent twice, once to the box and once onwards. A cable between the boxes avoids that.

A word on safety. Everybody in range can receive the waves, so the content is encrypted, with a key made from the password and fresh numbers for every connection. A web address that begins with *https* is encrypted a second time, from the phone all the way to the server. The router sees the address, and cannot read the page.
{: .da-bridge}
Wi-Fi is made for a lot of data over a room or two. Much of what surrounds us needs the opposite: a little data, over an arm's length, from a battery the size of a coin.

<h2 id="bluetooth" data-rail="Bluetooth">Bluetooth: 1,600 jumps a second</h2>

Headphones, a mouse, a watch, a hearing aid, a car's loudspeaker: they all use **Bluetooth**, and they use it in the 2.4 GHz band, the most crowded one. Wi-Fi copes with the crowd by listening and waiting. Bluetooth copes by never staying anywhere.

Classic Bluetooth divides the band into 79 narrow channels, each 1 MHz wide. Sender and receiver change channel **1,600 times a second** {% ref ebt %}. Each stop therefore lasts 625 millionths of a second, enough for one small packet. Then both jump. The order looks random, but both calculate it from the same two ingredients: the address of the leading device and its clock. So they always meet again, and a stranger who does not know the order hears only scraps.

If a stop happens to be occupied by a router, that one packet is lost and is sent again elsewhere. Better still, the devices keep a list of bad channels and leave them out. This is called *adaptive frequency hopping* {% ref ebt %}.

@@FIG id="e-hop" js="hop" kind="model" title="Meeting on 79 channels" h="430" caption="Each dot is one packet: time runs to the right, 625 millionths of a second per column, and the channel is the height. The band in the middle is a busy Wi-Fi channel. Switch on the avoidance and the jumps leave it out. The order here is random and stands for the calculated one. Source: channel count and rate from the Bluetooth specification as summarised by Wikipedia; own drawing."@@

How do headphones make music out of packets? The phone compresses the sound to roughly a quarter of its size or less, cuts it into packets, and the earpiece collects some of them before it starts to play. That small store hides the losses. It is also the reason why lips and sound can drift apart in a film: the sound is late by the length of the store. Good players delay the picture by the same amount.

**Bluetooth Low Energy** is a second, simpler radio under the same name. It uses 40 channels, 2 MHz apart, and three of them are reserved for calling out "I am here" {% ref ebtc %}. A sensor sleeps nearly all the time, wakes for a few thousandths of a second, calls, and sleeps again. The strongest class of Bluetooth may send 100 milliwatts, but most devices on the market stay at 2.5 or at 1 {% ref ebfsw %}. That is how a coin cell lasts a year.

**A tracker such as Apple's AirTag** is built on exactly this. It contains no satellite receiver and no mobile phone. It only calls out, in Bluetooth Low Energy, a number that changes regularly. Any iPhone that passes hears it, adds its *own* position, encrypts the pair, and passes it on. In early 2021 about a billion devices were estimated to take part {% ref etag %}. So the tag knows nothing about where it is. Strangers' phones know, without their owners noticing, and only the owner of the tag can read the result. Because the same trick could be used to follow a person, phones warn when an unknown tag travels along with them.

For the last few metres the tag has a second radio, *ultra-wideband*. It is the subject of the end of the next section, because the same idea protects a car.

One more old acquaintance: the cordless phone at home uses **DECT**, a small mobile network of its own between 1,880 and 1,900 MHz. Its base station does have a conductor: every hundredth of a second is cut into 24 time slots, and each call gets its own {% ref edect %}. That is why it does not suffer from the neighbour's Wi-Fi.
{: .da-bridge}
All these devices carry a battery, however small. The next one has none at all, and still computes, answers and signs.

<h2 id="nfc" data-rail="Paying, keys">Paying with a card that has no battery</h2>

Hold a bank card against the terminal, and after about half a second it beeps. In June 2026 about 92 per cent of all payments with the German girocard were made this way, by card, phone or watch, against 88 per cent a year earlier {% ref egiro %}. In that half second a computer inside the card has started, held a conversation, done cryptography, and gone out again. The card has no battery. **The terminal supplies the power through the air.**

It does so with a trick that is older than radio: two coils. A changing current in one coil makes a changing magnetic field, and a changing magnetic field drives a current in a second coil nearby. A transformer works like this, and so does an electric toothbrush on its stand. Around the edge of a bank card, under the plastic, run a few turns of thin wire.

The field swings 13.56 million times a second {% ref eiso %}. The wavelength would be 22 metres, and the card is held about 4 centimetres away {% ref enfc %}. So this is not a wave that has set off on a journey. It is the *near field*, the part that stays with the coil and falls away steeply: at twice the distance only about an eighth of the field is left, as soon as the distance is larger than the coil. That is why you have to touch the terminal, and why the person behind you in the queue cannot pay for you.

@@FIG id="e-pay" js="pay" kind="step by step" title="Half a second at the till" h="470" caption="Coil sizes and field lines are drawn, not measured, and the strip at the bottom shows the principle of the signal, not a recording. Frequencies and data rate: ISO/IEC 14443 as summarised by Wikipedia."@@

The clever part is how the card answers. It has no power for a transmitter of its own. Instead it switches a small load on and off in its own circuit. Whenever the load is on, the card draws a little more from the field, and the terminal feels that its own coil has become slightly harder to drive. It is as if two people held a rope, and one of them talked by tugging. This is called **load modulation**. The card tugs 847,500 times a second, and the pattern of tugs carries 106,000 bits per second in the basic version {% ref eiso %}.

What is said matters as much. The terminal sends the amount, the date and a random number. The chip mixes them with a secret key that never leaves it, and returns the result. The bank, which knows the key, can do the same sum and compare. A recording of the conversation is useless the next day, because the random number will be different. A phone or a watch behaves like a card here, with one addition: it asks for the finger or the face first.

**RFID** is the family name for all this: identification by radio, with labels that live on the reader's field. The chip in a dog's neck, the lift pass, the library book, the passport and the tag in a new jacket belong to it. Types with higher frequencies, near 900 MHz, are read from several metres away with real waves. A label without a battery must then be lit about a thousand times more strongly than one that has its own {% ref erfid %}.

### Car keys, and why some cars open for thieves

An ordinary remote key sends a short coded message when you press the button, in Europe usually at 433.92 MHz {% ref erke %}. The code changes every time, so repeating a recording does not help.

*Keyless* cars go further: they open when the key comes near, without a button. The car calls weakly, the key answers. The assumption is that whoever hears the weak call must be close. Two thieves with a radio extender break the assumption without breaking any code, because they make the distance look shorter than it is. The German motorists' club ADAC has shown this on hundreds of models {% ref eadac %}.

The cure is to **measure the distance instead of guessing it from the strength**. Light and radio cover 30 centimetres in a billionth of a second. A chip with *ultra-wideband* sends extremely short pulses, spread over a very wide range between about 6 and 9 GHz {% ref euwb %}, and times the answer. An extender can make a signal stronger. It cannot make it arrive earlier. Cars that check the travel time could not be opened with the devices ADAC used {% ref eadac %}. The same stopwatch lets a phone point an arrow at a lost key ring.
{: .da-bridge}
From four centimetres to a hundred kilometres: the oldest use of radio is still the one with the most powerful transmitters.

<h2 id="broadcast" data-rail="Radio, TV">One mast, a million listeners</h2>

A mobile mast talks to each phone separately. A broadcasting mast talks to nobody in particular. It says one thing, loudly, and whoever has an antenna can listen. **A million listeners cost the station no more power than one.** No receipt, no registration, no list of who is there. For news in a power cut, that is still an unmatched property.

### Long, medium, ultra short: a short history

The first stations used long waves, because these hug the ground. A single transmitter could supply a country, at the price of enormous masts and power. The two masts at Donebach in the Odenwald were 363 metres high {% ref edon %}. For comparison: that is five metres less than the Berlin television tower. The station at Langenberg near Essen began in 1927 with 60 kilowatts and sent with up to 800 on medium wave decades later {% ref elang %}. The method was the simplest there is, *amplitude modulation*: the strength of the wave follows the sound. Every spark and every storm is also a change of strength, so every storm can be heard.

After the war Germany had lost most of its medium-wave frequencies and tried something else. On 28 February 1949 the first European station on **ultra short wave**, the band that English calls FM, went on air in Munich {% ref eukw %}. Long and medium wave in Germany ended quietly. On 31 December 2015 the last medium-wave transmitters of the public broadcaster Deutschlandradio were switched off {% ref emw %}. The Donebach masts were blown down in 2018 {% ref edon %}.

### FM, step by step

With *frequency modulation* the strength stays the same, and the sound shifts the frequency a little, up and down. A crackle changes the strength, and the receiver simply ignores strength. That is why FM is quiet.

@@FIG id="e-fm" js="fm" kind="step by step" title="From the voice in the studio to the loudspeaker in the kitchen" h="480" caption="The curves are calculated for a simple test sound: a low tone on the left, a higher one on the right. The swing of the carrier is exaggerated, otherwise it could not be seen: 75 kilohertz on 100 megahertz is less than a thousandth. Sources: FM broadcasting and Radio Data System, Wikipedia."@@

Two details deserve a closer look, because they are so elegant.

*Stereo had to fit into a system that old radios could still use.* So the station sends the sum of left and right in the usual place, where an old radio finds a complete mono programme. Above it, inaudible, it hides the *difference* between left and right, shifted up to around 38 kilohertz, together with a thin guide tone at 19 kilohertz {% ref efm %}. A stereo radio adds and subtracts: sum plus difference gives left, sum minus difference gives right. If reception is bad, the hidden part is the first to drown in noise, and a good car radio fades to mono.

*The name on the display* sits higher still, at 57 kilohertz, exactly three times the guide tone. This is RDS. It carries 1,187.5 bits per second {% ref erds %}, a millionth of a good Wi-Fi link. That is enough for the name of the station, the traffic signal, and a list of other frequencies of the same programme, so that the car radio can change over on a long drive.

### DAB+: many stations in one block

FM gives each programme its own frequency at each mast, and neighbouring masts must use different ones, or they disturb each other. The band is full. **DAB+** turns this round in two ways.

First, a dozen or more programmes are turned into numbers, compressed, and sent together as one block 1.5 MHz wide. Such a block is called a *multiplex*. It consists of 1,536 fine carriers side by side, each of which changes only about 800 times a second {% ref edab %}.

Second, *all masts of a network send the same block on the same frequency at the same moment*. On FM that would be chaos. Here a pause of 0.246 thousandths of a second is placed before each symbol {% ref edab %}. In that time a wave travels 74 kilometres. If the signal of a second mast arrives late by less than that, its delay disappears in the pause, and it even helps. This is a **single-frequency network**. The first nationwide multiplex uses channel 5C from Flensburg to the Alps, from 192 sites at the end of 2026 {% ref edabn %}.

About 25 million people in Germany listen to DAB+ within four weeks, which is 39 per cent of radio listeners {% ref edabn %}. FM is thinning out slowly, and nobody has set a date for its end: Deutschlandradio has closed 95 FM transmitters since 2018, while Lower Saxony wants to make FM possible until the end of 2040 {% ref edabn %}. Norway changed over in 2017. Switzerland had decided to do so in 2026 and took the decision back {% ref edab %}.

**Television by antenna** works like DAB+ with much wider channels and is called DVB-T2 HD. Six multiplexes are on the air in Germany, three public and free, three private and paid, and rural areas mostly receive only the public ones {% ref etvw %}. In 2026 it reached 6.5 million households, a year before it was 7.3 million; only 2.1 million use it on the television set at home {% ref etv %}.

### Where the big masts stand

@@FIG id="e-masts" js="masts" kind="map" title="The loud voices: large broadcasting sites and weather radars" h="620" caption="65 larger broadcasting sites, a selection and not the complete list. The area of a circle follows the strongest single transmitter of the chosen kind at the site, in kilowatts ERP. Tap a site for its values. Height is that of the mast, without the mountain. Sources: transmitter tables of German Wikipedia (CC BY-SA), mast heights from OpenStreetMap (ODbL), radar sites from the DWD (list of 2018). The regulator keeps its own transmitter data in a closed user group."@@

The map shows two answers to one question: how do you get above the horizon? The south puts a modest mast on a high mountain, such as the Wendelstein, the Grünten or the Feldberg. The flat north builds the mountain itself: at Hamburg's Billwerder-Moorfleet the mast is 304 metres high. In this selection 24 sites have at least one FM transmitter of 100 kilowatts {% ref emast %}. That unit, ERP, needs care. It is the power that a plain antenna would need to be as strong in the main direction. The antenna presses the signal flat towards the horizon, so the transmitter itself delivers far less, often around a tenth.

### The voices you do not hear

- **Aircraft** speak between 118 and 137 MHz, and they still use amplitude modulation {% ref eair %}. There is a good reason. If two pilots speak at once on FM, the stronger one swallows the weaker without a trace. On AM the controller hears that there were two.
- **Ships** call each other on channel 16, at 156.8 MHz, with at most 25 watts {% ref esea %}. Since both antennas are low, the curve of the Earth ends the talk: about 9 kilometres between two small boats, up to about 110 between tall ships and hills {% ref esea %}.
- **Police, fire and ambulance** have their own network in the TETRA standard, between 380 and 395 MHz {% ref ebosf %}, separate from the mobile operators. According to the federal government it is the largest of its kind in the world, with more than 5,000 base stations that cover 99.2 per cent of the country's area {% ref ebos %}. It is made for groups: press a button, and the whole crew hears you at once, without dialling and without ringing.
- **Radio amateurs** pass a state examination and may then build their own stations and talk to the whole world {% ref eham %}. On short wave, with the power of a light bulb and the upper atmosphere as a mirror, they can on good days reach Australia.
- **Submarines** are the extreme case. Salt water swallows ordinary radio within centimetres. Only the very longest waves get in a little. The German navy's station at Rhauderfehn sends at 23.4 kilohertz, a wavelength of nearly 13 kilometres, with up to 800 kilowatts from eight masts of 353 metres, and is heard about 30 metres under water {% ref evlf %}. The price of such a low frequency is a trickle of data, enough for short text and never for speech.
{: .da-bridge}
In all of these someone speaks and someone else listens. In the next case the same antenna does both, and what it listens for is its own echo.

<h2 id="radar" data-rail="Radar">Radar: listening to your own echo</h2>

Shout at a cliff, count the seconds until the echo, and you know how far away it is. Radar does this with radio waves. It sends a very short pulse, falls silent, and listens.

**Distance is time.** The wave travels 300 metres in a millionth of a second, and it has to go there and back. An echo after one thousandth of a second therefore comes from 150 kilometres away.

$$d = \frac{c \cdot t}{2}$$

**Direction is where the antenna is pointing.** The dish bundles the wave into a beam about as wide as a finger at arm's length, and turns.

**Speed is a change of pitch.** An ambulance sounds higher when it approaches and lower when it leaves. A radio echo behaves the same way. This is the *Doppler effect*, and for radar it counts double, once on the way there and once on the way back:

$$\Delta f = \frac{2 v}{\lambda}$$

The shift is tiny. For weather radar with a wavelength of 5.4 centimetres, rain blown along at 20 metres per second changes the frequency by about 750 hertz in 5.6 billion. No instrument reads that off directly. Instead the radar compares the position of the wave, its phase, from one pulse to the next, and sees it creep.

@@FIG id="e-radar" js="radar" kind="model" title="A pulse, a cloud, an echo" h="520" caption="Move the cloud and the wind. The pulse is slowed down about seven thousand times; time, distance and Doppler shift in the readout are calculated with the real speed of light and a frequency of 5.6 gigahertz. Positive wind blows towards the radar. The strength of the echo is a simplified model, it falls with the square of the distance as for a rain area that fills the beam. Source: own calculation, formulas in the text."@@

### Three radars you meet every day

**The rain radar in the weather app.** The German weather service DWD runs 17 of them {% ref edwd %}. Each sends pulses at a little over 5 gigahertz, a wavelength at which raindrops throw back a small but useful part. Every five minutes the antenna has turned several times at different angles, from half a degree above the ground up to 25 degrees, and the whole volume up to 180 kilometres around has been measured {% ref edwdp %}, in steps of 250 metres {% ref edwd %}. The newer devices send waves that swing horizontally and vertically. A large raindrop is flattened as it falls, a hailstone tumbles and looks the same from all sides. So the ratio of the two echoes tells rain from hail and snow.

Here two of our threads meet. The weather radar works in the upper part of the 5 GHz Wi-Fi band. That is why a router there must listen for radar pulses, and leave the channel at once if it hears any. It is also why it takes a minute or more to start on such a channel.

**The radar in the car.** Behind the badge or the bumper sit small radars at 76 to 81 GHz, with waves of less than four millimetres, so that an antenna with a narrow beam fits on a fingernail. They do not send pulses. They send a tone that rises steadily, and compare the echo with what they are sending at that moment. The later the echo, the larger the difference in pitch. Distances that differ by only 4 centimetres can be told apart {% ref eti %}. Fog and darkness do not matter, which is the advantage over a camera.

**The aircraft that answers.** The classical radar of air traffic control sees a dot, without a name. So a second radar beside it asks a question at 1,030 MHz, and a box in the aircraft, the *transponder*, answers at 1,090 MHz with its code and its altitude {% ref essr %}. Newer aircraft do not wait to be asked. They determine their position by satellite and call it out about once a second, for everybody {% ref eads %}. This is called ADS-B. A receiver for a few dozen euros on a windowsill hears aircraft hundreds of kilometres away, and the maps of flights on the internet are made of thousands of such windowsills.
{: .da-bridge}
So much for what travels through the air. The greater part of the data in the world does it only for the first few metres.

<h2 id="cables" data-rail="Cables">How a web page crosses an ocean</h2>

You are on the sofa and open a page that lies on a computer in the United States. What happens now is often imagined as a satellite and a beam. In fact the message touches the air once, for five metres. The rest is copper and glass.

@@FIG id="e-web" js="web" kind="step by step" title="From the sofa to a server in America" h="520" caption="A typical route, not a recorded one. The bar adds up the time of one direction. Light needs about 5 thousandths of a second per 1,000 kilometres of glass; times inside devices are rounded typical values and differ from house to house. Check: the measured round trip between Frankfurt and New York was 86 milliseconds on 31 December 2026 (WonderNetwork), and the steps between the two add up to 82."@@

Some of the stations deserve more than a line.

**The line in the wall** is the slowest road of the whole journey. At the end of 2025, 58.5 per cent of German fixed broadband connections still used DSL, the telephone's copper pair, and 16.5 per cent had glass into the building {% ref ebna %}. Most of the rest is television cable. Technically, DSL is radio on a wire: hundreds of carriers side by side up to 17 or 35 MHz. Copper swallows high frequencies quickly. The fastest variant falls from 350 megabits per second at the start to about 100 after 500 metres and 50 after a kilometre {% ref evds %}. So the street cabinet had to come closer to the houses, and behind it begins the glass.

**An average German connection moved 376 gigabytes a month in 2025** {% ref ebnm %}. Spread evenly over day and night that is only 1.1 megabits per second. The line has to be fast for moments, not all the time.

**The exchange.** The internet is not one network. It is many thousands, belonging to telephone companies, universities, streaming services, and somewhere they have to touch. One of the largest such places in the world stands in Frankfurt: DE-CIX, a set of switches in data centres across the city. More than 4,600 networks worldwide are connected to the exchanges of its operator {% ref edcn %}. On 13 October 2026 it carried 21.47 terabits per second for the first time, twenty minutes after kick-off in the Champions League {% ref edcx %}. That is the same as about four million people watching in high definition, at 5 megabits each.

### Light is the highest radio

Inside the glass runs an infrared laser, with a wavelength of 1.55 thousandths of a millimetre. That is a frequency of 193 *terahertz*, about 39,000 times that of 5 GHz Wi-Fi. In the sense of the first part of this article it is the same kind of wave, only much faster in its swing. And the rule from there still holds: more bandwidth, more data. At such a frequency there is room beyond compare. One pair of fibres in the Atlantic cable MAREA was tested at 26.2 terabits per second {% ref emar %}, more than everything that goes through the Frankfurt exchange at its peak.

The second gift is the clarity of the glass. After 15 to 20 kilometres half of the light is still there. A mobile signal in the open air spreads out in all directions, light in a fibre does not spread at all. It is held by a trick of refraction: the core of the fibre slows light a little more than the coat around it, and a ray that strikes the border at a flat angle is thrown back completely.

The third property is a limit. In glass, light runs at only about 200,000 kilometres per second {% ref eopt %}, two thirds of its speed in empty space. **Across the Atlantic, distance is the largest part of the wait, and no better technology will shorten it by much.** This is also why satellites with laser links, which send their light through empty space, can be a little faster over very long distances, as the part on [satellites](#starlink) describes.

### On the sea floor

@@FIG id="e-cables" js="cables" kind="map" title="Telecom cables on the sea floor" h="520" caption="428 lines, as far as volunteers have entered them in OpenStreetMap, without cables known to be retired. The picture is incomplete, above all in Asia and the Pacific: it shows about 214,000 kilometres, while more than 1.5 million are in service. Zoom in for Europe. Routes are approximate, as on every public map. Source: OpenStreetMap contributors (ODbL), 31 December 2026."@@

A deep-sea cable is about as thick as a garden hose {% ref etg %}. In the middle lie a few fibres as thin as a hair, around them steel wires, a copper tube and plastic. The copper carries no messages. It carries electricity, because every few tens of kilometres an amplifier sits in the cable and freshens the light {% ref efuj %}. It is fed from the shore. Near the coast the cable gets thicker armour and is buried. In the deep sea it simply lies on the ground.

In September 2026, 607 cable systems were in service and another 102 were planned {% ref etgc %}, with more than 1.5 million kilometres of cable {% ref etg %}. They carry **more than 99 per cent of the data that goes from one continent to another** {% ref etgs %}. Be careful with that number. It does not say that 99 per cent of all internet traffic goes through the sea. Most of what people watch never leaves the continent, because the large services keep copies close to their customers. It says that of what does cross an ocean, almost everything goes by cable and almost nothing by satellite.

About 200 times a year, roughly four times a week, one of them breaks {% ref etg etgs %}. Two thirds of the faults come from fishing gear and dragged anchors. Sharks, the favourite of the newspapers, caused none between 2007 and 2014 {% ref etg %}. Usually nobody notices, because the traffic takes another cable, until a ship has fished the ends out of the water and joined them. Where a country hangs on one or two cables, people do notice.

And the page itself? The median home page on a phone weighed 2.6 megabytes in 2025 {% ref ealm %}. That is about 1,700 packets, each of which finds its own way. Many large sites have copies in Frankfurt, and then the steps under the ocean fall away and the answer is there in a few hundredths of a second. The sea cable has been used all the same: earlier, once, for everybody.
{: .da-bridge}
That is the whole journey. One question remains, which many people ask first: what do all these waves do to us?

<h2 id="health" data-rail="Is it harmful?">Is it dangerous?</h2>

Two things are easy to confuse. **Ionising radiation**, such as X-rays, hits so hard that a single packet of it can knock an electron out of a molecule, and so damage the genetic material. Radio waves cannot do that, however strong they are. A single packet of energy at 5 GHz is about half a million times too weak {% ref eown %}. Turning up the power means more packets, and never harder ones. What radio waves can do in the body is the thing a microwave oven does: **they make water molecules and ions move, and that is heat.**

### What the limits protect against

Heating is the effect that has been shown beyond doubt, and the only one that the international commission ICNIRP regards as substantiated {% ref eicn %}. The measure for it is the *specific absorption rate*, SAR: how many watts a kilogram of tissue takes up.

- From about **4 watts per kilogram** over the whole body, for half an hour, the body temperature rises by about 1 degree {% ref ebrob %}. This is the threshold.
- The limit for the whole body of the general public is **0.08 watts per kilogram**, a fiftieth of it {% ref essk %}.
- For a phone at the head the limit is **2 watts per kilogram**, averaged over 10 grams of tissue {% ref essk esar %}. That is higher because the blood carries the heat away from a small spot.

The German radiation protection office BfS keeps a list with about 4,400 phones and tablets {% ref esar %}. It calls a phone low in radiation up to 0.5 watts per kilogram at the ear, and 41 per cent of the phones on sale are below that {% ref ebfss %}. The value is measured at full power. In daily use a phone sends with much less when reception is good.

For masts, German law limits the field strength: 28 volts per metre at FM frequencies and 61 volts per metre above 2 GHz {% ref ebim %}. Converted, these are about 2 and 10 watts per square metre. Summer sun brings about 1,000.

@@FIG id="e-watts" js="watts" kind="chart" title="Strong transmitter, weak field" h="430" caption="The first view shows how strongly each device sends, the second what arrives at a typical distance, as a share of the German limit for that frequency. Each step on the scale is a factor of ten. Calculated for the main direction, free space and constant sending, so the real average is lower in most cases. The phone at the ear is missing in the second view because there the SAR counts. Sources: powers from BfS and the transmitter tables, limits from the 26th BImSchV, own calculation."@@

The figure shows why distance matters more than power. An FM transmitter of 100 kilowatts, five kilometres away, arrives more weakly than the router one metre away, and both stay far below one per cent of the limit. The strongest source in most people's lives is their own phone, simply because they hold it against the head.

### What has been studied beyond heat

The question whether weak fields could do harm in some other way, over many years, has been studied for decades. The state of things, with those who say so:

- **IARC**, the cancer agency of the World Health Organization, put radio fields into group 2B in May 2011, "possibly carcinogenic" {% ref eiarc %}. The group says something about the strength of the *evidence*, not about the size of a danger. The evidence was called limited: some studies had found more gliomas, a kind of brain tumour, among people who made very many calls. Experts have asked for a new evaluation, with high priority for the years 2025 to 2029 {% ref emwn %}. I found no new result by the end of 2026.
- **A large review for the WHO** in 2024 evaluated 63 studies and found no link between mobile phones and brain cancer, also not after ten years or more of use {% ref ekari %}.
- **The BfS** considers a link between phones and brain tumours unlikely, and expects no harm to health below the limits. In experiments it found no causal connection between fields and the complaints of people who describe themselves as electrosensitive. The complaints are real, but the fields do not explain them {% ref ebfsd %}.
- **What is open**, also according to the BfS: experiments in which tumours in mice, already started by a chemical, grew faster. The data on very early childhood development are too thin. For frequencies above 24 GHz there are fewer studies than one would like {% ref ebfsd %}. And nobody can yet say anything final about use over more than 15 years {% ref ebfss %}.

For Wi-Fi, Bluetooth and cordless phones the office writes that they pose no health-relevant risk {% ref ebfsw %}. Anyone who still wants less gets simple advice from the same office: use a headset, telephone where reception is good, and prefer Wi-Fi for large amounts of data {% ref ebfss %}. A bad connection is the worst case, since the phone then has to shout.

Science cannot prove that something has no effect at all. It can only search ever more carefully and report how small an effect must be to have been missed. For brain tumours there is a simple cross-check. Within thirty years nearly all of humanity began to hold a transmitter to its head. A large effect would by now have to show in the cancer registers.
{: .da-bridge}
The known danger is heat, and it is far away. That leaves the whole picture to be put together once more.
