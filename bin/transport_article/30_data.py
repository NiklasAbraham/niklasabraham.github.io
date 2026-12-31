#!/usr/bin/env python3
"""Part 'The roads and the lorries': data for the figures.
in  cache/30/jawe/<year>.csv  BASt annual results of the permanent counters (copy: github.com/bausteine-der-datenanalyse/a-verkehrsmengen, CC BY 4.0)
    cache/30/sect.csv         BALM Mautdaten Bund November 2026, summed per toll section (id;name;euro;km;records;records 5+ axles)
    cache/30/vent.csv         BASt Verkehrsentwicklung 1975-2026
    cache/30/balm/jt.xlsx     BALM Mautdaten Tabellenwerk, year 2025, sheet J1
out assets/transport-article/c_traffic.json, c_series.json, c_nation.json"""
import csv, json, os
H=os.path.dirname(os.path.abspath(__file__)); C=H+'/cache/30/'; O=H+'/../../assets/transport-article/'
def num(s):
    s=(s or '').replace('.','').replace(',','.')
    try: return float(s)
    except ValueError: return None
def dec(s):
    try: return float((s or '').replace(',','.'))
    except ValueError: return None
toll={}
for l in open(C+'sect.csv',encoding='latin1'):
    p=l.rstrip('\n').split(';'); toll[p[0]]=(int(p[-2]),int(p[-1]))
Y=['2003','2008','2013','2018','2023']; S={}
for i,y in enumerate(Y):
    for r in csv.DictReader(open(f'{C}jawe/{y}.csv',encoding='latin1'),delimiter=';'):
        if r['Str_Kl']!='A': continue
        lat,lon=dec(r.get('Koor_WGS84_N')),dec(r.get('Koor_WGS84_E'))
        if not lat or not lon or not (47<lat<56 and 5<lon<16): continue
        s=S.setdefault(r['DZ_Nr'],{'v':[None]*5})
        s.update(n=r['DZ_Name'],a=int(num(r['Str_Nr'])),x=round(lon,4),y=round(lat,4),fs=int(num(r['Anz_Fs_Q']) or 0))
        k,sv=num(r['DTV_Kfz_MobisSo_Q']),num(r['DTV_SV_MobisSo_Q'])
        s['v'][i]=[int(k) if k else None,int(sv) if sv else None] if (k or sv) else None
        if y=='2023':
            q=[toll.get((r.get(f'Maut_SID_Ri{d}') or '').replace('.','')) for d in (1,2)]
            if all(q): s['t']=[round(sum(z[0] for z in q)/30),round(sum(z[1] for z in q)/30)]
L=[s for s in S.values() if any(s['v']) or 't' in s]
json.dump({'years':Y,'st':L},open(O+'c_traffic.json','w'),ensure_ascii=False,separators=(',',':'))
print(len(L),'stations; toll',sum('t' in s for s in L),'2023',sum(bool(s['v'][4]) for s in L))
for s in sorted([s for s in L if 't' in s],key=lambda s:-s['t'][0])[:6]: print(s['a'],s['n'],s['v'][4],s['t'])
ser=[]
for r in csv.reader(open(C+'vent.csv',encoding='utf-8-sig'),delimiter=';'):
    if r[0][:4].isdigit(): ser.append([int(r[0][:4]),num(r[1]),num(r[2]),num(r[3]),num(r[4]),num(r[5])])
ser.sort(); json.dump({'cols':['year','km','cars_day','bn_km','heavy_day','heavy_bn_km'],'rows':ser},open(O+'c_series.json','w'),separators=(',',':'))
import openpyxl
wb=openpyxl.load_workbook(C+'balm/jt.xlsx',read_only=True,data_only=True); N=[]
for r in wb['J1'].iter_rows(values_only=True):
    v=[c for c in r if c is not None and str(c).strip()]
    if len(v)>=5 and isinstance(v[1],(int,float)): N.append([str(v[0]).strip(' -|'),round(v[1]/1e3,1),round(v[2],2),round(v[3]/1e3,1)])
json.dump(N,open(O+'c_nation.json','w'),ensure_ascii=False,separators=(',',':'))
print(sorted(N,key=lambda r:-r[1])[:18])
