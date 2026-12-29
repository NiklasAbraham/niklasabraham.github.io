#!/bin/bash
# Codex researchers, one capped user unit per brief (own memory cap, so one crash never takes the others along); notes land in notes/, logs in notes/logs/.
# run_codex.sh [brief ids]            start (default: all briefs)
# run_codex.sh resume [brief ids]     go on with the session named in the log
D=$(cd "$(dirname "$0")" && pwd); mkdir -p $D/notes/logs $D/notes/data; R=; [ "$1" = resume ] && { R=1; shift; }
ids=("$@"); [ $# -gt 0 ] || ids=($(cd $D/briefs && ls [1-9]*.txt | sed 's/.txt$//'))
for id in "${ids[@]}"; do L=$D/notes/logs/$id
 if [ -n "$R" ]; then S=$(grep -m1 "session id" $L.log | awk '{print $NF}'); echo "Your process was killed for memory (cap 2 GB for you and your children: stream large files, delete downloads from memory, no headless browser). Go on where you stopped. FIRST write everything you have found so far into your notes file and the CSVs, then continue the brief and save after every section. 25 minutes from now, then finish with the Refs list." > $L.in; C="resume $S -"; else cat $D/briefs/000_common.txt <(echo) $D/briefs/$id.txt > $L.in; C="-"; fi
 systemd-run --user --unit=ski-codex-$id --collect -p CPUQuota=30% -p MemoryMax=2G -p OOMPolicy=continue -p Nice=15 -p RuntimeMaxSec=2400 -p WorkingDirectory=$D -p StandardInput=file:$L.in -p StandardOutput=append:$L.log -p StandardError=append:$L.log -E PATH="$PATH" -E HOME=$HOME \
  codex exec --skip-git-repo-check -m gpt-6.3-astra -s workspace-write -c sandbox_workspace_write.network_access=true -c 'web_search="live"' -c 'model_reasoning_effort="high"' -C $D -o $L.last.md $C 2>&1 | tail -1
done
