"""Figures of the post as (kind, title, body, caption, wide, key) cards. Tags {2:7} in captions are resolved by assemble.py."""
import json, os
import svg, maps
SER = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'data/series.json')))
def S(f, series, label=None):
    return {int(y): v for l, d in SER[series].items() if label in (None, l) for y, v in d.items()}
key = lambda *a: '<div class="key">' + ''.join(f'<span><i class="f-{c}"></i>{t}</span>' for c, t in a) + '</div>'
def fig(kind, title, body, cap, wide=False, scroll=True, cls='', k=''):
    drawing = kind in ('Chart', 'Map') and body.startswith('<svg')
    btn = '<button class="concept-btn" type="button" data-zoom>⤢ enlarge</button>' if drawing else ''
    return (f'<figure class="concept {"concept-drawing" if drawing else "mf-card"}{" media-wide mf-wide" if wide else ""}"><header><span class="concept-kind">{kind.lower()}</span><span class="concept-title">{title}</span>{btn}</header>{k}'
            f'<div class="{"da-svgstage" if drawing else "mf-stage"}{" mf-scroll" if scroll else ""} {cls}">{body}</div><figcaption>{cap}</figcaption></figure>')

COCA = dict(zip(range(2010, 2025), [1100,1100,1000,900,900,1000,1300,1600,1700,1800,2000,2300,2800,3700,4100]))
AF = dict(zip(range(2010, 2027), [3600,5800,3700,5500,6400,3300,4800,9000,6400,6400,6300,6800,6200,333,433,296,1466]))
MM = {2010:580,2011:610,2012:690,2013:870,2014:670,2015:647,2017:550,2018:520,2019:508,2020:405,2021:423,2022:795,2023:1080,2024:995,2025:1010,2026:976}

def all_figs():
    F = {}
    F['cocaine'] = fig('Chart', 'Potential cocaine production, tonnes of pure cocaine', svg.cols(COCA, 'Cocaine production 2010 to 2024', cls='mid', ymax=4600, yt=(0,1000,2000,3000,4000), hi=(2024,), tag=(2014, 2024), unit='tonnes'),
        '<b>Output has more than quadrupled in ten years.</b> This is what the harvest could yield, estimated from area and yield before any seizures. Seized cocaine is weighed with its additives, so the two cannot be divided to give a share intercepted. {1:4}')
    F['opium'] = fig('Chart', 'Opium production in Afghanistan and Myanmar', svg.lines([('Afghanistan','warm',AF,-12,0),('Myanmar','ink',MM,14,0)], 2010, 2026, 9500, (0,3000,6000,9000), (2010,2014,2018,2022,2026), 'Opium production', unit='tonnes', notes=((2022,'Taliban ban',4,-6,'end'),)),
        '<b>The 2022 ban removed most of the world’s opium within a year, and a part has returned.</b> Ranges for 2026: Afghanistan 805 to 2,439 tonnes, Myanmar 772 to 1,334. No figure exists for Myanmar in 2016. {1:5,6,10,11}')
    F['eu'] = fig('Chart', 'What consumers in the EU spent on illegal drugs, 2021', svg.hbars([('Cannabis',12.1,'€12.1 bn · 39 %','mid'),('Cocaine',11.6,'€11.6 bn · 37 %','warm'),('Heroin',5.2,'€5.2 bn · 17 %','mid'),('Amphetamines',1.6,'€1.6 bn · 5 %','mid'),('Ecstasy',.6,'€0.6 bn · 2 %','mid')], 'EU drug spending', left=120),
        '<b>Cocaine has nearly caught up with cannabis.</b> Minimum estimates from surveys of use, quantities and prices. {1:29}')
    F['ladder'] = fig('Chart', 'Price of a kilogram of cocaine on the way to Europe, around 2023', svg.hbars([('Near the lab, Colombia',1000,'€1,000','mid'),('Export, Ecuador',2000,'€2,000','mid'),('Import, Spain',25000,'€25,000','warm'),('Sold by the gram, EU',75000,'€75,000','ink')], 'Price ladder', left=190),
        '<b>The price rises more than tenfold at sea and triples again on land.</b> Rounded public prices for each stage. They do not follow one shipment, and they are income before costs, losses and shares for others. {8:120}')
    a = [('Farmers',1.5,'warm'),('Others in the Andes',1,'accent'),('Smuggling to the country',13,'ink'),('Wholesale inside the country',15,'mid'),('Final sale',70,'soft')]
    b = [('Farmers',1,'warm'),('Others in the Andes',1,'accent'),('Smuggling to the country',25,'ink'),('Wholesale inside the country',17,'mid'),('Final sale',56,'soft')]
    F['split'] = fig('Chart', 'Who received the value of a cocaine sale, 2008', svg.shares([('United States', a), ('Western Europe', b)], 'Value split'),
        '<b>Farmers received about one per cent.</b> The parts are price differences between stages, before anyone’s costs. The final sale is spread over the largest number of people. {1:50}', k=key(*[(c, n) for n, _, c in a]))
    F['route_coca'] = fig('Map', 'The main cocaine routes', maps.cocaine(), '<b>Two directions: overland and by sea to North America, by container to Europe.</b> Orange countries grow coca (darker means more hectares, 2024), pale orange ones are transit countries, blue ones are large markets or entry points. Arrows show direction, and their width is only a rough guide. *Tonnes are seizures bound for EU ports with a known departure, January 2019 to June 2024. {1:3}{4:12}', wide=True, cls='map980')
    F['route_other'] = fig('Map', 'Heroin, meth, captagon and hashish', maps.others(), '<b>Each drug has its own geography.</b> Lines are schematic. Meth prices are what Thai narcotics officers gave in interviews in 2026. {1:10,11}{7:33}{4:92}{6:63}', wide=True, cls='map980', k=key(('warm','Heroin'),('accent','Methamphetamine'),('green','Captagon'),('ink','Cannabis resin')))
    rows = []
    for i, (l, s) in enumerate(((32.3,2.5),(47.5,3.7),(65.9,3.3),(97.2,7.1))):
        rows += [(f'Year {i+1}: leader', l, f'${l:.2f}', 'ink'), ('street seller', s, f'${s:.2f}', 'warm')]
    F['wages'] = fig('Chart', 'Estimated hourly earnings in a Chicago drug gang, 1990s', svg.hbars(rows, 'Hourly wages by rank', left=120, bh=16, gap=8),
        '<b>The leader earned thirteen to twenty times as much per hour as the people on the corner.</b> In dollars of 1995, including estimated unofficial income, for the four years covered by the gang’s own books. {8:32,33}')
    F['structures'] = fig('Diagram', 'Four structures, from the top down', '''<div class="orgs">
<section><h4>Federation of families<small>’Ndrangheta, Calabria {5:14,128,138}</small></h4><ol><li><strong>Crimine / Provincia</strong>: settles disputes, recognises branches</li><li><strong>Three districts</strong> in Reggio Calabria province</li><li><strong>Locale</strong>: the families of one town, with a treasurer and a head of violence</li><li><strong>’Ndrina</strong>: one blood family, does its own business</li></ol></section>
<section><h4>Pyramid<small>American Mafia family {5:77,78}</small></h4><ol><li><strong>Boss</strong>, with underboss and consigliere</li><li><strong>Captains</strong>, each with a crew, pass money upwards</li><li><strong>Soldiers</strong>, formally initiated</li><li><strong>Associates</strong>, who work for the crew but do not belong</li></ol></section>
<section><h4>Franchise<small>CJNG, Mexico {2:2,3}</small></h4><ol><li><strong>Overall leader</strong>, with a separate financial arm</li><li><strong>Regional commanders</strong></li><li><strong>Plaza bosses</strong> and affiliated local gangs using the name</li><li><strong>Gunmen, lookouts, sellers</strong></li></ol></section>
<section><h4>Prison brotherhood<small>PCC, Brazil {4:89}</small></h4><ol><li><strong>Sintonia Final</strong>: the council at the top, largely in prison</li><li><strong>Specialised sintonias</strong>: foreign partners, prisons, other tasks</li><li><strong>Members</strong> inside, who accept the rules in return for protection</li><li><strong>Members outside</strong>, who trade on their own account and owe loyalty</li></ol></section></div>''',
        '<b>What holds each one together is different:</b> blood, rank, a contract, or shared time in prison. These are simplified from police and court descriptions.', scroll=False)
    F['atlas'] = fig('Atlas', 'Organisations by home base', '<div class="atlas" id="atlas" data-src="{{ \'/assets/mafia-article/atlas.json\' | relative_url }}?v={{ site.time | date: \'%s\' }}"></div>', '<b>Select a point or a name.</b> Every card gives named figures with their legal position and a date, the structure, the business, and any claims about market share or income with their grade. As of December 2026.', wide=True, scroll=False)
    h = S('02_mexico_data.csv', 'homicide_registrations'); assert len(h) == 20
    F['mex_hom'] = fig('Chart', 'Homicides registered in Mexico', svg.cols(h, 'Homicides in Mexico', cls='mid', ymax=41000, yt=(0,10000,20000,30000), hi=(2007,2020,2025), tag=(2007,2011,2020,2025), xt=(2006,2010,2015,2020,2025), unit='deaths a year'),
        '<b>Killings tripled within four years of the army’s deployment, and rose again after 2015.</b> All homicides, whether or not a cartel was involved. {2:36,17,33}')
    F['mexico'] = fig('Map', 'Where the DEA placed six Mexican organisations in 2025', maps.mexico(), '<b>The areas overlap heavily.</b> Dark: significant presence. Pale: presence. A dark state can hold several rivals at once. Cárteles Unidos appears only as presence in the original. {2:6,31}', wide=True, scroll=False, k=key(('sig','Significant presence'),('pres','Presence'),('land','None or limited')))
    F['andes'] = fig('Map', 'Home regions of the armed groups and gangs in the Andes', maps.andes(), '<b>The groups sit where coca grows or where it leaves.</b> Numbers are members, armed and unarmed, by security-force estimate for July 2026. Darker orange means more coca. {3:137,15}{1:3}')
    F['colgroups'] = fig('Chart', 'People in Colombia’s armed groups', svg.hbars([('Clan del Golfo',9915,'9,915 · 3,364 armed','warm'),('ELN',6877,'6,877 · 3,442 armed','ink'),('EMC (Mordisco)',4176,'4,176','mid'),('EMBF (Calarcá)',2837,'2,837','mid'),('Segunda Marquetalia',573,'573','mid')], 'Armed group size', left=170, right=190),
        '<b>The Clan is largest by total membership, the ELN by a small margin in people under arms.</b> Documents reported by Caracol in August 2026. A second count for July 2026 is slightly higher and gives the Clan 10,268. {3:15,137}')
    e = {2018:996,2019:1189,2020:1372,2021:2495,2022:4886,2023:8248,2024:7063,2025:9216}
    F['ecuador'] = fig('Chart', 'Homicides in Ecuador', svg.cols(e, 'Homicides in Ecuador', cls='mid', ymax=10400, yt=(0,3000,6000,9000), hi=(2025,), tag=tuple(e), unit='victims a year', h=250), '<b>A ninefold rise in seven years.</b> {3:9,10}')
    F['italy'] = fig('Map', 'Southern Italy and its mafias', maps.italy(), '<b>Home towns of the clans named in the text.</b> A home town is where a family has its authority. Its business can lie anywhere from Milan to Melbourne. {5:1,90}')
    P = {**S('05_italy_us_data.csv','Mafia homicide • Parliament reported')}; C = S('05_italy_us_data.csv','Mafia homicide • Parliament completed'); I = S('05_italy_us_data.csv','Mafia homicide • Istat yearbook 2017'); M = S('05_italy_us_data.csv','Mafia homicide • Interior Ministry 2025')
    assert len(P)==8 and len(C)==15 and len(M)==10
    F['mafia_kill'] = fig('Chart', 'Mafia murders in Italy, 1984 to 2024', svg.lines([('Ministry','warm',M,-14,0),('','ink',P,0,0),('','mid',C,0,0),('','green',I,0,0)], 1984, 2024, 760, (0,200,400,600), (1984,1994,2004,2014,2024), 'Mafia murders', right=90, unit='murders a year', notes=((1993,'Riina arrested',4),)).replace('<text x="','<text x="'),
        '<b>From 718 to 15 in the official series.</b> Four overlapping counts with different definitions, so the lines are kept apart. {5:58,59,60,61}', k=key(('ink','Parliament, reported'),('mid','Parliament, completed'),('green','Istat'),('warm','Interior Ministry')))
    F['ndr_claims'] = fig('Chart', 'Estimates of the ’Ndrangheta’s yearly income', svg.hbars([('Transcrime (2010)',3.49,'€3.5 bn · Italy only, model','ink'),('Eurispes (2007)',44,'€44 bn · no method','soft'),('Demoskopika (2013)',53,'€53 bn · no method','soft')], 'Ndrangheta revenue claims', left=150, right=210),
        '<b>The figure depends almost entirely on what is counted.</b> Only the first has a published model <span class="g B">B</span>. The other two are grade <span class="g C">C</span>. {5:4,5,11}')
    F['mafia_mix'] = fig('Chart', 'Where Italian mafias’ income comes from', svg.hbars([('Extortion',45,'45 %','warm'),('Drugs',23,'23 %','ink'),('Usury',10,'10 %','mid'),('Counterfeits',8,'8 %','mid'),('Sexual exploitation',8,'8 %','mid')], 'Mafia income mix', left=150),
        '<b>Protection money is worth twice as much as drugs.</b> All mafias together, in Italy only, model with reference year 2010. The model gives all extortion to mafias, which raises that bar. {5:9,10,13}')
    F['ports'] = fig('Chart', 'Cocaine seized in three ports', svg.lines([('Antwerp','warm',{2023:121,2024:44,2025:55},0,0),('Rotterdam','ink',{2022:46.8,2023:45.5,2024:25.9,2025:11.5},-20,0),('Hamburg','green',{2023:33.9,2025:3.6},-6,1)], 2022, 2025, 130, (0,40,80,120), (2022,2023,2024,2025), 'Port seizures', fmt='{:,.0f}', unit='tonnes', h=300),
        '<b>The big ports lost weight at the same time.</b> Antwerp’s 2023 figure covers Antwerp-Bruges. Hamburg 2024 is missing. In the first half of 2026 Antwerp found 5.4 tonnes, against 16.7 a year before. {6:5,6,7,64,67,98,99}')
    a = S('07_asia_data.csv','meth_seizures','East and South-East Asia')
    F['asia_meth'] = fig('Chart', 'Methamphetamine seized in East and South-East Asia', svg.cols(a, 'Meth seizures', cls='mid', ymax=390, yt=(0,100,200,300), hi=(2025,), tag=tuple(a), unit='tonnes', h=250), '<b>A record in 2025, up 48 % in a year.</b> Seizures show the trend only roughly. The amount produced is unknown. {7:25,26,27,28,109}')
    y = S('07_asia_data.csv','yakuza_total','Japan'); assert len(y) == 63
    ym = S('07_asia_data.csv','yakuza_members','Japan')
    F['yakuza'] = fig('Chart', 'Yakuza known to the police, 1963 to 2025', svg.lines([('All','ink',y,-30,0),('Full members','warm',ym,-8,0)], 1963, 2025, 195000, (0,50000,100000,150000), (1963,1980,1995,2010,2025), 'Yakuza membership', unit='people'),
        '<b>Down by nine tenths in two generations.</b> Full members have been counted separately since 1991. The rest are associates. {7:8,9,17,18}')
    F['captagon'] = fig('Chart', 'Three numbers for captagon that measure different things', svg.hbars([('UK statement, 2023',57,'“up to $57 bn” · no method','soft'),('Pills seized in 2021',5.7,'$5.7 bn if sold in shops','mid'),('Syrian pills, street value',5.6,'$1.9–5.6 bn a year','ink'),('Syria-linked income',1.9,'$0.6–1.9 bn a year','warm')], 'Captagon valuations', left=180, right=200),
        '<b>The famous 57 billion is about ten times larger than any estimate with a method.</b> Bars show the upper bound. The last two are a World Bank model for 2020 to 2023 <span class="g B">B</span>. {4:71,72,73}')
    al = dict(zip(range(2015,2026),[52404,63632,70237,67367,70630,91799,106699,107941,105007,79384,69391]))
    sy = dict(zip(range(2015,2026),[9580,19413,28466,31335,36359,56516,70601,73838,72776,47735,37713])); he = dict(zip(range(2015,2026),[12989,15469,15482,14996,14019,13165,9173,5871,3984,2743,2012])); ps = dict(zip(range(2015,2026),[5716,7542,10333,12676,16167,23837,32537,34022,34855,28722,25556]))
    F['deaths'] = fig('Chart', 'Drug overdose deaths in the United States', svg.lines([('All drugs','ink',al,0,0),('Fentanyl & co.','warm',sy,-8,0),('Meth & co.','accent',ps,8,0),('Heroin','green',he,-6,0)], 2015, 2025, 115000, (0,30000,60000,90000), (2015,2017,2019,2021,2023,2025), 'Overdose deaths', unit='deaths a year', h=360),
        '<b>Fentanyl replaced heroin within a few years, and its toll halved after 2022.</b> One death can involve several drugs, so the lines cannot be added. “Fentanyl & co.” are synthetic opioids other than methadone, “Meth & co.” are psychostimulants. {1:16,17}')
    return F
