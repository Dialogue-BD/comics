#!/usr/bin/env python3
"""
Sync Kotha Cards (twinhall/picture-this-bangla) web data & media into the native Android app.

Usage:
    python3 scripts/sync_from_web.py [--no-pull] [--bundle-mode hybrid|starter|full]
"""
from __future__ import annotations

import argparse
from datetime import datetime, timezone
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys


REPO_URL = "https://github.com/twinhall/picture-this-bangla.git"
DEFAULT_REMOTE_BASE = "https://bhalo-bhashay.com/kotha-cards"

DATA_SPECS = [
    ("deck-data.js", "PTB_DECK", "deck-data.json"),
    ("card-themes.js", "PTB_THEMES", "card-themes.json"),
    ("audio-index.js", "PTB_AUDIO", "audio-index.json"),
    ("question-data.js", "PICTURE_THIS_QUESTION_DATA", "question-data.json"),
    ("nurturer-data.js", "PTB_NURTURER", "nurturer-data.json"),
    ("label-boxes.js", "PT_LABEL_BOXES", "label-boxes.json"),
    ("title-boxes.js", "PTB_TITLE_BOXES", "title-boxes.json"),
    ("search-related.js", "PTB_SEARCH_RELATED", "search-related.json"),
]

WATCHED_WEB_FILES = ("index.html", "search.js", "report-wizard.js", "about.html")

BRAND_FILES = [
    "brand/svg/02A-Bhalo-Bhashay-Logo-No-Tagline-On-Light.svg",
    "brand/about-logo-features.png",
    "brand/icons/app-icon-512.png",
]

MIPMAP_DENSITIES = [
    ("mipmap-mdpi", 48),
    ("mipmap-hdpi", 72),
    ("mipmap-xhdpi", 96),
    ("mipmap-xxhdpi", 144),
    ("mipmap-xxxhdpi", 192),
]


def parse_window_var(js_text: str, var_name: str):
    pattern = re.compile(rf"window\.{re.escape(var_name)}\s*=\s*")
    match = pattern.search(js_text)
    if not match:
        raise ValueError(f"Could not find window.{var_name} assignment")
    decoder = json.JSONDecoder()
    obj, _ = decoder.raw_decode(js_text, match.end())
    return obj


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def strip_query(rel_path: str) -> str:
    return rel_path.split("?", 1)[0].lstrip("/")


def git_run(repo_dir: Path, *args: str) -> str:
    res = subprocess.run(
        ["git", "-C", str(repo_dir), *args],
        check=True,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        text=True,
    )
    return res.stdout.strip()


def pull_upstream(upstream_dir: Path) -> None:
    if not (upstream_dir / ".git").exists():
        print(f"Cloning {REPO_URL} into {upstream_dir}...")
        upstream_dir.parent.mkdir(parents=True, exist_ok=True)
        subprocess.run(
            ["git", "clone", "--depth", "1", "--branch", "main", REPO_URL, str(upstream_dir)],
            check=True,
        )
    else:
        print(f"Pulling latest main in {upstream_dir}...")
        subprocess.run(
            ["git", "-C", str(upstream_dir), "pull", "--ff-only", "origin", "main"],
            check=True,
        )


def sync_file_set(src_root: Path, dst_root: Path, rel_paths: list[str]) -> tuple[int, int, int]:
    """Copy missing/changed files and prune stale ones under dst_root. Returns (total, copied, removed)."""
    wanted = set(rel_paths)
    copied = 0
    removed = 0

    if dst_root.exists():
        for existing in list(dst_root.rglob("*")):
            if existing.is_file():
                rel = existing.relative_to(dst_root).as_posix()
                if rel not in wanted:
                    existing.unlink()
                    removed += 1
    else:
        dst_root.mkdir(parents=True, exist_ok=True)

    for rel in rel_paths:
        src = src_root / rel
        if not src.is_file():
            continue
        dst = dst_root / rel
        dst.parent.mkdir(parents=True, exist_ok=True)
        if dst.exists():
            s_stat = src.stat()
            d_stat = dst.stat()
            if s_stat.st_size == d_stat.st_size and int(s_stat.st_mtime) == int(d_stat.st_mtime):
                continue
        shutil.copy2(src, dst)
        copied += 1

    return len(rel_paths), copied, removed


def collect_dir_files(base_dir: Path, exts: tuple[str, ...]) -> list[str]:
    if not base_dir.is_dir():
        return []
    out = []
    for p in sorted(base_dir.iterdir()):
        if p.is_file() and p.suffix.lower() in exts and not p.name.startswith("."):
            out.append(p.name)
    return out


def generate_launcher_icons(icon_src: Path, res_dir: Path) -> None:
    if not icon_src.is_file():
        print(f"WARNING: App icon source missing: {icon_src}")
        return
    sips_path = shutil.which("sips")
    pil_image = None
    if not sips_path:
        try:
            from PIL import Image  # type: ignore
            pil_image = Image
        except ImportError:
            pil_image = None

    for folder, size in MIPMAP_DENSITIES:
        out_dir = res_dir / folder
        out_dir.mkdir(parents=True, exist_ok=True)
        for name in ("ic_launcher.png", "ic_launcher_round.png"):
            out_file = out_dir / name
            if sips_path:
                subprocess.run(
                    [sips_path, "-z", str(size), str(size), str(icon_src), "--out", str(out_file)],
                    check=True,
                    stdout=subprocess.DEVNULL,
                    stderr=subprocess.DEVNULL,
                )
            elif pil_image is not None:
                with pil_image.open(icon_src) as img:
                    img.resize((size, size), pil_image.Resampling.LANCZOS).save(out_file, format="PNG")
            else:
                shutil.copy2(icon_src, out_file)


def main() -> int:
    parser = argparse.ArgumentParser(description="Sync Kotha Cards web repo into native Android project.")
    parser.add_argument("--no-pull", action="store_true", help="Skip git pull on upstream repo.")
    parser.add_argument(
        "--bundle-mode",
        choices=("hybrid", "starter", "full"),
        default="hybrid",
        help="hybrid (default): bundle art+word+title audio; starter: first N cards only; full: all audio+art.",
    )
    parser.add_argument("--starter-count", type=int, default=25, help="Card count bundled in starter mode.")
    parser.add_argument("--remote-base", default=DEFAULT_REMOTE_BASE, help="Remote base URL for streaming/OTA.")
    parser.add_argument("--upstream-dir", default=None, help="Path to upstream picture-this-bangla repo.")
    parser.add_argument("--android-dir", default=None, help="Path to android project directory.")
    args = parser.parse_args()

    script_dir = Path(__file__).resolve().parent
    native_root = script_dir.parent
    upstream_dir = Path(args.upstream_dir).resolve() if args.upstream_dir else (native_root / "upstream" / "picture-this-bangla")
    android_dir = Path(args.android_dir).resolve() if args.android_dir else (native_root / "android")

    if not args.no_pull:
        pull_upstream(upstream_dir)
    elif not (upstream_dir / ".git").exists():
        print(f"ERROR: {upstream_dir} does not exist. Run without --no-pull first.", file=sys.stderr)
        return 1

    web_dir = upstream_dir / "public" / "picture-this-bangla"
    if not web_dir.is_dir():
        print(f"ERROR: Web directory missing: {web_dir}", file=sys.stderr)
        return 1

    assets_kotha = android_dir / "app" / "src" / "main" / "assets" / "kotha"
    data_out = assets_kotha / "data"
    data_out.mkdir(parents=True, exist_ok=True)
    res_dir = android_dir / "app" / "src" / "main" / "res"

    manifest_path = data_out / "sync-manifest.json"
    old_manifest = None
    if manifest_path.is_file():
        try:
            old_manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
        except ValueError:
            old_manifest = None

    # 1. Parse and write clean JSON data files
    parsed = {}
    for src_name, var_name, out_name in DATA_SPECS:
        src_path = web_dir / src_name
        if src_name == "card-themes.js" and not src_path.is_file():
            obj = json.loads((web_dir / "card-themes.json").read_text(encoding="utf-8"))
        else:
            obj = parse_window_var(src_path.read_text(encoding="utf-8"), var_name)
        parsed[out_name] = obj
        (data_out / out_name).write_text(
            json.dumps(obj, ensure_ascii=False, separators=(",", ":")),
            encoding="utf-8",
        )

    deck = parsed["deck-data.json"]
    themes = parsed["card-themes.json"]
    audio_idx = parsed["audio-index.json"]
    cards = deck.get("cards", [])
    card_ids = [c["id"] for c in cards]

    # 2. Brand assets & launcher icons
    brand_present = [rel.removeprefix("brand/") for rel in BRAND_FILES if (web_dir / rel).is_file()]
    sync_file_set(web_dir / "brand", assets_kotha / "brand", brand_present)
    generate_launcher_icons(web_dir / "brand" / "icons" / "app-icon-512.png", res_dir)

    # 3. Determine media files per bundle-mode
    pages_files: list[str] = []
    word_audio_files: list[str] = []
    title_audio_files: list[str] = []
    question_audio_files: list[str] = []
    nurturer_audio_files: list[str] = []

    if args.bundle_mode in ("hybrid", "full"):
        pages_files = collect_dir_files(web_dir / "pages", (".jpg", ".jpeg", ".png", ".webp"))
        word_audio_files = collect_dir_files(web_dir / "audio", (".mp3",))
        title_audio_files = collect_dir_files(web_dir / "title-audio", (".mp3",))
    elif args.bundle_mode == "starter":
        starter_cards = cards[: max(1, args.starter_count)]
        page_set = set()
        word_set = set()
        title_set = set()
        for c in starter_cards:
            for side_key in ("front", "back"):
                rel = strip_query(c.get(side_key, ""))
                if rel.startswith("pages/"):
                    page_set.add(rel.split("/", 1)[1])
            for item in c.get("items", []):
                mp3 = f"{item['id']}.mp3"
                if (web_dir / "audio" / mp3).is_file():
                    word_set.add(mp3)
            t_mp3 = f"{c['id']}.mp3"
            if (web_dir / "title-audio" / t_mp3).is_file():
                title_set.add(t_mp3)
        pages_files = sorted(page_set)
        word_audio_files = sorted(word_set)
        title_audio_files = sorted(title_set)

    if args.bundle_mode == "full":
        question_audio_files = collect_dir_files(web_dir / "question-audio", (".mp3",))
        nurturer_audio_files = collect_dir_files(web_dir / "nurturer-audio", (".mp3",))

    _, p_copied, p_rm = sync_file_set(web_dir / "pages", assets_kotha / "pages", pages_files)
    _, w_copied, w_rm = sync_file_set(web_dir / "audio", assets_kotha / "audio", word_audio_files)
    _, t_copied, t_rm = sync_file_set(web_dir / "title-audio", assets_kotha / "title-audio", title_audio_files)
    _, q_copied, q_rm = sync_file_set(web_dir / "question-audio", assets_kotha / "question-audio", question_audio_files)
    _, n_copied, n_rm = sync_file_set(web_dir / "nurturer-audio", assets_kotha / "nurturer-audio", nurturer_audio_files)

    # 4. Write sync-manifest.json
    upstream_commit = git_run(upstream_dir, "rev-parse", "HEAD")
    upstream_short = git_run(upstream_dir, "rev-parse", "--short", "HEAD")
    fingerprints = {}
    for wf in WATCHED_WEB_FILES:
        wp = web_dir / wf
        if wp.is_file():
            fingerprints[wf] = sha256_file(wp)

    manifest = {
        "upstream_commit": upstream_commit,
        "upstream_short": upstream_short,
        "synced_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "bundle_mode": args.bundle_mode,
        "remote_base_url": args.remote_base.rstrip("/"),
        "audio_version": str(audio_idx.get("version", "")),
        "card_count": len(cards),
        "theme_count": len(themes.get("themes", [])),
        "bundled_pages": len(pages_files),
        "bundled_word_audio": len(word_audio_files),
        "bundled_title_audio": len(title_audio_files),
        "bundled_question_audio": len(question_audio_files),
        "bundled_nurturer_audio": len(nurturer_audio_files),
        "web_fingerprints": fingerprints,
        "card_ids": card_ids,
    }
    manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")

    # 5. Summary & Web-Change Parity Diff Report
    print("\n=== Kotha Cards Android Sync Complete ===")
    print(f"Upstream commit : {upstream_short} ({upstream_commit})")
    print(f"Bundle mode     : {args.bundle_mode}")
    print(f"Audio version   : {manifest['audio_version']}")
    print(f"Cards / Themes  : {manifest['card_count']} cards, {manifest['theme_count']} themes")
    print(
        f"Bundled media   : pages={len(pages_files)} (+{p_copied}/-{p_rm}), "
        f"word={len(word_audio_files)} (+{w_copied}/-{w_rm}), "
        f"title={len(title_audio_files)} (+{t_copied}/-{t_rm}), "
        f"question={len(question_audio_files)} (+{q_copied}/-{q_rm}), "
        f"nurturer={len(nurturer_audio_files)} (+{n_copied}/-{n_rm})"
    )

    if old_manifest:
        old_ids = set(old_manifest.get("card_ids", []))
        new_ids = set(card_ids)
        added = sorted(new_ids - old_ids)
        removed = sorted(old_ids - new_ids)
        print("\n=== Parity Diff vs Previous Sync ===")
        print(f"Cards added ({len(added)}): {added[:10]}{'...' if len(added) > 10 else ''}")
        print(f"Cards removed ({len(removed)}): {removed[:10]}{'...' if len(removed) > 10 else ''}")
        print(
            f"Audio version: {old_manifest.get('audio_version')} -> {manifest['audio_version']}"
        )
        old_fp = old_manifest.get("web_fingerprints", {})
        changed_ui = [wf for wf in WATCHED_WEB_FILES if old_fp.get(wf) != fingerprints.get(wf)]
        if changed_ui:
            print("NOTICE — Web UI/logic files changed upstream (check if Kotlin parity update needed):")
            for wf in changed_ui:
                print(f"  * public/picture-this-bangla/{wf}")
            old_commit = old_manifest.get("upstream_commit")
            if old_commit and old_commit != upstream_commit:
                try:
                    log = git_run(upstream_dir, "log", "--oneline", f"{old_commit}..{upstream_commit}")
                    if log:
                        print("Upstream commits since last sync:")
                        for line in log.splitlines()[:20]:
                            print(f"  {line}")
                except subprocess.CalledProcessError:
                    pass
        else:
            print("Web UI/logic files unchanged (pure content/audio update — synced automatically!).")
    else:
        print("\nInitial sync manifest created.")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
