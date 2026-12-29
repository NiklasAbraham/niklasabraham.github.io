# The ski areas of the world, measured (29 December 2026)

Text: `prose/25_measured.md`. Raw research of the two web researchers: `95_world_raw.md`, `95_queue_raw.md`. Numbers: `data/measured_*.csv`.

## The evaluation
- `measured_extract.py` reads the OpenSkiMap export into runs, lifts and areas; `measured_descents.py` finds the greatest descent without a lift (runs joined within 20 m); `plots_measured.py` draws and writes `assets/ski-article/measured.json`.
- 5,211 areas = areas with a lift minus nine ticket alliances. Part II says 5,220 for the same data, with the alliances.
- Steepness: steepest 100 m of the 25 m profile, runs of 300 m or more, no backcountry, freeride or tunnels. Direction: direction of descent as a stand-in for the aspect.
- Tests: Revelstoke 1,718 against 1,713 m; Hochzillertal 81 km against 88 (advertised 181 until 2013); Stubai 56 against 62 (advertised 110); Harakiri 73 % over 100 m against 78 % at the steepest point; Mausefalle 59 against 85; China 179 areas against 719.

## Own models (in assets/js/ski-measured.js)
- Sun: clear-sky beam after Meinel with Laue's height correction, diffuse 10 %, surroundings reflect 0.6; melt = absorbed (albedo 0.65) minus 85 W/m².
- Day: closed loop, W = N/Q - T0; 85 % of seats filled; run 1.35 x lift at 7 m/s plus one minute; rest 0.8 x (ride + run) + 2 min; height 0.27 x length of the lift. The rest is set so that an empty day gives about 7,900 m.
- Sea-effect snow: `anatomy/single/NOTES_seasnow.md`.

## Cautions
- New snow in Japan is now measured by the hour with instruments; older sums are higher (Takada normal 635 cm for 1981-2010, 413 for 1991-2020). Long series therefore use the depth of lying snow.
- White Book: figures for 2014/15 to 2020/21 read from the labels in the edition 2020, 2021/22 to 2023/24 from the edition 2023-2024; 2024/25 (26.05 million, 66 halls) only through newspapers that quote it. The state's centre counts 59 and 79 halls for the last two seasons.

## Refs
- {key: osm, short: "OpenSkiMap", pub: "OpenSkiMap / OpenStreetMap contributors", title: "OpenSkiMap data export: ski areas, runs and lifts", date: "2026-12", url: "https://openskimap.org/?about", status: primary}
- {key: wb24, short: "China White Book 2023-24", pub: "Benny Wu", title: "2023-2024 China Ski Industry White Book", date: "2024-10", url: "https://de.cdn-website.com/64e34689550d402aa147af5bbc27524d/files/uploaded/2023-2024China_Ski_Industry_White_Book%E4%B8%AD%E5%9B%BD%E6%BB%91%E9%9B%AA%E4%BA%A7%E4%B8%9A%E7%99%BD%E7%9A%AE%E4%B9%A6%28%E4%B8%AD%E8%8B%B1%E6%96%87%E5%8F%8C%E8%AF%AD%29.pdf", status: primary}
- {key: sport, short: "White Book 2024-25, quoted", pub: "China Sports Daily / All-China Sports Federation", title: "“雪花”漫舞 中国滑雪产业数据亮眼", date: "2025-09", url: "https://www.sport.org.cn/shouye/tycy/2025/0909/664861.html", status: opened}
- {key: manabe, short: "Heat budget of the Japan Sea", pub: "Journal of the Meteorological Society of Japan", title: "On the Estimation of Energy Exchange between the Japan Sea and the Atmosphere during Winter", date: "1958", url: "https://www.jstage.jst.go.jp/article/jmsj1923/36/4/36_4_123/_article", status: primary}
- {key: koyo, short: "Radiosondes from a ship", pub: "Scientific Reports", title: "High moisture confluence in Japan Sea polar air mass convergence zone captured by hourly radiosonde launches from a ship", date: "2022-12", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9789143/", status: primary}
- {key: baker, short: "Record of Mount Baker", pub: "The Seattle Times", title: "Snowfall Breaks Record: Mt. Baker Topped Out At 95 Feet", date: "1999-08", url: "https://archive.seattletimes.com/archive/19990803/2975327/snowfall-breaks-record----mt-baker-topped-out-at-95-feet", status: snippet}
- {key: yicai, short: "Indoor halls", pub: "Yicai", title: "全球十大滑雪场中国占据七席，持续高速发展出海在即？", date: "2025-09", url: "https://www.yicai.com/news/102804142.html", status: opened}
- {key: bj, short: "State count 2025-26", pub: "Beijing News", title: "3.08亿人，我国冰雪运动参与人数创单个冰雪季新高", date: "2026-08", url: "https://www.bjnews.com.cn/detail/1786166471129311.html", status: opened}
- {key: qh, short: "Shenzhen hall", pub: "Qianhai Authority, Shenzhen", title: "World's largest indoor ski center opens in Qianhai", date: "2025-09", url: "https://qh.sz.gov.cn/en/news/content/post_12445452.html", status: primary}
- {key: sss, short: "Average ski day", pub: "Snow Space Salzburg", title: "Snow Space Salzburg zieht positive Bilanz über die heurige Wintersaison", date: "2019-04", url: "https://www.snow-space.com/PDF/Pressetexte/Snow-Space-Salzburg-Winterbilanz-2018-19.pdf", status: primary}
- {key: kop, short: "Kopaonik gate data", pub: "IEEE Transactions on Human-Machine Systems", title: "Mining Skier Transportation Patterns From Ski Resort Lift Usage Data", date: "2016-12", url: "https://doi.org/10.1109/thms.2016.2633438", status: opened}
- {key: sunp, short: "Density on runs, planning", pub: "Ecosign for Sun Peaks", title: "Sun Peaks Resort Master Plan Update", date: "2020-05", url: "https://www.sunpeaksresort.com/sites/default/files/sun_peaks_master_plan_update_2020-_text.pdf", status: primary}
- {key: camp, short: "Limit in Campiglio", pub: "SkiArea Campiglio", title: "Domande frequenti", date: "2026-12", url: "https://www.ski.it/it/info/faq", status: primary}
- {key: dagu, short: "Highest station", pub: "Guinness World Records", title: "Highest passenger ropeway station", date: "2026-12", url: "https://www.guinnessworldrecords.com/world-records/451857-highest-passenger-ropeway-station", status: opened}
- {key: vanat, short: "World report 2022", pub: "Laurent Vanat", title: "2022 International Report on Snow & Mountain Tourism", date: "2022-04", url: "https://de.cdn-website.com/64e34689550d402aa147af5bbc27524d/files/uploaded/RM-world-report-2022.pdf", status: primary}
- {key: tz, short: "Corrected kilometres", pub: "tz", title: "Skigebiete bessern übertriebene Angaben über Pistenkilometer nach", date: "2013-11", url: "https://www.tz.de/leben/skigebiete-bessern-uebertriebene-angaben-ueber-pistenkilometer-nach-3215171.html", status: opened}
- {key: hara, short: "Harakiri", pub: "Mayrhofen-Hippach", title: "Harakiri Mayrhofen: Austria's Steepest Slope (78 %)", date: "2026-12", url: "https://www.mayrhofen.at/en/mountopolis/winter/harakiri", status: primary}
- {key: streif, short: "Streif, race sheet", pub: "Kitzbüheler Ski Club", title: "Die Streif (Abfahrt)", date: "2022", url: "https://cdn.hahnenkamm.com/site/assets/files/24698/2022_rennstrecke_streif_de.pdf", status: primary}
- {key: tirol, short: "Austrian limits", pub: "Land Tirol", title: "Tiroler Pisten-Gütesiegel", date: "2026-12", url: "https://www.tirol.gv.at/fileadmin/themen/sport/berg-und-ski/downloads_berg_und_ski/guetesiegel/Pistenguetesiegel_Bericht.pdf", status: primary}
- {key: italy, short: "Italian law of 2025", pub: "Gazzetta Ufficiale", title: "Art. 10, Misure urgenti per la sicurezza negli sport invernali", date: "2025-09", url: "https://www.gazzettaufficiale.it/atto/serie_generale/caricaArticolo?art.codiceRedazionale=25A04964&art.dataPubblicazioneGazzetta=2025-09-12&art.flagTipoArticolo=0&art.idArticolo=10&art.idGruppo=3&art.idSottoArticolo=1&art.idSottoArticolo1=10&art.progressivo=0&art.versione=1", status: primary}
- {key: skus, short: "Swiss guideline", pub: "SKUS", title: "Richtlinien für Anlage, Betrieb und Unterhalt von Schneesportanlagen", date: "2025", url: "https://www.skus.ch/admin/data/files/file/file/58/2025_schneesportanlagen_richtlinien_rabu_skus_de_fr.pdf", status: primary}
- {key: nsaa, short: "American signs", pub: "National Ski Areas Association", title: "Trail Signage", date: "2026-12", url: "https://nsaa.org/NSAA/NSAA/Safety/Trail_Signage/Trail_Signage.aspx", status: primary}
- {key: oss, short: "OpenSkiStats", pub: "Himmelstein, Le and Himmelstein", title: "OpenSkiStats: a global webapp of geospatial ski area metrics reveals the orientation of alpine skiing", date: "2026-12", url: "https://openskistats.org/manuscript/", status: primary}
- {key: jma, short: "Normals 1991-2020", pub: "Japan Meteorological Agency", title: "過去の気象データ検索: 酸ケ湯, 平年値 (and 64 further stations)", date: "2026-12", url: "https://www.data.jma.go.jp/stats/etrn/view/nml_amd_ym.php?prec_no=31&block_no=1079&year=&month=&day=&view=", status: primary}
- {key: takada, short: "Takada, yearly values", pub: "Japan Meteorological Agency", title: "過去の気象データ検索: 高田, 年ごとの値 (雪)", date: "2026-12", url: "https://www.data.jma.go.jp/stats/etrn/view/annually_s.php?prec_no=54&block_no=47612&year=&month=&day=&view=", status: primary}
- {key: sapporo, short: "Sapporo, yearly values", pub: "Japan Meteorological Agency", title: "過去の気象データ検索: 札幌, 年ごとの値 (雪)", date: "2026-12", url: "https://www.data.jma.go.jp/stats/etrn/view/annually_s.php?prec_no=14&block_no=47412&year=&month=&day=&view=", status: primary}
- {key: geo, short: "Austrian normals", pub: "GeoSphere Austria", title: "Klimanormalperiode 1991-2020", date: "2021", url: "https://klimaportal.geosphere.at/klimamittel/klimanormalperiode_19912020.xlsx", status: primary}
- {key: dorman, short: "Heat of the sea, measured", pub: "Oceanography 19(3)", title: "Winter Atmospheric Conditions over the Japan/East Sea", date: "2006-09", url: "https://tos.org/oceanography/assets/docs/19-3_dorman.pdf", status: primary}
- {key: steen, short: "Gosetsu chitai", pub: "Steenburgh and Nakai, Bulletin of the American Meteorological Society", title: "Perspectives on Sea- and Lake-Effect Precipitation from Japan's “Gosetsu Chitai”", date: "2020-01", url: "https://par.nsf.gov/servlets/purl/10196266", status: primary}
- {key: para, short: "Paradise, snowfall", pub: "US National Park Service", title: "Annual Snowfall Totals, Mount Rainier", date: "2026-12", url: "https://www.nps.gov/mora/planyourvisit/annual-snowfall-totals.htm", status: primary}
- {key: alta, short: "Alta Guard, snowfall", pub: "Utah Avalanche Center", title: "Atwater snow and water workbook, Alta Guard station", date: "2026-05", url: "https://utahavalanchecenter.org/sites/default/files/attached_files/2026.05.27_Atwater_Snow_and_Water__0.xlsx", status: primary}
