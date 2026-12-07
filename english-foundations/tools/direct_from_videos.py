#!/usr/bin/env python3
"""
Approach 2 Voice-Direction Extractor for Dialogue: English Foundations.

Uses the Gemini Interactions API (`google-genai`) with multimodal YouTube video
understanding (audio track + 0.2 FPS sparse low-resolution frames) to capture
real TPR acting, pitch contours, pauses, laughs, stress, and pacing, then saves
per-clip Gemini 3.8 TTS acting directions (`spoken`, `displayText`, `style`,
`actingNotes`) into `tools/directions/<lessonId>.json`.
"""

import argparse
import concurrent.futures
import json
import os
import re
import sys
import threading
import time
from pathlib import Path

from google import genai

TOOLS_DIR = Path(__file__).resolve().parent
BASE_CLIPS_PATH = TOOLS_DIR / "coach_clips_base.json"
DIRECTIONS_DIR = TOOLS_DIR / "directions"

MODEL_PRICING = {
    "gemini-3.5-flash-lite": {"in": 0.30, "out": 2.50},
    "gemini-3.8-flash": {"in": 0.75, "out": 3.75},
    "gemini-4-hydrogen": {"in": 1.50, "out": 7.50},
}

ALLOWED_INLINE_TAGS = {
    "short pause",
    "long pause",
    "chuckle",
    "chuckles",
    "giggle",
    "laugh",
    "laughter",
    "sigh",
    "sighs",
    "breath",
    "heavy breath",
    "exhales",
    "cheer",
    "whispers",
    "whispering",
    "yawn",
}

CAST_AND_KEY_TERMS = [
    "Maya",
    "Sam",
    "Lily",
    "Leo",
    "Rosa",
    "Tom",
    "Ben",
    "Sara",
    "Alex",
    "Max",
    "Mimi",
]

DIRECTION_JSON_SCHEMA = {
    "type": "object",
    "properties": {
        "lessonSummary": {"type": "string"},
        "clips": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "id": {"type": "string"},
                    "spoken": {"type": "string"},
                    "displayText": {"type": "string"},
                    "style": {"type": "string"},
                    "actingNotes": {"type": "string"},
                },
                "required": ["id", "spoken", "displayText", "style", "actingNotes"],
            },
        },
    },
    "required": ["lessonSummary", "clips"],
}

_thread_local = threading.local()
_print_lock = threading.Lock()


def load_api_key() -> str:
    key = (os.environ.get("GOOGLE_API_KEY") or "").strip() or (os.environ.get("GEMINI_API_KEY") or "").strip()
    if not key:
        p = Path.home() / ".gemini_key"
        if p.exists():
            key = p.read_text(encoding="utf-8").strip()
    return key.strip()


def get_client(api_key: str) -> genai.Client:
    client = getattr(_thread_local, "client", None)
    if client is None:
        client = genai.Client(api_key=api_key)
        _thread_local.client = client
    return client


def sanitize_coach_copy(text: str) -> str:
    s = re.sub(r"\bBeth\b", "Maya", text or "", flags=re.IGNORECASE)
    s = re.sub(r"[\U0001F300-\U0001FAFF\u2600-\u27BF\uFE0F]", "", s)
    s = re.sub(r"\s+,", ",", s)
    s = re.sub(r"\?\s*\.", "?", s)
    s = re.sub(r"!\s*\.", "!", s)
    s = re.sub(r"(?<!\.)\.\.(?!\.)+", ".", s)
    return re.sub(r"\s+", " ", s).strip()


def sanitize_inline_tags(text: str) -> str:
    def _keep_or_drop(match: re.Match) -> str:
        inner = match.group(1).strip().lower()
        return f"<{inner}>" if inner in ALLOWED_INLINE_TAGS else " "

    cleaned = re.sub(r"<([^>]+)>", _keep_or_drop, text or "")
    # Remove accidental stage notes in parentheses/brackets
    cleaned = re.sub(r"\([^)]*\)|\[[^\]]*\]", " ", cleaned)
    return re.sub(r"\s+", " ", cleaned).strip()


def strip_inline_tags(text: str) -> str:
    cleaned = re.sub(r"<[^>]+>", " ", text or "")
    return re.sub(r"\s+", " ", cleaned).strip()


def preserve_required_terms(directed: str, base_display: str) -> bool:
    low_d = directed.lower()
    for term in CAST_AND_KEY_TERMS:
        if re.search(rf"\b{re.escape(term)}\b", base_display, re.IGNORECASE):
            if not re.search(rf"\b{re.escape(term)}\b", low_d, re.IGNORECASE):
                return False
    return True


def build_director_prompt(lesson_id: str, lesson_clips: list[dict]) -> str:
    slides_seen = {}
    for c in lesson_clips:
        si = c["slideIdx"]
        if si not in slides_seen:
            slides_seen[si] = {
                "slideIdx": si,
                "type": c["slideType"],
                "beat": c["beat"],
                "teacherScript": c["teacherScript"],
                "tprNote": c["tprNote"],
            }

    slide_guide_lines = []
    for si in sorted(slides_seen):
        s = slides_seen[si]
        line = f"- Slide {si + 1} [{s['type']} · {s['beat']}]"
        if s["teacherScript"]:
            line += f"\n  Teacher Script: {s['teacherScript']}"
        if s["tprNote"]:
            line += f"\n  TPR Physical Cue: {s['tprNote']}"
        slide_guide_lines.append(line)

    clip_items = [
        {
            "id": c["id"],
            "slideIdx": c["slideIdx"],
            "role": c["role"],
            "baseText": c["defaultText"],
        }
        for c in lesson_clips
    ]

    return f"""You are a Voice & TPR Acting Director for "Dialogue: English Foundations", a Comprehension-Led beginner English course taught by Coach Maya.

Watch the sparse frames AND LISTEN CLOSELY to the audio track of this YouTube lesson video for Lesson {lesson_id}.
Observe *how* the teacher actually performs Comprehension-Led English:
- Her warm, inviting smile and gentle chuckle when welcoming or enjoying silly combinations
- Stretched vowels & playful curiosity when searching or asking ("Wheeere's the dog?", "What is THIIIS?")
- Crisp rising inflection on yes/no or choice prompts ("A woman... OR a man?")
- Playful emphasis and contrast stress ("This is NOT a dog!")
- Tender lowered voice for babies/gentle moments ("Look! That's a baby.")
- Rhythmic phrase pauses that give absolute beginners time to connect picture + sound

ORIGINAL DIRECTION RULES:
1. Coach name is ALWAYS "Maya". Cast names are Maya, Sam, Lily, Leo, Grandma Rosa, Grandpa Tom, Ben, Sara, Alex, Max, Mimi. NEVER mention "Beth" anywhere.
2. Listen to the real video performance and author ORIGINAL, lively `style` and `actingNotes` per clip — do NOT echo boilerplate phrases across clips.
3. Preserve all target vocabulary and cast names from `baseText` cleanly. For quiz items (`quiz_prompt`, `quiz_hit`, `quiz_tap`, `review_quiz_*`), keep `spoken` crisp and direct (1 short natural utterance matching the target prompt/word).
4. Use CAPS sparingly on at most ONE punchy stressed word per sentence where the teacher genuinely stresses it (`"This is NOT a dog!"`, `"HERE! Good job!"`). Do NOT capitalize whole sentences.
5. For non-speech timing/emotion in `spoken`, ONLY use tags from this exact supported list: `<short pause>`, `<long pause>`, `<chuckle>`, `<giggle>`, `<laugh>`, `<sigh>`, `<breath>`, `<cheer>`, `<whispers>`. Place `<short pause>` only at natural phrase/sentence breaks (NEVER split short phrases like `"I am Maya"` word-by-word). NEVER put `[waves]`, `(smiles)`, or custom tags inside `spoken`.
6. `displayText` must match `spoken` cleanly with `<...>` tags stripped and normal casing restored for captions.
7. `style` goes into Gemini 3.8 `speech_metadata.style`: write 1–2 specific sentences telling the voice actor the exact pitch curve, pace, warmth, and TPR physical energy heard in the video at that moment.
8. `actingNotes`: MUST cite the approximate `MM:SS` timestamp in the video and describe what the teacher actually did vocally/physically there (e.g. `"01:42 — tilts head smiling with rising curiosity on 'What\\'s THIS?', pauses before bright reveal"`).
9. Return EVERY clip ID listed below—do not omit any clip.
10. NEVER output raw slashes ('/'), IPA notation ('/ɑ/'), math symbols ('=', '+'), emojis, or doubled punctuation ('..', '?.') inside spoken or displayText. Always write crisp, natural spoken beginner English.

LESSON {lesson_id} SLIDE OUTLINE:
{chr(10).join(slide_guide_lines)}

CLIPS TO DIRECT ({len(clip_items)} items):
{json.dumps(clip_items, ensure_ascii=False, indent=2)}"""


def extract_usage(interaction) -> dict:
    u = getattr(interaction, "usage", None)
    if u is None:
        return {}
    if hasattr(u, "model_dump"):
        return u.model_dump()
    if isinstance(u, dict):
        return u
    out = {}
    for k in dir(u):
        if not k.startswith("_"):
            v = getattr(u, k, None)
            if isinstance(v, (int, float)):
                out[k] = v
    return out


def estimate_cost(model: str, usage: dict) -> float:
    rates = MODEL_PRICING.get(model, MODEL_PRICING["gemini-3.5-flash-lite"])
    in_tok = usage.get("total_input_tokens") or usage.get("input_tokens") or 0
    out_tok = (usage.get("total_output_tokens") or usage.get("output_tokens") or 0) + (usage.get("total_thought_tokens") or 0)
    return (in_tok / 1_000_000.0) * rates["in"] + (out_tok / 1_000_000.0) * rates["out"]


def call_interactions_video(client: genai.Client, model: str, youtube_id: str, prompt: str, fps: float):
    attempts_configs = [
        {
            "type": "video",
            "uri": f"https://www.youtube.com/watch?v={youtube_id}",
            "resolution": "low",
            "processing": {
                "type": "static",
                "fps": fps,
                "content_layers": ["frames", "audio"],
            },
        },
        {
            "type": "video",
            "uri": f"https://www.youtube.com/watch?v={youtube_id}",
            "resolution": "low",
        },
    ]

    last_err = None
    for video_block in attempts_configs:
        for attempt in range(5):
            try:
                return client.interactions.create(
                    model=model,
                    input=[
                        video_block,
                        {"type": "text", "text": prompt},
                    ],
                    response_format={
                        "type": "text",
                        "mime_type": "application/json",
                        "schema": DIRECTION_JSON_SCHEMA,
                    },
                    store=False,
                )
            except Exception as exc:
                msg = str(exc)
                last_err = msg
                if re.search(r"429|RESOURCE_EXHAUSTED|per.?day|daily", msg, re.I):
                    if re.search(r"per.?day|daily", msg, re.I):
                        raise RuntimeError("DAILY_QUOTA_EXCEEDED: " + msg[:300]) from exc
                    wait_s = 12 * (attempt + 1)
                    time.sleep(wait_s)
                    continue
                if re.search(r"500|503|UNAVAILABLE|timeout|timed out", msg, re.I):
                    time.sleep(6 * (attempt + 1))
                    continue
                if re.search(r"processing|content_layers|unknown|invalid argument", msg, re.I) and video_block is attempts_configs[0]:
                    break
                raise
    raise RuntimeError(f"Video direction failed for yt={youtube_id}: {last_err}")


def direct_lesson(
    lesson_id: str,
    youtube_id: str,
    lesson_clips: list[dict],
    model: str,
    fps: float,
    api_key: str,
    dry_run: bool = False,
) -> dict:
    prompt = build_director_prompt(lesson_id, lesson_clips)
    sample_video = {
        "type": "video",
        "uri": f"https://www.youtube.com/watch?v={youtube_id}",
        "resolution": "low",
        "processing": {"type": "static", "fps": fps, "content_layers": ["frames", "audio"]},
    }
    if dry_run:
        return {
            "dryRun": True,
            "lessonId": lesson_id,
            "youtubeId": youtube_id,
            "model": model,
            "fps": fps,
            "clipCount": len(lesson_clips),
            "promptChars": len(prompt),
            "sampleVideoBlock": sample_video,
        }

    client = get_client(api_key)
    interaction = call_interactions_video(client, model, youtube_id, prompt, fps)
    raw_text = (interaction.output_text or "").strip()
    parsed = json.loads(raw_text)
    usage = extract_usage(interaction)
    cost = estimate_cost(model, usage)

    directed_by_id = {c["id"]: c for c in parsed.get("clips", []) if isinstance(c, dict) and c.get("id")}
    merged_clips = {}
    for base in lesson_clips:
        cid = base["id"]
        d = directed_by_id.get(cid, {})
        raw_spoken = sanitize_coach_copy(d.get("spoken") or base["defaultText"])
        spoken = sanitize_inline_tags(raw_spoken)
        if not spoken or not preserve_required_terms(spoken, base["displayText"]):
            spoken = base["defaultText"]
        display = sanitize_coach_copy(d.get("displayText") or strip_inline_tags(spoken) or base["displayText"]).strip()
        display = strip_inline_tags(display)
        if not display or not preserve_required_terms(display, base["displayText"]):
            display = strip_inline_tags(spoken)
        style = sanitize_coach_copy(d.get("style") or base["defaultStyle"]).strip()
        notes = sanitize_coach_copy(d.get("actingNotes") or "").strip()
        merged_clips[cid] = {
            "id": cid,
            "role": base["role"],
            "slideIdx": base["slideIdx"],
            "spoken": spoken,
            "displayText": display,
            "style": style,
            "actingNotes": notes,
        }

    return {
        "lessonId": lesson_id,
        "youtubeId": youtube_id,
        "model": model,
        "fps": fps,
        "directedAt": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "lessonSummary": sanitize_coach_copy(parsed.get("lessonSummary", "")),
        "usageMetadata": usage,
        "estimatedUsd": round(cost, 5),
        "clips": merged_clips,
    }


def main() -> None:
    ap = argparse.ArgumentParser(description="Analyze source YouTube videos via Gemini Interactions API (audio + 0.2 FPS frames) to author Coach Maya acting directions.")
    ap.add_argument("--lesson", help="Single lesson ID (e.g. L01)")
    ap.add_argument("--unit", type=int, help="Unit number (1-8)")
    ap.add_argument("--all", action="store_true", help="Process all 43 lessons")
    ap.add_argument("--model", default="gemini-3.5-flash-lite", help="Gemini model (default: gemini-3.5-flash-lite)")
    ap.add_argument("--fps", type=float, default=0.2, help="Sparse video FPS (default: 0.2)")
    ap.add_argument("--workers", type=int, default=4, help="Concurrent lesson workers (default: 4)")
    ap.add_argument("--force", action="store_true", help="Re-run even if direction file already exists")
    ap.add_argument("--dry-run", action="store_true", help="Inspect schemas and counts without calling the API")
    args = ap.parse_args()

    if not args.lesson and not args.unit and not args.all:
        ap.error("Pass one of --lesson L01, --unit N, or --all")

    if not BASE_CLIPS_PATH.exists():
        sys.exit(f"Missing {BASE_CLIPS_PATH}. Run: node english-foundations/tools/extract_coach_lines.mjs")

    base_data = json.loads(BASE_CLIPS_PATH.read_text(encoding="utf-8"))
    by_lesson = {}
    lesson_meta = {}
    for clip in base_data["clips"]:
        lid = clip["lessonId"]
        if lid == "common":
            continue
        by_lesson.setdefault(lid, []).append(clip)
        if lid not in lesson_meta:
            lesson_meta[lid] = {"unit": clip["unit"], "youtubeId": clip["youtubeId"]}

    if args.lesson:
        targets = [args.lesson]
    elif args.unit:
        targets = [lid for lid, meta in lesson_meta.items() if meta["unit"] == args.unit]
    else:
        targets = list(lesson_meta.keys())

    missing_ids = [t for t in targets if t not in by_lesson]
    if missing_ids:
        sys.exit(f"Unknown lesson ID(s): {missing_ids}")

    api_key = ""
    if not args.dry_run:
        api_key = load_api_key()
        if not api_key:
            sys.exit("GOOGLE_API_KEY / GEMINI_API_KEY is not set.")

    DIRECTIONS_DIR.mkdir(parents=True, exist_ok=True)
    if args.dry_run:
        for lid in targets:
            res = direct_lesson(lid, lesson_meta[lid]["youtubeId"], by_lesson[lid], args.model, args.fps, "", dry_run=True)
            print(json.dumps(res, indent=2))
        return

    todo = []
    cached = 0
    for lid in targets:
        out_path = DIRECTIONS_DIR / f"{lid}.json"
        if out_path.exists() and not args.force:
            cached += 1
        else:
            todo.append(lid)

    if cached:
        print(f"Skipping {cached} already-directed lesson(s). Remaining: {len(todo)}")
    if not todo:
        print("All target lessons already directed.")
        return

    total_cost = 0.0
    total_in = 0
    total_out = 0
    done = 0
    failed = []
    quota_hit = False

    def _run_one(lid: str):
        yt_id = lesson_meta[lid]["youtubeId"]
        res = direct_lesson(lid, yt_id, by_lesson[lid], args.model, args.fps, api_key, dry_run=False)
        out_path = DIRECTIONS_DIR / f"{lid}.json"
        tmp = out_path.with_suffix(".json.part")
        tmp.write_text(json.dumps(res, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        os.replace(tmp, out_path)
        return lid, res

    with concurrent.futures.ThreadPoolExecutor(max_workers=max(1, args.workers)) as pool:
        futs = {pool.submit(_run_one, lid): lid for lid in todo}
        for fut in concurrent.futures.as_completed(futs):
            lid = futs[fut]
            try:
                _, res = fut.result()
                usage = res.get("usageMetadata", {})
                in_tok = usage.get("total_input_tokens") or usage.get("input_tokens") or 0
                out_tok = usage.get("total_output_tokens") or usage.get("output_tokens") or 0
                cost = res.get("estimatedUsd", 0.0)
                total_cost += cost
                total_in += in_tok
                total_out += out_tok
                done += 1
                with _print_lock:
                    print(f"[{done}/{len(todo)}] {lid} (yt={res['youtubeId']}): {len(res['clips'])} clips · {in_tok:,} in / {out_tok:,} out tok · ${cost:.4f}")
            except Exception as exc:
                msg = str(exc)
                if "DAILY_QUOTA_EXCEEDED" in msg:
                    quota_hit = True
                failed.append((lid, msg[:240]))
                with _print_lock:
                    print(f"  ! {lid}: {msg[:240]}")

    print(f"\nDirected {done}/{len(todo)} lesson(s) · Total input: {total_in:,} tok · Total output: {total_out:,} tok · Total est USD: ${total_cost:.4f}")
    if failed:
        print(f"Failed ({len(failed)}): {[x[0] for x in failed]}")
        if quota_hit:
            print("Daily quota exhausted; run again tomorrow to resume remaining lessons.")
        sys.exit(2)


if __name__ == "__main__":
    main()
