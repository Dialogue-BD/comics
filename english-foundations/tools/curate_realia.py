#!/usr/bin/env python3
"""Reusable multi-wave realia curation, slicing, counting, and proof-sheet CLI."""

import argparse
import html as html_lib
import io
import json
import math
import os
import re
import time
import urllib.parse
import urllib.request
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont

ARTIFACTS = '/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/12ba704e-b513-4a39-b354-c8dd50e0084b'
MEDIA_DIR = '/home/antigravity/Dialogue-BD/comics/english-foundations/media'
PHOTOS_DIR = os.path.join(MEDIA_DIR, 'photos')
CREDITS_JSON = os.path.join(MEDIA_DIR, 'CREDITS.json')
SCRATCH_ROOT = os.path.join(ARTIFACTS, 'scratch')

UA = 'DialogueCurriculum/1.0 (https://github.com/Dialogue-BD; mailto:team@dialogue.org)'

BAD_TITLE_WORDS = (
    'diagram', 'map', 'logo', 'chart', 'poster', 'screenshot',
    'meme', 'drawing', 'illustration', 'vector', 'icon', 'comic',
    'coat of arms', 'seal',
    'istock', 'shutterstock', 'getty', 'alamy', 'watermark',
    'etching', 'engraving', 'lithograph', 'woodcut', 'painting',
    'oil on canvas', 'mosaic', 'statue', 'vintage',
    '189', '190', '191', '192', '193', '194', '195',
    'b&w', 'monochrome',
)
BAD_EXTS = ('svg', 'gif', 'tif', 'tiff', 'pdf', 'djvu')


def unit_dir(unit: str) -> str:
    d = os.path.join(SCRATCH_ROOT, f'realia_{unit}')
    os.makedirs(d, exist_ok=True)
    return d


def load_credits() -> dict:
    if os.path.exists(CREDITS_JSON):
        with open(CREDITS_JSON, 'r', encoding='utf-8') as f:
            return json.load(f)
    return {'photos': {}, 'sounds': {}}


def save_credits(data: dict) -> None:
    os.makedirs(MEDIA_DIR, exist_ok=True)
    with open(CREDITS_JSON, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2)


def http_get_bytes(url: str, timeout: int = 16) -> bytes:
    last_err = None
    for attempt in range(3):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': UA})
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                return resp.read()
        except Exception as exc:
            last_err = exc
            code = getattr(exc, 'code', None)
            if code in (429, 500, 502, 503, 504) and attempt < 2:
                time.sleep(2.0 * (attempt + 1))
                continue
            if '429' in str(exc) and attempt < 2:
                time.sleep(2.5)
                continue
            raise
    raise last_err


def http_get_json(url: str) -> dict:
    return json.loads(http_get_bytes(url, timeout=16).decode('utf-8'))


def strip_html(text: str) -> str:
    if not text:
        return ''
    clean = re.sub(r'<[^>]+>', ' ', str(text))
    return re.sub(r'\s+', ' ', html_lib.unescape(clean)).strip()


def is_color_photo(im: Image.Image) -> bool:
    thumb = im.convert('RGB').resize((64, 64), Image.Resampling.BILINEAR)
    pixels = thumb.getdata()
    total = sum(max(r, g, b) - min(r, g, b) for r, g, b in pixels)
    mean_chroma = total / max(1, len(pixels))
    return mean_chroma >= 7.0


def center_crop_aspect(img: Image.Image, target_w: int, target_h: int, top_bias: float = 0.5) -> Image.Image:
    im = img.convert('RGB')
    w, h = im.size
    target_ratio = target_w / max(1, target_h)
    curr_ratio = w / max(1, h)
    if curr_ratio > target_ratio:
        new_w = max(1, int(round(h * target_ratio)))
        x0 = (w - new_w) // 2
        im = im.crop((x0, 0, x0 + new_w, h))
    elif curr_ratio < target_ratio:
        new_h = max(1, int(round(w / target_ratio)))
        y0 = int(round((h - new_h) * top_bias))
        y0 = max(0, min(h - new_h, y0))
        im = im.crop((0, y0, w, y0 + new_h))
    return im.resize((target_w, target_h), Image.Resampling.LANCZOS)


def center_crop_4_3(img: Image.Image, target_w: int = 560, top_bias: float = 0.5) -> Image.Image:
    return center_crop_aspect(img, target_w, int(round(target_w * 3 / 4)), top_bias=top_bias)


def make_rounded_card(im: Image.Image, w: int, h: int, radius: int = 16, top_bias: float = 0.5) -> Image.Image:
    card = center_crop_aspect(im, w, h, top_bias=top_bias)
    mask = Image.new('L', (w, h), 0)
    d = ImageDraw.Draw(mask)
    d.rounded_rectangle([0, 0, w - 1, h - 1], radius=radius, fill=255)
    rgba = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    rgba.paste(card, (0, 0), mask)
    return rgba


def paste_card_with_shadow(canvas: Image.Image, card_rgba: Image.Image, x: int, y: int) -> None:
    w, h = card_rgba.size
    shadow = Image.new('RGBA', (w + 16, h + 16), (0, 0, 0, 0))
    sd = ImageDraw.Draw(shadow)
    sd.rounded_rectangle([6, 8, w + 9, h + 11], radius=16, fill=(16, 40, 24, 52))
    shadow = shadow.filter(ImageFilter.GaussianBlur(4))
    canvas.paste(shadow, (x - 6, y - 4), shadow)
    canvas.paste(card_rgba, (x, y), card_rgba)


def score_wikimedia_page(page: dict) -> tuple[float, dict | None]:
    ii_list = page.get('imageinfo') or []
    if not ii_list:
        return -1000.0, None
    ii = ii_list[0]
    url = ii.get('url') or ''
    thumb = ii.get('thumburl') or url
    mime = (ii.get('mime') or '').lower()
    title = (page.get('title') or '').lower()
    ext = url.lower().split('?')[0].rsplit('.', 1)[-1] if '.' in url else ''
    w = int(ii.get('width') or 0)
    h = int(ii.get('height') or 0)

    if ext in BAD_EXTS or 'svg' in mime or 'gif' in mime or 'tiff' in mime or 'pdf' in mime:
        return -1000.0, None
    if not thumb:
        return -1000.0, None
    if w < 480 or h < 320:
        return -1000.0, None
    if any(bad in title for bad in BAD_TITLE_WORDS):
        return -1000.0, None

    meta = ii.get('extmetadata') or {}
    lic = strip_html((meta.get('LicenseShortName') or {}).get('value', ''))
    lic_l = lic.lower()
    creator = strip_html((meta.get('Artist') or {}).get('value', '')) or 'Wikimedia Commons contributor'
    if len(creator) > 80:
        creator = creator[:77].rstrip() + '...'
    obj_name = strip_html((meta.get('ObjectName') or {}).get('value', '')) or page.get('title', '').replace('File:', '').rsplit('.', 1)[0]

    # Prefer free CC0 / PD / CC-BY / CC-BY-SA
    if any(tok in lic_l for tok in ('non-commercial', 'nc', 'nd', 'fair use', 'copyrighted')):
        return -1000.0, None

    score = 0.0
    if any(tok in lic_l for tok in ('cc0', 'public domain', 'pd', 'no restrictions')):
        score += 25.0
    elif 'cc by' in lic_l:
        score += 12.0
    else:
        score += 2.0

    if w > h:
        score += 10.0
    if w >= 800:
        score += 10.0
    aspect = w / max(1, h)
    if 1.15 <= aspect <= 1.85:
        score += 6.0

    return score, {
        'title': obj_name,
        'creator': creator,
        'license': lic or 'CC',
        'source': 'wikimedia',
        'foreign_landing_url': f'https://commons.wikimedia.org/wiki/{urllib.parse.quote((page.get("title") or "").replace(" ", "_"))}',
        'url': thumb,
        'orig_url': url,
        'width': w,
        'height': h,
        'score': score,
    }


def query_wikimedia(term: str, limit: int = 8) -> list[dict]:
    params = {
        'action': 'query',
        'generator': 'search',
        'gsrnamespace': 6,
        'gsrsearch': f'{term} filetype:bitmap',
        'gsrlimit': limit,
        'prop': 'imageinfo',
        'iiprop': 'url|size|mime|extmetadata',
        'iiurlwidth': 960,
        'format': 'json',
    }
    url = 'https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode(params)
    try:
        data = http_get_json(url)
        pages = list((data.get('query') or {}).get('pages', {}).values())
        return pages
    except Exception:
        return []


def query_wikipedia_pageimage(wiki_title: str) -> tuple[float, dict] | None:
    if not wiki_title:
        return None
    try:
        wp_params = {
            'action': 'query',
            'titles': wiki_title,
            'redirects': 1,
            'prop': 'pageimages',
            'piprop': 'name',
            'format': 'json',
        }
        wp_url = 'https://en.wikipedia.org/w/api.php?' + urllib.parse.urlencode(wp_params)
        wp_data = http_get_json(wp_url)
        pageimage = None
        for p in (wp_data.get('query') or {}).get('pages', {}).values():
            if p.get('pageimage'):
                pageimage = p['pageimage']
                break
        if not pageimage:
            return None

        cm_params = {
            'action': 'query',
            'titles': f'File:{pageimage}',
            'prop': 'imageinfo',
            'iiprop': 'url|size|mime|extmetadata',
            'iiurlwidth': 960,
            'format': 'json',
        }
        cm_url = 'https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode(cm_params)
        cm_data = http_get_json(cm_url)
        for p in (cm_data.get('query') or {}).get('pages', {}).values():
            sc, meta = score_wikimedia_page(p)
            if meta and sc > -100:
                meta_boost = dict(meta)
                meta_boost['score'] = sc + 40.0
                return sc + 40.0, meta_boost
    except Exception:
        return None
    return None


def cmd_fetch_wikimedia(args):
    with open(args.config, 'r', encoding='utf-8') as f:
        raw_cfg = json.load(f)
    if isinstance(raw_cfg, dict) and 'queries' in raw_cfg:
        queries_map = raw_cfg['queries']
        portrait_keys = set(raw_cfg.get('portrait_keys') or [])
        allow_bw_keys = set(raw_cfg.get('allow_bw_keys') or [])
        wiki_titles = raw_cfg.get('wiki_titles') or {}
    else:
        queries_map = raw_cfg
        portrait_keys = set()
        allow_bw_keys = set()
        wiki_titles = {}

    udir = unit_dir(args.unit)
    cands_dir = os.path.join(udir, 'cands')
    os.makedirs(cands_dir, exist_ok=True)
    all_candidates = {}

    keys = list(queries_map.keys())
    for idx, key in enumerate(keys):
        terms = queries_map[key]
        seen_urls = set()
        pool = []

        wtitle = wiki_titles.get(key)
        if wtitle:
            hit = query_wikipedia_pageimage(wtitle)
            time.sleep(0.25)
            if hit and hit[1]['url'] not in seen_urls:
                seen_urls.add(hit[1]['url'])
                pool.append(hit)

        for term in terms:
            pages = query_wikimedia(term)
            time.sleep(0.35)
            for page in pages:
                sc, meta = score_wikimedia_page(page)
                if not meta or meta['url'] in seen_urls:
                    continue
                seen_urls.add(meta['url'])
                pool.append((sc, meta))
            if len([p for p in pool if p[0] >= 15]) >= 5:
                break

        pool.sort(key=lambda x: -x[0])
        chosen = []
        for sc, meta in pool:
            if len(chosen) >= 4:
                break
            try:
                raw = http_get_bytes(meta['url'], timeout=14)
                with Image.open(io.BytesIO(raw)) as im:
                    im.verify()
                c_idx = len(chosen)
                tpath = os.path.join(cands_dir, f'{key}_{c_idx}.jpg')
                with Image.open(io.BytesIO(raw)) as im2:
                    if key not in allow_bw_keys and not is_color_photo(im2):
                        continue
                    im2.convert('RGB').save(tpath, 'JPEG', quality=85)
                meta_copy = dict(meta)
                meta_copy['index'] = c_idx
                meta_copy['thumb_path'] = tpath
                chosen.append(meta_copy)
            except Exception:
                continue

        all_candidates[key] = chosen
        print(f'[{idx+1:02d}/{len(keys)}] {key:18s}: {len(chosen)} Wikimedia candidates', flush=True)

    cand_json = os.path.join(udir, 'candidates.json')
    with open(cand_json, 'w', encoding='utf-8') as f:
        json.dump(all_candidates, f, indent=2)

    # Render candidate selection sheets (6 rows x 4 cols)
    font = ImageFont.load_default()
    chunk = 6
    sheet_num = 1
    for start in range(0, len(keys), chunk):
        batch = keys[start:start + chunk]
        tw, th = 220, 165
        pad = 10
        lh = 24
        cw = 160 + 4 * tw + 5 * pad
        ch = len(batch) * (th + lh + pad) + pad
        canvas = Image.new('RGB', (cw, ch), (244, 241, 230))
        draw = ImageDraw.Draw(canvas)
        for r, key in enumerate(batch):
            y = pad + r * (th + lh + pad)
            draw.rectangle([pad, y, 155, y + th], fill=(16, 61, 33))
            draw.text((pad + 8, y + th // 2 - 8), key, fill=(255, 253, 248), font=font)
            cands = all_candidates.get(key, [])
            for c_idx in range(4):
                x = 160 + pad + c_idx * (tw + pad)
                if c_idx < len(cands):
                    tpath = cands[c_idx].get('thumb_path')
                    if tpath and os.path.exists(tpath):
                        with Image.open(tpath) as im:
                            fit = center_crop_4_3(im, 560, top_bias=0.22 if key in portrait_keys else 0.5).resize((tw, th), Image.Resampling.LANCZOS)
                            canvas.paste(fit, (x, y))
                draw.rectangle([x, y + th, x + tw, y + th + lh], fill=(35, 45, 38))
                meta = cands[c_idx] if c_idx < len(cands) else {}
                lbl = f"[{c_idx}] {meta.get('license','')[:12]} {meta.get('width',0)}x{meta.get('height',0)}"
                draw.text((x + 6, y + th + 6), lbl, fill=(255, 253, 248), font=font)
        spath = os.path.join(udir, f'cand_sheet_{sheet_num}.png')
        canvas.save(spath, 'PNG')
        print(f'Saved candidate sheet: {spath}')
        sheet_num += 1


def cmd_commit_picks(args):
    udir = unit_dir(args.unit)
    cand_json = os.path.join(udir, 'candidates.json')
    candidates = {}
    if os.path.exists(cand_json):
        with open(cand_json, 'r', encoding='utf-8') as f:
            candidates = json.load(f)

    with open(args.picks, 'r', encoding='utf-8') as f:
        picks = json.load(f)

    portrait_keys = set(p.strip() for p in (args.portrait_keys or '').split(',') if p.strip())
    if isinstance(picks, dict) and '_portrait_keys' in picks:
        portrait_keys.update(picks.get('_portrait_keys') or [])

    os.makedirs(PHOTOS_DIR, exist_ok=True)
    credits_data = load_credits()

    for key, sel in picks.items():
        if key.startswith('_'):
            continue
        if isinstance(sel, dict) and 'thumb_path_or_url' in sel:
            src = sel['thumb_path_or_url']
            if os.path.exists(src):
                img_bytes = open(src, 'rb').read()
            else:
                img_bytes = http_get_bytes(src, timeout=16)
            meta = dict(sel)
        else:
            idx = int(sel['index'] if isinstance(sel, dict) else sel)
            cands = candidates.get(key, [])
            meta = dict(cands[idx])
            tpath = meta.get('thumb_path')
            if tpath and os.path.exists(tpath):
                img_bytes = open(tpath, 'rb').read()
            else:
                img_bytes = http_get_bytes(meta.get('url') or meta.get('orig_url'), timeout=16)

        with Image.open(io.BytesIO(img_bytes)) as im:
            bias = float(meta.get('top_bias')) if 'top_bias' in meta else (0.22 if key in portrait_keys else 0.50)
            cropped = center_crop_4_3(im, 560, top_bias=bias)
            out_path = os.path.join(PHOTOS_DIR, f'{key}.webp')
            cropped.save(out_path, 'WEBP', quality=78, method=6)

        credits_data.setdefault('photos', {})[key] = {
            'title': meta.get('title', key),
            'creator': meta.get('creator', 'Wikimedia Commons contributor'),
            'license': meta.get('license', ''),
            'source': meta.get('source', 'wikimedia'),
            'url': meta.get('foreign_landing_url') or meta.get('url', ''),
        }
        print(f'Committed: {key}.webp ({credits_data["photos"][key]["license"]})')

    save_credits(credits_data)


def trim_outer_white(img: Image.Image) -> Image.Image:
    gray = img.convert('L')
    w, h = gray.size
    px = gray.load()

    def col_mean(x):
        return sum(px[x, y] for y in range(0, h, 4)) / (h // 4 + 1)

    def row_mean(y):
        return sum(px[x, y] for x in range(0, w, 4)) / (w // 4 + 1)

    left = 0
    while left < w * 0.08 and col_mean(left) > 238:
        left += 1
    right = w
    while right > w * 0.92 and col_mean(right - 1) > 238:
        right -= 1
    top = 0
    while top < h * 0.08 and row_mean(top) > 238:
        top += 1
    bottom = h
    while bottom > h * 0.92 and row_mean(bottom - 1) > 238:
        bottom -= 1

    return img.crop((left, top, right, bottom))


def find_split_bounds(img: Image.Image):
    gray = img.convert('L')
    w, h = gray.size
    px = gray.load()

    cx0, cx1 = int(w * 0.44), int(w * 0.56)
    white_cols = []
    for x in range(cx0, cx1):
        m = sum(px[x, y] for y in range(0, h, 4)) / (h // 4 + 1)
        if m > 232:
            white_cols.append(x)

    cy0, cy1 = int(h * 0.44), int(h * 0.56)
    white_rows = []
    for y in range(cy0, cy1):
        m = sum(px[x, y] for x in range(0, w, 4)) / (w // 4 + 1)
        if m > 232:
            white_rows.append(y)

    mid_x0 = min(white_cols) if white_cols else w // 2
    mid_x1 = max(white_cols) + 1 if white_cols else w // 2
    mid_y0 = min(white_rows) if white_rows else h // 2
    mid_y1 = max(white_rows) + 1 if white_rows else h // 2
    return mid_x0, mid_x1, mid_y0, mid_y1


def cmd_slice_sheets(args):
    with open(args.config, 'r', encoding='utf-8') as f:
        sheets = json.load(f)

    os.makedirs(PHOTOS_DIR, exist_ok=True)
    credits_data = load_credits()

    for entry in sheets:
        img_path = entry['image_path']
        keys = entry['keys']
        portrait_keys = set(entry.get('portrait_keys') or [])
        with Image.open(img_path) as raw:
            im = trim_outer_white(raw)
            w, h = im.size
            mx0, mx1, my0, my1 = find_split_bounds(im)
            boxes = [
                (0, 0, mx0, my0),
                (mx1, 0, w, my0),
                (0, my1, mx0, h),
                (mx1, my1, w, h),
            ]
            for key, (x0, y0, x1, y1) in zip(keys, boxes):
                if not key:
                    continue
                qw, qh = x1 - x0, y1 - y0
                pad_x = max(2, int(round(qw * 0.02)))
                pad_y = max(2, int(round(qh * 0.02)))
                tile = im.crop((x0 + pad_x, y0 + pad_y, x1 - pad_x, y1 - pad_y))
                top_bias = 0.22 if key in portrait_keys else 0.50
                cropped = center_crop_4_3(tile, 560, top_bias=top_bias)
                out_path = os.path.join(PHOTOS_DIR, f'{key}.webp')
                cropped.save(out_path, 'WEBP', quality=78, method=6)
                credits_data.setdefault('photos', {})[key] = {
                    'title': key.replace('_', ' '),
                    'creator': 'Dialogue Curriculum Art',
                    'license': 'project-generated',
                    'source': 'generated-photorealistic',
                    'url': '',
                }
                print(f'Sliced: {key}.webp from {os.path.basename(img_path)}')

    save_credits(credits_data)


def draw_count_badge(canvas: Image.Image, num: int) -> None:
    draw = ImageDraw.Draw(canvas)
    bx, by, br = 34, 34, 24
    draw.ellipse([bx - br, by - br, bx + br, by + br], fill=(16, 61, 33), outline=(185, 146, 79), width=4)
    try:
        font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf', 26)
    except Exception:
        font = ImageFont.load_default()
    txt = str(num)
    bbox = draw.textbbox((0, 0), txt, font=font)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    draw.text((bx - tw / 2 - bbox[0], by - th / 2 - bbox[1] - 1), txt, fill=(255, 253, 248), font=font)


def cmd_build_counts(args):
    with open(args.config, 'r', encoding='utf-8') as f:
        specs = json.load(f)

    os.makedirs(PHOTOS_DIR, exist_ok=True)
    credits_data = load_credits()

    for sp in specs:
        src_key = sp['src_key']
        out_key = sp['out_key']
        count = int(sp['count'])
        badge_num = sp.get('badge_num')
        top_bias = float(sp.get('top_bias', 0.5))
        src_webp = os.path.join(PHOTOS_DIR, f'{src_key}.webp')

        canvas = Image.new('RGBA', (560, 420), (246, 242, 231, 255))
        with Image.open(src_webp) as src_im:
            if count == 1:
                cw, ch = 384, 288
                card = make_rounded_card(src_im, cw, ch, 20, top_bias=top_bias)
                paste_card_with_shadow(canvas, card, (560 - cw) // 2, (420 - ch) // 2)
            elif count == 2:
                cw, ch = 240, 180
                gap = 26
                x0 = (560 - (2 * cw + gap)) // 2
                y0 = (420 - ch) // 2
                for i in range(2):
                    paste_card_with_shadow(canvas, make_rounded_card(src_im, cw, ch, 16, top_bias=top_bias), x0 + i * (cw + gap), y0)
            elif count == 3:
                cw, ch = 164, 123
                gap = 14
                x0 = (560 - (3 * cw + 2 * gap)) // 2
                y0 = (420 - ch) // 2
                for i in range(3):
                    paste_card_with_shadow(canvas, make_rounded_card(src_im, cw, ch, 14, top_bias=top_bias), x0 + i * (cw + gap), y0)
            elif count == 4:
                cw, ch = 200, 150
                gx, gy = 24, 22
                x0 = (560 - (2 * cw + gx)) // 2
                y0 = (420 - (2 * ch + gy)) // 2
                for r in range(2):
                    for c in range(2):
                        paste_card_with_shadow(canvas, make_rounded_card(src_im, cw, ch, 14, top_bias=top_bias), x0 + c * (cw + gx), y0 + r * (ch + gy))
            elif count == 5:
                cw, ch = 160, 120
                gx, gy = 16, 24
                top_x0 = (560 - (3 * cw + 2 * gx)) // 2
                bot_x0 = (560 - (2 * cw + gx)) // 2
                y_top = (420 - (2 * ch + gy)) // 2 + (8 if badge_num else 0)
                y_bot = y_top + ch + gy
                for i in range(3):
                    paste_card_with_shadow(canvas, make_rounded_card(src_im, cw, ch, 12, top_bias=top_bias), top_x0 + i * (cw + gx), y_top)
                for i in range(2):
                    paste_card_with_shadow(canvas, make_rounded_card(src_im, cw, ch, 12, top_bias=top_bias), bot_x0 + i * (cw + gx), y_bot)
            elif count >= 6:
                cw, ch = 156, 117
                gx, gy = 18, 26
                x0 = (560 - (3 * cw + 2 * gx)) // 2
                y_top = (420 - (2 * ch + gy)) // 2 + (10 if badge_num else 0)
                for r in range(2):
                    for c in range(3):
                        paste_card_with_shadow(canvas, make_rounded_card(src_im, cw, ch, 12, top_bias=top_bias), x0 + c * (cw + gx), y_top + r * (ch + gy))

        if badge_num is not None:
            draw_count_badge(canvas, int(badge_num))

        out_path = os.path.join(PHOTOS_DIR, f'{out_key}.webp')
        canvas.convert('RGB').save(out_path, 'WEBP', quality=80, method=6)

        src_meta = dict(credits_data.get('photos', {}).get(src_key, {}))
        credits_data.setdefault('photos', {})[out_key] = {
            'title': f'{out_key} ({count}x {src_key})',
            'creator': src_meta.get('creator', 'Dialogue Curriculum Art'),
            'license': src_meta.get('license', 'project-generated'),
            'source': src_meta.get('source', 'generated-composite'),
            'url': src_meta.get('url', ''),
        }
        print(f'Built count card: {out_key}.webp ({count}x {src_key})')

    save_credits(credits_data)


def draw_heart(draw: ImageDraw.ImageDraw, cx: int, cy: int, size: int = 20) -> None:
    draw.ellipse([cx - size - 8, cy - size - 8, cx + size + 8, cy + size + 8], fill=(255, 253, 248, 245), outline=(185, 146, 79, 255), width=3)
    s = size * 0.72
    draw.ellipse([cx - s * 1.0, cy - s * 0.65, cx, cy + s * 0.25], fill=(217, 75, 61, 255))
    draw.ellipse([cx, cy - s * 0.65, cx + s * 1.0, cy + s * 0.25], fill=(217, 75, 61, 255))
    draw.polygon([(cx - s * 0.96, cy - s * 0.05), (cx + s * 0.96, cy - s * 0.05), (cx, cy + s * 0.95)], fill=(217, 75, 61, 255))


def draw_rings(draw: ImageDraw.ImageDraw, cx: int, cy: int) -> None:
    draw.ellipse([cx - 28, cy - 28, cx + 28, cy + 28], fill=(255, 253, 248, 245), outline=(185, 146, 79, 255), width=3)
    draw.ellipse([cx - 18, cy - 12, cx + 4, cy + 12], outline=(201, 159, 83, 255), width=5)
    draw.ellipse([cx - 4, cy - 12, cx + 18, cy + 12], outline=(218, 165, 32, 255), width=5)


def cmd_build_cast_cards(args):
    with open(args.config, 'r', encoding='utf-8') as f:
        specs = json.load(f)

    os.makedirs(PHOTOS_DIR, exist_ok=True)
    credits_data = load_credits()

    for sp in specs:
        ctype = sp['type']
        out_key = sp['out_key']
        canvas = Image.new('RGBA', (560, 420), (246, 242, 231, 255))

        if ctype == 'pair':
            left_p = os.path.join(PHOTOS_DIR, f"{sp['left_key']}.webp")
            right_p = os.path.join(PHOTOS_DIR, f"{sp['right_key']}.webp")
            cw, ch, gap = 240, 180, 26
            x0 = (560 - (2 * cw + gap)) // 2
            y0 = 126 if sp.get('badge') else 120
            with Image.open(left_p) as lim, Image.open(right_p) as rim:
                paste_card_with_shadow(canvas, make_rounded_card(lim, cw, ch, 16, top_bias=0.20), x0, y0)
                paste_card_with_shadow(canvas, make_rounded_card(rim, cw, ch, 16, top_bias=0.20), x0 + cw + gap, y0)
            draw = ImageDraw.Draw(canvas)
            badge = sp.get('badge')
            if badge == 'ring':
                draw_rings(draw, 280, y0 - 28)
            elif badge == 'heart':
                draw_heart(draw, 280, y0 - 28, size=20)
            title = f"{sp['left_key']} & {sp['right_key']} ({out_key})"

        elif ctype == 'quad':
            keys = sp['keys'][:4]
            cw, ch, gx, gy = 220, 165, 24, 22
            x0 = (560 - (2 * cw + gx)) // 2
            y0 = (420 - (2 * ch + gy)) // 2
            for idx, pk in enumerate(keys):
                r, c = divmod(idx, 2)
                with Image.open(os.path.join(PHOTOS_DIR, f'{pk}.webp')) as im:
                    paste_card_with_shadow(canvas, make_rounded_card(im, cw, ch, 14, top_bias=0.20), x0 + c * (cw + gx), y0 + r * (ch + gy))
            title = f"{out_key} ({', '.join(keys)})"

        elif ctype == 'family_tree':
            draw = ImageDraw.Draw(canvas)
            gold = (185, 146, 79, 255)
            # Row 1: rosa (166, 24), tom (306, 24) — card 88x74, mid y=61
            draw.line([(210, 61), (350, 61)], fill=gold, width=4)
            draw.line([(280, 61), (280, 134)], fill=gold, width=4)
            # Sibling bar connecting maya (center 192), ben (342), sara (464)
            draw.line([(192, 134), (464, 134)], fill=gold, width=4)
            draw.line([(192, 134), (192, 174)], fill=gold, width=4)
            draw.line([(342, 134), (342, 174)], fill=gold, width=4)
            draw.line([(464, 134), (464, 174)], fill=gold, width=4)
            # Row 2: sam (36, 168) <-> maya (148, 168), marriage node x=136 y=205
            draw.line([(80, 205), (192, 205)], fill=gold, width=4)
            draw.line([(136, 205), (136, 282)], fill=gold, width=4)
            # Row 3 kids bar connecting lily (50 -> center 94) & leo (156 -> center 200)
            draw.line([(94, 282), (200, 282)], fill=gold, width=4)
            draw.line([(94, 282), (94, 322)], fill=gold, width=4)
            draw.line([(200, 282), (200, 322)], fill=gold, width=4)

            nodes = [
                ('rosa', 166, 24),
                ('tom', 306, 24),
                ('sam', 36, 168),
                ('maya', 148, 168),
                ('ben', 298, 168),
                ('sara', 420, 168),
                ('lily', 50, 314),
                ('leo', 156, 314),
            ]
            for pk, nx, ny in nodes:
                with Image.open(os.path.join(PHOTOS_DIR, f'{pk}.webp')) as im:
                    paste_card_with_shadow(canvas, make_rounded_card(im, 88, 74, 10, top_bias=0.20), nx, ny)

            # Gold ring node between Sam & Maya
            draw.ellipse([130, 199, 142, 211], fill=(234, 179, 8, 255), outline=(16, 61, 33, 255), width=2)
            if sp.get('highlight') == 'grandparents':
                draw.rounded_rectangle([154, 14, 406, 108], radius=16, outline=(217, 75, 61, 255), width=5)
            title = f'Family tree ({out_key})'
        else:
            raise ValueError(f'Unknown cast card type: {ctype}')

        out_path = os.path.join(PHOTOS_DIR, f'{out_key}.webp')
        canvas.convert('RGB').save(out_path, 'WEBP', quality=80, method=6)
        credits_data.setdefault('photos', {})[out_key] = {
            'title': title,
            'creator': 'Dialogue Curriculum Art',
            'license': 'project-composite',
            'source': 'generated-composite',
            'url': '',
        }
        print(f'Built cast card: {out_key}.webp ({ctype})')

    save_credits(credits_data)


def cmd_proof(args):
    keys = [k.strip() for k in args.keys.split(',') if k.strip()]
    cols = 6
    tile_w, tile_h = 240, 180
    pad = 10
    label_h = 24
    rows = max(1, (len(keys) + cols - 1) // cols)
    canvas = Image.new('RGB', (cols * tile_w + (cols + 1) * pad, rows * (tile_h + label_h) + (rows + 1) * pad), (244, 241, 230))
    draw = ImageDraw.Draw(canvas)
    font = ImageFont.load_default()

    for idx, key in enumerate(keys):
        r, c = divmod(idx, cols)
        x = pad + c * (tile_w + pad)
        y = pad + r * (tile_h + label_h + pad)
        p = os.path.join(PHOTOS_DIR, f'{key}.webp')
        if os.path.exists(p):
            with Image.open(p) as im:
                fit = im.convert('RGB').resize((tile_w, tile_h), Image.Resampling.LANCZOS)
                canvas.paste(fit, (x, y))
        else:
            draw.rectangle([x, y, x + tile_w, y + tile_h], fill=(184, 74, 57))
        draw.rectangle([x, y + tile_h, x + tile_w, y + tile_h + label_h], fill=(16, 61, 33))
        draw.text((x + 8, y + tile_h + 6), key, fill=(255, 253, 248), font=font)

    os.makedirs(os.path.dirname(os.path.abspath(args.out)), exist_ok=True)
    canvas.save(args.out, 'PNG')
    print(f'Saved proof sheet ({len(keys)} photos): {args.out}')


def apply_fabric_wave(im_rgb: Image.Image) -> Image.Image:
    w, h = im_rgb.size
    row = Image.new('RGB', (w, 1))
    row_px = []
    for x in range(w):
        shade = int(round(240 + 15 * math.sin(2.0 * math.pi * 2.2 * x / max(1, w))))
        shade = max(224, min(255, shade))
        row_px.append((shade, shade, shade))
    row.putdata(row_px)
    wave = row.resize((w, h), Image.Resampling.BILINEAR)
    return ImageChops.multiply(im_rgb, wave)


def query_wikimedia_files_batch(titles: list[str]) -> dict[str, dict]:
    found = {}
    for start in range(0, len(titles), 15):
        chunk = titles[start:start + 15]
        joined = '|'.join(f'File:{t}' for t in chunk)
        params = {
            'action': 'query',
            'titles': joined,
            'redirects': 1,
            'prop': 'imageinfo',
            'iiprop': 'url|extmetadata',
            'iiurlwidth': 640,
            'format': 'json',
        }
        url = 'https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode(params)
        data = http_get_json(url)
        q = data.get('query') or {}
        redir_from = {}
        for item in q.get('normalized', []) + q.get('redirects', []):
            redir_from[item['to']] = redir_from.get(item['from'], item['from'])
            redir_from[item['to'].lower()] = redir_from.get(item['from'].lower(), item['from'])
        for p in (q.get('pages') or {}).values():
            ii = (p.get('imageinfo') or [{}])[0]
            if not ii:
                continue
            t = p.get('title') or ''
            canon_keys = {t, t.replace('_', ' '), t.lower(), t.replace('_', ' ').lower()}
            if t in redir_from:
                orig = redir_from[t]
                canon_keys.update({orig, orig.replace('_', ' '), orig.lower(), orig.replace('_', ' ').lower()})
            for ck in canon_keys:
                found[ck] = (t, ii)
        time.sleep(0.3)
    return found


def cmd_fetch_flags(args):
    with open(args.config, 'r', encoding='utf-8') as f:
        flag_map = json.load(f)

    os.makedirs(PHOTOS_DIR, exist_ok=True)
    credits_data = load_credits()

    titles = list(flag_map.values())
    resolved = query_wikimedia_files_batch(titles)

    for key, fname in flag_map.items():
        lookup_keys = [
            f'File:{fname}',
            f'File:{fname.replace("_", " ")}',
            f'file:{fname.lower()}',
            f'file:{fname.replace("_", " ").lower()}',
        ]
        hit = next((resolved[k] for k in lookup_keys if k in resolved), None)
        if not hit:
            # Retry individually with File: lookup
            single = query_wikimedia_files_batch([fname])
            hit = next((single[k] for k in lookup_keys if k in single), None)
        if not hit:
            raise RuntimeError(f'Flag not found on Wikimedia Commons: {key} -> {fname}')

        page_title, ii = hit
        img_url = ii.get('thumburl') or ii.get('url')
        raw = http_get_bytes(img_url, timeout=16)
        with Image.open(io.BytesIO(raw)) as src_im:
            rgba_src = src_im.convert('RGBA')
            # Flatten any transparent flag corners against crisp warm white before wave
            bg_flat = Image.new('RGBA', rgba_src.size, (255, 255, 255, 255))
            bg_flat.paste(rgba_src, (0, 0), rgba_src)
            rgb_src = bg_flat.convert('RGB')

        sw, sh = rgb_src.size
        scale = min(484 / max(1, sw), 336 / max(1, sh))
        fw = max(1, int(round(sw * scale)))
        fh = max(1, int(round(sh * scale)))
        resized = apply_fabric_wave(rgb_src.resize((fw, fh), Image.Resampling.LANCZOS))

        mask = Image.new('L', (fw, fh), 0)
        md = ImageDraw.Draw(mask)
        md.rounded_rectangle([0, 0, fw - 1, fh - 1], radius=12, fill=255)
        card = Image.new('RGBA', (fw, fh), (0, 0, 0, 0))
        card.paste(resized, (0, 0), mask)
        cd = ImageDraw.Draw(card)
        cd.rounded_rectangle([0, 0, fw - 1, fh - 1], radius=12, outline=(16, 61, 33, 55), width=2)

        canvas = Image.new('RGBA', (560, 420), (246, 242, 231, 255))
        paste_card_with_shadow(canvas, card, (560 - fw) // 2, (420 - fh) // 2)

        out_path = os.path.join(PHOTOS_DIR, f'{key}.webp')
        canvas.convert('RGB').save(out_path, 'WEBP', quality=80, method=6)

        meta = ii.get('extmetadata') or {}
        lic = strip_html((meta.get('LicenseShortName') or {}).get('value', '')) or 'Public domain'
        credits_data.setdefault('photos', {})[key] = {
            'title': page_title.replace('File:', '').rsplit('.', 1)[0],
            'creator': 'Wikimedia Commons Flag Collection',
            'license': lic,
            'source': 'wikimedia-flag',
            'url': f'https://commons.wikimedia.org/wiki/{urllib.parse.quote(page_title.replace(" ", "_"))}',
        }
        print(f'Rendered flag: {key}.webp ({fw}x{fh}, {lic})', flush=True)
        time.sleep(0.15)

    save_credits(credits_data)


def main():
    parser = argparse.ArgumentParser()
    sub = parser.add_subparsers(dest='cmd', required=True)

    p_fw = sub.add_parser('fetch-wikimedia')
    p_fw.add_argument('--config', required=True)
    p_fw.add_argument('--unit', required=True)

    p_cp = sub.add_parser('commit-picks')
    p_cp.add_argument('--unit', required=True)
    p_cp.add_argument('--picks', required=True)
    p_cp.add_argument('--portrait-keys', default='')

    p_ss = sub.add_parser('slice-sheets')
    p_ss.add_argument('--config', required=True)

    p_bc = sub.add_parser('build-counts')
    p_bc.add_argument('--config', required=True)

    p_bcc = sub.add_parser('build-cast-cards')
    p_bcc.add_argument('--config', required=True)

    p_ff = sub.add_parser('fetch-flags')
    p_ff.add_argument('--config', required=True)

    p_pr = sub.add_parser('proof')
    p_pr.add_argument('--keys', required=True)
    p_pr.add_argument('--out', required=True)

    args = parser.parse_args()
    if args.cmd == 'fetch-wikimedia':
        cmd_fetch_wikimedia(args)
    elif args.cmd == 'commit-picks':
        cmd_commit_picks(args)
    elif args.cmd == 'slice-sheets':
        cmd_slice_sheets(args)
    elif args.cmd == 'build-counts':
        cmd_build_counts(args)
    elif args.cmd == 'build-cast-cards':
        cmd_build_cast_cards(args)
    elif args.cmd == 'fetch-flags':
        cmd_fetch_flags(args)
    elif args.cmd == 'proof':
        cmd_proof(args)


if __name__ == '__main__':
    main()
