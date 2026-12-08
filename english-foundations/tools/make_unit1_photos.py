#!/usr/bin/env python3
"""Make the new Unit 1 photos for the Dec 2026 English-with-Beth rebuild.

Two sources:
  commons  real US money and monuments, fetched from Wikimedia Commons (free licences, credited)
  gemini   everything else, generated with Gemini image generation (Nano Banana)

Writes media/photos/<key>.webp (640x480, like the other photos) and records each source in
media/CREDITS.json. Skips photos that already exist unless --force. Placeholder grey squares
(under 2 KB) count as missing.

  python3 tools/make_unit1_photos.py              # all missing photos
  python3 tools/make_unit1_photos.py --only zebra,baby_zebra --force
"""
import argparse, base64, io, json, os, sys, time, urllib.parse, urllib.request
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PHOTOS = ROOT / "media" / "photos"
CREDITS = ROOT / "media" / "CREDITS.json"
UA = "DialogueCurriculumPhotos/1.0 (educational, non-commercial)"
IMAGE_MODEL = "gemini-nano-banana-2.1"
EST_USD_PER_IMAGE = 0.14  # measured Dec 8, 2026 from logged tokens ($0.11-0.15 per image)
BUDGET = None  # set in main(): hard stop for the run (gemini_usage.Budget)

# key: (alt, source, query_or_prompt, pos)
STYLE = ("Photorealistic, bright, simple classroom flashcard photo. One clear subject, centred, easy to "
         "recognise at a glance, plain uncluttered background, soft natural light. Friendly and wholesome. "
         "No text, no letters, no logos, no watermark, no brand names. ")
SPECS = {
  'dollar_1': ('A US one-dollar bill with George Washington', 'commons', 'File:United States one dollar bill, obverse.jpg', '50% 50%'),
  'dollar_5': ('A US five-dollar bill with Abraham Lincoln', 'commons', 'US five dollar bill obverse Lincoln', '50% 50%'),
  'washington_statue': ('Statue of George Washington', 'commons', 'George Washington statue Federal Hall', '50% 30%'),
  'lincoln_memorial': ('The Abraham Lincoln statue at the Lincoln Memorial', 'commons', 'Lincoln Memorial statue Abraham Lincoln seated', '50% 35%'),
  'mlk_memorial': ('The Martin Luther King Jr. Memorial statue', 'commons', 'Martin Luther King Jr. Memorial Stone of Hope', '50% 35%'),
  'superhero': ('A flying superhero in a blue suit and red cape', 'gemini', 'a generic superhero man flying through a blue sky, blue suit and flowing red cape, fist forward, heroic, NO emblem or symbol on the chest', '50% 40%'),
  'man_cape': ('An ordinary man wearing a red blanket as a cape', 'gemini', 'an ordinary smiling man in jeans and a t-shirt standing in a park with a red blanket tied around his neck as a pretend cape, hands on hips, a little silly, seen from a short distance', '50% 35%'),
  'superhero_kid': ('A little boy in a red cape pretending to fly', 'gemini', 'a happy little boy wearing a red cape and t-shirt running with one arm up, pretending to fly like a superhero in a back garden, no logos', '50% 35%'),
  'zebra': ('A zebra standing in the grass', 'gemini', 'a single adult zebra standing side-on in African savanna grass', '50% 50%'),
  'baby_zebra': ('A baby zebra foal', 'gemini', 'a cute baby zebra foal standing next to its mother on the savanna, the foal is the focus', '50% 50%'),
  'baby_girl': ('A baby girl in a pink outfit', 'gemini', 'a smiling baby girl about eight months old sitting on a white blanket, wearing a pink outfit and a small pink headband', '50% 40%'),
  'birdhouse': ('A wooden birdhouse on a tree', 'gemini', 'a small painted wooden birdhouse hanging on a tree branch in a garden, a little bird at the round hole', '50% 50%'),
  'clothes_men': ("A rack of men's clothes", 'gemini', "a neat clothes rack in a shop with men's shirts, jackets and trousers hanging, menswear only", '50% 50%'),
  'clothes_women': ("A rack of women's clothes", 'gemini', "a neat clothes rack in a shop with women's blouses, dresses and skirts hanging, womenswear only", '50% 50%'),
  'clothes_kids': ("Kids' clothes", 'gemini', "small colourful children's t-shirts, shorts and dresses laid out flat on a white table", '50% 50%'),
  'clothes_girls': ("Girls' clothes", 'gemini', "a rack of little girls' clothes: pink and purple dresses and skirts on small hangers", '50% 50%'),
  'clothes_boys': ("Boys' clothes", 'gemini', "a rack of little boys' clothes: blue and green t-shirts, shorts and a small jacket on small hangers", '50% 50%'),
  'baby_clothes': ('Baby clothes', 'gemini', 'tiny baby clothes laid out flat: a onesie, little socks, a soft hat and tiny trousers in pastel colours', '50% 50%'),
  'dog_clothes': ('A dog wearing a sweater', 'gemini', 'a happy small dog wearing a knitted red sweater, sitting on a floor', '50% 45%'),
  'bird_food': ('A bowl of bird seed', 'gemini', 'a small bowl of mixed bird seed on a garden table, a few seeds scattered', '50% 50%'),
  'horse_food': ('A horse eating hay', 'gemini', 'a brown horse eating a pile of hay at a stable', '50% 45%'),
  'cat_food': ('A bowl of cat food', 'gemini', 'a cat bowl full of wet cat food on a kitchen floor, an open unbranded tin beside it', '50% 50%'),
  'dog_food': ('A bowl of dry dog food', 'gemini', 'a metal dog bowl full of dry dog food kibble on a kitchen floor', '50% 50%'),
  'baby_food': ('Baby food in a small bowl with a spoon', 'gemini', 'a small bowl of orange mashed baby food with a soft baby spoon, next to a baby bib on a high-chair tray', '50% 50%'),
  'star_celebrity': ('A movie star on a red carpet', 'gemini', 'a glamorous woman in a long yellow gown smiling and posing on a red carpet, many camera flashes in the background, not a real celebrity', '50% 30%'),
  'empty_glass': ('An empty drinking glass', 'gemini', 'an empty clear drinking glass on a kitchen table, obviously empty, no water', '50% 50%'),
  'empty_plate': ('An empty plate', 'gemini', 'an empty clean blue plate on a table with a fork beside it, no food at all', '50% 50%'),
  'empty_wallet': ('An empty open wallet', 'gemini', 'hands holding open an empty brown leather wallet, no money inside', '50% 50%'),
  'empty_fridge': ('An empty fridge', 'gemini', 'an open kitchen refrigerator that is completely empty inside, bright fridge light, clean empty shelves', '50% 50%'),
  'empty_closet': ('An empty closet', 'gemini', 'an open wardrobe closet with only empty clothes hangers on the rail, no clothes', '50% 50%'),
}
SPECS.update({
  'girl': ('A young girl smiling', 'gemini', 'a cheerful eight-year-old girl with long dark hair in a yellow t-shirt, standing in a sunny park, waist-up portrait, looking at the camera', '50% 30%'),
  'girl_alt1': ('Another young girl smiling', 'gemini', 'a happy seven-year-old girl with curly hair and a green dress, standing in a garden, waist-up portrait, looking at the camera', '50% 30%'),
  'boy_alt1': ('Another young boy smiling', 'gemini', 'a smiling eight-year-old boy with short black hair in a red t-shirt, in a sunny park, waist-up portrait, looking at the camera', '50% 30%'),
  'boy_alt2': ('A third young boy smiling', 'gemini', 'a grinning seven-year-old boy with curly brown hair in a green hoodie, in a school playground, waist-up portrait, looking at the camera', '50% 30%'),
})


SPECS.update({
  'gesture_no_headshake': ('A man shaking his head no', 'gemini', 'a friendly man in his thirties shaking his head to say no, slight motion blur on his head, eyebrows raised, plain light background, head and shoulders', '50% 30%'),
  'gesture_no_finger': ('A woman wagging her finger no', 'gemini', 'a smiling woman wagging her raised index finger side to side to say no-no, playful expression, plain light background, waist-up', '50% 30%'),
  'gesture_no_crossed_arms': ('A person crossing their arms in an X for no', 'gemini', 'a young man holding both forearms crossed in a big X shape in front of his chest to say no, serious but friendly face, plain light background, waist-up', '50% 35%'),
  'gesture_no_thumbs_down': ('A thumbs down for no', 'gemini', 'a woman giving a clear thumbs down with one hand toward the camera, mildly disappointed face, plain light background, waist-up', '50% 35%'),
  'gesture_yes_nod': ('A woman nodding yes', 'gemini', 'a smiling woman nodding her head yes, chin moving down, slight motion blur, plain light background, head and shoulders', '50% 30%'),
  'gesture_yes_thumbs_up': ('A thumbs up for yes', 'gemini', 'a happy young man giving a big thumbs up toward the camera, plain light background, waist-up', '50% 35%'),
  'gesture_yes_ok': ('An OK hand sign for yes', 'gemini', 'a smiling woman making an OK hand sign (thumb and index finger in a circle) toward the camera, plain light background, waist-up', '50% 35%'),
  'woman_glasses': ('A woman wearing glasses', 'gemini', 'a friendly woman in her thirties wearing black-framed eyeglasses, smiling, in a bright living room, head-and-shoulders portrait, looking at the camera', '50% 30%'),
  'gesture_yes_fist': ('A happy fist pump for yes', 'gemini', 'an excited teenage girl doing a happy fist pump to say yes, big smile, plain light background, waist-up', '50% 35%'),
})

def load_key() -> str:
    from gemini_key import load_key  # Keychain item "gemini-api-key" (see gemini_key.py)
    return load_key()


def save_webp(raw: bytes, key: str):
    im = Image.open(io.BytesIO(raw)).convert("RGB")
    tw, th = 640, 480
    scale = max(tw / im.width, th / im.height)
    im = im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS)
    l, t = (im.width - tw) // 2, (im.height - th) // 2
    im.crop((l, t, l + tw, t + th)).save(PHOTOS / f"{key}.webp", "WEBP", quality=84)


def http_json(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.loads(r.read())


def commons(key, query):
    params = {"action": "query", "format": "json",
              "prop": "imageinfo", "iiprop": "url|extmetadata|size", "iiurlwidth": 1280}
    if query.startswith("File:"):  # an exact Commons file
        params["titles"] = query
    else:
        params.update({"generator": "search", "gsrnamespace": 6,
                       "gsrsearch": f"{query} filetype:bitmap", "gsrlimit": 8})
    q = urllib.parse.urlencode(params)
    data = http_json("https://commons.wikimedia.org/w/api.php?" + q)
    pages = sorted((data.get("query") or {}).get("pages", {}).values(), key=lambda p: p.get("index", 99))
    for p in pages:
        ii = (p.get("imageinfo") or [{}])[0]
        meta = ii.get("extmetadata") or {}
        lic = (meta.get("LicenseShortName") or {}).get("value", "")
        if ii.get("width", 0) < 500 or not ii.get("thumburl"):
            continue
        req = urllib.request.Request(ii["thumburl"], headers={"User-Agent": UA})
        with urllib.request.urlopen(req, timeout=60) as r:
            save_webp(r.read(), key)
        artist = (meta.get("Artist") or {}).get("value", "")
        return {"title": p.get("title", ""), "creator": artist[:200], "license": lic,
                "source": "wikimedia", "url": ii.get("descriptionurl", "")}
    raise RuntimeError(f"no usable Commons image for {query!r}")


def gemini(key, prompt, client):
    full = STYLE + "Subject: " + prompt + "."
    last = None
    for attempt in range(3):
        BUDGET.reserve(EST_USD_PER_IMAGE)  # raises BudgetExceeded instead of overspending
        try:
            it = client.interactions.create(
                model=IMAGE_MODEL, input=full,
                response_format={"type": "image", "mime_type": "image/jpeg", "aspect_ratio": "4:3"},
            )
            import gemini_usage
            gemini_usage.log(IMAGE_MODEL, "photos", it, note=key)
            save_webp(base64.b64decode(it.output_image.data), key)
            return {"title": prompt, "creator": f"Generated with Gemini ({IMAGE_MODEL})", "license": "generated",
                    "source": "gemini", "url": ""}
        except Exception as e:  # retry transient errors
            last = e
            time.sleep(4 * (attempt + 1))
        finally:
            BUDGET.release(EST_USD_PER_IMAGE)
    raise RuntimeError(f"Gemini image failed for {key}: {last}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", help="comma-separated keys")
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--workers", type=int, default=4)
    ap.add_argument("--estimate", action="store_true", help="print the cost of the missing photos and stop")
    ap.add_argument("--max-usd", type=float, help="hard stop; default is the estimate plus 25%%")
    args = ap.parse_args()
    keys = [k for k in (args.only.split(",") if args.only else SPECS)]
    todo = [k for k in keys if args.force or not (PHOTOS / f"{k}.webp").exists()
            or (PHOTOS / f"{k}.webp").stat().st_size < 2048]
    n_gen = sum(1 for k in todo if SPECS[k][1] == "gemini")
    est = n_gen * EST_USD_PER_IMAGE
    if args.estimate:
        print(json.dumps({"imagesToMake": n_gen, "estUsd": round(est, 2)})); return
    if not todo:
        print("All Unit 1 photos already exist."); return
    global BUDGET
    import gemini_usage
    BUDGET = gemini_usage.Budget(args.max_usd if args.max_usd is not None else est * 1.25)
    if n_gen:
        print(f"Gemini images: {n_gen}, estimate ~${est:.2f}, hard stop at ${BUDGET.cap:.2f}")
    client = None
    if any(SPECS[k][1] == "gemini" for k in todo):
        api_key = load_key()
        if not api_key:
            from gemini_key import HOW_TO_FIX; sys.exit(HOW_TO_FIX)
        from google import genai
        client = genai.Client(api_key=api_key, http_options={"timeout": 180000})
    credits = json.loads(CREDITS.read_text()) if CREDITS.exists() else {}
    credits.setdefault("photos", {})

    def one(k):
        alt, src, q, _pos, *rest = SPECS[k]
        if src == "stock":  # free photo from Wikimedia Commons first; Gemini only if none fits
            try:
                return k, commons(k, rest[0] if rest else alt)
            except Exception as e:
                print(f"  · {k}: no free photo ({e}); generating it")
                return k, gemini(k, q, client)
        info = commons(k, q) if src == "commons" else gemini(k, q, client)
        return k, info

    print(f"Making {len(todo)} photos: {', '.join(todo)}")
    failed = []
    with ThreadPoolExecutor(max_workers=args.workers) as ex:
        for fut in [ex.submit(one, k) for k in todo]:
            try:
                k, info = fut.result()
                credits["photos"][k] = info
                print(f"  ✓ {k}  ({info['source']}: {info['title'][:70]})")
            except Exception as e:
                failed.append(str(e)); print(f"  ✗ {e}")
    CREDITS.write_text(json.dumps(credits, indent=2, ensure_ascii=False) + "\n")
    print(f"Done: {len(todo) - len(failed)} made, {len(failed)} failed.")
    if failed:
        sys.exit(1)


if __name__ == "__main__":
    main()
