#!/usr/bin/env python3
"""Art-direct & curate real stock photography from Openverse for Unit 1 objects/places."""

import argparse
import io
import json
import os
import time
import urllib.parse
import urllib.request
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ARTIFACTS = '/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/12ba704e-b513-4a39-b354-c8dd50e0084b'
MEDIA_DIR = '/home/antigravity/Dialogue-BD/comics/english-foundations/media'
PHOTOS_DIR = os.path.join(MEDIA_DIR, 'photos')
SCRATCH_DIR = os.path.join(ARTIFACTS, 'scratch')
CANDIDATES_JSON = os.path.join(SCRATCH_DIR, 'stock_candidates.json')
PICKS_JSON = os.path.join(SCRATCH_DIR, 'stock_picks.json')
CREDITS_JSON = os.path.join(MEDIA_DIR, 'CREDITS.json')

UA = 'DialogueCurriculum/1.0 (https://github.com/Dialogue-BD; mailto:team@dialogue.org)'

CONCEPTS = [
    ('fish', ['orange goldfish swimming clear water', 'goldfish underwater closeup']),
    ('phone', ['smartphone on wooden desk', 'black smartphone table']),
    ('computer', ['open laptop computer wooden desk', 'silver laptop desk']),
    ('doghouse', ['wooden doghouse grass', 'wooden dog house backyard']),
    ('car_red', ['red compact car parked street', 'red car street']),
    ('car_blue', ['blue compact car parked street', 'blue sedan car']),
    ('house', ['suburban family house lawn sunny', 'family home front yard']),
    ('photo', ['hands holding printed photograph', 'holding paper photo']),
    ('phone_near', ['hand holding smartphone closeup', 'person holding phone screen']),
    ('computer_far', ['laptop desk classroom office room wide', 'room desk laptop window']),
    ('car_far', ['car driving road landscape distance', 'car street distance']),
    ('men', ['two men smiling outdoors', 'two male friends portrait']),
    ('women', ['two women smiling outdoors', 'two female friends portrait']),
    ('people', ['group smiling people outdoors', 'diverse friends group portrait']),
    ('person', ['smiling adult person outdoors park', 'portrait smiling man outdoors']),
    ('book', ['open hardcover book wooden table', 'open book pages desk']),
    ('books_2_near', ['two hardcover books stack desk', 'two books wooden table']),
    ('houses_2_far', ['two suburban houses street', 'neighborhood houses street sunny']),
    ('glass', ['glass of clear water table', 'drinking glass water sunlight']),
    ('water', ['pouring clear water pitcher glass', 'pouring water glass']),
    ('money', ['banknotes and coins wooden table', 'paper money cash coins']),
    ('food', ['dinner meal plates wooden table', 'healthy homemade meal table']),
    ('clothes', ['folded colorful clothes stack', 'folded shirts sweaters']),
    ('ball', ['soccer ball green grass', 'football on grass']),
    ('rock', ['smooth gray river rock stone', 'stone rock outdoors']),
    ('apple_1', ['single red apple wooden table', 'red apple closeup']),
    ('star', ['starry night sky milky way', 'night sky full of stars']),
    ('boat', ['wooden rowboat calm lake', 'small wooden boat water']),
    ('bike', ['classic bicycle parked sunlit', 'vintage bicycle street']),
    ('glasses', ['eyeglasses on wooden table', 'reading glasses desk']),
    ('houseboat', ['houseboat floating lake', 'floating houseboat water']),
    ('boathouse', ['wooden boathouse lake', 'boathouse by water']),
    ('starfish', ['orange starfish beach sand', 'starfish ocean sand']),
]

PORTRAIT_Y_KEYS = {'men', 'women', 'people', 'person'}


def http_get_bytes(url: str, timeout: int = 12) -> bytes:
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read()


def http_get_json(url: str) -> dict:
    return json.loads(http_get_bytes(url, timeout=12).decode('utf-8'))


def score_candidate(item: dict) -> float:
    score = 0.0
    src = (item.get('source') or '').lower()
    lic = (item.get('license') or '').lower()
    ext = (item.get('url') or '').lower().split('?')[0].rsplit('.', 1)[-1]
    title = (item.get('title') or '').lower()
    w = item.get('width') or 0
    h = item.get('height') or 0
    if ext in ('svg', 'gif', 'tif', 'tiff'):
        return -1000.0
    if any(bad in title for bad in ('diagram', 'map', 'logo', 'chart', 'sign', 'poster', 'screenshot', 'meme', 'drawing', 'illustration', 'vector', 'icon', 'comic')):
        score -= 50.0
    if lic in ('cc0', 'pdm'):
        score += 25.0
    elif lic in ('by', 'by-sa'):
        score += 12.0
    if src in ('stocksnap', 'rawpixel', 'wordpress'):
        score += 20.0
    elif src == 'wikimedia':
        score += 14.0
    elif src == 'flickr':
        score += 10.0
    if w >= 800 and h >= 500:
        score += 12.0
    if w > h:
        score += 8.0
    return score


def query_openverse(term: str, page_size: int = 15):
    params = {
        'q': term,
        'page_size': page_size,
        'aspect_ratio': 'wide',
        'size': 'medium,large',
        'license': 'cc0,pdm,by,by-sa',
    }
    url = 'https://api.openverse.org/v1/images/?' + urllib.parse.urlencode(params)
    for attempt in range(3):
        try:
            data = http_get_json(url)
            return data.get('results', [])
        except Exception as exc:
            if '429' in str(exc) and attempt < 2:
                time.sleep(2.5)
                continue
            return []
    return []


def fetch_candidates():
    os.makedirs(SCRATCH_DIR, exist_ok=True)
    all_candidates = {}

    for idx, (key, terms) in enumerate(CONCEPTS):
        seen_urls = set()
        pool = []
        for term in terms:
            results = query_openverse(term)
            time.sleep(0.3)
            for item in results:
                u = item.get('url')
                thumb = item.get('thumbnail') or u
                if not u or not thumb or u in seen_urls:
                    continue
                sc = score_candidate(item)
                if sc < -100:
                    continue
                seen_urls.add(u)
                pool.append((sc, item))
            if len([p for p in pool if p[0] > 0]) >= 6:
                break

        pool.sort(key=lambda x: -x[0])
        chosen = []
        for sc, item in pool:
            if len(chosen) >= 4:
                break
            thumb_url = item.get('thumbnail') or item.get('url')
            try:
                raw = http_get_bytes(thumb_url, timeout=10)
                with Image.open(io.BytesIO(raw)) as im:
                    im.verify()
                chosen.append({
                    'index': len(chosen),
                    'id': item.get('id'),
                    'title': item.get('title') or key,
                    'creator': item.get('creator') or 'Unknown',
                    'license': item.get('license') or '',
                    'license_url': item.get('license_url') or '',
                    'source': item.get('source') or '',
                    'foreign_landing_url': item.get('foreign_landing_url') or '',
                    'url': item.get('url'),
                    'thumbnail': thumb_url,
                    'width': item.get('width'),
                    'height': item.get('height'),
                    'score': sc,
                })
                # Save thumbnail locally for proof sheets
                tpath = os.path.join(SCRATCH_DIR, f'cand_{key}_{len(chosen)-1}.jpg')
                with Image.open(io.BytesIO(raw)) as im2:
                    im2.convert('RGB').save(tpath, 'JPEG', quality=85)
            except Exception:
                continue

        all_candidates[key] = chosen
        print(f'[{idx+1:02d}/{len(CONCEPTS)}] {key:14s}: {len(chosen)} valid candidates')

    with open(CANDIDATES_JSON, 'w', encoding='utf-8') as f:
        json.dump(all_candidates, f, indent=2)

    # Render candidate proof sheets (7 concepts per sheet x 4 choices = clean 28 tiles per sheet)
    keys = [c[0] for c in CONCEPTS]
    chunk = 7
    sheet_num = 1
    font = ImageFont.load_default()
    for start in range(0, len(keys), chunk):
        batch = keys[start:start + chunk]
        tw, th = 220, 165
        pad = 10
        lh = 24
        cw = 150 + 4 * tw + 5 * pad
        ch = len(batch) * (th + lh + pad) + pad
        canvas = Image.new('RGB', (cw, ch), (244, 241, 230))
        draw = ImageDraw.Draw(canvas)
        for r, key in enumerate(batch):
            y = pad + r * (th + lh + pad)
            draw.rectangle([pad, y, 145, y + th], fill=(16, 61, 33))
            draw.text((pad + 8, y + th // 2 - 8), key, fill=(255, 253, 248), font=font)
            for c_idx in range(4):
                x = 150 + pad + c_idx * (tw + pad)
                tpath = os.path.join(SCRATCH_DIR, f'cand_{key}_{c_idx}.jpg')
                if os.path.exists(tpath):
                    with Image.open(tpath) as im:
                        fit = center_crop_4_3(im, 640, top_bias=0.25 if key in PORTRAIT_Y_KEYS else 0.5).resize((tw, th), Image.Resampling.LANCZOS)
                        canvas.paste(fit, (x, y))
                draw.rectangle([x, y + th, x + tw, y + th + lh], fill=(35, 45, 38))
                cands = all_candidates.get(key, [])
                meta = cands[c_idx] if c_idx < len(cands) else {}
                lbl = f"#{c_idx} {meta.get('source','')[:8]} ({meta.get('license','')})"
                draw.text((x + 6, y + th + 6), lbl, fill=(255, 253, 248), font=font)
        spath = os.path.join(SCRATCH_DIR, f'candidates_{sheet_num}.png')
        canvas.save(spath, 'PNG')
        print(f'Saved candidate proof sheet: {spath}')
        sheet_num += 1


def center_crop_4_3(img: Image.Image, target_w: int = 640, top_bias: float = 0.5) -> Image.Image:
    im = img.convert('RGB')
    w, h = im.size
    target_ratio = 4 / 3
    curr_ratio = w / h
    if curr_ratio > target_ratio:
        new_w = int(round(h * target_ratio))
        x0 = (w - new_w) // 2
        im = im.crop((x0, 0, x0 + new_w, h))
    elif curr_ratio < target_ratio:
        new_h = int(round(w / target_ratio))
        y0 = int(round((h - new_h) * top_bias))
        y0 = max(0, min(h - new_h, y0))
        im = im.crop((0, y0, w, y0 + new_h))
    target_h = int(round(target_w * 3 / 4))
    return im.resize((target_w, target_h), Image.Resampling.LANCZOS)


def make_rounded_card(im: Image.Image, w: int, h: int, radius: int = 18, top_bias: float = 0.5) -> Image.Image:
    card = center_crop_4_3(im, w, top_bias=top_bias)
    mask = Image.new('L', (w, h), 0)
    d = ImageDraw.Draw(mask)
    d.rounded_rectangle([0, 0, w - 1, h - 1], radius=radius, fill=255)
    rgba = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    rgba.paste(card, (0, 0), mask)
    return rgba


def paste_card_with_shadow(canvas: Image.Image, card_rgba: Image.Image, x: int, y: int):
    w, h = card_rgba.size
    shadow = Image.new('RGBA', (w + 16, h + 16), (0, 0, 0, 0))
    sd = ImageDraw.Draw(shadow)
    sd.rounded_rectangle([6, 8, w + 9, h + 11], radius=18, fill=(16, 40, 24, 52))
    shadow = shadow.filter(ImageFilter.GaussianBlur(4))
    canvas.paste(shadow, (x - 6, y - 4), shadow)
    canvas.paste(card_rgba, (x, y), card_rgba)


def build_pair_card(src_a: str, src_b: str, out_key: str, top_bias: float = 0.2):
    canvas = Image.new('RGBA', (640, 480), (246, 242, 231, 255))
    cw, ch = 276, 207
    gap = 28
    x0 = (640 - (2 * cw + gap)) // 2
    y0 = (480 - ch) // 2
    for i, src_path in enumerate((src_a, src_b)):
        with Image.open(src_path) as src_im:
            card = make_rounded_card(src_im, cw, ch, 18, top_bias=top_bias)
            paste_card_with_shadow(canvas, card, x0 + i * (cw + gap), y0)
    out_path = os.path.join(PHOTOS_DIR, f'{out_key}.webp')
    canvas.convert('RGB').save(out_path, 'WEBP', quality=85, method=6)
    return out_path


def draw_count_badge(canvas: Image.Image, num: int):
    draw = ImageDraw.Draw(canvas)
    # Crisp Dialogue editorial numeral pill in top-left corner
    bx, by, br = 36, 36, 26
    draw.ellipse([bx - br, by - br, bx + br, by + br], fill=(16, 61, 33), outline=(185, 146, 79), width=4)
    try:
        font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf', 28)
    except Exception:
        font = ImageFont.load_default()
    txt = str(num)
    bbox = draw.textbbox((0, 0), txt, font=font)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    draw.text((bx - tw / 2 - bbox[0], by - th / 2 - bbox[1] - 1), txt, fill=(255, 253, 248), font=font)


def build_counting_card(src_webp: str, out_key: str, count: int, badge_num: int = None):
    canvas = Image.new('RGBA', (640, 480), (246, 242, 231, 255))
    with Image.open(src_webp) as src_im:
        if count == 1:
            cw, ch = 440, 330
            card = make_rounded_card(src_im, cw, ch, 22)
            paste_card_with_shadow(canvas, card, (640 - cw) // 2, (480 - ch) // 2)
        elif count == 2:
            cw, ch = 276, 207
            gap = 28
            x0 = (640 - (2 * cw + gap)) // 2
            y0 = (480 - ch) // 2
            for i in range(2):
                card = make_rounded_card(src_im, cw, ch, 18)
                paste_card_with_shadow(canvas, card, x0 + i * (cw + gap), y0)
        elif count == 3:
            cw, ch = 186, 140
            gap = 16
            x0 = (640 - (3 * cw + 2 * gap)) // 2
            y0 = (480 - ch) // 2
            for i in range(3):
                card = make_rounded_card(src_im, cw, ch, 16)
                paste_card_with_shadow(canvas, card, x0 + i * (cw + gap), y0)
        elif count == 4:
            cw, ch = 228, 171
            gx, gy = 28, 24
            x0 = (640 - (2 * cw + gx)) // 2
            y0 = (480 - (2 * ch + gy)) // 2
            for r in range(2):
                for c in range(2):
                    card = make_rounded_card(src_im, cw, ch, 16)
                    paste_card_with_shadow(canvas, card, x0 + c * (cw + gx), y0 + r * (ch + gy))
        elif count == 5:
            cw, ch = 182, 136
            gx, gy = 18, 28
            top_x0 = (640 - (3 * cw + 2 * gx)) // 2
            bot_x0 = (640 - (2 * cw + gx)) // 2
            y_top = (480 - (2 * ch + gy)) // 2 + (8 if badge_num else 0)
            y_bot = y_top + ch + gy
            for i in range(3):
                paste_card_with_shadow(canvas, make_rounded_card(src_im, cw, ch, 14), top_x0 + i * (cw + gx), y_top)
            for i in range(2):
                paste_card_with_shadow(canvas, make_rounded_card(src_im, cw, ch, 14), bot_x0 + i * (cw + gx), y_bot)

    if badge_num is not None:
        draw_count_badge(canvas, badge_num)

    out_path = os.path.join(PHOTOS_DIR, f'{out_key}.webp')
    canvas.convert('RGB').save(out_path, 'WEBP', quality=85, method=6)
    return out_path


def commit_picks():
    with open(CANDIDATES_JSON, 'r', encoding='utf-8') as f:
        candidates = json.load(f)
    with open(PICKS_JSON, 'r', encoding='utf-8') as f:
        picks = json.load(f)

    credits_data = {'photos': {}, 'sounds': {}}
    if os.path.exists(CREDITS_JSON):
        with open(CREDITS_JSON, 'r', encoding='utf-8') as cf:
            credits_data = json.load(cf)

    os.makedirs(PHOTOS_DIR, exist_ok=True)

    for key, sel in picks.items():
        cands = candidates.get(key, [])
        if isinstance(sel, dict):
            chosen = sel
        else:
            idx = int(sel)
            chosen = cands[idx]

        img_bytes = None
        for attempt_url in [chosen.get('url'), chosen.get('thumbnail')]:
            if not attempt_url:
                continue
            try:
                img_bytes = http_get_bytes(attempt_url, timeout=16)
                with Image.open(io.BytesIO(img_bytes)) as test_im:
                    test_im.verify()
                break
            except Exception:
                img_bytes = None
        if not img_bytes:
            # Fallback to local saved thumbnail if remote url blocked
            tpath = os.path.join(SCRATCH_DIR, f'cand_{key}_{chosen.get("index", 0)}.jpg')
            img_bytes = open(tpath, 'rb').read()

        with Image.open(io.BytesIO(img_bytes)) as im:
            top_bias = 0.22 if key in PORTRAIT_Y_KEYS else 0.5
            cropped = center_crop_4_3(im, 640, top_bias=top_bias)
            out_path = os.path.join(PHOTOS_DIR, f'{key}.webp')
            cropped.save(out_path, 'WEBP', quality=84, method=6)

        credits_data.setdefault('photos', {})[key] = {
            'title': chosen.get('title', key),
            'creator': chosen.get('creator', 'Unknown'),
            'license': chosen.get('license', ''),
            'source': chosen.get('source', ''),
            'url': chosen.get('foreign_landing_url') or chosen.get('url', ''),
        }
        print(f'Committed photo: {key}.webp ({chosen.get("source")} / {chosen.get("license")})')

    # Cast-Consistent Men & Women Pair Cards
    build_pair_card(os.path.join(PHOTOS_DIR, 'sam.webp'), os.path.join(PHOTOS_DIR, 'ben.webp'), 'men', top_bias=0.2)
    build_pair_card(os.path.join(PHOTOS_DIR, 'maya.webp'), os.path.join(PHOTOS_DIR, 'sara.webp'), 'women', top_bias=0.2)

    # Exact Photographic Counting Cards
    build_counting_card(os.path.join(PHOTOS_DIR, 'dog.webp'), 'dogs_2', 2)
    build_counting_card(os.path.join(PHOTOS_DIR, 'dog.webp'), 'dogs_3', 3)
    build_counting_card(os.path.join(PHOTOS_DIR, 'book.webp'), 'books_2_near', 2)
    build_counting_card(os.path.join(PHOTOS_DIR, 'apple_1.webp'), 'apple_2', 2)
    build_counting_card(os.path.join(PHOTOS_DIR, 'apple_1.webp'), 'apple_3', 3)
    build_counting_card(os.path.join(PHOTOS_DIR, 'star.webp'), 'stars_4', 4)
    build_counting_card(os.path.join(PHOTOS_DIR, 'star.webp'), 'stars_5', 5)
    build_counting_card(os.path.join(PHOTOS_DIR, 'apple_1.webp'), 'hand_1', 1, badge_num=1)
    build_counting_card(os.path.join(PHOTOS_DIR, 'apple_1.webp'), 'hand_2', 2, badge_num=2)
    build_counting_card(os.path.join(PHOTOS_DIR, 'apple_1.webp'), 'hand_3', 3, badge_num=3)
    build_counting_card(os.path.join(PHOTOS_DIR, 'star.webp'), 'hand_4', 4, badge_num=4)
    build_counting_card(os.path.join(PHOTOS_DIR, 'star.webp'), 'hand_5', 5, badge_num=5)

    with open(CREDITS_JSON, 'w', encoding='utf-8') as f:
        json.dump(credits_data, f, indent=2)

    # Final combined proof sheets of ALL WebP files in PHOTOS_DIR
    all_keys = sorted(f[:-5] for f in os.listdir(PHOTOS_DIR) if f.endswith('.webp'))
    mid = (len(all_keys) + 1) // 2
    from slice_contact_sheets import build_proof_sheet
    build_proof_sheet(all_keys[:mid], os.path.join(SCRATCH_DIR, 'unit1_final_proof_1.png'), cols=6)
    build_proof_sheet(all_keys[mid:], os.path.join(SCRATCH_DIR, 'unit1_final_proof_2.png'), cols=6)
    print(f'Generated final proof sheets for {len(all_keys)} total WebP photos!')


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('cmd', choices=['fetch-candidates', 'commit-picks'])
    args = parser.parse_args()
    if args.cmd == 'fetch-candidates':
        fetch_candidates()
    else:
        commit_picks()


if __name__ == '__main__':
    main()
