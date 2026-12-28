"""rows.py: one row per station, one column per version, same size. Cells are the frame each builder chose for that station."""
import re, glob
from PIL import Image, ImageDraw, ImageFont
F = lambda n: ImageFont.truetype(glob.glob('/usr/share/fonts/**/DejaVuSans-Bold.ttf', recursive=True)[0], n)
N = ['Harbour','Coke ovens','Sinter plant','Blast furnace','Cast house','Torpedo wagon','Converter','Ladle treatment','Caster','Hot strip mill','Cooling, coiling']
s = open('a_film/index.html').read(); at = [float(x) for x in re.findall(r"', ([\d.]+)\],?\n", s)]; at += [72.5] * (11 - len(at)); print(at)
def a(i):
    n = round(at[i] * 24); return Image.open(f'compare/a/{i+1}.png').convert('RGB')
sh = {k: Image.open(p + '/sheet.png').convert('RGB') for k, p in dict(b='b_realtime', c='c_drawing', d='d_footage', e='e_generated').items()}
def cell(k, i):
    r, c = divmod(i, 3); S = sh[k]
    if k == 'b': return S.crop((14 + c * 974, 14 + r * 554, 14 + c * 974 + 960, 14 + r * 554 + 540))
    if k == 'c': return S.crop((6 + c * 692, 6 + r * 359, 686 + c * 692, 353 + r * 359))
    if k == 'd': w, h = S.width / 3, S.height / 4; return S.crop((int(c * w), int(r * h), int(c * w + w), int(r * h + h)))
    return S.crop((10 + c * 650, 40 + r * 404, 650 + c * 650, 400 + r * 404))
W, H = 560, 315
for name, rng in (('five', [0, 3, 6, 9]),):
    O = Image.new('RGB', (5 * (W + 8), len(rng) * (H + 34) + 34), 'white'); d = ImageDraw.Draw(O)
    for j, k in enumerate(['A  path-traced film','B  real time, 3D','C  drawn section (chosen)','D  real film and photos','E  generated pictures']): d.text((j * (W + 8) + 6, 4), k, font=F(22), fill='#04204b')
    for y, i in enumerate(rng):
        Y = 34 + y * (H + 34); d.text((6, Y + 4), f'{i + 1}  {N[i]}', font=F(17), fill='#04204b')
        for j, k in enumerate('abcde'):
            m = a(i) if k == 'a' else cell(k, i); m.thumbnail((W, H), Image.LANCZOS); O.paste(m, (j * (W + 8), Y + 30))
    O.save(f'/home/niklas/code/NiklasOS/040_desk/shots/steel/walk_{name}.jpg', quality=88); print(O.size)
