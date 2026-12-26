#!/bin/sh
# Compile the site's real main.css for the dev page (dart-sass as Jekyll runs it, about 1 s).
cd "$(dirname "$0")/../../.." || exit 1
w=$(sed -n 's/^max_width: *\([^ ]*\).*/\1/p' _config.yml | head -1)
sed -e '1,/^---$/{/^---$/d}' -e '/^---$/d' -e '/^# Only/d' -e "s/{{ site.max_width }}/$w/" assets/css/main.scss | ~/.cache/nab-site/dart-sass/sass --stdin --load-path=_sass --style=compressed --no-source-map > bin/steel_article/dev/main.css.tmp && mv bin/steel_article/dev/main.css.tmp bin/steel_article/dev/main.css
