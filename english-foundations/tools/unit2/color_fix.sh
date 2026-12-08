#!/usr/bin/env bash
# Lesson 10 colour fix (Dec 8): 17 photos whose colour didn't match the word (brown hen and egg for
# "white", red sneakers for "white shoes", a brown horse for "black horse", a brown-and-white horse for "black-and-white", ...). 4 try free Wikimedia
# photos first (white hen, white duck, black horse, bananas, an old black-and-white movie still); the rest are Gemini Lite.
# Estimate $0.60 to $0.85; hard stop MAX_USD (default $1.05).
#   bash english-foundations/tools/unit2/color_fix.sh
set -uo pipefail
cd "$(dirname "$0")/../.."
MAX_USD="${MAX_USD:-1.05}"
V=/tmp/efz-venv
[ -x "$V/bin/python" ] || { python3 -m venv "$V" && "$V/bin/pip" install -q -U google-genai pillow; } || exit 1
KEY="$(/usr/bin/security find-generic-password -s gemini-api-key -w 2>/dev/null | tr -d '[:space:]')"
[ -n "$KEY" ] || { echo "No Gemini key in the Keychain (gemini-key set)."; exit 1; }
export GEMINI_API_KEY="$KEY"
unset GOOGLE_API_KEY
export GEMINI_RUN_ID="unit2_color_$(date +%Y%m%d_%H%M%S)"

"$V/bin/python" tools/make_unit2_photos.py --only white_hen,white_duck,white_egg,white_shoes,bw_shoes,white_house_plain,black_horse,red_house_yellow_trees,lots_yellow_chairs,lots_white_chairs,old_yellow_chair,white_coffee_table,red_chair,white_cup,yellow_bananas,old_bw_movie,pinto_horse --force --max-usd "$MAX_USD" || true
"$V/bin/python" tools/gemini_usage.py --since "$GEMINI_RUN_ID"
node tools/build_standalone.mjs || echo "rebuild failed"
node tools/validate_curriculum.mjs | tail -1
for f in media/photos media/CREDITS.json index.html tools/gemini_usage.jsonl; do [ -e "$f" ] && git add "$f"; done
git commit -qm "L10: photos whose colours match the words" || echo "nothing new to commit"
git push org easy-english-unit2 || echo "push failed; the commit is saved locally"
