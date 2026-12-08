"""The one way these tools get the Gemini API key.

The key is stored once, in the macOS Keychain (service "gemini-api-key"),
managed with ~/.local/bin/gemini-key. Nothing here ever asks for a key or
prints one. The google-genai SDK sends it in the x-goog-api-key header, which
is how Google's docs (aistudio.google.com/docs/api-key) say to send both
standard and auth keys.

Order: Keychain first (the source of truth), then GEMINI_API_KEY, then
GOOGLE_API_KEY (useful on machines without a Keychain, such as CI).
"""

import os
import subprocess

HOW_TO_FIX = ("No Gemini key found. Copy your key at https://aistudio.google.com/api-keys, "
              "then run `gemini-key set` in Terminal (it reads the clipboard).")


def keychain_key() -> str:
    try:
        return subprocess.run(
            ["/usr/bin/security", "find-generic-password", "-s", "gemini-api-key", "-w"],
            capture_output=True, text=True, timeout=10,
        ).stdout.strip()
    except Exception:
        return ""


def load_key() -> str:
    return (keychain_key()
            or (os.environ.get("GEMINI_API_KEY") or "").strip()
            or (os.environ.get("GOOGLE_API_KEY") or "").strip())
