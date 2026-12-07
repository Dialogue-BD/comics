#!/usr/bin/env python3
"""Slice generated hero portraits, scenes, and 2x2 contact sheets into 640px WebPs."""

import os
from PIL import Image, ImageDraw, ImageFont

ARTIFACTS = '/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/12ba704e-b513-4a39-b354-c8dd50e0084b'
PHOTOS_DIR = '/home/antigravity/Dialogue-BD/comics/english-foundations/media/photos'
SCRATCH_DIR = os.path.join(ARTIFACTS, 'scratch')

os.makedirs(PHOTOS_DIR, exist_ok=True)
os.makedirs(SCRATCH_DIR, exist_ok=True)

DIRECT_FILES = {
    'maya': 'efz_maya_1796575410379.jpg',
    'sam': 'efz_sam_1796575415303.jpg',
    'lily': 'efz_lily_1796575412803.jpg',
    'leo': 'efz_leo_1796575413845.jpg',
    'maya_glasses': 'efz_maya_glasses_1796575439665.jpg',
    'photo_of_baby': 'efz_photo_baby_1796575441355.jpg',
    'l01_scene_maya_cat_computer': 'efz_maya_scene_1796575438474.jpg',
    'l01_scene_sam_dog_doghouse_car': 'efz_sam_scene_1796575446996.jpg',
    'l02_scene_lily_horse_bird': 'efz_lily_scene_1796575442771.jpg',
    'l04_scene_eggs_starfish': 'efz_eggs_starfish_1796575475031.jpg',
}

GRIDS = {
    'efz_grid_01_1796575476177.jpg': ('rosa', 'tom', 'ben', 'sara'),
    'efz_grid_02_1796575476735.jpg': ('alex', 'max_mimi', 'boy', 'kids'),
    'efz_grid_03_1796575477559.jpg': ('dog', 'cat', 'bird', 'horse'),
}


def save_webp(img: Image.Image, key: str, target_w: int = 640, quality: int = 84) -> str:
    w, h = img.size
    target_h = max(1, round(h * (target_w / w)))
    resized = img.convert('RGB').resize((target_w, target_h), Image.Resampling.LANCZOS)
    out_path = os.path.join(PHOTOS_DIR, f'{key}.webp')
    resized.save(out_path, 'WEBP', quality=quality, method=6)
    return out_path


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


def crop_4_3(img: Image.Image, cx_frac: float, cy_frac: float, width_frac: float) -> Image.Image:
    w, h = img.size
    cw = w * width_frac
    ch = cw * 0.75
    cx = w * cx_frac
    cy = h * cy_frac
    x0 = max(0, int(round(cx - cw / 2)))
    y0 = max(0, int(round(cy - ch / 2)))
    x1 = min(w, int(round(x0 + cw)))
    y1 = min(h, int(round(y0 + ch)))
    return img.crop((x0, y0, x1, y1))


def build_proof_sheet(keys, out_path, cols=6):
    if not keys:
        return
    tile_w, tile_h = 260, 195
    pad = 12
    label_h = 26
    rows = (len(keys) + cols - 1) // cols
    canvas = Image.new('RGB', (cols * tile_w + (cols + 1) * pad, rows * (tile_h + label_h) + (rows + 1) * pad), (244, 241, 230))
    draw = ImageDraw.Draw(canvas)
    font = ImageFont.load_default()

    for idx, key in enumerate(keys):
        r, c = divmod(idx, cols)
        x = pad + c * (tile_w + pad)
        y = pad + r * (tile_h + label_h + pad)
        p = os.path.join(PHOTOS_DIR, f'{key}.webp')
        with Image.open(p) as im:
            im_fit = im.convert('RGB').resize((tile_w, tile_h), Image.Resampling.LANCZOS)
            canvas.paste(im_fit, (x, y))
        draw.rectangle([x, y + tile_h, x + tile_w, y + tile_h + label_h], fill=(16, 61, 33))
        draw.text((x + 8, y + tile_h + 7), key, fill=(255, 253, 248), font=font)

    canvas.save(out_path, 'PNG')


def main():
    saved_keys = []

    for key, fname in DIRECT_FILES.items():
        path = os.path.join(ARTIFACTS, fname)
        with Image.open(path) as im:
            save_webp(im, key)
            saved_keys.append(key)

    # Clean 4:3 single-item crops from l04_scene_eggs_starfish
    eggs_scene_path = os.path.join(ARTIFACTS, DIRECT_FILES['l04_scene_eggs_starfish'])
    with Image.open(eggs_scene_path) as im:
        egg_crop = crop_4_3(im, 0.175, 0.50, 0.30)
        save_webp(egg_crop, 'egg')
        saved_keys.append('egg')

        starfish_crop = crop_4_3(im, 0.635, 0.50, 0.25)
        save_webp(starfish_crop, 'starfish')
        saved_keys.append('starfish')

    for grid_file, (tl, tr, bl, br) in GRIDS.items():
        path = os.path.join(ARTIFACTS, grid_file)
        with Image.open(path) as raw:
            im = trim_outer_white(raw)
            w, h = im.size
            mx0, mx1, my0, my1 = find_split_bounds(im)
            pad_x = int(w * 0.018)
            pad_y = int(h * 0.018)

            quads = [
                (tl, (pad_x, pad_y, mx0 - pad_x, my0 - pad_y)),
                (tr, (mx1 + pad_x, pad_y, w - pad_x, my0 - pad_y)),
                (bl, (pad_x, my1 + pad_y, mx0 - pad_x, h - pad_y)),
                (br, (mx1 + pad_x, my1 + pad_y, w - pad_x, h - pad_y)),
            ]
            for key, box in quads:
                crop = im.crop(box)
                save_webp(crop, key)
                saved_keys.append(key)

    proof_path = os.path.join(SCRATCH_DIR, 'generated_24_proof.png')
    build_proof_sheet(saved_keys, proof_path, cols=6)
    print(f'Sliced and saved {len(saved_keys)} WebP photos to {PHOTOS_DIR}')
    print(f'Proof sheet: {proof_path}')


if __name__ == '__main__':
    main()
