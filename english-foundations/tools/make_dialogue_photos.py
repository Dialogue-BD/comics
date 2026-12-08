#!/usr/bin/env python3
"""Make one picture per Unit 1 dialogue moment, showing what the line says.

Each picture shows the real cast (Maya, Sam) doing or holding what they talk
about, e.g. "I have a glass of water. Sam has a rock." -> Maya holding a glass
of water and Sam holding a rock. Maya's and Sam's portrait photos are sent as
reference images so they look the same as everywhere else in the course.

  python3 tools/make_dialogue_photos.py --estimate   # cost before spending anything
  python3 tools/make_dialogue_photos.py              # make the missing pictures
  python3 tools/make_dialogue_photos.py --only dlg_l05_water_rock --force

Every call is logged with its real token counts in tools/gemini_usage.jsonl.
"""
import argparse, base64, json, sys, time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from make_unit1_photos import save_webp, PHOTOS, CREDITS, IMAGE_MODEL  # noqa: E402

CAST = {
    "maya": ("maya.webp", "Maya: a warm, friendly South Asian woman in her thirties with long dark wavy hair, "
                          "wearing a green sweater"),
    "sam": ("sam.webp", "Sam: a friendly South Asian man in his thirties with short dark hair and a short beard, "
                        "wearing an open blue denim shirt over a dark t-shirt"),
}
STYLE = ("Photorealistic, bright, natural photo for an English lesson for beginners. Cosy, sunny family living "
         "room. The objects people hold are large, clear and easy to recognise at a glance. Both faces visible. "
         "Friendly and wholesome. No text, no letters, no logos, no watermark. ")

# key: (alt text, cast in the picture, scene)
SPECS = {
    # L01 "Where's the man?"
    "dlg_l01_where_man": ("Maya looking around for the man", ["maya"],
        "Maya alone, shading her eyes with one hand and looking around the room with a curious, searching face"),
    "dlg_l01_im_the_man": ("Sam pointing at himself: I'm the man!", ["sam"],
        "Sam alone, smiling proudly and pointing at his own chest with both thumbs"),
    # L05 "I have, Sam has"
    "dlg_l05_egg_clothes": ("Maya has an egg; Sam has clothes", ["maya", "sam"],
        "Maya and Sam standing side by side. Maya holds up one white egg. Sam holds a neat pile of folded clothes"),
    "dlg_l05_water_rock": ("Maya has a glass of water; Sam has a rock", ["maya", "sam"],
        "Maya and Sam standing side by side. Maya holds up a clear glass of water. Sam holds up a big grey rock"),
    "dlg_l05_babyfood_phone": ("Maya has baby food; Sam has a phone", ["maya", "sam"],
        "Maya and Sam standing side by side. Maya holds up a small glass jar of orange baby food with a baby spoon. "
        "Sam holds up a smartphone"),
    "dlg_l05_ball_money": ("Maya has a ball; Sam has money", ["maya", "sam"],
        "Maya and Sam standing side by side. Maya holds up a colourful ball. Sam holds up a few US dollar bills"),
    # L05 "The fish"
    "dlg_l05_maya_fish": ("Maya has a fish, and Sam doesn't", ["maya", "sam"],
        "Maya proudly holds up a big fresh fish with both hands. Sam stands next to her with empty hands, "
        "looking at the fish and wishing he had it"),
    "dlg_l05_sam_bird": ("Sam points up: Maya, a bird!", ["maya", "sam"],
        "Sam points excitedly up at the sky. Maya, still holding the big fish, turns to look where he points"),
    "dlg_l05_maya_looks": ("Maya looks for the bird while Sam takes the fish", ["maya", "sam"],
        "Maya looks up, searching the sky for a bird. Behind her back, Sam sneakily takes the big fish from her "
        "hand with a cheeky grin"),
    "dlg_l05_sam_fish": ("Sam has the fish, and Maya doesn't: Hey!", ["maya", "sam"],
        "Sam grins and holds up the big fish. Maya, now with empty hands, has her hands on her hips with a "
        "playful, annoyed face"),
}

EST_USD_PER_IMAGE = 0.14  # measured Dec 8: $0.11-0.15 per image with two reference photos (2,100-2,500 output tokens)


def prompt_for(cast, scene):
    who = " ".join(CAST[c][1] + "." for c in cast)
    return (STYLE + "People: " + who + " Make them look exactly like the people in the reference photos. "
            "Scene: " + scene + ".")


def make(client, key, budget):
    import gemini_usage
    _alt, cast, scene = SPECS[key]
    text = prompt_for(cast, scene)
    refs = []
    for c in cast:
        data = (PHOTOS / CAST[c][0]).read_bytes()
        refs.append({"type": "image", "data": base64.b64encode(data).decode(), "mime_type": "image/webp"})
    last = None
    for attempt in range(3):
        # With reference photos first; if the API won't take them, fall back to the text description only.
        payload = refs + [{"type": "text", "text": text}] if attempt < 2 else text
        budget.reserve(EST_USD_PER_IMAGE)  # raises BudgetExceeded: the run stops instead of overspending
        try:
            it = client.interactions.create(
                model=IMAGE_MODEL, input=payload,
                response_format={"type": "image", "mime_type": "image/jpeg", "aspect_ratio": "4:3"},
            )
            gemini_usage.log(IMAGE_MODEL, "dialogue_photos", it, note=key)
            save_webp(base64.b64decode(it.output_image.data), key)
            return {"title": scene, "creator": f"Generated with Gemini ({IMAGE_MODEL})", "license": "generated",
                    "source": "gemini", "url": "", "refs": bool(attempt < 2)}
        except Exception as e:
            last = e
            time.sleep(3 * (attempt + 1))
        finally:
            budget.release(EST_USD_PER_IMAGE)
    raise RuntimeError(f"{key}: {last}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--only")
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--estimate", action="store_true")
    ap.add_argument("--max-usd", type=float, help="hard stop; default is the estimate plus 25%%")
    args = ap.parse_args()
    keys = args.only.split(",") if args.only else list(SPECS)
    todo = [k for k in keys if args.force or not (PHOTOS / f"{k}.webp").exists()]
    if args.estimate:
        print(json.dumps({"imagesToMake": len(todo), "estUsd": round(len(todo) * EST_USD_PER_IMAGE, 2)}))
        return
    if not todo:
        print("All dialogue pictures already exist."); return
    from gemini_key import load_key, HOW_TO_FIX
    key = load_key()
    if not key:
        sys.exit(HOW_TO_FIX)
    from google import genai
    client = genai.Client(api_key=key, http_options={"timeout": 180000})
    credits = json.loads(CREDITS.read_text()) if CREDITS.exists() else {}
    credits.setdefault("photos", {})
    import gemini_usage
    est = len(todo) * EST_USD_PER_IMAGE
    budget = gemini_usage.Budget(args.max_usd if args.max_usd is not None else est * 1.25)
    print(f"Making {len(todo)} dialogue pictures (estimate ~${est:.2f}, hard stop at ${budget.cap:.2f})")
    failed = []
    with ThreadPoolExecutor(max_workers=4) as ex:
        futs = {ex.submit(make, client, k, budget): k for k in todo}
        for f, k in futs.items():
            try:
                credits["photos"][k] = f.result()
                print(f"  ✓ {k}")
            except Exception as e:
                failed.append(k); print(f"  ✗ {e}")
    CREDITS.write_text(json.dumps(credits, indent=2, ensure_ascii=False) + "\n")
    print(f"Done: {len(todo) - len(failed)} made, {len(failed)} failed.")
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
