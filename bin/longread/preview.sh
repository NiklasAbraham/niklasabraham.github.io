#!/usr/bin/env bash
# preview.sh <x> [port]: assembles the draft and renders this post alone with the site's gems into ~/.cache/lr-preview-<x>/site (about 15 s). Lead only.
set -uo pipefail
R=$(cd "$(dirname "$0")/../.." && pwd); x=$1; O=$HOME/.cache/lr-preview-$x; mkdir -p "$O"; python3 "$R/bin/longread/assemble.py" "$x"; D=$(awk -v x="$x:" '$0==x{f=1} f&&$1=="date:"{print $2; exit}' "$R/bin/longread/posts.yml")
docker run --rm --cpus 2 -v "$R":/repo:ro -v "$O":/out tbm-base bash -c '
 mkdir /w && cd /w && cp -r /repo/_config.yml /repo/_data /repo/_includes /repo/_layouts /repo/_sass /repo/_plugins /repo/Gemfile . 2>/dev/null
 mkdir -p _posts assets && cp /repo/bin/'$x'_article/cache/post.md _posts/'$D'-'$x'.md && cp -r /repo/assets/css /repo/assets/json assets/ 2>/dev/null
 printf "imagemagick:\n  enabled: false\nexternal_sources: []\nfuture: true\n" > o.yml
 JEKYLL_ENV=production bundle exec jekyll build --config _config.yml,o.yml -d /out/site 2>&1 | grep -v "Deprecation" | grep -v "from /usr" | tail -8; chown -R '"$(id -u):$(id -g)"' /out'
for d in "$R"/assets/*; do b=$(basename "$d"); [ "$b" = css ] || { rm -rf "$O/site/assets/$b"; ln -s "$d" "$O/site/assets/$b"; }; done
ls -la "$O/site/blog/${D%%-*}/$x/index.html"
if [ -n "${2:-}" ] && ! curl -s -o /dev/null "127.0.0.1:$2/"; then setsid nohup python3 -m http.server "$2" --bind 127.0.0.1 -d "$O/site" >/dev/null 2>&1 < /dev/null & fi
