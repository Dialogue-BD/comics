#!/usr/bin/env python3
"""Logs what every Gemini API call actually used and cost.

Each call's real token counts (from the API's own usage report) are appended to
tools/gemini_usage.jsonl with the cost worked out from PRICES below. Tim's rule:
estimate before Gemini work, report the real amount spent after.

    python tools/gemini_usage.py                 # totals by day and by tool
    python tools/gemini_usage.py --since RUN_ID  # total for one run (record_cast.sh uses this)

PRICES are USD per 1M tokens on the paid tier. Check them against
https://ai.google.dev/gemini-api/docs/pricing when Google changes prices;
token counts in the log are exact, so totals can be recomputed.
"""

import argparse
import atexit
import json
import os
import sys
import threading
import time
from collections import defaultdict
from pathlib import Path

LOG = Path(__file__).resolve().parent / "gemini_usage.jsonl"

PRICES = {
    # model: input (text/image/video), input audio, output (incl. thinking / audio / image tokens)
    "gemini-3.8-flash-tts":      {"in": 0.50, "in_audio": 0.50, "out": 9.00},
    "gemini-3.8-flash-lite-tts": {"in": 0.30, "in_audio": 0.30, "out": 6.00},
    "gemini-3.5-flash-lite":     {"in": 0.30, "in_audio": 1.00, "out": 2.50},
    "gemini-3.8-flash":          {"in": 0.75, "in_audio": 1.00, "out": 3.75},
    "gemini-4-hydrogen":         {"in": 1.50, "in_audio": 3.00, "out": 7.50},
    "gemini-nano-banana-2.1":    {"in": 0.50, "in_audio": 0.50, "out": 60.00},
    # Nano Banana 2 Lite: Google says ~$0.034 per 1K image; token rates assumed, not yet verified
    "gemini-3.1-flash-lite-image": {"in": 0.25, "in_audio": 0.25, "out": 30.00},
    "gemini-3-1-flash-lite-image": {"in": 0.25, "in_audio": 0.25, "out": 30.00},
}
FALLBACK = {"in": 2.00, "in_audio": 3.00, "out": 60.00}  # unknown model: assume a high price, never a low one

_lock = threading.Lock()
_run = {"calls": 0, "usd": 0.0}


def _num(d, *keys):
    for k in keys:
        v = d.get(k)
        if isinstance(v, (int, float)) and v:
            return v
    return 0


def usage_dict(resp) -> dict:
    """Usage from an interactions.create result or a generate_content response."""
    u = getattr(resp, "usage", None) or getattr(resp, "usage_metadata", None)
    if u is None:
        return {}
    if hasattr(u, "model_dump"):
        return {k: v for k, v in u.model_dump().items() if v is not None}
    if isinstance(u, dict):
        return u
    return {k: getattr(u, k) for k in dir(u) if not k.startswith("_") and isinstance(getattr(u, k, None), (int, float))}


def _audio_in(u: dict) -> int:
    for key in ("prompt_tokens_details", "input_tokens_by_modality", "input_token_details"):
        for item in u.get(key) or []:
            mod = str(item.get("modality", "")).lower()
            if "audio" in mod:
                return int(item.get("token_count") or item.get("tokens") or 0)
    return 0


def cost(model: str, u: dict) -> tuple[int, int, int, float]:
    p = PRICES.get(model, FALLBACK)
    tin = int(_num(u, "total_input_tokens", "input_tokens", "prompt_token_count"))
    tout = int(_num(u, "total_output_tokens", "output_tokens", "candidates_token_count")) + \
        int(_num(u, "total_thought_tokens", "thoughts_token_count"))
    ain = min(_audio_in(u), tin)
    usd = ((tin - ain) * p["in"] + ain * p["in_audio"] + tout * p["out"]) / 1_000_000
    return tin, ain, tout, usd


def log(model: str, tool: str, resp=None, usage: dict | None = None, note: str = "") -> float:
    u = usage if usage is not None else usage_dict(resp)
    tin, ain, tout, usd = cost(model, u)
    rec = {"t": time.strftime("%Y-%m-%dT%H:%M:%S"), "run": os.environ.get("GEMINI_RUN_ID", ""),
           "tool": tool, "model": model, "in": tin, "in_audio": ain, "out": tout,
           "usd": round(usd, 6), "priced": model in PRICES, "note": note[:80]}
    if not u:
        rec["no_usage_reported"] = True
    with _lock:
        with LOG.open("a", encoding="utf-8") as f:
            f.write(json.dumps(rec) + "\n")
        _run["calls"] += 1
        _run["usd"] += usd
    return usd


class BudgetExceeded(RuntimeError):
    pass


class Budget:
    """Hard spending cap for one script run. Each call reserves its estimated cost first; a call that
    would push spent + reserved past the cap is refused, so a run can never go far over budget."""

    def __init__(self, cap_usd: float):
        self.cap = float(cap_usd)
        self.reserved = 0.0
        self.lock = threading.Lock()

    def reserve(self, est_usd: float):
        with self.lock:
            if _run["usd"] + self.reserved + est_usd > self.cap + 1e-9:
                raise BudgetExceeded(f"budget stop: ${_run['usd']:.2f} spent, cap ${self.cap:.2f}")
            self.reserved += est_usd

    def release(self, est_usd: float):
        with self.lock:
            self.reserved = max(0.0, self.reserved - est_usd)


def _print_run_total():
    if _run["calls"]:
        print(f"Gemini spend for this step: ${_run['usd']:.4f} over {_run['calls']} calls (logged in tools/{LOG.name})")


atexit.register(_print_run_total)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--since", help="only this run id")
    a = ap.parse_args()
    if not LOG.exists():
        print("No Gemini calls logged yet.")
        return
    rows = [json.loads(l) for l in LOG.read_text().splitlines() if l.strip()]
    if a.since:
        rows = [r for r in rows if r.get("run") == a.since]
        tot = sum(r["usd"] for r in rows)
        by = defaultdict(lambda: [0, 0.0])
        for r in rows:
            by[r["tool"]][0] += 1
            by[r["tool"]][1] += r["usd"]
        for tool, (n, usd) in sorted(by.items()):
            print(f"   {tool:<24} {n:>5} calls   ${usd:.4f}")
        print(f"   TOTAL SPENT THIS RUN: ${tot:.4f}")
        if any(not r.get("priced", True) for r in rows):
            print("   (some calls used a model with no listed price; a high fallback price was used)")
        return
    by_day = defaultdict(float)
    by_tool = defaultdict(float)
    for r in rows:
        by_day[r["t"][:10]] += r["usd"]
        by_tool[r["tool"]] += r["usd"]
    for d, v in sorted(by_day.items()):
        print(f"{d}  ${v:.4f}")
    print("By tool: " + ", ".join(f"{k} ${v:.4f}" for k, v in sorted(by_tool.items())))
    print(f"All logged spend: ${sum(by_day.values()):.4f}")


if __name__ == "__main__":
    sys.exit(main())
