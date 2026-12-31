#!/bin/sh
# the site's real main.css for the figure pages -> bin/longread/dev/main.css (about 1 s)
cd "$(dirname "$0")/../.." || exit 1; mkdir -p bin/longread/dev
w=$(sed -n 's/^max_width: *\([^ ]*\).*/\1/p' _config.yml | head -1)
sed -e '1,/^---$/{/^---$/d}' -e '/^---$/d' -e '/^# Only/d' -e "s/{{ site.max_width }}/$w/" assets/css/main.scss | ~/.cache/nab-site/dart-sass/sass --stdin --load-path=_sass --style=compressed --no-source-map > bin/longread/dev/main.css.$$ && mv bin/longread/dev/main.css.$$ bin/longread/dev/main.css
