#!/usr/bin/env python3
"""Curate real-world stock videos, multi-example disambiguation reels, and realistic SFX
for English Foundations using cached Coverr stock corpus + Wikimedia Commons + Openverse Audio API.
"""

import argparse
import concurrent.futures
import glob
import json
import math
import os
import re
import subprocess
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from PIL import Image, ImageDraw, ImageFont

REPO_BASE = '/home/antigravity/Dialogue-BD/comics/english-foundations'
MEDIA_DIR = os.path.join(REPO_BASE, 'media')
VIDEOS_DIR = os.path.join(MEDIA_DIR, 'videos')
DISAMBIG_DIR = os.path.join(MEDIA_DIR, 'photos', 'disambig')
SOUNDS_DIR = os.path.join(MEDIA_DIR, 'sounds')
PROVENANCE_JSON = os.path.join(MEDIA_DIR, 'VIDEO_PROVENANCE.json')

SCRATCH_DIR = '/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/12ba704e-b513-4a39-b354-c8dd50e0084b/scratch'
CACHE_DIR = os.path.join(SCRATCH_DIR, 'video_cache')
SEARCH_CACHE_DIR = os.path.join(CACHE_DIR, 'search')
THUMBS_DIR = os.path.join(CACHE_DIR, 'thumbs')
RAW_DIR = os.path.join(CACHE_DIR, 'raw')
RAW_SFX_DIR = os.path.join(CACHE_DIR, 'raw_sfx')
AUDIT_DIR = os.path.join(SCRATCH_DIR, 'video_audit')
CATALOG_JSON = os.path.join(CACHE_DIR, 'catalog.json')
PICKS_JSON = os.path.join(CACHE_DIR, 'picks.json')

UA = 'DialogueCurriculum/1.0 (https://github.com/Dialogue-BD; mailto:bd.dialogue@simbd.org)'

CLASSROOM_REJECT = (
    'smoking', 'cigar', 'cigarette', 'marijuana', 'weed', 'vape', 'alcohol', 'wine',
    'beer', 'whiskey', 'cocktail', 'bikini', 'lingerie', 'underwear', 'sexy', 'nude',
    'naked', 'topless', 'gun', 'weapon', 'rifle', 'pistol', 'blood', 'dead', 'death',
    'kill', 'violence', 'pollution', 'struggling', 'crying', 'sad', 'depressed',
    'hospital', 'funeral', 'tattoo', 'casino', 'gambling', 'nightclub', 'strip',
    'bodycam', 'arrest', 'police', 'shooting', 'stabbing', 'mugshot', 'protest',
    'cemetery', 'grave', 'syringe', 'needle', 'drug', 'kissing', 'romantic bedroom',
    'swimsuit', 'promo', 'commercial', 'violator', 'dashcam', 'wikipedia@',
    'advertisement', 'bing in the classroom', 'microsoft', 'dumbo'
)

REEL_SPECS = [
    ('woman', 'Woman', 4,
     ['woman smiling', 'hijab woman', 'indian woman', 'asian woman', 'african woman', 'woman portrait', 'woman'],
     ('woman', 'female', 'lady', 'mother', 'girlfriend', 'her ', 'she '),
     ('man and woman', 'couple', 'men ', 'crowd', 'back view', 'silhouette', 'from behind')),
    ('man', 'Man', 4,
     ['man smiling', 'asian man', 'black man portrait', 'older man', 'indian man', 'man portrait', 'man'],
     ('man', 'male', 'guy', 'father', 'boyfriend', 'grandfather', 'his ', 'he '),
     ('woman', 'couple', 'crowd', 'cigarette', 'cigar', 'smoking', 'back view', 'silhouette')),
    ('girl', 'Girl', 4,
     ['little girl', 'young girl', 'girl smiling', 'girl'],
     ('girl', 'daughter', 'child', 'kid'),
     ('teenager', 'sexy', 'bikini', 'sad', 'crying')),
    ('boy', 'Boy', 4,
     ['little boy', 'young boy', 'boy playing', 'boy smiling', 'boy'],
     ('boy', 'son', 'kid', 'child'),
     ('sad', 'crying', 'bully')),
    ('baby', 'Baby', 3,
     ['baby', 'newborn baby', 'toddler smiling'],
     ('baby', 'newborn', 'infant', 'toddler'),
     ('crying', 'ultrasound', 'hospital')),
    ('person', 'Person', 4,
     ['person smiling', 'portrait smiling', 'person outdoors', 'asian man', 'hijab woman'],
     ('person', 'woman', 'man', 'portrait', 'human', 'face', 'smiling'),
     ('crowd', 'blurred', 'silhouette', 'back view')),
    ('people', 'People', 3,
     ['people talking', 'diverse group people', 'friends smiling', 'people walking', 'people'],
     ('people', 'friends', 'group', 'crowd', 'family', 'coworkers', 'students'),
     ('protest', 'riot', 'nightclub', 'party')),
    ('women', 'Women', 3,
     ['two women', 'women talking', 'women friends', 'women laughing', 'women'],
     ('women', 'girls', 'ladies', 'female friends', 'sisters', 'mothers'),
     ('man', 'bikini', 'lingerie')),
    ('men', 'Men', 3,
     ['two men', 'men talking', 'men working', 'men friends', 'men'],
     ('men', 'guys', 'male friends', 'brothers', 'workers'),
     ('woman', 'cigar', 'smoking', 'fighting')),
    ('kids', 'Kids', 3,
     ['kids playing', 'children school', 'kids laughing', 'children'],
     ('kids', 'children', 'boys and girls', 'schoolchildren'),
     ('crying', 'sad')),
    ('dog', 'Dog', 3,
     ['dog', 'golden retriever', 'puppy running', 'dogs playing'],
     ('dog', 'dogs', 'puppy', 'canine', 'retriever', 'hound', 'terrier'),
     ('hot dog', 'sausage')),
    ('cat', 'Cat', 3,
     ['cat', 'kitten', 'cat sleeping', 'tabby cat'],
     ('cat', 'cats', 'kitten', 'feline', 'tabby'),
     ('butterfly', 'caterpillar', 'cartoon', 'cathedral', 'catering')),
    ('bird', 'Bird', 3,
     ['bird', 'eagle flying', 'duck swimming', 'pigeon', 'parrot'],
     ('bird', 'birds', 'eagle', 'duck', 'pigeon', 'parrot', 'sparrow', 'seagull', 'swan', 'owl', 'flamingo'),
     ('airplane', 'drone', 'birdhouse')),
    ('horse', 'Horse', 3,
     ['horse', 'horses running', 'riding horse'],
     ('horse', 'horses', 'pony', 'mare', 'stallion'),
     ('hippopotamus', 'seahorse')),
    ('fish', 'Fish', 3,
     ['fish', 'goldfish', 'aquarium fish', 'coral reef fish'],
     ('fish', 'goldfish', 'koi', 'salmon', 'clownfish', 'trout', 'reef'),
     ('fishing boat', 'cooking', 'frying', 'plate', 'sushi', 'fisherman')),
    ('car', 'Car', 3,
     ['car driving', 'red car', 'sedan car', 'car'],
     ('car', 'cars', 'sedan', 'vehicle', 'automobile', 'driving', 'steering'),
     ('toy car', 'crash', 'accident', 'police', 'cartoon', 'card', 'care')),
    ('house', 'House', 3,
     ['house', 'suburban home', 'cottage house', 'house exterior'],
     ('house', 'home', 'cottage', 'cabin', 'villa', 'bungalow', 'residential'),
     ('warehouse', 'greenhouse', 'clubhouse', 'nightclub', 'houseplant')),
    ('food', 'Food', 4,
     ['food', 'cooking meal', 'breakfast table', 'fresh vegetables', 'pizza'],
     ('food', 'meal', 'dish', 'breakfast', 'lunch', 'dinner', 'vegetables', 'fruit', 'pasta', 'bread', 'rice'),
     ('dog food', 'cat food', 'trash')),
    ('clothes', 'Clothes', 3,
     ['clothes', 'shirt', 'folding clothes', 'wardrobe clothes'],
     ('clothes', 'clothing', 'shirt', 'dress', 'jacket', 'sweater', 'jeans', 'wardrobe', 'laundry', 'garment'),
     ('underwear', 'lingerie', 'bikini', 'undressing')),
    ('tree', 'Tree', 3,
     ['tree', 'oak tree', 'palm tree', 'forest trees'],
     ('tree', 'trees', 'oak', 'pine', 'palm', 'willow', 'maple', 'forest'),
     ('christmas tree lights bokeh', 'street')),
    ('flower', 'Flower', 3,
     ['flower', 'flowers blooming', 'sunflower', 'rose flower'],
     ('flower', 'flowers', 'blossom', 'rose', 'tulip', 'daisy', 'sunflower', 'petal'),
     ('flour', 'cauliflower')),
    ('water', 'Water', 3,
     ['pouring water', 'water river', 'waterfall', 'water'],
     ('water', 'river', 'stream', 'pouring', 'waterfall', 'lake', 'waves'),
     ('pollution', 'sewage', 'watermelon')),
    ('book', 'Book', 3,
     ['book', 'reading book', 'open book', 'books library'],
     ('book', 'books', 'reading', 'library', 'pages', 'notebook'),
     ('macbook', 'facebook', 'booking')),
    ('vehicle', 'Vehicle', 4,
     ['car driving', 'city bus', 'train moving', 'airplane flying', 'ship sailing'],
     ('car', 'bus', 'train', 'airplane', 'truck', 'vehicle', 'tram', 'subway', 'ship'),
     ('toy', 'accident', 'crash')),
]

SINGLE_SPECS = [
    # U1
    ('phone', ['smartphone', 'using phone'], ('phone', 'smartphone', 'mobile', 'cellphone'), ('headphone', 'microphone', 'telephone booth')),
    ('computer', ['laptop computer', 'typing laptop'], ('laptop', 'computer', 'keyboard', 'desktop'), ('tablet only',)),
    ('ball', ['soccer ball', 'playing ball'], ('ball', 'soccer', 'football', 'basketball'), ('eyeball', 'meatball', 'snowball', 'balloon', 'crystal ball', 'disco ball')),
    ('money', ['money cash', 'coins banknotes'], ('money', 'cash', 'coins', 'bills', 'dollar', 'currency', 'banknote'), ('wallet empty',)),
    ('bike', ['bicycle riding', 'bicycle'], ('bicycle', 'bike', 'cycling', 'cyclist'), ('motorbike', 'motorcycle', 'exercise', 'spin', 'gym', 'stationary', 'indoor', 'treadmill')),
    ('boat', ['boat lake', 'rowboat', 'sailboat'], ('boat', 'rowboat', 'sailboat', 'canoe', 'kayak', 'yacht'), ('houseboat only', 'shipwreck')),
    ('egg', ['eggs', 'cracking egg', 'chicken egg'], ('egg', 'eggs', 'yolk'), ('eggplant', 'easter bunny toy')),
    # U2
    ('turtle', ['sea turtle', 'green sea turtle swimming'], ('turtle', 'tortoise', 'terrapin'), ('pollution', 'plastic bag', 'struggling')),
    ('airplane', ['airplane flying exterior', 'aircraft takeoff'], ('airplane', 'plane', 'aircraft', 'airliner', 'jet'), ('paper airplane', 'toy', 'passenger', 'cabin', 'inside', 'window seat')),
    ('coffee', ['pouring coffee', 'coffee cup', 'coffee beans'], ('coffee', 'espresso', 'latte', 'beans'), ('table', 'coffee table')),
    ('milk', ['pouring milk', 'glass of milk'], ('milk', 'dairy'), ('milky way', 'galaxy', 'tea latte')),
    ('movie', ['movie theater cinema', 'watching movie'], ('cinema', 'movie theater', 'film projector', 'theater screen'), ('popcorn thrown',)),
    # U3
    ('basketball', ['basketball', 'playing basketball'], ('basketball', 'hoop', 'dribble'), ()),
    ('taxi', ['yellow taxi', 'taxi cab'], ('taxi', 'cab', 'yellow cab'), ()),
    ('pizza', ['pizza', 'pizza slice'], ('pizza',), ()),
    ('elephant', ['african elephant wildlife', 'elephant walking'], ('elephant', 'elephants'), ('sign', 'dumbo', 'toy', 'statue', 'plush', 'cartoon', 'sculpture')),
    ('puppy', ['puppy', 'cute puppy'], ('puppy', 'puppies', 'small dog'), ()),
    ('kitten', ['kitten', 'cute kitten'], ('kitten', 'kittens', 'small cat'), ()),
    ('chicken', ['live chicken hen farm', 'rooster farm'], ('chicken', 'hen', 'rooster', 'poultry'), ('barbecu', 'grill', 'skewer', 'cook', 'fried', 'recipe', 'soup', 'salad', 'dish', 'kitchen', 'roast', 'meat', 'nugget', 'wing', 'plate')),
    ('rain', ['rain', 'raindrops', 'rainy weather'], ('rain', 'raindrops', 'raining', 'rainfall', 'umbrella rain'), ('brain', 'train', 'drain')),
    ('snow', ['snow', 'snowing', 'snowflakes winter'], ('snow', 'snowing', 'snowfall', 'winter', 'snowy'), ('snowman',)),
    ('ice_cream', ['ice cream', 'ice cream cone'], ('ice cream', 'gelato', 'scoop', 'cone'), ()),
    ('fishing', ['fishing', 'fishing rod lake'], ('fishing', 'angler', 'fisherman', 'fishing rod'), ()),
    ('chocolate', ['chocolate', 'melting chocolate'], ('chocolate', 'cocoa'), ()),
    # U4
    ('tea', ['pouring tea', 'cup of tea', 'tea'], ('tea', 'teapot', 'teacup'), ('steak', 'teacher', 'steam engine', 'team')),
    ('motorcycle', ['motorcycle', 'motorbike riding'], ('motorcycle', 'motorbike', 'chopper', 'biker'), ('bicycle',)),
    ('truck', ['truck highway', 'pickup truck'], ('truck', 'pickup', 'semi', 'lorry'), ('food truck sign',)),
    ('rabbit', ['rabbit eating grass', 'wild rabbit'], ('rabbit', 'bunny', 'hare'), ()),
    ('family', ['happy family', 'family together'], ('family', 'parents', 'mother and father'), ()),
    ('friends', ['friends laughing', 'two friends'], ('friends', 'friendship', 'laughing together'), ()),
    ('video_game', ['video game', 'playing video game'], ('video game', 'gaming', 'controller', 'gamepad', 'console'), ()),
    ('robot', ['humanoid robot laboratory', 'robot'], ('robot', 'robotics', 'android'), ('vacuum', 'cleaner')),
    # U5
    ('football', ['american football game', 'football field'], ('football',), ('soccer fans only', 'cheering')),
    ('city', ['city skyline', 'city street'], ('city', 'skyscrapers', 'downtown', 'urban', 'metropolis'), ()),
    ('countryside', ['countryside', 'green farmland hills'], ('countryside', 'meadow', 'farmland', 'hills', 'rural', 'village', 'pasture'), ()),
    ('panda', ['giant panda bamboo', 'panda eating'], ('panda',), ('toy', 'plush', 'doll', 'costume', 'girl gets')),
    ('sheep', ['sheep', 'flock of sheep', 'lamb'], ('sheep', 'lamb', 'flock', 'ewe', 'ram'), ()),
    ('cow', ['dairy cow grazing', 'cow pasture'], ('cow', 'cows', 'cattle', 'dairy', 'calf'), ('water buffalo', 'buffalo')),
    ('pig', ['pig farm domestic pig', 'pigs mud'], ('pig', 'piglet', 'swine', 'hog', 'boar'), ('guinea pig', 'pigeon')),
    ('duck', ['duck swimming', 'ducks pond'], ('duck', 'ducks', 'duckling', 'mallard'), ()),
    ('goat', ['goat', 'goats farm'], ('goat', 'goats', 'billy goat'), ()),
    ('speak', ['people talking', 'conversation'], ('talking', 'speaking', 'conversation', 'chatting', 'dialogue'), ()),
    # U6
    ('sun', ['bright sun sky', 'sunshine clouds'], ('sun', 'sunshine', 'sunlight', 'sunrise', 'sunset'), ()),
    ('butterfly', ['butterfly', 'butterfly flower'], ('butterfly', 'butterflies', 'monarch'), ()),
    ('volleyball', ['volleyball', 'beach volleyball'], ('volleyball',), ()),
    ('tennis', ['tennis', 'playing tennis'], ('tennis',), ()),
    ('baseball', ['baseball game pitch', 'baseball'], ('baseball',), ('hat', 'cap', 'sunglasses')),
    ('golf', ['golf', 'playing golf'], ('golf', 'golfer'), ()),
    ('hockey', ['ice hockey', 'hockey'], ('hockey',), ()),
    ('beach', ['sunny beach', 'ocean waves beach'], ('beach', 'sand', 'shore', 'coast', 'ocean waves'), ()),
    ('park', ['green park', 'walking park'], ('park', 'trees', 'pathway'), ('parking', 'water park', 'seagull', 'skate')),
    ('airport', ['airport', 'airport terminal'], ('airport', 'runway', 'terminal', 'boarding'), ()),
    ('restaurant', ['restaurant', 'dining restaurant'], ('restaurant', 'dining', 'cafe table', 'waiter'), ('menu', 'bar')),
    ('coffee_shop', ['coffee shop', 'cafe barista'], ('coffee shop', 'cafe', 'barista', 'espresso'), ()),
    ('school', ['classroom', 'students school', 'teacher'], ('school', 'classroom', 'students', 'teacher', 'studying'), ('bing', 'commercial', 'promo', 'microsoft')),
    ('work', ['working laptop', 'office'], ('working', 'office', 'desk', 'typing', 'laptop'), ()),
    # U7
    ('birthday', ['birthday cake candles', 'happy birthday cake'], ('birthday', 'cake', 'candles'), ()),
    ('camera', ['camera photography', 'taking photo'], ('camera', 'dslr', 'photographer', 'lens'), ('security camera', 'cctv')),
    ('selfie', ['selfie', 'taking selfie'], ('selfie',), ()),
    ('bread', ['bread', 'bakery bread', 'toast'], ('bread', 'loaf', 'bakery', 'toast', 'baguette'), ()),
    ('cake', ['cake', 'chocolate cake'], ('cake', 'pastry', 'cupcake', 'frosting'), ('wikipedia',)),
    ('hamburger', ['hamburger', 'cheeseburger', 'burger'], ('hamburger', 'burger', 'cheeseburger'), ()),
    ('gift', ['gift', 'christmas gift', 'present'], ('gift', 'present', 'ribbon', 'wrapping'), ()),
    # U8
    ('mouse', ['mus musculus mouse', 'house mouse'], ('mouse', 'mice', 'rodent', 'musculus'), ('computer mouse', 'mickey', 'laptop')),
    ('bus', ['city bus', 'public bus driving'], ('bus', 'transit', 'coach'), ('business', 'bush', 'busy')),
    ('school_bus', ['yellow school bus', 'school bus'], ('school bus',), ('violator', 'dashcam', 'crash', 'police')),
    ('helicopter', ['helicopter flying', 'helicopter takeoff'], ('helicopter', 'chopper'), ()),
    ('train', ['passenger train', 'railroad train moving'], ('train', 'railway', 'locomotive', 'railroad', 'rail'), ('training', 'workout', 'exercise', 'strain', 'brain', 'jump rope', 'jumping jacks')),
    ('ship', ['cargo ship', 'cruise ship', 'ocean ship'], ('ship', 'cruise', 'vessel', 'ferry', 'freighter'), ('relationship', 'friendship', 'worship', 'spaceship', 'soccer')),
    ('drone', ['flying drone', 'quadcopter'], ('drone', 'quadcopter'), ()),
    ('driver', ['car driver steering', 'driving car'], ('driver', 'driving', 'steering wheel'), ('screwdriver', 'golf driver')),
]

SFX_SPECS = [
    ('airplane', ['airplane flying overhead', 'passenger jet airplane', 'airplane takeoff']),
    ('helicopter', ['helicopter rotor blades', 'helicopter flying']),
    ('train', ['steam train whistle', 'train passing horn', 'train railroad']),
    ('motorcycle', ['motorcycle engine start', 'motorcycle passing rev']),
    ('truck', ['truck horn', 'diesel truck engine']),
    ('bus', ['city bus engine', 'bus door air brake', 'bus passing']),
    ('ship', ['ship horn foghorn', 'boat foghorn']),
    ('cow', ['cow moo', 'cattle moo farm']),
    ('pig', ['pig oink', 'pig grunt']),
    ('goat', ['goat bleat', 'goat sound']),
    ('sheep', ['sheep baa', 'sheep bleat lamb']),
    ('duck', ['duck quack', 'ducks quacking']),
    ('chicken', ['chicken cluck', 'rooster hen clucking']),
    ('elephant', ['elephant trumpet', 'elephant roar']),
    ('mouse', ['mouse squeak', 'rat squeak']),
    ('rain', ['rain storm drops', 'heavy rain', 'rain water']),
    ('ocean', ['ocean waves crashing', 'sea waves beach']),
    ('wind', ['wind blowing breeze', 'strong wind sound']),
    ('coffee', ['coffee pouring cup', 'espresso machine steam']),
    ('cooking', ['frying pan sizzle', 'cooking sizzling']),
    ('eating', ['apple crunch bite', 'crunchy bite eating']),
    ('applause', ['crowd applause clapping', 'hand clapping applause']),
    ('laugh', ['cheerful laugh', 'person laughing']),
    ('basketball', ['basketball bounce dribble', 'basketball hoop bounce']),
    ('tennis', ['tennis ball racket hit', 'ping pong ball hit']),
    ('school_bell', ['school bell ringing', 'classic brass bell ring']),
    ('music', ['acoustic guitar chord strum', 'happy piano melody']),
    ('video_game', ['retro video game coin', '8 bit game jump']),
    ('door', ['wooden door knock', 'door open creak']),
]


def ensure_dirs():
    for d in [VIDEOS_DIR, DISAMBIG_DIR, SOUNDS_DIR, SEARCH_CACHE_DIR, THUMBS_DIR, RAW_DIR, RAW_SFX_DIR, AUDIT_DIR]:
        os.makedirs(d, exist_ok=True)


def http_get(url: str, timeout: int = 12, headers: dict = None) -> bytes:
    h = {'User-Agent': UA}
    if headers:
        h.update(headers)
    req = urllib.request.Request(url, headers=h)
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read()


def cleanup_empty_cache():
    removed = 0
    for p in glob.glob(os.path.join(SEARCH_CACHE_DIR, '*.json')):
        if os.path.getsize(p) <= 10:
            os.remove(p)
            removed += 1
    if removed:
        print(f'Cleaned {removed} empty error cache files.', flush=True)


def load_local_coverr_corpus() -> list:
    cleanup_empty_cache()
    all_cov = {}
    for p in sorted(glob.glob(os.path.join(SEARCH_CACHE_DIR, 'coverr_*.json'))):
        if os.path.getsize(p) < 50:
            continue
        try:
            for h in json.load(open(p, 'r', encoding='utf-8')):
                vid_id = h.get('id') or h.get('objectID')
                if vid_id:
                    all_cov[vid_id] = normalize_coverr(h)
        except Exception:
            continue
    print(f'Loaded local Coverr cache corpus: {len(all_cov)} unique clips.', flush=True)
    return list(all_cov.values())


def search_coverr_network(query: str, max_pages: int = 2) -> list:
    safe_q = re.sub(r'[^a-z0-9]+', '_', query.lower()).strip('_')
    cache_path = os.path.join(SEARCH_CACHE_DIR, f'coverr_{safe_q}_p{max_pages}.json')
    if os.path.exists(cache_path) and os.path.getsize(cache_path) > 50:
        return json.load(open(cache_path, 'r', encoding='utf-8'))

    hits = []
    seen_ids = set()
    had_error = False
    for page in range(max_pages):
        params = urllib.parse.urlencode({'query': query, 'page': page, 'page_size': 25})
        url = f'https://coverr.co/api/videos?{params}'
        try:
            raw = http_get(url, timeout=12).decode('utf-8', 'ignore')
            data = json.loads(raw)
        except Exception as e:
            print(f'  [WARN] Coverr query "{query}" p{page} failed: {e}', flush=True)
            had_error = True
            break
        page_hits = data.get('hits') or []
        if not page_hits:
            break
        for h in page_hits:
            vid_id = h.get('id') or h.get('objectID')
            if not vid_id or vid_id in seen_ids:
                continue
            seen_ids.add(vid_id)
            hits.append(h)
        if len(page_hits) < 25:
            break
        time.sleep(0.5)

    if hits and not had_error:
        with open(cache_path, 'w', encoding='utf-8') as f:
            json.dump(hits, f, ensure_ascii=False)
    return hits


def search_wikimedia_videos(query: str, limit: int = 10) -> list:
    safe_q = re.sub(r'[^a-z0-9]+', '_', query.lower()).strip('_')
    cache_path = os.path.join(SEARCH_CACHE_DIR, f'wm_{safe_q}.json')
    if os.path.exists(cache_path) and os.path.getsize(cache_path) > 20:
        return json.load(open(cache_path, 'r', encoding='utf-8'))

    out = []
    try:
        p = urllib.parse.urlencode({
            'action': 'query', 'format': 'json', 'list': 'search',
            'srnamespace': 6, 'srsearch': f'{query} filetype:video', 'srlimit': limit
        })
        res = json.loads(http_get(f'https://commons.wikimedia.org/w/api.php?{p}', timeout=12).decode('utf-8'))
        titles = [x['title'] for x in res.get('query', {}).get('search', [])]
        if titles:
            p2 = urllib.parse.urlencode({
                'action': 'query', 'format': 'json', 'titles': '|'.join(titles[:8]),
                'prop': 'videoinfo', 'viprop': 'url|mime|size|dimensions'
            })
            vi = json.loads(http_get(f'https://commons.wikimedia.org/w/api.php?{p2}', timeout=12).decode('utf-8'))
            # Single batched imageinfo call for 480px thumbnails
            p3 = urllib.parse.urlencode({
                'action': 'query', 'format': 'json', 'titles': '|'.join(titles[:8]),
                'prop': 'imageinfo', 'iiprop': 'url', 'iiurlwidth': 480
            })
            ii = json.loads(http_get(f'https://commons.wikimedia.org/w/api.php?{p3}', timeout=12).decode('utf-8'))
            thumb_by_pid = {}
            for pid, pg in (ii.get('query', {}).get('pages') or {}).items():
                thumb_by_pid[pid] = ((pg.get('imageinfo') or [{}])[0]).get('thumburl') or ''

            for pid, page in (vi.get('query', {}).get('pages') or {}).items():
                title = page.get('title', '')
                infos = page.get('videoinfo') or []
                if not infos:
                    continue
                info = infos[0]
                dur = float(info.get('duration') or 0)
                w = int(info.get('width') or 0)
                h = int(info.get('height') or 0)
                sz = int(info.get('size') or 0)
                mime = (info.get('mime') or '').lower()
                if dur < 2.5 or w <= h or w < 360 or sz > 25_000_000:
                    continue
                if not ('webm' in mime or 'mp4' in mime or 'ogg' in mime):
                    continue
                blob = f" {title} ".lower()
                if any(bad in blob for bad in CLASSROOM_REJECT):
                    continue
                out.append({
                    'source': 'wikimedia',
                    'id': f"wm_{page.get('pageid')}",
                    'title': title.replace('File:', '').rsplit('.', 1)[0],
                    'description': title,
                    'tags': [],
                    'duration': dur,
                    'width': w,
                    'height': h,
                    'video_url': info.get('url'),
                    'thumbnail': thumb_by_pid.get(pid, ''),
                    'license_url': info.get('descriptionurl') or 'https://commons.wikimedia.org',
                    'is_premium': False,
                    'is_vertical': False,
                    'is_ai_generated': False,
                })
        time.sleep(0.25)
    except Exception as e:
        print(f'  [WARN] Wikimedia video search "{query}" failed: {e}', flush=True)

    if out:
        with open(cache_path, 'w', encoding='utf-8') as f:
            json.dump(out, f, ensure_ascii=False)
    return out


def blob_of(item: dict) -> str:
    tags = item.get('tags') or []
    return f" {item.get('title') or ''} {item.get('description') or ''} {' '.join(tags)} ".lower()


def word_hit(blob: str, term: str) -> bool:
    t = term.lower().strip()
    if ' ' in t or t.endswith(' '):
        return t in blob
    return re.search(rf'\b{re.escape(t)}s?\b', blob) is not None


def score_video_candidate(item: dict, must_any: tuple, extra_reject: tuple, queries: list, allow_ai: bool = False) -> float:
    if item.get('is_premium'):
        return -9999.0
    if item.get('is_vertical'):
        return -9999.0
    if item.get('is_ai_generated') and not allow_ai:
        return -5000.0
    dur = float(item.get('duration') or 0)
    if dur < 3.0:
        return -9999.0

    blob = blob_of(item)
    for bad in CLASSROOM_REJECT:
        if bad in blob:
            return -9999.0
    for bad in extra_reject:
        if bad.lower() in blob:
            return -9999.0

    if must_any and not any(word_hit(blob, w) for w in must_any):
        return -2000.0

    title = (item.get('title') or '').lower()
    desc = (item.get('description') or '').lower()
    score = 0.0
    for w in must_any:
        if word_hit(title, w):
            score += 45.0
        elif word_hit(desc, w):
            score += 18.0
    for q in queries:
        for tok in q.lower().split():
            if len(tok) >= 3 and word_hit(title, tok):
                score += 10.0

    w = int(item.get('width') or 1280)
    h = int(item.get('height') or 720)
    if h > 0 and 1.2 <= (w / h) <= 2.1:
        score += 10.0
    if 4.0 <= dur <= 25.0:
        score += 8.0
    if item.get('source') == 'coverr':
        score += 15.0
    score += min(10.0, math.log1p(item.get('downloads') or 0))
    if item.get('is_ai_generated'):
        score -= 30.0
    return score


def normalize_coverr(h: dict) -> dict:
    bf = h.get('base_filename') or ''
    return {
        'source': 'coverr',
        'id': f"cov_{h.get('id') or h.get('objectID')}",
        'coverr_id': h.get('id') or h.get('objectID'),
        'base_filename': bf,
        'title': (h.get('title') or '').strip(),
        'description': (h.get('description') or '').strip(),
        'tags': h.get('tags') or [],
        'duration': float(h.get('duration') or 0),
        'width': int(h.get('max_width') or 1280),
        'height': int(h.get('max_height') or 720),
        'video_url_720': f'https://cdn.coverr.co/videos/{bf}/720p.mp4' if bf else '',
        'video_url_360': f'https://cdn.coverr.co/videos/{bf}/360p.mp4' if bf else '',
        'thumbnail': h.get('thumbnail') or (f'https://cdn.coverr.co/videos/{bf}/thumbnail?width=640' if bf else ''),
        'license_url': f"https://coverr.co/videos/{h.get('slug')}" if h.get('slug') else 'https://coverr.co/license',
        'is_premium': bool(h.get('is_premium')),
        'is_vertical': bool(h.get('is_vertical')),
        'is_ai_generated': bool(h.get('is_ai_generated')),
        'downloads': h.get('downloads') or 0,
    }


def download_thumb(item: dict) -> str:
    url = item.get('thumbnail') or ''
    if not url:
        return ''
    out = os.path.join(THUMBS_DIR, f"{item['id']}.jpg")
    if os.path.exists(out) and os.path.getsize(out) > 1500:
        return out
    try:
        data = http_get(url, timeout=10)
        if len(data) > 1000:
            with open(out, 'wb') as f:
                f.write(data)
            return out
    except Exception:
        return ''
    return ''


def make_contact_sheet(entries: list, out_path: str, title: str, cols: int = 4):
    if not entries:
        return
    cw, ch = 280, 210
    lh = 36
    rows = max(1, math.ceil(len(entries) / cols))
    hdr = 42
    canvas = Image.new('RGB', (cols * cw + (cols + 1) * 10, hdr + rows * (ch + lh + 10) + 10), (247, 245, 240))
    draw = ImageDraw.Draw(canvas)
    try:
        font_hdr = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 18)
        font_lbl = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 12)
    except Exception:
        font_hdr = ImageFont.load_default()
        font_lbl = ImageFont.load_default()

    draw.rectangle([0, 0, canvas.width, hdr], fill=(11, 43, 23))
    draw.text((14, 11), title, fill=(242, 231, 203), font=font_hdr)

    for idx, (lbl, img_path) in enumerate(entries):
        r = idx // cols
        c = idx % cols
        x0 = 10 + c * (cw + 10)
        y0 = hdr + 10 + r * (ch + lh + 10)
        draw.rectangle([x0, y0, x0 + cw, y0 + ch + lh], fill=(255, 255, 255), outline=(200, 195, 185))
        if img_path and os.path.exists(img_path):
            try:
                with Image.open(img_path) as im:
                    im = im.convert('RGB')
                    iw, ih = im.size
                    scale = max(cw / iw, ch / ih)
                    nw, nh = int(round(iw * scale)), int(round(ih * scale))
                    im = im.resize((nw, nh), Image.Resampling.LANCZOS)
                    left = max(0, (nw - cw) // 2)
                    top = max(0, (nh - ch) // 2)
                    im = im.crop((left, top, left + cw, top + ch))
                    canvas.paste(im, (x0, y0))
            except Exception:
                draw.rectangle([x0, y0, x0 + cw, y0 + ch], fill=(220, 215, 205))
        else:
            draw.rectangle([x0, y0, x0 + cw, y0 + ch], fill=(220, 215, 205))

        lines = [lbl[:40], lbl[40:80]] if len(lbl) > 40 else [lbl]
        for li, line in enumerate(lines):
            draw.text((x0 + 6, y0 + ch + 4 + li * 14), line, fill=(24, 32, 28), font=font_lbl)

    canvas.save(out_path, 'JPEG', quality=84)


def run_discover(offline_coverr: bool = True):
    ensure_dirs()
    corpus = load_local_coverr_corpus()
    catalog = {'reels': {}, 'singles': {}}
    all_thumb_items = []

    print('=== DISCOVER: 24 Disambiguation Reels (local Coverr corpus + Wikimedia fallback) ===', flush=True)
    for cat, label, target_shots, queries, must_any, extra_reject in REEL_SPECS:
        pool = {}
        # Score from existing query-specific cache files first to preserve query tag provenance
        for q in queries:
            safe_q = re.sub(r'[^a-z0-9]+', '_', q.lower()).strip('_')
            cp = os.path.join(SEARCH_CACHE_DIR, f'coverr_{safe_q}_p2.json')
            raw_list = []
            if os.path.exists(cp) and os.path.getsize(cp) > 50:
                raw_list = json.load(open(cp, 'r', encoding='utf-8'))
            elif not offline_coverr:
                raw_list = search_coverr_network(q, max_pages=2)
            for raw in raw_list:
                item = normalize_coverr(raw)
                sc = score_video_candidate(item, must_any, extra_reject, queries, allow_ai=False)
                if sc > 0:
                    it_copy = dict(item)
                    it_copy['_score'] = sc
                    it_copy['_query'] = q
                    prev = pool.get(it_copy['id'])
                    if not prev or sc > prev['_score']:
                        pool[it_copy['id']] = it_copy

        # Also sweep the whole 2,914-clip corpus for diverse title matches (especially vehicle types & diverse people)
        for item in corpus:
            sc = score_video_candidate(item, must_any, extra_reject, queries, allow_ai=False)
            if sc >= 35.0:
                it_copy = dict(item)
                it_copy['_score'] = sc
                title_l = it_copy['title'].lower()
                matched_q = next((q for q in queries if any(t in title_l for t in q.lower().split() if len(t) > 2)), queries[0])
                it_copy['_query'] = matched_q
                prev = pool.get(it_copy['id'])
                if not prev or sc > prev['_score']:
                    pool[it_copy['id']] = it_copy

        if cat == 'vehicle':
            # Force distinct vehicle types in vehicle reel: car, bus/tram, train, airplane/ship
            type_buckets = [
                ('car', ('car', 'sedan', 'driving', 'taxi')),
                ('bus', ('bus', 'tram', 'coach', 'transit')),
                ('train', ('train', 'rail', 'locomotive', 'subway')),
                ('air_sea', ('airplane', 'plane', 'aircraft', 'ship', 'ferry', 'boat')),
            ]
            ranked = []
            used_ids = set()
            for bname, bwords in type_buckets:
                b_cands = [
                    c for c in pool.values()
                    if c['id'] not in used_ids and any(word_hit(blob_of(c), bw) for bw in bwords)
                ]
                b_cands.sort(key=lambda x: x['_score'], reverse=True)
                for bc in b_cands[:4]:
                    bc['_query'] = bname
                    ranked.append(bc)
                    used_ids.add(bc['id'])
            ranked = ranked[:16]
        else:
            ranked = sorted(pool.values(), key=lambda x: x['_score'], reverse=True)[:16]

        catalog['reels'][cat] = {'label': label, 'target_shots': target_shots, 'candidates': ranked}
        all_thumb_items.extend(ranked)
        print(f'  REEL {cat:10s}: {len(ranked):2d} candidates (need {target_shots})', flush=True)

    print('=== DISCOVER: Single-Concept Clips (2,914-clip Coverr corpus + Wikimedia Commons) ===', flush=True)
    for key, queries, must_any, extra_reject in SINGLE_SPECS:
        pool = {}
        # Check entire local Coverr corpus first
        for item in corpus:
            sc = score_video_candidate(item, must_any, extra_reject, queries, allow_ai=False)
            if sc > 0:
                it_copy = dict(item)
                it_copy['_score'] = sc
                it_copy['_query'] = queries[0]
                pool[it_copy['id']] = it_copy

        # Also query Wikimedia Commons when local Coverr has fewer than 2 strong hits (or for animals/aircraft/bus)
        strong = [c for c in pool.values() if c['_score'] >= 45.0]
        if len(strong) < 2 or key in ('airplane', 'elephant', 'chicken', 'rabbit', 'panda', 'cow', 'pig', 'helicopter', 'school_bus', 'bus', 'train', 'ship', 'birthday', 'robot'):
            for wm in search_wikimedia_videos(queries[0], limit=10):
                sc = score_video_candidate(wm, must_any, extra_reject, queries, allow_ai=False)
                if sc > 0 and wm['id'] not in pool:
                    wm['_score'] = sc + 8.0
                    wm['_query'] = 'wikimedia'
                    pool[wm['id']] = wm

        # Only pick high-confidence matches (score >= 40 means at least a direct title/desc hit)
        ranked = [c for c in sorted(pool.values(), key=lambda x: x['_score'], reverse=True) if c['_score'] >= 40.0][:4]
        catalog['singles'][key] = {'candidates': ranked}
        all_thumb_items.extend(ranked[:2])
        status = f"{len(ranked)} hits (top [{ranked[0]['source']}]: {ranked[0]['title'][:36]})" if ranked else 'NONE (keep crisp static photo)'
        print(f'  SINGLE {key:14s}: {status}', flush=True)

    uniq_items = list({it['id']: it for it in all_thumb_items if it.get('thumbnail')}.values())
    print(f'Downloading {len(uniq_items)} candidate thumbnails (parallel CDN)...', flush=True)
    with concurrent.futures.ThreadPoolExecutor(8) as ex:
        list(ex.map(download_thumb, uniq_items))

    with open(CATALOG_JSON, 'w', encoding='utf-8') as f:
        json.dump(catalog, f, indent=2, ensure_ascii=False)

    for cat, meta in catalog['reels'].items():
        entries = []
        for idx, c in enumerate(meta['candidates']):
            tp = os.path.join(THUMBS_DIR, f"{c['id']}.jpg")
            qtag = c.get('_query', '')[:12]
            entries.append((f"[{idx}] ({qtag}) {c['title']}", tp))
        make_contact_sheet(entries, os.path.join(AUDIT_DIR, f'cand_reel_{cat}.jpg'), f"REEL CANDIDATES: {meta['label']} (pick {meta['target_shots']})", cols=4)

    single_entries = []
    for key, _, _, _ in SINGLE_SPECS:
        cands = catalog['singles'][key]['candidates']
        for ci in range(min(2, len(cands))):
            c = cands[ci]
            tp = os.path.join(THUMBS_DIR, f"{c['id']}.jpg")
            single_entries.append((f"{key} [{ci}]({c['source'][:3]}): {c['title']}", tp))
    for i in range(0, len(single_entries), 16):
        chunk = single_entries[i:i + 16]
        make_contact_sheet(chunk, os.path.join(AUDIT_DIR, f'cand_singles_{i // 16 + 1}.jpg'), f'SINGLE CLIPS CANDIDATES ({i // 16 + 1})', cols=4)

    picks = {'reels': {}, 'singles': {}}
    for cat, meta in catalog['reels'].items():
        cands = meta['candidates']
        n = meta['target_shots']
        chosen = []
        used_titles = set()
        used_queries = set()
        for idx, c in enumerate(cands):
            if len(chosen) >= n:
                break
            q = c.get('_query', '')
            tnorm = c['title'].lower()[:24]
            if q not in used_queries and tnorm not in used_titles:
                chosen.append(idx)
                used_queries.add(q)
                used_titles.add(tnorm)
        for idx, c in enumerate(cands):
            if len(chosen) >= n:
                break
            tnorm = c['title'].lower()[:24]
            if idx not in chosen and tnorm not in used_titles:
                chosen.append(idx)
                used_titles.add(tnorm)
        picks['reels'][cat] = chosen

    for key, _, _, _ in SINGLE_SPECS:
        if catalog['singles'][key]['candidates']:
            picks['singles'][key] = 0
        else:
            picks['singles'][key] = None

    with open(PICKS_JSON, 'w', encoding='utf-8') as f:
        json.dump(picks, f, indent=2)
    print(f'Wrote {PICKS_JSON} ({sum(1 for v in picks["singles"].values() if v is not None)}/{len(SINGLE_SPECS)} singles matched) and {AUDIT_DIR}/cand_*.jpg', flush=True)


def download_video_file(item: dict) -> str:
    raw_path = os.path.join(RAW_DIR, f"{item['id']}.mp4")
    if os.path.exists(raw_path) and os.path.getsize(raw_path) > 15000:
        return raw_path

    urls = []
    if item.get('source') == 'coverr':
        if item.get('video_url_720'):
            urls.append(item['video_url_720'])
        if item.get('video_url_360'):
            urls.append(item['video_url_360'])
    elif item.get('video_url'):
        urls.append(item['video_url'])

    for u in urls:
        tmp = raw_path + '.part'
        try:
            req = urllib.request.Request(u, headers={'User-Agent': UA})
            with urllib.request.urlopen(req, timeout=30) as resp:
                head = resp.read(512)
                if item.get('source') == 'coverr' and b'ftyp' not in head[:64]:
                    continue
                with open(tmp, 'wb') as f:
                    f.write(head)
                    while True:
                        chunk = resp.read(65536)
                        if not chunk:
                            break
                        f.write(chunk)
            if os.path.getsize(tmp) > 15000:
                if u.lower().endswith('.webm') or u.lower().endswith('.ogv'):
                    webm_tmp = raw_path + '.src'
                    os.replace(tmp, webm_tmp)
                    subprocess.run([
                        'ffmpeg', '-y', '-i', webm_tmp, '-t', '8', '-c:v', 'libx264',
                        '-pix_fmt', 'yuv420p', '-crf', '22', '-an', raw_path
                    ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
                    os.remove(webm_tmp)
                else:
                    os.replace(tmp, raw_path)
                return raw_path
        except Exception as e:
            print(f"  [WARN] Failed downloading {u}: {e}", flush=True)
            if os.path.exists(tmp):
                os.remove(tmp)
    return ''


def transcode_single_clip(raw_path: str, out_mp4: str, dur_src: float):
    ss = 1.0 if dur_src >= 5.2 else 0.2
    seg_dur = min(3.8, max(2.8, dur_src - ss - 0.1))
    cmd = [
        'ffmpeg', '-y', '-ss', f'{ss:.2f}', '-i', raw_path, '-t', f'{seg_dur:.2f}',
        '-vf', 'scale=480:360:force_original_aspect_ratio=increase,crop=480:360,fps=24',
        '-c:v', 'libx264', '-profile:v', 'baseline', '-level', '3.0',
        '-pix_fmt', 'yuv420p', '-crf', '28', '-an', '-movflags', '+faststart', out_mp4
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def transcode_reel_and_stills(shot_items_and_paths: list, cat: str, label: str):
    tmp_segs = []
    shots_meta = []
    for idx, (item, raw_path) in enumerate(shot_items_and_paths, start=1):
        dur_src = float(item.get('duration') or 6.0)
        ss = 1.0 if dur_src >= 4.0 else 0.0
        seg_mp4 = os.path.join(RAW_DIR, f'_seg_{cat}_{idx}.mp4')
        cmd_seg = [
            'ffmpeg', '-y', '-ss', f'{ss:.2f}', '-i', raw_path, '-t', '1.50',
            '-vf', 'scale=480:360:force_original_aspect_ratio=increase,crop=480:360,fps=24',
            '-c:v', 'libx264', '-profile:v', 'baseline', '-level', '3.0',
            '-pix_fmt', 'yuv420p', '-crf', '24', '-an', seg_mp4
        ]
        subprocess.run(cmd_seg, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        tmp_segs.append(seg_mp4)

        still_name = f'{cat}_{idx}.webp'
        still_path = os.path.join(DISAMBIG_DIR, still_name)
        frame_tmp = os.path.join(RAW_DIR, f'_frm_{cat}_{idx}.jpg')
        subprocess.run([
            'ffmpeg', '-y', '-ss', f'{ss + 0.65:.2f}', '-i', raw_path, '-frames:v', '1',
            '-vf', 'scale=480:360:force_original_aspect_ratio=increase,crop=480:360',
            frame_tmp
        ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        with Image.open(frame_tmp) as im:
            im.convert('RGB').save(still_path, 'WEBP', quality=80, method=6)
        os.remove(frame_tmp)

        shots_meta.append({
            'src': f'media/photos/disambig/{still_name}',
            'alt': item.get('title') or f'{label} example {idx}',
            'caption': (item.get('title') or f'{label} #{idx}')[:60],
            'source_id': item.get('id'),
            'license_url': item.get('license_url'),
        })

    concat_list = os.path.join(RAW_DIR, f'_concat_{cat}.txt')
    with open(concat_list, 'w') as f:
        for s in tmp_segs:
            f.write(f"file '{s}'\n")

    out_reel = os.path.join(VIDEOS_DIR, f'{cat}_reel.mp4')
    subprocess.run([
        'ffmpeg', '-y', '-f', 'concat', '-safe', '0', '-i', concat_list,
        '-c:v', 'libx264', '-profile:v', 'baseline', '-level', '3.0',
        '-pix_fmt', 'yuv420p', '-crf', '28', '-an', '-movflags', '+faststart', out_reel
    ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

    for s in tmp_segs:
        if os.path.exists(s):
            os.remove(s)
    if os.path.exists(concat_list):
        os.remove(concat_list)
    return out_reel, shots_meta


SFX_REJECT = ('speech', 'talking', 'voiceover', 'narrator', 'music box only', 'synth pad', 'ambience 1 hour', 'rain noise static', 'white noise')


def openverse_sfx_search(query: str) -> list:
    params = urllib.parse.urlencode({'q': query, 'license': 'cc0,pdm,by', 'page_size': 15})
    url = f'https://api.openverse.org/v1/audio/?{params}'
    for attempt in range(2):
        try:
            raw = http_get(url, timeout=12).decode('utf-8', 'ignore')
            return json.loads(raw).get('results') or []
        except urllib.error.HTTPError as e:
            if e.code in (403, 429) and attempt == 0:
                time.sleep(3.5)
                continue
            print(f'  [WARN] Openverse SFX "{query}" HTTP {e.code}', flush=True)
            return []
        except Exception as e:
            print(f'  [WARN] Openverse SFX "{query}" err: {e}', flush=True)
            return []
    return []


def score_sfx_item(item: dict) -> float:
    u = (item.get('url') or '').lower()
    if not u.endswith('.mp3'):
        return -1000.0
    dur = float(item.get('duration') or 0)
    if dur < 300 or dur > 60000:
        return -1000.0
    title = (item.get('title') or '').lower()
    tags = ' '.join(t.get('name', '') if isinstance(t, dict) else str(t) for t in (item.get('tags') or [])).lower()
    blob = f'{title} {tags}'
    if any(b in blob for b in SFX_REJECT):
        return -500.0
    sc = 0.0
    if item.get('license') in ('cc0', 'pdm'):
        sc += 25.0
    else:
        sc += 10.0
    if 800 <= dur <= 8000:
        sc += 20.0
    elif dur <= 20000:
        sc += 10.0
    if 'freesound' in u:
        sc += 15.0
    return sc


def measure_volume(mp3_path: str):
    res = subprocess.run(
        ['ffmpeg', '-i', mp3_path, '-af', 'volumedetect', '-f', 'null', '-'],
        capture_output=True, text=True
    )
    mean_v, max_v = -99.0, -99.0
    for ln in res.stderr.splitlines():
        m1 = re.search(r'mean_volume:\s*([-\d.]+)\s*dB', ln)
        m2 = re.search(r'max_volume:\s*([-\d.]+)\s*dB', ln)
        if m1:
            mean_v = float(m1.group(1))
        if m2:
            max_v = float(m2.group(1))
    return mean_v, max_v


def fetch_and_normalize_sfx(key: str, queries: list):
    out_mp3 = os.path.join(SOUNDS_DIR, f'{key}.mp3')
    if os.path.exists(out_mp3) and os.path.getsize(out_mp3) >= 4000:
        mv, mx = measure_volume(out_mp3)
        if mv > -32.0 and mx > -14.0:
            return {'key': key, 'status': 'cached', 'mean_db': mv, 'max_db': mx, 'size': os.path.getsize(out_mp3)}

    candidates = []
    for q in queries:
        results = openverse_sfx_search(q)
        for r in results:
            sc = score_sfx_item(r)
            if sc > 0:
                r['_sc'] = sc
                candidates.append(r)
        time.sleep(0.65)
        if len(candidates) >= 6:
            break

    candidates.sort(key=lambda x: x['_sc'], reverse=True)
    for idx, c in enumerate(candidates[:4]):
        u = c['url']
        raw_p = os.path.join(RAW_SFX_DIR, f'{key}_{idx}.mp3')
        try:
            data = http_get(u, timeout=15)
            if len(data) < 2000:
                continue
            with open(raw_p, 'wb') as f:
                f.write(data)
            subprocess.run([
                'ffmpeg', '-y', '-i', raw_p,
                '-af', 'silenceremove=start_periods=1:start_silence=0.1:start_threshold=-42dB,atrim=duration=2.7,loudnorm=I=-16:TP=-1.5:LRA=11',
                '-ac', '1', '-b:a', '64k', out_mp3
            ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            if os.path.exists(out_mp3) and os.path.getsize(out_mp3) >= 3500:
                mv, mx = measure_volume(out_mp3)
                if mv > -32.0 and mx > -14.0:
                    return {
                        'key': key,
                        'title': c.get('title'),
                        'url': u,
                        'foreign_landing_url': c.get('foreign_landing_url'),
                        'creator': c.get('creator') or 'Openverse contributor',
                        'license': c.get('license'),
                        'mean_db': mv,
                        'max_db': mx,
                        'size': os.path.getsize(out_mp3)
                    }
        except Exception:
            continue

    try:
        p = urllib.parse.urlencode({
            'action': 'query', 'format': 'json', 'list': 'search',
            'srnamespace': 6, 'srsearch': f'{queries[0]} filetype:audio', 'srlimit': 6
        })
        res = json.loads(http_get(f'https://commons.wikimedia.org/w/api.php?{p}', timeout=12).decode('utf-8'))
        titles = [x['title'] for x in res.get('query', {}).get('search', [])]
        if titles:
            p2 = urllib.parse.urlencode({
                'action': 'query', 'format': 'json', 'titles': '|'.join(titles[:4]),
                'prop': 'imageinfo', 'iiprop': 'url|mime|size'
            })
            ii = json.loads(http_get(f'https://commons.wikimedia.org/w/api.php?{p2}', timeout=12).decode('utf-8'))
            for pg in (ii.get('query', {}).get('pages') or {}).values():
                info = (pg.get('imageinfo') or [{}])[0]
                u = info.get('url') or ''
                sz = int(info.get('size') or 0)
                if not u or sz > 8_000_000:
                    continue
                raw_p = os.path.join(RAW_SFX_DIR, f'{key}_wm.audio')
                with open(raw_p, 'wb') as f:
                    f.write(http_get(u, timeout=15))
                subprocess.run([
                    'ffmpeg', '-y', '-i', raw_p,
                    '-af', 'silenceremove=start_periods=1:start_silence=0.1:start_threshold=-42dB,atrim=duration=2.7,loudnorm=I=-16:TP=-1.5:LRA=11',
                    '-ac', '1', '-b:a', '64k', out_mp3
                ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
                mv, mx = measure_volume(out_mp3)
                if os.path.getsize(out_mp3) >= 3500 and mv > -32.0 and mx > -14.0:
                    return {
                        'key': key,
                        'title': pg.get('title', '').replace('File:', ''),
                        'url': u,
                        'license': 'Wikimedia Commons',
                        'mean_db': mv,
                        'max_db': mx,
                        'size': os.path.getsize(out_mp3)
                    }
    except Exception as e:
        print(f'  [WARN] Wikimedia audio fallback for {key}: {e}', flush=True)
    return None


def generate_final_audit_sheets(provenance: dict):
    for p in glob.glob(os.path.join(AUDIT_DIR, 'final_*.jpg')):
        os.remove(p)

    reel_entries = []
    for cat, meta in sorted(provenance['reels'].items()):
        for idx, sh in enumerate(meta['shots'], start=1):
            reel_entries.append((f"{cat} #{idx}: {sh['alt']}", os.path.join(REPO_BASE, sh['src'])))
    for i in range(0, len(reel_entries), 16):
        make_contact_sheet(
            reel_entries[i:i + 16],
            os.path.join(AUDIT_DIR, f'final_reels_{i // 16 + 1}.jpg'),
            f'FINAL DISAMBIGUATION SHOTS ({i // 16 + 1})',
            cols=4
        )

    single_entries = []
    for key, meta in sorted(provenance['singles'].items()):
        mp4 = os.path.join(REPO_BASE, meta['video'])
        frm = os.path.join(RAW_DIR, f'_audit_{key}.jpg')
        subprocess.run([
            'ffmpeg', '-y', '-ss', '1.0', '-i', mp4, '-frames:v', '1', frm
        ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        single_entries.append((f"{key}: {meta['title']}", frm))
    for i in range(0, len(single_entries), 16):
        make_contact_sheet(
            single_entries[i:i + 16],
            os.path.join(AUDIT_DIR, f'final_singles_{i // 16 + 1}.jpg'),
            f'FINAL SINGLE CLIPS ({i // 16 + 1})',
            cols=4
        )


def run_build(skip_sfx: bool = False):
    ensure_dirs()
    if not os.path.exists(CATALOG_JSON) or not os.path.exists(PICKS_JSON):
        raise SystemExit('Run `discover` first so catalog.json and picks.json exist.')

    catalog = json.load(open(CATALOG_JSON, 'r', encoding='utf-8'))
    picks = json.load(open(PICKS_JSON, 'r', encoding='utf-8'))
    provenance = {'reels': {}, 'singles': {}, 'sounds': {}}
    if os.path.exists(PROVENANCE_JSON):
        old_p = json.load(open(PROVENANCE_JSON, 'r', encoding='utf-8'))
        provenance['sounds'] = old_p.get('sounds') or {}

    print('=== BUILD: 24 Disambiguation Reels ===', flush=True)
    for cat, label, target_shots, _, _, _ in REEL_SPECS:
        cands = catalog['reels'][cat]['candidates']
        chosen_idxs = picks['reels'].get(cat, list(range(min(target_shots, len(cands)))))
        shot_pairs = []
        tried = set()
        for ci in list(chosen_idxs) + list(range(len(cands))):
            if len(shot_pairs) >= len(chosen_idxs):
                break
            if ci in tried or ci >= len(cands):
                continue
            tried.add(ci)
            item = cands[ci]
            raw_p = download_video_file(item)
            if raw_p:
                shot_pairs.append((item, raw_p))
        if not shot_pairs:
            print(f'  [ERR] No shots downloaded for reel {cat}', flush=True)
            continue
        out_reel, shots_meta = transcode_reel_and_stills(shot_pairs, cat, label)
        provenance['reels'][cat] = {
            'label': label,
            'video': f'media/videos/{cat}_reel.mp4',
            'size_bytes': os.path.getsize(out_reel),
            'shots': shots_meta
        }
        print(f"  REEL {cat:10s} -> {len(shots_meta)} shots, {os.path.getsize(out_reel) // 1024} KB", flush=True)

    # Remove stale single MP4s if picks dropped them
    kept_single_files = {f'{k}.mp4' for k, v in picks['singles'].items() if v is not None}
    for fn in os.listdir(VIDEOS_DIR):
        if fn.endswith('.mp4') and not fn.endswith('_reel.mp4') and fn not in kept_single_files:
            os.remove(os.path.join(VIDEOS_DIR, fn))

    print('=== BUILD: Single-Concept Video Clips ===', flush=True)
    for key, _, _, _ in SINGLE_SPECS:
        idx = picks['singles'].get(key)
        cands = catalog['singles'].get(key, {}).get('candidates') or []
        if idx is None or not cands:
            continue
        out_mp4 = os.path.join(VIDEOS_DIR, f'{key}.mp4')
        order = [idx] + [i for i in range(len(cands)) if i != idx]
        chosen_item = None
        for ci in order:
            if ci >= len(cands):
                continue
            item = cands[ci]
            raw_p = download_video_file(item)
            if raw_p:
                try:
                    transcode_single_clip(raw_p, out_mp4, float(item.get('duration') or 6.0))
                    chosen_item = item
                    break
                except Exception as e:
                    print(f'  [WARN] Transcode {key} failed: {e}', flush=True)
        if chosen_item and os.path.exists(out_mp4):
            provenance['singles'][key] = {
                'video': f'media/videos/{key}.mp4',
                'title': chosen_item.get('title'),
                'source': chosen_item.get('source'),
                'source_id': chosen_item.get('id'),
                'license_url': chosen_item.get('license_url'),
                'size_bytes': os.path.getsize(out_mp4)
            }
            print(f"  SINGLE {key:14s} -> {os.path.getsize(out_mp4) // 1024} KB ({chosen_item['title'][:35]})", flush=True)

    if not skip_sfx:
        print('=== BUILD: Realistic Sound Effects (Openverse + Wikimedia Fallback) ===', flush=True)
        for key, queries in SFX_SPECS:
            res = fetch_and_normalize_sfx(key, queries)
            if res:
                provenance['sounds'][key] = res
                print(f"  SFX {key:14s} -> {res.get('size', 0) // 1024} KB (mean {res.get('mean_db'):.1f} dB, max {res.get('max_db'):.1f} dB)", flush=True)
            else:
                print(f"  [WARN] SFX {key:14s} -> MISSING", flush=True)

    with open(PROVENANCE_JSON, 'w', encoding='utf-8') as f:
        json.dump(provenance, f, indent=2, ensure_ascii=False)

    print('Generating final visual audit contact sheets...', flush=True)
    generate_final_audit_sheets(provenance)
    print(f"DONE! Built {len(provenance['reels'])} reels, {len(provenance['singles'])} singles, {len(provenance['sounds'])} SFX metadata.", flush=True)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('cmd', choices=['discover', 'build'])
    parser.add_argument('--skip-sfx', action='store_true')
    parser.add_argument('--online-coverr', action='store_true')
    args = parser.parse_args()
    if args.cmd == 'discover':
        run_discover(offline_coverr=not args.online_coverr)
    else:
        run_build(skip_sfx=args.skip_sfx)


if __name__ == '__main__':
    main()
