---
layout: default
title: "Everything in the air: the radio spectrum, phone networks, Wi-Fi, GPS and satellites"
description: "How radio works from the wave to the phone call: the whole spectrum band by band, how a voice becomes bits and a wave, which slices your phone lives on and who paid for them, what happens in the network during a call, where the masts stand and how one serves thousands of people at once, how GPS finds a place, how satellite phones and Starlink work, and what Wi-Fi, Bluetooth, radio, television and radar do in between"
date: 2026-12-31
tags: [radio, mobile networks, satellites, GPS, Wi-Fi, physics]
image: /assets/blog-thumbs/radio-spectrum.webp
categories: [long-read]
read_time: 285
body_class: lr-page lr-page-radio
---
<article class="da en stl lr lr-radio" markdown="1" data-stations="off" data-rail="parts" data-lr-post="radio" data-brand="Everything in the air" data-brand-sub="the spectrum, phones, Wi-Fi, GPS and satellites · a long read" data-contact="https://www.linkedin.com/in/niklas-abraham-05983b247">

<p class="da-eyebrow">Blog · Long read · the whole spectrum, step-by-step figures and models</p>
<h1 class="da-title">Everything in the air</h1>
<p class="da-lede" markdown="1">The room you are sitting in is full of messages. Radio stations, the calls of the neighbours, the position signals of satellites, a weather radar, the headphones of somebody on the other side of the wall: all of it passes through you at this moment, at the speed of light and without a sound. A wire of the right length can catch any of it. How a piece of metal makes a wave and how a voice gets onto it, who owns which part of the air, what a phone does between the tap on the green button and the first hello, where the masts stand and why some valleys have none, how tens of thousands of people can call at once from one stadium, how a satellite tells you where you are, how Starlink works, why Wi-Fi gets slow in the evening, why a bank card needs no battery, how a web page crosses the ocean, and what all of this does to the body.</p>
<p class="da-meta">Written by an AI, published by Niklas Abraham · 31 December 2026, extended 1 January 2027 · about 285 minutes · 68 figures, 68 of them to play with · 335 sources</p>

<div class="da-note ai-note" markdown="1">
**This article was written by an AI.** Claude, an AI model from Anthropic, did the research, the writing and the code, and Niklas Abraham published it. Statements carry a tag that leads to their source. The drawings and simulators are simplified models, and the text says so where it matters. There may be mistakes, so check what you rely on at the source. If you find one, [message Niklas on LinkedIn](https://www.linkedin.com/in/niklas-abraham-05983b247).
</div>

**The question.** How does all this work without wires, and why do the messages not get mixed up? Everything here rests on one single process: an electric charge is shaken in one place, and a little later another charge shakes in another place. A radio station, a mobile phone, a satellite, a car key and a glass fibre differ only in how fast they shake, how strongly, and by which rules they take turns. This article starts with the wave and assumes no knowledge of physics. Then it goes through the air from the lowest frequency to the highest, looks at the small share your phone lives on, follows a call through the network and up the mast, climbs on to the satellites, and comes back to the living room, the car and the floor of the sea. Each part can be read on its own.

**The short version.** A changing current in an antenna sends out a wave, and a second antenna turns a tiny piece of it back into a current. What reaches a phone is often less than a millionth of a millionth of a watt, and it is enough. Low frequencies go far and carry little, high ones carry a great deal and stop at the next wall. This one rule explains why a navy talks to its submarines at 23 kilohertz, why FM radio lives at 100 megahertz, and why the fastest mobile bands need many masts. The air has to be shared, so states divide it up and sometimes sell it: in the year 2000 the German state took 50.8 billion euro for a few slices. Your phone uses about sixteen slices, and all mobile networks together have 940 megahertz, a third of one per cent of the radio spectrum. So they use them again and again. Inside a slice computers divide time and frequency into small tiles and deal them out a thousand times a second. The country is cut into cells, and the same frequencies are used again in the next cell but one or even in the next. In a stadium the cells are only as large as a block of seats, and so one operator can carry about 38,000 calls at a time. The mobile network is wireless only for the first stretch, from the phone to the mast. Behind it come glass fibre and a handful of computer centres that know where every phone is. When those fail, a whole country goes silent, as Canada and Australia found out in 2022 and 2023. Germany has more than 73,000 certified places with antennas. In June 2026, 1.7 per cent of its area had neither 4G nor 5G from anybody, mostly forest behind a hill. Satellites are masts at a great height. On 23 December 2026 there were 17,472 active ones, nearly two thirds of them Starlinks. Those for navigation send nothing but the time and their orbit, and the phone works out its place from the differences, with Einstein's corrections included. At home, Wi-Fi replaces the last few metres of cable, and everybody on the same channel has to take turns. Nearly everything that goes from one continent to another does so as light, through cables as thick as a garden hose. A message from Frankfurt to New York and back takes 86 thousandths of a second, and most of that is simply distance. Radio waves can warm the body. The limits are set well below the point where this begins to matter, and decades of studies have not established any other harm, though not every question is closed.

<nav class="da-toc tb-toc" markdown="0">
<span class="lbl">Contents</span>
<span class="grp">Part I · The wave and the message</span>
<ol>
<li value="1"><a href="#wave">What is a radio wave?</a></li>
<li value="2"><a href="#antenna">How does a piece of metal make a wave, and catch one?</a></li>
<li value="3"><a href="#decibels">How weak is the signal that arrives?</a></li>
<li value="4"><a href="#travel">Why does low go far, and high carry more?</a></li>
<li value="5"><a href="#encode">How does a message get onto the wave?</a></li>
<li value="6"><a href="#digital">How does a voice become numbers?</a></li>
<li value="7"><a href="#symbols">How many bits fit into one push?</a></li>
<li value="8"><a href="#capacity">How much can a channel carry at most?</a></li>
<li value="9"><a href="#errors">How are errors repaired, and how is it kept secret?</a></li>
<li value="10"><a href="#share-air">How do many people share the same air?</a></li>
</ol>
<span class="grp">Part II · The whole spectrum, band by band</span>
<ol>
<li value="11"><a href="#spectrum">What is on the air, from 3 hertz to light?</a></li>
<li value="12"><a href="#spectrum-families">Ten families of waves, one by one</a></li>
<li value="13"><a href="#spectrum-why">Why do the bands lie where they lie?</a></li>
<li value="14"><a href="#spectrum-who">Who divides the air?</a></li>
<li value="15"><a href="#spectrum-money">Who owns the mobile bands, and what did they pay?</a></li>
<li value="16"><a href="#spectrum-free">The free bands: how can it work without an owner?</a></li>
</ol>
<span class="grp">Part III · Your phone's share of the air</span>
<ol>
<li value="17"><a href="#air">Where in the spectrum does your phone live?</a></li>
<li value="18"><a href="#air-land">Why does a phone need eight bands?</a></li>
<li value="19"><a href="#air-time">Who had to leave, so that you can phone?</a></li>
<li value="20"><a href="#air-again">How can 940 megahertz be enough for a whole country?</a></li>
</ol>
<span class="grp">Part IV · The phone network</span>
<ol>
<li value="21"><a href="#phone">What is inside the phone that makes it a radio?</a></li>
<li value="22"><a href="#switch-on">What a phone does when you switch it on</a></li>
<li value="23"><a href="#call">What happens when you press call</a></li>
<li value="24"><a href="#voice-data">How your voice travels as data</a></li>
<li value="25"><a href="#mobile-web">How a web page reaches the phone</a></li>
<li value="26"><a href="#core">The core: a few computers that know everybody</a></li>
<li value="27"><a href="#number">How a number finds a person</a></li>
<li value="28"><a href="#messages">SMS, RCS and the messengers</a></li>
<li value="29"><a href="#listening">Who can listen, and who knows where you are?</a></li>
<li value="30"><a href="#generations">From car phones to 6G</a></li>
<li value="31"><a href="#other-networks">The networks beside the public ones</a></li>
</ol>
<span class="grp">Part V · The masts</span>
<ol>
<li value="32"><a href="#tower">What is on the mast</a></li>
<li value="33"><a href="#kinds">Where an antenna can stand</a></li>
<li value="34"><a href="#beam">Why the panel is tall, and how it aims</a></li>
<li value="35"><a href="#cell">Why the country is cut into cells</a></li>
<li value="36"><a href="#crowd">How can 70,000 people call at once?</a></li>
<li value="37"><a href="#towers-map">Where are the phone masts?</a></li>
<li value="38"><a href="#valley">Why your valley has nothing</a></li>
<li value="39"><a href="#gaps">What is missing, and who has to fix it</a></li>
<li value="40"><a href="#build">How a mast gets built, and why it takes two years</a></li>
<li value="41"><a href="#blackout">What happens when the power fails?</a></li>
<li value="42"><a href="#owners">Who owns the masts, who builds the radios, who pays for the power</a></li>
<li value="43"><a href="#world">Masts around the world</a></li>
</ol>
<span class="grp">Part VI · From space</span>
<ol>
<li value="44"><a href="#orbits">Why satellites stay up, and how high</a></li>
<li value="45"><a href="#satellites-count">How many satellites there are</a></li>
<li value="46"><a href="#satellite-link">What the distance costs: time and strength</a></li>
<li value="47"><a href="#gps">How a phone finds out where it is</a></li>
<li value="48"><a href="#gps-noise">Finding a signal below the noise</a></li>
<li value="49"><a href="#gps-errors">Einstein, the upper air, and other errors</a></li>
<li value="50"><a href="#phone-position">Shortcuts in the phone, and trouble in the Baltic</a></li>
<li value="51"><a href="#satphone">Satellite phones: a mobile network with the masts in orbit</a></li>
<li value="52"><a href="#starlink">Starlink: internet from a flat dish</a></li>
<li value="53"><a href="#starlink-rivals">The others: Amazon, OneWeb, Europe, China</a></li>
<li value="54"><a href="#direct">Straight to an ordinary phone</a></li>
<li value="55"><a href="#satellite-tv">Satellite television: one spot in the sky</a></li>
<li value="56"><a href="#ground-stations">Weather, time, and the stations on the ground</a></li>
</ol>
<span class="grp">Part VII · At home, in the car, on the air, and under the sea</span>
<ol>
<li value="57"><a href="#wifi">Wi-Fi: a cable replaced by air</a></li>
<li value="58"><a href="#bluetooth">Bluetooth: 1,600 jumps a second</a></li>
<li value="59"><a href="#nfc">Paying with a card that has no battery</a></li>
<li value="60"><a href="#broadcast">One mast, a million listeners</a></li>
<li value="61"><a href="#radar">Radar: listening to your own echo</a></li>
<li value="62"><a href="#cables">How a web page crosses an ocean</a></li>
<li value="63"><a href="#health">Is it dangerous?</a></li>
</ol>
<span class="grp">Part VIII · The whole picture</span>
<ol>
<li value="64"><a href="#remember">What to remember</a></li>
<li value="65"><a href="#unsure">What is uncertain</a></li>
<li value="66"><a href="#sources">Sources</a></li>
</ol>
</nav>

<p class="da-part">Part I<strong>The wave and the message</strong></p>

<h2 id="wave" data-rail="The wave"><span class="num">01</span>What is a radio wave?</h2>

Rub a balloon on a jumper and hold it over your arm. The hairs rise, although nothing touches them. The balloon carries an electric charge, and a charge pulls and pushes on other charges at a distance. The region in which it does so is called its **electric field**. A field is simply a statement about every point in space: put a small charge here, and it is pushed this hard, in this direction.

A moving charge does one thing more. It also makes a **magnetic field**, the kind that turns a compass needle. A wire with a steady current is a weak magnet for exactly this reason.

Now shake the charge up and down. The electric field around it has to follow, but the news that the charge has moved does not arrive everywhere at once. It travels outwards at a fixed speed. So at any moment the space around the shaking charge holds a record of where the charge was earlier: close by, the recent positions, further out, the older ones. That record is a pattern of rings that runs outwards. A changing electric field makes a magnetic field, a changing magnetic field makes an electric field, and the two keep each other going without needing the charge any more. This travelling pair is an **electromagnetic wave**.

Three things about it surprise most people.

- **It needs no material.** Sound is air pushing on air. A radio wave crosses empty space, because the fields themselves are what moves.
- **It is the same thing as light.** Radio, heat radiation, visible light and X-rays differ only in how fast they shake.
- **It has one speed.** In empty space, exactly 299,792,458 metres per second<sup class="oil-ref tb-ref"><a href="#r-ac" title="Speed of light in vacuum (exact)">[NIST CODATA]</a></sup>. In air it is almost the same. That is 300 kilometres in a thousandth of a second, or seven and a half times round the Earth in one second.

The man who proved that such waves exist was Heinrich Hertz, in Karlsruhe. On 11 November 1886 he made a spark jump between two metal balls and saw a tiny second spark in a separate ring of wire that was connected to nothing. His later experiments worked with waves about 30 to 100 centimetres long<sup class="oil-ref tb-ref"><a href="#r-akit" title="Press release 165/2011 on Heinrich Hertz">[KIT 2011]</a></sup>, which is close to the lengths a mobile phone uses today.

Two numbers describe a wave.

- The **frequency** says how often the field swings up and down in one second. One swing per second is one **hertz** (Hz). A thousand is a kilohertz (kHz), a million a megahertz (MHz), a billion a gigahertz (GHz).
- The **wavelength** says how far apart two crests are.

They are tied together. If the wave runs 300 million metres in a second and swings 100 million times in that second, each swing must take up 3 metres. In symbols, with $$c$$ for the speed, $$f$$ for the frequency and $$\lambda$$ (the Greek letter lambda) for the wavelength:

$$c = f \cdot \lambda$$

There is a handy form for the head: **300 divided by the frequency in megahertz gives the wavelength in metres.** An FM station at 100 MHz has waves of 3 metres. Wi-Fi at 2,400 MHz has waves of 12.5 centimetres.

<figure class="lr-fig" id="x-bands" data-lr="bands" markdown="0"><header><span class="lr-title">How long is the wave?</span><span class="lr-kind">slider</span></header><div class="lr-stage" style="min-height:470px"></div><figcaption>Move the frequency. One full wave is always drawn at the same length, and the objects beside the wave are drawn at the same scale, so they grow and shrink against it. Wavelength is the speed of light divided by the frequency; heights of the objects are rounded typical sizes. Source: own calculation with the exact speed of light (NIST).</figcaption></figure>
The range is enormous, so engineers divide it into bands, each ten times higher than the last.

| Band | Frequency | Wavelength | About as long as | Examples |
|---|---|---|---|---|
| Low (LF) | 30 to 300 kHz | 10 to 1 km | a mountain | time signals, long-wave radio |
| Medium (MF) | 300 to 3,000 kHz | 1 km to 100 m | a street | AM radio |
| High (HF) | 3 to 30 MHz | 100 to 10 m | a house | short wave across oceans |
| Very high (VHF) | 30 to 300 MHz | 10 to 1 m | a car | FM radio, aircraft |
| Ultra high (UHF) | 300 to 3,000 MHz | 1 m to 10 cm | an arm, a hand | television, phones, Wi-Fi |
| Super high (SHF) | 3 to 30 GHz | 10 to 1 cm | a finger | newer phone bands, satellites, radar |
| Extremely high (EHF) | 30 to 300 GHz | 10 to 1 mm | a grain of rice | short fast links, car radar |

The limits and names are those of the International Telecommunication Union<sup class="oil-ref tb-ref"><a href="#r-aband" title="Nomenclature of the frequency and wavelength bands used in telecommunications">[ITU-R V.431-8]</a></sup>.

{: .da-bridge}
So a radio wave is a pattern of fields that left a shaking charge and keeps going. The next question is how to shake charges on purpose, and how to notice the shaking far away.

<h2 id="antenna" data-rail="The antenna"><span class="num">02</span>How does a piece of metal make a wave, and catch one?</h2>

Metal is full of electrons that are free to move. An **antenna** is a piece of metal shaped so that electrons can rush back and forth in it in step. The electronics behind it push them one way, then the other, hundreds of millions of times a second. That is the shaking charge from the last section, with a great many charges doing it together.

The simplest good antenna is two straight rods in a line, with the feed in the middle. It is called a **dipole**. It works best when it is about half a wavelength long. The reason is the same as with a child on a swing. A push that runs along a rod is reflected at the end, where the electrons can go no further, and comes back. If the rod is half a wave long, it arrives exactly when the next push is due. The movements add up, and a small push makes a large current. In practice the rods are about five per cent shorter than half a wave, because of effects at their ends<sup class="oil-ref tb-ref"><a href="#r-adip" title="Dipole antenna">[Wikipedia: dipole]</a></sup>.

<figure class="lr-fig" id="x-antenna" data-lr="antenna" markdown="0"><header><span class="lr-title">From a current in one rod to a current in another</span><span class="lr-kind">step by step</span></header><div class="lr-stage" style="min-height:560px"></div><figcaption>Go through the steps. The rings are the real field of a small dipole, calculated from the textbook solution and slowed down several hundred million times. Colour shows the direction of the electric field, strength of colour its size after correcting for the thinning with distance. The electrons are not to scale. Source: own calculation.</figcaption></figure>
Receiving is the same thing backwards. The passing field pushes the electrons in the second rod to and fro. That is a current, tiny but with exactly the rhythm of the sender. Any antenna that sends well at some frequency also receives well at that frequency. A phone therefore uses the same bits of metal for both.

The half-wave rule tells you how large antennas are.

| Used for | Frequency | Wavelength | Half a wave |
|---|---|---|---|
| German time signal DCF77 | 77.5 kHz | 3,868 m | 1,934 m |
| Long-wave radio, Droitwich (until June 2026) | 198 kHz | 1,514 m | 757 m |
| FM radio | 100 MHz | 3.0 m | 1.5 m |
| Phone, low band | 800 MHz | 37 cm | 19 cm |
| Wi-Fi | 2.4 GHz | 12.5 cm | 6.2 cm |
| Phone, 5G main band | 3.5 GHz | 8.6 cm | 4.3 cm |
| Phone, 5G millimetre band | 28 GHz | 1.07 cm | 5 mm |

The lengths are own calculations from $$c = f \lambda$$<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>. Nobody builds a rod two kilometres high. Droitwich in England hung a T-shaped wire between two masts of 213 metres and fed it with 500 kilowatts<sup class="oil-ref tb-ref"><a href="#r-adroit" title="Droitwich Transmitting Station">[Wikipedia: Droitwich]</a></sup>. It carried BBC Radio 4 on 198 kHz until 27 June 2026, when the BBC stopped the service because the equipment was at the end of its life<sup class="oil-ref tb-ref"><a href="#r-albbc" title="BBC sets June date for Radio 4 Long Wave closedown">[RadioToday 2026]</a></sup>. An antenna that is far too short still works, but it is a bad swing: a good part of the power warms the wires and the ground.

**An antenna also has a direction.** A dipole sends most strongly to the sides and nothing at all along its own axis<sup class="oil-ref tb-ref"><a href="#r-adip" title="Dipole antenna">[Wikipedia: dipole]</a></sup>. This is **antenna gain**: it adds no power, it only spends the same power on fewer directions, as the mirror in a torch does.

**Is the wave dangerous?** The frequency decides what a wave can do to matter, because it sets the size of the smallest portion in which the wave can give up energy. At 3.5 GHz that portion is about 200,000 times smaller than for violet light<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>. It cannot break a molecule. What strong radio waves do is warm things, as in a microwave oven. The international commission that sets the exposure limits calls heating the only substantiated effect that matters for health, and its limits are set to prevent it<sup class="oil-ref tb-ref"><a href="#r-aicnirp" title="Radiofrequency electromagnetic fields">[ICNIRP]</a></sup>.

{: .da-bridge}
The current in the receiving rod is described above as tiny. How tiny is hard to believe, and it needs its own way of counting.

<h2 id="decibels" data-rail="Weak signals"><span class="num">03</span>How weak is the signal that arrives?</h2>

A lamp looks dimmer from further away because its light has spread over a larger surface. The same happens to a radio wave. At twice the distance the power is spread over four times the area, so each square metre gets a quarter. At ten times the distance it gets a hundredth.

Follow one example. An early digital mobile phone sends with at most 2 watts, about as much as a bicycle lamp, and the standard asks an ordinary base station to understand it still when 0.00000000000004 watts arrive<sup class="oil-ref tb-ref"><a href="#r-agsm" title="GSM 05.05 version 5.0.0: Radio transmission and reception">[ETSI GSM 05.05]</a></sup>. Collected at that rate, the energy needed to lift a small apple by one metre would take about 800,000 years<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>. The ratio between the two powers is 50 million million.

Numbers like this are unhandy, so radio engineers count the zeros instead. That is all a **decibel** (dB) is. **Every 10 dB is one factor of ten.** A step of 3 dB is close to a factor of two. Factors that multiply become numbers that add.

| Decibels | Factor | In words |
|---|---|---|
| +3 dB | 2 | double |
| 0 dB | 1 | the same |
| −3 dB | 0.5 | half |
| −10 dB | 0.1 | a tenth |
| −20 dB | 0.01 | a hundredth |
| −100 dB | 0.0000000001 | one ten-billionth |

A decibel is only ever a comparison. To give an actual power, you name what you compare with. The letter m in **dBm** means "compared with one milliwatt", a thousandth of a watt. So 0 dBm is a milliwatt, 30 dBm is a watt, and the 2-watt phone sends at 33 dBm. The faint signal above is −104 dBm<sup class="oil-ref tb-ref"><a href="#r-agsm" title="GSM 05.05 version 5.0.0: Radio transmission and reception">[ETSI GSM 05.05]</a></sup>.

Why not simply amplify a weak signal until it is strong? Because there is something else in the wire. Atoms and electrons at room temperature jiggle, and the jiggling electrons are themselves a small random current. It is called **thermal noise**, and the only way to be rid of it is to cool everything to absolute zero. It adds up to about −174 dBm for every hertz of width that the receiver listens to. In a channel 200 kHz wide that makes about −121 dBm<sup class="oil-ref tb-ref"><a href="#r-anoise" title="Johnson-Nyquist noise">[Wikipedia: thermal noise]</a></sup>. An amplifier makes the signal and the noise louder together, and adds a little noise of its own. So the question is never how strong a signal is. The question is **how far it stands above the noise.** This distance is called the **signal-to-noise ratio**.

<figure class="lr-fig" id="x-link" data-lr="link" markdown="0"><header><span class="lr-title">Where do the watts go?</span><span class="lr-kind">calculator</span></header><div class="lr-stage" style="min-height:520px"></div><figcaption>A phone sends 2 watts to a mast. Change distance, frequency and wall, and follow the power down the ladder to the noise. Free-space loss after ITU-R P.525; wall losses from the 3GPP material model as given in arXiv 2203.03813; noise at −174 dBm per hertz in a 200 kHz channel plus 5 dB assumed for the receiver; the 9 dB needed for a call are borrowed from GSM 05.05, which demands that margin against a rival signal; simple antennas without gain. Real streets lose tens of decibels more through shadow and reflections.</figcaption></figure>
One entry in this ladder deserves a comment. The loss through empty space grows with the frequency as well as with the distance: 6 dB more for each doubling<sup class="oil-ref tb-ref"><a href="#r-afsl" title="Calculation of free-space attenuation">[ITU-R P.525-5]</a></sup>. Empty space does not swallow high frequencies. The reason sits in the antenna. A half-wave rod for twice the frequency is half as long and catches the wave from a quarter of the area. You can win the loss back with several small antennas side by side, and that is what the newer networks do.

{: .da-bridge}
Empty space only thins the wave out. Between a real sender and a real receiver there are hills, walls, rain and the curved Earth itself.

<h2 id="travel" data-rail="How waves travel"><span class="num">04</span>Why does low go far, and high carry more?</h2>

What a wave does at an obstacle depends on how large the obstacle is **compared with the wavelength**. Sea waves show it: a long swell passes a post in the water as if it were not there, while the post throws a shadow in small ripples. A radio wave 1,500 metres long bends round a hill. A wave of 1 centimetre is stopped by your hand.

<figure class="lr-fig" id="x-travel" data-lr="travel" markdown="0"><header><span class="lr-title">Seven ways from A to B</span><span class="lr-kind">step by step</span></header><div class="lr-stage" style="min-height:500px"></div><figcaption>One step for each way a wave travels. Schematic drawing: heights and distances are squeezed to fit. Heights of the ionosphere from NOAA; horizon distances, echo times and rain losses are own calculations from the formulas named in the text.</figcaption></figure>
**Along the ground.** Below about 3 MHz the wave hugs the surface and follows the curve of the Earth, and the lower the frequency, the less it loses on the way<sup class="oil-ref tb-ref"><a href="#r-aground" title="Ground wave">[Wikipedia: ground wave]</a></sup>. The German time signal sends from Mainflingen near Frankfurt at 77.5 kHz with a 50-kilowatt transmitter, and radio clocks can use it up to about 2,000 kilometres away<sup class="oil-ref tb-ref"><a href="#r-adcf" title="DCF77">[Wikipedia: DCF77]</a></sup>.

**By way of the sky.** From about 80 kilometres upwards the Sun's ultraviolet light and X-rays knock electrons off the thin air. This layer is the **ionosphere**<sup class="oil-ref tb-ref"><a href="#r-aiono" title="Ionosphere">[NOAA SWPC]</a></sup>. Its free electrons turn waves between about 3 and 30 MHz back to the ground, and one such hop can cover up to 3,500 kilometres<sup class="oil-ref tb-ref"><a href="#r-asky" title="Skywave">[Wikipedia: skywave]</a></sup>. Several hops reach round the world, with no satellite and no cable. The catch is that the mirror is made by the Sun. It changes with the hour, the season and the solar storms. Frequencies below about 10 MHz work best at night, higher ones by day<sup class="oil-ref tb-ref"><a href="#r-asky" title="Skywave">[Wikipedia: skywave]</a></sup>.

**In a straight line.** Above about 30 MHz most waves go straight through the ionosphere into space, which is why satellites use them. On the ground they travel much like light, and the Earth's curve becomes the limit. From a mast of 30 metres the horizon is about 20 kilometres away, from a tower of 300 metres about 62<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>. The air bends radio waves slightly downwards, which adds some 15 per cent.

**Through walls.** A wall reflects part of a wave, swallows part and lets the rest through. The figures below come from the model that phone engineers use for whole buildings<sup class="oil-ref tb-ref"><a href="#r-awall" title="Dense Urban Outdoor-Indoor Coverage from 3.5 to 28 GHz (uses the 3GPP model for losses in building materials)">[arXiv 2203.03813]</a></sup>.

| Loss in decibels | 0.8 GHz | 3.5 GHz | 28 GHz |
|---|---|---|---|
| Ordinary multi-pane glass | 2 | 3 | 8 |
| Glass with a metal coating against heat | 23 | 24 | 31 |
| Concrete | 8 | 19 | 117 |

At 0.8 GHz about a seventh of the power gets through the concrete. At 3.5 GHz about one eightieth does. At 28 GHz nothing worth mentioning does. The coated windows of a well-insulated house keep the radio out along with the heat, and take away more than 99 per cent at any phone frequency.

**Through rain.** Drops are a few millimetres across. A wave metres long does not notice them. A wave of one centimetre does: heavy rain of 25 millimetres an hour costs about 0.1 dB per kilometre at 6 GHz, 4.6 at 28 GHz and 10 at 60 GHz<sup class="oil-ref tb-ref"><a href="#r-arain" title="Specific attenuation model for rain for use in prediction methods">[ITU-R P.838-3]</a></sup><sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>. Over a street this hardly matters. On a ten-kilometre link at 28 GHz it takes away 46 dB, if the rain falls along the whole path.

**By many ways at once.** In a town the wave also reaches you by reflection from house fronts, lorries and the street. Each way has a different length. Where two copies arrive in step they add up. Where one arrives half a wave late they cancel. The places of good and bad reception lie about half a wavelength apart, 4 centimetres at 3.5 GHz, and in the bad ones the signal may be a thousand to ten thousand times weaker, 30 to 40 dB<sup class="oil-ref tb-ref"><a href="#r-afade" title="Rayleigh fading">[Wikipedia: Rayleigh fading]</a></sup>. This is **fading**.

So low frequencies go further, bend round hills and enter houses. Why does anybody use the high ones? Because there is more room up there. The whole of long and medium wave, everything below 3 MHz, is 3 MHz wide. A single 5G channel at 3.5 GHz may be 100 MHz wide, more than thirty times all of that together. And width, as [the section on capacity](#capacity) shows, is what carries data. Low frequencies reach far and carry little. High frequencies carry much and reach a few streets.

{: .da-bridge}
A wave that arrives, however, says nothing yet. A steady hum tells the receiver only that somebody is there.

<h2 id="encode" data-rail="Wave and message"><span class="num">05</span>How does a message get onto the wave?</h2>

A perfectly even wave carries no news, for the same reason that a steady tone on the telephone carries none. You already know what comes next. A message needs change. The even wave is called the **carrier**, and changing it in step with a message is called **modulation**.

A wave gives you very few things to change. You can alter its height (the **amplitude**), the number of its swings per second (the **frequency**), or the point in the swing at which it stands (the **phase**). Every radio system ever built uses one of these or a combination.

**On and off.** The simplest change is to switch the sender. Morse code does this with short and long signals. The dot is one unit of time, the dash three, the gap between letters three as well<sup class="oil-ref tb-ref"><a href="#r-amorse" title="Morse code">[Wikipedia: Morse]</a></sup>. The distress call SOS is three dots, three dashes and three dots, sent as one sign without letter gaps<sup class="oil-ref tb-ref"><a href="#r-asos" title="SOS">[Wikipedia: SOS]</a></sup>. That takes 23 units, about 1.4 seconds at 20 words a minute<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>. The time signal DCF77 lowers its strength at the start of each second but the last of a minute, for 0.1 seconds to say 0 and for 0.2 seconds to say 1. After a minute a clock has the time and the date<sup class="oil-ref tb-ref"><a href="#r-adcf" title="DCF77">[Wikipedia: DCF77]</a></sup>.

**Amplitude modulation, AM.** Let the strength of the wave follow the sound. Where the air pressure at the microphone is high, the wave is strong, and where it is low, the wave is weak. The receiver needs only to trace the outline. This was the first radio speech, and it has a flaw: lightning, motors and fading also change the strength, and the receiver takes them for part of the programme.

**Frequency modulation, FM.** Keep the strength constant and let the sound push the frequency up and down. An FM station moves its carrier by up to 75 kHz to either side<sup class="oil-ref tb-ref"><a href="#r-afm" title="FM broadcasting">[Wikipedia: FM broadcasting]</a></sup>. The receiver ignores the strength altogether, so most of the crackle has no way in. Edwin Armstrong showed this in the 1930s<sup class="oil-ref tb-ref"><a href="#r-afm" title="FM broadcasting">[Wikipedia: FM broadcasting]</a></sup>. The price is width. An FM station needs about 270 kHz with all its extra signals<sup class="oil-ref tb-ref"><a href="#r-afm" title="FM broadcasting">[Wikipedia: FM broadcasting]</a></sup>, while an AM station manages with twice the highest tone it carries, a few kilohertz to either side.

**Phase modulation.** Keep strength and frequency and shift the swing itself. Imagine two clocks that run at the same speed, one of them set half an hour ahead. The hands never tell you more than that shift, but a shift is a message if both sides agree on its meaning. This is the least natural of the three for speech and by far the best for numbers, and so it is the one your phone uses.

<figure class="lr-fig" id="x-modulation" data-lr="modulation" markdown="0"><header><span class="lr-title">The same message in three ways</span><span class="lr-kind">workbench</span></header><div class="lr-stage" style="min-height:600px"></div><figcaption>Choose a message and a way to put it on the wave, then turn up the noise. The lowest curve is what a simulated receiver makes of it. The wave has only 40 swings here so that you can see them; a real one has thousands to millions in the same time. Source: own simulation, with random noise added to the wave and the usual receiver for each method.</figcaption></figure>
With little noise all of them work. Turn it up and the difference appears. With the voice, AM hands every disturbance on to the listener, and FM stays cleaner for longer and then collapses quite suddenly. With the bits, something new happens: the received curve becomes ragged, and yet the message is still read **without a single error**, because the receiver only has to decide between two possibilities. A small disturbance is removed completely instead of being passed on. This is the whole reason why the world went digital.

{: .da-bridge}
Numbers survive noise that would spoil a voice. So the voice has to become numbers first.

<h2 id="digital" data-rail="Voice to numbers"><span class="num">06</span>How does a voice become numbers?</h2>

Sound is air pressure that goes up and down. A microphone holds a thin skin that moves with the air and turns the movement into a voltage. So far everything is smooth, with a value at every instant and any number of places after the decimal point. A computer can store neither. Two simplifications help.

**Sampling: look only now and then.** Measure the voltage at regular moments and forget what lies between. It seems that something must be lost. The **sampling theorem** says otherwise: if a sound contains nothing above a certain frequency, measurements at slightly more than twice that frequency fix the curve completely<sup class="oil-ref tb-ref"><a href="#r-anyq" title="Nyquist-Shannon sampling theorem">[Wikipedia: sampling theorem]</a></sup>. The telephone keeps the part of the voice between about 300 and 3,400 Hz<sup class="oil-ref tb-ref"><a href="#r-avoice" title="Voice frequency">[Wikipedia: voice frequency]</a></sup>. Twice 3,400 is 6,800, and with a margin the telephone world settled on **8,000 measurements a second, 8 kHz**. This is the "8 kHz" in every description of a phone call. It has nothing to do with the frequency of the radio wave.

**Quantising: round each value.** Write down each measurement on a scale with a fixed number of steps. The classic telephone standard uses 8 binary digits for each<sup class="oil-ref tb-ref"><a href="#r-apcm" title="Pulse code modulation (PCM) of voice frequencies">[ITU-T G.711]</a></sup>. A binary digit, or **bit**, is a 0 or a 1, and 8 of them can tell 256 steps apart. The steps are fine for quiet sounds and coarse for loud ones, which suits the ear.

Together that is 8,000 × 8 = 64,000 bits a second, 64 kbit/s, for one voice.

**The codec: describe the mouth and leave out the curve.** Speech is a special kind of sound. The vocal cords buzz, or the breath hisses, and the throat, tongue and lips form a pipe that colours the sound. The pipe changes slowly, because flesh is slow. Over a fiftieth of a second it hardly moves. So the phone cuts speech into slices of 20 milliseconds. For each it works out the shape of the pipe, the pitch and a rough sketch of what is left over, and sends only those. The first digital mobile standard, GSM, turned the 160 measurements of a slice into 260 bits. Fifty slices a second make **13 kbit/s**<sup class="oil-ref tb-ref"><a href="#r-acodec" title="GSM full rate speech transcoding">[ETSI TS 146 010]</a></sup>, about a fifth of the 64. The other phone rebuilds a voice from the description. What you hear is, strictly, a very good imitation of your friend, made on the spot in your own phone. A program that codes and decodes like this is called a **codec**.

One minute of speech comes to 480 kilobytes at 64 kbit/s and to about 98 at 13 kbit/s<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>. Newer codecs spend their bits better and keep more of the high tones, which is why some calls now sound as if the other person stood in the room.

<figure class="lr-fig" id="x-voice" data-lr="voice" markdown="0"><header><span class="lr-title">Your voice becomes a wave, and a voice again</span><span class="lr-kind">step by step</span></header><div class="lr-stage" style="min-height:560px"></div><figcaption>Ten steps from mouth to ear. The curve is a synthetic vowel followed through all stages: the samples, the rounded values and the bits belong to it. The rebuilt curve in step 9 is a simplified imitation. Rates are those of the first digital mobile standard, GSM; the drawing shows two phase positions where GSM itself uses a smoother relative of this method. Source: ETSI TS 146 010 and TS 145 003, own drawing.</figcaption></figure>
{: .da-bridge}
We now have a stream of zeros and ones, and a wave. The next step is to load as many of the first as possible onto the second.

<h2 id="symbols" data-rail="Bits to symbols"><span class="num">07</span>How many bits fit into one push?</h2>

The sender holds the wave in one state for a short moment, then changes to the next state. One such moment is called a **symbol**. The question is how many different states the receiver can tell apart.

With two states, the wave as it is and the wave turned upside down, each symbol says one bit. This is **BPSK**, short for binary phase shift keying. With four phases a quarter of a turn apart, each symbol says two bits: 00, 01, 11 or 10. This is **QPSK**.

To go further, change the strength as well as the phase. It helps to draw a map. Each state is a point: its distance from the centre is the strength of the wave, its direction is the phase. Sixteen points in a square grid give four bits for each symbol, 64 give six, 256 eight, and 1,024 give ten. The method is called **QAM**, quadrature amplitude modulation, and the map is called a **constellation**. The current 5G standard includes 1024-QAM<sup class="oil-ref tb-ref"><a href="#r-anr" title="NR: Physical channels and modulation, Release 19">[3GPP TS 38.211]</a></sup>, and Wi-Fi 7 goes to 4,096 points and 12 bits<sup class="oil-ref tb-ref"><a href="#r-awifi" title="IEEE 802.11be Wi-Fi 7: Feature Summary and Performance Evaluation">[Liu et al. 2023]</a></sup>.

Note the poor return. From 16 to 1,024 points the number of states grows 64 times, and the number of bits only goes from 4 to 10. Meanwhile the points move together, because the total power is limited. Noise pushes every received symbol a little off its place. As long as the push is smaller than half the distance to the neighbour, the receiver picks the right point. When it is larger, the receiver reads a wrong one.

<figure class="lr-fig" id="x-constellation" data-lr="constellation" markdown="0"><header><span class="lr-title">A map of the possible states, with noise</span><span class="lr-kind">experiment</span></header><div class="lr-stage" style="min-height:600px"></div><figcaption>Each dot is one received symbol; red ones were read wrongly. Choose the number of states and the signal-to-noise ratio. The error rate is counted from the simulated symbols and compared with the usual formula for square QAM. Source: own simulation.</figcaption></figure>
To keep the errors at one bit in a thousand, QPSK needs a signal about 10 dB above the noise, 16-QAM about 17, 64-QAM about 23, 256-QAM about 29 and 1024-QAM about 34<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>. Each further pair of bits costs about 6 dB, four times the power. So your phone and the mast change the constellation all the time. Close to the mast they use the crowded map, in the cellar the one with four points. That is what happens when a download becomes slow although the connection holds.

{: .da-bridge}
This looks like an endless game in which cleverer maps bring more bits. In 1948 somebody proved that it has an end, and where.

<h2 id="capacity" data-rail="Capacity"><span class="num">08</span>How much can a channel carry at most?</h2>

Two things limit a radio link. One is noise, which limits how many states can be told apart. The other is **bandwidth**: the width of the slice of frequencies the link may use, in hertz.

Why does a faster message need more width? A wave that never changes has exactly one frequency. As soon as you alter it, neighbouring frequencies appear, and the faster you alter it, the further they spread. A channel $$B$$ hertz wide has room for about $$B$$ separate symbols a second. So 200 kHz carries about 200,000 symbols a second, and 20 MHz a hundred times as many.

Claude Shannon put the two limits into one line<sup class="oil-ref tb-ref"><a href="#r-ashan" title="A Mathematical Theory of Communication">[Shannon 1948]</a></sup>:

$$C = B \cdot \log_2\left(1 + \frac{S}{N}\right)$$

$$C$$ is the highest possible rate in bits per second, $$B$$ the bandwidth in hertz, and $$S/N$$ says how many times stronger the signal is than the noise. The logarithm to the base 2 asks how often you have to double to reach a number: 2 for 4, 3 for 8, 10 for 1,024. Below the rate $$C$$ a message can be sent with as few errors as you like. Above it nobody can, with any machine, ever.

A worked example. A channel is 20 MHz wide and the signal is 100 times stronger than the noise, that is 20 dB. One plus 100 is 101, and its logarithm is about 6.66. Times 20 million gives **133 Mbit/s**. Now there are two ways to improve it:

- **Double the power.** The logarithm rises from 6.66 to 7.65. The rate becomes 153 Mbit/s, 15 per cent more.
- **Double the width with the same total power.** The noise doubles too, so the signal is now only 50 times stronger. The rate still becomes 227 Mbit/s, 70 per cent more.

Width counts fully, power only through its logarithm. This one line explains why width is so precious that countries can [auction it for large sums](#spectrum-money), why each new generation of phones moves up to higher and emptier bands, and why shouting louder helps so little.

<figure class="lr-fig" id="x-shannon" data-lr="shannon" markdown="0"><header><span class="lr-title">Shannon's limit</span><span class="lr-kind">calculator</span></header><div class="lr-stage" style="min-height:540px"></div><figcaption>Set width and signal-to-noise ratio. The curve is the limit for the chosen width; the grey steps show what the common constellations could deliver at most, one symbol per second and hertz, once the signal is good enough for them. The two buttons double one thing at a time. Source: own calculation with the formula of Shannon 1948.</figcaption></figure>
The formula also works far below the noise. At −10 dB the signal is ten times weaker than the noise, and there are still 0.14 bits a second for every hertz<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>. A navigation satellite's signal reaches the ground weaker than the noise in its own channel<sup class="oil-ref tb-ref"><a href="#r-adbm" title="dBm, table of typical powers">[Wikipedia: dBm]</a></sup>. It can be used because it is very wide and says very little.

{: .da-bridge}
Shannon proved that messages can be made nearly free of errors on a noisy channel. He did not say how. That took another half century.

<h2 id="errors" data-rail="Errors and secrets"><span class="num">09</span>How are errors repaired, and how is it kept secret?</h2>

**Repairing.** On a bad line people spell names: "S as in sugar". They say more than necessary, so that the listener can repair what was lost. Radio does the same with calculated extra bits.

The simplest way is to send every bit three times and let the majority decide. If one bit in a hundred is wrong, two of three copies fail together only about 3 times in 10,000<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>. The errors become some thirty times rarer, at the price of three times the traffic. Real **error-correcting codes** do far better, because they do not repeat single bits. Each extra bit is the sum of a certain group of message bits, and each message bit sits in several groups. The receiver then solves something like a sudoku: many small rules that must all be true, from which the damaged fields follow.

Three examples show the idea at work.

- GSM turns the 260 bits of a speech slice into 456 before sending<sup class="oil-ref tb-ref"><a href="#r-acoding" title="GSM/EDGE channel coding">[ETSI TS 145 003]</a></sup>. It protects 182 bits that matter most and leaves 78 bare, because an error in those is only a small scratch in the sound.
- 5G uses two families of codes, called LDPC for the data and polar codes for the control messages<sup class="oil-ref tb-ref"><a href="#r-apolar" title="Polar code (coding theory)">[Wikipedia: polar code]</a></sup>. They come close to Shannon's limit.
- Because fading destroys many neighbouring bits at once, the bits are shuffled before sending and sorted again afterwards. The gap then turns into many single errors, which the code can repair. This is **interleaving**.

What cannot be repaired is at least noticed, through a check number at the end, and the receiver asks for the piece again. For speech there is no time to ask, so a short piece is bridged or left out.

**Keeping it secret.** A radio wave reaches everybody around, so anybody with a receiver can record it. Secrecy has to come from the message itself. Both sides share a secret number, the **key**. From the key and a counter each side computes the same long row of bits that looks random. The sender adds this row to the message: where the row has a 1, the bit is turned over. The receiver turns the same bits over again and has the message back. Anybody without the key sees noise.

Everything depends on the key. The most common method, **AES**, uses keys of 128, 192 or 256 bits<sup class="oil-ref tb-ref"><a href="#r-aaes" title="Advanced Encryption Standard (AES)">[NIST FIPS 197]</a></sup>. With 128 bits there are $$2^{128}$$ possible keys, a number with 39 digits. A machine that tried a million million million keys a second would need about ten million million years for all of them<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>. How a phone and its network come to share a key is explained with [the phone network](#phone).

{: .da-bridge}
One link from one sender to one receiver is now complete. In a city, however, a hundred thousand of them want to talk at the same moment in the same air.

<h2 id="share-air" data-rail="Sharing the air"><span class="num">10</span>How do many people share the same air?</h2>

If two senders use the same frequency at the same place and time, the receiver gets the sum of both and usually understands neither. A party has the same problem, and people at a party solve it in the same ways.

- **By frequency (FDMA).** Everybody gets a slice of their own, as radio stations do. Your receiver has a filter that lets one slice through.
- **By time (TDMA).** Everybody uses the whole slice, one after the other, in turns so short that nobody notices. The turns are thousandths of a second long, and the voice is stored and sent in bursts.
- **By code (CDMA).** Everybody talks at once, each in a different language. You follow the one you know, and the rest is murmur<sup class="oil-ref tb-ref"><a href="#r-acdma" title="Code-division multiple access">[Wikipedia: CDMA]</a></sup>. Technically each sender multiplies its bits with a fast pattern of its own, and the receiver multiplies with the same pattern again. The wanted signal adds up and the others average out. The third phone generation and satellite navigation work this way.
- **By place.** Those in the next room may use the same words again. A signal grows weak with distance, so a frequency can be reused a few kilometres on. This is the idea behind the cells of a phone network, and the largest gain of all.

<figure class="lr-fig" id="x-share" data-lr="share" markdown="0"><header><span class="lr-title">Four callers, one piece of air</span><span class="lr-kind">switch</span></header><div class="lr-stage" style="min-height:580px"></div><figcaption>Each square is a small piece of time and frequency; colours are callers. Choose a method and see who uses what, and what one receiver has to do to pick out its own signal. In the last view the beam pattern is calculated for a row of antennas half a wavelength apart. Schematic; real systems combine several methods. Source: own drawing and calculation.</figcaption></figure>
**Many narrow lanes: OFDM.** Nearly all fast systems of today, from Wi-Fi to 5G, share the air in one particular way. It answers the problem of echoes. Suppose a reflection takes a detour of 300 metres. It arrives a millionth of a second late. If you send 20 million symbols a second one after the other, the echo lands twenty symbols later in the middle of other text, and everything blurs.

The remedy is to send slowly on many lanes at once. Divide the channel into hundreds or thousands of narrow **subcarriers** and let each carry a slow stream. In 4G, and in the basic setting of 5G, the lanes are 15 kHz apart<sup class="oil-ref tb-ref"><a href="#r-ascs" title="5G NR">[Wikipedia: 5G NR]</a></sup><sup class="oil-ref tb-ref"><a href="#r-anr" title="NR: Physical channels and modulation, Release 19">[3GPP TS 38.211]</a></sup>. Each symbol then lasts about 67 millionths of a second, and the late echo touches only its first part. The sender leaves a short guard time for this, about 4.7 millionths<sup class="oil-ref tb-ref"><a href="#r-ascs" title="5G NR">[Wikipedia: 5G NR]</a></sup>, enough for a detour of 1.4 kilometres<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>. The lanes overlap, yet they do not disturb each other: they are spaced so that at the peak of one, all others are exactly at zero. That is the "orthogonal" in **orthogonal frequency-division multiplexing**.

It has two more advantages. If fading wipes out a few lanes, only these are lost, and the error correction fills the gap. And the lanes can be given out by the thousandth of a second: this handful to you, that handful to me, then anew. Sharing the lanes like this among people is called **OFDMA**.

**Many antennas: MIMO and beams.** The last trick uses space more finely. Take a row of small antennas and give all of them the same signal, each with a slightly different delay. In one direction the waves arrive in step and add up. In the others they largely cancel. A **beam** forms, and changing the delays turns it, without any moving part. With 64 antennas in step, the signal in the beam is 64 times stronger, 18 dB, than one antenna would make with the same total power<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>. A mast can send several beams at once and serve several people with the same time and the same frequency<sup class="oil-ref tb-ref"><a href="#r-abeam" title="Advanced antenna systems for 5G networks (white paper)">[Ericsson]</a></sup>.

Even one phone can receive several streams at once. If mast and phone have four antennas each, every receiving antenna hears a different mixture of the four signals, because the echoes in a town differ from place to place. If the mixtures differ enough, the four unknowns can be worked out, like four equations at school. Sending with several antennas and receiving with several is called **MIMO**, for multiple input, multiple output<sup class="oil-ref tb-ref"><a href="#r-amimo" title="MIMO">[Wikipedia: MIMO]</a></sup>.

**What to remember from this part.** A radio wave is a pattern of fields that leaves shaking electrons at the speed of light. Its length sets the antenna and the reach: long waves go far, short ones have room for data. The signal that arrives is unimaginably weak and has to stand above the noise. A message is a change of the wave, today almost always small shifts of strength and phase that stand for bits. Bandwidth and noise set a hard limit, and codes come close to it. And the air is shared by dividing up frequency, time, code and place.

{: .da-bridge}
These are all the parts a wireless system is made of. Everything that follows puts them together in different ways.

<p class="da-part">Part II<strong>The whole spectrum, band by band</strong></p>

<h2 id="spectrum" data-rail="The whole spectrum"><span class="num">11</span>What is on the air, from 3 hertz to light?</h2>

The air around you is full. A time signal from Mainflingen passes through your kitchen, together with some dozens of radio stations, the phones of the whole street, the position of an aircraft over your head and a whisper from satellites 20,000 km away. They do not collide because each has its own frequency. The list of who may use which one is a public document. In Germany it is called the *Frequenzplan*. Its edition of August 2026 divides everything from 0 kHz to 3,000 GHz into about 2,000 entries<sup class="oil-ref tb-ref"><a href="#r-bfp" title="Frequenzplan gemäß § 90 TKG, August 2026">[Frequenzplan 2026]</a></sup>. The number is my own count of the entries in the file.

The chart below holds 84 of those uses, and in the last row the things that follow after radio: warmth, light, X-rays. Each row is one stretch of the spectrum, and the crowded stretches have a row of their own. Choose your phone, a car, a home or an airliner to see which slices it lives on. **The scale is logarithmic**: every step to the right multiplies the frequency by the same number. On an ordinary ruler with 1 cm for all of long, medium and short wave together, 5G at 3.6 GHz would sit more than a metre away and car radar at about 26 metres.

<figure class="lr-fig lr-full" id="x-spectrum" data-lr="wall" markdown="0"><header><span class="lr-title">Everything on the air</span><span class="lr-kind">explorer</span></header><div class="lr-stage" style="min-height:1500px"></div><figcaption>Eight rows from 3 hertz to X-rays, each on a logarithmic axis. Blocks are as wide as the slice they stand for; the narrowest are drawn a little wider so that you can hit them. Thin lines join the pieces of one use. Tap a block for reach, width, sender and source. The wave at the top shows only that waves get shorter; it is not to scale. Frequencies are those of the German plan of August 2026 where it covers the use; reach, widths and rates are typical values, good to a factor of two or so.</figcaption></figure>
Five colours stand for five kinds of use. Violet is talk and data between people or machines with a licence. Red is broadcasting, from one to many. Green is what everybody may use without asking. Dark blue is navigation, radar and time. Grey is where nobody sends a message: astronomers listen, ovens heat, the sun shines.

Two things stand out. The crowd is thickest between about 400 MHz and 6 GHz. And there is hardly a gap: a new service can only come when an old one moves.

{: .da-bridge}
So let us walk along the axis once, from left to right.

<h2 id="spectrum-families" data-rail="Ten families"><span class="num">12</span>Ten families of waves, one by one</h2>

Engineers cut the spectrum into bands that each span a factor of ten, from 3 to 30, from 30 to 300 and so on. The names are old and a little comic: low, medium, high, very high, ultra high, super high, extremely high frequency. The cuts are useful, because the behaviour of a wave changes a lot over a factor of ten. I split the busiest one, UHF, in two.

<figure class="lr-fig" id="x-walk" data-lr="spectrum:walk" markdown="0"><header><span class="lr-title">One band at a time</span><span class="lr-kind">step by step</span></header><div class="lr-stage" style="min-height:620px"></div><figcaption>Ten steps from the longest wave to light. Above: how the wave reaches the receiver, drawn without scale. Below: who sends there, on a logarithmic axis. In the last rows: the length of the simplest antenna and the width of the whole band.</figcaption></figure>
### 3 Hz to 30 kHz: under the sea {#band-vlf}

**How it travels.** At 82 Hz one wave is 3,656 km long<sup class="oil-ref tb-ref"><a href="#r-bsub" title="Communication with submarines">[Wikipedia: submarines]</a></sup>. Such a wave does not notice mountains. It runs in the space between the ground and the ionosphere, the electrically charged layer of the upper air, as if in a pipe, and goes round the whole Earth. Lightning makes this space ring by itself, at 7.83 Hz and at multiples near 14, 20 and 26 Hz<sup class="oil-ref tb-ref"><a href="#r-bsch" title="Schumann resonances">[Wikipedia: Schumann]</a></sup>.

**What runs there.** Salt water conducts electricity and swallows radio, the faster the higher the frequency. I calculate that the wave falls to a third every 2.5 cm at 100 MHz, every 1.6 m at 23 kHz and every 28 m at 82 Hz. This is why navies use the bottom of the spectrum. The German Navy sends to its submarines from Rhauderfehn in East Frisia on 23.4 kHz, from eight masts of 353 m, with up to 800 kW. The signal can be read down to about 30 m<sup class="oil-ref tb-ref"><a href="#r-bdho" title="VLF transmitter DHO38">[Wikipedia: DHO38]</a></sup>. The United States used 76 Hz and Russia used 82 Hz for boats that stay deeper<sup class="oil-ref tb-ref"><a href="#r-bsub" title="Communication with submarines">[Wikipedia: submarines]</a></sup>.

**How it is encoded.** By tiny steps in frequency, slowly: four channels with 50 symbols per second at Rhauderfehn<sup class="oil-ref tb-ref"><a href="#r-bdho" title="VLF transmitter DHO38">[Wikipedia: DHO38]</a></sup>, a few characters per *minute* at 76 Hz<sup class="oil-ref tb-ref"><a href="#r-bsub" title="Communication with submarines">[Wikipedia: submarines]</a></sup>. At that speed one sends a code that means "come up and listen". The whole family is 30 kHz wide. All of it together would not hold a single FM station.

### 30 to 300 kHz: long wave {#band-lf}

**How it travels.** The wave holds on to the ground and follows its curve for more than a thousand kilometres, day and night.

**What runs there.** The best known user in Germany is **DCF77** on 77.5 kHz. A 50 kW transmitter in Mainflingen, near Frankfurt, sends the time of the atomic clocks of the national metrology institute PTB; about 30 to 35 kW really leave the antenna<sup class="oil-ref tb-ref"><a href="#r-bdcf" title="DCF77 transmitting facilities">[PTB, transmitter]</a></sup>. Every radio-controlled alarm clock listens to it.

**How it is encoded.** Almost nothing could be simpler. Once per second the power of the wave drops to about 15 % of its strength. A drop of 0.1 seconds means 0, one of 0.2 seconds means 1<sup class="oil-ref tb-ref"><a href="#r-bdca" title="DCF77 amplitude modulation">[PTB, amplitude]</a></sup>. After a minute the clock has collected 59 signs and knows the time and the date. That is one bit per second.

Long wave was also the first way to reach a whole nation with one mast. That time is ending. The BBC switched off Radio 4 on 198 kHz on 27 June 2026. As of September 2026 only Romania, Poland, Algeria and Mongolia still broadcast there<sup class="oil-ref tb-ref"><a href="#r-blw" title="Longwave">[Wikipedia: long wave]</a></sup>. The chips in pets, cattle and car keys sit nearby, around 125 and 134 kHz. They use no real wave at all: the reader makes a magnetic field, a small coil in the chip takes its power from it and answers.

### 300 kHz to 3 MHz: medium wave {#band-mf}

**How it travels.** By day along the ground, for one to three hundred kilometres. After sunset a second way opens. The lowest layer of the ionosphere, which swallows these waves in sunlight, disappears within minutes. The layer above it throws them back to Earth. Then you hear stations from the other end of Europe.

**What runs there.** Broadcasting between 526.5 and 1,606.5 kHz<sup class="oil-ref tb-ref"><a href="#r-bfp" title="Frequenzplan gemäß § 90 TKG, August 2026">[Frequenzplan 2026]</a></sup>, encoded as AM: the strength of the wave follows the sound. Germany and many neighbours switched off most of their transmitters in the 2010s, because of the cost of power and few listeners<sup class="oil-ref tb-ref"><a href="#r-bmw" title="Medium wave">[Wikipedia: medium wave]</a></sup>. Radio beacons for aircraft and ships, warnings for sailors and the 457 kHz of avalanche transceivers<sup class="oil-ref tb-ref"><a href="#r-bfp" title="Frequenzplan gemäß § 90 TKG, August 2026">[Frequenzplan 2026]</a></sup> remain. The transceiver uses a frequency this low because snow and bodies are nearly transparent for it.

### 3 to 30 MHz: short wave {#band-hf}

**How it travels.** This is the band of the mirror. The ionosphere sends the wave back to the ground, the ground sends it up again. One hop covers up to about 3,500 km<sup class="oil-ref tb-ref"><a href="#r-asky" title="Skywave">[Wikipedia: skywave]</a></sup>. Frequencies above 10 MHz work better by day, lower ones at night<sup class="oil-ref tb-ref"><a href="#r-asky" title="Skywave">[Wikipedia: skywave]</a></sup>, and the sun decides how good the mirror is.

**What runs there.** International broadcasters, airliners over the ocean, armed forces, ships and radio amateurs. All together they share 27 MHz, about the width of one and a half Wi-Fi channels. So channels are narrow: 10 kHz for a station, 3 kHz for a voice.

**How it is encoded.** By AM for broadcasting, and by *single sideband* for speech, a form of AM that leaves out everything superfluous. Amateurs also use FT8: 77 bits in 15 seconds, readable when the signal is a hundred times weaker than the noise<sup class="oil-ref tb-ref"><a href="#r-bft8" title="FT8">[Wikipedia: FT8]</a></sup>.

At 13.56 MHz sits something quite different: **NFC**, the contactless bank card. The wave would be 22 m long, but the card is 4 cm away and lives in the magnetic field of the reader. It carries 106 to 848 kbit/s<sup class="oil-ref tb-ref"><a href="#r-bnfc" title="Near-field communication">[Wikipedia: NFC]</a></sup>. And at 26.56 to 27.41 MHz there is CB radio, free for everybody<sup class="oil-ref tb-ref"><a href="#r-bfp" title="Frequenzplan gemäß § 90 TKG, August 2026">[Frequenzplan 2026]</a></sup>.

### 30 to 300 MHz: as far as you can see {#band-vhf}

**How it travels.** From here on the ionosphere is nearly transparent. The wave flies off into space, so reception ends a little beyond the horizon. That is why transmitters stand on the Brocken and the Feldberg: from a mast 300 m above the plain to a roof at 10 m I calculate about 84 km.

**What runs there.** **FM radio** from 87.5 to 108 MHz, **aircraft voice** from 117.975 to 137 MHz, ships from 156 MHz, **DAB+** from 174 to 230 MHz<sup class="oil-ref tb-ref"><a href="#r-bfp" title="Frequenzplan gemäß § 90 TKG, August 2026">[Frequenzplan 2026]</a></sup>.

**How it is encoded.** FM moves the frequency up and down with the sound, by up to 75 kHz<sup class="oil-ref tb-ref"><a href="#r-afm" title="FM broadcasting">[Wikipedia: FM broadcasting]</a></sup>, which hides the crackle. Pilots still speak in AM, for a good reason. If two people press the button at the same moment, AM lets the tower hear that there are two; FM would drop the weaker one silently. Ships tell each other name, course and speed by AIS, data bursts on 161.975 and 162.025 MHz<sup class="oil-ref tb-ref"><a href="#r-bais" title="Automatic identification system">[Wikipedia: AIS]</a></sup>. DAB+ cuts a signal 1.5 MHz wide into 1,536 slow small carriers<sup class="oil-ref tb-ref"><a href="#r-bdab" title="Digital Audio Broadcasting">[Wikipedia: DAB]</a></sup> and packs about 15 stations into it. The first national network reached 192 masts in December 2026, all on the same channel 5C<sup class="oil-ref tb-ref"><a href="#r-bmux" title="DAB+: 25 Millionen Hörer und 192 Standorte im Bundesmux">[teltarif 2026]</a></sup>.

### 300 MHz to 1 GHz: the best land in town {#band-uhf}

**How it travels.** The wave is 30 cm to 1 m long. A good antenna fits into a phone, and the wave still passes walls and bends round hills. One mast covers many kilometres. Whoever wants to serve the countryside at low cost wants to be here.

**What runs there.** Police, fire and rescue services talk on **TETRA** between 380 and 395 MHz. Four calls take turns in one channel of 25 kHz<sup class="oil-ref tb-ref"><a href="#r-btet" title="Terrestrial Trunked Radio">[Wikipedia: TETRA]</a></sup>. The German network has more than 5,000 base stations and covers 99.2 % of the area<sup class="oil-ref tb-ref"><a href="#r-bhib" title="Antwort auf Große Anfrage (digital radio of the security services)">[Bundestag 2026]</a></sup>. At 433 MHz sit garage doors and weather stations. **Television** (DVB-T2) has 470 to 694 MHz<sup class="oil-ref tb-ref"><a href="#r-bfp" title="Frequenzplan gemäß § 90 TKG, August 2026">[Frequenzplan 2026]</a></sup> and brings about 40 programmes to the cities<sup class="oil-ref tb-ref"><a href="#r-bdvb" title="Programmangebot">[dvb-t2hd.de]</a></sup>. Then come the phones at **700, 800 and 900 MHz**, with a small free strip between them, 863 to 870 MHz, for sensors and smart homes.

There you find **LoRa**. It sends slow sweeps in pitch, 0.3 to 27 kbit/s<sup class="oil-ref tb-ref"><a href="#r-blora" title="LoRa">[Wikipedia: LoRa]</a></sup>, with 25 milliwatts, and is heard kilometres away. The price is patience: in the usual part of the band a device may send only 1 % of the time<sup class="oil-ref tb-ref"><a href="#r-bttn" title="Regional limitations of RF use in LoRaWAN">[The Things Network]</a></sup>, 36 seconds in an hour.

### 1 to 3 GHz: the city and the sky {#band-uhf2}

**How it travels.** Walls cost more, clouds and rain cost almost nothing. So this is the best window for weak signals from space.

**What runs there.** **Satellite navigation**: GPS on 1575.42, 1227.60 and 1176.45 MHz, Galileo on 1575.42, 1176.45, 1207.14 and 1278.75 MHz<sup class="oil-ref tb-ref"><a href="#r-bgal" title="Galileo (satellite navigation)">[Wikipedia: Galileo]</a></sup><sup class="oil-ref tb-ref"><a href="#r-bgps" title="NAVSTAR GPS space segment and navigation user interfaces">[IS-GPS-200N]</a></sup>. A GPS signal is specified to arrive with at least -158.5 dBW<sup class="oil-ref tb-ref"><a href="#r-bgps" title="NAVSTAR GPS space segment and navigation user interfaces">[IS-GPS-200N]</a></sup>, which is 0.00000000000000014 watts. It lies far below the noise, and the receiver finds it only because it knows the code of each satellite by heart. **Aircraft** answer the radar on 1090 MHz<sup class="oil-ref tb-ref"><a href="#r-bssr" title="Secondary surveillance radar">[Wikipedia: secondary radar]</a></sup>. Iridium phones talk to 66 satellites 781 km up<sup class="oil-ref tb-ref"><a href="#r-biri" title="Iridium satellite constellation">[Wikipedia: Iridium]</a></sup>. Mobile networks hold bands at 1500, 1800, 2100 and 2600 MHz.

Between them lie two curious places. At **1420.4 MHz** cold hydrogen in the galaxy sends by itself, with a wavelength of 21.1 cm<sup class="oil-ref tb-ref"><a href="#r-bhl" title="Hydrogen line">[Wikipedia: hydrogen line]</a></sup>. The strip from 1400 to 1427 MHz is kept for listening. And around **2.45 GHz** is the band of the microwave oven, in which Wi-Fi and Bluetooth live as well. Bluetooth copes by jumping 1,600 times per second between 79 channels<sup class="oil-ref tb-ref"><a href="#r-bbt" title="Bluetooth">[Wikipedia: Bluetooth]</a></sup>.

A common story says that 2.45 GHz is a resonance of water. It is not. Water takes up energy over a very wide range, as its molecules try to follow the field. At a much higher frequency the oven would burn the crust and leave the inside cold.

### 3 to 30 GHz: beams {#band-shf}

**How it travels.** In straight lines, like the light of a lamp. A dish of 60 cm makes a narrow beam. Walls are a serious obstacle, and from about 10 GHz upwards heavy rain weakens the signal.

**What runs there.** **5G at 3.4 to 3.7 GHz**, the band with the most room of all in the German networks. **Local 5G networks** at 3.7 to 3.8 GHz, which a factory can request for its own ground: 484 had been granted by November 2025<sup class="oil-ref tb-ref"><a href="#r-bloc" title="Regionale und lokale Netze, lists of holders at 3.7 and 26 GHz, November 2025">[Local 5G networks]</a></sup>. **Wi-Fi** at 5 and 6 GHz. The **radio altimeter** at 4.2 to 4.4 GHz, which tells the pilot the last 760 metres above the ground<sup class="oil-ref tb-ref"><a href="#r-bra" title="Radar altimeter">[Wikipedia: altimeter]</a></sup>. The **weather radar**: 17 sites of the German Weather Service at 5.6 GHz<sup class="oil-ref tb-ref"><a href="#r-bdwd" title="Wetterradar und Windenergieanlagen in Deutschland">[Transport ministry]</a></sup>. **Satellite television** from 10.7 to 12.75 GHz<sup class="oil-ref tb-ref"><a href="#r-bku" title="Ku band">[Wikipedia: Ku band]</a></sup> and **Starlink**, with 11,146 active satellites on 23 December 2026<sup class="oil-ref tb-ref"><a href="#r-Lmcd" title="Satellite and debris population">[McDowell, 23 Dec 2026]</a></sup>, of which 9,800 were at their working height a few days later<sup class="oil-ref tb-ref"><a href="#r-Lcon" title="Enormous (mega) satellite constellations">[McDowell, 28 Dec 2026]</a></sup>.

**How it is encoded.** Here comes the big width. A 5G block of 90 MHz is three times as wide as all of long, medium and short wave together. Data are spread over thousands of small carriers (OFDM). Radar sends a pulse or a sweep and listens for the echo.

At 26 GHz (24.25 to 27.5) the plan has 3,250 MHz ready for 5G<sup class="oil-ref tb-ref"><a href="#r-bfp" title="Frequenzplan gemäß § 90 TKG, August 2026">[Frequenzplan 2026]</a></sup>. Hardly anybody has come: 27 local grants by November 2025<sup class="oil-ref tb-ref"><a href="#r-bloc" title="Regionale und lokale Netze, lists of holders at 3.7 and 26 GHz, November 2025">[Local 5G networks]</a></sup>. A leaf or a hand can break the link.

### 30 to 300 GHz: millimetres {#band-ehf}

**How it travels.** Only in sight, and the air itself takes part. Oxygen swallows waves near 60 GHz, water vapour those near 24 and 184 GHz<sup class="oil-ref tb-ref"><a href="#r-b60" title="Extremely high frequency">[Wikipedia: EHF]</a></sup>. That sounds bad and is useful: at 60 GHz your neighbour cannot disturb you, so the band is free for everybody, 57 to 71 GHz<sup class="oil-ref tb-ref"><a href="#r-bfp" title="Frequenzplan gemäß § 90 TKG, August 2026">[Frequenzplan 2026]</a></sup>. Links there reach 20 to 40 Gbit/s over some hundred metres<sup class="oil-ref tb-ref"><a href="#r-bay" title="IEEE 802.11ay">[Wikipedia: 802.11ay]</a></sup>.

**What runs there.** Dishes between mobile masts at 71 to 86 GHz. **Car radar** at 76 to 81 GHz: it sweeps its pitch, compares the echo with what it is sending at that moment and reads distance and speed from the difference. A sweep 4 GHz wide separates things that are 3.75 cm apart<sup class="oil-ref tb-ref"><a href="#r-bti" title="Automotive radar at 76 to 81 GHz (white paper SPYY003)">[Texas Instruments]</a></sup>. **Body scanners** at airports work at 70 to 80 GHz and resolve about 2 mm<sup class="oil-ref tb-ref"><a href="#r-bqps" title="Safe, high resolution radio frequency security screening">[Rohde &amp; Schwarz]</a></sup>. The wave passes cloth and bounces off skin.

### Above 300 GHz: warmth, light, X-rays {#band-light}

The German plan ends at 3,000 GHz<sup class="oil-ref tb-ref"><a href="#r-bfp" title="Frequenzplan gemäß § 90 TKG, August 2026">[Frequenzplan 2026]</a></sup>. Above it nothing changes in kind. Your body glows at about 30 THz. The light in a glass fibre swings at about 200 THz, red light at 430 THz, blue at 670. The same rules hold, and so does the trade: far more room, far less ability to go round corners. The fibre solves this by leading the light in glass.

One border does matter. From the ultraviolet on, a single packet of the wave carries enough energy to break a molecule. Radio, at whatever strength, cannot do that; it can only warm.

{: .da-bridge}
Ten families, ten characters. Now it can be answered why each service lives where it lives.

<h2 id="spectrum-why" data-rail="Why there?"><span class="num">13</span>Why do the bands lie where they lie?</h2>

Four things change when the frequency goes up. Two get worse, two get better.

<figure class="lr-fig" id="x-why" data-lr="spectrum:why" markdown="0"><header><span class="lr-title">What you lose and what you gain on the way up</span><span class="lr-kind">slider</span></header><div class="lr-stage" style="min-height:420px"></div><figcaption>Move the frequency from 10 kHz to 200 GHz. All bars are logarithmic: a little more length means many times more. Own calculations: quarter of the wavelength; depth in sea water with a conductivity of 4 siemens per metre; 1 % of the frequency as a practical width; gain of a dish 1 m across with an efficiency of 60 %.</figcaption></figure>
- **The antenna shrinks.** A simple mast antenna is a quarter of a wave long. That is about 970 m for DCF77 (the real one is much shorter and pays with lost power), 75 cm for FM radio and 3 cm for Wi-Fi.
- **The reach shrinks.** First the way along the ground goes, then the mirror in the sky, then the way through walls, at last the way through rain.
- **The room grows.** A transmitter can in practice use a width of about one hundredth of its frequency without great effort. One hundredth of 100 kHz is 1 kHz: a time signal. One hundredth of 3.6 GHz is 36 MHz: a film for everybody in the tram.
- **The focus grows.** The shorter the wave, the sharper the beam from a given size. Radar and satellite dishes need that.

With these four you can almost guess the plan. A signal for every clock in the country needs reach and carries hardly any data, so it goes to the bottom. A phone must work in a cellar and fit in a pocket, so it wants 700 to 900 MHz. The same phone in a full stadium needs room, so it also gets 3.6 GHz. A car radar needs fine resolution and only 250 m of reach, so 77 GHz is ideal. Navigation from space needs clear air and a small antenna, so it lies near 1.5 GHz.

History explains the rest. FM sits at 100 MHz because that was the frontier when it was introduced in Europe around 1950. Television had 470 to 862 MHz because the technology for it was ready in the 1960s, and it has been handing over land from the top ever since: 790 to 862 MHz to 4G, then 694 to 790 MHz to 5G.

{: .da-bridge}
Physics says what is possible. Who gets it is decided by people.

<h2 id="spectrum-who" data-rail="Who decides?"><span class="num">14</span>Who divides the air?</h2>

A wave does not stop at a border. So the first decision is made for the whole world, by the **International Telecommunication Union (ITU)** in Geneva, an agency of the United Nations with 194 member states<sup class="oil-ref tb-ref"><a href="#r-bitu" title="About ITU">[ITU]</a></sup>. Its *Radio Regulations* are a treaty. They split the world into three regions and say for each piece of spectrum which kind of service may use it. Every three to four years the members meet to change them. The next conference is planned for Shanghai, from 18 October to 12 November 2027<sup class="oil-ref tb-ref"><a href="#r-bwrc" title="WRC-27 to take place in Shanghai">[ITU, WRC-27]</a></sup>. Among the topics are more room for mobile networks and phones that talk directly to satellites.

The second level is **Europe**. The CEPT, the association of the European postal and telecom authorities, works out common band plans, and the European Union makes many of them binding. That is why a phone from Lisbon works in Warsaw, and a garage door opener may be sold everywhere at 433 MHz.

The third level is the state. In Germany the **Bundesnetzagentur** in Bonn writes the *Frequenzplan* under section 90 of the Telecommunications Act<sup class="oil-ref tb-ref"><a href="#r-bfp" title="Frequenzplan gemäß § 90 TKG, August 2026">[Frequenzplan 2026]</a></sup>. It grants the licences and sends out measuring vans when something disturbs. For each piece the plan names the service, the use, often a limit for the power, and whether it is civil or military. The most frequent use in the plan is a plain one: military radio, with more than 250 entries of its own by my count.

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

<h2 id="spectrum-money" data-rail="Blocks and billions"><span class="num">15</span>Who owns the mobile bands, and what did they pay?</h2>

The four German networks hold **940 MHz** together. Telekom has 320, Vodafone 300, O2 Telefónica 230 and 1&1 has 90 MHz, 20 of them on loan from O2. These are my sums from the official overview of 29 January 2026<sup class="oil-ref tb-ref"><a href="#r-bueb" title="Drahtloser Netzzugang in den Bereichen von 700 MHz bis 3,8 GHz (overview, 29 January 2026)">[Bundesnetzagentur, blocks]</a></sup>. It is about 0.3 % of all radio spectrum up to 300 GHz.

<figure class="lr-fig" id="x-mobile" data-lr="spectrum:mobile" markdown="0"><header><span class="lr-title">Who holds which block</span><span class="lr-kind">map of the bands</span></header><div class="lr-stage" style="min-height:560px"></div><figcaption>Each box is a block, its number the width in MHz. In bands with two halves the left one carries the way from the phone to the mast, the right one the way back. Point at a block for the exact frequencies and the year in which the right ends. At 2600 MHz the block of 1&1 is lent by O2. Source: Bundesnetzagentur, 29 January 2026.</figcaption></figure>
Below 3 GHz most blocks come in **pairs**: one frequency for phone to mast, another for mast to phone, so that both can speak at once. At 3.6 GHz both directions share one block and take turns, thousands of times per minute. You can also see why 1&1 has a hard time: it has nothing below 1 GHz, where reach is cheap. In the countryside its customers use the network of Vodafone, by contract<sup class="oil-ref tb-ref"><a href="#r-bext" title="Bundesnetzagentur extends mobile spectrum subject to conditions">[Bundesnetzagentur 2025]</a></sup>.

In Germany these rights have been auctioned since the UMTS sale of **2000**. Seven bidders fought over twelve paired blocks of 5 MHz in a former barracks in Mainz<sup class="oil-ref tb-ref"><a href="#r-b00h" title="The billion-dollar game: 25 years of the UMTS auction">[heise 2025]</a></sup>. The state took **50.8 billion euro**<sup class="oil-ref tb-ref"><a href="#r-b00" title="Monthly Bulletin September 2000: receipts from the UMTS auctions">[ECB 2000]</a></sup>, around 600 euro per inhabitant. Two of the six winners never built a lasting network. Later sales were far calmer:

- **2010:** 4.38 billion euro after 224 rounds, of which 3.58 billion for the 60 MHz at 800 MHz alone<sup class="oil-ref tb-ref"><a href="#r-b10" title="Frequenzvergabeverfahren 2010, with the results of all 224 rounds">[Auction 2010]</a></sup>.
- **2015:** 5.08 billion euro for 270 MHz at 700, 900, 1500 and 1800 MHz<sup class="oil-ref tb-ref"><a href="#r-b15" title="Mobiles Breitband, Projekt 2016: result of round 181">[Auction 2015]</a></sup>.
- **2019:** 6.55 billion euro for 420 MHz at 2 and 3.6 GHz, after 497 rounds<sup class="oil-ref tb-ref"><a href="#r-b19" title="Frequenzauktion 2019: result of round 497">[Auction 2019]</a></sup>.

<figure class="lr-fig" id="x-auction" data-lr="spectrum:auction" markdown="0"><header><span class="lr-title">What one megahertz cost</span><span class="lr-kind">chart</span></header><div class="lr-stage" style="min-height:470px"></div><figcaption>Winning bids divided by the width sold, not corrected for inflation or for the different length of the rights. For 2000 I divided the whole sum by the 120 MHz of paired spectrum. Own calculation from the final rounds of the Bundesnetzagentur; total for 2000 from the ECB.</figcaption></figure>
The chart is a price list of physics and of mood. In 2010 a megahertz at 800 MHz cost 60 million euro, one at 2.6 GHz not even 2 million: thirty times more for the wave that passes walls. In 2000 a megahertz at 2 GHz cost 423 million, in 2019 in the same band 20 million. The wave had not changed. The hope had.

In **March 2025** the agency broke with the habit. It did not sell the rights at 800, 1800 and 2600 MHz that ended in 2025, but extended them for five years to the end of 2030. In return the networks must cover 99.5 % of the area with 50 Mbit/s from 2030 and all federal roads with 100 Mbit/s from 2029<sup class="oil-ref tb-ref"><a href="#r-bext" title="Bundesnetzagentur extends mobile spectrum subject to conditions">[Bundesnetzagentur 2025]</a></sup>. Press reports put the fees at about 600 million euro<sup class="oil-ref tb-ref"><a href="#r-bdpa" title="Deutschlands Handynetze sollen besser werden">[Der Standard 2025]</a></sup>. Telekom's annual report gives its own share as 200 million<sup class="oil-ref tb-ref"><a href="#r-btel" title="Annual Report 2025: major regulatory decisions">[Telekom 2025]</a></sup>.

The auction of 2019 is not finished either. A court found its rules unlawful. On 16 December 2026 the agency proposed to decide anew without a second auction. A final decision is planned for May 2027<sup class="oil-ref tb-ref"><a href="#r-bneu" title="Konsultation zur Neubescheidung der 5G-Frequenzvergabe in den Bereichen 2 GHz und 3,6 GHz">[Bundesnetzagentur 2026]</a></sup>. Until then the blocks stay where they are.

{: .da-bridge}
The most used frequencies of all, though, cost nothing.

<h2 id="spectrum-free" data-rail="The free bands"><span class="num">16</span>The free bands: how can it work without an owner?</h2>

Your router needs no licence. Neither do your headphones, the car key or the heating meter. They all live under a **general permission**: everybody may send who keeps to the limits.

| Band | Limit | Who is there |
|---|---|---|
| 13.553 to 13.567 MHz | 10 mW, or a weak magnetic field | cards, tickets, passports |
| 26.56 to 27.41 MHz | 4 W, single sideband 12 W | CB radio |
| 433.05 to 434.79 MHz | 10 mW | garage doors, weather stations |
| 446.0 to 446.2 MHz | 0.5 W | walkie-talkies |
| 863 to 870 MHz | mostly 25 mW, 0.1 to 1 % of the time | LoRa, Z-Wave, alarms |
| 1880 to 1900 MHz | 4 W, measured in the direction of the beam | cordless phones |
| 2400 to 2483.5 MHz | 100 mW | Wi-Fi, Bluetooth, Zigbee |
| 5150 to 5725 MHz, with a gap | 200 mW, upper part 1 W | Wi-Fi |
| 5945 to 6425 MHz | 200 mW, indoors | Wi-Fi 6E and 7 |
| 57 to 71 GHz | 10 W counted in the beam, more for fixed links | short links, sensors |

The limits come from the plan<sup class="oil-ref tb-ref"><a href="#r-bfp" title="Frequenzplan gemäß § 90 TKG, August 2026">[Frequenzplan 2026]</a></sup>, those for the time share from the rules for LoRa<sup class="oil-ref tb-ref"><a href="#r-bttn" title="Regional limitations of RF use in LoRaWAN">[The Things Network]</a></sup>.

Three rules keep the peace. **Whisper:** little power means that your network ends at the neighbour's wall and the same channel can be used again two houses on. **Listen first:** Wi-Fi waits until the channel is quiet, and at 5 GHz it must leave when it hears a radar. **Do not hog:** at 868 MHz the clock limits you.

There is no protection in return. If the neighbour's baby monitor disturbs your film, no office will help. That is the bargain, and it has been a success. The 2.4 GHz band was given away because it was spoiled by ovens and machines, and nobody would have paid for it. It is only 83.5 MHz wide.

One quarrel shows how much such land is worth today. Mobile networks want the strip from 6425 to 7125 MHz for 6G, the makers of routers want it for Wi-Fi, and both have good reasons. In November 2025 the EU's advisory group on spectrum recommended that mobile should come first from 6585 MHz upwards<sup class="oil-ref tb-ref"><a href="#r-brspg" title="EU Frequency Group: Upper 6 GHz Band Needed for 6G, WLAN Loses Out">[heise, RSPG]</a></sup>. The binding decision is still to come.

{: .da-bridge}
That is the whole plan: a narrow strip of nature, cut by physics, treaties and money. Which of these slices are in your pocket?

<p class="da-part">Part III<strong>Your phone's share of the air</strong></p>

<h2 id="air" data-rail="Where your phone lives"><span class="num">17</span>Where in the spectrum does your phone live?</h2>

Your phone is about sixteen radios behind one sheet of glass, and each listens to a different slice. Here are the four rows of the [large chart](#spectrum) in which they lie. What is pale belongs to somebody else.

<figure class="lr-fig lr-full" id="air-wall" data-lr="wall:phone" markdown="0"><header><span class="lr-title">The sixteen slices your phone uses</span><span class="lr-kind">chart</span></header><div class="lr-stage" style="min-height:620px"></div><figcaption>Four of the eight rows of the large chart, with the uses of a phone in full colour. Blocks are as wide as the slice they stand for, on a logarithmic axis; the narrowest are drawn a little wider so that you can hit them. Tap a block for reach, width, sender and source. Frequencies from the German plan of August 2026, reach and data rates are typical values, good to a factor of two or so.</figcaption></figure>
Three things stand out.

**The phone lives in a narrow neighbourhood.** Apart from the chip for paying, everything it does by radio lies between 700 megahertz and 8.3 gigahertz. Further left the antenna would not fit: a simple one is a quarter of a wave long, 75 centimetres for FM radio and 10 for 700 megahertz. And there is little room, since all of long, medium and short wave together is 30 megahertz wide, a tenth of the 5G band. Further right the next wall ends the call.

**It is crowded.** Television, aircraft, police, satellites, radar and the neighbour's router sit wall to wall with the phone. There is hardly a gap in the plan, so a new network can only move in where an old one moves out.

**The share of the mobile networks is small.** The eight bands from 700 to 3,600 megahertz add up to the 940 megahertz of the four German networks<sup class="oil-ref tb-ref"><a href="#r-bueb" title="Drahtloser Netzzugang in den Bereichen von 700 MHz bis 3,8 GHz (overview, 29 January 2026)">[Bundesnetzagentur, blocks]</a></sup>, about 0.3 per cent of the radio spectrum. Every call, every film in the train and every map in the whole country has to pass through them.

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

The frequencies are those of the German plan<sup class="oil-ref tb-ref"><a href="#r-bfp" title="Frequenzplan gemäß § 90 TKG, August 2026">[Frequenzplan 2026]</a></sup>.

{: .da-bridge}
Eight bands for one job look like seven too many. They are not.

<h2 id="air-land" data-rail="Far or roomy"><span class="num">18</span>Why does a phone need eight bands?</h2>

Because no band is good at both things that count. A low band carries far and through walls, and is narrow. A high band has a lot of room, and stops early. The next figure puts the two together. Every block is a piece of spectrum that belongs to one company. **Its width is the megahertz it holds, its height is how far it reaches.** The dashed line is you. What stays above the line arrives, what ends below it does not.

<figure class="lr-fig lr-full" id="air-skyline" data-lr="skyline" markdown="0"><header><span class="lr-title">Tall reaches far, wide holds much</span><span class="lr-kind">try it</span></header><div class="lr-stage" style="min-height:760px"></div><figcaption>All 940 MHz of the four German networks on a true scale, with the neighbours below. Pale halves carry the way from the phone to the mast. Choose the place, pull the line or the slider. Reach: the distance at which, outdoors in town, three places out of four still get the level the regulator asks for (indoors and in the country the spread is wider, and it is nearer two out of three), with the path loss of 3GPP TR 38.901 without a free view of the mast, 40 watts on 10 MHz, masts of 25 m in town and 35 m in the country, and the same power per megahertz in every band. Real masts give 3,600 MHz aimed beams and more power, which wins back part of the difference. Blocks: Bundesnetzagentur, 29 January 2026. Own calculation.</figcaption></figure>
Start in town, outside. In this calculation 700 megahertz reaches 1.9 kilometres and 3,600 megahertz 800 metres<sup class="oil-ref tb-ref"><a href="#r-m901" title="Study on channel model for frequencies from 0.5 to 100 GHz: rural macro cell and loss through buildings">[3GPP TR 38.901]</a></sup><sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>. Now go behind a window of coated glass, the kind in every new building. The thin layer of metal that keeps the heat in also keeps the radio out. It costs the low band 18 decibels and the high one 27, which leaves 650 metres against 160. Twenty metres further into the building it is 360 against 90.

Distance hides how much that is, because a mast covers an area. Outside, 3,600 megahertz needs about 5 times as many masts as 700 to cover the same town. For people behind coated glass it needs 16 times as many<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>.

Then look at the widths. At 700 megahertz each of three companies has 10 megahertz in each direction. At 3,600 Telekom and Vodafone have 90 each. Room is speed, so the fast band is the high one. A network therefore comes in layers: a few tall masts carry the low bands as a floor under the whole country, and many low sites carry the high bands where the people are. Your phone climbs up and down these layers all day without telling you.

The figure also explains a company. 1&1 holds 90 megahertz, and none of it is below 1,900. Stand behind coated glass 500 metres from the mast, and nothing of it arrives. So ten megahertz at the bottom are worth more than ten at the top, and [the auctions](#spectrum-money) showed it.

{: .da-bridge}
None of this land was empty when the phone came. Somebody had to leave.

<h2 id="air-time" data-rail="Who had to leave"><span class="num">19</span>Who had to leave, so that you can phone?</h2>

The first car phones of 1958 sat between 156 and 174 megahertz<sup class="oil-ref tb-ref"><a href="#r-nanet" title="A-Netz">[Wikipedia, A-Netz]</a></sup>. Every later network moved higher, where there was more room and where the technology had just become cheap enough. Read the chart from left to right. A bar is a slice of spectrum, as thick as its share, and its colour says who lived there.

<figure class="lr-fig lr-full" id="air-tenants" data-lr="tenants" markdown="0"><header><span class="lr-title">Sixty-nine years of moving house</span><span class="lr-kind">chart</span></header><div class="lr-stage" style="min-height:640px"></div><figcaption>Mobile bands in Germany and the television band beside them, on a logarithmic axis, so that equal thickness means an equal ratio. Pale parts lie in the future and end with the present rights. Point at a bar for details. Bands shared by several technologies are drawn as one. Sources: Wikipedia on the A-, B-, C- and E-Netz, Bundesnetzagentur, heise. The year television took up the UHF band is that of the second programme, 1961.</figcaption></figure>
**Television paid most of the bill.** It had everything from 470 to 862 megahertz, on frequencies it began to use for its second programme in 1961<sup class="oil-ref tb-ref"><a href="#r-ard2" title="ARD 2">[Wikipedia, ARD 2]</a></sup><sup class="oil-ref tb-ref"><a href="#r-tvch" title="International Television Frequencies/Channels (MHz)">[TV channel table]</a></sup>. Digital television needs much less room for the same programmes, and so it gave up the top twice: 790 to 862 went to 4G in the auction of 2010<sup class="oil-ref tb-ref"><a href="#r-b10" title="Frequenzvergabeverfahren 2010, with the results of all 224 rounds">[Auction 2010]</a></sup>, and 694 to 790 was sold in 2015<sup class="oil-ref tb-ref"><a href="#r-b15" title="Mobiles Breitband, Projekt 2016: result of round 181">[Auction 2015]</a></sup> and free from July 2019<sup class="oil-ref tb-ref"><a href="#r-t700" title="Bundesnetzagentur gibt 700-MHz-Band für Mobilfunk frei">[heise, July 2019]</a></sup>. What is left ends at 694.

**An old phone band now runs the power grid.** The C-Netz at 450 megahertz was switched off at the end of 2000<sup class="oil-ref tb-ref"><a href="#r-ccnet" title="C-Netz">[Wikipedia, C-Netz]</a></sup>. In March 2021 the regulator gave the band to a company of the energy and water suppliers<sup class="oil-ref tb-ref"><a href="#r-t450" title="Erfolgreiche Bewerbung der 450connect GmbH">[Bundesnetzagentur, 450 MHz]</a></sup>. A wave this long reaches far into cellars, where the meters hang.

**The phone also takes from itself.** The 2,100 megahertz of the costly auction of 2000 carried 3G until 2021<sup class="oil-ref tb-ref"><a href="#r-c3g" title="3G-Abschaltung: Was Telekom, Vodafone und Telefónica heute Nacht ändern">[ComputerBase 2021]</a></sup>. Today the same slice carries 4G and 5G. When 2G ends, planned for 2028<sup class="oil-ref tb-ref"><a href="#r-c2g" title="2G-Abschaltung">[2G switch-off]</a></sup>, its part of 900 and 1,800 goes the same way.

The next move is the quarrel over the strip at 6 gigahertz from [the free bands](#spectrum-free).

{: .da-bridge}
More spectrum is slow, costly and nearly used up. The real trick is another one.

<h2 id="air-again" data-rail="Using it again"><span class="num">20</span>How can 940 megahertz be enough for a whole country?</h2>

They would not be, if each were used once. Imagine a single giant mast for all of Germany, with every megahertz of all four networks. One megahertz in each direction carries about 45 calls<sup class="oil-ref tb-ref"><a href="#r-crwth" title="VoIP performance of LTE networks: VoLTE versus OTT (PhD thesis, abstract)">[RWTH Aachen 2015]</a></sup>, so the giant could hold some 20,000 at a time. On an average moment 250,000 are going on<sup class="oil-ref tb-ref"><a href="#r-cjb" title="Jahresbericht Telekommunikation 2025">[Bundesnetzagentur 2026]</a></sup><sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>. And calls are the small part. Of all the data that moves through the mobile networks they are less than one per cent<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>.

So the same slices have to be used again and again, at the same moment, a few streets apart. Nearly everything in the next two parts serves that one purpose. There are four ways to do it.

- **Smaller cells.** A mast is kept weak on purpose, so that the next one can use the same frequencies. Twice as many masts carry about twice as much. This is why there are more than 73,000 places with antennas in Germany<sup class="oil-ref tb-ref"><a href="#r-cemf" title="Statistik zu standortbescheinigungspflichtigen Funkanlagenstandorten">[Site certificates 2025]</a></sup>, and why [the country is cut into cells](#cell).
- **Smaller tiles.** Time and frequency are cut into tiles that are dealt out anew a thousand times a second. In the gaps of your sentence somebody else gets the air. You can watch it in [the stadium](#crowd).
- **More bits in every swing.** Near the mast one change of the wave can carry ten bits, at the edge of the cell only two or so. How that works is in the section on [symbols](#symbols).
- **Beams.** A panel of many small antennas sends to two people at the same moment on the same frequency, each in their own beam. This is [the newest of the four](#beam).

The network behind the masts has the opposite task. It has to make sure that you notice nothing of all this: that a call survives the move from one cell to the next, and that a message finds the one cell out of many thousands in which you happen to be.

{: .da-bridge}
That is the plan of the whole machine. Now follow one call through it, starting in your hand.

<p class="da-part">Part IV<strong>The phone network</strong></p>

<h2 id="phone" data-rail="The phone as a radio"><span class="num">21</span>What is inside the phone that makes it a radio?</h2>

A mobile phone is a small radio that can both listen and speak. Alone it reaches ten kilometres at best, and a few hundred metres in a town. It can call Australia because the radio path is only the first and the last step. Somewhere near you stands a mast, and from the mast onwards the call runs through cables. The **phone network** is these masts, the cables between them, and the computers that know where every phone is.

The first stretch, from the phone to the mast, is the only one that uses the scarce air. Everything behind it is there to keep that stretch short and busy. This part follows a call and a web page from your thumb through every box on the way. It begins in your hand. The figure opens the phone and follows a signal inwards, from the metal frame to the chip, and out again.

<figure class="lr-fig" id="radio-inside" data-lr="n_inside" markdown="0"><header><span class="lr-title">From the frame to the chip, and back out</span><span class="lr-kind">step by step</span></header><div class="lr-stage" style="min-height:470px"></div><figcaption>Eight steps. The first seven follow a signal from the mast into the phone, the last one goes the other way. A scheme with the parts in the order the signal meets them; a real phone has several such chains side by side. Sources: 3GPP TS 38.101-1 for the powers, Apple for the number of bands.</figcaption></figure>
The part that surprises most people is the row of **filters**. The air around a phone is full of other transmitters, and the phone itself shouts while it listens. A filter is a tiny piece of crystal that lets one band through and blocks the rest. Every band needs its own. An iPhone 17 sold in Germany knows 23 bands of 5G<sup class="oil-ref tb-ref"><a href="#r-nband" title="iPhone: LTE and 5G bands by model and country">[Apple, bands by model]</a></sup>, because the same phone has to work in Tokyo and Toronto, where other blocks of the spectrum are in use.

The **modem** is the chip that turns waves into bits and back, with the methods from [the part on symbols](#symbols). It takes most of the decisions you never see.

**Which band?** The mast sends out a list with an order of preference, and the phone follows it. Near the mast that is usually a fast, high band. Behind thick walls it is a low one that [passes through better](#air-land). A modern phone uses several bands at the same time and adds them up.

**How loud?** An ordinary phone may send with at most 0.2 watts, on some bands with 0.4<sup class="oil-ref tb-ref"><a href="#r-n101" title="5G NR: radio transmission and reception of the phone">[3GPP TS 38.101-1]</a></sup>. It almost never does. While it sends, the mast keeps telling it "a little louder" or "a little softer", so that every phone in the cell arrives about equally strong. On a channel of up to 20 megahertz the standard demands that a phone can turn itself down to a ten-millionth of a watt, a factor of two million below its maximum<sup class="oil-ref tb-ref"><a href="#r-n101" title="5G NR: radio transmission and reception of the phone">[3GPP TS 38.101-1]</a></sup><sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>. A study in Sweden took the power of about 7,000 4G devices from the records of 41 base stations. Averaged over time, 95 per cent of the values lay below 2.2 per cent of the maximum in the country and below 1 per cent elsewhere<sup class="oil-ref tb-ref"><a href="#r-npow" title="Output power levels of 4G user equipment and implications on realistic RF EMF exposure assessments">[Joshi et al. 2017]</a></sup>. That is a few thousandths of a watt. The phone is loudest where the signal is worst, which matters for the battery and for the question [whether it is dangerous](#health).

### What the bars show

The bars show one thing: how strongly the mast's fixed test signal arrives. It is measured in [dBm](#decibels), where every 10 less means a tenth of the power. Each maker sets the steps itself. In the Android source code the last bar for 4G appears at −98 dBm and the first at −128, and operators may change these values<sup class="oil-ref tb-ref"><a href="#r-nbars" title="CarrierConfigManager: default thresholds of the signal bars">[Android source]</a></sup>. Between the two lies a factor of a thousand.

So the bars say nothing about how many others want the same air, how much noise there is, or whether the cable behind the mast works. That is why you can have full bars and no internet. Try the three examples first, then walk away from the mast.

<figure class="lr-fig" id="radio-bars" data-lr="n_bars" markdown="0"><header><span class="lr-title">Bars, sending power, speed</span><span class="lr-kind">try it</span></header><div class="lr-stage" style="min-height:520px"></div><figcaption>Distance to the mast, place, and the number of others downloading in the same cell. The bars follow the Android defaults for 4G. Path loss at 2 GHz after the planning model of 3GPP TR 36.942, 38 dB per tenfold distance; 18 dB for walls and 38 for a cellar are assumed, and real streets scatter by 10 dB and more. Own calculation.</figcaption></figure>
Two lessons sit in this model. In the second example the bars are full and the speed is 3 megabits a second, because sixty others share the cell. And the sending power climbs long before the bars tell you anything: at half a kilometre outdoors the phone needs 15 thousandths of a watt, at one kilometre its full 0.2<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>.

### What eats the battery

The radio is one of the thirstiest parts of a phone. In a measurement with four everyday apps on an early 5G phone it took 55 per cent of the energy, more than the screen at full brightness with 31. With 4G its share was between 24 and 50 per cent<sup class="oil-ref tb-ref"><a href="#r-nxu" title="Understanding operational 5G: a first measurement study on its coverage, performance and energy consumption">[Xu et al. 2020]</a></sup>. That was a phone of 2020 with a separate 5G chip, and newer ones do better. The large saving is always the same: switch the radio off between two messages. After the last packet it stays awake for some seconds in case more comes. An app that sends a tiny message every minute therefore costs far more than its few bytes suggest.

{: .da-bridge}
Before a phone may send anything of yours, it has to find a network and be let in.

<h2 id="switch-on" data-rail="Switching on"><span class="num">22</span>What a phone does when you switch it on</h2>

When you switch the phone on, it knows nothing about where it is. Within a few seconds it has found a mast, proved who it is, checked that the network is genuine, and received a temporary name and an address. Go through the ten steps. The three cards below the picture show who knows what after each of them.

<figure class="lr-fig" id="radio-on" data-lr="n_on" markdown="0"><header><span class="lr-title">Switching on, message by message</span><span class="lr-kind">step by step</span></header><div class="lr-stage" style="min-height:690px"></div><figcaption>Ten steps in a full 5G network. The large text says in plain words what is sent, the small print gives its real name in the standard. The question and answer are real in kind and invented in value. Sources: 3GPP TS 33.501 for the security steps, TS 38.211 for the signals.</figcaption></figure>
The heart of it is the exchange of question and answer. The **SIM** (subscriber identity module) is a tiny computer on a chip. It holds a subscriber number and a secret key. An **eSIM** is the same thing soldered into the phone, with the content loaded over the internet in place of a plastic card. Only one other place in the world has a copy of the key, the register of your operator. The network sends a random number, the SIM mixes it with its key by a fixed recipe, and the network compares the result with its own. The key never travels, so there is nothing to steal on the way<sup class="oil-ref tb-ref"><a href="#r-c501" title="Security architecture and procedures for the 5G system">[3GPP TS 33.501]</a></sup>. The wave part shows [how such a cipher works](#errors).

Then the phone does the most important thing for its battery: it goes to sleep. In this **idle** state it holds no connection. It wakes for a moment at agreed times to hear whether somebody wants it. The interval is broadcast by the mast<sup class="oil-ref tb-ref"><a href="#r-c304" title="LTE: procedures of the phone in idle mode">[3GPP TS 36.304]</a></sup>. A common choice is 1.28 seconds, so the radio is off almost all the time.

The network therefore does not know exactly which mast you are near. It knows the group, often dozens of cells, called a **tracking area**. When you leave the group, the phone reports once. When a call comes in, the network has all cells of the group call out the phone's temporary number. This is **paging**, the same as an announcement in a railway station: everybody hears it, one person gets up.

How large should such an area be? Try it. Each red dot on the way is a report that wakes the phone and costs battery.

<figure class="lr-fig" id="radio-area" data-lr="n_area" markdown="0"><header><span class="lr-title">How often to report, how widely to call</span><span class="lr-kind">try it</span></header><div class="lr-stage" style="min-height:410px"></div><figcaption>A phone travels through a country of cells. Choose how many cells form one area. Red dots: the phone crosses into a new area and reports. Every few seconds a call comes in and the whole area lights up. Cells are drawn as hexagons; real areas have crooked borders and often overlap. Own drawing, counts are of this trip.</figcaption></figure>
It is a bargain between two costs. With areas of one cell this trip needs 28 reports on a wide screen. With areas of 61 cells it needs 4, and every call is announced from 61 masts. Real networks soften the bargain: they first call out in the cell where the phone was last seen, and only then in the whole area. A phone that lies still reports too, in 4G every 54 minutes unless the network sets another time<sup class="oil-ref tb-ref"><a href="#r-n301" title="4G: messages between phone and core, with the table of timers">[3GPP TS 24.301]</a></sup>. It is a sign of life.

### "The person you have called is not available"

That sentence comes in two speeds, and the difference tells you something. When you switch a phone off properly, it says goodbye, and the core notes it<sup class="oil-ref tb-ref"><a href="#r-n301" title="4G: messages between phone and core, with the table of timers">[3GPP TS 24.301]</a></sup>. The next caller hears the announcement at once. When the battery dies or the phone disappears into a tunnel, it says nothing. The network still believes it is there, calls it out several times and waits. Only then comes the announcement or the mailbox. After 58 minutes without a sign of life it stops calling the phone, unless the operator has set another time<sup class="oil-ref tb-ref"><a href="#r-n301" title="4G: messages between phone and core, with the table of timers">[3GPP TS 24.301]</a></sup>, and from then on the answer comes quickly again.

{: .da-bridge}
A sleeping phone that can be woken is all the network needs, so now you can press the green button.

<h2 id="call" data-rail="One call"><span class="num">23</span>What happens when you press call</h2>

Between the tap and the ringing tone lie one to four seconds. In a worldwide comparison published in October 2026 the median was 1.87 seconds for calls over 4G. Where a phone first has to drop back to an old network, it was 4.48, and one call in twenty took more than ten<sup class="oil-ref tb-ref"><a href="#r-cook" title="Ookla examine performance of 4G calling (VoLTE) and 5G voice (VoNR)">[Ookla 2026 via ISPreview]</a></sup>. In that time two phones, two masts and several computer centres have to agree. The walk-through follows one call between two sleeping phones. Below the picture stand the messages that are really sent.

<figure class="lr-fig" id="radio-call" data-lr="call" markdown="0"><header><span class="lr-title">One call, from thumb to ear</span><span class="lr-kind">step by step</span></header><div class="lr-stage" style="min-height:600px"></div><figcaption>Go through the steps and watch the clock. The messages are in plain words, with their real names beside them. The total of 3.7 seconds for two sleeping phones is a field measurement (UiTM); the split into single steps is my own estimate, fitted to the four measured cases below. The order is a usual one and differs in detail between networks. Sources: 3GPP, RFC 3261.</figcaption></figure>
**The phone has to ask for permission to speak.** Nobody may transmit whenever they like, or all would drown each other. The first message is a short burst at a moment meant for everybody. If two phones pick the same burst, both fail and try again after a random pause. This will matter in the stadium.

**The call set-up is a conversation in text.** The messages with the name SIP look much like an e-mail: a line that says INVITE, a sender, a recipient, a list of speech coders. The computers that pass them on, find the other person and end the call are the **IMS** (IP multimedia subsystem). Think of it as the exchange with the plugs, rewritten as software. The number 180 for "it is ringing" and 200 for "picked up" come from the same family as the 404 of a missing web page.

Waking up costs more than the distance. A field trial measured all four cases<sup class="oil-ref tb-ref"><a href="#r-cuitm" title="VoLTE call setup time in connected and idle state">[UiTM field trial]</a></sup>:

<figure class="lr-fig" id="radio-setup" data-lr="charts30:setup" markdown="0"><header><span class="lr-title">Sleeping phones make a call slower</span><span class="lr-kind">chart</span></header><div class="lr-stage" style="min-height:200px"></div><figcaption>Time from the first call message to the ringing tone, in seconds, over 4G. One field trial, so take the pattern and not the exact values. Source: UiTM.</figcaption></figure>
Light in glass covers about 200 kilometres in a thousandth of a second. From Hamburg to Munich, roughly 800 kilometres of cable, the signal needs 4 milliseconds<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>. So the wait is spent on waking, asking and agreeing.

{: .da-bridge}
The line is open, and you say hello. What sets out is no longer sound.

<h2 id="voice-data" data-rail="Voice in packets"><span class="num">24</span>How your voice travels as data</h2>

In 4G and 5G there is no wire or frequency held open for your call. Your voice becomes [a row of numbers](#digital), and the row is cut into slices of 20 thousandths of a second. Each slice travels alone, with an address on it. Fifty set out every second in each direction. The system is called **VoLTE**, voice over LTE, and in 5G **VoNR**, voice over new radio.

Before a slice leaves, the [codec](#digital) makes it small: it sends a description of your mouth and throat in place of the sound, and the other phone builds a voice from it. Speech recorded with 16,000 samples a second at 16 bits is 256 kilobits a second<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>. A common codec sends 12.65, a twentieth. A slice with its labels is then 424 bits<sup class="oil-ref tb-ref"><a href="#r-cvolte" title="Performance evaluation of VoLTE based on field measurement data">[Field study 2018]</a></sup>, as much as 53 letters of text.

The codec also decides how a call sounds:

| Name on the phone | Codec | Tones carried | Sounds like |
|---|---|---|---|
| ordinary call, 2G and old landline | narrowband | 300 to 3,400 Hz<sup class="oil-ref tb-ref"><a href="#r-namr" title="Adaptive Multi-Rate Wideband">[Wikipedia, AMR-WB]</a></sup> | the telephone voice, s and f hard to tell apart |
| HD voice | AMR-WB | 50 to 7,000 Hz<sup class="oil-ref tb-ref"><a href="#r-namr" title="Adaptive Multi-Rate Wideband">[Wikipedia, AMR-WB]</a></sup> | a voice in the room |
| HD voice+ | EVS | up to 20,000 Hz<sup class="oil-ref tb-ref"><a href="#r-nevs" title="Enhanced Voice Services">[Wikipedia, EVS]</a></sup> | music survives too |

The two phones agree on the best one both know, and every network on the way must carry it. One old exchange in between, and the call falls back to the old telephone voice.

### The waiting room

Slices set out evenly and arrive unevenly. One waits for a free tile of air, the next is sent twice because the first try failed. If the phone played each slice the moment it came, speech would stutter. So it lets them wait a little and plays them in an even beat. This waiting room is called the **jitter buffer**. A slice that arrives after its turn is thrown away.

<figure class="lr-fig" id="radio-voice-packets" data-lr="n_voice" markdown="0"><header><span class="lr-title">Even out, uneven in</span><span class="lr-kind">try it</span></header><div class="lr-stage" style="min-height:400px"></div><figcaption>Each block is 20 thousandths of a second of speech. Press the three examples, then set how uneven the way is and how long the phone waits. Red blocks came too late, and where they belong the speech has a hole. Losses counted over 4,000 slices with random extra delay; 40 ms for the way and 60 ms for the work in the phones are assumed. Own calculation.</figcaption></figure>
Here lies the trade you hear in every bad call. On the poor Wi-Fi of the second example a short wait loses 19 per cent of the slices. Three times the wait brings the loss below 1 per cent, and the delay from mouth to ear grows from 140 to 220 milliseconds<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>. Much longer, and you both start to talk at once. The telephone standard calls a delay from mouth to ear below 150 milliseconds hardly noticeable and asks networks to stay below 400<sup class="oil-ref tb-ref"><a href="#r-n114" title="One-way transmission time">[ITU-T G.114]</a></sup>. Good codecs hide a single missing slice by stretching the last one. Three in a row they cannot hide.

### The network's call and the app's call

A call in WhatsApp, FaceTime or Signal works the same way, with slices, codec and waiting room. Meta's own codec still works at 6 kilobits a second when the connection is bad<sup class="oil-ref tb-ref"><a href="#r-nmlow" title="MLow: Meta&#x27;s low bitrate audio codec">[Meta 2024]</a></sup>. Two things differ. The network marks slices of its own calls, so that they pass before a video. An app call is ordinary data and queues with everything else. On the other hand an app does not need the other network to play along, and the sound can be better than an old call.

Germans have moved. In 2025 they spent 387 billion minutes in app calls, sound and video together, more than twice as much as on mobile and landline calls<sup class="oil-ref tb-ref"><a href="#r-cjb" title="Jahresbericht Telekommunikation 2025">[Bundesnetzagentur 2026]</a></sup>.

<figure class="lr-fig" id="radio-talk" data-lr="n_charts:talk" markdown="0"><header><span class="lr-title">Where Germans talk</span><span class="lr-kind">chart</span></header><div class="lr-stage" style="min-height:330px"></div><figcaption>Billion minutes a year in Germany, 2023 to 2025. App calls are estimates by the regulator from the providers' reports. Source: Bundesnetzagentur, Jahresbericht Telekommunikation 2025.</figcaption></figure>
{: .da-bridge}
Speech is now data like any other. A web page is data too, and it takes a longer road.

<h2 id="mobile-web" data-rail="The web on a phone"><span class="num">25</span>How a web page reaches the phone</h2>

The internet was built for computers that stay where they are. Each has an address, and the address says where it hangs on the net. A phone in a train breaks this rule: it may change the mast every half minute. The mobile network solves it with a trick, the **tunnel**. Every packet from and to your phone is put whole into a second packet, addressed from the mast to one fixed computer in the core, the **gateway**. When you change the mast, only the outer address changes. To the rest of the internet you seem to sit at the gateway, all day long.

<figure class="lr-fig" id="radio-data" data-lr="n_data" markdown="0"><header><span class="lr-title">One request, wrapped and unwrapped</span><span class="lr-kind">step by step</span></header><div class="lr-stage" style="min-height:600px"></div><figcaption>Eleven steps from the tap to the picture. The nested frames show what is wrapped around your request at each place, and who can read which layer. Addresses are from the ranges reserved for examples. Sources: 3GPP for the tunnel, own drawing.</figcaption></figure>
Three stops need a word.

**The name server.** Computers find each other by numbers. The phone first asks a directory which number belongs to the name you typed. This is the **DNS**, the domain name system. Its answer is remembered for a while, so the question is not asked every time.

**The shared address.** There are about 4.3 billion addresses of the old kind, fewer than people on earth. The gateway therefore gives your phone a private address that is valid only inside, and lets thousands of customers go out under one public one. It keeps a table of who asked what, so that each answer finds its phone. A study of 2016 found this at more than 90 per cent of mobile operators<sup class="oil-ref tb-ref"><a href="#r-ncgn" title="A multi-perspective analysis of carrier-grade NAT deployment">[Richter et al. 2016]</a></sup>. Addresses of the new kind, IPv6, are plentiful, and most phones now carry both.

**The exit.** Packets leave the operator's network at a few large nodes where many networks meet. Your request may travel from Passau to Frankfurt and back to reach a server in Passau. At the speed of light in glass this costs only a few milliseconds. From there on [cables carry it](#cables), even across oceans.

### Why a page feels slow

A page is a conversation. Name, hello, keys, request: each is a question and an answer, a **round trip**, and nothing can start before the last is finished. Then the server begins cautiously. It sends about ten packets and waits for the receipt before it doubles the amount<sup class="oil-ref tb-ref"><a href="#r-nrfc" title="Increasing TCP&#x27;s initial window">[RFC 6928]</a></sup>. The mobile version of a typical home page weighed 2.4 megabytes in July 2025, almost three times as much as ten years before<sup class="oil-ref tb-ref"><a href="#r-nweb" title="Web Almanac 2025, page weight">[HTTP Archive 2025]</a></sup>.

<figure class="lr-fig" id="radio-page" data-lr="n_page" markdown="0"><header><span class="lr-title">Waiting for answers, waiting for bits</span><span class="lr-kind">try it</span></header><div class="lr-stage" style="min-height:430px"></div><figcaption>Loading a page of 2.36 megabytes. Red is waiting for answers, violet the bits themselves. Start values: 71 Mbit/s, the median measured at Vodafone in the first half of 2026 (Ookla), and a round trip of 40 ms. Simplified: one connection, two rounds in which the page discovers further files. Sources: HTTP Archive, RFC 6928; own calculation.</figcaption></figure>
With the start values the page takes 0.7 seconds, and 59 per cent of it is waiting for answers. Twice the speed saves 0.09 seconds. Half the round trip saves 0.21<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>. This is why a new network with a shorter delay can feel quicker than one with a larger number in the advertisement. Let the phone sleep first, and more than half a second comes on top, the same waking as before a call.

{: .da-bridge}
Call and page have both passed through "the core". It is time to open that box.

<h2 id="core" data-rail="The core"><span class="num">26</span>The core: a few computers that know everybody</h2>

Behind the tens of thousands of masts sit a handful of computer centres, the **core network**. Telekom told the Bundestag that the parts of its core are concentrated at few sites<sup class="oil-ref tb-ref"><a href="#r-nfew" title="Stellungnahme on the security of the networks">[Telekom to the Bundestag]</a></sup>. Operators keep the places to themselves. As a rule each job is done at two or more of them, so that one can burn down without the country falling silent.

Choose an event and see which computers take part. Click a box to read what it knows, and what stops when it fails.

<figure class="lr-fig" id="radio-core" data-lr="n_core" markdown="0"><header><span class="lr-title">Who does what in the core</span><span class="lr-kind">try it</span></header><div class="lr-stage" style="min-height:560px"></div><figcaption>Five everyday events and the boxes that handle them. The small print gives the names used in 4G and 5G. Simplified: a real core has several dozen kinds of programs. Source: 3GPP; own drawing.</figcaption></figure>
- **The register** knows who is a customer, with which key and contract, and which gatekeeper looks after the phone at the moment.
- **The gatekeeper** checks the SIM, keeps the list of areas, pages sleeping phones and follows you from mast to mast.
- **The gateway** is the other end of the tunnel. All data passes here, and here it is counted.
- **The rule book** holds what your contract allows: how much data, what speed afterwards, what goes first.
- **The dispatcher** chooses a gateway for you and turns the tunnel to the new mast when you move.
- **The exchange** is the IMS, for calls. The **message centre** does the same for SMS.

How bad a failure is depends on the box. If a mast fails, a village notices. If the register fails, phones that are already connected go on for a while, and everybody who is switched on, comes out of a tunnel or wants to call stands before a closed door.

### Three days when the core failed

| Where and when | What broke | How long | How many |
|---|---|---|---|
| T-Mobile Germany, 21 April 2009 | two of three register computers, through a software error<sup class="oil-ref tb-ref"><a href="#r-ntmo" title="Größte Panne im T-Mobile-Handynetz wird untersucht">[Computerwoche 2009]</a></sup> | from about 16:00; restarted around 19:00, complete some hours later | an unknown share of nearly 40 million customers |
| Rogers, Canada, 8 July 2022 | during an upgrade a filter was deleted, and a flood of route information overran the core routers<sup class="oil-ref tb-ref"><a href="#r-nrog" title="2022 Rogers outage took 14 hours to find the root cause">[Xona report via iPhone in Canada]</a></sup> | about 26 hours | more than 12 million customers, mobile, landline, internet |
| Optus, Australia, 8 November 2023 | about 90 routers received more route updates than a safety limit allowed and cut themselves off<sup class="oil-ref tb-ref"><a href="#r-nopt" title="2023 Optus outage">[Wikipedia, Optus outage]</a></sup> | about 12 hours | more than 10 million people, 400,000 businesses; 2,145 people could not get through to the emergency number<sup class="oil-ref tb-ref"><a href="#r-nacma" title="Optus pays $12 million penalty for Triple Zero outage">[ACMA 2024]</a></sup> |

The three have a pattern. No cable was cut and no mast fell. An error in software or settings hit many central computers at the same moment, so the spares failed with the rest. At Rogers the technicians' own access ran over the network that was down. Some had to be given SIM cards of competitors, and it took 14 hours to find the cause<sup class="oil-ref tb-ref"><a href="#r-nrog" title="2022 Rogers outage took 14 hours to find the root cause">[Xona report via iPhone in Canada]</a></sup>. At Optus more than 100 devices at 14 sites had to be brought back, and for some of them somebody had to go there<sup class="oil-ref tb-ref"><a href="#r-nopt" title="2023 Optus outage">[Wikipedia, Optus outage]</a></sup>.

{: .da-bridge}
The register has one more task, and it is the one that makes a phone number work at all.

<h2 id="number" data-rail="Number and roaming"><span class="num">27</span>How a number finds a person</h2>

A landline number is a kind of street address. 089 is Munich, the next digits once stood for an exchange in a district, and the last ones for a pair of wires. A mobile number names no place. It names an entry in a register, and the register knows where the phone is today. Follow a call to somebody on holiday.

<figure class="lr-fig" id="radio-number" data-lr="n_number" markdown="0"><header><span class="lr-title">Anna calls Ben, and Ben is in Lisbon</span><span class="lr-kind">step by step</span></header><div class="lr-stage" style="min-height:520px"></div><figcaption>Nine steps from the dialled digits to a phone abroad. The number is one of those that the regulator keeps free for films and examples, so it belongs to nobody. Simplified: one transit network is left out. Sources: Bundesnetzagentur for the porting codes, 3GPP for the questions to the register.</figcaption></figure>
The digits are read from the left. +49 is Germany. 171 was given to one operator long ago, and until 2002 that settled it. Since then German customers can take their number with them<sup class="oil-ref tb-ref"><a href="#r-nmnp" title="Rufnummernmitnahme">[Wikipedia, number porting]</a></sup>. So the prefix no longer tells you the network. The operators keep a common list of moved numbers, each with a code for its present network, and every exchange asks its copy before it sends a call on its way<sup class="oil-ref tb-ref"><a href="#r-nport" title="Verzeichnis der Portierungskennungen">[Bundesnetzagentur, porting codes]</a></sup>. That is step four.

A call to a landline ends differently. The gateway passes it to the landline network, which today also carries speech as packets, down to the router in the hall. A call to another country passes one or more carriers in between, companies whose only business is to connect networks.

### Roaming

**Roaming** is the same register used across borders. Abroad, a foreign mast hears your phone and sees from the SIM number which operator you belong to. It asks your home network whether it knows you and will pay. The proof with the secret key runs back to your home register, so the foreign network never sees the key.

Your internet traffic usually takes the long way home. The foreign network carries it through a tunnel to the gateway in your own country, and only there does it meet the internet. This is why German web pages and your bank app behave abroad as they do at home, and why a phone in Thailand feels slow: each round trip crosses half the planet twice. Customers of German operators used 458 million gigabytes abroad in 2025<sup class="oil-ref tb-ref"><a href="#r-cjb" title="Jahresbericht Telekommunikation 2025">[Bundesnetzagentur 2026]</a></sup>. In the EU roaming costs customers no extra since 2017 within fair-use limits, and the rules were extended in 2022<sup class="oil-ref tb-ref"><a href="#r-croam" title="Roaming in the EU">[European Commission]</a></sup>.

It also works inside one country. The youngest German operator, 1&1, covered 3.0 per cent of the area with its own 4G masts in June 2026<sup class="oil-ref tb-ref"><a href="#r-canb" title="Flächenversorgung nach Mobilfunknetzbetreiber">[Monitoring by operator 2026]</a></sup>. Elsewhere its customers are guests in another network.

{: .da-bridge}
A call needs both people at the same moment. Most of what we send each other does not.

<h2 id="messages" data-rail="Messages"><span class="num">28</span>SMS, RCS and the messengers</h2>

The **SMS** is an idea of the 1980s: use the channel that carries paging and call set-up for a few words, whenever it is free. That channel has room for 140 bytes at a time. With 7 bits per letter this makes 160 characters<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>. Add one emoji or a Chinese character, and the message switches to 16 bits per sign, which leaves 70<sup class="oil-ref tb-ref"><a href="#r-nsmsw" title="Short Message Service">[Wikipedia, SMS]</a></sup>. Longer texts are cut and glued together again.

It goes to a message centre, which stores it. If the other phone is off, the centre waits and tries later. No internet is needed, and a number is enough. This is why banks and parcel services still use it, although it is the least private message there is: every operator on the way can read it.

A message in **WhatsApp**, **Signal** or **iMessage** is ordinary internet data, sent to a server of that company. Your phone does not hold a line to each of them. One connection to Apple or Google stays open for all apps, and through it comes a tap on the shoulder: there is something for you at this server. Only then does the app wake and fetch it. The text is locked from phone to phone, **end to end**, so that the company's server passes on a sealed envelope. In most services it can still see who writes to whom and when.

**RCS** is the attempt of the operators and Google to turn the SMS into a messenger, with pictures, receipts and groups, in the phone's own message app. Between an iPhone and an Android phone it was long readable on the way. Since May 2026 Apple and Google have been testing encryption from end to end between them, where both operators support it<sup class="oil-ref tb-ref"><a href="#r-nrcs" title="End-to-end encrypted RCS messaging begins rolling out today in beta">[Apple 2026]</a></sup>.

The habits have changed fast. After 2012 the number of SMS in Germany fell by more than a third in one year, to about 38 billion<sup class="oil-ref tb-ref"><a href="#r-nsmsw" title="Short Message Service">[Wikipedia, SMS]</a></sup>. In 2025 it was 2.9 billion. Messengers carried 914 billion<sup class="oil-ref tb-ref"><a href="#r-cjb" title="Jahresbericht Telekommunikation 2025">[Bundesnetzagentur 2026]</a></sup>, about 315 for every SMS<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>.

{: .da-bridge}
Every step so far has left a trace in somebody's computer. Who may look?

<h2 id="listening" data-rail="Who can listen"><span class="num">29</span>Who can listen, and who knows where you are?</h2>

Two questions are often mixed up. One is about the **content**, what you say or write. The other is about the **traffic data**: who, when, how long, from which cell. The content is well protected today. The traffic data cannot be hidden from the network, because the network needs it to work.

| On this stretch | Is it locked? | Who could still read the content |
|---|---|---|
| Phone to mast | yes; for the ciphers of 4G and 5G no practical break is known | somebody on the air sees only noise |
| Mast to core | the standard offers a cipher and leaves its use to the operator<sup class="oil-ref tb-ref"><a href="#r-c501" title="Security architecture and procedures for the 5G system">[3GPP TS 33.501]</a></sup> | the operator |
| In the core | ordinary calls and SMS are open here | the operator, and the police with a court order |
| Messenger with end-to-end encryption, web page with a lock | locked through all of this | the other person or the web site; the operator sees only with whom you exchange data |

### The gap in 2G

The second generation has two faults that cannot be repaired. Its first cipher was broken by researchers in the 2000s<sup class="oil-ref tb-ref"><a href="#r-na51" title="A5/1, the cipher of GSM, and how it was broken">[Wikipedia, A5/1]</a></sup>. And only the phone has to prove itself, the network does not<sup class="oil-ref tb-ref"><a href="#r-nimsiw" title="IMSI-catcher">[Wikipedia, IMSI catcher]</a></sup>. So a box that pretends to be a mast can make phones nearby register with it, if they accept 2G.

Police own such boxes, called **IMSI catchers** after the subscriber number they collect. They serve to find a phone whose number is unknown or to locate a known one. The German federal police used them 15 times in the second half of 2025<sup class="oil-ref tb-ref"><a href="#r-nimsi" title="Silent SMS and IMSI catchers, second half of 2025">[Bundestag, hib 528/2026]</a></sup>. Criminals use a cousin, the **SMS blaster**. It sits in a car, draws phones in the street into 2G and sends each a false message from the "bank". No operator sees these messages, so no spam filter stops them. A man was jailed in London for it in June 2026<sup class="oil-ref tb-ref"><a href="#r-nblast" title="Man jailed for role in SMS blaster fraud operation">[City of London Police 2026]</a></sup>, and Switzerland had its first case in 2025<sup class="oil-ref tb-ref"><a href="#r-nblast2" title="SMS-Blaster: false base stations that send phishing messages">[Die Mobiliar]</a></sup>. What helps is simple: newer Android phones have a switch that forbids 2G, and a text that asks for a code or a password is false, whatever name stands above it.

### What is stored, and what the police may ask

Telekom says that it keeps time, length, number and, for mobile calls, the cell, for up to 80 days where the bill needs it and for at most 7 days with a flat rate that lists no single calls. It stores no content<sup class="oil-ref tb-ref"><a href="#r-nstore" title="Verkehrsdaten: what is stored and for how long">[Telekom, traffic data]</a></sup>. In Germany the authorities can ask three very different things.

**Whose number is this?** An automatic system answers for 135 authorities, without a judge. It was used about 35 million times in 2025, twice as often as five years before<sup class="oil-ref tb-ref"><a href="#r-nnp" title="Bestandsdatenauskunft 2025: Behörden fragen öfter als jede Sekunde, wem eine Telefonnummer gehört">[netzpolitik.org 2026]</a></sup>.

**What was said?** Listening in as a rule needs a judge and always a suspicion of a serious offence. In 2024 there were 13,780 first orders in 5,538 cases<sup class="oil-ref tb-ref"><a href="#r-ntkue" title="Übersicht Telekommunikationsüberwachung (§ 100a StPO) für 2024">[Bundesamt für Justiz, TKÜ 2024]</a></sup>.

**Who was there?** In a **cell query** (Funkzellenabfrage) the operator hands over every number that was active in one cell in a certain time, for instance around a burglary. Almost all of them belong to people who have nothing to do with it. A judge must agree<sup class="oil-ref tb-ref"><a href="#r-n100g" title="Strafprozeßordnung, § 100g: Erhebung von Verkehrsdaten">[§ 100g StPO]</a></sup>. In January 2024 the Federal Court of Justice narrowed it to especially serious offences<sup class="oil-ref tb-ref"><a href="#r-nbgh" title="Funkzellenabfrage only for a listed serious offence">[BGH 2024]</a></sup>.

<figure class="lr-fig" id="radio-cell-queries" data-lr="n_charts:cells" markdown="0"><header><span class="lr-title">Cell queries ordered by courts</span><span class="lr-kind">chart</span></header><div class="lr-stage" style="min-height:300px"></div><figcaption>First orders a year in Germany under section 100g (3) of the code of criminal procedure. The statistics count orders and not the people in the cell, whose number nobody publishes. Source: Bundesamt für Justiz, tables for 2019 to 2024.</figcaption></figure>
On 18 December 2026 the Bundestag passed a law that opens the cell query to more offences again and obliges internet providers to keep for three months who had which address<sup class="oil-ref tb-ref"><a href="#r-nip" title="Bundestag passes the duty to store IP addresses">[beck-aktuell 2026]</a></sup>. On a mobile network the address alone names nobody, because thousands share it at the same moment. The line in the gateway's table would be needed as well. At the turn of the year the duty had not begun.

### How exactly the network knows where you are

In rising order of precision:

1. **The area.** For a sleeping phone the network knows only the group of cells. The police can send a **silent SMS**, which the phone answers without showing it. Then the cell is known. The federal police sent 6,605 in half a year<sup class="oil-ref tb-ref"><a href="#r-nimsi" title="Silent SMS and IMSI catchers, second half of 2025">[Bundestag, hib 528/2026]</a></sup>.
2. **The cell.** The network knows which sector serves an active phone. That is a wedge of some hundred metres in town and several kilometres in the country.
3. **The echo time.** Phones further away must send slightly earlier, so that all bursts arrive in step. The mast tells each phone how much. In 4G one step is 0.52 microseconds there and back, which is 78 metres<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup><sup class="oil-ref tb-ref"><a href="#r-c211" title="LTE: physical channels and modulation">[3GPP TS 36.211]</a></sup>.
4. **Several masts.** With distances to three masts one can work out a point.
5. **The phone itself.** [Satellite navigation](#gps) and the [names of nearby Wi-Fi networks](#phone-position) give a few metres. The network does not see this unless the phone sends it. Apps do see it, if you allow them.

### 112, and the warning that needs no number

An **emergency call** gets priority and may use any network that can be received, including those of other operators. In Germany a SIM card must be in the phone, a rule since 2009<sup class="oil-ref tb-ref"><a href="#r-c112" title="Notruf 112 künftig nur noch mit Sim-Karte">[Stiftung Warentest 2009]</a></sup>. On a call to 112, modern phones switch on their positioning and send the result by a hidden text message. The system is called AML. Since 2024 all 234 German control centres can use it<sup class="oil-ref tb-ref"><a href="#r-caml" title="Advanced Mobile Location">[Wikipedia, AML]</a></sup>. It does not work when the call goes through a foreign network because your own is missing there<sup class="oil-ref tb-ref"><a href="#r-caml" title="Advanced Mobile Location">[Wikipedia, AML]</a></sup>.

**Cell broadcast** turns the principle round. One mast sends one message, and every phone in the cell shows it, as with a radio station. No list of numbers is needed, nobody learns who received it, and a crowded cell does not slow it down. Germany introduced it on 23 February 2023<sup class="oil-ref tb-ref"><a href="#r-ccb" title="Cell Broadcast">[BBK]</a></sup>.

{: .da-bridge}
The gap in 2G was closed by building a new network. That has happened about every ten years.

<h2 id="generations" data-rail="1G to 6G"><span class="num">30</span>From car phones to 6G</h2>

The first German mobile network, the **A-Netz** of 1958, had operators who connected each call by hand, and a transmitter that sat in the boot of the car. At its peak in 1971 it had 10,784 customers. It was so crowded that in 1972 the post office raised the monthly fee from 65 to 270 marks to keep people out<sup class="oil-ref tb-ref"><a href="#r-nanet" title="A-Netz">[Wikipedia, A-Netz]</a></sup>. At the end of 2025 people in Germany used 106 million SIM cards<sup class="oil-ref tb-ref"><a href="#r-cjb" title="Jahresbericht Telekommunikation 2025">[Bundesnetzagentur 2026]</a></sup>, more than one each. Registered were twice as many, 214 million<sup class="oil-ref tb-ref"><a href="#r-csim" title="Teilnehmerentwicklung im Mobilfunk">[SIM profiles Q3 2026]</a></sup>. Of the others 86 million sat in machines<sup class="oil-ref tb-ref"><a href="#r-cjb" title="Jahresbericht Telekommunikation 2025">[Bundesnetzagentur 2026]</a></sup>, and some 22 million were not used at all<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>.

<figure class="lr-fig" id="radio-subscribers" data-lr="n_charts:subscribers" markdown="0"><header><span class="lr-title">From ten thousand to a hundred million</span><span class="lr-kind">chart</span></header><div class="lr-stage" style="min-height:420px"></div><figcaption>The first scale shows the early years, the ordinary one the rush around 2000 and the gap since 2010 between all registered cards and those in use without machines. Before 2010 only registered cards were counted. For the B-Netz of 1972 to 1994 there are no yearly numbers here. Sources: World Bank with data of the ITU (1985 to 2001, and cards in use since 2010); Bundesnetzagentur (registered cards, 2002 to 2025); Wikipedia for the A-Netz.</figcaption></figure>
A **generation** is a set of rules for how phone and mast speak. They are written by the **3GPP**, a body in which the makers and operators of the whole world sit. A new one needs new phones and new equipment, so the old one runs alongside for years.

<figure class="lr-fig" id="radio-generations" data-lr="charts30:generations" markdown="0"><header><span class="lr-title">What each generation changed</span><span class="lr-kind">compare</span></header><div class="lr-stage" style="min-height:330px"></div><figcaption>Choose a generation. The bar shows the width of one channel on a logarithmic scale, the bandwidth on which everything else rests. Start and end are for Germany. Sources: C-Netz, D-Netz and LTE articles in Wikipedia; 3GPP; Bundesnetzagentur; ComputerBase.</figcaption></figure>
### Where a gigabit comes from

"Up to 1.7 gigabits a second" can be worked out by hand, from a few numbers in the standard<sup class="oil-ref tb-ref"><a href="#r-n306" title="5G NR: what a phone can do, with the formula for the highest data rate">[3GPP TS 38.306]</a></sup>. A 5G channel of 100 megahertz at 3.6 gigahertz holds 273 tiles side by side, each with 12 narrow lanes, and every lane carries 28,000 [symbols](#symbols) a second. That makes 92 million symbols. Each carries 8 bits if the signal is excellent. Four **layers**, separate streams from several antennas, multiply it by four. Then come the deductions: repair bits, the network's own signals, and the quarter of the time in which the phones are allowed to speak.

<figure class="lr-fig" id="radio-gigabit" data-lr="n_calc" markdown="0"><header><span class="lr-title">The sum behind the brochure</span><span class="lr-kind">try it</span></header><div class="lr-stage" style="min-height:440px"></div><figcaption>Start with the brochure, then choose an ordinary day. Every line multiplies the one above. 273 tiles and the 14 per cent for the network's own signals are from the standard; three quarters of the time for the downlink is an assumption that fits common settings at 3.6 GHz. Sources: 3GPP TS 38.306 and 38.101-1; own calculation.</figcaption></figure>
On the ordinary day of this model, with two layers, a good signal and six people sharing, 85 megabits a second are left, 5 per cent of the brochure<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>. Every factor in the brochure is possible, and they almost never meet.

What do people measure? In the first half of 2026 the middle value of all Speedtest results on phones was 263 megabits a second at Telekom, 71 at Vodafone, 53 at O2 and 48 at 1&1<sup class="oil-ref tb-ref"><a href="#r-nookla" title="Speedtest Awards Germany, Q1 and Q2 2026">[Ookla, first half of 2026]</a></sup>. The large contracts of Telekom and Vodafone state an estimated maximum of 300<sup class="oil-ref tb-ref"><a href="#r-ntk" title="Produktinformationsblatt MagentaMobil Data M Flex">[Telekom product sheet 2026]</a></sup><sup class="oil-ref tb-ref"><a href="#r-nvf" title="Produktinformationsblatt Vodafone Mobil XL">[Vodafone product sheet 2026]</a></sup>.

<figure class="lr-fig" id="radio-speeds" data-lr="n_charts:speeds" markdown="0"><header><span class="lr-title">Promised and measured</span><span class="lr-kind">chart</span></header><div class="lr-stage" style="min-height:300px"></div><figcaption>Median download speed in megabits a second, first half of 2026, 3.6 million tests in all. The top bar, at 300, is the estimated maximum in the product sheets of large contracts at Telekom and Vodafone. Only people who start a test are counted, and cheaper contracts are often limited. Sources: Ookla, Telekom, Vodafone.</figcaption></figure>
The regulator runs its own test and is cautious with it. In the year to September 2025 it counted 766,838 valid mobile measurements. It publishes no middle value, because people who measure are no fair sample<sup class="oil-ref tb-ref"><a href="#r-nbbm" title="Breitbandmessung, annual report 2024/2025">[Breitbandmessung 2024/25]</a></sup>. It does say that 5G gave clearly higher speeds than 4G, and that a landline answers faster than both.

### What 5G is, and what it still owes

**5G** is often a mixture. Most sites called 5G share their frequencies with 4G (82 per cent of 5G-capable base stations at the end of 2025), and many still lean on the 4G core<sup class="oil-ref tb-ref"><a href="#r-cjb" title="Jahresbericht Telekommunikation 2025">[Bundesnetzagentur 2026]</a></sup>. **Standalone** means that the core is 5G too. Only then do the promised short delays and reserved lanes, called **slices**, become possible. A slice is a part of the network with its own guarantees. Telekom uses one for gamers and one for live television pictures<sup class="oil-ref tb-ref"><a href="#r-nslice" title="From 5G standalone to 5G Advanced">[Telekom 2025]</a></sup>.

The gain in delay is small so far. In German tests at the end of 2025 the median round trip was 33 milliseconds with the new core and 37 without. Only 2.8 per cent of Europe's 5G tests ran on a standalone network at all, against 29.9 per cent in North America<sup class="oil-ref tb-ref"><a href="#r-nsa" title="5G SA and 5G Advanced, 2026 report">[Ookla and Omdia 2026]</a></sup>. Worldwide almost 100 of 390 operators with 5G had launched it by November 2026<sup class="oil-ref tb-ref"><a href="#r-cemr" title="Ericsson Mobility Report November 2026, press release">[Ericsson, Nov 2026]</a></sup>.

**6G** is being written now. The ITU, the UN body for radio, gave it a list of 15 abilities in 2023. Among them are peak rates of 50 to 200 gigabits a second as examples, and two that are new in kind: the network should notice objects by their echoes, as [a radar](#radar) does, and have room for computing<sup class="oil-ref tb-ref"><a href="#r-n6g" title="Framework and objectives for IMT-2030">[ITU-R M.2160]</a></sup>. The first set of specifications is due at the end of 2028<sup class="oil-ref tb-ref"><a href="#r-c6g" title="3GPP approves timelines for Release 21">[ComSoc 2026]</a></sup>, and first networks are expected around 2030. Ericsson, which wants to sell them, forecasts 590 million 6G subscriptions by the end of 2032<sup class="oil-ref tb-ref"><a href="#r-cemr" title="Ericsson Mobility Report November 2026, press release">[Ericsson, Nov 2026]</a></sup>.

### Why old networks are switched off

Frequencies used by an old network are missing in the new one. Telekom and Vodafone ended **3G** on 30 June 2021, O2 by the end of that year<sup class="oil-ref tb-ref"><a href="#r-c3g" title="3G-Abschaltung: Was Telekom, Vodafone und Telefónica heute Nacht ändern">[ComputerBase 2021]</a></sup>. Hardly anybody noticed, because 4G was already better.

**2G** is harder. It is older, but it is the network of last resort and of machines. Telekom plans to end it on 30 June 2028, Vodafone by the end of September 2028, with critical machines served until the end of 2030, and O2 by the end of 2028<sup class="oil-ref tb-ref"><a href="#r-c2g" title="2G-Abschaltung">[2G switch-off]</a></sup>. Affected are:

- old mobile phones, and some newer ones that can use 4G for data but not for calls,
- emergency phones in lifts, alarm systems, older meters,
- **eCall**, the automatic emergency call built into cars, where it uses 2G or 3G. It will fall silent. The car remains legal and passes its inspection<sup class="oil-ref tb-ref"><a href="#r-c2g" title="2G-Abschaltung">[2G switch-off]</a></sup>.

{: .da-bridge}
Lifts and cars are a reminder that people are no longer the only ones on the air.

<h2 id="other-networks" data-rail="Other networks"><span class="num">31</span>The networks beside the public ones</h2>

**Machines** have been joining the network faster than people. At the end of 2025 there were 86.1 million SIM cards in German networks that belong to cars, meters, card terminals and sensors, after 62.8 million two years before<sup class="oil-ref tb-ref"><a href="#r-cjb" title="Jahresbericht Telekommunikation 2025">[Bundesnetzagentur 2026]</a></sup>. Two small relatives of 4G were made for them. **NB-IoT** uses a channel only one tile wide<sup class="oil-ref tb-ref"><a href="#r-c211" title="LTE: physical channels and modulation">[3GPP TS 36.211]</a></sup> and repeats each message many times, so that a water meter in a cellar gets through with a battery that lasts for years. **LTE-M** is somewhat faster and can move from mast to mast, which suits a parcel tracker.

Some users build a network of their own, because the public one is too crowded or too fragile for them.

| Network | For whom | Size | Why it is separate |
|---|---|---|---|
| BOS digital radio (TETRA) | police, fire brigades, ambulances | more than 5,000 base stations, 99.2 per cent of the area<sup class="oil-ref tb-ref"><a href="#r-bhib" title="Antwort auf Große Anfrage (digital radio of the security services)">[Bundestag 2026]</a></sup>; over a million devices in 2021<sup class="oil-ref tb-ref"><a href="#r-nbos" title="Eine Million Teilnehmer im BOS-Digitalfunknetz">[ESUT 2021]</a></sup> | calls to a whole group at the press of a button, phones that reach each other without a mast |
| GSM-R | railway | along the tracks | the driver, the signal box and the train control speak over it |
| Campus networks (5G) | factories, airports, universities, clinics | 484 licences at 3.7 to 3.8 GHz by November 2025<sup class="oil-ref tb-ref"><a href="#r-ncampus" title="Holders of local licences at 3.7 to 3.8 GHz">[Bundesnetzagentur, campus list]</a></sup> | guaranteed air for robots and vehicles, data stays on the site |
| 450 MHz network | electricity, gas and water suppliers | 1,000 sites, about 90 per cent of the area in October 2025<sup class="oil-ref tb-ref"><a href="#r-n450" title="450connect achieves 1,000 radio sites">[Critical Communications Review]</a></sup> | runs 72 hours without mains power, so it can help to bring the power back |

The railway's network shows what hangs on such a thing. In the night of 23 to 24 June 2026 GSM-R failed, and train traffic in the whole country was stopped for about two hours<sup class="oil-ref tb-ref"><a href="#r-nzdf" title="Bundesweiter Zugausfall: Jetzt erklärt die Bahn die Gründe">[ZDFheute 2026]</a></sup>. 2,586 trains were affected<sup class="oil-ref tb-ref"><a href="#r-nbahn" title="Failure of the railway radio in June 2026">[Bundestag, hib 715/2026]</a></sup>. A switch had been replaced, a software error followed, and the twin system that should have taken over did not do so by itself<sup class="oil-ref tb-ref"><a href="#r-nvde" title="Modernisierung des Bahnfunks">[VDE 2026]</a></sup>. It is the same pattern as in the three failures of the core. GSM-R is a child of 2G. Its successor, FRMCS, is built on 5G. Test lines started in 2026, the main corridors are planned for 2028 to 2032 and the whole country by 2035<sup class="oil-ref tb-ref"><a href="#r-nvde" title="Modernisierung des Bahnfunks">[VDE 2026]</a></sup>.

{: .da-bridge}
Public or private, all these networks end in the same piece of equipment, a pole with antennas on it. The next part takes one apart.

<p class="da-part">Part V<strong>The masts</strong></p>

<h2 id="tower" data-rail="The mast"><span class="num">32</span>What is on the mast</h2>

A mast is how a network uses the same slice of spectrum once more. Everything on it serves that purpose: the height, the tilt, the three directions, the modest power. People say "tower", but in towns most sites are roofs. Either way the parts are the same. The drawing takes one apart from the top down.

<figure class="lr-fig" id="radio-mast" data-lr="mast" markdown="0"><header><span class="lr-title">A mobile mast, part by part</span><span class="lr-kind">step by step</span></header><div class="lr-stage" style="min-height:560px"></div><figcaption>Next goes from part to part: the lit part is the one the text is about. Shapes follow common lattice masts with three sectors; the mast is shortened, the parts at the top are drawn larger than life so that they can be seen. Source: own drawing.</figcaption></figure>
Follow the signal of your phone. It arrives at one of the tall panels with perhaps a millionth of a millionth of a watt. A **radio unit** behind the panel strengthens it and turns it into numbers. The numbers run down the mast through a glass fibre to the **baseband unit**, a computer in the cabinet, which removes the echoes and repairs the errors. What is left goes on through the ground to the core. The answer takes the same way back and leaves the panel as a wave again.

The power behind that wave is smaller than most people expect. The standard model for planning a 4G cell assumes 20 watts for a narrow channel and 40 watts for a channel of 10 to 20 megahertz, from an antenna 30 metres above the ground in town and 45 in the country<sup class="oil-ref tb-ref"><a href="#r-c942" title="LTE: radio frequency system scenarios">[3GPP TR 36.942]</a></sup>. With two or four transmitters per sector, 40 to 80 watts per channel are common. That is an old light bulb. It is enough because the antenna is a mirror. It squeezes the power into a flat beam, about 32 times stronger in its main direction than if it went out evenly (15 decibels<sup class="oil-ref tb-ref"><a href="#r-c942" title="LTE: radio frequency system scenarios">[3GPP TR 36.942]</a></sup>). In that beam it looks like a source of 1,300 watts<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>. From the side or below there is little.

Only a small part of the electricity leaves the antenna as radio. The rest becomes heat in the amplifiers, the computers and the cooling.

**The way back** from the mast to the network is called **backhaul**. At the end of 2025 about 60 per cent of antenna sites in Germany were on glass fibre and about 41 per cent on a microwave link, the round drum on many masts. Some have both, so the sum is above 100<sup class="oil-ref tb-ref"><a href="#r-cjb" title="Jahresbericht Telekommunikation 2025">[Bundesnetzagentur 2026]</a></sup>.

{: .da-bridge}
The drawing shows a steel mast in a field. Most antennas in towns hang somewhere else.

<h2 id="kinds" data-rail="Kinds of mast"><span class="num">33</span>Where an antenna can stand</h2>

An antenna wants one thing, a free view over the roofs and trees around it. How it gets up there matters little to the phone. So the network uses whatever is high already, and builds only where nothing is.

<figure class="lr-fig" id="radio-kinds" data-lr="m_kinds" markdown="0"><header><span class="lr-title">Eight ways to get an antenna up, at one scale</span><span class="lr-kind">compare</span></header><div class="lr-stage" style="min-height:400px"></div><figcaption>Choose a kind. Lattice mast, pole and roof are drawn at the middle height of the phone masts mapped on OpenStreetMap; the other five are examples of their kind, without a count behind them. Source: OpenStreetMap contributors (ODbL), own count, 1 January 2027; Deutsche Telekom; own drawing.</figcaption></figure>
About half of Telekom's masts are steel lattice, the other half concrete<sup class="oil-ref tb-ref"><a href="#r-mtkmast" title="Eine Reise zu den unterschiedlichen Mobilfunk-Masten">[Telekom, kinds of mast]</a></sup>. The concrete is spun in a round mould until it is dense, a German technique more than a hundred years old. Both send equally well. The lorry decides: concrete comes in long, heavy pieces that need a good road, steel bars can be carried up a forest track<sup class="oil-ref tb-ref"><a href="#r-mtkmast" title="Eine Reise zu den unterschiedlichen Mobilfunk-Masten">[Telekom, kinds of mast]</a></sup>. Simple steel tubes are used only for small masts of about ten metres, because they sway<sup class="oil-ref tb-ref"><a href="#r-mtkmast" title="Eine Reise zu den unterschiedlichen Mobilfunk-Masten">[Telekom, kinds of mast]</a></sup>.

Telekom says that most of its masts are 30 to 40 metres high<sup class="oil-ref tb-ref"><a href="#r-mtkmast" title="Eine Reise zu den unterschiedlichen Mobilfunk-Masten">[Telekom, kinds of mast]</a></sup>. My count on OpenStreetMap agrees roughly. For 3,880 phone masts somebody has entered a height. The middle value is 40 metres, and eight out of ten lie between 15 and 63<sup class="oil-ref tb-ref"><a href="#r-mosm" title="Masts, towers and antennas in Germany, read through the Overpass API and counted with 35_osm.py">[OpenStreetMap, own count]</a></sup>. Higher is better in the country and worse in town. A high antenna is heard far away, and in town the next mast, a few streets on, uses the same frequencies.

Some antennas are hidden. In Eggesin, a small town near the Polish border, one sits in the church tower behind wooden slats<sup class="oil-ref tb-ref"><a href="#r-megg" title="Funksignale aus dem Eggesiner Gotteshaus">[Nordkurier 2019]</a></sup>. Wood lets most of the signal through, metal would stop it. In tunnels no antenna sees far, so a cable does the work. It has slots in its metal skin and leaks a little signal along its whole length<sup class="oil-ref tb-ref"><a href="#r-mleaky" title="Leaky feeder">[Wikipedia, leaky feeder]</a></sup>.

Sharing is normal as well. On about half of the masts of Telekom's tower company the antennas of competitors hang beside those of Telekom<sup class="oil-ref tb-ref"><a href="#r-mtkmast" title="Eine Reise zu den unterschiedlichen Mobilfunk-Masten">[Telekom, kinds of mast]</a></sup>. Each has its own panels, radio units and computers. Only the steel, the power line and the fence are common.

{: .da-bridge}
On every one of them hangs the same tall, narrow box. Its shape has a reason.

<h2 id="beam" data-rail="Aiming the signal"><span class="num">34</span>Why the panel is tall, and how it aims</h2>

Open the grey box and you find no single antenna. You find a column of small ones, one above the other, each about half a wavelength from the next. At 800 megahertz half a wavelength is 19 centimetres, and in practice the gap is somewhat larger. Eight of them make a panel of about two and a half metres<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>.

All of them send the same signal at the same instant. Straight ahead the eight waves arrive in step and add up. Above and below, each has a slightly different way to go, they fall out of step, and most of the signal cancels. So a **tall** column makes a **flat** beam. The rule: an antenna that is large in one direction makes a beam that is narrow in that direction. The box is narrow from side to side because the beam should be wide from side to side, to cover a third of the circle.

A flat beam that leaves a mast horizontally passes over everybody's head and ends in the next cell. Therefore it is pointed down by a few degrees, the **tilt**.

<figure class="lr-fig" id="radio-tilt" data-lr="m_array:tilt" markdown="0"><header><span class="lr-title">A few degrees decide where the cell ends</span><span class="lr-kind">try it</span></header><div class="lr-stage" style="min-height:480px"></div><figcaption>Side view. Upper part: the beam of a column of small antennas. Lower part: the strength on the ground, for every distance from the mast, in decibels. Change the tilt and the number of rows and watch the edge of the cell. Calculated for 800 MHz, rows 0.8 wavelengths apart, and the usual loss over open country. Source: own calculation.</figcaption></figure>
From a mast of 30 metres, a beam tilted by 6 degrees meets the ground at 270 metres, one of 3 degrees at 540 and one of 2 degrees at 820<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>. A single degree moves the edge of a cell by hundreds of metres. In modern panels nobody has to climb for it: small motors change the delays between the rows, and the beam bends down while the box hangs still.

### Sixty-four small transmitters

An ordinary panel makes one wide beam and leaves it where it is. Everybody in the sector gets the same. For 5G on the fast bands the idea was taken further. The panel is a field of many small transmitters, for example 64, and each can be given its own delay, in every thousandth of a second anew. The section on [sharing the air](#share-air) showed that such a row makes a beam. Here you can aim it.

<figure class="lr-fig" id="radio-array" data-lr="m_array" markdown="0"><header><span class="lr-title">Aim the beam, then serve two people at once</span><span class="lr-kind">try it</span></header><div class="lr-stage" style="min-height:560px"></div><figcaption>View from above. The pink bars show how long each small transmitter waits. Move the phone, add transmitters, then switch to two phones. The pattern is calculated for antennas half a wavelength apart at 3.6 GHz. In the second view each transmitter sends a mixture, chosen so that either phone gets its own signal and nothing of the other. Echoes are left out. Source: own calculation.</figcaption></figure>
The delays are tiny. For a phone 25 degrees to the side, each of eight transmitters waits 59 picoseconds longer than its neighbour<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>. In that time light covers less than two centimetres. The eight waves arrive in step, and the signal is eight times stronger than if the same power had left through a single one. With 64 it is 64 times.

The second view is the real gain. The panel sends to two people **at the same moment on the same frequency**. Each transmitter sends the sum of two signals with different delays. The sums are chosen so that the signal for A cancels where B stands, and the other way round. A piece of air that could carry one video now carries two. This is called **massive MIMO**, and good panels do it with many people at once. In a benchmark in a live 5G network in Seoul, panels with 64 transmitters beat those with 32 by a clear margin, and the gain grew with the load<sup class="oil-ref tb-ref"><a href="#r-csrg" title="Massive MIMO radios benchmark in Seoul">[Signals Research via RCR 2025]</a></sup>.

Push the two phones close together and the trick fails. The beams merge, and to keep them apart the panel has to waste most of its power. People who stand side by side have to take turns.

How does the panel know where you are? It does not need to. Your phone sends a short known pattern, every small antenna receives it a little earlier or later, and the panel answers with the same differences in reverse. This works best where both directions use the same frequency and take turns, as they do on the 5G band at 3.6 gigahertz.

{: .da-bridge}
Beams divide the air within one cell. The larger gain comes from having many cells.

<h2 id="cell" data-rail="Cells"><span class="num">35</span>Why the country is cut into cells</h2>

One strong mast for a large area can use its frequencies only once, like the [giant mast](#air-again) from before. That was the state of the art until the 1970s.

The way out was written down at Bell Labs in December 1947<sup class="oil-ref tb-ref"><a href="#r-ccell" title="Cellular network">[Wikipedia, cellular network]</a></sup>. Use many weak masts. Each serves a small patch, a **cell**. Far enough away the signal has faded and the same frequency can be used again for somebody else. Capacity then depends on the number of masts, and that can grow.

Plans draw cells as **hexagons**, because hexagons tile a surface without gaps and come close to circles. Real cells look like ink blots. The map shows how far apart the drawing and the town are.

<figure class="lr-fig" id="radio-town" data-lr="m_town" markdown="0"><header><span class="lr-title">Two towns cut up by their masts</span><span class="lr-kind">map</span></header><div class="lr-stage" style="min-height:620px"></div><figcaption>Every dot is a place with phone antennas that volunteers have mapped. The lines lie halfway between neighbours, so each patch is the ground closer to this place than to any other. The textbook view puts the same number of places on a regular grid. All operators together; hills, houses and sectors are left out. Hamburg is mapped well, Tübingen only in part. Source: OpenStreetMap contributors (ODbL), own calculation, 1 January 2027.</figcaption></figure>
In the middle of Hamburg I count 306 places on 84 square kilometres<sup class="oil-ref tb-ref"><a href="#r-mosm" title="Masts, towers and antennas in Germany, read through the Overpass API and counted with 35_osm.py">[OpenStreetMap, own count]</a></sup>. Half of them have a neighbour within 208 metres. The smallest patch is about one hectare, a football pitch and a half, and the largest 260. The middle one has 18. The antennas crowd where people crowd, around the station and the shopping streets, and thin out along the river and the parks. Three networks share these places, so one operator's cells are larger than the patches.

Tübingen looks emptier than it is. Volunteers have entered only eight places in the picture. The regulator's own map, the [EMF map](https://www.bundesnetzagentur.de/emf-karte), shows more<sup class="oil-ref tb-ref"><a href="#r-memf" title="EMF-Karte: every certified transmitter site with its safety distances">[EMF map]</a></sup>. I come back to this gap [below](#towers-map).

Even this map flatters. A hill, a river or a row of houses pushes the real border by hundreds of metres. And one mast usually makes three cells, since its three antennas each cover a third of the circle, 120 degrees<sup class="oil-ref tb-ref"><a href="#r-cizmf" title="Mobilfunk: Infrastruktur und Technik">[IZMF 2020]</a></sup>.

Early networks gave neighbouring cells different frequencies, like a map on which no two neighbours share a colour. In 4G and 5G every cell uses all frequencies. The price is noise at the borders, and it takes a lot of computing to live with it.

| Kind of cell | Reach | Where |
|---|---|---|
| Large rural cell | up to about 10 km | low frequencies, high masts |
| Town cell | a few hundred metres | roofs |
| Small cell | 50 to 150 m, under 10 W effective power | lamp posts, bus stops, stations |

The reaches are from the German industry's information centre<sup class="oil-ref tb-ref"><a href="#r-cizmf" title="Mobilfunk: Infrastruktur und Technik">[IZMF 2020]</a></sup>, the power limit from the regulator<sup class="oil-ref tb-ref"><a href="#r-csmall" title="Elektromagnetische Felder: site certificate and small cells">[Bundesnetzagentur EMF]</a></sup>. At the end of 2025 there were small cells at 3,464 places in Germany<sup class="oil-ref tb-ref"><a href="#r-cjb" title="Jahresbericht Telekommunikation 2025">[Bundesnetzagentur 2026]</a></sup>.

### Handover: changing masts in a moving train

A train at 300 kilometres an hour covers 83 metres a second. If the masts stand two kilometres apart, it needs a new one every 24 seconds<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>, and the call must survive. The phone measures the neighbours all the time and reports. The network decides. Drag the train and see when it does.

<figure class="lr-fig" id="radio-handover" data-lr="handover" markdown="0"><header><span class="lr-title">The call moves to the next mast</span><span class="lr-kind">try it</span></header><div class="lr-stage" style="min-height:400px"></div><figcaption>Move the train. The curves are the signal each mast delivers, from a standard formula for path loss (falls by 38 dB for every tenfold distance). The change comes only when the new mast is better by the margin you set. Own calculation; the interruption is from drive tests by Aalborg University and Nokia.</figcaption></figure>
The margin looks like hesitation. Without it, a phone on the border would jump back and forth with every flicker of the signal. On this track a margin of 4 decibels still gives three changes on one trip, and 6 give a single one. In drive tests around a Danish city the gap in the data was 24 to 29 milliseconds on average, with single cases above 100<sup class="oil-ref tb-ref"><a href="#r-cho" title="Mobility performance in slow and high speed LTE real scenarios">[Aalborg University]</a></sup>. One packet of voice is 20 milliseconds, so you lose a fraction of a syllable. The train itself is a harder problem: its metal body and coated windows swallow much of the signal.

{: .da-bridge}
Handover explains why you can move. The next question is how so many can talk at once.

<h2 id="crowd" data-rail="A full stadium"><span class="num">36</span>How can 70,000 people call at once?</h2>

All phones in a cell share the same air. They do not disturb each other because the network cuts frequency and time into small tiles and gives each tile to one phone.

In 4G a tile is called a **resource block**. It is 180 kilohertz wide and lasts half a millisecond<sup class="oil-ref tb-ref"><a href="#r-c211" title="LTE: physical channels and modulation">[3GPP TS 36.211]</a></sup>. Blocks are handed out in pairs, so the smallest portion is 180 kilohertz for one millisecond. A channel of 20 megahertz has 100 blocks side by side<sup class="oil-ref tb-ref"><a href="#r-crb" title="Scheduling of voice in LTE, with the table of resource blocks per bandwidth">[Tabany and Guy 2017]</a></sup>. In 5G the usual tile on the fast bands is twice as wide and half as long, 360 kilohertz for half a millisecond<sup class="oil-ref tb-ref"><a href="#r-c38" title="5G NR: physical channels and modulation">[3GPP TS 38.211]</a></sup>.

The **scheduler**, a program in the base station, decides a thousand times a second who gets which tiles. It knows how well each phone hears the mast, who has waited how long, and who is on a call.

<figure class="lr-fig" id="radio-grid" data-lr="grid" markdown="0"><header><span class="lr-title">Twenty milliseconds of air</span><span class="lr-kind">try it</span></header><div class="lr-stage" style="min-height:430px"></div><figcaption>One column is a thousandth of a second, one row 180 kHz. Add calls and videos and watch the scheduler fill the tiles. A voice packet needs about two tiles every 20 ms, videos share whatever is left (at an assumed 3 bits per second and hertz). Simplified: signalling and repeats are left out. Own calculation.</figcaption></figure>
### The sum

Take one megahertz. It holds five blocks side by side, and 20 milliseconds hold 20 of them in a row: 100 tiles. In good conditions a voice packet fits into two. So one megahertz carries about **50 calls**<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>. A doctoral thesis in Aachen simulated this in detail, with interference from neighbours, and found 41 to 48 calls per megahertz and cell<sup class="oil-ref tb-ref"><a href="#r-crwth" title="VoIP performance of LTE networks: VoLTE versus OTT (PhD thesis, abstract)">[RWTH Aachen 2015]</a></sup>. I use 45.

- An ordinary mast, one channel of 20 megahertz, three sectors: 45 × 20 × 3 = **2,700 calls** at a time.
- A stadium with 14 sectors and 60 megahertz in each direction: 45 × 60 × 14 = **37,800 calls**, in one operator's network. Three such networks together: 113,400. The 14 is what Telekom built in Leverkusen (below); the 60 megahertz is my assumption.

So 70,000 calls at once do fit, about 23,000 in each of the three networks, in a stadium that was built for it, as long as nobody does anything else. With three ordinary masts, one per operator, there is room for only 8,100. The number of sectors does the work. In Leverkusen Telekom hung 41 antennas over the stands in the summer of 2026 and cut the ground, where more than 30,000 phones log on during a sold-out match, into 14 sectors<sup class="oil-ref tb-ref"><a href="#r-cbay" title="41 neue Antennen für die BayArena">[Telekom, BayArena 2026]</a></sup>.

<figure class="lr-fig" id="radio-stadium" data-lr="stadium" markdown="0"><header><span class="lr-title">Who gets through?</span><span class="lr-kind">try it</span></header><div class="lr-stage" style="min-height:520px"></div><figcaption>Each dot stands for 100 spectators. Calls possible = 45 per MHz and sector × MHz × sectors × three networks × the share of the air left for voice. The figure starts with ordinary masts (20 MHz, three sectors each: 8,100 calls); Everybody calls switches to the stadium (60 MHz, 14 sectors: 113,400). Own calculation with the Aachen figure; that is a ceiling for the radio, real equipment may limit earlier, and sectors that overlap disturb each other.</figcaption></figure>
In normal life far fewer people call. A planning exercise at the Swedish university KTH reckons with 25 thousandths of a line per person in the busiest hour<sup class="oil-ref tb-ref"><a href="#r-ckth" title="Exercise: dimensioning of data and voice capacity">[KTH]</a></sup>, meaning that at any moment one person in 40 is on the phone. For 70,000 people that is 1,750 calls. Across Germany people spoke for 131.6 billion minutes from mobile phones in 2025<sup class="oil-ref tb-ref"><a href="#r-cjb" title="Jahresbericht Telekommunikation 2025">[Bundesnetzagentur 2026]</a></sup>. Spread evenly, that is about 250,000 calls at any moment, fewer than three per antenna site<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>.

### Why it still fails

**Pictures fill the air.** A call needs around 20 kilobits a second. Uploading a video at 5 megabits a second takes as much as 250 calls<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>. After a goal, thousands do it in the same minute. Voice goes first, but messages and pictures wait.

**Everybody knocks at the same second.** Before a phone is given a tile it must send a first short burst. A cell offers 64 different ones at a time<sup class="oil-ref tb-ref"><a href="#r-c211" title="LTE: physical channels and modulation">[3GPP TS 36.211]</a></sup>. With, say, 100 such moments a second that is 6,400 slots. If phones choose at random, at most 37 per cent can be used without collision, about 2,350 a second<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>. When 8,000 people under one antenna press call together, most collide, try again, and collide again. The queue at the door is full while the hall is half empty.

**New Year's Eve** joins both. Between midnight and one o'clock Telekom counted almost 20 times as many calls as usual for that hour. In the whole night there were twelve million, against five million on a normal night<sup class="oil-ref tb-ref"><a href="#r-csil" title="Silvesterbilanz: Mehr Daten und viele Telefonate">[Telekom, New Year 2026]</a></sup>. That hour alone works out at about 1,600 calls a second<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>. O2 saw 21,000 gigabytes of uploads in the quarter of an hour before midnight and 55,000 in the one after<sup class="oil-ref tb-ref"><a href="#r-csilv" title="Vodafone jubelt: Noch nie dagewesen">[inside digital, New Year]</a></sup>. The networks bear it far better than they did in the days of the SMS.

### What operators do before a big event

They build a small town's network and take it down again. The Munich Oktoberfest of 2026 is well documented. For 16 days Telekom added 14 sites to the ones around the ground, four inside the beer tents and ten on the open ground. It used an extra band at 1,500 megahertz there for the first time, laid two lines of 10 gigabits a second, and kept a crew on the spot in a container<sup class="oil-ref tb-ref"><a href="#r-mokt" title="Telekom macht Festgelände fit für Rekord-Wiesn">[Telekom, Oktoberfest 2026]</a></sup>. O2 put up 21 extra sites with 51 pieces of radio equipment, some of it inside street lamps<sup class="oil-ref tb-ref"><a href="#r-mokt3" title="Oktoberfest 2026: Wir bauen ein eigenes Mobilfunknetz für die Wiesn">[O2, Oktoberfest 2026]</a></sup>.

The reason is in the traffic. Telekom's network alone carried 449,000 gigabytes from the festival, half as much again as the year before, and more than half of it over 5G<sup class="oil-ref tb-ref"><a href="#r-mokt2" title="Oktoberfest: Daten-Boom im Telekom-Netz">[Telekom, Oct 2026]</a></sup>. No beam and no clever scheduler makes up for that. It needs more sectors, each serving fewer people.

Most events are smaller, and for them the mast comes on wheels. Telekom set up 191 mobile sites at 98 events in 2025<sup class="oil-ref tb-ref"><a href="#r-cins" title="So lief der Netzausbau von Telekom, Vodafone und O2 wirklich">[inside digital 2026]</a></sup>.

{: .da-bridge}
After two weeks the festival ground is an empty field again. Where do the antennas stand on ordinary days?

<h2 id="towers-map" data-rail="Germany's masts"><span class="num">37</span>Where are the phone masts?</h2>

There is an official answer and an open one. The official one is the regulator's [EMF map](https://www.bundesnetzagentur.de/emf-karte). Every transmitter site with a certificate is on it, with the height of each antenna, its direction and its safety distance<sup class="oil-ref tb-ref"><a href="#r-memf" title="EMF-Karte: every certified transmitter site with its safety distances">[EMF map]</a></sup>. If you want to know what stands on the roof across your street, look there. It is made for looking up single places, one at a time.

The open answer is OpenStreetMap, the map that volunteers draw. I took every mast, tower and antenna in Germany from it on 1 January 2027, and merged what stands within 15 metres of each other<sup class="oil-ref tb-ref"><a href="#r-mosm" title="Masts, towers and antennas in Germany, read through the Overpass API and counted with 35_osm.py">[OpenStreetMap, own count]</a></sup>.

<figure class="lr-fig" id="radio-masts-map" data-lr="m_map" markdown="0"><header><span class="lr-title">14,862 mapped phone masts, and the squares where a network is missing</span><span class="lr-kind">map</span></header><div class="lr-stage" style="min-height:720px"></div><figcaption>Zoom in, or jump to a place, and tap a dot for its height and kind. Masts: places that volunteers have marked as used for mobile phones, far from all that exist; the chips also show 17,100 radio masts whose use nobody has entered. Missing networks: number of the three large networks with 4G or 5G in each square, end of June 2026, as reported by the operators; the darkest squares have none. Grey lines are motorways. Sources: OpenStreetMap contributors (ODbL), own count, 1 January 2027; © Bundesnetzagentur, Mobilfunk-Monitoring; outlines © BKG, dl-de/by-2-0.</figcaption></figure>
**What the map does not know.** It shows 14,862 places marked as phone masts. The regulator had certified 73,095 places at the start of 2025<sup class="oil-ref tb-ref"><a href="#r-cemf" title="Statistik zu standortbescheinigungspflichtigen Funkanlagenstandorten">[Site certificates 2025]</a></sup>. So volunteers have marked about one in five, at best<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>. Another 17,100 radio masts are drawn without a word about their use. Many of them will carry phone antennas, others belong to the police, the railway or radio amateurs.

The gaps lie in the mapping. Hamburg has 750 marked places. Berlin, with more land and twice the people, has 225. No network is built like that, so Hamburg must have the busier mappers. Roofs are missed most, because nobody sees them from the street: of the marked places, 11,114 are masts or towers of their own (or of no recorded kind) and only 3,748 stand on a roof, a chimney or another building<sup class="oil-ref tb-ref"><a href="#r-mosm" title="Masts, towers and antennas in Germany, read through the Overpass API and counted with 35_osm.py">[OpenStreetMap, own count]</a></sup>. So the map is good for patterns and bad for counting. One pattern stands out when you zoom in: strings of dots along the motorways. Every fifth mapped mast stands within a kilometre of one, on 7 per cent of the country's ground<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>.

How many masts are there, then? It depends on what is counted, and the official numbers differ for good reasons.

| What is counted | Number | Date |
|---|---:|---|
| Places with a site certificate from the regulator<sup class="oil-ref tb-ref"><a href="#r-cemf" title="Statistik zu standortbescheinigungspflichtigen Funkanlagenstandorten">[Site certificates 2025]</a></sup> | 73,095 | 1 Jan 2025 |
| Antenna sites, a shared one counted once per operator<sup class="oil-ref tb-ref"><a href="#r-cjb" title="Jahresbericht Telekommunikation 2025">[Bundesnetzagentur 2026]</a></sup> | 93,395 | end of 2025 |
| Base stations, one per site and generation<sup class="oil-ref tb-ref"><a href="#r-cjb" title="Jahresbericht Telekommunikation 2025">[Bundesnetzagentur 2026]</a></sup> | 238,820 | end of 2025 |
| Small cells, places<sup class="oil-ref tb-ref"><a href="#r-cjb" title="Jahresbericht Telekommunikation 2025">[Bundesnetzagentur 2026]</a></sup> | 3,464 | end of 2025 |

Spread evenly, the certified places would give one for every five square kilometres and one for every 1,140 people<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>.

<figure class="lr-fig" id="radio-stations" data-lr="charts30:stations" markdown="0"><header><span class="lr-title">Base stations in Germany by generation</span><span class="lr-kind">chart</span></header><div class="lr-stage" style="min-height:420px"></div><figcaption>Number at the end of each year. A site with 2G, 4G and 5G counts three times. Source: Bundesnetzagentur, Jahresbericht Telekommunikation 2025.</figcaption></figure>
By operator, in their own numbers for the end of 2025: Telekom 36,450 sites, O2 29,000, Vodafone more than 27,000, 1&1 around 2,000<sup class="oil-ref tb-ref"><a href="#r-cins" title="So lief der Netzausbau von Telekom, Vodafone und O2 wirklich">[inside digital 2026]</a></sup>.

{: .da-bridge}
Switch the map to the missing networks. The dark squares sit in hills and forests. The next figure shows why.

<h2 id="valley" data-rail="Why your valley has nothing"><span class="num">38</span>Why your valley has nothing</h2>

A mast reaches as far as it can see, and a little further. What it cannot see, it reaches badly. Below is real ground: 17 by 13 kilometres of the Swabian Alb south of Reutlingen, a high plain cut by deep valleys, with heights from 352 to 867 metres<sup class="oil-ref tb-ref"><a href="#r-mdem" title="Copernicus DEM GLO-30, heights of the surface on a grid of 30 m, © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018">[Copernicus DEM]</a></sup>. One mast of 30 metres stands on the plain. The phone is in Honau, in the valley, 1.3 kilometres away.

<figure class="lr-fig" id="radio-plan" data-lr="m_plan" markdown="0"><header><span class="lr-title">Put up a mast and see what it reaches</span><span class="lr-kind">try it</span></header><div class="lr-stage" style="min-height:760px"></div><figcaption>Drag the mast and the phone. The cut below the map runs from the best mast to the phone. Fill the map lets the computer add masts until about 95 per cent of the ground has a signal. The second view shows the real network. Assumed: 40 W on 10 MHz, 15 dB gain from the antenna, a phone 1.5 m above ground that needs −109 dBm, with 4 dB in reserve. Left out: trees, houses, reflections, the weak way back from the phone, and disturbance by other cells. Sources: Copernicus DEM © DLR and Airbus, provided by the European Union and ESA; formulas of 3GPP and ITU; © Bundesnetzagentur, June 2026; OpenStreetMap contributors (ODbL); own calculation.</figcaption></figure>
With this one mast, 41 of 231 square kilometres have a signal, less than a fifth of the map<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>. Honau has none, although the mast is close enough to walk to.

Two things weaken the signal. The first is **distance**. In open country the standard model takes away 103 decibels over the 1.3 kilometres<sup class="oil-ref tb-ref"><a href="#r-m901" title="Study on channel model for frequencies from 0.5 to 100 GHz: rural macro cell and loss through buildings">[3GPP TR 38.901]</a></sup>. That alone would be harmless. The second is the **hill**. Where the edge of the plain cuts off the view, the wave has to bend down over it. Physics allows this, at a price. The price depends on how far the edge sticks up into the line of sight, measured in the units of the wavelength. Engineers write it as one number, $$v$$, and the loss in decibels is<sup class="oil-ref tb-ref"><a href="#r-m526" title="Propagation by diffraction: knife edge and Bullington method">[ITU-R P.526]</a></sup>

$$J = 6.9 + 20 \log_{10}\left(\sqrt{(v-0.1)^2+1} + v - 0.1\right)$$

For the path to Honau $$v$$ is 20, and the formula gives 39 decibels. The method adds another 10, because real country is rougher than a single edge. Together the hill takes 49 decibels, so a hundred-thousandth of the signal is left<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>. The phone would need 13 decibels more than it gets.

Now try three things.

**Change the band.** Low frequencies have long waves, lose less on the way and bend more easily. With masts of 30 metres, covering 95 per cent of this ground takes 8 masts at 700 megahertz, 12 at 1,800 and 16 at 3,600<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>. This is why the low bands are called coverage bands.

**Go indoors.** Modern windows are coated with a thin layer of metal that keeps the heat in, and radio out. For such a house the standard loss is 18 decibels at 700 megahertz and 27 at 3,600<sup class="oil-ref tb-ref"><a href="#r-m901" title="Study on channel model for frequencies from 0.5 to 100 GHz: rural macro cell and loss through buildings">[3GPP TR 38.901]</a></sup>. To serve people in such houses everywhere on the map, 17 masts are needed at 700 megahertz and 27 at 1,800. At 3,600 even 60 do not reach the 95 per cent<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>.

**Raise the mast.** From 30 to 50 metres saves one to three masts out of sixteen, no more. Better to put a second mast into the valley. That is the button "Mast where the phone is", and it is what really happens: a place behind a hill needs a mast of its own, even if it is a single village.

### How good is this calculation?

I tested it against the real network. OpenStreetMap shows eleven phone masts in this frame. I let all eleven send at 700 megahertz, from 30 metres where no height is entered, and compared the result with the regulator's map. Where the regulator lists three networks, my sum finds a signal on 91 per cent of the ground. Where it lists none, my sum still finds one on 42 per cent<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>. So it gets the good places right and is far too kind to the bad ones. Most ground without a signal in Germany is forest (next section), and trees are missing from my sum. Operators calculate with trees, houses and the true power of every antenna, and then drive out to measure.

The real network fills the frame better than one would think from my numbers. In 2.4 per cent of the squares there is no 4G or 5G at all, in 81.2 per cent all three networks are there<sup class="oil-ref tb-ref"><a href="#r-mnet" title="Geodata of broadband mobile coverage, number of networks per square of 100 m">[Coverage raster, June 2026]</a></sup>.

{: .da-bridge}
One valley is a sum. The whole country is a list of obligations, and somebody has to check them.

<h2 id="gaps" data-rail="The missing signal"><span class="num">39</span>What is missing, and who has to fix it</h2>

The regulator asks operators for the signal strength in every square of 100 by 100 metres, outdoors, 1.5 metres above ground<sup class="oil-ref tb-ref"><a href="#r-cmon" title="Auswertung Mobilfunk-Monitoring, table down to municipalities">[Mobilfunk-Monitoring 2026]</a></sup>. A square counts as served if the operator's computer expects at least −109 dBm there<sup class="oil-ref tb-ref"><a href="#r-mpar" title="Parametervorgabe für das Mobilfunk-Monitoring">[Monitoring parameters 2024]</a></sup>. That is 13 millionths of a billionth of a watt, and it is enough for about 2 megabits a second. A **white spot** has neither 4G nor 5G from anybody. A **grey spot** has it from at least one but not from all three.

<figure class="lr-fig" id="radio-coverage" data-lr="cover" markdown="0"><header><span class="lr-title">Mobile coverage in the 400 German districts</span><span class="lr-kind">map</span></header><div class="lr-stage" style="min-height:640px"></div><figcaption>Share of each district's area, June 2026. Choose what to show, point at a district for its numbers. The data are reported by the operators for outdoors, and indoors it is worse. Sources: Bundesnetzagentur, Mobilfunk-Monitoring; outlines © BKG 2026, dl-de/by-2-0, simplified.</figcaption></figure>
In June 2026, 1.7 per cent of Germany's area was white, 12.6 per cent grey, and 0.2 per cent had no network at all, not even for a call<sup class="oil-ref tb-ref"><a href="#r-cmon" title="Auswertung Mobilfunk-Monitoring, table down to municipalities">[Mobilfunk-Monitoring 2026]</a></sup>. Counted by households the white share is 0.04 per cent. The worst district is Berchtesgadener Land with 21.2 per cent, followed by Garmisch-Partenkirchen with 14.0. In 66 districts there is no white square at all<sup class="oil-ref tb-ref"><a href="#r-cmon" title="Auswertung Mobilfunk-Monitoring, table down to municipalities">[Mobilfunk-Monitoring 2026]</a></sup>.

A federal study in 2025 found that 83 per cent of the white area is forest, against 29 per cent of the country<sup class="oil-ref tb-ref"><a href="#r-cwhite" title="Studie weiße Flecken 2025">[BMDS study 2025]</a></sup>. Mountains throw radio shadows, nature reserves limit building, and few customers pay for a mast with a long power line. "95 per cent of the population" can therefore be true while your valley has nothing.

Between operators the gap is wide. Telekom's 5G reached 89.9 per cent of the area, O2's 80.2 and Vodafone's 77.2<sup class="oil-ref tb-ref"><a href="#r-canb" title="Flächenversorgung nach Mobilfunknetzbetreiber">[Monitoring by operator 2026]</a></sup>. As a check, 60,000 volunteers measured with an app for a week in the summer of 2026. Fewer than one in a hundred of nearly 20 million points had no signal<sup class="oil-ref tb-ref"><a href="#r-cweek" title="Erste Ergebnisse der zweiten bundesweiten Mobilfunkmesswoche">[Measuring week 2026]</a></sup>. Volunteers measure where people go, so this says little about the forest.

### Seven years of closing gaps

<figure class="lr-fig" id="radio-history" data-lr="m_charts:history" markdown="0"><header><span class="lr-title">The gaps shrank fast, then slowly</span><span class="lr-kind">chart</span></header><div class="lr-stage" style="min-height:300px"></div><figcaption>Share of Germany's area, outdoors, reported by the operators. The figure for January 2024 is rounded in the source, so the small step up after it means nothing; The value for January 2025 is from a federal study. Sources: Bundesnetzagentur, press releases of 2021 to 2025 and Mobilfunk-Monitoring, June 2026; Federal Ministry for Digital, study of white spots, 2025.</figcaption></figure>
Before 2020 nobody had a proper map. A federal study put 4G at 90 per cent of the area in 2019. The first official survey, in October 2020, found 96.5 per cent, and 0.3 per cent of the country without any network<sup class="oil-ref tb-ref"><a href="#r-mw20" title="First results of the Mobilfunk-Monitoring">[Bundesnetzagentur, Oct 2020]</a></sup>. The rules of counting were widened in 2021, so the years before and after cannot be compared exactly<sup class="oil-ref tb-ref"><a href="#r-mpar" title="Parametervorgabe für das Mobilfunk-Monitoring">[Monitoring parameters 2024]</a></sup>.

A year later 3.9 per cent was white<sup class="oil-ref tb-ref"><a href="#r-mw21" title="5G reaches more than half of the area">[Bundesnetzagentur, Dec 2021]</a></sup>. By January 2024 it was about 2<sup class="oil-ref tb-ref"><a href="#r-mw24" title="Mobile coverage in January 2024">[Bundesnetzagentur, March 2024]</a></sup>, and by June 2026 it was 1.74<sup class="oil-ref tb-ref"><a href="#r-cmon" title="Auswertung Mobilfunk-Monitoring, table down to municipalities">[Mobilfunk-Monitoring 2026]</a></sup>. The first half of the gap closed in little more than two years. Since then it has moved by a few tenths. What is left is the expensive rest. 5G went the other way and raced from 53 per cent of the area to 96 in less than five years<sup class="oil-ref tb-ref"><a href="#r-mw21" title="5G reaches more than half of the area">[Bundesnetzagentur, Dec 2021]</a></sup><sup class="oil-ref tb-ref"><a href="#r-cmon" title="Auswertung Mobilfunk-Monitoring, table down to municipalities">[Mobilfunk-Monitoring 2026]</a></sup>, largely because it was switched on at masts that already stood. The steps between are in the chart<sup class="oil-ref tb-ref"><a href="#r-mw24b" title="Mobile coverage in October 2024">[Bundesnetzagentur, Dec 2024]</a></sup><sup class="oil-ref tb-ref"><a href="#r-cwhite" title="Studie weiße Flecken 2025">[BMDS study 2025]</a></sup><sup class="oil-ref tb-ref"><a href="#r-mw25b" title="5G coverage in October 2025">[Bundesnetzagentur, Dec 2025]</a></sup>.

### What operators have promised

Operators do not own their frequencies. They hold them for some years, and the state attaches conditions. This is the list so far.

| By | What has to be reached | Set in |
|---|---|---|
| start of 2020 | 98 % of households with 50 Mbit/s per sector, motorways and fast railway lines<sup class="oil-ref tb-ref"><a href="#r-mobl21" title="Operators meet the coverage obligation of 2015">[Obligations of 2015]</a></sup> | auction of 2015 |
| end of 2022 | 98 % of households in every state, all motorways, the main federal roads and railways with 100 Mbit/s; 1,000 5G stations and 500 stations in white spots<sup class="oil-ref tb-ref"><a href="#r-mobl23" title="Reports of the operators on the obligations due at the end of 2022">[Obligations of 2019]</a></sup> | auction of 2019 |
| end of 2024 | the other federal roads with 100 Mbit/s; state roads, seaports, main waterways and other railways with 50<sup class="oil-ref tb-ref"><a href="#r-mobl23" title="Reports of the operators on the obligations due at the end of 2022">[Obligations of 2019]</a></sup> | auction of 2019 |
| 2029 | 99 % of households in thinly settled municipalities and all federal roads with 100 Mbit/s; state roads and inland waterways with 50<sup class="oil-ref tb-ref"><a href="#r-mobl25" title="Frequency rights extended by five years, with new coverage obligations">[Decision of 24 March 2025]</a></sup> | extension of 2025 |
| 2030 | 99.5 % of the area and all district roads with 50 Mbit/s<sup class="oil-ref tb-ref"><a href="#r-mobl25" title="Frequency rights extended by five years, with new coverage obligations">[Decision of 24 March 2025]</a></sup> | extension of 2025 |

The first deadline was missed. The regulator threatened penalties, and by November 2021 all three had caught up<sup class="oil-ref tb-ref"><a href="#r-mobl21" title="Operators meet the coverage obligation of 2015">[Obligations of 2015]</a></sup>. At the next one the operators reported the roads as almost complete, with holes above all in tunnels<sup class="oil-ref tb-ref"><a href="#r-mobl23" title="Reports of the operators on the obligations due at the end of 2022">[Obligations of 2019]</a></sup>. The last line of the table is the new idea. Until now obligations counted households and roads. From 2030 they count **ground**, and then a wooded slope weighs as much as a market square. In June 2026 the best single network had 4G on 92.6 per cent of the ground, and all together on 97.8<sup class="oil-ref tb-ref"><a href="#r-cmon" title="Auswertung Mobilfunk-Monitoring, table down to municipalities">[Mobilfunk-Monitoring 2026]</a></sup>.

### Roads and railways

<figure class="lr-fig" id="radio-ways" data-lr="m_charts:roads" markdown="0"><header><span class="lr-title">Where a traveller loses the network</span><span class="lr-kind">chart</span></header><div class="lr-stage" style="min-height:380px"></div><figcaption>Share of the length, or of the area in the last row, that each operator reports as not served outdoors, June 2026. Inside a car or train it is worse. Source: Bundesnetzagentur, Mobilfunk-Monitoring, June 2026; own subtraction from 100.</figcaption></figure>
Motorways are nearly closed, down to a quarter of a per cent without 4G. On federal roads and along railways about 2 per cent is missing in each network, and on small roads 5 to 7<sup class="oil-ref tb-ref"><a href="#r-cmon" title="Auswertung Mobilfunk-Monitoring, table down to municipalities">[Mobilfunk-Monitoring 2026]</a></sup>. On a drive of 50 kilometres over district roads that is about three kilometres without 4G, and they are the same three every day.

These are the operators' own calculations. To check them, the regulator sends out cars. Eight phones sit in a holder inside the car, four for calls and four for data<sup class="oil-ref tb-ref"><a href="#r-mmess" title="Messverfahren Mobilfunk-Monitoring">[Measuring method 2025]</a></sup>. A phone call is held for four minutes, a download for 30 seconds. At 120 kilometres an hour that is one kilometre of road, so a short hole can hide in an average. The phones are inside the car on purpose, because that is where people use them.

{: .da-bridge}
Most holes that remain need a new mast. That takes longer than one would think.

<h2 id="build" data-rail="Building a mast"><span class="num">40</span>How a mast gets built, and why it takes two years</h2>

The steel stands within days. The papers take the rest.

<figure class="lr-fig" id="radio-build" data-lr="m_build" markdown="0"><header><span class="lr-title">From a circle on the map to the first call</span><span class="lr-kind">step by step</span></header><div class="lr-stage" style="min-height:600px"></div><figcaption>Next goes from step to step. An invented hill with an ordinary lattice mast of 40 metres. Steps after the German tower company's own description; sizes of trees and machines only roughly to scale. Sources: Deutsche Funkturm; Deutsche Telekom; own drawing.</figcaption></figure>
It begins with a **search circle**. The planners see a hole in the coverage and draw a circle round it. The mast must stand inside. The law says that the municipality is asked early, and it may propose places<sup class="oil-ref tb-ref"><a href="#r-mdfmg" title="Dächer und Grundstücke für den Mobilfunkausbau gesucht">[Deutsche Funkturm, leaflet]</a></sup>. Then somebody has to say yes: a farmer, a parish, the owner of a tall house. Deutsche Funkturm asks for about 150 square metres of ground and a power line for 8 kilowatts, or 10 square metres on a roof and 3 kilowatts<sup class="oil-ref tb-ref"><a href="#r-mdfmg" title="Dächer und Grundstücke für den Mobilfunkausbau gesucht">[Deutsche Funkturm, leaflet]</a></sup>.

**What does the owner get?** There is no official list. A farmers' magazine advises not to sign for less than 3,000 euros a year and reports that offers are often 2,000 or below<sup class="oil-ref tb-ref"><a href="#r-mrent" title="Welche Vergütung für Mobilfunkstandort?">[topagrar]</a></sup>. A property portal calls 3,000 to 10,000 realistic, depending on the place<sup class="oil-ref tb-ref"><a href="#r-mimmo" title="Rent for a mobile mast on one&#x27;s own ground">[Immowelt]</a></sup>. Contracts run mostly for about 15 years<sup class="oil-ref tb-ref"><a href="#r-mtkmast" title="Eine Reise zu den unterschiedlichen Mobilfunk-Masten">[Telekom, kinds of mast]</a></sup>.

**How long does it take?**

| Step | Time |
|---|---|
| Radio planning and choosing the place | 3 to 12 months<sup class="oil-ref tb-ref"><a href="#r-mdfmg" title="Dächer und Grundstücke für den Mobilfunkausbau gesucht">[Deutsche Funkturm, leaflet]</a></sup> |
| Building permit | about 12 months in many cases<sup class="oil-ref tb-ref"><a href="#r-mvatm" title="Position on faster building of mobile networks">[VATM 2023]</a></sup>; up to 14, depending on the state<sup class="oil-ref tb-ref"><a href="#r-mbitkom" title="Umsetzungsmonitor Digitale Infrastruktur">[Bitkom 2025]</a></sup> |
| Building, from the empty plot | about three months, the mast itself a few days<sup class="oil-ref tb-ref"><a href="#r-mtkmast" title="Eine Reise zu den unterschiedlichen Mobilfunk-Masten">[Telekom, kinds of mast]</a></sup> |
| From search to switch-on | often two years and more<sup class="oil-ref tb-ref"><a href="#r-mvatm" title="Position on faster building of mobile networks">[VATM 2023]</a></sup> |

These numbers come from the industry, which wants faster permits. The federal government's own programme tells the same story, and worse. It pays for masts where no operator would build. It began in June 2021 and had approved 267 by the end of 2024, most of them in the last year. In May 2026 five were on the air, and for 225 no digger had arrived<sup class="oil-ref tb-ref"><a href="#r-mbrh" title="Report on the federal programme for masts in white spots">[Federal Court of Audit 2026]</a></sup>. None was finished within the 14 months that the rules allow. The building permits alone took six and a half months on average. The programme's own list of reasons names objections from municipalities, owners who change their mind, nature protection and objections from the armed forces<sup class="oil-ref tb-ref"><a href="#r-mbrh" title="Report on the federal programme for masts in white spots">[Federal Court of Audit 2026]</a></sup>.

**What does it cost?** The 267 approved masts cost 301 million euros, seven years of operation included. That is 1.1 million each, with a range from 370,000 to 3.8 million<sup class="oil-ref tb-ref"><a href="#r-mbrh" title="Report on the federal programme for masts in white spots">[Federal Court of Audit 2026]</a></sup><sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>. These are the hard places, far from power and fibre, so the average is no price for an ordinary mast. I found no official figure for one. In the meantime the operators closed most of the gap by themselves. The auditors now ask why more than 250 masts should be paid for to reach the last 0.02 per cent of households<sup class="oil-ref tb-ref"><a href="#r-mbrh" title="Report on the federal programme for masts in white spots">[Federal Court of Audit 2026]</a></sup>.

### The certificate, and what arrives at your window

Before a site with more than 10 watts of effective power may send, it needs a **site certificate**<sup class="oil-ref tb-ref"><a href="#r-csmall" title="Elektromagnetische Felder: site certificate and small cells">[Bundesnetzagentur EMF]</a></sup>. The regulator takes all transmitters on the mast, old and new, assumes that all send at full power, and works out how far away a person has to stay. Inside that distance nobody may be able to stand. On a mast that is easy, since the air in front of the antennas is empty. On a roof it can mean a locked door.

You can do the sum. Take one antenna with one channel, an effective power of 1,265 watts in its beam. The field at a distance $$d$$ is

$$E = \frac{\sqrt{30 \cdot P}}{d} = \frac{195}{d}\ \text{volts per metre}$$

with $$d$$ in metres. At 800 megahertz the German limit is 38.9 volts per metre<sup class="oil-ref tb-ref"><a href="#r-ebim" title="Verordnung über elektromagnetische Felder, Anhang 1b">[26. BImSchV]</a></sup>. So the safety distance is 195 / 38.9 = **5 metres**, straight ahead of the antenna<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>. A real certificate from October 2025, chosen because it is small, has three antennas at a height of 10.3 metres. Its distance is 6.87 metres in the beam and 1.04 metres above and below<sup class="oil-ref tb-ref"><a href="#r-mcert" title="Standortbescheinigung, public data sheet of one site">[Site certificate 018208]</a></sup>.

And at your window, 200 metres away, right in the beam? 195 / 200 is about 1 volt per metre, or 2.5 thousandths of a watt on a square metre. The limit is about 4 watts, 1,600 times as much<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>. With ten such channels on the mast it would still be 160 times. Directly under the mast it is usually less than at 200 metres, because the beam passes overhead. What this means for the body is the subject of the section on [whether it is dangerous](#health).

{: .da-bridge}
The mast is on the air. It now depends on a cable in the ground.

<h2 id="blackout" data-rail="When the power fails"><span class="num">41</span>What happens when the power fails?</h2>

For a moment, nothing. Batteries take over. In Germany many sites have enough for only about 30 minutes<sup class="oil-ref tb-ref"><a href="#r-cbat" title="Drucksache 21/7682 on emergency power for mobile networks">[Bundestag 21/7682]</a></sup><sup class="oil-ref tb-ref"><a href="#r-cbat2" title="Dein Handy im Notfall: Nach 30 Minuten Stromausfall ist Schluss">[inside digital, power cuts]</a></sup>. That fits the usual fault: in 2024 the average customer was without power for 11.7 minutes in the whole year<sup class="oil-ref tb-ref"><a href="#r-mres26" title="Strategiepapier Resilienz, version 1.9">[Resilience paper 2026]</a></sup>.

Long failures are rare, and then the network goes at the moment when everybody needs it. In January 2026 a fire on a cable bridge in Berlin cut off about 45,000 households, and it took about 100 hours until the last had electricity again<sup class="oil-ref tb-ref"><a href="#r-mres26" title="Strategiepapier Resilienz, version 1.9">[Resilience paper 2026]</a></sup>. Afterwards an expert commission asked for 72 hours of reserve. The federal government has declined to prescribe it<sup class="oil-ref tb-ref"><a href="#r-cbat2" title="Dein Handy im Notfall: Nach 30 Minuten Stromausfall ist Schluss">[inside digital, power cuts]</a></sup>. The sum explains the reluctance. A site draws about 5.5 kilowatts ([below](#owners)). Half an hour needs 2.75 kilowatt-hours, a box of batteries. 72 hours need almost 400, as much as five or six electric cars hold, at tens of thousands of places<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>.

A diesel generator would do it, as long as somebody brings it and keeps filling the tank.

### The flood of July 2021

In a flood nobody can bring anything. In the night to 15 July 2021 the rivers Ahr and Erft destroyed whole villages. 300 of Telekom's mobile sites went silent at once. 160 came back quickly. 133 were hit harder, and what they lacked was mostly power, and a road to get there<sup class="oil-ref tb-ref"><a href="#r-mflood" title="Hochwassergebiete: Im Einsatz für Menschen und Netze">[Telekom, July 2021]</a></sup>. Vodafone reported a station that stood two metres under water<sup class="oil-ref tb-ref"><a href="#r-mflood2" title="Fluthilfe: alles Wichtige im Newsticker">[Vodafone, July 2021]</a></sup>.

What helped was radio itself. Streets and bridges had been torn away together with the cables in them<sup class="oil-ref tb-ref"><a href="#r-mflood" title="Hochwassergebiete: Im Einsatz für Menschen und Netze">[Telekom, July 2021]</a></sup>. Where a site could not be repaired, the technicians set up a mobile one and linked it by microwave to the next place that still worked. The regulator allowed such provisional links at short notice<sup class="oil-ref tb-ref"><a href="#r-mres22" title="Strategiepapier Resilienz der Telekommunikationsnetze">[Resilience paper 2022]</a></sup>. By 21 July over 90 per cent of Telekom's sites in the region were back<sup class="oil-ref tb-ref"><a href="#r-mflood" title="Hochwassergebiete: Im Einsatz für Menschen und Netze">[Telekom, July 2021]</a></sup>. Vodafone had 80 per cent of its sites running again on 19 July, and on the 27th about 99 per cent of its customers in the area had reception<sup class="oil-ref tb-ref"><a href="#r-mflood2" title="Fluthilfe: alles Wichtige im Newsticker">[Vodafone, July 2021]</a></sup>.

The regulator has drawn lessons, and updated them in November 2026<sup class="oil-ref tb-ref"><a href="#r-mres26" title="Strategiepapier Resilienz, version 1.9">[Resilience paper 2026]</a></sup>. After a flood it is hard to bring fuel or generators even to sites that are still whole. One idea in the paper is a **skeleton network**: pick out those existing masts that are enough for basic service, give them the better reserves and start them first. Another is to let every phone use any network that still works. For emergency calls this is the law already. Both are proposals, nothing has been decided.

{: .da-bridge}
Batteries, steel and cables belong to somebody. It is seldom the name on your bill.

<h2 id="owners" data-rail="Owners, makers, energy"><span class="num">42</span>Who owns the masts, who builds the radios, who pays for the power</h2>

Operators have sold or spun off most of their masts to **tower companies**. These rent out space, and one mast with three tenants earns three rents.

| Company | Sites | Owners |
|---|---|---|
| GD Towers (Deutsche Funkturm, DFMG) | about 44,600 in Germany and Austria<sup class="oil-ref tb-ref"><a href="#r-cdfmg" title="Rating of DFMG Holding GmbH (GD Towers)">[KBRA 2026]</a></sup> | investors 51 %, Deutsche Telekom 49 % |
| Vantage Towers | 20,436 large sites in Germany, March 2026<sup class="oil-ref tb-ref"><a href="#r-cvt" title="Geschäftsbericht to 31 March 2026">[Vantage Towers 2026]</a></sup> | Vodafone and investors |
| American Tower (ATC) | 15,501 in Germany, end of 2025<sup class="oil-ref tb-ref"><a href="#r-catc" title="Annual report 2025 (Form 10-K)">[American Tower 2025]</a></sup> | listed in New York, partners in Europe |

The radios come from very few makers. By revenue the order in 2025 was **Huawei, Ericsson, Nokia, ZTE, Samsung**<sup class="oil-ref tb-ref"><a href="#r-comd" title="RAN market stabilises at $35bn">[Omdia via TelecomTV 2026]</a></sup>. The five share about 95 per cent of a world market of 35 billion dollars<sup class="oil-ref tb-ref"><a href="#r-comd" title="RAN market stabilises at $35bn">[Omdia via TelecomTV 2026]</a></sup>.

In Germany Huawei is said to be on about 58 per cent of the sites, an estimate by the consultancy Strand<sup class="oil-ref tb-ref"><a href="#r-chw" title="Not banning Huawei just got hard for Germany to explain">[Light Reading]</a></sup>. The government and the operators agreed in 2024 that Chinese parts leave the core by the end of 2026 and critical functions of the radio network by the end of 2029<sup class="oil-ref tb-ref"><a href="#r-chw2" title="German 5G networks: no more critical components from Huawei by 2029">[heise 2024]</a></sup>. The worry is less about listening in, since the traffic is encrypted, than about dependence: whoever maintains the software could switch it off.

### Two or three kettles that never switch off

The German radio networks use an estimated 4 to 5 terawatt-hours of electricity a year, just under one per cent of the country's consumption<sup class="oil-ref tb-ref"><a href="#r-cwik" title="Energy use of mobile networks in Germany">[WIK 2025]</a></sup>. Divided by 93,395 antenna sites, that is about 48,000 kilowatt-hours each, as much as 14 households with 3,500<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>. Every site draws 5.5 kilowatts on average, whether or not anybody calls. Where do they go?

<figure class="lr-fig" id="radio-energy" data-lr="m_charts:energy" markdown="0"><header><span class="lr-title">Where the watts of a site go</span><span class="lr-kind">chart</span></header><div class="lr-stage" style="min-height:330px"></div><figcaption>Shares named by the operators' alliance NGMN, applied to the German average of 5,500 watts. Cooling is the upper end of their range; sites with equipment in the open air need far less. Sources: NGMN, Network Energy Efficiency, 2023; WIK 2025; own calculation.</figcaption></figure>
The largest share goes into the radio units with their amplifiers, and up to as much again into cooling the site<sup class="oil-ref tb-ref"><a href="#r-mngmn" title="Network Energy Efficiency, phase 2">[NGMN 2023]</a></sup>. The computers need little. That is why new radio units hang at the top of the mast in the wind, where no fan has to run, and why newer stations put their amplifiers to sleep for fractions of a millisecond when there is nothing to send.

A site that draws nearly the same power empty or full gets more efficient with every gigabyte. The worldwide average was about 0.12 kilowatt-hours per gigabyte in 2024, down from 0.24 in 2020<sup class="oil-ref tb-ref"><a href="#r-cwik" title="Energy use of mobile networks in Germany">[WIK 2025]</a></sup>.

{: .da-bridge}
So much for Germany. How does it compare?

<h2 id="world" data-rail="The world"><span class="num">43</span>Masts around the world</h2>

Every country counts its masts, and no two count the same thing. I have sorted the numbers into three groups and divided by the population<sup class="oil-ref tb-ref"><a href="#r-mwb" title="Population, fixed telephone lines and mobile subscriptions per 100 people">[World Bank, ITU]</a></sup>. Beside Germany's they come from France<sup class="oil-ref tb-ref"><a href="#r-mfr" title="Observatoire des réseaux mobiles, 1 September 2026">[ANFR, Sept 2026]</a></sup>, the United States<sup class="oil-ref tb-ref"><a href="#r-mus" title="Wireless infrastructure by the numbers, end of 2025">[WIA 2026]</a></sup>, India<sup class="oil-ref tb-ref"><a href="#r-min" title="Number of mobile towers and base stations">[Government of India 2026]</a></sup>, Japan<sup class="oil-ref tb-ref"><a href="#r-mjp" title="Base stations of the four Japanese operators, March 2025">[MCA 2025]</a></sup>, South Korea<sup class="oil-ref tb-ref"><a href="#r-mkr" title="Licensed radio stations for mobile networks by year">[Korean open data]</a></sup>, China<sup class="oil-ref tb-ref"><a href="#r-mcn" title="China&#x27;s 5G base stations at the end of 2025">[People&#x27;s Daily 2026]</a></sup> and Britain<sup class="oil-ref tb-ref"><a href="#r-muk" title="Numbers of 4G and 5G masts in the United Kingdom, July 2025">[Ofcom 2026]</a></sup>.

<figure class="lr-fig" id="radio-world" data-lr="m_charts:world" markdown="0"><header><span class="lr-title">Places, stations, 5G: three ways to count</span><span class="lr-kind">chart</span></header><div class="lr-stage" style="min-height:400px"></div><figcaption>Per 10,000 people. The note under the bars says what each country counts. Sources: ANFR, Bundesnetzagentur, WIA, Government of India, data.go.kr, MCA, Chinese Ministry of Industry, Ofcom (read in a search result only); population 2025, World Bank; own division.</figcaption></figure>
In **places** the four countries lie close together, between six and eleven for every 10,000 people. In **stations** they lie far apart, and much of that is bookkeeping. South Korea licenses every single station, so 1.6 million of them serve 52 million people. Germany counts one per site and generation.

**China** builds on another scale. It had 4.83 million 5G base stations at the end of November 2025, 37 per cent of all its base stations, and 579,000 more than eleven months earlier<sup class="oil-ref tb-ref"><a href="#r-ccn" title="China&#x27;s 5G scale is immense">[MIIT via TelecomTV]</a></sup>. In eleven months China added more than eight times what Germany has. Per person the gap is smaller: about 34 per 10,000 people in China and 8 in Germany<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>.

**India** runs 863,000 towers and 3.4 million base stations, a third fewer places per person than Germany.

| | Germany | World |
|---|---|---|
| Lines | 106.4 million SIM profiles in use, 2025<sup class="oil-ref tb-ref"><a href="#r-cjb" title="Jahresbericht Telekommunikation 2025">[Bundesnetzagentur 2026]</a></sup> | 8.8 billion connections<sup class="oil-ref tb-ref"><a href="#r-cgsma" title="The Mobile Economy 2026">[GSMA 2026]</a></sup> |
| People with a phone | | 5.8 billion, about 70 per cent<sup class="oil-ref tb-ref"><a href="#r-cgsma" title="The Mobile Economy 2026">[GSMA 2026]</a></sup> |
| 5G | 67,272 base stations, end of 2025<sup class="oil-ref tb-ref"><a href="#r-cjb" title="Jahresbericht Telekommunikation 2025">[Bundesnetzagentur 2026]</a></sup> | over 3.4 billion subscriptions, autumn 2026<sup class="oil-ref tb-ref"><a href="#r-cemr" title="Ericsson Mobility Report November 2026, press release">[Ericsson, Nov 2026]</a></sup> |
| Data per month | 8.4 GB per SIM, 2025<sup class="oil-ref tb-ref"><a href="#r-cjb" title="Jahresbericht Telekommunikation 2025">[Bundesnetzagentur 2026]</a></sup> | 25 GB per smartphone, 2026<sup class="oil-ref tb-ref"><a href="#r-cemr" title="Ericsson Mobility Report November 2026, press release">[Ericsson, Nov 2026]</a></sup> |

Registered SIM profiles in Germany are far more numerous, 230.9 million in the third quarter of 2026<sup class="oil-ref tb-ref"><a href="#r-csim" title="Teilnehmerentwicklung im Mobilfunk">[SIM profiles Q3 2026]</a></sup>. That figure includes cars, meters and other machines. Of the 10.9 billion gigabytes that Germany moved in 2025, voice was less than one per cent: about 250,000 calls at 24 kilobits per second make 6 gigabits a second, while the average data stream is 2,750<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup><sup class="oil-ref tb-ref"><a href="#r-cjb" title="Jahresbericht Telekommunikation 2025">[Bundesnetzagentur 2026]</a></sup>. The telephone network has become a data network on which one can also telephone.

### What a gigabyte costs

The last large comparison is from 2023. The website Cable.co.uk took tariffs in 237 countries and worked out the price of one gigabyte<sup class="oil-ref tb-ref"><a href="#r-mgb" title="Worldwide mobile data pricing 2023, price of 1 GB in 237 countries">[Cable.co.uk 2023]</a></sup>.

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

<figure class="lr-fig" id="radio-skip" data-lr="m_charts:skip" markdown="0"><header><span class="lr-title">One per cent had a landline, and then came the mast</span><span class="lr-kind">chart</span></header><div class="lr-stage" style="min-height:400px"></div><figcaption>Lines per 100 people. Africa* is Africa south of the Sahara. Mobile lines are SIM cards, and many people have two, so 96 lines do not mean 96 people. Source: World Bank, from data of the ITU, 1990 to 2025.</figcaption></figure>
A landline needs a wire to every house. South of the Sahara that network was never built. At its peak, in 2009, there were 1.6 lines for every 100 people, against more than 60 in Germany<sup class="oil-ref tb-ref"><a href="#r-mwb" title="Population, fixed telephone lines and mobile subscriptions per 100 people">[World Bank, ITU]</a></sup>. Then came the mast, which reaches a whole valley without a single wire. Mobile lines went from 2 per 100 people in 2000 to 44 in 2010 and 96 in 2025<sup class="oil-ref tb-ref"><a href="#r-mwb" title="Population, fixed telephone lines and mobile subscriptions per 100 people">[World Bank, ITU]</a></sup>. Most of a continent went straight to the next technology.

The network is there now, and something else is missing. In the whole of Africa 9 per cent of the people live where no mast offers internet. Another 63 per cent live within reach of one and do not use it<sup class="oil-ref tb-ref"><a href="#r-mafr" title="The Mobile Economy Africa 2026, press release">[GSMA Africa 2026]</a></sup>. The industry names the price of phones first, then skills<sup class="oil-ref tb-ref"><a href="#r-mafr" title="The Mobile Economy Africa 2026, press release">[GSMA Africa 2026]</a></sup>.

{: .da-bridge}
Nine per cent in Africa, and the wooded slope behind your village: some places will never get a mast. For them the antenna has to go higher than any steel can carry it.

<p class="da-part">Part VI<strong>From space</strong></p>

<h2 id="orbits" data-rail="Orbits"><span class="num">44</span>Why satellites stay up, and how high</h2>

A mast is useful because it is high: from the top, the radio wave clears the houses and the hills. A satellite is the same idea taken to the end. It is a mast without a tower, and it raises one question at once. What holds it up?

Nothing holds it up. A satellite falls all the time. Throw a stone forward and it drops to the ground in a curve. Throw it faster and the curve gets longer. At about 7.9 km per second, just above the ground, the curve of the fall is as gentle as the curve of the Earth. The stone keeps falling and the ground keeps bending away beneath it. That is an orbit<sup class="oil-ref tb-ref"><a href="#r-Lesaorb" title="Types of orbits">[ESA, orbits]</a></sup>. It needs no engine, only speed, and a height at which there is almost no air to brake it.

Gravity gets weaker with distance, so a higher satellite needs less speed. It also has a longer way round. Both effects lengthen the time for one turn, which is called the **period**:

$$v = \sqrt{\frac{GM}{r}}, \qquad T = \frac{2\pi r}{v}$$

Here $$r$$ is the distance to the centre of the Earth (6,371 km plus the height) and $$GM$$ is the Earth's pull, 398,600 km³/s². Put in 475 km and you get 7.6 km/s and 94 minutes. Put in 35,786 km and you get 3.1 km/s and 23 hours 56 minutes, which is exactly one turn of the Earth<sup class="oil-ref tb-ref"><a href="#r-Lcalc" title="Speeds, periods, delays, footprints, signal strengths and heights computed from textbook formulas and the CelesTrak elements (bin/radio_article/40_orbits.py)">[own calculation]</a></sup>.

That second height is special. A satellite there, above the equator, moves in step with the ground and seems to stand still in the sky. A dish on a house wall can be screwed tight and forgotten. This is the **geostationary orbit**, GEO for short. The other two families have simple names too:

| Orbit | Height | One turn | Speed | Signal straight up | Who is there |
|---|---|---|---|---|---|
| **LEO**, low Earth orbit | below 2,000 km | about 90 to 127 minutes | 7.8 to 6.9 km/s | 1 to 7 ms | Starlink, Iridium, the space station |
| **MEO**, medium Earth orbit | between the two; navigation at 19,100 to 23,200 km | 11¼ to 14 hours | 4.0 to 3.7 km/s | 64 to 77 ms | GPS, Galileo, GLONASS, most of BeiDou |
| **GEO**, geostationary orbit | 35,786 km | 23 h 56 min | 3.1 km/s | 119 ms | television, weather, some satellite phones |

*Heights: ESA<sup class="oil-ref tb-ref"><a href="#r-Lesaorb" title="Types of orbits">[ESA, orbits]</a></sup> and the orbital elements of 31 December 2026<sup class="oil-ref tb-ref"><a href="#r-Lcalc" title="Speeds, periods, delays, footprints, signal strengths and heights computed from textbook formulas and the CelesTrak elements (bin/radio_article/40_orbits.py)">[own calculation]</a></sup>. Times and speeds: own calculation<sup class="oil-ref tb-ref"><a href="#r-Lcalc" title="Speeds, periods, delays, footprints, signal strengths and heights computed from textbook formulas and the CelesTrak elements (bin/radio_article/40_orbits.py)">[own calculation]</a></sup>. One ms (millisecond) is a thousandth of a second.*

<figure class="lr-fig" id="space-orbits" data-lr="space_orbits" markdown="0"><header><span class="lr-title">Where the satellites are</span><span class="lr-kind">real orbits, to scale</span></header><div class="lr-stage" style="min-height:560px"></div><figcaption>Drag to turn the Earth, and switch groups on and off. Earth and orbits have the same scale; the dots are far larger than the satellites. Each position comes from the orbital elements of 31 December 2026 and moves by the laws of a simple ellipse. Only every tenth Starlink and every fourth OneWeb satellite is drawn. Source: CelesTrak, own calculation.</figcaption></figure>
Look at the low group first. Starlink clings to the globe like the skin of an apple, and one turn takes an hour and a half. The navigation satellites are far out, in a few clean rings. The geostationary ring is a single thin line above the equator, more than five Earth radii above the ground, and it turns with the Earth.

Height is a trade. From 475 km a satellite sees at most 3.5 % of the Earth's surface at any moment, from 35,786 km it sees 42 %<sup class="oil-ref tb-ref"><a href="#r-Lcalc" title="Speeds, periods, delays, footprints, signal strengths and heights computed from textbook formulas and the CelesTrak elements (bin/radio_article/40_orbits.py)">[own calculation]</a></sup>. Three geostationary satellites can cover almost everything except the poles. A low system needs dozens or thousands, and each one crosses your sky in a few minutes before the next must take over. In return the low satellite is close, so its signal is strong and quick.

{: .da-bridge}
So height decides how many satellites are needed. The next question is how many are up there now.

<h2 id="satellites-count" data-rail="How many"><span class="num">45</span>How many satellites there are</h2>

The astronomer Jonathan McDowell keeps one of the most careful public lists. On 23 December 2026 it had **17,472 active satellites**, and 11,146 of them were Starlinks: nearly two out of three belong to one company<sup class="oil-ref tb-ref"><a href="#r-Lmcd" title="Satellite and debris population">[McDowell, 23 Dec 2026]</a></sup>. The debris office of the European Space Agency gave about 15,700 functioning satellites on 17 November 2026<sup class="oil-ref tb-ref"><a href="#r-Lsdup" title="Space environment statistics">[ESA debris office, Nov 2026]</a></sup>. The two counts differ in date and in what they call active, so treat both as good estimates.

<figure class="lr-fig" id="space-counts" data-lr="space_counts" markdown="0"><header><span class="lr-title">Satellites at work, by operator</span><span class="lr-kind">chart</span></header><div class="lr-stage" style="min-height:330px"></div><figcaption>For the large low networks: satellites at their working height on 28 December 2026 (McDowell). For the others: satellites listed in that group by CelesTrak on 31 December 2026, a slightly wider count, which can include spares. Geostationary counts all operators together.</figcaption></figure>
McDowell counts strictly: 9,800 Starlinks sit at their working height, and the rest are climbing, moving or on the way down<sup class="oil-ref tb-ref"><a href="#r-Lcon" title="Enormous (mega) satellite constellations">[McDowell, 28 Dec 2026]</a></sup>. Among the followers are OneWeb from Europe with 637, Amazon Leo with 385, and two Chinese networks, Guowang with 251 and Qianfan with 224<sup class="oil-ref tb-ref"><a href="#r-Lcon" title="Enormous (mega) satellite constellations">[McDowell, 28 Dec 2026]</a></sup>. The geostationary ring looks modest beside them, with about 530 satellites near it<sup class="oil-ref tb-ref"><a href="#r-Lcalc" title="Speeds, periods, delays, footprints, signal strengths and heights computed from textbook formulas and the CelesTrak elements (bin/radio_article/40_orbits.py)">[own calculation]</a></sup><sup class="oil-ref tb-ref"><a href="#r-Lcalc" title="Speeds, periods, delays, footprints, signal strengths and heights computed from textbook formulas and the CelesTrak elements (bin/radio_article/40_orbits.py)">[own calculation]</a></sup>.

A low satellite does not stay forever. The last wisps of air brake it, and it carries fuel to push back. When the fuel is gone it sinks and burns up. In the CelesTrak data most Starlinks now fly between 460 and 500 km<sup class="oil-ref tb-ref"><a href="#r-Lcalc" title="Speeds, periods, delays, footprints, signal strengths and heights computed from textbook formulas and the CelesTrak elements (bin/radio_article/40_orbits.py)">[own calculation]</a></sup><sup class="oil-ref tb-ref"><a href="#r-Lcalc" title="Speeds, periods, delays, footprints, signal strengths and heights computed from textbook formulas and the CelesTrak elements (bin/radio_article/40_orbits.py)">[own calculation]</a></sup>, lower than the 550 km found in many older articles and in the first filing<sup class="oil-ref tb-ref"><a href="#r-Lcon" title="Enormous (mega) satellite constellations">[McDowell, 28 Dec 2026]</a></sup>. Lower means more brake, and so a dead satellite clears itself away sooner.

All this has a cost. Besides the satellites there are spent rocket stages and fragments. ESA counts about 47,620 tracked objects in orbit, with a total mass of more than 17,600 tonnes<sup class="oil-ref tb-ref"><a href="#r-Lsdup" title="Space environment statistics">[ESA debris office, Nov 2026]</a></sup>.

{: .da-bridge}
Thousands of satellites at three heights: what does the height do to a radio signal on its way?

<h2 id="satellite-link" data-rail="Delay and strength"><span class="num">46</span>What the distance costs: time and strength</h2>

Radio waves travel at the speed of light, 299,792 km per second. That is fast enough for the whole planet to feel small, and slow enough to notice in space. A signal to a geostationary satellite needs 119 ms. A telephone call goes up and down to reach the other person, and the answer goes up and down again: four trips, 477 ms, nearly half a second before you hear a reply<sup class="oil-ref tb-ref"><a href="#r-Lcalc" title="Speeds, periods, delays, footprints, signal strengths and heights computed from textbook formulas and the CelesTrak elements (bin/radio_article/40_orbits.py)">[own calculation]</a></sup>. People start to talk over each other. For a satellite at 475 km the same four trips take about 6 ms.

The second cost is strength. A wave spreads out like the skin of a growing balloon. At twice the distance the same energy covers four times the area, so a receiver of the same size catches a quarter. From 35,786 km instead of 475 km the signal is about 5,700 times weaker<sup class="oil-ref tb-ref"><a href="#r-Lcalc" title="Speeds, periods, delays, footprints, signal strengths and heights computed from textbook formulas and the CelesTrak elements (bin/radio_article/40_orbits.py)">[own calculation]</a></sup>.

<figure class="lr-fig" id="space-link" data-lr="space_link" markdown="0"><header><span class="lr-title">Delay, strength and view by height</span><span class="lr-kind">calculator</span></header><div class="lr-stage" style="min-height:430px"></div><figcaption>Move the height. The picture is to scale. The delay counts four trips: question up and down, answer up and down, with the satellite straight overhead and no time lost in computers. The strength compares equal transmitters and equal antennas with a satellite at 475 km. Source: own calculation from the speed of light and the geometry of a sphere.</figcaption></figure>
There are two ways to win the strength back: a bigger antenna or a slower message. A television dish does the first. A dish collects the wave from a circle of 60 or 80 cm and bends it to one point, and it can do so because the satellite stands still. A navigation receiver does the second, and it does it in a way that looks like magic the first time.

{: .da-bridge}
That trick is worth understanding slowly, because a billion phones do it every day.

<h2 id="gps" data-rail="Satellite navigation"><span class="num">47</span>How a phone finds out where it is</h2>

GPS stands for Global Positioning System. It belongs to the United States and is run by its Space Force. The first thing to know is what it does **not** do: no satellite knows about your phone. The satellites only send. Your phone only listens and calculates. A billion people can use the system at once and none of them loads it, just as a lighthouse does not mind how many ships look at it.

Each satellite carries atomic clocks and repeats two facts: **what time it is** and **where the satellite is**. The phone notes when the message arrives. If it was sent at 12:00:00.000 and arrives 0.070 seconds later, the satellite is 0.070 × 299,792 = 20,985 km away. A distance from a travel time: that is the whole idea. An error of one millionth of a second is an error of 300 metres.

One distance puts you somewhere on a sphere around the satellite. Two spheres cut each other in a circle, and three leave two points, one of them far from the ground. So three satellites would be enough, **if** the phone had a perfect clock. It has a cheap quartz clock. This is where the fourth satellite comes in, and the figure shows why.

<figure class="lr-fig" id="gps-steps" data-lr="gps_steps" markdown="0"><header><span class="lr-title">From four travel times to one position</span><span class="lr-kind">step by step</span></header><div class="lr-stage" style="min-height:470px"></div><figcaption>A flat world, so that circles can stand for spheres: here two unknown coordinates and the clock need three satellites, in real space three coordinates and the clock need four. Earth, satellites and circles have their true proportions, and the circles are calculated. An error of one millisecond makes every circle 300 km too large. In step 6 you set the clock yourself.</figcaption></figure>
The clock error is the same for all satellites at that moment, because it sits in the phone. So it makes all circles too large or too small by the same amount, and they no longer meet in one point. There is only one clock correction that makes them meet. The phone solves for four unknowns, three for the place and one for the time, and so it needs four satellites. As a present on top, it now knows the time to a tiny fraction of a millionth of a second. Mobile networks, power grids and stock exchanges use GPS mainly as a **clock**. The US government promises time to within 30 billionths of a second for a suitable fixed receiver<sup class="oil-ref tb-ref"><a href="#r-Lacc" title="GPS accuracy">[GPS.gov, accuracy]</a></sup>.

### What exactly is sent

The oldest civil signal is on a frequency called **L1, 1575.42 MHz**<sup class="oil-ref tb-ref"><a href="#r-Lisg" title="IS-GPS-200N: Navstar GPS space segment and navigation user interfaces">[IS-GPS-200N]</a></sup>, a wave about 19 cm long. Three things are packed into it:

- **The carrier**, the plain wave.
- **The code**, a fixed pattern of 1,023 steps called chips, different for every satellite. It takes one thousandth of a second and then repeats<sup class="oil-ref tb-ref"><a href="#r-Lsig" title="GPS signal plan">[ESA Navipedia, signals]</a></sup>. One chip is 293 metres long on its way through space.
- **The message**, with the time and the orbit, at only **50 bits per second**<sup class="oil-ref tb-ref"><a href="#r-Lisg" title="IS-GPS-200N: Navstar GPS space segment and navigation user interfaces">[IS-GPS-200N]</a></sup>. A modern web page would need days at this speed.

All GPS satellites send on the same frequency at the same time. The phone tells them apart by their codes, a method described in the section on [sharing the air](#share-air). In the open sky it usually has around ten GPS satellites above the horizon, plus those of the other systems<sup class="oil-ref tb-ref"><a href="#r-Lcalc" title="Speeds, periods, delays, footprints, signal strengths and heights computed from textbook formulas and the CelesTrak elements (bin/radio_article/40_orbits.py)">[own calculation]</a></sup>.

{: .da-bridge}
There is a catch. When this signal arrives at the ground, it is weaker than the noise in the receiver itself.

<h2 id="gps-noise" data-rail="Out of the noise"><span class="num">48</span>Finding a signal below the noise</h2>

The specification promises about −158.5 dBW at the ground<sup class="oil-ref tb-ref"><a href="#r-Lisg" title="IS-GPS-200N: Navstar GPS space segment and navigation user interfaces">[IS-GPS-200N]</a></sup>. In plain figures that is 0.00000000000000014 watts. Every warm object, the receiver included, gives off radio noise, and in the 2 MHz that the code needs, noise at room temperature is about 57 times stronger<sup class="oil-ref tb-ref"><a href="#r-Lcalc" title="Speeds, periods, delays, footprints, signal strengths and heights computed from textbook formulas and the CelesTrak elements (bin/radio_article/40_orbits.py)">[own calculation]</a></sup>. On a screen you would see only noise.

The way out is that the phone knows the code in advance. It builds the same pattern itself and lays it over the incoming mess. At every one of the 1,023 chips it multiplies the two and adds up. If the patterns are out of step, the products are plus and minus at random and cancel. If they are in step, every tiny contribution of the signal has the same sign and they pile up, while the noise still cancels itself. This is called **correlation**<sup class="oil-ref tb-ref"><a href="#r-Lcorr" title="Correlators">[ESA Navipedia, correlators]</a></sup>. It is like recognising a tune in a loud pub: you cannot hear any single note clearly, and you still know the song because you know how it goes on.

<figure class="lr-fig" id="gps-code" data-lr="gps_noise" markdown="0"><header><span class="lr-title">A code, buried in noise, comes back</span><span class="lr-kind">real calculation</span></header><div class="lr-stage" style="min-height:520px"></div><figcaption>Top: 100 of the 1,023 chips as they arrive, with the hidden code drawn over them. Bottom: the result of the comparison at all 1,023 shifts. Your browser computes this with a real GPS code (a Gold code) and fresh random noise. Go from left to right: at 1/57 of the noise the code is invisible above and usually still found below, though not in every draw of the noise. Indoors (assumed: 100 times weaker again) one repeat is not enough, and a thousand are.</figcaption></figure>
Two things fall out of this at once. The peak shows **that** the satellite is there. Its position shows **how far** the code is shifted, which is the travel time and so the distance. A good receiver finds the peak to about one hundredth of a chip, roughly 3 metres.

The adding-up is the price. The weaker the signal, the longer the sum must run. Indoors, a roof takes away so much that the phone may need far too long. That is why navigation works badly in the cellar and why a phone often first shows a large blue circle that then shrinks.

{: .da-bridge}
The peak gives a distance. To make it a good distance, somebody has to correct the errors, and one of them comes from Einstein.

<h2 id="gps-errors" data-rail="Errors and corrections"><span class="num">49</span>Einstein, the upper air, and other errors</h2>

**The clocks run differently in space.** General relativity says that clocks run faster where gravity is weaker: up there, about 46 microseconds a day. Special relativity says that moving clocks run slower: at 3.9 km/s, about 7 microseconds a day<sup class="oil-ref tb-ref"><a href="#r-Lash" title="Relativity in the Global Positioning System">[Ashby 2003]</a></sup><sup class="oil-ref tb-ref"><a href="#r-Lcalc" title="Speeds, periods, delays, footprints, signal strengths and heights computed from textbook formulas and the CelesTrak elements (bin/radio_article/40_orbits.py)">[own calculation]</a></sup>. Together the satellite clock gains **about 38 microseconds a day**. It sounds like nothing. Times the speed of light it is 11.6 km of distance error after one day<sup class="oil-ref tb-ref"><a href="#r-Lcalc" title="Speeds, periods, delays, footprints, signal strengths and heights computed from textbook formulas and the CelesTrak elements (bin/radio_article/40_orbits.py)">[own calculation]</a></sup>. So the clocks are built to tick slightly wrong: the frequency is set to 10.22999999543 MHz so that it looks like 10.23 MHz from the ground<sup class="oil-ref tb-ref"><a href="#r-Lisg" title="IS-GPS-200N: Navstar GPS space segment and navigation user interfaces">[IS-GPS-200N]</a></sup>.

**The upper air slows the signal.** Between about 50 and 1,000 km, sunlight knocks electrons off the thin gas. This layer, the ionosphere, also bends short wave around the world, as the section on [how waves travel](#travel) explains. For GPS it adds a detour of some metres that changes with the hour and the Sun. In a common table of errors it is the largest item, about 5 metres, ahead of the orbit data (2.5 m), the satellite clocks (2 m), echoes from walls (1 m) and the lower air (0.5 m)<sup class="oil-ref tb-ref"><a href="#r-Lerr" title="Error analysis for the Global Positioning System">[GPS error analysis]</a></sup>. The values are typical for a simple receiver.

There are four main ways to do better:

| Method | How it works | What it reaches |
|---|---|---|
| **Two frequencies** | The upper air delays low frequencies more. Compare two, and the delay can be worked out. | removes most of the largest error |
| **DGNSS** (differential) | A station at a known place sees how wrong the satellites are and passes this on by radio. | about a metre near the station<sup class="oil-ref tb-ref"><a href="#r-Ldg" title="DGNSS fundamentals">[ESA Navipedia, DGNSS]</a></sup> |
| **RTK** (real-time kinematic) | A nearby station again, but the receiver counts the 19 cm waves themselves as well as the code. | about a centimetre, near the station<sup class="oil-ref tb-ref"><a href="#r-Lrtk" title="Real-time kinematic positioning">[Real-time kinematic]</a></sup> |
| **Galileo HAS** (High Accuracy Service) | The satellites send fine corrections for orbit and clock, free of charge, to receivers built for it. | 20 cm sideways, 40 cm in height<sup class="oil-ref tb-ref"><a href="#r-Lhas" title="New Galileo service set to deliver 20 cm accuracy">[ESA, Galileo HAS]</a></sup> |

RTK is the reason why a tractor can drive the same track to the width of a finger, and why surveyors rarely need a tape.

### Four systems, one receiver

GPS was the first, and there are now four. Together they are called **GNSS**, global navigation satellite systems. A new phone listens to all of them.

| | GPS | Galileo | GLONASS | BeiDou |
|---|---|---|---|---|
| Run by | United States | European Union | Russia | China |
| Satellites listed, 31 Dec 2026<sup class="oil-ref tb-ref"><a href="#r-Lcalc" title="Speeds, periods, delays, footprints, signal strengths and heights computed from textbook formulas and the CelesTrak elements (bin/radio_article/40_orbits.py)">[own calculation]</a></sup> | 32 | 32, of which 28 marked usable<sup class="oil-ref tb-ref"><a href="#r-Lgsc" title="Constellation information">[Galileo service centre]</a></sup> | 29 | 37 |
| Height | 20,200 km<sup class="oil-ref tb-ref"><a href="#r-Lspace" title="Space segment">[GPS.gov, satellites]</a></sup> | 23,200 km | 19,100 km<sup class="oil-ref tb-ref"><a href="#r-Lglo" title="GLONASS space segment">[ESA Navipedia, GLONASS]</a></sup> | 28 at about 21,500 km, 9 at about 35,800 km |
| One turn | 11 h 58 min | 14 h 5 min | 11 h 15 min | 12 h 53 min, or one day |
| Horizontal accuracy, as published | at most 8 m, 95 % of the time (promise)<sup class="oil-ref tb-ref"><a href="#r-Lsps" title="GPS Standard Positioning Service performance standard, 5th edition">[SPS standard 2020]</a></sup> | under 1.7 m, 95 % (measured)<sup class="oil-ref tb-ref"><a href="#r-Lpan" title="Galileo performance analysis report, April to June 2024">[FAA, Galileo Q2 2024]</a></sup> | 5 to 10 m (old specification)<sup class="oil-ref tb-ref"><a href="#r-Lglp" title="GLONASS performances">[ESA Navipedia, GLONASS accuracy]</a></sup> | at most 9 m, 95 % (promise)<sup class="oil-ref tb-ref"><a href="#r-Lbds" title="BeiDou Navigation Satellite System Open Service Performance Standard, version 3.0">[BeiDou standard 3.0]</a></sup> |

Do not read the last row as a ranking. A promise is a worst case and a measurement is a good day: the Galileo figure was taken by the US aviation authority with fixed, high-quality receivers in April to June 2024. For ordinary phones under open sky, the US government quotes about 4.9 metres<sup class="oil-ref tb-ref"><a href="#r-Lacc" title="GPS accuracy">[GPS.gov, accuracy]</a></sup>. Between tall houses it is much worse, since the signal arrives by way of a wall.

{: .da-bridge}
If the message is so slow and the signal so weak, why does your phone show the right street after two seconds, even indoors?

<h2 id="phone-position" data-rail="Phones and jamming"><span class="num">50</span>Shortcuts in the phone, and trouble in the Baltic</h2>

**Assisted GPS.** A receiver that knows nothing must first collect the orbit data at 50 bits per second. The complete almanac takes 12.5 minutes<sup class="oil-ref tb-ref"><a href="#r-Lagps" title="Assisted GNSS">[Assisted GNSS]</a></sup>. Your phone fetches the same data over the mobile network in a moment. It also knows roughly where it is and what time it is, so it knows which satellites to look for. Only the listening itself is left to do.

**Cell and Wi-Fi.** Indoors the phone often uses no satellite at all. It hears which mobile cells and which Wi-Fi routers are near and asks a database where they are. Phones built those databases themselves: Apple says that iPhones with location switched on regularly send the positions of nearby routers and masts to the company, in encrypted form<sup class="oil-ref tb-ref"><a href="#r-Lapl" title="Location Services and privacy">[Apple, location]</a></sup>. That is why the map works in the underground station, and why it can be wrong when a router has moved house.

### Jamming and spoofing

A signal this weak is easy to disturb. Two words are used. **Jamming** means drowning it in noise: the receiver loses its position and says so. **Spoofing** means sending false satellite signals: the receiver shows a position and it is wrong. For aviation the second is the more awkward one, because nothing on the display says that something has failed.

Around the Baltic Sea both are part of daily life. The Finnish agency Traficom wrote in 2026 that interference is observed in aviation around the clock in southern and central Finland, and that reports rose in spring; it adds that Finland's mobile networks do not depend on satellite time alone<sup class="oil-ref tb-ref"><a href="#r-Ltraf" title="Interference affecting mobile communications and satellite navigation services continues in Finland">[Traficom 2026]</a></sup>. A report by several neighbouring states counted **122,600 flights** affected over northern Europe in the first four months of 2025, 27.4 % of the flights in April, and named Russia as the origin<sup class="oil-ref tb-ref"><a href="#r-Lflights" title="Thousands of flights in Europe affected by Russian GPS jamming">[Ukrainska Pravda, Sept 2025]</a></sup>. In November 2026 severe interference was again reported around Stockholm, Gotland, Tallinn and Helsinki<sup class="oil-ref tb-ref"><a href="#r-Leuro" title="GPS disruptions reported in Estonia, Sweden and Finland">[European Pravda, Nov 2026]</a></sup>. The European aviation agency EASA lists the Baltic among the regions with a notable increase since February 2022, together with the Black Sea, the Middle East and others<sup class="oil-ref tb-ref"><a href="#r-Leasa" title="Global navigation satellite system outages and alterations">[EASA]</a></sup>.

Airliners do not fall out of the sky when this happens. They have inertial sensors that track every turn, and radio beacons on the ground, one of the older uses of radio that nobody wants to switch off any more. Galileo has begun to sign its messages with a digital signature, so that a receiver can check that they are genuine<sup class="oil-ref tb-ref"><a href="#r-Lgsc" title="Constellation information">[Galileo service centre]</a></sup>.

{: .da-bridge}
So far the satellite talked and the ground listened. The next step is to talk back.

<h2 id="satphone" data-rail="Satellite phones"><span class="num">51</span>Satellite phones: a mobile network with the masts in orbit</h2>

Mobile masts stand where people live. Most of the Earth's surface, the oceans above all, has no signal. Satellite phones were made for ships, deserts, mountains and disasters. There are two schools, and they follow directly from the heights.

**The low school: Iridium.** It has 66 working satellites at about 780 km, in six rings over the poles with 11 satellites each, plus spares<sup class="oil-ref tb-ref"><a href="#r-biri" title="Iridium satellite constellation">[Wikipedia: Iridium]</a></sup><sup class="oil-ref tb-ref"><a href="#r-Liri" title="The Iridium network">[Iridium]</a></sup>. The designers first planned 77, and element number 77 is iridium, hence the name<sup class="oil-ref tb-ref"><a href="#r-biri" title="Iridium satellite constellation">[Wikipedia: Iridium]</a></sup>. What makes it special are the **cross links**: each satellite is in radio contact with four neighbours<sup class="oil-ref tb-ref"><a href="#r-Liri" title="The Iridium network">[Iridium]</a></sup>. A call from the South Pole climbs to the satellite overhead, hops from satellite to satellite, and comes down wherever there is a ground station. No ground station has to be near the caller. The system covers the entire Earth, poles included.

**Globalstar** flies higher, at about 1,414 km, and leaves out the links. Its satellites are mirrors in the sky, what engineers call a *bent pipe*: whatever comes up is sent straight down again. This is simpler and cheaper. It also means that the satellite must see you **and** a ground station at the same moment, and in the middle of an ocean it does not. Globalstar had 24 such stations<sup class="oil-ref tb-ref"><a href="#r-Lgsw" title="Globalstar">[Globalstar]</a></sup>.

**The high school: Inmarsat and Thuraya.** Inmarsat began with ships and had 14 geostationary satellites in 2019; since May 2023 it belongs to the American company Viasat<sup class="oil-ref tb-ref"><a href="#r-Linm" title="Inmarsat">[Inmarsat]</a></sup>. Thuraya, from the United Arab Emirates, serves about 150 countries<sup class="oil-ref tb-ref"><a href="#r-Lthu" title="Thuraya">[Thuraya]</a></sup> with a few geostationary satellites. The newest, Thuraya-4, entered service in November 2025<sup class="oil-ref tb-ref"><a href="#r-Lthu4" title="Space42&#x27;s Thuraya-4 satellite enters service">[Via Satellite, Nov 2025]</a></sup>. A few satellites are enough, but the handset has to reach 36,000 km. So the satellite needs a very large antenna, the phone must point roughly at one spot in the sky, and every reply comes half a second late.

{: .da-bridge}
All of these carry voice and short messages. Carrying the whole internet takes much more bandwidth, and thousands of satellites.

<h2 id="starlink" data-rail="Starlink"><span class="num">52</span>Starlink: internet from a flat dish</h2>

Satellite internet is older than Starlink. It came from geostationary satellites, it worked, and it was sluggish: every click waited half a second and more. SpaceX, the American rocket company, took the other road: fly low, and pay for it with numbers. In October 2026 it reported **13.6 million consumer subscribers in 174 countries or markets** and about 11,100 satellites<sup class="oil-ref tb-ref"><a href="#r-Lbb" title="Starlink reaches 13.6 million subscribers globally">[Broadband Breakfast, Oct 2026]</a></sup>.

The figure follows one click through the system.

<figure class="lr-fig" id="sl-walk" data-lr="sl_walk" markdown="0"><header><span class="lr-title">One web page, from the dish on the roof and back</span><span class="lr-kind">step by step</span></header><div class="lr-stage" style="min-height:480px"></div><figcaption>The path of one request. The distances and the light times on it are calculated for a satellite at 475 km, seen 45° above the horizon. The rest of the time goes to waiting for a turn, to computers and to glass fibre, and is shown as a remainder up to the median that Starlink reported for the United States in June 2025. Not to scale. Source: own calculation, Starlink as reported by The Register.</figcaption></figure>
**The dish does not move, and still it aims.** On the roof lies a flat plate with many hundreds of tiny antennas. If all of them send at the same instant, their waves add up straight ahead. If each one sends a tiny moment later than its neighbour, the common wave front is tilted, and the beam points to the side. This is a **phased array**. The section on [sharing the air](#share-air) shows the same trick on a mobile mast. A computer changes the delays, so the beam follows a satellite at 7.6 km/s across the sky and jumps to the next one without anything turning.

**Two bands.** Between dish and satellite Starlink uses the **Ku band**; the downlink lies at 10.7 to 12.7 GHz<sup class="oil-ref tb-ref"><a href="#r-Lku" title="Signal structure of the Starlink Ku-band downlink">[Humphreys et al. 2023]</a></sup>, next to satellite television. The big ground stations also use the higher **Ka band**, which offers more room and suffers more from rain.

**The gateway.** The satellite passes the data to a ground station, the gateway, where it enters the ordinary glass fibre net. An analyst firm put the number of gateways at about 503 worldwide in spring 2026, after about 240 in 2024<sup class="oil-ref tb-ref"><a href="#r-Lquil" title="Analyst: SpaceX making 340 satellites per month">[Quilty, April 2026]</a></sup>. Other counts are lower, partly because people count sites differently.

**Lasers.** Where no gateway is near, over the ocean for example, the satellite sends the data to a neighbour by laser and that one passes it on. When undersea cables or local networks fail, Starlink reports, these links lead the traffic around the damage<sup class="oil-ref tb-ref"><a href="#r-Lprog" title="Starlink progress report 2025">[Starlink report 2025]</a></sup>. In empty space light is also about half as fast again as in glass, so on very long routes the way through orbit can be the quicker one.

### Fast, but shared

The speeds are good. The analysts of Ookla measured a median download of **165.71 Mbit/s** in 27 European countries in the first quarter of 2026. In 11 of them that was more than the average fixed line. The fixed networks had the shorter delay in all 27, and the better upload in 26<sup class="oil-ref tb-ref"><a href="#r-Look" title="Starlink now faster than wireline in one third of European markets">[Ookla, Q1 2026]</a></sup>. Median means that half of the measurements were better and half worse. The delay was 25.7 ms in the median at peak hours in the United States in June 2025<sup class="oil-ref tb-ref"><a href="#r-Lreg" title="Starlink network update: median latency, capacity, third-generation satellites">[The Register, July 2025]</a></sup>.

There is a limit that more dishes cannot remove. All customers in one **cell**, a patch of ground many kilometres across, share the same beams from the sky. Researchers in Texas who took the signal apart found eight channels of 240 MHz each<sup class="oil-ref tb-ref"><a href="#r-Lku" title="Signal structure of the Starlink Ku-band downlink">[Humphreys et al. 2023]</a></sup>. Suppose each hertz carries 4 bits per second, a fair value for a good link. Then one channel holds about 1 Gbit/s, and all eight hold 8<sup class="oil-ref tb-ref"><a href="#r-Lcalc" title="Speeds, periods, delays, footprints, signal strengths and heights computed from textbook formulas and the CelesTrak elements (bin/radio_article/40_orbits.py)">[own calculation]</a></sup>. That is plenty for a hundred farms. For a city block, it is less than one glass fibre. Satellite internet is made for places where few people live, on land, at sea and in the air.

The next generation should widen the pipe. Each V3 satellite is said to handle about 1,000 Gbit/s down, ten times its predecessor<sup class="oil-ref tb-ref"><a href="#r-Lv3" title="SpaceX targets near-gigabit Starlink speeds in 2027 following Starship V3 deployments">[SatNews, Dec 2026]</a></sup>. It is so large that it needs the new Starship rocket. On 28 December 2026, 48 of them had reached their working height<sup class="oil-ref tb-ref"><a href="#r-Lcon" title="Enormous (mega) satellite constellations">[McDowell, 28 Dec 2026]</a></sup>.

{: .da-bridge}
One company owns two thirds of all satellites. Others would like to change that.

<h2 id="starlink-rivals" data-rail="The others"><span class="num">53</span>The others: Amazon, OneWeb, Europe, China</h2>

| Network | Behind it | At working height, 28 Dec 2026<sup class="oil-ref tb-ref"><a href="#r-Lcon" title="Enormous (mega) satellite constellations">[McDowell, 28 Dec 2026]</a></sup> | Planned | Note |
|---|---|---|---|---|
| **Starlink** | SpaceX, USA | 9,800 | tens of thousands | about 11,100 in orbit in total |
| **OneWeb** | Eutelsat, France | 637 | 588 plus spares | at 1,200 km; sells to companies, ships and states |
| **Amazon Leo**, formerly Kuiper | Amazon, USA | 385 | 3,232 | more than 450 deployed by 19 Dec 2026<sup class="oil-ref tb-ref"><a href="#r-Lleo" title="Amazon Leo mission updates: more than 450 satellites in orbit">[Amazon, Dec 2026]</a></sup> |
| **Guowang** | state-owned, China | 251 | 12,992 and more | |
| **Qianfan** | Shanghai, China | 224 | about 16,000 | |
| **IRIS²** | European Union | 0 | 348 | 330 low and 18 medium satellites<sup class="oil-ref tb-ref"><a href="#r-Liris" title="Commission accelerates IRIS² deployment with enhanced security and expanded satellites network">[EUSPA, Aug 2026]</a></sup> |

Amazon was meant to have half of its network, 1,616 satellites, up by 30 July 2026. It ran short of rockets, and the American regulator waived the date but kept the final one: all 3,232 by 30 July 2029<sup class="oil-ref tb-ref"><a href="#r-Lfcc" title="Order DA 26-553: Amazon Leo deployment milestones">[FCC order, June 2026]</a></sup>. In November 2026 the first Vulcan rocket to carry Leo satellites failed, and they were lost<sup class="oil-ref tb-ref"><a href="#r-Lleo" title="Amazon Leo mission updates: more than 450 satellites in orbit">[Amazon, Dec 2026]</a></sup>.

Europe is building **IRIS²**, mainly for governments, rescue services and armed forces that do not want to depend on a foreign company. In August 2026 the plan was enlarged by 66 satellites to 348, with services to follow step by step from 2029<sup class="oil-ref tb-ref"><a href="#r-Liris" title="Commission accelerates IRIS² deployment with enhanced security and expanded satellites network">[EUSPA, Aug 2026]</a></sup>.

{: .da-bridge}
All of these need a dish or a special terminal. The most ambitious idea is to leave that out.

<h2 id="direct" data-rail="Straight to the phone"><span class="num">54</span>Straight to an ordinary phone</h2>

Why is this hard? Your phone sends with at most **0.2 watts**<sup class="oil-ref tb-ref"><a href="#r-Lhack" title="How modern smartphones talk to satellites">[Hackaday, Nov 2026]</a></sup>, a hundredth of a small light bulb, from an antenna the size of a finger that radiates in all directions. It was built for a mast a few kilometres away. The satellite is some 360 km away even when it is straight overhead. Compared with a mast at 2 km that is 180 times the distance, and so 32,400 times less signal<sup class="oil-ref tb-ref"><a href="#r-Lcalc" title="Speeds, periods, delays, footprints, signal strengths and heights computed from textbook formulas and the CelesTrak elements (bin/radio_article/40_orbits.py)">[own calculation]</a></sup>. Three problems follow.

1. **Strength.** The phone cannot get bigger, so the satellite's antenna must.
2. **Speed.** The satellite flies at 7.7 km/s. Coming towards you its frequency sounds higher, going away lower, like the siren of an ambulance. This is the Doppler effect. At 1.9 GHz it is up to some 45,000 hertz. An ordinary 4G phone sorts its signal into slots of 15,000 hertz and copes with half a slot at most, so the satellite has to shift its frequency in advance to suit the middle of the beam<sup class="oil-ref tb-ref"><a href="#r-Ldopp" title="Analysis of the effect of Doppler on direct-to-cell">[Notre Dame study, Nov 2026]</a></sup><sup class="oil-ref tb-ref"><a href="#r-Lcalc" title="Speeds, periods, delays, footprints, signal strengths and heights computed from textbook formulas and the CelesTrak elements (bin/radio_article/40_orbits.py)">[own calculation]</a></sup>.
3. **Sharing.** A beam from space covers a whole district, where a mast covers a few streets. Everybody in it shares one small channel.

<figure class="lr-fig" id="direct-link" data-lr="direct_link" markdown="0"><header><span class="lr-title">How much weaker than a mast 2 km away</span><span class="lr-kind">chart</span></header><div class="lr-stage" style="min-height:300px"></div><figcaption>The loss from distance alone, with equal transmitters and antennas; each step to the right means ten times weaker. Clear line of sight, satellite straight overhead. Bigger antennas in orbit win back part of it. Source: own calculation.</figcaption></figure>
Three answers are in use or under test:

**Apple with Globalstar.** Since the iPhone 14 you can text the emergency services by satellite. You must be outside with a clear view of the sky, and the phone shows you where to point<sup class="oil-ref tb-ref"><a href="#r-Lsos" title="Use Emergency SOS via satellite on your iPhone">[Apple, Emergency SOS]</a></sup><sup class="oil-ref tb-ref"><a href="#r-Lhack" title="How modern smartphones talk to satellites">[Hackaday, Nov 2026]</a></sup>. It sends very little, very slowly, and that wins back strength, exactly as with GPS. In April 2026 Amazon agreed to buy Globalstar for about 11.6 billion dollars. The deal is expected to close in 2027, and Amazon says the iPhone service will go on<sup class="oil-ref tb-ref"><a href="#r-Lamz" title="Apple and Amazon ink satellite deal amid Globalstar takeover">[MacRumors, April 2026]</a></sup>.

**Starlink Direct to Cell.** About 650 satellites carry a complete mobile base station and fly low, at 330 to 370 km<sup class="oil-ref tb-ref"><a href="#r-Lhack" title="How modern smartphones talk to satellites">[Hackaday, Nov 2026]</a></sup>. To an ordinary 4G phone they look like a mast of its own network that happens to be far away. At the end of 2025 SpaceX reported more than 6 million people using it in a typical month<sup class="oil-ref tb-ref"><a href="#r-Lprog" title="Starlink progress report 2025">[Starlink report 2025]</a></sup>, and in October 2026 it spoke of 22 million monthly users, reached through partner mobile companies<sup class="oil-ref tb-ref"><a href="#r-Ldtc" title="SpaceX targets early 2028 for own D2D service launch">[Mobile World Live, Oct 2026]</a></sup>. Deutsche Telekom has signed for the next generation: launch in 2028, in ten European countries, with new phones that know the satellite band<sup class="oil-ref tb-ref"><a href="#r-Ltel" title="Telekom closes the last whitespots in Europe with Starlink satellite-to-mobile">[Deutsche Telekom, March 2026]</a></sup>.

**AST SpaceMobile.** This Texan company goes for size. Its newer satellites unfold an antenna of nearly 2,400 square feet, about 220 m², close to a tennis court. In August 2026 it had launched 13 of its BlueBird satellites and lost one of them to a rocket failure in April<sup class="oil-ref tb-ref"><a href="#r-Last" title="AST SpaceMobile puts 3 more BlueBird satellites in orbit">[GCN, Aug 2026]</a></sup>. It takes several dozen for service without gaps.

None of these replaces a mast. They fill the white patches on the map. For that they need only a little: a text message is a few hundred bits.

{: .da-bridge}
From the newest use of satellites, back to the one that has hung on the house wall since 1989.

<h2 id="satellite-tv" data-rail="Satellite TV"><span class="num">55</span>Satellite television: one spot in the sky</h2>

In the German-speaking countries almost every dish looks at the same point: **19.2° east**, above the equator over Central Africa. There stand the Astra satellites of the Luxembourg company SES. In Germany 15.46 million households got their television by satellite in 2025, 43.7 % of all TV households, more than by cable (35.2 %)<sup class="oil-ref tb-ref"><a href="#r-Ltv" title="Astra TV-Monitor 2025, press release">[Astra TV-Monitor 2025]</a></sup>.

This is where the geostationary orbit shows its best side. One satellite sends one programme once, and it does not matter whether ten people watch or ten million. The delay of a quarter of a second bothers nobody. The way of the picture is short to tell:

1. The broadcaster sends its programme from a large dish on the ground up to the satellite.
2. The satellite moves it to another frequency, amplifies it and sends it back over half of Europe. One such channel through the satellite is called a **transponder**. At 19.2° east there are well over a hundred of them<sup class="oil-ref tb-ref"><a href="#r-Lastra" title="Astra 19.2°E">[Astra 19.2° E]</a></sup>.
3. The wave arrives in the Ku band, at 10.7 to 12.75 GHz. The dish bends it onto the small box at the end of the arm.
4. The box is the **LNB**, the low-noise block converter. A cable would swallow 12 GHz within a few metres. So the LNB amplifies the signal and mixes it with a tone of 9.75 or 10.6 GHz of its own<sup class="oil-ref tb-ref"><a href="#r-Llnb" title="Low-noise block downconverter">[LNB]</a></sup>. What remains is the difference: 11.75 GHz minus 10.6 GHz is 1.15 GHz, and that runs well through a cable.
5. The receiver turns it back into data. The standard is **DVB-S2**. A common setting on Astra has 22 million symbols per second, in eight phases, so 3 bits per symbol<sup class="oil-ref tb-ref"><a href="#r-Ltp" title="Astra 1N (19.2°E) transponder 109">[KingOfSat]</a></sup>. A third or so goes into error protection. About 40 Mbit/s are left, enough for several HD channels on one transponder<sup class="oil-ref tb-ref"><a href="#r-Lcalc" title="Speeds, periods, delays, footprints, signal strengths and heights computed from textbook formulas and the CelesTrak elements (bin/radio_article/40_orbits.py)">[own calculation]</a></sup>. DVB-S2 carries about 30 % more than the older DVB-S in the same space<sup class="oil-ref tb-ref"><a href="#r-Ldvb" title="DVB-S2">[DVB-S2]</a></sup>.

Heavy rain swallows part of a 12 GHz wave. In a thunderstorm the picture stutters, then stops. The error protection hides the loss until it cannot any more, and that is why digital pictures fail so suddenly.

{: .da-bridge}
Television, position, internet: there is one more group up there, and at the other end of all of them stands a dish on the ground.

<h2 id="ground-stations" data-rail="Weather, time, ground"><span class="num">56</span>Weather, time, and the stations on the ground</h2>

**Weather.** The cloud film in the evening news comes from geostationary satellites. Europe's are called **Meteosat**. From their fixed place they see the same half of the Earth all the time, so single pictures become a film. The newest generation started with Meteosat-12, launched in December 2022 and in main service since 2025. Its sister MTG-S1 followed in July 2025<sup class="oil-ref tb-ref"><a href="#r-Lmet" title="Meteosat">[Meteosat]</a></sup>. Others fly low over the poles, closer and with sharper eyes, and see each place only a few times a day. The pictures travel to the ground by radio like everything else. The centre is EUMETSAT in Darmstadt<sup class="oil-ref tb-ref"><a href="#r-Leum" title="Ground segment">[EUMETSAT, ground]</a></sup>.

**Time.** A GPS receiver on the roof is the cheapest very good clock there is. It keeps base stations of the mobile network in step, so that neighbours do not talk at the same moment. In central Europe there is also an old-fashioned long wave signal for clocks, DCF77, which needs no satellite.

**Ground stations.** Every satellite network has a second half that nobody photographs.

| Network | On the ground |
|---|---|
| GPS | a master control station at Schriever in Colorado and a second one in reserve, 11 command antennas and 16 monitoring sites around the world<sup class="oil-ref tb-ref"><a href="#r-Lctl" title="Control segment">[GPS.gov, ground]</a></sup> |
| Galileo | two control centres, Oberpfaffenhofen near Munich and Fucino in Italy, with sensor and uplink stations worldwide<sup class="oil-ref tb-ref"><a href="#r-Lgseg" title="Galileo ground segment">[ESA Navipedia, Galileo ground]</a></sup> |
| Starlink | about 503 gateways (estimate, spring 2026)<sup class="oil-ref tb-ref"><a href="#r-Lquil" title="Analyst: SpaceX making 340 satellites per month">[Quilty, April 2026]</a></sup> |
| Globalstar | 24 gateways<sup class="oil-ref tb-ref"><a href="#r-Lgsw" title="Globalstar">[Globalstar]</a></sup> |
| EUMETSAT | control centre in Darmstadt<sup class="oil-ref tb-ref"><a href="#r-Leum" title="Ground segment">[EUMETSAT, ground]</a></sup> |

The monitoring stations of a navigation system close a circle. They stand at places that are known to the centimetre, listen to the satellites like any phone, and calculate backwards: where must the satellite be, and how wrong is its clock? The result goes up by radio, and the satellite sends it out to everybody.

So a satellite is never alone. It is the high point of a path that begins and ends on the ground, and for most of that path the data run through glass.

{: .da-bridge}
A network of masts, a network in orbit and a net of glass fibre: they are parts of one system, and the phone in your pocket changes between them without asking.

<p class="da-part">Part VII<strong>At home, in the car, on the air, and under the sea</strong></p>

<h2 id="wifi" data-rail="Wi-Fi"><span class="num">57</span>Wi-Fi: a cable replaced by air</h2>

The word Wi-Fi is often used as if it meant the internet. It means something much smaller. **Wi-Fi is the last few metres.** It replaces the cable between a device and a small box in the flat, and at that box its job ends. The internet begins behind the box, on a wire or a glass fibre. This explains a common puzzle: a phone can show full Wi-Fi bars and still load nothing. The bars describe the air between phone and box. They know nothing about the line in the wall.

The box is usually called a **router**, and it is really four devices in one housing. The *modem* speaks the language of the line in the wall. The *router* proper decides which packet goes where: this one to the television, that one out to the world. The *switch* serves the devices that hang on a cable. The *access point* is the radio, and only that part is Wi-Fi.

### Three bands that nobody has to pay for

A mobile operator buys its frequencies. A Wi-Fi router uses ranges that the regulator has opened to everybody, on two conditions: send weakly, and put up with the others. In Germany there are three.

| Band | Range open for Wi-Fi | Strongest signal allowed | Character |
|---|---|---|---|
| 2.4 GHz | 2,400 to 2,483.5 MHz | 0.1 watt | reaches far, goes through walls, crowded: Bluetooth and others live here too |
| 5 GHz | 5,150 to 5,350 and 5,470 to 5,725 MHz | 0.2 watt indoors in the lower part, 1 watt in the upper part | much more room, weaker behind walls; shared with weather radar |
| 6 GHz | 5,945 to 6,425 MHz | 0.2 watt | newest and emptiest, best within one room |

Powers from<sup class="oil-ref tb-ref"><a href="#r-ebfsw" title="Wireless technologies: DECT, WLAN and Bluetooth, transmit powers and assessment">[BfS 2026, wireless]</a></sup>, ranges from<sup class="oil-ref tb-ref"><a href="#r-ebfsw" title="Wireless technologies: DECT, WLAN and Bluetooth, transmit powers and assessment">[BfS 2026, wireless]</a></sup><sup class="oil-ref tb-ref"><a href="#r-emob" title="WLAN-Frequenzen in Deutschland: 2,4 GHz, 5 GHz und 6 GHz im Vergleich">[mobiFlip 2026]</a></sup>. The figure counts everything the antenna sends in its strongest direction, a measure called EIRP. One watt is the power of a small bicycle lamp. A Wi-Fi router whispers.

Each band is cut into **channels**. A channel is a slice of frequencies, and its width decides how much it can carry: twice the width, twice the data, as the part on [symbols and bandwidth](#capacity) explains. An ordinary channel is 20 MHz wide. Neighbouring slices can be joined to 40, 80, 160 and, in the 6 GHz band, 320 MHz.

The 2.4 GHz band has an old flaw. Its channels are numbered from 1 to 13, but their centres lie only 5 MHz apart, while each needs about 20. So channel 1 and channel 3 are not two channels. They are the same air with a small shift. Only three fit side by side without touching, commonly 1, 6 and 11<sup class="oil-ref tb-ref"><a href="#r-emob" title="WLAN-Frequenzen in Deutschland: 2,4 GHz, 5 GHz und 6 GHz im Vergleich">[mobiFlip 2026]</a></sup>. Beside a dozen neighbours, three is very few.

### Listen before you talk

Here is the most important fact about Wi-Fi. **On one channel, only one device can speak at a time.** That goes for all devices together: the router, the phone, the television, and the neighbour's router if it is on the same channel and close enough to be heard. Two at once would garble each other.

A mobile network solves this with a conductor: the base station tells each phone when to send. Wi-Fi has no conductor for the whole house. It uses manners.

1. **Listen.** A device that wants to send first checks whether the channel is quiet.
2. **Wait a little.** If it is quiet, the device waits a short fixed time. If somebody is speaking, it waits until that is over.
3. **Draw a number.** It then picks a random number of tiny steps, often of 9 millionths of a second each, and counts down<sup class="oil-ref tb-ref"><a href="#r-ewmod" title="A model of WiFi performance with bounded latency">[Teigen et al. 2021]</a></sup>. The one with the smallest number goes first. The others stop counting and carry on after the next silence.
4. **Send, and wait for the receipt.** The receiver answers every packet with a short "got it". If no receipt comes, two devices probably drew the same number. Both draw again, now from a larger pot<sup class="oil-ref tb-ref"><a href="#r-ecsma" title="Carrier-sense multiple access with collision avoidance">[Wikipedia, CSMA/CA]</a></sup>.

The method is called *carrier sense multiple access with collision avoidance*. It is robust, it needs no planning, and it is why a router from any shop works beside any other. The price is time: waiting, counting and receipts carry no data.

<figure class="lr-fig" id="e-wifi" data-lr="wifi" markdown="0"><header><span class="lr-title">How much air is left for you?</span><span class="lr-kind">model</span></header><div class="lr-stage" style="min-height:560px"></div><figcaption>Your network is the dark block. Add neighbours, change the band and the width of your channel, and watch the strip of air below: every block is one transmission, and only one can be on the air at a time where channels overlap. The model draws random waiting numbers as real devices do. Assumed: every neighbour within the overlap hears you and wants the air 30 per cent of the time, you want it always, a transmission lasts 2 milliseconds, neighbours use 20 MHz at 2.4 GHz, 80 MHz at 5 and 6 GHz. Source: own simulation of the rules in the text.</figcaption></figure>
The model shows why Wi-Fi gets slower in the evening although the router is as good as in the morning. The signal is still strong. The *turns* have become rare. It also shows a trap. A wider channel is faster when the house is quiet, but it touches more neighbours, so in a crowded building the narrow channel can win.

One slow device makes things worse for all. Taking turns is by transmission, and an old tablet two walls away needs far longer for the same amount of data. While it stammers, everybody waits.

What helps, in order of effect: put the television and the desktop computer on a cable, which takes them out of the air. Use 5 or 6 GHz, where there is more room. Place the router in the open and in the middle of the flat. Only then think about a new one.

### From Wi-Fi 4 to Wi-Fi 8

The generations differ mainly in how well they use the same air.

| Name | From | What was new, in one sentence |
|---|---|---|
| Wi-Fi 4 | 2009 | several antennas send different data at the same time, and channels can be 40 MHz wide |
| Wi-Fi 5 | 2013 | 80 and 160 MHz channels at 5 GHz, and a beam aimed at the receiver |
| Wi-Fi 6 and 6E | 2019, 2021 | one transmission is divided among several devices, as in mobile networks<sup class="oil-ref tb-ref"><a href="#r-ewf6" title="Wi-Fi 6: rates and OFDMA">[Wikipedia, Wi-Fi 6]</a></sup>; 6E adds the 6 GHz band |
| Wi-Fi 7 | 2024 | channels of 320 MHz, and one device can use several bands at once<sup class="oil-ref tb-ref"><a href="#r-ewfa" title="Discover Wi-Fi: Wi-Fi 6, Wi-Fi 7">[Wi-Fi Alliance]</a></sup> |
| Wi-Fi 8 | planned for 2028 | hardly more speed; routers coordinate with each other, so that fewer packets are late or lost<sup class="oil-ref tb-ref"><a href="#r-eabi" title="Wi-Fi 8 presents both lucrative opportunities and challenges">[ABI Research 2026]</a></sup> |

The second draft of Wi-Fi 8 went to a vote in the summer of 2026, and the market researchers of ABI expect the first routers in 2027<sup class="oil-ref tb-ref"><a href="#r-eabi" title="Wi-Fi 8 presents both lucrative opportunities and challenges">[ABI Research 2026]</a></sup>. It is the first generation that no longer promises a higher top speed as its main point. That is a sensible sign: the top speed on the box is reached a metre away from the router with nobody else around.

**Mesh** means several access points under one name. The device moves from one to the next as you walk through the house. It cures bad reception, since each hop is short. It does not create air: if the boxes talk to each other by radio, every packet is sent twice, once to the box and once onwards. A cable between the boxes avoids that.

A word on safety. Everybody in range can receive the waves, so the content is encrypted, with a key made from the password and fresh numbers for every connection. A web address that begins with *https* is encrypted a second time, from the phone all the way to the server. The router sees the address, and cannot read the page.
{: .da-bridge}
Wi-Fi is made for a lot of data over a room or two. Much of what surrounds us needs the opposite: a little data, over an arm's length, from a battery the size of a coin.

<h2 id="bluetooth" data-rail="Bluetooth"><span class="num">58</span>Bluetooth: 1,600 jumps a second</h2>

Headphones, a mouse, a watch, a hearing aid, a car's loudspeaker: they all use **Bluetooth**, and they use it in the 2.4 GHz band, the most crowded one. Wi-Fi copes with the crowd by listening and waiting. Bluetooth copes by never staying anywhere.

Classic Bluetooth divides the band into 79 narrow channels, each 1 MHz wide. Sender and receiver change channel **1,600 times a second**<sup class="oil-ref tb-ref"><a href="#r-bbt" title="Bluetooth">[Wikipedia: Bluetooth]</a></sup>. Each stop therefore lasts 625 millionths of a second, enough for one small packet. Then both jump. The order looks random, but both calculate it from the same two ingredients: the address of the leading device and its clock. So they always meet again, and a stranger who does not know the order hears only scraps.

If a stop happens to be occupied by a router, that one packet is lost and is sent again elsewhere. Better still, the devices keep a list of bad channels and leave them out. This is called *adaptive frequency hopping*<sup class="oil-ref tb-ref"><a href="#r-bbt" title="Bluetooth">[Wikipedia: Bluetooth]</a></sup>.

<figure class="lr-fig" id="e-hop" data-lr="hop" markdown="0"><header><span class="lr-title">Meeting on 79 channels</span><span class="lr-kind">model</span></header><div class="lr-stage" style="min-height:430px"></div><figcaption>Each dot is one packet: time runs to the right, 625 millionths of a second per column, and the channel is the height. The band in the middle is a busy Wi-Fi channel. Switch on the avoidance and the jumps leave it out. The order here is random and stands for the calculated one. Source: channel count and rate from the Bluetooth specification as summarised by Wikipedia; own drawing.</figcaption></figure>
How do headphones make music out of packets? The phone compresses the sound to roughly a quarter of its size or less, cuts it into packets, and the earpiece collects some of them before it starts to play. That small store hides the losses. It is also the reason why lips and sound can drift apart in a film: the sound is late by the length of the store. Good players delay the picture by the same amount.

**Bluetooth Low Energy** is a second, simpler radio under the same name. It uses 40 channels, 2 MHz apart, and three of them are reserved for calling out "I am here"<sup class="oil-ref tb-ref"><a href="#r-ebtc" title="Comparison of Bluetooth BR/EDR and Bluetooth LE specifications">[MathWorks]</a></sup>. A sensor sleeps nearly all the time, wakes for a few thousandths of a second, calls, and sleeps again. The strongest class of Bluetooth may send 100 milliwatts, but most devices on the market stay at 2.5 or at 1<sup class="oil-ref tb-ref"><a href="#r-ebfsw" title="Wireless technologies: DECT, WLAN and Bluetooth, transmit powers and assessment">[BfS 2026, wireless]</a></sup>. That is how a coin cell lasts a year.

**A tracker such as Apple's AirTag** is built on exactly this. It contains no satellite receiver and no mobile phone. It only calls out, in Bluetooth Low Energy, a number that changes regularly. Any iPhone that passes hears it, adds its *own* position, encrypts the pair, and passes it on. In early 2021 about a billion devices were estimated to take part<sup class="oil-ref tb-ref"><a href="#r-etag" title="AirTag">[Wikipedia, AirTag]</a></sup>. So the tag knows nothing about where it is. Strangers' phones know, without their owners noticing, and only the owner of the tag can read the result. Because the same trick could be used to follow a person, phones warn when an unknown tag travels along with them.

For the last few metres the tag has a second radio, *ultra-wideband*. It is the subject of the end of the next section, because the same idea protects a car.

One more old acquaintance: the cordless phone at home uses **DECT**, a small mobile network of its own between 1,880 and 1,900 MHz. Its base station does have a conductor: every hundredth of a second is cut into 24 time slots, and each call gets its own<sup class="oil-ref tb-ref"><a href="#r-edect" title="DECT: frequencies and time slots">[Wikipedia, DECT]</a></sup>. That is why it does not suffer from the neighbour's Wi-Fi.
{: .da-bridge}
All these devices carry a battery, however small. The next one has none at all, and still computes, answers and signs.

<h2 id="nfc" data-rail="Paying, keys"><span class="num">59</span>Paying with a card that has no battery</h2>

Hold a bank card against the terminal, and after about half a second it beeps. In June 2026 about 92 per cent of all payments with the German girocard were made this way, by card, phone or watch, against 88 per cent a year earlier<sup class="oil-ref tb-ref"><a href="#r-egiro" title="girocard, figures for the first half of 2026">[girocard 2026]</a></sup>. In that half second a computer inside the card has started, held a conversation, done cryptography, and gone out again. The card has no battery. **The terminal supplies the power through the air.**

It does so with a trick that is older than radio: two coils. A changing current in one coil makes a changing magnetic field, and a changing magnetic field drives a current in a second coil nearby. A transformer works like this, and so does an electric toothbrush on its stand. Around the edge of a bank card, under the plastic, run a few turns of thin wire.

The field swings 13.56 million times a second<sup class="oil-ref tb-ref"><a href="#r-eiso" title="ISO/IEC 14443, contactless cards">[Wikipedia, ISO 14443]</a></sup>. The wavelength would be 22 metres, and the card is held about 4 centimetres away<sup class="oil-ref tb-ref"><a href="#r-bnfc" title="Near-field communication">[Wikipedia: NFC]</a></sup>. So this is not a wave that has set off on a journey. It is the *near field*, the part that stays with the coil and falls away steeply: at twice the distance only about an eighth of the field is left, as soon as the distance is larger than the coil. That is why you have to touch the terminal, and why the person behind you in the queue cannot pay for you.

<figure class="lr-fig" id="e-pay" data-lr="pay" markdown="0"><header><span class="lr-title">Half a second at the till</span><span class="lr-kind">step by step</span></header><div class="lr-stage" style="min-height:470px"></div><figcaption>Coil sizes and field lines are drawn, not measured, and the strip at the bottom shows the principle of the signal, not a recording. Frequencies and data rate: ISO/IEC 14443 as summarised by Wikipedia.</figcaption></figure>
The clever part is how the card answers. It has no power for a transmitter of its own. Instead it switches a small load on and off in its own circuit. Whenever the load is on, the card draws a little more from the field, and the terminal feels that its own coil has become slightly harder to drive. It is as if two people held a rope, and one of them talked by tugging. This is called **load modulation**. The card tugs 847,500 times a second, and the pattern of tugs carries 106,000 bits per second in the basic version<sup class="oil-ref tb-ref"><a href="#r-eiso" title="ISO/IEC 14443, contactless cards">[Wikipedia, ISO 14443]</a></sup>.

What is said matters as much. The terminal sends the amount, the date and a random number. The chip mixes them with a secret key that never leaves it, and returns the result. The bank, which knows the key, can do the same sum and compare. A recording of the conversation is useless the next day, because the random number will be different. A phone or a watch behaves like a card here, with one addition: it asks for the finger or the face first.

**RFID** is the family name for all this: identification by radio, with labels that live on the reader's field. The chip in a dog's neck, the lift pass, the library book, the passport and the tag in a new jacket belong to it. Types with higher frequencies, near 900 MHz, are read from several metres away with real waves. A label without a battery must then be lit about a thousand times more strongly than one that has its own<sup class="oil-ref tb-ref"><a href="#r-erfid" title="Radio-frequency identification">[Wikipedia, RFID]</a></sup>.

### Car keys, and why some cars open for thieves

An ordinary remote key sends a short coded message when you press the button, in Europe usually at 433.92 MHz<sup class="oil-ref tb-ref"><a href="#r-erke" title="Remote keyless system">[Wikipedia, car keys]</a></sup>. The code changes every time, so repeating a recording does not help.

*Keyless* cars go further: they open when the key comes near, without a button. The car calls weakly, the key answers. The assumption is that whoever hears the weak call must be close. Two thieves with a radio extender break the assumption without breaking any code, because they make the distance look shorter than it is. The German motorists' club ADAC has shown this on hundreds of models<sup class="oil-ref tb-ref"><a href="#r-eadac" title="Keyless-Test: which cars can be opened with range extenders">[ADAC, keyless]</a></sup>.

The cure is to **measure the distance instead of guessing it from the strength**. Light and radio cover 30 centimetres in a billionth of a second. A chip with *ultra-wideband* sends extremely short pulses, spread over a very wide range between about 6 and 9 GHz<sup class="oil-ref tb-ref"><a href="#r-euwb" title="Ultra-wideband">[Wikipedia, UWB]</a></sup>, and times the answer. An extender can make a signal stronger. It cannot make it arrive earlier. Cars that check the travel time could not be opened with the devices ADAC used<sup class="oil-ref tb-ref"><a href="#r-eadac" title="Keyless-Test: which cars can be opened with range extenders">[ADAC, keyless]</a></sup>. The same stopwatch lets a phone point an arrow at a lost key ring.
{: .da-bridge}
From four centimetres to a hundred kilometres: the oldest use of radio is still the one with the most powerful transmitters.

<h2 id="broadcast" data-rail="Radio, TV"><span class="num">60</span>One mast, a million listeners</h2>

A mobile mast talks to each phone separately. A broadcasting mast talks to nobody in particular. It says one thing, loudly, and whoever has an antenna can listen. **A million listeners cost the station no more power than one.** No receipt, no registration, no list of who is there. For news in a power cut, that is still an unmatched property.

### Long, medium, ultra short: a short history

The first stations used long waves, because these hug the ground. A single transmitter could supply a country, at the price of enormous masts and power. The two masts at Donebach in the Odenwald were 363 metres high<sup class="oil-ref tb-ref"><a href="#r-edon" title="Sendemasten Donebach">[Wikipedia, Donebach]</a></sup>. For comparison: that is five metres less than the Berlin television tower. The station at Langenberg near Essen began in 1927 with 60 kilowatts and sent with up to 800 on medium wave decades later<sup class="oil-ref tb-ref"><a href="#r-elang" title="Langenberg transmission tower">[Wikipedia, Langenberg]</a></sup>. The method was the simplest there is, *amplitude modulation*: the strength of the wave follows the sound. Every spark and every storm is also a change of strength, so every storm can be heard.

After the war Germany had lost most of its medium-wave frequencies and tried something else. On 28 February 1949 the first European station on **ultra short wave**, the band that English calls FM, went on air in Munich<sup class="oil-ref tb-ref"><a href="#r-eukw" title="UKW-Radio: 100 Jahre alt und langsam etwas leiser">[teltarif, FM]</a></sup>. Long and medium wave in Germany ended quietly. On 31 December 2015 the last medium-wave transmitters of the public broadcaster Deutschlandradio were switched off<sup class="oil-ref tb-ref"><a href="#r-emw" title="Mittelwellenrundfunk">[Wikipedia, medium wave]</a></sup>. The Donebach masts were blown down in 2018<sup class="oil-ref tb-ref"><a href="#r-edon" title="Sendemasten Donebach">[Wikipedia, Donebach]</a></sup>.

### FM, step by step

With *frequency modulation* the strength stays the same, and the sound shifts the frequency a little, up and down. A crackle changes the strength, and the receiver simply ignores strength. That is why FM is quiet.

<figure class="lr-fig" id="e-fm" data-lr="fm" markdown="0"><header><span class="lr-title">From the voice in the studio to the loudspeaker in the kitchen</span><span class="lr-kind">step by step</span></header><div class="lr-stage" style="min-height:480px"></div><figcaption>The curves are calculated for a simple test sound: a low tone on the left, a higher one on the right. The swing of the carrier is exaggerated, otherwise it could not be seen: 75 kilohertz on 100 megahertz is less than a thousandth. Sources: FM broadcasting and Radio Data System, Wikipedia.</figcaption></figure>
Two details deserve a closer look, because they are so elegant.

*Stereo had to fit into a system that old radios could still use.* So the station sends the sum of left and right in the usual place, where an old radio finds a complete mono programme. Above it, inaudible, it hides the *difference* between left and right, shifted up to around 38 kilohertz, together with a thin guide tone at 19 kilohertz<sup class="oil-ref tb-ref"><a href="#r-afm" title="FM broadcasting">[Wikipedia: FM broadcasting]</a></sup>. A stereo radio adds and subtracts: sum plus difference gives left, sum minus difference gives right. If reception is bad, the hidden part is the first to drown in noise, and a good car radio fades to mono.

*The name on the display* sits higher still, at 57 kilohertz, exactly three times the guide tone. This is RDS. It carries 1,187.5 bits per second<sup class="oil-ref tb-ref"><a href="#r-erds" title="Radio Data System">[Wikipedia, RDS]</a></sup>, a millionth of a good Wi-Fi link. That is enough for the name of the station, the traffic signal, and a list of other frequencies of the same programme, so that the car radio can change over on a long drive.

### DAB+: many stations in one block

FM gives each programme its own frequency at each mast, and neighbouring masts must use different ones, or they disturb each other. The band is full. **DAB+** turns this round in two ways.

First, a dozen or more programmes are turned into numbers, compressed, and sent together as one block 1.5 MHz wide. Such a block is called a *multiplex*. It consists of 1,536 fine carriers side by side, each of which changes only about 800 times a second<sup class="oil-ref tb-ref"><a href="#r-bdab" title="Digital Audio Broadcasting">[Wikipedia: DAB]</a></sup>.

Second, *all masts of a network send the same block on the same frequency at the same moment*. On FM that would be chaos. Here a pause of 0.246 thousandths of a second is placed before each symbol<sup class="oil-ref tb-ref"><a href="#r-bdab" title="Digital Audio Broadcasting">[Wikipedia: DAB]</a></sup>. In that time a wave travels 74 kilometres. If the signal of a second mast arrives late by less than that, its delay disappears in the pause, and it even helps. This is a **single-frequency network**. The first nationwide multiplex uses channel 5C from Flensburg to the Alps, from 192 sites at the end of 2026<sup class="oil-ref tb-ref"><a href="#r-bmux" title="DAB+: 25 Millionen Hörer und 192 Standorte im Bundesmux">[teltarif 2026]</a></sup>.

About 25 million people in Germany listen to DAB+ within four weeks, which is 39 per cent of radio listeners<sup class="oil-ref tb-ref"><a href="#r-bmux" title="DAB+: 25 Millionen Hörer und 192 Standorte im Bundesmux">[teltarif 2026]</a></sup>. FM is thinning out slowly, and nobody has set a date for its end: Deutschlandradio has closed 95 FM transmitters since 2018, while Lower Saxony wants to make FM possible until the end of 2040<sup class="oil-ref tb-ref"><a href="#r-bmux" title="DAB+: 25 Millionen Hörer und 192 Standorte im Bundesmux">[teltarif 2026]</a></sup>. Norway changed over in 2017. Switzerland had decided to do so in 2026 and took the decision back<sup class="oil-ref tb-ref"><a href="#r-bdab" title="Digital Audio Broadcasting">[Wikipedia: DAB]</a></sup>.

**Television by antenna** works like DAB+ with much wider channels and is called DVB-T2 HD. Six multiplexes are on the air in Germany, three public and free, three private and paid, and rural areas mostly receive only the public ones<sup class="oil-ref tb-ref"><a href="#r-etvw" title="DVB-T2, use by country">[Wikipedia, DVB-T2]</a></sup>. In 2026 it reached 6.5 million households, a year before it was 7.3 million; only 2.1 million use it on the television set at home<sup class="oil-ref tb-ref"><a href="#r-etv" title="DVB-T2: Antennen-TV erreicht nur noch 6,5 Millionen Haushalte">[teltarif 2026, DVB-T2]</a></sup>.

### Where the big masts stand

<figure class="lr-fig" id="e-masts" data-lr="masts" markdown="0"><header><span class="lr-title">The loud voices: large broadcasting sites and weather radars</span><span class="lr-kind">map</span></header><div class="lr-stage" style="min-height:620px"></div><figcaption>65 larger broadcasting sites, a selection and not the complete list. The area of a circle follows the strongest single transmitter of the chosen kind at the site, in kilowatts ERP. Tap a site for its values. Height is that of the mast, without the mountain. Sources: transmitter tables of German Wikipedia (CC BY-SA), mast heights from OpenStreetMap (ODbL), radar sites from the DWD (list of 2018). The regulator keeps its own transmitter data in a closed user group.</figcaption></figure>
The map shows two answers to one question: how do you get above the horizon? The south puts a modest mast on a high mountain, such as the Wendelstein, the Grünten or the Feldberg. The flat north builds the mountain itself: at Hamburg's Billwerder-Moorfleet the mast is 304 metres high. In this selection 24 sites have at least one FM transmitter of 100 kilowatts<sup class="oil-ref tb-ref"><a href="#r-emast" title="Transmitter tables of 65 larger German sites, mast heights from OpenStreetMap">[Mast tables, Wikipedia and OSM]</a></sup>. That unit, ERP, needs care. It is the power that a plain antenna would need to be as strong in the main direction. The antenna presses the signal flat towards the horizon, so the transmitter itself delivers far less, often around a tenth.

### The voices you do not hear

- **Aircraft** speak between 118 and 137 MHz, and they still use amplitude modulation<sup class="oil-ref tb-ref"><a href="#r-eair" title="Airband">[Wikipedia, airband]</a></sup>. There is a good reason. If two pilots speak at once on FM, the stronger one swallows the weaker without a trace. On AM the controller hears that there were two.
- **Ships** call each other on channel 16, at 156.8 MHz, with at most 25 watts<sup class="oil-ref tb-ref"><a href="#r-esea" title="Marine VHF radio">[Wikipedia, marine radio]</a></sup>. Since both antennas are low, the curve of the Earth ends the talk: about 9 kilometres between two small boats, up to about 110 between tall ships and hills<sup class="oil-ref tb-ref"><a href="#r-esea" title="Marine VHF radio">[Wikipedia, marine radio]</a></sup>.
- **Police, fire and ambulance** have their own network in the TETRA standard, between 380 and 395 MHz<sup class="oil-ref tb-ref"><a href="#r-ebosf" title="Funkanwendungen für Behörden und Organisationen mit Sicherheitsaufgaben">[BNetzA, BOS radio]</a></sup>, separate from the mobile operators. According to the federal government it is the largest of its kind in the world, with more than 5,000 base stations that cover 99.2 per cent of the country's area<sup class="oil-ref tb-ref"><a href="#r-bhib" title="Antwort auf Große Anfrage (digital radio of the security services)">[Bundestag 2026]</a></sup>. It is made for groups: press a button, and the whole crew hears you at once, without dialling and without ringing.
- **Radio amateurs** pass a state examination and may then build their own stations and talk to the whole world<sup class="oil-ref tb-ref"><a href="#r-eham" title="Amateurfunk">[BNetzA, amateur radio]</a></sup>. On short wave, with the power of a light bulb and the upper atmosphere as a mirror, they can on good days reach Australia.
- **Submarines** are the extreme case. Salt water swallows ordinary radio within centimetres. Only the very longest waves get in a little. The German navy's station at Rhauderfehn sends at 23.4 kilohertz, a wavelength of nearly 13 kilometres, with up to 800 kilowatts from eight masts of 353 metres, and is heard about 30 metres under water<sup class="oil-ref tb-ref"><a href="#r-evlf" title="Marinefunksendestelle Rhauderfehn (DHO38)">[Wikipedia, Rhauderfehn]</a></sup>. The price of such a low frequency is a trickle of data, enough for short text and never for speech.
{: .da-bridge}
In all of these someone speaks and someone else listens. In the next case the same antenna does both, and what it listens for is its own echo.

<h2 id="radar" data-rail="Radar"><span class="num">61</span>Radar: listening to your own echo</h2>

Shout at a cliff, count the seconds until the echo, and you know how far away it is. Radar does this with radio waves. It sends a very short pulse, falls silent, and listens.

**Distance is time.** The wave travels 300 metres in a millionth of a second, and it has to go there and back. An echo after one thousandth of a second therefore comes from 150 kilometres away.

$$d = \frac{c \cdot t}{2}$$

**Direction is where the antenna is pointing.** The dish bundles the wave into a beam about as wide as a finger at arm's length, and turns.

**Speed is a change of pitch.** An ambulance sounds higher when it approaches and lower when it leaves. A radio echo behaves the same way. This is the *Doppler effect*, and for radar it counts double, once on the way there and once on the way back:

$$\Delta f = \frac{2 v}{\lambda}$$

The shift is tiny. For weather radar with a wavelength of 5.4 centimetres, rain blown along at 20 metres per second changes the frequency by about 750 hertz in 5.6 billion. No instrument reads that off directly. Instead the radar compares the position of the wave, its phase, from one pulse to the next, and sees it creep.

<figure class="lr-fig" id="e-radar" data-lr="radar" markdown="0"><header><span class="lr-title">A pulse, a cloud, an echo</span><span class="lr-kind">model</span></header><div class="lr-stage" style="min-height:520px"></div><figcaption>Move the cloud and the wind. The pulse is slowed down about seven thousand times; time, distance and Doppler shift in the readout are calculated with the real speed of light and a frequency of 5.6 gigahertz. Positive wind blows towards the radar. The strength of the echo is a simplified model, it falls with the square of the distance as for a rain area that fills the beam. Source: own calculation, formulas in the text.</figcaption></figure>
### Three radars you meet every day

**The rain radar in the weather app.** The German weather service DWD runs 17 of them<sup class="oil-ref tb-ref"><a href="#r-edwd" title="Der deutsche Radarverbund, parts 1 and 2">[DWD 2021]</a></sup>. Each sends pulses at a little over 5 gigahertz, a wavelength at which raindrops throw back a small but useful part. Every five minutes the antenna has turned several times at different angles, from half a degree above the ground up to 25 degrees, and the whole volume up to 180 kilometres around has been measured<sup class="oil-ref tb-ref"><a href="#r-edwdp" title="Radarprodukte: scan strategy and range">[DWD, radar products]</a></sup>, in steps of 250 metres<sup class="oil-ref tb-ref"><a href="#r-edwd" title="Der deutsche Radarverbund, parts 1 and 2">[DWD 2021]</a></sup>. The newer devices send waves that swing horizontally and vertically. A large raindrop is flattened as it falls, a hailstone tumbles and looks the same from all sides. So the ratio of the two echoes tells rain from hail and snow.

Here two of our threads meet. The weather radar works in the upper part of the 5 GHz Wi-Fi band. That is why a router there must listen for radar pulses, and leave the channel at once if it hears any. It is also why it takes a minute or more to start on such a channel.

**The radar in the car.** Behind the badge or the bumper sit small radars at 76 to 81 GHz, with waves of less than four millimetres, so that an antenna with a narrow beam fits on a fingernail. They do not send pulses. They send a tone that rises steadily, and compare the echo with what they are sending at that moment. The later the echo, the larger the difference in pitch. Distances that differ by only 4 centimetres can be told apart<sup class="oil-ref tb-ref"><a href="#r-eti" title="Moving from 24 GHz to 77 GHz radar">[Texas Instruments 2022]</a></sup>. Fog and darkness do not matter, which is the advantage over a camera.

**The aircraft that answers.** The classical radar of air traffic control sees a dot, without a name. So a second radar beside it asks a question at 1,030 MHz, and a box in the aircraft, the *transponder*, answers at 1,090 MHz with its code and its altitude<sup class="oil-ref tb-ref"><a href="#r-bssr" title="Secondary surveillance radar">[Wikipedia: secondary radar]</a></sup>. Newer aircraft do not wait to be asked. They determine their position by satellite and call it out about once a second, for everybody<sup class="oil-ref tb-ref"><a href="#r-eads" title="Automatic Dependent Surveillance-Broadcast">[Wikipedia, ADS-B]</a></sup>. This is called ADS-B. A receiver for a few dozen euros on a windowsill hears aircraft hundreds of kilometres away, and the maps of flights on the internet are made of thousands of such windowsills.
{: .da-bridge}
So much for what travels through the air. The greater part of the data in the world does it only for the first few metres.

<h2 id="cables" data-rail="Cables"><span class="num">62</span>How a web page crosses an ocean</h2>

You are on the sofa and open a page that lies on a computer in the United States. What happens now is often imagined as a satellite and a beam. In fact the message touches the air once, for five metres. The rest is copper and glass.

<figure class="lr-fig" id="e-web" data-lr="web" markdown="0"><header><span class="lr-title">From the sofa to a server in America</span><span class="lr-kind">step by step</span></header><div class="lr-stage" style="min-height:520px"></div><figcaption>A typical route, not a recorded one. The bar adds up the time of one direction. Light needs about 5 thousandths of a second per 1,000 kilometres of glass; times inside devices are rounded typical values and differ from house to house. Check: the measured round trip between Frankfurt and New York was 86 milliseconds on 31 December 2026 (WonderNetwork), and the steps between the two add up to 82.</figcaption></figure>
Some of the stations deserve more than a line.

**The line in the wall** is the slowest road of the whole journey. At the end of 2025, 58.5 per cent of German fixed broadband connections still used DSL, the telephone's copper pair, and 16.5 per cent had glass into the building<sup class="oil-ref tb-ref"><a href="#r-ebna" title="Jahresbericht Telekommunikation 2025, press release">[BNetzA 2026]</a></sup>. Most of the rest is television cable. Technically, DSL is radio on a wire: hundreds of carriers side by side up to 17 or 35 MHz. Copper swallows high frequencies quickly. The fastest variant falls from 350 megabits per second at the start to about 100 after 500 metres and 50 after a kilometre<sup class="oil-ref tb-ref"><a href="#r-evds" title="VDSL: frequencies, rate and distance">[Wikipedia, VDSL]</a></sup>. So the street cabinet had to come closer to the houses, and behind it begins the glass.

**An average German connection moved 376 gigabytes a month in 2025**<sup class="oil-ref tb-ref"><a href="#r-ebnm" title="So stark verändert sich das Internet in Deutschland (annual report 2025)">[mobiFlip on BNetzA 2026]</a></sup>. Spread evenly over day and night that is only 1.1 megabits per second. The line has to be fast for moments, not all the time.

**The exchange.** The internet is not one network. It is many thousands, belonging to telephone companies, universities, streaming services, and somewhere they have to touch. One of the largest such places in the world stands in Frankfurt: DE-CIX, a set of switches in data centres across the city. More than 4,600 networks worldwide are connected to the exchanges of its operator<sup class="oil-ref tb-ref"><a href="#r-edcn" title="World Cup drives DE-CIX traffic to a new record high">[DE-CIX, July 2026]</a></sup>. On 13 October 2026 it carried 21.47 terabits per second for the first time, twenty minutes after kick-off in the Champions League<sup class="oil-ref tb-ref"><a href="#r-edcx" title="Frankfurt internet exchange hits record 21.47 terabits">[IT Brief 2026, DE-CIX]</a></sup>. That is the same as about four million people watching in high definition, at 5 megabits each.

### Light is the highest radio

Inside the glass runs an infrared laser, with a wavelength of 1.55 thousandths of a millimetre. That is a frequency of 193 *terahertz*, about 39,000 times that of 5 GHz Wi-Fi. In the sense of the first part of this article it is the same kind of wave, only much faster in its swing. And the rule from there still holds: more bandwidth, more data. At such a frequency there is room beyond compare. One pair of fibres in the Atlantic cable MAREA was tested at 26.2 terabits per second<sup class="oil-ref tb-ref"><a href="#r-emar" title="MAREA cable">[Wikipedia, MAREA]</a></sup>, more than everything that goes through the Frankfurt exchange at its peak.

The second gift is the clarity of the glass. After 15 to 20 kilometres half of the light is still there. A mobile signal in the open air spreads out in all directions, light in a fibre does not spread at all. It is held by a trick of refraction: the core of the fibre slows light a little more than the coat around it, and a ray that strikes the border at a flat angle is thrown back completely.

The third property is a limit. In glass, light runs at only about 200,000 kilometres per second<sup class="oil-ref tb-ref"><a href="#r-eopt" title="Optical fiber: refractive index, speed">[Wikipedia, optical fibre]</a></sup>, two thirds of its speed in empty space. **Across the Atlantic, distance is the largest part of the wait, and no better technology will shorten it by much.** This is also why satellites with laser links, which send their light through empty space, can be a little faster over very long distances, as the part on [satellites](#starlink) describes.

### On the sea floor

<figure class="lr-fig" id="e-cables" data-lr="cables" markdown="0"><header><span class="lr-title">Telecom cables on the sea floor</span><span class="lr-kind">map</span></header><div class="lr-stage" style="min-height:520px"></div><figcaption>428 lines, as far as volunteers have entered them in OpenStreetMap, without cables known to be retired. The picture is incomplete, above all in Asia and the Pacific: it shows about 214,000 kilometres, while more than 1.5 million are in service. Zoom in for Europe. Routes are approximate, as on every public map. Source: OpenStreetMap contributors (ODbL), 31 December 2026.</figcaption></figure>
A deep-sea cable is about as thick as a garden hose<sup class="oil-ref tb-ref"><a href="#r-etg" title="Submarine cable frequently asked questions">[TeleGeography FAQ 2026]</a></sup>. In the middle lie a few fibres as thin as a hair, around them steel wires, a copper tube and plastic. The copper carries no messages. It carries electricity, because every few tens of kilometres an amplifier sits in the cable and freshens the light<sup class="oil-ref tb-ref"><a href="#r-efuj" title="Undersea repeaters: span and power feed">[Fujitsu]</a></sup>. It is fed from the shore. Near the coast the cable gets thicker armour and is buried. In the deep sea it simply lies on the ground.

In September 2026, 607 cable systems were in service and another 102 were planned<sup class="oil-ref tb-ref"><a href="#r-etgc" title="How many submarine cables are there, anyway?">[TeleGeography, Sept 2026]</a></sup>, with more than 1.5 million kilometres of cable<sup class="oil-ref tb-ref"><a href="#r-etg" title="Submarine cable frequently asked questions">[TeleGeography FAQ 2026]</a></sup>. They carry **more than 99 per cent of the data that goes from one continent to another**<sup class="oil-ref tb-ref"><a href="#r-etgs" title="Submarine cables: share of data, faults, repair">[TeleGeography, testimony]</a></sup>. Be careful with that number. It does not say that 99 per cent of all internet traffic goes through the sea. Most of what people watch never leaves the continent, because the large services keep copies close to their customers. It says that of what does cross an ocean, almost everything goes by cable and almost nothing by satellite.

About 200 times a year, roughly four times a week, one of them breaks<sup class="oil-ref tb-ref"><a href="#r-etg" title="Submarine cable frequently asked questions">[TeleGeography FAQ 2026]</a></sup><sup class="oil-ref tb-ref"><a href="#r-etgs" title="Submarine cables: share of data, faults, repair">[TeleGeography, testimony]</a></sup>. Two thirds of the faults come from fishing gear and dragged anchors. Sharks, the favourite of the newspapers, caused none between 2007 and 2014<sup class="oil-ref tb-ref"><a href="#r-etg" title="Submarine cable frequently asked questions">[TeleGeography FAQ 2026]</a></sup>. Usually nobody notices, because the traffic takes another cable, until a ship has fished the ends out of the water and joined them. Where a country hangs on one or two cables, people do notice.

And the page itself? The median home page on a phone weighed 2.6 megabytes in 2025<sup class="oil-ref tb-ref"><a href="#r-nweb" title="Web Almanac 2025, page weight">[HTTP Archive 2025]</a></sup>. That is about 1,700 packets, each of which finds its own way. Many large sites have copies in Frankfurt, and then the steps under the ocean fall away and the answer is there in a few hundredths of a second. The sea cable has been used all the same: earlier, once, for everybody.
{: .da-bridge}
That is the whole journey. One question remains, which many people ask first: what do all these waves do to us?

<h2 id="health" data-rail="Is it harmful?"><span class="num">63</span>Is it dangerous?</h2>

Two things are easy to confuse. **Ionising radiation**, such as X-rays, hits so hard that a single packet of it can knock an electron out of a molecule, and so damage the genetic material. Radio waves cannot do that, however strong they are. A single packet of energy at 5 GHz is about half a million times too weak<sup class="oil-ref tb-ref"><a href="#r-aown" title="Simple formulas named in the text, with the inputs given there">[own calculation]</a></sup>. Turning up the power means more packets, and never harder ones. What radio waves can do in the body is the thing a microwave oven does: **they make water molecules and ions move, and that is heat.**

### What the limits protect against

Heating is the effect that has been shown beyond doubt, and the only one that the international commission ICNIRP regards as substantiated<sup class="oil-ref tb-ref"><a href="#r-aicnirp" title="Radiofrequency electromagnetic fields">[ICNIRP]</a></sup>. The measure for it is the *specific absorption rate*, SAR: how many watts a kilogram of tissue takes up.

- From about **4 watts per kilogram** over the whole body, for half an hour, the body temperature rises by about 1 degree<sup class="oil-ref tb-ref"><a href="#r-ebrob" title="Strahlung und Strahlenschutz: Mobilfunk, brochure on heating and SAR">[BfS brochure]</a></sup>. This is the threshold.
- The limit for the whole body of the general public is **0.08 watts per kilogram**, a fiftieth of it<sup class="oil-ref tb-ref"><a href="#r-essk" title="Deutsches Mobilfunk-Forschungsprogramm, final statement">[SSK 2008]</a></sup>.
- For a phone at the head the limit is **2 watts per kilogram**, averaged over 10 grams of tissue<sup class="oil-ref tb-ref"><a href="#r-essk" title="Deutsches Mobilfunk-Forschungsprogramm, final statement">[SSK 2008]</a></sup><sup class="oil-ref tb-ref"><a href="#r-esar" title="Handy-Kauf geplant? BfS-Datenbank listet strahlungsarme Modelle auf">[BfS 2026, SAR list]</a></sup>. That is higher because the blood carries the heat away from a small spot.

The German radiation protection office BfS keeps a list with about 4,400 phones and tablets<sup class="oil-ref tb-ref"><a href="#r-esar" title="Handy-Kauf geplant? BfS-Datenbank listet strahlungsarme Modelle auf">[BfS 2026, SAR list]</a></sup>. It calls a phone low in radiation up to 0.5 watts per kilogram at the ear, and 41 per cent of the phones on sale are below that<sup class="oil-ref tb-ref"><a href="#r-ebfss" title="Smartphones and tablets: SAR values and precaution">[BfS 2026, phones]</a></sup>. The value is measured at full power. In daily use a phone sends with much less when reception is good.

For masts, German law limits the field strength: 28 volts per metre at FM frequencies and 61 volts per metre above 2 GHz<sup class="oil-ref tb-ref"><a href="#r-ebim" title="Verordnung über elektromagnetische Felder, Anhang 1b">[26. BImSchV]</a></sup>. Converted, these are about 2 and 10 watts per square metre. Summer sun brings about 1,000.

<figure class="lr-fig" id="e-watts" data-lr="watts" markdown="0"><header><span class="lr-title">Strong transmitter, weak field</span><span class="lr-kind">chart</span></header><div class="lr-stage" style="min-height:430px"></div><figcaption>The first view shows how strongly each device sends, the second what arrives at a typical distance, as a share of the German limit for that frequency. Each step on the scale is a factor of ten. Calculated for the main direction, free space and constant sending, so the real average is lower in most cases. The phone at the ear is missing in the second view because there the SAR counts. Sources: powers from BfS and the transmitter tables, limits from the 26th BImSchV, own calculation.</figcaption></figure>
The figure shows why distance matters more than power. An FM transmitter of 100 kilowatts, five kilometres away, arrives more weakly than the router one metre away, and both stay far below one per cent of the limit. The strongest source in most people's lives is their own phone, simply because they hold it against the head.

### What has been studied beyond heat

The question whether weak fields could do harm in some other way, over many years, has been studied for decades. The state of things, with those who say so:

- **IARC**, the cancer agency of the World Health Organization, put radio fields into group 2B in May 2011, "possibly carcinogenic"<sup class="oil-ref tb-ref"><a href="#r-eiarc" title="IARC classifies radiofrequency electromagnetic fields as possibly carcinogenic to humans, press release 208">[IARC 2011]</a></sup>. The group says something about the strength of the *evidence*, not about the size of a danger. The evidence was called limited: some studies had found more gliomas, a kind of brain tumour, among people who made very many calls. Experts have asked for a new evaluation, with high priority for the years 2025 to 2029<sup class="oil-ref tb-ref"><a href="#r-emwn" title="IARC again asked to review RF cancer risk, just not right away">[Microwave News 2024]</a></sup>. I found no new result by the end of 2026.
- **A large review for the WHO** in 2024 evaluated 63 studies and found no link between mobile phones and brain cancer, also not after ten years or more of use<sup class="oil-ref tb-ref"><a href="#r-ekari" title="Review for the WHO on exposure to radiofrequency fields and cancer: 63 studies">[Karipidis et al. 2024]</a></sup>.
- **The BfS** considers a link between phones and brain tumours unlikely, and expects no harm to health below the limits. In experiments it found no causal connection between fields and the complaints of people who describe themselves as electrosensitive. The complaints are real, but the fields do not explain them<sup class="oil-ref tb-ref"><a href="#r-ebfsd" title="Hochfrequente Felder: diskutierte Wirkungen">[BfS 2026, effects]</a></sup>.
- **What is open**, also according to the BfS: experiments in which tumours in mice, already started by a chemical, grew faster. The data on very early childhood development are too thin. For frequencies above 24 GHz there are fewer studies than one would like<sup class="oil-ref tb-ref"><a href="#r-ebfsd" title="Hochfrequente Felder: diskutierte Wirkungen">[BfS 2026, effects]</a></sup>. And nobody can yet say anything final about use over more than 15 years<sup class="oil-ref tb-ref"><a href="#r-ebfss" title="Smartphones and tablets: SAR values and precaution">[BfS 2026, phones]</a></sup>.

For Wi-Fi, Bluetooth and cordless phones the office writes that they pose no health-relevant risk<sup class="oil-ref tb-ref"><a href="#r-ebfsw" title="Wireless technologies: DECT, WLAN and Bluetooth, transmit powers and assessment">[BfS 2026, wireless]</a></sup>. Anyone who still wants less gets simple advice from the same office: use a headset, telephone where reception is good, and prefer Wi-Fi for large amounts of data<sup class="oil-ref tb-ref"><a href="#r-ebfss" title="Smartphones and tablets: SAR values and precaution">[BfS 2026, phones]</a></sup>. A bad connection is the worst case, since the phone then has to shout.

Science cannot prove that something has no effect at all. It can only search ever more carefully and report how small an effect must be to have been missed. For brain tumours there is a simple cross-check. Within thirty years nearly all of humanity began to hold a transmitter to its head. A large effect would by now have to show in the cancer registers.
{: .da-bridge}
The known danger is heat, and it is far away. That leaves the whole picture to be put together once more.

<p class="da-part">Part VIII<strong>The whole picture</strong></p>

<h2 id="remember" data-rail="What to remember"><span class="num">64</span>What to remember</h2>

**1. It is always the same wave.** Long wave, FM, Wi-Fi, 5G, satellite television and the light in a glass fibre are one thing at different speeds of swinging. Three hundred divided by the frequency in megahertz gives the wavelength in metres, and the length of the wave decides what it can do.

**2. Far or much, seldom both.** Low frequencies bend round hills and enter houses, but there is little room there. High frequencies have a great deal of room and short reach. Every network in this article is a mixture of the two.

**3. Very little arrives, and it is enough.** Of the power of a transmitter, a receiver usually catches less than a billionth. The art lies in the receiver, and in codes that find a known pattern even where the noise is stronger than the signal. A satellite for navigation is heard in this way.

**4. The message is a change.** A wave that swings evenly says nothing. Something has to change in step with the message: the height, the pace, or the position of the swing. Today it is mostly several at once, on hundreds or thousands of fine carriers side by side.

**5. Sharing is the real invention.** Four methods return everywhere: different frequencies, different times, different codes, different places. Mobile networks have a conductor who hands out the turns. Wi-Fi has only good manners, and Bluetooth jumps out of the way.

**6. A mobile network is mostly not mobile.** The air is the first stretch, up to the next mast. More capacity usually means more masts and smaller cells, because the same frequency can then be used more often. That is how a stadium works. Behind the masts a few computers keep the list of who is where. A broken mast silences a village, a broken list silences a country.

**7. A satellite cannot escape distance.** From 36,000 kilometres it sees about 40 per cent of the Earth, stands still in the sky and answers late. From 500 kilometres it answers quickly, but is gone after a few minutes, so that thousands are needed.

**8. The internet is made of glass.** The phone on the sofa sends five metres by radio. The other thousands of kilometres are light in a cable. Nothing can make this faster than light in glass, about 200,000 kilometres per second, which is why large services put copies near their users.

**9. The known danger is heat.** Radio waves cannot damage genetic material in the way X-rays do, since each single packet of their energy is far too weak. They can warm, and the limits are drawn far below harmful warming. The strongest source for most people is their own phone at their own ear.

| How long does it take? | About |
|---|---|
| a packet from the phone to the router | 2 thousandths of a second, nearly all of it waiting for its turn |
| a payment by card, from touch to beep | half a second |
| an echo from rain 90 kilometres away | 0.6 thousandths of a second |
| Frankfurt to New York and back, by glass | 86 thousandths of a second |
| up to a satellite at 36,000 kilometres and down again | a quarter of a second |

<h2 id="unsure" data-rail="What is uncertain"><span class="num">65</span>What is uncertain</h2>

Some of the numbers in this article are firm: the speed of light, the frequencies in the law, the size of a time slot. Others are not, and they should be read with care.

- **Signal strength and range** depend on walls, weather, antennas and neighbours. The calculators here use free space or simple textbook rules. A real flat is worse, and never the same twice.
- **The reach of each mobile band** is calculated with the same power per megahertz everywhere and no free view of the mast. Real 5G masts give the high band more power and aimed beams. The order of the bands is firm, the metres are not.
- **The number of calls in a stadium** is an estimate for one operator with many sectors and the best conditions. The answer changes with the spectrum, the phones and the way people sit.
- **The steps of a phone call** add up to a measured total. How the seconds divide between the single steps is my estimate.
- **The map of the phone masts** shows what volunteers have drawn, about one certified place in five, and some regions far better than others. It is good for patterns and bad for counting.
- **The mast planner** knows the hills and nothing of trees and houses. Checked against the real network it is right about the good places and much too kind to the bad ones.
- **The simulated Wi-Fi and Bluetooth** follow the published rules in a simplified form. Real devices send transmissions of different length and adapt all the time.
- **The times on the way to America** are typical values for each step. Only the total between Frankfurt and New York is measured, by one service, on one day.
- **The map of the broadcasting sites** is a selection. It comes from tables that volunteers maintain, since the regulator's own data are not public. **The map of the sea cables** is far from complete, and its routes are approximate.
- **Counts of satellites, masts and customers** go out of date within weeks. Each has its date. Companies count their own customers, and they decide what a customer is.
- **Coverage** is calculated by the operators and checked by samples. A share of the population is not a share of the area, and neither says anything about the inside of a house.
- **Plans** such as Wi-Fi 8, 6G and new satellite networks are announcements. Dates in this field usually slip.
- **Health** is the field in which certainty is most wanted and least available. What is established here is what the radiation protection office, the WHO's agencies and the reviews state, with their dates. The cancer agency has put a new evaluation on its list, and its result could change the wording.

The source tags in the text lead to the list below. It says for each source whether it was opened, or known only from a search result.

**Read on.** Every mast hangs on a cable and on the power supply: [how the electrical grid works](/blog/2026/electrical-grid/) and [how a power plant works](/blog/2026/power-plants/).

{: .da-bridge}
If you want to try one thing after reading: switch on an old radio at night, turn the knob on medium wave slowly, and count the countries.

<h2 id="sources" data-rail="Sources"><span class="num">66</span>Sources</h2>

A small tag after a statement names its source, and a click leads to the entry here. Status: primary (the original was opened), opened (a report about it was opened), snippet (only the excerpt in a search result), data (computed from this data set), own (my own calculation, explained beside the statement). Statements without a tag are common knowledge or simple arithmetic. Outlines of countries and states: Natural Earth, public domain.

<ol class="oil-refs tb-refs">
<li id="r-ebim"><span class="k">[26. BImSchV]</span> Federal law, <a href="https://www.gesetze-im-internet.de/bimschv_26/BJNR196600996.html" rel="noopener">Verordnung über elektromagnetische Felder, Anhang 1b</a>, 2013.<span class="st primary">primary</span></li>
<li id="r-c2g"><span class="k">[2G switch-off]</span> Bundesnetzagentur, <a href="https://www.bundesnetzagentur.de/DE/Fachthemen/Telekommunikation/Breitband/2GAbschaltung/artikel.html" rel="noopener">2G-Abschaltung</a>, read 2026-12.<span class="st primary">primary</span></li>
<li id="r-c942"><span class="k">[3GPP TR 36.942]</span> ETSI, 3GPP, <a href="https://www.etsi.org/deliver/etsi_TR/136900_136999/136942/15.00.00_60/tr_136942v150000p.pdf" rel="noopener">LTE: radio frequency system scenarios</a>, Release 15.<span class="st primary">primary</span></li>
<li id="r-m901"><span class="k">[3GPP TR 38.901]</span> ETSI, 3GPP, <a href="https://www.etsi.org/deliver/etsi_tr/138900_138999/138901/16.01.00_60/tr_138901v160100p.pdf" rel="noopener">Study on channel model for frequencies from 0.5 to 100 GHz: rural macro cell and loss through buildings</a>, Release 16.<span class="st primary">primary</span></li>
<li id="r-n301"><span class="k">[3GPP TS 24.301]</span> ETSI, 3GPP, <a href="https://www.etsi.org/deliver/etsi_ts/124300_124399/124301/17.06.00_60/ts_124301v170600p.pdf" rel="noopener">4G: messages between phone and core, with the table of timers</a>, Release 17.<span class="st primary">primary</span></li>
<li id="r-c501"><span class="k">[3GPP TS 33.501]</span> ETSI, 3GPP, <a href="https://www.etsi.org/deliver/etsi_ts/133500_133599/133501/17.05.00_60/ts_133501v170500p.pdf" rel="noopener">Security architecture and procedures for the 5G system</a>, Release 17.<span class="st primary">primary</span></li>
<li id="r-c211"><span class="k">[3GPP TS 36.211]</span> ETSI, 3GPP, <a href="https://www.etsi.org/deliver/etsi_ts/136200_136299/136211/18.00.01_60/ts_136211v180001p.pdf" rel="noopener">LTE: physical channels and modulation</a>, Release 18.<span class="st primary">primary</span></li>
<li id="r-c304"><span class="k">[3GPP TS 36.304]</span> ETSI, 3GPP, <a href="https://www.etsi.org/deliver/etsi_ts/136300_136399/136304/17.00.00_60/ts_136304v170000p.pdf" rel="noopener">LTE: procedures of the phone in idle mode</a>, Release 17.<span class="st primary">primary</span></li>
<li id="r-n101"><span class="k">[3GPP TS 38.101-1]</span> ETSI, 3GPP, <a href="https://www.etsi.org/deliver/etsi_ts/138100_138199/13810101/18.06.00_60/ts_13810101v180600p.pdf" rel="noopener">5G NR: radio transmission and reception of the phone</a>, Release 18.<span class="st primary">primary</span></li>
<li id="r-anr"><span class="k">[3GPP TS 38.211]</span> 3GPP, <a href="https://www.3gpp.org/ftp/specs/PDF/2026-09/Rel-19/38_series/38211-j50.pdf" rel="noopener">NR: Physical channels and modulation, Release 19</a>, 2026-09.<span class="st primary">primary</span></li>
<li id="r-c38"><span class="k">[3GPP TS 38.211]</span> ETSI, 3GPP, <a href="https://www.etsi.org/deliver/etsi_ts/138200_138299/138211/18.02.00_60/ts_138211v180200p.pdf" rel="noopener">5G NR: physical channels and modulation</a>, Release 18.<span class="st primary">primary</span></li>
<li id="r-n306"><span class="k">[3GPP TS 38.306]</span> ETSI, 3GPP, <a href="https://www.etsi.org/deliver/etsi_ts/138300_138399/138306/18.01.00_60/ts_138306v180100p.pdf" rel="noopener">5G NR: what a phone can do, with the formula for the highest data rate</a>, Release 18.<span class="st primary">primary</span></li>
<li id="r-cho"><span class="k">[Aalborg University]</span> Aalborg University and Nokia Bell Labs, <a href="https://vbn.aau.dk/ws/files/232547880/Mobility_Performance_in_Slow_and_High_Speed_LTE_Real_Scenarios.pdf" rel="noopener">Mobility performance in slow and high speed LTE real scenarios</a>, 2016.<span class="st opened">opened</span></li>
<li id="r-eabi"><span class="k">[ABI Research 2026]</span> ABI Research, <a href="https://www.abiresearch.com/market-research/insight/7788568-wi-fi-8-presents-both-lucrative-opportunit?hsLang=en" rel="noopener">Wi-Fi 8 presents both lucrative opportunities and challenges</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-nacma"><span class="k">[ACMA 2024]</span> Australian Communications and Media Authority, <a href="https://www.acma.gov.au/articles/2024-11/optus-pays-12-million-penalty-triple-zero-outage" rel="noopener">Optus pays $12 million penalty for Triple Zero outage</a>, 2024-11.<span class="st snippet">snippet</span></li>
<li id="r-eadac"><span class="k">[ADAC, keyless]</span> ADAC, <a href="https://www.adac.de/rund-ums-fahrzeug/ausstattung-technik-zubehoer/assistenzsysteme/keyless/" rel="noopener">Keyless-Test: which cars can be opened with range extenders</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-Lleo"><span class="k">[Amazon, Dec 2026]</span> Amazon, <a href="https://www.aboutamazon.com/news/innovation-at-amazon/project-kuiper-satellite-rocket-launch-progress-updates" rel="noopener">Amazon Leo mission updates: more than 450 satellites in orbit</a>, 2026-12-19.<span class="st primary">primary</span></li>
<li id="r-catc"><span class="k">[American Tower 2025]</span> American Tower Corporation, <a href="https://www.lobbyregister.bundestag.de/media/be/10/772672/American-Tower-Corporation-2025-AnnualReport.pdf" rel="noopener">Annual report 2025 (Form 10-K)</a>, 2026.<span class="st primary">primary</span></li>
<li id="r-nbars"><span class="k">[Android source]</span> Android Open Source Project, <a href="https://android.googlesource.com/platform/frameworks/base/+/refs/heads/main/telephony/java/android/telephony/CarrierConfigManager.java" rel="noopener">CarrierConfigManager: default thresholds of the signal bars</a>, read 2027-01.<span class="st opened">opened</span></li>
<li id="r-mfr"><span class="k">[ANFR, Sept 2026]</span> Agence nationale des fréquences, <a href="https://www.anfr.fr/fileadmin/user_upload/CP_observatoire-septembre.pdf" rel="noopener">Observatoire des réseaux mobiles, 1 September 2026</a>, 2026-09.<span class="st primary">primary</span></li>
<li id="r-nrcs"><span class="k">[Apple 2026]</span> Apple Newsroom, <a href="https://www.apple.com/newsroom/2026/05/end-to-end-encrypted-rcs-messaging-begins-rolling-out-today-in-beta/" rel="noopener">End-to-end encrypted RCS messaging begins rolling out today in beta</a>, 2026-05-11.<span class="st snippet">snippet</span></li>
<li id="r-nband"><span class="k">[Apple, bands by model]</span> Apple, <a href="https://www.apple.com/de/iphone/LTE/" rel="noopener">iPhone: LTE and 5G bands by model and country</a>, read 2027-01.<span class="st opened">opened</span></li>
<li id="r-Lsos"><span class="k">[Apple, Emergency SOS]</span> Apple, <a href="https://support.apple.com/en-us/101573" rel="noopener">Use Emergency SOS via satellite on your iPhone</a>, 2026.<span class="st primary">primary</span></li>
<li id="r-Lapl"><span class="k">[Apple, location]</span> Apple, <a href="https://support.apple.com/en-us/102515" rel="noopener">Location Services and privacy</a>, 2026.<span class="st primary">primary</span></li>
<li id="r-awall"><span class="k">[arXiv 2203.03813]</span> arXiv, <a href="https://arxiv.org/pdf/2203.03813" rel="noopener">Dense Urban Outdoor-Indoor Coverage from 3.5 to 28 GHz (uses the 3GPP model for losses in building materials)</a>, 2022-03.<span class="st opened">opened</span></li>
<li id="r-Lash"><span class="k">[Ashby 2003]</span> Living Reviews in Relativity, <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5253894/" rel="noopener">Relativity in the Global Positioning System</a>, 2003.<span class="st opened">opened</span></li>
<li id="r-Lagps"><span class="k">[Assisted GNSS]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Assisted_GNSS" rel="noopener">Assisted GNSS</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-Lastra"><span class="k">[Astra 19.2° E]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Astra_19.2%C2%B0E" rel="noopener">Astra 19.2°E</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-Ltv"><span class="k">[Astra TV-Monitor 2025]</span> SES Astra, <a href="https://astra.de/sites/default/files/2026-05/260513_ASTRA_TV-Monitor%202025_PM_final.pdf" rel="noopener">Astra TV-Monitor 2025, press release</a>, 2026-05-13.<span class="st primary">primary</span></li>
<li id="r-b10"><span class="k">[Auction 2010]</span> Bundesnetzagentur, <a href="https://www.bundesnetzagentur.de/DE/Fachthemen/Telekommunikation/Breitband/MobilesBreitband/Frequenzauktion/Z_Auktion2010.html" rel="noopener">Frequenzvergabeverfahren 2010, with the results of all 224 rounds</a>, 2010-05.<span class="st primary">primary</span></li>
<li id="r-b15"><span class="k">[Auction 2015]</span> Bundesnetzagentur, <a href="https://www.bundesnetzagentur.de/DE/Fachthemen/Telekommunikation/Breitband/MobilesBreitband/Frequenzauktion/Z_Auktion2016.html" rel="noopener">Mobiles Breitband, Projekt 2016: result of round 181</a>, 2015-06.<span class="st primary">primary</span></li>
<li id="r-b19"><span class="k">[Auction 2019]</span> Bundesnetzagentur, <a href="https://www.bundesnetzagentur.de/_tools/_alt/FrequenzXml/Auktion2019_XML/497.html" rel="noopener">Frequenzauktion 2019: result of round 497</a>, 2019-06.<span class="st primary">primary</span></li>
<li id="r-ccb"><span class="k">[BBK]</span> Bundesamt für Bevölkerungsschutz und Katastrophenhilfe, <a href="https://www.bbk.bund.de/DE/Warnung-Vorsorge/Warnung-in-Deutschland/So-werden-Sie-gewarnt/Cell-Broadcast/cell-broadcast_node.html" rel="noopener">Cell Broadcast</a>, read 2026-12.<span class="st primary">primary</span></li>
<li id="r-nip"><span class="k">[beck-aktuell 2026]</span> beck-aktuell, <a href="https://www.beck-aktuell.de/heute-im-recht/rechtspolitik-gesetzgebung/gesetz-vorratsdatenspeicherung-bundestag-pflicht-speicherung-ip-adressen-2026-12-18" rel="noopener">Bundestag passes the duty to store IP addresses</a>, 2026-12-18.<span class="st opened">opened</span></li>
<li id="r-Lbds"><span class="k">[BeiDou standard 3.0]</span> China Satellite Navigation Office, <a href="http://en.beidou.gov.cn/SYSTEMS/Officialdocument/202110/P020211014595952404052.pdf" rel="noopener">BeiDou Navigation Satellite System Open Service Performance Standard, version 3.0</a>, 2021-05.<span class="st primary">primary</span></li>
<li id="r-ebfsd"><span class="k">[BfS 2026, effects]</span> Bundesamt für Strahlenschutz, <a href="https://www.bfs.de/DE/themen/emf/hff/wirkung/hff-diskutiert/hff-diskutiert.html" rel="noopener">Hochfrequente Felder: diskutierte Wirkungen</a>, 2026-11.<span class="st primary">primary</span></li>
<li id="r-ebfss"><span class="k">[BfS 2026, phones]</span> Bundesamt für Strahlenschutz, <a href="https://www.bfs.de/EN/topics/emf/mobile-communication/protection/smartphone-tablet/smartphone-tablet.html" rel="noopener">Smartphones and tablets: SAR values and precaution</a>, 2026-11.<span class="st primary">primary</span></li>
<li id="r-esar"><span class="k">[BfS 2026, SAR list]</span> Bundesamt für Strahlenschutz, press release, <a href="https://idw-online.de/de/news881225" rel="noopener">Handy-Kauf geplant? BfS-Datenbank listet strahlungsarme Modelle auf</a>, 2026-11.<span class="st primary">primary</span></li>
<li id="r-ebfsw"><span class="k">[BfS 2026, wireless]</span> Bundesamt für Strahlenschutz, <a href="https://www.bfs.de/EN/topics/emf/hff/sources/cordless/cordless.html" rel="noopener">Wireless technologies: DECT, WLAN and Bluetooth, transmit powers and assessment</a>, 2026-11.<span class="st primary">primary</span></li>
<li id="r-ebrob"><span class="k">[BfS brochure]</span> Bundesamt für Strahlenschutz, <a href="https://archiv.bge.de/archiv/www.asse.bund.de/SharedDocs/Downloads/BfS/DE/broschueren/emf/stth-mobilfunke808.pdf" rel="noopener">Strahlung und Strahlenschutz: Mobilfunk, brochure on heating and SAR</a>, 2008.<span class="st snippet">snippet</span></li>
<li id="r-nbgh"><span class="k">[BGH 2024]</span> beck-aktuell, on BGH 2 StR 171/23, <a href="https://www.beck-aktuell.de/heute-im-recht/rechtsprechung/bgh-2str171-23-funkzellenabfrage-katalogtat-beweisverwertungsverbot-2024-06-05" rel="noopener">Funkzellenabfrage only for a listed serious offence</a>, 2024-06-05.<span class="st snippet">snippet</span></li>
<li id="r-mbitkom"><span class="k">[Bitkom 2025]</span> Bitkom, association of digital companies, <a href="https://www.bitkom.org/sites/main/files/2025-11/bitkom-umsetzungsmonitor-digitale-infrastruktur.pdf" rel="noopener">Umsetzungsmonitor Digitale Infrastruktur</a>, 2025-11.<span class="st opened">opened</span></li>
<li id="r-cwhite"><span class="k">[BMDS study 2025]</span> Bundesministerium für Digitales und Staatsmodernisierung, <a href="https://bmds.bund.de/fileadmin/BMDS/Dokumente/Publikationen/251020_Studie_wei%C3%9Fe_Flecken_2025_barrierefrei-final.pdf" rel="noopener">Studie weiße Flecken 2025</a>, 2025-10.<span class="st primary">primary</span></li>
<li id="r-ebna"><span class="k">[BNetzA 2026]</span> Bundesnetzagentur, <a href="https://www.bundesnetzagentur.de/SharedDocs/Pressemitteilungen/DE/2026/20260605_TK_JB.html" rel="noopener">Jahresbericht Telekommunikation 2025, press release</a>, 2026-06.<span class="st primary">primary</span></li>
<li id="r-eham"><span class="k">[BNetzA, amateur radio]</span> Bundesnetzagentur, <a href="https://www.bundesnetzagentur.de/DE/Fachthemen/Telekommunikation/Frequenzen/SpezielleAnwendungen/Amateurfunk/start.html" rel="noopener">Amateurfunk</a>, 2026.<span class="st primary">primary</span></li>
<li id="r-ebosf"><span class="k">[BNetzA, BOS radio]</span> Bundesnetzagentur, <a href="https://bundesnetzagentur.de/DE/Fachthemen/Telekommunikation/Frequenzen/Firmennetze/BOS-Funk/start.html" rel="noopener">Funkanwendungen für Behörden und Organisationen mit Sicherheitsaufgaben</a>, 2026.<span class="st primary">primary</span></li>
<li id="r-nbbm"><span class="k">[Breitbandmessung 2024/25]</span> Bundesnetzagentur, <a href="https://www.bundesnetzagentur.de/SharedDocs/Mediathek/Berichte/2025/Breitbandmessung_Jahresbericht_2024_2025_EN.pdf" rel="noopener">Breitbandmessung, annual report 2024/2025</a>, 2026-06-18.<span class="st primary">primary</span></li>
<li id="r-Lbb"><span class="k">[Broadband Breakfast, Oct 2026]</span> Broadband Breakfast, <a href="https://broadbandbreakfast.com/starlink-reaches-13-6-million-subscribers-globally-as-spacex-revenue-jumps-161/" rel="noopener">Starlink reaches 13.6 million subscribers globally</a>, 2026-10-20.<span class="st opened">opened</span></li>
<li id="r-ntkue"><span class="k">[Bundesamt für Justiz, TKÜ 2024]</span> Bundesamt für Justiz, <a href="https://www.bundesjustizamt.de/SharedDocs/Downloads/DE/Justizstatistiken/Uebersicht_TKUE_2024.pdf" rel="noopener">Übersicht Telekommunikationsüberwachung (§ 100a StPO) für 2024</a>, 2026-12 (corrected).<span class="st primary">primary</span></li>
<li id="r-bext"><span class="k">[Bundesnetzagentur 2025]</span> Bundesnetzagentur, <a href="https://www.bundesnetzagentur.de/SharedDocs/Pressemitteilungen/EN/2025/20250324_frequenzen.html" rel="noopener">Bundesnetzagentur extends mobile spectrum subject to conditions</a>, 2025-03-24.<span class="st primary">primary</span></li>
<li id="r-bneu"><span class="k">[Bundesnetzagentur 2026]</span> Bundesnetzagentur, <a href="https://bundesnetzagentur.de/SharedDocs/Pressemitteilungen/DE/2026/20261216_5G.html" rel="noopener">Konsultation zur Neubescheidung der 5G-Frequenzvergabe in den Bereichen 2 GHz und 3,6 GHz</a>, 2026-12-16.<span class="st primary">primary</span></li>
<li id="r-cjb"><span class="k">[Bundesnetzagentur 2026]</span> Bundesnetzagentur, <a href="https://data.bundesnetzagentur.de/Bundesnetzagentur/SharedDocs/Mediathek/Jahresberichte/JB2025TK.pdf" rel="noopener">Jahresbericht Telekommunikation 2025</a>, 2026.<span class="st primary">primary</span></li>
<li id="r-csmall"><span class="k">[Bundesnetzagentur EMF]</span> Bundesnetzagentur, <a href="https://www.bundesnetzagentur.de/DE/Vportal/TK/Funktechnik/EMF/start.html" rel="noopener">Elektromagnetische Felder: site certificate and small cells</a>, read 2026-12.<span class="st primary">primary</span></li>
<li id="r-t450"><span class="k">[Bundesnetzagentur, 450 MHz]</span> Bundesnetzagentur, <a href="https://www.bundesnetzagentur.de/SharedDocs/Pressemitteilungen/DE/2021/20210309_450Mhz.html" rel="noopener">Erfolgreiche Bewerbung der 450connect GmbH</a>, 2021-03-09.<span class="st opened">opened</span></li>
<li id="r-bueb"><span class="k">[Bundesnetzagentur, blocks]</span> Bundesnetzagentur, <a href="https://www.bundesnetzagentur.de/SharedDocs/Downloads/DE/Sachgebiete/Telekommunikation/Unternehmen_Institutionen/Frequenzen/OffentlicheNetze/Mobilfunk/DrahtloserNetzzugang/UebersichtFrequenzbereiche.pdf?__blob=publicationFile&amp;v=3" rel="noopener">Drahtloser Netzzugang in den Bereichen von 700 MHz bis 3,8 GHz (overview, 29 January 2026)</a>, 2026-01.<span class="st primary">primary</span></li>
<li id="r-ncampus"><span class="k">[Bundesnetzagentur, campus list]</span> Bundesnetzagentur, <a href="https://www.bundesnetzagentur.de/SharedDocs/Downloads/DE/Sachgebiete/Telekommunikation/Unternehmen_Institutionen/Frequenzen/OffentlicheNetze/LokaleNetze/Zuteilungsinhaber3,7GHz.pdf" rel="noopener">Holders of local licences at 3.7 to 3.8 GHz</a>, 2025-11.<span class="st primary">primary</span></li>
<li id="r-mw21"><span class="k">[Bundesnetzagentur, Dec 2021]</span> Bundesnetzagentur, <a href="https://www.bundesnetzagentur.de/SharedDocs/Pressemitteilungen/DE/2021/20211209_5GMonitoring.html" rel="noopener">5G reaches more than half of the area</a>, 2021-12-09.<span class="st opened">opened</span></li>
<li id="r-mw24b"><span class="k">[Bundesnetzagentur, Dec 2024]</span> Bundesnetzagentur, <a href="https://www.bundesnetzagentur.de/SharedDocs/Pressemitteilungen/DE/2024/20241205_Giga.html" rel="noopener">Mobile coverage in October 2024</a>, 2024-12-05.<span class="st opened">opened</span></li>
<li id="r-mw25b"><span class="k">[Bundesnetzagentur, Dec 2025]</span> Bundesnetzagentur, <a href="https://www.bundesnetzagentur.de/SharedDocs/Pressemitteilungen/DE/2025/20251215_5G.html" rel="noopener">5G coverage in October 2025</a>, 2025-12-15.<span class="st opened">opened</span></li>
<li id="r-mw24"><span class="k">[Bundesnetzagentur, March 2024]</span> Bundesnetzagentur, <a href="https://www.bundesnetzagentur.de/SharedDocs/Pressemitteilungen/DE/2024/20240314_MoFu.html" rel="noopener">Mobile coverage in January 2024</a>, 2024-03-14.<span class="st opened">opened</span></li>
<li id="r-mw20"><span class="k">[Bundesnetzagentur, Oct 2020]</span> Bundesnetzagentur, <a href="https://www.bundesnetzagentur.de/SharedDocs/Pressemitteilungen/DE/2020/20201029_MobilfunkMonitoring.html" rel="noopener">First results of the Mobilfunk-Monitoring</a>, 2020-10-29.<span class="st opened">opened</span></li>
<li id="r-nport"><span class="k">[Bundesnetzagentur, porting codes]</span> Bundesnetzagentur, <a href="https://www.bundesnetzagentur.de/DE/Fachthemen/Telekommunikation/Nummerierung/Portierungskennungen/Verzeichnis.html" rel="noopener">Verzeichnis der Portierungskennungen</a>, read 2027-01.<span class="st snippet">snippet</span></li>
<li id="r-bhib"><span class="k">[Bundestag 2026]</span> Deutscher Bundestag, hib 264/2026, <a href="https://www.bundestag.de/presse/hib/kurzmeldungen-1161366" rel="noopener">Antwort auf Große Anfrage (digital radio of the security services)</a>, 2026-03-31.<span class="st opened">opened</span></li>
<li id="r-cbat"><span class="k">[Bundestag 21/7682]</span> Deutscher Bundestag, <a href="https://dserver.bundestag.de/btd/21/076/2107682.pdf" rel="noopener">Drucksache 21/7682 on emergency power for mobile networks</a>, 2026.<span class="st primary">primary</span></li>
<li id="r-nimsi"><span class="k">[Bundestag, hib 528/2026]</span> Deutscher Bundestag, <a href="https://www.bundestag.de/presse/hib/kurzmeldungen-1192706" rel="noopener">Silent SMS and IMSI catchers, second half of 2025</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-nbahn"><span class="k">[Bundestag, hib 715/2026]</span> Deutscher Bundestag, <a href="https://www.bundestag.de/presse/hib/kurzmeldungen-1215536" rel="noopener">Failure of the railway radio in June 2026</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-mgb"><span class="k">[Cable.co.uk 2023]</span> Cable.co.uk, table reprinted by Cellesim, <a href="https://cellesim.com/en/mobile-data-prices-worldwide-2026" rel="noopener">Worldwide mobile data pricing 2023, price of 1 GB in 237 countries</a>, 2023.<span class="st opened">opened</span></li>
<li id="r-nblast"><span class="k">[City of London Police 2026]</span> City of London Police, <a href="https://www.cityoflondon.police.uk/news/city-of-london/news/2026/june/man-jailed-for-role-in-sms-blaster-fraud-operation-following-city-of-london-police-investigation/" rel="noopener">Man jailed for role in SMS blaster fraud operation</a>, 2026-06.<span class="st snippet">snippet</span></li>
<li id="r-c3g"><span class="k">[ComputerBase 2021]</span> ComputerBase, <a href="https://www.computerbase.de/2021-06/3g-abschaltung-telekom-vodafone-telefonica/" rel="noopener">3G-Abschaltung: Was Telekom, Vodafone und Telefónica heute Nacht ändern</a>, 2021-06-30.<span class="st opened">opened</span></li>
<li id="r-ntmo"><span class="k">[Computerwoche 2009]</span> Computerwoche, <a href="https://www.computerwoche.de/article/2604835/groesste-panne-im-t-mobile-handynetz-wird-untersucht.html" rel="noopener">Größte Panne im T-Mobile-Handynetz wird untersucht</a>, 2009-04-22.<span class="st opened">opened</span></li>
<li id="r-c6g"><span class="k">[ComSoc 2026]</span> IEEE ComSoc Technology Blog, <a href="https://techblog.comsoc.org/2026/06/16/3gpp-approves-timelines-for-release-21-which-will-specify-6g-ran-and-5g-advanced/" rel="noopener">3GPP approves timelines for Release 21</a>, 2026-06-16.<span class="st opened">opened</span></li>
<li id="r-mdem"><span class="k">[Copernicus DEM]</span> European Space Agency, <a href="https://registry.opendata.aws/copernicus-dem/" rel="noopener">Copernicus DEM GLO-30, heights of the surface on a grid of 30 m, © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018</a>, 2021.<span class="st data">data</span></li>
<li id="r-mnet"><span class="k">[Coverage raster, June 2026]</span> Bundesnetzagentur, Gigabit-Grundbuch, <a href="https://data.bundesnetzagentur.de/Bundesnetzagentur/GIGA/DE/MobilfunkMonitoring/2606/202607_Geodaten_breitbandigeMobilfunkversorgung.zip" rel="noopener">Geodata of broadband mobile coverage, number of networks per square of 100 m</a>, 2026-06.<span class="st data">data</span></li>
<li id="r-n450"><span class="k">[Critical Communications Review]</span> Critical Communications Review, <a href="https://www.criticalcommunicationsreview.com/ccr/news/117198/450connect-achieves-1-000-radio-sites-reaching-90-national-coverage-to-strengthen-germany-s-critical-infrastructure-resilience" rel="noopener">450connect achieves 1,000 radio sites</a>, 2025-10.<span class="st opened">opened</span></li>
<li id="r-edcn"><span class="k">[DE-CIX, July 2026]</span> DE-CIX, <a href="https://www.de-cix.net/en/about-de-cix/media/press-releases/world-cup-drives-global-de-cix-internet-traffic-to-a-new-record-high" rel="noopener">World Cup drives DE-CIX traffic to a new record high</a>, 2026-07.<span class="st primary">primary</span></li>
<li id="r-mobl25"><span class="k">[Decision of 24 March 2025]</span> Bundesnetzagentur, <a href="https://www.bundesnetzagentur.de/SharedDocs/Pressemitteilungen/DE/2025/20250324_Frequenzen.html" rel="noopener">Frequency rights extended by five years, with new coverage obligations</a>, 2025-03-24.<span class="st opened">opened</span></li>
<li id="r-bdpa"><span class="k">[Der Standard 2025]</span> Der Standard / dpa, <a href="https://www.derstandard.at/story/3000000262707/deutschlands-handynetze-sollen-besser-werden" rel="noopener">Deutschlands Handynetze sollen besser werden</a>, 2025-03-24.<span class="st snippet">snippet</span></li>
<li id="r-mdfmg"><span class="k">[Deutsche Funkturm, leaflet]</span> Deutsche Funkturm, <a href="https://www.dfmg.de/files/template/upload/pdf/D%C3%A4cher%20und%20Grundst%C3%BCcke%20f%C3%BCr%20den%20Mobilfunkausbau%20gesucht..pdf" rel="noopener">Dächer und Grundstücke für den Mobilfunkausbau gesucht</a>, read 2027-01.<span class="st opened">opened</span></li>
<li id="r-Ltel"><span class="k">[Deutsche Telekom, March 2026]</span> Deutsche Telekom, <a href="https://www.telekom.com/en/newsroom/latest-updates/media-information/2026/3/telekom-and-starlink-close-whitespots-across-europe" rel="noopener">Telekom closes the last whitespots in Europe with Starlink satellite-to-mobile</a>, 2026-03-02.<span class="st primary">primary</span></li>
<li id="r-nblast2"><span class="k">[Die Mobiliar]</span> Die Mobiliar, <a href="https://www.mobiliar.ch/ratgeber/sms-blaster" rel="noopener">SMS-Blaster: false base stations that send phishing messages</a>, read 2027-01.<span class="st snippet">snippet</span></li>
<li id="r-Ldvb"><span class="k">[DVB-S2]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/DVB-S2" rel="noopener">DVB-S2</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-bdvb"><span class="k">[dvb-t2hd.de]</span> Projektbüro DVB-T2 HD, <a href="https://www.dvb-t2hd.de/programmangebot" rel="noopener">Programmangebot</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-edwd"><span class="k">[DWD 2021]</span> Deutscher Wetterdienst, on wetterdienst.de, <a href="https://www.wetterdienst.de/Deutschlandwetter/Thema_des_Tages/4668/der-deutsche-radarverbund-teil-2" rel="noopener">Der deutsche Radarverbund, parts 1 and 2</a>, 2021-08.<span class="st opened">opened</span></li>
<li id="r-edwdp"><span class="k">[DWD, radar products]</span> Deutscher Wetterdienst, <a href="https://www.dwd.de/DE/leistungen/radarprodukte/radarprodukte.html" rel="noopener">Radarprodukte: scan strategy and range</a>, 2026.<span class="st primary">primary</span></li>
<li id="r-Leasa"><span class="k">[EASA]</span> European Union Aviation Safety Agency, <a href="https://www.easa.europa.eu/en/domains/air-operations/global-navigation-satellite-system-outages-and-alterations" rel="noopener">Global navigation satellite system outages and alterations</a>, 2026.<span class="st primary">primary</span></li>
<li id="r-b00"><span class="k">[ECB 2000]</span> European Central Bank, <a href="https://www.ecb.europa.eu/pub/pdf/other/mb200009_focus01.en.pdf" rel="noopener">Monthly Bulletin September 2000: receipts from the UMTS auctions</a>, 2000-09.<span class="st snippet">snippet</span></li>
<li id="r-memf"><span class="k">[EMF map]</span> Bundesnetzagentur, <a href="https://www.bundesnetzagentur.de/emf-karte" rel="noopener">EMF-Karte: every certified transmitter site with its safety distances</a>, read 2027-01.<span class="st opened">opened</span></li>
<li id="r-abeam"><span class="k">[Ericsson]</span> Ericsson, <a href="https://www.ericsson.com/en/reports-and-papers/white-papers/advanced-antenna-systems-for-5g-networks" rel="noopener">Advanced antenna systems for 5G networks (white paper)</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-cemr"><span class="k">[Ericsson, Nov 2026]</span> Ericsson, <a href="https://www.kosmo.com.my/2026/11/30/ericsson-mobility-report-november-2026-the-green-shoots-of-genai-traffic-are-growing/" rel="noopener">Ericsson Mobility Report November 2026, press release</a>, 2026-11-30.<span class="st opened">opened</span></li>
<li id="r-Lsdup"><span class="k">[ESA debris office, Nov 2026]</span> ESA Space Debris Office, <a href="https://sdup.esoc.esa.int/discosweb/statistics/" rel="noopener">Space environment statistics</a>, 2026-11-17.<span class="st opened">opened</span></li>
<li id="r-Lcorr"><span class="k">[ESA Navipedia, correlators]</span> ESA Navipedia, <a href="https://gssc.esa.int/navipedia/index.php/Correlators" rel="noopener">Correlators</a>, 2011.<span class="st opened">opened</span></li>
<li id="r-Ldg"><span class="k">[ESA Navipedia, DGNSS]</span> ESA Navipedia, <a href="https://gssc.esa.int/navipedia/index.php/DGNSS_Fundamentals" rel="noopener">DGNSS fundamentals</a>, 2011.<span class="st opened">opened</span></li>
<li id="r-Lgseg"><span class="k">[ESA Navipedia, Galileo ground]</span> ESA Navipedia, <a href="https://gssc.esa.int/navipedia/index.php/Galileo_Ground_Segment" rel="noopener">Galileo ground segment</a>, 2018.<span class="st opened">opened</span></li>
<li id="r-Lglo"><span class="k">[ESA Navipedia, GLONASS]</span> ESA Navipedia, <a href="https://gssc.esa.int/navipedia/index.php/GLONASS_Space_Segment" rel="noopener">GLONASS space segment</a>, 2011.<span class="st opened">opened</span></li>
<li id="r-Lglp"><span class="k">[ESA Navipedia, GLONASS accuracy]</span> ESA Navipedia, <a href="https://gssc.esa.int/navipedia/index.php/GLONASS_Performances" rel="noopener">GLONASS performances</a>, 2011.<span class="st opened">opened</span></li>
<li id="r-Lsig"><span class="k">[ESA Navipedia, signals]</span> ESA Navipedia, <a href="https://gssc.esa.int/navipedia/index.php/GPS_Signal_Plan" rel="noopener">GPS signal plan</a>, 2011.<span class="st opened">opened</span></li>
<li id="r-Lhas"><span class="k">[ESA, Galileo HAS]</span> ESA, <a href="https://www.esa.int/Applications/Satellite_navigation/New_Galileo_service_set_to_deliver_20_cm_accuracy" rel="noopener">New Galileo service set to deliver 20 cm accuracy</a>, 2023-01.<span class="st opened">opened</span></li>
<li id="r-Lesaorb"><span class="k">[ESA, orbits]</span> ESA, <a href="https://www.esa.int/Enabling_Support/Space_Transportation/Types_of_orbits" rel="noopener">Types of orbits</a>, 2020-03.<span class="st opened">opened</span></li>
<li id="r-nbos"><span class="k">[ESUT 2021]</span> Europäische Sicherheit und Technik, <a href="https://esut.de/2021/10/meldungen/30227/eine-million-teilnehmer-im-bos-digitalfunknetz/" rel="noopener">Eine Million Teilnehmer im BOS-Digitalfunknetz</a>, 2021-10.<span class="st opened">opened</span></li>
<li id="r-agsm"><span class="k">[ETSI GSM 05.05]</span> ETSI, <a href="https://www.etsi.org/deliver/etsi_gts/05/0505/05.00.00_60/gsmts_0505v050000p.pdf" rel="noopener">GSM 05.05 version 5.0.0: Radio transmission and reception</a>, 1996.<span class="st primary">primary</span></li>
<li id="r-acoding"><span class="k">[ETSI TS 145 003]</span> ETSI, <a href="https://www.etsi.org/deliver/etsi_ts/145000_145099/145003/17.00.00_60/ts_145003v170000p.pdf" rel="noopener">GSM/EDGE channel coding</a>, 2022.<span class="st primary">primary</span></li>
<li id="r-acodec"><span class="k">[ETSI TS 146 010]</span> ETSI, <a href="https://www.etsi.org/deliver/etsi_ts/146000_146099/146010/17.00.00_60/ts_146010v170000p.pdf" rel="noopener">GSM full rate speech transcoding</a>, 2022.<span class="st primary">primary</span></li>
<li id="r-Leum"><span class="k">[EUMETSAT, ground]</span> EUMETSAT, <a href="https://www.eumetsat.int/ground-segment" rel="noopener">Ground segment</a>, 2026.<span class="st primary">primary</span></li>
<li id="r-croam"><span class="k">[European Commission]</span> European Commission, <a href="https://digital-strategy.ec.europa.eu/en/policies/roaming" rel="noopener">Roaming in the EU</a>, read 2026-12.<span class="st primary">primary</span></li>
<li id="r-Leuro"><span class="k">[European Pravda, Nov 2026]</span> European Pravda, <a href="https://www.eurointegration.com.ua/eng/news/2026/11/26/7250879/" rel="noopener">GPS disruptions reported in Estonia, Sweden and Finland</a>, 2026-11-26.<span class="st opened">opened</span></li>
<li id="r-Liris"><span class="k">[EUSPA, Aug 2026]</span> EU Agency for the Space Programme, <a href="https://www.euspa.europa.eu/newsroom-events/news/commission-accelerates-iris2-deployment-enhanced-security-and-expanded" rel="noopener">Commission accelerates IRIS² deployment with enhanced security and expanded satellites network</a>, 2026-08.<span class="st primary">primary</span></li>
<li id="r-Lpan"><span class="k">[FAA, Galileo Q2 2024]</span> US Federal Aviation Administration, <a href="https://www.nstb.tc.faa.gov/reports/2024_Q2_Galileo_PAN_v1.0.pdf" rel="noopener">Galileo performance analysis report, April to June 2024</a>, 2024.<span class="st primary">primary</span></li>
<li id="r-Lfcc"><span class="k">[FCC order, June 2026]</span> US Federal Communications Commission, <a href="https://docs.fcc.gov/public/attachments/DA-26-553A1.txt" rel="noopener">Order DA 26-553: Amazon Leo deployment milestones</a>, 2026-06-05.<span class="st primary">primary</span></li>
<li id="r-mbrh"><span class="k">[Federal Court of Audit 2026]</span> Bundesrechnungshof, published by netzpolitik.org, <a href="https://netzpolitik.org/wp-upload/2026/08/2026-08-20_BRH_Umsetzung-Mobilfunkfoerderung.pdf" rel="noopener">Report on the federal programme for masts in white spots</a>, 2026-08-20.<span class="st primary">primary</span></li>
<li id="r-cvolte"><span class="k">[Field study 2018]</span> arXiv 1810.02968, <a href="https://arxiv.org/pdf/1810.02968" rel="noopener">Performance evaluation of VoLTE based on field measurement data</a>, 2018.<span class="st opened">opened</span></li>
<li id="r-bfp"><span class="k">[Frequenzplan 2026]</span> Bundesnetzagentur, <a href="https://data.bundesnetzagentur.de/Bundesnetzagentur/SharedDocs/Downloads/DE/Sachgebiete/Telekommunikation/Unternehmen_Institutionen/Frequenzen/202608_Frequenzplan.pdf" rel="noopener">Frequenzplan gemäß § 90 TKG, August 2026</a>, 2026-08.<span class="st primary">primary</span></li>
<li id="r-efuj"><span class="k">[Fujitsu]</span> Fujitsu Scientific &amp; Technical Journal 35-1, <a href="https://www.fujitsu.com/global/documents/about/resources/publications/fstj/archives/vol35-1/paper05.pdf" rel="noopener">Undersea repeaters: span and power feed</a>, 1999.<span class="st snippet">snippet</span></li>
<li id="r-Lgsc"><span class="k">[Galileo service centre]</span> European GNSS Service Centre, <a href="https://www.gsc-europa.eu/system-service-status/constellation-information" rel="noopener">Constellation information</a>, 2026-12-31.<span class="st primary">primary</span></li>
<li id="r-Last"><span class="k">[GCN, Aug 2026]</span> GCN, <a href="https://gcn.com/ast-spacemobile-puts-bluebird-satellites-orbit/20493/" rel="noopener">AST SpaceMobile puts 3 more BlueBird satellites in orbit</a>, 2026-08.<span class="st opened">opened</span></li>
<li id="r-egiro"><span class="k">[girocard 2026]</span> EURO Kartensysteme, <a href="https://www.girocard.eu/wp-content/uploads/Pressemitteilung_girocard-Halbjahreszahlen_2026.pdf" rel="noopener">girocard, figures for the first half of 2026</a>, 2026.<span class="st primary">primary</span></li>
<li id="r-Lgsw"><span class="k">[Globalstar]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Globalstar" rel="noopener">Globalstar</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-min"><span class="k">[Government of India 2026]</span> Press Information Bureau, <a href="https://pib.gov.in/PressReleasePage.aspx?PRID=2357372" rel="noopener">Number of mobile towers and base stations</a>, 2026-11.<span class="st primary">primary</span></li>
<li id="r-Lerr"><span class="k">[GPS error analysis]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Error_analysis_for_the_Global_Positioning_System" rel="noopener">Error analysis for the Global Positioning System</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-Lacc"><span class="k">[GPS.gov, accuracy]</span> GPS.gov, <a href="https://www.gps.gov/gps-accuracy" rel="noopener">GPS accuracy</a>, 2026.<span class="st primary">primary</span></li>
<li id="r-Lctl"><span class="k">[GPS.gov, ground]</span> GPS.gov, <a href="https://www.gps.gov/control-segment" rel="noopener">Control segment</a>, 2026.<span class="st primary">primary</span></li>
<li id="r-Lspace"><span class="k">[GPS.gov, satellites]</span> GPS.gov, <a href="https://www.gps.gov/space-segment" rel="noopener">Space segment</a>, 2026.<span class="st primary">primary</span></li>
<li id="r-cgsma"><span class="k">[GSMA 2026]</span> GSMA, <a href="https://www.gsma.com/solutions-and-impact/connectivity-for-good/mobile-economy/wp-content/uploads/2026/02/The-Mobile-Economy-2026.pdf" rel="noopener">The Mobile Economy 2026</a>, 2026-02.<span class="st primary">primary</span></li>
<li id="r-mafr"><span class="k">[GSMA Africa 2026]</span> GSMA, <a href="https://www.gsma.com/newsroom/press-release/mobile-technologies-contributed-240-billion-to-africas-economy-in-2025-as-the-continent-enters-a-new-phase-of-digital-transformation/" rel="noopener">The Mobile Economy Africa 2026, press release</a>, 2026-06-16.<span class="st opened">opened</span></li>
<li id="r-Lhack"><span class="k">[Hackaday, Nov 2026]</span> Hackaday, <a href="https://hackaday.com/2026/11/23/how-modern-smartphones-talk-to-satellites/" rel="noopener">How modern smartphones talk to satellites</a>, 2026-11-23.<span class="st opened">opened</span></li>
<li id="r-chw2"><span class="k">[heise 2024]</span> heise online, <a href="https://heise.de/-9797236" rel="noopener">German 5G networks: no more critical components from Huawei by 2029</a>, 2024-07.<span class="st opened">opened</span></li>
<li id="r-b00h"><span class="k">[heise 2025]</span> heise online, <a href="https://heise.de/-10538989" rel="noopener">The billion-dollar game: 25 years of the UMTS auction</a>, 2025-08.<span class="st opened">opened</span></li>
<li id="r-t700"><span class="k">[heise, July 2019]</span> heise online, <a href="https://heise.de/newsticker/meldung/Bundesnetzagentur-gibt-700-MHz-Band-fuer-Mobilfunk-frei-4464141.html" rel="noopener">Bundesnetzagentur gibt 700-MHz-Band für Mobilfunk frei</a>, 2019-07.<span class="st opened">opened</span></li>
<li id="r-brspg"><span class="k">[heise, RSPG]</span> heise online, <a href="https://www.heise.de/en/news/EU-Frequency-Group-Upper-6-GHz-Band-Needed-for-6G-WLAN-Loses-Out-11082164.html" rel="noopener">EU Frequency Group: Upper 6 GHz Band Needed for 6G, WLAN Loses Out</a>, 2025-11.<span class="st opened">opened</span></li>
<li id="r-nweb"><span class="k">[HTTP Archive 2025]</span> HTTP Archive, <a href="https://almanac.httparchive.org/en/2025/page-weight" rel="noopener">Web Almanac 2025, page weight</a>, 2025.<span class="st opened">opened</span></li>
<li id="r-Lku"><span class="k">[Humphreys et al. 2023]</span> University of Texas at Austin, arXiv, <a href="https://arxiv.org/abs/2210.11578" rel="noopener">Signal structure of the Starlink Ku-band downlink</a>, 2022-10.<span class="st opened">opened</span></li>
<li id="r-eiarc"><span class="k">[IARC 2011]</span> IARC, World Health Organization, <a href="https://www.iarc.who.int/wp-content/uploads/2018/07/pr208_E.pdf" rel="noopener">IARC classifies radiofrequency electromagnetic fields as possibly carcinogenic to humans, press release 208</a>, 2011-05.<span class="st primary">primary</span></li>
<li id="r-aicnirp"><span class="k">[ICNIRP]</span> International Commission on Non-Ionizing Radiation Protection, <a href="https://www.icnirp.org/en/frequencies/radiofrequency/index.html" rel="noopener">Radiofrequency electromagnetic fields</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-mimmo"><span class="k">[Immowelt]</span> Immowelt, <a href="https://www.immowelt.de/ratgeber/news/wie-ein-mobilfunkmast-dein-haus-mit-finanzieren-kann" rel="noopener">Rent for a mobile mast on one&#x27;s own ground</a>, read 2027-01.<span class="st opened">opened</span></li>
<li id="r-Linm"><span class="k">[Inmarsat]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Inmarsat" rel="noopener">Inmarsat</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-cins"><span class="k">[inside digital 2026]</span> inside digital, <a href="https://www.inside-digital.de/news/neue-zahlen-decken-auf-so-lief-der-netzausbau-von-telekom-vodafone-o2-wirklich" rel="noopener">So lief der Netzausbau von Telekom, Vodafone und O2 wirklich</a>, 2026-01.<span class="st opened">opened</span></li>
<li id="r-csilv"><span class="k">[inside digital, New Year]</span> inside digital, <a href="https://www.inside-digital.de/news/vodafone-jubelt-noch-nie-dagewesen" rel="noopener">Vodafone jubelt: Noch nie dagewesen</a>, 2026-01.<span class="st opened">opened</span></li>
<li id="r-cbat2"><span class="k">[inside digital, power cuts]</span> inside digital, <a href="https://www.inside-digital.de/news/handy-im-notfall-nach-30-minuten-stromausfall" rel="noopener">Dein Handy im Notfall: Nach 30 Minuten Stromausfall ist Schluss</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-Liri"><span class="k">[Iridium]</span> Iridium, <a href="https://www.iridium.com/network/" rel="noopener">The Iridium network</a>, 2026.<span class="st primary">primary</span></li>
<li id="r-bgps"><span class="k">[IS-GPS-200N]</span> US Space Force, <a href="https://www.navcen.uscg.gov/sites/default/files/pdf/gps/IS-GPS-200N.pdf" rel="noopener">NAVSTAR GPS space segment and navigation user interfaces</a>, 2022-08.<span class="st primary">primary</span></li>
<li id="r-Lisg"><span class="k">[IS-GPS-200N]</span> US Space Force, GPS Directorate, <a href="https://navcen.uscg.gov/sites/default/files/pdf/gps/IS-GPS-200N.pdf" rel="noopener">IS-GPS-200N: Navstar GPS space segment and navigation user interfaces</a>, 2022-08.<span class="st primary">primary</span></li>
<li id="r-edcx"><span class="k">[IT Brief 2026, DE-CIX]</span> IT Brief, <a href="https://itbrief.com.au/story/frankfurt-internet-exchange-hits-record-21-47-terabits" rel="noopener">Frankfurt internet exchange hits record 21.47 terabits</a>, 2026-10.<span class="st opened">opened</span></li>
<li id="r-bitu"><span class="k">[ITU]</span> International Telecommunication Union, <a href="https://www.itu.int/en/about/Pages/default.aspx" rel="noopener">About ITU</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-bwrc"><span class="k">[ITU, WRC-27]</span> International Telecommunication Union, <a href="https://www.itu.int/en/mediacentre/Pages/PR-2025-12-01-WRC27-Shanghai.aspx" rel="noopener">WRC-27 to take place in Shanghai</a>, 2025-12.<span class="st snippet">snippet</span></li>
<li id="r-n6g"><span class="k">[ITU-R M.2160]</span> ITU, <a href="https://www.itu.int/dms_pubrec/itu-r/rec/m/R-REC-M.2160-0-202311-I!!PDF-E.pdf" rel="noopener">Framework and objectives for IMT-2030</a>, 2023-11.<span class="st snippet">snippet</span></li>
<li id="r-afsl"><span class="k">[ITU-R P.525-5]</span> International Telecommunication Union, <a href="https://www.itu.int/dms_pubrec/itu-r/rec/p/R-REC-P.525-5-202411-I!!PDF-E.pdf" rel="noopener">Calculation of free-space attenuation</a>, 2024-11.<span class="st primary">primary</span></li>
<li id="r-m526"><span class="k">[ITU-R P.526]</span> ITU, <a href="https://www.itu.int/rec/R-REC-P.526/en" rel="noopener">Propagation by diffraction: knife edge and Bullington method</a>, 2019.<span class="st primary">primary</span></li>
<li id="r-arain"><span class="k">[ITU-R P.838-3]</span> International Telecommunication Union, <a href="https://www.itu.int/dms_pubrec/itu-r/rec/p/R-REC-P.838-3-200503-I!!MSW-E.docx" rel="noopener">Specific attenuation model for rain for use in prediction methods</a>, 2005-03.<span class="st primary">primary</span></li>
<li id="r-aband"><span class="k">[ITU-R V.431-8]</span> International Telecommunication Union, <a href="https://www.itu.int/dms_pubrec/itu-r/rec/v/R-REC-V.431-8-201508-I!!PDF-E.pdf" rel="noopener">Nomenclature of the frequency and wavelength bands used in telecommunications</a>, 2015-08.<span class="st primary">primary</span></li>
<li id="r-n114"><span class="k">[ITU-T G.114]</span> ITU, <a href="https://www.itu.int/rec/T-REC-G.114" rel="noopener">One-way transmission time</a>, 2003.<span class="st snippet">snippet</span></li>
<li id="r-apcm"><span class="k">[ITU-T G.711]</span> International Telecommunication Union, <a href="https://www.itu.int/rec/T-REC-G.711/en" rel="noopener">Pulse code modulation (PCM) of voice frequencies</a>, 1988-11.<span class="st primary">primary</span></li>
<li id="r-cizmf"><span class="k">[IZMF 2020]</span> Informationszentrum Mobilfunk, <a href="https://www.braunschweig.de/digitalisierung-online-services/breitbandausbau/medien/IZMF_Broschuere_02_Infrastruktur-und-Technik_DStGB_A4_K4_300920.pdf" rel="noopener">Mobilfunk: Infrastruktur und Technik</a>, 2020-09.<span class="st opened">opened</span></li>
<li id="r-npow"><span class="k">[Joshi et al. 2017]</span> IEEE Access, <a href="https://doaj.org/article/baa32ffc884841d6b183cad126ceffba" rel="noopener">Output power levels of 4G user equipment and implications on realistic RF EMF exposure assessments</a>, 2017.<span class="st snippet">snippet</span></li>
<li id="r-ekari"><span class="k">[Karipidis et al. 2024]</span> Environment International, reported by Medical News Today, <a href="https://www.medicalnewstoday.com/articles/no-link-between-mobile-phones-and-brain-cancer-who-backed-study-says" rel="noopener">Review for the WHO on exposure to radiofrequency fields and cancer: 63 studies</a>, 2024-09.<span class="st opened">opened</span></li>
<li id="r-cdfmg"><span class="k">[KBRA 2026]</span> Kroll Bond Rating Agency, <a href="https://www.kbra.com/publications/CdbQXjGR" rel="noopener">Rating of DFMG Holding GmbH (GD Towers)</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-Ltp"><span class="k">[KingOfSat]</span> KingOfSat, <a href="https://en.kingofsat.net/tp.php?tp=109" rel="noopener">Astra 1N (19.2°E) transponder 109</a>, 2026-05-15.<span class="st opened">opened</span></li>
<li id="r-akit"><span class="k">[KIT 2011]</span> Karlsruhe Institute of Technology, <a href="https://www.kit.edu/kit/english/pi_2011_8434.php" rel="noopener">Press release 165/2011 on Heinrich Hertz</a>, 2011.<span class="st opened">opened</span></li>
<li id="r-mkr"><span class="k">[Korean open data]</span> data.go.kr, <a href="https://www.data.go.kr/data/15172976/fileData.do" rel="noopener">Licensed radio stations for mobile networks by year</a>, 2026.<span class="st data">data</span></li>
<li id="r-ckth"><span class="k">[KTH]</span> KTH Royal Institute of Technology, <a href="https://kth.se/social/files/5490752ff276543a07ce550a/Exercise+on+voce+and+data+service+dimensioning.pdf" rel="noopener">Exercise: dimensioning of data and voice capacity</a>, 2014.<span class="st opened">opened</span></li>
<li id="r-chw"><span class="k">[Light Reading]</span> Light Reading, <a href="https://www.lightreading.com/5g/not-banning-huawei-just-got-hard-for-germany-to-explain" rel="noopener">Not banning Huawei just got hard for Germany to explain</a>, 2025.<span class="st opened">opened</span></li>
<li id="r-awifi"><span class="k">[Liu et al. 2023]</span> arXiv 2309.15951, <a href="https://arxiv.org/pdf/2309.15951" rel="noopener">IEEE 802.11be Wi-Fi 7: Feature Summary and Performance Evaluation</a>, 2023-09.<span class="st opened">opened</span></li>
<li id="r-Llnb"><span class="k">[LNB]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Low-noise_block_downconverter" rel="noopener">Low-noise block downconverter</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-bloc"><span class="k">[Local 5G networks]</span> Bundesnetzagentur, <a href="https://bundesnetzagentur.de/lokalesbreitband" rel="noopener">Regionale und lokale Netze, lists of holders at 3.7 and 26 GHz, November 2025</a>, 2025-11.<span class="st primary">primary</span></li>
<li id="r-Lamz"><span class="k">[MacRumors, April 2026]</span> MacRumors, <a href="https://www.macrumors.com/2026/04/14/apple-and-amazon-ink-satellite-deal-globalstar/" rel="noopener">Apple and Amazon ink satellite deal amid Globalstar takeover</a>, 2026-04-14.<span class="st opened">opened</span></li>
<li id="r-emast"><span class="k">[Mast tables, Wikipedia and OSM]</span> Wikipedia (German), CC BY-SA; OpenStreetMap, ODbL, <a href="https://de.wikipedia.org/wiki/Sender_Ochsenkopf" rel="noopener">Transmitter tables of 65 larger German sites, mast heights from OpenStreetMap</a>, 2026-12.<span class="st data">data</span></li>
<li id="r-ebtc"><span class="k">[MathWorks]</span> MathWorks, <a href="https://www.mathworks.com/help/bluetooth/gs/comparison-of-bluetooth-bredr-and-bluetooth-le.html" rel="noopener">Comparison of Bluetooth BR/EDR and Bluetooth LE specifications</a>, 2026.<span class="st snippet">snippet</span></li>
<li id="r-mjp"><span class="k">[MCA 2025]</span> Business Network, on a study by MCA, <a href="https://businessnetwork.jp/article/32446/" rel="noopener">Base stations of the four Japanese operators, March 2025</a>, 2025.<span class="st opened">opened</span></li>
<li id="r-Lmcd"><span class="k">[McDowell, 23 Dec 2026]</span> Jonathan&#x27;s Space Report, <a href="https://planet4589.org/space/stats/active.html" rel="noopener">Satellite and debris population</a>, 2026-12-23.<span class="st opened">opened</span></li>
<li id="r-Lcon"><span class="k">[McDowell, 28 Dec 2026]</span> Jonathan&#x27;s Space Report, <a href="https://planet4589.org/space/con/conlist.html" rel="noopener">Enormous (mega) satellite constellations</a>, 2026-12-28.<span class="st opened">opened</span></li>
<li id="r-mmess"><span class="k">[Measuring method 2025]</span> Bundesnetzagentur, <a href="https://data.bundesnetzagentur.de/Bundesnetzagentur/GIGA/DE/MobilfunkMonitoring/Messkonzept/20250702_Messverfahren-Mobilfunk-Monitoring.pdf" rel="noopener">Messverfahren Mobilfunk-Monitoring</a>, 2025-07-02.<span class="st primary">primary</span></li>
<li id="r-cweek"><span class="k">[Measuring week 2026]</span> Bundesnetzagentur, <a href="https://bundesnetzagentur.de/SharedDocs/Pressemitteilungen/DE/2026/20260709_Messwoche.html" rel="noopener">Erste Ergebnisse der zweiten bundesweiten Mobilfunkmesswoche</a>, 2026-07-09.<span class="st primary">primary</span></li>
<li id="r-nmlow"><span class="k">[Meta 2024]</span> Meta Engineering, <a href="https://engineering.fb.com/2024/06/13/web/mlow-metas-low-bitrate-audio-codec/" rel="noopener">MLow: Meta&#x27;s low bitrate audio codec</a>, 2024-06-13.<span class="st opened">opened</span></li>
<li id="r-Lmet"><span class="k">[Meteosat]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Meteosat" rel="noopener">Meteosat</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-emwn"><span class="k">[Microwave News 2024]</span> Microwave News, <a href="https://microwavenews.com/news-tags/iarc" rel="noopener">IARC again asked to review RF cancer risk, just not right away</a>, 2024-04.<span class="st opened">opened</span></li>
<li id="r-ccn"><span class="k">[MIIT via TelecomTV]</span> TelecomTV, <a href="https://www.telecomtv.com/content/5g/china-s-5g-scale-is-immense-54611/" rel="noopener">China&#x27;s 5G scale is immense</a>, 2026-01.<span class="st opened">opened</span></li>
<li id="r-emob"><span class="k">[mobiFlip 2026]</span> mobiFlip, <a href="https://www.mobiflip.de/daten/wlan-frequenzen/" rel="noopener">WLAN-Frequenzen in Deutschland: 2,4 GHz, 5 GHz und 6 GHz im Vergleich</a>, 2026-11.<span class="st opened">opened</span></li>
<li id="r-ebnm"><span class="k">[mobiFlip on BNetzA 2026]</span> mobiFlip, <a href="https://www.mobiflip.de/bundesnetzagentur-zeigt-so-stark-veraendert-sich-das-internet-in-deutschland/amp/" rel="noopener">So stark verändert sich das Internet in Deutschland (annual report 2025)</a>, 2026-06.<span class="st opened">opened</span></li>
<li id="r-Ldtc"><span class="k">[Mobile World Live, Oct 2026]</span> Mobile World Live, <a href="https://www.mobileworldlive.com/starlink/spacex-targets-early-2028-for-own-d2d-service-launch/" rel="noopener">SpaceX targets early 2028 for own D2D service launch</a>, 2026-10.<span class="st snippet">snippet</span></li>
<li id="r-cmon"><span class="k">[Mobilfunk-Monitoring 2026]</span> Bundesnetzagentur, Gigabit-Grundbuch, <a href="https://gigabitgrundbuch.bund.de/GIGA/DE/MobilfunkMonitoring/Downloads/start.html" rel="noopener">Auswertung Mobilfunk-Monitoring, table down to municipalities</a>, June 2026.<span class="st data">data</span></li>
<li id="r-canb"><span class="k">[Monitoring by operator 2026]</span> Bundesnetzagentur, Gigabit-Grundbuch, <a href="https://gigabitgrundbuch.bund.de/GIGA/DE/Downloads_Suche/aktuell/Auswertung_Bund_anbieterspezifisch.pdf?__blob=publicationFile&amp;v=11" rel="noopener">Flächenversorgung nach Mobilfunknetzbetreiber</a>, June 2026.<span class="st primary">primary</span></li>
<li id="r-mpar"><span class="k">[Monitoring parameters 2024]</span> Bundesnetzagentur, <a href="https://gigabitgrundbuch.bund.de/GIGA/DE/Downloads_Suche/archiv/2024/07/Parametervorgabe.pdf.pdf" rel="noopener">Parametervorgabe für das Mobilfunk-Monitoring</a>, 2024-07.<span class="st primary">primary</span></li>
<li id="r-nnp"><span class="k">[netzpolitik.org 2026]</span> netzpolitik.org, <a href="https://netzpolitik.org/2026/bestandsdatenauskunft-2025-behoerden-fragen-oefter-als-jede-sekunde-wem-eine-telefonnummer-gehoert/" rel="noopener">Bestandsdatenauskunft 2025: Behörden fragen öfter als jede Sekunde, wem eine Telefonnummer gehört</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-mngmn"><span class="k">[NGMN 2023]</span> NGMN Alliance, <a href="https://www.corrierecomunicazioni.it/wp-content/uploads/2023/10/NGMN_Network_Engergy_Efficiency_Phase2.pdf" rel="noopener">Network Energy Efficiency, phase 2</a>, 2023-10.<span class="st primary">primary</span></li>
<li id="r-ac"><span class="k">[NIST CODATA]</span> National Institute of Standards and Technology, <a href="https://physics.nist.gov/cgi-bin/cuu/Value?c" rel="noopener">Speed of light in vacuum (exact)</a>, 2022 adjustment.<span class="st opened">opened</span></li>
<li id="r-aaes"><span class="k">[NIST FIPS 197]</span> National Institute of Standards and Technology, <a href="https://www.nist.gov/publications/advanced-encryption-standard-aes-0" rel="noopener">Advanced Encryption Standard (AES)</a>, updated 2023-05.<span class="st opened">opened</span></li>
<li id="r-aiono"><span class="k">[NOAA SWPC]</span> NOAA Space Weather Prediction Center, <a href="https://www.spaceweather.gov/phenomena/ionosphere" rel="noopener">Ionosphere</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-megg"><span class="k">[Nordkurier 2019]</span> Nordkurier, <a href="https://www.nordkurier.de/regional/ueckermuende/funksignale-aus-dem-eggesiner-gotteshaus-1185695" rel="noopener">Funksignale aus dem Eggesiner Gotteshaus</a>, 2019-10-13.<span class="st opened">opened</span></li>
<li id="r-Ldopp"><span class="k">[Notre Dame study, Nov 2026]</span> University of Notre Dame, arXiv, <a href="https://arxiv.org/abs/2611.11065" rel="noopener">Analysis of the effect of Doppler on direct-to-cell</a>, 2026-11.<span class="st opened">opened</span></li>
<li id="r-mokt3"><span class="k">[O2, Oktoberfest 2026]</span> O2 Telefónica, <a href="https://hilfe.o2online.de/o2-news-3/oktoberfest-2026-wir-bauen-ein-eigenes-mobilfunknetz-fuer-die-wiesn-673827" rel="noopener">Oktoberfest 2026: Wir bauen ein eigenes Mobilfunknetz für die Wiesn</a>, 2026-09.<span class="st opened">opened</span></li>
<li id="r-mobl21"><span class="k">[Obligations of 2015]</span> Bundesnetzagentur, <a href="https://www.bundesnetzagentur.de/SharedDocs/Pressemitteilungen/DE/2021/20211129_Versorgungsauflage.html" rel="noopener">Operators meet the coverage obligation of 2015</a>, 2021-11-29.<span class="st opened">opened</span></li>
<li id="r-mobl23"><span class="k">[Obligations of 2019]</span> Bundesnetzagentur, <a href="https://www.bundesnetzagentur.de/SharedDocs/Pressemitteilungen/DE/2023/20230113_Versorgungsauflage.html" rel="noopener">Reports of the operators on the obligations due at the end of 2022</a>, 2023-01-13.<span class="st opened">opened</span></li>
<li id="r-muk"><span class="k">[Ofcom 2026]</span> Ofcom, <a href="https://www.ofcom.org.uk/siteassets/resources/documents/about-ofcom/foi/2026/march/numbers-of-4g-and-5g-masts-in-the-united-kingdom.pdf" rel="noopener">Numbers of 4G and 5G masts in the United Kingdom, July 2025</a>, 2026-03.<span class="st snippet">snippet</span></li>
<li id="r-comd"><span class="k">[Omdia via TelecomTV 2026]</span> TelecomTV, <a href="https://www.telecomtv.com/content/the-future-of-ran/ran-market-stabilises-at-35bn-omdia-54878/" rel="noopener">RAN market stabilises at $35bn</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-cook"><span class="k">[Ookla 2026 via ISPreview]</span> ISPreview UK, <a href="https://www.ispreview.co.uk/index.php/2026/10/ookla-examine-performance-of-4g-calling-volte-and-5g-voice-vonr-mobile-tech.html" rel="noopener">Ookla examine performance of 4G calling (VoLTE) and 5G voice (VoNR)</a>, 2026-10.<span class="st opened">opened</span></li>
<li id="r-nsa"><span class="k">[Ookla and Omdia 2026]</span> Ookla and Omdia, <a href="https://dplnews.com/wp-content/uploads/2026/02/ookla_omdia-5GSA_2026_a.pdf" rel="noopener">5G SA and 5G Advanced, 2026 report</a>, 2026-02.<span class="st opened">opened</span></li>
<li id="r-nookla"><span class="k">[Ookla, first half of 2026]</span> Ookla, published by Deutsche Telekom, <a href="https://www.telekom.de/ueber-das-unternehmen/auszeichnungen/ookla-speedtest-awards-schnellstes-mobilfunknetz-2026" rel="noopener">Speedtest Awards Germany, Q1 and Q2 2026</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-Look"><span class="k">[Ookla, Q1 2026]</span> Broadband Breakfast on Ookla data, <a href="https://broadbandbreakfast.com/ookla-starlink-now-faster-than-wireline-in-one-third-of-european-markets/" rel="noopener">Starlink now faster than wireline in one third of European markets</a>, 2026-05.<span class="st opened">opened</span></li>
<li id="r-mosm"><span class="k">[OpenStreetMap, own count]</span> OpenStreetMap contributors, ODbL, <a href="https://www.openstreetmap.org/copyright" rel="noopener">Masts, towers and antennas in Germany, read through the Overpass API and counted with 35_osm.py</a>, 2027-01-01.<span class="st own">own</span></li>
<li id="r-aown"><span class="k">[own calculation]</span> Own calculation, <a href="" rel="noopener">Simple formulas named in the text, with the inputs given there</a>, 2026-12.<span class="st own">own</span></li>
<li id="r-Lcalc"><span class="k">[own calculation]</span> This post, <a href="https://celestrak.org/NORAD/elements/" rel="noopener">Speeds, periods, delays, footprints, signal strengths and heights computed from textbook formulas and the CelesTrak elements (bin/radio_article/40_orbits.py)</a>, 2026-12-31.<span class="st own">own</span></li>
<li id="r-mcn"><span class="k">[People&#x27;s Daily 2026]</span> People&#x27;s Daily Online, on the Ministry of Industry, <a href="https://en.people.cn/n3/2026/0128/c90000-20420169.html" rel="noopener">China&#x27;s 5G base stations at the end of 2025</a>, 2026-01-28.<span class="st opened">opened</span></li>
<li id="r-bdca"><span class="k">[PTB, amplitude]</span> Physikalisch-Technische Bundesanstalt, <a href="https://www.ptb.de/cms/en/ptb/fachabteilungen/abt4/fb-44/ag-442/dissemination-of-legal-time/dcf77/dcf77-amplitude-modulation.html" rel="noopener">DCF77 amplitude modulation</a>, read 2026-12.<span class="st primary">primary</span></li>
<li id="r-bdcf"><span class="k">[PTB, transmitter]</span> Physikalisch-Technische Bundesanstalt, <a href="https://www.ptb.de/cms/en/ptb/fachabteilungen/abt4/fb-44/ag-442/dissemination-of-legal-time/dcf77/dcf77-transmitting-facilities.html" rel="noopener">DCF77 transmitting facilities</a>, read 2026-12.<span class="st primary">primary</span></li>
<li id="r-Lquil"><span class="k">[Quilty, April 2026]</span> Advanced Television, <a href="https://www.advanced-television.com/2026/04/13/analyst-spacex-making-340-satellites-per-month/" rel="noopener">Analyst: SpaceX making 340 satellites per month</a>, 2026-04-13.<span class="st snippet">snippet</span></li>
<li id="r-albbc"><span class="k">[RadioToday 2026]</span> RadioToday, <a href="https://radiotoday.co.uk/2026/05/bbc-sets-june-date-for-radio-4-long-wave-closedown/" rel="noopener">BBC sets June date for Radio 4 Long Wave closedown</a>, 2026-05.<span class="st opened">opened</span></li>
<li id="r-Lrtk"><span class="k">[Real-time kinematic]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Real-time_kinematic_positioning" rel="noopener">Real-time kinematic positioning</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-mres22"><span class="k">[Resilience paper 2022]</span> Bundesnetzagentur, <a href="https://www.bundestag.de/resource/blob/931104/7090e8f92cabac703f0ea9d53ea2b145/Strategiepapier-BNetzA.pdf" rel="noopener">Strategiepapier Resilienz der Telekommunikationsnetze</a>, 2022.<span class="st primary">primary</span></li>
<li id="r-mres26"><span class="k">[Resilience paper 2026]</span> Bundesnetzagentur, <a href="https://www.bundesnetzagentur.de/DE/Fachthemen/Telekommunikation/Resilienz/Strategiepapier_Resilienz26.pdf" rel="noopener">Strategiepapier Resilienz, version 1.9</a>, 2026-11.<span class="st primary">primary</span></li>
<li id="r-nrfc"><span class="k">[RFC 6928]</span> IETF, <a href="https://www.rfc-editor.org/rfc/rfc6928" rel="noopener">Increasing TCP&#x27;s initial window</a>, 2013-04.<span class="st primary">primary</span></li>
<li id="r-ncgn"><span class="k">[Richter et al. 2016]</span> arXiv 1605.05606, ACM IMC, <a href="https://arxiv.org/abs/1605.05606" rel="noopener">A multi-perspective analysis of carrier-grade NAT deployment</a>, 2016.<span class="st snippet">snippet</span></li>
<li id="r-bqps"><span class="k">[Rohde &amp; Schwarz]</span> Rohde &amp; Schwarz, <a href="https://www.rohde-schwarz.com/uk/_56279-609411.html" rel="noopener">Safe, high resolution radio frequency security screening</a>, read 2026-12.<span class="st snippet">snippet</span></li>
<li id="r-crwth"><span class="k">[RWTH Aachen 2015]</span> RWTH Aachen, ComNets, <a href="https://www.comnets.rwth-aachen.de/publications/abstracts/1335.html" rel="noopener">VoIP performance of LTE networks: VoLTE versus OTT (PhD thesis, abstract)</a>, 2015.<span class="st opened">opened</span></li>
<li id="r-Lv3"><span class="k">[SatNews, Dec 2026]</span> SatNews, <a href="https://satnews.com/2026/12/22/spacex-targets-near-gigabit-starlink-speeds-in-2027-following-starship-v3-deployments/" rel="noopener">SpaceX targets near-gigabit Starlink speeds in 2027 following Starship V3 deployments</a>, 2026-12-22.<span class="st opened">opened</span></li>
<li id="r-ashan"><span class="k">[Shannon 1948]</span> Bell System Technical Journal 27, <a href="https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf" rel="noopener">A Mathematical Theory of Communication</a>, 1948.<span class="st primary">primary</span></li>
<li id="r-csrg"><span class="k">[Signals Research via RCR 2025]</span> RCR Wireless, <a href="https://rcrwireless.com/20250421/test-and-measurement/massive-mimo-radios-srg" rel="noopener">Massive MIMO radios benchmark in Seoul</a>, 2025-04.<span class="st snippet">snippet</span></li>
<li id="r-csim"><span class="k">[SIM profiles Q3 2026]</span> Bundesnetzagentur, <a href="https://www.bundesnetzagentur.de/DE/Fachthemen/Telekommunikation/Marktdaten/Mobilfunkteilnehmer/artikel.html" rel="noopener">Teilnehmerentwicklung im Mobilfunk</a>, 2026-Q3.<span class="st primary">primary</span></li>
<li id="r-mcert"><span class="k">[Site certificate 018208]</span> Bundesnetzagentur, <a href="https://www.bundesnetzagentur.de/bnetzachart/Standort.vtl.aspx?fid=539407" rel="noopener">Standortbescheinigung, public data sheet of one site</a>, 2025-10-02.<span class="st primary">primary</span></li>
<li id="r-cemf"><span class="k">[Site certificates 2025]</span> Bundesnetzagentur, <a href="https://www.bundesnetzagentur.de/DE/Fachthemen/Telekommunikation/Technik/EMF/Standortbescheinigung/_functions/statistiken_table.html" rel="noopener">Statistik zu standortbescheinigungspflichtigen Funkanlagenstandorten</a>, 2025-01-01.<span class="st primary">primary</span></li>
<li id="r-Lsps"><span class="k">[SPS standard 2020]</span> US Department of Defense, <a href="https://www.gps.gov/sites/default/files/2025-07/2020-SPS-performance-standard.pdf" rel="noopener">GPS Standard Positioning Service performance standard, 5th edition</a>, 2020-04.<span class="st primary">primary</span></li>
<li id="r-essk"><span class="k">[SSK 2008]</span> Strahlenschutzkommission, <a href="https://www.bundesumweltministerium.de/fileadmin/Daten_BMU/Download_PDF/Strahlenschutz/dmf_abschluss_ssk.pdf" rel="noopener">Deutsches Mobilfunk-Forschungsprogramm, final statement</a>, 2008.<span class="st snippet">snippet</span></li>
<li id="r-Lprog"><span class="k">[Starlink report 2025]</span> SpaceX, <a href="https://starlink.com/public-files/starlinkProgressReport_2025.pdf" rel="noopener">Starlink progress report 2025</a>, 2025-12.<span class="st primary">primary</span></li>
<li id="r-c112"><span class="k">[Stiftung Warentest 2009]</span> Stiftung Warentest, <a href="https://www.test.de/Handy-Notruf-112-kuenftig-nur-noch-mit-Sim-Karte-1762892-0/" rel="noopener">Notruf 112 künftig nur noch mit Sim-Karte</a>, 2009-03-17.<span class="st opened">opened</span></li>
<li id="r-crb"><span class="k">[Tabany and Guy 2017]</span> EURASIP Journal on Wireless Communications and Networking, <a href="https://centaur.reading.ac.uk/69531/8/art%253A10.1186%252Fs13638-017-0846-y.pdf" rel="noopener">Scheduling of voice in LTE, with the table of resource blocks per bandwidth</a>, 2017.<span class="st opened">opened</span></li>
<li id="r-ewmod"><span class="k">[Teigen et al. 2021]</span> arXiv 2101.12512, <a href="https://arxiv.org/pdf/2101.12512" rel="noopener">A model of WiFi performance with bounded latency</a>, 2021-01.<span class="st opened">opened</span></li>
<li id="r-etg"><span class="k">[TeleGeography FAQ 2026]</span> TeleGeography, <a href="https://www2.telegeography.com/submarine-cable-faqs-frequently-asked-questions" rel="noopener">Submarine cable frequently asked questions</a>, 2026.<span class="st primary">primary</span></li>
<li id="r-etgc"><span class="k">[TeleGeography, Sept 2026]</span> TeleGeography, <a href="https://resources.telegeography.com/how-many-submarine-cables-are-there-anyway" rel="noopener">How many submarine cables are there, anyway?</a>, 2026-09.<span class="st primary">primary</span></li>
<li id="r-etgs"><span class="k">[TeleGeography, testimony]</span> TeleGeography, written testimony to the US Congress, <a href="https://resources.telegeography.com/hubfs/Tim%20Stronge%20Written%20Congressional%20Testimony%20%7C%20TeleGeography.pdf" rel="noopener">Submarine cables: share of data, faults, repair</a>, 2025.<span class="st primary">primary</span></li>
<li id="r-btel"><span class="k">[Telekom 2025]</span> Deutsche Telekom, <a href="https://report.telekom.com/annual-report-2025/management-report/the-economic-environment/major-regulatory-decisions.html" rel="noopener">Annual Report 2025: major regulatory decisions</a>, 2026.<span class="st primary">primary</span></li>
<li id="r-nslice"><span class="k">[Telekom 2025]</span> Deutsche Telekom, <a href="https://www.telekom.com/en/newsroom/latest-updates/news/2025/9/dt-as-an-innovation-leader-from-5g-standalone-to-5g-advanced" rel="noopener">From 5G standalone to 5G Advanced</a>, 2025-09.<span class="st snippet">snippet</span></li>
<li id="r-ntk"><span class="k">[Telekom product sheet 2026]</span> Deutsche Telekom, <a href="https://www.telekom.de/produktinformationsblatt/magentamobil-data-m-flex" rel="noopener">Produktinformationsblatt MagentaMobil Data M Flex</a>, 2026-05-12.<span class="st primary">primary</span></li>
<li id="r-nfew"><span class="k">[Telekom to the Bundestag]</span> Deutsche Telekom, statement for a hearing, <a href="https://www.bundestag.de/resource/blob/908164/8124058f9c68d93c9e7292baf133537b/Stellungnahme-Thomas-Tschersich-Deutsche-Telekom-data.pdf" rel="noopener">Stellungnahme on the security of the networks</a>, 2022.<span class="st primary">primary</span></li>
<li id="r-cbay"><span class="k">[Telekom, BayArena 2026]</span> Deutsche Telekom, <a href="https://www.telekom.com/de/newsroom/aktuelles/medieninformationen/2026/08/41-neue-antennen-fuer-die-bayarena" rel="noopener">41 neue Antennen für die BayArena</a>, 2026-08.<span class="st opened">opened</span></li>
<li id="r-mflood"><span class="k">[Telekom, July 2021]</span> Deutsche Telekom, <a href="https://www.telekom.com/de/newsroom/aktuelles/medieninformationen/2021/07/hochwassergebiete-im-einsatz-fuer-menschen-und-netze" rel="noopener">Hochwassergebiete: Im Einsatz für Menschen und Netze</a>, 2021-07.<span class="st opened">opened</span></li>
<li id="r-mtkmast"><span class="k">[Telekom, kinds of mast]</span> Deutsche Telekom, <a href="https://www.telekom.com/de/newsroom/aktuelles/news/2019/11/eine-reise-zu-den-unterschiedlichen-mobilfunk-masten" rel="noopener">Eine Reise zu den unterschiedlichen Mobilfunk-Masten</a>, 2019-11-12.<span class="st opened">opened</span></li>
<li id="r-csil"><span class="k">[Telekom, New Year 2026]</span> Deutsche Telekom, <a href="https://www.telekom.com/de/newsroom/aktuelles/medieninformationen/2026/01/silvesterbilanz" rel="noopener">Silvesterbilanz: Mehr Daten und viele Telefonate</a>, 2026-01.<span class="st opened">opened</span></li>
<li id="r-mokt2"><span class="k">[Telekom, Oct 2026]</span> Deutsche Telekom, <a href="https://www.telekom.com/de/newsroom/aktuelles/medieninformationen/2026/10/oktoberfest-daten-boom-im-telekomnetz" rel="noopener">Oktoberfest: Daten-Boom im Telekom-Netz</a>, 2026-10.<span class="st opened">opened</span></li>
<li id="r-mokt"><span class="k">[Telekom, Oktoberfest 2026]</span> Deutsche Telekom, <a href="https://www.telekom.com/de/newsroom/aktuelles/medieninformationen/2026/09/oktoberfest-telekom-macht-festgelaende-fit-fuer-rekord-wiesn" rel="noopener">Telekom macht Festgelände fit für Rekord-Wiesn</a>, 2026-09.<span class="st opened">opened</span></li>
<li id="r-nstore"><span class="k">[Telekom, traffic data]</span> Deutsche Telekom, <a href="https://www.telekom.com/de/ueber-uns/datenschutz-und-sicherheit/datenschutz/ihre-daten-bei-der-telekom/verkehrsdaten-telefon" rel="noopener">Verkehrsdaten: what is stored and for how long</a>, read 2027-01.<span class="st opened">opened</span></li>
<li id="r-bmux"><span class="k">[teltarif 2026]</span> teltarif.de, <a href="https://www.teltarif.de/arch/2026/kw52/s108893.html" rel="noopener">DAB+: 25 Millionen Hörer und 192 Standorte im Bundesmux</a>, 2026-12-25.<span class="st opened">opened</span></li>
<li id="r-etv"><span class="k">[teltarif 2026, DVB-T2]</span> teltarif.de, study by Kantar, <a href="https://www.teltarif.de/arch/2026/kw52/s108880.html" rel="noopener">DVB-T2: Antennen-TV erreicht nur noch 6,5 Millionen Haushalte</a>, 2026-12.<span class="st opened">opened</span></li>
<li id="r-eukw"><span class="k">[teltarif, FM]</span> teltarif.de, <a href="https://www.teltarif.de/radio/ukw/" rel="noopener">UKW-Radio: 100 Jahre alt und langsam etwas leiser</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-bti"><span class="k">[Texas Instruments]</span> Texas Instruments, <a href="https://www.ti.com/lit/wp/spyy003a/spyy003a.pdf" rel="noopener">Automotive radar at 76 to 81 GHz (white paper SPYY003)</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-eti"><span class="k">[Texas Instruments 2022]</span> Texas Instruments, <a href="https://www.ti.com/document-viewer/lit/html/SPRY346/GUID-67638DB4-7B6E-4DE0-B4D0-6FD48A1A1911" rel="noopener">Moving from 24 GHz to 77 GHz radar</a>, 2022-03.<span class="st opened">opened</span></li>
<li id="r-Lreg"><span class="k">[The Register, July 2025]</span> The Register, <a href="https://www.theregister.com/2025/07/16/starlink_network_update/" rel="noopener">Starlink network update: median latency, capacity, third-generation satellites</a>, 2025-07-16.<span class="st opened">opened</span></li>
<li id="r-bttn"><span class="k">[The Things Network]</span> The Things Network, <a href="https://www.thethingsnetwork.org/docs/lorawan/regional-limitations-of-rf-use/" rel="noopener">Regional limitations of RF use in LoRaWAN</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-Lthu"><span class="k">[Thuraya]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Thuraya" rel="noopener">Thuraya</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-mrent"><span class="k">[topagrar]</span> topagrar, <a href="https://www.topagrar.com/management-und-politik/news/leserfrage-welche-verguetung-fuer-mobilfunkstandort-9581753.html" rel="noopener">Welche Vergütung für Mobilfunkstandort?</a>, read 2027-01.<span class="st opened">opened</span></li>
<li id="r-Ltraf"><span class="k">[Traficom 2026]</span> Finnish Transport and Communications Agency, <a href="https://traficom.fi/en/news/interference-affecting-mobile-communications-and-satellite-navigation-services-continues-finland" rel="noopener">Interference affecting mobile communications and satellite navigation services continues in Finland</a>, 2026.<span class="st primary">primary</span></li>
<li id="r-bdwd"><span class="k">[Transport ministry]</span> Bundesministerium für Verkehr, <a href="https://www.bmv.de/SharedDocs/DE/Artikel/LF/wetterradar_und_windenergieanlagen_in_deutschland.html" rel="noopener">Wetterradar und Windenergieanlagen in Deutschland</a>, read 2026-12.<span class="st snippet">snippet</span></li>
<li id="r-tvch"><span class="k">[TV channel table]</span> stjarnhimlen.se, <a href="https://www.stjarnhimlen.se/tv/tv.html" rel="noopener">International Television Frequencies/Channels (MHz)</a>, read 2027-01.<span class="st opened">opened</span></li>
<li id="r-cuitm"><span class="k">[UiTM field trial]</span> Universiti Teknologi MARA, <a href="https://ir.uitm.edu.my/82397/1/82397.pdf" rel="noopener">VoLTE call setup time in connected and idle state</a>, n.d..<span class="st snippet">snippet</span></li>
<li id="r-Lflights"><span class="k">[Ukrainska Pravda, Sept 2025]</span> Ukrainska Pravda, <a href="https://www.pravda.com.ua/eng/news/2025/09/7/7529725/" rel="noopener">Thousands of flights in Europe affected by Russian GPS jamming</a>, 2025-09-07.<span class="st opened">opened</span></li>
<li id="r-cvt"><span class="k">[Vantage Towers 2026]</span> Vantage Towers AG, <a href="https://www.lobbyregister.bundestag.de/media/77/af/852880/VTAG-Gechaeftsbericht-31-Maerz-2026-final.pdf" rel="noopener">Geschäftsbericht to 31 March 2026</a>, 2026.<span class="st primary">primary</span></li>
<li id="r-mvatm"><span class="k">[VATM 2023]</span> VATM, association of telecoms companies, <a href="https://www.vatm.de/wp-content/uploads/2023/02/2023-02-17_VATM-Position_Beschleunigung_Mobilfunkausbau.pdf" rel="noopener">Position on faster building of mobile networks</a>, 2023-02-17.<span class="st opened">opened</span></li>
<li id="r-nvde"><span class="k">[VDE 2026]</span> VDE, <a href="https://www.vde.com/de/presse/pressemitteilungen/modernisierung-des-bahnfunks" rel="noopener">Modernisierung des Bahnfunks</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-Lthu4"><span class="k">[Via Satellite, Nov 2025]</span> Via Satellite, <a href="https://www.satellitetoday.com/connectivity/2025/11/05/space42s-thuraya-4-satellite-enters-service-now-available-to-global-customers" rel="noopener">Space42&#x27;s Thuraya-4 satellite enters service</a>, 2025-11-05.<span class="st opened">opened</span></li>
<li id="r-nvf"><span class="k">[Vodafone product sheet 2026]</span> Vodafone, <a href="https://www.vodafone.de/media/downloads/pdf/VF-Mobil-XL-Juli-2026.pdf" rel="noopener">Produktinformationsblatt Vodafone Mobil XL</a>, 2026-07-16.<span class="st primary">primary</span></li>
<li id="r-mflood2"><span class="k">[Vodafone, July 2021]</span> Vodafone, <a href="https://www.vodafone.de/featured/digital-life/fluthilfe-updates-alles-wichtige-im-newsticker/" rel="noopener">Fluthilfe: alles Wichtige im Newsticker</a>, 2021-07.<span class="st opened">opened</span></li>
<li id="r-ewfa"><span class="k">[Wi-Fi Alliance]</span> Wi-Fi Alliance, <a href="https://www.wi-fi.org/discover-wi-fi/wi-fi-certified-7" rel="noopener">Discover Wi-Fi: Wi-Fi 6, Wi-Fi 7</a>, 2026.<span class="st primary">primary</span></li>
<li id="r-mus"><span class="k">[WIA 2026]</span> Wireless Infrastructure Association, <a href="https://wia.org/?p=24099" rel="noopener">Wireless infrastructure by the numbers, end of 2025</a>, 2026.<span class="st opened">opened</span></li>
<li id="r-cwik"><span class="k">[WIK 2025]</span> WIK, Diskussionsbeitrag 545, <a href="https://www.wik.org/fileadmin/user_upload/Unternehmen/Veroeffentlichungen/Diskus/2025/WIK_Diskussionsbeitrag_Nr_545.pdf" rel="noopener">Energy use of mobile networks in Germany</a>, 2025.<span class="st opened">opened</span></li>
<li id="r-nanet"><span class="k">[Wikipedia, A-Netz]</span> Wikipedia (de), <a href="https://de.wikipedia.org/wiki/A-Netz" rel="noopener">A-Netz</a>, read 2027-01.<span class="st opened">opened</span></li>
<li id="r-na51"><span class="k">[Wikipedia, A5/1]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/A5/1" rel="noopener">A5/1, the cipher of GSM, and how it was broken</a>, read 2027-01.<span class="st opened">opened</span></li>
<li id="r-eads"><span class="k">[Wikipedia, ADS-B]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Automatic_Dependent_Surveillance%E2%80%93Broadcast" rel="noopener">Automatic Dependent Surveillance-Broadcast</a>, 2026-12.<span class="st opened">opened</span></li>
<li id="r-eair"><span class="k">[Wikipedia, airband]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Airband" rel="noopener">Airband</a>, 2026-12.<span class="st opened">opened</span></li>
<li id="r-etag"><span class="k">[Wikipedia, AirTag]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/AirTag" rel="noopener">AirTag</a>, 2026-12.<span class="st opened">opened</span></li>
<li id="r-caml"><span class="k">[Wikipedia, AML]</span> Wikipedia (de), <a href="https://de.wikipedia.org/wiki/Advanced_Mobile_Location" rel="noopener">Advanced Mobile Location</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-namr"><span class="k">[Wikipedia, AMR-WB]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Adaptive_Multi-Rate_Wideband" rel="noopener">Adaptive Multi-Rate Wideband</a>, read 2027-01.<span class="st opened">opened</span></li>
<li id="r-ard2"><span class="k">[Wikipedia, ARD 2]</span> Wikipedia (de), <a href="https://de.wikipedia.org/wiki/ARD_2" rel="noopener">ARD 2</a>, read 2027-01.<span class="st opened">opened</span></li>
<li id="r-ccnet"><span class="k">[Wikipedia, C-Netz]</span> Wikipedia (de), <a href="https://de.wikipedia.org/wiki/C-Netz" rel="noopener">C-Netz</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-erke"><span class="k">[Wikipedia, car keys]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Remote_keyless_system" rel="noopener">Remote keyless system</a>, 2026-12.<span class="st opened">opened</span></li>
<li id="r-ccell"><span class="k">[Wikipedia, cellular network]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Cellular_network" rel="noopener">Cellular network</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-ecsma"><span class="k">[Wikipedia, CSMA/CA]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Carrier-sense_multiple_access_with_collision_avoidance" rel="noopener">Carrier-sense multiple access with collision avoidance</a>, 2026-12.<span class="st opened">opened</span></li>
<li id="r-edect"><span class="k">[Wikipedia, DECT]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/DECT" rel="noopener">DECT: frequencies and time slots</a>, 2026-12.<span class="st opened">opened</span></li>
<li id="r-edon"><span class="k">[Wikipedia, Donebach]</span> Wikipedia (German), <a href="https://de.wikipedia.org/wiki/Sendemasten_Donebach" rel="noopener">Sendemasten Donebach</a>, 2026-12.<span class="st opened">opened</span></li>
<li id="r-etvw"><span class="k">[Wikipedia, DVB-T2]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/DVB-T2" rel="noopener">DVB-T2, use by country</a>, 2026-12.<span class="st opened">opened</span></li>
<li id="r-nevs"><span class="k">[Wikipedia, EVS]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Enhanced_Voice_Services" rel="noopener">Enhanced Voice Services</a>, read 2027-01.<span class="st opened">opened</span></li>
<li id="r-nimsiw"><span class="k">[Wikipedia, IMSI catcher]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/IMSI-catcher" rel="noopener">IMSI-catcher</a>, read 2027-01.<span class="st opened">opened</span></li>
<li id="r-eiso"><span class="k">[Wikipedia, ISO 14443]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/ISO/IEC_14443" rel="noopener">ISO/IEC 14443, contactless cards</a>, 2026-12.<span class="st opened">opened</span></li>
<li id="r-elang"><span class="k">[Wikipedia, Langenberg]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Langenberg_transmission_tower" rel="noopener">Langenberg transmission tower</a>, 2026-12.<span class="st opened">opened</span></li>
<li id="r-mleaky"><span class="k">[Wikipedia, leaky feeder]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Leaky_feeder" rel="noopener">Leaky feeder</a>, read 2027-01.<span class="st opened">opened</span></li>
<li id="r-emar"><span class="k">[Wikipedia, MAREA]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/MAREA" rel="noopener">MAREA cable</a>, 2026-12.<span class="st opened">opened</span></li>
<li id="r-esea"><span class="k">[Wikipedia, marine radio]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Marine_VHF_radio" rel="noopener">Marine VHF radio</a>, 2026-12.<span class="st opened">opened</span></li>
<li id="r-emw"><span class="k">[Wikipedia, medium wave]</span> Wikipedia (German), <a href="https://de.wikipedia.org/wiki/Mittelwellenrundfunk" rel="noopener">Mittelwellenrundfunk</a>, 2026-12.<span class="st opened">opened</span></li>
<li id="r-nmnp"><span class="k">[Wikipedia, number porting]</span> Wikipedia (de), <a href="https://de.wikipedia.org/wiki/Rufnummernmitnahme" rel="noopener">Rufnummernmitnahme</a>, read 2027-01.<span class="st opened">opened</span></li>
<li id="r-eopt"><span class="k">[Wikipedia, optical fibre]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Optical_fiber" rel="noopener">Optical fiber: refractive index, speed</a>, 2026-12.<span class="st opened">opened</span></li>
<li id="r-nopt"><span class="k">[Wikipedia, Optus outage]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/2023_Optus_outage" rel="noopener">2023 Optus outage</a>, read 2027-01.<span class="st opened">opened</span></li>
<li id="r-erds"><span class="k">[Wikipedia, RDS]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Radio_Data_System" rel="noopener">Radio Data System</a>, 2026-12.<span class="st opened">opened</span></li>
<li id="r-erfid"><span class="k">[Wikipedia, RFID]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Radio-frequency_identification" rel="noopener">Radio-frequency identification</a>, 2026-12.<span class="st opened">opened</span></li>
<li id="r-evlf"><span class="k">[Wikipedia, Rhauderfehn]</span> Wikipedia (German), <a href="https://de.wikipedia.org/wiki/DHO38" rel="noopener">Marinefunksendestelle Rhauderfehn (DHO38)</a>, 2026-12.<span class="st opened">opened</span></li>
<li id="r-nsmsw"><span class="k">[Wikipedia, SMS]</span> Wikipedia (de), <a href="https://de.wikipedia.org/wiki/Short_Message_Service" rel="noopener">Short Message Service</a>, read 2027-01.<span class="st opened">opened</span></li>
<li id="r-euwb"><span class="k">[Wikipedia, UWB]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Ultra-wideband" rel="noopener">Ultra-wideband</a>, 2026-12.<span class="st opened">opened</span></li>
<li id="r-evds"><span class="k">[Wikipedia, VDSL]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/VDSL" rel="noopener">VDSL: frequencies, rate and distance</a>, 2026-12.<span class="st opened">opened</span></li>
<li id="r-ewf6"><span class="k">[Wikipedia, Wi-Fi 6]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Wi-Fi_6" rel="noopener">Wi-Fi 6: rates and OFDMA</a>, 2026-12.<span class="st opened">opened</span></li>
<li id="r-ascs"><span class="k">[Wikipedia: 5G NR]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/5G_NR" rel="noopener">5G NR</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-bay"><span class="k">[Wikipedia: 802.11ay]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/IEEE_802.11ay" rel="noopener">IEEE 802.11ay</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-bais"><span class="k">[Wikipedia: AIS]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Automatic_identification_system" rel="noopener">Automatic identification system</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-bra"><span class="k">[Wikipedia: altimeter]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Radar_altimeter" rel="noopener">Radar altimeter</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-bbt"><span class="k">[Wikipedia: Bluetooth]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Bluetooth" rel="noopener">Bluetooth</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-acdma"><span class="k">[Wikipedia: CDMA]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Code-division_multiple_access" rel="noopener">Code-division multiple access</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-bdab"><span class="k">[Wikipedia: DAB]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Digital_Audio_Broadcasting" rel="noopener">Digital Audio Broadcasting</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-adbm"><span class="k">[Wikipedia: dBm]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/DBm" rel="noopener">dBm, table of typical powers</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-adcf"><span class="k">[Wikipedia: DCF77]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/DCF77" rel="noopener">DCF77</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-bdho"><span class="k">[Wikipedia: DHO38]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/VLF_transmitter_DHO38" rel="noopener">VLF transmitter DHO38</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-adip"><span class="k">[Wikipedia: dipole]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Dipole_antenna" rel="noopener">Dipole antenna</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-adroit"><span class="k">[Wikipedia: Droitwich]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Droitwich_Transmitting_Station" rel="noopener">Droitwich Transmitting Station</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-b60"><span class="k">[Wikipedia: EHF]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Extremely_high_frequency" rel="noopener">Extremely high frequency</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-afm"><span class="k">[Wikipedia: FM broadcasting]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/FM_broadcasting" rel="noopener">FM broadcasting</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-bft8"><span class="k">[Wikipedia: FT8]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/FT8" rel="noopener">FT8</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-bgal"><span class="k">[Wikipedia: Galileo]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Galileo_(satellite_navigation)" rel="noopener">Galileo (satellite navigation)</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-aground"><span class="k">[Wikipedia: ground wave]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Ground_wave" rel="noopener">Ground wave</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-bhl"><span class="k">[Wikipedia: hydrogen line]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Hydrogen_line" rel="noopener">Hydrogen line</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-biri"><span class="k">[Wikipedia: Iridium]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Iridium_satellite_constellation" rel="noopener">Iridium satellite constellation</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-bku"><span class="k">[Wikipedia: Ku band]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Ku_band" rel="noopener">Ku band</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-blw"><span class="k">[Wikipedia: long wave]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Longwave" rel="noopener">Longwave</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-blora"><span class="k">[Wikipedia: LoRa]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/LoRa" rel="noopener">LoRa</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-bmw"><span class="k">[Wikipedia: medium wave]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Medium_wave" rel="noopener">Medium wave</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-amimo"><span class="k">[Wikipedia: MIMO]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/MIMO" rel="noopener">MIMO</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-amorse"><span class="k">[Wikipedia: Morse]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Morse_code" rel="noopener">Morse code</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-bnfc"><span class="k">[Wikipedia: NFC]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Near-field_communication" rel="noopener">Near-field communication</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-apolar"><span class="k">[Wikipedia: polar code]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Polar_code_(coding_theory)" rel="noopener">Polar code (coding theory)</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-afade"><span class="k">[Wikipedia: Rayleigh fading]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Rayleigh_fading" rel="noopener">Rayleigh fading</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-anyq"><span class="k">[Wikipedia: sampling theorem]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Nyquist%E2%80%93Shannon_sampling_theorem" rel="noopener">Nyquist-Shannon sampling theorem</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-bsch"><span class="k">[Wikipedia: Schumann]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Schumann_resonances" rel="noopener">Schumann resonances</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-bssr"><span class="k">[Wikipedia: secondary radar]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Secondary_surveillance_radar" rel="noopener">Secondary surveillance radar</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-asky"><span class="k">[Wikipedia: skywave]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Skywave" rel="noopener">Skywave</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-asos"><span class="k">[Wikipedia: SOS]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/SOS" rel="noopener">SOS</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-bsub"><span class="k">[Wikipedia: submarines]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Communication_with_submarines" rel="noopener">Communication with submarines</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-btet"><span class="k">[Wikipedia: TETRA]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Terrestrial_Trunked_Radio" rel="noopener">Terrestrial Trunked Radio</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-anoise"><span class="k">[Wikipedia: thermal noise]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Johnson%E2%80%93Nyquist_noise" rel="noopener">Johnson-Nyquist noise</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-avoice"><span class="k">[Wikipedia: voice frequency]</span> Wikipedia, <a href="https://en.wikipedia.org/wiki/Voice_frequency" rel="noopener">Voice frequency</a>, read 2026-12.<span class="st opened">opened</span></li>
<li id="r-mwb"><span class="k">[World Bank, ITU]</span> World Bank, <a href="https://data.worldbank.org/indicator/IT.CEL.SETS.P2" rel="noopener">Population, fixed telephone lines and mobile subscriptions per 100 people</a>, 2026.<span class="st data">data</span></li>
<li id="r-nrog"><span class="k">[Xona report via iPhone in Canada]</span> iPhone in Canada, quoting the report for the CRTC, <a href="https://www.iphoneincanada.ca/2024/07/05/2022-rogers-outage-14-hours-find-root-cause-crtc/" rel="noopener">2022 Rogers outage took 14 hours to find the root cause</a>, 2024-07-05.<span class="st opened">opened</span></li>
<li id="r-nxu"><span class="k">[Xu et al. 2020]</span> ACM SIGCOMM, <a href="https://www.cs.princeton.edu/courses/archive/spring21/cos563/papers/5G_measurement.pdf" rel="noopener">Understanding operational 5G: a first measurement study on its coverage, performance and energy consumption</a>, 2020.<span class="st opened">opened</span></li>
<li id="r-nzdf"><span class="k">[ZDFheute 2026]</span> ZDFheute, <a href="https://www.zdfheute.de/panorama/fehler-bahnfunk-ausfall-bahn-100.html" rel="noopener">Bundesweiter Zugausfall: Jetzt erklärt die Bahn die Gründe</a>, 2026-06.<span class="st opened">opened</span></li>
<li id="r-n100g"><span class="k">[§ 100g StPO]</span> Bundesministerium der Justiz, <a href="https://www.gesetze-im-internet.de/stpo/__100g.html" rel="noopener">Strafprozeßordnung, § 100g: Erhebung von Verkehrsdaten</a>, read 2027-01.<span class="st primary">primary</span></li>
</ol>


</article>
<script defer src="{{ '/assets/js/da-guide.js' | relative_url }}?v={{ site.time | date: '%s' }}"></script>
<script type="module" src="{{ '/assets/js/lr/lr.js' | relative_url }}?v={{ site.time | date: '%s' }}"></script>
