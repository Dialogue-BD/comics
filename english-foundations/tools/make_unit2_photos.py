#!/usr/bin/env python3
"""Make the new Unit 2 (L06-L10) pictures for the Dec 2026 English-with-Beth rebuild.

Two kinds:
  plain   flashcard photos (a lot of rocks, a red dress, a small plane...), made the same way as
          tools/make_unit1_photos.py, but on the cheaper Nano Banana 2 Lite model (Tim chose this
          on Dec 8 to cut cost; the White House comes from Wikimedia Commons)
  cast    pictures of Maya, Sam and Lily doing what a dialogue line says, made the same way as
          tools/make_dialogue_photos.py on the full model (their portraits go in as references,
          so faces stay the same)

Most Unit 2 slides reuse existing photos (see tools/unit2/remap.py); only what nothing else can
show is made here. Skips pictures that already exist.

  python3 tools/make_unit2_photos.py --estimate     # cost before spending anything
  python3 tools/make_unit2_photos.py                # make the missing pictures (hard stop: estimate + 25%)
  python3 tools/make_unit2_photos.py --max-usd 20   # or set the hard stop yourself
  python3 tools/make_unit2_photos.py --test-lite    # make one plain photo and print its real cost

Every call is logged with its real token counts in tools/gemini_usage.jsonl.
"""
import argparse, json, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import make_unit1_photos as plain_mod  # noqa: E402
import make_dialogue_photos as cast_mod  # noqa: E402

G = 'gemini'
# key: (alt, source, prompt_or_query, pos)
PLAIN = {
  # numbers on hands, like hand_1 … hand_6
  'hand_7': ('Two hands showing seven fingers', G, 'two hands held up against a plain light background, one hand showing five fingers and the other hand showing two fingers, seven fingers in total, clearly countable', '50% 50%'),
  'hand_8': ('Two hands showing eight fingers', G, 'two hands held up against a plain light background, the left hand open with all five fingers up, the right hand with exactly three fingers up (index, middle and ring finger) and the thumb holding down the little finger, eight fingers in total, clearly countable', '50% 50%'),
  'hand_9': ('Two hands showing nine fingers', G, 'two hands held up against a plain light background, one hand showing five fingers and the other hand showing four fingers, nine fingers in total, clearly countable', '50% 50%'),
  'hand_10': ('Two hands showing ten fingers', G, 'two open hands held up side by side against a plain light background, all ten fingers spread, clearly countable', '50% 50%'),
  # L06 a few / a lot of / a little
  'lots_people': ('A big crowd of people', G, 'a huge crowd of many smiling people filling a city square, seen from a little above, clearly a lot of people', '50% 50%'),
  'lots_men': ('A lot of men', G, 'a large group of many men standing together in rows at an outdoor event, clearly a lot of men, no women', '50% 50%'),
  'lots_women': ('A lot of women', G, 'a large group of many women in colourful clothes walking together in a festival parade, clearly a lot of women', '50% 50%'),
  'lots_rocks': ('A beach covered in rocks', G, 'a beach covered with thousands of smooth grey rocks and pebbles, close view, clearly a lot of rocks', '50% 50%'),
  'lots_zebras': ('A big herd of zebras', G, 'a huge herd of dozens of zebras standing together on the savanna', '50% 50%'),
  'lots_eggs': ('Hundreds of eggs', G, 'hundreds of white eggs in rows of egg trays, clearly a lot of eggs', '50% 50%'),
  'lots_fish': ('A big school of fish', G, 'a huge school of many silver and yellow fish swimming together underwater in blue water', '50% 50%'),
  'lots_houses': ('A lot of houses', G, 'aerial view of a neighbourhood with many rows of houses, clearly a lot of houses', '50% 50%'),
  'lots_stars': ('A sky full of stars', G, 'a night sky full of countless bright stars over a dark hill, clearly a lot of stars', '50% 50%'),
  'lots_bikes': ('Hundreds of parked bikes', G, 'hundreds of bicycles parked in long rows outside a station, clearly a lot of bikes', '50% 50%'),
  'lots_boats': ('A harbour full of boats', G, 'a harbour packed with many colourful fishing boats, seen from above, clearly a lot of boats', '50% 50%'),
  'lots_beds': ('Rows of beds', G, 'a long bright dormitory room with many neat single beds in rows, clearly a lot of beds', '50% 50%'),
  'lots_cars': ('A full parking lot', G, 'a parking lot packed full of many cars in rows, seen from above, clearly a lot of cars', '50% 50%'),
  'lots_planes': ('A lot of planes', G, 'many white passenger airplanes parked close together at a big airport, seen from above, clearly a lot of planes, no airline logos', '50% 50%'),
  'lots_clothes': ('A big pile of clothes', G, 'a huge mountain of colourful clothes piled high on a bed, clearly a lot of clothes', '50% 50%'),
  'lots_books': ('A library full of books', G, 'a library aisle with tall shelves full of books from floor to ceiling, clearly a lot of books, no readable titles', '50% 50%'),
  'lots_dogs': ('A lot of dogs', G, 'a big group of many different friendly dogs together on grass, clearly a lot of dogs', '50% 50%'),
  'lots_cats': ('A lot of cats', G, 'many cats lounging and walking around a sunny courtyard, clearly a lot of cats', '50% 50%'),
  'lots_food': ('A table full of food', G, 'a long table covered with many plates and bowls of food, rice, curries, bread and fruit, clearly a lot of food', '50% 50%'),
  'lots_water': ('A big waterfall', G, 'a big waterfall pouring a lot of water over rocks into a pool', '50% 50%'),
  'little_water': ('A little water in a glass', G, 'a clear drinking glass with only a little water in the bottom, on a table', '50% 50%'),
  'little_food': ('A little food on a plate', G, 'a big white plate with only a little food on it, a small spoonful of rice and a few vegetables', '50% 50%'),
  'ball_pit': ('A ball pit full of blue balls', G, 'a ball pit full of hundreds of small plastic balls, mostly blue, a few yellow and white', '50% 50%'),
  'bed_for_dogs': ('A dog in a dog bed', G, 'a small dog sitting in a round soft grey dog bed on a floor', '50% 50%'),
  'bed_for_baby': ('A baby in a crib', G, 'a baby sleeping peacefully in a wooden crib (a bed for a baby), soft blanket', '50% 45%'),
  'baby_turtle': ('A baby turtle', G, 'a tiny baby sea turtle crawling on wet sand toward the waves', '50% 50%'),
  'lots_baby_turtles': ('A lot of baby turtles', G, 'many tiny baby sea turtles crawling across a beach toward the sea at sunset', '50% 50%'),
  'private_jet': ('A small private jet', G, 'a sleek white private jet parked on an airport runway with its door steps down, no logos', '50% 50%'),
  'small_plane': ('A small plane', G, 'a small white single-engine propeller plane parked on green grass, mountains behind', '50% 50%'),
  # L07
  'little_coffee': ('A little coffee in a small cup', G, 'a tiny white espresso cup on a saucer with a little dark coffee in it', '50% 50%'),
  'lots_cups': ('A lot of cups', G, 'many tall stacks of red plastic cups, clearly a lot of cups', '50% 50%'),
  'lots_birds': ('A big flock of birds', G, 'a huge flock of many birds flying across an orange sunset sky', '50% 50%'),
  'lots_horses': ('A herd of horses', G, 'a big herd of many horses running across a green field', '50% 50%'),
  'baby_mermaid': ('A baby dressed as a mermaid', G, 'a sleeping newborn baby on a fluffy white blanket wearing a crocheted pink top and a green crocheted mermaid tail', '50% 50%'),
  'cat_coffee': ('A cat with a cup of coffee', G, 'a funny black cat wearing a white shirt collar and a blue striped tie, sitting at a table with a mug of black coffee in front of it, plain bright blue background', '50% 45%'),
  # L08
  'bonsai': ('A small bonsai tree', G, 'a small bonsai tree in a little pot on a table', '50% 50%'),
  'big_rock': ('A big rock', G, 'a huge boulder beside a mountain river, a person-sized rock', '50% 50%'),
  'short_glass': ('A small glass of water', G, 'a small short drinking glass of water on a table', '50% 50%'),
  'pony': ('A small pony', G, 'a small brown and white pony standing in a field', '50% 50%'),
  'ostrich': ('An ostrich, a big bird', G, 'a single ostrich walking on dry ground, full body', '50% 45%'),
  'hummingbird': ('A hummingbird, a small bird', G, 'a tiny green hummingbird perched on a thin twig, close up', '50% 50%'),
  'ostrich_egg': ('A large ostrich egg', G, 'a very large white ostrich egg held up in two hands', '50% 50%'),
  'big_cats': ('Big cats: a tiger and a lion', G, 'a tiger and a lion resting near each other in tall grass, the big cats', '50% 50%'),
  'man_ostriches': ('A man and seven large birds', G, 'a farmer standing behind a wooden fence feeding green leaves to exactly seven ostriches', '50% 45%'),
  'old_things': ('Old things', G, 'a table of old antique things: an old rotary telephone, old keys, an old camera, an old lantern and old books', '50% 50%'),
  'new_things': ('New things', G, 'a table of shiny new things: a new laptop, a new smartwatch, new earbuds, new sneakers and a new phone', '50% 50%'),
  'old_shoes': ('Old shoes', G, 'a pair of very old worn-out dirty work boots with holes', '50% 50%'),
  'old_bike': ('An old bicycle', G, 'an old black vintage bicycle with a basket, a bit rusty', '50% 50%'),
  'old_boat': ('An old boat', G, 'an old weathered wooden rowboat on a beach, peeling paint', '50% 50%'),
  'old_phone': ('An old phone', G, 'an old green rotary telephone on a wooden table', '50% 50%'),
  'old_photo': ('An old black-and-white photograph', G, 'an old black-and-white family photograph with worn edges lying on a wooden table', '50% 50%'),
  'little_old_house': ('A little old house', G, 'a tiny old wooden cabin with a crooked roof in a snowy field', '50% 50%'),
  'big_new_house': ('A big new house', G, 'a big new modern grey and white two-storey house with a large garage', '50% 50%'),
  'old_red_plane': ('A little old red airplane', G, 'a little old red biplane on a grassy airfield', '50% 50%'),
  'blue_bird': ('A blue bird', G, 'a blue jay bird perched on a branch', '50% 50%'),
  'red_bird': ('A red bird', G, 'a bright red cardinal bird perched on a branch', '50% 50%'),
  'blue_eggs': ('Blue eggs in a nest', G, 'six light blue robin eggs in a bird nest', '50% 50%'),
  'red_egg': ('One red egg', G, 'a single bright red dyed egg in a straw basket', '50% 50%'),
  'fish_eggs': ('Fish eggs', G, 'a small glass bowl of shiny red fish eggs (roe) next to a small bowl of black fish eggs, with a spoon', '50% 50%'),
  'blueberries': ('Blueberries', G, 'a bowl of fresh blueberries', '50% 50%'),
  # L09
  'baby_shoes': ('Baby shoes', G, 'a pair of tiny blue and white baby shoes held in two hands', '50% 50%'),
  'baby_socks': ('Baby socks', G, 'tiny baby socks, white and blue striped, laid out on a soft blanket', '50% 50%'),
  'lots_shoes': ('Lots of new shoes', G, 'a shop wall of shelves with many rows of new colourful sneakers, no logos', '50% 50%'),
  'lots_socks': ('Lots of socks', G, 'a big colourful pile of many striped and spotted socks', '50% 50%'),
  'cat_milk': ('A cat drinking milk', G, 'an orange cat drinking milk from a yellow mug on a kitchen table', '50% 50%'),
  'cracked_phone': ('A phone with a broken screen', G, 'a smartphone with a badly cracked screen held in a hand', '50% 50%'),
  # L10
  'red_dress': ('A red dress', G, 'a woman in a long flowing red dress standing in a field of red flowers, seen from a distance', '50% 40%'),
  'black_dress': ('A little black dress', G, 'a short simple black dress on a hanger', '50% 50%'),
  'yellow_dress': ('A yellow dress', G, 'a young woman in a yellow summer dress smiling outdoors', '50% 35%'),
  'kilt_warrior': ('A Scottish man in a kilt', G, 'a proud bearded Scottish man wearing a red tartan kilt, standing in the highlands, arms crossed', '50% 35%'),
  'the_white_house': ('The White House in Washington', 'commons', 'White House north facade Washington', '50% 50%'),
  'white_bird': ('A large white bird', G, 'a large white egret standing on rocks by water', '50% 50%'),
  'dog_bw': ('A black-and-white dog', G, 'a black-and-white border collie dog lying on grass', '50% 45%'),
  'magpie': ('A black-and-white bird', G, 'a black-and-white magpie bird perched on a branch', '50% 50%'),
  'pinto_horse': ('A black-and-white horse', G, 'a black-and-white patched horse standing in a paddock: jet-black patches on a pure white coat, no brown at all, black mane', '50% 50%'),
  'yellow_shoes': ('Yellow shoes', G, 'a pair of bright yellow children\'s shoes on a floor', '50% 50%'),
  'yellow_fish': ('A yellow fish', G, 'a bright yellow boxfish swimming in a blue aquarium', '50% 50%'),
  'yellow_ball': ('A yellow ball', G, 'a bright yellow ball on green grass', '50% 50%'),
  'blue_flowers': ('Blue flowers', G, 'a big bunch of bright blue hydrangea flowers', '50% 50%'),
  'red_flower': ('A red flower', G, 'a single red peony flower in bloom', '50% 50%'),
  'white_flower': ('A white flower', G, 'a single white flower blossom close up', '50% 50%'),
  'white_chair': ('A white chair', G, 'a single simple white chair against a plain wall', '50% 50%'),
  'yellow_chair': ('A yellow chair', G, 'a single bright yellow armchair against a plain wall', '50% 50%'),
  'blue_chairs': ('Six blue chairs and one yellow chair', G, 'exactly six blue armchairs and one yellow armchair arranged in a circle, seen from above', '50% 50%'),
  'plane_seats': ('Airplane seats', G, 'a row of three empty airplane seats next to the windows inside a plane', '50% 50%'),
  'kid_in_bed': ('A kid in bed', G, 'a little boy asleep in bed under the blanket, head on the pillow', '50% 45%'),
  'kid_on_bed': ('A kid on a bed', G, 'a little boy in pyjamas jumping on top of a made bed', '50% 45%'),
  'friends_on_car': ('People on a car', G, 'a group of smiling friends sitting on the roof of an SUV parked outdoors', '50% 45%'),
  'people_on_roof': ('People on the house', G, 'two people standing on the snowy roof of a red house, shovelling snow', '50% 45%'),
  'monkey': ('A monkey', G, 'a small monkey sitting on a tree branch', '50% 50%'),
  # Dec 8 follow-up: the last Unit 2 drawings, free stock photo first (5th item = Commons search)
  'drink': ('A girl drinking a glass of water', G, 'a girl drinking water from a plain clear tumbler glass (not a wine glass), tilting the glass to her lips, plain light background', '50% 40%', 'girl drinking glass of water'),
  'dress': ('A blue dress', G, 'a simple blue summer dress on a wooden hanger against a plain light wall', '50% 50%', 'blue dress on hanger'),
  # Dec 8 (Tim): Units 1-2 audit, every picture must show what is said (colour, count, object)
  'phones_group': ('Phones', G, 'four different smartphones lying side by side on a wooden table', '50% 50%'),
  'photos_group': ('Photos', G, 'several printed family photographs spread out on a wooden table', '50% 50%'),
  'kids_bikes': ('Bikes for kids', G, "three small colourful children's bicycles parked in a row on a sidewalk", '50% 50%'),
  'four_kids_bikes': ('Four kids and four bikes', G, 'exactly four smiling children standing in a park, each holding a small bicycle, four bikes', '50% 45%'),
  'lots_starfish': ('A lot of starfish', 'stock', 'many orange starfish on wet sand at low tide, clearly a lot of starfish', '50% 50%', 'many starfish beach'),
  'six_little_kids': ('Six little kids', G, 'exactly six happy little children sitting in a row on a bench in a park, clearly six kids', '50% 45%'),
  'two_coffees': ('Two cups of coffee', G, 'two cups of coffee side by side on a cafe table, seen from a little above', '50% 50%'),
  'two_black_coffees': ('Two cups of black coffee', G, 'two clear glass mugs of black coffee side by side on a wooden table, no milk', '50% 50%'),
  'two_small_dogs': ('Two small dogs', G, 'two small dogs sitting side by side on a lawn', '50% 50%'),
  'mermaids_group': ('Three mermaids', G, 'three women in colourful mermaid costumes with fish tails sitting together on rocks by the sea, family friendly', '50% 45%'),
  'red_flowers': ('Red flowers', G, 'a bunch of many red flowers, red tulips, on a plain light background', '50% 50%'),
  'white_flowers': ('White flowers', G, 'a bunch of many white flowers, white daisies, on a plain light background', '50% 50%'),
  'tables_chairs': ('Tables and chairs', G, 'a cafe with several wooden tables and many chairs, no people', '50% 50%'),
  'table_white_chairs': ('A table and seven white chairs', G, 'one long wooden table with exactly seven white chairs around it, seen from a little above', '50% 50%'),
  'table_yellow_chairs': ('A table and two yellow chairs', G, 'one small wooden table with exactly two bright yellow chairs, plain room', '50% 50%'),
  'red_boat': ('A small red boat', G, 'a man rowing a small red rowboat on a calm lake', '50% 50%'),
  'blue_books': ('A little blue book and a big blue book', G, 'a small blue book next to a large blue book on a table, both closed, plain covers, no text', '50% 50%'),
  'blue_glass': ('A blue glass', G, 'a single blue drinking glass on a light table', '50% 50%'),
  'blue_red_cups': ('Blue cups and red cups', G, 'three blue cups on the left and three red cups on the right on a table', '50% 50%'),
  'small_blue_cup': ('A small blue cup', G, 'a small blue cup on a light table', '50% 50%'),
  'old_blue_book': ('An old blue book', G, 'an old worn blue hardcover book with frayed edges on a wooden table, no text', '50% 50%'),
  'black_clothes': ('Black clothes', G, 'black clothes folded and hanging on a rack: black shirts, black trousers, a black jacket', '50% 50%'),
  'red_clothes': ('Red clothes', G, 'red clothes folded and hanging on a rack: red shirts, a red dress, a red sweater', '50% 50%'),
  'girl_red_black_clothes': ('A girl in red and black clothes', G, 'a smiling girl wearing a red top and black trousers, standing outdoors', '50% 40%'),
  'black_laptop': ('A black computer', G, 'a black laptop computer open on a desk, no logos', '50% 50%'),
  'blue_houseboat': ('A blue houseboat', G, 'a blue painted houseboat floating on a calm river', '50% 50%'),
  'red_boathouse': ('A red boathouse and blue water', G, 'a red wooden boathouse at the edge of a lake with bright blue water', '50% 50%'),
  'big_black_dog': ('A big black dog', 'stock', 'a big black dog standing on grass, all black coat', '50% 50%', 'black Newfoundland dog'),
  'red_birdhouse': ('A little red birdhouse', G, 'a little red wooden birdhouse on a tree branch', '50% 50%'),
  'black_book': ('A black book', G, 'a closed black hardcover book on a light table, no text', '50% 50%'),
  'red_toy_plane': ('A little red plane', G, 'a little red toy airplane on a light table', '50% 50%'),
  'black_car': ('A new black car', G, 'a shiny new black car parked on a sunny street, no badges', '50% 50%'),
  'blue_glasses': ('Big blue glasses', G, 'a pair of big round eyeglasses with bright blue frames on a light table', '50% 50%'),
  'red_bike_small': ('A little red bike', G, "a little red children's bicycle with training wheels on a sidewalk", '50% 50%'),
  'blue_boat': ('A blue boat', G, 'a small blue rowboat on calm water', '50% 50%'),
  'red_coffee_cup': ('A red cup of coffee', G, 'a red cup of coffee on a red saucer on a table', '50% 50%'),
  'blue_star': ('One blue star', G, 'one blue paper star on a plain white background', '50% 50%'),
  'red_glasses': ('Red glasses', G, "a pair of children's eyeglasses with bright red frames on a light table", '50% 50%'),
  'big_blue_cup': ('A big blue cup', G, 'a big blue mug on a light table', '50% 50%'),
  'red_blue_toy_planes': ('A red plane and a blue plane', G, 'two toy airplanes side by side on a table, one red and one blue', '50% 50%'),
  'blue_fish': ('A blue fish', 'stock', 'a bright blue fish swimming in clear water', '50% 50%', 'blue tang fish'),
  'colorful_bird': ('A blue, red and black bird', G, 'a bird with blue, red and black feathers perched on a branch', '50% 50%'),
  'red_shoes': ('Red shoes', G, 'a pair of red shoes on a light floor, no logos', '50% 50%'),
  'blue_shoes': ('Blue shoes', G, 'a pair of blue shoes on a light floor, no logos', '50% 50%'),
  'new_black_shoes': ('New black shoes', G, 'a pair of shiny new black shoes on a light floor, no logos', '50% 50%'),
  'black_sock': ('A big black sock', G, 'one big black sock lying flat on a light table', '50% 50%'),
  'red_blue_black_socks': ('Red socks, blue socks, black socks', G, 'three pairs of socks in a row on a light table: red socks, blue socks and black socks', '50% 50%'),
  'red_socks': ('Red socks', G, "a child's feet wearing bright red socks on a wooden floor", '50% 50%'),
  'old_socks': ('Old socks', G, 'a pair of old worn-out grey socks with holes on a wooden floor', '50% 50%'),
  # Dec 8 (Tim): L10 colour words must match the photo
  'white_hen': ('A white hen', 'stock', 'a white hen with a red comb standing on green grass', '50% 50%', 'white leghorn hen'),
  'white_duck': ('A white duck', 'stock', 'a white duck with an orange beak standing by a pond', '50% 50%', 'Pekin duck white'),
  'white_egg': ('A white egg', G, 'a single plain white hen egg on a light wooden table', '50% 50%'),
  'white_shoes': ('White shoes', G, 'a pair of plain all-white sneakers with white laces on a light floor, no logos', '50% 50%'),
  'bw_shoes': ('Black-and-white shoes', G, 'a pair of black-and-white saddle shoes on a light floor, black and white only, no logos', '50% 50%'),
  'white_house_plain': ('A white house', G, 'a simple white two-storey house with a white fence and green lawn, clearly painted all white, blue sky', '50% 50%'),
  'black_horse': ('A black horse', 'stock', 'a big black horse standing in a green field, all black coat', '50% 50%', 'Friesian horse black'),
  'red_house_yellow_trees': ('A little red house and yellow trees', G, 'a little red wooden house in the countryside surrounded by trees with bright yellow autumn leaves', '50% 50%'),
  'lots_yellow_chairs': ('Lots of yellow chairs', G, 'many identical bright yellow chairs in neat rows in an empty hall, clearly a lot of yellow chairs', '50% 50%'),
  'lots_white_chairs': ('Lots of white chairs', G, 'many white folding chairs in neat rows on a lawn set up for an outdoor event, clearly a lot of white chairs', '50% 50%'),
  'old_yellow_chair': ('An old yellow chair', G, 'an old worn yellow wooden chair with chipped, faded paint against a plain wall', '50% 50%'),
  'white_coffee_table': ('A white coffee table', G, 'a low white coffee table in front of a grey sofa in a bright living room, the white coffee table is the focus', '50% 60%'),
  'red_chair': ('A red chair', G, 'a single plain bright red chair against a plain light wall', '50% 50%'),
  'white_cup': ('A white cup', G, 'a plain white cup on a matching white saucer on a light table, no pattern', '50% 50%'),
  'old_bw_movie': ('An old black-and-white movie', 'stock', 'an old black-and-white silent movie scene projected on a cinema screen, a man in a hat and a woman in a long dress, grainy black-and-white film, dark theater', '50% 50%', 'silent film still public domain'),
  'yellow_bananas': ('Yellow bananas', 'stock', 'a bunch of ripe yellow bananas on a plain light table', '50% 50%', 'bunch of yellow bananas'),
  'old_dress': ('An old dress', 'stock', 'an old faded vintage cotton dress with a worn hem on a hanger against an old wooden wall', '50% 50%', 'old worn cotton dress'),  # Dec 8: Commons' first 'blue dress' hit was a worn green dress; it is this photo now
}

LILY = ("lily.webp", "Lily: Maya and Sam's little daughter, a small girl with dark hair, wearing a yellow top")
# key: (alt, cast, scene) — the cast's portrait photos go in as reference images
CAST = {
  'plane_for_kids': ('Lily in a playground airplane', ['lily'],
      'Lily sitting inside a colourful metal playground airplane, turning its red steering wheel, autumn trees around'),
  'dlg_l06_few_kids': ('Sam at a café: I have a few kids', ['maya', 'sam'],
      'Maya and Sam sitting across a small café table with coffee cups; Sam is talking, Maya is listening with interest'),
  'dlg_l06_six_kids': ('Sam: Six! Maya is surprised', ['maya', 'sam'],
      'Maya and Sam at a café table; Sam proudly holds up six fingers (five on one hand, one on the other); Maya looks very surprised with wide eyes and a hand on her cheek'),
  'dlg_l06_no_plane': ('Maya and Sam: do we have an airplane? No!', ['maya', 'sam'],
      'Maya and Sam sitting side by side on a sofa; Sam shakes his head and shows his empty hands, a few dollar bills on the table; a toy airplane on the shelf behind them'),
  'dlg_l06_lily_bed': ('Lily has a bed, and Maya doesn\'t', ['maya', 'lily'],
      'Lily stands happily in her small wooden toddler bed full of blankets and dolls; Maya lies on the floor rug next to the bed, pointing up at Lily and laughing'),
  'dlg_l06_sam_floor': ('Maya and Lily have a bed, and Sam doesn\'t', ['maya', 'sam', 'lily'],
      'Maya and Lily lie comfortably on a big quilted bed; Sam lies flat on his back on the floor rug beside the bed, looking funny and sad; Maya points down at Sam'),
  'dlg_l07_maya_coffee': ('Maya drinks coffee and offers Sam some', ['maya', 'sam'],
      'Maya and Sam sitting side by side; Maya holds a patterned mug of coffee and holds it out toward Sam'),
  'dlg_l07_no_thanks': ('Sam: No thank you, I don\'t drink coffee', ['maya', 'sam'],
      'Maya holds a mug of coffee; Sam smiles politely, shakes his head and waves one hand: no thank you'),
  'dlg_l08_maya_coffee_lily': ('Maya drinks coffee; Lily doesn\'t', ['maya', 'lily'],
      'Maya sits next to Lily holding a mug of coffee; Lily looks at the mug and Maya shakes her head with a smile: not for little kids'),
  'dlg_l08_lily_water': ('Lily drinks water', ['maya', 'lily'],
      'Maya hands Lily a clear children\'s water bottle; Lily drinks the water happily'),
  'dlg_l09_cat': ('Sam: Cats don\'t drink coffee! Maya: This cat does!', ['maya', 'sam'],
      'Maya and Sam look at a funny black cat in a shirt collar and tie sitting at a table with a mug of coffee; Sam has his hand on his chin, doubtful; Maya points at the cat with her thumb and smiles'),
  'dlg_l09_we': ('Maya and Sam: we', ['maya', 'sam'],
      'Maya and Sam standing side by side; Maya points back and forth between herself and Sam'),
  'dlg_l09_you': ('Maya and Sam point at each other: you', ['maya', 'sam'],
      'Maya and Sam standing facing each other, each pointing a finger at the other person'),
  'dlg_l09_shoes_ask': ('Sam asks Maya about her shoes', ['maya', 'sam'],
      'Sam turns to Maya with a curious face, asking a question; Maya listens'),
  'dlg_l09_blue_shoes': ('Maya: Yes, I have blue shoes!', ['maya', 'sam'],
      'Maya smiles and holds up a pair of blue shoes; Sam looks at them and nods'),
  'dlg_l09_black_shoes': ('Maya: Yes, I have black shoes!', ['maya', 'sam'],
      'Maya smiles and holds up a pair of black shoes; Sam looks impressed'),
  'dlg_l09_no_red_shoes': ('Maya: No, I don\'t have any red shoes', ['maya', 'sam'],
      'Maya shakes her head with empty hands; Sam nods kindly'),
  'dlg_l09_cafe': ('Maya orders a small coffee at a café', ['maya', 'sam'],
      'a café counter; Sam is the barista behind the counter with a notepad, smiling; Maya is the customer, holding up one finger to order one small coffee; a small paper coffee cup on the counter'),
  'dlg_l09_doctor': ('The doctor: drink a lot of water!', ['maya', 'sam'],
      'a doctor\'s office; Maya is the doctor in a white coat with a clipboard; Sam is the patient sitting on the exam table; Maya holds up a big glass of water for him'),
  'dlg_l09_sam_mirror': ('Sam looks in a mirror: I\'m old!', ['maya', 'sam'],
      'Sam holds a hand mirror and looks at his face, sad and worried, touching his forehead; Maya stands beside him'),
  'dlg_l09_comfort': ('Maya: No, you\'re not old!', ['maya', 'sam'],
      'Maya puts a kind hand on Sam\'s shoulder and shakes her head with a smile; Sam holds a hand mirror and looks sad'),
  'dlg_l09_both_mugs': ('Maya and Sam each hold a mug of coffee', ['maya', 'sam'],
      'Maya and Sam stand side by side, each holding an identical patterned coffee mug; Maya looks at Sam with a doubtful, teasing face'),
  'dlg_l09_sam_yuck': ('Sam sips the coffee and makes a face', ['maya', 'sam'],
      'Sam has just sipped from his coffee mug and pulls a funny disgusted face; Maya laughs and points at him'),
  'dlg_l10_white_dress': ('At the dress shop: we have this white dress', ['maya'],
      'a clothes shop; a smiling shop assistant holds up a white dress on a hanger; Maya, the customer, looks at it and shakes her head politely'),
  'dlg_l10_coffee_table': ('We need a coffee table in here', ['maya', 'sam', 'lily'],
      'Maya, Sam and Lily sit on a sofa eating from bowls held in their hands; there is no table in front of them; Maya gestures at the empty space in front of the sofa'),
}


LITE_EST_USD = 0.05  # measured Dec 8: 93 photos for $4.25, about $0.046 each


def find_lite_model():
    """The Lite image model's API name (Google's own pages spell it two ways), found by listing models."""
    import os
    if os.environ.get("LITE_IMAGE_MODEL"):
        return os.environ["LITE_IMAGE_MODEL"]
    from google import genai
    from gemini_key import load_key
    client = genai.Client(api_key=load_key(), http_options={"timeout": 180000})  # keep a reference: a temporary client is closed before the pager runs
    names = [m.name.split("/")[-1] for m in client.models.list()]
    hits = sorted(n for n in names if "image" in n and "lite" in n)
    if not hits:
        sys.exit("No Lite image model on this key. Image models: " + ", ".join(n for n in names if "image" in n))
    stable = [n for n in hits if "preview" not in n]
    return (stable or hits)[-1]


def use_lite():
    import gemini_usage
    plain_mod.IMAGE_MODEL = find_lite_model()
    plain_mod.EST_USD_PER_IMAGE = LITE_EST_USD
    # Lite sometimes draws the photo as a card on a backdrop; ask for a plain full-frame photo
    plain_mod.STYLE += ("Full-bleed photograph that fills the whole frame edge to edge: no border, no frame, "
                        "no card, no mat, no rounded corners, no backdrop around the picture. ")
    # Not verified against a Google price table yet; 1K image ~1,120 tokens at $30/M = $0.034.
    gemini_usage.PRICES.setdefault(plain_mod.IMAGE_MODEL, {"in": 0.25, "in_audio": 0.25, "out": 30.00})
    print("   Plain photos use", plain_mod.IMAGE_MODEL)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", help="comma-separated keys")
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--estimate", action="store_true")
    ap.add_argument("--max-usd", type=float, help="hard stop for the whole run; default is the estimate plus 25%%")
    ap.add_argument("--test-lite", action="store_true", help="make hand_7 on the Lite model and stop")
    a = ap.parse_args()
    if a.test_lite:
        a.only, a.force = "hand_7", True
    only = set(a.only.split(",")) if a.only else None
    exists = lambda k: (plain_mod.PHOTOS / f"{k}.webp").exists() and (plain_mod.PHOTOS / f"{k}.webp").stat().st_size > 2048
    plain = [k for k in PLAIN if (not only or k in only) and (a.force or not exists(k))]
    cast = [k for k in CAST if (not only or k in only) and (a.force or not exists(k))]
    n_plain = sum(1 for k in plain if PLAIN[k][1] in (G, 'stock'))  # stock may fall back to Gemini
    n_gen = n_plain + len(cast)
    plain_cost = n_plain * LITE_EST_USD
    est = plain_cost + len(cast) * plain_mod.EST_USD_PER_IMAGE
    cap = a.max_usd if a.max_usd is not None else round(est * 1.25, 2)
    print(json.dumps({"plain": len(plain), "cast": len(cast), "geminiImages": n_gen, "estUsd": round(est, 2), "hardStopUsd": cap}))
    if a.estimate or not (plain or cast):
        return
    plain_cap = round(cap * (plain_cost / est), 2) if est else 0
    if plain:
        plain_mod.SPECS = PLAIN
        full_model, full_est = plain_mod.IMAGE_MODEL, plain_mod.EST_USD_PER_IMAGE
        use_lite()
        sys.argv = [sys.argv[0], "--only", ",".join(plain), "--max-usd", str(plain_cap)] + (["--force"] if a.force else [])
        try:
            plain_mod.main()
        except SystemExit as e:
            if e.code not in (0, None):
                print("Some plain photos failed; carrying on with the cast pictures.")
        plain_mod.IMAGE_MODEL, plain_mod.EST_USD_PER_IMAGE = full_model, full_est
    if cast:
        # gemini_usage.Budget counts everything spent in this process, so the cast run gets the whole cap.
        cast_mod.CAST["lily"] = LILY
        cast_mod.SPECS = CAST
        sys.argv = [sys.argv[0], "--only", ",".join(cast), "--max-usd", str(cap)] + (["--force"] if a.force else [])
        cast_mod.main()


if __name__ == "__main__":
    main()
