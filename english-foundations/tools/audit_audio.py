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
import hashlib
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

_ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
_TENS = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()


def number_words(n: int) -> str:
    """7 -> 'seven', 50 -> 'fifty', 21 -> 'twenty one' (the listener writes digits; the lesson shows words)."""
    if n < 20:
        return _ONES[n]
    if n < 100:
        return _TENS[n // 10] + ("" if n % 10 == 0 else " " + _ONES[n % 10])
    if n < 1000 and n % 100 == 0:
        return _ONES[n // 100] + " hundred"
    return str(n)


NUMBERS = {str(i): number_words(i) for i in range(0, 100)}
NUMBERS.update({f"0{i}": number_words(i) for i in range(10)})  # "00:00:07" heard for "Seven."
NUMBERS.update({str(h): number_words(h) for h in range(100, 1000, 100)})


def join_spelled(t: str) -> str:
    """Letters spelled out ("T, w, o" or "T-h") count as the word they spell: "two", "th"."""
    t = re.sub(r"\b[A-Za-z](?:-[A-Za-z]\b)+", lambda m: m.group(0).replace("-", ""), t)
    return re.sub(r"\b[A-Za-z](?:, ?[A-Za-z]\b){2,}",  # 3+ letters, so "I, a, the" stays words
lambda m: re.sub(r"[, ]", "", m.group(0)), t)
PROMPT = (
    "Transcribe exactly the English words spoken in this audio clip. Write every word you hear, "
    "including repeats, in order. Ignore sound effects, laughs and breaths. Output only the words."
)


CONTRACTIONS = {
    "i'm": "i am", "what's": "what is", "where's": "where is", "that's": "that is", "it's": "it is",
    "here's": "here is", "there's": "here is", "we're": "we are", "who's": "who is", "don't": "do not",
    "doesn't": "does not", "they're": "they are", "you're": "you are", "isn't": "is not", "aren't": "are not",
    "your": "you are",  # "you're" said fast is written "your"; same sound
}
# Words a listener writes differently for the same sound; none of them change the lesson.
SAME_SOUND = {"there": "here", "in": "and", "n": "and", "close": "clothes", "aww": "aw", "ooh": "oh",
              "ugh": "uh", "hmm": "mm", "mmm": "mm", "ok": "okay", "bye": "bye"}


def words(text: str) -> list[str]:
    t = re.sub(r"<[^>]+>|\[[^\]]+\]", " ", text or "")
    # a heard timestamp ("00:00:07" for "Seven.") keeps only its last number; plain "07:30" goes
    t = re.sub(r"\b\d\d:\d\d(?::(\d\d))?\b", lambda m: f" {m.group(1) or ''} ", t)
    t = gen.SPEAKER_PREFIX_RE.sub("", t)
    t = join_spelled(t)
    t = t.lower().replace("’", "'").replace("-", " ")
    t = re.sub(r"\$(\d)\b", lambda m: f"{m.group(1)} dollar" + ("" if m.group(1) == "1" else "s"), t)
    t = re.sub(r"(\w)\1{2,}", r"\1", t)  # stretched words: "wheeere" -> "where"
    out = []
    for w in re.sub(r"[^a-z0-9' ]", " ", t).split():
        w = NUMBERS.get(w, w).strip("'")
        for part in CONTRACTIONS.get(w, w).split():
            part = SAME_SOUND.get(part, part)
            if part:
                out.append(part)
    return out


def join_compounds(want: list[str], got: list[str]) -> list[str]:
    """'dog house' heard for 'doghouse' is the same word, and 'blackfish' heard for 'black fish'."""
    whole = set(want)
    pairs = {want[j] + want[j + 1]: [want[j], want[j + 1]] for j in range(len(want) - 1)}
    out, i = [], 0
    while i < len(got):
        if i + 1 < len(got) and got[i] + got[i + 1] in whole:
            out.append(got[i] + got[i + 1]); i += 2
        elif got[i] not in whole and got[i] in pairs:
            out.extend(pairs[got[i]]); i += 1
        else:
            out.append(got[i]); i += 1
    return out


# Pure sounds in pronunciation drills ("Th, th", "Fff") that a transcript can't spell.
SOUND_ONLY = {"th", "sh", "ch", "ph", "f", "ff", "fff", "s", "ss", "sss", "mm", "uh", "oh", "aw", "ah", "hm"}


def _sounds_alike(a: str, b: str) -> bool:
    """'bird'/'word', 'glass'/'class', 'not'/'nut': one heard word differs by a sound or two.
    Treated as a listening slip, so it doesn't flag a line on its own."""
    return difflib.SequenceMatcher(a=a, b=b).ratio() >= 0.6


def _ratio(want: list[str], got: list[str]) -> float:
    if not want and not got:
        return 1.0
    sm = difflib.SequenceMatcher(a=want, b=got, autojunk=False)
    hits = 0
    for op, i1, i2, j1, j2 in sm.get_opcodes():
        if op == "equal":
            hits += i2 - i1
        elif op == "replace" and (i2 - i1) == (j2 - j1):
            hits += sum(_sounds_alike(want[i1 + k], got[j1 + k]) for k in range(i2 - i1))
    return 2.0 * hits / (len(want) + len(got))


def match_ratio(expected_texts: list[str], heard: str) -> float:
    best = 0.0
    for text in expected_texts:
        want = [w for w in words(text) if w not in SOUND_ONLY]
        got = [w for w in join_compounds(want, words(heard)) if w not in SOUND_ONLY]
        best = max(best, _ratio(want, got))
    return best


def audio_key(path: Path) -> str:
    return "sha:" + hashlib.sha1(path.read_bytes()).hexdigest()[:20]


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
    ap.add_argument("--threshold", type=float, default=0.8, help="word match ratio below this is flagged")
    ap.add_argument("--rerecord", action="store_true", help="mark mismatched clips to be recorded again")
    ap.add_argument("--estimate", action="store_true", help="print the estimated cost of checking unchecked clips, then stop")
    args = ap.parse_args()

    if args.estimate:
        base = json.loads(gen.BASE_CLIPS_PATH.read_text(encoding="utf-8"))["clips"]
        mclips = gen.load_manifest().get("clips", {})
        cp = TOOLS / "audio_audit" / f"unit{args.unit}_cache.json"
        cache = json.loads(cp.read_text()) if cp.exists() else {}
        lp = TOOLS / "audio_audit" / f"unit{args.unit}.json"
        reflagged = {f["id"] for f in json.loads(lp.read_text()).get("mismatched", [])} if lp.exists() else set()
        todo = []
        for c in base:
            m = mclips.get(c["id"])
            if c.get("unit") != args.unit or not m or not (APP_ROOT / m.get("path", "")).is_file():
                continue
            if audio_key(APP_ROOT / m["path"]) in cache or (m.get("hash") in cache and c["id"] not in reflagged):
                continue
            todo.append(m)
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
    client = genai.Client(api_key=key, http_options={"timeout": 120000})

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

    # Results are keyed by the audio file's bytes, so a re-recorded take is always checked again.
    # (Older results were keyed by the line's hash; keep those only for lines not flagged last time.)
    last = out_dir / f"unit{args.unit}.json"
    reflagged = {f["id"] for f in json.loads(last.read_text()).get("mismatched", [])} if last.exists() else set()
    keys = {}
    for c, m in jobs:
        k = audio_key(APP_ROOT / m["path"])
        keys[c["id"]] = k
        old = m.get("hash")
        if k not in cache and old in cache and c["id"] not in reflagged:
            cache[k] = cache[old]
    todo = [(c, m) for c, m in jobs if keys[c["id"]] not in cache]
    print(f"{len(jobs)} recorded lines in unit {args.unit}; {len(todo)} to listen to "
          f"({len(jobs) - len(todo)} already checked)")

    def run(c, m):
        try:
            heard = transcribe(client, args.model, APP_ROOT / m["path"])
        except Exception as exc:  # keep going; the clip is retried next run
            return c["id"], None, str(exc)[:200]
        with lock:
            cache[keys[c["id"]]] = heard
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
        heard = cache.get(keys[c["id"]])
        if heard is None:
            continue
        ratio = match_ratio([c["spoken"], c["displayText"]], heard)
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
