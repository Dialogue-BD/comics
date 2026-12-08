#!/usr/bin/env bash
# Make the last 3 Unit 2 pictures that were still drawings: drink, dress (blue) and old_dress.
# Each tries a free Wikimedia Commons photo first and is generated on Gemini Lite only if none fits.
# Estimate $0 to $0.15; hard stop MAX_USD (default $0.20). Rebuilds, commits and pushes the Unit 2 branch.
#   bash english-foundations/tools/unit2/last_photos.sh
set -uo pipefail
cd "$(dirname "$0")/../.."
MAX_USD="${MAX_USD:-0.20}"
V=/tmp/efz-venv
[ -x "$V/bin/python" ] || { python3 -m venv "$V" && "$V/bin/pip" install -q -U google-genai pillow; } || exit 1
KEY="$(/usr/bin/security find-generic-password -s gemini-api-key -w 2>/dev/null | tr -d '[:space:]')"
[ -n "$KEY" ] || { echo "No Gemini key in the Keychain (gemini-key set)."; exit 1; }
export GEMINI_API_KEY="$KEY"
unset GOOGLE_API_KEY
export GEMINI_RUN_ID="unit2_last_$(date +%Y%m%d_%H%M%S)"

"$V/bin/python" tools/make_unit2_photos.py --only drink,dress,old_dress --max-usd "$MAX_USD" || true
"$V/bin/python" tools/gemini_usage.py --since "$GEMINI_RUN_ID"
node tools/build_standalone.mjs || echo "rebuild failed"
node tools/validate_curriculum.mjs | tail -1
for f in media/photos media/CREDITS.json index.html tools/gemini_usage.jsonl; do [ -e "$f" ] && git add "$f"; done
git commit -qm "Unit 2: photos for drink, dress and old dress (last drawings gone)" || echo "nothing new to commit"
git push org easy-english-unit2 || echo "push failed; the commit is saved locally"
