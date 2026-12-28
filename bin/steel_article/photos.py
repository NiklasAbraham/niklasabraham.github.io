#!/usr/bin/env python3
"""Chosen photographs -> assets/steel-article/photos/<id>.webp + _data/steel_article/photos.yml (author, licence, address: the credit line under
every photograph comes from here). Originals and their licences: photos/candidates.json (from Wikimedia Commons, by photos/tools/).
python3 photos.py [id ...]   CUT: crop as fractions left, top, right, bottom. ALT and BY override the text of the candidate."""
import json, sys, yaml
from pathlib import Path
from PIL import Image
H = Path(__file__).resolve().parent; R = H.parents[1]; P = H / "photos"; OUT = R / "assets/steel-article/photos"; OUT.mkdir(parents=True, exist_ok=True)
PICK = """010_old_copper_tools 040_oxhide_ingot 050_houmuwu_ding 060_tutankhamun_iron_dagger 070_iron_bloom 075_bloomery_experiment 080_delhi_iron_pillar 095_hamon_edge
100_tatara_woodcut 102_tamahagane 105_cangzhou_lion 130_charcoal_blast_furnace_sweden 160_coalbrookdale_by_night 165_iron_bridge 180_agricola_rennwerk
190_midvale_crucible_shop 200_puddling_furnace_drawing 211_turrach_bessemer 220_open_hearth_tapping 230_menzel_eisenwalzwerk 320_coking_plant_quench_steam 330_coke_oven_glow 410_hot_stoves_duisburg 420_tuyeres
431_torpedo_wagon_train 460_hkm_310 500_arc_furnace_georgsmarienhuette 502_electric_furnace_pour 520_scrap_yard_port 540_hbi 600_caster_model 700_roughing_stand_witten 750_coil_train_schwelgern
440_cast_house_dabrowa 450_converter_charging_duisburg 720_rod_mill_allevard 760_galvanising_line_bochum 800_port_talbot_works d_glow d_ignition d_castru""".split()
CUT = {"500_arc_furnace_georgsmarienhuette": (0, 0, 1, 1), "410_hot_stoves_duisburg": (0, 0.03, 1, 0.75), "420_tuyeres": (0.02, 0, 0.98, 1), "750_coil_train_schwelgern": (0, 0.1, 1, 1), "060_tutankhamun_iron_dagger": (0.04, 0.02, 0.97, 0.98), "075_bloomery_experiment": (0, 0.16, 1, 0.94), "180_agricola_rennwerk": (0, 0, 1, 1), "220_open_hearth_tapping": (0, 0, 1, 0.98), "102_tamahagane": (0.2, 0, 0.88, 0.72)}
BY = {"030_nebra_sky_disc": "Anagoria", "190_midvale_crucible_shop": "Unknown photographer", "200_puddling_furnace_drawing": "Unknown engraver", "100_tatara_woodcut": "Redrawn by A. Ledebur", "520_scrap_yard_port": "Pjt56", "600_caster_model": "Rama", "330_coke_oven_glow": "Velela", "450_converter_charging_duisburg": "Katpatuka"}
CCURL = {"CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/", "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/", "CC0": "https://creativecommons.org/publicdomain/zero/1.0/"}; MAX = 1400
if __name__ == "__main__":
    C = {x["id"]: x for x in json.loads((P / "candidates.json").read_text())}
    for x in json.loads((H / "walk/d_footage/credits.json").read_text()):  # three more found by the builder of the real-footage walk: ids d_<file>
        n = "d_" + Path(x["file"]).stem; C.setdefault(n, dict(x, id=n, file="../walk/d_footage/" + x["file"], page=x["file_page"], licence_url=x.get("licence_url") or CCURL.get(x["licence"], ""))); f = R / "_data/steel_article/photos.yml"; out = {}
    for i in PICK:
        x = C[i]; w = OUT / f"{i}.webp"; cut = CUT.get(i)
        if not w.exists() or i in sys.argv[1:]:
            im = Image.open(P / x["file"]).convert("RGB")
            if cut: im = im.crop(tuple(int(a * b) for a, b in zip(cut, (im.width, im.height) * 2)))
            im.thumbnail((MAX, MAX), Image.LANCZOS); im.save(w, quality=78, method=6)
        with Image.open(w) as im: W, Hh = im.size
        by = BY.get(i, x["author"].split("---")[0].strip()); assert by, i; lic = x["licence"]
        out[i] = dict(w=W, h=Hh, ar=round(W / Hh, 3), by=by, lic="public domain" if lic == "Public domain" else lic, lurl=x["licence_url"].replace("http://", "https://") if lic.startswith("CC") else None, page=x["page"], cut=bool(cut and cut != (0, 0, 1, 1)) or i.startswith("d_"), alt=x["seen"].split(". ")[0].rstrip(".") + ".")
    f.write_text("# written by bin/steel_article/photos.py\n" + yaml.safe_dump(out, allow_unicode=True, sort_keys=False, width=1000)); print(len(out), "photos,", sum(p.stat().st_size for p in OUT.glob("*.webp")) // 1024, "KB")
