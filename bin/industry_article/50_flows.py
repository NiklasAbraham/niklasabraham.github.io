"""KBA VD2 2025 (lorry freight between states, by goods), Eurostat rail, into cache/e/kba.json"""
import openpyxl,json,re
S=['BW','BY','BE','BB','HB','HH','HE','MV','NI','NW','RP','SL','SN','ST','SH','TH']
N={'Baden-Württemberg':'BW','Bayern':'BY','Berlin':'BE','Brandenburg':'BB','Bremen':'HB','Hamburg':'HH','Hessen':'HE','Mecklenburg-Vorpommern':'MV','Niedersachsen':'NI','Nordrhein-Westfalen':'NW','Rheinland-Pfalz':'RP','Saarland':'SL','Sachsen':'SN','Sachsen-Anhalt':'ST','Schleswig-Holstein':'SH','Thüringen':'TH','EU-Staaten':'EU','Drittstaaten':'XX','zusammen':'z','Insgesamt':'all','Deutschland zusammen':'DEsum','Ausland zusammen':'AUSsum'}
def num(v):
    """value, flag: 0 good, 1 in brackets = limited reliability, 2 not published"""
    s=str(v).strip()
    if s in('/','None','X','.'): return None,2
    if s=='-': return 0,0
    if s.startswith('('): return float(s.strip('()').replace('.','').replace(',','.')),1
    return float(s),0
wb=openpyxl.load_workbook('cache/e/vd2.xlsx',read_only=True)
def key(c):
    c=re.sub(r'\s+',' ',str(c or '')).strip().replace('- ','-'); return N.get(c,c)
def grab(prefix,first=True):
    out={}
    for p in '12':
        rows=list(wb[prefix+p].iter_rows(values_only=True))
        hi=next(i for i,r in enumerate(rows) if any(key(c) in('BW','RP') for c in r[2:]))
        head=[key(c) for c in rows[hi]]
        # the last three columns: abroad EU, XX, z ; then all
        for r in rows[hi+1:]:
            if r[2] is not None and 'Gewerblicher' in str(r[2]): break
            k=key(r[1])
            if k in('Deutschland','Ausland','von',''): continue
            for h,v in list(zip(head,r))[2:]:
                if v is None: continue
                if h=='z' and (k,'z') in out: h='zA'
                if h in('','None'): h='all'
                out[(k,h)]=num(v)
    return out
if __name__=='__main__':
    res={}
    for l in 'abcdefghij':
        res[l]={f'{a}>{b}':v for (a,b),v in grab('VD 2.3'+l).items()}
    json.dump(res,open('cache/e/kba.json','w'))
    print(len(res['a']))
    rows=list(wb['VD 2.2a1'].iter_rows(values_only=True))
    for r in rows[6:26]: print([str(c)[:14] if c is not None else '' for c in r])
    print([ [str(c)[:14] for c in r if c] for r in wb['Zeitreihe Tonnen'].iter_rows(min_row=3,max_row=16,values_only=True)])
    # check
    for l in 'abcdefghij': print(l,res[l].get('DEsum>all'),res[l].get('BW>BY'),res[l].get('BY>BW'),res[l].get('BW>z'),res[l].get('BW>zA'),res[l].get('BW>all'))
