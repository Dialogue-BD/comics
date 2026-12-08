#!/usr/bin/env python3
"""
Deep curriculum analysis of the English with Beth "Easy English" videos.

direct_from_videos.py only asked Gemini for voice directions for lines we had
already written (0.2 FPS, low resolution), so it could not tell us what the
videos teach that our lessons leave out. This script watches each source video
properly (1 FPS frames + audio) and saves two files per lesson:

  tools/beth-analysis/<L>.transcript.md  timestamped verbatim transcript with
                                         [VISUAL] notes (props, gestures,
                                         on-screen text, board writing)
  tools/beth-analysis/<L>.analysis.json  structured teaching breakdown: every
                                         segment, grammar point, example,
                                         drill and repetition, with timestamps

Those files drive the Unit 1 parity rewrite in js/data-unit1.js.

Usage (key is read from the macOS Keychain via gemini_key.py; manage it with `gemini-key`):
  python3 tools/analyze_beth_videos.py --lessons L01-L05
  python3 tools/analyze_beth_videos.py --lessons L02 --force
"""

import argparse
import concurrent.futures
import json
import os
import re
import sys
import time
from pathlib import Path

from google import genai

sys.path.insert(0, str(Path(__file__).resolve().parent))
import gemini_usage  # real-token cost log + hard budget stop

# Estimate per call, from Unit 1 real usage (~130k input tokens for a 20 min video at 1 fps,
# ~30k output+thinking tokens): about $0.42. Reserved before each call so the cap holds.
EST_PER_CALL = 0.50
BUDGET = None

TOOLS_DIR = Path(__file__).resolve().parent
OUT_DIR = TOOLS_DIR / "beth-analysis"
BASE_CLIPS_PATH = TOOLS_DIR / "coach_clips_base.json"

# Fallback IDs from english-with-beth-video-urls.md (repo root).
YOUTUBE_IDS = {
    "L01": "IwM7h9QFvas",
    "L02": "jOuNG7ev8VE",
    "L03": "VxhXtgkEkNE",
    "L04": "bpfH_z9deO0",
    "L05": "LvqQzvgYcwg",
    "L06": "ZCY2J-la0pQ",
    "L07": "2xSecbDcf3M",
    "L08": "s-BxgWlLnUo",
    "L09": "QjB-2MyWMmA",
    "L10": "633kdTFRzV8",
}

PRICING = {  # USD per 1M tokens
    "gemini-4-hydrogen": {"in": 1.50, "out": 7.50},
    "gemini-4-neon": {"in": 3.00, "out": 15.00},
    "gemini-3.8-flash": {"in": 0.75, "out": 3.75},
}

TRANSCRIPT_PROMPT = """You are transcribing a beginner English lesson video ("Easy English" by English with Beth) so that a curriculum designer who cannot watch it can rebuild the lesson faithfully.

Write a COMPLETE, timestamped, verbatim transcript in Markdown. Do not summarize or skip anything, including repetitions: if she says "I'm Beth. I'm Beth. I am Beth." write all of it. Repetition counts matter.

Format each beat as:
[mm:ss] SPEAKER: exact words
[VISUAL] what the viewer sees at that moment: props, photos, objects held up, pointing, gestures, facial expressions, who else is on screen, and ANY on-screen text or captions exactly as written (quote it, keep apostrophes, capitals and line breaks as "/").

Rules:
- Speakers: BETH, or the other person's name if introduced (e.g. ANDREW), or CHILD / OTHER.
- Every time on-screen text appears or changes, give it its own [VISUAL] line with the exact text.
- Mark explicit teaching moves in brackets inline: [CONTRAST full vs contracted form], [QUESTION → pause for learner], [CHORAL REPEAT], [CHECK UNDERSTANDING], [REVIEW].
- Note pauses longer than ~2 seconds as (pause Ns).
- End with a line "TOTAL DURATION: mm:ss".
"""

RECITATION_GUARD = """

RECITATION GUARD: the complete verbatim transcript is already saved separately, so do not reproduce long passages. In every array of utterances or examples, give each distinct sentence ONCE, prefixed with its first timestamp and followed by a repetition count, e.g. "[03:12] I'm Beth. (x3)". Keep each quote to one short sentence; describe longer stretches in your own words."""

ANALYSIS_PROMPT = """You are a senior ESL curriculum designer. Watch this entire beginner English lesson video ("Easy English" by English with Beth) carefully: audio, every frame, all on-screen text.

We are rebuilding this lesson for teachers in Bangladesh who will teach it live with slides (no video). Our current version was too short, dropped many examples, and under-taught the grammar points Beth emphasizes. Give us everything needed for full parity.

Be exhaustive and precise. Use mm:ss timestamps. Quote Beth's exact words. Count repetitions. Do not invent anything that is not in the video; if unsure, say so in "uncertain".

Pay special attention to grammar emphasis: how much time she spends on each point, whether she contrasts forms explicitly (e.g. full vs contracted "I am / I'm", statement vs question word order "This is a ... / Is this a ...?", singular vs plural), whether the form appears on screen, how many distinct examples she gives, and how she checks understanding.
"""

ANALYSIS_SCHEMA = {
    "type": "object",
    "properties": {
        "title": {"type": "string"},
        "durationSeconds": {"type": "integer"},
        "oneParagraphSummary": {"type": "string"},
        "segments": {
            "type": "array",
            "description": "Every distinct teaching segment, in order, covering the whole video with no gaps.",
            "items": {
                "type": "object",
                "properties": {
                    "start": {"type": "string"},
                    "end": {"type": "string"},
                    "name": {"type": "string"},
                    "purpose": {"type": "string"},
                    "language": {"type": "array", "items": {"type": "string"}, "description": "Every target word/phrase/sentence used in this segment."},
                    "exactUtterances": {"type": "array", "items": {"type": "string"}, "description": "Beth's key sentences verbatim, in order, with repetitions."},
                    "visuals": {"type": "string", "description": "Props, photos, gestures, on-screen text."},
                    "teachingMoves": {"type": "array", "items": {"type": "string"}},
                },
                "required": ["start", "end", "name", "purpose", "language", "exactUtterances", "visuals", "teachingMoves"],
            },
        },
        "grammarPoints": {
            "type": "array",
            "description": "Every grammar point, ranked from most to least emphasized.",
            "items": {
                "type": "object",
                "properties": {
                    "point": {"type": "string"},
                    "emphasis": {"type": "string", "enum": ["central", "major", "minor", "incidental"]},
                    "approxSecondsSpent": {"type": "integer"},
                    "timestamps": {"type": "array", "items": {"type": "string"}},
                    "howTaught": {"type": "string", "description": "Step by step: how she introduces, contrasts, displays, drills and checks it."},
                    "formsContrasted": {"type": "array", "items": {"type": "string"}, "description": "e.g. 'I am → I'm', 'This is a cat. → Is this a cat?'"},
                    "onScreenText": {"type": "array", "items": {"type": "string"}},
                    "allExamples": {"type": "array", "items": {"type": "string"}, "description": "Every example sentence for this point, verbatim, in order."},
                    "exampleCount": {"type": "integer"},
                },
                "required": ["point", "emphasis", "approxSecondsSpent", "timestamps", "howTaught", "formsContrasted", "onScreenText", "allExamples", "exampleCount"],
            },
        },
        "vocabulary": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "word": {"type": "string"},
                    "firstAt": {"type": "string"},
                    "howShown": {"type": "string"},
                    "timesSaid": {"type": "integer"},
                    "newOrReview": {"type": "string", "enum": ["new", "review"]},
                },
                "required": ["word", "firstAt", "howShown", "timesSaid", "newOrReview"],
            },
        },
        "questionAnswerPatterns": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "question": {"type": "string"},
                    "answers": {"type": "array", "items": {"type": "string"}},
                    "timestamps": {"type": "array", "items": {"type": "string"}},
                },
                "required": ["question", "answers", "timestamps"],
            },
        },
        "practiceAndChecks": {
            "type": "array",
            "description": "Every moment learners are asked to answer, guess, repeat or choose.",
            "items": {
                "type": "object",
                "properties": {
                    "at": {"type": "string"},
                    "prompt": {"type": "string"},
                    "expectedAnswer": {"type": "string"},
                    "type": {"type": "string"},
                },
                "required": ["at", "prompt", "expectedAnswer", "type"],
            },
        },
        "reviewOfEarlierLessons": {"type": "array", "items": {"type": "string"}},
        "humorAndStory": {"type": "array", "items": {"type": "string"}, "description": "Jokes, surprises, mini-stories, mashups, with timestamps."},
        "uncertain": {"type": "array", "items": {"type": "string"}},
    },
    "required": [
        "title", "durationSeconds", "oneParagraphSummary", "segments", "grammarPoints", "vocabulary",
        "questionAnswerPatterns", "practiceAndChecks", "reviewOfEarlierLessons", "humorAndStory", "uncertain",
    ],
}


def load_api_key() -> str:
    from gemini_key import load_key  # Keychain item "gemini-api-key" (see gemini_key.py)
    return load_key()


def lesson_ids(spec: str) -> list[str]:
    out = []
    for part in spec.split(","):
        part = part.strip().upper()
        m = re.fullmatch(r"L(\d+)-L?(\d+)", part)
        if m:
            out += [f"L{n:02d}" for n in range(int(m.group(1)), int(m.group(2)) + 1)]
        elif part:
            out.append(part)
    return out


def youtube_id_for(lid: str) -> str:
    try:
        base = json.loads(BASE_CLIPS_PATH.read_text(encoding="utf-8"))
        for c in base["clips"]:
            if c.get("lessonId") == lid and c.get("youtubeId"):
                return c["youtubeId"]
    except Exception:
        pass
    return YOUTUBE_IDS[lid]


def usage_of(interaction) -> dict:
    u = getattr(interaction, "usage", None) or getattr(interaction, "usage_metadata", None)
    if u is None:
        return {}
    try:
        return u.model_dump(exclude_none=True)
    except Exception:
        return dict(u) if isinstance(u, dict) else {}


def cost_of(model: str, usage: dict) -> float:
    r = PRICING.get(model, PRICING["gemini-4-hydrogen"])
    tin = usage.get("total_input_tokens") or usage.get("input_tokens") or 0
    tout = (usage.get("total_output_tokens") or usage.get("output_tokens") or 0) + (usage.get("total_thought_tokens") or 0)
    return tin / 1e6 * r["in"] + tout / 1e6 * r["out"]


def call(client, model: str, yt: str, fps: float, prompt: str, schema: dict | None):
    video = {
        "type": "video",
        "uri": f"https://www.youtube.com/watch?v={yt}",
        "processing": {"type": "static", "fps": fps, "content_layers": ["frames", "audio"]},
    }
    kwargs = {}
    if schema:
        kwargs["response_format"] = {"type": "text", "mime_type": "application/json", "schema": schema}
    if BUDGET:
        BUDGET.reserve(EST_PER_CALL)
    try:
        it = _call(client, model, video, prompt, kwargs)
        gemini_usage.log(model, "analyze_beth_videos", usage=usage_of(it), note=yt)
        return it
    finally:
        if BUDGET:
            BUDGET.release(EST_PER_CALL)


def _call(client, model, video, prompt, kwargs):
    last = None
    for attempt in range(6):
        try:
            return client.interactions.create(
                model=model,
                input=[video, {"type": "text", "text": prompt}],
                store=False,
                **kwargs,
            )
        except Exception as exc:  # retry transient errors only
            last = str(exc)
            if re.search(r"per.?day|daily", last, re.I):
                raise
            if re.search(r"processing|content_layers", last, re.I) and "processing" in video:
                video.pop("processing")  # older API: fall back to default sampling
                continue
            if re.search(r"429|RESOURCE_EXHAUSTED|500|503|UNAVAILABLE|timeout|timed out|DEADLINE", last, re.I):
                time.sleep(15 * (attempt + 1))
                continue
            raise
    raise RuntimeError(f"{video['uri']}: {last}")


def run_lesson(client, lid: str, model: str, fps: float, force: bool) -> str:
    yt = youtube_id_for(lid)
    t_path = OUT_DIR / f"{lid}.transcript.md"
    a_path = OUT_DIR / f"{lid}.analysis.json"
    spent = 0.0

    if force or not t_path.exists():
        it = call(client, model, yt, fps, TRANSCRIPT_PROMPT, None)
        text = (it.output_text or "").strip()
        if not text:
            raise RuntimeError(f"{lid}: empty transcript")
        u = usage_of(it)
        spent += cost_of(model, u)
        t_path.write_text(
            f"<!-- {lid} · https://www.youtube.com/watch?v={yt} · {model} · {fps} fps · "
            f"{time.strftime('%Y-%m-%d', time.gmtime())} -->\n\n{text}\n",
            encoding="utf-8",
        )

    if force or not a_path.exists():
        try:
            it = call(client, model, yt, fps, ANALYSIS_PROMPT, ANALYSIS_SCHEMA)
        except Exception as exc:
            # Google's recitation filter blocks replies that copy long stretches of the
            # video's speech word for word. The verbatim transcript is already saved, so
            # retry once asking for short, de-duplicated quotes instead.
            if "recitation" not in str(exc).lower():
                raise
            log(f"  {lid}: recitation block, retrying with short quotes")
            it = call(client, model, yt, fps, ANALYSIS_PROMPT + RECITATION_GUARD, ANALYSIS_SCHEMA)
        data = json.loads((it.output_text or "").strip())
        u = usage_of(it)
        spent += cost_of(model, u)
        data = {
            "lessonId": lid,
            "youtubeId": yt,
            "model": model,
            "fps": fps,
            "analyzedAt": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
            "usage": u,
            **data,
        }
        a_path.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    return f"{lid} ({yt}) done · ~${spent:.2f}"


LOG_LINES: list[str] = []


def log(msg: str) -> None:
    print(msg, flush=True)
    LOG_LINES.append(msg)
    try:
        OUT_DIR.mkdir(parents=True, exist_ok=True)
        (OUT_DIR / "_run.log").write_text("\n".join(LOG_LINES) + "\n", encoding="utf-8")
    except Exception:
        pass


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--lessons", default="L01-L05")
    ap.add_argument("--model", default="gemini-4-hydrogen")
    ap.add_argument("--fps", type=float, default=1.0)
    ap.add_argument("--force", action="store_true", help="Redo lessons that already have output")
    ap.add_argument("--workers", type=int, default=3)
    ap.add_argument("--estimate", action="store_true", help="Print the cost estimate and exit (no API calls)")
    ap.add_argument("--max-usd", type=float, help="Hard spending cap (default: estimate + 25%%)")
    args = ap.parse_args()

    ids = lesson_ids(args.lessons)
    todo = sum((args.force or not (OUT_DIR / f"{l}.transcript.md").exists())
               + (args.force or not (OUT_DIR / f"{l}.analysis.json").exists()) for l in ids)
    est = todo * EST_PER_CALL * 0.85
    cap = args.max_usd if args.max_usd else round(est * 1.25 + 0.01, 2)
    print(f"Estimate: {todo} calls ≈ ${est:.2f} (hard stop at ${cap:.2f})")
    if args.estimate or not todo:
        return
    global BUDGET
    BUDGET = gemini_usage.Budget(cap)

    key = load_api_key()
    if not key:
        from gemini_key import HOW_TO_FIX; sys.exit(HOW_TO_FIX)
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    client = genai.Client(api_key=key, http_options={"timeout": 600000})

    log(f"Analyzing {', '.join(ids)} with {args.model} at {args.fps} fps → {OUT_DIR}")
    failed = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=args.workers) as pool:
        futs = {pool.submit(run_lesson, client, lid, args.model, args.fps, args.force): lid for lid in ids}
        for f in concurrent.futures.as_completed(futs):
            lid = futs[f]
            try:
                log("  ✓ " + f.result())
            except Exception as exc:
                failed.append(lid)
                log(f"  ✗ {lid}: {type(exc).__name__}: {str(exc)[:1500]}")
    if failed:
        sys.exit(f"Failed: {', '.join(failed)} — re-run the same command to retry just those.")
    log("All done.")


if __name__ == "__main__":
    main()
