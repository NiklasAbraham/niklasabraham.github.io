#!/usr/bin/env bash
# Preview of the article with all new figures, from the mirror golive.py makes. Usage: preview.sh [port]   -> http://127.0.0.1:<port>/blog/2026/steel/
set -euo pipefail
H=$(cd "$(dirname "$0")" && pwd); python3 "$H/golive.py" preview; M=$HOME/.cache/steel-anat/repo; cd "$M"
bash bin/steel_article/dev/css.sh >/dev/null 2>&1 || true
sed 's#O=$HOME/.cache/steel-preview;#O=$HOME/.cache/steel-anat/out;#' bin/steel_article/dev/preview.sh > bin/steel_article/dev/preview_anat.sh
bash bin/steel_article/dev/preview_anat.sh "${1:-}"
