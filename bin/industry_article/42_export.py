# writes the graph files and the JSON files of the figures of part 40
import json,csv,re,collections,runpy,sys
H='/home/niklas/code/niklasabraham.github.io/'; D=H+'bin/industry_article/cache/d/'; A=H+'assets/industry-article/'
import os; os.makedirs(A,exist_ok=True); os.makedirs(H+'bin/industry_article/graph',exist_ok=True)
R=json.load(open(D+'table.json'))
import unicodedata
def slug(s):
    for a,b in(('ß','ss'),('ä','ae'),('ö','oe'),('ü','ue'),('Ä','ae'),('Ö','oe'),('Ü','ue')): s=s.replace(a,b)
    s=unicodedata.normalize('NFKD',s).encode('ascii','ignore').decode().lower()
    s=re.sub(r'\b(gmbh|ag|se|ug|co kg|kg|haftungsbeschrankt|haftungsbeschraenkt)\b','',re.sub(r'[^a-z0-9]+',' ',s)); return '-'.join(s.split()) 
TH=dict(defence='Defence',space='Space',ai='Artificial intelligence',robotics='Robots, hardware and industry',climate='Climate and energy',health='Health and biotech',fintech='Money and insurance',mobility='Mobility, travel and logistics',commerce='Online shops and food',media='Games, media and learning',software='Other software and data')
SRC={'wikidata':'dwikidata','crunchbase 2015':'dcrunch','htgf':'dhtgf','htgf (year of first investment)':'dhtgf','y combinator (batch year)':'dyc','wikipedia':'dwikipedia'}
N=[];E=[];seen=set()
for k,v in TH.items(): N.append(dict(id='sector:startup-'+k,type='sector',name='Start-ups: '+v,src='down',note='theme given by the keyword rule of part d'))
N.append(dict(id='own:high-tech-gruenderfonds',type='owner_fund',name='High-Tech Gründerfonds',parent='',state='NW',place='Bonn',lat=50.735,lon=7.1,founded=2005,src='dhtgf',note='seed fund of the federal government, KfW and companies'))
N.append(dict(id='own:y-combinator',type='owner_fund',name='Y Combinator',founded=2005,src='dyc',note='accelerator, San Francisco'))
for r in R:
    i=slug(r['n'])
    if not i or i in seen: continue
    seen.add(i); r['id']=i; s=SRC[r['src'][0]]
    N.append(dict(id='su:'+i,type='startup',name=r['n'],state=r['s'],place=r['c'] if r['s'] else '',lat=r['la'] or '',lon=r['x'] or '',founded=r['y'],ended=r['end'] or '',employees=int(r['emp']) if r['emp'] and r['emp']<3e4 else '',sector='sector:startup-'+r['t'],wikidata=r['wd'],lei=r['lei'],note=('' if r['st']=='no end recorded' else r['st'])+(' founding year = year of first investment' if 'htgf (year of first investment)' in r['src'] and len(r['src'])==1 else ''),src=s))
    if r['s']: E.append(dict(source='su:'+i,target='state:'+r['s'],type='founded_in',year=r['y'],note='seat today or last seat',src=s))
    E.append(dict(source='su:'+i,target='sector:startup-'+r['t'],type='makes',note='theme by keyword rule',src='down'))
    for q in r['src']:
        if q.startswith('htgf'): E.append(dict(source='own:high-tech-gruenderfonds',target='su:'+i,type='invested_in',src='dhtgf'))
        if q.startswith('y comb'): E.append(dict(source='own:y-combinator',target='su:'+i,type='invested_in',year=r['y'] if len(r['src'])==1 else '',src='dyc'))
def w(f,c,L):
    o=csv.DictWriter(open(H+'bin/industry_article/graph/'+f,'w'),c); o.writeheader(); o.writerows(L)
w('d_nodes.csv','id,type,name,parent,state,place,lat,lon,founded,ended,employees,revenue_eur_m,year,sector,wikidata,lei,note,src'.split(','),N); w('d_edges.csv','source,target,type,value,unit,year,note,src'.split(','),E)
print(len(N),'nodes',len(E),'edges')
# explorer: compact rows; places once
P={};pl=[]
def place(r):
    k=r['c']
    if r['x'] is None or not r['s']: return -1
    if k not in P: P[k]=len(pl); pl.append([{'München':'Munich','Köln':'Cologne','Nürnberg':'Nuremberg','Hannover':'Hanover','Frankfurt am Main':'Frankfurt','Freiburg im Breisgau':'Freiburg'}.get(k,k),r['s'],r['x'],r['la']])
    return P[k]
ks=list(TH); sc=['wikidata','crunchbase 2015','htgf','y combinator (batch year)','wikipedia']
rows=[[r['n'],r['y'],place(r),ks.index(r['t']),{'no end recorded':0,'ended':1,'sold':2}.get(r['st'],3),r['end'] or 0,sc.index(r['src'][0].split(' (year')[0]),r['wiki'] or 0,1 if r['src'][0].endswith('first investment)') else 0] for r in R]
json.dump(dict(themes=[[k,v] for k,v in TH.items()],src=sc,places=pl,rows=rows),open(A+'startups.json','w'),ensure_ascii=False,separators=(',',':'))
C=collections.Counter
# register counts by startupdetector: sectors and states per year
sec=collections.defaultdict(C); sta=collections.defaultdict(C)
for r in csv.DictReader(open(D+'dw/oKfex.csv')):
    for k,v in r.items():
        if k!='YQ': sec[r['YQ'][:4]][k]+=int(v or 0)
for r in csv.DictReader(open(D+'dw/MHtjI.csv')):
    for k,v in r.items():
        if k!='YQ': sta[r['YQ'][:4]][k]+=int(v or 0)
GR=[('Software, data and hardware',['Software','Hardware']),('Health',['Medizin']),('Online shops, food and fashion',['eCommerce','Lebensmittel','Fashion']),('Money, insurance and crypto',['Finanzbereich','Versicherung','Blockchain / Crypto']),('Industry and construction',['Industrie','Bauwesen']),('Energy, environment and farming',['Energie','Umwelttechnologie','Landwirtschaft']),('Mobility, logistics and travel',['Mobilität','Logistik','Tourismus']),('Media, games, sport and learning',['Medien','Gaming','Sport','Bildung']),('Services for firms and homes',['Personal','Werbung','Rechtsberatung','Immobilien','Dienstleistung'])]
S25=dict(Software=805,Medizin=446,Lebensmittel=300,eCommerce=188,Gaming=149,Bildung=144,Industrie=140,Medien=138,Mobilität=137,Finanzbereich=133,Werbung=131,Personal=130,Energie=114,Sport=103,Tourismus=93,Hardware=88,Immobilien=70,Bauwesen=67,Umwelttechnologie=58,Rechtsberatung=51,Dienstleistung=40,Landwirtschaft=36,Logistik=36,Versicherung=9); S25['Blockchain / Crypto']=16
sec['2025']=C(S25)
used={x for _,l in GR for x in l}; print('missing sectors',{k for y in sec for k in sec[y]}-used, 'sum25',sum(S25.values()))
own=collections.defaultdict(C)
for r in R: own[r['y']][r['t']]+=1
themes=dict(groups=[g for g,_ in GR],reg={y:[sum(sec[y][x] for x in l) for _,l in GR] for y in sorted(sec)},own_groups=[TH[k] for k in ks],own={y:[own[y][k] for k in ks] for y in sorted(own)},ai={str(2015+i):n for i,n in enumerate([78,126,165,239,294,344,346,310,474,646,1084,2329])},tot={str(2015+i):n for i,n in enumerate([1937,2172,2282,2898,2732,3223,3603,2964,2713,2953,3651,6248])})
json.dump(themes,open(A+'d-themes.json','w'),ensure_ascii=False,separators=(',',':'))
for y in themes['reg']: print(y,sum(themes['reg'][y]),[round(100*v/sum(themes['reg'][y])) for v in themes['reg'][y]])
for y in themes['own']: print(y,themes['own'][y])
ISO={'Berlin':'BE','Bayern':'BY','Nordrhein-Westfalen':'NW','Baden-Württemberg':'BW','Hessen':'HE','Hamburg':'HH','Niedersachsen':'NI','Sachsen':'SN','Rheinland-Pfalz':'RP','Brandenburg':'BB','Schleswig-Holstein':'SH','Thüringen':'TH','Sachsen-Anhalt':'ST','Bremen':'HB','Saarland':'SL','Mecklenburg-Vorpommern':'MV'}
pop={r['Bundesland']:int(r['State_Pop']) for r in csv.DictReader(open(D+'dw/jUeYm.csv'))}
S2025=dict(BE=632,HH=210,BY=799,HE=248,BW=438,NW=665,SN=118,BB=74,HB=20,SL=23,SH=66,NI=168,RP=82,ST=32,TH=30,MV=17); print('sum states 25',sum(S2025.values()))
H26=dict(BE=429,HH=212,BY=626,HE=270,BW=377,NW=539,SN=95,BB=80,HB=23,SL=21,SH=75,NI=175,RP=76,ST=20,TH=18,MV=17); print('sum H1 26',sum(H26.values()))
json.dump(dict(pop={ISO[k]:v for k,v in pop.items()},names=dict(BE='Berlin',BY='Bavaria',NW='North Rhine-Westphalia',BW='Baden-Württemberg',HE='Hesse',HH='Hamburg',NI='Lower Saxony',SN='Saxony',RP='Rhineland-Palatinate',BB='Brandenburg',SH='Schleswig-Holstein',TH='Thuringia',ST='Saxony-Anhalt',HB='Bremen',SL='Saarland',MV='Mecklenburg-W. Pomerania'),years={**{y:{ISO[k]:v for k,v in sta[y].items()} for y in sorted(sta)},'2025':S2025},h1_26=H26,total={2015:1937,2016:2172,2017:2282,2018:2898,2019:2732,2020:3223,2021:3603,2022:2964,2023:2713,2024:2953,2025:3651,2026:6248}),open(A+'d-states.json','w'),ensure_ascii=False,separators=(',',':'))
print({y:{ISO[k]:v for k,v in sta[y].items()} for y in('2014','2019','2024')}, pop)
# survival after 1 to 5 years, Eurostat (figures of Destatis): old series to 2020 with five ages, new series 2024 with three
S=json.load(open(D+'surv.json')); j=json.load(open(D+'es_old.json')); ids,sz=j['id'],j['size']; ix={k:j['dimension'][k]['category']['index'] for k in ids}
def v(**k):
    n=0
    for a,z in zip(ids,sz): n=n*z+ix[a][k.get(a,list(ix[a])[0])]
    return j['value'].get(str(n))
SE=[('All sectors','B-S_X_K642','B-S_X_O_S94'),('Making things (manufacturing)','C','C'),('Building','F','F'),('Shops and online retail','G47','G47'),('Transport and storage','H','H'),('Restaurants and catering','I56','I56'),('Programming and IT services','J62','J62'),('Research and development','M72','M72')]
nat=[dict(n=n,old=[v(nace_r2=a,indic_sb='V9704%d'%i,time='2020') for i in range(1,6)],new=[x for x in S['nat'][b]['r']['2024'][:3]]) for n,a,b in SE]
NU=dict(zip(['DE'+c for c in '123456789ABCDEFG'],'BW BY BE BB HB HH HE MV NI NW RP SL SN ST SH TH'.split()))
json.dump(dict(nat=nat,states={NU[g]:dict(all=x['y3']['B-S_X_O_S94'][1],ict=x['y3']['J'][1],births=x['b'][1]) for g,x in S['reg'].items() if g in NU},de=dict(all=57.83,ict=54.43),
 cohorts=[[2015,1937,61,36],[2016,2172,61,35],[2017,2282,59,38],[2018,2898,65,32],[2019,2732,61,36],[2020,3223,63,35],[2021,3603,65,32],[2022,2964,73,26],[2023,2713,82,17]]),open(A+'d-survival.json','w'),ensure_ascii=False,separators=(',',':'))
json.dump(dict(total={2015:3306,2016:2276,2017:4276,2018:4591,2019:6228,2020:5272,2021:17360,2022:9853,2023:6025,2024:7032,2025:8366,2026:5290},
 states={'BE':{2017:2969,2018:2613,2019:3691,2020:3059,2021:10478,2022:4900,2023:2377,2024:2173,2025:2680,2026:1700},'BY':{2017:407,2018:802,2019:1549,2020:1509,2021:4432,2022:2400,2023:1717,2024:2331,2025:3300,2026:1100},'BW':{2017:207,2018:71,2019:209,2020:155,2021:599,2022:646,2023:736,2024:567,2025:852,2026:1600},'HH':{2017:230,2018:548,2019:254,2020:140,2021:459,2022:547,2023:489,2024:412,2025:176},'NW':{2017:96,2018:243,2019:268,2020:196,2021:566,2023:331,2024:951,2025:733}},
 rounds={2021:1160,2022:1008,2023:861,2024:755,2025:716}),open(A+'d-money.json','w'),separators=(',',':'))

S=C(r['s'] for r in R if r['s']); n=sum(S.values()); e=sum(r['st']!='no end recorded' for r in R); cb=[r for r in R if 'crunchbase 2015' in r['src']]
print('STAT N',len(R),'placed',n,{k:round(100*v/n,1) for k,v in S.most_common(4)},'>=2015',sum(r['y']>=2015 for r in R),'ended',e,round(100*e/len(R),1),'cb',round(100*sum(r['st']!='no end recorded' for r in cb)/len(cb),1),'defence',sum(r['t']=='defence' for r in R),'per year',min(C(r['y'] for r in R).values()),max(C(r['y'] for r in R).values()),C(r['s'] for r in R)[''])
