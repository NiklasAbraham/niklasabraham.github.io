<p class="da-part">Part<strong>The crystal and the snowpack</strong></p>

<h2 id="cr-lattice" data-rail="Why six sides">Why six sides</h2>

Everything a skier stands on began as vapour. A star of four millimetres weighs 73 millionths of a gram {% ref y:tak %}. By my calculation that is the water of 140,000 cloud droplets, each a hundredth of a millimetre across, taken out of the air molecule by molecule.

The six corners are decided at the very bottom. In ice every water molecule holds on to four others, 0.28 millionths of a millimetre away {% ref y:ice %}. Molecules bound in this way form rings of six, and the rings stack into a lattice with six equal directions in the plane and one direction, the axis, that stands apart. A crystal grows by adding molecules to this lattice, so its outline repeats the six directions on a scale ten million times larger. Johannes Kepler already looked for the reason in the packing of small parts, in a New Year's gift of 1611 {% ref y:kepler %}.

{% include sk.html kind="crystal-lattice" title="Ice to turn by hand" caption="Drag to turn. The oxygen atoms and the bonds between them, from the measured cell of ice at −23 °C. The water in the second view is my own molecular dynamics run with 104 molecules in the box in which 96 fit as ice." %}

The rings are wide open, and that has a consequence for the whole planet. When ice melts, part of the lattice collapses, and the molecules move closer together. Ice weighs 917 kilograms per cubic metre, water at the same temperature almost 1,000 {% ref y:ice %} {% ref y:us %}. So ice floats, with 92 percent of it below the surface. Even before that, cold water stays on top, because fresh water is densest at 4 °C, and so lakes freeze from above.

<h2 id="cr-grow" data-rail="Growing one">Growing one</h2>

A corner of the small hexagon reaches further into the moist air than the middle of a face. It meets more vapour, grows faster, and then reaches further still. The effect feeds itself, and out of a plate comes a star. How strongly it acts depends on how fast the air can deliver vapour and how willingly the surface takes it up. Slow growth gives the molecules time to fill the faces, and the crystal stays a plain hexagon. Fast growth gives branches.

The figure below computes this. The rules come from the mathematicians Janko Gravner and David Griffeath {% ref y:g2 %}: vapour wanders from cell to cell, freezes where it touches ice, and a cell with many frozen neighbours joins the crystal more easily than one on an open face. Nothing in the rules says "star".

{% include sk.html kind="crystal-grow" wide=true title="Grow a snow crystal" caption="Drag the dot through temperature and moisture while the crystal grows. The dashed line is the vapour in a cloud of droplets. Model after Gravner and Griffeath (2008) on up to 110,000 cells, fewer on a slow device; which weather belongs to which parameters is my own setting, made to follow the laboratory. The side view takes its proportions from measured crystals and is no part of the model." %}

Two things can be seen in it. A change of weather is written into all six arms at the same moment, because they sit less than a few millimetres apart and pass through the same air. That is the whole secret of the likeness of the arms; they know nothing of each other. And a crystal keeps its past. Grown as a plate, it later puts out branches from its corners, and back in dry air the branches end in small plates. Ukichiro Nakaya, who in March 1936 grew the first snow crystal in a laboratory, on a rabbit hair {% ref y:hok %}, is remembered for reading a flake as a letter from the sky.

{% include sk-photo.html id="cr_00" title="A letter from the sky" caption="A real crystal, photographed outdoors in February 2021. The six-sided plate in the middle came first; after that the air grew moister." %}

It follows that two large stars will hardly ever be the same, since no two take the same path. It also follows how to make a pair that comes close. The physicist Kenneth Libbrecht grew two crystals side by side under the same changing conditions. After 16 minutes both measured 2.0 millimetres, and an enlargement still showed differences {% ref y:twins %}.

<h2 id="cr-shapes" data-rail="Which weather, which shape">Which weather, which shape</h2>

Temperature decides whether a crystal grows in width or in length, and it changes its mind three times. Just below zero there are thin plates, around −5 °C needles and columns, around −15 plates and stars again, and in deeper cold both. Moisture decides how far it goes: little of it gives compact forms, much of it gives branches and thin needles {% ref y:lib %}.

{% include sk.html kind="crystal-shapes" title="The map of shapes" caption="Tap a crystal. Temperature falls to the right, the vapour beyond what ice can hold rises upwards. The line shows a cloud full of droplets; above it only laboratories get. After Nakaya's diagram in the version of Libbrecht (2005); the borders between the fields are gradual." %}

The order was found in boxes like the one below, warm and wet at the top, cold at the bottom, with a thread hanging through all temperatures at once. Along the thread the crystals change their habit from one centimetre to the next. Why the surface of ice behaves in this way is still argued about. Libbrecht's proposal has to do with very narrow faces, which are thought to take up molecules more easily than wide ones at certain temperatures {% ref y:sda %}.

{% include sk-iso.html id="flake-model" name="flake" title="A cloud in a box: <em>move the microscope</em>" caption="@@CAP flake@@" %}

People have been sorting snow crystals for as long as they have looked at them closely. A scheme of 1966 has 80 classes {% ref y:mag %}, one of 2013 has 121, with sleet and hail among them {% ref y:kik %}. Here are 43 kinds, from the plain plate to what becomes of them on the ground.

{% include sk.html kind="crystal-atlas" wide=true title="Forty-three kinds of snow" caption="Tap one to enlarge it. All are drawn by code: the stars and plates come from the growth model above, the others are built from their measured proportions. Not to one scale. The codes are those of Magono and Lee (1966) in the air and of the international classification of 2009 on the ground." %}

{% include sk-photo.html ids="crystal_08 crystal_05 bentley_00" title="Grown out of vapour" caption="Left, a six-armed star under the electron microscope, coloured afterwards. Middle, a column with a plate at each end and frost on it. Right, crystals photographed by Wilson Bentley in Vermont around 1900." %}

The perfect star is the exception among them. Nobody has a sound figure for how rare it is, but one can say how much the pictures mislead. When Nakaya and a colleague went through the published pictures of Wilson Bentley, who photographed crystals in Vermont for decades, they found over 2,000 regular stars and plates and only about 200 others {% ref y:nakclass %}. In real snowfall most crystals are irregular, broken, or thick with frozen droplets.

<h2 id="cr-numbers" data-rail="Growth in numbers">Growth in numbers</h2>

In a cloud of droplets the air holds as much vapour as water allows. Ice binds its molecules more firmly and would be content with less. The difference is what a crystal lives on. It is greatest at −12 °C, and even there it is only 0.22 grams in a cubic metre of air.

{% include sk-fig.html src="ski-article/media/crystal_growth.webp" title="Where crystals grow fastest" caption="Above, the difference between the vapour in a cloud of droplets and what ice can hold, calculated after Murphy and Koop (2005). Below, crystals that floated freely in a vertical wind tunnel for ten minutes. The scale is logarithmic. Source: Takahashi and others (1991), table 2." %}

If supply were all that mattered, growth would have one broad peak. Measured growth has two sharp ones. In a Japanese wind tunnel, where crystals hang in a rising stream of air as in a real cloud, the star at −14.4 °C was 1.36 millimetres wide after ten minutes and 0.015 millimetres thick {% ref y:tak %}. It was 90 times as wide as thick. A disc of office paper with these proportions would measure nine millimetres. At −5.3 °C the crystal was more than five times as long as wide.

{% include sk.html kind="crystal-prism" title="Ten crystals in a cloud" caption="Move the time. All ten crystals are drawn to one scale and to the measured width and height, seen at an angle from above; the outlines are simplified. Eight of the ten were measured for only 12 to 20 minutes. Source: Takahashi and others (1991), tables 2, 4 and 5." %}

The same tunnel shows how much shape is worth. After half an hour the star was four millimetres wide. Nothing else in that tunnel came near it, although most of the others were followed for only 12 to 20 minutes. The reason is that a thin wide sheet reaches a great deal of fresh air for little ice. It pays with speed. A star of this size falls at only 30 centimetres a second, so it stays in the cloud longer and has all the more time to grow.

{% include sk-fig.html src="ski-article/media/crystal_fall.webp" title="How fast snow falls" caption="Each line covers the sizes that were measured. Rime is frozen droplets on the crystal. Sources: Locatelli and Hobbs (1974), fits to observations in the Cascades; Takahashi and others (1991) for the star without rime." %}

What reaches the ground is mostly no single crystal. Arms hook into each other, and near zero degrees surfaces stick, so flakes are clumps of many crystals, hundreds of them in a big fluffy one {% ref y:snow %}. A camera at the ski area of Alta in Utah timed 9,093 of them in free fall; on average they measured 3.6 millimetres and fell at 0.72 metres a second {% ref y:masc %}. From a cloud one kilometre up that takes 23 minutes. Crystals that fly through many droplets collect a crust of rime until the star has vanished and a small white ball is left, the graupel that rattles on a jacket.

{% include sk-fig.html src="ski-article/media/crystal_sizes.webp" wide=true title="From the molecule to the flake" caption="Each step on the scale is ten times the one before. Sources: Chaplin; Takahashi and others (1991); Nakaya and Sekido (1936); Garrett and Yuter (2014); Libbrecht; NC State University; Guinness World Records." %}

{% include sk-photo.html id="cr_01" title="On the way to graupel" caption="A star that has flown through a cloud of droplets. Each one froze where it struck." %}

The largest single crystal on record came down in Cochrane, Ontario, on 30 December 2003, ten millimetres from tip to tip {% ref y:monster %}. Clumps get larger. The most often quoted is the one of 38 centimetres that a rancher in Montana is said to have found in January 1887. No picture exists, not even the place is agreed on, and the largest clumps that a researcher in the field has photographed measured about four {% ref y:ncsu %}.

<h2 id="cr-ground" data-rail="Life on the ground">Life on the ground</h2>

A snow crystal is at its best at the moment it lands. From then on it is in the wrong shape. Molecules on a sharp tip are held by fewer neighbours than those in a hollow. They leave the tips as vapour and settle in the hollows, and all that without any melting, at −5 °C as at −30. The arms get thin and break, the pieces become round, and where two of them touch, a neck of ice grows between them.

{% include sk.html kind="crystal-age" wide=true title="Snow under the microscope" caption="The first setting shows cold, even snow, the second a thin cover between warm ground and icy air, the third three days of thaw and then frost. A flat model of my own: surfaces move by their curvature, the amount of ice stays the same. Its clock follows measured snow, whose surface halves in 14 days at −40 °C and in 5 days at −1 (Cabanes and others, 2003); the exchange under a temperature difference follows Pinzer and others (2012). Growth in wet snow is assumed to be 15 times as fast." %}

The ageing can be measured by the surface of the ice. A kilogram of fresh starry snow has 85 square metres of it, on average over 23 samples, about as much as a flat {% ref y:dom %}. In snow whose crystals can just be recognised it is 40, in old rounded snow 21, in a crust frozen to solid ice 3. A fit to measurements in the French Alps and the Arctic gives 5 days for the surface to halve close to zero, and 14 at −40 °C {% ref y:leg1 %}.

{% include sk-fig.html src="ski-article/media/crystal_surface.webp" title="The surface that is lost" caption="Surface of the ice in one kilogram of snow. Each dot is a sample, the bar is the mean. Measured by the amount of methane that sticks to the ice at −196 °C. Source: Domine and others (2007), table 1, six of 15 kinds." %}

The necks are what turns powder into ground that carries. They begin at once. In an experiment ice tips pressed together stuck within fractions of a second {% ref y:szweb %}, and in sifted snow at −10 °C the resistance doubled within an hour and tripled in six to seven {% ref y:neck %}. This is why a groomed piste is left alone at night, and why the debris of an avalanche sets like concrete.

<h3>Vapour on the move</h3>

Now let the ground be warm and the air cold. In the pores near the ground the air holds more vapour than higher up, and so vapour climbs. It leaves the top of one grain, crosses the pore and settles on the underside of the next. The grains lose their roundness from above and grow flat faces and steps from below.

How much ice takes part became visible when researchers filmed the process in an X-ray scanner. With a difference of about 50 °C per metre, up to 60 percent of all the ice changed its place in a single day. After four to six days 98 percent of the tiny cells that were ice at the start had been vapour in between {% ref y:pin %}. The layer looks as if it were lying still. In truth almost all of it has moved.

If this goes on for weeks, cups of several millimetres grow with steps on their faces, barely joined to one another. This is depth hoar, and it pours out of the hand like sugar. It takes a difference of somewhere between 10 and 25 degrees per metre {% ref y:taill %} {% ref y:mar %}, which is nothing unusual under half a metre of snow in a cold November. With the same frost and two metres of snow the difference is spread over four times the height, and cups seldom form at the ground. Little snow early in the winter therefore makes a weak layer that every later storm has to rest on. What comes of it is told in the section on [avalanches](#avalanche).

{% include sk-photo.html id="cr_02" title="Depth hoar" caption="The same cup from the bottom of a snow cover in Wyoming, left under a light microscope, right under an electron microscope. The steps are the mark of growth out of vapour. The bar is one millimetre." %}

The same frost works at the surface. In a clear night the snow radiates its heat into the sky, becomes colder than the air, and vapour settles on it from above, in feathers. At one spot above Davos the largest of them measured 2.5 millimetres on 14 February 2003 and 24 millimetres two days later {% ref y:surf %}. They glitter, they hiss under the ski, and once the next snowfall has buried them they are one more layer that slides.

<h2 id="cr-pack" data-rail="A winter in layers">A winter in layers</h2>

Every storm lays down a sheet, and each sheet ages in its own way. Whoever digs a hole down to the ground sees the winter from top to bottom. On a flat field at the Weissfluhjoch above Davos, 2,536 metres up, observers do this about every two weeks. The figure shows one winter of these pits, layer for layer as the observers noted it.

{% include sk-iso.html id="snowpit-model" name="snowpit" title="A winter cut open: <em>choose the day</em>" caption="@@CAP snowpit@@" %}

The winter of 2011/12 began badly. At the end of November there were 20 centimetres, already turned into cups and crusts. Then, within about a week, the pit grew to 96. On 1 February the pit was 2.51 metres deep and held 27 layers; 18 degrees of frost at the top, 1.4 at the ground. On 1 May the whole pack stood at zero, and four fifths of it were melt grains. That is the moment on which everything downstream depends. As long as the pack is cold, meltwater from the surface freezes again inside it. Afterwards every further bit of sun sends water into the valley, and the field held 1,102 millimetres of it, more than a metre {% ref y:pit %}.

Melting that takes 368 megajoules per square metre by my calculation, about as much as the sun delivers in twelve clear days of June. It took two months, until the first days of July. The snow had sent most of the light back.

{% include sk-fig.html src="ski-article/media/crystal_winter.webp" title="The cold sinks in, and leaves" caption="Temperature in the snow at the Weissfluhjoch in the winter of 2011/12, in 19 pits. Each block is one pit and stands for the days around it; nothing is filled in between. The line is the height at the measuring stake a few metres away. Source: WSL Institute for Snow and Avalanche Research SLF." %}

While it lies there, the snow gets heavier for its size. Fresh snow in the Alps weighs 68 kilograms per cubic metre on average in the hour it falls {% ref y:hel %}, so 93 percent of a powder day is air. Settled snow has 200 to 300, snow packed by wind 350 to 400 {% ref y:firn %}, a groomed piste 500 to 700 {% ref y:piste %}.

{% include sk-fig.html src="ski-article/media/crystal_settle.webp" wide=true title="The same ice, seven times" caption="How high 100 kilograms stand on one square metre. Calculated from the middle of the usual range of density, for fresh snow from the Alpine mean. Sources: Helfricht and others (2018); Cogley and others (2011); Keller and others (2004)." %}

<h3>Ninety winters at one stake</h3>

At the same field somebody has read the height of the snow every morning since September 1936 {% ref y:stn %}. Not a single day between October and June is missing.

{% include sk-fig.html src="ski-article/media/crystal_ninety.webp" wide=true title="Every day since 1936" caption="Height of the snow at the Weissfluhjoch, one line per winter, named after the year in which it ends. The red dots mark the first day after March without snow, the red lines their mean over 30 winters. My evaluation. Source: SLF, station 5WJ0." %}

The highest mark is 366 centimetres, on 9 March 1945. The lowest maximum of all belongs to a recent winter, 2024/25, with 147. On average the snow is deepest around the middle of April, when most ski areas are thinking of closing. The middle of the winter has changed little at this height. The end has changed. In the first 30 winters the field was bare on 7 July on average, in the next 30 on 13 July, in the last 30 on 28 June. The extremes lie further apart than that, 3 June 1947 and 16 August 1980 {% ref y:daily %}. How things look lower down is shown in the part on [the future](#already).

<h2 id="cr-daily" data-rail="White, warm and quiet">White, warm and quiet</h2>

Ice is as clear as glass, and a heap of small clear things is white. At each surface a little light is turned aside, and after some hundred surfaces it comes out again somewhere. Of the visible light almost none is lost on the way. Beyond the red it is different. There ice absorbs, and the larger the grains, the longer the path through ice. To the eye old and new snow look nearly the same. In the invisible half of sunlight old snow is dark grey, and it takes in far more of the sun's heat. Ageing snow melts faster because it has aged.

{% include sk-fig.html src="ski-article/media/crystal_light.webp" title="White outside, blue inside" caption="Left, the share of light that deep clean snow sends back, for three radii of the grains; the dots are values read from Wiscombe and Warren (1980), the lines my calculation with an approximation fitted to them. Right, the colour of the light that still arrives at a given depth in clean settled snow with grains of 0.3 millimetres, brightness left out. Real snow holds dust and soot, and less light gets down. Absorption of ice: Warren and Brandt (2008)." %}

Poke a ski pole into deep snow and the hole glows blue. That light has wandered through the snow for a long time, and clean ice swallows red about a hundred times as fast as blue: red light fades within some two metres of solid ice, violet only after about 200 {% ref y:warr %}. The blue of a glacier has the same cause.

Snow can also be red. In late spring an alga grows in the wet snow of the Alps and protects itself with the pigment that makes shrimps pink. Satellites found its blooms from 2018 to 2022 on 1.3 percent of the area above 1,800 metres. It needs about 46 days on which the pack is wet from top to bottom {% ref y:alpx2 %}. Ochre snow is mostly dust from the Sahara.

**Warm.** Still air is a poor conductor, and fresh snow is mostly still air. At 100 kilograms per cubic metre it conducts little more than mineral wool, at piste density more than ten times as much {% ref y:st %}. So the ground under a metre of snow hardly notices the winter, voles stay active down there, and people caught out at night dig themselves in. A piste, for the same reason, freezes the ground beneath it.

{% include sk-fig.html src="ski-article/media/crystal_warm.webp" title="From blanket to brick" caption="Conduction of heat by density. The two lines come from two methods and disagree by more than half in settled snow. Building materials: usual table values. Sources: Sturm and others (1997); Calonne and others (2011)." %}

**Quiet.** The pores also swallow sound. Of the noise that hit natural snow on a Japanese rice field, more than 90 percent stayed in it, from the deepest hum to the highest whistle that was tested {% ref y:scb %}. Once the surface has melted and frozen, it throws the sound back, and the valley is loud again.

**Squeaky.** In hard frost snow creaks under the boot, and close to zero it does not. The usual figure for the change is about −10 °C {% ref y:sq2 %}. The explanation usually given is that warmer snow melts a little under the pressure of the foot and slides without noise. I would not rely on it. Pressure lowers the melting point by only 0.07 degrees per megapascal {% ref y:fric %}, and I know of no measurement in which somebody walked through all temperatures with a microphone. That cold grains break and rub, while warm ones give and stick, is what remains.

**Sticky.** For a snowball the snow has to be at zero and slightly wet. Up to three percent of water by volume is enough; it cannot be seen even through a magnifying glass, but it holds the grains together when pressed {% ref y:ic %}. Powder at −10 °C has nothing of the kind and falls apart in the glove. From eight percent on, a squeeze presses water out.

As for the many words for snow that the Inuit are said to have: Franz Boas in 1911 gave four as an example, and by retelling they became 50, 100 and 200. The correction, that it was all a hoax, went too far as well. Two researchers who went back to the dictionaries found that Boas himself had recorded more than his four, and that the languages of the north do have many {% ref y:krup %}. The observers at the Weissfluhjoch get by with nine classes, which are the signs on the walls of the pit above.

<h2 id="cr-summer" data-rail="Snow that stays">Snow that stays</h2>

In most places the story ends in June. The layers of the winter are wiped out by their own water, what is left is coarse and grey, the grains are a millimetre or more across, and one morning the grass is there. Water that fell as a star in December runs past the valley station.

Higher up, or in the shade, or where the wind has piled it, some of it is still lying there in September. It has been wet and frozen many times over, it has about 600 kilograms per cubic metre, and two thirds of its volume are ice. It now has a name of its own. Skiers call any granular spring snow firn. In the strict sense of glacier science firn is snow that has survived a summer {% ref y:firn %}.

{: .da-bridge}
On it falls the next winter, and then another. From now on pressure does what vapour did before.
