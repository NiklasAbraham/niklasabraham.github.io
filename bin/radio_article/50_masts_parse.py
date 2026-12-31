"""cache/e/mastwiki.json -> assets/radio-article/masts.json: site, lon, lat, height m, strongest FM / DAB+ / DVB-T2 ERP in kW, number of FM programmes; plus the 17 DWD radars."""
import json,re,os,subprocess
R=os.path.dirname(os.path.abspath(__file__));o=json.load(open(R+'/cache/e/mastwiki.json'));out=[]
cl=lambda s:re.sub(r"<[^>]+>|&nbsp;|'''?|\{\{[^{}]*\}\}",' ',re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]*)\]\]',r'\1',re.sub(r'<ref.*?(</ref>|/>)','',s,flags=re.S)))
def num(s):
    m=re.search(r'(\d+(?:[.,]\d+)?)',s.replace('.','') if re.search(r'\d\.\d{3}',s) else s)
    return float(m[1].replace(',','.')) if m else None
def tables(w):
    # headings before each table
    pos=0;head=[]
    for m in re.finditer(r'^(=+)\s*(.*?)\s*=+\s*$|\{\|.*?^\|\}',w,flags=re.S|re.M):
        if m[1]: l=len(m[1]);head=[h for h in head if h[0]<l]+[(l,cl(m[2]))]
        else: yield ' / '.join(h[1] for h in head),m[0]
def erp(t):
    rows=re.split(r'^\|-.*$',t,flags=re.M);hdr=[];res=[]
    for r in rows:
        if not hdr:
            hs=[]
            for l in r.split('\n'):
                if l.startswith('!'): hs+=l[1:].split('!!')
            if hs: hdr=[cl(h.split('|')[-1] if '|' in re.sub(r'\[\[.*?\]\]','',h) else h) for h in hs]
            continue
        cells=[]
        for l in r.split('\n'):
            if l.startswith('|') and not l.startswith('|}') : cells+=l[1:].split('||')
        k=next((i for i,h in enumerate(hdr) if 'ERP' in h or 'leistung' in h.lower()),None)
        if k is None or len(cells)!=len(hdr):continue
        c=cells[k];c=re.sub(r'^\s*[a-z]+\s*=\s*"[^"]*"\s*(\w+="[^"]*"\s*)*\|','',c);c=cl(c);v=num(c)
        if v is None:continue
        if ' W' in c+' ' and 'kW' not in c and re.search(r'\d\s*W',c): v/=1000
        res.append((v,cl(cells[0])))
    return res
for x in o:
    w=x['w'];f=dict(fm=[],dab=[],tv=[])
    for h,t in tables(w):
        H=h.lower()
        if re.search(r'ehemal|früher|bis 20|abgeschalt|histor|vor ',H):continue
        e=[v for v,_ in erp(t)]
        if 'ukw' in H or 'analoges radio' in H or 'analoger hörf' in H or ('hörfunk' in H and 'digital' not in H): f['fm']+=e
        elif 'dab' in H or 'digitales radio' in H or 'digitaler hör' in H: f['dab']+=e
        elif 't2' in H: f['tv']+=e
    m=re.search(r'(?:Höhe[^=\n|]*|Gesamthöhe[^=\n|]*)=\s*([^\n]+)',w);hts=[float(a.replace(',','.')) for a in re.findall(r'(\d{2,3}(?:,\d+)?)',cl(m[1]))] if m else []
    d=dict(n=re.sub(r'^Sendeanlagen auf dem ','',re.sub(r'^Sender ','',x['t'])),lon=x['lon'],lat=x['lat'],fm=max(f['fm'],default=0),nfm=len(f['fm']),dab=max(f['dab'],default=0),tv=max(f['tv'],default=0),h=max([a for a in hts if a<400],default=0))
    out.append(d)
raw=subprocess.run(['pdftotext','-raw',R+'/cache/e/dwdsite.raw','-'],capture_output=True,text=True).stdout
la=[float(a.replace(',','.')) for a in re.findall(r'^(\d\d[.,]\d{5,6})N',raw,flags=re.M)];lo=[float(a.replace(',','.')) for a in re.findall(r'^(\d{1,2}[.,]\d{5,6})E',raw,flags=re.M)];nm=re.findall(r'^([A-ZÖÜ]\S+(?: \S+)?) [A-Z]{3} \d{5}',raw,flags=re.M);print(len(la),len(lo),len(nm),nm)
if __name__=='__main__':
    for d in sorted(out,key=lambda d:-d['fm']): print(d['n'],d['fm'],d['nfm'],d['dab'],d['tv'],d['h'],d['lat'] and round(d['lat'],2),end=' | ')
    import math
    osm=[]
    for e in json.load(open(R+'/cache/e/osmmast.json'))['elements']:
        c=e.get('center',e)
        try: hh=float(re.match(r'[\d.]+',e['tags']['height'])[0])
        except Exception: continue
        osm.append((c['lat'],c['lon'],hh,e['tags'].get('name','')))
    seen=set();M=[]
    for d in sorted(out,key=lambda d:-d['fm']):
        if not d['lat'] or d['n'] in seen or max(d['fm'],d['tv'])<2: continue
        seen.add(d['n']);near=[q[2] for q in osm if math.hypot((q[0]-d['lat'])*111,(q[1]-d['lon'])*71)<1.6 and q[2]<400]
        d['h']=round(max(near,default=0));d['lon']=round(d['lon'],3);d['lat']=round(d['lat'],3)
        d['n']=re.sub(r'^Fernmeldeturm |^Berlin-(?=Scholz)','',d['n']);M.append(d)
    rad=[dict(n='Borkum' if 'Borkum' in n else n,lon=round(b,3),lat=round(a,3)) for n,a,b in zip(nm,la,lo)]
    json.dump(dict(masts=M,radar=rad),open(R+'/../../assets/radio-article/masts.json','w'),ensure_ascii=False,separators=(',',':'))
    print();print(len(M),'masts;',sum(d['fm']>=99 for d in M),'with 100 kW FM;',sum(d['h']>0 for d in M),'heights');print([(d['n'],d['h']) for d in M][:70])
