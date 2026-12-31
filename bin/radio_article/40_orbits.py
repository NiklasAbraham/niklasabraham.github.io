#!/usr/bin/env python3
"""CelesTrak GP elements (fetched once, 31 Dec 2026, cache/40) -> assets/radio-article/orbits.json.
Every satellite is moved to 31 Dec 2026 12:00 UTC (mean motion plus J2 drift of node and perigee) and rounded; Starlink thinned to every 10th."""
import json, math, datetime as D, pathlib
H = pathlib.Path(__file__).parent; C = H/'cache/40'
T0 = D.datetime(2026,12,31,12); MU=398600.4418; RE=6378.137; J2=1.08262668e-3
def conv(s):
    n=s['MEAN_MOTION']*2*math.pi/86400; a=(MU/n**2)**(1/3); e=s['ECCENTRICITY']; i=math.radians(s['INCLINATION'])
    dt=(T0-D.datetime.fromisoformat(s['EPOCH'])).total_seconds(); p=a*(1-e*e); k=1.5*J2*(RE/p)**2*n
    O=math.radians(s['RA_OF_ASC_NODE'])-k*math.cos(i)*dt; w=math.radians(s['ARG_OF_PERICENTER'])+k*(2-2.5*math.sin(i)**2)*dt
    M=math.radians(s['MEAN_ANOMALY'])+n*dt; d=lambda x: round(math.degrees(x)%360,2)
    return [round(a,1),round(e,4),round(s['INCLINATION'],2),d(O),d(w),d(M)]
def load(f): d=json.load(open(C/f'{f}.json')); return d if isinstance(d,list) else [d]
G=[]
def add(key,name,f,filt=lambda s:True,every=1):
    d=[s for s in load(f) if filt(s)]; r=[conv(s) for s in d[::every]]
    al=sorted(x[0]-6371 for x in r); G.append(dict(key=key,name=name,total=len(d),every=every,h=round(al[len(al)//2]),sats=r))
    print(key,len(d),len(r),'median height',G[-1]['h'])
add('starlink','Starlink','starlink',every=10)
add('oneweb','OneWeb','oneweb',every=4)
add('iridium','Iridium','iridium-NEXT',lambda s:14.3<s['MEAN_MOTION']<14.38)
add('gps','GPS','gps-ops'); add('galileo','Galileo','galileo'); add('glonass','GLONASS','glo-ops'); add('beidou','BeiDou','beidou')
add('geo','Geostationary','geo',lambda s:abs(s['MEAN_MOTION']-1.0027)<.02 and s['ECCENTRICITY']<.02 and s['INCLINATION']<16)
add('iss','ISS','iss')
# Greenwich angle at T0
d=(T0-D.datetime(2000,1,1,12)).total_seconds()/86400; g=(280.46061837+360.98564736629*d)%360
o=H.parent.parent/'assets/radio-article/orbits.json'
o.write_text(json.dumps(dict(epoch='2026-12-31T12:00Z',gmst=round(g,3),groups=G),separators=(',',':'))); print(o,o.stat().st_size)
import collections
s=load('starlink'); alt=[(MU/(x['MEAN_MOTION']*2*math.pi/86400)**2)**(1/3)-6378 for x in s]
print('starlink height bins',sorted(collections.Counter(int(a//20*20) for a in alt).items()))
