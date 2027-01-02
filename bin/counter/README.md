# Visitor counter

Counts who reads niklas-abraham.de, on this server, without another company (Niklas, 2 January 2027). Overview: https://counter.niklas-abraham.de, behind
the desk's login gate (Traefik middleware `niklasos-auth`).

| Part | What it does |
|---|---|
| `nginx.conf` (top, `access_log`, `/_c`) | Sends one line per page opened in a browser to `hit.sock`. Needs the header `Sec-Fetch-Dest: document`, which browsers send and most robots do not. `nab_consent=no` is never sent |
| `counter.py` | Turns a line into day, hour, page, source, country, device and a mark for the day; stores no address and no browser name. Overview on port 8080 |
| `_includes/consent.html`, `assets/js/consent.js`, `_sass/_consent.scss` | The notice. Allow: cookie `nab_id`, reading time and depth. No: not counted at all. No answer: counted without a cookie. "Cookies" in the footer opens it again |
| `_pages/datenschutz.md`, section 4 | What visitors are told. **Change it in the same commit as what is stored** |
| `~/.local/share/blog-counter/` | `data/counter.sqlite`, the day's salt, the country table (DB-IP Lite, CC BY 4.0, renewed monthly); `run/` the sockets. Not in git |

- **People** are counted once a day. The salt changes at midnight, so days cannot be joined; only people who pressed Allow can be seen coming back.
- **Links to share:** put `?from=linkedin` (or `whatsapp`, `email`, `x`, `cv`, any name in `SOURCES`) at the end, because apps often hide where a link was opened.
- **Your own visits:** press "No" once on each of your devices.
- If the counter is down the site runs on and those views are lost.
- Test: `~/code/MasterThesis/050_system/pyenv/py bin/counter/test.py <site image>` (real browsers, own containers, touches nothing live). Start: `docker compose up -d --build counter`, then `site`.
