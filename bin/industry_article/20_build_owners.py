"""Ownership graph of part b: graph/b_nodes.csv, graph/b_edges.csv, refs/20_wiki.json (article refs).
Input: hand-kept tables below (values read from the cited pages) + cached German Wikipedia articles (founding year, staff, revenue, wikidata id)."""
import csv,re,json,os,urllib.request,urllib.parse
H=os.path.dirname(os.path.abspath(__file__));W=H+'/cache/b_dl/wiki/'
# id | name | wiki file | state | place | sector
C='''
volkswagen|Volkswagen|Volkswagen_AG|NI|Wolfsburg|automotive
porsche-se|Porsche SE (holding)|Porsche_Automobil_Holding_SE|BW|Stuttgart|holding
porsche-ag|Porsche AG (sports cars)|Porsche_AG|BW|Stuttgart|automotive
audi|Audi|Audi|BY|Ingolstadt|automotive
traton|Traton|Traton|BY|München|automotive
man-truck-bus|MAN Truck & Bus|MAN_Truck_&_Bus|BY|München|automotive
bmw|BMW|BMW|BY|München|automotive
mercedes-benz-group|Mercedes-Benz Group|Mercedes-Benz_Group|BW|Stuttgart|automotive
daimler-truck|Daimler Truck|Daimler_Truck|BW|Leinfelden-Echterdingen|automotive
robert-bosch|Robert Bosch|Robert_Bosch_GmbH|BW|Gerlingen|automotive-supplier
continental|Continental|Continental_AG|NI|Hannover|automotive-supplier
schaeffler|Schaeffler|Schaeffler_AG|BY|Herzogenaurach|automotive-supplier
aumovio|Aumovio|Aumovio|HE|Frankfurt am Main|automotive-supplier
zf-friedrichshafen|ZF Friedrichshafen|ZF_Friedrichshafen|BW|Friedrichshafen|automotive-supplier
zeppelin|Zeppelin|Zeppelin_GmbH|BW|Friedrichshafen|machinery
mahle|Mahle|Mahle_GmbH|BW|Stuttgart|automotive-supplier
hella|Hella|Hella_(Unternehmen)|NW|Lippstadt|automotive-supplier
opel|Opel|Opel|HE|Rüsselsheim am Main|automotive
ford-werke|Ford-Werke|Ford-Werke|NW|Köln|automotive
siemens|Siemens|Siemens|BY|München|electrical
siemens-energy|Siemens Energy|Siemens_Energy|BY|München|energy-technology
siemens-healthineers|Siemens Healthineers|Siemens_Healthineers|BY|Erlangen|medical-technology
infineon|Infineon|Infineon_Technologies|BY|Neubiberg|semiconductors
siltronic|Siltronic|Siltronic|BY|München|semiconductors
sap|SAP|SAP|BW|Walldorf|software
merck-kgaa|Merck KGaA|Merck_KGaA|HE|Darmstadt|pharma
bayer|Bayer|Bayer_AG|NW|Leverkusen|pharma
basf|BASF|BASF|RP|Ludwigshafen am Rhein|chemicals
henkel|Henkel|Henkel_(Unternehmen)|NW|Düsseldorf|consumer-goods
beiersdorf|Beiersdorf|Beiersdorf_AG|HH|Hamburg|consumer-goods
maxingvest|Maxingvest|Maxingvest|HH|Hamburg|holding
tchibo|Tchibo|Tchibo|HH|Hamburg|retail
evonik|Evonik|Evonik_Industries|NW|Essen|chemicals
covestro|Covestro|Covestro|NW|Leverkusen|chemicals
wacker-chemie|Wacker Chemie|Wacker_Chemie|BY|München|chemicals
symrise|Symrise|Symrise|NI|Holzminden|chemicals
brenntag|Brenntag|Brenntag|NW|Essen|chemicals
heidelberg-materials|Heidelberg Materials|Heidelberg_Materials|BW|Heidelberg|building-materials
hochtief|Hochtief|Hochtief|NW|Essen|construction
thyssenkrupp|thyssenkrupp|Thyssenkrupp|NW|Essen|steel
tkms|TKMS|TKMS|SH|Kiel|defence
salzgitter|Salzgitter|Salzgitter_AG|NI|Salzgitter|steel
aurubis|Aurubis|Aurubis|HH|Hamburg|metals
kloeckner-co|Klöckner & Co|Klöckner_&_Co|NW|Düsseldorf|metals
rheinmetall|Rheinmetall|Rheinmetall|NW|Düsseldorf|defence
renk|Renk|Renk_Group|BY|Augsburg|defence
knds|KNDS|KNDS|||defence
deutsche-telekom|Deutsche Telekom|Deutsche_Telekom|NW|Bonn|telecoms
dhl|DHL (Deutsche Post)|DHL_Group|NW|Bonn|logistics
deutsche-bahn|Deutsche Bahn|Deutsche_Bahn|BE|Berlin|rail
lufthansa|Lufthansa|Lufthansa|NW|Köln|aviation
fraport|Fraport|Fraport|HE|Frankfurt am Main|aviation
hapag-lloyd|Hapag-Lloyd|Hapag-Lloyd|HH|Hamburg|logistics
schenker|Schenker|Schenker_AG|NW|Essen|logistics
airbus|Airbus|Airbus_SE|||aerospace
uniper|Uniper|Uniper|NW|Düsseldorf|energy
sefe|SEFE|SEFE_Securing_Energy_for_Europe|BE|Berlin|energy
enbw|EnBW|EnBW|BW|Karlsruhe|energy
vng|VNG|VNG_AG|SN|Leipzig|energy
rwe|RWE|RWE|NW|Essen|energy
eon|E.ON|E.ON|NW|Essen|energy
vattenfall-de|Vattenfall Germany|Vattenfall_GmbH|BE|Berlin|energy
50hertz|50Hertz|50Hertz_Transmission|BE|Berlin|energy
commerzbank|Commerzbank|Commerzbank|HE|Frankfurt am Main|finance
deutsche-bank|Deutsche Bank|Deutsche_Bank|HE|Frankfurt am Main|finance
allianz|Allianz|Allianz_SE|BY|München|finance
munich-re|Munich Re|Münchener_Rück|BY|München|finance
hannover-re|Hannover Re|Hannover_Rück|NI|Hannover|finance
talanx|Talanx|Talanx|NI|Hannover|finance
kfw|KfW|KfW|HE|Frankfurt am Main|finance
adidas|Adidas|Adidas|BY|Herzogenaurach|consumer-goods
puma|Puma|Puma_SE|BY|Herzogenaurach|consumer-goods
hugo-boss|Hugo Boss|Hugo_Boss|BW|Metzingen|consumer-goods
fielmann|Fielmann|Fielmann|HH|Hamburg|retail
fresenius|Fresenius|Fresenius_(Unternehmen)|HE|Bad Homburg vor der Höhe|health-care
fresenius-medical-care|Fresenius Medical Care|Fresenius_Medical_Care|BY|Hof (Saale)|health-care
helios|Helios Kliniken|Helios_Kliniken|BE|Berlin|health-care
fresenius-kabi|Fresenius Kabi|Fresenius_Kabi|HE|Bad Homburg vor der Höhe|pharma
asklepios|Asklepios Kliniken|Asklepios_Kliniken|HH|Hamburg|health-care
b-braun|B. Braun|B._Braun|HE|Melsungen|medical-technology
draeger|Drägerwerk|Drägerwerk|SH|Lübeck|medical-technology
ottobock|Ottobock|Ottobock|NI|Duderstadt|medical-technology
sartorius|Sartorius|Sartorius_AG|NI|Göttingen|medical-technology
biontech|BioNTech|Biontech|RP|Mainz|pharma
boehringer-ingelheim|Boehringer Ingelheim|Boehringer_Ingelheim|RP|Ingelheim am Rhein|pharma
gruenenthal|Grünenthal|Grünenthal_(Unternehmen)|NW|Aachen|pharma
carl-zeiss|Carl Zeiss|Carl_Zeiss_AG|BW|Oberkochen|optics
carl-zeiss-meditec|Carl Zeiss Meditec|Carl_Zeiss_Meditec|TH|Jena|medical-technology
schott|Schott|Schott_AG|RP|Mainz|glass
trumpf|Trumpf|Trumpf_(Unternehmen)|BW|Ditzingen|machinery
wuerth|Würth|Würth-Gruppe|BW|Künzelsau|wholesale
koerber|Körber|Körber_AG|HH|Hamburg|machinery
festo|Festo|Festo|BW|Esslingen am Neckar|machinery
claas|Claas|Claas|NW|Harsewinkel|machinery
sew-eurodrive|SEW-Eurodrive|SEW-Eurodrive|BW|Bruchsal|machinery
harting|Harting|Harting_Technologiegruppe|NW|Espelkamp|electrical
wilo|Wilo|Wilo|NW|Dortmund|machinery
liebherr|Liebherr|Liebherr|||machinery
kion|KION|-|HE|Frankfurt am Main|machinery
hensoldt|Hensoldt|Hensoldt|BY|Taufkirchen (bei München)|defence
kuka|Kuka|Kuka_AG|BY|Augsburg|machinery
kraussmaffei|KraussMaffei|KraussMaffei|BY|Parsdorf|machinery
putzmeister|Putzmeister|Putzmeister|BW|Aichtal|machinery
dmg-mori-ag|DMG Mori AG|DMG_Mori_Aktiengesellschaft|NW|Bielefeld|machinery
duerr|Dürr|Dürr_AG|BW|Bietigheim-Bissingen|machinery
deutz|Deutz|Deutz_AG|NW|Köln|machinery
mann-hummel|Mann+Hummel|Mann+Hummel|BW|Ludwigsburg|automotive-supplier
knorr-bremse|Knorr-Bremse|Knorr-Bremse|BY|München|rail-technology
sma-solar|SMA Solar|SMA_Solar_Technology|HE|Niestetal|energy-technology
diehl|Diehl|Diehl_Stiftung|BY|Nürnberg|defence
giesecke-devrient|Giesecke+Devrient|Giesecke+Devrient|BY|München|security-technology
miele|Miele|Miele|NW|Gütersloh|household-appliances
grohe|Grohe|Grohe|NW|Hemer|building-products
osram|Osram|Osram|BY|München|electrical
medion|Medion|Medion|NW|Essen|electronics
bertelsmann|Bertelsmann|Bertelsmann|NW|Gütersloh|media
axel-springer|Axel Springer|Axel_Springer_SE|BE|Berlin|media
haniel|Haniel|Franz_Haniel_&_Cie.|NW|Duisburg|holding
schwarz-gruppe|Schwarz Group|Schwarz-Gruppe|BW|Neckarsulm|retail
lidl|Lidl|Lidl|BW|Neckarsulm|retail
kaufland|Kaufland|Kaufland|BW|Neckarsulm|retail
aldi-nord|Aldi Nord|Aldi_Nord|NW|Essen|retail
aldi-sued|Aldi Süd|Aldi_Süd|NW|Mülheim an der Ruhr|retail
rossmann|Rossmann|Rossmann_(Handelskette)|NI|Burgwedel|retail
otto-group|Otto Group|Otto_Group|HH|Hamburg|retail
dm|dm-drogerie markt|dm-drogerie_markt|BW|Karlsruhe|retail
metro|Metro|Metro_AG|NW|Düsseldorf|wholesale
ceconomy|Ceconomy (MediaMarktSaturn)|Ceconomy|NW|Düsseldorf|retail
suedzucker|Südzucker|Südzucker|BW|Mannheim|food
united-internet|United Internet|United_Internet|RP|Montabaur|telecoms
possehl|Possehl|Possehl|SH|Lübeck|holding
delivery-hero|Delivery Hero|Delivery_Hero|BE|Berlin|platforms
vonovia|Vonovia|Vonovia|NW|Bochum|real-estate
bosch-rexroth|Bosch Rexroth|Bosch_Rexroth|BY|Lohr am Main|machinery
bsh|BSH Hausgeräte|BSH_Hausgeräte|BY|München|household-appliances
rethmann|Rethmann|-|NW|Selm|services
remondis|Remondis|Remondis|NW|Lünen|services
rhenus|Rhenus|Rhenus|NW|Holzwickede|logistics
dachser|Dachser|-|BY|Kempten (Allgäu)|logistics
heraeus|Heraeus|-|HE|Hanau|metals
freudenberg|Freudenberg|-|BW|Weinheim|holding
dr-august-oetker|Dr. August Oetker KG|-|NW|Bielefeld|holding
'''
# owner id | type | name | note
O='''
porsche-piech|owner_family|Porsche and Piëch families|
niedersachsen|owner_state|State of Lower Saxony|
qatar|owner_state|State of Qatar (Qatar Holding, QIA)|
quandt|owner_family|Quandt family (larger stake)|
klatten|owner_family|Quandt family (second stake)|
baic|owner_state|BAIC Group (Beijing, state-owned)|region:china
li-shufu|owner_family|Founder of Geely|region:china
kuwait|owner_fund|Kuwait Investment Authority|region:kuwait
bosch-stiftung|owner_foundation|Robert Bosch Stiftung|charitable
bosch-industrietreuhand|owner_foundation|Robert Bosch Industrietreuhand KG|trustees
bosch-family|owner_family|Bosch family (ERBO II)|
schaeffler-family|owner_family|Schaeffler family (IHO)|
zeppelin-stiftung|owner_foundation|Zeppelin Foundation (City of Friedrichshafen)|
ulderup-stiftung|owner_foundation|Dr. Jürgen and Irmgard Ulderup Foundation|
mahle-stiftung|owner_foundation|Mahle Foundation|charitable
mabeg|owner_foundation|MABEG association|holds the votes
forvia|owner_fund|Forvia|region:france; industrial parent
stellantis|owner_fund|Stellantis|region:netherlands; industrial parent
ford|owner_fund|Ford Motor Company|region:usa; industrial parent
siemens-family|owner_family|Siemens family|
plattner|owner_family|SAP founder and foundation|
hopp|owner_foundation|Dietmar Hopp Foundation|
merck-family|owner_family|Merck family (E. Merck KG)|
henkel-family|owner_family|Henkel family (share-pooling agreement)|
herz|owner_family|Herz family|
max-herz-stiftung|owner_foundation|Max and Ingeburg Herz Foundation|
rag-stiftung|owner_foundation|RAG-Stiftung|
adnoc|owner_state|ADNOC / XRG (Abu Dhabi)|region:uae
wacker|owner_family|Wacker family|
merckle|owner_family|Merckle family|
kuehne|owner_foundation|Kühne Holding (Kühne Foundation since 2026)|region:switzerland
acs|owner_fund|ACS|region:spain; industrial parent
krupp-stiftung|owner_foundation|Alfried Krupp von Bohlen und Halbach Foundation|
papenburg|owner_family|GP Günter Papenburg AG|
worthington|owner_fund|Worthington Steel|region:usa; industrial parent
bund|owner_state|Federal Republic of Germany|
laender|owner_state|The German federal states together|
hessen|owner_state|State of Hesse|
frankfurt|owner_state|City of Frankfurt (Stadtwerke)|
hamburg|owner_state|City of Hamburg (HGV)|
csav|owner_fund|CSAV (Chile)|region:chile
pif|owner_state|Public Investment Fund (Saudi Arabia)|region:saudi-arabia
dsv|owner_fund|DSV|region:denmark; industrial parent
baden-wuerttemberg|owner_state|State of Baden-Württemberg (Neckarpri)|
oew|owner_state|OEW (association of Upper Swabian districts)|
sweden|owner_state|Vattenfall AB (Swedish state)|region:sweden
elia|owner_fund|Elia Group|region:belgium
unicredit|owner_fund|UniCredit|region:italy
hdi|owner_fund|HDI V.a.G. (mutual insurer)|
artemis|owner_family|Groupe Artémis (Pinault family)|region:france
frasers|owner_fund|Frasers Group|region:uk
fielmann-family|owner_family|Fielmann family|
kroener-stiftung|owner_foundation|Else Kröner-Fresenius-Stiftung|charitable
asklepios-founder|owner_family|Founder of Asklepios|
braun-family|owner_family|Braun family|
draeger-family|owner_family|Dräger family|
naeder|owner_family|Näder Holding|
sartorius-heirs|owner_family|Heirs of Horst Sartorius (executor)|
bio-rad|owner_fund|Bio-Rad Laboratories|region:usa
struengmann|owner_family|Strüngmann family (AT Impf)|
medine|owner_family|Medine GmbH (attributed to the founders)|
boehringer-family|owner_family|Boehringer and von Baumbach families|
wirtz|owner_family|Wirtz family|
carl-zeiss-stiftung|owner_foundation|Carl Zeiss Foundation|charitable
leibinger|owner_family|Leibinger family|
leibinger-stiftung|owner_foundation|Berthold Leibinger Stiftung|charitable
wuerth-family|owner_family|Würth family (foundations)|
koerber-stiftung|owner_foundation|Körber Foundation|charitable
stoll|owner_family|Stoll family|
claas-family|owner_family|Claas family|
blickle|owner_family|Blickle family and foundations|
harting-family|owner_family|Harting family|
oplaender|owner_family|Opländer family|
liebherr-family|owner_family|Liebherr family|region:switzerland
midea|owner_fund|Midea Group|region:china; industrial parent
weichai|owner_state|Weichai Power (state-controlled)|region:china
leonardo|owner_fund|Leonardo|region:italy; industrial parent
chemchina|owner_state|ChemChina|region:china
sany|owner_fund|Sany|region:china; industrial parent
dmg-mori-jp|owner_fund|DMG Mori Company|region:japan; industrial parent
duerr-family|owner_family|Dürr family|
mann-family|owner_family|Families Mann and Hummel|
thiele|owner_foundation|Heinz Hermann Thiele Family Foundation|
sma-founders|owner_family|SMA founders, families and foundations|
danfoss|owner_fund|Danfoss|region:denmark
diehl-family|owner_family|Diehl family|
gd-family|owner_family|von Mitschke-Collande family|
miele-family|owner_family|Miele family|
zinkann|owner_family|Zinkann family|
lixil|owner_fund|Lixil|region:japan; industrial parent
ams|owner_fund|ams-Osram|region:austria; industrial parent
lenovo|owner_fund|Lenovo|region:china; industrial parent
bertelsmann-stiftung|owner_foundation|Bertelsmann Stiftung and other foundations|charitable
mohn|owner_family|Mohn family|
bvg|owner_foundation|Bertelsmann Verwaltungsgesellschaft (BVG)|bundles the votes
springer-doepfner|owner_family|Heir and chief executive of Axel Springer|
haniel-family|owner_family|Haniel family (more than 720 members)|
schwarz-stiftung|owner_foundation|Dieter Schwarz foundations|charitable
schwarz-treuhand|owner_foundation|Schwarz Unternehmenstreuhand KG|trustees
albrecht-nord|owner_foundation|Albrecht family foundations (Markus, Lukas, Jakobus)|
siepmann|owner_foundation|Siepmann-Stiftung (Albrecht/Heister)|
rossmann-family|owner_family|Roßmann family|
ck-hutchison|owner_fund|A.S. Watson (CK Hutchison)|region:hong-kong
otto-family|owner_family|Otto family (foundation)|
dm-owners|owner_family|Owners of dm (Werner foundation, second family)|
epgc|owner_fund|EP Global Commerce|region:czechia
metro-old|owner_family|Meridian Foundation and Beisheim Holding|
jd|owner_fund|JD.com|region:china
szvg|owner_fund|SZVG (cooperative of beet growers)|
dommermuth|owner_family|Founder of United Internet|
possehl-stiftung|owner_foundation|Possehl Foundation|charitable
uber|owner_fund|Uber|region:usa
blackrock|owner_fund|BlackRock|region:usa
rethmann-family|owner_family|Rethmann family|
dachser-family|owner_family|Families of the founder Thomas Dachser|
france|owner_state|French state|region:france
heraeus-family|owner_family|Heraeus family (about 200 members)|
freudenberg-family|owner_family|Freudenberg family (about 300 descendants)|
oetker-family|owner_family|Oetker family (heirs from two of Rudolf-August Oetker's marriages)|
eigentuemer-hh|owner_state|-|
'''.replace('eigentuemer-hh|owner_state|-|\n','')
# owner | company | % capital | % votes | year | src
E='''
porsche-piech|porsche-se|50|100|2025|bpse
porsche-se|volkswagen|31.9|53.3|2025|bpsegb
niedersachsen|volkswagen|11.8|20|2025|bvw
qatar|volkswagen|10.0|17|2025|bvw
volkswagen|porsche-ag|75.4|75|2025|bpsegb
porsche-se|porsche-ag|12.5|25|2025|bpsegb
quandt|bmw|25.2|27.7|2025|bbmw
klatten|bmw|20.5|22.5|2025|bbmw
baic|mercedes-benz-group|9.98||2026|bmb
li-shufu|mercedes-benz-group|9.69||2026|bmb
kuwait|mercedes-benz-group|5.33||2026|bmb
mercedes-benz-group|daimler-truck|30.01||2025|w
kuwait|daimler-truck|4.98||2025|w
bosch-stiftung|robert-bosch|94|0|2026|bbosch
bosch-family|robert-bosch|5|7|2026|bbosch
bosch-industrietreuhand|robert-bosch|0.01|93|2026|bbosch
schaeffler-family|continental|46||2025|bconti
schaeffler-family|schaeffler|79.2||2025|bshaar
kfw|dhl|17.73||2026|bdhlq
heraeus-family|heraeus|100||2011|bwheraeus
freudenberg-family|freudenberg|100||2026|bwfreudenberg
oetker-family|dr-august-oetker|100||2021|bwoetker
schaeffler-family|aumovio|46||2025|w
zeppelin-stiftung|zf-friedrichshafen|93.8||2026|bzf
ulderup-stiftung|zf-friedrichshafen|6.2||2026|bzf
zeppelin-stiftung|zeppelin|100||2026|w
mahle-stiftung|mahle|99.9|0|2026|w
mabeg|mahle|0.1|100|2026|w
forvia|hella|81.6||2024|w
stellantis|opel|100||2026|w
ford|ford-werke|100||2026|w
siemens-family|siemens|6||2026|bsiemens
siemens|siemens-energy||4.98|2026|bsenergy
siemens|siemens-healthineers|67||2025|w
plattner|sap|6.6||2024|w
hopp|sap|5.09||2024|w
blackrock|infineon|7.5||2026|w
blackrock|munich-re|8.21||2025|w
blackrock|heidelberg-materials|5.09||2025|w
merck-family|merck-kgaa|70.3||2026|w
henkel-family|henkel||61.85|2026|bhenkel
maxingvest|beiersdorf|55.1||2026|bbdf
herz|maxingvest|80||2026|w
max-herz-stiftung|maxingvest|20||2026|w
maxingvest|tchibo|100||2026|w
rag-stiftung|evonik|43.8||2026|w
adnoc|covestro|91.3||2024|w
wacker|wacker-chemie|62.17||2025|w
merckle|heidelberg-materials|28.88||2025|w
kuehne|brenntag|20||2026|w
kuehne|lufthansa|20||2026|blhkn
kuehne|hapag-lloyd|30||2026|w
kuehne|ottobock|3.47||2025|w
csav|hapag-lloyd|30||2026|w
hamburg|hapag-lloyd|13.9||2026|w
qatar|hapag-lloyd|12.1||2026|w
pif|hapag-lloyd|10.2||2026|w
acs|hochtief|75.71||2024|w
krupp-stiftung|thyssenkrupp|21||2026|w
thyssenkrupp|tkms|51||2025|w
niedersachsen|salzgitter|26.5||2025|w
papenburg|salzgitter|16.02||2025|w
salzgitter|aurubis|25.5||2026|w
rossmann-family|aurubis|15.11||2026|w
papenburg|aurubis|5.01||2026|w
worthington|kloeckner-co|61.87||2026|w
blackrock|rheinmetall||7.33|2026|brhm
knds|renk|10.03||2026|w
bund|deutsche-telekom|14.22||2026|btel
kfw|deutsche-telekom|14.37||2026|btel
bund|kfw|80||2026|w
laender|kfw|20||2026|w
bund|deutsche-bahn|100||2022|bmk24
hessen|fraport|31.31||2025|w
frankfurt|fraport|20.92||2025|w
lufthansa|fraport|8.44||2025|w
dsv|schenker|100||2025|w
bund|uniper|99.12||2026|w
bund|sefe|100||2026|w
baden-wuerttemberg|enbw|47||2025|w
oew|enbw|47||2025|w
enbw|vng|84.4||2026|w
sweden|vattenfall-de|100||2026|w
elia|50hertz|80||2018|w
kfw|50hertz|20||2018|w
unicredit|commerzbank||46.69|2026|bcbk
qatar|deutsche-bank|7.59||2026|w
hdi|talanx|76.7||2023|w
talanx|hannover-re|50.2||2026|w
artemis|puma|29||2026|w
frasers|hugo-boss|47.89||2026|w
fielmann-family|fielmann|72.91||2026|w
kroener-stiftung|fresenius|27||2026|bfre
fresenius|fresenius-medical-care|27.8||2025|w
fresenius|helios|100||2026|w
fresenius|fresenius-kabi|100||2026|w
asklepios-founder|asklepios|100||2022|bmk24
braun-family|b-braun|100||2022|bmk24
draeger-family|draeger||71.62|2025|w
naeder|ottobock|80.88||2025|w
sartorius-heirs|sartorius||50.3|2024|w
bio-rad|sartorius||34.7|2024|w
struengmann|biontech|40.3||2025|w
medine|biontech|15.97||2025|w
boehringer-family|boehringer-ingelheim|100||2022|bmk24
wirtz|gruenenthal|100||2026|w
carl-zeiss-stiftung|carl-zeiss|100||2026|w
carl-zeiss-stiftung|schott|100||2026|w
carl-zeiss|carl-zeiss-meditec|59.1||2026|w
leibinger|trumpf|90||2026|w
leibinger-stiftung|trumpf|10||2026|w
wuerth-family|wuerth|100||2022|bmk24
koerber-stiftung|koerber|100||2026|w
stoll|festo|100||2026|w
claas-family|claas|100||2026|w
blickle|sew-eurodrive|100||2025|w
harting-family|harting|100||2026|w
oplaender|wilo|100||2026|w
liebherr-family|liebherr|100||2022|bmk24
midea|kuka|95||2021|w
weichai|kion|46.5||2025|bkion
kfw|hensoldt|25.1||2021|bhen
leonardo|hensoldt|22.8||2023|bhen
chemchina|kraussmaffei|60||2018|w
sany|putzmeister|100||2012|w
dmg-mori-jp|dmg-mori-ag|88||2026|w
duerr-family|duerr|29.7||2025|w
daimler-truck|deutz|3.8||2025|w
mann-family|mann-hummel|100||2026|w
thiele|knorr-bremse|58.99||2024|w
sma-founders|sma-solar|36.44||2025|w
danfoss|sma-solar|20||2025|w
diehl-family|diehl|100||2026|w
gd-family|giesecke-devrient|100||2026|w
miele-family|miele|51.1||2025|w
zinkann|miele|48.9||2025|w
lixil|grohe|100||2026|w
ams|osram|100||2026|w
lenovo|medion|100||2026|w
bertelsmann-stiftung|bertelsmann|80.9|0|2025|w
mohn|bertelsmann|19.1|0|2025|w
bvg|bertelsmann|0|100|2025|w
springer-doepfner|axel-springer|95||2025|w
haniel-family|haniel|100||2026|w
schwarz-stiftung|schwarz-gruppe|99.9|0|2026|SCHWARZ
schwarz-treuhand|schwarz-gruppe||100|2026|SCHWARZ
schwarz-gruppe|lidl|100||2026|w
schwarz-gruppe|kaufland|100||2026|w
albrecht-nord|aldi-nord|100||2026|w
siepmann|aldi-sued|75||2026|w
rossmann-family|rossmann|60||2022|bmk24
ck-hutchison|rossmann|40||2022|bmk24
otto-family|otto-group|100||2022|bmk24
dm-owners|dm|100||2022|bmk24
epgc|metro|68.17||2025|w
metro-old|metro|24.99||2025|w
jd|ceconomy|59.8||2026|w
szvg|suedzucker|64.94||2026|w
dommermuth|united-internet|48.94||2026|w
possehl-stiftung|possehl|100||2026|w
uber|delivery-hero|25||2026|w
volkswagen|audi|100||2026|w
volkswagen|traton|TR||2025|w
traton|man-truck-bus|100||2026|w
robert-bosch|bosch-rexroth|100||2026|w
robert-bosch|bsh|100||2026|w
rethmann-family|rethmann|100||2022|bmk24
rethmann|remondis|RE||2026|w
rethmann|rhenus|RE||2026|w
dachser-family|dachser|100||2022|bmk24
france|airbus|AF||2025|w
bund|airbus|AD||2025|w
'''
if __name__=='__main__':
    rows=lambda t:[l.split('|') for l in t.strip().split('\n')]
    info={}
    def num(v): 
        m=re.search(r'\d[\d.]*(?:,\d+)?',v); return float(m[0].replace('.','').replace(',','.')) if m else None
    nodes=[];refs={};cs={'heraeus':'bwheraeus','freudenberg':'bwfreudenberg','dr-august-oetker':'bwoetker'};rows_c=rows(C)
    for i,n,w,st,pl,se in rows_c:
        d=dict(founded='',emp='',rev='',yr='',q='')
        p=W+w+'.txt'
        if w!='-' and not os.path.exists(p): print('no wiki',i,w)
        if w!='-' and os.path.exists(p):
            h,x=open(p).read().split('\n',1);j=json.loads(h);d['q']=j['q'] or ''
            key='bw'+re.sub('[^a-z0-9]','',i)
            refs[key]=dict(title=j['title'],date=j['ts'][:10],url='https://de.wikipedia.org/wiki/'+urllib.parse.quote(j['title'].replace(' ','_')))
            cs[i]=key
            f=lambda k:(re.search(r'\|\s*'+k+r'\s*=\s*([^\n]*)',x) or [0,''])[1]
            y=re.search(r'\b(1[5-9]\d\d|20[0-2]\d)\b',f('Gründungsdatum'));d['founded']=y[0] if y else ''
            y=re.search(r'\b20[12]\d\b',f('Stand')) or re.search(r'\((20[12]\d)',f('Umsatz'));
            d['yr']=y[0][-4:].strip('(') if y else ''
            e=f('Mitarbeiterzahl');v=num(re.sub(r'\{\{0\}\}|&nbsp;|\[\[[^\]]*\|','',e)); 
            if v and v>100 : d['emp']=int(v)
            r=re.sub(r'&nbsp;|\[\[[^\]]*\|',' ',f('Umsatz'));v=num(r)
            if v and re.search('Mrd|Milliarde',r) and not re.search('USD|US-Dollar|CHF',r): d['rev']=round(v*1000)
            elif v and re.search('Mio|Million',r) and not re.search('USD|US-Dollar|CHF',r): d['rev']=round(v)
        if i in('aldi-nord','aldi-sued','lufthansa','vattenfall-de','enbw'):d.update(emp='',rev='',yr='') if i!='enbw' else None
        nodes.append(dict(id='org:'+i,type='group',name=n,parent='',state=st,place=pl,founded=d['founded'],employees=d['emp'],revenue_eur_m=d['rev'],year=d['yr'],sector='sector:'+se,wikidata=d['q'],note='' if st else 'seat abroad',src=cs.get(i,'bmk24')))
    for i,t,n,no in rows(O): nodes.append(dict(id='own:'+i,type=t,name=n,note=no,src=''))
    # coordinates of the seats
    cf=H+'/cache/b_dl/places.json';P=json.load(open(cf)) if os.path.exists(cf) else {}
    need=sorted({n['place'] for n in nodes if n.get('place')}-set(P))
    for k in range(0,len(need),40):
        r=json.load(urllib.request.urlopen(urllib.request.Request('https://de.wikipedia.org/w/api.php?'+urllib.parse.urlencode(dict(action='query',prop='coordinates',titles='|'.join(need[k:k+40]),colimit=500,redirects=1,format='json',formatversion=2)),headers={'User-Agent':'research-script/1.0'})))
        b={x['to']:x['from'] for x in r['query'].get('redirects',[])}
        for p in r['query']['pages']:
            if 'coordinates' in p: P[b.get(p['title'],p['title'])]=[p['coordinates'][0]['lat'],p['coordinates'][0]['lon']]
    json.dump(P,open(cf,'w'))
    for n in nodes:
        if n.get('place') in P: n['lat'],n['lon']=[round(v,3) for v in P[n['place']]]
        elif n.get('place'): print('no coords',n['place'])
    ids={n['id'] for n in nodes};co={r[0] for r in rows_c};ed=[];usedO={}
    X=json.load(open(H+'/20_values.json')) if os.path.exists(H+'/20_values.json') else {}
    for o,c,p,v,y,s in rows(E):
        a='org:'+o if o in co else 'own:'+o;b='org:'+c
        assert a in ids and b in ids,(o,c)
        if s=='w': s=cs[c]
        if s=='SCHWARZ': s='bschwarz'
        if p.isalpha():
            if p not in X: print('todo value',o,c,p);continue
            p=str(X[p])
        usedO.setdefault(a,s)
        if p: ed.append(dict(source=a,target=b,type='owns',value=p,unit='%',year=y,note='capital',src=s))
        if v: ed.append(dict(source=a,target=b,type='owns',value=v,unit='%',year=y,note='votes',src=s))
        if a.startswith('org:') and p and float(p)>50: ed.append(dict(source=b,target=a,type='subsidiary_of',value=p,unit='%',year=y,note='',src=s))
    for n in nodes:
        if n['id'].startswith('own:'):
            if n['id'] not in usedO: print('unused',n['id'])
            n['src']=usedO.get(n['id'],'')
    F='id,type,name,parent,state,place,lat,lon,founded,ended,employees,revenue_eur_m,year,sector,wikidata,lei,note,src'.split(',')
    G='source,target,type,value,unit,year,note,src'.split(',')
    os.makedirs(H+'/graph',exist_ok=True)
    par={e['source']:e['target'] for e in ed if e['type']=='subsidiary_of'}
    for n in nodes:
        if n['id'] in par: n['parent']=par[n['id']];n['type']='company'
    for fn,ff,rr in (('b_nodes',F,nodes),('b_edges',G,ed)):
        with open(f'{H}/graph/{fn}.csv','w',newline='') as fh:
            w=csv.DictWriter(fh,ff,restval='');w.writeheader();w.writerows(rr)
    json.dump(refs,open(H+'/cache/b_dl/wikirefs.json','w'),ensure_ascii=False,indent=0)
    orgs={e['target'] for e in ed if e['type']=='owns'}
    print(len(nodes),'nodes',len(ed),'edges',len(orgs),'groups with owners; without:',[n['id'] for n in nodes if n['id'].startswith('org:') and n['id'] not in orgs])
    print([ (n['id'][4:],n['employees'],n['revenue_eur_m'],n['year']) for n in nodes if n['id'].startswith('org:')])
    # data of the explorer
    N={n['id']:n for n in nodes};D={}
    kind=lambda i:'company' if i.startswith('org:') else N[i]['type'][6:]
    own={}
    for e in ed:
        if e['type']!='owns':continue
        r=own.setdefault((e['target'],e['source']),{'c':None,'v':None,'y':e['year'],'s':e['src']});r['c' if e['note']=='capital' else 'v']=float(e['value'])
    for i,n in N.items():
        if not i.startswith('org:'):continue
        o=[dict(id=a[4:] if a.startswith('org:') else None,n=N[a]['name'],t=kind(a),c=r['c'],v=r['v'],y=r['y']) for (b,a),r in own.items() if b==i]
        q=[dict(id=b[4:],n=N[b]['name'],c=r['c'],v=r['v'],y=r['y']) for (b,a),r in own.items() if a==i]
        if o or q: D[i[4:]]=dict(n=n['name'],p=n['place'],sec=n['sector'][7:],e=n['employees'],r=n['revenue_eur_m'],y=n['year'],o=sorted(o,key=lambda x:-(x['c'] or x['v'] or 0)),q=sorted(q,key=lambda x:-(x['c'] or x['v'] or 0)))
    A=H+'/../../assets/industry-article';os.makedirs(A,exist_ok=True)
    json.dump(D,open(A+'/owners.json','w'),ensure_ascii=False,separators=(',',':'));print(len(D),'in the explorer',os.path.getsize(A+'/owners.json'))
