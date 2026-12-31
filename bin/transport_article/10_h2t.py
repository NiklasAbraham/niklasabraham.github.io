import sys,re,html
for f in sys.argv[1:]:
    t=open(f,errors='ignore').read()
    t=re.sub(r'<(script|style)[\s\S]*?</\1>','',t); t=re.sub(r'</(p|h\d|li|div|tr)>','\n',t); t=html.unescape(re.sub(r'<[^>]+>',' ',t))
    t='\n'.join(l for l in (re.sub(r'\s+',' ',x).strip() for x in t.split('\n')) if len(l)>40)
    open(f.replace('.html','.txt'),'w').write(t)
