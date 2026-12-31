"""ERA5 sun (Open-Meteo) for Kassel, check against Freiburg table of Fraunhofer ISE; ERA5 wind through one power curve at eight places."""
import json, urllib.request as u, math, sys, time
def get(url):
    for k in range(4):
        try: return json.load(u.urlopen(url, timeout=90))
        except Exception as e: err=e; time.sleep(3)
    print('fail',url,err); return None
# sun: hourly beam (DNI) and diffuse radiation from ERA5 (Open-Meteo), 2016-2025, averaged per month and hour (UTC).
# The irradiance on a tilted plane is linear in beam and diffuse, so these averages give the exact mean for any tilt (isotropic sky).
A='https://archive-api.open-meteo.com/v1/archive?latitude=%s&longitude=%s&start_date=2016-01-01&end_date=2025-12-31&hourly=%s&models=era5'
def sunpos(doy,h,lat,lon):
    B=2*math.pi*(doy-81)/364; eot=9.87*math.sin(2*B)-7.53*math.cos(B)-1.5*math.sin(B)
    dec=math.radians(23.45)*math.sin(2*math.pi*(284+doy)/365)
    H=math.radians(15*(h+lon/15+eot/60-12)); la=math.radians(lat)
    up=math.sin(la)*math.sin(dec)+math.cos(la)*math.cos(dec)*math.cos(H)
    south=math.sin(la)*math.cos(dec)*math.cos(H)-math.cos(la)*math.sin(dec)
    west=math.cos(dec)*math.sin(H)
    return up,south,west
MID=[17,47,75,105,135,162,198,228,258,288,318,344]; DAYS=[31,28.25,31,30,31,30,31,31,30,31,30,31]
def year(o,tilt,az,lat,lon,alb=.2):
    b,a=math.radians(tilt),math.radians(az); m=[]
    for k in range(12):
        s=0
        for h in range(24):
            u_,so,w=sunpos(MID[k],h+.5,lat,lon); dni,dhi=o['dni'][k][h],o['dhi'][k][h]
            ghi=dni*max(0,u_)+dhi
            c=u_*math.cos(b)+math.sin(b)*(so*math.cos(a)+w*math.sin(a))
            s+=(dni*max(0,c) if u_>0 else 0)+dhi*(1+math.cos(b))/2+ghi*alb*(1-math.cos(b))/2
        m.append(s*DAYS[k]/1000)
    return m
for name,lat,lon in [('kassel',51.3,9.5),('freiburg',48.0,7.85)]:
    d=get(A%(lat,lon,'direct_normal_irradiance,diffuse_radiation,shortwave_radiation,temperature_2m'))['hourly']
    acc={k:[[0]*24 for _ in range(12)] for k in ('dni','dhi','t')}; n=[[0]*24 for _ in range(12)]; g=0
    for i,t in enumerate(d['time']):
        mo=int(t[5:7])-1; h=(int(t[11:13])-1)%24   # value is the mean of the hour before the time stamp
        if d['diffuse_radiation'][i] is None: continue
        n[mo][h]+=1; g+=d['shortwave_radiation'][i]
        acc['dni'][mo][h]+=d['direct_normal_irradiance'][i]; acc['dhi'][mo][h]+=d['diffuse_radiation'][i]; acc['t'][mo][h]+=d['temperature_2m'][i]
    o={k:[[round(v[m][h]/n[m][h],1) for h in range(24)] for m in range(12)] for k,v in acc.items()}
    o.update(lat=lat,lon=lon,ghi=round(g/1e4),src='ERA5 via Open-Meteo, 2016-2025')
    if name=='kassel': json.dump(o,open(sys.argv[1]+'/solar_kassel.json','w'))
    Y={(t,a):sum(year(o,t,a,lat,lon)) for t in (0,20,40,50,60,90) for a in (0,90,-90,180)}
    mx=max(Y.values()); print(name,'measured GHI',o['ghi'],{k:(round(v),round(100*v/mx)) for k,v in Y.items()}); time.sleep(2)
    print([round(x) for x in year(o,38,0,lat,lon)])
# wind: IEA 15 MW at sea (150 m), and a 5.5 MW / 151 m rotor on land at 146 m hub: averages of Germany's new turbines of 2025
def pc(v,R,Pr,cp=.44):
    if v<3 or v>25: return 0
    return min(Pr,.5*1.225*math.pi*R*R*cp*v**3)
P=[('North Sea, 90 km off Borkum',54.3,6.2,1),('Baltic Sea off Rügen',54.8,13.9,1),('Husum, Schleswig-Holstein',54.48,9.05,0),('Aurich, Lower Saxony',53.47,7.48,0),('Magdeburg, Saxony-Anhalt',52.13,11.6,0),('Paderborn, Westphalia',51.65,8.8,0),('Regensburg, Bavaria',49.0,12.1,0),('Biberach, Baden-Württemberg',48.1,9.8,0)]
W=[]
for n,la,lo,sea in P:
    d=get(f'https://archive-api.open-meteo.com/v1/archive?latitude={la}&longitude={lo}&start_date=2016-01-01&end_date=2025-12-31&hourly=wind_speed_100m&wind_speed_unit=ms&models=era5')
    if not d: continue
    v=[x for x in d['hourly']['wind_speed_100m'] if x is not None]
    R,Pr,h,al=(120,15e6,150,.1) if sea else (75.5,5.46e6,146,.2)
    f=(h/100)**al
    cf=sum(pc(x*f,R,Pr) for x in v)/len(v)/Pr
    hist=[0]*31
    for x in v: hist[min(30,int(x*f))]+=1
    W.append({'n':n,'lat':la,'lon':lo,'sea':sea,'v':round(sum(v)/len(v)*f,2),'cf':round(cf*100,1),'hist':[round(x/len(v)*8760) for x in hist]})
    print(n,W[-1]['v'],W[-1]['cf'],len(v)); time.sleep(1)
json.dump(W,open(sys.argv[1]+'/wind_places.json','w'),ensure_ascii=False)
