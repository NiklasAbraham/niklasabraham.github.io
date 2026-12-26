<h2 id="spain" data-rail="Spain, April 2025">Spain and Portugal, 28 April 2025</h2>

At 12:33 on a mild, sunny Monday, the whole of mainland Spain and Portugal lost power. It was the most severe blackout in Europe in more than twenty years, and an unusual one: what drove the cascade was not a lack of power but a voltage that was too **high**. An expert panel of European grid operators and regulators spent eleven months on it and published its final report in March 2026 {% ref b:fin %}. What follows is taken from there unless another source is named.

**The situation.** At 12:30 renewables made 82 % of Spain's electricity, nuclear 10 % and gas 3 % {% ref b:gov %}. In the south-west alone, plants produced 18.7 GW, most of it solar, against 8.3 GW of local demand, and the difference travelled north over long lines. Eleven large thermal units were running with the job of holding the voltage {% ref b:gov %}. Most wind and solar plants had no such job. By the Spanish rules of the time they ran at a **fixed power factor**: they produced or absorbed reactive power in proportion to their output, whatever the voltage was doing.

**The oscillations.** From 12:03 the grid began to swing. The first oscillation, at 0.63 Hz, came from the control of converters in Iberia itself. The second, at 0.2 Hz, was an old acquaintance: the whole continent rocking, with Spain at one end and the east at the other. The operators did what the handbook says. They cut exports to France, connected more lines and changed the mode of the direct-current link. The swings died down. But less flow and more lines meant lightly loaded lines, and lightly loaded lines raise the voltage. You can see that effect [in the line simulator above](#voltage).

**The collapse.** Then it went very fast.

{% include gr.html kind="spain" title="Twelve seconds, <em>one step at a time</em>" caption="Generation losses as listed in the event table of the ENTSO-E final report (March 2026); many smaller trips after 12:33:19 are not itemised there, so the true curve lies higher at the end. Frequency is shown at the moments when load shedding triggered. The operators' own count of load shed is higher, 10.7 GW without pumps; the report could not fully reconcile the two." %}

{% include gr-map.html file="grid-article/map_iberia.svg" title="Where it started" wide=true caption="The first large losses, numbered in order, and the borders that opened. Positions within a province are approximate; Huelva is the unlabelled dot in the south-west. The Balearic Islands, connected by a direct-current cable, are not part of the synchronous mainland." %}

The mechanism is a feedback loop, and it needs no villain. A solar plant that absorbs reactive power trips because the voltage is too high. Now the absorption is missing, so the voltage goes higher. The next plant trips. Frequency falls as well, because generation is disappearing, and at 49 Hz the last line of defence cuts customers. That is the right answer to a lack of power, and it was the wrong answer here: every district that is cut unloads more lines and lifts the voltage further. The panel's verdict is that the defence plan worked as designed and could not have stopped this {% ref b:fin %}.

**What the report blames.** It names several causes that had to come together and ranks none of them.

- Several conventional power plants did not absorb as much reactive power as they were meant to, and the rules gave them little reason to.
- Renewables were not allowed or not required to control voltage.
- Reactors, the coils that pull voltage down, were switched by hand, which takes minutes.
- Some plants disconnected earlier than their settings should have allowed.
- Spain permits a wider voltage range on its 400 kV grid than other countries, which left less distance between "high" and "too high".

**What it does not blame.** Three explanations spread within hours, and none of them holds up.

- **A cyberattack.** Over 75 experts went through 133 GB of data from the operator, the control centres and the plants and found no trace of one {% ref b:mi %}.
- **Lack of inertia.** Inertia slows a fall of frequency. The voltage cascade was running before the frequency had moved much. More machines would have helped, chiefly because machines control voltage.
- **"Too much solar."** This is half right. The solar plants tripped, and they were not helping with the voltage. They were not helping because nobody had asked them to; the equipment can do it.

That last point has been put into practice. The rule that lets renewables control voltage was approved in June 2025, five years after it was first requested {% ref b:volt %}, and by December 2026 some 16.5 GW of wind and solar were reported to be qualified for it {% ref b:voltn %}. Spain is also building synchronous condensers, large machines that spin without producing power, only to hold the voltage {% ref b:sync2x %}.

**The bill.** Eight deaths were linked directly to the outage, seven in Spain and one in Portugal; a statistical study estimates about 167 additional deaths in Spain over three days, with a wide range from 28 to 300 {% ref b:death %}. Estimates of the economic damage run from about €400 million net to €1.6 billion of losses for companies {% ref b:law %}. The competition authority opened 20 proceedings against seven companies in April 2026, the grid operator among them {% ref b:vict2 %}, and companies are suing each other. No court had decided anything by December 2026.

{: .da-bridge}
The rest of Europe hardly noticed. That was no accident either, and it is the key to the question of who goes down with whom.
