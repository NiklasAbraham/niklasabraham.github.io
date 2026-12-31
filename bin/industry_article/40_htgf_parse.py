# reads the portfolio pages of High-Tech Gruenderfonds saved in cache/d/hp
import json,re,html,glob
D='/home/niklas/code/niklasabraham.github.io/bin/industry_article/cache/d/'; out=[]
for f in glob.glob(D+'hp/*'):
    s=open(f).read(); s=s[s.find('<main'):s.find('</main')]; s=re.sub(r'(?s)<script.*?</script>','',s); t=[x.strip() for x in re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]*>','|',s))).split('|') if x.strip()]
    if 'Unternehmen ansehen' not in t or 'Key Facts' not in t: continue
    i=t.index('Unternehmen ansehen'); k=t.index('Key Facts'); g=lambda a:t[t.index(a)+1] if a in t else ''
    out.append(dict(name=t[i+1],tags=t[i+2:k],since=g('Investiert seit'),hq=g('Hauptsitz'),desc=g('Über das Unternehmen')[:300]))
json.dump(out,open(D+'htgf.json','w'),ensure_ascii=False); print(len(out))
