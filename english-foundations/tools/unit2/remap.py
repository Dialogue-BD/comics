#!/usr/bin/env python3
"""Point Unit 2 art keys at photos we already have (or at photo mashups), so that only the
pictures nothing else can show get generated. Rewrites tools/unit2/L*.js in place."""
import json, re, sys
from pathlib import Path
HERE = Path(__file__).resolve().parent

def M(*items):
    return "{ key: 'mashup', items: [" + ", ".join(i if i.startswith("{") else f"'{i}'" for i in items) + "] }"
def C(key, n):
    return f"{{ key: '{key}', count: {n} }}"

# key: replacement (an existing key, or a JS spec). Keys not listed here get generated.
REMAP = {
  # L06
  'biplane': 'plane', 'bed_tired': 'bed', 'bed_for_kid': M('bed', 'boy'),
  'lots_money': 'money_5', 'few_clothes_closet': 'clothes', 'clothes_market': M('people', 'lots_clothes'),
  'ball_pit_woman_girl': M('woman', 'girl', 'ball_pit'), 'boy_ball_pit': M('boy', 'ball_pit'),
  'kids_ball_pit': M('kids', 'ball_pit'), 'girl_lots_books': M('girl', 'lots_books'),
  'lots_starfish': M('person', C('starfish', 6)), 'girl_lots_cats': M('girl', 'lots_cats'),
  'bed_clothes': M('bed', 'lots_clothes'), 'man_glasses_books': M('man', 'glasses', 'lots_books'),
  'pillow_fight': M('man', C('boy', 2), 'bed'), 'baby_aquarium': M('baby', 'lots_fish'),
  'turtle_box': 'turtle', 'turtle_rocks': M('turtle', 'rock', 'water'),
  'turtle_glasses': M('turtle', 'glasses'), 'turtle_clothes': M('turtle', 'clothes'), 'turtle_books': M('turtle', 'book_6'),
  'woman_turtles_fish': M('woman', 'turtle_6', 'lots_fish'), 'birds_turtles': M(C('bird', 3), 'turtle_6'),
  'money_rain': M('maya', 'money_5'), 'lily_hose': M('lily', 'little_water'), 'boy_bed': M('boy', 'bed'),
  'boys_planes': M(C('boy', 2), C('airplane', 2)), 'baby_bottle': M('baby', 'little_water'),
  'woman_water_jug': M('woman', 'lots_water'), 'kid_little_food': M('girl', 'little_food'),
  'girls_lots_food': M(C('girl', 2), 'lots_food'), 'divers_fish': M('people', 'lots_fish'),
  'photo_maya_lily_lake': M('maya', 'lily', 'lots_water'), 'kids_planes_field': M('kids', C('airplane', 2)),
  'woman_bed_happy': M('woman', 'bed'), 'family_bed_phones': M('parents', 'phone', 'boy', 'bed'),
  'closet_full': 'lots_clothes', 'man_private_jet': M('man', 'private_jet'), 'man_in_jet': M('sam', 'private_jet'),
  'couple_jet': M('couple', 'money_5', 'private_jet'), 'man_jet_watch': M('man', 'money_5', 'private_jet'),
  'woman_cash': M('woman', 'money_5'), 'man_few_fish': M('man', C('fish', 4)), 'people_fishing_net': M('people', 'lots_fish'),
  # L07
  'animals_collage': M('elephant', 'zebra', 'cow', 'duck', 'horse', 'rabbit'),
  'desk_things': M('phone', 'computer', 'cup', 'book', 'glasses'), 'coffee_press': 'coffee_maker',
  'espresso': 'little_coffee', 'lots_coffee': 'coffee', 'drink_water': 'drink', 'drink_glass': 'drink',
  'girl_juice': M('girl', 'juice'), 'man_water_bottle': M('man', 'water'), 'drink_straw': 'iced_coffee',
  'cup_red': 'cup', 'cup_of_water': M('cup', 'water'), 'paper_cup': 'teacup', 'woman_mug': M('woman', 'cup'),
  'two_cups_coffee': C('cup_of_coffee', 2), 'women_coffee': M('women', 'cup_of_coffee', 'food'),
  'woman_glasses_coffee': M('woman_glasses', 'cup_of_coffee'), 'woman_phone_coffee': M('woman', 'phone', 'cup_of_coffee'),
  'desk_coffee': M('computer', 'book', 'cup_of_coffee'), 'lily_cups': M('lily', 'lots_cups'),
  'family_movie': M('family', 'movie'), 'movie_popcorn': M('people', 'popcorn', 'movie'), 'friends_movie': M('friends', 'popcorn'),
  'suitcase_things': 'stuff', 'desk_clutter': 'stuff', 'flea_market': M('people', 'stuff'),
  'antique_shop': M(C('person', 3), 'stuff'), 'things_for_women': M('handbag', 'makeup', 'purse'),
  'animals_waterhole': M('elephant', 'zebra'), 'things_flatlay': M('camera', 'sunglasses', 'phone'),
  'lots_glasses': M('glasses', 'sunglasses', 'reading_glasses'), 'lily_stuffed_animals': M('lily', 'toy'),
  'old_man_coffee': M('man', 'cup_of_coffee'), 'couple_coffee': M('couple', C('cup_of_coffee', 2)),
  'forest_animals': M('rabbit', 'duck', 'horse'), 'cartoon_animals': M('elephant', 'duck', 'zebra'),
  'cartoon_dog_cat': M('dog', 'cat'), 'cartoon_dogs': 'dogs_3', 'cartoon_cats': C('cat', 3),
  'cartoon_turtle_egg': M('baby_turtle', 'egg'), 'cartoon_cat_bed': M('cat', 'bed'), 'couple_pets': M('couple', 'dog', 'cat'),
  'bunnies_boat': M('rabbit', 'boat'), 'animals_snow': M('rabbit', 'clothes', 'food'),
  'woman_book_coffee': M('woman', 'book', 'cup_of_coffee'), 'mermaid_cartoon': 'mermaid', 'mermaids': C('mermaid', 3),
  'baby_mermaid_2': 'baby_mermaid', 'cartoon_little_black_cat': 'cat_black', 'turtle_cartoon': 'turtle',
  # L08
  'pebble': 'rock', 'small_cup': 'teacup', 'tall_glass': 'glass', 'big_coffee': 'iced_coffee',
  'big_horse': 'horse', 'big_bird_toy': 'ostrich', 'small_bird_toy': 'hummingbird', 'exercise_ball': 'beach_ball',
  'golf_ball': 'ball_blue_small', 'river_boulders': M('water', 'big_rock'), 'river_pebbles': M('water', 'rock'),
  'giant_mug': 'iced_coffee', 'turtles_big_little': M('turtle', 'baby_turtle'), 'boy_ostrich_egg': M('boy', 'ostrich_egg'),
  'baby_small_dog': M('baby', 'dog_small'), 'little_kids': 'kids', 'kids_party': C('kid', 6), 'kid_bmx': M('boy', 'bike'),
  'woman_big_glasses': 'woman_glasses', 'woman_three_dogs': M('woman', C('dog_small', 3)), 'kiwi': 'bird',
  'lily_playhouse': M('lily', 'playhouse'), 'lily_small_dog': M('lily', 'dog_small'), 'lily_big_dogs': M('lily', C('dog_big', 2)),
  'lily_little_cup': M('lily', 'teacup'), 'old_house': 'little_old_house', 'new_house': 'big_new_house',
  'old_keys': 'old_things', 'new_keys': 'new_things', 'old_boots': 'old_shoes', 'book_red_old': 'book_red_old',
  'new_book': 'book', 'new_bike': 'bike', 'speedboat': 'ship', 'old_phone': 'old_phone',
  'phone_blue_new': 'phone_blue_new', 'old_photo': 'old_photo', 'old_house_inside': 'little_old_house',
  'new_house_move': 'big_new_house', 'newborn': 'baby_girl', 'old_clothes': 'old_things', 'new_clothes': 'clothes',
  'old_computer': 'old_things', 'old_bed': 'old_things', 'new_bed': 'bed', 'old_tools': 'old_things',
  'old_photos': 'old_photo', 'old_books': 'book_red_old', 'old_movie': 'old_photo',
  'book_red': 'book_red_old', 'book_blue': 'color_blue', 'book_black': 'color_black', 'blue_jay': 'blue_bird',
  'cardinal': 'red_bird', 'blue_birds_big_small': M('blue_bird', 'hummingbird'),
  'blue_books_big_small': M('book', 'book_6'), 'blue_glass': 'glass', 'cups_blue_red': M('cup', 'cup'),
  'small_blue_cup': 'teacup', 'old_blue_book': 'book_red_old', 'big_red_book': 'book_red_old',
  'black_things': M('phone', 'cat_black', 'color_black'), 'black_clothes': 'clothes_men', 'blue_clothes': 'jeans',
  'red_clothes': 'clothes_women', 'red_things': M('ball_red_big', 'car_red', 'color_red'), 'black_laptop': 'computer',
  'blue_houseboat': 'houseboat', 'red_boathouse': 'boathouse', 'girl_black_horse': M('girl', 'horse'),
  'big_black_dog': 'dog_big', 'old_red_car': 'car_old', 'red_birdhouse': 'birdhouse', 'new_blue_bike': 'bike',
  'black_book': 'book', 'boy_blue_balls': M('boy', 'ball_pit'), 'boy_blue_plane': M('boy', 'airplane'),
  'girl_red_plane': M('girl', 'airplane'), 'new_black_car': 'car_new', 'red_starfish': 'starfish',
  'kid_blue_glasses': M('boy', 'glasses'), 'kid_red_bmx': M('boy', 'bike'), 'eggs_red_blue': M('red_egg', 'blue_eggs'),
  'blue_eggs_nest': 'blue_eggs', 'robin_nest': M('blue_bird', 'blue_eggs'), 'red_fish_eggs': 'fish_eggs',
  'black_fish_eggs': 'fish_eggs', 'big_animals': M('elephant', 'horse', 'cow'), 'small_animals': M('mouse', 'kitten', 'rabbit'),
  'red_animals': M('red_bird', 'red_starfish_alt'), 'blue_animals': M('blue_bird', 'fish'), 'black_animals': M('cat_black', 'dog_big'),
  'blue_things': M('car_blue', 'ball_blue_small', 'jeans'), 'large_things': M('airplane', 'ship', 'house_big'),
  'small_things': M('egg', 'ball_blue_small', 'teacup'), 'black_food': 'black_coffee', 'blue_food': 'blueberries',
  'red_food': M('apple_1', 'pizza'), 'woman_red_clothes': M('woman', 'clothes_women'), 'woman_red_black': M('woman', 'clothes_women'),
  'blue_boat_feet': 'boat', 'man_old_car': M('sam', 'car_old'), 'red_cup_coffee': 'cup_of_coffee',
  'blue_star': 'star', 'boy_red_glasses': M('boy', 'glasses'), 'lily_two_cups': M('lily', 'teacup', 'cup'),
  'lily_red_cups': M('lily', 'lots_cups'), 'planes_red_blue': C('airplane', 2), 'cartoon_black_cat': 'cat_black',
  'cartoon_blue_fish': 'fish', 'cartoon_red_fish': 'fish', 'cartoon_red_bird': 'red_bird', 'blue_monster': 'color_blue',
  'red_monster': 'color_red', 'turkey': 'chicken', 'old_woman_mirror': 'rosa', 'baby_mirror': 'baby',
  'book_little_women': 'book_red_old', 'book_little_men': 'book', 'animal_babies_book': 'book',
  'fish_eggs': 'fish_eggs', 'baby_fish': 'fish', 'big_fish': 'catfish',
  # L09
  'blue_eggs_bowl': 'blue_eggs', 'lily_eggs': M('lily', 'red_egg', 'blue_eggs'), 'old_man': 'tom', 'old_woman': 'rosa',
  'old_people_laptops': M('grandparents', 'computer'), 'cartoon_man_coffee': M('sam', 'cup_of_coffee'),
  'lily_little_glass': M('lily', 'glass'), 'milk_pail': 'cow_milk', 'cup_of_milk': M('cup', 'milk'),
  'mother_baby': M('mother', 'baby'), 'baby_animals_milk': M('piglet', 'kitten', 'puppy'), 'boy_milk_mustache': M('boy', 'milk'),
  'old_woman_milk': M('rosa', 'milk'), 'black_mug': 'black_coffee', 'pink_sandals': 'shoe', 'shoe_store': 'lots_shoes',
  'red_sneakers': 'shoe_2', 'black_sneakers': 'sneakers', 'blue_heels': 'shoe', 'big_shoes': 'shoe_2',
  'striped_socks': 'sock', 'blue_baby_socks': 'baby_socks', 'sock_store': 'lots_socks', 'big_black_sock': 'sock',
  'small_blue_sock': 'baby_socks', 'old_shoes': 'old_shoes', 'old_socks': 'old_shoes', 'new_socks': 'sock_2',
  'red_socks': 'sock', 'blue_socks': 'sock_2', 'black_socks': 'sock', 'shoes_no_socks': 'shoe_2',
  'little_girl_socks': M('girl', 'sock'), 'feet_socks_circle': 'lots_socks', 'girl_egg_basket': M('girl', C('egg', 3)),
  'family_eggs': M('grandparents', 'girl', C('egg', 3)), 'moms_toddlers': M('mother', 'baby', 'woman', 'baby_girl'),
  'child_red_plane': M('boy', 'airplane'), 'boy_red_plane': M('boy_alt1', 'airplane'),
  'women_bench_coffee': M('women', C('cup_of_coffee', 2)), 'two_black_coffees': C('black_coffee', 2),
  'kids_sidewalk': M('girl', 'boy', 'shoe_2'), 'girls_milk_bed': M(C('girl', 2), 'milk'), 'men_small_dogs': M('men', C('dog_small', 2)),
  'baby_bottle_milk': M('baby', 'milk'), 'boy_red_sock': M('boy', 'sock'), 'lily_sunglasses': M('lily', 'sunglasses'),
  'cafe_counter': 'coffee_shop', 'doctor_patient': 'doctor', 'cartoon_blue_red_cats': C('cat', 2), 'lily_couch': 'lily',
  'lily_socks': M('lily', 'sock'), 'open_hands': 'hand', 'man_bench': M('man', 'money'), 'woman_hail': M('woman', 'car'),
  'girl_need_computer': M('girl', 'computer'), 'woman_wrecked_car': M('woman', 'car_old'), 'cracked_phone': 'cracked_phone',
  'coffee_bed_hand': M('sam', 'bed', 'cup_of_coffee'), 'old_woman_cane': M('rosa', 'money'), 'sleepy_woman_coffee': M('woman', 'cup_of_coffee'),
  'girl_empty_plate': M('girl', 'empty_plate'), 'man_salt_flat': M('man', 'food', 'water'), 'pregnant_fridge': M('woman', 'food'),
  'girl_mom_money': M('girl', 'mother', 'money'), 'dad_crying_baby': M('man', 'baby'), 'woman_praying': M('woman', 'money'),
  'holey_socks': 'old_shoes', 'torn_sneakers': 'old_shoes', 'girl_shop_window': M('girl', 'mother', 'shoe_2'),
  'man_crawl_water': M('man', 'water'), 'man_empty_bottle': M('man', 'empty_glass'), 'wilted_plant': 'houseplant',
  'cracked_phone_man': M('man', 'cracked_phone'), 'men_fishing_rocks': M('men', 'boat'), 'cat_table_coffee': 'cat_coffee',
  'dog_booties': 'dog_clothes', 'dog_socks': 'dog_clothes',
  # L10
  'man_phone_coffee': M('guy', 'phone', 'cup_of_coffee'), 'woman_milk': M('lady', 'milk'), 'guy_city': 'man',
  'lady_old': 'rosa', 'two_ladies_babies': M(C('woman', 2), C('baby', 2)), 'grandpa_boy_shirt': M('tom', 'boy'),
  'old_lady_chihuahua': M('rosa', 'dog_small'), 'cartoon_old_lady': 'rosa', 'dress_blue': 'dress', 'dresses': C('dress', 3),
  'dress_rack': 'clothes_women', 'old_dress': 'dress', 'lady_red_dress': 'red_dress', 'girls_dresses_shoes': M(C('girl', 2), 'dress', 'shoe_2'),
  'little_black_dress': M('woman', 'black_dress'), 'kilt_laugh': M('man', 'kilt_warrior'),
  'white_paint': 'color_white', 'white_animals': M('sheep', 'chicken', 'duck'), 'white_food': M('milk', 'rice', 'egg'),
  'white_things': M('dress_white', 'sneakers', 'teacup'), 'egret': 'white_bird', 'couple_white_shoes': M('couple', 'sneakers', 'dress_white'),
  'white_dresses': C('dress_white', 3), 'white_house_small': 'house', 'flag_stars': 'flag_us', 'us_map': 'flag_us',
  'women_white_dresses': M('women', 'dress_white'), 'maya_closet_dresses': M('maya', 'dress_white', 'black_dress', 'dress'),
  'black_white_dog': 'dog_bw', 'magpie': 'magpie', 'maya_black_horse': M('maya', 'horse'), 'maya_pinto_horse': M('maya', 'pinto_horse'),
  'maya_lily_horse': M('maya', 'lily', 'horse'), 'maya_lily_pinto': M('maya', 'lily', 'pinto_horse'), 'dress_shop': 'clothes_women',
  'yellow_paint': 'color_yellow', 'yellow_animals': M('duckling', 'chick', 'butterfly'), 'yellow_food': M('cheese', 'fruit'),
  'yellow_things': M('raincoat', 'flower_yellow', 'sunflower'), 'kid_yellow_shoes': M('boy', 'yellow_shoes'),
  'women_yellow_dresses': M('women', 'yellow_dress'), 'yellow_boxfish': 'yellow_fish', 'lady_yellow_socks': M('lady', 'sneakers'),
  'lily_yellow_ball': M('lily', 'yellow_ball'), 'bouquet': 'flowers_many', 'tulip_field': 'flowers_many',
  'lady_blue_flowers': M('lady', 'blue_flowers'), 'red_peony': 'red_flower', 'white_blossom': 'white_flower', 'red_tulips': C('red_flower', 3),
  'white_blossoms': C('white_flower', 3), 'sunflower_field': 'sunflower', 'old_lady_flowers': M('rosa', 'white_flower', 'red_flower'),
  'guy_daffodils': M('guy', 'flower_yellow'), 'girl_yellow_dress_tulips': M('girl', 'yellow_dress', 'flower_yellow'),
  'blue_hydrangeas': 'blue_flowers', 'lily_two_flowers': M('lily', 'blue_flowers', 'flower_yellow'),
  'girl_gives_flowers': M('girl', 'mother', 'flowers_many'), 'boy_gives_roses': M('boy', 'mother', 'red_flower'),
  'lily_blue_dress': M('lily', 'dress'), 'lily_yellow_dress': M('lily', 'yellow_dress'), 'lily_red_dress': M('lily', 'red_dress'),
  'tree_field': 'tree', 'forest': 'forest', 'forest_aerial': 'forest', 'red_house_yellow_trees': M('house_small', 'tree'),
  'armchair': 'seat', 'white_chair': 'white_chair', 'yellow_chairs': 'yellow_chair', 'white_chairs': C('white_chair', 3),
  'old_yellow_chair': 'yellow_chair', 'new_yellow_chair': 'yellow_chair', 'blue_chairs_circle': M('yellow_chair', C('blue_chair', 6)),
  'bus_seats': 'bus', 'airplane_seats': 'plane_seats', 'movie_seats': 'movie', 'old_car_seats': 'drivers_seat',
  'car_inside': 'drivers_seat', 'plane_cabin': 'plane_seats', 'bike_seat': 'bike', 'cracked_bike_seat': 'bike',
  'patio_tables': M('table', C('chair', 3)), 'table_seven_chairs': M('table', C('white_chair', 6)), 'table_yellow_chairs': M('table', C('yellow_chair', 2)),
  'white_coffee_table': 'coffee_table', 'wood_coffee_table': 'coffee_table',
  'family_in_car': M('family', 'car'), 'friends_on_car': 'friends_on_car', 'sailboat': 'boat', 'people_in_house': M('friends', 'house'),
  'people_on_roof': 'people_on_roof', 'kid_in_bed': 'kid_in_bed', 'kid_on_bed': 'kid_on_bed', 'lily_car_seat': M('lily', 'drivers_seat'),
  'guy_chair': M('guy', 'chair'), 'dog_plane_seat': M('dog', 'sunglasses', 'plane_seats'), 'baby_car_seat': M('baby', 'car_seat'),
  'coffee_white_cup': 'cup_of_coffee', 'food_table': M('food', 'table'), 'flowers_glass': M('flowers_many', 'glass'),
  'cup_bike_seat': M('cup', 'bike'), 'kids_treehouse': M('kids', 'treehouse'), 'puppy_red_chair': M('puppy', 'chair'),
  'boy_car_seat': M('boy', 'car_seat'), 'girl_on_bike': M('girl', 'bike'), 'kids_in_tree': M('kids', 'tree'),
  'monkey_tree': M('monkey', 'tree'), 'family_rowboat': M('family', 'boat'), 'men_big_boat': M('men', 'ship'),
  'pilot_cockpit': 'pilot', 'plane_passengers': M('people', 'plane_seats'), 'lady_white_horse': M('lady', 'dress_white', 'horse'),
  'man_plane_text': M('man', 'phone', 'plane_seats'), 'lady_red_plane': M('lady', 'red_dress', 'plane_seats'),
  'guy_on_phone': M('guy', 'phone'), 'lady_on_phone': M('lady', 'phone'), 'man_phone_babe': M('sam', 'phone'),
  'rustic_table': M('table', 'chair', 'food', 'glass'), 'coffee_table_cups': M('coffee_table', C('cup', 2), 'flower_yellow'),
  'coffee_tables_dome': M('coffee_table', C('cup_of_coffee', 2), 'food', 'flowers_many'),
  'guy_red_canoe': M('guy', 'boat'), 'girl_yellow_chair_phone': M('girl', 'phone', 'yellow_chair'),
  'bus_old_lady': M('rosa', 'bus'), 'maya_lily_playhouse': M('maya', 'lily', 'playhouse'),
}


# Second pass (Dec 8): share pictures between dialogue lines and reuse reels, to keep the image budget down.
REMAP.update({
  'dlg_l09_i': 'maya', 'dlg_l09_i_sam': 'sam', 'dlg_l09_you_sam': 'dlg_l09_you',
  'dlg_l07_hello': M('maya', 'sam'), 'dlg_l07_lily': M('maya', 'sam', 'lily'),
  'dlg_l06_how_many': 'dlg_l06_few_kids', 'dlg_l06_plane_question': 'dlg_l06_no_plane',
  'dlg_l09_cafe_cup': 'dlg_l09_cafe', 'dlg_l09_doctor_water': 'dlg_l09_doctor',
  'dlg_l09_maya_cat': 'dlg_l09_cat', 'dlg_l09_sam_cat': 'dlg_l09_cat', 'dlg_l09_sam_sips': 'dlg_l09_sam_yuck',
  'dlg_l09_maya_not_old': 'dlg_l09_comfort', 'dlg_l10_dress_shop': 'dlg_l10_white_dress',
  'dlg_l07_offer_coffee': 'dlg_l07_maya_coffee',
  'flowers_many': C('flower', 4), 'forest': C('tree', 3), 'big_old_house': 'house_big',
  'red_starfish_alt': 'starfish', 'doctor': 'dlg_l09_doctor',
})

def apply(s):
    for k, v in REMAP.items():
        if v == k:
            continue
        if v.startswith('{'):
            # a mashup can't carry a count: only replace bare uses of the key
            s = re.sub(rf"(?<!label: )(?<!cue: )(?<!key: )'{re.escape(k)}'", v, s)
        else:
            s = re.sub(rf"(?<!label: )(?<!cue: )'{re.escape(k)}'", f"'{v}'", s)
    return s

if __name__ == '__main__':
    for p in sorted(HERE.glob('L*.js')):
        p.write_text(apply(p.read_text()))
    print("remapped", len(REMAP), "keys")
