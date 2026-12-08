#!/usr/bin/env bash
# Records the Unit 1 cast pieces: the 8 Yes/No gesture photos, Lily's voice
# and any unrecorded lines, then rebuilds, commits, pushes and opens a preview.
# Run with bash from anywhere:  bash english-foundations/tools/record_cast.sh
set -uo pipefail
cd "$(dirname "$0")/.."
ROOT="$(cd .. && pwd)"

V=/tmp/efz-venv
echo "── Setting up Python"
[ -x "$V/bin/python" ] || python3 -m venv "$V" || exit 1
"$V/bin/pip" install -q -U google-genai pillow || exit 1

# Uses $GEMINI_API_KEY if set, else ~/.gemini_key (what the earlier runs
# used), else the key saved in your Keychain (item "gemini-api-key"). Asks only the first time, then saves it there.
# No format check: any key Google AI Studio issues is accepted as is.
KEY="${GEMINI_API_KEY:-}"
[ -z "$KEY" ] && [ -s "$HOME/.gemini_key" ] && KEY="$(tr -d '[:space:]' < "$HOME/.gemini_key")"
[ -z "$KEY" ] && KEY="$(security find-generic-password -s gemini-api-key -w 2>/dev/null)"
if [ -z "$KEY" ]; then
  while [ -z "$KEY" ]; do
    read -rsp "Paste your Gemini API key (asked once, then kept in your Keychain): " KEY < /dev/tty; echo
    KEY="$(printf %s "$KEY" | tr -d '[:space:]')"
  done
  security add-generic-password -U -a "$USER" -s gemini-api-key -w "$KEY" 2>/dev/null && echo "   saved to your Keychain"
fi
export GEMINI_API_KEY="$KEY"
unset GOOGLE_API_KEY
echo "   key loaded"

echo "── 1/4 Gesture photos"
"$V/bin/python" tools/make_unit1_photos.py --only gesture_no_headshake,gesture_no_finger,gesture_no_crossed_arms,gesture_no_thumbs_down,gesture_yes_nod,gesture_yes_thumbs_up,gesture_yes_ok,gesture_yes_fist \
  || echo "   (some photos failed; run this script again to retry them)"

echo "── 2/4 Voices (Lily's voice is designed on the first run)"
"$V/bin/python" tools/generate_coach_audio.py --unit 1 || echo "   (some clips failed; run this script again to retry them)"

echo "── 3/4 Rebuild"
node tools/build_standalone.mjs || echo "   rebuild failed: the preview still works"

echo "── 4/4 Commit and push"
for f in media/photos media/coach media/CREDITS.json index.html js/media-manifest.js tools/lily_voice.json; do
  [ -e "$f" ] && git add "$f"
done
git commit -qm "Add gesture photos and Lily's voice" || echo "   nothing new to commit"
git push org easy-english-unit1 || echo "   push failed; your commit is saved locally"

echo "── Opening the preview"
kill $(lsof -ti tcp:8931,8765,8940 -sTCP:LISTEN) 2>/dev/null
(sleep 1; open "http://localhost:8940/english-foundations/index.html?lesson=L02&slide=7") &
python3 -m http.server 8940 --directory "$ROOT"
