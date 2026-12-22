<p class="da-part">Part II<strong>The machine</strong></p>

<h2 id="hole"><span class="num">00</span>A hole that wants to close</h2>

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

<h2 id="machine"><span class="num">00</span>The machine, taken apart</h2>

The model below is built from code, part by part, in real metres. Its main dimensions follow the 7.1 metre earth pressure machines of Crossrail in London {% include tbm-ref.html k="crossrail-ice" %}; the details are chosen for the drawing. **You can change it**: pick another type, make it three metres wide or seventeen, open or close the cutterhead, add jacks, change the ring. Then press play, or step through it from the face to the tail. Every step pulls one assembly out of the machine, lights it up and opens its data sheet.

{% include tbm.html kind="d3:machine" title="A tunnel boring machine, <em>step by step</em>" caption="Drag to turn, pinch or scroll to zoom, tap a part for its sheet. The sheet gives typical numbers for the diameter you have set; they are rules of thumb, not data of one product. The machine you build can be downloaded as a GLB or STL file and opened in Blender or printed. Schematic model of this article." wide=1 %}

Three things are worth looking for. The first is how **short** the machine proper is. The shield, everything that touches the ground, is about as long as it is wide. The hundred metres behind it are a train of gantries that carry transformers, pumps, grout, segments and the people. The second is how **empty** the middle is: the drive sits in a ring around the edge of the bulkhead, because the centre is needed for the screw or the pipes, and for a person to crawl through. The third is that **every moving thing is doubled by a seal**. In front of the bulkhead is mud under pressure, behind it is a workshop with electric light. Most of the engineering, and most of the disasters, are in the seals.

{: .da-bridge}
That is one machine. There are several families, and the ground decides between them.

<h2 id="types"><span class="num">00</span>Four machines for four kinds of ground</h2>

{% include tbm.html kind="d3:types" title="The families, <em>cut open</em>" caption="Switch between the types. The coloured path is the way of the excavated ground: through a screw, through a pipe, or over a muck ring onto a belt. Schematic model of this article." wide=1 %}

**The gripper machine** is for hard rock that stands by itself. It has no closed shield and builds no concrete ring. Two hydraulic shoes press sideways against the rock, the main beam pushes the cutterhead forward from there, and when the stroke is used up the machine stands on its rear legs, pulls the shoes in and moves them up {% include tbm-ref.html k="daub-sel" %}. The rock is held with bolts, mesh, steel arches and sprayed concrete, only where it needs it. Herrenknecht lists its gripper machines from 3 to 12.5 metres {% include tbm-ref.html k="hk-grip" %}.

**The double shield** is a gripper machine inside a telescope. The rear shield clamps itself to the rock, the front shield bores, and **meanwhile** the segments are set in the tail. Boring and building at the same time is what makes it fast. If the rock is too weak to clamp to, it closes the telescope and pushes off its own ring like a normal shield {% include tbm-ref.html k="daub-sel" %}.

**The earth pressure balance machine**, EPB, is for clay, silt and fine sand. It uses the soil itself as the support. The chamber behind the cutterhead stays full of the soil just dug, kneaded into a paste, and a screw conveyor lets out only as much as comes in. The pressure falls along the screw, by friction, from the pressure of the chamber to that of the tunnel {% include tbm-ref.html k="daub-sel" %}. This is the standard machine for metros, and the kind the reel shows.

**The slurry machine** is for gravel and sand under water, and for very large diameters. The chamber is full of bentonite, a clay suspension. It seals the face with a skin of clay particles, presses on it, and carries the cuttings away through a pipe to a separation plant at the surface. In the version Herrenknecht calls Mixshield an air cushion behind a submerged wall sets the pressure {% include tbm-ref.html k="hk-mix" %}: air is springy, so a burst of water or a stopped pump moves the pressure only a little.

Between them sit the hybrids. **Variable density** machines have a screw and a slurry circuit, and can thicken or thin the support while they drive {% include tbm-ref.html k="daub-sel" %}. Five of the twelve HS2 machines on Herrenknecht's list are of this kind {% include tbm-ref.html k="hk-hs2" %}.

{: .da-bridge}
Which one do you order? The German tunnelling committee has written the answer down as a table, and the table can be played with.

<h2 id="ground"><span class="num">00</span>Choosing the machine for the ground</h2>

The ground is sampled every few dozen metres along the route and described by a handful of numbers. For soil the important ones are the share of **fines** (grains below 0.06 millimetres), which decides whether it makes a paste, and the **permeability**, which decides whether water and slurry run through it. For rock they are strength, how broken it is, how much water flows in, and how much quartz is there to grind the tools away.

{% include tbm.html kind="phys:ground" title="Which machine for <em>this ground</em>?" caption="Set the ground, read the verdict. Symbols after the application tables of DAUB (2025, appendix 3): full circle, main field; half circle, extended field; empty circle, limited; cross, not recommended. The presets are my typical guesses for such ground, not survey data. In DAUB's EPB table two cells are split between two grades; the more cautious one is used." %}

Try London clay, then Munich gravel, and the first choice changes from the earth pressure machine to the slurry machine. In clay there is nothing for a slurry to seal, and separating clay from bentonite is slow and expensive. In gravel there is nothing to make a paste from, and water shoots through the screw. The border between the two is not fixed: foam, polymers and bentonite injected at the face make a sandy soil behave like a richer one, and push the earth pressure machine into ground that used to need slurry {% include tbm-ref.html k="hk-epb" %}. The price is a muck full of additives, whose disposal has to be planned {% include tbm-ref.html k="daub-sel" %}.

{: .da-bridge}
With the type chosen, start at the front.

<p class="da-part">Part III<strong>How it works</strong></p>

<h2 id="head"><span class="num">00</span>The cutterhead</h2>

The disc at the front has to do contradictory things. It must be open, to let the ground through, and closed, to support the face when the machine stands still. It must carry tools on every radius, and leave room for people to reach them from behind. It must be stiff enough to pass the whole thrust to the tools.

{% include tbm.html kind="d3:cutterhead" title="Design <em>a cutterhead</em>" caption="Pick a ground or set the values yourself. The circles are the tracks the tools draw on the face in one turn. In soft ground, scrapers on wide-open spokes peel the soil; in rock, discs on a nearly closed plate crush it. Schematic model of this article." wide=1 %}

A tool at radius $$r$$ travels $$2\pi r$$ per turn, so the outermost ones, the **gauge cutters**, run fastest, wear fastest and decide the diameter of the hole. The rotation is limited by their speed. *Sissi*, one of the Gotthard machines, turned at up to 6 revolutions a minute with a 9.43 metre head {% include tbm-ref.html k="hk-sissi" %}, which gives 3 metres a second at the rim {% include tbm-ref.html k="est-tech" %}. A head twice as wide must turn half as fast. That is why a big machine does not advance as fast as a small one even in the same rock.

{: .da-bridge}
In soil a tool is a blade. In rock it is something stranger: a wheel that cuts without an edge.

<h2 id="disc"><span class="num">00</span>How a wheel breaks granite</h2>

A disc cutter is a steel ring about 43 to 50 centimetres across (the trade says 17 to 20 inches) with a blunt rim about two centimetres wide, free to roll on its own bearing. Nothing drives it. The head presses it on the rock and carries it round. Under the rim the rock is crushed to powder; the powder, squeezed, pushes sideways; cracks run out from it, nearly parallel to the surface. When a crack from one track meets the crack from the next track, a flat **chip** as long as a hand springs off. The disc breaks rock in tension, where rock is ten to twenty times weaker than in compression.

{% include tbm.html kind="phys:disc" title="Discs, cracks and <em>the force they need</em>" caption="Left: three neighbouring tracks in section, penetration exaggerated by about half. Right: normal force on one cutter by the Rostami (CSM) equation as printed in Zhou et al. (2023), for a 432 mm disc with a 19 mm rim. Rock strengths are typical values. Whether the cracks meet is decided here by a rule of thumb (spacing 6 to 20 times the penetration), not by a fracture calculation." wide=1 %}

The force on one cutter follows from the pressure in the crushed zone:

$$
F = P^0\,\varphi\,r\,T, \qquad P^0 = 2.12\,\sqrt[3]{\frac{S\,\sigma_c^2\,\sigma_t}{\varphi\sqrt{r\,T}}}, \qquad \cos\varphi = \frac{r-p}{r}
$$

Here $$r$$ is the radius of the disc, $$T$$ the width of its rim, $$S$$ the spacing of the tracks, $$p$$ the penetration per turn, and $$\sigma_c$$ and $$\sigma_t$$ the compressive and tensile strength of the rock {% include tbm-ref.html k="zhou2023" %}. Press twice as hard and you get far more than twice the penetration: the curve in the figure is steep at first and flattens. Boring gently is a waste, so a rock machine always works close to what its bearings can carry.

How good is the formula? The paper I took it from tested it on a 6.98 metre machine under Qingdao, in granite of 62.5 MPa. The full calculation, cutter by cutter, gave 7,575 kN and 1,726 kNm; the machine measured 7,005 kN and 1,598 kNm {% include tbm-ref.html k="zhou2023" %}. My shortcut in the figure treats all 46 cutters as equal and evenly spaced, and gives 5,931 kN and 1,467 kNm for the same case, 15 and 8 per cent too low {% include tbm-ref.html k="est-tech" %}. Take the figure as right to within a fifth.

For scale: each of Sissi's 66 discs was pressed on the rock with up to 26 tonnes {% include tbm-ref.html k="hk-sissi" %}, the weight of a loaded lorry on a contact patch smaller than a matchbox.

{: .da-bridge}
Pressing is one half of the work; the other half is turning the head against all those wheels, or against a chamber full of mud.

<h2 id="drive"><span class="num">00</span>The drive and its bearing</h2>

{% include tbm.html kind="d3:drive" title="Main bearing, ring gear, <em>pinions</em>" caption="Electric or hydraulic motors sit in a circle, each with a small gearwheel on the large ring gear. Add motors, watch the ratio, pull the drive apart. Schematic model of this article." wide=1 %}

The head is carried by one bearing, and everything the machine does passes through it: the thrust forward, the weight of the head downward, the tilt when one side of the face is harder than the other. It is a **three-row roller bearing**. One row takes the thrust, one the pull backwards, one the radial load. The maker Rothe Erde, whose bearings sit in more than 2,000 machines, supplies them from under 2 to nearly 10 metres across in one piece, and in segments up to 18 metres {% include tbm-ref.html k="rothe" %}. SKF calls it the most critical bearing of the machine, always a custom design. Several lip seals in a row, with grease pumped between them, keep mud and water out for the whole length of the drive, because a machine that has started has no reverse gear {% include tbm-ref.html k="skf" %}.

The torque it must pass grows with the **cube** of the diameter: friction acts on an area, which grows with the square, at a lever arm that grows with the diameter once more. Engineers write

$$
T = \alpha\,D^3
$$

and compare machines by $$\alpha$$.

{% include tbm.html kind="phys:torque" title="Torque against <em>diameter</em>" caption="Fourteen machine types from Herrenknecht's project pages, and the curve for a coefficient you choose. Tap a point for its numbers. Data: Herrenknecht reference pages (Crossrail, HS2, Doha, Follo Line, Gotthard, Tuen Mun–Chek Lap Kok). One maker's machines only, because other makers publish few such figures." %}

The two earth pressure machines of about seven metres show how wide the spread is. Crossrail's had 9,800 kNm {% include tbm-ref.html k="hk-crossrail" %}, Doha's 4,769 {% include tbm-ref.html k="hk-doha" %}: coefficients of 28 and 14. The owner of the first was afraid of getting stuck. The largest machine ever built, 17.63 metres for Hong Kong, has 27,722 kNm {% include tbm-ref.html k="hk-tmclk" %}, a coefficient of only 5. It is a slurry machine and stirs a liquid.

{: .da-bridge}
Next comes what makes a closed machine different from a drill: it has to hold the ground up while it digs.

<h2 id="face"><span class="num">00</span>Holding the face</h2>

Think of the soil in front of the head as a wedge that wants to slide down into the machine, with a column of soil sitting on top of it up to the surface. The machine pushes back with the pressure in its chamber. Too little, and the wedge slides; the column follows, and there is a hole in the street. Too much, and the ground is lifted, or the slurry breaks through to the surface. Between the two is a window, and the driver has to stay in it for months.

{% include tbm.html kind="phys:face" title="Too little, enough, <em>too much</em>" caption="Section through a shield in sand. Move the pressure out of the window and see what happens; make the cover thin or the machine large and watch the window close. Wedge method and safety factors of the German recommendation (DAUB 2016): 1.5 on earth, 1.05 on water, at most 90 % of the weight above the crown, and an operating margin of 0.1 bar for slurry and 0.3 bar for earth paste. The model reproduces DAUB's worked example 8.1. It holds for drained soil such as sand, not for quick loading of soft clay." wide=1 %}

The starting values are DAUB's own example: a 10 metre slurry machine in sand with 15 metres of cover and the water 2 metres below the street. The calculation gives a sliding wedge at 67 degrees, a needed crown pressure of 1.91 bar and an upper limit of 2.30 bar, exactly as printed there {% include tbm-ref.html k="daub-face" %}. After the operating margins, **the allowed band is 0.19 bar wide**, the pressure under two metres of water.

Three lessons are in the sliders. **Water is the main load.** At the axis it needs 1.80 bar, the soil only 0.41. Lower the water table and the problem almost disappears; that is why tunnellers were afraid of water long before they could calculate anything. **Cover is safety.** The upper limit is the weight above the crown, so a shallow tunnel has a low ceiling. **Size is dangerous.** The pressure at the top and bottom of the face differs by the weight of the filling, and the bigger the face, the harder it is to be right at both ends.

What does the pushing at the grain level differs between the machines. In a slurry machine, bentonite soaks a little way into the sand and its clay flakes clog the pores. This **filter cake** is nearly watertight, and the slurry pressure acts on it as on a wall. If the sand is too coarse, no cake forms, the slurry runs off into the ground, and the support becomes weaker the deeper it soaks {% include tbm-ref.html k="daub-face" %}. In an earth pressure machine, the paste touches the face directly and the pressure is read by cells on the bulkhead {% include tbm-ref.html k="daub-sel" %}.

{: .da-bridge}
In an earth pressure machine the window is held by two numbers: how fast it pushes, and how fast the screw turns. Try it.

<h2 id="screw"><span class="num">00</span>You drive</h2>

{% include tbm.html kind="phys:screw" title="Keep the pressure <em>in the band</em>" caption="A 6.6 m earth pressure machine. One second is one minute. The screw turns out soil, the advance brings it in, and the mismatch changes the pressure. The soil gets wetter and drier along the way. Turn on the automatic control when you have had enough. A simple volume balance with constants chosen to feel like a real chamber; not a calibrated model." wide=1 %}

The chamber holds only a few tens of cubic metres and the paste is stiff, so a small mismatch between what comes in and what goes out moves the pressure quickly. A real operator watches half a dozen pressure cells, the torque, the weight of the muck on the belt and the settlement of the street above. The belt scale is the most honest of these: if more soil comes out than the volume of the hole, it came from somewhere else, and there is now a cavity above the machine.

The paste has to be right. Too stiff, and it jams the head; too wet, and it runs through the screw, which then no longer holds pressure. In clay there is a third enemy, **clogging**: the clay sticks to the steel, bridges the openings and bakes. It lowers the advance rate, stops the machine for cleaning and wears the head {% include tbm-ref.html k="daub-sel" %}. Foam is injected through the head partly to prevent this. It is shampoo chemistry: a surfactant, water and a lot of air.

{: .da-bridge}
All of this is pressed against the ground by a ring of hydraulic jacks.

<h2 id="thrust"><span class="num">00</span>What the jacks push against</h2>

{% include tbm.html kind="phys:thrust" title="Where the <em>thrust</em> goes" caption="Parts of the thrust of a closed shield. Bulkhead: pressure times area. Skin: friction on the steel cylinder under the ground's weight. Tools, brushes and back-up are small. Friction, tool pressure and towing force are typical values that I chose; real projects measure and scatter widely." %}

A closed machine of 9.4 metres that was offered for sale had 36 cylinders with 72,500 kilonewtons between them {% include tbm-ref.html k="seli-sheet" %}, the weight of 7,000 tonnes. In rock almost the whole thrust goes into the discs. In soft ground hardly any does. Most of it holds back the pressure on the bulkhead and drags the steel skin through soil that lies on it with its full weight. That is why a shield is slightly conical, why the head cuts a few centimetres more than the shield needs, and why a machine that stands still for a week can be hard to start again: the ground has closed on it.

The jacks push on the edge of the last concrete ring. They work in groups, and the groups are also the steering wheel. To turn left, push harder on the right. The machine cannot follow a line by itself, and wanders around it by a few centimetres; the driver corrects it early and gently, because a hard correction squeezes the ring in the tail and cracks the concrete.

{: .da-bridge}
After one ring's length the jacks are fully out. Now the machine stops being a drill and becomes a building site.

<h2 id="ring"><span class="num">00</span>Building a ring</h2>

{% include tbm.html kind="d3:ringbuild" title="One ring, <em>from push to push</em>" caption="Shove, retract, place, bolt, grout. Play it or drag the time, and change the number of segments. The minutes are round values chosen for the figure. Schematic model of this article." wide=1 %}

The lining comes from a factory at the surface, in curved concrete pieces called **segments**. Five to nine of them, and a wedge-shaped **key** that goes in last, make a ring one to two and a half metres wide. Under London, Crossrail used seven and a key, 30 centimetres thick and 1.6 metres wide {% include tbm-ref.html k="crossrail-ice" %}. For the southern tunnels in Hong Kong, 14 metres in excavated diameter, a ring was 2.2 metres wide and 55 centimetres thick, with six standard segments, two beside the key and the key itself, and rubber gaskets in all joints {% include tbm-ref.html k="lee2023" %}. In Rastatt seven segments made a two-metre ring {% include tbm-ref.html k="ree-rastatt" %}.

The jacks where the next segment goes are pulled in, a few at a time, while the others keep holding the machine against the ground pressure. The **erector**, a rotating arm with a vacuum plate, picks up the segment, turns it into place and holds it until it is bolted and the jacks press it. The key is slid in from the side of the machine. Its taper makes the ring an arch: from then on, the ground pressure closes it.

If all rings were perfect cylinders the tunnel would be straight. So they are made slightly wedge-shaped, a few centimetres wider on one side. Turn each ring by the right angle and the wedges add up to a curve; turn them alternately and they cancel. A ring 6.8 metres across and 1.6 metres wide needs a taper of only 36 millimetres for a curve of 300 metres {% include tbm-ref.html k="daub-ring" %}.

{% include tbm.html kind="d3:steer" title="Curves from <em>wedge-shaped rings</em>" caption="Each ring is a little wider on one side. Rotate them against each other and the tunnel goes straight; keep them aligned and it bends. The taper is exaggerated so that it can be seen. Schematic model of this article." wide=1 %}

The ring is built inside the steel tail, so it is smaller than the hole. When the machine moves on, a gap of ten to twenty centimetres opens all round, and it must be filled in the same minute, or the ground fills it. Grout is pumped through pipes in the tail skin as the machine moves. Many projects now use **two components**, a cement slurry that would stay liquid for days and an accelerator, which meet at the nozzle and gel within seconds {% include tbm-ref.html k="polito-grout" %}. What stops the grout from running into the machine is a set of three or four rows of wire brushes at the end of the tail, with grease between them, sliding along the concrete. That is all there is between the workers and the ground water.

{: .da-bridge}
How well all this was done can be read off a line of nails in the pavement above.

<h2 id="settle"><span class="num">00</span>The city above</h2>

Whatever care is taken, a little more ground comes out than the lining replaces. The missing part, the **volume loss**, travels up and appears at the surface as a shallow trough. In section it has the shape of a bell curve, found by Ralph Peck in 1969 from measurements and still used for every city tunnel:

$$
s(x) = \frac{V}{\sqrt{2\pi}\,i}\;e^{-x^2/2i^2}, \qquad i = K z_0
$$

with $$V$$ the lost volume per metre of tunnel, $$z_0$$ the depth of its axis and $$K$$ a number for the soil. For London clay it is typically 0.5 {% include tbm-ref.html k="kempton" %}; sand gives a narrower and deeper trough.

{% include tbm.html kind="phys:settle" title="The trough <em>in the street</em>" caption="Gaussian settlement trough. Change the volume loss and the depth. Settlement is strongly exaggerated (the factor is given below the drawing). K of 0.3 for sand is a typical value." wide=1 %}

Numbers from real drives: under Hyde Park, Crossrail's machines lost less than 0.8 per cent on the first tunnel and less than 1.4 on the second, which passed through ground the first had already loosened {% include tbm-ref.html k="wan2017" %}. Under new land in Hong Kong it was 1.27 to 2.07 per cent near the sea wall, and below 0.6 where concrete panels had been put in beside the tunnel to carry the load {% include tbm-ref.html k="lee2023" %}. An older open-face tunnel in the same ground would have lost several times as much. This is the quiet triumph of the closed machine: a train line can be put 25 metres under a cathedral, and the cathedral sinks by the thickness of a finger.

{: .da-bridge}
Now put the steps together and ask the question the client asks: how long will it take?

<h2 id="cycle"><span class="num">00</span>A day in the tunnel</h2>

{% include tbm.html kind="phys:cycle" title="Twenty-four hours, <em>ring by ring</em>" caption="Change the speed, the building time and the share of the day in which the machine works at all. The muck is counted as 1.6 times its volume in the ground, in lorries of 12 cubic metres. The starting values are typical for a metro machine in soft ground." wide=1 %}

Play with the sliders and an uncomfortable fact appears: **boring faster hardly helps.** With the starting values a ring takes 31 minutes to bore and 35 to build, in a day of which just over half is worked. Double the boring speed and you gain a third. Raise the share of working time from 55 to 75 per cent and you gain just as much without touching the machine. What stops a tunnel is rarely the cutting. It is a belt that has to be extended, a segment train that is late, a tool change, a missing pump. The best sites are the best-organised ones, not the ones with the strongest machine.

{% include tbm.html kind="phys:records" title="The best days <em>and months</em>" caption="Best day and best month by diameter class. The dark mark is the best month divided by 30.4 days. Data: Robbins, TBM Performance World Records, read on 22 December 2026." %}

The records say the same. The best day ever, 172.4 metres, was reached near Katoomba in Australia with a machine of 3 to 4 metres {% include tbm-ref.html k="robbins-rec" %}. In every class the average day of the best month is only two fifths to three quarters of the best single day. Crossrail's best day was 59 rings, 94.4 metres. The average of its machines, with delays already left out, was between 8 and 19 rings a day {% include tbm-ref.html k="crossrail-ice" %}.

{: .da-bridge}
The most dangerous reason to stop is a worn tool, because it is on the wrong side of the bulkhead.

<h2 id="people"><span class="num">00</span>People in the chamber</h2>

Tools wear out. Someone has to go into the chamber, between the bulkhead and the face, and change them. In good ground the chamber is emptied and the crew walks in. In bad ground part of the filling is replaced by **compressed air**, which presses on the filter cake as the slurry did, and the crew enters through an air lock and works in it.

At two bars this is unpleasant. Above about three and a half it stops being practical: in Hong Kong the law sets 3.45 bars as the ordinary limit, and by the tables, 1.5 hours of work cost 2.5 hours of decompression. One disc takes about an hour to change, a large head has more than a hundred, and the two 14 metre machines there used up more than 1,200 of them. So the project borrowed a method from offshore diving. Teams of four lived for 28 days in a pressurised habitat at the surface, were carried to the machine in a pressurised shuttle, worked six hours a day in a mixture with helium, and were decompressed only once, over the last three days {% include tbm-ref.html k="hkie-sat" %}. They worked at up to 6 bars {% include tbm-ref.html k="lee2023" %}. The highest pressure at which people have worked in a machine is reported as about 10.5 bars, under the Bosphorus {% include tbm-ref.html k="uhms" %}.

The direction is away from this. On the same project a robot arm was used to take out worn discs and put in new ones {% include tbm-ref.html k="lee2023" %}, and on large machines the spokes are now hollow and accessible at normal pressure, so that a cutter can be pulled back into the arm and changed from inside.

{: .da-bridge}
Before a machine can do any of this it has to get into the ground, and at the end it has to get out.

<h2 id="launch"><span class="num">00</span>Starting and arriving</h2>

{% include tbm.html kind="d3:launch" title="From the shaft <em>into the ground</em>" caption="The machine goes down in pieces, is put together on a cradle, pushes off a steel frame and builds its first rings in the open shaft. The gantries follow as the tunnel makes room. Schematic model of this article." wide=1 %}

A shield cannot push off air. In the launch shaft a **reaction frame** of steel stands in for the tunnel, and the first rings, which are taken out again later, lead the force to it. The first metres are the most delicate of the whole drive: the machine leaves a sealed concrete wall and enters open ground, and there is no filled gap and no completed tunnel yet to hold the water back. The ground there is often frozen or injected with cement, and the wall gets a rubber seal around the opening. The arrival is the same problem in reverse.

For the largest machine of Hong Kong the whole thing weighed 4,850 tonnes and was 120 metres long. It first drove 650 metres at 17.6 metres in diameter, then was rebuilt underground to 14 metres and sent on {% include tbm-ref.html k="hk-tmclk" %}. More often the end is less glamorous. If there is no exit shaft, the insides are taken out through the tunnel, the shield is left in the ground, and concrete is poured into it.

{: .da-bridge}
That is how it should go. Two cases show how it can go otherwise.

<h2 id="wrong"><span class="num">00</span>When it goes wrong</h2>

**Seattle, 2013.** *Bertha*, 17.5 metres across, was then the largest tunnel boring machine in the world. In December 2013, about 300 metres into the drive, it stopped. It had struck a steel pipe left over from ground water measurements, and it was overheating: the seals of the main bearing were damaged. A shaft was dug in front of the machine and the front end was lifted out in March 2015. Boring began again on 22 December 2015, and the machine broke through in April 2017. The two lost years were expected to cost 223 million dollars; the machine itself had cost 80 million. What damaged the bearing first is still unclear. Contractor, insurers, maker and state each told it differently {% include tbm-ref.html k="wiki-bertha" %}.

**Rastatt, 2017.** Two slurry machines were driving a rail tunnel under the busiest freight line between the North Sea and the Alps, through sand full of ground water, with only about five metres of cover at the crossing. The ground was frozen for the passage. On 12 August water broke into the eastern tunnel just behind the shield, at the freshly built rings; about fifty metres failed, and the rails above bent. The section up to the machine was filled with 10,500 cubic metres of concrete, with the machine inside {% include tbm-ref.html k="ree-rastatt" %}. The rails were back in October, the machine was dug out in pieces by December 2024, and the tunnel opened this month, on 4 December 2026. The cause has not been published to this day {% include tbm-ref.html k="ingen-rastatt" %}.

Neither machine failed at cutting. One failed at a seal, the other at the joint between machine and lining. The figures above show why: those are the places where the pressure of the ground is held by something thin.

{: .da-bridge}
So much for the machine. Someone has to build it, sell it, buy it and make it pay.
