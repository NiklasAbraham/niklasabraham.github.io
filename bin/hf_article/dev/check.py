"""Run from bin/hf_article, with the harness served on 4035. Optional figure IDs as arguments."""

import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

shots = Path(__file__).parent / "shots"
shots.mkdir(exist_ok=True)
URL = "http://127.0.0.1:4035/bin/hf_article/dev/harness.html"
keys = [k for k in sys.argv[1:] if not k.startswith("-")]
engine = "webkit" if "--webkit" in sys.argv else "chromium"

geometry = """el => {
 const errors=[], box=el.getBoundingClientRect();
 const name=t=>(t.textContent||'').trim().slice(0,35)
 for(const svg of el.querySelectorAll('svg')) {
  const texts = [...svg.querySelectorAll('text')].filter(e=>e.getBoundingClientRect().width);
  texts.forEach((t,i)=>{
   const a=t.getBoundingClientRect();
   if(a.left<box.left || a.right>box.right || a.top<box.top || a.bottom>box.bottom) errors.push('cut '+name(t))
   for(const u of texts.slice(i+1)){
    const b=u.getBoundingClientRect()
    if(Math.min(a.right,b.right)-Math.max(a.left,b.left) > .5 && Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top) > .5) errors.push(name(t)+' over '+name(u))
   }
  })
 }
 for(const t of el.querySelectorAll('div,span,em,button,select,p,b,small,label,svg text')) {
  if(!t.getClientRects().length || t.closest('details:not([open]) .bd')) continue;
  const a=t.getBoundingClientRect()
  if(parseFloat(getComputedStyle(t).fontSize)<12) errors.push('small '+name(t))
  if(t.clientWidth && t.scrollWidth>t.clientWidth+2 && !t.matches('select,.scr,.sky-table,.sub') && !t.closest('.scr,.sky-table,.sub')) errors.push('overflow '+t.className+' '+name(t)+' '+(t.scrollWidth-t.clientWidth))
  if((a.left<box.left-1 || a.right>box.right+1) && !t.closest('.scr,.sky-table,.sub')) errors.push('bounds '+name(t))
 }
 return [...new Set(errors)].slice(0,16)
}"""


def run(pw):
    failures = []
    browser = getattr(pw, engine).launch(args=["--no-sandbox"] if engine == "chromium" else [])
    for width in (390,) if "--phone" in sys.argv else (1280, 390):
        page = browser.new_page(viewport={"width": width, "height": 930}, has_touch=width == 390)
        page.on("pageerror", lambda e: failures.append(str(e)))
        page.on("console", lambda msg: failures.append(msg.text) if msg.type == "error" else None)
        page.goto(URL + ("?f=" + ",".join(keys) if keys else ""))
        page.wait_for_function("!!window.HFX")
        page.evaluate("document.fonts.ready")
        # Let the idle queue finish before taking tall screenshots on a busy machine.
        page.wait_for_function(
            "Array.from(document.querySelectorAll('.viz[data-fig]')).every(el => el.children.length)"
        )
        for card in page.locator("figure").all():
            key = card.get_attribute("id")[4:]
            card.scroll_into_view_if_needed()
            page.wait_for_function(
                'key=>{const el=document.querySelector("#fig-"+key+" .viz");return key==="sky"?el.querySelector(".sky-read")?.textContent.length>0:el.children.length>0}',
                arg=key,
                timeout=5000,
            )
            page.wait_for_timeout(60)
            card.scroll_into_view_if_needed()
            errors = card.evaluate(geometry)
            if errors:
                failures.append((width, key, errors))
            if "--no-shots" not in sys.argv:
                card.screenshot(path=shots / f"{key}-{width}.png", timeout=30000)
        print(engine, width, "checked", page.locator("figure").count(), flush=True)
        page.close()
    browser.close()
    if failures:
        raise AssertionError(failures)


if __name__ == "__main__":
    with sync_playwright() as pw:
        run(pw)
