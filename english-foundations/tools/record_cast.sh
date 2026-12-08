#!/usr/bin/env bash
# Records Unit 1's missing photos and new or changed lines, listens to every
# line to catch any that don't say their text (and records those again), then rebuilds, commits, pushes and opens a preview.
# Run with bash from anywhere:  bash english-foundations/tools/record_cast.sh
set -uo pipefail
cd "$(dirname "$0")/.."
ROOT="$(cd .. && pwd)"

V=/tmp/efz-venv
echo "── Setting up Python"
[ -x "$V/bin/python" ] || python3 -m venv "$V" || exit 1
"$V/bin/pip" install -q -U google-genai pillow || exit 1

# The key comes from the macOS Keychain (item "gemini-api-key"), never from a prompt.
# Manage it with ~/.local/bin/gemini-key (set / test). See gemini_key.py.
KEY="$(/usr/bin/security find-generic-password -s gemini-api-key -w 2>/dev/null | tr -d '[:space:]')"
if [ -z "$KEY" ]; then
  echo "   No Gemini key in your Keychain. Copy your key at https://aistudio.google.com/api-keys,"
  echo "   then run:  gemini-key set   and run this script again."
  exit 1
fi
CODE="$(curl -s -o /dev/null -w '%{http_code}' --max-time 30 -H "x-goog-api-key: $KEY" \
  'https://generativelanguage.googleapis.com/v1beta/models?pageSize=1')"
if [ "$CODE" != 200 ]; then
  echo "   Google rejected the saved key (HTTP $CODE). Make a new key in AI Studio, copy it, run: gemini-key set"
  exit 1
fi
export GEMINI_API_KEY="$KEY"
unset GOOGLE_API_KEY
echo "   key loaded from Keychain and checked"

echo "── 1/6 Photos (only missing ones are made)"
"$V/bin/python" tools/make_unit1_photos.py --only woman_glasses,gesture_no_headshake,gesture_no_finger,gesture_no_crossed_arms,gesture_no_thumbs_down,gesture_yes_nod,gesture_yes_thumbs_up,gesture_yes_ok,gesture_yes_fist \
  || echo "   (some photos failed; run this script again to retry them)"

echo "── 2/6 Record new and changed lines (Lily's voice is designed if missing)"
"$V/bin/python" tools/generate_coach_audio.py --unit 1 || echo "   (some clips failed; run this script again to retry them)"

echo "── 3/6 Listen to every Unit 1 line and mark any that don't match their text"
"$V/bin/python" tools/audit_audio.py --unit 1 --rerecord || echo "   (audio check failed; run this script again)"

echo "── 4/6 Record the marked lines again, then check them"
"$V/bin/python" tools/generate_coach_audio.py --unit 1 || echo "   (some clips failed; run this script again to retry them)"
"$V/bin/python" tools/audit_audio.py --unit 1 || true

echo "── 5/6 Rebuild"
node tools/build_standalone.mjs || echo "   rebuild failed: the preview still works"

echo "── 6/6 Commit and push"
for f in media/photos media/coach media/CREDITS.json index.html js/media-manifest.js tools/lily_voice.json tools/audio_audit; do
  [ -e "$f" ] && git add "$f"
done
git commit -qm "Record Unit 1 fixes and check every line against its text" || echo "   nothing new to commit"
git push org easy-english-unit1 || echo "   push failed; your commit is saved locally"

echo "── Opening the preview"
kill $(lsof -ti tcp:8931,8765,8940 -sTCP:LISTEN) 2>/dev/null
(sleep 1; open "http://localhost:8940/english-foundations/index.html?lesson=L01&slide=0") &
python3 -m http.server 8940 --directory "$ROOT"
