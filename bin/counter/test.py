"""Tests counter and notice with the real site image and real browsers, in containers and a folder of its own; nothing live is touched.
~/code/MasterThesis/050_system/pyenv/py bin/counter/test.py <site image> [port] [--webkit]; screenshots go to /tmp/nabtest"""
import os, shutil, sqlite3, subprocess, sys, tempfile, time, urllib.request
from pathlib import Path
from playwright.sync_api import sync_playwright
H = Path(__file__).resolve().parent; A = [a for a in sys.argv[1:] if a[0] != "-"]; IMG, P = A[0], int(A[1]) if len(A) > 1 else 4077; wk = "--webkit" in sys.argv
T = Path(tempfile.mkdtemp(prefix="blogcounter")); [(T / d).mkdir() for d in ("run", "data")]; C, S, B, bad = f"nabtest-c{P}", f"nabtest-s{P}", f"http://localhost:{P}", []
live = Path.home() / ".local/share/blog-counter/data/country.mmdb"; live.exists() and shutil.copy2(live, T / "data")
sh = lambda *a: subprocess.run(a, capture_output=True, text=True)
def up(u):
    try: return urllib.request.urlopen(u, timeout=2).read().decode()
    except Exception: return ""
def q(s): time.sleep(.3); c = sqlite3.connect(f"file:{T}/data/counter.sqlite?mode=ro", uri=True); r = c.execute(s).fetchone()[0]; c.close(); return r
def check(n, got, want): print("ok   " if got == want else "WRONG", n, "" if got == want else f"{got!r}, expected {want!r}", flush=True); got == want or bad.append(n)
hits = lambda: q("select count(*) from hits")
try:
    sh("docker", "build", "-q", "-t", "blog-counter-test", str(H)).check_returncode()
    print(sh("docker", "run", "-d", "--name", C, "--user", f"{os.getuid()}:{os.getgid()}", "--read-only", "--cap-drop", "ALL", "--dns", "185.12.64.1", "--dns", "8.8.8.8", "-p", f"127.0.0.1:{P+1}:8080", "-v", f"{T}/run:/run/counter", "-v", f"{T}/data:/data", "blog-counter-test").stderr,
          sh("docker", "run", "-d", "--name", S, "-p", f"127.0.0.1:{P}:80", "-v", f"{T}/run:/run/counter", IMG).stderr)
    for _ in range(60):
        if up(f"http://127.0.0.1:{P+1}/health") and up(B + "/blog/") and (T / "data/country.mmdb").exists(): break
        time.sleep(.5)
    time.sleep(1)
    with sync_playwright() as pw:
        b = (pw.webkit if wk else pw.chromium).launch()
        ua = "Mozilla/5.0 (iPhone; CPU iPhone OS 19_0 like Mac OS X) AppleWebKit/605.1.15 Version/19.0 Mobile/15E148 Safari/604.1"
        new = lambda w=390, h=844, **k: b.new_context(viewport={"width": w, "height": h}, user_agent=ua, extra_http_headers={"X-Forwarded-For": "134.2.5.1"}, **k)
        x = new(); p = x.new_page(); err = []; p.on("pageerror", lambda e: err.append(str(e)))
        p.goto(B + "/blog/?from=linkedin"); check("a visit counts once, style sheets and pictures do not", hits(), 1)
        check("source, country, device", q("select source||country||device from hits"), "LinkedInDEphone")
        p.goto(B + "/", referer="https://www.google.com/"); check("search engine", q("select count(*) from hits where source='Google'"), 1)
        check("the same person", q("select count(distinct person) from hits"), 1)
        check("notice shown, no cookie before an answer", (p.locator("#nab-consent").is_visible(), x.cookies()), (True, [])); p.screenshot(path="/tmp/nabtest/notice-phone.png")
        p.click("[data-consent=yes]"); check("Allow sets both cookies", sorted(c["name"] for c in x.cookies()), ["nab_consent", "nab_id"]); check("notice gone", p.locator("#nab-consent").is_visible(), False)
        p.goto(B + "/blog/2026/hugging-face-downloads/"); check("notice stays away", p.locator("#nab-consent").is_visible(), False)
        for _ in range(12): p.mouse.wheel(0, 900); p.mouse.move(50, 60 + _); p.wait_for_timeout(1000)
        check("reading time arrives", 8 <= (q("select max(seconds) from reads") or 0) <= 14, True); cid = next(c["value"] for c in x.cookies() if c["name"] == "nab_id")
        check("only a checksum of the cookie is stored", q(f"select count(*) from reads where id='{cid}'"), 0)
        p.goto(B + "/datenschutz/"); p.click("footer [data-consent-open]"); check("footer link opens the notice", p.locator("#nab-consent").is_visible(), True); p.click("[data-consent=no]"); p.wait_for_timeout(500)
        check("No deletes the cookie and the reading data", ([c["name"] for c in x.cookies()], q("select (select count(*) from reads)+(select count(*) from readers)")), (["nab_consent"], 0))
        n = hits(); p.goto(B + "/blog/"); p.goto(B + "/projects/"); check("after No nothing is counted", hits(), n)
        y = new(1280, 800); r = y.new_page(); r.goto(B + "/nothing-here/"); check("a missing page is not counted", hits(), n); r.goto(B + "/blog/"); r.screenshot(path="/tmp/nabtest/notice-desk.png"); n = hits()
        r.goto(B + "/datenschutz/"); r.locator("#zaehlung").scroll_into_view_if_needed(); r.screenshot(path="/tmp/nabtest/privacy.png"); n += 1
        z = b.new_context(user_agent="Mozilla/5.0 (compatible; LinkedInBot/1.0)").new_page(); z.goto(B + "/"); up(B + "/"); check("robots are not counted", hits(), n)
        check("nonsense is refused", [r.request.post(B + "/_c", data=d).status for d in ("[1]", "x", '{"id":"' + "a" * 32 + '","view":"' + "b" * 32 + '"}')], [400] * 3)
        check("neither address nor browser name on disk", any(s in f.read_bytes() for f in (T / "data").glob("counter.sqlite*") for s in (b"134.2.5.1", b"iPhone")), False)
        sh("docker", "restart", "-t", "1", C); time.sleep(2); [r.goto(B + "/blog/") for _ in range(3)]; check("counts on after a restart of the counter", hits() >= n + 2, True); print("      of 3 views after the restart:", hits() - n)
        sh("docker", "stop", "-t", "1", C); check("the site runs without the counter", r.goto(B + "/blog/").status, 200); sh("docker", "start", C); time.sleep(1)
        o = b.new_context(viewport={"width": 1100, "height": 900}).new_page(); o.goto(f"http://localhost:{P+1}/"); o.screenshot(path="/tmp/nabtest/overview.png", full_page=True); check("overview", "LinkedIn" in o.content(), True)
        check("no script errors", err, []); b.close()
    print(sh("docker", "logs", C).stdout.replace("counting\n", ""), *[l for l in sh("docker", "logs", S).stderr.splitlines() if "emerg" in l or "alert" in l])
finally: sh("docker", "rm", "-f", C, S); shutil.rmtree(T)
print("FAILED: " + ", ".join(bad) if bad else "all good"); sys.exit(bool(bad))
