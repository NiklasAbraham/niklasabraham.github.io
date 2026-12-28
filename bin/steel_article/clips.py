"""clips.py: three short pieces of real film for the text, taken from walk/d_footage (originals and excerpts: its credits.json).
Writes assets/steel-article/clips/<id>.mp4 and .webp (poster) and _data/steel_article/clips.yml. Run: walk/capped.sh python3 $PWD/clips.py"""
import subprocess, shutil, json
from pathlib import Path
from PIL import Image
H = Path(__file__).resolve().parent; R = H.parents[1]; S = H / 'walk/d_footage'; O = R / 'assets/steel-article/clips'; O.mkdir(parents=True, exist_ok=True)
FF = '/home/niklas/miniconda3/lib/python3.13/site-packages/imageio_ffmpeg/binaries/ffmpeg-linux-x86_64-v7.0.2'
LIC = {'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/deed.en', 'CC BY 3.0': 'https://creativecommons.org/licenses/by/3.0/deed.en'}
C = {'tap': 'Liquid iron shoots out of the taphole of a blast furnace, sparks fly to all sides', 'ladlepour': 'Liquid steel runs down a launder into a ladle under a crane hook', 'slab': 'A white hot slab comes out of the reheating furnace onto a roller table in a cloud of steam, black and white'}
BY = {'slab': 'Steel: A Symphony of Industry, American Iron and Steel Institute, 1936'}
cr = {Path(x['file']).stem: x for x in json.load(open(S / 'credits.json')) if x['file'].endswith('.mp4')}
L = ['# written by bin/steel_article/clips.py']
for k, alt in C.items():
    x = cr[k]; shutil.copy(S / f'media/{k}.mp4', O / f'{k}.mp4')
    subprocess.run([FF, '-v', 'error', '-y', '-ss', '3', '-i', S / f'media/{k}.mp4', '-frames:v', '1', '/tmp/steel_clip.png'], check=True)
    im = Image.open('/tmp/steel_clip.png').convert('RGB'); im.save(O / f'{k}.webp', quality=80)
    L += [f'{k}:', f'  w: {im.width}', f'  h: {im.height}', f'  by: "{BY.get(k, x["author"])}"', f'  lic: {x["licence"]}'] + ([f'  lurl: {LIC[x["licence"]]}'] if x['licence'] in LIC else []) + [f'  page: {x["file_page"]}', f'  cut: excerpt, cropped, tones evened', f'  alt: {alt}']
    print(k, im.size, (O / f'{k}.mp4').stat().st_size)
(R / '_data/steel_article/clips.yml').write_text('\n'.join(L) + '\n')
