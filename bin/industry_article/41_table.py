# Start-up table from open sources: Wikidata (CC0), the Crunchbase 2015 open export, High-Tech Gruenderfonds portfolio, Y Combinator directory.
# No person names are read into the table. Output: cache/d/table.json
import json,csv,re,collections,unicodedata,math,sys
H='/home/niklas/code/niklasabraham.github.io/'; D=H+'bin/industry_article/cache/d/'
THEMES=[ # first match wins; the order goes from the special to the general
('defence','defence',r'defen[cs]e|military|rüstung|verteidigung|militär|combat drone|kampfdrohn|weapons|waffen'),
('space','space',r'space ?(tech|flight|craft|industry)|aerospace|raumfahrt|satellit|rocket|launch vehicle|trägerrakete|orbital|weltraum'),
('ai','AI',r'\bai\b|\bki\b|artificial intelligence|künstliche.? intelligenz|machine learning|deep learning|maschinelles lernen|large language|computer vision|machine translation|chatbot|neural|generative'),
('robotics','robots and industry',r'robot|drohne|\bdrone|\buavs?\b|industrial tech|industrial software|industrial automation|automation|3d[- ]print|3d-druck|additive manufactur|semiconductor|halbleiter|photonic|laser|optic|optik|sensor|quantum|quanten|nanotech|advanced materials|new materials|performance materials|hardware|internet of things|\biot\b|industrie ?4|deep tech|electronics|maschinenbau|mechanical engineering|manufactur'),
('climate','climate and energy',r'climate|klima|solar|photovoltai|wind (power|energy)|windkraft|windenergie|batter|akku|energy|energie|strom(anbieter|versorg)|clean ?tech|green ?tech|hydrogen|wasserstoff|circular economy|recycl|carbon|\bco2|heat pump|wärmepumpe|sustainab|nachhaltig|nuclear fusion|electricity'),
('health','health and biotech',r'bio-?tech|biopharm|pharma|medtech|medi[zc]in|medical|health|gesundheit|therap|diagnos|oncolog|immun|vaccin|impfstoff|drug|patient|hospital|genom|life science|clinic'),
('fintech','money and insurance',r'fintech|insur|versicher|direct bank|neobank|online.?(bank|broker)|payment|bezahl|zahlungs|crowdfund|crowdinvest|financ|finanz|bank\b|broker|crypto|krypto|blockchain|bitcoin|kredit|credit|lending|trading platform|invest'),
('mobility','mobility and logistics',r'mobility|mobilität|car.?shar|e-?scooter|scooter|bus (operator|service|company)|fernbus|ride|taxi|electric (vehicle|car|aircraft|bus|truck)|elektroauto|elektrofahr|e-?bike|bicycle|fahrrad|logisti|transport|delivery|lieferdienst|parking|automotive|autonomous driving|vtol|automobil|travel|reise|tourism|hotel'),
('commerce','online shops and food',r'e-?commerce|online.?(shop|retail|store|marketplace|marktplatz|händler|handel)|mail.?order|versandh|marketplace|marktplatz|fashion|mode\b|shopping|food|lebensmittel|meal|kochbox|quick.?commerce|agri|vegan|coupon|gutschein|consumer|retail|furniture|möbel'),
('media','games, media and learning',r'game|spiele|gaming|video|music|musik|stream|social (network|media)|soziales netz|podcast|edtech|education|e-?learning|lern|language learn|dating|advertis|werbe|marketing|media|sport|photo|news|blog|content|community|event'),
('software','software and data',r'software|saas|cloud|\bapp\b|\bapps\b|platform|plattform|web|internet|online|data|daten|security|sicherheit|search engine|suchmaschine|\bit\b|information technology|messenger|digital|mobile|hr tech|legaltech|regtech|proptech|real estate|recruit|crm|enterprise|analytics|messaging|telecom|start-?up|curated')]
T=[(k,re.compile(r,re.I)) for k,_,r in THEMES]
def theme(t):
    for k,r in T:
        if r.search(t): return k
OUT=re.compile(r'record label|musiklabel|plattenlabel|label\b|publish|verlag|hospital|krankenhaus|\bclinic\b|klinik|railway|eisenbahn|verkehrsverbund|public transport|nahverkehr|museum|gallery|galerie|library|bibliothek|\bschool|schule|akademie|academy|university|universität|college|theat|cinema|kino|film (production|produ)|filmprodu|production company|produktionsgesellschaft|television|fernseh|radio|hotel in|hostel|restaurant|brewery|brauerei|winery|weingut|law firm|kanzlei|rechtsanw|consultancy|consulting|unternehmensberat|steuerberat|wirtschaftsprüf|architect|architekt|shopping (centre|center|mall)|einkaufszentrum|kaufhaus|foundation|stiftung|association|verein\b|verband|airline|fluggesellschaft|power (station|plant)|kraftwerk|wind farm|windpark|solar park|solarpark|wasserwerk|stadtwerke|municipal|kommunal|state-owned|landeseigen|bundeseigen|holding|subsidiary|tochter|football|fußball|venue|arena\b|dealer|händler für|autohaus|apotheke|pharmacy|sparkasse|savings bank|volksbank|raiffeisen|stadtwerk|verkehrsgesellschaft|verkehrsbetrieb|(public )?transport company|omnibus|mercedes|land rover|glinicke|volkswagen|siemens|bosch|telekom|car manufacturer|automobile manufacturer|commercial vehicle manufacturer|bildungshaus|educational institution|vermögensverwaltung|lebensversicherung|rechtsschutz|geotechnical|digital archive|network operator|netzbetreiber|netzgesellschaft|multi-level|handwerk|bakery|bäckerei|agentur|agency|research institute|forschungsinstitut|max planck|fraunhofer|think tank|festival|newspaper|zeitung|magazine|zeitschrift|real estate (company|develop)|immobilienunternehmen|nursing|pflege(heim|dienst)|versicherungsmakler|insurance broker|orchestra|choir|shipyard|werft|mining|bergbau|cooperative|genossenschaft|party\b|band\b|cemetery|friedhof|zoo\b|private equity|hedge fund|beteiligungsgesell|investment (company|firm)|venture capital|translation (service|agency)|store in|shop in|geschäft in|laden in|bar in|club in|event location|coworking|chamber|gericht|authority|behörde|laboratory|gym |fitnessstudio|car rental|sanitär|zahnarzt|arztpraxis|dental practice|driving school|tax advis|photograph(er|y studio)|reseller|trading company|handelsunternehmen',re.I)
norm=lambda s:re.sub(r'[^a-z0-9]','',unicodedata.normalize('NFKD',re.sub(r'(?i)\b(gmbh|ag|se|ug|inc|ltd|kg|co|ohg|holding|\(germany\)|haftungsbeschränkt|group|technologies)\b|\(.*?\)|\.(com|de|io|ai)$','',s)).encode('ascii','ignore').decode().lower())
slug=lambda s:re.sub(r'-+','-',re.sub(r'[^a-z0-9]+','-',unicodedata.normalize('NFKD',s.replace('ß','ss').replace('ä','ae').replace('ö','oe').replace('ü','ue')).encode('ascii','ignore').decode().lower())).strip('-')
geo=json.load(open(H+'assets/js/lr/geo/de.json'))
def state(lo,la):
    best=None
    for f in sorted(geo,key=lambda f:f['id'] not in('BE','HB','HH','DE-BE','DE-HB','DE-HH')):
        ins=False
        for r in f['r']:
            p=[(r[i],r[i+1]) for i in range(0,len(r),2)]
            for i in range(len(p)):
                (x1,y1),(x2,y2)=p[i-1],p[i]
                if (y1>la)!=(y2>la) and lo<(x2-x1)*(la-y1)/(y2-y1)+x1: ins=not ins
        if ins: return f['id'][-2:]
    return ''
w=json.load(open(D+'wdd.json')); gaz={}
xy=lambda r:[float(v) for v in re.findall(r'-?[\d.]+',r['xy'][0])] if r.get('xy') else None
votes=collections.defaultdict(collections.Counter)
for r in w:
    p=xy(r)
    if p and r.get('hq'): votes[r['hq'][0]][tuple(p)]+=1
for k,v in votes.items(): gaz[k]=v.most_common(1)[0][0]
for r in csv.DictReader(open(D+'dw/9ZJkX.csv')):   # used only as a list of places with coordinates
    c=r['City'].strip()
    if c and c not in gaz and r['LAT']:
        try: gaz[c]=(float(r['LON']),float(r['LAT']))
        except ValueError: pass
EN={'Munich':'München','Cologne':'Köln','Frankfurt':'Frankfurt am Main','Nuremberg':'Nürnberg','Nurnberg':'Nürnberg','Hanover':'Hannover','Dusseldorf':'Düsseldorf','Muenchen':'München','Köln':'Köln','Koeln':'Köln','Brunswick':'Braunschweig','Martinsried':'Planegg','Garching':'Garching bei München','Freiburg':'Freiburg im Breisgau','Halle':'Halle (Saale)','Heidelberg':'Heidelberg','Mainz':'Mainz','Jena':'Jena','Saarbrucken':'Saarbrücken','Tubingen':'Tübingen','Wurzburg':'Würzburg','Goettingen':'Göttingen','Gottingen':'Göttingen','Munster':'Münster','Luneburg':'Lüneburg','Lubeck':'Lübeck'}
BZ={'Lichtenberg','Marzahn-Hellersdorf','Nollendorfstraße','Schöneberg','Berlin-Mitte','Mitte','Charlottenburg','Berlin-Kreuzberg','Friedrichshain','Kreuzberg','Prenzlauer Berg','Friedrichshain-Kreuzberg','Berlin-Charlottenburg','Neukölln','Tempelhof-Schöneberg','Adlershof','Berlin-Adlershof'}
def city(c):
    c=(c or '').split(',')[0].strip(); c=EN.get(c,c); c='Berlin' if c in BZ or c.startswith('Berlin') else c
    c='' if c in('Deutschland','Deutsch','BY','England') else c
    c='Hamburg' if c.startswith('Hamburg') else c
    return c
# parts and successors of old groups, health funds, public bodies, foreign brands: read and struck out by hand
DROP=set('''MAN Truck & Bus|Kalex Engineering|Wiesmann|Wiesmann Automotive|League of Legends European Championship|Diehl Defence|Unicredit Bank|Q Cells|Uniper|Omterra|Factor 5|DPDgroup|Everllence|ArianeGroup|Hensoldt|Ionity|Artega|Rolls-Royce Power Systems|DriveNow|Borgward Group AG|Innogy|Automobili Pininfarina|Iglo|Merck Serono|ProCredit Bank|Landesbank Berlin|Fujitsu Technology Solutions|Rheinmetall MAN Military Vehicles|Amazon Locker|Münnich Motorsport|Fischer Racing|The Charles Hotel|Unify|Spacehey|KfW IPEX-Bank|A-ROSA Flussschiff|Premium Aerotec|ShopBack|Galeria|Share Now|Vantage Towers|BWI GmbH|Dorint|Terex Material Handling & Port Solutions|Leonardo Hotels|Wirtschafts- und Infrastrukturbank Hessen|Rover.com|Triumph-Adler|Cheplapharm Arzneimittel|LEAG|Linde Material Handling|Ausbildungsbereich Panzertruppen|Verti Versicherung|German Property Group|Landgestüt Zweibrücken|Deutsche Pfandbriefbank|IC Bus|Lantiq|Atlas GmbH|Trevira|City2City|Deutsche Post Mobility|Linde Hydraulics|CropEnergies|DB Sicherheit|DeutschlandCard|Enervie|Ixetic|SSP Deutschland|DFV Deutsche Familienversicherung|Markthallen München|Primondo|Rema Tip Top|Alte Leipziger – Hallesche|Alexianer GmbH|FRIWO AG|Kessel (Unternehmen)|Mediengruppe Oberfranken|Zentrum für angewandte Luftfahrtforschung|Bank11|BMW Peugeot Citroën Electrification|Bremer Landesbank|Carl Zeiss Microscopy|Primagas|Ace & Tate|Credit Life|Deutsche Börse Cloud Exchange|Hamburgische Investitions- und Förderbank|KoRo Handels GmbH|Gesundheitszentrum am UKB|Hansewerk|Paydirekt|Lufthansa Industry Solutions|DAK-Gesundheit|PreussenElektra|mobus Märkisch-Oderland Bus|Clarios Varta Hannover GmbH|Automotive Cells Company|Deutsch-Französischer Bürgerfonds|Westenergie|Aumovio SE|Akbank AG|gkv informatik|Justiz-Auktion|Stahl CraneSystems|Terex GmbH|Volleyball Bundesliga GmbH|Zentrum für Informationsverarbeitung und Informationstechnik|bayernets|Campus|Commerz Real|Ineos ABS|Initiative Musik|Julia Stoschek Collection|Prelios Deutschland|Veolia Umweltservice|Aenova Group|CAO Central Allocation Office|DHL Home Delivery|NetConnect Germany|Regionalwerk Bodensee|V-Bank|Allianz Global Investors Deutschland|BEW Berliner Energie und Wärme|Brandenburgischer IT-Dienstleister|Carl Zeiss Jena GmbH|Deutsche Handelsbank AG|Gasnetz Hamburg|Gaspool|Hamburg Energie|ProTect Versicherung|Comarch Software und Beratung AG|EM-motive|Gußwerke Leipzig/Saarbrücken|Hamburger Energiewerke|My Jewellery|S-Public Services|Bell Deutschland|Bondi Sands|Deutsche Accumotive|Portigon|Roever Broenner Susat|Vivonio|Alliance Healthcare Deutschland|Elisabeth Vinzenz Verbund|GovData|Prosperia C. Abt Racing|7TV Joint Venture|EIS Einlagensicherungsbank|KT Bank|Apleona|DAH Gruppe|Precision Surfacing Solutions GmbH & Co. KG|ProXES|Ströer Dialog Group|HHLA-Hyperloop|Marien Gesellschaft Siegen|Sonae Arauco Deutschland|Electra|Otto Payments|Douglas Group|Skulpturenweg Walberla|Iqony|Rechtsinformationen des Bundes|Arsipa Gruppe|Dyn Sport|Belinea|C24 Bank'''.split('|'))|{'Q\xa0Cells'}
DROPRE=re.compile(r'^(AOK|BKK|IKK)\b|\bBKK\b|Krankenkasse|Landesbank|Förderbank')
rows={}
def add(name,y,c,th,status,end,src,wd='',txt='',emp=None,wiki=0,lei=''):
    c=city(c); k=norm(name)
    if src=='wikidata' and (name in DROP or DROPRE.search(name)): cnt['struck out']+=1; return
    if end and end<y: return
    if not k or len(k)<2 or not 2006<=y<=2026: return
    if k in rows:
        r=rows[k]
        if abs(r['y']-y)>4: return            # same name, another company
        r['src']=sorted(set(r['src'])|{src})
        if not r['c'] and c: r['c']=c
        if r['st']=='no end recorded' and status!='no end recorded': r['st'],r['end']=status,end
        return
    rows[k]=dict(n=name.strip(),y=y,c=c,t=th,st=status,end=end,src=[src],wd=wd,emp=emp,wiki=wiki,lei=lei)
cnt=collections.Counter()
acq=re.compile(r'acquired|übernommen',re.I)
for r in w:
    L=dict(r.get('_label',[])); De=dict(r.get('_desc',[])); n=L.get('de') or L.get('en')
    if not n: cnt['no name']+=1; continue
    t=' '.join(list(De.values())+r.get('_ind',[])+r.get('_typ',[])+r.get('_prod',[])+r.get('ind',[]))
    if OUT.search(t+' '+n): cnt['excluded type']+=1; continue
    if re.search(r'(?i)\b(verlag|stiftung|klinikum|stadtwerke|holding|beteiligung|immobilien|verwaltung)',n): cnt['excluded type']+=1; continue
    t2=re.sub(r'(?i)automobile manufacturer|business|enterprise\b|company in .*?, germany','',t)
    th=theme(t2)
    if not th: cnt['no theme']+=1; continue
    end=[int(e[:4]) for e in r.get('end',[])+r.get('_end',[]) if e[:4].isdigit()]
    add(re.sub(r' \(Germany\)$','',n),r['y'],(r.get('hq') or r.get('loc') or [''])[0],th,'ended' if end else 'no end recorded',min(end) if end else None,'wikidata',r['id'],emp=max([float(e) for e in r.get('_emp',[])] or [0]) or None,wiki=int(float((r.get('_wiki') or [0])[0])),lei=(r.get('_lei') or [''])[0]); cnt['wikidata in']+=1
for o in json.load(open(D+'names.json')):      # looked up by name, checked by hand
    if o['cc'] not in('Germany','') or (o['cc']=='' and o['id'] not in('Q23680004','Q28134387','Q27210918','Q60761284')) or o['id'] in('Q42717773',): continue
    h={'Q15712258':'München','Q54709337':'München','Q56787682':'Berlin','Q60761284':'Berlin','Q120967819':'Berlin','Q137795985':'Berlin','Q568769':'Berlin','Q121291156':'Planegg'}.get(o['id'],o['h'])
    if o['id']=='Q1881378': continue
    th={'Q56787682':'commerce','Q60761284':'mobility','Q23680004':'software','Q27210918':'climate','Q28134387':'commerce','Q120967819':'commerce'}.get(o['id']) or theme(o['d']+' '+' '.join(o['ind'])) or 'software'
    add(o['n'],o['y'],h,th,'ended' if o['end'] else 'no end recorded',int(o['end']) if o['end'] else None,'wikidata',o['id'],wiki=5); cnt['by name']+=1
for n,y,c,th in (('Celonis',2011,'München','software'),('Neura Robotics',2019,'Metzingen','robotics'),('Agile Robots',2018,'München','robotics'),('Focused Energy',2021,'Darmstadt','climate')):
    add(n,y,c,th,'no end recorded',None,'wikipedia'); cnt['wikipedia']+=1
for r in csv.DictReader(open(D+'cb15.csv')):
    if r['country_code']!='DEU' or not r['founded_at']>='2006': continue
    th=theme(r['category_list'].replace('|',' ; ')) or 'software'
    add(r['name'],int(r['founded_at'][:4]),r['city'],th,{'closed':'ended','acquired':'sold'}.get(r['status'],'no end recorded'),None,'crunchbase 2015'); cnt['cb']+=1
ST={'Bayern','Berlin','Nordrhein-Westfalen','Baden-Württemberg','Hamburg','Sachsen','Hessen','Bremen','Niedersachsen','Thüringen','Brandenburg','Saarland','Sachsen-Anhalt','Schleswig-Holstein','Rheinland-Pfalz','Mecklenburg-Vorpommern'}
for r in json.load(open(D+'htgf.json')):
    if 'err' in r or not set(r['tags'])&ST: continue
    m=re.search(r'(?:gegründet\D{0,40}|(?:seit|im jahr|founded in|founded)\s+)(20[0-2]\d)|(20[0-2]\d)\s*(?:von [^.]{0,80})?(?:gegründet|ausgegründet|founded)',r['desc'],re.I)
    y=int(m.group(1) or m.group(2)) if m else (int(r['since']) if r['since'].isdigit() else 0)
    th=theme(' ; '.join(x for x in r['tags'] if x not in ST and x!='Digital Tech')+' ; '+r['desc'][:160]) or 'software'
    add(r['name'],y,r['hq'],th,'no end recorded',None,'htgf'+('' if m else ' (year of first investment)')); cnt['htgf']+=1
for r in json.load(open(D+'yc.json')):
    if 'Germany' not in (r.get('all_locations') or ''): continue
    y=int(re.search(r'20\d\d',r['batch']).group()); loc=[x for x in r['all_locations'].split(';') if 'Germany' in x][0]
    add(r['name'],y,loc,theme(r['one_liner']+' ; '+' ; '.join(r['tags']+[r['industry']])) or 'software',{'Inactive':'ended','Acquired':'sold'}.get(r['status'],'no end recorded'),None,'y combinator (batch year)'); cnt['yc']+=1
# corrections made by hand after reading the well-known rows; what happened to them is sourced in the text
FIX=dict(lilium=dict(t='mobility',st='ended',end=2025),volocopter=dict(t='mobility',st='insolvent, sold',end=2025),gorillas=dict(t='commerce',st='sold, then closed',end=2024),hellofresh=dict(t='commerce'),deliveryhero=dict(t='commerce'),contentful=dict(t='software'),ecosia=dict(t='software'),finn=dict(t='mobility'),quantumsystems=dict(t='defence'),starkdefence=dict(t='defence'),flix=dict(t='mobility'),soundcloud=dict(t='media'),deepl=dict(t='ai'),blackforestlabs=dict(t='ai'),n8n=dict(t='ai'),helsing=dict(t='defence'))
for k,v in FIX.items():
    if k in rows: rows[k].update(v)
    else: print('FIX missing',k)
R=list(rows.values()); miss=collections.Counter(); st={}
for r in R:
    g=gaz.get(r['c'])
    if g and 5.5<g[0]<15.5 and 47<g[1]<55.3:
        if r['c'] not in st: st[r['c']]=state(*g)
        r['s']=st[r['c']]; r['x'],r['la']=round(g[0],3),round(g[1],3)
    else: r['s']=''; r['x']=r['la']=None; miss[r['c']]+=1
R.sort(key=lambda r:(r['y'],r['n'].lower()))
json.dump(R,open(D+'table.json','w'),ensure_ascii=False)
C=collections.Counter
print(len(R),dict(cnt)); print('year',sorted(C(r['y'] for r in R).items())); print('theme',C(r['t'] for r in R).most_common()); print('state',C(r['s'] for r in R).most_common()); print('city',C(r['c'] for r in R).most_common(14)); print('src',C(s for r in R for s in r['src'])); print('status',C(r['st'] for r in R)); print('unplaced',miss.most_common(12))
if len(sys.argv)>1:
    import random; random.seed(3)
    for r in random.sample([r for r in R if 'wikidata' in r['src']],60): print(r['y'],r['n'],'|',r['c'],'|',r['t'],'|',(dict([x for q in w if q['id']==r['wd'] for x in q.get('_desc',[])]).get('en') or '')[:70])
