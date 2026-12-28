import sys,os,json
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from c import *
C=json.load(open(ROOT+'/candidates.json'))
for g in ('history','plant'):
    l=[c for c in C if c['group']==g]
    sheet([((c['id'],f"{c['station']} #{c['rank']}"),Image.open(ROOT+'/'+c['file'])) for c in l],f'{ROOT}/sheet_{g}.png',cols=5,cw=340,ch=250)
    print(g,len(l))
