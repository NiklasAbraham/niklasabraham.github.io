"""Builds assets/industry-article/trade.json: lorries 2025 (KBA VD2), rail 2020 and inland ships 2025 (Eurostat), commuters June 2024 (LfStat Bayern)."""
import gzip,json,importlib.util,collections,re
sp=importlib.util.spec_from_file_location('f','50_flows.py');f=importlib.util.module_from_spec(sp);sp.loader.exec_module(f)
S=f.S; wb=f.wb
def total():
    """state x state totals from the sheets with regions (2.2a..i), t in 1000 t"""
    for l in 'abc':
        for p in '12':
            n=f'VD 2.2{l}{p}'
            if n not in wb.sheetnames: continue
            rows=list(wb[n].iter_rows(values_only=True))
            hi=next(i for i,r in enumerate(rows) if any(str(c).strip()=='von' for c in r if c))
            top,sub=[f.key(c) for c in rows[hi-2]],[f.key(c) for c in rows[hi-1]]
            yield n,top,sub,rows[hi:]

def lorries():
    M={};F={};N={}
    for n,top,sub,rows in total():
        cur='';cols=[]
        for t,u in zip(top,sub):
            if t: cur=t
            cols.append((cur,u))
        rs=''
        for r in rows[2:]:
            k=f.key(r[1])
            if not k or k in('davon:','Ausland','Deutschland'): continue
            if k in S or k in('EU','XX','DEsum','AUSsum','all'): rs=k;rr='z'
            else: rr=k
            for (c,u),v in list(zip(cols,r))[2:]:
                if v is None: continue
                x=f.num(v)
                if c in S and u in('','z') and rr=='z': M[rs,c]=x
                elif c=='Deutschland' and rr=='z': M[rs,'DE']=x
                elif c=='Ausland' and rr=='z': M[rs,'EU' if u=='EU' else 'XX' if u=='XX' else 'AUS']=x
                elif c=='all' and rr=='z': M[rs,'all']=x
                N[rs+'/'+rr,c+'/'+(u or 'z')]=x
    return M,N
R={'DE1':'BW','DE2':'BY','DE3':'BE','DE4':'BB','DE5':'HB','DE6':'HH','DE7':'HE','DE8':'MV','DE9':'NI','DEA':'NW','DEB':'RP','DEC':'SL','DED':'SN','DEE':'ST','DEF':'SH','DEG':'TH'}
def rail():
    s=collections.defaultdict(float)
    for l in gzip.open('cache/e/tran_r_rago.tsv.gz','rt'):
        p=l.rstrip().split('\t');k=p[0].split(',')
        if k[-1]!='DE' or k[1]!='T' or len(k[2])!=4 or len(k[3])!=4 or k[2][:3] not in R or k[3][:3] not in R: continue
        v=p[4].split()[0]
        if v!=':': s[R[k[3][:3]],R[k[2][:3]]]+=float(v)/1000
    return dict(s)
def ship():
    s={};g=collections.defaultdict(dict)
    for l in gzip.open('cache/e/iww_go_atygofl.tsv.gz','rt'):
        p=l.rstrip().split('\t');k=p[0].split(',')
        if k[-1]!='DE' or k[4]!='THS_T' or k[2] not in R or k[3] not in R: continue
        v=p[-1].split()[0]
        if v==':': continue
        if k[1] in('TOTAL','TOT'): s[R[k[3]],R[k[2]]]=float(v)
        else: g[R[k[3]],R[k[2]]][k[1]]=float(v)
    return s,g
def commuters():
    t=open('cache/e/by24.txt').read(); t=t[t.index('1. Sozialversicherungspflichtig Beschäftigte* ) in den'):]; t=t[:t.index('am Wohnort')]
    names=['Bayern','Holstein','Hamburg','sachsen','Bremen','Westfalen','Hessen','Pfalz','Württemberg','Saarland','Berlin','Brandenburg','Vorpommern','Sachsen','Anhalt','Thüringen']
    code=['BY','SH','HH','NI','HB','NW','HE','RP','BW','SL','BE','BB','MV','SN','ST','TH']
    o={};i=0
    for l in t.split('\n'):
        q=re.match(r'^(\S+)\s{3,}(\d.*)$',l.strip())
        if q and i<16 and q[1]==names[i]:
            v=[int(re.sub(r'\s','',x)) for x in re.findall(r'\d{1,3}(?: \d{3})*(?!\d)',q[2])]
            assert len(v)==10,(l,v)
            for h,x in zip(['BY','BW','HE','NW','TH','SN','NI','rest','abroad','sum'],v): o[h,code[i]]=x
            i+=1
    assert i==16
    return o
if __name__=='__main__':
    M,N=lorries(); T=rail(); W,G=ship(); P=commuters(); K=json.load(open('cache/e/kba.json'))
    s=lambda d:{a+'>'+b:v for (a,b),v in d.items()}
    json.dump({'M':s(M),'T':s(T),'W':s(W),'P':s(P),'N':s(N)},open('cache/e/flows.json','w'))
    print('lorry pairs',len(M),'sum DE-DE',M['DEsum','DE'],'published sum',sum(M[a,b][0] or 0 for a in S for b in S),'missing',[(a,b) for a in S for b in S if M[a,b][0] is None])
    print('rail',len(T),sum(T.values()),'ship',len(W),sum(W.values()))
    tot={(a,b):(M[a,b][0] or 0)+T.get((a,b),0)+W.get((a,b),0) for a in S for b in S}
    pr={(a,b):tot[a,b]+tot[b,a] for a in S for b in S if a<b}
    for k,v in sorted(pr.items(),key=lambda x:-x[1])[:22]: print(k,round(v),'lorry',M[k][0],M[k[::-1]][0],'rail',round(T.get(k,0)),round(T.get(k[::-1],0)),'ship',W.get(k),W.get(k[::-1]))
    print('within share', sum(tot[a,a] for a in S)/sum(tot.values()))
    for a in S: print(a,'within',round(tot[a,a]),'out',round(sum(tot[a,b] for b in S if b!=a)),'in',round(sum(tot[b,a] for b in S if b!=a)),'| lorry only out/in',round(sum(M[a,b][0] or 0 for b in S if b!=a)),round(sum(M[b,a][0] or 0 for b in S if b!=a)),'foreign',M[a,'AUS'],M['AUSsum',a])
    json.dump(sorted(set(k[0] for k in N)),open('/tmp/n.json','w'))

    # ---- file for the page: goods = lorry matrices by kind of goods, [value | null], brackets kept as a list of pairs
    code={'all':M,**{l:{tuple(k.split('>')):v for k,v in K[l].items()} for l in 'abcdefghij'}}
    mat=lambda d:[[(d.get((a,b)) or [None,2])[0] for b in S] for a in S]
    weak=lambda d:[[1 if (d.get((a,b)) or [None,2])[1]==1 else 0 for b in S] for a in S]
    ab=[l for l in open('cache/e/by12.txt').read().split('Ausfuhr nach deutschen Bundesländern 2025')[-1].split('\n')]
    def exps(t):
        o={}
        for l in t:
            q=re.match(r'^\s+\d+\.\s+(\S+)\s+([\d.]+)\s+(-?[\d,]+)',l)
            if q and q[1] in f.N and f.N[q[1]] in S and f.N[q[1]] not in o: o[f.N[q[1]]]=[int(q[2].replace('.','')),float(q[3].replace(',','.'))]
        return o
    e25=exps(ab); t26=open('cache/e/a26.txt').read(); i=t26.rindex('Ausfuhr* nach deutschen Bundesl'); e26=exps(t26[i:].split('\n'))
    i25=exps(open('cache/e/by12.txt').read().split('Einfuhr* nach deutschen Bundesl')[-1].split('\n'))
    assert len(e25)==len(e26)==len(i25)==16,(len(e25),len(e26),len(i25))
    reg={a+'>'+b:v[0] for (a,b),v in N.items() if a[:2] in('BW','BY') and b[:2] in('BW','BY') and a[2]=='/' and b[2]=='/' and not a.endswith('/z') and not b.endswith('/z')}
    names={v:k for k,v in f.N.items() if v in S}
    out={'S':S,'names':names,'lorry':{k:mat(d) for k,d in code.items()},'weak':{k:weak(d) for k,d in code.items()},
      'rail':[[round(T.get((a,b),0)) for b in S] for a in S],'ship':[[round(W.get((a,b),0)) for b in S] for a in S],
      'people':{a:[P.get((a,b)) for b in S] for a in S if (a,'BY') in P},'peopleSum':{b:P['sum',b] for b in S},
      'exp25':e25,'exp26':e26,'imp25':i25,'regions':reg,'foreign':{a:[M[a,'AUS'][0],M['AUSsum',a][0]] for a in S}}
    json.dump(out,open('../../assets/industry-article/trade.json','w'),separators=(',',':'),ensure_ascii=False)
    print(e25,e26['HE'],i25['NW'])
