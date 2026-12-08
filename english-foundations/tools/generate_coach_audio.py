#!/usr/bin/env python3
"""
Gemini 3.8 Flash TTS Batch Studio Recorder for Dialogue: English Foundations.

Uses the official `google-genai` SDK (`v1beta` for Voices + Interactions TTS):
- Creates a persistent custom Coach Maya persona via Voice Design (`client.voices.create`)
- Reads base clips (`tools/coach_clips_base.json`) overlaid with per-lesson
  video acting directions (`tools/directions/<lessonId>.json`)
- Deduplicates identical `(voice, model, spoken, style)` takes before API calls
- Synthesizes expressive WAV via `client.interactions.create`, trims silence +
  loudnorm (-16 LUFS) -> 40 kbps mono MP3 via ffmpeg, validates duration with
  ffprobe, and updates `media/coach/manifest.json` thread-safely.
"""

import argparse
import base64
import concurrent.futures
import hashlib
import json
import os
import re
import subprocess
import sys
import threading
import time
import wave
from pathlib import Path

from google import genai

TOOLS_DIR = Path(__file__).resolve().parent
APP_ROOT = TOOLS_DIR.parent
BASE_CLIPS_PATH = TOOLS_DIR / "coach_clips_base.json"
DIRECTIONS_DIR = TOOLS_DIR / "directions"
VOICE_CONFIG_PATH = TOOLS_DIR / "coach_voice.json"
SAM_VOICE_CONFIG_PATH = TOOLS_DIR / "sam_voice.json"
MEDIA_COACH_DIR = APP_ROOT / "media" / "coach"
MANIFEST_PATH = MEDIA_COACH_DIR / "manifest.json"
DEFAULT_AUDITION_DIR = Path(
    "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/12ba704e-b513-4a39-b354-c8dd50e0084b/scratch/coach_audition"
)

DEFAULT_VOICE_DESIGN_PROMPT = (
    "A warm, approachable female ESL teacher in her early 30s with a natural, "
    "clear North American English voice in the mid pitch range. Gently animated, "
    "encouraging, and patient — crisp consonants, inviting smiles in her tone, "
    "zero robotic cadence, built for teaching absolute beginners through visual TPR stories."
)

DEFAULT_SAM_VOICE_PROMPT = (
    "A friendly, relaxed man in his early 30s with a natural, clear North American English voice "
    "in a warm low-mid pitch range. Easygoing, kind and a little playful, like a good-natured husband "
    "and dad chatting with his wife. Clear consonants and an unhurried pace for absolute beginners, "
    "zero robotic cadence. Clearly different from a female teacher's voice."
)

# Characters with their own designed voice. Clips tagged speaker=<name> in coach_clips_base.json use it.
SPEAKERS = {
    "sam": {
        "config": SAM_VOICE_CONFIG_PATH,
        "displayName": "Sam (Dialogue English Foundations)",
        "gender": "male",
        "prompt": DEFAULT_SAM_VOICE_PROMPT,
        "fallback": "Charon",
    },
    "lily": {
        "config": TOOLS_DIR / "lily_voice.json",
        "displayName": "Lily (Dialogue English Foundations)",
        "gender": "female",
        "prompt": (
            "A cheerful, confident eight-year-old girl with a natural North American English voice: "
            "bright, high and clear, proud and playful, speaking slowly and clearly for absolute beginners. "
            "A real child's voice, not an adult imitating one."
        ),
        "fallback": "Leda",
    },
}

SPEAKER_PREFIX_RE = re.compile(r"^\s*(Sam|Maya|Lily)\s*:\s*")

COST_PER_1M_AUDIO_TOKENS = {
    "gemini-3.8-flash-tts": 9.0,       # through Dec 31, 2026 (25 tokens/sec)
    "gemini-3.8-flash-lite-tts": 6.0,  # through Dec 31, 2026 (25 tokens/sec)
}

_thread_local = threading.local()
_manifest_lock = threading.Lock()
_stop_flag = threading.Event()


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
        client = genai.Client(api_key=api_key, http_options={"api_version": "v1beta"})
        _thread_local.client = client
    return client


def retry_delay(msg: str) -> float | None:
    m = re.search(r"retry[^0-9]{0,30}([0-9]+(?:\.[0-9]+)?)\s*s", msg, re.I)
    return float(m.group(1)) + 1.0 if m else None


def write_wav_bytes(audio_bytes: bytes, wav_path: Path) -> None:
    if audio_bytes[:4] == b"RIFF":
        wav_path.write_bytes(audio_bytes)
        return
    with wave.open(str(wav_path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(24000)
        wf.writeframes(audio_bytes)


def probe_duration(path: Path) -> float:
    r = subprocess.run(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "csv=p=0",
            str(path),
        ],
        capture_output=True,
        text=True,
    )
    try:
        return float(r.stdout.strip())
    except ValueError:
        return 0.0


def encode_mp3(wav_path: Path, out_mp3: Path) -> float:
    out_mp3.parent.mkdir(parents=True, exist_ok=True)
    tmp_mp3 = out_mp3.with_name(f".{out_mp3.stem}.{threading.get_ident()}.part.mp3")
    af_chain = (
        "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.06,"
        "areverse,"
        "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.12,"
        "areverse,"
        "afade=t=in:d=0.02,"
        "loudnorm=I=-16:TP=-1.5:LRA=11"
    )
    r = subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-hide_banner",
            "-nostdin",
            "-loglevel",
            "error",
            "-i",
            str(wav_path),
            "-af",
            af_chain,
            "-ac",
            "1",
            "-ar",
            "24000",
            "-codec:a",
            "libmp3lame",
            "-b:a",
            "40k",
            "-f",
            "mp3",
            str(tmp_mp3),
        ],
        capture_output=True,
        text=True,
    )
    if r.returncode != 0:
        if tmp_mp3.exists():
            tmp_mp3.unlink()
        raise RuntimeError(f"ffmpeg failed: {r.stderr.strip()[:300]}")
    dur = probe_duration(tmp_mp3)
    if dur < 0.20 or dur > 45.0:
        if tmp_mp3.exists():
            tmp_mp3.unlink()
        raise RuntimeError(f"Unexpected encoded MP3 duration ({dur:.2f}s)")
    os.replace(tmp_mp3, out_mp3)
    return round(dur, 2)


def clip_hash(voice: str, model: str, spoken: str, style: str) -> str:
    raw = f"{voice}\n{model}\n{spoken.strip()}\n{style.strip()}".encode("utf-8")
    return hashlib.sha1(raw).hexdigest()[:16]


def synth_clip(api_key: str, model: str, voice: str, spoken: str, style: str) -> bytes:
    client = get_client(api_key)
    interaction = client.interactions.create(
        model=model,
        input=[
            {
                "type": "user_input",
                "content": [
                    {
                        "type": "text",
                        "text": spoken,
                        "annotations": [
                            {
                                "type": "speech_metadata",
                                "style": style,
                            }
                        ],
                    }
                ],
            }
        ],
        response_format={"type": "audio"},
        generation_config={"speech_config": [{"voice": voice}]},
        store=False,
    )
    if interaction.output_audio and interaction.output_audio.data:
        return base64.b64decode(interaction.output_audio.data)
    raise RuntimeError(f"No output_audio returned by interactions.create for text={spoken[:40]!r}")


def design_speaker_voice(api_key: str, speaker: str, voice_prompt: str | None = None) -> str:
    """Create a persistent Voice Design voice for a character (e.g. Sam) and save it to its config."""
    sp = SPEAKERS[speaker]
    prompt = voice_prompt or sp["prompt"]
    client = get_client(api_key)
    try:
        created = client.voices.create(
            store=True,
            voice={
                "model": "gemini-3.8-flash-tts",
                "type": "prompted",
                "display_name": sp["displayName"],
                "gender": sp["gender"],
                "language_code": "en-US",
                "prompted": {"input": prompt},
            },
        )
        voice_id = getattr(created, "id", None) or (created.get("id") if isinstance(created, dict) else "")
        if not voice_id:
            raise RuntimeError(f"No id in Voice Design response: {created}")
        fallback = False
        reason = ""
    except Exception as exc:
        voice_id, fallback, reason = sp["fallback"], True, str(exc)[:240]
        print(f"Voice Design unavailable for {speaker} ({reason[:180]}). Using prebuilt voice '{voice_id}'.")
    sp["config"].write_text(
        json.dumps(
            {
                "id": voice_id,
                "displayName": sp["displayName"] if not fallback else f"{voice_id} (prebuilt fallback for {speaker})",
                "prompt": prompt,
                "fallback": fallback,
                **({"fallbackReason": reason} if fallback else {}),
                "createdAt": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
            },
            indent=2,
        )
        + "\n",
        encoding="utf-8",
    )
    print(f"{speaker} voice -> {voice_id} ({sp['config'].name})")
    return voice_id


def resolve_speaker_voice(speaker: str, api_key: str, dry_run: bool) -> str:
    sp = SPEAKERS[speaker]
    if sp["config"].exists():
        try:
            data = json.loads(sp["config"].read_text(encoding="utf-8"))
            if data.get("id") and not (data.get("fallback") and not dry_run):
                return str(data["id"])
        except Exception:
            pass
    if dry_run:
        return f"<{speaker}-voice-to-design>"
    return design_speaker_voice(api_key, speaker)


def design_coach_voice(api_key: str, voice_prompt: str, base_voice: str | None) -> str:
    client = get_client(api_key)
    prompted = {"input": voice_prompt}
    if base_voice:
        prompted["base_voice"] = base_voice
    try:
        created = client.voices.create(
            store=True,
            voice={
                "model": "gemini-3.8-flash-tts",
                "type": "prompted",
                "display_name": "Coach Maya (Dialogue English Foundations)",
                "gender": "female",
                "language_code": "en-US",
                "prompted": prompted,
            },
        )
        voice_id = getattr(created, "id", None) or (
            created.get("id") if isinstance(created, dict) else ""
        )
        if not voice_id:
            raise RuntimeError(f"No id in Voice Design response: {created}")
        VOICE_CONFIG_PATH.write_text(
            json.dumps(
                {
                    "id": voice_id,
                    "displayName": "Coach Maya (Dialogue English Foundations)",
                    "prompt": voice_prompt,
                    "baseVoice": base_voice or "",
                    "fallback": False,
                    "createdAt": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
                },
                indent=2,
            )
            + "\n",
            encoding="utf-8",
        )
        sample = getattr(created, "sample_audio", None) or (
            created.get("sample_audio") if isinstance(created, dict) else None
        )
        sample_data = getattr(sample, "data", None) or (
            sample.get("data") if isinstance(sample, dict) else None
        )
        if sample_data:
            try:
                DEFAULT_AUDITION_DIR.mkdir(parents=True, exist_ok=True)
                wav_p = DEFAULT_AUDITION_DIR / "coach_maya_designed_preview.wav"
                mp3_p = DEFAULT_AUDITION_DIR / "coach_maya_designed_preview.mp3"
                write_wav_bytes(base64.b64decode(sample_data), wav_p)
                encode_mp3(wav_p, mp3_p)
                print(f"Designed Coach Maya preview -> {mp3_p}")
            except Exception as exc:
                print(f"Preview encode warning: {exc}")
        print(f"Designed persistent Coach Maya voice -> {voice_id} ({VOICE_CONFIG_PATH})")
        return voice_id
    except Exception as exc:
        print(f"Voice Design unavailable ({str(exc)[:180]}). Falling back cleanly to studio voice 'Sulafat'.")
        VOICE_CONFIG_PATH.write_text(
            json.dumps(
                {
                    "id": "Sulafat",
                    "displayName": "Sulafat (Warm Studio Fallback)",
                    "prompt": voice_prompt,
                    "fallback": True,
                    "fallbackReason": str(exc)[:240],
                    "createdAt": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
                },
                indent=2,
            )
            + "\n",
            encoding="utf-8",
        )
        return "Sulafat"


def resolve_voice(cli_voice: str | None) -> str:
    if cli_voice:
        return cli_voice
    if VOICE_CONFIG_PATH.exists():
        try:
            data = json.loads(VOICE_CONFIG_PATH.read_text(encoding="utf-8"))
            if data.get("id"):
                return str(data["id"])
        except Exception:
            pass
    return "Sulafat"


def _norm(t: str) -> str:
    return re.sub(r"[^a-z0-9]", "", (t or "").lower())


def load_directed_clips(base_clips: list[dict]) -> list[dict]:
    directions_cache = {}
    out = []
    for base in base_clips:
        lid = base["lessonId"]
        if lid not in directions_cache:
            dpath = DIRECTIONS_DIR / f"{lid}.json"
            if dpath.exists():
                directions_cache[lid] = json.loads(dpath.read_text(encoding="utf-8")).get("clips", {})
            else:
                directions_cache[lid] = {}
        d = directions_cache[lid].get(base["id"], {})
        if d and d.get("displayText") and _norm(d["displayText"]) != _norm(base["displayText"]):
            # The slide text changed after this direction was written (or clip ids shifted):
            # the old direction belongs to a different line, so don't use its words or style.
            d = {}
        spoken = (d.get("spoken") or base["defaultText"]).strip()
        if base["role"] == "story_line":
            # Name labels ("Sam:", "Maya:") stay on screen but are not read aloud.
            spoken = SPEAKER_PREFIX_RE.sub("", spoken)
        display_text = (d.get("displayText") or base["displayText"]).strip()
        style = (d.get("style") or base["defaultStyle"]).strip()
        out.append(
            {
                **base,
                "spoken": spoken,
                "displayText": display_text,
                "style": style,
                "hasVideoDirection": bool(d),
            }
        )
    return out


def load_manifest() -> dict:
    if MANIFEST_PATH.exists():
        try:
            m = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
            if isinstance(m, dict) and isinstance(m.get("clips"), dict):
                return m
        except Exception:
            pass
    return {"v": "0", "voice": "", "model": "", "clips": {}}


def save_manifest(manifest: dict) -> None:
    MANIFEST_PATH.parent.mkdir(parents=True, exist_ok=True)
    tmp = MANIFEST_PATH.with_name(f".manifest.{threading.get_ident()}.json.part")
    tmp.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    os.replace(tmp, MANIFEST_PATH)


def filter_clips(merged: list[dict], args) -> list[dict]:
    if args.audition:
        audition_ids = ["L01_s0_title", "L01_s1_i0", "L01_s2_i0", "L01_s5_q0", "L01_s6_res"]
        by_id = {c["id"]: c for c in merged}
        return [by_id[cid] for cid in audition_ids if cid in by_id]
    if args.only:
        only = set(x.strip() for x in args.only.split(",") if x.strip())
        return [c for c in merged if c["id"] in only]
    if args.common:
        return [c for c in merged if c["lessonId"] == "common"]
    if args.lesson:
        targets = {args.lesson}
        if args.with_common:
            targets.add("common")
        return [c for c in merged if c["lessonId"] in targets]
    if args.unit:
        return [c for c in merged if c["unit"] == args.unit or (args.with_common and c["lessonId"] == "common")]
    return merged


def main() -> None:
    ap = argparse.ArgumentParser(description="Synthesize Coach Maya MP3 clips with Gemini 3.8 Flash TTS via Interactions API.")
    ap.add_argument("--design-voice", action="store_true", help="Create persistent Coach Maya persona via Voice Design API and save to tools/coach_voice.json")
    ap.add_argument("--voice-prompt", default=DEFAULT_VOICE_DESIGN_PROMPT, help="Custom prompt for --design-voice")
    ap.add_argument("--base-voice", help="Optional base voice name/id for Voice Remixing")
    ap.add_argument("--speaker", choices=sorted(SPEAKERS), help="With --design-voice: design this character's voice instead of Coach Maya's")
    ap.add_argument("--voice", help="Voice name or voice_... ID (default: tools/coach_voice.json or 'Sulafat')")
    ap.add_argument("--model", default="gemini-3.8-flash-tts", help="gemini-3.8-flash-tts (default) or gemini-3.8-flash-lite-tts")
    ap.add_argument("--audition", action="store_true", help="Record 5 L01 showcase clips into scratch/coach_audition/")
    ap.add_argument("--lesson", help="Only synthesize a single lesson (e.g. L01)")
    ap.add_argument("--unit", type=int, help="Only synthesize lessons in Unit N")
    ap.add_argument("--common", action="store_true", help="Only synthesize reusable common clips")
    ap.add_argument("--with-common", action="store_true", default=True, help="Include common clips when targeting --lesson/--unit (default: True)")
    ap.add_argument("--all", action="store_true", help="Synthesize all extracted clips")
    ap.add_argument("--only", help="Comma-separated list of specific clip IDs")
    ap.add_argument("--limit", type=int, default=0, help="Max unique audio takes to record in this batch")
    ap.add_argument("--workers", type=int, default=6, help="Concurrent TTS workers (default: 6)")
    ap.add_argument("--force", action="store_true", help="Re-record even if matching hash exists on disk")
    ap.add_argument("--dry-run", action="store_true", help="Inspect clip queue, dedup savings, and est cost without API calls")
    args = ap.parse_args()

    if not any([args.design_voice, args.audition, args.lesson, args.unit, args.common, args.all, args.only]):
        ap.error("Specify an action: --design-voice, --audition, --lesson L01, --unit N, --common, --only ..., or --all")

    api_key = ""
    if not args.dry_run:
        api_key = load_api_key()
        if not api_key:
            sys.exit("GOOGLE_API_KEY / GEMINI_API_KEY is not set.")

    if args.design_voice:
        if args.dry_run:
            print("Dry run: would design persistent Coach Maya voice with prompt:", args.voice_prompt)
        elif args.speaker:
            design_speaker_voice(api_key, args.speaker, None if args.voice_prompt == DEFAULT_VOICE_DESIGN_PROMPT else args.voice_prompt)
        else:
            design_coach_voice(api_key, args.voice_prompt, args.base_voice)
        if not any([args.audition, args.lesson, args.unit, args.common, args.all, args.only]):
            return

    if not BASE_CLIPS_PATH.exists():
        sys.exit(f"Missing {BASE_CLIPS_PATH}. Run: node english-foundations/tools/extract_coach_lines.mjs")

    base_data = json.loads(BASE_CLIPS_PATH.read_text(encoding="utf-8"))
    merged = load_directed_clips(base_data["clips"])
    voice = resolve_voice(args.voice)
    selected = filter_clips(merged, args)
    speaker_voices = {}
    for c in selected:
        spk = c.get("speaker")
        if spk in SPEAKERS and spk not in speaker_voices:
            speaker_voices[spk] = resolve_speaker_voice(spk, api_key, args.dry_run)
    for c in selected:
        c["voice"] = speaker_voices.get(c.get("speaker"), voice)

    if args.audition:
        DEFAULT_AUDITION_DIR.mkdir(parents=True, exist_ok=True)
        if args.dry_run:
            print(f"Dry run audition ({len(selected)} clips, voice={voice}, model={args.model})")
            return
        tmp_wav = DEFAULT_AUDITION_DIR / "_tmp.wav"
        for i, c in enumerate(selected, 1):
            wav_bytes = synth_clip(api_key, args.model, c["voice"], c["spoken"], c["style"])
            write_wav_bytes(wav_bytes, tmp_wav)
            out_mp3 = DEFAULT_AUDITION_DIR / f"{c['id']}.mp3"
            dur = encode_mp3(tmp_wav, out_mp3)
            print(f"[audition {i}/{len(selected)}] {out_mp3.name} ({dur}s) · {c['spoken']}")
        if tmp_wav.exists():
            tmp_wav.unlink()
        return

    manifest = load_manifest()
    manifest_clips = manifest["clips"]
    hash_index = {}
    for cid, meta in manifest_clips.items():
        h = meta.get("hash")
        p = meta.get("path")
        if h and p and (APP_ROOT / p).exists():
            hash_index.setdefault(h, meta)

    unique_jobs = {}  # h -> {primary: ..., aliases: [(cid, displayText), ...]}
    reused_existing = 0
    spk_updates = False
    for c in selected:
        cid = c["id"]
        h = clip_hash(c["voice"], args.model, c["spoken"], c["style"])
        rel_path = f"media/coach/{c['lessonId'].replace('.', '_')}/{cid}.mp3"
        abs_path = APP_ROOT / rel_path
        existing = manifest_clips.get(cid)
        spk = c.get("speaker") or "maya"
        if not args.force and existing and existing.get("hash") == h and (APP_ROOT / existing.get("path", "")).exists():
            if existing.get("spk") != spk:
                existing["spk"] = spk
                spk_updates = True
            continue
        if not args.force and h in hash_index:
            reused_meta = hash_index[h]
            manifest_clips[cid] = {
                "path": reused_meta["path"],
                "text": c["displayText"],
                "dur": reused_meta["dur"],
                "hash": h,
                "spk": spk,
            }
            reused_existing += 1
            continue
        if h not in unique_jobs:
            unique_jobs[h] = {
                "clip": c,
                "hash": h,
                "relPath": rel_path,
                "absPath": abs_path,
                "aliases": [(cid, c["displayText"])],
            }
        else:
            unique_jobs[h]["aliases"].append((cid, c["displayText"]))

    jobs = list(unique_jobs.values())
    if args.limit and len(jobs) > args.limit:
        jobs = jobs[: args.limit]

    batch_dedup = sum(len(j["aliases"]) - 1 for j in jobs)
    directed_count = sum(1 for c in selected if c["hasVideoDirection"])
    est_words = sum(len(re.sub(r"<[^>]+>", " ", j["clip"]["spoken"]).split()) for j in jobs)
    est_sec = (est_words / 130.0) * 60.0
    rate_per_1m = COST_PER_1M_AUDIO_TOKENS.get(args.model, 9.0)
    est_usd = (est_sec * 25.0 / 1_000_000.0) * rate_per_1m

    if args.dry_run:
        print(
            json.dumps(
                {
                    "dryRun": True,
                    "voice": voice,
                    "model": args.model,
                    "selectedClips": len(selected),
                    "videoDirectedClips": directed_count,
                    "reusedFromDisk": reused_existing,
                    "dedupedWithinBatch": batch_dedup,
                    "uniqueTakesToRecord": len(jobs),
                    "estWordsToRecord": est_words,
                    "estAudioMinutes": round(est_sec / 60.0, 1),
                    "estAudioUsd": round(est_usd, 3),
                },
                indent=2,
            )
        )
        return

    if reused_existing or spk_updates:
        manifest["voice"] = voice
        manifest["model"] = args.model
        save_manifest(manifest)

    if not jobs:
        print(f"Nothing to record ({reused_existing} dedup reused, {len(selected)} selected).")
        return

    print(
        f"Coach Maya TTS queue: {len(jobs)} unique takes to record "
        f"(+{batch_dedup} in-batch aliases, +{reused_existing} disk-reused · {directed_count}/{len(selected)} video-directed) "
        f"· voice={voice} · model={args.model} · workers={args.workers} · est ~${est_usd:.3f}"
    )

    tmp_dir = MEDIA_COACH_DIR / "_tmp"
    tmp_dir.mkdir(parents=True, exist_ok=True)
    done = 0
    total_dur = 0.0
    failed = []

    def _record_job(job: dict):
        if _stop_flag.is_set():
            return None
        c = job["clip"]
        cid = c["id"]
        h = job["hash"]
        rel_path = job["relPath"]
        abs_path = job["absPath"]
        tmp_wav = tmp_dir / f"{cid}.{threading.get_ident()}.wav"
        try:
            for attempt in range(6):
                if _stop_flag.is_set():
                    return None
                try:
                    wav_bytes = synth_clip(api_key, args.model, c["voice"], c["spoken"], c["style"])
                    write_wav_bytes(wav_bytes, tmp_wav)
                    dur = encode_mp3(tmp_wav, abs_path)
                    return job, dur
                except Exception as exc:
                    msg = str(exc)
                    if re.search(r"429|RESOURCE_EXHAUSTED", msg, re.I) and re.search(r"per.?day|daily", msg, re.I):
                        _stop_flag.set()
                        raise RuntimeError("DAILY_QUOTA_EXCEEDED: " + msg[:240]) from exc
                    if re.search(r"429|RESOURCE_EXHAUSTED|500|503|UNAVAILABLE|timeout|timed out", msg, re.I):
                        wait_s = retry_delay(msg) or (8.0 * (attempt + 1))
                        time.sleep(min(wait_s, 45.0))
                        continue
                    if attempt < 2:
                        time.sleep(2.5 * (attempt + 1))
                        continue
                    raise
        finally:
            if tmp_wav.exists():
                tmp_wav.unlink()
        return None

    try:
        with concurrent.futures.ThreadPoolExecutor(max_workers=max(1, args.workers)) as pool:
            futs = {pool.submit(_record_job, job): job for job in jobs}
            for fut in concurrent.futures.as_completed(futs):
                job = futs[fut]
                cid = job["clip"]["id"]
                try:
                    res = fut.result()
                    if res is None:
                        continue
                    _, dur = res
                    h = job["hash"]
                    rel_path = job["relPath"]
                    with _manifest_lock:
                        for alias_cid, alias_text in job["aliases"]:
                            meta = {"path": rel_path, "text": alias_text, "dur": dur, "hash": h,
                                    "spk": job["clip"].get("speaker") or "maya"}
                            manifest_clips[alias_cid] = meta
                        hash_index[h] = manifest_clips[job["aliases"][0][0]]
                        manifest["voice"] = voice
                        manifest["model"] = args.model
                        manifest["v"] = str(int(time.time()))
                        done += 1
                        total_dur += dur
                        if done % 10 == 0 or done <= 5:
                            save_manifest(manifest)
                        if done <= 15 or done % 25 == 0 or done == len(jobs):
                            print(f"[{done}/{len(jobs)}] {cid} ({dur:.2f}s, +{len(job['aliases']) - 1} aliases) · {job['clip']['displayText'][:56]}")
                except Exception as exc:
                    failed.append((cid, str(exc)[:220]))
                    print(f"  ! {cid}: {str(exc)[:220]}")
    finally:
        with _manifest_lock:
            save_manifest(manifest)
        try:
            for p in tmp_dir.glob("*"):
                p.unlink(missing_ok=True)
            tmp_dir.rmdir()
        except OSError:
            pass

    print(
        f"\nRecorded {done}/{len(jobs)} unique takes ({total_dur / 60.0:.1f} min) · "
        f"Total manifest clips: {len(manifest_clips)} · Saved {MANIFEST_PATH}"
    )
    if failed:
        print(f"Failed takes ({len(failed)}): {[x[0] for x in failed[:15]]}")
        if _stop_flag.is_set():
            sys.exit(3)
        sys.exit(2)


if __name__ == "__main__":
    main()
