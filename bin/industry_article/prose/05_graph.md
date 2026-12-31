<p class="da-part">Part<strong>The whole graph</strong></p>

<h2 id="graph" data-rail="The graph">The whole graph, to walk around in</h2>

A company report shows one company. A list of the hundred largest shows a hundred lines. What neither shows is how the lines belong together: that the maker of a lorry, a sports car and a motorcycle have the same owner, or that a shipping line and an airline share their largest shareholder. For that you need a drawing in which the *connections* are the content.

Such a drawing is called a **graph**. It has two kinds of parts. A **node** is a thing with a name, drawn as a dot: a group, a company, a plant, a start-up, an owner, a branch of industry, a federal state. An **edge** is a statement that joins two of them, drawn as a line: *owns*, *is a subsidiary of*, *is a plant of*, *invested in*. If each edge also says how much, since when and who says so, people speak of a **knowledge graph**.

This one has about 5,300 nodes and 7,800 edges {% ref fown %}. Take the tour first. It leads through the drawing in ten steps.

@@FIG id="graph-tour" js="graph:tour" kind="step by step" title="A tour through the graph in ten steps" h="760" caption="The same dots in every step, first ordered by branch, then at their places on the map. Start-ups and companies are a sample from open sources, and the numbers in the text are counted from the graph. Sources: the open data and documents named in the following parts."@@

### How to read the big drawing

The first view, **Network**, puts every group into a pale disc. The group sits near the middle, its subsidiaries stand around it, and their plants around those. Discs of the same branch form a cluster with a name. The size of a dot follows the number of employees, where it is known. Amber lines between discs are stakes in other companies. The position of a disc on the page has no meaning beyond its branch.

**Map** moves the same dots to their towns. Places abroad would lie far off the page, so they are pulled in to a ring around the country, in the true direction. Dots in the same town are fanned out, which makes Berlin and Munich look like flowers.

**Tree** opens as soon as you choose a dot. Owners stand above, subsidiaries below with their plants under them, and partners, customers and investors at the side. The panel lists the facts and the source.

@@FIG id="graph-explorer" js="graph" kind="to explore" title="Germany's industry as one graph" h="740" caption="Search a name or tap a dot. In the search field the arrow keys choose and Enter opens. Filter hides kinds of dots and shows more kinds of lines. A missing line means that no open source used here documents it. Sources: named in the panel of each node; layout and paths are my own calculation."@@

### Five things to try

1. **Go up from a brand.** Open <a href="#graph-explorer" data-graph="org:audi">Audi</a> and follow the chips upwards. After Volkswagen and a holding with 41 employees you arrive at two families.
2. **Take a foundation apart.** Open <a href="#graph-explorer" data-graph="org:robert-bosch">Robert Bosch</a> and compare the two percentages of each owner: one counts money, the other votes.
3. **Find a path.** <a href="#graph-explorer" data-graph="org:lufthansa&gt;org:hapag-lloyd">Lufthansa to Hapag-Lloyd</a> takes two steps, through the holding of Klaus-Michael Kühne, who has large stakes in both.
4. **Find a path that means little.** <a href="#graph-explorer" data-graph="org:robert-bosch&gt;org:rheinmetall">Bosch to Rheinmetall</a> takes four: a chip factory that Bosch and Infineon own shares in, then Infineon, then the fund company BlackRock with a few per cent of both listed groups. Nobody in that chain directs the next one.
5. **Watch the goods.** Switch to <a href="#graph-explorer" data-graph="map">the map with the flows between states</a>. The arrows are lorry loads, and nearly all the wide ones join neighbours.

### What the graph says when you count it

**Chains of control are short, and the longest end with a family or its foundation.** Count only steps where the owner holds more than half of the capital or the votes, and the longest chain in the graph has five of them. One runs from the bus brand Neoplan to MAN Truck & Bus, Traton, Volkswagen, Porsche SE and the Porsche and Piëch families {% ref fown %}. Between a person at the top and a gate at the bottom there are at most four companies here.

**The dot with the most lines is an investor.** High-Tech Gründerfonds, which puts money into very young technology firms, has 462 lines; Volkswagen, with all its brands, has fewer than 40 {% ref dhtgf fown %}. This is partly a fact about the economy and partly one about openness. The fund publishes its whole portfolio, and most other investors are missing here.

**About half of the companies have no line to another company, plant or owner.** Of 2,411 groups and companies, more than 1,100 stand alone, joined only to a branch or a state {% ref fown %}. They have owners, of course. Open data does not say who they are, or says it only in documents that no machine can read easily. The empty space in the drawing is the most honest part of it.

{: .da-bridge}
So before the owners, the plants and the start-ups get their own parts, one question comes first: where does such a graph come from, and what can it not know?
