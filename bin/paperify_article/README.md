# Paperify long read: where the numbers come from

`_posts/2026-11-26-paperify.md` (`/blog/2026/paperify/`): a PDF maker that runs in the reader's browser. No data pipeline in the sense of
the other posts: the figures are two drawn SVGs (Figure 2 "what runs where", Figure 5 "why the widgets were cut"), an HTML table (Figure 4,
the audit) and screenshots of the tool (Figures 1 and 3). The numbers come from tests in the project repository
(`NiklasAbraham/friction-project-hub`, folder `browser/`, private); each one is listed under "The numbers" in the post and here.

| Number in the post | Source in the project repository | How it was made |
|---|---|---|
| Florence-2-base-ft 0.23 B parameters, MIT | Hugging Face model card (read 26 Nov 2026) | web page, no test |
| download about 270 MB, memory about 1.5 GB, 9.5 s per caption, 2.33 / 5 | `browser/bench/RESULTS.md`, Table 1 and "Blind caption rating" (24 Nov 2026) | `bench/run.mjs`, `bench/analyze.py`, `bench/blind_score.py`; headless Chromium, `taskset -c 6,7`, two threads, 10 items per model, 30 figures rated blind by one AI rater |
| paper 5.9 to 8.0, newspaper 5.1 to 7.0 | `browser/STYLE_REVIEW.md` (24 and 25 Nov 2026) | `browser/test/compare.py` side-by-side sheets of the browser PDFs and the GPU version's PDFs, scored by AI reviewers (Sonnet), two rounds |
| 26 + 268 requests, 13.1 + 3.1 MB, 34 s, 15 + 6 pages | `node browser/e2e/network-audit.mjs --domain <domain> --captions off <article>` (26 Nov 2026) | Playwright records every response by host; `docker stats` samples the three containers; the article was the weight-space post used as a test page |
| peak CPU 11.6 % / 3.4 % / 0 % (warm), 96 % (cold) | same run, run twice | the first run after a redeploy has an empty file cache |
| WebKit run: 265 MB, 20 to 30 s per figure, 9 figures, 4 min 47 s | an ad-hoc Playwright WebKit script (26 Nov 2026, not kept) against a development build, `?captions=device&stall=1200` | Linux WebKit, one thread (the page is not cross-origin isolated); this measures the engine, not Safari on a Mac |
| the visitor whose run stopped: 30 s, 17 s, then a second request for the app script | the reverse proxy's access log, 25 Nov 2026 | read by hand; addresses are not published |
| 50 certificates per registered domain per week; 25 new hosts per week | Let's Encrypt rate-limit page (read 26 Nov 2026); `deploy/paperify/.env` `CERT_BUDGET` | |

Screenshots (`assets/paperify-article/*.webp`) were taken from the live app with `deploy`-time Playwright (`pp-shots.mjs`, not kept) on the
Wikipedia article "Platonic solid" (CC BY-SA 4.0), converted to WebP at 1600 px wide. The thumbnail is `paperify()` in `bin/thumbs/build.py`
(`python3 bin/thumbs/build.py paperify`).

The AI notice, the byline and the source tags follow the other posts (`_includes/pp-ref.html`, `pp-refs.html`, `_data/paperify_article/refs.yml`).
