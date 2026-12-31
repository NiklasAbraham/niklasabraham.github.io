"""Part c: turns 30_list.txt into graph/c_nodes.csv, c_edges.csv and assets/industry-article/c_sites.json.
Each site needs a document: the German PRTR register (coordinates from there) or the company's German Wikipedia article naming the place, or a page in EXTRA. Others are printed and left out."""
import csv,re,json,sqlite3,sys,unicodedata,os,collections
T='/tmp/ind_c/'; H=os.path.dirname(os.path.abspath(__file__))+'/'; A=H+'../../assets/industry-article/'
def slug(s): 
  s=(s or "").lower().replace('ä','ae').replace('ö','oe').replace('ü','ue').replace('ß','ss').replace('ł','l').replace('ø','o')
  return re.sub('[^a-z0-9]+','-',unicodedata.normalize('NFD',s).encode('ascii','ignore').decode()).strip('-')
norm=lambda s:slug(s)
db=sqlite3.connect(T+'dl/a/prtr_2024.db')
P=db.execute("select inspire_id,max(jahr),name,muttergesellschaft,ort,bundesland,ETRS89_x,ETRS89_y,nace_code from betriebe where jahr>=2015 and nace_code not like '01%' group by inspire_id").fetchall()
ST={'bw':'BW','by':'BY','be':'BE','bb':'BB','hb':'HB','hh':'HH','he':'HE','mv':'MV','ni':'NI','nw':'NW','rp':'RP','sl':'SL','sn':'SN','st':'ST','sh':'SH','th':'TH'}
A1={'01':'BW','02':'BY','16':'BE','11':'BB','03':'HB','04':'HH','05':'HE','12':'MV','06':'NI','07':'NW','08':'RP','09':'SL','13':'SN','14':'ST','10':'SH','15':'TH'}
G=collections.defaultdict(list)
import zipfile
for l in zipfile.ZipFile(T+'c.zip').open('cities500.txt'):
  f=l.decode().rstrip('\n').split('\t')
  if f[8] in('DE','AT','HU','PL','ES','RO','FR','TR','GB','PT','SK','CZ','IT','SE','NL','CH','DK','BE','NO','SI','IE','HR'):
    r=(int(f[14] or 0),float(f[4]),float(f[5]),A1.get(f[10]) if f[8]=='DE' else None)
    for n in {f[1],f[2],*f[3].split(',')}:
      if n: G[(f[8],norm(n))].append((n in(f[1],f[2]),)+r)
MAN={'Auerbach':(49.69,11.63,'BY'),'Stetten':(48.36,8.80,'BW'),'Seebach':(50.92,10.44,'TH'),'Niestetal':(51.31,9.57,'HE'),'Elchingen':(48.45,10.10,'BY'),'Stemwede':(52.43,8.35,'NW'),'Wutha-Farnroda':(50.95,10.40,'TH'),'Coleshill':(52.52,-1.71,None),'Filton':(51.51,-2.57,None)}
def geo(cc,q):
  if q in MAN: return MAN[q]
  for k in (q,re.sub(r' (am|an der|im|in|ob|bei|auf) .*','',q),q.replace('Sankt','St.')):
    c=G.get((cc,norm(k)))
    if c: return max(c,key=lambda r:(r[1]*(3 if r[0] else 1)))[2:]
wt={}
def wiki(fs):
  t=''
  for f in fs.split(';'):
    p=T+'wt/'+f.replace(' ','_')+'.txt'
    if os.path.exists(p): t+=open(p).read()
  return t
EX={}
if os.path.exists(H+'30_extra.txt'):
  for l in open(H+'30_extra.txt'):
    a=l.rstrip('\n').split('|')
    if len(a)>=2: EX[a[0]]=a[1:]   # site id | src [| employees | year | product]
nodes,edges,sites,miss={}, [],[],[]
comp=None
for l in open(H+'30_list.txt'):
  l=l.rstrip('\n')
  if not l or l[0]=='#': continue
  if l.startswith('= '):
    a=l[2:].split('|'); cs,cn,par,sec,wf=a[:5]; rx=re.compile('|'.join(a[5:])); W=wiki(wf); Wn=norm(W); wsrc='c-wiki'
    grp='org:'+par; comp='org:'+cs; continue
  a=l.split('|'); pl=a[0]; prod=a[1]; emp=a[2] if len(a)>2 else ''; yr=a[3] if len(a)>3 else ''
  cc='DE'; q=pl
  m=re.search(r',([A-Z]{2})$',pl)
  if m: cc=m[1]; pl=pl[:-3]
  place,q=(pl.split('@')+[pl])[:2] if '@' in pl else (pl,pl)
  if '@' in q: q=q.split('@')[1]
  sid='site:'+cs+'-'+slug(place); src=''; ll=None; st=None; pid=None
  if cc=='DE':
    key=norm(q).split('-am-')[0].split('-an-der-')[0].split('-in-der-')[0]
    c=[r for r in P if norm(r[4]).startswith(key) and rx.search((r[2] or '')+' '+(r[3] or ''))]
    if c:
      c.sort(key=lambda r:(-r[1],(r[8] or '')[:2] in('38','37','35','39'))); r=c[0]; ll=(r[7],r[6]); st=ST.get(r[5]); src='Cprtr'; pid=r[0]
  if not ll:
    g=geo(cc,q)
    if not g: miss.append((sid,'NO GEO')); continue
    ll=g[:2]; st=g[2]
  if sec=='defence' and geo(cc,q): ll=geo(cc,q)[:2]; pid=None  # defence: town centre only, never the plant's coordinates
  if not src and any(norm(k) in Wn for k in {place.split('-')[-1] if '-' in place and len(place.split('-')[-1])>4 else place,q,re.sub(r' (am|an der|im|in|ob|bei) .*','',q)}): src='Cwiki_'+slug(wf.split(';')[0].replace('_(Unternehmen)',''))
  if emp and cs in('volkswagen-ag','volkswagen-sachsen','sitech','audi','lamborghini','ducati','bentley','porsche-ag','skoda-auto','seat','man-truck-bus','scania','everllence','powerco') and yr=='2022': src='Cwiki_volkswagen-ag'
  if sid in EX:
    e=EX[sid]; src=e[0] or src
    if len(e)>1 and e[1]: emp,yr=e[1],e[2]
    if len(e)>3 and e[3]: prod=e[3]
  if not src: miss.append((sid,'NO SOURCE')); continue
  sites.append(dict(id=sid,co=comp,cn=cn,gr=grp,sec=sec,p=place,cc=cc,st=st or '',lat=round(ll[0],4),lon=round(ll[1],4),prod=prod,emp=int(emp) if emp else None,yr=yr,src=src,prtr=pid,wf=wf))
  if comp not in nodes: nodes[comp]=dict(id=comp,type='company',name=cn,parent=grp if grp!=comp else '',sector='sector:'+sec,src=src)
if __name__=='__main__':
  print(len(sites),'sites',sum(s['cc']=='DE' for s in sites),'DE;',sum(s['src']=='Cprtr' for s in sites),'prtr;',sum(bool(s['emp']) for s in sites),'emp; missing',len(miss)); print('; '.join(a[5:] for a,_ in miss))
  os.makedirs(H+'graph',exist_ok=True)
  SEC={'automotive':'Cars and lorries','automotive-supplier':'Car suppliers','electrical':'Electrical and energy technology','rail':'Trains','medical':'Medical technology','machinery':'Machinery','appliances':'Household appliances','chemicals':'Chemicals','pharmaceuticals':'Medicines','consumer':'Consumer goods','steel':'Steel','metals':'Other metals','semiconductors':'Chips','optics':'Optics','aerospace':'Aircraft and engines','defence':'Defence','shipbuilding':'Ships','building-materials':'Building materials'}
  GN={'org:mercedes-benz-group':'Mercedes-Benz Group','org:mercedes-benz-ag':'Mercedes-Benz AG','org:daimler-truck':'Daimler Truck','org:bmw-group':'BMW Group','org:volkswagen':'Volkswagen','org:traton':'Traton','org:stellantis':'Stellantis','org:ford':'Ford','org:tesla':'Tesla','org:robert-bosch':'Bosch','org:zf-friedrichshafen':'ZF Friedrichshafen','org:siemens':'Siemens','org:siemens-energy':'Siemens Energy (Omterra)','org:siemens-healthineers':'Siemens Healthineers','org:rolls-royce':'Rolls-Royce plc','org:b-braun':'B. Braun','org:tsmc':'TSMC','org:airbus':'Airbus','org:thyssenkrupp':'thyssenkrupp','org:tkms-group':'TKMS','org:shs-stahl-holding-saar':'SHS Stahl-Holding-Saar','org:forvia':'Forvia','org:audi':'Audi','org:volkswagen-ag':'Volkswagen AG'}
  C=['id','type','name','parent','state','place','lat','lon','founded','ended','employees','revenue_eur_m','year','sector','wikidata','lei','note','src']
  seen={}; 
  for n in nodes.values(): seen[n['id']]=n
  for s in sites:
    g=s['gr']
    if g not in seen: seen[g]=dict(id=g,type='group',name=GN.get(g,s['cn']),sector='sector:'+s['sec'],src=s['src'])
  for k,v in SEC.items(): seen['sector:'+k]=dict(id='sector:'+k,type='sector',name=v)
  for s in sites: seen[s['id']]=dict(id=s['id'],type='site',name=s['cn']+', '+s['p'],parent=s['co'],state=s['st'],place=s['p'],lat=s['lat'],lon=s['lon'],employees=s['emp'] or '',year=s['yr'] if s['emp'] else '',sector='sector:'+s['sec'],note=('' if s['cc']=='DE' else 'region:'+s['cc']+'; ')+s['prod']+(('; PRTR '+s['prtr']) if s['prtr'] else ''),src=s['src'])
  w=csv.DictWriter(open(H+'graph/c_nodes.csv','w'),C,restval=''); w.writeheader(); w.writerows(seen.values())
  E=csv.writer(open(H+'graph/c_edges.csv','w')); E.writerow('source,target,type,value,unit,year,note,src'.split(',')); n=0
  for o in nodes.values():
    if o['parent']: E.writerow([o['id'],o['parent'],'subsidiary_of','','','','',o['src']]); n+=1
  for s in sites:
    E.writerow([s['id'],s['co'],'site_of','','','','',s['src']]); E.writerow([s['id'],'sector:'+s['sec'],'makes','','','',s['prod'],s['src']]); n+=2
    if s['st']: E.writerow([s['id'],'state:'+s['st'],'located_in','','','','',s['src']]); n+=1
  print('nodes',len(seen),'edges',n)
  R={}  # top group for the map
  def top(o):
    p=nodes.get(o,{}).get('parent'); return o if not p or p==o else top(p)
  gn={g:(GN.get(g) or next((x['cn'] for x in sites if x['gr']==g),g)) for g in {top(s['co']) for s in sites}}
  gl=sorted(gn,key=lambda g:-sum(top(s['co'])==g for s in sites)); sl=list(SEC)
  HQ={'mercedes-benz-group':'Stuttgart-Untertürkheim','daimler-truck':'Stuttgart','bmw-group':'München','volkswagen':'Wolfsburg','siemens':'München','siemens-energy':'München'}
  wr=lambda f,o:json.dump(o,open(A+f,'w'),ensure_ascii=False,separators=(',',':'))
  wr('c_sites.json',dict(groups=[gn[g] for g in gl],gid=gl,sectors=[SEC[k] for k in sl],sites=[[s['lon'],s['lat'],gl.index(top(s['co'])),sl.index(s['sec']),s['cn'],s['p'],s['cc'],s['prod'],s['emp'] or 0,s['yr'] if s['emp'] else ''] for s in sites]))
  # wide base: PRTR facilities of the reporting year 2024, mining and manufacturing (NACE 05 to 33)
  B={'10':0,'11':0,'12':0,'13':1,'14':1,'15':1,'16':2,'17':2,'18':2,'19':3,'20':3,'21':3,'22':4,'23':5,'24':6,'25':7,'26':8,'27':8,'28':8,'29':9,'30':9,'33':8,'31':2,'32':8,'05':10,'06':10,'07':10,'08':10,'09':10}
  BN=['Food and drink','Textiles','Wood, paper and print','Chemicals, medicines, refineries','Rubber and plastics','Glass, cement, ceramics','Metal making and casting','Metal working and coating','Machines, electrical goods','Vehicles, ships, aircraft','Mining and quarrying']
  legal=re.compile(r'GmbH|\bAG\b|\bSE\b|\bKG|KGaA|e\.? ?G\b|OHG|Werk|Ltd|B\.V|mbH|Deutschland')
  rows=[]
  for nm,mu,o,x,y,na,bl in db.execute("select name,muttergesellschaft,ort,ETRS89_x,ETRS89_y,nace_code,bundesland from betriebe where jahr=2024"):
    k=(na or '')[:2]
    if k in B and x and y: 
      t=re.sub(r'\s+',' ',(nm or '')).strip(); rows.append([round(x,3),round(y,3),B[k],t[:60] if legal.search(t) else '',(o or '').strip(),ST.get(bl,'')])
  wr('c_prtr.json',dict(sectors=BN,rows=rows)); print('prtr rows',len(rows),collections.Counter(BN[r[2]] for r in rows)); print(collections.Counter(r[5] for r in rows))
  print(collections.Counter(s['st'] for s in sites if s['cc']=='DE')); print([(gn[g],sum(top(s['co'])==g for s in sites)) for g in gl][:25])
