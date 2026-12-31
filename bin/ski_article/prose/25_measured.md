<p class="da-part">Part<strong>The ski areas of the world, measured</strong></p>

<h2 id="atlas" data-rail="Every ski area on one map">Every ski area on one map</h2>

How many ski areas are there, how steep are they, and which way do they face? The brochures do not say, or each counts in its own way. But volunteers have drawn almost every run and every lift of the world into OpenStreetMap, and the project OpenSkiMap joins them to areas and gives each run a height profile with a point every 25 metres {% ref d:osm %}. I have evaluated the state of 29 December 2026: 99,158 downhill runs and 33,527 lifts. All numbers of this part without another source come from this calculation.

{% include sk-fig.html src="ski-article/media/measured_world.webp" kind="map" wide=true title="5,211 ski areas with a lift" caption="Number of ski areas with at least one lift in cells of equal area, 220 kilometres wide. Nine ticket alliances were taken out, so that no area counts twice. Data: OpenSkiMap, © OpenStreetMap contributors, 29 December 2026; own evaluation." %}

One lift is enough to be on this map, and 5,211 places in 72 countries have one. A quarter of them, 1,313, lie in the Alps. Germany has the most of any country with 525, ahead of the United States with 518 and Japan with 489. Almost all of these are small. Only 71 lie south of the equator. The southernmost is Cerro Castor in Tierra del Fuego, the northernmost has a single lift on Svalbard, 1,300 kilometres from the pole.

{% include sk-fig.html src="ski-article/media/measured_sizes.webp" title="Many small ones, few large ones" caption="Ski areas by length of their runs. Data: OpenSkiMap; own evaluation." %}

The typical ski area has 2.3 kilometres of run. More than a third have less than one, and all of these together hold 1.3 % of the world's runs. The 69 areas with more than 100 kilometres hold a fifth. Skiing as the brochures show it is what happens in one area out of 75. The rest is the drag lift behind the village.

<h3>How good is such a map?</h3>

I checked it where official numbers exist. The way from the highest to the lowest point of Revelstoke in Canada comes out at 1,718 metres, 5 more than the operator states. For lengths the map is stricter than the industry. The Hochzillertal once advertised 181 kilometres of run. After a surveyor had measured the areas of Tyrol, it corrected this to 88 in 2013. The Stubai glacier went from 110 to 62 {% ref d:tz %}. The map has 81 and 56.

It has three weaknesses. Small places are missing where few volunteers live: the Chinese industry counts 719 open areas {% ref d:wb24 %}, the map has 179. Steep pitches come out too flat, because the height model smooths them. The Harakiri in Mayrhofen is advertised with 78 % {% ref d:hara %} and has 73 % over its steepest 100 metres here. The Mausefalle in Kitzbühel, 85 % at its steepest point {% ref d:streif %}, has 59 %. And opening years are given for only 3 % of the lifts, so that this data cannot tell any history.

{: .da-bridge}
For comparing countries that is enough, because the same error is made everywhere. The first thing to compare is the colour on the signs.

<h2 id="colour" data-rail="What a colour is worth">What a colour is worth</h2>

A black run is a promise about steepness. In Austria the limits are written down: a blue run may not exceed 25 %, a red one 40 %, except for short pieces in open terrain {% ref d:tirol %}. An Italian law of 2021 allowed blue runs only 15 % and was changed to 25 in 2025 {% ref d:italy %}. Switzerland uses 15 and 25 degrees, which is 27 and 47 % {% ref d:skus %}. The American association of ski areas has no numbers at all. Its colours compare the runs of one mountain with each other, and it warns that a green run in Jackson Hole may be as hard as a blue one in Sunlight, Colorado {% ref d:nsaa %}.

So I asked each run for its steepest 100 metres.

{% include sk-fig.html src="ski-article/media/measured_colours.webp" title="The same colour, another hill" caption="Gradient of the steepest 100 metres of every run of 300 metres or more. The block holds the middle half of the runs, the line is the median. Data: OpenSkiMap; own evaluation." %}

The difference between countries is as large as the step from one colour to the next. A medium run in France is as steep as a black one in China. In all countries the colours still rank correctly, only the ruler moves. France and Spain are strict, the United States and China are generous, and within the United States the ruler moves again: a typical black run has 32 % in Michigan and 53 % in Utah.

{% include sk.html kind="measured-pitch" title="Which colour does this hill get?" caption="Choose the gradient of the steepest 100 metres. The bars show how runs like this are marked in each country, as shares of 100. The hill and the skier are drawn at the true angle. Data: OpenSkiMap; own evaluation, with neighbouring gradients averaged within a few points." %}

{% include sk-photo.html id="measured_02" title="The Harakiri" caption="The steep run in Mayrhofen in the Zillertal, advertised with 78 percent." %}

At 40 % the difference is greatest. Of runs with such a pitch 6 in 100 are black in France, 7 in Austria, 41 in the United States and 62 in China.

And the Austrian rule? Half of all blue runs there, 53 %, are steeper than 25 % somewhere over 100 metres. That breaks no rule, since short pieces are allowed. But only 5 % go beyond 40. A blue run in Austria is therefore a run on which a beginner has to expect one pitch of the red kind.

{: .da-bridge}
Steepness decides who can ski a slope. The direction it faces decides how long there is anything to ski on.

<h2 id="facing" data-rail="Facing away from the sun">Facing away from the sun</h2>

A run is prepared snow that lies in the open for four months. If its builders have a choice, they should choose the shady side of the mountain. Did they?

{% include sk-fig.html src="ski-article/media/measured_roses.webp" title="Where the runs point" caption="Length of all runs by the direction of descent, in 16 sectors. Dark are the five northern sectors of the 16, in Chile the southern ones; without any preference they would hold 31 %. Same scale everywhere. Data: OpenSkiMap; own evaluation. Direction of descent stands for the direction the slope faces." %}

Runs avoid the sun. In Bulgaria 72 % of the length leads towards the north, in South Korea 70 %, in Spain 55. In Chile the picture is turned over, as it should be south of the equator. A group of statisticians has found the same with another method: two thirds of the world's descent goes towards the nearer pole {% ref d:oss %}. In Norway there is no preference left. North and south have 31 % each.

The reason is in the angle of the light. The sun gives a surface less the more slanting it falls. On a clear day at noon the share is the cosine of the angle between the sun and the line perpendicular to the surface. A slope of 20 degrees that faces north is tilted out of the light by 20 degrees, one that faces south is tilted into it. In March that makes a factor of more than two.

{% include sk.html kind="measured-sun" title="The sun on a slope" caption="Clear sky at 2,000 metres. Left, the energy each direction receives in a day; click a direction to choose it. Right, the course over the day. Melting counts the absorbed sunlight minus the heat that snow radiates away, for old snow that reflects 65 % and an air temperature of zero. Own calculation with standard formulas, no measurement." %}

At the latitude of the Alps in the middle of March a north slope receives 2.8 kilowatt hours per square metre in a day, a south slope 6.6. The difference is felt as centimetres of snow, day after day. In January it is even larger in proportion, 0.3 against 3.7, but then neither slope melts much.

Two things in the map follow from this. Far to the north the preference disappears, from 34 % in the northern quarter between 30 and 40 degrees of latitude to 20 % beyond 60. There the season is dark and cold enough on any side, and in midwinter a slope in the sun is a gift. The same happens with height. In the Alps below 1,000 metres 35 % of the runs face the northern quarter and only 3 % the southern. Between 2,000 and 2,500 metres it is 22 against 15. Whoever builds high can afford a sunny side.

{: .da-bridge}
High is also where the longest runs begin.

<h2 id="longest" data-rail="The longest way down">The longest way down</h2>

How far can one ski without touching a lift? Ski areas like to answer with the difference between their highest and lowest point, even where a valley or a lift lies in between. I have joined all runs that touch each other and searched each area for the greatest descent in one piece.

{% include sk-fig.html src="ski-article/media/measured_descents.webp" title="Two thousand metres in one go" caption="Height profiles of six long descents, all on runs that are drawn as connected. Data: OpenSkiMap; own evaluation." %}

First is the way from the Klein Matterhorn above Zermatt over the border to Valtournenche in Italy: 2,256 metres down in 13 kilometres. Les Deux Alpes follows with 2,124, then the way from the Weissfluhgipfel above Davos to Küblis with 2,017 and Les Arcs with 2,014. Forty areas have more than 1,500 metres. All but three of them are in the Alps. Two are in Canada, one is in the Caucasus, and none is in the United States.

The highest lifts are elsewhere. A cable car at Mérida in Venezuela ends at 4,765 metres, without any skiing. In China one ends at 4,843 metres on the Dagu Glacier {% ref d:dagu %}, which is missing on the map. The highest chairlift for skiers in the United States, at Breckenridge, reaches 3,914 metres and so ends a little higher than any lift in the Alps. The cable car to the Klein Matterhorn has 3,892 on this map, 3,883 according to its operator.

{: .da-bridge}
What goes down has to be brought up again, and that is where most of the day is lost.

<h2 id="waiting" data-rail="The arithmetic of the queue">The arithmetic of the queue</h2>

What stands at the bottom of the hill, and how many people it can take, differs from country to country.

{% include sk-fig.html src="ski-article/media/measured_lifts.webp" title="How the world goes up" caption="Lifts in downhill areas by type. Carpets are conveyor belts for beginners. Data: OpenSkiMap; own evaluation." %}

Japan sits: 87 % of its lifts are chairs. In Norway, Sweden, Czechia and Germany about 80 % still pull. More than half of all lifts in China are carpets for beginners, and nowhere is the share of cabins as high as in Switzerland.

{% include sk-fig.html src="ski-article/media/measured_speeds.webp" title="From station to station" caption="Length of the lift divided by the riding time given in the map, so that the slow passage through the stations is included. Block: middle half; line: median; thin line: nine in ten. Data: OpenSkiMap, for the fifth of all lifts with a riding time; own evaluation." %}

Faster lifts look like the cure for queues. But the [capacity of a lift](#lift) has nothing to do with its speed. So what does a faster lift do for a queue?

A ski day is a loop: queue, ride, run, rest, and again. Suppose $$N$$ skiers go round in it, and without a queue one round takes the time $$T_0$$. The lifts take $$Q$$ people a minute. In a steady state just as many people pass the lift in one round as there are skiers in the loop. With a waiting time $$W$$ this means

$$N = Q\,(T_0 + W) \quad\Rightarrow\quad W = \frac{N}{Q} - T_0$$

This is Little's law, the basic equation of all queues. Take two six-seaters that together really load 4,760 people an hour, or 79 a minute. With 3,000 skiers one round takes 38 minutes, whatever anybody does. If riding, running and resting take 21, the other 17 or so are spent waiting.

The formula holds a small disappointment. A faster rope makes $$T_0$$ shorter, and $$W$$ grows by exactly the same amount. The skier arrives earlier at the end of the queue. The number of rides, $$Q/N$$ for each skier and minute, does not change at all as long as there is a queue. Only more seats help, or fewer people.

{% include sk.html kind="measured-day" title="Where a ski day goes" caption="A model of a day from nine to four. The number in the dark part is the wait for one ride. The crowd grows until half past eleven and shrinks after two. Chairs are filled to 85 %, the run is 1.35 times as long as the lift and is skied at 7 metres per second on average, and for each minute of riding and skiing there are 0.8 minutes of standing, looking and eating. Skiers per hectare counts runs 40 metres wide, two for each lift. Own model, with these assumptions; the capacities are typical values of the makers." %}

With 3,000 skiers on two six-seaters a day has 15 rides. A rope that runs a fifth faster adds less than half a ride. A third lift adds almost four, and the queue shrinks to a few minutes. On an empty day the same mountain gives somebody who never stops for long almost 20 rides and 7,900 metres of descent. There the faster rope does help, because nobody waits.

Real days are shorter. In Snow Space Salzburg the average guest of the winter 2018/19 took 11 lifts and came down 4,600 metres {% ref d:sss %}. In Kopaonik in Serbia the gates counted 11.8 rides a day for 21,000 holders of a six-day pass, and between the first and the last of them lay 4.3 hours in the middle {% ref d:kop %}.

More lifts have a price. Each skier who does not stand in the queue is on the run, and new lifts with more seats move the crowd from the bottom of the lift to the slope. The figure shows how many share a hectare. Planners in Canada reckon with 20 on a beginners' run and 7 to 10 on a steep one {% ref d:sunp %}. Madonna di Campiglio in the Dolomites has drawn a line: in the busiest weeks it limits the online sale of its area day passes, so that no more than 14,000 to 15,000 skiers are on the runs around Campiglio {% ref d:camp %}.

{: .da-bridge}
All this assumes that there is snow on the ground. Some places on Earth get more of it than others, and the leader has few high mountains.

<h2 id="japan" data-rail="Where it snows most">Where it snows most</h2>

Few inhabited places on Earth get as much snow as the west of Japan. It lies at the latitude of Sicily and Tunis, and many of its towns are hardly above the sea.

{% include sk-fig.html src="ski-article/media/measured_japan.webp" kind="map" title="One country, two winters" caption="New snow in an average winter, 1991 to 2020, at 65 stations, in metres. The snow is measured each hour or day and added up; lying snow is much less deep. Source: Japan Meteorological Agency." %}

Tsunan, 453 metres above the sea and 170 kilometres from Tokyo, gets 13 metres of new snow in an average winter. Tokyo gets 8 centimetres. Sukayu in the north holds the record of the stations with 17 metres {% ref d:jma %}. The boundary between the two winters is the mountain range in the middle of the country.

{% include sk-photo.html ids="measured_00 measured_01" title="White on one side, brown on the other" caption="Left, the north of Honshu from space on 14 January 2024. The clouds come from the Sea of Japan in the west, and the plains on the Pacific side are bare. Right, the inn at Sukayu at the end of December 2012." %}

{% include sk-fig.html src="ski-article/media/measured_height.webp" title="Snow without height" caption="New snow in an average winter, 1991 to 2020, at 65 Japanese and 23 Austrian stations. Sources: Japan Meteorological Agency; GeoSphere Austria." %}

In the Alps snow is a question of height. Langen on the Arlberg, the snowiest of the Austrian stations here, needs 1,221 metres for its 7.4 metres of snow {% ref d:geo %}. Kutchan, below the ski areas of Niseko, gets 9.2 at 176 metres.

The cause is the Sea of Japan. In winter, air of −15 °C and less flows out of Siberia, and air so cold holds almost no water. On the other side of the coast it finds water that a warm current keeps at 5 to 10 °C or more. The sea heats the air from below and gives it vapour. The air rises, the clouds arrange themselves in long streets along the wind, and after some 800 kilometres they run against a wall 2,000 metres high.

{% include sk-iso.html id="seasnow-model" name="seasnow" title="The snow machine of Japan: <em>freeze the sea</em>" caption="@@CAP seasnow@@" %}

A research ship measured the heating in January 2000. In the coldest outbreak the sea gave off 439 watts per square metre, 266 as warmth and 173 as vapour {% ref d:dorman %}. For the winter of 1954/55 the young Syukuro Manabe, much later a Nobel laureate for his climate models, had worked out that the sea loses 5.6 millimetres of water a day {% ref d:manabe %}. My simple calculation is in the same range. Its clouds are too tall for an ordinary day, though: another ship found tops at 3.5 kilometres in the strongest band of January 2022, and about half of that elsewhere. In that band the vapour was enough for a metre of snow in seven hours {% ref d:koyo %}.

If the sea freezes in the figure, the snow stops. The North American lakes work in the same way and often freeze over. The Sea of Japan stays open but for its far north.

The machine is easily disturbed, because it runs close to zero degrees. In the coastal towns the snow falls at a temperature at which one degree more makes it rain {% ref d:steen %}.

<h3>A hundred winters</h3>

{% include sk-fig.html src="ski-article/media/measured_series.webp" wide=true title="Four long records" caption="Each bar is a winter, named after the year in which it ends; the line is the mean over eleven winters. Gaps are missing years. At the Japanese stations the depth of the lying snow is shown, because the way of measuring new snow has changed. Sources: Japan Meteorological Agency; US National Park Service; Utah Avalanche Center." %}

At Takada on the coast the deepest snow of a winter was 1.9 metres on average in the first thirty winters of the record, and 1.1 in the last thirty {% ref d:takada %}. The drop came suddenly at the end of the 1980s. In Sapporo, 700 kilometres farther north, no such drop is to be seen in 136 winters {% ref d:sapporo %}. The Japan Meteorological Agency finds the same: from 1962 to 2017 the greatest depth shrank by 12 to 14 % per decade on the coast of central and western Honshu and by 3 % in the north {% ref d:steen %}.

The Pacific coast of North America is the other candidate. Paradise on Mount Rainier once held the world record for a winter, 28.5 metres in 1971/72 {% ref d:para %}. A ski area took it away in 1998/99, Mount Baker 230 kilometres to the north, with 29.0 metres {% ref d:baker %}. The mean at Paradise, 16 metres, is about that of Sukayu, though it lies 750 metres higher. Alta in Utah has kept a record since 1945. The last winter, 2025/26, was the poorest in it: 5.4 metres, where 12 are normal {% ref d:alta %}.

{: .da-bridge}
Japan has the snow and is losing its skiers, as [the numbers on demand](#demand) show. Next door it is the other way round.

<h2 id="young" data-rail="Skiing without mountains">Skiing without mountains</h2>

In 2000 the Chinese ski areas counted hardly any visitors ([0.3 million visits](#demand)). What has happened since is the greatest change in skiing of this century.

{% include sk-fig.html src="ski-article/media/measured_china.webp" title="China learns to ski" caption="Seasons from May to April. The low number of 2019/20 is the closure in the pandemic. Sources: China Ski Industry White Book, editions 2020 and 2023-2024; for 2024/25 the following edition as quoted by China Sports Daily." %}

Within ten seasons the visits to Chinese ski areas have doubled, to 26 million {% ref d:wb24 d:sport %}. The Winter Olympics of 2022 are in the middle of the curve and cannot be seen in it. The winter after them was weaker, still under the rules of the pandemic, and growth came back in 2023/24.

How many people ski in China depends on who counts. The White Book, whose author surveys the operators, has 23 million visits for 2023/24. The winter sports centre of the state has 55 million for the same season and 67 million for 2025/26 {% ref d:bj %}. Its method is not described there. The curve above keeps to the White Book, because I found no other count over so many years.

These are not areas as in the Alps. Of 719 areas 567 have less than 100 metres of height, and nearly half of all visits take place there. Only 33 areas offer more than 300 metres {% ref d:wb24 %}. The runs are short, the lifts are carpets, and many visitors come once: the average skier went 1.8 times in the season.

What grows fastest has no mountain at all. In 2013/14 China had 5 indoor ski halls, ten years later 60, and one visit in five took place in a hall {% ref d:wb24 %}. The next edition of the same report counted 66 {% ref d:sport %}, while the state's winter sports centre counted 79 for the same season {% ref d:yicai %} and 86 one year later {% ref d:bj %}. In a ranking of October 2024 the four largest halls in the world were Chinese. Those of Shanghai and Harbin had 65,000 square metres of snow each, about nine football pitches {% ref d:wb24 %}. In 2025 Shenzhen, on the border to Hong Kong, opened a larger one. Its longest run falls 83 metres {% ref d:qh %}. For comparison, all of the world had about 90 halls in 2022 {% ref d:vanat %}.

The other young countries are far behind. The map shows 24 areas with lifts in Turkey, 21 in Iran, 12 in Kyrgyzstan, 11 in Kazakhstan, 9 in Georgia and 3 in India. They have what China lacks, high mountains with natural snow. What they lack is everything else. Kyrgyzstan, where nine tenths of the country is mountains, did not have a single detachable lift in 2022 {% ref d:vanat %}. All its mapped runs together are 64 kilometres long, less than one large area in the Alps.

{% include sk-photo.html id="measured_03" title="Snow without a crowd" caption="The gondola of Gulmarg in Kashmir, one of the three areas with lifts that the map shows in India." %}

In the southern hemisphere skiing is old and stays small. New Zealand has 24 areas, Chile 16, Argentina 15 and Australia 13. Little land lies at the right latitude there, and most of it is sea.

{: .da-bridge}
A ski area needs a slope that is steep enough, faces the right way and gets its snow in time. The number of places that have all three by nature is limited, and it is not growing. Slope and direction stay as they are. The snow is the part that comes and goes, so it deserves a closer look, beginning with a single crystal.
