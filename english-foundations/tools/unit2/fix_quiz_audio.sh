#!/usr/bin/env bash
# Remake 14 plain photos (hand_8 showed seven fingers; 13 came out as a framed card on a backdrop), make
# the last 3 drawings into photos (drink, dress, old_dress: free Wikimedia photo first), then
# re-record the quiz replies whose English was fixed ("Here's the a few people!" -> "Yes! That's a few
# people!") in Unit 2 and L34, plus the 4 Unit 2 lines the audit heard wrong, then check Unit 2 again.
# Estimate about $0.80-0.90 (up to 17 photos at about $0.05, about 50 short takes, the audio check); hard stop MAX_USD (default $1.15).
#   bash english-foundations/tools/unit2/fix_quiz_audio.sh
set -uo pipefail
cd "$(dirname "$0")/../.."
MAX_USD="${MAX_USD:-1.15}"
V=/tmp/efz-venv
[ -x "$V/bin/python" ] || { python3 -m venv "$V" && "$V/bin/pip" install -q -U google-genai pillow; } || exit 1

KEY="$(/usr/bin/security find-generic-password -s gemini-api-key -w 2>/dev/null | tr -d '[:space:]')"
[ -n "$KEY" ] || { echo "No Gemini key in the Keychain (gemini-key set)."; exit 1; }
export GEMINI_API_KEY="$KEY"
unset GOOGLE_API_KEY
export GEMINI_RUN_ID="unit2_fix_$(date +%Y%m%d_%H%M%S)"
spent() { "$V/bin/python" tools/unit2/run_spend.py "$GEMINI_RUN_ID"; }
check_cap() {
  "$V/bin/python" -c "import sys; sys.exit(0 if $(spent) < $MAX_USD else 1)" && return 0
  echo "Budget reached: \$$(spent) of \$$MAX_USD. Stopping."; "$V/bin/python" tools/gemini_usage.py --since "$GEMINI_RUN_ID"; exit 0
}

echo "── 14 photos again, plus 3 new ones (free stock first)"
"$V/bin/python" tools/make_unit2_photos.py --force --max-usd 1.00 \
  --only hand_8,lots_zebras,lots_stars,lots_books,lots_birds,baby_mermaid,short_glass,old_bike,blue_bird,yellow_dress,kilt_warrior,blue_flowers,red_flower,white_flower,drink,dress,old_dress || true
check_cap

node tools/extract_coach_lines.mjs >/dev/null
echo "── Changed lines (Unit 2 and L34)"
"$V/bin/python" tools/generate_coach_audio.py --unit 2 || true
check_cap
"$V/bin/python" tools/generate_coach_audio.py --lesson L34 || true
check_cap
echo "── 4 lines the audit heard wrong"
"$V/bin/python" tools/generate_coach_audio.py --unit 2 --force --only L07_s31_i3,L08_s19_i2,L09_s19_i0,L09_s30_f3 || true
check_cap
echo "── Check Unit 2 again"
"$V/bin/python" tools/audit_audio.py --unit 2 || true
echo "── Spend for this run"
"$V/bin/python" tools/gemini_usage.py --since "$GEMINI_RUN_ID"

node tools/build_standalone.mjs || echo "rebuild failed"
node tools/validate_curriculum.mjs | tail -1
for f in media/photos media/CREDITS.json media/coach index.html tools/audio_audit tools/gemini_usage.jsonl tools/coach_clips_base.json; do [ -e "$f" ] && git add "$f"; done
git commit -qm "Unit 2: remake 14 photos, re-record fixed quiz replies and 4 misheard lines" || echo "nothing new to commit"
git push org easy-english-unit2 || echo "push failed; the commit is saved locally"
