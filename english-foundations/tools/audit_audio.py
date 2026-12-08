#!/usr/bin/env python3
"""Check that every recorded line says what the slide shows.

Gemini listens to each recorded clip of a unit and writes down the words it
hears. Those words are compared with the line's text. A clip whose words don't
match (the voice added, dropped or changed words) is listed in
tools/audio_audit/unit<N>.json, and with --rerecord it is marked so the next
`generate_coach_audio.py` run records it again.

    python tools/audit_audio.py --unit 1              # report only
    python tools/audit_audio.py --unit 1 --rerecord   # report and mark for re-recording

Results are cached by clip hash, so a second run only checks new recordings.
"""

import argparse
import difflib
import importlib.util
import json
import re
import sys
import threading
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

from google import genai
from google.genai import types

TOOLS = Path(__file__).resolve().parent
APP_ROOT = TOOLS.parent
sys.path.insert(0, str(TOOLS))

spec = importlib.util.spec_from_file_location("gen", TOOLS / "generate_coach_audio.py")
gen = importlib.util.module_from_spec(spec)
spec.loader.exec_module(gen)

NUMBERS = {"1": "one", "2": "two", "3": "three", "4": "four", "5": "five"}
PROMPT = (
    "Transcribe exactly the English words spoken in this audio clip. Write every word you hear, "
    "including repeats, in order. Ignore sound effects, laughs and breaths. Output only the words."
)


def words(text: str) -> list[str]:
    t = re.sub(r"<[^>]+>|\[[^\]]+\]", " ", text or "")
    t = gen.SPEAKER_PREFIX_RE.sub("", t)
    t = t.lower().replace("’", "'").replace("-", " ")
    out = []
    for w in re.sub(r"[^a-z0-9' ]", " ", t).split():
        w = NUMBERS.get(w, w).strip("'")
        if w:
            out.append(w)
    return out


def transcribe(client, model: str, mp3: Path) -> str:
    r = client.models.generate_content(
        model=model,
        contents=[types.Part.from_bytes(data=mp3.read_bytes(), mime_type="audio/mpeg"), PROMPT],
    )
    import gemini_usage
    gemini_usage.log(model, "audio_check", r, note=mp3.name)
    return (r.text or "").strip()


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--unit", type=int, required=True)
    ap.add_argument("--model", default="gemini-3.5-flash-lite")
    ap.add_argument("--workers", type=int, default=8)
    ap.add_argument("--threshold", type=float, default=0.85, help="word match ratio below this is flagged")
    ap.add_argument("--rerecord", action="store_true", help="mark mismatched clips to be recorded again")
    ap.add_argument("--estimate", action="store_true", help="print the estimated cost of checking unchecked clips, then stop")
    args = ap.parse_args()

    if args.estimate:
        base = json.loads(gen.BASE_CLIPS_PATH.read_text(encoding="utf-8"))["clips"]
        mclips = gen.load_manifest().get("clips", {})
        cp = TOOLS / "audio_audit" / f"unit{args.unit}_cache.json"
        cache = json.loads(cp.read_text()) if cp.exists() else {}
        todo = [mclips[c["id"]] for c in base if c.get("unit") == args.unit and c["id"] in mclips
                and mclips[c["id"]].get("hash") not in cache]
        sec = sum(float(m.get("dur") or 0) for m in todo)
        import gemini_usage
        p = gemini_usage.PRICES.get(args.model, gemini_usage.FALLBACK)
        usd = (sec * 32 * p["in_audio"] + len(todo) * 60 * p["in"] + len(todo) * 25 * p["out"]) / 1_000_000
        print(json.dumps({"clipsToCheck": len(todo), "audioSeconds": round(sec), "estUsd": round(usd, 3)}))
        return

    from gemini_key import load_key, HOW_TO_FIX
    key = load_key()
    if not key:
        sys.exit(HOW_TO_FIX)
    client = genai.Client(api_key=key)

    base = json.loads(gen.BASE_CLIPS_PATH.read_text(encoding="utf-8"))["clips"]
    clips = gen.load_directed_clips([c for c in base if c.get("unit") == args.unit])
    manifest = gen.load_manifest()
    mclips = manifest.get("clips", {})

    out_dir = TOOLS / "audio_audit"
    out_dir.mkdir(exist_ok=True)
    cache_path = out_dir / f"unit{args.unit}_cache.json"
    cache = json.loads(cache_path.read_text()) if cache_path.exists() else {}
    lock = threading.Lock()

    jobs = []
    for c in clips:
        meta = mclips.get(c["id"])
        if not meta or not meta.get("path") or not (APP_ROOT / meta["path"]).exists():
            continue
        jobs.append((c, meta))

    todo = [(c, m) for c, m in jobs if m.get("hash") not in cache]
    print(f"{len(jobs)} recorded lines in unit {args.unit}; {len(todo)} to listen to "
          f"({len(jobs) - len(todo)} already checked)")

    def run(c, m):
        try:
            heard = transcribe(client, args.model, APP_ROOT / m["path"])
        except Exception as exc:  # keep going; the clip is retried next run
            return c["id"], None, str(exc)[:200]
        with lock:
            cache[m["hash"]] = heard
        return c["id"], heard, None

    errors = 0
    with ThreadPoolExecutor(max_workers=args.workers) as ex:
        futs = [ex.submit(run, c, m) for c, m in todo]
        for i, f in enumerate(as_completed(futs), 1):
            cid, heard, err = f.result()
            if err:
                errors += 1
                print(f"   ! {cid}: {err}")
            if i % 50 == 0:
                print(f"   listened to {i}/{len(todo)}")
                with lock:
                    cache_path.write_text(json.dumps(cache, indent=1, ensure_ascii=False))
    cache_path.write_text(json.dumps(cache, indent=1, ensure_ascii=False))

    flagged = []
    for c, m in jobs:
        heard = cache.get(m.get("hash"))
        if heard is None:
            continue
        want, got = words(c["spoken"]), words(heard)
        ratio = difflib.SequenceMatcher(a=want, b=got).ratio() if want or got else 1.0
        if ratio < args.threshold:
            flagged.append({
                "id": c["id"], "ratio": round(ratio, 2),
                "shown": c["displayText"], "heard": heard, "path": m["path"],
            })

    flagged.sort(key=lambda x: x["id"])
    report = out_dir / f"unit{args.unit}.json"
    report.write_text(json.dumps({"checked": len(jobs), "mismatched": flagged}, indent=1, ensure_ascii=False))
    for f in flagged:
        print(f"   ✗ {f['id']}  shown: {f['shown']!r}\n{'':6}heard: {f['heard']!r}")
    print(f"{len(flagged)} of {len(jobs)} lines don't match their text. Report: {report.relative_to(APP_ROOT)}"
          + (f" ({errors} could not be checked; run again)" if errors else ""))

    if args.rerecord and flagged:
        bad_paths = {f["path"] for f in flagged}
        n = 0
        for cid, meta in mclips.items():
            if meta.get("path") in bad_paths and not str(meta.get("hash", "")).startswith("audit:"):
                meta["hash"] = "audit:" + str(meta.get("hash", ""))  # no longer matches, so it is recorded again
                n += 1
        gen.save_manifest(manifest)
        print(f"Marked {n} clips to be recorded again.")


if __name__ == "__main__":
    main()
