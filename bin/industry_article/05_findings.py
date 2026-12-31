"""Findings on the drawn graph (layout.json): prints the numbers used in prose/05_graph.md and the tour."""
import json,collections as C
L=json.load(open('../../assets/industry-article/layout.json')); D=json.load(open('../../assets/industry-article/graph_detail.json'))
n=len(L['ids']); T=[L['types'][t] for t in L['type']]; et=L['etypes']; nm=L['name']
adj=C.defaultdict(set); own=C.defaultdict(set); ctx={'makes','located_in','founded_in','flows_to'}
for a,b,t,v,*_ in L['e']:
  if et[t] not in ctx and '(until ' not in nm[a]+nm[b]: adj[a].add(b); adj[b].add(a)
  if et[t]=='owns' and (v or 0)>50: own[b].add(a)
  if et[t]=='subsidiary_of': own[a].add(b)
print(n,len(L['e']),C.Counter(T)); print('edges',C.Counter(et[e[2]] for e in L['e']))
seen={};comp=[]
for i in range(n):
  if i in seen or T[i] in('state','sector'): continue
  q=[i];seen[i]=1;c=[i]
  while q:
    for w in adj[q.pop()]:
      if w not in seen and T[w] not in('state','sector'): seen[w]=1;q.append(w);c.append(w)
  comp.append(c)
comp.sort(key=len,reverse=True); print('components',len(comp),[len(c) for c in comp[:6]],'single',sum(len(c)==1 for c in comp))
for k in range(4): print(k,[nm[i] for i in sorted(comp[k],key=lambda i:-len(adj[i]))[:9]],C.Counter(T[i] for i in comp[k]))
print('hubs',[(nm[i],T[i],len(adj[i])) for i in sorted(range(n),key=lambda i:-len(adj[i])) if T[i] not in('state','sector')][:14])
def chain(i,s=()): return max([[i]+chain(o,s+(i,)) for o in own[i] if o not in s and o!=i] or [[i]],key=len)
ch=sorted((chain(i) for i in range(n)),key=len,reverse=True)[:4]; print('chains',[[nm[i] for i in c] for c in ch])
for t in('owner_foundation','owner_fund','owner_family'):
  d={b for a,b,k,*_ in L['e'] if et[k]=='owns' and T[a]==t}; print(t,len(d),C.Counter(L['states'][L['state'][i]] for i in d).most_common(5))
print('fund->',[(nm[a],nm[b],v[0]) for a,b,k,*v in L['e'] if et[k]=='owns' and T[a]=='owner_fund'])
print('investors',C.Counter(nm[a] for a,b,k,*_ in L['e'] if et[k]=='invested_in').most_common(6),T[next(a for a,b,k,*_ in L['e'] if et[k]=='invested_in')])
su=[i for i in range(n) if T[i]=='startup']; print('su',C.Counter(L['states'][L['state'][i]] for i in su).most_common(6),C.Counter(D['n'][i][0] for i in su).most_common(5))
print('majority owners more than one',sum(len(own[i])>1 for i in range(n)), 'no link', sum(1 for i in range(n) if T[i] in('group','company') and not adj[i]))
si=[i for i in range(n) if T[i]=='site']; print('sites',C.Counter(L['states'][L['state'][i]] for i in si).most_common(6))
