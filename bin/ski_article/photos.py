#!/usr/bin/env python3
"""Chosen photographs -> assets/ski-article/photos/<id>.webp + _data/ski_article/photos.yml (author, licence, address: the credit line under every photograph).
Originals and licences: photos/candidates.json (Wikimedia Commons, by photos/fetch.py).   python3 photos.py [id ...]"""
import html, json, re, sys, yaml
from pathlib import Path
from PIL import Image
H = Path(__file__).resolve().parent; R = H.parents[1]; P = H / "photos"; OUT = R / "assets/ski-article/photos"; OUT.mkdir(parents=True, exist_ok=True)
ALT = dict(  # id: what is seen
    gl_00="A broad glacier with dark stripes curving away between mountains, seen across a white snow field", gl_01="A steep glacier broken into towers and cracks above a green slope, in an old coloured print",
    cr_00="A six-armed snow crystal with a six-sided centre and feathered arms on a blue ground", cr_01="A six-armed star whose arms are thick with frozen droplets", cr_02="A stepped, cup-shaped crystal, left under the light microscope, right under the electron microscope",
    measured_00="Satellite picture of northern Japan: the western half white with snow under clouds from the sea, the eastern plains bare and brown", measured_01="A wooden inn and parked cars deep in snow", measured_02="A broad, very steep ski run between fences, seen from below", measured_03="A yellow cabin above a snowy forest",
    speed_00="A racer in the air beside a dark rock, against a deep blue sky", speed_01="A racer pushing out of the start hut in front of a snowy rock face", speed_02="Spectators below the last steep slope of a race course with red nets", speed_03="Several ski jumping hills on a wooded mountainside in winter", body_00="Five pairs of ski bindings from different decades, mounted on boards",
    matterhorn_00="The Matterhorn above the roofs and meadows of Zermatt", glarus_00="Jagged peaks with a sharp line between pale rock below and dark rock above, and a hole through the pale rock", dolomites_03="Pale rock towers with level layers above green meadows", aletsch_00="A wide glacier between snowy peaks from the air",
    op_03="A snow groomer with its lights on, working on a slope after dark", op_08="Fine parallel ribs in groomed snow", op_07="A blue shaft covered with rows of steel teeth", op_05="An old red snow vehicle with wide tracks", op_10="A white fleece over a heap of snow on a stony slope", gazex_00="A bent steel pipe standing on a snowy mountain slope", wyssen_00="An open steel box with orange explosive charges hanging in it",
    grip_01="The grip of a lift on the rope seen from below, with two strong coil springs", lift_02="A set of small wheels carrying a steel rope", lift_09="A person on a single chair high above a mountain valley, black and white", crystal_08="A six-armed snow crystal under the electron microscope", crystal_05="A six-sided ice column with a plate at each end", bentley_00="Twelve snow crystals of different shapes on a black ground",
    gun_01="View into the tube of a snow gun: a fan, and rings of small nozzles around the rim", lance_01="A tall thin pole spraying a cloud of snow over a heap", gun_07="Bundles of pipes beside an open trench on a green meadow", pump_00="A steel door under a sign that reads Europas erste Gross-Schneeanlage 1978", reservoir_01="A small lake with a path around it on a wooded mountain slope below a chairlift", abandoned_01="A rusting lift station overgrown by trees",
    ski_07="Three figures on skis carved into rock", old_00="A pair of narrow wooden skis, crossed", old_04="A laminated wooden ski with a metal toe binding", ski_00="A pair of black skis with bindings", fab_00="Shelves full of thin wooden ski cores", fab_01="Wax melting on a hot iron above a ski", race_00="A skier in the 1950s leaning into a turn with long skis in black and white", race_02="A racer tipped far over beside a slalom gate", gs_00="A racer low over the snow in a giant slalom turn")
CUT = {"gl_01": (.02, .03, .97, .93), "fab_01": (0, .06, 1, .84), "gs_00": (.14, .3, .8, .74)}; BY = {"gl_00": "Falk2", "gl_01": "Photochrom Print Collection, Library of Congress", "reservoir_01": "Mateus2019", "dolomites_03": "Ximonic (Simo Räsänen)", "gazex_00": "Sergei Kazantsev", "op_05": "Roland Zumbühl / Picswiss", "ski_00": "Richard Allen, Vintage Ski World", "lift_09": "Sammlung Risch-Lau, Vorarlberger Landesbibliothek", "race_02": "Arthur Mouratidis, edited by Waugsberg", "crystal_08": "Electron Microscopy Unit, USDA Beltsville", "crystal_05": "Electron Microscopy Unit, USDA Beltsville", "op_04": "Valentin Dietrich"}; MAX = 1400
if __name__ == "__main__":
    C = {x["id"]: x for x in json.loads((P / "candidates.json").read_text())}; out = {}
    for i, alt in ALT.items():
        if i not in C: print("not fetched yet:", i); continue
        x = C[i]; w = OUT / f"{i}.webp"; cut = CUT.get(i)
        if not w.exists() or i in sys.argv[1:]:
            im = Image.open(P / x["file"]).convert("RGB")
            if cut: im = im.crop(tuple(int(a * b) for a, b in zip(cut, (im.width, im.height) * 2)))
            im.thumbnail((MAX, MAX), Image.LANCZOS); im.save(w, quality=78, method=6)
        with Image.open(w) as im: W, Hh = im.size
        lic = x["licence"]; by = BY.get(i) or re.sub(r"\s+(at|from) .*", "", html.unescape(x["author"])).strip(); assert by, i
        out[i] = dict(w=W, h=Hh, ar=round(W / Hh, 3), by=by, lic="public domain" if lic == "Public domain" else lic, lurl=x["licence_url"].replace("http://", "https://") if lic.startswith("CC") else None, page=x["page"], cut=bool(cut), alt=alt + ".")
    (R / "_data/ski_article/photos.yml").write_text("# written by bin/ski_article/photos.py\n" + yaml.safe_dump(out, allow_unicode=True, sort_keys=False, width=1000)); print(len(out), "photos,", sum(p.stat().st_size for p in OUT.glob("*.webp")) // 1024, "KB"); print([(k, v["by"]) for k, v in out.items()])
