import sys,json,time,re,html,urllib.request,urllib.parse,os,io
from PIL import Image,ImageDraw,ImageFont
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
API="https://commons.wikimedia.org/w/api.php"
UA={"User-Agent":"article-image-research/1.0 (python urllib)"}
def get(url,tries=6):
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url,headers=UA),timeout=60) as r:
                d=r.read()
            time.sleep(1.0); return d
        except urllib.error.HTTPError as e:
            if e.code in(429,503):
                w=int(e.headers.get('Retry-After') or 0) or 10*(i+1); print('backoff',w,file=sys.stderr); time.sleep(min(w,90))
            else: raise
        except Exception as e:
            print('err',e,file=sys.stderr); time.sleep(5)
    raise RuntimeError('gave up '+url)
def api(**p):
    p.update(format='json',action='query')
    url=p.pop('_api',API)
    for i in range(3):
        d=json.loads(get(url+'?'+urllib.parse.urlencode(p)))
        if 'error' not in d: return d
        print('api',d['error']['code'],file=sys.stderr); time.sleep(5+5*i)
    return {}
def clean(s): return re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',s or ''))).strip()
def info(pages):
    out=[]
    for p in pages:
        if 'imageinfo' not in p: continue
        ii=p['imageinfo'][0]; m=ii.get('extmetadata',{})
        g=lambda k:clean(m.get(k,{}).get('value',''))
        out.append(dict(t=p['title'],idx=p.get('index',0),w=ii['width'],h=ii['height'],thumb=ii.get('thumburl'),url=ii['url'],page=ii['descriptionurl'],
          lic=g('LicenseShortName'),licurl=g('LicenseUrl'),author=g('Artist'),date=g('DateTimeOriginal'),desc=g('ImageDescription'),mime=ii.get('mime'),restr=g('Restrictions'),credit=g('Credit')))
    return out
IIP=dict(prop='imageinfo',iiprop='url|size|extmetadata|mime')
def ok(l):
    l=l.lower(); return (l.startswith('cc by') and 'nc' not in l and 'nd' not in l) or l.startswith('cc0') or 'public domain' in l or l.startswith('pd') or l=='no restrictions'
def search(q,n=14,minw=1500):
    if q.startswith('cat:'):
        d=api(generator='categorymembers',gcmtitle='Category:'+q[4:],gcmtype='file',gcmlimit=50,iiurlwidth=330,**IIP)
    elif q.startswith('sub:'):
        d=api(list='categorymembers',cmtitle='Category:'+q[4:],cmtype='subcat',cmlimit=80)
        print('  subcats:',' | '.join(c['title'][9:] for c in d.get('query',{}).get('categorymembers',[]))); return []
    elif q.startswith('wp:'):
        lang,t=('en',q[3:]) if q[5:6]!=':' else (q[3:5],q[6:])
        d=api(_api=f'https://{lang}.wikipedia.org/w/api.php',generator='images',titles=t,redirects=1,gimlimit=80,iiurlwidth=330,**IIP)
    else:
        d=api(generator='search',gsrsearch=q+' filetype:bitmap',gsrnamespace=6,gsrlimit=40,iiurlwidth=330,**IIP)
    r=sorted(info(d.get('query',{}).get('pages',{}).values()),key=lambda x:x['idx'])
    return [x for x in r if x['w']>=minw and ok(x['lic'])][:n]
def font(s):
    try: return ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',s)
    except: return ImageFont.load_default()
def sheet(items,path,cols=5,cw=300,ch=220):
    rows=(len(items)+cols-1)//cols
    S=Image.new('RGB',(cols*cw,rows*(ch+34)),'white'); d=ImageDraw.Draw(S); f=font(12)
    for i,(label,im) in enumerate(items):
        x,y=(i%cols)*cw,(i//cols)*(ch+34)
        if im:
            im=im.convert('RGB'); im.thumbnail((cw-6,ch-4)); S.paste(im,(x+3,y+2))
        d.text((x+4,y+ch),label[0],fill='black',font=f); d.text((x+4,y+ch+15),label[1],fill='gray',font=f)
    S.save(path)
