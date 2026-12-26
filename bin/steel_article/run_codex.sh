#!/bin/bash
# seven Codex researchers in parallel; notes land in bin/steel_article/notes/ (start as a capped user unit, see README)
D=$HOME/code/niklasabraham.github.io/bin/steel_article
for f in $D/briefs/[1-9]*.txt; do id=$(basename $f .txt)
 ( cat $D/briefs/000_common.txt; echo; cat $f ) | timeout 3000 codex exec --skip-git-repo-check -m gpt-6.3-astra -s workspace-write -c sandbox_workspace_write.network_access=true -c web_search='"live"' -c model_reasoning_effort='"high"' -C $D -o $D/notes/logs/$id.last.md - > $D/notes/logs/$id.log 2>&1 &
 sleep 2; done; wait; echo ALL DONE > $D/notes/logs/done
