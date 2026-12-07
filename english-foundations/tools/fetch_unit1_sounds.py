#!/usr/bin/env python3
"""Fetch 18 real-world CC0/CC-BY sound effects from Openverse/Freesound for Unit 1."""

import json
import os
import time
import urllib.parse
import urllib.request

MEDIA_DIR = '/home/antigravity/Dialogue-BD/comics/english-foundations/media'
SOUNDS_DIR = os.path.join(MEDIA_DIR, 'sounds')
CREDITS_JSON = os.path.join(MEDIA_DIR, 'CREDITS.json')
UA = 'DialogueCurriculum/1.0 (https://github.com/Dialogue-BD; mailto:team@dialogue.org)'

SOUND_SPECS = [
    ('dog', ['dog bark single', 'dog barking']),
    ('cat', ['cat meow', 'kitten meow']),
    ('phone', ['telephone ring', 'phone ringtone']),
    ('computer', ['computer keyboard typing', 'keyboard typing']),
    ('car', ['car horn short', 'car engine start']),
    ('bird', ['songbird chirp', 'bird singing morning']),
    ('horse', ['horse neigh', 'horse whinny']),
    ('fish', ['water bubbles splash', 'water bubble']),
    ('baby', ['baby laugh giggle', 'baby laughing']),
    ('photo', ['camera shutter click', 'dslr shutter']),
    ('water', ['pouring water glass', 'water pouring']),
    ('book', ['book page turn', 'turning page']),
    ('people', ['warm crowd applause', 'friendly applause']),
    ('money', ['coins clinking', 'coin drop']),
    ('ball', ['basketball bounce', 'ball bounce']),
    ('egg', ['egg crack', 'cracking egg']),
    ('boat', ['gentle water lapping', 'lake waves']),
    ('bike', ['bicycle bell ring', 'bike bell']),
]


def http_get(url: str, timeout: int = 12) -> bytes:
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read()


def is_valid_mp3(data: bytes) -> bool:
    if not (3000 <= len(data) <= 180000):
        return False
    if data[:3] == b'ID3':
        return True
    if len(data) >= 2 and data[0] == 0xFF and (data[1] & 0xE0) == 0xE0:
        return True
    return False


def query_audio(term: str, lic: str):
    params = {
        'q': term,
        'license': lic,
        'page_size': 15,
    }
    url = 'https://api.openverse.org/v1/audio/?' + urllib.parse.urlencode(params)
    try:
        return json.loads(http_get(url).decode('utf-8')).get('results', [])
    except Exception:
        return []


COMPUTER_REJECT_WORDS = (
    'chaves', 'jingle', 'keyring', 'chain', 'lock', 'door',
    'piano', 'synth', 'organ', 'harp',
)
COMPUTER_TYPING_CUES = (
    'typing', 'type', 'keyboard', 'keystroke', 'mechanical', 'laptop',
)


def is_allowed_audio(item: dict, key: str = '') -> bool:
    if key != 'computer':
        return True
    title = item.get('title') or ''
    tags = [
        t.get('name', '') if isinstance(t, dict) else str(t)
        for t in (item.get('tags') or [])
    ]
    blob = f"{title} {' '.join(tags)}".lower()
    if any(bad in blob for bad in COMPUTER_REJECT_WORDS):
        return False
    if not any(cue in blob for cue in COMPUTER_TYPING_CUES):
        return False
    return True


def score_audio(item: dict, key: str = '') -> float:
    if not is_allowed_audio(item, key):
        return -100.0
    dur = item.get('duration') or 0
    if dur < 350 or dur > 4500:
        return -100.0
    u = (item.get('url') or '').lower()
    if not u.endswith('.mp3'):
        return -100.0
    score = 0.0
    if item.get('license') == 'cc0':
        score += 20.0
    elif item.get('license') == 'by':
        score += 10.0
    if 'freesound.org' in u:
        score += 10.0
    if 600 <= dur <= 2800:
        score += 15.0
    return score


def main():
    os.makedirs(SOUNDS_DIR, exist_ok=True)
    credits_data = {'photos': {}, 'sounds': {}}
    if os.path.exists(CREDITS_JSON):
        with open(CREDITS_JSON, 'r', encoding='utf-8') as f:
            credits_data = json.load(f)

    failed = []
    for key, terms in SOUND_SPECS:
        chosen_item = None
        chosen_bytes = None
        candidates = []
        for term in terms:
            for lic in ('cc0', 'by'):
                res = query_audio(term, lic)
                time.sleep(0.25)
                for item in res:
                    sc = score_audio(item, key)
                    if sc > 0:
                        candidates.append((sc, item))
                if len(candidates) >= 5:
                    break
            if len(candidates) >= 5:
                break

        candidates.sort(key=lambda x: -x[0])
        for _, item in candidates[:8]:
            try:
                data = http_get(item['url'], timeout=12)
                if is_valid_mp3(data):
                    chosen_item = item
                    chosen_bytes = data
                    break
            except Exception:
                continue

        if not chosen_item or not chosen_bytes:
            # Retry relaxed duration up to 9s (e.g. if short clip wasn't under 4.5s)
            for term in terms:
                res = query_audio(term, 'cc0,by')
                time.sleep(0.25)
                for item in res:
                    if not is_allowed_audio(item, key):
                        continue
                    u = (item.get('url') or '').lower()
                    dur = item.get('duration') or 0
                    if not u.endswith('.mp3') or dur < 250 or dur > 9000:
                        continue
                    try:
                        data = http_get(item['url'], timeout=12)
                        if is_valid_mp3(data):
                            chosen_item = item
                            chosen_bytes = data
                            break
                    except Exception:
                        continue
                if chosen_item:
                    break

        if not chosen_item or not chosen_bytes:
            failed.append(key)
            print(f'FAILED sound: {key}')
            continue

        out_path = os.path.join(SOUNDS_DIR, f'{key}.mp3')
        with open(out_path, 'wb') as f:
            f.write(chosen_bytes)

        credits_data.setdefault('sounds', {})[key] = {
            'title': chosen_item.get('title') or key,
            'creator': chosen_item.get('creator') or 'Unknown',
            'license': chosen_item.get('license') or '',
            'duration_ms': chosen_item.get('duration'),
            'url': chosen_item.get('foreign_landing_url') or chosen_item.get('url'),
        }
        print(f'Saved sound: {key}.mp3 ({len(chosen_bytes)} bytes, {chosen_item.get("duration")}ms, {chosen_item.get("license")})')

    with open(CREDITS_JSON, 'w', encoding='utf-8') as f:
        json.dump(credits_data, f, indent=2)

    if failed:
        raise SystemExit(f'Failed to fetch {len(failed)} sounds: {failed}')
    print('All 18 sounds fetched and verified cleanly!')


if __name__ == '__main__':
    main()
