#!/usr/bin/env python3
"""Part a: wide base of the graph from Wikidata (details of a_wd.py, a_wd2.py) and GLEIF (a_gleif.py) -> graph/a_nodes.csv, a_edges.csv"""
import csv,re,unicodedata,collections
from a_wd2 import latest,rd,q
T=lambda s:unicodedata.normalize('NFKD',s.lower().replace('ä','ae').replace('ö','oe').replace('ü','ue').replace('ß','ss').replace('&',' ')).encode('ascii','ignore').decode()
LEG=r'\b(ag|se|gmbh|kgaa|kg|ohg|e\.? ?v\.?|e\.? ?g\.?|co\.?|aktiengesellschaft|mbh|inc\.?|plc|ltd\.?|sa|s\.a\.|spa|nv|holding gmbh)(?=$|\s|\))'
def slug(n):
    s=T(n); s=re.sub(LEG,' ',s); return re.sub(r'[^a-z0-9]+','-',s).strip('-')
ALIAS={'Q157645':'dhl-group','Q9322':'deutsche-bahn','Q234021':'robert-bosch'}
DROP={'Q489815'}   # brand item beside the group itself
STALE={('Q1157624','Q27530')}
GONE={('org:covestro','org:bayer'),('org:uniper','org:e-on'),('org:h-c-starck','org:bayer'),('org:currenta','org:bayer'),('org:agfa','org:bayer'),('org:teag-thueringer-energie','org:e-on'),('org:innogy','org:rwe')}   # links Wikidata still carries although the shares were sold   # Daimler Truck left the Mercedes-Benz group in Dec 2021, now a minority holding
CITY={'Post Tower':'Bonn','Edeka-Gebäude':'Hamburg','Bahntower':'Berlin','Sky-Office':'Düsseldorf'}
SEC=[('steel-and-metals', 'iron|steel|metal|foundry|alumin'), ('automotive', 'automoti|vehicle constr|car manuf|motor vehicle|bicycle'), ('retail-and-wholesale', 'retail|wholesal|trade|commerce|mail order|drugstore|supermark|food retail'), ('electrical-and-electronics', 'electrical|electronic|semicond|power eng|optic'), ('machinery', 'machine|mechanical|plant constr|industrial manuf|precision'), ('rail-vehicles-ships-aircraft', 'shipbuild|aerospace|aircraft|space ind|rolling stock|arms ind'), ('chemicals', 'chemi|fertilis|plastic|rubber|paint|petrol'), ('pharma-and-medical', 'pharma|medical|biotech'), ('food-and-drink', 'food and|food ind|brew|beverage|dairy|meat|sugar'), ('building-materials-glass-paper', 'cement|glass|ceram|paper|wood|furnit|building mat|packag'), ('textiles-and-clothing', 'textil|cloth|shoe|fashion|sporting'), ('construction-and-property', 'constr|real estate|hous'), ('energy-and-water', 'energy|electric|water sup|gas|stadtwerk|public util|waste|coal|mining'), ('transport-and-logistics', 'transport|logist|rail|air|postal|shipping'), ('banking', 'bank|financ|credit|asset|invest'), ('insurance', 'insur'), ('software-and-telecoms', 'software|telecom|information tech|IT serv|cloud|internet|video game|mobile ph'), ('media', 'media|publish|film|music|broadcast'), ('health-and-care', 'health|hospital|care'), ('hospitality-and-services', 'hotel|hospital|cater|gastr|tour|service|consult|security')]
def sector(l):
    n=collections.Counter()   # the sector most of the item's industry labels point to; ties go to the order of SEC
    for x in l:
        for s,p in SEC:
            if re.search(p,x,re.I): n[s]+=1; break
    return max(n,key=lambda k:n[k]) if n else ''
D={}
for x in rd('detail'):
    i=q(x['i']); d=D.setdefault(i,x); d.setdefault('all_cls',set()).add(q(x['cls']))
    if not d['iso'] and x['iso']: d['iso']=x['iso']
E,R=latest('emp'),latest('rev'); ind=collections.defaultdict(list)
for x in rd('industry'): ind[q(x['i'])].append(x['xLabel'])
BIG_NONBIZ={'Q21980538','Q6017561','Q658255','Q334453','Q1774587','Q18388277'}   # hospital group, TÜV, energy supplier, aerospace maker, ...
ORG=lambda i:(D[i]['biz']=='true' or D[i]['all_cls']&BIG_NONBIZ)
FAM={'Q8436','Q13417114','Q101352'}; FND={'Q157031','Q76515363','Q327333x'}; STA={'Q1221156','Q3624078','Q6256','Q515','Q1549591','Q15734684','Q262166','Q106658','Q7275'}; HUM='Q5'
core={i for i,d in D.items() if d['country']=='DE' and ORG(i) and (E.get(i,(0,))[0]>=250 or R.get(i,(0,))[0]>=5e7)}
par=collections.defaultdict(set)     # child -> (parent, kind, share, end)
for x in rd('parent'): par[q(x['i'])].add((q(x['p']),'subsidiary_of','',''))
for x in rd('subs'): par[q(x['i'])].add((q(x['p']),'subsidiary_of','',''))
for x in rd('owned'): par[q(x['i'])].add((q(x['p']),'owns',x['q'],x['end'][:4]))
keep=set(core)
for i in list(core):
    for p,k,s,e in par[i]:
        if p in D and not e: keep.add(p)
for c,ps in par.items():
    if c in D and D[c]['country']=='DE' and ORG(c) and any(p in core and not e for p,k,s,e in ps): keep.add(c)
def typ(i):
    d=D[i];c=d['all_cls']
    if HUM in c: return None
    if c&FAM or 'Familie' in d['iLabel']: return 'owner_family'
    if 'stiftung' in d['iLabel'].lower() or c&FND: return 'owner_foundation' if not ORG(i) or i not in core else 'company'
    if c&STA or d['iLabel'] in('Deutschland','Freistaat Bayern'): return 'owner_state'
    if not ORG(i): return None
    return 'company'
# GLEIF: entities with a parent, counted below each top
G={r['lei']:r for r in csv.DictReader(open('cache/gleif_de.csv'))}
below=collections.Counter()
for r in csv.DictReader(open('cache/gleif_rel.csv')):
    if r['kind']=='ultimate' and G.get(r['child'],{}).get('country')=='DE' and G[r['child']]['status']=='ACTIVE': below[r['parent']]+=1
N={};ids={}
STN={'Q985':'BW','Q980':'BY','Q64':'BE','Q1208':'BB','Q24879':'HB','Q1055':'HH','Q1199':'HE','Q1196':'MV','Q1197':'NI','Q1198':'NW','Q1200':'RP','Q1201':'SL','Q1202':'SN','Q1206':'ST','Q1194':'SH','Q1205':'TH'}
for i in sorted(keep-DROP,key=lambda i:(-(E.get(i,(0,))[0]),int(i[1:]))):
    if i in STN: ids[i]='state:'+STN[i]; continue
    t=typ(i)
    if not t: continue
    d=D[i]; n=re.sub(r'\s+',' ',d['iLabel']); 
    if re.match(r'^Q\d+$',n): n=d['en']
    if not n: continue
    s=ALIAS.get(i) or slug(n); k=('own:' if t.startswith('owner') else 'org:')+s
    if not s: continue
    if k in N: k+='-'+(slug(d['hqLabel']) or i.lower())
    if k in N: k+='-'+i.lower()
    m=re.match(r'Point\(([-\d.]+) ([-\d.]+)\)',d['c'] or ''); de=d['country']=='DE'
    e=E.get(i); r=R.get(i); y=(e and e[1]) or (r and r[1]) or ''
    note=[]
    if d['country'] and not de: note.append('region:'+d['country'].lower())
    if e: note.append('employees '+(e[1] or 'undated'))
    if r: note.append('revenue '+(r[1] or 'undated'))
    if below[d['lei']]: note.append(f"{below[d['lei']]} German legal entities below it in GLEIF")
    if t=='company' and de and not d['end'] and i not in core: note.append('below the size threshold or size unknown')
    N[k]=dict(id=k,type=t,name=n,parent='',state=d['iso'][3:] if de else '',place='' if re.match(r'^Q\d+$',d['hqLabel']) else CITY.get(d['hqLabel'],d['hqLabel']),lat=m and round(float(m[2]),3) or '',lon=m and round(float(m[1]),3) or '',founded=d['inc'][:4] if d['inc'][:1]!='-' else '',ended=d['end'][:4],employees=int(e[0]) if e else '',revenue_eur_m=round(r[0]/1e6,1) if r else '',year=y,sector=sector(ind[i]),wikidata=i,lei=d['lei'],note='; '.join(note),src='awd'); ids[i]=k
# groups of the Monopolies Commission's top 100 that Wikidata's employee figures did not bring in (found by 12_top100.py): added from that list, employees = in Germany
import json,os
if os.path.exists('cache/top100.json'):
    ST={'roche-deutschland':'','ing-deutschland':'HE','amazon-deutschland':'BY','shell-deutschland':'HH','strabag-deutschland':'NW','tennet-tso':'BY','sana-kliniken':'BY','kpmg-deutschland':'BE','procter-gamble-deutschland':'HE','dekra':'BW','amprion':'NW','ey-deutschland':'BW','axa-deutschland':'NW','deloitte-deutschland':'BY','deutsche-flugsicherung':'HE','freudenberg':'BW','adecco-deutschland':'NW','kuehne-nagel-deutschland':'HB','microsoft-deutschland':'BY'}
    SX={'Kreditinstitut':'banking','Versicherung':'insurance','Handel':'retail-and-wholesale','Verkehr':'transport-and-logistics','Energie':'energy-and-water','IT/Medien':'software-and-telecoms'}
    NM={'tennet-tso':'TenneT TSO','sana-kliniken':'Sana Kliniken','dekra':'DEKRA','amprion':'Amprion','deutsche-flugsicherung':'DFS Deutsche Flugsicherung','freudenberg':'Freudenberg','ing-deutschland':'ING Deutschland','strabag-deutschland':'STRABAG (Germany)','vinci-deutschland':'VINCI (Germany)','kpmg-deutschland':'KPMG (Germany)','procter-gamble-deutschland':'Procter & Gamble (Germany)','ey-deutschland':'EY (Germany)','axa-deutschland':'AXA (Germany)','deloitte-deutschland':'Deloitte (Germany)','adecco-deutschland':'Adecco (Germany)','kuehne-nagel-deutschland':'Kühne+Nagel (Germany)','microsoft-deutschland':'Microsoft (Germany)','amazon-deutschland':'Amazon (Germany)','shell-deutschland':'Shell (Germany)','roche-deutschland':'Roche (Germany)'}
    T100={r[0]:r for r in json.load(open('cache/top100.json'))}
    for a,b in csv.reader(open('top100_hand.csv')):
        if b[4:] in NM and b not in N:
            r=T100[int(a)]; N[b]=dict(id=b,type='group',name=NM[b[4:]],parent='',state=ST.get(b[4:],''),place='',lat='',lon='',founded='',ended='',employees=r[3],revenue_eur_m='',year=2024,sector=SX.get(r[4],''),wikidata='',lei='',note='employees in Germany; rank %d by value added in Germany'%r[0],src='amk')
ed={};pairs=set()
for c,ps in par.items():
    if c not in ids: continue
    for p,k,s,e in sorted(ps,key=lambda z:z[1]):
        if p not in ids or (c,p) in STALE or p==c or e or D[p]['end'] or ids[c].startswith('state:'): continue
        a,b=ids[c],ids[p]
        if (b,a) in pairs: continue
        if k=='owns' or b[:4] in('own:','stat'):
            v=''
            try: v=round(float(s)*100,2) if float(s)<=1 else ''
            except: pass
            ed[(b,a,'owns')]=(v,'%' if v!='' else '')
        else: ed[(a,b,'subsidiary_of')]=('','')
        pairs.add((a,b))
# GLEIF links between two nodes that both carry an LEI
L={n['lei']:k for k,n in N.items() if n['lei']}; gl=0
for r in csv.DictReader(open('cache/gleif_rel.csv')):
    a,b=L.get(r['child']),L.get(r['parent'])
    if a and b and a!=b and r['kind']=='direct' and (a,b) not in pairs and (b,a) not in pairs: pairs.add((a,b));gl+=1;ed[(a,b,'subsidiary_of')]=('','G')
# BaFin voting-rights notices: holders that are organisations (natural persons are left out: they have no seat in the file), 3 % of the votes or more
def bn(n): return re.sub('[^a-z0-9]','',re.sub(r'\b(ag|se|gmbh|kgaa|kg|co|inc|corporation|corp|plc|ltd|limited|llc|s a|sa|n v|aktiengesellschaft|gesellschaft|holding|group|gruppe|the|kommanditgesellschaft|auf|aktien)\b\.?',' ',T(n).replace('.',' ')))
OA={'bundesrepublikdeutschland':'own:bund','actividades':'','acsactividadesdeconstruccionyservicios':'own:acs','landbadenwuerttemberg':'own:baden-wuerttemberg','landniedersachsen':'own:niedersachsen','hannoverschebeteiligungsniedersachsen':'own:niedersachsen','freieundhansestadthamburg':'own:hamburg','publicinvestmentfund':'own:pif','stateofkuwait':'own:kuwait','stateofqatar':'own:qatar','volksrepublikchina':'own:baic','dmgmorikk':'own:dmg-mori-jp','alfriedkruppvonbohlenundhalbachstiftung':'own:krupp-stiftung','ubertechnologies':'own:uber','companiasudamericanadevapores':'own:csav','bayerischemotorenwerke':'org:bmw','leonardosocietaperazioni':'own:leonardo','maxundingeburgherzstiftung':'own:max-herz-stiftung','unicreditspa':'own:unicredit','weichaipowerco':'own:weichai','weichaipower':'own:weichai'}
BA={'bayerischemotorenwerke':'org:bmw','muenchenerrueckversicherungsinmuenchen':'org:munich-re','deutschelufthansa':'org:lufthansa'}
PERS=r'(?i)\b(ag|se|gmbh|kgaa|kg|gbr|co|inc|corp|plc|ltd|llc|llp|lp|l\.p|s\.?a|n\.?v|b\.?v|s\.?p\.?a|a\.g|sicav|oy|ab|k\.k|limited)\b|stiftung|gesellschaft|holding|land|stadt|republik|staat|state|kingdom|fund|trust|bank|partner|capital|invest|asset|group|management|familie|foundation|verein|beteilig|universit|versicher|insti|blackrock|amundi|dodge|merit|naspers|uber|barclays|mirabaud'
if os.path.exists('cache/bafin.csv'):
    idx={}
    for k,n in N.items():
        if n['type'] in('group','company') and not n['ended']:
            for z in(n['name'],k[4:].replace('-',' ')): idx.setdefault(bn(z),k)
    for l in 'bc':
        if os.path.exists(f'graph/{l}_nodes.csv'):
            for r in csv.DictReader(open(f'graph/{l}_nodes.csv')):
                if r['type'] in('group','company'): idx.setdefault(bn(r['name']),r['id'])
                if r['id'].startswith('own:'): idx.setdefault('own'+bn(r['name']),r['id'])
    seen=set();nb=0;tg=set()
    for r in csv.reader(open('cache/bafin.csv',encoding='utf-8-sig'),delimiter=';'):
        if len(r)<10 or not r[4].strip() or bn(r[0])==bn(r[3]): continue
        t=BA.get(bn(r[0])) or idx.get(bn(r[0]))
        try: v=float(r[6].replace(',','.'))
        except ValueError: continue
        if not t or v<3: continue
        h=re.sub(r'\s+',' ',r[3]).strip(); z=bn(h); o=OA.get(z) or idx.get('own'+z) or idx.get(z) or 'own:'+slug(h)
        if (o,t) in seen or o==t or len(z)<3: continue
        if (t,r[6]) in seen or not re.search(PERS,h): continue     # the same block reported by a chain of holders counts once; no natural persons
        seen|={(o,t),(t,r[6])}
        if (t,o) in pairs or (o,t) in pairs: continue
        if o not in N and o not in idx.values() and o not in OA.values():
            st=re.search(r'republik|^land |freistaat|state of|kingdom|bundesl|^stadt|norges',h,re.I)
            N[o]=dict(id=o,type='owner_state' if st else 'owner_fund',name=h,parent='',state='',place=r[4],lat='',lon='',founded='',ended='',employees='',revenue_eur_m='',year='',sector='',wikidata='',lei='',note='holder named in a voting-rights notice; seat '+r[5],src='abf')
        ed[(o,t,'owns')]=(round(v,2),'%|'+r[9][-4:]); pairs.add((t,o)); nb+=1; tg.add(t)
    print('bafin edges',nb,'companies',len(tg))
for e in list(ed):
    if (e[0],e[1]) in GONE or (e[1],e[0]) in GONE: del ed[e]
live={x for e in ed for x in e[:2]}
for k in [k for k,n in N.items() if n['src']=='abf' and k not in live]: del N[k]
kids=collections.Counter(b for a,b,k in ed if k=='subsidiary_of'); kids.update(a for a,b,k in ed if k=='owns')
for (a,b,k) in ed:
    if k=='subsidiary_of' and a in N and not N[a]['parent']: N[a]['parent']=b
for k,n in N.items():
    if n['type']=='company' and kids[k]>=2 and not n['parent']: n['type']='group'
F='id,type,name,parent,state,place,lat,lon,founded,ended,employees,revenue_eur_m,year,sector,wikidata,lei,note,src'.split(',')
w=csv.DictWriter(open('graph/a_nodes.csv','w'),F); w.writeheader()
for s,nm in zip('BW BY BE BB HB HH HE MV NI NW RP SL SN ST SH TH'.split(),'Baden-Württemberg,Bavaria,Berlin,Brandenburg,Bremen,Hamburg,Hesse,Mecklenburg-Western Pomerania,Lower Saxony,North Rhine-Westphalia,Rhineland-Palatinate,Saarland,Saxony,Saxony-Anhalt,Schleswig-Holstein,Thuringia'.split(',')): w.writerow(dict(id='state:'+s,type='state',name=nm,state=s,src='awd'))
for s,_ in SEC: w.writerow(dict(id='sector:'+s,type='sector',name=s.replace('-',' ').capitalize(),src='aown'))
w.writerows(N.values())
w=csv.writer(open('graph/a_edges.csv','w')); w.writerow('source,target,type,value,unit,year,note,src'.split(','))
for (a,b,k),(v,u) in ed.items(): w.writerow([a,b,k,v,'%',u[2:],'votes','abf'] if '|' in str(u) else [a,b,k,v,'' if u=='G' else u,'','direct accounting parent' if u=='G' else '','agleif' if u=='G' else 'awd'])
print('core',len(core));print(len(N),len(ed),'gleif edges',gl,collections.Counter(n['type'] for n in N.values()),'>=1000',sum(1 for n in N.values() if n['employees'] and n['employees']>=1000 and n['state'] and not n['ended']))
