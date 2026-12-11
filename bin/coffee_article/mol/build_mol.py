#!/usr/bin/env python3
"""Molecules for the coffee post's 3D figures -> assets/coffee-article/mol.json

    python3 bin/coffee_article/mol/build_mol.py

- Small molecules: PubChem 3D conformers (SDF, with hydrogens and bond orders), fetched once with curl into this folder
  (caffeine 2519, adenosine 60961, theobromine 5429, paraxanthine 4687, theophylline 2153, trigonelline 5570,
  chlorogenic acid 1794427, 2-furfurylthiol 7363, xanthosine 64959, sucrose 5988).
- Receptor: the human adenosine A2A receptor with caffeine (PDB 5MZP, Cheng et al. 2017, Structure 25:1275, 2.1 A,
  altloc A of the two caffeine poses) and with adenosine (PDB 2YDO, Lebon et al. 2011, Nature 474:521). 2YDO is
  superposed on 5MZP by the C-alpha atoms of the receptor residues both contain (Kabsch). The BRIL fusion (1001-1106)
  and everything outside residues 1-317 are dropped. Pocket = residues with any heavy atom within 4.5 A of either ligand.
- Every molecule is centred; the purine of caffeine is superposed on the adenine of adenosine for the overlay view.
"""
import json, pathlib
import numpy as np

HERE = pathlib.Path(__file__).resolve().parent
OUT = HERE.parents[2] / "assets/coffee-article/mol.json"
EL = {"C", "N", "O", "S", "H", "P"}


def sdf(name):
    L = open(HERE / f"{name}.sdf").read().splitlines()
    na, nb = int(L[3][:3]), int(L[3][3:6])
    at = [[L[4 + i][31:34].strip(), *[float(L[4 + i][k:k + 10]) for k in (0, 10, 20)]] for i in range(na)]
    bd = [[int(L[4 + na + j][:3]) - 1, int(L[4 + na + j][3:6]) - 1, int(L[4 + na + j][6:9])] for j in range(nb)]
    return at, bd


def kabsch(P, Q):
    """R, t with R @ p + t ~ q."""
    pc, qc = P.mean(0), Q.mean(0)
    H = (P - pc).T @ (Q - qc)
    U, S, Vt = np.linalg.svd(H)
    d = np.sign(np.linalg.det(Vt.T @ U.T))
    R = Vt.T @ np.diag([1, 1, d]) @ U.T
    return R, qc - R @ pc


def purine(at, bd):
    """Indices of the purine ring atoms in the order N1 C2 N3 C4 C5 C6 N7 C8 N9 (found from the graph)."""
    heavy = [i for i, a in enumerate(at) if a[0] != "H"]
    nb = {i: set() for i in range(len(at))}
    for a, b, _ in bd:
        nb[a].add(b); nb[b].add(a)
    rings = []
    def walk(path, n):
        cur = path[-1]
        for x in nb[cur]:
            if at[x][0] == "H":
                continue
            if len(path) == n and x == path[0]:
                rings.append(path[:])
            elif x not in path and len(path) < n:
                walk(path + [x], n)
    for s in heavy:
        for n in (5, 6):
            walk([s], n)
    r5 = {frozenset(r) for r in rings if len(r) == 5}
    r6 = {frozenset(r) for r in rings if len(r) == 6}
    for a in r5:
        for b in r6:
            sh = a & b
            if len(sh) == 2:
                s1, s2 = list(sh)
                # C5's six-ring neighbour outside the shared bond is a carbon (C6), C4's is N3
                def nb6(s): return [x for x in nb[s] if x in b and x not in sh][0]
                c4, c5 = (s1, s2) if at[nb6(s1)][0] == "N" else (s2, s1)
                n3, c6 = nb6(c4), nb6(c5)
                c2 = [x for x in nb[n3] if x in b and x != c4][0]
                n1 = [x for x in nb[c2] if x in b and x != n3][0]
                n9 = [x for x in nb[c4] if x in a and x != c5][0]
                n7 = [x for x in nb[c5] if x in a and x != c4][0]
                c8 = [x for x in nb[n9] if x in a and x != c4][0]
                return [n1, c2, n3, c4, c5, c6, n7, c8, n9]
    return None


mols = {}
for name in ["caffeine", "adenosine", "theobromine", "paraxanthine", "theophylline", "trigonelline", "chlorogenic",
             "furfurylthiol", "xanthosine", "sucrose"]:
    at, bd = sdf(name)
    X = np.array([a[1:] for a in at])
    X -= X[[i for i, a in enumerate(at) if a[0] != "H"]].mean(0)
    mols[name] = dict(at=[[a[0], *map(lambda v: round(float(v), 3), x)] for a, x in zip(at, X)], bd=bd, pu=purine(at, bd))

# put adenosine and every methylxanthine into caffeine's frame by their purine atoms
ref = np.array([mols["caffeine"]["at"][i][1:] for i in mols["caffeine"]["pu"]])
for name, m in mols.items():
    if m["pu"] and name != "caffeine":
        P = np.array([m["at"][i][1:] for i in m["pu"]])
        R, t = kabsch(P, ref)
        m["at"] = [[a[0], *[round(float(v), 3) for v in R @ np.array(a[1:]) + t]] for a in m["at"]]


# ------------------------------------------------------------------ receptor
def pdb(path, lig, alt="A"):
    prot, L = {}, []
    for l in open(HERE / path):
        if l[:6] not in ("ATOM  ", "HETATM"):
            continue
        if l[16] not in (" ", alt):
            continue
        el = l[76:78].strip() or l[12:14].strip()[0]
        if el == "H":
            continue
        xyz = [float(l[30:38]), float(l[38:46]), float(l[46:54])]
        rn, ch, num = l[17:20], l[21], int(l[22:26])
        if l[:6] == "ATOM  " and ch == "A" and 1 <= num <= 317:
            prot.setdefault(num, dict(rn=rn, at={}))["at"][l[12:16].strip()] = (el, xyz)
        elif l[:6] == "HETATM" and rn == lig and ch == "A" and not L or (l[:6] == "HETATM" and rn == lig and L and num == L[0][4]):
            L.append((l[12:16].strip(), el, xyz, rn, num))
    return prot, L


p1, cff = pdb("5MZP.pdb", "CFF")
p2, adn = pdb("2YDO.pdb", "ADN")
common = [n for n in p1 if n in p2 and "CA" in p1[n]["at"] and "CA" in p2[n]["at"]]
R, t = kabsch(np.array([p2[n]["at"]["CA"][1] for n in common]), np.array([p1[n]["at"]["CA"][1] for n in common]))
for n in p2:
    for k, (el, x) in p2[n]["at"].items():
        p2[n]["at"][k] = (el, list(R @ np.array(x) + t))
adn = [(a, el, list(R @ np.array(x) + t), rn, num) for a, el, x, rn, num in adn]
rms = np.sqrt(np.mean([np.sum((np.array(p1[n]["at"]["CA"][1]) - np.array(p2[n]["at"]["CA"][1])) ** 2) for n in common]))
center = np.array([x for _, _, x, _, _ in cff]).mean(0)


def near(prot, L, cut=4.5):
    out = set()
    LX = np.array([x for _, _, x, _, _ in L])
    for n, r in prot.items():
        X = np.array([x for _, x in r["at"].values()])
        if (np.linalg.norm(X[:, None] - LX[None], axis=2) < cut).any():
            out.add(n)
    return out


def bonds_by_distance(X, els):
    X = np.array(X)
    D = np.linalg.norm(X[:, None] - X[None], axis=2)
    lim = 1.9
    return [[i, j, 1] for i in range(len(X)) for j in range(i + 1, len(X)) if D[i, j] < (2.0 if "S" in (els[i], els[j]) else lim)]


def res_json(r, n):
    names = list(r["at"])
    X = [list(np.round(np.array(r["at"][k][1]) - center, 3)) for k in names]
    els = [r["at"][k][0] for k in names]
    return dict(n=n, rn=r["rn"].title(), an=names, at=[[e, *x] for e, x in zip(els, X)], bd=bonds_by_distance(X, els))


def lig_json(L):
    X = [list(np.round(np.array(x) - center, 3)) for _, _, x, _, _ in L]
    els = [el for _, el, _, _, _ in L]
    return dict(an=[a for a, *_ in L], at=[[e, *x] for e, x in zip(els, X)], bd=bonds_by_distance(X, els))


pocket = sorted(near(p1, cff) | near(p2, adn))
ca1 = [[n, *list(np.round(np.array(p1[n]["at"]["CA"][1]) - center, 2))] for n in sorted(p1) if "CA" in p1[n]["at"]]


def hbonds(prot, L, pocket):
    out = []
    for n in pocket:
        for k, (el, x) in prot[n]["at"].items():
            if el not in "NO":
                continue
            for a, e2, y, _, _ in L:
                if e2 in "NO":
                    d = float(np.linalg.norm(np.array(x) - np.array(y)))
                    if d < 3.4:
                        out.append([n, k, a, round(d, 2)])
    return out


rec = dict(ca=ca1, pocket={"cff": [res_json(p1[n], n) for n in pocket if n in p1], "adn": [res_json(p2[n], n) for n in pocket if n in p2]},
           cff=lig_json(cff), adn=lig_json(adn), hb={"cff": hbonds(p1, cff, pocket), "adn": hbonds(p2, adn, pocket)},
           rms=round(float(rms), 2))
json.dump(dict(mols=mols, rec=rec), open(OUT, "w"), separators=(",", ":"))
print("pocket", pocket)
print("CA rmsd 2YDO->5MZP", round(float(rms), 2), "over", len(common))
print("H-bonds caffeine", rec["hb"]["cff"])
print("H-bonds adenosine", rec["hb"]["adn"])
print({k: (len(v["at"]), v["pu"]) for k, v in mols.items()})
print(OUT, OUT.stat().st_size // 1024, "kB")
