# German legal entities of the GLEIF golden copy and their accounting parents -> cache/gleif_de.csv, gleif_rel.csv, a_gleif_stats.json
import csv,zipfile,io,json,collections
Z='cache/gleif/'
def rows(f):
    z=zipfile.ZipFile(Z+f); return csv.DictReader(io.TextIOWrapper(z.open(z.namelist()[0]),'utf-8'))
rel=[];need=set()
for r in rows('rr.zip'):
    t=r['Relationship.RelationshipType']
    if 'CONSOLIDATED' in t and r['Relationship.RelationshipStatus']=='ACTIVE':
        rel.append((r['Relationship.StartNode.NodeID'],r['Relationship.EndNode.NodeID'],'direct' if 'DIRECTLY' in t else 'ultimate'))
for a,b,_ in rel: need|={a,b}
de={};oth={};st=collections.Counter();n=collections.Counter()
for r in rows('lei2.zip'):
    c=r['Entity.LegalAddress.Country']; l=r['LEI']
    if c!='DE' and l not in need: continue
    t=(l,r['Entity.LegalName'],c,r['Entity.LegalAddress.Region'],r['Entity.LegalAddress.City'],r['Entity.EntityCategory'],r['Entity.EntityStatus'],r['Entity.RegistrationAuthority.RegistrationAuthorityEntityID'],r['Registration.RegistrationStatus'])
    if c=='DE':
        de[l]=t; n['de_all']+=1; n['de_active']+=t[6]=='ACTIVE'
        if t[6]=='ACTIVE': n['cat_'+t[5]]+=1; n['reg_'+t[8]]+=1; st[t[3]]+=t[5]=='GENERAL'
    else: oth[l]=t
rel=[x for x in rel if x[0] in de or x[1] in de]
use={a for x in rel for a in x[:2]}
w=csv.writer(open('cache/gleif_de.csv','w')); w.writerow('lei,name,country,region,city,category,status,regno,renewal'.split(',')); w.writerows(list(de.values())+[oth[l] for l in use if l in oth])
w=csv.writer(open('cache/gleif_rel.csv','w')); w.writerow(['child','parent','kind']); w.writerows(rel)
act=lambda l: l in de and de[l][6]=='ACTIVE'
n['rel_direct_dechild']=sum(1 for a,b,k in rel if k=='direct' and act(a)); n['rel_ult_dechild']=sum(1 for a,b,k in rel if k=='ultimate' and act(a))
n['de_with_any_parent']=len({a for a,b,k in rel if act(a)}); n['ult_abroad']=sum(1 for a,b,k in rel if k=='ultimate' and act(a) and b not in de)
top=collections.Counter(b for a,b,k in rel if k=='ultimate' and act(a)).most_common(15)
ctry=collections.Counter(oth[b][2] for a,b,k in rel if k=='ultimate' and act(a) and b in oth).most_common(12)
nm=lambda l:(de.get(l) or oth.get(l) or ['',l])[1]
json.dump(dict(n=n,states=st,top=[(nm(l),c) for l,c in top],countries=ctry),open('cache/gleif_stats.json','w'),ensure_ascii=False,indent=0)
print(open('cache/gleif_stats.json').read())
