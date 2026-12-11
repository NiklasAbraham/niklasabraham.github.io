#!/bin/bash
# Generate every image of prompts.py with flux-3-image-klein (BFL API), 2 candidates each, into raw/ (gitignored).
cd "$(dirname "$0")"
B=~/code/ConceptsPlots/100_code/180_flux_images/scripts/bfl.py
export BFL_ENV_FILE=~/code/ConceptsPlots/.env
for k in $(python3 -c "import prompts; print(' '.join(prompts.P))"); do
  [ -n "$1" ] && [[ " $* " != *" $k "* ]] && continue
  p=$(python3 -c "import prompts; print(prompts.P['$k'] + ' ' + prompts.SERIES)")
  python3 $B run flux-3-image-klein --prompt "$p" --aspect 16:9 --n 2 --out raw/ --name "$k" --job coffee-post || echo "FAIL $k"
done
echo ALL DONE
