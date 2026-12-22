---
layout: default
title: The machine that eats the ground. Tunnel boring machines, taken apart, driven and paid for
description: Tunnel boring machines in one long read. A machine you can take apart step by step and rebuild in 3D (type, diameter, cutterhead, lining), how discs break granite, how the face is held against soil and water, how a ring is built, why boring faster hardly helps, what went wrong in Seattle and Rastatt, and the business behind it. Who builds the machines, who died, what one costs, what a kilometre costs, why China overtook Germany, and what all of this earns
date: 2026-12-22
tags: [engineering, tunnels, machines, infrastructure, economics, business, data, 3D]
image: /assets/blog-thumbs/tunnel-boring-machine-2.webp
categories: [long-read]
read_time: 100 # the word count does not include the interactive figures
---
<article class="da tba" markdown="1" data-stations="off" data-brand="Tunnel boring machines" data-brand-sub="technology and business · a long read" data-rail="parts" data-contact="https://www.linkedin.com/in/niklas-abraham-05983b247">

<p class="da-eyebrow">Blog · Long read · engineering, geology, industry, economics · 31 interactive figures, 7 of them in 3D</p>
<h1 class="da-title">The machine that eats the ground</h1>
<p class="da-lede">A tunnel boring machine is a steel cylinder as wide as a house that crawls through the earth, holds up a city with mud, and leaves a finished tunnel behind it. It costs between five and eighty million dollars and is built for one job. After that it goes back to its maker, stays in the ground, or waits for a second tunnel. This article takes one apart, lets you change every part of it, shows how each step works and what limits it, and then follows the money: who makes these machines, who buys them, what they cost, what a tunnel costs, and who earns anything.</p>
<p class="da-meta">Written by an AI, published by Niklas Abraham · 22 December 2026 · about 100 minutes · data and news to 22 December 2026</p>

<div class="da-note ai-note" markdown="1">
**This article was written by an AI.** I wanted to understand these machines properly, the engineering and the business, so I asked Claude (an AI model from Anthropic) to research, write and code this article to help me learn more. The machines in 3D are schematic models made from code for this article, not makers' drawings. The physics figures compute live from published formulas. Every number in the text carries a tag such as {% include tbm-ref.html k="daub-face" %} that leads to the [reference list](#sources), where "snippet" marks a source of which only a search summary was seen, and "estimate" a number computed here. What the article cannot know is listed [near the end](#limits).
</div>

<figure class="tb-hero"><img src="{{ '/assets/tbm-article/machine.webp' | relative_url }}" width="1600" height="640" alt="A tunnel boring machine in a cut block of ground below a row of houses, its shield cut open: green cutterhead at the left with a person beside it, blue motors, thrust cylinders, the yellow screw conveyor, the orange segment erector, and the back-up gantries in the finished concrete tunnel"><figcaption>The whole machine, 7.1 m across, with the front half of its skin and of the tunnel lining taken away. The person at the cutterhead is 1.75 m tall. Rendered from the 3D model of this article; the depth and the houses are not to scale. <a href="#machine">Further down</a> you can turn it, change it and step through it.</figcaption></figure>

**The question.** How do you push a hole ten metres wide through wet sand under a living city, and why does a company survive that sells perhaps a few dozen such machines a year, each to a customer who will need it once? The two halves belong together. The machine is expensive because the ground is different everywhere; the business is strange because the machine is.

Three parts answer it: the machine, how it works, and the business. Every figure can be played with, and most of the machines can be rebuilt.

<nav class="da-toc tb-toc" markdown="0">
<span class="lbl">Contents</span>
<span class="grp">The machine</span>
<ol>
<li value="1"><a href="#hole">A hole that wants to close</a></li>
<li value="2"><a href="#machine">The machine, taken apart</a></li>
<li value="3"><a href="#types">Four machines for four kinds of ground</a></li>
<li value="4"><a href="#ground">Choosing the machine for the ground</a></li>
</ol>
<span class="grp">How it works</span>
<ol>
<li value="5"><a href="#head">The cutterhead</a></li>
<li value="6"><a href="#disc">How a wheel breaks granite</a></li>
<li value="7"><a href="#sum">Adding up the tracks</a></li>
<li value="8"><a href="#drive">The drive and its bearing</a></li>
<li value="9"><a href="#face">Holding the face</a></li>
<li value="10"><a href="#screw">You drive</a></li>
<li value="11"><a href="#thrust">What the jacks push against</a></li>
<li value="12"><a href="#ring">Building a ring</a></li>
<li value="13"><a href="#settle">The city above</a></li>
<li value="14"><a href="#cycle">A day in the tunnel</a></li>
<li value="15"><a href="#people">People in the chamber</a></li>
<li value="16"><a href="#launch">Starting and arriving</a></li>
<li value="17"><a href="#wrong">When it goes wrong</a></li>
</ol>
<span class="grp">The business</span>
<ol>
<li value="18"><a href="#makers">Fifteen names, and three that publish</a></li>
<li value="19"><a href="#history">Why good engineers went broke</a></li>
<li value="20"><a href="#china">How China overtook</a></li>
<li value="21"><a href="#order">An order is a project</a></li>
<li value="22"><a href="#price">What does one cost?</a></li>
<li value="23"><a href="#bill">Seven per cent</a></li>
<li value="24"><a href="#blast">Machine or dynamite</a></li>
<li value="25"><a href="#perkm">The same hole at eight times the price</a></li>
<li value="26"><a href="#risk">Who pays when the ground is different</a></li>
<li value="27"><a href="#trade">A machine becomes a weapon of trade</a></li>
<li value="28"><a href="#india">India, the customer everybody wants</a></li>
<li value="29"><a href="#boringco">The Boring Company, promise and record</a></li>
<li value="30"><a href="#earn">Who earns anything?</a></li>
</ol>
<span class="grp">Limits and sources</span>
<ol>
<li value="31"><a href="#limits">What this article cannot tell you</a></li>
<li value="32"><a href="#sources">Sources</a></li>
</ol>
</nav>

<p class="da-part">Part I<strong>The machine</strong></p>

<h2 id="hole" data-rail="Why a hole closes"><span class="num">01</span>A hole that wants to close</h2>

Digging a hole through the ground is the easy half of tunnelling. The hard half is that the ground does not want the hole. Twenty metres below a city street every square metre of soil carries about forty tonnes, and below the water table the pores between the grains are full of water at two atmospheres. Take some of the soil away and both the grains and the water start moving into the gap. In soft ground the face of an open tunnel can stand for hours, minutes, or not at all.

The old answer was to be quick, to dig in small pieces and to prop each piece with timber. The new answer began in January 1818, when Marc Isambard Brunel patented a shield, an iron frame that holds the ground while people dig from inside it {% include tbm-ref.html k="wiki-shield" %}. It is pushed forward by jacks that press against the finished lining behind it. That idea has survived two centuries: **a steel box carries the ground for a few metres, the digging happens at its front, the lining is built inside its tail, and the box pushes itself off the lining it has just built.** A tunnel boring machine is Brunel's shield with a motorised face, a way to hold back water, and a factory in tow.

So there are five jobs, and the whole machine can be read as five answers:

1. **Cut** the ground over the full circle.
2. **Hold** the face so that it neither falls in nor heaves up.
3. **Remove** what was cut, without losing the pressure that holds the face.
4. **Line** the hole before the ground notices.
5. **Push and steer** many hundreds of tonnes of machine to within centimetres of a line on a plan.

{: .da-bridge}
The best way to see who does what is to take one apart.

<h2 id="machine" data-rail="Taken apart"><span class="num">02</span>The machine, taken apart</h2>

The model below is built from code, part by part, in real metres. Its main dimensions follow the 7.1 metre earth pressure machines of Crossrail in London {% include tbm-ref.html k="crossrail-ice" %}; the details are chosen for the drawing. **You can change it**: pick another type, make it three metres wide or seventeen, open or close the cutterhead, add jacks, change the ring. Then press play, or step through it from the face to the tail. Every step pulls one assembly out of the machine, lights it up and opens its data sheet.

{% include tbm.html kind="d3:machine" title="A tunnel boring machine, <em>step by step</em>" caption="Drag to turn, pinch or scroll to zoom, tap a part for its sheet. The sheet gives typical numbers for the diameter you have set; they are rules of thumb, not data of one product. The machine you build can be downloaded as a GLB or STL file and opened in Blender or printed. Schematic model of this article." wide=1 %}

Three things are worth looking for. The first is how **short** the machine proper is. The shield, everything that touches the ground, is about as long as it is wide. The hundred metres behind it are a train of gantries that carry transformers, pumps, grout, segments and the people. The second is how **empty** the middle is: the drive sits in a ring around the edge of the bulkhead, because the centre is needed for the screw or the pipes, and for a person to crawl through. The third is that **every moving thing is doubled by a seal**. In front of the bulkhead is mud under pressure, behind it is a workshop with electric light. Most of the engineering, and most of the disasters, are in the seals.

{: .da-bridge}
That is one machine. There are several families, and the ground decides between them.

<h2 id="types" data-rail="Four machine types"><span class="num">03</span>Four machines for four kinds of ground</h2>

{% include tbm.html kind="d3:types" title="The families, <em>cut open</em>" caption="Switch between the types. The coloured path is the way of the excavated ground: through a screw, through a pipe, or over a muck ring onto a belt. Schematic model of this article." wide=1 %}

**The gripper machine** is for hard rock that stands by itself. It has no closed shield and builds no concrete ring. Two hydraulic shoes press sideways against the rock, the main beam pushes the cutterhead forward from there, and when the stroke is used up the machine stands on its rear legs, pulls the shoes in and moves them up {% include tbm-ref.html k="daub-sel" %}. The rock is held with bolts, mesh, steel arches and sprayed concrete, only where it needs it. Herrenknecht lists its gripper machines from 3 to 12.5 metres {% include tbm-ref.html k="hk-grip" %}.

**The double shield** is a gripper machine inside a telescope. The rear shield clamps itself to the rock, the front shield bores, and **meanwhile** the segments are set in the tail. Boring and building at the same time is what makes it fast. If the rock is too weak to clamp to, it closes the telescope and pushes off its own ring like a normal shield {% include tbm-ref.html k="daub-sel" %}.

**The earth pressure balance machine**, EPB, is for clay, silt and fine sand. It uses the soil itself as the support. The chamber behind the cutterhead stays full of the soil just dug, kneaded into a paste, and a screw conveyor lets out only as much as comes in. The pressure falls along the screw, by friction, from the pressure of the chamber to that of the tunnel {% include tbm-ref.html k="daub-sel" %}. This is the standard machine for metros.

**The slurry machine** is for gravel and sand under water, and for very large diameters. The chamber is full of bentonite, a clay suspension. It seals the face with a skin of clay particles, presses on it, and carries the cuttings away through a pipe to a separation plant at the surface. In the version Herrenknecht calls Mixshield an air cushion behind a submerged wall sets the pressure {% include tbm-ref.html k="hk-mix" %}: air is springy, so a burst of water or a stopped pump moves the pressure only a little.

Between them sit the hybrids. **Variable density** machines have a screw and a slurry circuit, and can thicken or thin the support while they drive {% include tbm-ref.html k="daub-sel" %}. Five of the twelve HS2 machines on Herrenknecht's list are of this kind {% include tbm-ref.html k="hk-hs2" %}.

{: .da-bridge}
Which one do you order? The German tunnelling committee has written the answer down as a table, and the table can be played with.

<h2 id="ground" data-rail="Which for which ground"><span class="num">04</span>Choosing the machine for the ground</h2>

The ground is sampled every few dozen metres along the route and described by a handful of numbers. For soil the important ones are the share of **fines** (grains below 0.06 millimetres), which decides whether it makes a paste, and the **permeability**, which decides whether water and slurry run through it. For rock they are strength, how broken it is, how much water flows in, and how much quartz is there to grind the tools away.

{% include tbm.html kind="phys:ground" title="Which machine for <em>this ground</em>?" caption="Set the ground, read the verdict. Symbols after the application tables of DAUB (2025, appendix 3): full circle, main field; half circle, extended field; empty circle, limited; cross, not recommended. The presets are my typical guesses for such ground, not survey data. In DAUB's EPB table two cells are split between two grades; the more cautious one is used." %}

Try London clay, then Munich gravel, and the first choice changes from the earth pressure machine to the slurry machine. In clay there is nothing for a slurry to seal, and separating clay from bentonite is slow and expensive. In gravel there is nothing to make a paste from, and water shoots through the screw. The border between the two is not fixed: foam, polymers and bentonite injected at the face make a sandy soil behave like a richer one, and push the earth pressure machine into ground that used to need slurry {% include tbm-ref.html k="hk-epb" %}. The price is a muck full of additives, whose disposal has to be planned {% include tbm-ref.html k="daub-sel" %}.

{: .da-bridge}
With the type chosen, start at the front.

<p class="da-part">Part II<strong>How it works</strong></p>

<h2 id="head" data-rail="The cutterhead"><span class="num">05</span>The cutterhead</h2>

The disc at the front has to do contradictory things. It must be open, to let the ground through, and closed, to support the face when the machine stands still. It must carry tools on every radius, and leave room for people to reach them from behind. It must be stiff enough to pass the whole thrust to the tools.

{% include tbm.html kind="d3:cutterhead" title="Design <em>a cutterhead</em>" caption="Pick a ground or set the values yourself. The circles are the tracks the tools draw on the face in one turn. In soft ground, scrapers on wide-open spokes peel the soil; in rock, discs on a nearly closed plate crush it. Schematic model of this article." wide=1 %}

**How fast may it turn?** A tool at radius $$r$$ travels $$2\pi r$$ per turn, so the outermost ones, the **gauge cutters**, run fastest. In rock each tool is a wheel on its own small bearing, and that bearing sets the limit: about 2.75 metres a second for a 17-inch disc, 3.3 for a 19-inch one {% include tbm-ref.html k="rostami2017" %}. At its limit a 17-inch disc spins 122 times a minute while it carries up to 25 tonnes {% include tbm-ref.html k="est-tech" %}. For a head of diameter $$D$$ the limit $$v_L$$ means

$$
n_{\max} = \frac{v_L}{\pi D}
$$

*Sissi*, one of the Gotthard machines, had a 9.43 metre head and turned at 6 revolutions a minute {% include tbm-ref.html k="hk-sissi" %}. That is 3.0 metres a second at the rim, between the two limits {% include tbm-ref.html k="est-tech" %}. A head twice as wide must turn half as fast, and at the same depth of cut per turn it advances half as fast. The rock it removes per hour still doubles, because the face is four times as large.

{: .da-bridge}
In soil a tool is a blade. In rock it is something stranger: a wheel that cuts without an edge.

<h2 id="disc" data-rail="Breaking rock"><span class="num">06</span>How a wheel breaks granite</h2>

A disc cutter is a steel ring 43 to 50 centimetres across (the trade says 17 to 20 inches) with a blunt rim about two centimetres wide, free to roll on its own bearing. Nothing drives it. The head presses it on the rock and carries it round.

**Crushing.** At 5 millimetres of penetration the rim touches the rock over 47 by 19 millimetres, less than a matchbox. The model below puts 213 kilonewtons on that patch, the weight of 22 tonnes, or 240 MPa on average {% include tbm-ref.html k="est-tech" %}. That is more than granite can bear, but the rock around the patch holds it in place, so it cannot fly apart. It turns into a pocket of hard-pressed powder.

**Cracking.** The pocket now acts like a fluid under pressure. It pushes outwards, and the rock around it is stretched along the circumference, as the wall of a pressurised pipe is. In an elastic body this tension falls with the square of the distance:

$$
\sigma_\theta(x) \approx P\left(\frac{a}{x}\right)^2 \quad\Rightarrow\quad x_{\text{crack}} \approx a\sqrt{\frac{P}{\sigma_t}}
$$

Rock is about ten to twenty times weaker in tension than in compression. With $$P$$ = 240 MPa, a pocket of radius $$a$$ = 9.5 millimetres (half the rim) and a tensile strength $$\sigma_t$$ of 10 MPa, the tension beats the rock out to about 47 millimetres {% include tbm-ref.html k="est-tech" %}. This is an estimate of size and no more, but the idea is the standard one: a crushed zone under nearly equal pressure from all sides, and tensile cracks that start at its edge {% include tbm-ref.html k="gong2006" %}.

**Chipping.** Some cracks go down and are wasted. Others run sideways, nearly parallel to the surface. When one of them meets the groove of the neighbouring track, a flat **chip** as long as a hand springs off. The estimate gives a crack about half of the 75 to 100 millimetres that designers leave between tracks {% include tbm-ref.html k="rostami2017" %}, so cracks from both sides can meet.

{% include tbm.html kind="phys:disc" title="Discs, cracks and <em>the force they need</em>" caption="Top left: the wheel from the side. The push on the axle and the drag are the two parts of one force, which comes from the contact arc and passes through the axle. Top right: the same wheel seen along its track, between the grooves its neighbours have cut. Below: push on one disc by the Rostami (CSM) equation as printed in Zhou et al. (2023), for a 432 mm disc with a 19 mm rim. Rock strengths are typical values. Whether the cracks meet is decided here by a rule of thumb (spacing 6 to 20 times the penetration), not by a fracture calculation." wide=1 %}

**Spacing.** The useful measure is the **specific energy**, the work spent per cubic metre of rock. Tracks too close together grind to powder what could have come off as a chip. Tracks too far apart leave a ridge, because the cracks end before they meet. In between lies a minimum, typically at a spacing of 10 to 20 times the penetration; values from 6 to 40 have been reported {% include tbm-ref.html k="rostami2017" %}. In one set of laboratory cuts in granite of 174 MPa it lay near 10 {% include tbm-ref.html k="gong2006" %}. The spacing is welded into the head, so the driver looks for the minimum with the only thing left, the penetration.

The force on one cutter follows from the pressure in the crushed zone:

$$
F = P^0\,\varphi\,r\,T, \qquad P^0 = 2.12\,\sqrt[3]{\frac{S\,\sigma_c^2\,\sigma_t}{\varphi\sqrt{r\,T}}}, \qquad \cos\varphi = \frac{r-p}{r}
$$

Here $$r$$ is the radius of the disc, $$T$$ the width of its rim, $$\varphi$$ the angle of the contact arc, $$S$$ the spacing of the tracks, $$p$$ the penetration per turn, and $$\sigma_c$$ and $$\sigma_t$$ the compressive and tensile strength of the rock {% include tbm-ref.html k="zhou2023" %}. Twice the penetration needs only a quarter more force, once the rock chips at all. Below a critical force it does not: the disc makes powder and gets nowhere {% include tbm-ref.html k="gong2006" %}. So a rock machine works close to what its discs can carry, about 250 kilonewtons for 17 inches and 310 for 19 {% include tbm-ref.html k="rostami2017" %}.

**Why a wheel.** The rock pushes back along the contact arc, which lies in front of the axle. A free wheel can take no torque, so the sum of these pushes must pass through the axle, tilted backwards by half the arc angle. Its two parts are the **normal force** $$F_n$$, which the thrust jacks supply, and the **rolling force** $$F_r$$, which the motors supply:

$$
\frac{F_r}{F_n} = \tan\frac{\varphi}{2} \approx \sqrt{\frac{p}{d}}
$$

With 5 millimetres of penetration and a disc of 432 the ratio is 0.11: 213 kilonewtons of push, 23 of pull {% include tbm-ref.html k="est-tech" %}. The strength of the rock has dropped out; only geometry is left. A third force acts sideways, irregularly, and is largest when a chip breaks {% include tbm-ref.html k="gong2006" %}. It does no work, but the ring and the bearing feel it.

{: .da-bridge}
One wheel is understood. A head carries sixty, each on its own circle, and the machine has to be designed for the sum.

<h2 id="sum"><span class="num">07</span>Adding up the tracks</h2>

All cutters move forward together, so all bite about equally deep and need about the same force. The thrust is then the force on one of them times their number. For the torque each rolling force counts with its lever arm, and the power follows from the speed:

$$
F = \sum_i F_{n,i}, \qquad M = \sum_i r_i\,F_{r,i}, \qquad P = 2\pi n\,M
$$

{% include tbm.html kind="phys:head" title="Sixty wheels, <em>one sum</em>" caption="The head from the front, turning in real time. The tail behind each disc is the way it has rolled in the last half second; the gold arrow is the drag on the chosen disc, the dark line its lever arm. Tap a disc or a point in the plots. Force on each disc by the Rostami equation as in the figure before; one disc per track, 80 mm apart on the flat face, closer and tilted at the rounded edge. Speed and load limits after Rostami and Chang (2017). The positions of the discs on their circles are drawn, not taken from a real head." wide=1 %}

For a 9.4 metre head in granite, 5 millimetres deep, the sum is 12.6 meganewtons of thrust, 3.3 meganewton metres of torque and 1.9 megawatts {% include tbm-ref.html k="est-tech" %}. *Sissi*, a machine of that size with 66 discs, was built for 2,500 tonnes (24.5 meganewtons), more than 6 meganewton metres and 3.5 megawatts {% include tbm-ref.html k="hk-sissi" %}. The model asks for about half, which leaves room for harder rock and blunt discs. The torque curve in the figure bends upwards: the outer half of the radius supplies three quarters of it.

**How good is this?** On a 6.98 metre machine under Qingdao, in granite of 62.5 MPa, the discs were measured to need 7,005 kN and 1,598 kNm. The paper that prints the formula calculated 7,575 and 1,726 {% include tbm-ref.html k="zhou2023" %}; my head, with its own guess of the layout, gives 5,720 and 1,256, a fifth too low {% include tbm-ref.html k="est-tech" %}. Another record is less kind. An 8.5 metre machine in Chinese granite of 95 MPa, cutting 7 millimetres deep, ran with 2,600 kNm and 17,900 kN {% include tbm-ref.html k="liu2024" %}. The model has 2,360 for the torque, but only half of the thrust {% include tbm-ref.html k="est-tech" %}. Part of the gap must be friction of the machine itself, which the jacks also have to overcome, and rings that are no longer sharp.

**Where the energy goes.** In Qingdao a cubic metre of rock cost 40.6 megajoules {% include tbm-ref.html k="zhou2023" %}. The push, although it is the larger force by far, moves only 6.5 millimetres per turn, and did less than half a per cent of that work. Turning did the rest {% include tbm-ref.html k="est-tech" %}. Now compare with the strength, for a megajoule per cubic metre is the same unit as a megapascal: 40.6 against 62.5. In the 8.5 metre record eleven of twelve sections lie between 31 and 45 megajoules, at strengths from 35 to 95 MPa {% include tbm-ref.html k="liu2024" %}. Per cubic metre, a good head spends roughly half of the rock's compressive strength, more in weak rock.

That is a great deal. A cube of the Qingdao granite, pressed until it breaks, has stored only 0.07 megajoules per cubic metre, $$\sigma_c^2/2E$$ {% include tbm-ref.html k="est-tech" %}. The new surfaces of the chips cost almost nothing either: in a laboratory scratch test on dolomite, the work up to one chip was 0.72 joules and the crack that freed it took about a thousandth of a joule. Most of the work went into powder and flakes; an older estimate quoted there gives new surfaces 2 to 3 per cent of the energy in hard rock, and heat most of the rest {% include tbm-ref.html k="zhang2022" %}. If all 40.6 megajoules stay in the muck, it leaves the face about 19 degrees warmer {% include tbm-ref.html k="est-tech" %}. Large chips are therefore the sign of a head that works well: **the powder is what costs.**

**Wear.** A disc 4 metres from the centre, cutting 7 millimetres a turn, rolls 3.6 kilometres for every metre of tunnel {% include tbm-ref.html k="est-tech" %}. One 8.53 metre machine in north-eastern China used up 1,479 discs on 3,614 metres of granite and gneiss, one every two and a half metres. With better steel on the most heavily loaded positions it used 543 on the next 3,710 {% include tbm-ref.html k="smading2017" %}. The outer ones go first. In the 8.5 metre record each gauge position needed 50 new rings, each position on the flat face 15 {% include tbm-ref.html k="liu2024" %}. Three things add up there. They roll the longest way. They plough through the pile of broken rock at the bottom of the face {% include tbm-ref.html k="rostami2017" %}. And they define the diameter of the hole: a face ring may lose 35 millimetres before it is changed, the last gauge rings only 12 {% include tbm-ref.html k="liu2024" %}.

{: .da-bridge}
All of this torque has to come through one bearing. In soft ground there are few wheels to turn, and still the torque is larger.

<h2 id="drive" data-rail="Drive and bearing"><span class="num">08</span>The drive and its bearing</h2>

{% include tbm.html kind="d3:drive" title="Main bearing, ring gear, <em>pinions</em>" caption="Electric or hydraulic motors sit in a circle, each with a small gearwheel on the large ring gear. Add motors, watch the ratio, pull the drive apart. Schematic model of this article." wide=1 %}

The head is carried by one bearing, and everything the machine does passes through it: the thrust forward, the weight of the head downward, the tilt when one side of the face is harder than the other. It is a **three-row roller bearing**. One row takes the thrust, one the pull backwards, one the radial load. The maker Rothe Erde, whose bearings sit in more than 2,000 machines, supplies them from under 2 to nearly 10 metres across in one piece, and in segments up to 18 metres {% include tbm-ref.html k="rothe" %}. SKF calls it the most critical bearing of the machine, always a custom design. Several lip seals in a row, with grease pumped between them, keep mud and water out for the whole length of the drive, because a machine that has started has no reverse gear {% include tbm-ref.html k="skf" %}.

**A soft-ground head is a different machine.** Its scrapers peel the soil off like a plane, and that is the cheap part. For a 9.4 metre earth pressure machine in Mashhad, engineers broke a torque of about 10,600 kNm into its parts. Breaking the soil itself took 138 of them. The tips of the tools, dragged over the face under load, took 2,300. Most of the rest is mud rubbing on steel: on the front of the plate 2,830, on its back 1,410, on its rim 1,930, and 1,390 where the soil in the openings shears against the soil outside {% include tbm-ref.html k="farrokh2025" %}. The head is a large friction brake that happens to dig.

Friction explains the scaling. A pressure $$\sigma$$ and a friction coefficient $$\mu$$ on a full disc give

$$
M = \int_0^{D/2} \mu\sigma\; r\; 2\pi r\,dr = \frac{\pi}{12}\,\mu\sigma\,D^3
$$

one power of $$D$$ for the lever arm and two for the area. Engineers write $$M = \alpha D^3$$ and compare soft-ground machines by $$\alpha$$. A rock head follows another law. The number of its discs grows with $$D$$ and their lever arm with $$D$$, so its torque grows only with the **square**. Since it must also turn more slowly, its power grows just with $$D$$. Gotthard's 9.58 metre machines {% include tbm-ref.html k="hk-gotthard" %} and the 8.5 metre machine in China {% include tbm-ref.html k="liu2024" %} both have 93 kNm per square metre of $$D^2$$ {% include tbm-ref.html k="est-tech" %}.

{% include tbm.html kind="phys:torque" title="Torque against <em>diameter</em>" caption="Fourteen machine types from Herrenknecht's project pages, and the curve for a coefficient you choose. Tap a point for its numbers. Data: Herrenknecht reference pages (Crossrail, HS2, Doha, Follo Line, Gotthard, Tuen Mun–Chek Lap Kok). One maker's machines only, because other makers publish few such figures." %}

The friction depends on the mud, and the mud can be changed. The two tunnels in Mashhad were driven by identical machines. In coarse soil at 1.3 bar the head needed 7,900 to 8,700 kNm, in fine soil at 0.3 bar 2,500 to 2,900 {% include tbm-ref.html k="farrokh2025" %}. Foam works on the same term: it lowers $$\mu$$. What an owner installs is a judgement about how bad it can get. Crossrail's machines of about seven metres had 9,800 kNm {% include tbm-ref.html k="hk-crossrail" %}, Doha's of the same size 4,769 {% include tbm-ref.html k="hk-doha" %}: coefficients of 28 and 14. The largest machine ever built, 17.63 metres for Hong Kong, has 27,722 kNm {% include tbm-ref.html k="hk-tmclk" %}, a coefficient of only 5. It is a slurry machine and stirs a liquid.

{: .da-bridge}
Next comes what makes a closed machine different from a drill: it has to hold the ground up while it digs.

<h2 id="face" data-rail="Holding the face"><span class="num">09</span>Holding the face</h2>

Think of the soil in front of the head as a wedge that wants to slide down into the machine, with a column of soil sitting on top of it up to the surface. The machine pushes back with the pressure in its chamber. Too little, and the wedge slides; the column follows, and there is a hole in the street. Too much, and the ground is lifted, or the slurry breaks through to the surface. Between the two is a window, and the driver has to stay in it for months.

{% include tbm.html kind="phys:face" title="Too little, enough, <em>too much</em>" caption="Section through a shield in sand. Move the pressure out of the window and see what happens; make the cover thin or the machine large and watch the window close. Wedge method and safety factors of the German recommendation (DAUB 2016): 1.5 on earth, 1.05 on water, at most 90 % of the weight above the crown, and an operating margin of 0.1 bar for slurry and 0.3 bar for earth paste. The model reproduces DAUB's worked example 8.1. It holds for drained soil such as sand, not for quick loading of soft clay." wide=1 %}

The starting values are DAUB's own example: a 10 metre slurry machine in sand with 15 metres of cover and the water 2 metres below the street. The calculation gives a sliding wedge at 67 degrees, a needed crown pressure of 1.91 bar and an upper limit of 2.30 bar, exactly as printed there {% include tbm-ref.html k="daub-face" %}. After the operating margins, **the allowed band is 0.19 bar wide**, the pressure under two metres of water.

Three lessons are in the sliders. **Water is the main load.** At the axis it needs 1.80 bar, the soil only 0.41. Lower the water table and the problem almost disappears; that is why tunnellers were afraid of water long before they could calculate anything. **Cover is safety.** The upper limit is the weight above the crown, so a shallow tunnel has a low ceiling. **Size is dangerous.** The pressure at the top and bottom of the face differs by the weight of the filling, and the bigger the face, the harder it is to be right at both ends.

What does the pushing at the grain level differs between the machines. In a slurry machine, bentonite soaks a little way into the sand and its clay flakes clog the pores. This **filter cake** is nearly watertight, and the slurry pressure acts on it as on a wall. If the sand is too coarse, no cake forms, the slurry runs off into the ground, and the support becomes weaker the deeper it soaks {% include tbm-ref.html k="daub-face" %}. In an earth pressure machine, the paste touches the face directly and the pressure is read by cells on the bulkhead {% include tbm-ref.html k="daub-sel" %}.

{: .da-bridge}
In an earth pressure machine the window is held by two numbers: how fast it pushes, and how fast the screw turns. Try it.

<h2 id="screw" data-rail="You drive"><span class="num">10</span>You drive</h2>

{% include tbm.html kind="phys:screw" title="Keep the pressure <em>in the band</em>" caption="A 6.6 m earth pressure machine. One second is one minute. The screw turns out soil, the advance brings it in, and the mismatch changes the pressure. The soil gets wetter and drier along the way. Turn on the automatic control when you have had enough. A simple volume balance with constants chosen to feel like a real chamber; not a calibrated model." wide=1 %}

The chamber holds only a few tens of cubic metres and the paste is stiff, so a small mismatch between what comes in and what goes out moves the pressure quickly. A real operator watches half a dozen pressure cells, the torque, the weight of the muck on the belt and the settlement of the street above. The belt scale is the most honest of these: if more soil comes out than the volume of the hole, it came from somewhere else, and there is now a cavity above the machine.

The paste has to be right. Too stiff, and it jams the head; too wet, and it runs through the screw, which then no longer holds pressure. In clay there is a third enemy, **clogging**: the clay sticks to the steel, bridges the openings and bakes. It lowers the advance rate, stops the machine for cleaning and wears the head {% include tbm-ref.html k="daub-sel" %}. Foam is injected through the head partly to prevent this. It is shampoo chemistry: a surfactant, water and a lot of air.

{: .da-bridge}
All of this is pressed against the ground by a ring of hydraulic jacks.

<h2 id="thrust" data-rail="Thrust"><span class="num">11</span>What the jacks push against</h2>

{% include tbm.html kind="phys:thrust" title="Where the <em>thrust</em> goes" caption="Parts of the thrust of a closed shield. Bulkhead: pressure times area. Skin: friction on the steel cylinder under the ground's weight. Tools, brushes and back-up are small. Friction, tool pressure and towing force are typical values that I chose; real projects measure and scatter widely." %}

A closed machine of 9.4 metres that was offered for sale had 36 cylinders with 72,500 kilonewtons between them {% include tbm-ref.html k="seli-sheet" %}, the weight of 7,000 tonnes. In rock almost the whole thrust goes into the discs. In soft ground hardly any does. Most of it holds back the pressure on the bulkhead and drags the steel skin through soil that lies on it with its full weight. That is why a shield is slightly conical, why the head cuts a few centimetres more than the shield needs, and why a machine that stands still for a week can be hard to start again: the ground has closed on it.

The jacks push on the edge of the last concrete ring. They work in groups, and the groups are also the steering wheel. To turn left, push harder on the right. The machine cannot follow a line by itself, and wanders around it by a few centimetres; the driver corrects it early and gently, because a hard correction squeezes the ring in the tail and cracks the concrete.

{: .da-bridge}
After one ring's length the jacks are fully out. Now the machine stops being a drill and becomes a building site.

<h2 id="ring" data-rail="Building a ring"><span class="num">12</span>Building a ring</h2>

{% include tbm.html kind="d3:ringbuild" title="One ring, <em>from push to push</em>" caption="Shove, retract, place, bolt, grout. Play it or drag the time, and change the number of segments. The minutes are round values chosen for the figure. Schematic model of this article." wide=1 %}

The lining comes from a factory at the surface, in curved concrete pieces called **segments**. Five to nine of them, and a wedge-shaped **key** that goes in last, make a ring one to two and a half metres wide. Under London, Crossrail used seven and a key, 30 centimetres thick and 1.6 metres wide {% include tbm-ref.html k="crossrail-ice" %}. For the southern tunnels in Hong Kong, 14 metres in excavated diameter, a ring was 2.2 metres wide and 55 centimetres thick, with six standard segments, two beside the key and the key itself, and rubber gaskets in all joints {% include tbm-ref.html k="lee2023" %}. In Rastatt seven segments made a two-metre ring {% include tbm-ref.html k="ree-rastatt" %}.

The jacks where the next segment goes are pulled in, a few at a time, while the others keep holding the machine against the ground pressure. The **erector**, a rotating arm with a vacuum plate, picks up the segment, turns it into place and holds it until it is bolted and the jacks press it. The key is slid in from the side of the machine. Its taper makes the ring an arch: from then on, the ground pressure closes it.

If all rings were perfect cylinders the tunnel would be straight. So they are made slightly wedge-shaped, a few centimetres wider on one side. Turn each ring by the right angle and the wedges add up to a curve; turn them alternately and they cancel. A ring 6.8 metres across and 1.6 metres wide needs a taper of only 36 millimetres for a curve of 300 metres {% include tbm-ref.html k="daub-ring" %}.

{% include tbm.html kind="d3:steer" title="Curves from <em>wedge-shaped rings</em>" caption="Each ring is a little wider on one side. Rotate them against each other and the tunnel goes straight; keep them aligned and it bends. The taper is exaggerated so that it can be seen. Schematic model of this article." wide=1 %}

The ring is built inside the steel tail, so it is smaller than the hole. When the machine moves on, a gap of ten to twenty centimetres opens all round, and it must be filled in the same minute, or the ground fills it. Grout is pumped through pipes in the tail skin as the machine moves. Many projects now use **two components**, a cement slurry that would stay liquid for days and an accelerator, which meet at the nozzle and gel within seconds {% include tbm-ref.html k="polito-grout" %}. What stops the grout from running into the machine is a set of three or four rows of wire brushes at the end of the tail, with grease between them, sliding along the concrete. That is all there is between the workers and the ground water.

{: .da-bridge}
How well all this was done can be read off a line of nails in the pavement above.

<h2 id="settle" data-rail="Settlement above"><span class="num">13</span>The city above</h2>

Whatever care is taken, a little more ground comes out than the lining replaces. The missing part, the **volume loss**, travels up and appears at the surface as a shallow trough. In section it has the shape of a bell curve, found by Ralph Peck in 1969 from measurements and still used for every city tunnel:

$$
s(x) = \frac{V}{\sqrt{2\pi}\,i}\;e^{-x^2/2i^2}, \qquad i = K z_0
$$

with $$V$$ the lost volume per metre of tunnel, $$z_0$$ the depth of its axis and $$K$$ a number for the soil. For London clay it is typically 0.5 {% include tbm-ref.html k="kempton" %}; sand gives a narrower and deeper trough.

{% include tbm.html kind="phys:settle" title="The trough <em>in the street</em>" caption="Gaussian settlement trough. Change the volume loss and the depth. Settlement is strongly exaggerated (the factor is given below the drawing). K of 0.3 for sand is a typical value." wide=1 %}

Numbers from real drives: under Hyde Park, Crossrail's machines lost less than 0.8 per cent on the first tunnel and less than 1.4 on the second, which passed through ground the first had already loosened {% include tbm-ref.html k="wan2017" %}. Under new land in Hong Kong it was 1.27 to 2.07 per cent near the sea wall, and below 0.6 where concrete panels had been put in beside the tunnel to carry the load {% include tbm-ref.html k="lee2023" %}. An older open-face tunnel in the same ground would have lost several times as much. This is the quiet triumph of the closed machine: a train line can be put 25 metres under a cathedral, and the cathedral sinks by the thickness of a finger.

{: .da-bridge}
Now put the steps together and ask the question the client asks: how long will it take?

<h2 id="cycle" data-rail="A day underground"><span class="num">14</span>A day in the tunnel</h2>

{% include tbm.html kind="phys:cycle" title="Twenty-four hours, <em>ring by ring</em>" caption="Change the speed, the building time and the share of the day in which the machine works at all. The muck is counted as 1.6 times its volume in the ground, in lorries of 12 cubic metres. The starting values are typical for a metro machine in soft ground." wide=1 %}

Play with the sliders and an uncomfortable fact appears: **boring faster hardly helps.** With the starting values a ring takes 31 minutes to bore and 35 to build, in a day of which just over half is worked. Double the boring speed and you gain a third. Raise the share of working time from 55 to 75 per cent and you gain just as much without touching the machine. What stops a tunnel is rarely the cutting. It is a belt that has to be extended, a segment train that is late, a tool change, a missing pump. The best sites are the best-organised ones, not the ones with the strongest machine.

{% include tbm.html kind="phys:records" title="The best days <em>and months</em>" caption="Best day and best month by diameter class. The dark mark is the best month divided by 30.4 days. Data: Robbins, TBM Performance World Records, read on 22 December 2026." %}

The records say the same. The best day ever, 172.4 metres, was reached near Katoomba in Australia with a machine of 3 to 4 metres {% include tbm-ref.html k="robbins-rec" %}. In every class the average day of the best month is only two fifths to three quarters of the best single day. Crossrail's best day was 59 rings, 94.4 metres. The average of its machines, with delays already left out, was between 8 and 19 rings a day {% include tbm-ref.html k="crossrail-ice" %}.

{: .da-bridge}
The most dangerous reason to stop is a worn tool, because it is on the wrong side of the bulkhead.

<h2 id="people" data-rail="People at the face"><span class="num">15</span>People in the chamber</h2>

Tools wear out. Someone has to go into the chamber, between the bulkhead and the face, and change them. In good ground the chamber is emptied and the crew walks in. In bad ground part of the filling is replaced by **compressed air**, which presses on the filter cake as the slurry did, and the crew enters through an air lock and works in it.

At two bars this is unpleasant. Above about three and a half it stops being practical: in Hong Kong the law sets 3.45 bars as the ordinary limit, and by the tables, 1.5 hours of work cost 2.5 hours of decompression. One disc takes about an hour to change, a large head has more than a hundred, and the two 14 metre machines there used up more than 1,200 of them. So the project borrowed a method from offshore diving. Teams of four lived for 28 days in a pressurised habitat at the surface, were carried to the machine in a pressurised shuttle, worked six hours a day in a mixture with helium, and were decompressed only once, over the last three days {% include tbm-ref.html k="hkie-sat" %}. They worked at up to 6 bars {% include tbm-ref.html k="lee2023" %}. The highest pressure at which people have worked in a machine is reported as about 10.5 bars, under the Bosphorus {% include tbm-ref.html k="uhms" %}.

The direction is away from this. On the same project a robot arm was used to take out worn discs and put in new ones {% include tbm-ref.html k="lee2023" %}, and on large machines the spokes are now hollow and accessible at normal pressure, so that a cutter can be pulled back into the arm and changed from inside.

{: .da-bridge}
Before a machine can do any of this it has to get into the ground, and at the end it has to get out.

<h2 id="launch" data-rail="Start and arrival"><span class="num">16</span>Starting and arriving</h2>

{% include tbm.html kind="d3:launch" title="From the shaft <em>into the ground</em>" caption="The machine goes down in pieces, is put together on a cradle, pushes off a steel frame and builds its first rings in the open shaft. The gantries follow as the tunnel makes room. Schematic model of this article." wide=1 %}

A shield cannot push off air. In the launch shaft a **reaction frame** of steel stands in for the tunnel, and the first rings, which are taken out again later, lead the force to it. The first metres are the most delicate of the whole drive: the machine leaves a sealed concrete wall and enters open ground, and there is no filled gap and no completed tunnel yet to hold the water back. The ground there is often frozen or injected with cement, and the wall gets a rubber seal around the opening. The arrival is the same problem in reverse.

For the largest machine of Hong Kong the whole thing weighed 4,850 tonnes and was 120 metres long. It first drove 650 metres at 17.6 metres in diameter, then was rebuilt underground to 14 metres and sent on {% include tbm-ref.html k="hk-tmclk" %}. More often the end is less glamorous. If there is no exit shaft, the insides are taken out through the tunnel, the shield is left in the ground, and concrete is poured into it.

{: .da-bridge}
That is how it should go. Two cases show how it can go otherwise.

<h2 id="wrong" data-rail="When it goes wrong"><span class="num">17</span>When it goes wrong</h2>

**Seattle, 2013.** *Bertha*, 17.5 metres across, was then the largest tunnel boring machine in the world. In December 2013, about 300 metres into the drive, it stopped. It had struck a steel pipe left over from ground water measurements, and it was overheating: the seals of the main bearing were damaged. A shaft was dug in front of the machine and the front end was lifted out in March 2015. Boring began again on 22 December 2015, and the machine broke through in April 2017. The two lost years were expected to cost 223 million dollars; the machine itself had cost 80 million. What damaged the bearing first is still unclear. Contractor, insurers, maker and state each told it differently {% include tbm-ref.html k="wiki-bertha" %}.

**Rastatt, 2017.** Two slurry machines were driving a rail tunnel under the busiest freight line between the North Sea and the Alps, through sand full of ground water, with only about five metres of cover at the crossing. The ground was frozen for the passage. On 12 August water broke into the eastern tunnel just behind the shield, at the freshly built rings; about fifty metres failed, and the rails above bent. The section up to the machine was filled with 10,500 cubic metres of concrete, with the machine inside {% include tbm-ref.html k="ree-rastatt" %}. The rails were back in October, the machine was dug out in pieces by December 2024, and the tunnel opened this month, on 4 December 2026. The cause has not been published to this day {% include tbm-ref.html k="ingen-rastatt" %}.

Neither machine failed at cutting. One failed at a seal, the other at the joint between machine and lining. The figures above show why: those are the places where the pressure of the ground is held by something thin.

{: .da-bridge}
So much for the machine. Someone has to build it, sell it, buy it and make it pay.

<p class="da-part">Part III<strong>The business</strong></p>

<h2 id="makers" data-rail="The makers"><span class="num">18</span>Fifteen names, and three that publish</h2>

The world has perhaps a dozen companies that can build a machine to bore a metro tunnel, and fewer that can build one for a motorway. The figure shows fifteen names that matter, how long each has existed, and in which country the owner sits. Follow the brown bars. They mark Chinese ownership, and they include two companies that began in Germany and in Canada.

{% include tbm.html kind="biz:makers" title="Who builds the machines, <em>and who owns the builders</em>" caption="Bars run from the founding to today or to the end of the business; pale bars are gone; circles are sales, mergers and other turns. A striped left end means that I did not find a solid source for the founding year. Sort by owner, age or exit, and tap a name for its sheet. Sources: annual reports, company pages and trade press, named under each entry." wide=1 %}

The table has the same companies side by side. Empty statements are deliberate. Most of these firms belong to a family, to an investor or to a much larger group, and publish nothing about their tunnel machines.

| Maker | Home | Owner | Size | Largest machine I could source | State today |
|---|---|---|---|---|---|
| **Herrenknecht** | Schwanau, Germany | Founding family | €1,202m revenue, 5,432 staff in 2025 {% include tbm-ref.html k="hk-group" %} | 17.63 m {% include tbm-ref.html k="guinness" %} | Trading worldwide |
| **CREG** | Zhengzhou, China | China Railway Group, state | RMB 8.9bn in 2025 {% include tbm-ref.html k="creg-ar25" %} | 15.8 m {% include tbm-ref.html k="pd-2020" %} | Trading, largest by units on its own count |
| **CRCHI** | Changsha, China | China Railway Construction, state, listed | RMB 5.7bn and 198 machines in 2025 {% include tbm-ref.html k="crchi-ar25" %} | 16.64 m {% include tbm-ref.html k="crchi-ar24" %} | Trading, growing abroad |
| **CCCC Tianhe** | Changshu, China | China Communications Construction, state | Room for over 170 machines a year {% include tbm-ref.html k="tianhe" %} | 16.66 m {% include tbm-ref.html k="tianhe" %} | Trading |
| **STEC** | Shanghai, China | City of Shanghai, listed | Not reported apart | 11.22 m in 2008 {% include tbm-ref.html k="stec" %}, larger since | A contractor that builds machines too |
| **LNSS, or Lovsuns** | Liaoyang, China | Private | RMB 1.09bn in 2018 {% include tbm-ref.html k="crchi-pro" %} | not found | Trading, bought the old Lovat |
| **JIM Technology** | Kawasaki, Japan | IHI, with JFE and Mitsubishi | 4,000 machines delivered, on its own count {% include tbm-ref.html k="jimt-group" %} | not found | Trading |
| **Terratec** | Hong Kong | JIM Technology {% include tbm-ref.html k="jimt-group" %} | not published | 14.42 m {% include tbm-ref.html k="mrg-gmlr" %} | Trading, strong in India |
| **Komatsu** | Japan | Listed | 1,525 machines to January 2026 {% include tbm-ref.html k="komatsu" %} | not found | Trading, mainly in Japan |
| **Kawasaki and Hitachi Zosen** | Japan | Both, half each {% include tbm-ref.html k="kanadevia" %} | not published | 17.5 m {% include tbm-ref.html k="wiki-bertha" %} | Joint sales since 2021 |
| **Robbins** | Ohio, USA | Lok Home {% include tbm-ref.html k="khl-rob" %} | not published | 14.4 m {% include tbm-ref.html k="wiki-tbm" %} | Trading after a receivership |
| **The Boring Company** | Texas, USA | Elon Musk and investors | Valued at $23bn {% include tbm-ref.html k="electrek" %} | about 4 m | Builds for itself only |
| **Lovat** | Toronto, Canada | Caterpillar, then LNSS {% include tbm-ref.html k="khl-lnss" %} | 330 jobs at the end {% include tbm-ref.html k="khl-cat" %} | not found | Gone |
| **NFM** | France | Chinese majority from 2007 {% include tbm-ref.html k="tt-nfm" %} | not published | 14.87 m {% include tbm-ref.html k="groene" %} | Gone |
| **Wirth** | Erkelenz, Germany | Aker, then CREG for the know-how {% include tbm-ref.html k="khl-aker" %} | not published | not found | Tunnel line sold |
{: .tb-table}

Two remarks on reading it. The count of machines is no measure of business. Herrenknecht has delivered around 2,350 machines for pipes and cables alone {% include tbm-ref.html k="hk-ar24" %}, many of them narrower than a door, and Komatsu's 1,525 include 118 of the pipe-jacking kind. One machine of 15 metres is worth dozens of those. And several names are contractors as well. STEC digs tunnels and builds its own machines. CREG and CRCHI belong to the two railway builders that are also the largest buyers of their products. When a sister company is your main customer, a price list is hard to read from outside.

**Market shares, then, are mostly claims.** Herrenknecht writes in its accounts that no neutral analysis of the market exists, and that it therefore makes no statement on its own share {% include tbm-ref.html k="hk-ar24" %}. Chinese state media give China about 70 per cent of the world market and more than 4,000 machines built so far {% include tbm-ref.html k="star-china" %}. In 2020 the People's Daily wrote "two thirds" {% include tbm-ref.html k="pd-2020" %}. Those shares count machines, and most of the machines were sold inside China. The reports that market research firms sell cannot settle it: one puts the world market of 2024 at $3.11bn, while another puts it at RMB 32.2bn, about $4.5bn {% include tbm-ref.html k="fxgc" %}, and neither shows how it counted. I use them here only to show how far apart they are.

{: .da-bridge}
Half of the Western names in that table are gone or were sold. That needs an explanation, because tunnels are in fashion.

<h2 id="history" data-rail="Who went broke"><span class="num">19</span>Why good engineers went broke</h2>

{% include tbm.html kind="biz:timeline" title="Two centuries of shields, <em>twenty years of selling out</em>" caption="Turns in the business of tunnel machines. Hide a region to see the others. Tap an entry for its source. Selected by me; many smaller makers are missing." %}

The tunnel shield is British, from 1825 {% include tbm-ref.html k="constrphys" %}. The rock machine is American: James Robbins built one for the Oahe Dam in South Dakota in 1952 {% include tbm-ref.html k="khl-rob60" %}. Closed machines for soft, wet ground matured in Japan, where cities stand on river mud. IHI built its first prototype shield in 1960 and JFE followed in 1967 {% include tbm-ref.html k="jimt-hist" %}. By the 1990s eight machines of 14.14 metres, from Kawasaki, Mitsubishi, Hitachi and IHI, were crossing under Tokyo Bay {% include tbm-ref.html k="harding" %}. Martin Herrenknecht came late. He opened an engineering office in 1975 and founded the company in 1977 {% include tbm-ref.html k="hk-50" %}.

Then the owners change. Caterpillar, the largest maker of construction machines in the world, bought Lovat of Toronto in 2008 {% include tbm-ref.html k="khl-lnss" %} and announced five years later that it would close the plant {% include tbm-ref.html k="khl-cat" %}. The assets went to LNSS of Liaoning {% include tbm-ref.html k="khl-lnss" %}. Aker Wirth sold its tunnel technology to the company behind CREG in 2013 {% include tbm-ref.html k="khl-aker" %}. NFM, the French maker of the 14.87 metre machine for the Dutch Groene Hart tunnel, had been under court protection since 2005 when a Chinese group agreed to pay $26.6m for 70 per cent of it {% include tbm-ref.html k="tt-nfm" %}. That is less than the price of one large machine. The Chinese owner itself became insolvent in 2018 and NFM fell with it {% include tbm-ref.html k="ttalk-nfm" %}. Robbins, sold to the same owner in 2016, went into receivership in 2019 and was bought back by its former president in 2021 {% include tbm-ref.html k="im-rob" %}. Japan's makers merged until two groups and Komatsu were left.

None of these companies was short of engineering. They shared a structure that turns small shocks into fatal ones.

- **Few and large orders.** A maker that delivers ten large machines a year loses a tenth of its year when one customer waits. The reasons lie outside its reach: a planning appeal, an election, a bank.
- **No stock.** The machine is fitted to one tunnel, one ring of segments and one ground. It cannot be built ahead and kept for the next buyer.
- **Fixed costs that stay.** Halls with cranes for hundreds of tonnes and people who have done it before cost the same in an empty year.
- **Guarantees.** A buyer pays early and wants security for that. The maker needs banks that will guarantee deliveries worth tens of millions, and banks look at the balance sheet.
- **A home market that dries up.** North America and Western Europe build a metro line now and then. A maker lives between them on exports, against rivals whose home market never stops.

For a group like Caterpillar the business was too small and too jumpy. For a small firm like NFM it was too big. That leaves two shapes that have worked: a patient owner with a broad product range, and a state.

{: .da-bridge}
Herrenknecht is the first shape. The Chinese makers are the second, and they had something no one else ever had.

<h2 id="china" data-rail="How China overtook"><span class="num">20</span>How China overtook</h2>

In the 1990s China bought. For the Qinling railway tunnel, 18.46 kilometres long, it ordered two rock machines from Germany at 350 million yuan each {% include tbm-ref.html k="pd-2020" %}, about 42 million dollars of that time. Guangzhou is reported to have paid 150 million yuan for an imported machine in 2002 {% include tbm-ref.html k="kr36" %}, although another report puts imports of this size at 45 to 60 million {% include tbm-ref.html k="fxgc" %}. The Chinese engineers remember that they were sold used machines at the price of new ones, and that a rope was drawn around them during repairs {% include tbm-ref.html k="pd-2020" %}. In 2002 research on shields entered the state programme for high technology, known as 863, and China Railway put 18 engineers on it. They spent nearly five years on the cutterhead and its tools alone {% include tbm-ref.html k="pd-2020" %}. Their first machine, China Railway No. 1, was finished in 2008.

It was hard to sell. Builders of metros did not trust it. In Chengdu in 2012 the engineers talked for more than three months before the city agreed to a test: one Chinese and one imported machine, side by side, in the two tubes of the same line. After ten months the Chinese machine was ahead in every measure, says the party newspaper that tells the story {% include tbm-ref.html k="pd-2020" %}. That detail explains more than any figure on subsidies. The state supplied something a private maker cannot buy, **a first customer who is allowed to take the risk**.

What followed was volume. China had 10,326 kilometres of metro in service at the end of 2025, and added 728 kilometres of urban rail in that year alone {% include tbm-ref.html k="ing-china" %}. Metro tunnels in different cities have nearly the same diameter. So this machine could be built almost in series, the same shield, the same drive, the same screw, again and again. The hardest part came last. Only in September 2020 did a Chinese main bearing of three metres go underground in a metro machine {% include tbm-ref.html k="pd-2020" %}.

{% include tbm.html kind="biz:revenue" title="Three makers, <em>one scale</em>" caption="Revenue of Herrenknecht as a whole, which includes machines for pipes, mines and deep drilling, and of the tunnel machine segments of CREG and CRCHI. Converted at the average exchange rate of each year. Gross margin is revenue less the direct cost of the machines; Herrenknecht publishes none. Sources: annual accounts, a stock exchange prospectus and, for the open dots, excerpts from a chamber of commerce magazine." %}

So who is ahead? It depends on the ruler.

- **By machines**, China, and by far. CREG says that it has led the world in output and sales since 2017 {% include tbm-ref.html k="creg-ar24" %}. CRCHI alone made 198 machines in 2025 {% include tbm-ref.html k="crchi-ar25" %}.
- **By revenue of a single company**, still Herrenknecht: €1,202m in 2025, against about €1,097m for the tunnel segment of CREG and €700m for that of CRCHI. But Herrenknecht's figure covers everything it does. Its large tunnel machines brought €812m in 2024 {% include tbm-ref.html k="drweb" %}, when CREG's segment stood at about €1,151m. On that comparison CREG is well ahead.
- **Outside China**, Herrenknecht. CREG itself writes that its share abroad is "second only to Herrenknecht of Germany" {% include tbm-ref.html k="creg-ar24" %}. When a competitor says so in its annual report, it can be believed.
- **At the very top of the size range**, Herrenknecht again, with the largest machine ever used {% include tbm-ref.html k="guinness" %} and the 17.5 metre machine of 2024 for a road under the Yellow River {% include tbm-ref.html k="hk-jinan" %}. The second was assembled for a Chinese city that could have bought at home.

The money also shows the price of victory. The gross margin of CRCHI's tunnel machines fell from 40.3 per cent in 2022 to 30.4 per cent in 2025 {% include tbm-ref.html k="crchi-ar25" %}. CREG's new orders fell by 23.6 per cent in 2024 {% include tbm-ref.html k="creg-ar24" %}. The metro boom at home is fading, and one market report counts more than 1,500 idle machines in China {% include tbm-ref.html k="fxgc" %}. Both now do what makers with too much capacity do: they go abroad. CRCHI's revenue outside China rose from 631 million yuan in 2023 to 2,941 million in 2025, 29 per cent of the company {% include tbm-ref.html k="crchi-ar25" %}.

{% include tbm.html kind="biz:output" title="How many machines does China make? <em>Ask five sources</em>" caption="Full-face tunnel boring machines made in China per year. Filled dots are national totals as published by five sources; open circles are two single makers from their annual reports. Whether rebuilt machines and small diameters are included changes from source to source. The figure for CREG counts new machines only; its full count of tunnel equipment is two to three times higher." %}

I show this figure because it is a warning. The same consulting firm gives 655 machines for 2017 in one report {% include tbm-ref.html k="chyxx23" %} and 617 in another {% include tbm-ref.html k="chyxx25" %}. For 2022 the sources say 578 {% include tbm-ref.html k="fxgc" %} and 700. A machine that is taken apart, cleaned and fitted with a new head can be counted as a product or left out, and few reports say which they did. "About 600 to 750 a year" is all that the evidence carries.

{: .da-bridge}
Volume explains the price. To see what else is in it, look at what a buyer orders.

<h2 id="order" data-rail="How an order pays"><span class="num">21</span>An order is a project</h2>

Nobody buys a tunnel boring machine from a catalogue. A city, a railway or a road agency lets a contract for a tunnel. Three or four groups of builders bid, and each has asked the makers for a price beforehand. The winner orders the machine, often within weeks, because everything else waits for it. The usual delivery time for the large ones is **8 to 14 months** {% include tbm-ref.html k="hk-ar24" %}. In that time the maker designs it around the ground report, buys the bearing and the motors, welds the shield, puts everything together in the hall, runs it in front of the customer (the factory acceptance test), takes it apart again and ships it in many loads.

The buyer is a **contractor**, a building company, and it wants the machine for one job. The final owner of the tunnel usually never owns the machine. There are exceptions: the transport agency of San José bought its 16.4 metre machine itself and paid the maker at milestones of design, production, delivery and assembly {% include tbm-ref.html k="vta" %}.

That way of paying is the heart of the business. A maker with an order book of a billion cannot finance a billion of half-built machines. So the customers do. At the end of 2024 Herrenknecht held **€435m of customers' prepayments**, which covered 88.9 per cent of the value of the work in its halls {% include tbm-ref.html k="hk-ar24" %}. The rest is its own risk, secured by letters of credit and bank guarantees. Play with the model below. With 30 per cent paid at the order, the maker is out of pocket for 8 months around the delivery, at worst by 13 per cent of the price. Lower the first payment to 10 per cent and the gap grows to 19 per cent. With half paid in advance it shrinks to 6. The deepest hole opens later, when the machine is bought back and rebuilt before the next customer has paid: 23 per cent.

{% include tbm.html kind="biz:cash" title="One order, <em>seen from the maker's bank account</em>" caption="A model of my own with round numbers, the price of the machine set to 100. The cost of building it is 94, which leaves the operating margin that Herrenknecht had in 2024. Three equal instalments fall due during the build. Parts and service add 0.15 a month while the machine digs. A machine that is bought back is rebuilt for 60 per cent of the buy-back price and sold for 180 per cent of it. No maker publishes these terms." %}

**Then the machine comes back.** When the tunnel is through, the contractor owns several hundred tonnes of special steel, fitted to a diameter it may never need again. It has no hall to keep it in. So many contracts carry a **buy-back**: the maker promises at the sale to take the machine back at a fixed price. For the contractor this lowers the cost in the bid. For the maker it is a bet on finding a second customer. It happens often: a chamber of commerce magazine reported in 2024 that three of four Herrenknecht machines come home {% include tbm-ref.html k="drweb" %}. Herrenknecht's promises of this kind added up to **€227.9m** at the end of 2024, of which some €74m were towards its own subsidiaries {% include tbm-ref.html k="drweb" %}. The company lists them among its risks, and in the same report among its opportunities {% include tbm-ref.html k="hk-ar24" %}.

Both are right. The machine that returns has a shield that can be cut to a new width, a drive, motors, pumps, gantries. The trade distinguishes two levels of second life: **refurbishment** replaces what is worn, and **remanufacturing** brings a machine back to the quality of a new one {% include tbm-ref.html k="ita-rebuild" %}. Herrenknecht does this at Kehl, a few kilometres from its main plant. For CREG it was a third or more of the machines in some years: 101 rebuilt against 109 new in 2019 {% include tbm-ref.html k="creg-ar19" %}. The parent of CREG also ran a rental platform with 627 machines on its list that year {% include tbm-ref.html k="creg-ar19" %}. At CRCHI, renting out machines brought 1,025 million yuan in 2025 at a gross margin of 42.6 per cent, against 30.4 per cent for the segment as a whole {% include tbm-ref.html k="crchi-ar25" %}. In a market that is full of idle machines, renting beats selling.

What the makers do not say is what a contractor gets back. I found no published buy-back price for a named machine. The 20 per cent in the model is my assumption.

And while it digs, it eats. Cutters, seals, brushes, grease, foam and hoses are used up by the metre, and the maker's people often stay on site. No company reports this service business on its own, so its size is a gap in this article.

{: .da-bridge}
Now the question everyone asks first.

<h2 id="price" data-rail="Price of a machine"><span class="num">22</span>What does one cost?</h2>

{% include tbm.html kind="biz:price" title="Price of a machine, <em>against its width</em>" caption="Eighteen published prices, per machine, in millions of US dollars on a logarithmic scale. Prices of the year were converted at the average exchange rate and raised with US consumer prices to 2025. Dashed lines join machines of equal price per square metre of tunnel face. Colours show how solid the source is. What a price includes (transport, back-up, spare parts, crews) changes from case to case and is rarely stated. Tap a dot for the wording." wide=1 %}

Four things can be read from the cloud.

**A metro machine costs between 5 and 30 million dollars.** The low end is Chinese, 25 to 50 million yuan {% include tbm-ref.html k="fxgc" %}. India pays about a billion rupees, 11 or 12 million dollars {% include tbm-ref.html k="systra" %}, and the two Robbins machines for Bhopal cost that much each {% include tbm-ref.html k="bhopal" %}. The high end is work of the years around 2012 in London and Kuala Lumpur.

**A road machine costs 45 to 80 million.** Miami's, 12.9 metres, was a 45 million dollar machine {% include tbm-ref.html k="miami" %}. Brisbane paid more than 90 million Australian dollars for two of 12.48 metres in 2008 {% include tbm-ref.html k="asx-al" %}. San José paid 76 million {% include tbm-ref.html k="vta" %} and Seattle's *Bertha* cost 80 million {% include tbm-ref.html k="wiki-bertha" %}. At the narrow end of this list Rastatt got two slurry machines of 10.94 metres for 36 million euros {% include tbm-ref.html k="ree-rastatt" %}, the cheapest Western price per square metre in the figure.

**Price follows the area.** Most Western machines lie between 300,000 and 600,000 dollars of today per square metre of face. That is what one would expect: the thrust, the torque and the steel all grow at least with the area of the face. The small machines sit above the line, because a drive, a control cabin and an erector are needed at any size.

**The Chinese prices are lower by half.** The market report behind them puts the discount against German and Japanese makers at 30 to 50 per cent {% include tbm-ref.html k="fxgc" %}, and in the figure the gap is wider. Volume, cheaper steel and labour, a complete chain of suppliers and competition between sister companies of the state are the reasons one can name. How much public money is in it I cannot say. Treat the two Chinese dots as ranges from a weak source. CRCHI's own announcements give sums for contracts, such as 147.7 million yuan for the metro of Belgrade and 141.3 million for Romania {% include tbm-ref.html k="crchi-h1" %}, but they do not say how many machines that buys.

One dot stands far above all others. The Qinling machines of 1997 cost about 85 million dollars each in money of today, at a width of about nine metres. If the reported price is right, it shows what a buyer pays who has no alternative. Twenty-nine years later China sells for less than half of what the rest charge.

{% include tbm.html kind="biz:records" title="The race for <em>the widest machine</em>" caption="Largest tunnel boring machines by year of start or delivery. The line is the record; empty circles are later giants that did not break it. The vertical axis starts at 13.5 metres, and the area of the circles follows the area of the face. Sources: a lecture by an industry veteran in 2010, Guinness, the American Society of Mechanical Engineers, makers and Chinese press." %}

The race for width had a reason. With more than 14 metres a road gets two decks in one tube, and one large tube can replace two. Since Hong Kong in 2015 the record has not moved. A machine of 19.25 metres was ordered for St Petersburg, and the project was cancelled in 2011 {% include tbm-ref.html k="guinness" %}. The thrust grows with the square of the width and the leverage on the bearing faster still, so every further metre costs more and is used once.

{: .da-bridge}
Eighty million is a lot for a machine. In the bill of a tunnel it is small.

<h2 id="bill" data-rail="Share of the bill"><span class="num">23</span>Seven per cent</h2>

The clearest price list for a bored tunnel that I found comes from the British high-speed railway HS2. To let citizens check its estimates, the company published a guide with its rates, in prices of 2011 {% include tbm-ref.html k="hs2-guide" %}. The figure rebuilds its bill.

{% include tbm.html kind="biz:bill" title="The bill for <em>a twin railway tunnel</em>" caption="Computed from the unit rates of the HS2 guide to tunnelling costs, in pounds of the second quarter of 2011: two machines, 8.8 metres of inner diameter, 80 metres a week, a ventilation shaft about every three kilometres. At 7 kilometres with slurry machines it gives the guide's own worked example of 491 million pounds. The guide holds for 3 to 15 kilometres and a rural site. Land, track, design and reserves are not in it." %}

For seven kilometres of twin tunnel the total is £491m. The two machines cost £32m, **6.5 per cent**. More than a third goes into digging, lining and cross passages. Almost a quarter, £115.5m, is simply **time**: a tunnel site costs £1.1m a week in staff, cranes, power, security and cleaning, whether the machine advances or stands. The crew at the face is the small part of it: in Brisbane 22 operators ran each machine at any time {% include tbm-ref.html k="asx-al" %}. The rest keeps the site alive around them.

That single line explains how people in this trade think. Double the price of the machines and the bill rises by 6.5 per cent. Lose 30 weeks and it rises by almost 7. So a contractor who saves five million on a cheaper machine and loses five weeks has lost money. This is the opening through which an expensive maker sells: it sells **weeks**. And it is why the cheap maker had to prove reliability before price counted. Now set the machine price in the figure to zero. The tunnel is still not cheap.

{: .da-bridge}
The same arithmetic decides whether a machine is used at all.

<h2 id="blast" data-rail="Machine or dynamite"><span class="num">24</span>Machine or dynamite</h2>

Rock can be cut by a machine or broken with explosives. With **drill and blast** a crew drills holes into the face, loads them, fires, waits for the smoke to clear, carts the rock away and secures the roof. The equipment is standard and cheap, starts within weeks and can change the shape of the tunnel at will. It is also slow, one round after the other. The boring machine costs a fortune before the first metre and is then faster and cheaper with every further one. Two straight lines cross somewhere, and the question is where.

{% include tbm.html kind="biz:drive" title="Where the lines cross, <em>and what moves the crossing</em>" caption="A model for one tube, in pounds of 2011. For the machine: price, fixed site costs, weekly costs, advance and cost per metre are half of the twin-tunnel rates in the HS2 guide. For drill and blast I chose the values myself (4 million to start, 60 per cent of the weekly site cost, 40 metres a week, 19,000 pounds a metre with lining), so that the crossing falls into the range of the literature. Use it to see what matters, not to price a tunnel." wide=1 %}

The literature gives a range, too. Researchers at the Swiss technical university put the threshold at about **three kilometres**, depending on wages {% include tbm-ref.html k="girmscheid" %}. The Norwegian tunnelling society wrote of **five to six kilometres** {% include tbm-ref.html k="nff11" %}. The two countries know rock better than anyone and disagree by a factor of two, because Norwegian granite is hard, stands without support, and their blasting crews are very good. The Norwegians also printed an honest failure: a water tunnel bored by machine for $2,600 a metre, where blasting would have cost a third less {% include tbm-ref.html k="nff11" %}. A study for the European Commission found railway tunnels at 24 to 28 million euros a kilometre by conventional methods and 25 by machine, no real difference on average {% include tbm-ref.html k="eu-unit" %}. The averages match because each method is used where it is the better one.

Try the buttons. With the starting values the crossing lies near 6 kilometres. A machine at half the price, with a quarter of it recovered, moves it to 4.4. A machine that is a gift moves it only to 3.3. Slow rock, 30 metres a week in place of 80, and the machine never wins. Blasting from two faces at once pushes the crossing out to 23 kilometres, which is why long mountain tunnels get side entrances. Again the price of the machine is a minor lever and its **speed** the major one.

In a city the question does not arise. Under houses and in wet sand explosives are no option, and the machine has no competitor except the open trench.

{: .da-bridge}
So a kilometre of tunnel has a price that follows from ground, time and machine. Then look at what countries pay.

<h2 id="perkm" data-rail="Cost per kilometre"><span class="num">25</span>The same hole at eight times the price</h2>

A group at New York University has collected what cities paid for hundreds of urban railway lines, and brought it to dollars of 2023 at equal purchasing power {% include tbm-ref.html k="tcp" %}. I took the 506 lines and phases that run at least 80 per cent in tunnel, from 22 countries with three or more of them.

{% include tbm.html kind="biz:kmcost" title="What a kilometre of metro costs, <em>line by line</em>" caption="Lines with at least 80 per cent in tunnel, in countries with three or more. Cost per kilometre with stations and systems, without trains, on a logarithmic scale. The red mark is the median. Countries with three or four lines say little, and recent projects are often estimates. Data: Transit Costs Project, New York University, CC BY-NC 4.0; selection and medians by me." wide=1 %}

The median in Turkey is 132 million dollars a kilometre, in Italy 168, in China 222, in Germany 315, in the United Kingdom 685 and in the United States 1,064. **Eight to one**, for a hole of the same width, dug by the same few types of machine from the same makers. Whatever explains the difference, it cannot be the machine.

The researchers took New York apart to find out. The first part of the Second Avenue Subway cost 8 to 12 times what they take as a normal price {% include tbm-ref.html k="tcp-rep" %}. They found these factors, and they multiply to a little over nine:

- **Stations.** Three quarters of the hard costs there, 77 per cent, went into stations. They were dug at twice the length of the platforms or more, where the comparison cities needed 3 to 20 per cent extra. That alone doubles the price.
- **Labour.** 40 to 60 per cent of the hard costs in the American Northeast, against 19 to 30 per cent in Turkey, Italy and Sweden, mainly through more people on the same task. Factor 1.5.
- **No standards.** Every station got its own escalators, exits and systems. Factor 1.35.
- **Buying.** Few bidders, and risk pushed onto contractors who price it in. Factor 1.85.
- **Managing.** Consultants in place of own staff. Factor 1.2.

It is a sobering list for anyone who hopes that a better machine will make tunnels cheap. The tunnel itself, the tube between the stations, is the part that has been industrialised.

{: .da-bridge}
One cost is missing from all price lists, because no one wants it: the cost of being wrong about the ground.

<h2 id="risk" data-rail="Who pays surprises"><span class="num">26</span>Who pays when the ground is different</h2>

Before a tunnel is dug, someone drills a row of thin holes along the line. Between two holes nobody knows. The whole business turns on one question: when the machine meets something that was not in the report, **whose money is it?**

Give the risk to the contractor, and every bidder adds a reserve for bad ground, or the boldest one leaves it out, wins, and later goes to court. Give it to the owner, and the contractor has no reason to hurry. Modern contracts try to draw a line. A **geotechnical baseline report** states what ground both sides assume. What is worse than the baseline is the owner's cost, and the rest is the contractor's. The international engineers' federation FIDIC and the tunnelling association published a standard contract on this basis in 2019, the Emerald Book {% include tbm-ref.html k="fidic" %}.

Where the line is vague, lawyers draw it. In **Seattle** the machine stopped after hitting a steel pipe, and the tunnel opened three years late. The contractor asked the state for $642m, later for $330m. In December 2019 a jury decided the other way and gave the state $57.2m for the delay. The contractor's case against the maker of the machine was settled in private {% include tbm-ref.html k="enr-sr99" %}. The pipe was an old well casing. The contractor said that its position had not been disclosed {% include tbm-ref.html k="enr-sr99" %}, and much of the dispute turned on that.

In **Rastatt** the hole under the railway cost far more than the tunnel. A study for freight companies put the damage of 51 days without trains at about €2bn, nearly half of it in rail logistics and more than a third in industry {% include tbm-ref.html k="htc" %}. The tunnelling contract was worth €312m and the two machines €36m {% include tbm-ref.html k="ree-rastatt" %}. No contractor and no maker can carry a loss fifty times the price of the machines, so in the end the public does. The line opened this month {% include tbm-ref.html k="db-rastatt" %}.

{% include tbm.html kind="biz:slips" title="How four estimates grew" caption="Published cost estimates of four large projects, each divided by its first figure, on a logarithmic scale. For HS2 only the ratio given by the auditors is shown, because the price bases of the years differ. The others mix price bases as the sources do, so part of the growth is inflation. All four contain much more than tunnels. Tap a project for the reasons and the source." %}

The large projects of today tell the same story in slow motion. **Snowy 2.0**, a pumped storage plant inside an Australian mountain range, began as a 2 billion dollar idea in 2017 and now has a target cost of A$22.2bn {% include tbm-ref.html k="snowy" %}. **HS2** will cost £87.7bn to £102.7bn, and the auditors say that this is a doubling since 2020 even without inflation {% include tbm-ref.html k="nao" %}. The **Brenner** base tunnel moved from 2032 to 2034 and from €10.5bn to €11.7bn in October 2026 {% include tbm-ref.html k="brenner" %}. **Lyon to Turin** went from €8.6bn to €11.1bn, with an opening in 2033 {% include tbm-ref.html k="lyontu" %}. I have shown four that went wrong because they are reported. Tunnels that come in on budget make no headlines, so the figure says nothing about the average.

One famous project is missing on purpose. The tunnel under the **Fehmarn Belt** between Denmark and Germany needs no boring machine. It is an immersed tunnel, cast in sections on land and sunk into a trench {% include tbm-ref.html k="fehmarn" %}.

{: .da-bridge}
The ground is an old risk. The new one is a border.

<h2 id="trade" data-rail="Trade war"><span class="num">27</span>A machine becomes a weapon of trade</h2>

In 2024 this stopped being theory. Herrenknecht had built three 13.6 metre machines in Guangzhou for the high-speed railway from Mumbai to Ahmedabad {% include tbm-ref.html k="swa-hsr" %}. Two of them were due by October 2024, and they stayed at Chinese customs {% include tbm-ref.html k="swa-hsr" %}. China gave no official reason. Germany's ambassador confirmed that at least three machines were blocked and said it was "for political reasons" {% include tbm-ref.html k="bt-2025" %}. Indian and Chinese soldiers had fought in the Galwan valley in 2020, and India had restricted Chinese companies since.

Two of the machines were unloaded in Mumbai on 23 March 2026, about seventeen months late {% include tbm-ref.html k="swa-hsr" %}. The first began to dig on 5 July 2026 and the second on 18 July, on a stretch of which seven kilometres run under a creek of the sea {% include tbm-ref.html k="pib" %}. A German machine had become a lever in a quarrel between two other countries because of the address of its factory.

{% include tbm.html kind="biz:flows" title="Where China's machines go, <em>2014 to 2025</em>" caption="Chinese exports under customs code 843031 in millions of US dollars. The code covers self-propelled tunnelling machinery and also coal and rock cutters, so the values are an upper bound for complete tunnel boring machines, and parts travel under other codes. Hong Kong and Singapore are partly points of transit. Press play, tap a year, a circle or a country. On a phone the map can be pushed sideways. Data: UN Comtrade." wide=1 %}

China's exports under the customs code of tunnelling machines rose from $317m in 2021 to $794m in 2025 {% include tbm-ref.html k="comtrade" %}. One large project can lift a country to the top for a year. Italy was first in 2024 with $284m, Australia in 2025 with $180m. The values are small for a strategic industry. The weight lies elsewhere: without these machines a buyer's metro, railway or water tunnel stops.

The tonnage says something about price as well. The machines of 2025 weighed 102,267 tonnes, which makes about **7.8 dollars a kilogram** {% include tbm-ref.html k="est-biz" %}. A tunnel machine is sold by weight for little more than good machined steel. The value lies in having it at the right time and in the right width.

Two years later the quiet delay became a written rule. On 19 October 2026 China's trade ministry and customs announced export controls, in force since 18 November {% include tbm-ref.html k="mofcom50" %}. The text is short and precise. It covers:

- every full-face tunnel boring machine, for soil and for rock;
- parts made for them: cutterheads, screw conveyors, segment erectors, main drives;
- **the technology for remanufacturing them**.

Exports to "sensitive countries and regions in dispute with China" need a licence. The rest of the world must register, and both exporter and final user must promise not to pass the goods on. The announcement names no country. Indian commentators read it as aimed at India {% include tbm-ref.html k="systra" %}.

The clause on remanufacturing deserves a second look after what we saw about the second life of machines. A country that already owns Chinese machines can now be cut off from the knowledge to rebuild them. And the rule reaches the German maker as well, since its largest machines for Asia come from Guangzhou. Herrenknecht had 662 of its people in China in 2024 {% include tbm-ref.html k="hk-ar24" %}. When Germany's foreign minister visited the plant in December 2025, the company called itself "the last Western manufacturer of tunnel boring technology" {% include tbm-ref.html k="hk-nansha" %}. Robbins of Ohio would object. But the sentence shows how the company wants to be seen in Berlin: as an industry worth protecting.

{: .da-bridge}
No country feels this more than India.

<h2 id="india" data-rail="India"><span class="num">28</span>India, the customer everybody wants</h2>

{% include tbm.html kind="biz:india" title="Seven Indian projects, <em>faces to one scale</em>" caption="Machines of projects named in this article, drawn to the same scale and coloured by maker. The year is that of the start, the delivery or the planned arrival. This is a selection: more than 70 machines are reported at work in Indian cities at the moment, most of them metro machines of about 6.6 metres. For Bhopal the diameter is that of the finished tunnel." wide=1 %}

India puts its programme of tunnels at 2.5 to 3 trillion rupees over ten years {% include tbm-ref.html k="systra" %}, some 30 billion dollars. More than 70 machines are at work in twelve cities {% include tbm-ref.html k="swa-hsr" %}. And **no company owned by Indians builds one** {% include tbm-ref.html k="systra" %}. The buyers choose between Herrenknecht, Terratec, CRCHI, STEC, Komatsu and Robbins.

The circles above show the step. The four small ones top left dug Delhi's Airport Express. The three of 13.6 metres are the ones that were held in China. The two of 15.62 metres, the largest India has ordered, were built in Chennai. Between 6.6 and 15.62 metres the area of the face grows more than fivefold. That is the step India took in less than twenty years.

{% include tbm.html kind="biz:imports" title="What India <em>imports</em>" caption="Indian imports under customs code 843031, in millions of US dollars, by country of dispatch. The code also covers coal cutters, and complete machines often cross a border in parts under other codes, so read the shape and not the level. Data: UN Comtrade, as reported by India." %}

The customs statistics carry a trace of the dispute. India's imports under this code from China fell from $94m in 2022 to $36m in 2023 and **$10m in 2024**, the year the three railway machines were held, and returned to $41m in 2025 {% include tbm-ref.html k="comtrade" %}. The dip fits the story of machines held at customs. It proves nothing, since orders come in waves.

What does a country do in this place? Three answers are being tried.

**Get the foreigner to build here.** Herrenknecht has been in Chennai since 2007 and makes 10 to 12 metro machines a year there. Every metro machine it delivered to India in the two years up to January 2025 came from that plant {% include tbm-ref.html k="systra" %}. A new, larger plant for about 2.5 billion rupees was announced in autumn 2025 {% include tbm-ref.html k="mrt-hk" %}. The aim is 60 to 70 per cent of local content {% include tbm-ref.html k="systra" %}.

**Build one yourself.** The state company BEML signed an agreement with NFM of France in 2009, which collapsed with NFM {% include tbm-ref.html k="swa-hsr" %}. It is now reported to be close to an order for two machines of six metres, with an Austrian firm as design consultant {% include tbm-ref.html k="swa-beml" %}. That is roughly where China stood in 2002.

**Pay for it.** A subsidy of $1.2bn for construction machinery is under discussion {% include tbm-ref.html k="systra" %}, and imported machines carry a duty of seven per cent since 2021 {% include tbm-ref.html k="swa-hsr" %}.

The advice of the engineers is to work from the outside in: first cutters, screws, erectors and shields, then gearboxes and drives, and the main bearing last {% include tbm-ref.html k="systra" %}. Damage to the seals of the main bearing stopped the machine in Seattle {% include tbm-ref.html k="enr-sr99" %}. So the answer to whether it still counts as buying German when the machine is built in India is: **if a German company builds in India, you are buying Indian steel and labour, a German design, and core parts from Europe.** You have bought away the Chinese customs office. You have not bought independence.

{: .da-bridge}
One company claims that all of this will soon be obsolete.

<h2 id="boringco" data-rail="The Boring Company"><span class="num">29</span>The Boring Company, promise and record</h2>

Elon Musk's company started in 2016 with a simple argument. Tunnels are expensive because they are wide and because the machines are slow. Make the tunnel narrower, dig without stopping, and the price falls.

The first half is true and old. The cost of digging follows the area, and a tube of four metres has less than 40 per cent of the area of a metro tube of 6.5 {% include tbm-ref.html k="est-biz" %}. It also carries much less: single cars instead of trains. The second half is a real aim. The company wrote in 2022 that its machine could dig up to a mile a week {% include tbm-ref.html k="wiki-tbc" %}. For comparison, the record for a machine of 3 to 4 metres in rock is 703 metres in a week, set by a Robbins machine {% include tbm-ref.html k="robbins-rec" %}, and the HS2 guide plans with 80.

The record so far:

- **Built:** a loop in Las Vegas that has carried more than four million passengers in cars. By September 2026 the company was boring its 14th tunnel in the city and its 25th in all {% include tbm-ref.html k="electrek" %}. The first contract there was worth $48.6m {% include tbm-ref.html k="wiki-tbc" %}.
- **Under way:** Nashville since February 2026, its first work in hard rock, and a pilot of 6.4 kilometres for Dubai that has no open tunnel yet {% include tbm-ref.html k="electrek" %}.
- **Announced and dropped or silent:** Los Angeles, San Antonio, Fort Lauderdale and others {% include tbm-ref.html k="electrek" %}.
- **Worth, according to its investors:** $23bn in September 2026, after a round of $3bn led by the United Arab Emirates, which also want more than 150 kilometres of tunnel from it {% include tbm-ref.html k="electrek" %}.

I found no audited figure for its revenue, its cost per kilometre or its weekly advance. Compare the valuation with the rest of this article: Herrenknecht, with 49 years of experience and €1.2bn of revenue, made a profit of €56m in 2024 {% include tbm-ref.html k="hk-ar24" %}. Investors who pay $23bn are buying a transport network, and a tunnel maker comes with it. Nothing in the numbers above says that they are wrong. But the lesson from New York is that the stations, the people and the paperwork make a metro expensive, and those are the parts a faster machine leaves as they are.

{: .da-bridge}
Which leaves the question from the beginning.

<h2 id="earn" data-rail="Who earns"><span class="num">30</span>Who earns anything?</h2>

Go down the chain once, with the numbers that exist.

**The maker** earns a little. Herrenknecht's profit before interest and tax was €82m on a total output of €1,394m in 2024, or **5.9 per cent** {% include tbm-ref.html k="hk-ar24" %}. After tax €56m were left. That is the year in which it was market leader outside China with a full order book of €1.4bn. More than half of its output, 58 per cent, is material it buys. CRCHI looks richer, with a net profit of RMB 1.48bn on RMB 10bn of revenue in 2025 {% include tbm-ref.html k="crchi-ar25" %}, almost 15 per cent. It sells to its own parent's building sites, its margins are falling, and it lives in a home market that is shrinking.

**The contractor** can lose a lot. I collected no accounts of contractors, so this is a judgement: it carries the weekly costs and part of the ground, and one bad tunnel eats the profit of several good ones.

**The supplier** of a part that nobody else can make has the quiet seat. Bearings, seals and cutters are needed by every maker, whatever flag is on the shield. I found no accounts for this either, so it is again a judgement.

**The city** pays, waits and in most cases gets a tunnel that will serve for a century. No figure in this article counts that side, and it is the reason why the whole business exists.

So why does a company survive that sells large machines one at a time, each to a customer who needs it once? Because the steel is only part of what it sells. The rest is weeks that are not lost, a promise to take the thing back, and people who have seen this ground before. And its customers lend it hundreds of millions to build with. The machine is one of the smaller items on the bill, and it sets the pace for the large ones.

{: .da-bridge}
That is the story as far as the sources carry it. Where they stop is the subject of the last part.

<p class="da-part">The end<strong>Limits and sources</strong></p>

<h2 id="limits" data-rail="What is unknown"><span class="num">31</span>What this article cannot tell you</h2>

- **The 3D machine is a schematic.** Proportions follow published data sheets and rules of thumb, and many dimensions (plate thicknesses, positions of pumps and cabinets, the steps of the back-up) were chosen so that the drawing can be read. It is good for understanding and useless for building.
- **The physics figures are models.** The face figure uses the German wedge method for drained soil and matches its printed example; real designs add buildings, layers and time. The disc and head figures give every disc the same depth of cut and the same formula, and the positions of the discs on their circles are drawn. Against two field records the model is within about a fifth for the torque, and in one of them it gets only half of the thrust. Skin friction, tool pressure, towing force, rock strengths, the loosening factor of 1.6 and the 12 cubic metre lorry are typical values that I chose. The screw game is a game.
- **The ground presets are guesses** at typical conditions, not site investigations.
- **Machine data come mostly from makers.** Herrenknecht publishes diameters, torque and power for its projects, and most others do not, so the torque figure shows one maker. The record list is kept by Robbins.
- **Some sources could not be opened** and are marked "snippet": the ground-water pressure record for people working in the chamber and the grout that gels in seconds are the two in the technology part.
- **The causes of the two accidents are not settled.** For Rastatt no final finding has been published. For Seattle the parties disagree, and I relied on an encyclopedia article that cites them.
- **Prices of machines are rare and not alike.** Some include transport, spare parts or crews, and most do not say. The two Chinese dots are ranges from one market report.
- **Market shares are claims.** Makers and state media publish them, and no neutral count was found. Counts of Chinese output differ by up to a fifth for the same year.
- **The customs data are an upper bound.** The code also covers coal cutters, and parts travel under other codes.
- **Two figures are models of mine.** The drill and blast side of the break-even figure and all terms in the cash figure are chosen, not measured.
- **The reason why China held the machines is not documented.** The article reports what the German ambassador said.
- **Costs per kilometre** are from the Transit Costs Project (CC BY-NC 4.0). The choice of lines and the medians are mine, some countries have only three or four lines, and recent projects are often still estimates.
- **Profits of contractors and of parts suppliers** were not found. What the article says about them is a judgement and is worded as one.

{: .da-bridge}
The sources behind every statement follow, with how much of each was seen.

<h2 id="sources" data-rail="Sources"><span class="num">32</span>Sources</h2>

<div class="da-note" markdown="1">
**Software.** The 3D figures use three.js (MIT licence). Everything is self-hosted: nothing is loaded from outside this site. Models, data and scripts are in `bin/tbm_article/` in the site's repository.
</div>

The list is ordered by tag. "Primary" means that a document of the company, agency, journal or standard body itself was read; "opened" that a secondary page was read; "abstract" that the abstract or record was read; "snippet" that only a search result was seen; "data" a series that was downloaded and plotted; "estimate" a number computed for this article.

{% include tbm-refs.html %}

</article>

<script defer src="{{ '/assets/js/concepts.js' | relative_url }}?v={{ site.time | date: '%s' }}"></script>
<script defer src="{{ '/assets/js/figure-tools.js' | relative_url }}?v={{ site.time | date: '%s' }}"></script>
<script defer src="{{ '/assets/js/da-guide.js' | relative_url }}?v={{ site.time | date: '%s' }}"></script>
<script type="module" src="{{ '/assets/js/tbm-figs.js' | relative_url }}?v={{ site.time | date: '%s' }}"></script>
