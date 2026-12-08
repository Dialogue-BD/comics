#!/usr/bin/env bash
# Unit 2 (L06-L10): make the new pictures, direct and record every line, check every line
# against its text (re-recording any that don't match), rebuild, commit, push, open a preview.
# The whole run stops once this run's Gemini spend reaches MAX_USD (default $14.50, the cap Tim approved on Dec 8).
#   bash english-foundations/tools/upgrade_unit2.sh            # or: MAX_USD=20 bash …
set -uo pipefail
cd "$(dirname "$0")/.."
ROOT="$(cd .. && pwd)"
MAX_USD="${MAX_USD:-14.50}"

V=/tmp/efz-venv
echo "── Setting up Python"
[ -x "$V/bin/python" ] || python3 -m venv "$V" || exit 1
"$V/bin/pip" install -q -U google-genai pillow || exit 1

# The key comes from the macOS Keychain (item "gemini-api-key"), never from a prompt.
KEY="$(/usr/bin/security find-generic-password -s gemini-api-key -w 2>/dev/null | tr -d '[:space:]')"
if [ -z "$KEY" ]; then
  echo "   No Gemini key in your Keychain. Copy your key at https://aistudio.google.com/api-keys,"
  echo "   then run:  gemini-key set   and run this script again."
  exit 1
fi
export GEMINI_API_KEY="$KEY"
unset GOOGLE_API_KEY
export GEMINI_RUN_ID="unit2_$(date +%Y%m%d_%H%M%S)"

spent() { "$V/bin/python" tools/unit2/run_spend.py "$GEMINI_RUN_ID"; }
left() { "$V/bin/python" -c "print(max(0.0, round($MAX_USD - $(spent), 2)))"; }
finish() {
  echo "── Gemini spend for this run (real token counts from Google)"
  "$V/bin/python" tools/gemini_usage.py --since "$GEMINI_RUN_ID"
}
check_cap() {
  if "$V/bin/python" -c "import sys; sys.exit(0 if $(spent) < $MAX_USD else 1)"; then return 0; fi
  echo "   Budget reached: \$$(spent) of \$$MAX_USD spent. Stopping here."
  finish
  exit 0
}

echo "── Estimate (hard stop for the whole run: \$$MAX_USD)"
"$V/bin/python" tools/make_unit2_photos.py --estimate

echo "── 1/6 Pictures: one test photo on the cheaper Lite model first"
"$V/bin/python" tools/make_unit2_photos.py --test-lite --max-usd 0.20 || { echo "   The Lite test failed. Stopping before any other spend."; finish; exit 1; }
if ! "$V/bin/python" -c "import sys; sys.exit(0 if $(spent) <= 0.08 else 1)"; then
  echo "   The Lite test photo cost \$$(spent), more than expected. Stopping before any other spend."
  finish; exit 1
fi
echo "   Test photo cost \$$(spent). Making the rest (only missing ones are made)."
"$V/bin/python" tools/make_unit2_photos.py --max-usd "$(left)" || echo "   (some pictures failed; run this script again to retry them)"
check_cap

echo "── 2/6 Voice direction for Unit 2 from Beth's videos (1 fps)"
node tools/extract_coach_lines.mjs >/dev/null
"$V/bin/python" tools/direct_from_videos.py --unit 2 --force --model gemini-4-hydrogen --fps 1 || echo "   (direction failed for some lessons; recording uses default directions for those)"
check_cap

echo "── 3/6 Record new and changed lines"
"$V/bin/python" tools/generate_coach_audio.py --unit 2 || echo "   (some clips failed; run this script again to retry them)"
check_cap

echo "── 4/6 Listen to every Unit 2 line, re-record any that don't match, check again"
"$V/bin/python" tools/audit_audio.py --unit 2 --rerecord || echo "   (audio check failed; run this script again)"
check_cap
"$V/bin/python" tools/generate_coach_audio.py --unit 2 || true
check_cap
"$V/bin/python" tools/audit_audio.py --unit 2 || true
finish

echo "── 5/6 Rebuild and check"
node tools/build_standalone.mjs || echo "   rebuild failed: the preview still works"
node tools/validate_curriculum.mjs | tail -1

echo "── 6/6 Commit and push"
for f in media/photos media/coach media/CREDITS.json index.html js/media-manifest.js tools/directions tools/audio_audit tools/gemini_usage.jsonl tools/coach_clips_base.json; do
  [ -e "$f" ] && git add "$f"
done
git commit -qm "Unit 2: new pictures, voice direction and recordings, every line checked" || echo "   nothing new to commit"
git push org easy-english-unit2 || echo "   push failed; your commit is saved locally"

echo "── Opening the preview"
lsof -ti tcp:8931,8765,8940 -sTCP:LISTEN | xargs kill 2>/dev/null
(sleep 1; open "http://localhost:8940/english-foundations/index.html?lesson=L06&slide=0") &
python3 -m http.server 8940 --directory "$ROOT"
