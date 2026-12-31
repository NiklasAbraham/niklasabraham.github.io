<p class="da-part">Part<strong>What is known, and where it is written down</strong></p>

<h2 id="ontology" data-rail="What a graph is">What do we mean by “Mercedes”?</h2>

Ask ten people who makes the car outside and all ten say Mercedes. Ask a court clerk and the question falls apart. There is a Mercedes-Benz Group AG, whose shares are traded on the stock exchange. It owns Mercedes-Benz AG, which builds the cars. Beside it stand a bank, a leasing company, an insurance firm. In one international register alone, 64 separate legal persons name the Mercedes-Benz Group AG as their parent, ten of them German. {% ref agleif %} And none of these is a place you could drive to. The cars come from plants in Sindelfingen, Bremen or Rastatt, and a plant has no legal existence at all.

So one word covers three different things:

- **A legal entity** is a person made by law. It can sign, owe, own and be sued. GmbH and AG are the common German kinds. An AG has shares that can be traded freely; a GmbH is the simpler form, whose shareholders are on a list.
- **A group** is a parent together with everything it controls. It is described in the annual accounts, which add up all members as if they were one firm. It is no legal person.
- **A site** is a piece of ground with buildings and people at work.

Mix them up and every count goes wrong. Ten entities become ten “companies”, one plant with 30,000 people gets the weight of a letterbox, and a map of head offices is taken for a map of industry.

A **knowledge graph** keeps the three apart. It consists of **nodes**, which are things, and **edges**, which are statements that join two things: *this entity is a subsidiary of that one*, *this plant belongs to that entity*. Each edge has a direction, a type and a source. A table forces every company into the same row of columns. A graph lets one company have a single owner and another have nine, and it lets you walk: from a foundation to a holding, on to a plant, and to the plant next door that belongs to somebody else.

The list of permitted node and edge types is called an **ontology**. The word sounds grander than it is: it is the grammar of the graph. The walk below introduces it on one real case, one type at a time.

@@FIG id="a-ontology" js="ontology" kind="step by step" title="One company, eight kinds of statement" h="430" caption="Bosch from its owners down to one delivery between two plants. Go through the steps; what is not yet explained stays pale. Source: Bosch corporate profile 2026 (capital and votes), Bosch figures for the end of 2025, sites as collected for this article."@@

The Bosch case also shows why an ownership edge needs a label. The charitable foundation holds 94 per cent of the capital and no votes; the Industrietreuhand holds 93 per cent of the votes and almost no capital. {% ref aboc %} A source that says only “owned by the foundation” is true and misleading.

### The types, and what others call them

Nothing in this grammar is new. Several communities have already agreed on words for the same things, and using theirs means that the data can be joined to other data later.

| In this graph | In plain words | Existing name elsewhere |
|---|---|---|
| company | one legal entity | LEI record; `org:FormalOrganization`; FIBO legal entity |
| group | parent and all it controls | accounts: group; statistics: enterprise group |
| site | a plant or office at an address | `org:Site`; statistics: establishment |
| owner | family, foundation, state or fund | FIBO: ownership and control |
| startup | young company, tracked separately | no common standard |
| subsidiary_of | child is controlled by parent | GLEIF direct parent; `org:subOrganizationOf`; schema.org `parentOrganization` |
| owns | holds a share, in per cent | FIBO ownership; BaFin notice |
| makes | plant works in this branch | NACE code |
| supplies, partner_of | one delivers to, or works with, the other | no common open source |
| flows_to | goods from one state to another | transport statistics |

The W3C, which sets standards for the web, wrote the Organization Ontology (the names with `org:`). {% ref aorg %} FIBO comes from the financial industry and goes into much finer legal detail. {% ref afibo %} Schema.org is the small vocabulary that websites use to tell search engines what they are about, and its page for `subOrganization` already points across to the FIBO term. {% ref asch %} NACE is the European list of branches, from farming to repair shops; the German edition is called WZ. {% ref anace %}

With the grammar settled, the next question is who has already filled it in.
{: .da-bridge}

<h2 id="sources-map" data-rail="Who knows what">Fourteen places that know something, and none that knows it all</h2>

The first wish for this article was to repeat nothing that exists already. So before any collecting came a survey: which sources list German companies, what is in them, and may one use it? Each was opened, and where data could be downloaded they were. The result is a strange picture. Almost everything has been recorded somewhere. The information about names is open, the information about owners is scattered, and the finished graph exists behind closed doors.

@@FIG id="a-sources" js="sources" title="Pick a question and see who can answer it" caption="Fourteen sources, sorted by how well they answer the chosen question. The grading is my own, for what each source covers. Press a row to read its weak spot. Counts: the sources themselves, read on 31 December 2026."@@

### The two that carry the wide base

**GLEIF** looks after the Legal Entity Identifier, or LEI, a code of twenty characters. After the financial crisis of 2008, supervisors wanted to know who really stood behind a trade, so firms that deal in securities need one. The full file is free, refreshed every day, and dedicated to the public without conditions. {% ref aglt %} It holds 245,934 active German entities. {% ref agleif %} An entity also has to name the parent that consolidates it, meaning the one whose accounts include it, both the next one up and the one at the top. {% ref agl2 %}

That sounds like exactly the graph we want. Then you count. Only 7,691 of the 245,934 name any parent. Everyone else must give a reason instead, and the reasons are public too.

@@FIG id="a-gleif" js="size:gleif" title="Why most German entities name no parent" caption="Active German companies in the LEI register (funds and sole traders left out), by what they report about their ultimate parent. Source: GLEIF Golden Copy of 31 December 2026, own count."@@

The longest bar says that no controlling person is known; the next, that natural persons stand at the top. A great part of the German economy is held by families, and for a family there is no accounting parent to report. GLEIF therefore sees company groups and is blind to dynasties. It also sees finance better than factories: near the top of its list of German parents with many children are Deutsche Bank and Munich Re, because banks, insurers and property companies need more codes. Bosch, with about 500 subsidiaries and regional companies in the world, {% ref abo %} has 25 there, 11 of them German. {% ref agleif %}

**Wikidata** is the structured sister of Wikipedia: volunteers enter facts as statements, which already is a graph. A query for German companies and groups with at least 250 employees or 50 million euros of revenue gave 1,597 hits, some of them long dissolved, with seat, founding year and often a parent. {% ref awd %} It knows brands, history and dead companies that no register would show you. Its weakness is time. Of the 779 German company items with 1,000 or more employees, 297 give the figure without any year, and Volkswagen’s entry still carried a figure for 2021. So Wikidata is good for finding names and links, and every important number should be replaced from a report.

### The official registers

The **Handelsregister**, the commercial register kept by the local courts, is the original of everything. A company comes into being by being entered. Since 2022 anyone can look up an entry free of charge. You can look, but you cannot collect: about 60 look-ups an hour are allowed. {% ref ahr aihk %} At that speed, one visit to each of the five million entries counted in 2019 would take 5,000,000 / 60 = 83,000 hours, or nine and a half years without sleep. Owners of a GmbH are in there, because managers must file a list of shareholders after every change. {% ref agmbh %} It is filed as a document for people to read, one per firm.

**OffeneRegister** is the attempt to open the box. In 2019 the Open Knowledge Foundation and OpenCorporates published over five million register entries as one file, collected between 2017 and January 2019. {% ref aor %} The file is still there, 773 megabytes, dated 5 February 2019. It shows names, seats and managers, no owners, and everything since then is missing. This article does not use its personal data.

The **Unternehmensregister** publishes annual accounts. {% ref aur %} The treasure lies at the back: the law requires a parent to list its subsidiaries with name, seat and share of capital. {% ref ahgb %} For a large group this list is the real graph, checked by auditors. Every firm lays it out differently, though, and it comes as text on a page. The part on owners works from such reports for the largest groups.

**BaFin**, the financial supervisor, keeps the best data on ownership anywhere in Germany. Whoever crosses 3, 5, 10 or more per cent of the votes in a listed company must report it. {% ref awphg %} The export on 31 December 2026 had 1,907 rows on 330 companies, each with a date. {% ref abf %} Volkswagen is in it, Bosch and Aldi are not, because only listed companies have to report. For the graph I took the organisations with at least 3 per cent, counted a block reported by a whole chain of holding companies once, and left out private persons. The date matters: a notice stays in the file until the next threshold is crossed, and some are more than ten years old.

There is also a transparency register of the people who ultimately own or control a company. It is closed to casual readers: apart from authorities and firms with a duty to check their customers, only somebody who can show a legitimate interest may look. {% ref agwg %}

### Plants, and the giants’ list

For plants, the best open source was built for another purpose. The **Industrial Emissions Portal** of the European Environment Agency lists large installations and what they release; version 16 of February 2026 covers reports for 2007 to 2024. {% ref aeea %} It has coordinates and operators. A steelworks is certain to be in it; an assembly hall that emits little may not be. **OpenStreetMap** adds shapes: 245,514 objects worldwide are tagged as works, {% ref aosm %} often without a word about the owner.

The **Monopolies Commission**, which advises the government on competition, ranks the 100 largest firms every two years by the value they add *in Germany*. That is a better yardstick than world turnover. It keeps out sales made abroad and lets in foreign groups with big German arms. In 2024 these hundred made 13.9 per cent of the value added in the whole economy. {% ref amk %} I use the list below as an examination paper for the graph.

### What is sold and what is shut

**Orbis**, run by Moody’s, advertises more than 650 million entities and is the database that banks consult for corporate trees. {% ref aorb %} **North Data** joins German register entries and accounts into network drawings. {% ref anor %} **Listflix** sells address lists from ten cents a firm, with size and branch, meant for sales teams. {% ref alf %} They exist because joining the public pieces is hard work. An open graph cannot copy them.

The cruellest case is the **EuroGroups Register**. Statistical offices in Europe keep a common register of multinational groups, with legal units, control links, employees and turnover, all matched. {% ref aegr %} It is made for producing statistics. What the public gets are totals.

| Question | Best open answer | What is missing |
|---|---|---|
| Does this firm exist? | LEI file, register look-up | a current bulk copy of the register |
| Who owns it? | BaFin if listed, annual report if large | families and GmbHs in machine-readable form |
| How big is it? | annual accounts | one table of all of them |
| Where are its plants? | emissions portal, company sites | plants that emit little |
| Whom does it supply? | almost nothing | nearly everything |

Knowing where the facts lie, one still has to decide how many companies are worth the walk.
{: .da-bridge}

<h2 id="graph-numbers" data-rail="How complete it is">How big is “big”, and how much of it is in the graph?</h2>

Germany had 3,431,452 legal entities with turnover or employees in 2025, counting everything from a hairdresser to Volkswagen AG. They had 40.1 million employees between them, with each job counted once and people with two jobs counted twice. {% ref ads25 %} No drawing can hold three million circles, and none needs to.

@@FIG id="a-classes" js="size:classes" title="Half a per cent of the firms, 43 per cent of the jobs" caption="Upper bar: legal entities by number of employees. Lower bar: where the employees are. Farming and public administration are not included. Source: Destatis, business register, reporting year 2025; shares calculated here."@@

Only 18,695 entities, about one in 184, had 250 or more employees. They employed 17.3 million people, 43 per cent of the total. {% ref ads25 %} If legal entities are first put together into enterprises, as the European definition asks, large ones are 0.7 per cent of enterprises with 72.8 per cent of turnover in 2024. {% ref akmu %} That is the reason for cutting by size: a few thousand names carry a large part of the whole.

The thresholds of this graph are therefore:

- **Large** means 250 or more employees or at least 50 million euros of revenue. That is where the search began. The numbers follow the European definition of a small or medium-sized firm, slightly simplified: the full rule also looks at the balance sheet.
- **The core** has 1,000 or more employees, plus every company that one of the parts of this article checked by hand, plus the owners and parents of all these. This is what is drawn first.
- **Start-ups** come in without a size limit, because the point of a start-up is that it is still small.

### Reality against the graph

@@FIG id="a-states" js="size" title="Large firms by state, and how many of them the graph holds" caption="Switch between the official count, the rate per 1,000 legal entities, the graph’s own count, and the ratio. Source: Statistikportal of the federal and state offices, 2024; graph: own count, 31 December 2026."@@

Look first at the official count: North Rhine-Westphalia, Bavaria and Baden-Württemberg hold more than half of the large firms, 10,213 of 18,632. {% ref ads24 %} Then switch to the rate, and two city states lead: Bremen with 8.2 and Hamburg with 6.2 large ones in every 1,000. Brandenburg has 3.4.

The third view is sobering. The graph holds around 1,300 German companies with a known size of 250 or more, against 18,632 in the statistics: about seven in a hundred. {% ref aown ads24 %} The comparison is rough. The statistics count each entity by its own staff in Germany, while Wikidata often gives a whole group’s staff worldwide, so one circle in the graph can stand for dozens of entities in the register. Still, the gap is real. A hospital, a cleaning company or a machine builder with 400 people has no encyclopaedia entry and is missing here.

At the very top it looks different. When the wide base and the hand-checked parts were first joined, I held them against the Monopolies Commission’s hundred. Nineteen were absent. Nearly all fell into two groups: German arms of foreign firms, such as Amazon, Shell, Roche and Microsoft, and partnerships or companies outside the stock exchange, such as KPMG, Deloitte and Freudenberg. They were then added from the Commission’s list. All one hundred are in now, so the interesting question is what the graph knows *about* them.

@@FIG id="a-coverage" js="coverage" title="The hundred largest firms, and what is known about each" caption="Each tile is one firm, its area the value added in Germany in 2024. Green: the graph has the answer. Switch between the questions; touch a tile for its figures. Source: Monopolkommission 2026, table 1.1; graph: own count."@@

About seven in ten have an owner or parent on record; for many of those the line is a fund with a few per cent of the votes. Fewer than a third have plants with an address. Grey does not always mean a failure. A bank has no plants, and a company whose shares are spread over thousands of holders may have no owner worth a line. For others it is honest ignorance, and the tile shows where to look next.

### How the pieces were joined

Five groups of data were collected separately and merged by a script: the wide base, owners, plants, start-ups and trade. The danger in such a merge is the double. “Merck”, “Merck KGaA” and “Merck Group” must become one node, while Aldi Nord and Aldi Süd, two groups with nearly one name, must stay two. The script compares the Wikidata number and the LEI first and the cleaned name last, and a hand-checked entry always beats one from the wide base. About 300 doubles were found that way. An automatic match can be wrong in both directions, and a few surely are.

On 31 December 2026 the graph held about 5,300 nodes and 7,800 edges: some 2,400 companies and groups, 2,000 start-ups, 540 plants and 240 owners. {% ref aown %} Among the edges, the shortest list is the one that would matter most to anybody asking what happens when a factory stops: only a handful say who supplies whom. Contracts between companies are private, and no office collects them.

Every edge carries its source, and what could not be documented was left out. Missing lines are therefore the normal case, and two circles without a line between them may well do business every day.

One kind of line is better documented than most, at least for the giants, and it is the one that decides who gives the orders: ownership.
{: .da-bridge}
