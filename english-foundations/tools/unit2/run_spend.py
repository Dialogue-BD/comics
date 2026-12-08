#!/usr/bin/env python3
"""Print the real Gemini spend (USD) logged so far for one GEMINI_RUN_ID."""
import json, sys
from pathlib import Path

log = Path(__file__).resolve().parent.parent / "gemini_usage.jsonl"
rows = [json.loads(l) for l in log.read_text().splitlines() if l.strip()] if log.exists() else []
print(round(sum(r["usd"] for r in rows if r.get("run") == sys.argv[1]), 4))
