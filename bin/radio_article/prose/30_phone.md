<p class="da-part">Part<strong>The phone network</strong></p>

<h2 id="phone" data-rail="The phone as a radio">What is inside the phone that makes it a radio?</h2>

A mobile phone is a small radio that can both listen and speak. Alone it reaches ten kilometres at best, and a few hundred metres in a town. It can call Australia because the radio path is only the first and the last step. Somewhere near you stands a mast, and from the mast onwards the call runs through cables. The **phone network** is these masts, the cables between them, and the computers that know where every phone is.

The first stretch, from the phone to the mast, is the only one that uses the scarce air. Everything behind it is there to keep that stretch short and busy. This part follows a call and a web page from your thumb through every box on the way. It begins in your hand. The figure opens the phone and follows a signal inwards, from the metal frame to the chip, and out again.

@@FIG id="radio-inside" js="n_inside" kind="step by step" title="From the frame to the chip, and back out" h="470" caption="Eight steps. The first seven follow a signal from the mast into the phone, the last one goes the other way. A scheme with the parts in the order the signal meets them; a real phone has several such chains side by side. Sources: 3GPP TS 38.101-1 for the powers, Apple for the number of bands." @@

The part that surprises most people is the row of **filters**. The air around a phone is full of other transmitters, and the phone itself shouts while it listens. A filter is a tiny piece of crystal that lets one band through and blocks the rest. Every band needs its own. An iPhone 17 sold in Germany knows 23 bands of 5G {% ref nband %}, because the same phone has to work in Tokyo and Toronto, where other blocks of the spectrum are in use.

The **modem** is the chip that turns waves into bits and back, with the methods from [the part on symbols](#symbols). It takes most of the decisions you never see.

**Which band?** The mast sends out a list with an order of preference, and the phone follows it. Near the mast that is usually a fast, high band. Behind thick walls it is a low one that [passes through better](#air-land). A modern phone uses several bands at the same time and adds them up.

**How loud?** An ordinary phone may send with at most 0.2 watts, on some bands with 0.4 {% ref n101 %}. It almost never does. While it sends, the mast keeps telling it "a little louder" or "a little softer", so that every phone in the cell arrives about equally strong. On a channel of up to 20 megahertz the standard demands that a phone can turn itself down to a ten-millionth of a watt, a factor of two million below its maximum {% ref n101 nown %}. A study in Sweden took the power of about 7,000 4G devices from the records of 41 base stations. Averaged over time, 95 per cent of the values lay below 2.2 per cent of the maximum in the country and below 1 per cent elsewhere {% ref npow %}. That is a few thousandths of a watt. The phone is loudest where the signal is worst, which matters for the battery and for the question [whether it is dangerous](#health).

### What the bars show

The bars show one thing: how strongly the mast's fixed test signal arrives. It is measured in [dBm](#decibels), where every 10 less means a tenth of the power. Each maker sets the steps itself. In the Android source code the last bar for 4G appears at −98 dBm and the first at −128, and operators may change these values {% ref nbars %}. Between the two lies a factor of a thousand.

So the bars say nothing about how many others want the same air, how much noise there is, or whether the cable behind the mast works. That is why you can have full bars and no internet. Try the three examples first, then walk away from the mast.

@@FIG id="radio-bars" js="n_bars" kind="try it" title="Bars, sending power, speed" h="520" caption="Distance to the mast, place, and the number of others downloading in the same cell. The bars follow the Android defaults for 4G. Path loss at 2 GHz after the planning model of 3GPP TR 36.942, 38 dB per tenfold distance; 18 dB for walls and 38 for a cellar are assumed, and real streets scatter by 10 dB and more. Own calculation." @@

Two lessons sit in this model. In the second example the bars are full and the speed is 3 megabits a second, because sixty others share the cell. And the sending power climbs long before the bars tell you anything: at half a kilometre outdoors the phone needs 15 thousandths of a watt, at one kilometre its full 0.2 {% ref nown %}.

### What eats the battery

The radio is one of the thirstiest parts of a phone. In a measurement with four everyday apps on an early 5G phone it took 55 per cent of the energy, more than the screen at full brightness with 31. With 4G its share was between 24 and 50 per cent {% ref nxu %}. That was a phone of 2020 with a separate 5G chip, and newer ones do better. The large saving is always the same: switch the radio off between two messages. After the last packet it stays awake for some seconds in case more comes. An app that sends a tiny message every minute therefore costs far more than its few bytes suggest.

{: .da-bridge}
Before a phone may send anything of yours, it has to find a network and be let in.

<h2 id="switch-on" data-rail="Switching on">What a phone does when you switch it on</h2>

When you switch the phone on, it knows nothing about where it is. Within a few seconds it has found a mast, proved who it is, checked that the network is genuine, and received a temporary name and an address. Go through the ten steps. The three cards below the picture show who knows what after each of them.

@@FIG id="radio-on" js="n_on" kind="step by step" title="Switching on, message by message" h="690" caption="Ten steps in a full 5G network. The large text says in plain words what is sent, the small print gives its real name in the standard. The question and answer are real in kind and invented in value. Sources: 3GPP TS 33.501 for the security steps, TS 38.211 for the signals." @@

The heart of it is the exchange of question and answer. The **SIM** (subscriber identity module) is a tiny computer on a chip. It holds a subscriber number and a secret key. An **eSIM** is the same thing soldered into the phone, with the content loaded over the internet in place of a plastic card. Only one other place in the world has a copy of the key, the register of your operator. The network sends a random number, the SIM mixes it with its key by a fixed recipe, and the network compares the result with its own. The key never travels, so there is nothing to steal on the way {% ref c501 %}. The wave part shows [how such a cipher works](#errors).

Then the phone does the most important thing for its battery: it goes to sleep. In this **idle** state it holds no connection. It wakes for a moment at agreed times to hear whether somebody wants it. The interval is broadcast by the mast {% ref c304 %}. A common choice is 1.28 seconds, so the radio is off almost all the time.

The network therefore does not know exactly which mast you are near. It knows the group, often dozens of cells, called a **tracking area**. When you leave the group, the phone reports once. When a call comes in, the network has all cells of the group call out the phone's temporary number. This is **paging**, the same as an announcement in a railway station: everybody hears it, one person gets up.

How large should such an area be? Try it. Each red dot on the way is a report that wakes the phone and costs battery.

@@FIG id="radio-area" js="n_area" kind="try it" title="How often to report, how widely to call" h="410" caption="A phone travels through a country of cells. Choose how many cells form one area. Red dots: the phone crosses into a new area and reports. Every few seconds a call comes in and the whole area lights up. Cells are drawn as hexagons; real areas have crooked borders and often overlap. Own drawing, counts are of this trip." @@

It is a bargain between two costs. With areas of one cell this trip needs 28 reports on a wide screen. With areas of 61 cells it needs 4, and every call is announced from 61 masts. Real networks soften the bargain: they first call out in the cell where the phone was last seen, and only then in the whole area. A phone that lies still reports too, in 4G every 54 minutes unless the network sets another time {% ref n301 %}. It is a sign of life.

### "The person you have called is not available"

That sentence comes in two speeds, and the difference tells you something. When you switch a phone off properly, it says goodbye, and the core notes it {% ref n301 %}. The next caller hears the announcement at once. When the battery dies or the phone disappears into a tunnel, it says nothing. The network still believes it is there, calls it out several times and waits. Only then comes the announcement or the mailbox. After 58 minutes without a sign of life it stops calling the phone, unless the operator has set another time {% ref n301 %}, and from then on the answer comes quickly again.

{: .da-bridge}
A sleeping phone that can be woken is all the network needs, so now you can press the green button.

<h2 id="call" data-rail="One call">What happens when you press call</h2>

Between the tap and the ringing tone lie one to four seconds. In a worldwide comparison published in October 2026 the median was 1.87 seconds for calls over 4G. Where a phone first has to drop back to an old network, it was 4.48, and one call in twenty took more than ten {% ref cook %}. In that time two phones, two masts and several computer centres have to agree. The walk-through follows one call between two sleeping phones. Below the picture stand the messages that are really sent.

@@FIG id="radio-call" js="call" kind="step by step" title="One call, from thumb to ear" h="600" caption="Go through the steps and watch the clock. The messages are in plain words, with their real names beside them. The total of 3.7 seconds for two sleeping phones is a field measurement (UiTM); the split into single steps is my own estimate, fitted to the four measured cases below. The order is a usual one and differs in detail between networks. Sources: 3GPP, RFC 3261." @@

**The phone has to ask for permission to speak.** Nobody may transmit whenever they like, or all would drown each other. The first message is a short burst at a moment meant for everybody. If two phones pick the same burst, both fail and try again after a random pause. This will matter in the stadium.

**The call set-up is a conversation in text.** The messages with the name SIP look much like an e-mail: a line that says INVITE, a sender, a recipient, a list of speech coders. The computers that pass them on, find the other person and end the call are the **IMS** (IP multimedia subsystem). Think of it as the exchange with the plugs, rewritten as software. The number 180 for "it is ringing" and 200 for "picked up" come from the same family as the 404 of a missing web page.

Waking up costs more than the distance. A field trial measured all four cases {% ref cuitm %}:

@@FIG id="radio-setup" js="charts30:setup" kind="chart" title="Sleeping phones make a call slower" h="200" caption="Time from the first call message to the ringing tone, in seconds, over 4G. One field trial, so take the pattern and not the exact values. Source: UiTM." @@

Light in glass covers about 200 kilometres in a thousandth of a second. From Hamburg to Munich, roughly 800 kilometres of cable, the signal needs 4 milliseconds {% ref cown %}. So the wait is spent on waking, asking and agreeing.

{: .da-bridge}
The line is open, and you say hello. What sets out is no longer sound.

<h2 id="voice-data" data-rail="Voice in packets">How your voice travels as data</h2>

In 4G and 5G there is no wire or frequency held open for your call. Your voice becomes [a row of numbers](#digital), and the row is cut into slices of 20 thousandths of a second. Each slice travels alone, with an address on it. Fifty set out every second in each direction. The system is called **VoLTE**, voice over LTE, and in 5G **VoNR**, voice over new radio.

Before a slice leaves, the [codec](#digital) makes it small: it sends a description of your mouth and throat in place of the sound, and the other phone builds a voice from it. Speech recorded with 16,000 samples a second at 16 bits is 256 kilobits a second {% ref nown %}. A common codec sends 12.65, a twentieth. A slice with its labels is then 424 bits {% ref cvolte %}, as much as 53 letters of text.

The codec also decides how a call sounds:

| Name on the phone | Codec | Tones carried | Sounds like |
|---|---|---|---|
| ordinary call, 2G and old landline | narrowband | 300 to 3,400 Hz {% ref namr %} | the telephone voice, s and f hard to tell apart |
| HD voice | AMR-WB | 50 to 7,000 Hz {% ref namr %} | a voice in the room |
| HD voice+ | EVS | up to 20,000 Hz {% ref nevs %} | music survives too |

The two phones agree on the best one both know, and every network on the way must carry it. One old exchange in between, and the call falls back to the old telephone voice.

### The waiting room

Slices set out evenly and arrive unevenly. One waits for a free tile of air, the next is sent twice because the first try failed. If the phone played each slice the moment it came, speech would stutter. So it lets them wait a little and plays them in an even beat. This waiting room is called the **jitter buffer**. A slice that arrives after its turn is thrown away.

@@FIG id="radio-voice-packets" js="n_voice" kind="try it" title="Even out, uneven in" h="400" caption="Each block is 20 thousandths of a second of speech. Press the three examples, then set how uneven the way is and how long the phone waits. Red blocks came too late, and where they belong the speech has a hole. Losses counted over 4,000 slices with random extra delay; 40 ms for the way and 60 ms for the work in the phones are assumed. Own calculation." @@

Here lies the trade you hear in every bad call. On the poor Wi-Fi of the second example a short wait loses 19 per cent of the slices. Three times the wait brings the loss below 1 per cent, and the delay from mouth to ear grows from 140 to 220 milliseconds {% ref nown %}. Much longer, and you both start to talk at once. The telephone standard calls a delay from mouth to ear below 150 milliseconds hardly noticeable and asks networks to stay below 400 {% ref n114 %}. Good codecs hide a single missing slice by stretching the last one. Three in a row they cannot hide.

### The network's call and the app's call

A call in WhatsApp, FaceTime or Signal works the same way, with slices, codec and waiting room. Meta's own codec still works at 6 kilobits a second when the connection is bad {% ref nmlow %}. Two things differ. The network marks slices of its own calls, so that they pass before a video. An app call is ordinary data and queues with everything else. On the other hand an app does not need the other network to play along, and the sound can be better than an old call.

Germans have moved. In 2025 they spent 387 billion minutes in app calls, sound and video together, more than twice as much as on mobile and landline calls {% ref cjb %}.

@@FIG id="radio-talk" js="n_charts:talk" kind="chart" title="Where Germans talk" h="330" caption="Billion minutes a year in Germany, 2023 to 2025. App calls are estimates by the regulator from the providers' reports. Source: Bundesnetzagentur, Jahresbericht Telekommunikation 2025." @@

{: .da-bridge}
Speech is now data like any other. A web page is data too, and it takes a longer road.

<h2 id="mobile-web" data-rail="The web on a phone">How a web page reaches the phone</h2>

The internet was built for computers that stay where they are. Each has an address, and the address says where it hangs on the net. A phone in a train breaks this rule: it may change the mast every half minute. The mobile network solves it with a trick, the **tunnel**. Every packet from and to your phone is put whole into a second packet, addressed from the mast to one fixed computer in the core, the **gateway**. When you change the mast, only the outer address changes. To the rest of the internet you seem to sit at the gateway, all day long.

@@FIG id="radio-data" js="n_data" kind="step by step" title="One request, wrapped and unwrapped" h="600" caption="Eleven steps from the tap to the picture. The nested frames show what is wrapped around your request at each place, and who can read which layer. Addresses are from the ranges reserved for examples. Sources: 3GPP for the tunnel, own drawing." @@

Three stops need a word.

**The name server.** Computers find each other by numbers. The phone first asks a directory which number belongs to the name you typed. This is the **DNS**, the domain name system. Its answer is remembered for a while, so the question is not asked every time.

**The shared address.** There are about 4.3 billion addresses of the old kind, fewer than people on earth. The gateway therefore gives your phone a private address that is valid only inside, and lets thousands of customers go out under one public one. It keeps a table of who asked what, so that each answer finds its phone. A study of 2016 found this at more than 90 per cent of mobile operators {% ref ncgn %}. Addresses of the new kind, IPv6, are plentiful, and most phones now carry both.

**The exit.** Packets leave the operator's network at a few large nodes where many networks meet. Your request may travel from Passau to Frankfurt and back to reach a server in Passau. At the speed of light in glass this costs only a few milliseconds. From there on [cables carry it](#cables), even across oceans.

### Why a page feels slow

A page is a conversation. Name, hello, keys, request: each is a question and an answer, a **round trip**, and nothing can start before the last is finished. Then the server begins cautiously. It sends about ten packets and waits for the receipt before it doubles the amount {% ref nrfc %}. The mobile version of a typical home page weighed 2.4 megabytes in July 2025, almost three times as much as ten years before {% ref nweb %}.

@@FIG id="radio-page" js="n_page" kind="try it" title="Waiting for answers, waiting for bits" h="430" caption="Loading a page of 2.36 megabytes. Red is waiting for answers, violet the bits themselves. Start values: 71 Mbit/s, the median measured at Vodafone in the first half of 2026 (Ookla), and a round trip of 40 ms. Simplified: one connection, two rounds in which the page discovers further files. Sources: HTTP Archive, RFC 6928; own calculation." @@

With the start values the page takes 0.7 seconds, and 59 per cent of it is waiting for answers. Twice the speed saves 0.09 seconds. Half the round trip saves 0.21 {% ref nown %}. This is why a new network with a shorter delay can feel quicker than one with a larger number in the advertisement. Let the phone sleep first, and more than half a second comes on top, the same waking as before a call.

{: .da-bridge}
Call and page have both passed through "the core". It is time to open that box.

<h2 id="core" data-rail="The core">The core: a few computers that know everybody</h2>

Behind the tens of thousands of masts sit a handful of computer centres, the **core network**. Telekom told the Bundestag that the parts of its core are concentrated at few sites {% ref nfew %}. Operators keep the places to themselves. As a rule each job is done at two or more of them, so that one can burn down without the country falling silent.

Choose an event and see which computers take part. Click a box to read what it knows, and what stops when it fails.

@@FIG id="radio-core" js="n_core" kind="try it" title="Who does what in the core" h="560" caption="Five everyday events and the boxes that handle them. The small print gives the names used in 4G and 5G. Simplified: a real core has several dozen kinds of programs. Source: 3GPP; own drawing." @@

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
| T-Mobile Germany, 21 April 2009 | two of three register computers, through a software error {% ref ntmo %} | from about 16:00; restarted around 19:00, complete some hours later | an unknown share of nearly 40 million customers |
| Rogers, Canada, 8 July 2022 | during an upgrade a filter was deleted, and a flood of route information overran the core routers {% ref nrog %} | about 26 hours | more than 12 million customers, mobile, landline, internet |
| Optus, Australia, 8 November 2023 | about 90 routers received more route updates than a safety limit allowed and cut themselves off {% ref nopt %} | about 12 hours | more than 10 million people, 400,000 businesses; 2,145 people could not get through to the emergency number {% ref nacma %} |

The three have a pattern. No cable was cut and no mast fell. An error in software or settings hit many central computers at the same moment, so the spares failed with the rest. At Rogers the technicians' own access ran over the network that was down. Some had to be given SIM cards of competitors, and it took 14 hours to find the cause {% ref nrog %}. At Optus more than 100 devices at 14 sites had to be brought back, and for some of them somebody had to go there {% ref nopt %}.

{: .da-bridge}
The register has one more task, and it is the one that makes a phone number work at all.

<h2 id="number" data-rail="Number and roaming">How a number finds a person</h2>

A landline number is a kind of street address. 089 is Munich, the next digits once stood for an exchange in a district, and the last ones for a pair of wires. A mobile number names no place. It names an entry in a register, and the register knows where the phone is today. Follow a call to somebody on holiday.

@@FIG id="radio-number" js="n_number" kind="step by step" title="Anna calls Ben, and Ben is in Lisbon" h="520" caption="Nine steps from the dialled digits to a phone abroad. The number is one of those that the regulator keeps free for films and examples, so it belongs to nobody. Simplified: one transit network is left out. Sources: Bundesnetzagentur for the porting codes, 3GPP for the questions to the register." @@

The digits are read from the left. +49 is Germany. 171 was given to one operator long ago, and until 2002 that settled it. Since then German customers can take their number with them {% ref nmnp %}. So the prefix no longer tells you the network. The operators keep a common list of moved numbers, each with a code for its present network, and every exchange asks its copy before it sends a call on its way {% ref nport %}. That is step four.

A call to a landline ends differently. The gateway passes it to the landline network, which today also carries speech as packets, down to the router in the hall. A call to another country passes one or more carriers in between, companies whose only business is to connect networks.

### Roaming

**Roaming** is the same register used across borders. Abroad, a foreign mast hears your phone and sees from the SIM number which operator you belong to. It asks your home network whether it knows you and will pay. The proof with the secret key runs back to your home register, so the foreign network never sees the key.

Your internet traffic usually takes the long way home. The foreign network carries it through a tunnel to the gateway in your own country, and only there does it meet the internet. This is why German web pages and your bank app behave abroad as they do at home, and why a phone in Thailand feels slow: each round trip crosses half the planet twice. Customers of German operators used 458 million gigabytes abroad in 2025 {% ref cjb %}. In the EU roaming costs customers no extra since 2017 within fair-use limits, and the rules were extended in 2022 {% ref croam %}.

It also works inside one country. The youngest German operator, 1&1, covered 3.0 per cent of the area with its own 4G masts in June 2026 {% ref canb %}. Elsewhere its customers are guests in another network.

{: .da-bridge}
A call needs both people at the same moment. Most of what we send each other does not.

<h2 id="messages" data-rail="Messages">SMS, RCS and the messengers</h2>

The **SMS** is an idea of the 1980s: use the channel that carries paging and call set-up for a few words, whenever it is free. That channel has room for 140 bytes at a time. With 7 bits per letter this makes 160 characters {% ref nown %}. Add one emoji or a Chinese character, and the message switches to 16 bits per sign, which leaves 70 {% ref nsmsw %}. Longer texts are cut and glued together again.

It goes to a message centre, which stores it. If the other phone is off, the centre waits and tries later. No internet is needed, and a number is enough. This is why banks and parcel services still use it, although it is the least private message there is: every operator on the way can read it.

A message in **WhatsApp**, **Signal** or **iMessage** is ordinary internet data, sent to a server of that company. Your phone does not hold a line to each of them. One connection to Apple or Google stays open for all apps, and through it comes a tap on the shoulder: there is something for you at this server. Only then does the app wake and fetch it. The text is locked from phone to phone, **end to end**, so that the company's server passes on a sealed envelope. In most services it can still see who writes to whom and when.

**RCS** is the attempt of the operators and Google to turn the SMS into a messenger, with pictures, receipts and groups, in the phone's own message app. Between an iPhone and an Android phone it was long readable on the way. Since May 2026 Apple and Google have been testing encryption from end to end between them, where both operators support it {% ref nrcs %}.

The habits have changed fast. After 2012 the number of SMS in Germany fell by more than a third in one year, to about 38 billion {% ref nsmsw %}. In 2025 it was 2.9 billion. Messengers carried 914 billion {% ref cjb %}, about 315 for every SMS {% ref nown %}.

{: .da-bridge}
Every step so far has left a trace in somebody's computer. Who may look?

<h2 id="listening" data-rail="Who can listen">Who can listen, and who knows where you are?</h2>

Two questions are often mixed up. One is about the **content**, what you say or write. The other is about the **traffic data**: who, when, how long, from which cell. The content is well protected today. The traffic data cannot be hidden from the network, because the network needs it to work.

| On this stretch | Is it locked? | Who could still read the content |
|---|---|---|
| Phone to mast | yes; for the ciphers of 4G and 5G no practical break is known | somebody on the air sees only noise |
| Mast to core | the standard offers a cipher and leaves its use to the operator {% ref c501 %} | the operator |
| In the core | ordinary calls and SMS are open here | the operator, and the police with a court order |
| Messenger with end-to-end encryption, web page with a lock | locked through all of this | the other person or the web site; the operator sees only with whom you exchange data |

### The gap in 2G

The second generation has two faults that cannot be repaired. Its first cipher was broken by researchers in the 2000s {% ref na51 %}. And only the phone has to prove itself, the network does not {% ref nimsiw %}. So a box that pretends to be a mast can make phones nearby register with it, if they accept 2G.

Police own such boxes, called **IMSI catchers** after the subscriber number they collect. They serve to find a phone whose number is unknown or to locate a known one. The German federal police used them 15 times in the second half of 2025 {% ref nimsi %}. Criminals use a cousin, the **SMS blaster**. It sits in a car, draws phones in the street into 2G and sends each a false message from the "bank". No operator sees these messages, so no spam filter stops them. A man was jailed in London for it in June 2026 {% ref nblast %}, and Switzerland had its first case in 2025 {% ref nblast2 %}. What helps is simple: newer Android phones have a switch that forbids 2G, and a text that asks for a code or a password is false, whatever name stands above it.

### What is stored, and what the police may ask

Telekom says that it keeps time, length, number and, for mobile calls, the cell, for up to 80 days where the bill needs it and for at most 7 days with a flat rate that lists no single calls. It stores no content {% ref nstore %}. In Germany the authorities can ask three very different things.

**Whose number is this?** An automatic system answers for 135 authorities, without a judge. It was used about 35 million times in 2025, twice as often as five years before {% ref nnp %}.

**What was said?** Listening in as a rule needs a judge and always a suspicion of a serious offence. In 2024 there were 13,780 first orders in 5,538 cases {% ref ntkue %}.

**Who was there?** In a **cell query** (Funkzellenabfrage) the operator hands over every number that was active in one cell in a certain time, for instance around a burglary. Almost all of them belong to people who have nothing to do with it. A judge must agree {% ref n100g %}. In January 2024 the Federal Court of Justice narrowed it to especially serious offences {% ref nbgh %}.

@@FIG id="radio-cell-queries" js="n_charts:cells" kind="chart" title="Cell queries ordered by courts" h="300" caption="First orders a year in Germany under section 100g (3) of the code of criminal procedure. The statistics count orders and not the people in the cell, whose number nobody publishes. Source: Bundesamt für Justiz, tables for 2019 to 2024." @@

On 18 December 2026 the Bundestag passed a law that opens the cell query to more offences again and obliges internet providers to keep for three months who had which address {% ref nip %}. On a mobile network the address alone names nobody, because thousands share it at the same moment. The line in the gateway's table would be needed as well. At the turn of the year the duty had not begun.

### How exactly the network knows where you are

In rising order of precision:

1. **The area.** For a sleeping phone the network knows only the group of cells. The police can send a **silent SMS**, which the phone answers without showing it. Then the cell is known. The federal police sent 6,605 in half a year {% ref nimsi %}.
2. **The cell.** The network knows which sector serves an active phone. That is a wedge of some hundred metres in town and several kilometres in the country.
3. **The echo time.** Phones further away must send slightly earlier, so that all bursts arrive in step. The mast tells each phone how much. In 4G one step is 0.52 microseconds there and back, which is 78 metres {% ref cown c211 %}.
4. **Several masts.** With distances to three masts one can work out a point.
5. **The phone itself.** [Satellite navigation](#gps) and the [names of nearby Wi-Fi networks](#phone-position) give a few metres. The network does not see this unless the phone sends it. Apps do see it, if you allow them.

### 112, and the warning that needs no number

An **emergency call** gets priority and may use any network that can be received, including those of other operators. In Germany a SIM card must be in the phone, a rule since 2009 {% ref c112 %}. On a call to 112, modern phones switch on their positioning and send the result by a hidden text message. The system is called AML. Since 2024 all 234 German control centres can use it {% ref caml %}. It does not work when the call goes through a foreign network because your own is missing there {% ref caml %}.

**Cell broadcast** turns the principle round. One mast sends one message, and every phone in the cell shows it, as with a radio station. No list of numbers is needed, nobody learns who received it, and a crowded cell does not slow it down. Germany introduced it on 23 February 2023 {% ref ccb %}.

{: .da-bridge}
The gap in 2G was closed by building a new network. That has happened about every ten years.

<h2 id="generations" data-rail="1G to 6G">From car phones to 6G</h2>

The first German mobile network, the **A-Netz** of 1958, had operators who connected each call by hand, and a transmitter that sat in the boot of the car. At its peak in 1971 it had 10,784 customers. It was so crowded that in 1972 the post office raised the monthly fee from 65 to 270 marks to keep people out {% ref nanet %}. At the end of 2025 people in Germany used 106 million SIM cards {% ref cjb %}, more than one each. Registered were twice as many, 214 million {% ref csim %}. Of the others 86 million sat in machines {% ref cjb %}, and some 22 million were not used at all {% ref nown %}.

@@FIG id="radio-subscribers" js="n_charts:subscribers" kind="chart" title="From ten thousand to a hundred million" h="420" caption="The first scale shows the early years, the ordinary one the rush around 2000 and the gap since 2010 between all registered cards and those in use without machines. Before 2010 only registered cards were counted. For the B-Netz of 1972 to 1994 there are no yearly numbers here. Sources: World Bank with data of the ITU (1985 to 2001, and cards in use since 2010); Bundesnetzagentur (registered cards, 2002 to 2025); Wikipedia for the A-Netz." @@

A **generation** is a set of rules for how phone and mast speak. They are written by the **3GPP**, a body in which the makers and operators of the whole world sit. A new one needs new phones and new equipment, so the old one runs alongside for years.

@@FIG id="radio-generations" js="charts30:generations" kind="compare" title="What each generation changed" h="330" caption="Choose a generation. The bar shows the width of one channel on a logarithmic scale, the bandwidth on which everything else rests. Start and end are for Germany. Sources: C-Netz, D-Netz and LTE articles in Wikipedia; 3GPP; Bundesnetzagentur; ComputerBase." @@

### Where a gigabit comes from

"Up to 1.7 gigabits a second" can be worked out by hand, from a few numbers in the standard {% ref n306 %}. A 5G channel of 100 megahertz at 3.6 gigahertz holds 273 tiles side by side, each with 12 narrow lanes, and every lane carries 28,000 [symbols](#symbols) a second. That makes 92 million symbols. Each carries 8 bits if the signal is excellent. Four **layers**, separate streams from several antennas, multiply it by four. Then come the deductions: repair bits, the network's own signals, and the quarter of the time in which the phones are allowed to speak.

@@FIG id="radio-gigabit" js="n_calc" kind="try it" title="The sum behind the brochure" h="440" caption="Start with the brochure, then choose an ordinary day. Every line multiplies the one above. 273 tiles and the 14 per cent for the network's own signals are from the standard; three quarters of the time for the downlink is an assumption that fits common settings at 3.6 GHz. Sources: 3GPP TS 38.306 and 38.101-1; own calculation." @@

On the ordinary day of this model, with two layers, a good signal and six people sharing, 85 megabits a second are left, 5 per cent of the brochure {% ref nown %}. Every factor in the brochure is possible, and they almost never meet.

What do people measure? In the first half of 2026 the middle value of all Speedtest results on phones was 263 megabits a second at Telekom, 71 at Vodafone, 53 at O2 and 48 at 1&1 {% ref nookla %}. The large contracts of Telekom and Vodafone state an estimated maximum of 300 {% ref ntk nvf %}.

@@FIG id="radio-speeds" js="n_charts:speeds" kind="chart" title="Promised and measured" h="300" caption="Median download speed in megabits a second, first half of 2026, 3.6 million tests in all. The top bar, at 300, is the estimated maximum in the product sheets of large contracts at Telekom and Vodafone. Only people who start a test are counted, and cheaper contracts are often limited. Sources: Ookla, Telekom, Vodafone." @@

The regulator runs its own test and is cautious with it. In the year to September 2025 it counted 766,838 valid mobile measurements. It publishes no middle value, because people who measure are no fair sample {% ref nbbm %}. It does say that 5G gave clearly higher speeds than 4G, and that a landline answers faster than both.

### What 5G is, and what it still owes

**5G** is often a mixture. Most sites called 5G share their frequencies with 4G (82 per cent of 5G-capable base stations at the end of 2025), and many still lean on the 4G core {% ref cjb %}. **Standalone** means that the core is 5G too. Only then do the promised short delays and reserved lanes, called **slices**, become possible. A slice is a part of the network with its own guarantees. Telekom uses one for gamers and one for live television pictures {% ref nslice %}.

The gain in delay is small so far. In German tests at the end of 2025 the median round trip was 33 milliseconds with the new core and 37 without. Only 2.8 per cent of Europe's 5G tests ran on a standalone network at all, against 29.9 per cent in North America {% ref nsa %}. Worldwide almost 100 of 390 operators with 5G had launched it by November 2026 {% ref cemr %}.

**6G** is being written now. The ITU, the UN body for radio, gave it a list of 15 abilities in 2023. Among them are peak rates of 50 to 200 gigabits a second as examples, and two that are new in kind: the network should notice objects by their echoes, as [a radar](#radar) does, and have room for computing {% ref n6g %}. The first set of specifications is due at the end of 2028 {% ref c6g %}, and first networks are expected around 2030. Ericsson, which wants to sell them, forecasts 590 million 6G subscriptions by the end of 2032 {% ref cemr %}.

### Why old networks are switched off

Frequencies used by an old network are missing in the new one. Telekom and Vodafone ended **3G** on 30 June 2021, O2 by the end of that year {% ref c3g %}. Hardly anybody noticed, because 4G was already better.

**2G** is harder. It is older, but it is the network of last resort and of machines. Telekom plans to end it on 30 June 2028, Vodafone by the end of September 2028, with critical machines served until the end of 2030, and O2 by the end of 2028 {% ref c2g %}. Affected are:

- old mobile phones, and some newer ones that can use 4G for data but not for calls,
- emergency phones in lifts, alarm systems, older meters,
- **eCall**, the automatic emergency call built into cars, where it uses 2G or 3G. It will fall silent. The car remains legal and passes its inspection {% ref c2g %}.

{: .da-bridge}
Lifts and cars are a reminder that people are no longer the only ones on the air.

<h2 id="other-networks" data-rail="Other networks">The networks beside the public ones</h2>

**Machines** have been joining the network faster than people. At the end of 2025 there were 86.1 million SIM cards in German networks that belong to cars, meters, card terminals and sensors, after 62.8 million two years before {% ref cjb %}. Two small relatives of 4G were made for them. **NB-IoT** uses a channel only one tile wide {% ref c211 %} and repeats each message many times, so that a water meter in a cellar gets through with a battery that lasts for years. **LTE-M** is somewhat faster and can move from mast to mast, which suits a parcel tracker.

Some users build a network of their own, because the public one is too crowded or too fragile for them.

| Network | For whom | Size | Why it is separate |
|---|---|---|---|
| BOS digital radio (TETRA) | police, fire brigades, ambulances | more than 5,000 base stations, 99.2 per cent of the area {% ref bhib %}; over a million devices in 2021 {% ref nbos %} | calls to a whole group at the press of a button, phones that reach each other without a mast |
| GSM-R | railway | along the tracks | the driver, the signal box and the train control speak over it |
| Campus networks (5G) | factories, airports, universities, clinics | 484 licences at 3.7 to 3.8 GHz by November 2025 {% ref ncampus %} | guaranteed air for robots and vehicles, data stays on the site |
| 450 MHz network | electricity, gas and water suppliers | 1,000 sites, about 90 per cent of the area in October 2025 {% ref n450 %} | runs 72 hours without mains power, so it can help to bring the power back |

The railway's network shows what hangs on such a thing. In the night of 23 to 24 June 2026 GSM-R failed, and train traffic in the whole country was stopped for about two hours {% ref nzdf %}. 2,586 trains were affected {% ref nbahn %}. A switch had been replaced, a software error followed, and the twin system that should have taken over did not do so by itself {% ref nvde %}. It is the same pattern as in the three failures of the core. GSM-R is a child of 2G. Its successor, FRMCS, is built on 5G. Test lines started in 2026, the main corridors are planned for 2028 to 2032 and the whole country by 2035 {% ref nvde %}.

{: .da-bridge}
Public or private, all these networks end in the same piece of equipment, a pole with antennas on it. The next part takes one apart.
