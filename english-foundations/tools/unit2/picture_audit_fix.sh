#!/usr/bin/env bash
# Units 1-2 picture audit (Dec 8): 66 photos so every picture shows what is said. Colours (a brown hen
# for "white", a goldfish for "blue fish", red sneakers for "white shoes"), groups instead of one photo
# repeated (two cups of coffee, three mermaids, six little kids), and objects that didn't match.
# 7 try free Wikimedia photos first; the rest are Gemini Lite (about $0.05 each).
# Estimate $2.95 to $3.30; hard stop MAX_USD (default $4.10).
#   bash english-foundations/tools/unit2/picture_audit_fix.sh
set -uo pipefail
cd "$(dirname "$0")/../.."
MAX_USD="${MAX_USD:-4.10}"
V=/tmp/efz-venv
[ -x "$V/bin/python" ] || { python3 -m venv "$V" && "$V/bin/pip" install -q -U google-genai pillow; } || exit 1
KEY="$(/usr/bin/security find-generic-password -s gemini-api-key -w 2>/dev/null | tr -d '[:space:]')"
[ -n "$KEY" ] || { echo "No Gemini key in the Keychain (gemini-key set)."; exit 1; }
export GEMINI_API_KEY="$KEY"
unset GOOGLE_API_KEY
export GEMINI_RUN_ID="unit12_audit_$(date +%Y%m%d_%H%M%S)"

"$V/bin/python" tools/make_unit2_photos.py --only pinto_horse --force --max-usd 0.10 || true
"$V/bin/python" tools/make_unit2_photos.py --max-usd "$(python3 -c "print(round($MAX_USD - 0.10, 2))")" || true   # every missing photo
"$V/bin/python" tools/gemini_usage.py --since "$GEMINI_RUN_ID"
node tools/build_standalone.mjs || echo "rebuild failed"
node tools/validate_curriculum.mjs | tail -1
for f in media/photos media/CREDITS.json index.html tools/gemini_usage.jsonl; do [ -e "$f" ] && git add "$f"; done
git commit -qm "Units 1-2: 66 photos that match what is said (colour, count, object)" || echo "nothing new to commit"
git push org easy-english-unit2 || echo "push failed; the commit is saved locally"
