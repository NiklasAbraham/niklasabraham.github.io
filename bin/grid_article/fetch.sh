#!/bin/bash
# Energy-Charts (Fraunhofer ISE, CC BY 4.0) data for the grid post; retries while the API answers 503. Output: cache/*.json
cd "$(dirname "$0")/cache"; A=https://api.energy-charts.info
get(){ for i in $(seq 60); do [ -s $2.json ] && grep -q unix_seconds $2.json && return; curl -s -4 -m 90 "$A/$1" -o $2.json; grep -q unix_seconds $2.json && { echo ok $2; sleep 4; return; }; sleep 60; done; echo "failed $2"; }
get "frequency?region=DE-Freiburg&start=2025-04-28T10:00Z&end=2025-04-28T11:30Z" freq_2025-04-28
get "public_power?country=es&start=2025-04-27&end=2025-04-30" es
get "public_power?country=pt&start=2025-04-27&end=2025-04-30" pt
get "frequency?region=DE-Freiburg&start=2021-01-08T12:30Z&end=2021-01-08T15:30Z" freq_2021-01-08
echo FETCH DONE
