#!/bin/bash
# OpenStreetMap extracts for the atlas (Overpass). Output: cache/atlas/*.json
cd "$(dirname "$0")/cache/atlas"
A='area["ISO3166-1"="DE"][admin_level=2]->.d;'
q(){ [ -s "$1.json" ] && return; for u in https://overpass-api.de/api/interpreter https://overpass.private.coffee/api/interpreter https://maps.mail.ru/osm/tools/overpass/api/interpreter; do
 curl -sS -m 600 -A "map-build/1.0" --data-urlencode "data=[out:json][timeout:500][maxsize:1500000000];$A$2" "$u" -o "$1.tmp" -w "$1 %{http_code} %{size_download}\n"
 if head -c 200 "$1.tmp" | grep -q '"version"' && ! grep -q '"remark"' "$1.tmp"; then mv "$1.tmp" "$1.json"; return; fi; sleep 5; done; echo "FAIL $1"; }
q yards 'nwr["railway"="yard"](area.d);out tags center;nwr["railway:yard:purpose"](area.d);out tags center;'
q water 'way["waterway"~"river|canal|fairway"]["CEMT"~"^(IV|V|VI|VII)"](area.d);out tags geom;'
q mw 'way["highway"="motorway"](area.d);out tags geom;'
q rail 'way["railway"="rail"]["usage"="main"][!"service"](area.d);out tags geom;'
q kv 'nwr["name"~"KV-Terminal|Umschlagbahnhof|Containerterminal|Container-Terminal|Container Terminal"]["landuse"](area.d);out tags center;'
curl -sS -m 300 -A "map-build/1.0" --data-urlencode 'data=[out:json][timeout:200];way["waterway"~"river|canal"]["name"~"Rhin|Rhein|Grand Canal"](47.5,7.4,49.1,8.5);out tags geom;' https://overpass-api.de/api/interpreter -o upper.json
