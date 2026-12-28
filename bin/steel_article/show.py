"""Compact view of the notes: every citation becomes [key].  python3 show.py -> cache/n_<prefix>.md"""
import re, yaml
from pathlib import Path
H = Path(__file__).resolve().parent
for pre, f in dict(s="10_science_history", o="20_ore_coal_ironmaking", m="30_steelmaking_rolling", w="40_world_market", e="50_germany_europe", c="60_co2_hydrogen_cost", f="70_failures", h="80_early_metals", i="90_industrial_age", p="100_plant_iron", q="110_plant_steel", d="120_long_series").items():
    t = (H / f"notes/{f}.md").read_text(); body, refs = re.split(r"\n#+ Refs\s*\n", t)[0], re.split(r"\n#+ Refs\s*\n", t)[-1]; U = {}
    for ln in refs.splitlines():
        if ln.strip().startswith("- {"):
            q = yaml.safe_load(ln)[0]; U[q["url"].rstrip("/")] = str(q["key"]) + ("*" if q["status"] == "snippet" else "")
    def k(m): u = re.sub(r"[>)\],;]+$", "", m[0]).rstrip("/"); return "§" + U.get(u, "?" + u[:60]) + "§"
    body = re.sub(r"https?://[^\s|]+", k, body)
    for _ in range(3): body = re.sub(r"\[[^\[\]]*\]\(<?(§[^§]+§)>?\)?", r"\1", body)
    body = re.sub(r"\((?:[^()]|\([^()]*\))*?§(?:[^()]|\([^()]*\))*\)", lambda m: "[" + " ".join(dict.fromkeys(re.findall(r"§([^§]+)§", m[0]))) + "]", body); body = re.sub(r"§([^§]+)§[^)\]|]{0,40}\)?", r"[\1]", body)
    (H / f"cache/n_{pre}.md").write_text(re.sub(r"\n{2,}", "\n", body)); print(pre, len(t), len(body))
