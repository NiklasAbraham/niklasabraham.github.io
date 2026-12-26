<p class="da-part">Part I<strong>What steel is</strong></p>

<h2 id="what" data-rail="Iron and a little carbon">Iron with a little carbon</h2>

Pure iron is a disappointing metal. It is soft enough to bend, it rusts, and few things are made of it. Dissolve a fraction of a per cent of carbon in it, cool it in the right way, and it becomes the material that carries nearly everything heavy that people build. That is **steel**: an alloy of iron with, as a rule of thumb, less than 2 % carbon by weight {% ref s:what %}. Most of it contains far less, often around a tenth of a per cent. Above about 2 % the metal is called **cast iron**, which pours well and breaks easily.

The world made 1,849 million tonnes of crude steel in 2025 {% ref s:book %}. In 1900 it was 28 million {% ref s:yrb %}. On average each person used 209 kg of finished steel in the year, a German 347 kg, a South Korean 844 kg, an Indian 109 kg {% ref s:book %}. A little over half goes into buildings and infrastructure, 16 % into machinery and 12 % into cars and trucks {% ref s:book %}. A car in the EU holds 800 to 900 kg of it {% ref s:auto %}, the frame of a small office block 35 to 40 kg for every square metre of floor {% ref s:build %}.

What matters for the rest of the article is how much is already there. The iron and steel in use around the world came to about 4.2 tonnes per person in 2019 {% ref s:stock %}. The estimate for Europe, North America and the rich parts of Asia is 10 to 12 tonnes, for China about 8, for India, Africa and South America 1 to 2 {% ref s:stock2 %}. Those numbers explain two things at once: why poorer countries will want a lot more steel, and why rich ones could one day live largely on what they scrap.

There is no such thing as "steel", though. The industry's association counts more than 3,500 grades {% ref s:what %}, and the difference between a paper clip and a surgical blade lies in what besides iron is in them and in how the metal was worked and cooled.

{: .da-bridge}
So the first thing to understand is what carbon does between the iron atoms.

<h2 id="phases" data-rail="Carbon in iron">What carbon does in iron</h2>

Iron atoms stack themselves in one of two ways. At room temperature they sit at the corners of a cube with one more in the centre. This form is called **ferrite**. Above 912 °C they rearrange into a cube with an atom in the middle of each face, called **austenite** {% ref s:fe2 %}. Austenite is packed more tightly overall, but its gaps are larger, and carbon atoms fit into them. It can hold up to 2.14 % carbon. Ferrite can hold 0.022 %, about a hundredth of that {% ref s:ph %}.

All of steelmaking's heat treatment lives off this difference. Heat steel until it is austenite, and the carbon dissolves. Cool it, and the iron wants to become ferrite, which has no room for the carbon. The carbon has to go somewhere. If it has time, it gathers with iron in a hard, brittle compound, Fe₃C or **cementite**. At exactly 0.76 % carbon this happens at 727 °C all at once, and the result is a fine stack of alternating soft and hard plates called **pearlite** {% ref s:ph s:ms %}. Under the microscope it shimmers like mother-of-pearl, hence the name.

{% include st.html kind="phase" title="The iron and carbon map: <em>move the point</em>" caption="Drag across the diagram, or use the buttons. Below, the share of each phase follows from the lever rule, the balance between the two ends of the horizontal line. The boundaries are redrawn with simple curves through the known corner points, the small corner of delta ferrite near the melting point is left out, and the diagram describes slow cooling only." %}

Two corners of this map run the industry. One is the lowest melting point, 4.3 % carbon at about 1,147 °C {% ref s:aef %}, almost 400 degrees below that of pure iron at 1,538 °C {% ref s:fe %}. A blast furnace full of coke always ends up near there, which is why its iron flows at temperatures that a pre-industrial furnace could reach, and why it comes out with far too much carbon. The other is the pearlite point at 0.76 % carbon, the landmark from which the structure of ordinary steels is read.

{: .da-bridge}
The map assumes that the steel has all the time in the world. Take the time away and something else happens.

<h2 id="quench" data-rail="Cooling">Cooling decides the rest</h2>

If red-hot steel is plunged into water, the carbon has no time to move. The iron still flips from one stacking to the other, but it does so with the carbon trapped inside, and the crystal is stretched out of shape. This strained structure is **martensite**. Its distortion blocks the sliding of atomic layers by which metals bend, and so it is very hard, and brittle too {% ref s:ms s:inter %}. The edge of every quenched blade in history was martensite, long before anybody knew the word.

Between the slow and the fast extreme lies **bainite**, a fine mixture of ferrite plates and carbide {% ref s:ms %}. And brittleness can be cured afterwards: heat martensite again gently, let some of the carbon come out as tiny particles, and most of the strength stays while the toughness returns. This is **tempering**. How hard a given steel gets at a given cooling rate has been measured many times and put into formulas, among them those of Maynier and colleagues {% ref x:maynier %}, on which the next figure is modelled.

{% include st.html kind="quench" title="Same steel, different cooling: <em>set carbon and speed</em>" caption="Carbon content and cooling rate decide the structure and the hardness. The model uses formulas of the kind that Maynier and colleagues fitted to some 300 cooling diagrams, simplified for this figure, for a steel with 1.2 % manganese. Tensile strength is estimated from hardness. Good for tendencies between 0.1 and 0.5 % carbon, unsuitable for choosing a heat treatment." %}

The start temperature of martensite can be estimated with a famous little formula, which K. W. Andrews fitted in 1965. All contents are in per cent by weight {% ref s:and %}:

$$M_s\,[^\circ\text{C}] = 539 - 423\,\text{C} - 30.4\,\text{Mn} - 17.7\,\text{Ni} - 12.1\,\text{Cr} - 7.5\,\text{Mo}$$

Carbon has by far the largest factor. The more of it there is, the further the steel has to be cooled before it hardens at all, and the harder it then gets. A fit to measurements on quenched steels puts martensite at about 6.1 gigapascals with 0.27 % carbon and 7.7 with 0.52 % {% ref s:hv %}.

There is one more way to make steel stronger, and it is the only one that also makes it tougher: smaller grains. A metal is a patchwork of crystals, and each boundary stops the sliding. For ordinary low-carbon steel the yield stress follows

$$\sigma_y\,[\text{MPa}] = 100 + \frac{600}{\sqrt{d\,[\mu\text{m}]}}$$

so that shrinking the grains from 25 to 4 thousandths of a millimetre raises it from 220 to 400 MPa, without a gram of extra alloy {% ref s:hp6 %}. This is why a modern [rolling mill](#rolling) is as much a heat treatment as a shaping machine.

{: .da-bridge}
Carbon, cooling and grain size are the three basic levers. The fourth is everything else that can be stirred in.

<h2 id="alloys" data-rail="Alloys and strength">A pinch of something else</h2>

The other ingredients are mostly added in small amounts, each for a reason.

- **Manganese** and **silicon** strengthen the iron simply by sitting in it. Silicon also takes oxygen out of the melt {% ref s:ele %}.
- **Niobium**, **vanadium** and **titanium** work in amounts of a tenth of a per cent or less. They form tiny hard particles that keep the grains small or strengthen the iron directly {% ref s:ele %}.
- **Chromium**, from 10.5 % upwards, makes steel stainless. It forms an oxide skin so thin that it is invisible, and the skin heals itself when scratched {% ref s:st %}.
- **Nickel** keeps the austenite stable down to room temperature {% ref s:all %}.
- **Molybdenum** and **boron** delay the transformation, so that thick parts harden all the way through. Of boron, less than 20 millionths by weight is enough {% ref s:mo %}.

What comes out covers a wide range of strength.

{% include st-fig.html src="steel-article/media/strength.webp" title="How much pull each material stands" caption="Tensile strength in megapascals: minimum or nominal values, a typical one for the press-hardened part; concrete is the mean value in tension, for which it is not meant. Steel values are for hollow sections (S235, S355), cold-rolled car sheet, press-hardened parts and piano wire of 1 mm. Sources: design handbooks and manufacturers' tables, named in the text." %}

Ordinary structural steel is rated at 360 to 510 MPa {% ref s:tube %}. Dual-phase sheet for cars, with islands of martensite in soft ferrite, 600 {% ref s:ele s:dp %}. The pillar beside a car door is pressed at over 900 °C and quenched in the die itself, which gives about 1,500 {% ref s:press %}. Piano wire of 1 mm reaches more than 2,000 {% ref s:wire %}: a wire that thin could carry two grown men. High-strength aluminium for profiles is at 310 {% ref s:al2 %}. Concrete, in tension, at 3 {% ref s:conc %}, which is the whole reason for reinforcing bars.

Some grades are made for other properties altogether. **Electrical steel**, alloyed with silicon, guides magnetic fields with little loss: with carefully aligned grains in [transformers](/blog/2026/electrical-grid/#hardware), with grains pointing every way in motors {% ref s:el %}. Without it there would be no grid.

{: .da-bridge}
People made steel for three thousand years without knowing any of this. What they lacked was a way to make a lot of it.

<h2 id="history" data-rail="A short history">How it became cheap</h2>

The oldest iron objects did not come from ore. Nine beads from two graves at Gerzeh in Egypt, made around 3200 BCE, are hammered from a meteorite {% ref s:met %}. Smelting came later, in Anatolia around 1500 BCE by the usual account {% ref s:hist %}. For most of history an iron furnace never melted its iron. Ore was heated with charcoal until a spongy lump remained, the **bloom**, and a smith beat the slag out of it {% ref s:hist %}. China went another way: a piece of cast iron from Jiangsu is dated to the early fifth century BCE, and by the first century BCE Chinese works ran blast furnaces and refined the product in a second step {% ref s:chin %}. That is the two-stage process still in use today.

Then come five dates.

- **1709.** Abraham Darby runs a blast furnace on coke instead of charcoal {% ref s:hist %}. Smelting no longer has to depend on forests.
- **1856.** Henry Bessemer blows air through liquid pig iron. The carbon and silicon burn, and their heat keeps the metal liquid without any fuel {% ref s:hist %}. It looks absurd, cold air making iron hotter, and it is still the principle of most steel made today.
- **1878.** Sidney Gilchrist Thomas and his cousin Percy Gilchrist line the vessel with a basic material and add lime, which removes phosphorus {% ref s:lorrb %}. The phosphorus-rich ores of Lorraine and Luxembourg become usable. A year later the works at Hörde and Meiderich adopt the process {% ref s:thomt %}, and with it the Ruhr.
- **1899 and 1900.** Paul Héroult builds an industrial electric arc furnace in Savoy and sells the first steel from it {% ref s:un s:eaf %}.
- **1952.** In Linz, VÖEST taps the first 30 tonnes from a vessel that uses pure oxygen in place of air {% ref s:ld %}. Named after Linz and Donawitz, the LD process displaced nearly every earlier way of turning pig iron into steel.

{% include st-fig.html src="steel-article/media/rails.webp" title="What thirty years of Bessemer steel did to a price" caption="Average annual price of steel rails at Pennsylvania mills, in dollars of the time per long ton (1,016 kg). Table 281 of the source; only the years shown here were read out. The rebound in 1899 shows how much the end point matters." %}

A steel rail cost 166 dollars per ton in Pennsylvania in 1867 and less than 18 in 1898, a fall of 89 % {% ref s:price %}. Longer-lasting railways, skyscrapers and steel battleships rode on that curve.

{: .da-bridge}
The recipe has changed little since. It starts with three things dug out of the ground, or picked up from it.
