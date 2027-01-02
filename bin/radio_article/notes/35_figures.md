| Figure | Question | The reader moves | What changes | Source of the motion |
|---|---|---|---|---|
| radio-mast (mast) | What is on a mast and what does each part do? | 12 steps | lit part, sectors, path of a packet | drawn after common lattice masts, not to scale |
| radio-kinds (m_kinds) | Where can an antenna stand, and how high is that? | kind | text, highlighted drawing | heights of lattice, pole, roof: medians on OpenStreetMap; the other five are examples |
| radio-tilt (m_array:tilt) | Why is the beam pointed down? | tilt, rows, height | beam, strength on the ground, edge of the cell | array factor at 800 MHz, rows 0.8 wavelengths apart, rural loss |
| radio-array (m_array) | How does a panel aim without moving, and how does it serve two people at once? | direction, number of transmitters, second phone | delays, pattern, what each phone hears | array factor at 3.6 GHz; two phones by zero forcing |
| radio-town (m_town) | What do real cells look like? | town, real or textbook | patches, smallest and largest | nearest place (Voronoi) on OpenStreetMap data |
| radio-handover (handover) | When does a call move to the next mast? | train, margin | serving mast, number of changes | path loss 38 dB per decade plus fixed ripple |
| radio-grid (grid) | How do many phones share one channel? | calls, videos | tiles, speed left for a video | LTE grid, 2 tiles per packet |
| radio-stadium (stadium) | Who gets through in a full stadium? | people, share calling, sectors, MHz | dots, sum | 45 calls per MHz and sector (RWTH) |
| radio-masts-map (m_map) | Where are the masts, and where is a network missing? | zoom, view, kinds, a dot | dots, counts, squares | OpenStreetMap 1 Jan 2027; regulator's raster June 2026 |
| radio-stations (charts30:stations) | How many base stations of each generation? | nothing | | annual report 2025 |
| radio-plan (m_plan) | Why has the valley nothing, and how many masts does real ground need? | masts, phone, band, house, height, fill | covered ground, cut through the land, losses, number of masts | Copernicus heights; 3GPP TR 38.901 and ITU-R P.526 computed in the page, checked by 35_check.py |
| radio-coverage (cover) | Which districts have gaps? | measure, district, zoom | colours, readout | Mobilfunk-Monitoring June 2026 |
| radio-history (m_charts:history) | How fast did the gaps close? | white spots or 5G | bars | regulator's releases |
| radio-ways (m_charts:roads) | Where does a traveller lose the network? | 4G or 5G | bars | 100 minus the regulator's shares |
| radio-build (m_build) | What has to happen before a mast is on the air? | 9 steps | the building site; the crane lifts one section | order after Deutsche Funkturm; site invented |
| radio-energy (m_charts:energy) | Where do the watts go? | nothing | | NGMN shares on 5,500 W |
| radio-world (m_charts:world) | Who has most masts per person, and what is counted? | places, stations, 5G | bars, note on the counting rule | official numbers, own division |
| radio-skip (m_charts:skip) | How did Africa get phones without wires? | nothing | | World Bank, ITU 1990 to 2025 |
