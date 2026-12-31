"""Look up entries of the Frequenzplan (August 2026): 20_fp.py '<regex on use name>' [chars of conditions]"""
import re,sys,os
t=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'cache/b/fp.txt')).read()
for e in re.split(r'\n\s+Frequenzteilplan:',t)[1:]:
    n=re.search(r'Frequenznutzung:\s+(.*)',e); r=re.search(r'Frequenzteilbereich\S*\s+(.*)',e)
    if not n or not r or not re.search(sys.argv[1],n[1]): continue
    no=re.search(r'Eintrag:\s+(\d+)',e); c=re.split(r'bedingungen:|Frequenznutzungs-',e)
    c=re.sub(r'\s+',' ',' '.join(c[1:])).split('Bundesnetzagentur')[0]
    print(no and no[1],'|',n[1].strip()[:50],'|',r[1].strip(),'|',c[:int(sys.argv[2]) if len(sys.argv)>2 else 90])
