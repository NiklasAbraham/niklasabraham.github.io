<p class="da-part">Part<strong>From space</strong></p>

<h2 id="orbits" data-rail="Orbits">Why satellites stay up, and how high</h2>

A mast is useful because it is high: from the top, the radio wave clears the houses and the hills. A satellite is the same idea taken to the end. It is a mast without a tower, and it raises one question at once. What holds it up?

Nothing holds it up. A satellite falls all the time. Throw a stone forward and it drops to the ground in a curve. Throw it faster and the curve gets longer. At about 7.9 km per second, just above the ground, the curve of the fall is as gentle as the curve of the Earth. The stone keeps falling and the ground keeps bending away beneath it. That is an orbit {% ref Lesaorb %}. It needs no engine, only speed, and a height at which there is almost no air to brake it.

Gravity gets weaker with distance, so a higher satellite needs less speed. It also has a longer way round. Both effects lengthen the time for one turn, which is called the **period**:

$$v = \sqrt{\frac{GM}{r}}, \qquad T = \frac{2\pi r}{v}$$

Here $$r$$ is the distance to the centre of the Earth (6,371 km plus the height) and $$GM$$ is the Earth's pull, 398,600 km³/s². Put in 475 km and you get 7.6 km/s and 94 minutes. Put in 35,786 km and you get 3.1 km/s and 23 hours 56 minutes, which is exactly one turn of the Earth {% ref Lcalc %}.

That second height is special. A satellite there, above the equator, moves in step with the ground and seems to stand still in the sky. A dish on a house wall can be screwed tight and forgotten. This is the **geostationary orbit**, GEO for short. The other two families have simple names too:

| Orbit | Height | One turn | Speed | Signal straight up | Who is there |
|---|---|---|---|---|---|
| **LEO**, low Earth orbit | below 2,000 km | about 90 to 127 minutes | 7.8 to 6.9 km/s | 1 to 7 ms | Starlink, Iridium, the space station |
| **MEO**, medium Earth orbit | between the two; navigation at 19,100 to 23,200 km | 11¼ to 14 hours | 4.0 to 3.7 km/s | 64 to 77 ms | GPS, Galileo, GLONASS, most of BeiDou |
| **GEO**, geostationary orbit | 35,786 km | 23 h 56 min | 3.1 km/s | 119 ms | television, weather, some satellite phones |

*Heights: ESA {% ref Lesaorb %} and the orbital elements of 31 December 2026 {% ref Lcel %}. Times and speeds: own calculation {% ref Lcalc %}. One ms (millisecond) is a thousandth of a second.*

@@FIG id="space-orbits" js="space_orbits" kind="real orbits, to scale" title="Where the satellites are" h="560" caption="Drag to turn the Earth, and switch groups on and off. Earth and orbits have the same scale; the dots are far larger than the satellites. Each position comes from the orbital elements of 31 December 2026 and moves by the laws of a simple ellipse. Only every tenth Starlink and every fourth OneWeb satellite is drawn. Source: CelesTrak, own calculation."@@

Look at the low group first. Starlink clings to the globe like the skin of an apple, and one turn takes an hour and a half. The navigation satellites are far out, in a few clean rings. The geostationary ring is a single thin line above the equator, more than five Earth radii above the ground, and it turns with the Earth.

Height is a trade. From 475 km a satellite sees at most 3.5 % of the Earth's surface at any moment, from 35,786 km it sees 42 % {% ref Lcalc %}. Three geostationary satellites can cover almost everything except the poles. A low system needs dozens or thousands, and each one crosses your sky in a few minutes before the next must take over. In return the low satellite is close, so its signal is strong and quick.

{: .da-bridge}
So height decides how many satellites are needed. The next question is how many are up there now.

<h2 id="satellites-count" data-rail="How many">How many satellites there are</h2>

The astronomer Jonathan McDowell keeps one of the most careful public lists. On 23 December 2026 it had **17,472 active satellites**, and 11,146 of them were Starlinks: nearly two out of three belong to one company {% ref Lmcd %}. The debris office of the European Space Agency gave about 15,700 functioning satellites on 17 November 2026 {% ref Lsdup %}. The two counts differ in date and in what they call active, so treat both as good estimates.

@@FIG id="space-counts" js="space_counts" kind="chart" title="Satellites at work, by operator" h="330" caption="For the large low networks: satellites at their working height on 28 December 2026 (McDowell). For the others: satellites listed in that group by CelesTrak on 31 December 2026, a slightly wider count, which can include spares. Geostationary counts all operators together."@@

McDowell counts strictly: 9,800 Starlinks sit at their working height, and the rest are climbing, moving or on the way down {% ref Lcon %}. Among the followers are OneWeb from Europe with 637, Amazon Leo with 385, and two Chinese networks, Guowang with 251 and Qianfan with 224 {% ref Lcon %}. The geostationary ring looks modest beside them, with about 530 satellites near it {% ref Lcel Lcalc %}.

A low satellite does not stay forever. The last wisps of air brake it, and it carries fuel to push back. When the fuel is gone it sinks and burns up. In the CelesTrak data most Starlinks now fly between 460 and 500 km {% ref Lcel Lcalc %}, lower than the 550 km found in many older articles and in the first filing {% ref Lcon %}. Lower means more brake, and so a dead satellite clears itself away sooner.

All this has a cost. Besides the satellites there are spent rocket stages and fragments. ESA counts about 47,620 tracked objects in orbit, with a total mass of more than 17,600 tonnes {% ref Lsdup %}.

{: .da-bridge}
Thousands of satellites at three heights: what does the height do to a radio signal on its way?

<h2 id="satellite-link" data-rail="Delay and strength">What the distance costs: time and strength</h2>

Radio waves travel at the speed of light, 299,792 km per second. That is fast enough for the whole planet to feel small, and slow enough to notice in space. A signal to a geostationary satellite needs 119 ms. A telephone call goes up and down to reach the other person, and the answer goes up and down again: four trips, 477 ms, nearly half a second before you hear a reply {% ref Lcalc %}. People start to talk over each other. For a satellite at 475 km the same four trips take about 6 ms.

The second cost is strength. A wave spreads out like the skin of a growing balloon. At twice the distance the same energy covers four times the area, so a receiver of the same size catches a quarter. From 35,786 km instead of 475 km the signal is about 5,700 times weaker {% ref Lcalc %}.

@@FIG id="space-link" js="space_link" kind="calculator" title="Delay, strength and view by height" h="430" caption="Move the height. The picture is to scale. The delay counts four trips: question up and down, answer up and down, with the satellite straight overhead and no time lost in computers. The strength compares equal transmitters and equal antennas with a satellite at 475 km. Source: own calculation from the speed of light and the geometry of a sphere."@@

There are two ways to win the strength back: a bigger antenna or a slower message. A television dish does the first. A dish collects the wave from a circle of 60 or 80 cm and bends it to one point, and it can do so because the satellite stands still. A navigation receiver does the second, and it does it in a way that looks like magic the first time.

{: .da-bridge}
That trick is worth understanding slowly, because a billion phones do it every day.

<h2 id="gps" data-rail="Satellite navigation">How a phone finds out where it is</h2>

GPS stands for Global Positioning System. It belongs to the United States and is run by its Space Force. The first thing to know is what it does **not** do: no satellite knows about your phone. The satellites only send. Your phone only listens and calculates. A billion people can use the system at once and none of them loads it, just as a lighthouse does not mind how many ships look at it.

Each satellite carries atomic clocks and repeats two facts: **what time it is** and **where the satellite is**. The phone notes when the message arrives. If it was sent at 12:00:00.000 and arrives 0.070 seconds later, the satellite is 0.070 × 299,792 = 20,985 km away. A distance from a travel time: that is the whole idea. An error of one millionth of a second is an error of 300 metres.

One distance puts you somewhere on a sphere around the satellite. Two spheres cut each other in a circle, and three leave two points, one of them far from the ground. So three satellites would be enough, **if** the phone had a perfect clock. It has a cheap quartz clock. This is where the fourth satellite comes in, and the figure shows why.

@@FIG id="gps-steps" js="gps_steps" kind="step by step" title="From four travel times to one position" h="470" caption="A flat world, so that circles can stand for spheres: here two unknown coordinates and the clock need three satellites, in real space three coordinates and the clock need four. Earth, satellites and circles have their true proportions, and the circles are calculated. An error of one millisecond makes every circle 300 km too large. In step 6 you set the clock yourself."@@

The clock error is the same for all satellites at that moment, because it sits in the phone. So it makes all circles too large or too small by the same amount, and they no longer meet in one point. There is only one clock correction that makes them meet. The phone solves for four unknowns, three for the place and one for the time, and so it needs four satellites. As a present on top, it now knows the time to a tiny fraction of a millionth of a second. Mobile networks, power grids and stock exchanges use GPS mainly as a **clock**. The US government promises time to within 30 billionths of a second for a suitable fixed receiver {% ref Lacc %}.

### What exactly is sent

The oldest civil signal is on a frequency called **L1, 1575.42 MHz** {% ref Lisg %}, a wave about 19 cm long. Three things are packed into it:

- **The carrier**, the plain wave.
- **The code**, a fixed pattern of 1,023 steps called chips, different for every satellite. It takes one thousandth of a second and then repeats {% ref Lsig %}. One chip is 293 metres long on its way through space.
- **The message**, with the time and the orbit, at only **50 bits per second** {% ref Lisg %}. A modern web page would need days at this speed.

All GPS satellites send on the same frequency at the same time. The phone tells them apart by their codes, a method described in the section on [sharing the air](#share-air). In the open sky it usually has around ten GPS satellites above the horizon, plus those of the other systems {% ref Lcalc %}.

{: .da-bridge}
There is a catch. When this signal arrives at the ground, it is weaker than the noise in the receiver itself.

<h2 id="gps-noise" data-rail="Out of the noise">Finding a signal below the noise</h2>

The specification promises about −158.5 dBW at the ground {% ref Lisg %}. In plain figures that is 0.00000000000000014 watts. Every warm object, the receiver included, gives off radio noise, and in the 2 MHz that the code needs, noise at room temperature is about 57 times stronger {% ref Lcalc %}. On a screen you would see only noise.

The way out is that the phone knows the code in advance. It builds the same pattern itself and lays it over the incoming mess. At every one of the 1,023 chips it multiplies the two and adds up. If the patterns are out of step, the products are plus and minus at random and cancel. If they are in step, every tiny contribution of the signal has the same sign and they pile up, while the noise still cancels itself. This is called **correlation** {% ref Lcorr %}. It is like recognising a tune in a loud pub: you cannot hear any single note clearly, and you still know the song because you know how it goes on.

@@FIG id="gps-code" js="gps_noise" kind="real calculation" title="A code, buried in noise, comes back" h="520" caption="Top: 100 of the 1,023 chips as they arrive, with the hidden code drawn over them. Bottom: the result of the comparison at all 1,023 shifts. Your browser computes this with a real GPS code (a Gold code) and fresh random noise. Go from left to right: at 1/57 of the noise the code is invisible above and usually still found below, though not in every draw of the noise. Indoors (assumed: 100 times weaker again) one repeat is not enough, and a thousand are."@@

Two things fall out of this at once. The peak shows **that** the satellite is there. Its position shows **how far** the code is shifted, which is the travel time and so the distance. A good receiver finds the peak to about one hundredth of a chip, roughly 3 metres.

The adding-up is the price. The weaker the signal, the longer the sum must run. Indoors, a roof takes away so much that the phone may need far too long. That is why navigation works badly in the cellar and why a phone often first shows a large blue circle that then shrinks.

{: .da-bridge}
The peak gives a distance. To make it a good distance, somebody has to correct the errors, and one of them comes from Einstein.

<h2 id="gps-errors" data-rail="Errors and corrections">Einstein, the upper air, and other errors</h2>

**The clocks run differently in space.** General relativity says that clocks run faster where gravity is weaker: up there, about 46 microseconds a day. Special relativity says that moving clocks run slower: at 3.9 km/s, about 7 microseconds a day {% ref Lash Lcalc %}. Together the satellite clock gains **about 38 microseconds a day**. It sounds like nothing. Times the speed of light it is 11.6 km of distance error after one day {% ref Lcalc %}. So the clocks are built to tick slightly wrong: the frequency is set to 10.22999999543 MHz so that it looks like 10.23 MHz from the ground {% ref Lisg %}.

**The upper air slows the signal.** Between about 50 and 1,000 km, sunlight knocks electrons off the thin gas. This layer, the ionosphere, also bends short wave around the world, as the section on [how waves travel](#travel) explains. For GPS it adds a detour of some metres that changes with the hour and the Sun. In a common table of errors it is the largest item, about 5 metres, ahead of the orbit data (2.5 m), the satellite clocks (2 m), echoes from walls (1 m) and the lower air (0.5 m) {% ref Lerr %}. The values are typical for a simple receiver.

There are four main ways to do better:

| Method | How it works | What it reaches |
|---|---|---|
| **Two frequencies** | The upper air delays low frequencies more. Compare two, and the delay can be worked out. | removes most of the largest error |
| **DGNSS** (differential) | A station at a known place sees how wrong the satellites are and passes this on by radio. | about a metre near the station {% ref Ldg %} |
| **RTK** (real-time kinematic) | A nearby station again, but the receiver counts the 19 cm waves themselves as well as the code. | about a centimetre, near the station {% ref Lrtk %} |
| **Galileo HAS** (High Accuracy Service) | The satellites send fine corrections for orbit and clock, free of charge, to receivers built for it. | 20 cm sideways, 40 cm in height {% ref Lhas %} |

RTK is the reason why a tractor can drive the same track to the width of a finger, and why surveyors rarely need a tape.

### Four systems, one receiver

GPS was the first, and there are now four. Together they are called **GNSS**, global navigation satellite systems. A new phone listens to all of them.

| | GPS | Galileo | GLONASS | BeiDou |
|---|---|---|---|---|
| Run by | United States | European Union | Russia | China |
| Satellites listed, 31 Dec 2026 {% ref Lcel %} | 32 | 32, of which 28 marked usable {% ref Lgsc %} | 29 | 37 |
| Height | 20,200 km {% ref Lspace %} | 23,200 km | 19,100 km {% ref Lglo %} | 28 at about 21,500 km, 9 at about 35,800 km |
| One turn | 11 h 58 min | 14 h 5 min | 11 h 15 min | 12 h 53 min, or one day |
| Horizontal accuracy, as published | at most 8 m, 95 % of the time (promise) {% ref Lsps %} | under 1.7 m, 95 % (measured) {% ref Lpan %} | 5 to 10 m (old specification) {% ref Lglp %} | at most 9 m, 95 % (promise) {% ref Lbds %} |

Do not read the last row as a ranking. A promise is a worst case and a measurement is a good day: the Galileo figure was taken by the US aviation authority with fixed, high-quality receivers in April to June 2024. For ordinary phones under open sky, the US government quotes about 4.9 metres {% ref Lacc %}. Between tall houses it is much worse, since the signal arrives by way of a wall.

{: .da-bridge}
If the message is so slow and the signal so weak, why does your phone show the right street after two seconds, even indoors?

<h2 id="phone-position" data-rail="Phones and jamming">Shortcuts in the phone, and trouble in the Baltic</h2>

**Assisted GPS.** A receiver that knows nothing must first collect the orbit data at 50 bits per second. The complete almanac takes 12.5 minutes {% ref Lagps %}. Your phone fetches the same data over the mobile network in a moment. It also knows roughly where it is and what time it is, so it knows which satellites to look for. Only the listening itself is left to do.

**Cell and Wi-Fi.** Indoors the phone often uses no satellite at all. It hears which mobile cells and which Wi-Fi routers are near and asks a database where they are. Phones built those databases themselves: Apple says that iPhones with location switched on regularly send the positions of nearby routers and masts to the company, in encrypted form {% ref Lapl %}. That is why the map works in the underground station, and why it can be wrong when a router has moved house.

### Jamming and spoofing

A signal this weak is easy to disturb. Two words are used. **Jamming** means drowning it in noise: the receiver loses its position and says so. **Spoofing** means sending false satellite signals: the receiver shows a position and it is wrong. For aviation the second is the more awkward one, because nothing on the display says that something has failed.

Around the Baltic Sea both are part of daily life. The Finnish agency Traficom wrote in 2026 that interference is observed in aviation around the clock in southern and central Finland, and that reports rose in spring; it adds that Finland's mobile networks do not depend on satellite time alone {% ref Ltraf %}. A report by several neighbouring states counted **122,600 flights** affected over northern Europe in the first four months of 2025, 27.4 % of the flights in April, and named Russia as the origin {% ref Lflights %}. In November 2026 severe interference was again reported around Stockholm, Gotland, Tallinn and Helsinki {% ref Leuro %}. The European aviation agency EASA lists the Baltic among the regions with a notable increase since February 2022, together with the Black Sea, the Middle East and others {% ref Leasa %}.

Airliners do not fall out of the sky when this happens. They have inertial sensors that track every turn, and radio beacons on the ground, one of the older uses of radio that nobody wants to switch off any more. Galileo has begun to sign its messages with a digital signature, so that a receiver can check that they are genuine {% ref Lgsc %}.

{: .da-bridge}
So far the satellite talked and the ground listened. The next step is to talk back.

<h2 id="satphone" data-rail="Satellite phones">Satellite phones: a mobile network with the masts in orbit</h2>

Mobile masts stand where people live. Most of the Earth's surface, the oceans above all, has no signal. Satellite phones were made for ships, deserts, mountains and disasters. There are two schools, and they follow directly from the heights.

**The low school: Iridium.** It has 66 working satellites at about 780 km, in six rings over the poles with 11 satellites each, plus spares {% ref Lirw Liri %}. The designers first planned 77, and element number 77 is iridium, hence the name {% ref Lirw %}. What makes it special are the **cross links**: each satellite is in radio contact with four neighbours {% ref Liri %}. A call from the South Pole climbs to the satellite overhead, hops from satellite to satellite, and comes down wherever there is a ground station. No ground station has to be near the caller. The system covers the entire Earth, poles included.

**Globalstar** flies higher, at about 1,414 km, and leaves out the links. Its satellites are mirrors in the sky, what engineers call a *bent pipe*: whatever comes up is sent straight down again. This is simpler and cheaper. It also means that the satellite must see you **and** a ground station at the same moment, and in the middle of an ocean it does not. Globalstar had 24 such stations {% ref Lgsw %}.

**The high school: Inmarsat and Thuraya.** Inmarsat began with ships and had 14 geostationary satellites in 2019; since May 2023 it belongs to the American company Viasat {% ref Linm %}. Thuraya, from the United Arab Emirates, serves about 150 countries {% ref Lthu %} with a few geostationary satellites. The newest, Thuraya-4, entered service in November 2025 {% ref Lthu4 %}. A few satellites are enough, but the handset has to reach 36,000 km. So the satellite needs a very large antenna, the phone must point roughly at one spot in the sky, and every reply comes half a second late.

{: .da-bridge}
All of these carry voice and short messages. Carrying the whole internet takes much more bandwidth, and thousands of satellites.

<h2 id="starlink" data-rail="Starlink">Starlink: internet from a flat dish</h2>

Satellite internet is older than Starlink. It came from geostationary satellites, it worked, and it was sluggish: every click waited half a second and more. SpaceX, the American rocket company, took the other road: fly low, and pay for it with numbers. In October 2026 it reported **13.6 million consumer subscribers in 174 countries or markets** and about 11,100 satellites {% ref Lbb %}.

The figure follows one click through the system.

@@FIG id="sl-walk" js="sl_walk" kind="step by step" title="One web page, from the dish on the roof and back" h="480" caption="The path of one request. The distances and the light times on it are calculated for a satellite at 475 km, seen 45° above the horizon. The rest of the time goes to waiting for a turn, to computers and to glass fibre, and is shown as a remainder up to the median that Starlink reported for the United States in June 2025. Not to scale. Source: own calculation, Starlink as reported by The Register."@@

**The dish does not move, and still it aims.** On the roof lies a flat plate with many hundreds of tiny antennas. If all of them send at the same instant, their waves add up straight ahead. If each one sends a tiny moment later than its neighbour, the common wave front is tilted, and the beam points to the side. This is a **phased array**. The section on [sharing the air](#share-air) shows the same trick on a mobile mast. A computer changes the delays, so the beam follows a satellite at 7.6 km/s across the sky and jumps to the next one without anything turning.

**Two bands.** Between dish and satellite Starlink uses the **Ku band**; the downlink lies at 10.7 to 12.7 GHz {% ref Lku %}, next to satellite television. The big ground stations also use the higher **Ka band**, which offers more room and suffers more from rain.

**The gateway.** The satellite passes the data to a ground station, the gateway, where it enters the ordinary glass fibre net. An analyst firm put the number of gateways at about 503 worldwide in spring 2026, after about 240 in 2024 {% ref Lquil %}. Other counts are lower, partly because people count sites differently.

**Lasers.** Where no gateway is near, over the ocean for example, the satellite sends the data to a neighbour by laser and that one passes it on. When undersea cables or local networks fail, Starlink reports, these links lead the traffic around the damage {% ref Lprog %}. In empty space light is also about half as fast again as in glass, so on very long routes the way through orbit can be the quicker one.

### Fast, but shared

The speeds are good. The analysts of Ookla measured a median download of **165.71 Mbit/s** in 27 European countries in the first quarter of 2026. In 11 of them that was more than the average fixed line. The fixed networks had the shorter delay in all 27, and the better upload in 26 {% ref Look %}. Median means that half of the measurements were better and half worse. The delay was 25.7 ms in the median at peak hours in the United States in June 2025 {% ref Lreg %}.

There is a limit that more dishes cannot remove. All customers in one **cell**, a patch of ground many kilometres across, share the same beams from the sky. Researchers in Texas who took the signal apart found eight channels of 240 MHz each {% ref Lku %}. Suppose each hertz carries 4 bits per second, a fair value for a good link. Then one channel holds about 1 Gbit/s, and all eight hold 8 {% ref Lcalc %}. That is plenty for a hundred farms. For a city block, it is less than one glass fibre. Satellite internet is made for places where few people live, on land, at sea and in the air.

The next generation should widen the pipe. Each V3 satellite is said to handle about 1,000 Gbit/s down, ten times its predecessor {% ref Lv3 %}. It is so large that it needs the new Starship rocket. On 28 December 2026, 48 of them had reached their working height {% ref Lcon %}.

{: .da-bridge}
One company owns two thirds of all satellites. Others would like to change that.

<h2 id="starlink-rivals" data-rail="The others">The others: Amazon, OneWeb, Europe, China</h2>

| Network | Behind it | At working height, 28 Dec 2026 {% ref Lcon %} | Planned | Note |
|---|---|---|---|---|
| **Starlink** | SpaceX, USA | 9,800 | tens of thousands | about 11,100 in orbit in total |
| **OneWeb** | Eutelsat, France | 637 | 588 plus spares | at 1,200 km; sells to companies, ships and states |
| **Amazon Leo**, formerly Kuiper | Amazon, USA | 385 | 3,232 | more than 450 deployed by 19 Dec 2026 {% ref Lleo %} |
| **Guowang** | state-owned, China | 251 | 12,992 and more | |
| **Qianfan** | Shanghai, China | 224 | about 16,000 | |
| **IRIS²** | European Union | 0 | 348 | 330 low and 18 medium satellites {% ref Liris %} |

Amazon was meant to have half of its network, 1,616 satellites, up by 30 July 2026. It ran short of rockets, and the American regulator waived the date but kept the final one: all 3,232 by 30 July 2029 {% ref Lfcc %}. In November 2026 the first Vulcan rocket to carry Leo satellites failed, and they were lost {% ref Lleo %}.

Europe is building **IRIS²**, mainly for governments, rescue services and armed forces that do not want to depend on a foreign company. In August 2026 the plan was enlarged by 66 satellites to 348, with services to follow step by step from 2029 {% ref Liris %}.

{: .da-bridge}
All of these need a dish or a special terminal. The most ambitious idea is to leave that out.

<h2 id="direct" data-rail="Straight to the phone">Straight to an ordinary phone</h2>

Why is this hard? Your phone sends with at most **0.2 watts** {% ref Lhack %}, a hundredth of a small light bulb, from an antenna the size of a finger that radiates in all directions. It was built for a mast a few kilometres away. The satellite is some 360 km away even when it is straight overhead. Compared with a mast at 2 km that is 180 times the distance, and so 32,400 times less signal {% ref Lcalc %}. Three problems follow.

1. **Strength.** The phone cannot get bigger, so the satellite's antenna must.
2. **Speed.** The satellite flies at 7.7 km/s. Coming towards you its frequency sounds higher, going away lower, like the siren of an ambulance. This is the Doppler effect. At 1.9 GHz it is up to some 45,000 hertz. An ordinary 4G phone sorts its signal into slots of 15,000 hertz and copes with half a slot at most, so the satellite has to shift its frequency in advance to suit the middle of the beam {% ref Ldopp Lcalc %}.
3. **Sharing.** A beam from space covers a whole district, where a mast covers a few streets. Everybody in it shares one small channel.

@@FIG id="direct-link" js="direct_link" kind="chart" title="How much weaker than a mast 2 km away" h="300" caption="The loss from distance alone, with equal transmitters and antennas; each step to the right means ten times weaker. Clear line of sight, satellite straight overhead. Bigger antennas in orbit win back part of it. Source: own calculation."@@

Three answers are in use or under test:

**Apple with Globalstar.** Since the iPhone 14 you can text the emergency services by satellite. You must be outside with a clear view of the sky, and the phone shows you where to point {% ref Lsos Lhack %}. It sends very little, very slowly, and that wins back strength, exactly as with GPS. In April 2026 Amazon agreed to buy Globalstar for about 11.6 billion dollars. The deal is expected to close in 2027, and Amazon says the iPhone service will go on {% ref Lamz %}.

**Starlink Direct to Cell.** About 650 satellites carry a complete mobile base station and fly low, at 330 to 370 km {% ref Lhack %}. To an ordinary 4G phone they look like a mast of its own network that happens to be far away. At the end of 2025 SpaceX reported more than 6 million people using it in a typical month {% ref Lprog %}, and in October 2026 it spoke of 22 million monthly users, reached through partner mobile companies {% ref Ldtc %}. Deutsche Telekom has signed for the next generation: launch in 2028, in ten European countries, with new phones that know the satellite band {% ref Ltel %}.

**AST SpaceMobile.** This Texan company goes for size. Its newer satellites unfold an antenna of nearly 2,400 square feet, about 220 m², close to a tennis court. In August 2026 it had launched 13 of its BlueBird satellites and lost one of them to a rocket failure in April {% ref Last %}. It takes several dozen for service without gaps.

None of these replaces a mast. They fill the white patches on the map. For that they need only a little: a text message is a few hundred bits.

{: .da-bridge}
From the newest use of satellites, back to the one that has hung on the house wall since 1989.

<h2 id="satellite-tv" data-rail="Satellite TV">Satellite television: one spot in the sky</h2>

In the German-speaking countries almost every dish looks at the same point: **19.2° east**, above the equator over Central Africa. There stand the Astra satellites of the Luxembourg company SES. In Germany 15.46 million households got their television by satellite in 2025, 43.7 % of all TV households, more than by cable (35.2 %) {% ref Ltv %}.

This is where the geostationary orbit shows its best side. One satellite sends one programme once, and it does not matter whether ten people watch or ten million. The delay of a quarter of a second bothers nobody. The way of the picture is short to tell:

1. The broadcaster sends its programme from a large dish on the ground up to the satellite.
2. The satellite moves it to another frequency, amplifies it and sends it back over half of Europe. One such channel through the satellite is called a **transponder**. At 19.2° east there are well over a hundred of them {% ref Lastra %}.
3. The wave arrives in the Ku band, at 10.7 to 12.75 GHz. The dish bends it onto the small box at the end of the arm.
4. The box is the **LNB**, the low-noise block converter. A cable would swallow 12 GHz within a few metres. So the LNB amplifies the signal and mixes it with a tone of 9.75 or 10.6 GHz of its own {% ref Llnb %}. What remains is the difference: 11.75 GHz minus 10.6 GHz is 1.15 GHz, and that runs well through a cable.
5. The receiver turns it back into data. The standard is **DVB-S2**. A common setting on Astra has 22 million symbols per second, in eight phases, so 3 bits per symbol {% ref Ltp %}. A third or so goes into error protection. About 40 Mbit/s are left, enough for several HD channels on one transponder {% ref Lcalc %}. DVB-S2 carries about 30 % more than the older DVB-S in the same space {% ref Ldvb %}.

Heavy rain swallows part of a 12 GHz wave. In a thunderstorm the picture stutters, then stops. The error protection hides the loss until it cannot any more, and that is why digital pictures fail so suddenly.

{: .da-bridge}
Television, position, internet: there is one more group up there, and at the other end of all of them stands a dish on the ground.

<h2 id="ground-stations" data-rail="Weather, time, ground">Weather, time, and the stations on the ground</h2>

**Weather.** The cloud film in the evening news comes from geostationary satellites. Europe's are called **Meteosat**. From their fixed place they see the same half of the Earth all the time, so single pictures become a film. The newest generation started with Meteosat-12, launched in December 2022 and in main service since 2025. Its sister MTG-S1 followed in July 2025 {% ref Lmet %}. Others fly low over the poles, closer and with sharper eyes, and see each place only a few times a day. The pictures travel to the ground by radio like everything else. The centre is EUMETSAT in Darmstadt {% ref Leum %}.

**Time.** A GPS receiver on the roof is the cheapest very good clock there is. It keeps base stations of the mobile network in step, so that neighbours do not talk at the same moment. In central Europe there is also an old-fashioned long wave signal for clocks, DCF77, which needs no satellite.

**Ground stations.** Every satellite network has a second half that nobody photographs.

| Network | On the ground |
|---|---|
| GPS | a master control station at Schriever in Colorado and a second one in reserve, 11 command antennas and 16 monitoring sites around the world {% ref Lctl %} |
| Galileo | two control centres, Oberpfaffenhofen near Munich and Fucino in Italy, with sensor and uplink stations worldwide {% ref Lgseg %} |
| Starlink | about 503 gateways (estimate, spring 2026) {% ref Lquil %} |
| Globalstar | 24 gateways {% ref Lgsw %} |
| EUMETSAT | control centre in Darmstadt {% ref Leum %} |

The monitoring stations of a navigation system close a circle. They stand at places that are known to the centimetre, listen to the satellites like any phone, and calculate backwards: where must the satellite be, and how wrong is its clock? The result goes up by radio, and the satellite sends it out to everybody.

So a satellite is never alone. It is the high point of a path that begins and ends on the ground, and for most of that path the data run through glass.

{: .da-bridge}
A network of masts, a network in orbit and a net of glass fibre: they are parts of one system, and the phone in your pocket changes between them without asking.
