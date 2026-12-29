# people: "Who skis?" (29 Dec 2026)

Files: machines/people.mjs, people.live.js, people.layers.json. 1 unit = 1 m. Up to 6 rows and 9 countries.

## Numbers -> source
All shares, bands, years and definitions are read at build time from notes/data/who_machine.json (source keys there: Sport Schweiz 2020 and Spectra in notes/81; Norway, Sweden, Finland, Czechia in notes/83; Germany: see its `src`). After a change of the file: build, layers, copy fragment.html to assets/ski-article/iso/people.html, poster.
- The boards show the percentage as in the file. People on snow = round(share x 20), so 2.3 % is nobody and 4 % is one.
- "(100 minus never)" in the Austrian definition is left out of the sentence; the unit "francs / euros a month" moves from the first income band to the line below.
- A group outside the total: Norway's youngest (6 to 15) and Switzerland's (10 to 14) are not in the share of all (16 / 15 and older); the sentence names the age range.

## Assumed
Village, slope, lift, heights and depths of the steps, trees about 4 m, everybody 1.75 m tall. The lift runs empty so that every person drawn can be counted. The steps change depth and height with the number of rows; total depth 22.2 m, total rise 9.6 m.

## Checks
shots/people_test.py (moments | act chromium), shots/people_final.py (webkit | poster). Still made from the standalone page because the local preview on 4015 was not running; posters.py people remakes it from the article.
Parts are painted in a fixed order (as in resort), without shapes for the audit, so `--audit` prints 'audit failed' with about 77 problems: every part counts as loose and most items have no shape.
Look at it once with the ground: add `b.box('square', 0, 0, 0, XM, YB, HT)` and a box under each lift mast. What is then left are counter, chimney with cap and sign (they hang on the hand-drawn hut) and the fountain column, which stands in the open basin on purpose. This found a bench back that hung in the air (29 Dec 2026, now on two uprights).
On the snow the skiers stand as far apart as the fullest row of all countries allows (`place` in people.live.js).
