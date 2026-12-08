#!/usr/bin/env bash
# One-shot media run for the Unit 1 (L01–L05) English-with-Beth rebuild.
# Run from english-foundations/:  bash tools/upgrade_unit1.sh
#   1. makes the 34 new photos (Gemini images + Wikimedia Commons for US money/monuments)
#   2. re-directs every Unit 1 Coach Maya line against Beth's videos (1 fps)
#   3. records the new/changed lines with the Coach Maya voice (Gemini TTS)
#   4. rebuilds index.html
# Safe to re-run: finished photos and recorded clips are skipped.
set -euo pipefail
cd "$(dirname "$0")/.."

VENV=/tmp/efz-venv
[ -x "$VENV/bin/python" ] || python3 -m venv "$VENV"
"$VENV/bin/pip" install -q -U google-genai pillow

# Key comes from the macOS Keychain (item "gemini-api-key"); manage with `gemini-key set|test`.
GEMINI_API_KEY="$(/usr/bin/security find-generic-password -s gemini-api-key -w 2>/dev/null)"
[ -n "$GEMINI_API_KEY" ] || { echo "No Gemini key in Keychain: copy it in AI Studio, then run gemini-key set"; exit 1; }
export GEMINI_API_KEY; unset GOOGLE_API_KEY

echo "── 1/4 Photos"
"$VENV/bin/python" tools/make_unit1_photos.py || echo "   (some photos failed; re-run this script to retry them)"

echo "── 2/4 Voice direction from Beth's videos"
"$VENV/bin/python" tools/direct_from_videos.py --unit 1 --force --model gemini-4-hydrogen --fps 1

echo "── 3/4 Coach Maya audio"
"$VENV/bin/python" tools/generate_coach_audio.py --unit 1

echo "── 4/4 Rebuild"
if command -v node >/dev/null; then node tools/build_standalone.mjs || echo "   rebuild failed: the preview still works, index.html is just older"; else echo "   node not found: skipped rebuilding index.html"; fi
echo "Done."
