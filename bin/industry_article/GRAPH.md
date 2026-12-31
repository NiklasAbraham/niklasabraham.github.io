# Common format of the knowledge graph (binding for all parts of the industry post)
Each part writes `bin/industry_article/graph/<L>_nodes.csv` and `<L>_edges.csv` (UTF-8, header, comma). Part a merges them with `10_build_graph.py` into
`cache/graph.sqlite` and `assets/industry-article/graph.json` (nodes, edges, sources), removes doubles by id and checks both ends of every edge. First files by 11:30, so that part f can draw.
nodes: `id,type,name,parent,state,place,lat,lon,founded,ended,employees,revenue_eur_m,year,sector,wikidata,lei,note,src`
- id: `org:<slug>` (group or company), `site:<company-slug>-<place>` (a plant, always with `parent` = its company), `su:<slug>` (start-up), `own:<slug>` (family, foundation, state, fund), `state:BW` … (ISO 3166-2:DE), `sector:<slug>`, `region:<slug>` (country or district). Slug = lower case, ascii, short usual name: `mercedes-benz-group`, `robert-bosch`, `trumpf`, `volkswagen`, `siemens`, `siemens-energy`, `zf-friedrichshafen`.
- type: group, company, site, startup, owner_family, owner_foundation, owner_state, owner_fund, state, sector, region
- state: BW BY BE BB HB HH HE MV NI NW RP SL SN ST SH TH, empty abroad (then `region:` in note)
edges: `source,target,type,value,unit,year,note,src`
- owns (value = % of capital; note "votes" if votes), subsidiary_of (child → parent), site_of (site → company), makes (site → sector, note = product), partner_of, supplies (supplier → customer), founded_in, invested_in, acquired, flows_to (region/state → region/state, value + unit), located_in
src = a reference key from your refs file. No made-up edges: what is not documented stays out. Ontology in words and its mapping to existing vocabularies (GLEIF, W3C ORG, FIBO, schema.org, NACE): part a.
Named persons: families and holders of large listed or very well-known companies only, from company reports, voting-rights notices or established press; never names from register dumps.
