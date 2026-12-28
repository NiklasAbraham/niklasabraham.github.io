#!/bin/bash
# Codex researchers in parallel, one per brief; notes land in bin/steel_article/notes/ (start as a capped user unit, see README)
# Usage: run_codex.sh [brief ids, e.g. 80_early_metals 90_industrial_age]   (default: all briefs)
D=$HOME/code/niklasabraham.github.io/bin/steel_article
mkdir -p $D/notes/logs; ids=("$@"); [ $# -gt 0 ] || ids=($(cd $D/briefs && ls [1-9]*.txt | sed 's/.txt$//'))
for id in "${ids[@]}"; do f=$D/briefs/$id.txt
 ( cat $D/briefs/000_common.txt; echo; case $id in 80_*|90_*|1[0-9][0-9]_*) cat $D/briefs/005_round2.txt; echo;; esac; cat $f ) | timeout 3000 codex exec --skip-git-repo-check -m gpt-6.3-astra -s workspace-write -c sandbox_workspace_write.network_access=true -c web_search='"live"' -c model_reasoning_effort='"high"' -C $D -o $D/notes/logs/$id.last.md - > $D/notes/logs/$id.log 2>&1 &
 sleep 2; done; wait; echo ALL DONE > $D/notes/logs/done
