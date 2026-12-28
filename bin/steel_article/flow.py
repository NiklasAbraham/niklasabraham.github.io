#!/usr/bin/env python3
"""One tonne of cast steel in the IEAGHG reference mill (notes/100_plant_iron.md, section G): notes/data/sankey_{mass,energy}_1t_steel.csv, summed into
readable flows -> assets/steel-article/flow.json, drawn by the figure `flow` in assets/js/steel-figs.js. Internal returns are drawn as an end point, so nothing runs in a circle."""
import csv, json
from pathlib import Path
H = Path(__file__).resolve().parent; D = H / "notes/data"
def table(f, col): return [(r["from"], r["to"], float(r[col])) for r in csv.DictReader(open(D / f))]
M, E = table("sankey_mass_1t_steel.csv", "tonnes"), table("sankey_energy_1t_steel.csv", "GJ")
def s(T, a, b): a, b = a.split("|"), b.split("|"); v = sum(x for p, q, x in T if (p in a or a == ["*"]) and (q in b or b == ["*"])); assert v > 0, (a, b); return v
m = lambda a, b: round(1000 * s(M, a, b), 1); e = lambda a, b: round(s(E, a, b), 3)
BF, CV = "BF and screens", "BOF|Desulphurisation"
ret = m("Rolling scale return|Caster|BF and screens|Desulphurisation|BOF", "Sinter"); hm = m(BF, "Desulphurisation")
mass = dict(unit="kg", nodes={  # id: label, column, colour, sentence
 "coal": ["coking coal", 0, "coal", ""], "fines": ["ore powder", 0, "ore", ""], "flux": ["limestone and other rock", 0, "flux", ""], "ret": ["dust, scale and slag, used again", 0, "slag", ""], "lump": ["lump ore and pellets", 0, "ore", ""], "pci": ["powdered coal", 0, "coal", ""], "scrap": ["scrap", 0, "scrap", ""], "lime": ["lime and coolants", 0, "flux", ""],
 "blast": ["hot blast", 0, "gas", ""], "oxy": ["oxygen", 0, "gas", ""],
 "coke": ["coke ovens", 1, "unit", "bake coal without air. About a fifth of its weight leaves as gas and tar."], "sinter": ["sinter strand", 1, "unit", "bakes ore powder, coke dust and limestone into a cake. It also eats most of the dust and scale of the works."],
 "bf": ["blast furnace", 2, "unit", "takes one and a half tonnes of sinter, lump ore and pellets with almost half a tonne of coke and coal, and gives 943 kg of liquid iron."], "conv": ["converter", 3, "unit", "burns the carbon out of the iron and melts scrap with the heat."], "cast": ["ladle and caster", 4, "unit", "adjust the steel and freeze it. About 4 % goes back as cut ends, scale and remains in the ladle."],
 "slab": ["steel slab", 5, "steel", ""], "slag": ["slag", 5, "slag", ""], "back": ["back into the works", 5, "scrap", ""], "gas": ["gas to burn", 5, "gas", ""]},
 links=[["coal", "coke", m("Hard coking coal|Semi-soft coking coal", "Coke plant"), "coal"], ["fines", "sinter", m("Ore fines", "Sinter"), "ore"], ["flux", "sinter", m("Limestone|Quartzite|Olivine|Burnt lime", "Sinter"), "flux"], ["ret", "sinter", ret, "slag"],
  ["coke", "sinter", m("Coke plant", "Sinter"), "coal"], ["coke", "bf", m("Coke plant", BF), "coal"], ["sinter", "bf", m("Sinter", BF), "ore"], ["lump", "bf", m("Lump ore|Pellets", BF), "ore"], ["pci", "bf", m("PCI coal", BF), "coal"], ["flux", "bf", m("Limestone|Quartzite", BF), "flux"],
  ["bf", "conv", hm, "iron"], ["bf", "slag", m(BF, "Granulated slag dry"), "slag"], ["scrap", "conv", m("Purchased scrap|Home scrap", "BOF"), "scrap"], ["lime", "conv", m("Burnt lime|Burnt dolomite|Pellets", "BOF"), "flux"],
  ["conv", "cast", m("BOF", "Ladle"), "steel"], ["conv", "slag", m("BOF", "BOF slag sold|BOF slag landfill"), "slag"], ["conv", "back", m("BOF|Desulphurisation", "Sinter"), "slag"], ["bf", "back", m(BF, "Sinter"), "slag"], ["cast", "slab", m("Caster", "Crude steel slab"), "steel"], ["cast", "back", m("Caster|Ladle", "Home scrap") + m("Caster", "Sinter"), "scrap"]],
 gases=[["blast", "bf", m("Hot blast", BF), "gas"], ["oxy", "conv", m("Oxygen", "BOF"), "gas"], ["bf", "gas", m(BF, "Clean BF gas"), "gas"], ["conv", "gas", m("BOF", "Recovered converter gas"), "gas"], ["coke", "gas", m("Coke plant", "COG to underfiring|COG to flare|COG to other users"), "gas"]])
el = e("Generation", "Electricity bus"); pw = e("Export BFG main|Steelmaking|Natural gas", "Generation"); ng = e("Natural gas", "Generation"); cog = e("Coke plant", "COG main"); bfg = e("Ironmaking", "Export BFG main"); ldg = e("Steelmaking", "Generation|Steam main"); coal = e("Hard coking coal|Semi-soft coking coal", "Coke plant"); pci = e("PCI coal", "Ironmaking")
co = e("Coke plant", "Ironmaking"); br = e("Coke plant", "Sinter"); by = e("Coke plant", "Tar including naphthalene|BTX|Sulphur"); net = cog + bfg + ldg
energy = dict(unit="GJ", nodes={"coal": ["coking coal", 0, "coal", ""], "pci": ["powdered coal", 0, "coal", ""], "ng": ["natural gas", 0, "flux", ""],
 "coke": ["coke ovens", 1, "unit", "pass on nine tenths of the energy of the coal as coke, gas and tar."], "iron": ["blast furnace, converter", 2, "unit", "use up half of all the energy, a good part of it to tear oxygen from ore. Three tenths of what they take leave again as gas."],
 "net": ["gas and steam mains", 3, "unit", "collect the gas of the coke ovens, the blast furnace and the converter: three tenths of the energy that came in as fuel."], "power": ["power station", 4, "unit", "burns the weak gases that nobody else wants, topped up with natural gas, and turns about a third of the energy into electricity."],
 "use": ["used in iron and steel making", 5, "iron", ""], "sint": ["used in the sinter strand", 5, "ore", ""], "heat": ["heat for ovens and the rolling mill", 5, "gas", ""], "el": ["electricity", 5, "blue", ""], "pl": ["lost in the power station", 5, "slag", ""], "by": ["tar, benzene, sulphur for sale", 5, "coal", ""], "cl": ["lost at the coke ovens", 5, "slag", ""]},
 links=[["coal", "coke", coal, "coal"], ["pci", "iron", pci, "coal"], ["coke", "iron", co, "coal"], ["coke", "sint", br, "coal"], ["coke", "net", cog, "gas"], ["coke", "by", by, "coal"], ["coke", "cl", coal - co - br - by - cog, "slag"], ["iron", "use", co + pci - bfg - ldg, "iron"], ["iron", "net", bfg + ldg, "gas"],
  ["net", "power", pw - ng, "gas"], ["ng", "power", ng, "flux"], ["net", "heat", net - (pw - ng), "gas"], ["power", "el", el, "blue"], ["power", "pl", pw - el, "slag"]], gases=[])
for v in (energy,):
    for l in v["links"]: l[2] = round(l[2], 2)
inn = sum(l[2] for l in energy["links"] if l[0] in ("coal", "pci", "ng")); out = sum(l[2] for l in energy["links"] if energy["nodes"][l[1]][1] == 5); assert abs(inn - out) < 0.05 and abs(inn - 21.066) < 0.02, (inn, out)
json.dump(dict(mass=mass, energy=energy), open(H.parents[1] / "assets/steel-article/flow.json", "w"), ensure_ascii=False, separators=(",", ":"))
for k, v in dict(mass=mass, energy=energy).items(): print(k, *(f"{a}>{b} {x}" for a, b, x, _ in v["links"] + v["gases"]), sep="\n  ")
