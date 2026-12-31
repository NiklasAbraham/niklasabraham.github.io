"""Part c: for sites without a document, reads the German Wikipedia article of the town and looks for the company's name there. Appends hits to 30_extra.txt."""
import importlib.util,urllib.request,urllib.parse,time,re,os
sp=importlib.util.spec_from_file_location('b','30_build_sites.py'); b=importlib.util.module_from_spec(sp); sp.loader.exec_module(b)
LIST={}; c=None
for l in open('30_list.txt'):
  if l.startswith('= '): a=l[2:].rstrip().split('|'); c=a
  elif l.strip() and l[0]!='#': pl=re.sub(',[A-Z]{2}$','',l.split('|')[0]); LIST['site:'+c[0]+'-'+b.slug(pl.split('@')[0])]=(c,pl)
key={'robert-bosch-gmbh':'Bosch','bosch-rexroth':'Rexroth','zf':r'\bZF\b|Wabco','aumovio':'Aumovio|Continental|VDO','continental-ag':'Continental|ContiTech|Phoenix','schaeffler-ag':'Schaeffler|INA|FAG','mahle-gmbh':'Mahle|Behr','rheinmetall-ag':'Rheinmetall','thales-de':'Thales','siemens-energy-de':'Siemens Energy|Siemens|Omterra','siemens-gamesa':'Gamesa','knorr-bremse-systeme':'Knorr','heidelberg-materials-de':'Heidelberg|Dyckerhoff|Norcem','salzgitter-ag':'Mannesmann|Salzgitter','thyssenkrupp-steel':'Thyssen','airbus-de':'Airbus','merck-kgaa':'Merck','sma':'SMA','wieland':'Wieland','stihl-group':'Stihl','bbraun':'Braun','siemens-healthineers-ag':'Healthineers|Magnet Technology','bmw-ag':'BMW','kaercher':'Kärcher','henkel-kgaa':'Henkel|Schwarzkopf|Teroson','trumpf':'Trumpf|TRUMPF','daimler-buses':'Mercedes|Daimler|EvoBus','opel':'Opel','ford-werke':'Ford','lanxess-ag':'Lanxess','knds-deutschland':'KNDS|Krauss'}
have={s['id'] for s in b.sites}; out=open('30_extra.txt','a')
for sid,_ in b.miss:
  c,pl=LIST[sid]; ts=[pl.split('@')[-1]] if '@' in pl else [pl]; 
  if '@' in pl: ts.append(pl.split('@')[0])
  ts+=[t.replace('Sankt','St.') for t in ts if 'Sankt' in t]; rx=re.compile(key.get(c[0],re.escape(c[1].split()[0])),re.I if c[0] not in('zf','schaeffler-ag') else 0); hit=''
  for t in ts:
    f=b.T+'towns_'+t.replace('/','_')
    if not os.path.exists(f):
      try: d=urllib.request.urlopen(urllib.request.Request('https://de.wikipedia.org/w/index.php?action=raw&title='+urllib.parse.quote(t.replace(' ','_')),headers={'User-Agent':'research-graph/1.0'}),timeout=20).read().decode()
      except Exception as e: d='ERR '+str(e)
      open(f,'w').write(d); time.sleep(0.7)
    d=open(f).read(); m=rx.search(d)
    if m: hit=re.sub(r'\s+',' ',d[max(0,m.start()-50):m.end()+90]); break
  if hit: out.write(f'{sid}|Cwtown\n')
  print(sid[5:],'|',hit[:150] or 'NONE '+d[:30].replace('\n',' '))
