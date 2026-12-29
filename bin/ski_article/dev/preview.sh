#!/usr/bin/env bash
# Fast preview: renders only this post (no other posts, no image conversion) with the site's own gems. Full build = docker compose build site.
# Needs the image tbm-base (Dockerfile up to "COPY . ."). Output: ~/.cache/ski-preview, assets linked to the repo. Usage: preview.sh [port]
set -euo pipefail
R=$(cd "$(dirname "$0")/../../.." && pwd); O=${SKI_PREVIEW:-$HOME/.cache/ski-preview}; mkdir -p "$O"
docker run --rm --cpus 2 -v "$R":/repo:ro -v "$O":/out tbm-base bash -c '
 mkdir /w && cd /w && cp -r /repo/_config.yml /repo/_data /repo/_includes /repo/_layouts /repo/_sass /repo/_plugins /repo/Gemfile . 2>/dev/null
 mkdir -p _posts assets && cp /repo/bin/ski_article/dev/post.md _posts/2026-12-29-skiing.md && cp -r /repo/assets/css /repo/assets/json assets/ 2>/dev/null
 printf "imagemagick:\n  enabled: false\nexternal_sources: []\n" > o.yml
 JEKYLL_ENV=production bundle exec jekyll build --config _config.yml,o.yml -d /out/site 2>&1 | grep -v "Deprecation" | grep -v "from /usr" | tail -30; chown -R '"$(id -u):$(id -g)"' /out'
for d in "$R"/assets/*; do b=$(basename "$d"); [ "$b" = css ] || { rm -rf "$O/site/assets/$b"; ln -s "$d" "$O/site/assets/$b"; }; done
ls "$O/site/blog/2026"; [ -z "$(find "$O/site/blog/2026/skiing/index.html" -mmin +1)" ] || { echo "BUILD FAILED, the page is an old one"; exit 1; }
if [ -n "${1:-}" ] && ! curl -s -o /dev/null "127.0.0.1:$1/"; then setsid nohup python3 -m http.server "$1" --bind 127.0.0.1 -d "$O/site" >/dev/null 2>&1 < /dev/null & fi
