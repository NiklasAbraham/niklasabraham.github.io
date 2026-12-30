"""Test on-demand downloads, a second renderer, taps and alternate views."""

from check import URL, geometry, shots
from playwright.sync_api import sync_playwright


def lazy(browser):
    page = browser.new_page()
    requests = []
    page.on("request", lambda r: requests.append(r.url) if ".json" in r.url else None)
    page.route(
        "**/fixture",
        lambda route: route.fulfill(
            content_type="text/html",
            body="""
      <div style="height:3000px"></div>
      <div class="viz" data-fig="added"></div><div class="viz" data-fig="requests"></div>
      <div style="height:3000px"></div><div class="viz sky" data-sky></div>
      <script src="/assets/js/hf-figs.js?v=check&x=3" data-base="/fixture-data/"></script>
      <script>
        window.wasEmpty = !Object.keys(HFX.data).length;
        HFX.fig.added=(el,w)=>el.textContent=HFX.data.custom||w;
      </script>
      <script src="/assets/js/hf-explorer.js?v=sky" data-base="/fixture-data/"></script>""",
        ),
    )
    page.route(
        "**/fixture-data/*",
        lambda r: r.continue_(url=r.request.url.replace("/fixture-data/", "/assets/hf-article/")),
    )
    page.goto(URL + "/fixture")
    page.wait_for_timeout(200)
    assert page.evaluate("wasEmpty") and not requests, requests
    assert (
        page.evaluate('Object.keys(HFX).join(" ")')
        == "h s plot rows bar dot link legend seg pick table hov show hide nice mil par sh fig data redraw"
    )
    page.locator("[data-fig=added]").scroll_into_view_if_needed()
    page.wait_for_selector(".request")
    assert len(requests) == 1 and requests[0].endswith("/fixture-data/figs.json?v=check&x=3"), requests
    page.evaluate("HFX.data.custom='Loaded'; HFX.redraw('added')")
    assert page.locator("[data-fig=added]").inner_text() == "Loaded"
    page.locator("[data-sky]").scroll_into_view_if_needed()
    page.wait_for_selector("canvas")
    assert len(requests) == 2 and requests[1].endswith("/fixture-data/explorer.json?v=sky"), requests
    print("Lazy loading, custom URL, cache query and HFX extension passed", flush=True)
    page.close()


def interactions(browser, width):
    pg = browser.new_page(viewport={"width": width, "height": 920}, has_touch=True)
    errors = []
    pg.on("pageerror", lambda e: errors.append(str(e)))
    pg.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
    pg.goto(URL)
    pg.wait_for_selector(".sky-read")
    pg.evaluate("document.fonts.ready")
    pg.evaluate("dispatchEvent(new Event('beforeprint'))")
    pg.wait_for_selector("#fig-likes svg", state="attached")
    assert "30,000 models" in pg.locator(".sky-read").inner_text()
    pg.locator("[data-q=qwen]").tap()
    pg.wait_for_function('!document.querySelector(".sky-read").textContent.includes("30,000 models")')
    pg.locator('[data-q=""]').tap()
    pg.locator(".sky-table summary").tap()
    pg.locator(".sky-table tr button").first.tap()
    assert pg.locator(".bars span").count() == 7
    pg.locator(".sky-table summary").tap()
    pg.locator("[name=color]").select_option("root")
    pg.locator("[name=day]").select_option("1")
    pg.locator("[name=y]").select_option("log")
    pg.locator(".z-in").tap()
    pg.locator(".z-all").tap()
    pg.locator("#fig-sky").screenshot(path=shots / f"sky-detail-{width}.png")
    for key, sel in [
        ("requests", "g"),
        ("phase", "circle"),
        ("generations", "rect"),
        ("survival", "rect"),
        ("retention", ".square"),
        ("ridge", "rect"),
        ("taskband", ".square"),
        ("context", "rect"),
        ("languages", ".square"),
    ]:
        target = pg.locator("#fig-" + key + " " + sel).first
        target.scroll_into_view_if_needed()
        box = target.bounding_box()
        pg.touchscreen.tap(box["x"] + box["width"] / 2, box["y"] + box["height"] / 2)
        pg.wait_for_timeout(40)
        tip = pg.locator(".viz-tip")
        if not tip.is_visible():
            errors.append(key + " missing tap value")
        elif tip.bounding_box()["x"] < 0 or tip.bounding_box()["x"] + tip.bounding_box()["width"] > width:
            errors.append(key + " tip cut")
    changes = pg.evaluate(
        "()=>{const geometry="
        + geometry
        + """;
        const issues=[];
        function check(el){
          const problems=geometry(el);
          if(problems.length)issues.push([el.id,problems]);
        }
        for(const key of ['taskband','ridge','context','movers','lines','fit','geo','shift','orgs','strip','copies','tree','who','tasks','lic','sky']){
          const el=document.querySelector('#fig-'+key);
          for(let i=0; i<el.querySelectorAll('select').length; i++){
            const count=el.querySelectorAll('select')[i].options.length;
            for(let j=0;j<count;j++){
              const select=el.querySelectorAll('select')[i];
              select.selectedIndex=j; select.dispatchEvent(new Event('change'));
              check(el);
            }
          }
          if(key==='tree')el.querySelector('rect').dispatchEvent(new Event('click'));
          if(key==='who')el.querySelector('details').open=true;
          if(key==='tasks')el.querySelector('.rw').click();
          if(key==='fit')for(let j=6;j<=40;j++){
            const range=el.querySelector('input'); range.value=j/20;range.dispatchEvent(new Event('input'));check(el);
          }
          const selector='.ctl button:not([data-q]), .chips button';
          const n=el.querySelectorAll(selector).length;
          for(let j=0; j<n; j++){
             el.querySelectorAll(selector)[j]?.click();check(el);
          }
          check(el);
        }
        return issues;
    }"""
    )
    print(width, "errors", errors, "geometry", str(changes)[:1800], flush=True)
    pg.close()
    return not errors and not changes


with sync_playwright() as pw:
    browser = pw.chromium.launch(args=["--no-sandbox"])
    lazy(browser)
    ok = [interactions(browser, width) for width in [1280, 390]]
    browser.close()
    assert all(ok)
