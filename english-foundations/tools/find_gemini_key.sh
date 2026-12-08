#!/usr/bin/env bash
# Prints a working Gemini API key without asking, if one can be found.
# Looks in: the environment, the macOS Keychain (item "gemini-api-key"),
# then the config of the Gemini MCP server in Claude/Codex, and shell profiles.
# Usage: KEY=$(bash tools/find_gemini_key.sh /path/to/python)
PY="${1:-python3}"
cands=()
for v in "${GEMINI_API_KEY:-}" "${GOOGLE_API_KEY:-}"; do [ -n "$v" ] && cands+=("$v"); done
k=$(security find-generic-password -s gemini-api-key -w 2>/dev/null) && [ -n "$k" ] && cands+=("$k")
for f in "$HOME/Library/Application Support/Claude/claude_desktop_config.json" \
         "$HOME/.claude.json" "$HOME/.claude/settings.json" "$HOME/.codex/config.toml" \
         "$HOME/.cursor/mcp.json" "$HOME/.zshrc" "$HOME/.zprofile" "$HOME/.bash_profile" "$HOME/.env"; do
  [ -r "$f" ] || continue
  while IFS= read -r k; do cands+=("$k"); done < <(grep -oE 'AIza[0-9A-Za-z_-]{35}' "$f" 2>/dev/null | sort -u)
done
for k in "${cands[@]}"; do
  if K="$k" "$PY" -c 'import os
from google import genai
next(iter(genai.Client(api_key=os.environ["K"]).models.list()))' >/dev/null 2>&1; then
    printf %s "$k"; exit 0
  fi
done
exit 1
