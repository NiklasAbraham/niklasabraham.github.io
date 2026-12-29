# still pictures of the machines, shown until a figure is loaded and when scripts are off: posters.py [name,name] -> assets/ski-article/iso/<name>.webp
import io, os, sys
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
H = Path(__file__).resolve().parent; O = H.parents[2] / 'assets/ski-article/iso'; want = sys.argv[1].split(',') if len(sys.argv) > 1 else None
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=str(Path.home() / '.cache/ms-playwright/chromium-1228/chrome-linux64/chrome')); g = b.new_page(viewport={'width': 1280, 'height': 1100}, device_scale_factor=1.5, reduced_motion='reduce')
    g.goto(f'http://127.0.0.1:{os.environ.get("PORT", 4015)}/blog/2026/skiing/', wait_until='load'); g.add_style_tag(content='header.sticky-top,.fixed-top,nav{visibility:hidden!important}')
    for i, k in g.eval_on_selector_all('figure[data-iso]', 'a => a.map(f => [f.id, f.dataset.iso])'):
        if want and k not in want: continue
        g.evaluate("(i) => document.getElementById(i).scrollIntoView({block:'center'})", i); g.wait_for_selector(f'#{i}.on .si-slot svg', timeout=15000); g.wait_for_timeout(500)
        im = Image.open(io.BytesIO(g.locator(f'#{i} .si-slot').screenshot())).convert('RGB'); im.save(O / f'{k}.webp', quality=78, method=6); print(k, im.size, (O / f'{k}.webp').stat().st_size // 1024, 'KB')
    b.close()
