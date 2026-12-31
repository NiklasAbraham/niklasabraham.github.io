# Fact check of one part of a long read (you did not write it; its writer has finished, so you may edit its files)
Files: `bin/<x>_article/prose/NN_*.md`, `refs/NN.yml`, `notes/NN.md`, its figures `assets/js/lr/<x>/*.js` named in the `@@FIG js="…"@@` lines, data `assets/<x>-article/`.
1. Compare every number, date, name, unit and claim in the prose, captions and figure step texts with the notes. Recompute the worked sums. Check that text, table, caption and figure agree with each other.
2. Open the sources of the 12 to 20 claims that matter most or look odd (a wrong decimal, a wrong year, capacity mixed with energy, votes with capital, register entry with company, snippet-only claims, statements of a "largest / first / only", anything about a named person or company of 2025/2026). A dead link: find the working address.
3. Correct errors in place with small edits: right number and right source, or soften, or cut. Keep the writer's style (plain British English, no em dashes, no "not X but Y"). Do not restructure or add sections. Statements with a strong number and no `{% ref %}`: add a source or remove the number.
4. Afterwards `python3 bin/longread/assemble.py <x> --only NN` must print no ERR, and for every changed module `python3 bin/longread/fig.py <x> <module> --w 1280` no ERROR.

Budget: 25 minutes and 120k tokens, no sub-agents, no git writes, no other files. Report under 150 words: how many errors, the five most important (was → is), what stays uncertain.
