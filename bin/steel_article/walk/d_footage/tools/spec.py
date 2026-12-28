# What is shown: stations in route order, the sources with their licences, the film excerpts and the photographs.
import json, os
_ii = json.load(open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "cache/ii.json")))
C = "https://commons.wikimedia.org/wiki/File:"

def _commons(prefix, file, year, plant, today=""):
    t = [x for x in _ii if x.startswith(prefix)][0]; v = _ii[t]
    return dict(file=file, title=t.rsplit(".", 1)[0][:60], page=v["page"], author=v["author"].split(" 17:")[0].replace(", creator", "").replace("Lowe, Jet", "Jet Lowe (HAER)"),
                licence=v["lic"], year=year, plant=plant, today=today)

SOURCES = {
 "sym": dict(file="0525_Steel_A_Symphony_of_Industry_00_11_34_12.mp4", title="Steel: A Symphony of Industry", page="https://archive.org/details/SteelASy1936",
             author="Audio Productions for the American Iron and Steel Institute (Prelinger Archives)", licence="public domain", year=1936, plant="steelworks in the United States"),
 "nl":  dict(file="c_nl1967.video", title="Nieuwe hoogoven, newsreel 67-49 (Open Beelden)", page=C + "Nieuwe_hoogoven_Weeknummer_67-49_-_Open_Beelden_-_43636.ogv",
             author="Nederlands Instituut voor Beeld en Geluid", licence="CC BY-SA 3.0 NL", year=1967, plant="Hoogovens IJmuiden, Netherlands"),
 "tap": dict(file="c_tap.video", title="Выпуск чугуна из доменной печи (tapping a blast furnace)", page=C + "%D0%92%D1%8B%D0%BF%D1%83%D1%81%D0%BA_%D1%87%D1%83%D0%B3%D1%83%D0%BD%D0%B0_%D0%B8%D0%B7_%D0%B4%D0%BE%D0%BC%D0%B5%D0%BD%D0%BD%D0%BE%D0%B9_%D0%BF%D0%B5%D1%87%D0%B8.webm",
             author="Vyacheslav Bukharov", licence="CC BY-SA 4.0", year=2007, plant="blast furnace in Russia"),
 "vic": dict(file="c_vicart.video", title="Vicart, Aciérie", page=C + "Vicart_-_Aci%C3%A9rie.webm", author="Damien Vicart", licence="CC BY 3.0", year=2011, plant="electric steel shop, place not stated"),
 "bess": dict(file="steel_the_hardest_metal.mp4", title="Industries of the United States: Steel", page="https://archive.org/details/steel_the_hardest_metal",
             author="Pathé News", licence="public domain (as stated on the item page)", year=1931, plant="Pittsburgh, United States"),
 "pusher": _commons("Koksausdrück", "p_pusher.jpg", 2008, "Schwelgern coke plant, Duisburg"),
 "glow": _commons("KokereiProsper2011 20", "p_glow.jpg", 2011, "Prosper coke plant, Bottrop"),
 "ignition": _commons("Горн", "p_ignition.jpg", 2011, "Chusovoy works, Russia"),
 "sinter": _commons("Sinter plant 3", "p_sintertail.jpg", 2008, "Chusovoy works, Russia"),
 "hochofen": _commons("Hochofen-8", "p_hochofen.jpg", 2017, "Duisburg-Bruckhausen"),
 "torpedo": _commons("Torpedopf", "p_torpedo.jpg", "undated", "Severstal Dearborn, United States"),
 "torpedo2": _commons("Torpedowagen2", "p_torpedo2.jpg", "undated", "a works railway in Germany"),
 "bof": _commons("ThyssenKrupp Duisburg 016", "p_bof.jpg", 2009, "ThyssenKrupp, Duisburg"),
 "ladle": _commons("Ladle refining", "p_ladle.jpg", "drawing", "Uddeholm"),
 "casthkm": _commons("HKM116339", "p_cast_hkm.jpg", 2012, "Hüttenwerke Krupp Mannesmann, Duisburg"),
 "castru": _commons("Производство слябов", "p_cast_ru.jpg", 2024, "slab caster in Russia"),
 "coilhat": _commons("INTERIOR VIEW, LOOKING NORTHEAST", "p_coil_hat.jpg", 1993, "Central Iron Foundry strip mill, Alabama"),
 "coiltrain": _commons("1210-10~082", "p_coiltrain.jpg", 2012, "Bruckhausen works, Duisburg"),
}

_old = "eq=contrast=1.08:gamma=1.08,hue=s=0"
CLIPS = {
 "ship": dict(src="sym", **{"from": 159.6, "to": 161.7}, speed=0.55, cy=0.55, grade=_old, seen="A lake ore carrier arriving at the dock of a steelworks",
              today="1936. Today ore comes in far larger bulk carriers and is lifted out by giant unloaders.", labels=[["ore ship", 24, 55, 14, 82]]),
 "bridges": dict(src="sym", **{"from": 216.9, "to": 220.9}, cy=0.4, grade=_old, seen="Ore bridges spanning the stockpiles",
              today="1936. Today stacker reclaimers on rails mostly do the work of these bridges.", labels=[["ore bridge", 40, 25, 70, 14], ["works chimneys", 26, 60, 44, 46]]),
 "nlfurnace": dict(src="nl", **{"from": 18.3, "to": 23.6}, cy=0.35, grade="hue=s=0,unsharp=5:5:0.6", seen="A blast furnace with its inclined charging belt",
              today="1967. Furnaces since built are larger and their gas and dust are caught more tightly.", labels=[["furnace top", 39, 14, 18, 14], ["charging bridge", 66, 52, 84, 34]]),
 "tap": dict(src="tap", **{"from": 22.5, "to": 30.0}, cy=0.62, grade="eq=saturation=0.92", seen="Liquid iron and sparks at an open taphole",
              labels=[["liquid iron, about 1,500 °C", 40, 62, 20, 86], ["sparks", 34, 40, 14, 26]]),
 "nltap": dict(src="nl", **{"from": 91.0, "to": 93.0}, speed=0.5, cy=0.5, grade="hue=s=0,unsharp=5:5:0.6", seen="Iron running from the furnace down the runner of the cast house",
              today="1967. Modern cast houses cover the runners and suck off the fumes.", labels=[["stream of liquid iron", 62, 27, 82, 12], ["runner", 42, 88, 16, 74]]),
 "ladlepour": dict(src="vic", **{"from": 10.9, "to": 14.6}, speed=0.85, cy=0.3, grade="eq=saturation=0.92", seen="Liquid steel running into a ladle under a crane hook",
              labels=[["crane hook", 46, 22, 23, 12], ["steel filling a ladle", 49, 78, 78, 86]]),
 "bessemer": dict(src="bess", **{"from": 296.6, "to": 299.1}, speed=0.7, cy=0.4, grade="eq=contrast=1.05,hue=s=0", seen="The flame of a Bessemer converter during the blow",
              today="1931, a Bessemer converter, which blew air through the iron. Today pure oxygen comes down a water-cooled lance.", labels=[["flame of the blow", 47, 50, 76, 26]]),
 "slab": dict(src="sym", **{"from": 903.0, "to": 911.0}, cy=0.6, grade="eq=contrast=1.05:gamma=1.15,hue=s=0", seen="A white hot slab leaving the reheating furnace in a cloud of steam",
              today="1936. Today slabs are about 250 mm thick and descaled with water jets at far higher pressure.", labels=[["white hot slab", 52, 62, 30, 86], ["steam", 66, 30, 84, 16]]),
 "rolls": dict(src="sym", **{"from": 1028.3, "to": 1034.4}, cy=0.55, grade="eq=contrast=1.05:gamma=1.15,hue=s=0", seen="A glowing block passing back and forth through a rolling stand",
              today="1936. A modern hot strip mill has one or two roughing stands and then seven finishing stands in a line.", labels=[["rolling stand", 40, 30, 17, 18], ["hot steel", 66, 22, 85, 40]]),
 "runout": dict(src="sym", **{"from": 923.0, "to": 931.5}, cy=0.55, grade="eq=contrast=1.05:gamma=1.12,hue=s=0", seen="Strip running along the table behind a continuous mill",
              today="1936. Today water curtains cool the strip here and it travels much faster.", labels=[["run-out table", 40, 68, 16, 84]]),
}
PHOTOS = {
 "pusher": dict(src="pusher", file="p_pusher.jpg", cy=0.55, seen="Pusher side of a coke oven battery with the pusher machine", labels=[["pusher machine", 67, 66, 84, 88], ["ram that pushes the coke", 21, 76, 26, 93], ["oven battery behind", 52, 22, 60, 8]]),
 "glow": dict(src="glow", file="p_glow.jpg", cy=0.55, focus=[68, 55], seen="A wagon full of glowing coke on its way to be quenched", labels=[["glowing coke", 72, 55, 72, 20], ["quench car", 34, 48, 16, 80]]),
 "ignition": dict(src="ignition", file="p_ignition.jpg", cy=0.5, seen="Sinter strand entering the ignition hood", labels=[["ignition hood", 72, 36, 56, 12], ["bed of ore fines and coke", 36, 58, 22, 86]]),
 "sinter": dict(src="sinter", file="p_sintertail.jpg", cy=0.55, seen="Discharge end of a sinter strand with its row of pallet cars", labels=[["pallet cars", 30, 66, 14, 88], ["sinter goes to the cooler", 72, 55, 70, 16]]),
 "hochofen": dict(src="hochofen", file="p_hochofen.jpg", cy=0.35, focus=[32, 45], seen="Blast furnaces seen from a street in Duisburg", labels=[["blast furnace", 25, 62, 9, 50], ["gas pipes off the top", 21.5, 30, 11, 17], ["a house, for scale", 80, 62, 63, 90]]),
 "torpedo": dict(src="torpedo", file="p_torpedo.jpg", cy=0.72, seen="A torpedo ladle car being filled with liquid iron", labels=[["iron pouring in", 56, 49, 74, 24], ["torpedo ladle", 40, 74, 16, 55], ["rail bogies", 70, 87, 87, 72]]),
 "torpedo2": dict(src="torpedo2", file="p_torpedo2.jpg", cx=0.28, seen="A torpedo wagon standing on a works railway", labels=[["brick lined vessel", 45, 42, 66, 14], ["many axles carry it", 40, 76, 62, 92]]),
 "bof": dict(src="bof", file="p_bof.jpg", cy=0.45, focus=[45, 45], seen="A tilted converter in a steel shop with visitors in helmets in front", labels=[["converter, tilted", 45, 49, 20, 33], ["visitors, for scale", 30, 92, 12, 74], ["off-gas and dust pipe", 57, 66, 80, 78]]),
 "ladle": dict(src="ladle", file="p_ladle.jpg", pad=(255, 255, 255), seen="Drawing of a ladle furnace with electrodes, outside and cut open", labels=[["electrodes", 61.3, 25, 82, 12], ["ladle", 45, 66, 20, 66], ["liquid steel", 62, 62, 86, 62]]),
 "casthkm": dict(src="casthkm", file="p_cast_hkm.jpg", cy=0.35, focus=[60, 40], seen="The casting floor with a ladle above the caster", labels=[["ladle of steel", 60, 22, 78, 8], ["casting floor", 33, 55, 14, 40]]),
 "castru": dict(src="castru", file="p_cast_ru.jpg", cy=0.45, seen="Two glowing slabs leaving a continuous caster, with torch cutting", labels=[["cutting torches", 40, 17, 60, 8], ["solid but red hot slab", 55, 66, 80, 80]]),
 "coilhat": dict(src="coilhat", file="p_coil_hat.jpg", trim=(0.035, 0.05, 0.955, 0.95), cy=0.5, seen="A crane lifting a finished coil at the end of a hot strip mill", labels=[["crane hook", 61, 20, 80, 12], ["coil", 50, 47, 25, 30]]),
 "coiltrain": dict(src="coiltrain", file="p_coiltrain.jpg", focus=[60, 70], seen="A train of steel coils in front of the Duisburg blast furnaces", labels=[["coils on the way to customers", 56, 76, 27, 92], ["blast furnaces", 70, 16, 49, 9]]),
}
STATIONS = [
 dict(name="Harbour and stockyard", short="Harbour", media=["ship", "bridges"], text="Ore and coal arrive by ship and are heaped into long piles that are blended for an even recipe.",
      **{"in": "about 1.4 t of iron ore and 0.6 t of coal for each tonne of steel", "out": "blended ore and coal on conveyor belts"}),
 dict(name="Coke ovens", short="Coke ovens", media=["pusher", "glow"], text="Coal is baked without air for most of a day in tall narrow ovens. A ram then pushes the glowing cake out and it is quenched.",
      **{"in": "blended coal", "out": "coke, plus gas and tar"}),
 dict(name="Sinter plant", short="Sinter", media=["ignition", "sinter"], text="Fine ore mixed with a little coke is lit on a moving grate and fuses into porous lumps that gas can flow through.",
      **{"in": "fine ore, coke breeze, limestone", "out": "sinter lumps"}),
 dict(name="Blast furnace", short="Blast furnace", media=["hochofen", "nlfurnace"], text="A tower about 110 m high is filled from the top with layers of coke and ore. Air at 900 to 1,350 °C blown in near the bottom burns the coke, and the gas takes the oxygen out of the ore.",
      **{"in": "sinter, coke, hot blast", "out": "liquid iron, slag and furnace gas"}),
 dict(name="Cast house", short="Cast house", media=["tap", "nltap"], text="The taphole is drilled open and iron at about 1,500 °C runs down a channel while the slag is skimmed off. The largest furnace in Duisburg makes 12,000 t a day.",
      **{"in": "the liquid collected in the furnace hearth", "out": "hot metal with 4 to 5 % carbon, and slag"}),
 dict(name="Torpedo wagon", short="Torpedo", media=["torpedo", "torpedo2"], text="The iron travels by rail to the steel shop in an insulated, brick lined wagon shaped like a torpedo.",
      **{"in": "liquid iron from the cast house", "out": "liquid iron, still hot, at the steel shop"}),
 dict(name="Converter", short="Converter", media=["bof", "bessemer"], text="Scrap and up to 380 t of iron go into a tilting vessel. A lance blows oxygen of over 99 % purity for 15 to 20 minutes, the carbon burns off and the bath heats from 1,300 to nearly 1,700 °C.",
      **{"in": "hot metal, scrap, lime, oxygen", "out": "liquid steel and slag"}),
 dict(name="Ladle treatment", short="Ladle", media=["ladlepour", "ladle"], text="In the ladle the composition is trimmed. Electrodes reheat the steel, or a vacuum draws out gas and takes carbon down to 20 ppm.",
      **{"in": "liquid steel, alloying elements", "out": "steel of the ordered grade and temperature"}),
 dict(name="Continuous caster", short="Caster", media=["casthkm", "castru"], text="Steel runs from the ladle through a buffer trough into a water-cooled mould. The strand freezes from outside, bends to horizontal and is cut by torches.",
      **{"in": "liquid steel", "out": "slabs about 230 to 250 mm thick, cast at 0.6 to 1.2 m a minute"}),
 dict(name="Hot strip mill", short="Strip mill", media=["slab", "rolls"], text="The slab is reheated and squeezed from 250 mm to about 35 mm and then to 2 mm. The strip gets faster as it gets thinner, with about 10 MN of force at each stand.",
      **{"in": "slabs", "out": "long thin strip, still orange hot"}),
 dict(name="Cooling and coiling", short="Coils", media=["runout", "coilhat", "coiltrain"], text="Water cools the strip on a long table, which sets its strength. It is wound into a coil and leaves the works.",
      **{"in": "hot strip", "out": "blue grey coils"}),
]
