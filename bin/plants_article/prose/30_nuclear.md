<p class="da-part">Part<strong>Splitting atoms</strong></p>

<h2 id="nuclear" data-rail="Fission">What splitting an atom gives</h2>

A nuclear power plant is a steam power plant. It has a turbine, a condenser, a cooling tower or a river, and a generator, like a coal plant. Only the source of the heat is different: in place of a boiler full of burning coal there is a steel vessel full of water with metal rods in it, and nothing in it burns.

Burning is chemistry. Atoms change partners, and only their outer electrons take part. **Fission** happens in the **nucleus**, the tiny heavy centre of the atom, made of protons and neutrons. The forces there are far stronger, and so is the energy set free when a nucleus breaks.

Almost all reactors use **uranium-235**. The number counts the protons and neutrons in the nucleus. Its much more common sister, uranium-238, has three neutrons more and hardly splits in a normal reactor. Uranium-235 has a rare property: a slow neutron that drifts into it makes it wobble and break in two. The two fragments fly apart, two or three new neutrons are thrown out (2.45 on average), and about 200 million electronvolts of energy are released, which is 3.2 × 10⁻¹¹ joules {% ref cPhys %}.

For one atom that is a lot. For a kettle it is nothing: heating a litre of water from 20 °C to boiling takes about 335,000 joules, so about ten million billion fissions. But a gram of uranium holds many atoms. **One kilogram of uranium-235, completely split, gives about 82 million megajoules** {% ref cPhys %}. A large plant with 3,900 megawatts of heat therefore splits about 4 kilograms of uranium-235 and plutonium in a day {% ref cOwn %}.

Most of the energy starts as the speed of the two fragments. They are stopped by the uranium around them within a tiny fraction of a millimetre, and that braking makes the fuel hot. The rest of the machine exists to carry this heat away.

@@FIG id="nuc-chain" js="nuclear_chain" kind="step by step" title="From one neutron to the next" h="420" caption="Schematic, not to scale: a nucleus is about ten thousand times smaller than its atom. In a steady reactor exactly one neutron from each fission causes the next fission; the others are swallowed or escape. Numbers for uranium-235 and slow neutrons. Source: World Nuclear Association, 2026."@@

The new neutrons are the key to everything that follows. If one of them splits another nucleus, which again releases neutrons, there is a **chain reaction**. There is a catch, though. Fresh neutrons race along at about 7 % of the speed of light, and at that speed they mostly miss: the chance of splitting uranium-235 rises steeply when a neutron is slow {% ref cPhys %}. So the neutrons must be braked, from about 20,000 kilometres per second to about 2 {% ref cPhys %}.

The brake is called the **moderator**. The best thing to stop a billiard ball is another billiard ball of the same weight, and the best thing to stop a neutron is a hydrogen nucleus, which weighs almost the same. Water is full of hydrogen. In most reactors ordinary water therefore does two jobs at once: it slows the neutrons, and it carries the heat away.

This double role is also a built-in brake. If the water gets hotter, it becomes thinner; if it boils away, there is hardly any left. Then the neutrons stay too fast, fewer nuclei split, and the power falls by itself. Engineers call these negative temperature and void coefficients, and power reactors are designed to have them {% ref cPhys %}. The reactor at Chernobyl did not, as we shall see.

{: .da-bridge}
A chain that feeds itself sounds like something that must run away. Whether it does hangs on less than one neutron in a hundred.

<h2 id="nuclear-control" data-rail="Control">Why a reactor can be controlled</h2>

One number describes the state of a reactor. Take all neutrons of one generation and ask how many fissions they cause in the next. This is the **multiplication factor k**. With k = 1 each fission causes exactly one more, and the power stays the same: the reactor is **critical**, which in this trade is the word for normal operation. Below 1 the reaction dies out, above 1 it grows.

Now the worry. In a water-cooled reactor a neutron lives only about a ten-thousandth of a second before it is absorbed {% ref cChain %}. So 10,000 generations fit into one second. If k were 1.001, a tenth of a per cent too much, the power would grow by a factor of about 22,000 in a single second {% ref cOwn %}. No machine and no human could steer that.

What saves the day is a small delay. Of all neutrons, 99.35 % appear at the moment of fission. They are called **prompt**. The other **0.65 %** come late: they are thrown out by some of the fragments when these decay, after a fraction of a second up to more than a minute. These are the **delayed neutrons**, and physicists sort them into six groups with half-lives from 0.2 to 56 seconds {% ref cGroups cPhys %}.

A reactor is run so that the prompt neutrons alone are not quite enough to keep the chain going. It always has to wait for the late ones. The average delay is about 13 seconds, and even though it applies to only 0.65 % of the neutrons, it stretches the average time between generations from 0.0001 to about 0.085 seconds {% ref cOwn %}. With k = 1.001 the power now needs about 38 seconds to double. That is slow enough for a motor that pulls a rod.

Only if k rises by more than those 0.65 %, above about 1.0065, are the prompt neutrons enough on their own. That state is called **prompt critical**, and it is the border no power reactor may cross.

@@FIG id="nuc-kinetics" js="nuclear_kinetics" kind="try it" title="Hold a reactor steady" h="540" caption="Move the rods and watch the power. The curve is calculated live from the point kinetics equations with six groups of delayed neutrons for uranium-235 (total share 0.65 %) and a neutron lifetime of 0.0001 s. Assumed for the third setting: k falls by 0.0001 for each per cent of power, with a delay of 4 s. The rod position in the picture is schematic. Own calculation; group data after Duderstadt and Hamilton."@@

Try the first setting, in which all neutrons are prompt: the smallest touch sends the line off the chart. The second shows the real thing, slow and polite. In the third, the fuel heats up as the power rises. Hot uranium-238 swallows more neutrons, k falls back to 1, and the power settles at a new, slightly higher level without anyone doing anything.

Three tools set k in daily operation:

- **Control rods** contain materials that swallow neutrons greedily: boron, cadmium or hafnium {% ref cReact %}. Pushing them in lowers k, pulling them out raises it. A pressurised water reactor typically has about 70 clusters of such rods {% ref cRods %}. Held up by electromagnets, they drop in by their own weight within seconds if the current fails. This fast shutdown is called a **scram**.
- **Boron in the water.** Boric acid dissolved in the cooling water swallows neutrons evenly throughout the core. Fresh fuel is too lively, so the water starts with much boron, which is slowly removed as the fuel is used up {% ref cPhys %}.
- **Burnable poisons** such as gadolinium are mixed into some of the fuel. They swallow neutrons at first and are used up along with the uranium {% ref cPhys %}.

{: .da-bridge}
So the heat can be set. Next it has to get out of the vessel and into a turbine, without the water that touched the fuel ever leaving the building.

<h2 id="nuclear-pwr" data-rail="Pressurised water">A walk through a pressurised water reactor</h2>

More than 300 of the world's power reactors are **pressurised water reactors**, PWR for short {% ref cReact %}. Germany's last three were of this kind, and so are all the reactors in France. The idea fits in one sentence: water heats up in the reactor under such high pressure that it cannot boil, and hands its heat to a second water circuit, which does boil and drives the turbine.

There are three circuits, and their water never mixes.

| Circuit | What flows | Pressure | Temperature | Where |
|---|---|---|---|---|
| Primary | water that touches the fuel rods | about 155 bar | 290 °C in, 325 °C out | only inside the containment |
| Secondary | water and steam for the turbine | 60 to 70 bar | steam at about 275 to 280 °C | steam generator to turbine and back |
| Cooling | river, sea or tower water | close to atmospheric | near the outside temperature | condenser to cooling tower or river |

The numbers are typical values for a plant with about 3,400 megawatts of heat and 1,100 megawatts of electricity {% ref cPwr cSg cWpwr %}.

@@FIG id="nuc-pwr" js="nuclear_pwr" kind="step by step" title="Three circuits that never touch" h="620" caption="A pressurised water reactor cut open. Shapes simplified and pulled apart so that each circuit can be followed; one of two to four loops is drawn, and pipes are drawn thicker than in reality. Warm colour: primary water that touched the fuel. Teal: secondary water and steam. Grey: cooling water. Values are typical for plants of 1,100 to 1,400 MW. Sources: US NRC; nuclear-power.com; World Nuclear Association."@@

**Why 155 bar?** Water boils at 100 °C only at normal air pressure. In a pressure cooker, at 2 bar, it boils at 120 °C. At 155 bar it boils only at 345 °C, and the hottest water leaves the core at about 325 °C, so it stays liquid with a margin {% ref cWpwr %}. 155 bar is the pressure under 1.5 kilometres of sea. It pushes on every hand-sized patch of the vessel wall with the weight of about 20 tonnes.

That is why the **reactor pressure vessel** is such a massive piece of steel. For a German-style plant of 1,300 megawatts it is about 12 metres high and 5 metres wide inside, with a wall 25 centimetres thick, and it weighs about 530 tonnes empty {% ref cVessel %}.

**The pressuriser** keeps the pressure. It is a tall tank attached to the primary circuit, half full of water, with a cushion of steam above. If the pressure falls, electric heaters boil a little water and the cushion grows. If it rises, a fine spray of cooler water makes some of the steam collapse {% ref cWpwr %}.

**The steam generator** is where the heat changes circuits. Hot primary water runs through thousands of thin tubes bent like hairpins, each about 19 millimetres wide. Secondary water flows around them and boils. A steam generator can be 21 metres tall and weigh up to 800 tonnes, more than the reactor vessel, and a plant has two to six of them {% ref cSg %}. The tube wall is the border: heat passes, water does not.

**The turbine** is larger and slower than in a coal plant of the same output, because the steam is cooler. Steam at 280 °C carries less useful work than steam at 600 °C, so the efficiency is only about **33 %** {% ref cPwr %}. Of three units of heat one becomes electricity, and two go to the river or the cooling tower. The cloud above the tower is water from the third circuit. It has never been near the fuel.

**The containment** wraps the whole primary circuit. In the European EPR it is a shell of prestressed concrete with walls 1.3 metres thick and a steel lining, with a second concrete shell around it {% ref cWall %}. If a primary pipe breaks, the water flashes to steam, and this building has to hold it.

Between the fuel and the outside there are thus several closed skins, one inside the other: the ceramic pellet, which holds most of the radioactive atoms in its own crystals, the metal tube around it, the steel of the primary circuit, and the containment.

{: .da-bridge}
The second circuit costs money, space and some efficiency. One type of reactor leaves it out.

<h2 id="nuclear-bwr" data-rail="Other reactors">Boiling water reactors and other kinds</h2>

In a **boiling water reactor**, BWR, the water boils in the vessel itself, at about 75 bar and 285 °C. The steam goes straight to the turbine {% ref cReact %}. Steam generators and the pressuriser are not needed, and the vessel only has to stand half the pressure.

The price is that the steam has touched the fuel. It carries traces of radioactive atoms, mainly a form of nitrogen made from the oxygen of the water, which disappears within minutes. So the turbine hall has to be shielded during operation {% ref cWbwr %}. The top of the vessel is full of equipment that dries the steam, so the control rods come from **below** and are pushed up; they cannot simply fall. Power is set mostly with the pumps: more flow sweeps the steam bubbles out of the core, more water means better braking of neutrons, and the power rises {% ref cWbwr %}. Germany had both kinds. Fukushima Daiichi had boiling water reactors.

@@FIG id="nuc-bwr" js="nuclear_bwr" kind="compare" title="Pressurised and boiling water, side by side" h="520" caption="The same five questions put to both types. Warm: water or steam that touched the fuel. Teal: clean water and steam. Simplified sections, not to scale. Sources: World Nuclear Association, 2026; Boiling water reactor, Wikipedia."@@

Other types change the moderator or the coolant:

| Type | Moderator | Coolant | Why build it | Where |
|---|---|---|---|---|
| CANDU, pressurised heavy water | heavy water | heavy water | runs on natural uranium, no enrichment | Canada, India {% ref cReact %} |
| AGR, gas-cooled | graphite | carbon dioxide | hot gas, about 41 % efficiency | eight left in the United Kingdom {% ref cReact cAgr %} |
| High-temperature, HTR-PM | graphite | helium | fuel in balls, very hot gas | China, 210 MW, commercial since late 2023 {% ref cHtr %} |
| Fast reactor | none | mostly liquid sodium | turns uranium-238 into new fuel | Russia; India's prototype started its chain reaction on 6 April 2026 {% ref cReact cPfbr %} |

**Heavy water** contains deuterium, hydrogen with an extra neutron. It swallows fewer neutrons than normal water, so even natural uranium with its 0.7 % of uranium-235 can keep a chain going. A **fast reactor** does without a brake. Fast neutrons are caught more often by uranium-238, which then turns into plutonium-239, and that can be split. Some of this happens in every reactor: about a third of the energy of a normal plant comes from plutonium made on the spot {% ref cPhys %}.

**Small modular reactors**, SMR, are not another physics. They are reactors of up to about 300 megawatts {% ref cSmr %}, which are meant to be made in series in a factory. The hope is that series production saves more than small size costs. So far there is little to measure this by. Russia has run two small reactors on a barge in the Arctic since 2020 {% ref cLom %}. China's Linglong One completed its test runs without nuclear heat in December 2025, with commissioning expected during 2026; in mid-December the association still listed it as under construction {% ref cChina %}. In Canada the first of four at Darlington is expected to miss both its 2030 date and its budget of 7.7 billion Canadian dollars for 300 megawatts {% ref cOpg %}.

{: .da-bridge}
All of them need fuel, and here the numbers become hard to believe.

<h2 id="nuclear-fuel" data-rail="Fuel">From ore to a glowing pellet</h2>

Uranium is a metal found in many rocks, usually in traces. It is mined, milled and sold as a yellow or brown powder of uranium oxide. Natural uranium is 0.7 % uranium-235 and 99.3 % uranium-238. For normal reactors the share of uranium-235 is raised to about 3.5 to 5 %; this step is called enrichment {% ref cCycle %}. Then the uranium becomes a black ceramic powder, uranium dioxide, which is pressed and baked at about 1,750 °C into **pellets** just under one centimetre wide and about as long {% ref cFab %}.

@@FIG id="nuc-fuel" js="nuclear_fuel" kind="step by step" title="From pellet to core" h="470" caption="Each step shows the previous part inside the next. Sizes for a pressurised water reactor of about 1,100 MW: 193 assemblies, more than 50,000 rods, some 18 million pellets. Energy per pellet is an own calculation with 5 g of uranium, 45 MWd of heat per kg and 33 % efficiency. Source: World Nuclear Association, 2026."@@

The pellets are stacked in thin tubes of a zirconium alloy, a metal that lets neutrons pass. The tubes, filled with helium and welded shut, are the **fuel rods**. A square bundle of 17 by 17 positions makes a **fuel assembly**: four to five metres high, about 20 centimetres wide, half a tonne or more {% ref cFab %}. The core of a large reactor holds 150 to 250 of them, with 80 to 100 tonnes of uranium in all {% ref cReact %}. Fresh fuel is only weakly radioactive. It becomes dangerous in the reactor, through the fragments of fission.

In operation the middle of a pellet is far hotter than the water a few millimetres away. The average is about 1,250 °C, and uranium dioxide melts at 2,865 °C {% ref cFab %}. That works only because water carries the heat off without a pause.

**Refuelling.** Every 12 to 18 months the plant stops for a few weeks. The vessel is opened under water, a third of the assemblies is taken out, the others are moved around, and fresh ones are added {% ref cCycle %}. An assembly stays in the core for about three years.

**How much per year?** A 1,000 megawatt reactor needs about **27.6 tonnes** of fresh uranium dioxide a year {% ref cCycle %}. By weight, two lorries could carry it. The electricity made from it, about 8.7 terawatt-hours, would take about **2.8 million tonnes of hard coal** in a good modern plant (45 % efficiency, 25 megajoules per kilogram) {% ref cOwn %}. That is a goods train of 2,000 tonnes nearly four times a day, all year.

The honest comparison starts at the mine. For those 27.6 tonnes, 249 tonnes of uranium oxide concentrate are needed, and for that between 20,000 and 400,000 tonnes of ore, depending on how rich the ore is {% ref cCycle %}. Even so, it is seven times less rock than coal at the worst, and more than a hundred times less at the best.

{: .da-bridge}
So much energy in so little material has a dark side. When the chain reaction stops, the heat does not.

<h2 id="nuclear-safety" data-rail="Safety">The heat that cannot be switched off</h2>

When the rods fall in, fission ends within seconds. But the fuel is now full of fragments, and most of them are radioactive. They go on decaying, and every decay gives off heat. This is **decay heat**. In the first second after shutdown it is still 6 to 7 % of full power, after an hour a little over 1 %, after a day about half a per cent {% ref cDecay cPhys %}.

These sound like small numbers. For a reactor with 3,900 megawatts of heat, the 1.12 % left after an hour is about 44 megawatts. That is about 20,000 kettles, in a vessel the size of a small house, an hour *after* switching off. It would boil away about 60 tonnes of water an hour {% ref cOwn %}. If nobody replaces this water, the fuel is uncovered, heats up and melts.

@@FIG id="nuc-decay" js="nuclear_decay" kind="try it" title="After the shutdown" h="480" caption="Decay heat of a reactor with 3,900 MW of heat after three years at full power, from the Way-Wigner approximation P/P0 = 0.066 (t^-0.2 - (t+T)^-0.2), good from about 10 seconds to 100 days and only roughly. Water loss: heating from 25 °C and boiling away at normal pressure. Own calculation; formula: Decay heat, Wikipedia."@@

The whole safety technology of nuclear power can be read as an answer to three tasks: **stop** the chain reaction, **cool** the fuel for as long as it takes, and **enclose** the radioactive material. Every important system exists several times, in separate rooms, with its own diesel generators, so that one fault or one fire cannot take out all of them. The three best-known accidents show what happens when one of the tasks fails.

**Three Mile Island, 28 March 1979: cooling lost by a misunderstanding.** At about four in the morning a feedwater pump failed in this American pressurised water reactor. The reactor shut down as planned. A relief valve on the pressuriser opened, as it should, and then stuck open, while the control room showed it as closed. Water poured out unseen. The operators read the signs the wrong way round and throttled the emergency cooling {% ref cNrcTmi %}. At least 45 % of the core melted, 62 tonnes {% ref cTmi %}. The vessel and the containment held. The two million people around the plant received on average about 0.01 millisievert, less than from a chest X-ray, and no health effects were detected {% ref cNrcTmi %}.

**Chernobyl, 26 April 1986: the chain reaction itself ran away.** The Soviet RBMK reactor used graphite as its moderator and water only as coolant. If the water boiled away, the braking went on, but the neutrons that the water used to swallow were now free. So more steam meant more power, which is a **positive** void coefficient. During a test at night the reactor was at only 200 of its 3,200 megawatts of heat, an unstable state, with almost all rods pulled out {% ref cSeq cChern %}. At 1:23:40 the emergency button was pressed. The rods had graphite sections at their lower ends, and as they moved in they first *raised* the reaction at the bottom of the core {% ref cInsag cSeq %}. Within seconds the power shot up, the fuel burst, and a steam explosion lifted the 1,000 tonne lid. There was no containment of the Western kind. The graphite burned for days.

Two workers died from the explosion, and 28 more people died of acute radiation sickness within months {% ref cChern %}. About 5,000 cases of thyroid cancer in people who were children or teenagers at the time are probably due to radiation; the uncertainty is large {% ref cChern %}. For the later deaths from cancer there are only estimates. In 2005 a group of UN agencies named up to about 4,000 among the most exposed people {% ref cWho %}; others arrive at far higher numbers, because they count very small doses in very many people. Some 350,000 people had to leave their homes {% ref cChern %}.

**Fukushima Daiichi, 11 March 2011: decay heat without power.** An earthquake of magnitude 9.0 cut the power lines. The reactors shut down correctly, and the diesel generators started. About 41 minutes later the tsunami arrived, about 15 metres high, at a plant standing 10 metres above the sea. It flooded 12 of the 13 generators {% ref cFuku %}. Without pumps the water boiled away, just as in the figure above, and in the first three days the cores of units 1, 2 and 3 largely melted. Hot zirconium tubes react with steam and make hydrogen, which blew up the buildings. Nobody died of acute radiation sickness. The evacuation of about 160,000 people had victims, though: authorities count 2,313 deaths in the prefecture among evacuees, from stress, interrupted care and similar causes {% ref cFuku %}. TEPCO does not expect full-scale removal of the melted fuel before 2037 {% ref cDebris %}.

The lessons can be seen in newer designs: basins under the vessel that catch and cool a melted core, devices that turn hydrogen back into water without electricity, and water tanks placed high up that flow by gravity alone.

{: .da-bridge}
Decay heat fades over months and years. The radioactivity behind it takes much longer, and it needs a place.

<h2 id="nuclear-waste" data-rail="Waste">What is left over</h2>

Used fuel looks like fresh fuel. About 95 % of it is still uranium-238 and about 1 % uranium-235. Almost 1 % is plutonium, and only about 3 % are fission products and other heavy atoms {% ref cCycle %}. The small part is what matters. Next to an unshielded assembly fresh from the core a person would receive a deadly dose within a very short time.

The path is always the same at first. The assemblies stand under several metres of water, which cools and shields them, for some years. After ten years a tonne still gives off about one kilowatt, like a small electric heater {% ref cPhys %}, and air is enough. Then they are moved into thick casks of cast iron or steel, in Germany often called by the brand name Castor, and stored in halls.

Some countries, above all France, cut used fuel up and recover uranium and plutonium. This reduces the volume. The fission products remain and are melted into glass.

Not all nuclear waste is alike. In Germany the highly radioactive part is expected to be **about 28,000 cubic metres in some 1,900 casks**. That is 5 to 10 % of the volume of all nuclear waste and holds more than 99 % of the radioactivity {% ref cBge %}. Fuel makes up 10,038 tonnes of it, counted as heavy metal at the end of 2023 {% ref cNapro %}. All of it would fit on a football pitch, four metres high. The rest is low and intermediate level waste such as filters, tools and rubble. Up to 303,000 cubic metres of it are to go into the former iron mine **Konrad** near Salzgitter from the early 2030s {% ref cNapro %}.

**How long?** After about 100,000 years the radioactivity has fallen to about that of the ore the fuel came from {% ref cOnk %}. German law asks for a site that is safe for a million years {% ref cZdf %}. No building lasts that long, but some rocks have not moved for much longer. The plan of all countries is therefore to put the waste deep into old, dry, quiet rock.

@@FIG id="nuc-waste" js="nuclear_waste" kind="step by step" title="Barriers in the rock" h="470" caption="The principle of the Finnish repository Onkalo, simplified and not to scale. Each barrier has its own job, and each should be enough for a long time if another fails. Sources: Posiva, 2026; Al Jazeera, 23 October 2026."@@

**Finland** is the furthest. On the island of Olkiluoto, more than 400 metres down in granite, lies **Onkalo**. On 22 October 2026 the government granted the world's first operating licence for a repository for used fuel, 22 years after digging began {% ref cOnk cPosiva cOnk2 %}. It covers up to 6,500 tonnes of uranium and runs until 2070 {% ref cOnk2 %}. The regulator must still approve the last tests, and I found no report that a real canister had been placed by the end of December 2026.

**Germany** chose a place early and lost it again. In 1977 the government of Lower Saxony named the salt dome at **Gorleben**, close to the border with East Germany. Decades of protest followed, and about 1.5 billion euros went into exploring it between 1979 and 2000 {% ref cGer %}. The site had been picked in a way that many people never accepted. In 2013 the search was started afresh by law, from a blank map. In September 2020 Gorleben was dropped for geological reasons: the rock above the salt does not protect it well enough {% ref cGer cBge %}.

The new search looks at salt, clay and crystalline rock such as granite. The host rock must be at least 100 metres thick and lie at least 300 metres deep {% ref cZdf %}. The area still in play has shrunk from 54 % of the country in 2020 to 25 % in November 2025 and **less than 5 %** in October 2026 {% ref cZdf cBge %}. By the end of 2027 the federal company BGE wants to name a handful or two of regions for exploration, and parliament decides {% ref cBge %}. The law still names 2031 for the final choice; the BGE itself now speaks of the middle of the century {% ref cZdf cBge %}. Until then the casks stand in 16 halls across the country {% ref cZdf %}.

{: .da-bridge}
Germany is thus looking for a grave for an industry that it has already closed.

<h2 id="nuclear-germany" data-rail="German exit">The German exit and taking a plant apart</h2>

In 2010 Germany had 17 reactors, which supplied 133 terawatt-hours, more than a quarter of its electricity {% ref cGer %}. The exit had by then been decided once: an agreement of 2000 and 2001 between the government and the operators gave each plant a remaining amount of electricity, about 32 years of operation on average. In September 2010 a new government extended the running times by 8 to 14 years. Six months later came Fukushima. Eight reactors were closed at once, and in the summer of 2011 parliament decided on an end by 2022 {% ref cGer %}.

Because of the gas crisis after Russia's attack on Ukraine the last three, **Isar 2, Emsland and Neckarwestheim 2**, were allowed to run a few months longer. They were switched off on **15 April 2023** {% ref cGer %}. In 2022 the three had still supplied 32.7 terawatt-hours {% ref cLast %}. Whether this was wise is a question of values as well as numbers. Those in favour of the exit point to the risk of a severe accident, the waste and the cost of new plants. Those against point to paid-off plants with low emissions that were replaced for some years partly by coal and gas.

**Taking a plant apart** is a slow job, worked from the clean parts towards the hot ones:

1. The fuel leaves the reactor and cools in the pool for some years, then goes into casks. With it goes by far the greatest part of the radioactivity.
2. The pipes of the primary circuit are cleaned with chemicals.
3. Turbine hall, pipes and tanks are taken out. The space is used as a workshop.
4. The reactor vessel and the parts inside it have become radioactive themselves, because neutrons hit them for decades. They are sawn up under water by remote control.
5. The concrete surfaces are ground off and measured, square metre by square metre. When the authority releases the building, it is an ordinary building and can be demolished or used.

The controlled area of a German nuclear plant weighs about 200,000 tonnes, and only **about 3 %** of it is radioactive waste for a repository {% ref cGrs %}. The rest can be released after measurement and is recycled or goes to landfill. About 30 such projects are under way in Germany, and experience says each takes years to decades {% ref cGrs %}. RWE expects to finish Emsland by 2038 {% ref cAbbau %}. The operators pay for the dismantling. For storage and final disposal they paid 24.1 billion euros into a public fund in 2017, which held 27.6 billion in June 2026 {% ref cGer %}. If the disposal costs more, the state pays.

{: .da-bridge}
Other countries decided the other way. Whether they get what they hope for depends on two numbers: how long a new plant takes, and what it costs.

<h2 id="nuclear-build" data-rail="Building new">What a new one gives, and what it costs</h2>

A large reactor delivers **1.0 to 1.65 gigawatts** of electricity. What it makes in a year depends on how much it runs. The **capacity factor** compares the real output with the output at full power all year round. For the reactors of the world it was **83.7 %** in 2025, which is high for a power plant {% ref cWnor %}. One gigawatt then gives about 7.3 terawatt-hours a year {% ref cOwn %}. The reason is partly technical and partly money: the fuel is cheap and the building is dear, so an idle reactor is a loss. Reactors can follow demand. French rules allow changes of up to 5 % of full power per minute {% ref cRamp %}. But they earn less when they do.

In December 2026 the World Nuclear Association counts 445 operable reactors with 408 gigawatts in 32 countries, and 81 under construction {% ref cToday %}. The IAEA's database counts fewer in operation, 415 in January 2026, mainly because it lists 23 idle units separately {% ref cPris %}. In 2025 all together made 2,702 terawatt-hours, a record, and about **9 %** of the world's electricity. In the middle of the 1990s it was 17 % {% ref cWnor %}. Output is flat while the world uses more and more. France is the exception with 57 reactors and about two thirds of its electricity from them {% ref cFra %}.

@@FIG id="nuc-build" js="nuclear_build" kind="chart" title="Years from first concrete to the grid" h="560" caption="A selection of large reactors connected since 2018, and Hinkley Point C with its present date of 2030. For comparison, Germany's last three. The mark shows the time planned at the start, where I found it. Counted from the start of construction to the first electricity in the grid. Source: World Nuclear Association Reactor Database, December 2026; plans: Euronews, Europe 1, US EIA, Construction Enquirer."@@

The chart shows two worlds. In China, plants of a proven series were built in about five years: Zhangzhou 2 took 62 months {% ref cWnor %}. The same country needed 8.6 and 9.2 years for its first two EPR, a European design that was new to everyone {% ref cDb %}. In Europe and the United States, where hardly anything had been built for a generation, single first units took 10 to 17 years.

| Plant | Net output | Planned | Latest cost | Per kilowatt |
|---|---|---|---|---|
| Olkiluoto 3, Finland | 1.58 GW | about €3 billion | about €11 billion, estimate by experts {% ref cOlk %} | about €7,000 |
| Flamanville 3, France | 1.63 GW | €3.3 billion | €23.7 billion in 2023 euros, with financing, Court of Auditors {% ref cFla %} | about €14,500 |
| Hinkley Point C, United Kingdom | 2 × 1.63 GW | £18 billion | £35 billion in 2015 prices, £48 billion in today's {% ref cHpc %} | about £10,700 (2015) |
| Vogtle 3 and 4, United States | 2 × 1.12 GW | 14 billion dollars | more than 30 billion dollars {% ref cVog %}, nearly 35 billion with a contractor's payment {% ref cVog2 %} | about 15,700 dollars |
| Hualong One, China | 1.13 GW | | no audited total; older estimates {% ref cChina %} | 2,600 to 3,500 dollars |

The figures per kilowatt are my own division, and they **do not compare exactly**: some contain interest during construction and some do not, and the price years differ. The pattern is clear all the same.

Why so expensive? Four reasons are often given. The designs were not finished when building began. Suppliers and welders had lost practice. Every fault in nuclear-grade steel or concrete has to be proven, repaired and documented. And during all the years of delay the loans cost interest while nothing is earned. A series built by the same teams, one after another, is the best-known cure, and China shows it.

France wants to try this. In December 2026 EDF's board approved six **EPR2** reactors for 72.8 billion euros in 2020 prices, subject to the approval of state aid by the European Commission. The first, at Penly, is meant to run in 2038 {% ref cEpr2 %}. China alone has 41 reactors under construction {% ref cChina %}, about half of all in the world.

{: .da-bridge}
There is one more way to get energy from the nucleus. It has been promised for longer than most reactors have been running.

<h2 id="nuclear-fusion" data-rail="Fusion">And fusion?</h2>

Heavy nuclei give energy when they break, very light ones when they **merge**. That is how the sun shines. On Earth the easiest pair is deuterium and tritium, two heavy forms of hydrogen. Together they make helium and a fast neutron, and release 17.6 million electronvolts {% ref cFus %}. That is less than a tenth of a fission, but the partners are so light that a kilogram gives about four times as much.

The two nuclei repel each other, and to touch they have to collide at tens of millions of degrees. At that temperature the gas is a **plasma**, too hot for any wall. One way is to hold it with magnets in a ring, as in the tokamak **ITER** in France or the stellarator **Wendelstein 7-X** in Greifswald. The other is to crush a tiny pellet with lasers so fast that it burns before it flies apart.

There is real progress. The laser facility NIF in California first got more energy from the pellet than the laser light put in, 3.15 megajoules in December 2022, and reached 8.6 in April 2025. The lasers themselves draw far more from the grid than that. JET in England released 69 megajoules in five seconds in 2023, enough to boil about 200 litres of water. The French tokamak WEST held a plasma for 1,337 seconds in February 2025, without fusing tritium {% ref cFus %}.

No machine has yet delivered electricity. ITER, which is itself only an experiment, plans its first research operation for 2034 and deuterium with tritium for 2039 {% ref cFus %}. Several start-ups name earlier dates. A power plant would also have to breed its own tritium and survive years of fast neutrons, and neither has been shown. Fusion cannot run away like Chernobyl, and it leaves no fission products, although its walls become radioactive. For the electricity supply of the next two decades it should not be counted on.

{: .da-bridge}
So far every machine in this post has made heat first and moved steam or gas second. The next ones do without any heat at all.
