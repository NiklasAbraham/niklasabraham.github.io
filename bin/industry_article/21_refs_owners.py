"""refs/20.yml: hand-kept sources + the cited encyclopedia articles (one per company in the graph)."""
import json,os
H=os.path.dirname(os.path.abspath(__file__))
R=[l.split('|') for l in '''
bmk26|Monopolkommission 2026|Monopolkommission, Bundestag paper 21/7150|XXVI. Hauptgutachten, Wettbewerb 2026, section 1.1.6|2026-07|https://dserver.bundestag.de/btd/21/071/2107150.pdf|primary
bmk24|Monopolkommission 2024|Monopolkommission, Bundestag paper 20/12265|XXV. Hauptgutachten, Wettbewerb 2024, section I.1.3 and table A.2|2024-07|https://dserver.bundestag.de/btd/20/122/2012265.pdf|primary
bey|EY 2025|EY|Wem gehört der DAX? DAX companies mostly in foreign hands|2025-08|https://www.ey.com/de_de/newsroom/2025/08/ey-wem-gehoert-der-dax-2025|opened
bbpb|bpb|Bundeszentrale für politische Bildung|Shareholder structure of DAX companies, 2001 to 2022 (after EY)|2024|https://www.bpb.de/kurz-knapp/zahlen-und-fakten/globalisierung/52596/aktionaersstruktur-der-dax-unternehmen/|opened
bbz|Börsen-Zeitung 2025|Börsen-Zeitung|Deutsche Investoren auf dem Dax-Rückzug|2025-08|https://www.boersen-zeitung.de/unternehmen-branchen/deutsche-investoren-auf-dem-dax-rueckzug|opened
bbzs|Börsen-Zeitung 2026|Börsen-Zeitung, special supplement on S&P data|Volatiles Börsenjahr: passive Investoren treiben Dax|2026|https://www.boersen-zeitung.de/sonderbeilagen/volatiles-boersenjahr-passive-investoren-treiben-dax|opened
bzew|ZEW 2025|ZEW for Stiftung Familienunternehmen|Die volkswirtschaftliche Bedeutung der Familienunternehmen, 7th edition (summary)|2025|https://ideas.repec.org/b/zbw/sfustu/336271.html|opened
bvw|Volkswagen|Volkswagen Group|Shareholder structure, 31 December 2025|2025-12|https://www.volkswagen-group.com/en/shareholder-structure-15951|primary
bpse|Porsche SE|Porsche Automobil Holding SE|Shareholder structure|2026|https://www.porsche-se.com/en/investor-relations/shareholder-structure|primary
bpsegb|Porsche SE 2025|Porsche Automobil Holding SE|Annual report 2025|2026-03|https://www.porsche-se.com/fileadmin/downloads/investorrelations/mandatorypublications/annualreport-25/PSE-GB_Englisch_2025_.pdf|primary
bvwg|VW Act|Federal Ministry of Justice|Gesetz über die Überführung der Anteilsrechte an der Volkswagenwerk GmbH in private Hand, section 4|2026|https://www.gesetze-im-internet.de/vwgmbh_g/BJNR005850960.html|primary
bbmw|BMW stakes 2025|uamr.de, quoting BMW|Quandt family (larger stake): holdings at 31 December 2025 and in July 2026|2026-12|https://www.uamr.de/stefan-quandt-vermoegen-und-biografie/|opened
bbmwp|BMW 2026|BMW Group|Umwandlung von Vorzugsaktien in Stammaktien|2026-05|https://newsroom.bmwgroup.com/global/de/umwandlung-von-vorzugsaktien-in-stammaktien-bmw-ag-vereinfacht-kapitalstruktur|primary
bbmwv|BMW votes 2026|BMW AG via Deutsche Börse|Publication of the total number of voting rights, 615,810,431|2026-07|https://live.deutsche-boerse.com/nachrichten/Bayerische-Motoren-Werke-Aktiengesellschaft-Veroeffentlichung-der-Gesamtzahl-der-Stimmrechte-nach--41-WpHG-a6aa949a-0055-4ea7-9626-d08c5df8abf9|snippet
bbmwz|Börsen-Zeitung on BMW|Börsen-Zeitung|BMW will Vorzugsaktien abschaffen|2025-12|https://www.boersen-zeitung.de/unternehmen-branchen/bmw-will-vorzugsaktien-abschaffen|opened
bmb|Mercedes-Benz 2026|Mercedes-Benz Group|Shareholder structure, 30 June 2026|2026-06|https://group.mercedes-benz.com/investors/share/shareholder-structure/|primary
bbosch|Bosch 2026|Bosch Group|Corporate profile 2026|2026|https://www.bosch.co.jp/publications/bosch-group-corporate-profile/2026-bosch-group-corporate-profile-en-01.pdf|primary
bbfam|Bosch Stiftung|Robert Bosch Stiftung|The Bosch Constitution|2026|https://bosch-stiftung.de/en/node/16509|snippet
bzf|ZF|ZF Friedrichshafen|Company: shareholders|2026|https://www.zf.com/mobile/en/company/company.html|primary
bconti|Continental 2025|Continental|Shareholder structure, end of 2025|2026|https://www.continental.com/en/investors/shares/shareholder-structure/|primary
btel|Telekom 2026|Deutsche Telekom|Shareholder structure, 30 September 2026|2026-09|https://www.telekom.com/en/investor-relations/share/shareholder-structure|primary
bfre|Fresenius 2026|Fresenius|Shareholder structure, 30 June 2026|2026-06|https://www.fresenius.com/shareholder-structure|primary
blhkn|ch-aviation 2026|ch-aviation|Lufthansa updates filing on Kühne's 20% shareholding|2026-09|https://www.ch-aviation.com/news/171671-lufthansa-updates-filing-on-kuhnes-20-shareholding|opened
buc|Il Sole 24 Ore 2026|Il Sole 24 Ore|UniCredit at 47.59 per cent of Commerzbank, offer closed|2026-07|https://en.ilsole24ore.com/art/unicredit-4759-per-cent-commercial-operations-closed-subscriptions-1760-per-cent-AJvaFVC|snippet
bzaw|Zawya 2026|Reuters via Zawya|UniCredit secures 47.6% of Commerzbank after buyout offer extension|2026-07|https://www.zawya.com/en/business/unicredit-secures-47.6-of-commerzbank-after-buyout-offer-extension-400150|opened
bsiemens|Siemens 2026|Siemens|Siemens AG shareholder structure as of August 2026|2026-08|https://assets.new.siemens.com/siemens/assets/api/uuid:20a19116-4bc9-4f37-93d4-47530969aa3e/Siemens-shareholder-structure-EN.pdf|primary
bsenergy|Voting rights notice 2026|Siemens Energy via pressetext|Release according to Article 40 WpHG: Siemens AG at 4.98 per cent (8 September 2026)|2026-09|https://www.pressetext.com/news/20260909011|opened
bhenkel|Henkel 2026|Henkel|Shares: shareholder structure (19 March 2026)|2026-03|https://www.henkel.com/investors-and-analysts/shares|primary
bbdf|Beiersdorf 2026|Beiersdorf|Shareholder structure|2026|https://www.beiersdorf.com/investor-relations/shares/shareholder-structure|primary
brhm|Rheinmetall 2026|Rheinmetall|Voting rights announcements (BlackRock, 4 March 2026)|2026-03|https://www.rheinmetall.com/en/investor-relations/publications/voting-rights-announcements|primary
bcbk|Euronext/Reuters 2026|Reuters via Euronext|UniCredit's voting rights in Commerzbank exceed 50 per cent, filing shows|2026-12|https://live.euronext.com/en/financial-news/unicredits-voting-rights-commerzbank-exceed-50-filing-shows|opened
bshaar|Schaeffler 2025|Schaeffler|Annual financial statements of Schaeffler AG 2025 (IHO 79.2 per cent)|2026|https://ir-api.eqs.com//media/document/ffb1f355-2076-477c-990b-fe9c16d746b6/assets/DE000SHA0100-JA-2025-EQ-D-00.pdf|primary
bdhlq|DHL 2026|DHL Group|Half-year report 2026: issued capital (KfW 17.73 per cent, 30 June 2026)|2026-06|https://reporting-hub.group.dhl.com/2026-q2/en/interim-financial-statements/selected-explanatory-notes/balance-sheet-disclosures/|primary
bwheraeus|Wikipedia: Heraeus|Wikipedia (German)|Heraeus (Unternehmen), citing Süddeutsche Zeitung 2011|2026-12|https://de.wikipedia.org/wiki/Heraeus_(Unternehmen)|opened
bwfreudenberg|Wikipedia: Freudenberg|Wikipedia (German)|Freudenberg (Unternehmen)|2026-12|https://de.wikipedia.org/wiki/Freudenberg_(Unternehmen)|opened
bwoetker|Wikipedia: Oetker|Wikipedia (German)|Dr. August Oetker KG|2026-12|https://de.wikipedia.org/wiki/Dr._August_Oetker_KG|opened
bkion|KION 2025|KION Group|Annual report 2025, disclosures relevant to acquisitions|2026|https://reports.kiongroup.com/2025/ar/management-report/disclosures-relevant-to-acquisitions.html|primary
bhen|Hensoldt|Hensoldt investor relations|Share information (KfW 25.1 %, Leonardo 22.8 %)|2023-12|https://investors.hensoldt.net/share|snippet
bschwarz|Schwarz profile|aktiencheck.de|Dieter Schwarz: foundation about 99.9 % of capital, votes with the Unternehmenstreuhand|2026|https://aktiencheck.de/artikel/dieter-schwarz|snippet
bwd|Bundestag research 2024|Wissenschaftliche Dienste des Bundestages|WD 4 - 3000 - 085/24: tax exemption of gains on shareholdings and the Deutschland AG|2024|https://www.bundestag.de/resource/blob/1038786/7028aaf9b974b2904f52d4de729c04d0/WD-4-085-24-pdf.pdf|primary
bmpi|Max Planck 2006|Max Planck Society|Deutschland AG weiter in Auflösung|2006-07|https://www.mpg.de/517358/pressemitteilung20060705|opened
berb1|Inheritance Tax Act § 1|Federal Ministry of Justice|Erbschaftsteuergesetz, section 1|2026|https://www.gesetze-im-internet.de/erbstg_1974/__1.html|primary
berb13|Inheritance Tax Act § 13|Federal Ministry of Justice|Erbschaftsteuergesetz, section 13|2026|https://www.gesetze-im-internet.de/erbstg_1974/__13.html|primary
berb19|Inheritance Tax Act § 19|Federal Ministry of Justice|Erbschaftsteuergesetz, section 19|2026|https://www.gesetze-im-internet.de/erbstg_1974/__19.html|primary
bwphg|Securities Trading Act|Federal Ministry of Justice|Wertpapierhandelsgesetz, section 33|2026|https://www.gesetze-im-internet.de/wphg/__33.html|primary
bwpueg|Takeover Act|Federal Ministry of Justice|Wertpapiererwerbs- und Übernahmegesetz, section 29 (with section 35)|2026|https://www.gesetze-im-internet.de/wp_g/__29.html|primary
baktg|Stock Corporation Act|Federal Ministry of Justice|Aktiengesetz, section 179|2026|https://www.gesetze-im-internet.de/aktg/__179.html|primary
bgtai|GTAI 2026|Germany Trade and Invest|China: Auslandsinvestitionen|2026-02|https://www.gtai.de/de/trade/china/wirtschaftsumfeld/auslandsinvestitionen-1976390|opened
bkpmg|KPMG 2026|web.de/dpa on KPMG|Deutsche Unternehmen in Hand ausländischer Käufer|2026|https://web.de/magazine/wirtschaft/deutsche-unternehmen-hand-auslaendischer-kaeufer-42913482|opened
bsieh|Börsen-Zeitung on Siemens|Börsen-Zeitung|Siemens und Healthineers schließen Spaltungsvertrag ab|2026-12|https://www.boersen-zeitung.de/unternehmen-branchen/siemens-und-healthineers-schliessen-spaltungsvertrag-ab-4|opened
bunip|Uniper sale|ZDFheute|Uniper: Bund startet Verkauf seiner Anteile|2026-05|https://www.zdfheute.de/wirtschaft/unternehmen/uniper-energiekonzern-anteile-bund-verkauf-100.html|opened
bvwlaw|VW Act, background|Wikipedia (German)|VW-Gesetz|2026-12|https://de.wikipedia.org/wiki/VW-Gesetz|opened
bcalc|Own calculation|This article|Stakes multiplied along the chain; share counts from the companies|2026-12|https://niklas-abraham.de/|own
'''.strip().split('\n')]
q=lambda x:json.dumps(x,ensure_ascii=False)
EXTRA=['Kühne_Holding','Covestro','Kuka_AG','Schenker_AG','KNDS','Tennet_TSO','Siltronic','Viessmann','Delivery_Hero']
out=['- {key: %s, short: %s, pub: %s, title: %s, date: %s, url: %s, status: %s}'%(r[0],*[q(v) for v in r[1:6]],r[6]) for r in R]
for k,v in sorted(json.load(open(H+'/cache/b_dl/wikirefs.json')).items()):
    out.append('- {key: %s, short: %s, pub: "Wikipedia (German)", title: %s, date: %s, url: %s, status: opened}'%(k,q('Wikipedia: '+v['title']),q(v['title']),q(v['date']),q(v['url'])))
import urllib.parse
have=open(H+'/cache/b_dl/wikirefs.json').read()
for f in EXTRA:
    k='bw'+f.lower().replace('_ag','').replace('_tso','').replace('_','').replace('ü','ue');j=json.loads(open(H+'/cache/b_dl/wiki/'+f+'.txt').readline())
    if '"%s"'%k not in have: out.append('- {key: %s, short: %s, pub: "Wikipedia (German)", title: %s, date: %s, url: %s, status: opened}'%(k,q('Wikipedia: '+j['title']),q(j['title']),q(j['ts'][:10]),q('https://de.wikipedia.org/wiki/'+urllib.parse.quote(j['title'].replace(' ','_')))))
open(H+'/refs/20.yml','w').write('\n'.join(out)+'\n')
import csv
keys={r[0] for r in R}|set(json.load(open(H+'/cache/b_dl/wikirefs.json')))
for f in('b_nodes','b_edges'):
    m={r['src'] for r in csv.DictReader(open(H+f'/graph/{f}.csv'))}-keys
    print(f,'missing keys:',m)
