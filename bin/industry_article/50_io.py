"""Input-output table 2023, domestic output, Mill. EUR, basic prices (Destatis 81511-03) → sectors → assets/industry-article/trade-io.json"""
import openpyxl,json,collections
G=[('farm','Farming, forestry, fish','01 02 03'),('mine','Mining, oil, gas, quarrying','05 06 07-09'),('food','Food and drink','10-12'),('textil','Textiles, wood, paper, print','13-15 16 17 18'),('fuel','Fuels from refineries','19'),('chem','Chemicals','20'),('pharma','Medicines','21'),('plast','Rubber, plastics, glass, ceramics','22 23.1 23.2-23.9'),('metal','Steel and other metals','24.1-24.3 24.4 24.5'),('metw','Metal parts','25'),('elec','Electronics, optics, electrical','26 27'),('mach','Machines','28'),('car','Cars and car parts','29'),('trans','Aircraft, ships, trains','30'),('other','Furniture, repair, other goods','31-32 33'),('power','Power, gas, water, waste','35.1, 35.3|35.2|36|37-39'),('build','Construction','41 |42|43'),('trade','Trade and garages','45 46 47'),('move','Transport and storage','49 50 51 52 53'),('it','IT, telecoms, media','58 59-60 61 62-63'),('fin','Banks and insurers','64 65 66'),('prop','Property and rents','68'),('biz','Business services, research, temp work','69-70 71 72 73 74-75 77 78 79 80-82'),('pub','State, schools, health, leisure, hotels','55-56 84.1-84.2 84.3 85 86 87-88 90-92 93 94 95 96 97-98')]
m={}
for k,n,cs in G:
    for c in (cs.split('|') if '|' in cs else cs.split()): m[c.strip()]=k
wb=openpyxl.load_workbook('cache/e/io.xlsx',read_only=True)
F=collections.defaultdict(float);E=collections.Counter();un=set()
FD={'Konsum_PHH':'house','Konsum_POoE':'house','Konsum_Staat':'gov','Invest_Sonstige':'inv','Invest_Bauten':'inv','VorratsV':'stock','EXP_fob_Zus':'exp','GV_Insg':'all'}
for r in wb['csv-81511-03'].iter_rows(min_row=2,values_only=True):
    a,b,v=str(r[6]).strip(),str(r[9]).strip(),r[11]
    if not isinstance(v,(int,float)): continue
    if a in m and b in m: F[m[a],m[b]]+=v
    elif a in m and b in FD: E[m[a]+'>'+FD[b]]+=v
    elif b in m and a in('PW','BWS','AE_Inl','VL_PB_LV_Imp','VL_PB_LV_Inl','dar_Firmenintern'): E[m[b]+'<'+a]+=v
    else: un.add(('r',a) if a not in m else ('c',b))
print(sorted(un))
imp=collections.defaultdict(float)
for r in wb['csv-81511-02'].iter_rows(min_row=2,values_only=True):
    a,b,v=str(r[6]).strip(),str(r[9]).strip(),r[11]
    if isinstance(v,(int,float)) and a in m and b in m: imp[m[a],m[b]]+=v
out={'year':2023,'sectors':[[k,n] for k,n,_ in G],'flow':[[a,b,round(v),round(imp.get((a,b),0))] for (a,b),v in F.items() if v>=50],'end':{k:round(v) for k,v in E.items()}}
json.dump(out,open('../../assets/industry-article/trade-io.json','w'),separators=(',',':'),ensure_ascii=False)
n=dict((k,x) for k,x,_ in G)
print(len(m),'total domestic intermediate',sum(F.values()))
for (a,b),v in sorted(F.items(),key=lambda x:-x[1])[:22]: print(n[a],'->',n[b],round(v/1000,1))
for k in('car','mach','metal','chem'):
    print(k,'buys',[(n[a],round(v/1000,1),round(imp[a,b]/1000,1)) for (a,b),v in sorted(F.items(),key=lambda x:-x[1]) if b==k][:8]); print('  sells',[(n[b],round(v/1000,1)) for (a,b),v in sorted(F.items(),key=lambda x:-x[1]) if a==k][:5],{x:E[k+'>'+x]//1000 for x in('house','inv','exp','all')},E[k+'<PW']//1000,E[k+'<BWS']//1000,E[k+'<VL_PB_LV_Imp']//1000,E[k+'<dar_Firmenintern']//1000)
