"""Data of part 70: Ember yearly file, WRI plant database 2021, Energy-Charts 2026, MaStR/BNetzA -> assets/plants-article/70_*.json"""
import json,collections as C,re,sys
import pandas as pd, numpy as np
O='../../assets/plants-article/'; K='cache/70/'
def w(n,d): open(O+n,'w').write(json.dumps(d,separators=(',',':'),ensure_ascii=False)); print(n,len(json.dumps(d))//1000,'kB')
part=sys.argv[1] if len(sys.argv)>1 else 'all'
KIND=['Coal','Gas','Other fossil','Nuclear','Hydro','Wind','Solar','Bioenergy','Other renewables']
if part in('all','ember'):
    e=pd.read_csv(K+'ember_y.csv',low_memory=False).rename(columns={'Electricity source':'S','Generation (TWh)':'G','Capacity (GW)':'Cp'})
    A=['World','EU','China','United States','India','Germany','Austria','Australia','Brazil','Canada','Czechia','Denmark','Egypt','Finland','France','Greece','Indonesia','Italy','Japan','Mexico','Netherlands','Norway','Poland','Portugal','Romania','Russia','Saudi Arabia','South Africa','South Korea','Spain','Sweden','Switzerland','Türkiye','Ukraine','United Kingdom','Viet Nam']
    print(sorted(set(A)-set(e.Area)),[a for a in e.Area.unique() if re.match('Rus|Viet|Tur|Czech|South K',a)])
    d={}
    for a in A:
        x=e[(e.Area==a)]
        if not len(x): continue
        p=x.pivot_table(index='Year',columns='S',values='G'); p=p[p.index>=2000]
        d[a]={'y0':int(p.index.min()),'v':[[round(float(p[k].get(y,np.nan)),1) if k in p and p[k].get(y,np.nan)==p[k].get(y,np.nan) else 0 for y in p.index] for k in KIND]}
    w('70_gen.json',{'kinds':KIND,'areas':d})
    ad={}
    for a in ['China','EU','United States','India']:
        p=e[e.Area==a].pivot_table(index='Year',columns='S',values='Cp'); q=p[KIND[:-1]].fillna(0).diff()
        ad[a]={str(y):[round(float(v),1) for v in q.loc[y]] for y in range(2010,2026)}
        print(a,ad[a]['2025'],ad[a]['2024'])
    w('70_added.json',{'kinds':KIND[:-1],'areas':ad})
    x=e[(e.Year==2025)]; 
    for k in ['Coal','Gas','Nuclear','Hydro','Wind','Solar']:
        r=x[(x.S==k)&(x['Area type'].str.startswith('Country'))].sort_values('G',ascending=False).head(4); print(k,[(a,round(g)) for a,g in zip(r.Area,r.G)])
if part in('all','gppd'):
    g=pd.read_csv(K+'gppd.csv',low_memory=False)
    m={'Coal':0,'Gas':1,'Oil':2,'Petcoke':2,'Nuclear':3,'Hydro':4,'Wind':5,'Solar':6,'Biomass':7,'Waste':7,'Geothermal':8}
    g['k']=g.primary_fuel.map(m).fillna(8).astype(int)
    print(len(g),g.capacity_mw.sum(),g.country.nunique(),(g.capacity_mw>=100).sum())
    t=g.groupby('primary_fuel').capacity_mw.agg(['count','sum','mean','median','max']).round(1); print(t.sort_values('sum').to_string())
    big=g[g.capacity_mw>=80]
    rows=[]
    for r in big.sort_values('capacity_mw',ascending=False).itertuples():
        a=[round(r.longitude*100),round(r.latitude*100),round(r.capacity_mw),r.k]
        if r.capacity_mw>=900 : a.append(r.name)
        rows.append(a)
    w('70_world.json',{'n':len(g),'rows':rows}); print(len(rows))
    w('70_kinds.json',{k:[int(a),round(b/1000,1),round(c,1),round(md,1),round(mx)] for k,a,b,c,md,mx in t.itertuples()})
if part in('all','year'):
    T=C.OrderedDict()
    G={'solar':['Solar'],'onshore':['Wind onshore'],'offshore':['Wind offshore'],'hydro':['Hydro Run-of-River','Hydro water reservoir'],'bio':['Biomass','Waste','Geothermal'],'lignite':['Fossil brown coal / lignite'],'coal':['Fossil hard coal'],'gas':['Fossil gas'],'other':['Fossil oil','Fossil coal-derived gas','Others'],'pumped':['Hydro pumped storage'],'pumping':['Hydro pumped storage consumption'],'trade':['Cross border electricity trading'],'load':['Load'],'nuclear':[]}
    for y in (2025,2026):
        d=json.load(open(K+f'y{y}.json')); S={ (s['name']['en'] if isinstance(s['name'],dict) else 'price'):np.array([np.nan if v is None else v for v in s['data']],float) for s in d}
        x=np.array(d[0]['xAxisValues'],float); ok=np.where(~np.isnan(S['Solar'])&~np.isnan(S['Wind onshore']))[0][-1]+1; n=ok//4*4; x=x[:n]; S={k:v[:n] for k,v in S.items()}
        tot={k:round(float(sum(np.nansum(S[z]) for z in v))/4e6,1) for k,v in G.items() if v}; print(y,tot,pd.to_datetime(x[-1],unit='ms'))
        gen=sum(tot[k] for k in tot if k not in('pumping','trade','load')); print('gen',gen,'ren',sum(tot[k] for k in('solar','onshore','offshore','hydro','bio')))
        if y==2026:
            H={k:np.round(np.nanmean(sum(np.nan_to_num(S[z]) for z in v)[:n].reshape(-1,4),1)/100).astype(int).tolist() for k,v in G.items() if v}
            w('70_year.json',{'t0':int(x[0]),'h':H,'tot':tot})
            q=sum(S[z] for z in ('Solar','Wind onshore','Wind offshore')); L=S['Load']; tm=pd.to_datetime(x,unit='ms',utc=True).tz_convert('Europe/Berlin')
            for nm,arr in (('load',L),('windsolar',q),('solar',S['Solar']),('wind',S['Wind onshore']+S['Wind offshore']),('share',q/L)):
                i,j=np.nanargmin(arr),np.nanargmax(arr); print(nm,round(arr[i]/1e3,3),tm[i],round(arr[j]/1e3,3),tm[j])
            D=pd.DataFrame({'q':q,'l':L},index=tm).resample('D').mean(); D['s']=D.q/D.l; print(D.s.sort_values().head(3),D.s.sort_values().tail(3)); print('mean load',L.mean())

if part in('all','de'):
    pz=C.defaultdict(list)
    for l in open(K+'geo/DE.txt'):
        t=l.split('\t'); pz[t[1]].append((float(t[9]),float(t[10])))
    pz={k:tuple(np.mean(v,0)) for k,v in pz.items()}
    M={'Braunkohle':'lignite','Steinkohle':'coal','Erdgas':'gas','Mineralölprodukte':'other','andere Gase':'other','nicht biogener Abfall':'bio','Wärme':'other','Biomasse':'bio','Wasser':'hydro','Druck aus Gasleitungen':'other','Speicher':'storage'}
    g={}; miss=0
    for r in json.load(open(K+'mastr_big.json')):
        k=M.get(r['EnergietraegerName'])
        if not k: continue
        if k=='storage': k='pumped' if 'ump' in (r.get('StromspeichertechnologieBezeichnung') or '') else 'battery'
        p=re.match(r'(\d{5})',r.get('StandortAnonymisiert') or '')
        c=(r['Breitengrad'],r['Laengengrad']) if r['Breitengrad'] else pz.get(p and p[1])
        if not c: miss+=1; continue
        key=(k,r['LokationMastrNr'] if k!='coal' and k!='lignite' else (round(c[0],1),round(c[1],1)))
        q=g.setdefault(key,{'k':k,'c':c,'mw':0,'n':[], 'u':0}); q['mw']+=r['Nettonennleistung']/1000; q['u']+=1; q['n'].append((r['Nettonennleistung'],r['EinheitName']))
    pts=[[round(q['c'][1],3),round(q['c'][0],3),round(q['mw']),q['k'],max(q['n'])[1][:44],q['u']] for q in g.values()]
    em=[q for q in pts if q[4].startswith('Emsland C')]; pts=[q for q in pts if q not in em]+([[em[0][0],em[0][1],sum(q[2] for q in em),'gas','Emsland C DT',sum(q[5] for q in em)]] if em else [])  # one site, two register addresses
    pts.sort(key=lambda r:-r[2]); print('miss',miss,C.Counter(p[3] for p in pts)); 
    for k in ('lignite','coal','gas','pumped','battery','hydro','bio'): print(k,[(p[4],p[2],p[5]) for p in pts if p[3]==k][:6])
    def grid(rows,st=.125):
        a=C.defaultdict(lambda:[0,0])
        for r in rows:
            la,lo=r['Breitengrad'],r['Laengengrad']
            if not la: continue
            z=a[(round(la/st),round(lo/(st*1.6)))]; z[0]+=r['Nettonennleistung']/1000; z[1]+=1
        return [[round(lo*st*1.6,3),round(la*st,3),round(v[0],1),v[1]] for (la,lo),v in a.items()]
    wd=json.load(open(K+'mastr_wind.json')); so=json.load(open(K+'mastr_solar1.json'))
    print('wind units',len(wd),sum(r['Nettonennleistung'] for r in wd)/1e6,'no coord',sum(not r['Breitengrad'] for r in wd)); print('solar>=1MW',len(so),sum(r['Nettonennleistung'] for r in so)/1e6)
    print('big solar',[(r['EinheitName'],r['Nettonennleistung']/1000,r['Landkreis']) for r in sorted(so,key=lambda r:-r['Nettonennleistung'])[:5]])
    lat=lambda R:round(sum(r['Nettonennleistung'] for r in R if r['Breitengrad'] and r['Breitengrad']>52)/sum(r['Nettonennleistung'] for r in R if r['Breitengrad'])*100)
    print('north of 52: wind',lat(wd),'solar',lat(so)); big=[r for r in wd if r['Nettonennleistung']>=1000]; print('turbines>=1MW',len(big),np.mean([r['Nettonennleistung'] for r in big]))
    w('70_de.json',{'pts':pts,'wind':grid(wd),'solar':grid(so)})
