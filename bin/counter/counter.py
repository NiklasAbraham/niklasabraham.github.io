"""The visitor counter of niklas-abraham.de: what it stores and why is in README.md, what visitors are told in _pages/datenschutz.md. Keep the three in step.
Page views arrive from nginx as syslog datagrams on a Unix socket (one per delivered page), reading data of people who agreed arrives as POST /_c on a
second Unix socket, the overview for Niklas is served on port 8080 behind the login gate."""
import gzip, hashlib, html, json, os, re, secrets, shutil, socket, socketserver, sqlite3, threading, time, urllib.parse, urllib.request
from datetime import date, datetime, timedelta
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from zoneinfo import ZoneInfo

DATA, RUN = Path(os.environ.get("COUNTER_DATA", "/data")), Path(os.environ.get("COUNTER_RUN", "/run/counter"))
TZ, HOST, KEEP, KEEP_ID = ZoneInfo("Europe/Berlin"), "niklas-abraham.de", 365, 180
BOT = re.compile(r"bot|crawl|spider|slurp|headless|preview|facebookexternalhit|monitor|lighthouse|python|curl|wget", re.I)
SOURCES = [("LinkedIn", r"(^|\.)linkedin\.|^lnkd\.in$"), ("Google", r"(^|\.)google\."), ("Bing", r"(^|\.)bing\."), ("DuckDuckGo", r"duckduckgo"), ("Ecosia", r"ecosia"),
           ("X", r"^t\.co$|(^|\.)(x|twitter)\.com$"), ("Reddit", r"reddit"), ("Hacker News", r"ycombinator"), ("GitHub", r"github"), ("Hugging Face", r"huggingface|^hf\.co$"),
           ("WhatsApp", r"whatsapp"), ("Instagram", r"instagram"), ("Facebook", r"facebook"), ("YouTube", r"youtu"), ("ChatGPT", r"chatgpt|openai"), ("Claude", r"claude\.ai"), ("Perplexity", r"perplexity")]
NAMED = {re.sub(r"\W", "", n.lower()): n for n, _ in SOURCES} | {"email": "E-mail", "mail": "E-mail", "cv": "CV"}
lock = threading.RLock()
db = sqlite3.connect(DATA / "counter.sqlite", check_same_thread=False)
db.executescript("""PRAGMA journal_mode=WAL; PRAGMA secure_delete=ON;
CREATE TABLE IF NOT EXISTS hits(day TEXT, hour INT, path TEXT, source TEXT, country TEXT, device TEXT, person TEXT);
CREATE INDEX IF NOT EXISTS hits_day ON hits(day);
CREATE TABLE IF NOT EXISTS daily(day TEXT, path TEXT, views INT, people INT, PRIMARY KEY(day, path));
CREATE TABLE IF NOT EXISTS reads(id TEXT, view TEXT PRIMARY KEY, day TEXT, path TEXT, seconds INT, depth INT, again INT);
CREATE TABLE IF NOT EXISTS readers(id TEXT PRIMARY KEY, first TEXT, last TEXT);""")
geo = None
now = lambda: datetime.now(TZ)

def salt():
    """A random value for the day. Yesterday's is overwritten, so a person's mark of one day cannot be made again or compared with another day's."""
    f, d = DATA / "salt", now().date().isoformat()
    s = f.read_text().split() if f.exists() else ["", ""]
    if s[0] != d: s = [d, secrets.token_hex(32)]; f.write_text(" ".join(s)); f.chmod(0o600)
    return s[1]

def clean_path(u):
    p = urllib.parse.unquote(u.split("?")[0].split("#")[0], errors="replace")
    p = re.sub(r"/index\.html$", "/", re.sub(r"/+", "/", p))[:200]
    return p if p.endswith("/") or "." in p.rsplit("/", 1)[-1] else p + "/"

def source(ref, query):
    """A label in our own link (?from=linkedin) wins; else the site named by the browser. Only its host is kept."""
    q = urllib.parse.parse_qs(query); own = re.sub(r"\W", "", (q.get("from") or q.get("utm_source") or [""])[0].lower())
    if own in NAMED: return NAMED[own]
    u = urllib.parse.urlsplit(ref if "//" in ref else ""); h = (u.hostname or "").lower().removeprefix("www.")
    if not h: return "direct or unknown"
    if h == HOST: return "(inside)"
    h = {"com.linkedin.android": "linkedin.com", "com.google.android.gm": "mail.google.com"}.get(h, h)
    if h.startswith("mail.") or h.startswith("outlook."): return "E-mail"
    return next((n for n, r in SOURCES if re.search(r, h)), h[:80])

def country(ip):
    try: return ((geo.get(ip) or {}).get("country") or {}).get("iso_code") or "??" if geo else "??"
    except ValueError: return "??"

def hit(e):
    ua, path = e.get("ua", ""), clean_path(e.get("uri", "/"))
    if not ua or BOT.search(ua) or ("." in path.rsplit("/", 1)[-1] and not re.search(r"\.(html|pdf)$", path)): return
    t, ip = now(), e.get("ip", "").split(",")[0].strip()
    with lock:
        person = hashlib.sha256(f"{salt()}|{ip}|{ua}".encode()).hexdigest()[:16]
        dev = "tablet" if re.search("iPad|Tablet", ua) else "phone" if re.search("Mobi|iPhone|Android", ua) else "computer"
        db.execute("INSERT INTO hits VALUES(?,?,?,?,?,?,?)", (t.date().isoformat(), t.hour, path, source(e.get("ref", ""), e["uri"].partition("?")[2]), country(ip), dev, person)); db.commit()

def listen():
    p = RUN / "hit.sock"; p.unlink(missing_ok=True); s = socket.socket(socket.AF_UNIX, socket.SOCK_DGRAM); s.bind(str(p)); p.chmod(0o666)
    while True:
        m = s.recv(65535).decode("utf-8", "replace")
        try: hit(json.loads(m[m.index("{"):]))
        except Exception as x: print("unreadable line:", type(x).__name__, flush=True)     # never the line itself: it holds an address

def read(b):
    """Reading data of somebody who pressed Allow; {"forget": id} removes all of it."""
    ok = lambda v: isinstance(v, str) and re.fullmatch(r"[0-9a-f]{32}", v); key = lambda v: hashlib.sha256(v.encode()).hexdigest()
    d = now().date().isoformat()
    with lock:
        if ok(b.get("forget")): db.execute("DELETE FROM reads WHERE id=?", (key(b["forget"]),)); db.execute("DELETE FROM readers WHERE id=?", (key(b["forget"]),)); db.commit(); return
        if not (ok(b.get("id")) and ok(b.get("view"))): return
        i, sec, dep = key(b["id"]), max(0, min(int(b["seconds"]), 14400)), max(0, min(int(b["depth"]), 100))
        db.execute("INSERT INTO readers VALUES(?,?,?) ON CONFLICT(id) DO UPDATE SET last=excluded.last", (i, d, d))
        again = db.execute("SELECT first<? FROM readers WHERE id=?", (d, i)).fetchone()[0]
        db.execute("INSERT INTO reads VALUES(?,?,?,?,?,?,?) ON CONFLICT(view) DO UPDATE SET seconds=max(seconds,excluded.seconds), depth=max(depth,excluded.depth) WHERE id=excluded.id",
                   (i, b["view"], d, clean_path(str(b.get("path", "/"))), sec, dep, again)); db.commit()

def tidy():
    """Once a day: single views older than a year become totals per page, reading data goes after 180 days; a fresh country table once a month."""
    global geo
    import maxminddb
    while True:
        try:
            t = now().date(); old, oid = (t - timedelta(KEEP)).isoformat(), (t - timedelta(KEEP_ID)).isoformat()
            with lock:
                salt()
                db.execute("INSERT OR IGNORE INTO daily SELECT day,path,count(*),count(DISTINCT person) FROM hits WHERE day<? GROUP BY day,path", (old,))
                db.execute("DELETE FROM hits WHERE day<?", (old,)); db.execute("DELETE FROM reads WHERE day<?", (oid,)); db.execute("DELETE FROM readers WHERE last<?", (oid,)); db.commit()
            f, month = DATA / "country.mmdb", f"{t:%Y-%m}"
            if not f.exists() or datetime.fromtimestamp(f.stat().st_mtime, TZ).strftime("%Y-%m") != month:
                try:
                    with urllib.request.urlopen(urllib.request.Request(f"https://download.db-ip.com/free/dbip-country-lite-{month}.mmdb.gz", headers={"User-Agent": "Mozilla/5.0"}), timeout=60) as r, open(DATA / "new.mmdb", "wb") as o: shutil.copyfileobj(gzip.GzipFile(fileobj=r), o)
                    maxminddb.open_database(str(DATA / "new.mmdb")).close(); (DATA / "new.mmdb").replace(f); geo = None
                except Exception as x: print("country table not renewed:", x, flush=True)
            if geo is None and f.exists(): geo = maxminddb.open_database(str(f), maxminddb.MODE_MEMORY)
        except Exception as x: print("tidy:", type(x).__name__, x, flush=True)
        time.sleep(max(60, min(3600, ((datetime.combine(now().date() + timedelta(1), datetime.min.time(), TZ)) - now()).total_seconds() + 1)))

E, n0 = html.escape, lambda v: f"{v:,}"
CSS = """*{box-sizing:border-box}body{margin:0;font:15px/1.5 Inter,system-ui,sans-serif;color:#04204b;background:#f5f7fb}main{max-width:1080px;margin:auto;padding:28px 18px 60px}h1{font-size:26px;margin:0 0 4px}h2{font-size:15px;margin:0 0 10px}
p{margin:0 0 14px;color:#55617a}a{color:#0b4fc0;text-decoration:none}nav{display:flex;gap:8px;flex-wrap:wrap;margin:16px 0}nav a{padding:6px 13px;border:1px solid #d5ddeb;border-radius:8px;background:#fff}nav a.on{background:#04204b;color:#fff}
section{background:#fff;border:1px solid #e0e6f0;border-radius:12px;padding:16px 18px;min-width:0}.g{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:14px}.w{grid-column:1/-1}.s{display:flex;gap:34px;flex-wrap:wrap}.s b{display:block;font-size:30px;line-height:1.15}.s span{color:#55617a;font-size:13px}
table{width:100%;border-collapse:collapse;table-layout:fixed}td,th{padding:5px 0;text-align:right;font-variant-numeric:tabular-nums;font-weight:400;width:64px}th{color:#55617a;font-size:12px}td:first-child,th:first-child{text-align:left;width:auto;overflow-wrap:anywhere;padding-right:10px}
td i{display:block;height:3px;border-radius:2px;background:#0b4fc0;margin-top:3px}svg{width:100%;height:auto;display:block}@media(max-width:720px){.g{grid-template-columns:1fr}}"""

def page(q):
    days = next((d for d in (1, 7, 30, 90, 365) if str(d) == q.get("days", ["30"])[0]), 30); only = q.get("page", [""])[0]
    t = now().date(); start = (t - timedelta(days - 1)).isoformat(); w, a = "day>=?" + (" AND path=?" if only else ""), (start, only) if only else (start,)
    with lock:
        R = lambda s, *x: db.execute(s, x or a).fetchall()
        views, people = R(f"SELECT count(*), count(DISTINCT day||person) FROM hits WHERE {w}")[0]
        per = {d: (v, p) for d, v, p in R(f"SELECT day,count(*),count(DISTINCT person) FROM hits WHERE {w} GROUP BY day")}
        by = lambda c, x="": R(f"SELECT {c},count(*),count(DISTINCT day||person) FROM hits WHERE {w}{x} GROUP BY 1 ORDER BY 3 DESC,2 DESC,1 LIMIT 40")
        pages, src, land, dev = by("path"), by("source", " AND source<>'(inside)'"), by("country"), by("device")
        hours = dict(R(f"SELECT hour,count(*) FROM hits WHERE {w} GROUP BY 1"))
        rd = R(f"SELECT count(DISTINCT id),count(DISTINCT CASE WHEN again THEN id END),count(*) FROM reads WHERE {w}")[0]
        med = R(f"SELECT path,seconds,depth FROM reads WHERE {w}"); first = db.execute("SELECT min(day) FROM hits").fetchone()[0]
    link = lambda **k: "?" + urllib.parse.urlencode({x: y for x, y in {"days": days, "page": only, **k}.items() if y})
    def table(title, rows, name=E):
        top = max((r[2] for r in rows), default=1)
        return f"<section><h2>{title}</h2><table><tr><th></th><th>people</th><th>views</th></tr>" + ("".join(f"<tr><td>{name(r[0])}<i style='width:{r[2] / top * 100:.0f}%'></i></td><td>{n0(r[2])}</td><td>{n0(r[1])}</td></tr>" for r in rows) or "<tr><td>nothing yet</td></tr>") + "</table></section>"
    def bars(keys, val, lab, tip):
        top, W = max([val(k) for k in keys] + [1]), 1000 / len(keys); step = -(-len(keys) // 8)
        return "<svg viewBox='0 0 1000 190' role='img'>" + f"<text x='0' y='12' font-size='13' fill='#55617a'>{n0(top)}</text>" + "".join(
            f"<rect x='{i * W + W * .1:.1f}' y='{160 - val(k) / top * 140:.1f}' width='{W * .8:.1f}' height='{val(k) / top * 140:.1f}' fill='#0b4fc0'><title>{tip(k)}</title></rect>" + (f"<text x='{i * W + W * .1:.1f}' y='180' font-size='13' fill='#55617a'>{lab(k)}</text>" if i % step == 0 else "") for i, k in enumerate(keys)) + "<path d='M0 160.5H1000' stroke='#b9c4d8'/></svg>"
    flag = lambda c: "unknown" if c == "??" else chr(127397 + ord(c[0])) + chr(127397 + ord(c[1])) + " " + E(NAMES.get(c, c))
    rows = {}
    for p, s, d in med: rows.setdefault(p, []).append((s, d))
    mid = lambda v: sorted(v)[len(v) // 2]; span = [(t - timedelta(i)).isoformat() for i in range(days - 1, -1, -1)]
    chart = bars(range(24), lambda h: hours.get(h, 0), lambda h: f"{h}:00", lambda h: f"{h}:00, {hours.get(h, 0)} views") if days == 1 else bars(span, lambda d: per.get(d, (0, 0))[1], lambda d: f"{int(d[8:])}.{int(d[5:7])}.", lambda d: f"{d}: {per.get(d, (0, 0))[1]} people, {per.get(d, (0, 0))[0]} views")
    reading = "".join(f"<tr><td>{E(p)}</td><td>{mid([x[0] for x in v]) // 60}:{mid([x[0] for x in v]) % 60:02d}</td><td>{mid([x[1] for x in v])} %</td><td>{len(v)}</td></tr>" for p, v in sorted(rows.items(), key=lambda r: -len(r[1]))[:25])
    return f"""<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Visitors · niklas-abraham.de</title><style>{CSS}</style><main>
<h1>Visitors of niklas-abraham.de</h1><p>{f"Only <b>{E(only)}</b> · <a href='{E(link(page=''))}'>show all pages</a>" if only else f"Counting since {first or 'today'}."}</p>
<nav>{"".join(f"<a href='{E(link(days=d))}'{' class=on' if d == days else ''}>{l}</a>" for d, l in ((1, 'Today'), (7, '7 days'), (30, '30 days'), (90, '90 days'), (365, 'Year')))}</nav>
<section class="w"><div class="s"><div><b>{n0(people)}</b><span>people</span></div><div><b>{n0(views)}</b><span>page views</span></div><div><b>{n0(rd[0])}</b><span>readers who pressed Allow</span></div><div><b>{n0(rd[1])}</b><span>came back on another day</span></div></div></section>
<section class="w" style="margin-top:14px"><h2>{"Views per hour" if days == 1 else "People per day"}</h2>{chart}</section>
<div class="g">{table("Pages", pages, lambda p: f"<a href='{E(link(page=p))}'>{E(p)}</a>")}{table("Where they came from", src)}{table("Countries", land, flag)}{table("Devices", dev)}
<section class="w"><h2>Reading, only from people who pressed Allow</h2><table><tr><th></th><th>time</th><th>read to</th><th>readings</th></tr>{reading or "<tr><td>nothing yet</td></tr>"}</table></section></div>
<p style="margin-top:18px">A person is counted once a day: somebody who comes on three days is three here. People behind one office connection with the same browser count as one. Known robots and people who pressed No are left out. "Direct or unknown" also holds apps that do not say where a link was opened; a link with <code>?from=linkedin</code> at its end always counts as LinkedIn. Time and depth are the middle values. Countries: <a href="https://db-ip.com">IP Geolocation by DB-IP</a>.</p></main></html>"""

NAMES = json.loads((Path(__file__).parent / "countries.json").read_text())

class Web(BaseHTTPRequestHandler):
    def log_message(self, *a): pass
    def address_string(self): return ""
    def out(self, code, body=b"", kind="text/html; charset=utf-8"):
        self.send_response(code); self.send_header("Content-Type", kind); self.send_header("Content-Length", str(len(body))); self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Security-Policy", "default-src 'none'; style-src 'unsafe-inline'"); self.end_headers(); self.wfile.write(body)
    def do_GET(self):
        u = urllib.parse.urlsplit(self.path)
        if u.path == "/health": return self.out(200, b"ok")
        self.out(200, page(urllib.parse.parse_qs(u.query)).encode()) if u.path == "/" else self.out(404)

class Beacon(Web):
    def do_GET(self): self.out(404)
    def do_POST(self):
        n = int(self.headers.get("Content-Length") or 0)
        if self.path != "/_c" or not 0 < n < 1000: return self.out(400)
        try: read(json.loads(self.rfile.read(n))); self.out(204)
        except (ValueError, KeyError, TypeError, AttributeError): self.out(400)

class UnixHTTP(socketserver.ThreadingMixIn, socketserver.UnixStreamServer): daemon_threads = True

if __name__ == "__main__":
    for f in (listen, tidy): threading.Thread(target=f, daemon=True).start()
    p = RUN / "web.sock"; p.unlink(missing_ok=True); b = UnixHTTP(str(p), Beacon); p.chmod(0o666); threading.Thread(target=b.serve_forever, daemon=True).start()
    print("counting", flush=True); ThreadingHTTPServer(("0.0.0.0", 8080), Web).serve_forever()
