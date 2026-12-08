#!/usr/bin/env bash
# Second pass (Dec 8): the free Wikimedia "dress" was a worn green dress (now old_dress) and "drink" showed
# a child with a wine glass, so make a blue dress and a girl drinking from a plain glass on Gemini Lite.
# Estimate about $0.10 (2 images); hard stop MAX_USD (default $0.15). Rebuilds, commits and pushes the Unit 2 branch.
#   bash english-foundations/tools/unit2/last_photos.sh
set -uo pipefail
cd "$(dirname "$0")/../.."
MAX_USD="${MAX_USD:-0.15}"
V=/tmp/efz-venv
[ -x "$V/bin/python" ] || { python3 -m venv "$V" && "$V/bin/pip" install -q -U google-genai pillow; } || exit 1
KEY="$(/usr/bin/security find-generic-password -s gemini-api-key -w 2>/dev/null | tr -d '[:space:]')"
[ -n "$KEY" ] || { echo "No Gemini key in the Keychain (gemini-key set)."; exit 1; }
export GEMINI_API_KEY="$KEY"
unset GOOGLE_API_KEY
export GEMINI_RUN_ID="unit2_last_$(date +%Y%m%d_%H%M%S)"

"$V/bin/python" tools/make_unit2_photos.py --only drink,dress --force --max-usd "$MAX_USD" || true
"$V/bin/python" tools/gemini_usage.py --since "$GEMINI_RUN_ID"
node tools/build_standalone.mjs || echo "rebuild failed"
node tools/validate_curriculum.mjs | tail -1
for f in media/photos media/CREDITS.json index.html tools/gemini_usage.jsonl; do [ -e "$f" ] && git add "$f"; done
git commit -qm "Unit 2: a blue dress and a girl drinking from a plain glass (Gemini Lite)" || echo "nothing new to commit"
git push org easy-english-unit2 || echo "push failed; the commit is saved locally"
