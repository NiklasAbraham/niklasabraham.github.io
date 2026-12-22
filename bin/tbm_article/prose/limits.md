<p class="da-part">The end<strong>Limits and sources</strong></p>

<h2 id="limits"><span class="num">00</span>What this article cannot tell you</h2>

- **The 3D machine is a schematic.** Proportions follow published data sheets and rules of thumb, and many dimensions (plate thicknesses, positions of pumps and cabinets, the steps of the back-up) were chosen so that the drawing can be read. It is good for understanding and useless for building.
- **The physics figures are models.** The face figure uses the German wedge method for drained soil and matches its printed example; real designs add buildings, layers and time. The disc and head figures give every disc the same depth of cut and the same formula, and the positions of the discs on their circles are drawn. Against two field records the model is within about a fifth for the torque, and in one of them it gets only half of the thrust. Skin friction, tool pressure, towing force, rock strengths, the loosening factor of 1.6 and the 12 cubic metre lorry are typical values that I chose. The screw game is a game.
- **The ground presets are guesses** at typical conditions, not site investigations.
- **Machine data come mostly from makers.** Herrenknecht publishes diameters, torque and power for its projects, and most others do not, so the torque figure shows one maker. The record list is kept by Robbins.
- **Some sources could not be opened** and are marked "snippet": the ground-water pressure record for people working in the chamber and the grout that gels in seconds are the two in the technology part.
- **The causes of the two accidents are not settled.** For Rastatt no final finding has been published. For Seattle the parties disagree, and I relied on an encyclopedia article that cites them.
@@BIZLIMITS@@

{: .da-bridge}
The sources behind every statement follow, with how much of each was seen.

<h2 id="sources"><span class="num">00</span>Sources</h2>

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
