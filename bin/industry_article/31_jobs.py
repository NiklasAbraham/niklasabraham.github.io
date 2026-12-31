"""Part c: employees subject to social insurance by state and industry, 31 March 2026 (Federal Employment Agency, WZ-Heft, 17 xlsx) -> location quotients."""
import openpyxl,re,json,os
T='/tmp/ind_c/ba/'; ST=dict(zip('01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16'.split(),'SH HH NI HB NW HE RP BW BY SL BE BB MV SN ST TH'.split()))
def rd(k):
  w=openpyxl.load_workbook(T+k+'.xlsx',read_only=True,data_only=True); s=w['SVB - Tabelle I']; o={}
  for r in s.iter_rows(values_only=True):
    r=[x for x in r if x is not None and str(x).strip()]
    if len(r)>=2:
      m=re.match(r'^\s*(\d\d\d?|Insgesamt)\b\s*(.*)',str(r[0]))
      if m and m[1] not in o: 
        try: o[m[1]]=(int(float(str(r[1]).replace('.','') if isinstance(r[1],str) else r[1])),m[2])
        except: o[m[1]]=(None,m[2])
  return o
D={'DE':rd('d'),**{v:rd(k) for k,v in ST.items()}}
json.dump({k:{a:b[0] for a,b in v.items()} for k,v in D.items()},open('cache/c_ba.json','w'))
M=[f'{i:02d}' for i in range(10,34)]
for k,v in D.items(): print(k,v['Insgesamt'][0],'manuf',sum((v[m][0] or 0) for m in M if m in v),'hidden',[m for m in M if m not in v or v[m][0] is None])
N=D['DE']; 
for m in M+['291','293','303','325','265','261','241','254']:
  if m not in N: print('no',m); continue
  t=N[m][0]; 
  q=sorted(((v[m][0]/v['Insgesamt'][0])/(t/N['Insgesamt'][0]),k,v[m][0]) for k,v in D.items() if k!='DE' and m in v and v[m][0])[::-1][:4] if t else None
  print(m,N[m][1][:38],t,[(k,round(a,1),n) for a,k,n in q] if q else '')
