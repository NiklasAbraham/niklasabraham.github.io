<p class="da-part">Part<strong>The wave and the message</strong></p>

<h2 id="wave" data-rail="The wave">What is a radio wave?</h2>

Rub a balloon on a jumper and hold it over your arm. The hairs rise, although nothing touches them. The balloon carries an electric charge, and a charge pulls and pushes on other charges at a distance. The region in which it does so is called its **electric field**. A field is simply a statement about every point in space: put a small charge here, and it is pushed this hard, in this direction.

A moving charge does one thing more. It also makes a **magnetic field**, the kind that turns a compass needle. A wire with a steady current is a weak magnet for exactly this reason.

Now shake the charge up and down. The electric field around it has to follow, but the news that the charge has moved does not arrive everywhere at once. It travels outwards at a fixed speed. So at any moment the space around the shaking charge holds a record of where the charge was earlier: close by, the recent positions, further out, the older ones. That record is a pattern of rings that runs outwards. A changing electric field makes a magnetic field, a changing magnetic field makes an electric field, and the two keep each other going without needing the charge any more. This travelling pair is an **electromagnetic wave**.

Three things about it surprise most people.

- **It needs no material.** Sound is air pushing on air. A radio wave crosses empty space, because the fields themselves are what moves.
- **It is the same thing as light.** Radio, heat radiation, visible light and X-rays differ only in how fast they shake.
- **It has one speed.** In empty space, exactly 299,792,458 metres per second {% ref ac %}. In air it is almost the same. That is 300 kilometres in a thousandth of a second, or seven and a half times round the Earth in one second.

The man who proved that such waves exist was Heinrich Hertz, in Karlsruhe. On 11 November 1886 he made a spark jump between two metal balls and saw a tiny second spark in a separate ring of wire that was connected to nothing. His later experiments worked with waves about 30 to 100 centimetres long {% ref akit %}, which is close to the lengths a mobile phone uses today.

Two numbers describe a wave.

- The **frequency** says how often the field swings up and down in one second. One swing per second is one **hertz** (Hz). A thousand is a kilohertz (kHz), a million a megahertz (MHz), a billion a gigahertz (GHz).
- The **wavelength** says how far apart two crests are.

They are tied together. If the wave runs 300 million metres in a second and swings 100 million times in that second, each swing must take up 3 metres. In symbols, with $$c$$ for the speed, $$f$$ for the frequency and $$\lambda$$ (the Greek letter lambda) for the wavelength:

$$c = f \cdot \lambda$$

There is a handy form for the head: **300 divided by the frequency in megahertz gives the wavelength in metres.** An FM station at 100 MHz has waves of 3 metres. Wi-Fi at 2,400 MHz has waves of 12.5 centimetres.

@@FIG id="x-bands" js="bands" kind="slider" title="How long is the wave?" h="470" caption="Move the frequency. One full wave is always drawn at the same length, and the objects beside the wave are drawn at the same scale, so they grow and shrink against it. Wavelength is the speed of light divided by the frequency; heights of the objects are rounded typical sizes. Source: own calculation with the exact speed of light (NIST)."@@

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

The limits and names are those of the International Telecommunication Union {% ref aband %}.

{: .da-bridge}
So a radio wave is a pattern of fields that left a shaking charge and keeps going. The next question is how to shake charges on purpose, and how to notice the shaking far away.

<h2 id="antenna" data-rail="The antenna">How does a piece of metal make a wave, and catch one?</h2>

Metal is full of electrons that are free to move. An **antenna** is a piece of metal shaped so that electrons can rush back and forth in it in step. The electronics behind it push them one way, then the other, hundreds of millions of times a second. That is the shaking charge from the last section, with a great many charges doing it together.

The simplest good antenna is two straight rods in a line, with the feed in the middle. It is called a **dipole**. It works best when it is about half a wavelength long. The reason is the same as with a child on a swing. A push that runs along a rod is reflected at the end, where the electrons can go no further, and comes back. If the rod is half a wave long, it arrives exactly when the next push is due. The movements add up, and a small push makes a large current. In practice the rods are about five per cent shorter than half a wave, because of effects at their ends {% ref adip %}.

@@FIG id="x-antenna" js="antenna" kind="step by step" title="From a current in one rod to a current in another" h="560" caption="Go through the steps. The rings are the real field of a small dipole, calculated from the textbook solution and slowed down several hundred million times. Colour shows the direction of the electric field, strength of colour its size after correcting for the thinning with distance. The electrons are not to scale. Source: own calculation."@@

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

The lengths are own calculations from $$c = f \lambda$$ {% ref aown %}. Nobody builds a rod two kilometres high. Droitwich in England hung a T-shaped wire between two masts of 213 metres and fed it with 500 kilowatts {% ref adroit %}. It carried BBC Radio 4 on 198 kHz until 27 June 2026, when the BBC stopped the service because the equipment was at the end of its life {% ref albbc %}. An antenna that is far too short still works, but it is a bad swing: a good part of the power warms the wires and the ground.

**An antenna also has a direction.** A dipole sends most strongly to the sides and nothing at all along its own axis {% ref adip %}. This is **antenna gain**: it adds no power, it only spends the same power on fewer directions, as the mirror in a torch does.

**Is the wave dangerous?** The frequency decides what a wave can do to matter, because it sets the size of the smallest portion in which the wave can give up energy. At 3.5 GHz that portion is about 200,000 times smaller than for violet light {% ref aown %}. It cannot break a molecule. What strong radio waves do is warm things, as in a microwave oven. The international commission that sets the exposure limits calls heating the only substantiated effect that matters for health, and its limits are set to prevent it {% ref aicnirp %}.

{: .da-bridge}
The current in the receiving rod is described above as tiny. How tiny is hard to believe, and it needs its own way of counting.

<h2 id="decibels" data-rail="Weak signals">How weak is the signal that arrives?</h2>

A lamp looks dimmer from further away because its light has spread over a larger surface. The same happens to a radio wave. At twice the distance the power is spread over four times the area, so each square metre gets a quarter. At ten times the distance it gets a hundredth.

Follow one example. An early digital mobile phone sends with at most 2 watts, about as much as a bicycle lamp, and the standard asks an ordinary base station to understand it still when 0.00000000000004 watts arrive {% ref agsm %}. Collected at that rate, the energy needed to lift a small apple by one metre would take about 800,000 years {% ref aown %}. The ratio between the two powers is 50 million million.

Numbers like this are unhandy, so radio engineers count the zeros instead. That is all a **decibel** (dB) is. **Every 10 dB is one factor of ten.** A step of 3 dB is close to a factor of two. Factors that multiply become numbers that add.

| Decibels | Factor | In words |
|---|---|---|
| +3 dB | 2 | double |
| 0 dB | 1 | the same |
| −3 dB | 0.5 | half |
| −10 dB | 0.1 | a tenth |
| −20 dB | 0.01 | a hundredth |
| −100 dB | 0.0000000001 | one ten-billionth |

A decibel is only ever a comparison. To give an actual power, you name what you compare with. The letter m in **dBm** means "compared with one milliwatt", a thousandth of a watt. So 0 dBm is a milliwatt, 30 dBm is a watt, and the 2-watt phone sends at 33 dBm. The faint signal above is −104 dBm {% ref agsm %}.

Why not simply amplify a weak signal until it is strong? Because there is something else in the wire. Atoms and electrons at room temperature jiggle, and the jiggling electrons are themselves a small random current. It is called **thermal noise**, and the only way to be rid of it is to cool everything to absolute zero. It adds up to about −174 dBm for every hertz of width that the receiver listens to. In a channel 200 kHz wide that makes about −121 dBm {% ref anoise %}. An amplifier makes the signal and the noise louder together, and adds a little noise of its own. So the question is never how strong a signal is. The question is **how far it stands above the noise.** This distance is called the **signal-to-noise ratio**.

@@FIG id="x-link" js="link" kind="calculator" title="Where do the watts go?" h="520" caption="A phone sends 2 watts to a mast. Change distance, frequency and wall, and follow the power down the ladder to the noise. Free-space loss after ITU-R P.525; wall losses from the 3GPP material model as given in arXiv 2203.03813; noise at −174 dBm per hertz in a 200 kHz channel plus 5 dB assumed for the receiver; the 9 dB needed for a call are borrowed from GSM 05.05, which demands that margin against a rival signal; simple antennas without gain. Real streets lose tens of decibels more through shadow and reflections."@@

One entry in this ladder deserves a comment. The loss through empty space grows with the frequency as well as with the distance: 6 dB more for each doubling {% ref afsl %}. Empty space does not swallow high frequencies. The reason sits in the antenna. A half-wave rod for twice the frequency is half as long and catches the wave from a quarter of the area. You can win the loss back with several small antennas side by side, and that is what the newer networks do.

{: .da-bridge}
Empty space only thins the wave out. Between a real sender and a real receiver there are hills, walls, rain and the curved Earth itself.

<h2 id="travel" data-rail="How waves travel">Why does low go far, and high carry more?</h2>

What a wave does at an obstacle depends on how large the obstacle is **compared with the wavelength**. Sea waves show it: a long swell passes a post in the water as if it were not there, while the post throws a shadow in small ripples. A radio wave 1,500 metres long bends round a hill. A wave of 1 centimetre is stopped by your hand.

@@FIG id="x-travel" js="travel" kind="step by step" title="Seven ways from A to B" h="500" caption="One step for each way a wave travels. Schematic drawing: heights and distances are squeezed to fit. Heights of the ionosphere from NOAA; horizon distances, echo times and rain losses are own calculations from the formulas named in the text."@@

**Along the ground.** Below about 3 MHz the wave hugs the surface and follows the curve of the Earth, and the lower the frequency, the less it loses on the way {% ref aground %}. The German time signal sends from Mainflingen near Frankfurt at 77.5 kHz with a 50-kilowatt transmitter, and radio clocks can use it up to about 2,000 kilometres away {% ref adcf %}.

**By way of the sky.** From about 80 kilometres upwards the Sun's ultraviolet light and X-rays knock electrons off the thin air. This layer is the **ionosphere** {% ref aiono %}. Its free electrons turn waves between about 3 and 30 MHz back to the ground, and one such hop can cover up to 3,500 kilometres {% ref asky %}. Several hops reach round the world, with no satellite and no cable. The catch is that the mirror is made by the Sun. It changes with the hour, the season and the solar storms. Frequencies below about 10 MHz work best at night, higher ones by day {% ref asky %}.

**In a straight line.** Above about 30 MHz most waves go straight through the ionosphere into space, which is why satellites use them. On the ground they travel much like light, and the Earth's curve becomes the limit. From a mast of 30 metres the horizon is about 20 kilometres away, from a tower of 300 metres about 62 {% ref aown %}. The air bends radio waves slightly downwards, which adds some 15 per cent.

**Through walls.** A wall reflects part of a wave, swallows part and lets the rest through. The figures below come from the model that phone engineers use for whole buildings {% ref awall %}.

| Loss in decibels | 0.8 GHz | 3.5 GHz | 28 GHz |
|---|---|---|---|
| Ordinary multi-pane glass | 2 | 3 | 8 |
| Glass with a metal coating against heat | 23 | 24 | 31 |
| Concrete | 8 | 19 | 117 |

At 0.8 GHz about a seventh of the power gets through the concrete. At 3.5 GHz about one eightieth does. At 28 GHz nothing worth mentioning does. The coated windows of a well-insulated house keep the radio out along with the heat, and take away more than 99 per cent at any phone frequency.

**Through rain.** Drops are a few millimetres across. A wave metres long does not notice them. A wave of one centimetre does: heavy rain of 25 millimetres an hour costs about 0.1 dB per kilometre at 6 GHz, 4.6 at 28 GHz and 10 at 60 GHz {% ref arain aown %}. Over a street this hardly matters. On a ten-kilometre link at 28 GHz it takes away 46 dB, if the rain falls along the whole path.

**By many ways at once.** In a town the wave also reaches you by reflection from house fronts, lorries and the street. Each way has a different length. Where two copies arrive in step they add up. Where one arrives half a wave late they cancel. The places of good and bad reception lie about half a wavelength apart, 4 centimetres at 3.5 GHz, and in the bad ones the signal may be a thousand to ten thousand times weaker, 30 to 40 dB {% ref afade %}. This is **fading**.

So low frequencies go further, bend round hills and enter houses. Why does anybody use the high ones? Because there is more room up there. The whole of long and medium wave, everything below 3 MHz, is 3 MHz wide. A single 5G channel at 3.5 GHz may be 100 MHz wide, more than thirty times all of that together. And width, as [the section on capacity](#capacity) shows, is what carries data. Low frequencies reach far and carry little. High frequencies carry much and reach a few streets.

{: .da-bridge}
A wave that arrives, however, says nothing yet. A steady hum tells the receiver only that somebody is there.

<h2 id="encode" data-rail="Wave and message">How does a message get onto the wave?</h2>

A perfectly even wave carries no news, for the same reason that a steady tone on the telephone carries none. You already know what comes next. A message needs change. The even wave is called the **carrier**, and changing it in step with a message is called **modulation**.

A wave gives you very few things to change. You can alter its height (the **amplitude**), the number of its swings per second (the **frequency**), or the point in the swing at which it stands (the **phase**). Every radio system ever built uses one of these or a combination.

**On and off.** The simplest change is to switch the sender. Morse code does this with short and long signals. The dot is one unit of time, the dash three, the gap between letters three as well {% ref amorse %}. The distress call SOS is three dots, three dashes and three dots, sent as one sign without letter gaps {% ref asos %}. That takes 23 units, about 1.4 seconds at 20 words a minute {% ref aown %}. The time signal DCF77 lowers its strength at the start of each second but the last of a minute, for 0.1 seconds to say 0 and for 0.2 seconds to say 1. After a minute a clock has the time and the date {% ref adcf %}.

**Amplitude modulation, AM.** Let the strength of the wave follow the sound. Where the air pressure at the microphone is high, the wave is strong, and where it is low, the wave is weak. The receiver needs only to trace the outline. This was the first radio speech, and it has a flaw: lightning, motors and fading also change the strength, and the receiver takes them for part of the programme.

**Frequency modulation, FM.** Keep the strength constant and let the sound push the frequency up and down. An FM station moves its carrier by up to 75 kHz to either side {% ref afm %}. The receiver ignores the strength altogether, so most of the crackle has no way in. Edwin Armstrong showed this in the 1930s {% ref afm %}. The price is width. An FM station needs about 270 kHz with all its extra signals {% ref afm %}, while an AM station manages with twice the highest tone it carries, a few kilohertz to either side.

**Phase modulation.** Keep strength and frequency and shift the swing itself. Imagine two clocks that run at the same speed, one of them set half an hour ahead. The hands never tell you more than that shift, but a shift is a message if both sides agree on its meaning. This is the least natural of the three for speech and by far the best for numbers, and so it is the one your phone uses.

@@FIG id="x-modulation" js="modulation" kind="workbench" title="The same message in three ways" h="600" caption="Choose a message and a way to put it on the wave, then turn up the noise. The lowest curve is what a simulated receiver makes of it. The wave has only 40 swings here so that you can see them; a real one has thousands to millions in the same time. Source: own simulation, with random noise added to the wave and the usual receiver for each method."@@

With little noise all of them work. Turn it up and the difference appears. With the voice, AM hands every disturbance on to the listener, and FM stays cleaner for longer and then collapses quite suddenly. With the bits, something new happens: the received curve becomes ragged, and yet the message is still read **without a single error**, because the receiver only has to decide between two possibilities. A small disturbance is removed completely instead of being passed on. This is the whole reason why the world went digital.

{: .da-bridge}
Numbers survive noise that would spoil a voice. So the voice has to become numbers first.

<h2 id="digital" data-rail="Voice to numbers">How does a voice become numbers?</h2>

Sound is air pressure that goes up and down. A microphone holds a thin skin that moves with the air and turns the movement into a voltage. So far everything is smooth, with a value at every instant and any number of places after the decimal point. A computer can store neither. Two simplifications help.

**Sampling: look only now and then.** Measure the voltage at regular moments and forget what lies between. It seems that something must be lost. The **sampling theorem** says otherwise: if a sound contains nothing above a certain frequency, measurements at slightly more than twice that frequency fix the curve completely {% ref anyq %}. The telephone keeps the part of the voice between about 300 and 3,400 Hz {% ref avoice %}. Twice 3,400 is 6,800, and with a margin the telephone world settled on **8,000 measurements a second, 8 kHz**. This is the "8 kHz" in every description of a phone call. It has nothing to do with the frequency of the radio wave.

**Quantising: round each value.** Write down each measurement on a scale with a fixed number of steps. The classic telephone standard uses 8 binary digits for each {% ref apcm %}. A binary digit, or **bit**, is a 0 or a 1, and 8 of them can tell 256 steps apart. The steps are fine for quiet sounds and coarse for loud ones, which suits the ear.

Together that is 8,000 × 8 = 64,000 bits a second, 64 kbit/s, for one voice.

**The codec: describe the mouth and leave out the curve.** Speech is a special kind of sound. The vocal cords buzz, or the breath hisses, and the throat, tongue and lips form a pipe that colours the sound. The pipe changes slowly, because flesh is slow. Over a fiftieth of a second it hardly moves. So the phone cuts speech into slices of 20 milliseconds. For each it works out the shape of the pipe, the pitch and a rough sketch of what is left over, and sends only those. The first digital mobile standard, GSM, turned the 160 measurements of a slice into 260 bits. Fifty slices a second make **13 kbit/s** {% ref acodec %}, about a fifth of the 64. The other phone rebuilds a voice from the description. What you hear is, strictly, a very good imitation of your friend, made on the spot in your own phone. A program that codes and decodes like this is called a **codec**.

One minute of speech comes to 480 kilobytes at 64 kbit/s and to about 98 at 13 kbit/s {% ref aown %}. Newer codecs spend their bits better and keep more of the high tones, which is why some calls now sound as if the other person stood in the room.

@@FIG id="x-voice" js="voice" kind="step by step" title="Your voice becomes a wave, and a voice again" h="560" caption="Ten steps from mouth to ear. The curve is a synthetic vowel followed through all stages: the samples, the rounded values and the bits belong to it. The rebuilt curve in step 9 is a simplified imitation. Rates are those of the first digital mobile standard, GSM; the drawing shows two phase positions where GSM itself uses a smoother relative of this method. Source: ETSI TS 146 010 and TS 145 003, own drawing."@@

{: .da-bridge}
We now have a stream of zeros and ones, and a wave. The next step is to load as many of the first as possible onto the second.

<h2 id="symbols" data-rail="Bits to symbols">How many bits fit into one push?</h2>

The sender holds the wave in one state for a short moment, then changes to the next state. One such moment is called a **symbol**. The question is how many different states the receiver can tell apart.

With two states, the wave as it is and the wave turned upside down, each symbol says one bit. This is **BPSK**, short for binary phase shift keying. With four phases a quarter of a turn apart, each symbol says two bits: 00, 01, 11 or 10. This is **QPSK**.

To go further, change the strength as well as the phase. It helps to draw a map. Each state is a point: its distance from the centre is the strength of the wave, its direction is the phase. Sixteen points in a square grid give four bits for each symbol, 64 give six, 256 eight, and 1,024 give ten. The method is called **QAM**, quadrature amplitude modulation, and the map is called a **constellation**. The current 5G standard includes 1024-QAM {% ref anr %}, and Wi-Fi 7 goes to 4,096 points and 12 bits {% ref awifi %}.

Note the poor return. From 16 to 1,024 points the number of states grows 64 times, and the number of bits only goes from 4 to 10. Meanwhile the points move together, because the total power is limited. Noise pushes every received symbol a little off its place. As long as the push is smaller than half the distance to the neighbour, the receiver picks the right point. When it is larger, the receiver reads a wrong one.

@@FIG id="x-constellation" js="constellation" kind="experiment" title="A map of the possible states, with noise" h="600" caption="Each dot is one received symbol; red ones were read wrongly. Choose the number of states and the signal-to-noise ratio. The error rate is counted from the simulated symbols and compared with the usual formula for square QAM. Source: own simulation."@@

To keep the errors at one bit in a thousand, QPSK needs a signal about 10 dB above the noise, 16-QAM about 17, 64-QAM about 23, 256-QAM about 29 and 1024-QAM about 34 {% ref aown %}. Each further pair of bits costs about 6 dB, four times the power. So your phone and the mast change the constellation all the time. Close to the mast they use the crowded map, in the cellar the one with four points. That is what happens when a download becomes slow although the connection holds.

{: .da-bridge}
This looks like an endless game in which cleverer maps bring more bits. In 1948 somebody proved that it has an end, and where.

<h2 id="capacity" data-rail="Capacity">How much can a channel carry at most?</h2>

Two things limit a radio link. One is noise, which limits how many states can be told apart. The other is **bandwidth**: the width of the slice of frequencies the link may use, in hertz.

Why does a faster message need more width? A wave that never changes has exactly one frequency. As soon as you alter it, neighbouring frequencies appear, and the faster you alter it, the further they spread. A channel $$B$$ hertz wide has room for about $$B$$ separate symbols a second. So 200 kHz carries about 200,000 symbols a second, and 20 MHz a hundred times as many.

Claude Shannon put the two limits into one line {% ref ashan %}:

$$C = B \cdot \log_2\left(1 + \frac{S}{N}\right)$$

$$C$$ is the highest possible rate in bits per second, $$B$$ the bandwidth in hertz, and $$S/N$$ says how many times stronger the signal is than the noise. The logarithm to the base 2 asks how often you have to double to reach a number: 2 for 4, 3 for 8, 10 for 1,024. Below the rate $$C$$ a message can be sent with as few errors as you like. Above it nobody can, with any machine, ever.

A worked example. A channel is 20 MHz wide and the signal is 100 times stronger than the noise, that is 20 dB. One plus 100 is 101, and its logarithm is about 6.66. Times 20 million gives **133 Mbit/s**. Now there are two ways to improve it:

- **Double the power.** The logarithm rises from 6.66 to 7.65. The rate becomes 153 Mbit/s, 15 per cent more.
- **Double the width with the same total power.** The noise doubles too, so the signal is now only 50 times stronger. The rate still becomes 227 Mbit/s, 70 per cent more.

Width counts fully, power only through its logarithm. This one line explains why width is so precious that countries can [auction it for large sums](#spectrum-money), why each new generation of phones moves up to higher and emptier bands, and why shouting louder helps so little.

@@FIG id="x-shannon" js="shannon" kind="calculator" title="Shannon's limit" h="540" caption="Set width and signal-to-noise ratio. The curve is the limit for the chosen width; the grey steps show what the common constellations could deliver at most, one symbol per second and hertz, once the signal is good enough for them. The two buttons double one thing at a time. Source: own calculation with the formula of Shannon 1948."@@

The formula also works far below the noise. At −10 dB the signal is ten times weaker than the noise, and there are still 0.14 bits a second for every hertz {% ref aown %}. A navigation satellite's signal reaches the ground weaker than the noise in its own channel {% ref adbm %}. It can be used because it is very wide and says very little.

{: .da-bridge}
Shannon proved that messages can be made nearly free of errors on a noisy channel. He did not say how. That took another half century.

<h2 id="errors" data-rail="Errors and secrets">How are errors repaired, and how is it kept secret?</h2>

**Repairing.** On a bad line people spell names: "S as in sugar". They say more than necessary, so that the listener can repair what was lost. Radio does the same with calculated extra bits.

The simplest way is to send every bit three times and let the majority decide. If one bit in a hundred is wrong, two of three copies fail together only about 3 times in 10,000 {% ref aown %}. The errors become some thirty times rarer, at the price of three times the traffic. Real **error-correcting codes** do far better, because they do not repeat single bits. Each extra bit is the sum of a certain group of message bits, and each message bit sits in several groups. The receiver then solves something like a sudoku: many small rules that must all be true, from which the damaged fields follow.

Three examples show the idea at work.

- GSM turns the 260 bits of a speech slice into 456 before sending {% ref acoding %}. It protects 182 bits that matter most and leaves 78 bare, because an error in those is only a small scratch in the sound.
- 5G uses two families of codes, called LDPC for the data and polar codes for the control messages {% ref apolar %}. They come close to Shannon's limit.
- Because fading destroys many neighbouring bits at once, the bits are shuffled before sending and sorted again afterwards. The gap then turns into many single errors, which the code can repair. This is **interleaving**.

What cannot be repaired is at least noticed, through a check number at the end, and the receiver asks for the piece again. For speech there is no time to ask, so a short piece is bridged or left out.

**Keeping it secret.** A radio wave reaches everybody around, so anybody with a receiver can record it. Secrecy has to come from the message itself. Both sides share a secret number, the **key**. From the key and a counter each side computes the same long row of bits that looks random. The sender adds this row to the message: where the row has a 1, the bit is turned over. The receiver turns the same bits over again and has the message back. Anybody without the key sees noise.

Everything depends on the key. The most common method, **AES**, uses keys of 128, 192 or 256 bits {% ref aaes %}. With 128 bits there are $$2^{128}$$ possible keys, a number with 39 digits. A machine that tried a million million million keys a second would need about ten million million years for all of them {% ref aown %}. How a phone and its network come to share a key is explained with [the phone network](#phone).

{: .da-bridge}
One link from one sender to one receiver is now complete. In a city, however, a hundred thousand of them want to talk at the same moment in the same air.

<h2 id="share-air" data-rail="Sharing the air">How do many people share the same air?</h2>

If two senders use the same frequency at the same place and time, the receiver gets the sum of both and usually understands neither. A party has the same problem, and people at a party solve it in the same ways.

- **By frequency (FDMA).** Everybody gets a slice of their own, as radio stations do. Your receiver has a filter that lets one slice through.
- **By time (TDMA).** Everybody uses the whole slice, one after the other, in turns so short that nobody notices. The turns are thousandths of a second long, and the voice is stored and sent in bursts.
- **By code (CDMA).** Everybody talks at once, each in a different language. You follow the one you know, and the rest is murmur {% ref acdma %}. Technically each sender multiplies its bits with a fast pattern of its own, and the receiver multiplies with the same pattern again. The wanted signal adds up and the others average out. The third phone generation and satellite navigation work this way.
- **By place.** Those in the next room may use the same words again. A signal grows weak with distance, so a frequency can be reused a few kilometres on. This is the idea behind the cells of a phone network, and the largest gain of all.

@@FIG id="x-share" js="share" kind="switch" title="Four callers, one piece of air" h="580" caption="Each square is a small piece of time and frequency; colours are callers. Choose a method and see who uses what, and what one receiver has to do to pick out its own signal. In the last view the beam pattern is calculated for a row of antennas half a wavelength apart. Schematic; real systems combine several methods. Source: own drawing and calculation."@@

**Many narrow lanes: OFDM.** Nearly all fast systems of today, from Wi-Fi to 5G, share the air in one particular way. It answers the problem of echoes. Suppose a reflection takes a detour of 300 metres. It arrives a millionth of a second late. If you send 20 million symbols a second one after the other, the echo lands twenty symbols later in the middle of other text, and everything blurs.

The remedy is to send slowly on many lanes at once. Divide the channel into hundreds or thousands of narrow **subcarriers** and let each carry a slow stream. In 4G, and in the basic setting of 5G, the lanes are 15 kHz apart {% ref ascs anr %}. Each symbol then lasts about 67 millionths of a second, and the late echo touches only its first part. The sender leaves a short guard time for this, about 4.7 millionths {% ref ascs %}, enough for a detour of 1.4 kilometres {% ref aown %}. The lanes overlap, yet they do not disturb each other: they are spaced so that at the peak of one, all others are exactly at zero. That is the "orthogonal" in **orthogonal frequency-division multiplexing**.

It has two more advantages. If fading wipes out a few lanes, only these are lost, and the error correction fills the gap. And the lanes can be given out by the thousandth of a second: this handful to you, that handful to me, then anew. Sharing the lanes like this among people is called **OFDMA**.

**Many antennas: MIMO and beams.** The last trick uses space more finely. Take a row of small antennas and give all of them the same signal, each with a slightly different delay. In one direction the waves arrive in step and add up. In the others they largely cancel. A **beam** forms, and changing the delays turns it, without any moving part. With 64 antennas in step, the signal in the beam is 64 times stronger, 18 dB, than one antenna would make with the same total power {% ref aown %}. A mast can send several beams at once and serve several people with the same time and the same frequency {% ref abeam %}.

Even one phone can receive several streams at once. If mast and phone have four antennas each, every receiving antenna hears a different mixture of the four signals, because the echoes in a town differ from place to place. If the mixtures differ enough, the four unknowns can be worked out, like four equations at school. Sending with several antennas and receiving with several is called **MIMO**, for multiple input, multiple output {% ref amimo %}.

**What to remember from this part.** A radio wave is a pattern of fields that leaves shaking electrons at the speed of light. Its length sets the antenna and the reach: long waves go far, short ones have room for data. The signal that arrives is unimaginably weak and has to stand above the noise. A message is a change of the wave, today almost always small shifts of strength and phase that stand for bits. Bandwidth and noise set a hard limit, and codes come close to it. And the air is shared by dividing up frequency, time, code and place.

{: .da-bridge}
These are all the parts a wireless system is made of. Everything that follows puts them together in different ways.
