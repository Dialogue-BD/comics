#!/usr/bin/env bash
# Audit redo (Dec 8): 5 free Wikimedia picks didn't fit (a colour painting for the black-and-white movie,
# three starfish for "a lot", a market stall for bananas, a ridden black horse in a crowd, a headless hen).
# Gemini Lite, about $0.25; hard stop MAX_USD (default $0.35).
#   bash english-foundations/tools/unit2/audit_redo.sh
set -uo pipefail
cd "$(dirname "$0")/../.."
MAX_USD="${MAX_USD:-0.35}"
V=/tmp/efz-venv
[ -x "$V/bin/python" ] || { python3 -m venv "$V" && "$V/bin/pip" install -q -U google-genai pillow; } || exit 1
KEY="$(/usr/bin/security find-generic-password -s gemini-api-key -w 2>/dev/null | tr -d '[:space:]')"
[ -n "$KEY" ] || { echo "No Gemini key in the Keychain (gemini-key set)."; exit 1; }
export GEMINI_API_KEY="$KEY"
unset GOOGLE_API_KEY
export GEMINI_RUN_ID="unit12_redo_$(date +%Y%m%d_%H%M%S)"

"$V/bin/python" tools/make_unit2_photos.py --only old_bw_movie,lots_starfish,yellow_bananas,black_horse,white_hen --force --max-usd "$MAX_USD" || true
"$V/bin/python" tools/gemini_usage.py --since "$GEMINI_RUN_ID"
node tools/build_standalone.mjs || echo "rebuild failed"
node tools/validate_curriculum.mjs | tail -1
for f in media/photos media/CREDITS.json index.html tools/gemini_usage.jsonl; do [ -e "$f" ] && git add "$f"; done
git commit -qm "Units 1-2: redo 5 audit photos (movie, starfish, bananas, black horse, white hen)" || echo "nothing new to commit"
git push org easy-english-unit2 || echo "push failed; the commit is saved locally"
