"""build.py page: src/template.html + cache/film/camNN.json -> index.html;  build.py sheets: sheet.png and guide_vs_result.png from cache/"""
import json, sys, pathlib
E = pathlib.Path(__file__).resolve().parents[1]; F = E / 'cache/guide'
FR = json.load(open(E / 'src/frac.json'))
T = [
 ('Harbour and stockyard', 'Harbour', 'Ore and coal arrive by ship and are piled into long heaps. A bucket wheel digs them out again and feeds the belts; a tonne of steel takes about 1.4 tonnes of ore and 0.6 tonnes of coal.', 'ore and coal by the shipload', 'an even mix on the belt'),
 ('Coke ovens', 'Coke ovens', 'Coal is baked without air for most of a day in tall, narrow chambers until hard, porous carbon is left. A ram then pushes the glowing cake out into a wagon, which takes it under the tower to be quenched with water.', 'coal', 'coke, gas and tar'),
 ('Sinter plant', 'Sinter', 'Fine ore would choke the furnace, so it is mixed with fine coke, lit from above on a moving grate and fused into a crust while air is sucked through it. At the end of the strand the glowing crust breaks into lumps.', 'fine ore, lime, fine coke', 'lumps with room for gas between them'),
 ('Blast furnace', 'Blast furnace', 'Ore and coke go in at the top of a tower of some 110 metres, and air of 900 to 1,350 °C, heated in the stoves, is blown in near the bottom. The gas climbs and takes the oxygen out of the ore; show the model to look inside.', 'sinter, ore, coke, hot air', 'liquid iron, slag, gas'),
 ('Cast house', 'Cast house', 'A drill opens the taphole, and iron at about 1,500 °C with 4 to 5 % carbon runs down a trough. The lighter slag floats on it, is held back by a dam and led off to the side; the largest furnace in Duisburg gives 12,000 tonnes of iron a day.', 'liquid iron and slag, mixed', 'iron and slag, apart'),
 ('Torpedo wagon', 'Torpedo wagon', 'Wagons shaped like torpedoes carry the iron to the steel shop. The thick brick lining keeps it liquid on the way.', 'liquid iron from the runner', 'the same iron, still liquid'),
 ('Converter', 'Converter', 'The pot, up to 380 tonnes, is tilted to take scrap and then liquid iron from the ladle. Upright again it gets oxygen of more than 99 % through a lance for 15 to 20 minutes: the carbon burns off, and that alone heats the bath from 1,300 to nearly 1,700 °C.', 'liquid iron, scrap, oxygen', 'liquid steel, slag, gas'),
 ('Ladle treatment', 'Ladle', 'Arcs from three graphite electrodes keep the steel hot while alloys are added and gas stirs it. For very soft sheet a vacuum then takes the carbon down to 20 parts in a million.', 'raw steel, alloys', 'steel of the ordered composition'),
 ('Continuous caster', 'Caster', 'Steel runs from the ladle through a trough into a copper mould without a bottom, where a skin freezes. Rollers draw the strand down at 0.6 to 1.2 metres a minute and bend it flat under water sprays, and torches cut it into slabs; the walls of the cooling chamber are left out here.', 'liquid steel', 'slabs about 230 to 250 mm thick'),
 ('Hot strip mill', 'Strip mill', 'A slab of 250 mm is heated again and rolled to a bar of about 35 mm, then seven stands in a row press it to 2 mm, each with about 10 meganewtons, the weight of a thousand tonnes. The thinner the strip gets, the faster it runs.', 'a glowing slab', 'strip 2 mm thick'),
 ('Run-out table and coiler', 'Coiler', 'Curtains of water cool the strip from orange to grey within seconds, and the cooling sets how strong the steel will be. Rolls then guide it into the coiler.', 'hot strip', 'a coil, ready for the train'),
]


def page():
    D = []
    for i, (name, short, text, a, b) in enumerate(T):
        c = json.load(open(F / f'cam{i + 1:02d}.json')); fr = FR[str(i + 1)]; at = lambda xy, t: [round(xy[int(t)][q] * (1 - t % 1) + xy[min(27, int(t) + 1)][q] * (t % 1), 2) for q in (0, 1)]
        L = [dict(n=n, dx=v['dx'], dy=v['dy'], w=v['w'], xy=[at(v['xy'], j * fr) for j in range(28)]) for n, v in c['labels'].items()]
        D.append(dict(name=name, short=short, text=text, **{'in': a}, out=b, labels=L))
    h = (E / 'src/template.html').read_text().replace('/*DATA*/[]', json.dumps(D, ensure_ascii=False, separators=(',', ':'))); (E / 'index.html').write_text(h); print('index.html', len(h) // 1024, 'KB')


def sheets():
    from PIL import Image, ImageDraw, ImageFont
    ft = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 20); W, H, B = 640, 360, 34
    S = Image.new('RGB', (W * 3 + 40, (H + B + 10) * 4), 'white'); d = ImageDraw.Draw(S)
    for i in range(11):
        im = Image.open(E / f'cache/frames/s{i + 1:02d}.png').convert('RGB').resize((W, H), Image.LANCZOS); x, y = 10 + i % 3 * (W + 10), 6 + i // 3 * (H + B + 10); S.paste(im, (x, y + B)); d.text((x, y + 5), f'{i + 1}. {T[i][0]}', fill='#04204b', font=ft)
    S.save(E / 'sheet.png', optimize=True)
    w, h = 480, 270; S = Image.new('RGB', (w * 4 + 50, (h + B + 8) * 6), 'white'); d = ImageDraw.Draw(S)
    for i in range(11):
        c, r = i // 6, i % 6; x, y = 10 + c * (2 * w + 20), 4 + r * (h + B + 8); d.text((x, y + 5), f'{i + 1}. {T[i][0]}: guide, result', fill='#04204b', font=ft)
        for k, p in enumerate((E / f'cache/guide/g{i + 1:02d}.png', E / f'cache/pic/s{i + 1:02d}.png')): S.paste(Image.open(p).convert('RGB').resize((w, h), Image.LANCZOS), (x + k * (w + 5), y + B))
    S.save(E / 'guide_vs_result.png', optimize=True)


for a in sys.argv[1:]: globals()[a]()
