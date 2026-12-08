(function (global) {
  'use strict';
  const EFZ = global.EFZ = global.EFZ || {};

  const PHOTOS = {
    maya: { src: 'media/photos/maya.webp', alt: 'Maya smiling warmly at home', pos: '50% 20%', reel: 'woman' },
    dlg_l01_where_man: { src: 'media/photos/dlg_l01_where_man.webp', alt: 'Maya looking around for the man', pos: '50% 40%' },
    dlg_l01_im_the_man: { src: 'media/photos/dlg_l01_im_the_man.webp', alt: "Sam pointing at himself: I'm the man!", pos: '50% 40%' },
    dlg_l05_egg_clothes: { src: 'media/photos/dlg_l05_egg_clothes.webp', alt: 'Maya has an egg; Sam has clothes', pos: '50% 40%' },
    dlg_l05_water_rock: { src: 'media/photos/dlg_l05_water_rock.webp', alt: 'Maya has a glass of water; Sam has a rock', pos: '50% 40%' },
    dlg_l05_babyfood_phone: { src: 'media/photos/dlg_l05_babyfood_phone.webp', alt: 'Maya has baby food; Sam has a phone', pos: '50% 40%' },
    dlg_l05_ball_money: { src: 'media/photos/dlg_l05_ball_money.webp', alt: 'Maya has a ball; Sam has money', pos: '50% 40%' },
    dlg_l05_maya_fish: { src: 'media/photos/dlg_l05_maya_fish.webp', alt: "Maya has a fish, and Sam doesn't", pos: '50% 40%' },
    dlg_l05_sam_bird: { src: 'media/photos/dlg_l05_sam_bird.webp', alt: 'Sam points up: Maya, a bird!', pos: '50% 40%' },
    dlg_l05_maya_looks: { src: 'media/photos/dlg_l05_maya_looks.webp', alt: 'Maya looks for the bird while Sam takes the fish', pos: '50% 40%' },
    dlg_l05_sam_fish: { src: 'media/photos/dlg_l05_sam_fish.webp', alt: "Sam has the fish, and Maya doesn't: Hey!", pos: '50% 40%' },
    woman_glasses: { src: 'media/photos/woman_glasses.webp', alt: 'A woman wearing glasses', pos: '50% 30%' },
    maya_glasses: { src: 'media/photos/maya_glasses.webp', alt: 'Maya wearing glasses and smiling', pos: '50% 20%', reel: 'woman' },
    sam: { src: 'media/photos/sam.webp', alt: 'Sam smiling in a casual blue shirt', pos: '50% 20%', reel: 'man' },
    lily: { src: 'media/photos/lily.webp', alt: 'Lily smiling outdoors with yellow ribbons', pos: '50% 20%', reel: 'girl' },
    leo: { src: 'media/photos/leo.webp', alt: 'Baby Leo sitting on a cream blanket', pos: '50% 22%', sfx: 'baby', reel: 'baby' },
    rosa: { src: 'media/photos/rosa.webp', alt: 'Grandma Rosa smiling warmly', pos: '50% 20%', reel: 'woman' },
    tom: { src: 'media/photos/tom.webp', alt: 'Grandpa Tom smiling on a sunny porch', pos: '50% 20%', reel: 'man' },
    ben: { src: 'media/photos/ben.webp', alt: 'Ben smiling in an olive hoodie', pos: '50% 20%', reel: 'man' },
    sara: { src: 'media/photos/sara.webp', alt: 'Sara smiling in a gold knit sweater', pos: '50% 20%', reel: 'woman' },
    alex: { src: 'media/photos/alex.webp', alt: 'Alex smiling outdoors in a denim jacket', pos: '50% 20%', reel: 'man' },
    max_mimi: { src: 'media/photos/max_mimi.webp', alt: 'Max the dog and Mimi the cat sitting together', pos: '50% 35%', sfx: 'dog' },
    boy: { src: 'media/photos/boy.webp', alt: 'Smiling young boy in a striped shirt outdoors', pos: '50% 20%', video: 'media/videos/boy_reel.mp4', reel: 'boy' },
    kids: { src: 'media/photos/kids.webp', alt: 'Happy kids laughing together on grass', pos: '50% 28%', sfx: 'people', video: 'media/videos/kids_reel.mp4', reel: 'kids' },
    photo_of_baby: { src: 'media/photos/photo_of_baby.webp', alt: 'Hands holding a printed photo of baby Leo', pos: '50% 42%', sfx: 'photo', reel: 'baby' },
    l01_scene_maya_cat_computer: { src: 'media/photos/l01_scene_maya_cat_computer.webp', alt: 'Maya smiling at a wooden table with a cat and laptop computer', pos: '50% 32%', sfx: 'cat' },
    l01_scene_sam_dog_doghouse_car: { src: 'media/photos/l01_scene_sam_dog_doghouse_car.webp', alt: 'Sam standing outdoors with a dog, wooden doghouse, and red car', pos: '50% 30%', sfx: 'dog' },
    l02_scene_lily_horse_bird: { src: 'media/photos/l02_scene_lily_horse_bird.webp', alt: 'Lily standing by a brown horse and a blue bird on a fence', pos: '50% 35%', sfx: 'horse' },
    l04_scene_eggs_starfish: { src: 'media/photos/l04_scene_eggs_starfish.webp', alt: 'Three brown eggs and two bright orange starfish on wood', pos: '50% 50%' },

    dog: { src: 'media/photos/dog.webp', alt: 'Golden retriever dog sitting on green grass', pos: '50% 28%', sfx: 'dog', video: 'media/videos/dog_reel.mp4', reel: 'dog' },
    cat: { src: 'media/photos/cat.webp', alt: 'Orange tabby cat sitting by a sunny window', pos: '50% 35%', sfx: 'cat', video: 'media/videos/cat_reel.mp4', reel: 'cat' },
    bird: { src: 'media/photos/bird.webp', alt: 'Blue songbird perched on a sunlit tree branch', pos: '50% 45%', sfx: 'bird', video: 'media/videos/bird_reel.mp4', reel: 'bird' },
    horse: { src: 'media/photos/horse.webp', alt: 'Chestnut horse standing in a sunny pasture', pos: '50% 45%', sfx: 'horse', video: 'media/videos/horse_reel.mp4', reel: 'horse' },
    egg: { src: 'media/photos/egg.webp', alt: 'Brown chicken egg on a wooden table', pos: '50% 50%', sfx: 'egg', video: 'media/videos/egg.mp4' },
    starfish: { src: 'media/photos/starfish.webp', alt: 'Orange five-armed starfish on beach sand', pos: '50% 50%' },
    fish: { src: 'media/photos/fish.webp', alt: 'Goldfish swimming in clear water', pos: '50% 50%', sfx: 'fish', video: 'media/videos/fish_reel.mp4', reel: 'fish' },

    phone: { src: 'media/photos/phone.webp', alt: 'Smartphone on a sunlit wooden desk', pos: '50% 50%', sfx: 'phone', video: 'media/videos/phone.mp4' },
    computer: { src: 'media/photos/computer.webp', alt: 'Open laptop computer on a desk', pos: '50% 50%', sfx: 'computer', video: 'media/videos/computer.mp4' },
    doghouse: { src: 'media/photos/doghouse.webp', alt: 'Wooden doghouse on green backyard grass', pos: '50% 50%', sfx: 'dog' },
    car_red: { src: 'media/photos/car_red.webp', alt: 'Red car parked on a sunlit street', pos: '50% 50%', sfx: 'car', video: 'media/videos/car_reel.mp4', reel: 'car' },
    car_blue: { src: 'media/photos/car_blue.webp', alt: 'Blue car parked on a sunlit street', pos: '50% 50%', sfx: 'car', reel: 'car' },
    house: { src: 'media/photos/house.webp', alt: 'Family house with green front lawn', pos: '50% 50%', video: 'media/videos/house_reel.mp4', reel: 'house' },
    photo: { src: 'media/photos/photo.webp', alt: 'Hands holding a printed photograph', pos: '50% 50%', sfx: 'photo' },
    phone_near: { src: 'media/photos/phone_near.webp', alt: 'Hand holding a smartphone close up', pos: '50% 50%', sfx: 'phone' },
    computer_far: { src: 'media/photos/computer_far.webp', alt: 'Laptop resting on a desk across a sunlit room', pos: '50% 50%', sfx: 'computer' },
    car_far: { src: 'media/photos/car_far.webp', alt: 'Car further down an open road', pos: '50% 50%', sfx: 'car', reel: 'car' },

    men: { src: 'media/photos/men.webp', alt: 'Two men smiling outdoors', pos: '50% 22%', sfx: 'people', video: 'media/videos/men_reel.mp4', reel: 'men' },
    women: { src: 'media/photos/women.webp', alt: 'Two women smiling outdoors', pos: '50% 22%', sfx: 'people', video: 'media/videos/women_reel.mp4', reel: 'women' },
    people: { src: 'media/photos/people.webp', alt: 'Group of smiling people together', pos: '50% 25%', sfx: 'people', video: 'media/videos/people_reel.mp4', reel: 'people' },
    person: { src: 'media/photos/person.webp', alt: 'Adult smiling outdoors in a park', pos: '50% 20%', video: 'media/videos/person_reel.mp4', reel: 'person' },
    book: { src: 'media/photos/book.webp', alt: 'Open hardcover book on a wooden table', pos: '50% 50%', sfx: 'book', video: 'media/videos/book_reel.mp4', reel: 'book' },
    books_2_near: { src: 'media/photos/books_2_near.webp', alt: 'Two hardcover books on a desk', pos: '50% 50%', sfx: 'book', reel: 'book' },
    houses_2_far: { src: 'media/photos/houses_2_far.webp', alt: 'Neighborhood houses further along a street', pos: '50% 50%', reel: 'house' },
    glass: { src: 'media/photos/glass.webp', alt: 'Clear glass filled with fresh water', pos: '50% 50%', sfx: 'water', reel: 'water' },
    water: { src: 'media/photos/water.webp', alt: 'Fresh water pouring into a glass', pos: '50% 50%', sfx: 'water', video: 'media/videos/water_reel.mp4', reel: 'water' },
    money: { src: 'media/photos/money.webp', alt: 'Banknotes and coins on a table', pos: '50% 50%', sfx: 'money', video: 'media/videos/money.mp4' },
    food: { src: 'media/photos/food.webp', alt: 'Home cooked food served on plates', pos: '50% 50%', sfx: 'cooking', video: 'media/videos/food_reel.mp4', reel: 'food' },
    clothes: { src: 'media/photos/clothes.webp', alt: 'Folded stack of everyday clothes', pos: '50% 50%', video: 'media/videos/clothes_reel.mp4', reel: 'clothes' },
    ball: { src: 'media/photos/ball.webp', alt: 'Soccer ball resting on green grass', pos: '50% 50%', sfx: 'ball' },
    rock: { src: 'media/photos/rock.webp', alt: 'Smooth gray river rock outdoors', pos: '50% 50%' },
    apple_1: { src: 'media/photos/apple_1.webp', alt: 'One red apple on a wooden table', pos: '50% 50%' },
    star: { src: 'media/photos/star.webp', alt: 'A single bright star shining in a clear dark night sky', pos: '50% 50%' },
    boat: { src: 'media/photos/boat.webp', alt: 'Wooden rowboat floating on a calm lake', pos: '50% 50%', sfx: 'boat', video: 'media/videos/boat.mp4' },
    bike: { src: 'media/photos/bike.webp', alt: 'Classic bicycle parked outside', pos: '50% 50%', sfx: 'bike', video: 'media/videos/bike.mp4' },
    glasses: { src: 'media/photos/glasses.webp', alt: 'Eyeglasses resting on a wooden table', pos: '50% 50%' },
    houseboat: { src: 'media/photos/houseboat.webp', alt: 'Houseboat floating on calm water', pos: '50% 50%', sfx: 'boat' },
    boathouse: { src: 'media/photos/boathouse.webp', alt: 'Wooden boathouse over lake water', pos: '50% 50%', sfx: 'boat' },

    dogs_2: { src: 'media/photos/dogs_2.webp', alt: 'Two golden retriever dogs', pos: '50% 50%', sfx: 'dog' },
    dogs_3: { src: 'media/photos/dogs_3.webp', alt: 'Three golden retriever dogs', pos: '50% 50%', sfx: 'dog' },
    apple_2: { src: 'media/photos/apple_2.webp', alt: 'Two red apples', pos: '50% 50%' },
    apple_3: { src: 'media/photos/apple_3.webp', alt: 'Three red apples', pos: '50% 50%' },
    stars_4: { src: 'media/photos/stars_4.webp', alt: 'Four bright stars shining in a clear dark night sky', pos: '50% 50%' },
    stars_5: { src: 'media/photos/stars_5.webp', alt: 'Five bright stars shining in a clear dark night sky', pos: '50% 50%' },
    hand_1: { src: 'media/photos/hand_1.webp', alt: 'Quantity 1', pos: '50% 50%' },
    hand_2: { src: 'media/photos/hand_2.webp', alt: 'Quantity 2', pos: '50% 50%' },
    hand_3: { src: 'media/photos/hand_3.webp', alt: 'Quantity 3', pos: '50% 50%' },
    hand_4: { src: 'media/photos/hand_4.webp', alt: 'Quantity 4', pos: '50% 50%' },
    hand_5: { src: 'media/photos/hand_5.webp', alt: 'Quantity 5', pos: '50% 50%' },

    // Unit 2 — Describing & Placing Things (L06–L10)
    turtle: { src: 'media/photos/turtle.webp', alt: 'Green sea turtle swimming in clear blue water', pos: '50% 50%' },
    turtle_2: { src: 'media/photos/turtle_2.webp', alt: 'Two sea turtles', pos: '50% 50%' },
    turtle_6: { src: 'media/photos/turtle_6.webp', alt: 'Six sea turtles', pos: '50% 50%' },
    airplane: { src: 'media/photos/airplane.webp', alt: 'Commercial passenger airplane flying high in blue sky', pos: '50% 50%', sfx: 'airplane', video: 'media/videos/airplane.mp4', reel: 'vehicle' },
    bed: { src: 'media/photos/bed.webp', alt: 'Neatly made bed in a bright bedroom', pos: '50% 50%' },
    money_5: { src: 'media/photos/money_5.webp', alt: 'Lots of money bills and coins', pos: '50% 50%', sfx: 'money' },
    book_6: { src: 'media/photos/book_6.webp', alt: 'Six open hardcover books', pos: '50% 50%', sfx: 'book' },
    egg_2: { src: 'media/photos/egg_2.webp', alt: 'Two brown eggs', pos: '50% 50%', sfx: 'egg' },
    egg_3: { src: 'media/photos/egg_3.webp', alt: 'Three brown eggs', pos: '50% 50%', sfx: 'egg' },
    hand_6: { src: 'media/photos/hand_6.webp', alt: 'Quantity 6', pos: '50% 50%' },
    cup: { src: 'media/photos/cup.webp', alt: 'Ceramic mug resting on a wooden table', pos: '50% 50%' },
    coffee: { src: 'media/photos/coffee.webp', alt: 'Fresh roasted coffee beans', pos: '50% 50%', sfx: 'coffee', video: 'media/videos/coffee.mp4' },
    cup_of_coffee: { src: 'media/photos/cup_of_coffee.webp', alt: 'Warm ceramic cup of coffee on a saucer', pos: '50% 50%', sfx: 'coffee' },
    mermaid: { src: 'media/photos/mermaid.webp', alt: 'Mermaid with an emerald fish tail sitting on a sunlit coastal rock', pos: '50% 35%' },
    mercat: { src: 'media/photos/mercat.webp', alt: 'Whimsical orange cat with a mermaid fish tail lounging on beach sand', pos: '50% 45%' },
    movie: { src: 'media/photos/movie.webp', alt: 'Movie theater with rows of red seats facing the cinema screen', pos: '50% 50%' },
    dog_big: { src: 'media/photos/dog_big.webp', alt: 'Large giant dog standing beside a regular sneaker on grass', pos: '50% 42%', sfx: 'dog', reel: 'dog' },
    dog_small: { src: 'media/photos/dog_small.webp', alt: 'Tiny puppy sitting beside a regular sneaker on grass', pos: '50% 45%', sfx: 'dog', reel: 'dog' },
    house_big: { src: 'media/photos/house_big.webp', alt: 'Large grand two-story mansion house with a wide lawn', pos: '50% 50%', reel: 'house' },
    house_small: { src: 'media/photos/house_small.webp', alt: 'Small cozy one-room wooden cabin house on grass', pos: '50% 50%', reel: 'house' },
    car_old: { src: 'media/photos/car_old.webp', alt: 'Old weathered brown vintage sedan parked on gravel', pos: '50% 50%', sfx: 'car', reel: 'car' },
    car_new: { src: 'media/photos/car_new.webp', alt: 'Brand-new shiny red modern car on a sunlit street', pos: '50% 50%', sfx: 'car', reel: 'car' },
    color_red: { src: 'media/photos/color_red.webp', alt: 'Bright pure red tulip petals', pos: '50% 50%' },
    color_blue: { src: 'media/photos/color_blue.webp', alt: 'Rich glossy bright blue paint swatch texture', pos: '50% 50%' },
    color_black: { src: 'media/photos/color_black.webp', alt: 'Deep matte pure black paint swatch texture', pos: '50% 50%' },
    ball_red_big: { src: 'media/photos/ball_red_big.webp', alt: 'Large bright red ball resting on green lawn grass', pos: '50% 50%', sfx: 'ball' },
    ball_blue_small: { src: 'media/photos/ball_blue_small.webp', alt: 'Small bright blue ball beside a tiny daisy on grass', pos: '50% 50%', sfx: 'ball' },
    cat_black: { src: 'media/photos/cat_black.webp', alt: 'Sleek solid black cat with green eyes sitting on sunny grass', pos: '50% 35%', sfx: 'cat', reel: 'cat' },
    book_red_old: { src: 'media/photos/book_red_old.webp', alt: 'Old worn red hardcover book resting on a wooden table', pos: '50% 50%', sfx: 'book' },
    phone_blue_new: { src: 'media/photos/phone_blue_new.webp', alt: 'Brand-new sleek blue smartphone on a sunlit wooden desk', pos: '50% 50%', sfx: 'phone' },
    shoe: { src: 'media/photos/shoe.webp', alt: 'Classic canvas and leather walking shoe on a wooden bench', pos: '50% 50%' },
    shoe_2: { src: 'media/photos/shoe_2.webp', alt: 'Two matching walking shoes side by side', pos: '50% 50%' },
    sock: { src: 'media/photos/sock.webp', alt: 'Clean striped cotton sock folded neatly on wood', pos: '50% 50%' },
    sock_2: { src: 'media/photos/sock_2.webp', alt: 'Two matching cotton socks side by side', pos: '50% 50%' },
    milk: { src: 'media/photos/milk.webp', alt: 'Tall clear glass of fresh white milk beside a ceramic pitcher', pos: '50% 50%', sfx: 'water', video: 'media/videos/milk.mp4' },
    black_coffee: { src: 'media/photos/black_coffee.webp', alt: 'Clear glass mug of pure dark black coffee with no cream', pos: '50% 50%', sfx: 'water' },
    lily_white_dress: { src: 'media/photos/lily_white_dress.webp', alt: 'Lily smiling outdoors wearing a crisp white summer dress', pos: '50% 20%', reel: 'girl' },
    treehouse: { src: 'media/photos/treehouse.webp', alt: 'Wooden treehouse built high among leafy green tree branches', pos: '50% 45%', reel: 'tree' },
    flower: { src: 'media/photos/flower.webp', alt: 'Fresh pink flower blossom blooming outdoors', pos: '50% 50%', video: 'media/videos/flower_reel.mp4', reel: 'flower' },
    flower_yellow: { src: 'media/photos/flower_yellow.webp', alt: 'Bright yellow sunflower blooming in a green garden', pos: '50% 50%', reel: 'flower' },
    coffee_table: { src: 'media/photos/coffee_table.webp', alt: 'Low wooden coffee table in front of living room sofas', pos: '50% 50%' },
    lady: { src: 'media/photos/lady.webp', alt: 'Warmly smiling woman outdoors', pos: '50% 20%', video: 'media/videos/woman_reel.mp4', reel: 'woman' },
    guy: { src: 'media/photos/guy.webp', alt: 'Friendly smiling young man outdoors', pos: '50% 20%', video: 'media/videos/man_reel.mp4', reel: 'man' },
    color_white: { src: 'media/photos/color_white.webp', alt: 'Pure white linen cloth and smooth white paint swatch texture', pos: '50% 50%' },
    color_yellow: { src: 'media/photos/color_yellow.webp', alt: 'Bright pure yellow lemons on clean white surface', pos: '50% 50%' },
    black_and_white: { src: 'media/photos/black_and_white.webp', alt: 'Black and white striped zebra standing in natural daylight', pos: '50% 45%' },
    dress_white: { src: 'media/photos/dress_white.webp', alt: 'Clean crisp white cotton summer dress hanging in garden sunlight', pos: '50% 35%', reel: 'clothes' },
    tree: { src: 'media/photos/tree.webp', alt: 'Tall leafy green oak tree on sunlit grass', pos: '50% 50%', video: 'media/videos/tree_reel.mp4', reel: 'tree' },
    table: { src: 'media/photos/table.webp', alt: 'Simple solid wooden four-legged dining table', pos: '50% 50%' },
    chair: { src: 'media/photos/chair.webp', alt: 'Classic wooden dining chair on wood floor', pos: '50% 50%' },
    seat: { src: 'media/photos/seat.webp', alt: 'Comfortable cushioned armchair seat in sunlit room', pos: '50% 50%' },
    in_vs_on_in: { src: 'media/photos/in_vs_on_in.webp', alt: 'Orange tabby cat sitting clearly inside a cardboard box', pos: '50% 50%', sfx: 'cat' },
    in_vs_on_on: { src: 'media/photos/in_vs_on_on.webp', alt: 'White mug sitting cleanly on top of a flat wooden table', pos: '50% 50%' },
    car_seat: { src: 'media/photos/car_seat.webp', alt: 'Padded front bucket car seat visible through open car door', pos: '50% 50%', sfx: 'car' },

    // Unit 3 — Actions, Clothes & Weather (L11–L16 checkpoint: 42/46 photos)
    box: { src: 'media/photos/box.webp', alt: 'Open plain brown cardboard box standing on wood floor', pos: '50% 50%' },
    basket: { src: 'media/photos/basket.webp', alt: 'Woven wicker picnic basket', pos: '50% 50%' },
    shoebox: { src: 'media/photos/shoebox.webp', alt: 'Open cardboard shoebox with sneakers inside', pos: '50% 50%' },
    basketball: { src: 'media/photos/basketball.webp', alt: 'Orange leather basketball on wooden court floor', pos: '50% 50%', sfx: 'basketball', video: 'media/videos/basketball.mp4' },
    taxi: { src: 'media/photos/taxi.webp', alt: 'Yellow taxi cab on city street', pos: '50% 50%', sfx: 'car', reel: 'vehicle' },
    flag_texas: { src: 'media/photos/flag_texas.webp', alt: 'Texas lone star flag', pos: '50% 50%' },
    pizza: { src: 'media/photos/pizza.webp', alt: 'Fresh pepperoni pizza slice on white plate', pos: '50% 50%', sfx: 'eating', video: 'media/videos/pizza.mp4', reel: 'food' },
    elephant: { src: 'media/photos/elephant.webp', alt: 'Large gray elephant walking outdoors', pos: '50% 45%', sfx: 'elephant', video: 'media/videos/elephant.mp4' },
    pregnancy_announcement: { src: 'media/photos/pregnancy_announcement.webp', alt: 'Pregnant Maya and Sam smiling warmly together', pos: '50% 25%', sfx: 'baby' },
    juice: { src: 'media/photos/juice.webp', alt: 'Glass of fresh bright juice beside fruit', pos: '50% 50%', sfx: 'water' },
    apple_tree: { src: 'media/photos/apple_tree.webp', alt: 'Leafy green apple tree loaded with red apples', pos: '50% 45%', reel: 'tree' },
    apple_juice: { src: 'media/photos/apple_juice.webp', alt: 'Clear pitcher and glass of golden apple juice with red apples', pos: '50% 50%', sfx: 'water' },
    juice_box: { src: 'media/photos/juice_box.webp', alt: 'Small colorful fruit juice box with drinking straw', pos: '50% 50%', sfx: 'water' },
    pizza_box: { src: 'media/photos/pizza_box.webp', alt: 'Open cardboard pizza box revealing freshly baked pizza', pos: '50% 50%' },
    mashup_lily_riding_horse: { src: 'media/photos/mashup_lily_riding_horse.webp', alt: 'Lily smiling while riding a calm brown horse outdoors', pos: '50% 28%', sfx: 'horse' },
    kitten: { src: 'media/photos/kitten.webp', alt: 'Cute tiny orange tabby kitten sitting on soft blanket', pos: '50% 35%', sfx: 'cat', video: 'media/videos/kitten.mp4', reel: 'cat' },
    puppy: { src: 'media/photos/puppy.webp', alt: 'Adorable fluffy golden puppy resting comfortably', pos: '50% 35%', sfx: 'dog', reel: 'dog' },
    chicken: { src: 'media/photos/chicken.webp', alt: 'Reddish-brown farm hen chicken standing on grass', pos: '50% 40%', sfx: 'chicken' },
    chick: { src: 'media/photos/chick.webp', alt: 'Fluffy bright yellow baby chick standing on grass', pos: '50% 40%', sfx: 'chicken' },
    heart: { src: 'media/photos/heart.webp', alt: 'Glossy red ceramic heart on sunny wooden table', pos: '50% 50%' },
    tshirt: { src: 'media/photos/tshirt.webp', alt: 'Clean sage-green short-sleeve cotton T-shirt on wood', pos: '50% 50%', reel: 'clothes' },
    shirt: { src: 'media/photos/shirt.webp', alt: 'Crisp light-blue long-sleeve collared shirt on hanger', pos: '50% 40%', reel: 'clothes' },
    coat: { src: 'media/photos/coat.webp', alt: 'Tailored warm camel-brown winter coat on wooden hanger', pos: '50% 40%', reel: 'clothes' },
    hat: { src: 'media/photos/hat.webp', alt: 'Woven straw sun hat with purple band', pos: '50% 50%' },
    lily_coat: { src: 'media/photos/lily_coat.webp', alt: 'Lily smiling outdoors wearing a warm navy winter coat', pos: '50% 22%', reel: 'girl' },
    makeup: { src: 'media/photos/makeup.webp', alt: 'Cosmetics palette and makeup brushes arranged flat', pos: '50% 50%' },
    chocolate: { src: 'media/photos/chocolate.webp', alt: 'Broken dark chocolate pieces', pos: '50% 50%', video: 'media/videos/chocolate.mp4' },
    chocolate_3: { src: 'media/photos/chocolate_3.webp', alt: 'Three portions of chocolate', pos: '50% 50%' },
    chocolate_6: { src: 'media/photos/chocolate_6.webp', alt: 'Six portions of chocolate (so much chocolate)', pos: '50% 50%' },
    hot_chocolate: { src: 'media/photos/hot_chocolate.webp', alt: 'Warm mug of hot chocolate topped with whipped cream and cocoa', pos: '50% 50%', sfx: 'water' },
    coffee_hot: { src: 'media/photos/coffee_hot.webp', alt: 'Steaming hot mug of black coffee with rising steam', pos: '50% 50%', sfx: 'coffee' },
    water_cold: { src: 'media/photos/water_cold.webp', alt: 'Cold glass of ice water covered in condensation droplets', pos: '50% 50%', sfx: 'water', reel: 'water' },
    sun_warm: { src: 'media/photos/sun_warm.webp', alt: 'Warm golden sun shining in a bright summer sky over meadow', pos: '50% 45%' },
    rain: { src: 'media/photos/rain.webp', alt: 'Raindrops splashing into wet puddles during rainfall', pos: '50% 50%', sfx: 'rain', video: 'media/videos/rain.mp4' },
    snow: { src: 'media/photos/snow.webp', alt: 'Evergreen tree branches covered heavily in fresh white snow', pos: '50% 50%', video: 'media/videos/snow.mp4' },
    ice_cream: { src: 'media/photos/ice_cream.webp', alt: 'Waffle cone topped with scoop of ice cream', pos: '50% 45%', video: 'media/videos/ice_cream.mp4' },
    snowman: { src: 'media/photos/snowman.webp', alt: 'Smiling winter snowman outdoors in fresh snow', pos: '50% 40%' },
    raincoat: { src: 'media/photos/raincoat.webp', alt: 'Bright yellow hooded waterproof raincoat covered in raindrops', pos: '50% 45%', sfx: 'rain' },
    snowshoes: { src: 'media/photos/snowshoes.webp', alt: 'Pair of winter snowshoes standing upright in deep white snow', pos: '50% 50%' },
    iced_coffee: { src: 'media/photos/iced_coffee.webp', alt: 'Tall glass of iced coffee with ice cubes and cream swirl', pos: '50% 50%', sfx: 'water' },
    ice_water: { src: 'media/photos/ice_water.webp', alt: 'Clear glass of cold water filled with crystal-clear ice cubes', pos: '50% 50%', sfx: 'water', reel: 'water' },
    hot_dog: { src: 'media/photos/hot_dog.webp', alt: 'Classic grilled hot dog in a bun with yellow mustard', pos: '50% 50%' },
    jeans: { src: 'media/photos/jeans.webp', alt: 'Person walking outdoors wearing classic blue denim jeans', pos: '50% 50%', reel: 'clothes' },
    ice: { src: 'media/photos/ice.webp', alt: 'Translucent solid cold ice cubes glistening in light', pos: '50% 50%' },
    fishing: { src: 'media/photos/fishing.webp', alt: 'Angler sitting by the shoreline holding a fishing rod over water', pos: '50% 50%', sfx: 'water', video: 'media/videos/fishing.mp4' },
    ice_fishing: { src: 'media/photos/ice_fishing.webp', alt: 'Winter angler sitting on frozen lake ice with fishing rod over ice hole', pos: '50% 45%' },

    // Unit 4 — Knowing, Making & Family (L17–L22: 43 photos)
    family_tree: { src: 'media/photos/family_tree.webp', alt: 'Family tree showing grandparents Rosa & Tom, Sam & Maya, Ben, Sara, Lily, and Leo', pos: '50% 50%', sfx: 'people' },
    family_tree_grandparents: { src: 'media/photos/family_tree_grandparents.webp', alt: 'Family tree highlighting Grandma Rosa and Grandpa Tom at the top', pos: '50% 50%', sfx: 'people' },
    married: { src: 'media/photos/married.webp', alt: 'Married couple Maya and Sam with wedding rings badge', pos: '50% 35%' },
    parents: { src: 'media/photos/parents.webp', alt: 'Maya and Sam side by side as parents', pos: '50% 35%' },
    family: { src: 'media/photos/family.webp', alt: 'Family quad showing Maya, Sam, Lily, and baby Leo', pos: '50% 35%', sfx: 'people', video: 'media/videos/family.mp4' },
    grandparents: { src: 'media/photos/grandparents.webp', alt: 'Grandma Rosa and Grandpa Tom together', pos: '50% 35%' },
    grandkids: { src: 'media/photos/grandkids.webp', alt: 'Grandkids Lily and baby Leo side by side', pos: '50% 35%' },
    couple: { src: 'media/photos/couple.webp', alt: 'Happy couple Sara and Alex with heart badge', pos: '50% 35%' },
    single_mom: { src: 'media/photos/single_mom.webp', alt: 'Single mother Maya smiling alongside daughter Lily', pos: '50% 35%' },
    single_dad: { src: 'media/photos/single_dad.webp', alt: 'Single father Sam alongside baby Leo', pos: '50% 35%' },
    tea: { src: 'media/photos/tea.webp', alt: 'Ceramic teapot pouring warm tea into a porcelain cup', pos: '50% 50%', sfx: 'water', video: 'media/videos/tea.mp4' },
    teacup: { src: 'media/photos/teacup.webp', alt: 'Fine porcelain teacup and matching saucer', pos: '50% 50%' },
    greenhouse: { src: 'media/photos/greenhouse.webp', alt: 'Bright glass botanical greenhouse filled with lush green plants', pos: '50% 50%' },
    iced_tea: { src: 'media/photos/iced_tea.webp', alt: 'Tall glass of cold amber iced tea with ice cubes and lemon slice', pos: '50% 50%', sfx: 'water' },
    color_green: { src: 'media/photos/color_green.webp', alt: 'Fresh vibrant bright green plant leaves', pos: '50% 50%' },
    green_tea: { src: 'media/photos/green_tea.webp', alt: 'Fresh green tea leaves alongside pale green brewed green tea cup', pos: '50% 50%', sfx: 'water' },
    black_tea: { src: 'media/photos/black_tea.webp', alt: 'Clear glass teacup filled with dark amber brewed black tea', pos: '50% 50%', sfx: 'water' },
    word: { src: 'media/photos/word.webp', alt: 'Open English dictionary pages showing columns of printed words', pos: '50% 50%' },
    machine: { src: 'media/photos/machine.webp', alt: 'Mechanical industrial factory wheel and gears machine', pos: '50% 50%' },
    coffee_maker: { src: 'media/photos/coffee_maker.webp', alt: 'Kitchen drip coffee maker machine with glass coffee pot', pos: '50% 50%', sfx: 'coffee' },
    motorcycle: { src: 'media/photos/motorcycle.webp', alt: 'Parked black and red motorcycle on sunny street', pos: '50% 50%', sfx: 'motorcycle', video: 'media/videos/motorcycle.mp4', reel: 'vehicle' },
    semi_truck: { src: 'media/photos/semi_truck.webp', alt: 'Large 18-wheeler tractor-trailer semi truck parked outdoors', pos: '50% 50%', sfx: 'truck', reel: 'vehicle' },
    ice_machine: { src: 'media/photos/ice_machine.webp', alt: 'Automatic freezer ice maker machine filled with ice cubes', pos: '50% 50%' },
    hand: { src: 'media/photos/hand.webp', alt: 'Close-up open human hands and fingers', pos: '50% 50%' },
    truck: { src: 'media/photos/truck.webp', alt: 'Silver pickup truck parked outdoors', pos: '50% 50%', sfx: 'truck', video: 'media/videos/truck.mp4', reel: 'vehicle' },
    rabbit: { src: 'media/photos/rabbit.webp', alt: 'Brown bunny rabbit sitting on grassy soil outdoors', pos: '50% 45%', video: 'media/videos/rabbit.mp4' },
    video_game: { src: 'media/photos/video_game.webp', alt: 'Hands holding classic video game controller', pos: '50% 50%', sfx: 'video_game', video: 'media/videos/video_game.mp4' },
    video: { src: 'media/photos/video.webp', alt: 'Hands operating handheld digital video camera camcorder', pos: '50% 50%' },
    reader: { src: 'media/photos/reader.webp', alt: 'Woman sitting comfortably by window reading a hardcover book', pos: '50% 25%', sfx: 'book', reel: 'book' },
    reading_glasses: { src: 'media/photos/reading_glasses.webp', alt: 'Reading eyeglasses resting across open book pages', pos: '50% 50%' },
    bible: { src: 'media/photos/bible.webp', alt: 'Open Holy Bible resting on a wooden table', pos: '50% 50%', sfx: 'book' },
    gamer: { src: 'media/photos/gamer.webp', alt: 'Gamer holding game controller playing video game at monitor', pos: '50% 35%', sfx: 'video_game' },
    player: { src: 'media/photos/player.webp', alt: 'Soccer players dribbling ball during match on green field', pos: '50% 28%', sfx: 'ball' },
    biker: { src: 'media/photos/biker.webp', alt: 'Cyclist riding a bicycle down a sunlit tree-lined street', pos: '50% 25%', sfx: 'bike' },
    catfish: { src: 'media/photos/catfish.webp', alt: 'Real striped catfish swimming underwater with whiskers', pos: '50% 50%', sfx: 'fish' },
    plant: { src: 'media/photos/plant.webp', alt: 'Small green potted plant growing in sunlit clay pot outdoors', pos: '50% 50%' },
    toy: { src: 'media/photos/toy.webp', alt: 'Classic red painted toy car', pos: '50% 50%' },
    houseplant: { src: 'media/photos/houseplant.webp', alt: 'Indoor green potted houseplants arranged beside sunny window', pos: '50% 50%' },
    planter_box: { src: 'media/photos/planter_box.webp', alt: 'Balcony planter box filled with flowers and trailing greenery', pos: '50% 50%' },
    playhouse: { src: 'media/photos/playhouse.webp', alt: 'Two kids standing outside a painted wooden backyard playhouse', pos: '50% 35%' },
    dating: { src: 'media/photos/dating.webp', alt: 'Smiling young couple holding hands while walking outdoors on a date', pos: '50% 25%' },
    robot: { src: 'media/photos/robot.webp', alt: 'White humanoid robot standing in studio lighting', pos: '50% 30%' },
    friends: { src: 'media/photos/friends.webp', alt: 'Two smiling friends laughing warmly together', pos: '50% 22%', sfx: 'laugh', video: 'media/videos/friends.mp4' },
    flag_us: { src: 'media/photos/flag_us.webp', alt: 'Tactile fabric flag of the United States', pos: '50% 50%' },
    flag_uk: { src: 'media/photos/flag_uk.webp', alt: 'Tactile fabric flag of the United Kingdom', pos: '50% 50%' },
    flag_china: { src: 'media/photos/flag_china.webp', alt: 'Tactile fabric flag of China', pos: '50% 50%' },
    flag_india: { src: 'media/photos/flag_india.webp', alt: 'Tactile fabric flag of India', pos: '50% 50%' },
    flag_mexico: { src: 'media/photos/flag_mexico.webp', alt: 'Tactile fabric flag of Mexico', pos: '50% 50%' },
    flag_canada: { src: 'media/photos/flag_canada.webp', alt: 'Tactile fabric flag of Canada', pos: '50% 50%' },
    flag_brazil: { src: 'media/photos/flag_brazil.webp', alt: 'Tactile fabric flag of Brazil', pos: '50% 50%' },
    flag_colombia: { src: 'media/photos/flag_colombia.webp', alt: 'Tactile fabric flag of Colombia', pos: '50% 50%' },
    flag_japan: { src: 'media/photos/flag_japan.webp', alt: 'Tactile fabric flag of Japan', pos: '50% 50%' },
    flag_italy: { src: 'media/photos/flag_italy.webp', alt: 'Tactile fabric flag of Italy', pos: '50% 50%' },
    flag_indonesia: { src: 'media/photos/flag_indonesia.webp', alt: 'Tactile fabric flag of Indonesia', pos: '50% 50%' },
    flag_morocco: { src: 'media/photos/flag_morocco.webp', alt: 'Tactile fabric flag of Morocco', pos: '50% 50%' },
    flag_jordan: { src: 'media/photos/flag_jordan.webp', alt: 'Tactile fabric flag of Jordan', pos: '50% 50%' },
    flag_israel: { src: 'media/photos/flag_israel.webp', alt: 'Tactile fabric flag of Israel', pos: '50% 50%' },
    flag_russia: { src: 'media/photos/flag_russia.webp', alt: 'Tactile fabric flag of Russia', pos: '50% 50%' },
    flag_korea: { src: 'media/photos/flag_korea.webp', alt: 'Tactile fabric flag of South Korea', pos: '50% 50%' },
    flag_argentina: { src: 'media/photos/flag_argentina.webp', alt: 'Tactile fabric flag of Argentina', pos: '50% 50%' },
    flag_chile: { src: 'media/photos/flag_chile.webp', alt: 'Tactile fabric flag of Chile', pos: '50% 50%' },
    flag_costa_rica: { src: 'media/photos/flag_costa_rica.webp', alt: 'Tactile fabric flag of Costa Rica', pos: '50% 50%' },
    flag_spain: { src: 'media/photos/flag_spain.webp', alt: 'Tactile fabric flag of Spain', pos: '50% 50%' },
    flag_france: { src: 'media/photos/flag_france.webp', alt: 'Tactile fabric flag of France', pos: '50% 50%' },
    flag_germany: { src: 'media/photos/flag_germany.webp', alt: 'Tactile fabric flag of Germany', pos: '50% 50%' },
    flag_nigeria: { src: 'media/photos/flag_nigeria.webp', alt: 'Tactile fabric flag of Nigeria', pos: '50% 50%' },
    flag_portugal: { src: 'media/photos/flag_portugal.webp', alt: 'Tactile fabric flag of Portugal', pos: '50% 50%' },
    flag_australia: { src: 'media/photos/flag_australia.webp', alt: 'Tactile fabric flag of Australia', pos: '50% 50%' },
    flag_thailand: { src: 'media/photos/flag_thailand.webp', alt: 'Tactile fabric flag of Thailand', pos: '50% 50%' },
    flag_iceland: { src: 'media/photos/flag_iceland.webp', alt: 'Tactile fabric flag of Iceland', pos: '50% 50%' },
    flag_somalia: { src: 'media/photos/flag_somalia.webp', alt: 'Tactile fabric flag of Somalia', pos: '50% 50%' },
    world: { src: 'media/photos/world.webp', alt: 'Planet Earth photographed from space showing continents and oceans', pos: '50% 50%' },
    asia: { src: 'media/photos/asia.webp', alt: 'Snow-capped Himalayan peaks rising in Asia', pos: '50% 45%' },
    africa: { src: 'media/photos/africa.webp', alt: 'Satellite view of the African continent surrounded by oceans', pos: '50% 50%' },
    europe: { src: 'media/photos/europe.webp', alt: 'Satellite view of Europe showing coastlines and green plains', pos: '50% 50%' },
    middle_east: { src: 'media/photos/middle_east.webp', alt: 'Satellite photograph of the Middle East and eastern Mediterranean', pos: '50% 50%' },
    football: { src: 'media/photos/football.webp', alt: 'Brown leather American football resting on green turf', pos: '50% 50%', sfx: 'ball' },
    speak: { src: 'media/photos/speak.webp', alt: 'Friends speaking together in lively conversation outdoors', pos: '50% 25%', sfx: 'people', video: 'media/videos/speak.mp4' },
    city: { src: 'media/photos/city.webp', alt: 'Illuminated modern city skyscrapers along the waterfront at dusk', pos: '50% 45%', video: 'media/videos/city.mp4' },
    countryside: { src: 'media/photos/countryside.webp', alt: 'Aerial photograph of green countryside fields and farmland', pos: '50% 50%', video: 'media/videos/countryside.mp4' },
    sign: { src: 'media/photos/sign.webp', alt: 'Blue and yellow pedestrian crosswalk street sign', pos: '50% 50%' },
    panda: { src: 'media/photos/panda.webp', alt: 'Giant panda walking through lush green bamboo habitat', pos: '50% 35%', video: 'media/videos/panda.mp4' },
    sheep: { src: 'media/photos/sheep.webp', alt: 'Flock of woolly sheep standing close together outdoors', pos: '50% 45%', sfx: 'sheep', video: 'media/videos/sheep.mp4' },
    palm_tree: { src: 'media/photos/palm_tree.webp', alt: 'Tall tropical palm tree rising against a bright blue sky', pos: '50% 45%', reel: 'tree' },
    trash: { src: 'media/photos/trash.webp', alt: 'Public street trash bin along a stone sidewalk', pos: '50% 55%' },
    question: { src: 'media/photos/question.webp', alt: 'School student raising a hand at her desk to ask a question', pos: '50% 25%' },
    sushi: { src: 'media/photos/sushi.webp', alt: 'Traditional Japanese sushi platter with nigiri and rolls', pos: '50% 50%', reel: 'food' },
    blouse: { src: 'media/photos/blouse.webp', alt: 'Cream woven cotton blouse laid flat on a neutral surface', pos: '50% 35%', reel: 'clothes' },
    bibimbap: { src: 'media/photos/bibimbap.webp', alt: 'Korean bibimbap rice bowl topped with colorful vegetables and egg', pos: '50% 50%' },
    kimchi: { src: 'media/photos/kimchi.webp', alt: 'Bowl of red spiced fermented napa cabbage kimchi', pos: '50% 50%' },
    gelato: { src: 'media/photos/gelato.webp', alt: 'Scoop serving fresh Italian gelato from colorful display trays', pos: '50% 50%' },
    arepa: { src: 'media/photos/arepa.webp', alt: 'Golden grilled arepa flatbread stuffed with melted cheese', pos: '50% 50%' },
    french_fries: { src: 'media/photos/french_fries.webp', alt: 'Crispy golden french fries with sea salt on wooden table', pos: '50% 50%' },
    language: { src: 'media/photos/language.webp', alt: 'Multilingual welcome sign displaying greetings and flags in many languages', pos: '50% 45%', sfx: 'people' },
    hummus: { src: 'media/photos/hummus.webp', alt: 'Creamy bowl of hummus topped with whole chickpeas and olive oil', pos: '50% 50%' },
    light: { src: 'media/photos/light.webp', alt: 'Warm glowing incandescent light bulb hanging against a dark background', pos: '50% 50%' },
    lighthouse: { src: 'media/photos/lighthouse.webp', alt: 'White coastal lighthouse perched on a grassy sea cliff', pos: '50% 45%' },
    color_orange: { src: 'media/photos/color_orange.webp', alt: 'Bright orange marigold petals showing vivid orange color', pos: '50% 50%' },
    color_purple: { src: 'media/photos/color_purple.webp', alt: 'Cluster of rich purple blossoms in garden sunlight', pos: '50% 50%' },
    color_pink: { src: 'media/photos/color_pink.webp', alt: 'Fresh blooming rose showing vivid pink petals', pos: '50% 50%' },
    orange_juice: { src: 'media/photos/orange_juice.webp', alt: 'Glass of fresh orange juice alongside halved ripe oranges', pos: '50% 50%', sfx: 'water' },
    sign_language: { src: 'media/photos/sign_language.webp', alt: 'Communicator demonstrating sign language clearly with both hands', pos: '50% 25%' },
    cow: { src: 'media/photos/cow.webp', alt: 'Brown and white dairy cow resting in a green alpine meadow', pos: '50% 45%', sfx: 'cow' },
    pig: { src: 'media/photos/pig.webp', alt: 'Two pink pigs standing outdoors in sunlight', pos: '50% 45%', sfx: 'pig' },
    goat: { src: 'media/photos/goat.webp', alt: 'horned brown and white goat standing on a log outdoors', pos: '50% 45%', sfx: 'goat', video: 'media/videos/goat.mp4' },
    duck: { src: 'media/photos/duck.webp', alt: 'Mallard duck gliding across calm rippling water', pos: '50% 45%', sfx: 'duck', video: 'media/videos/duck.mp4' },
    donkey: { src: 'media/photos/donkey.webp', alt: 'Grey donkey grazing peacefully in a green pasture', pos: '50% 45%' },
    piglet: { src: 'media/photos/piglet.webp', alt: 'Three young pink piglets nestled in golden straw', pos: '50% 45%', sfx: 'pig' },
    duckling: { src: 'media/photos/duckling.webp', alt: 'Group of fluffy yellow ducklings huddling together', pos: '50% 45%', sfx: 'duck' },
    milking: { src: 'media/photos/milking.webp', alt: 'Dairy farmer hand-milking a cow outdoors on a small farm', pos: '50% 25%', sfx: 'cow' },
    sun: { src: 'media/photos/sun.webp', alt: 'Bright sun shining through white clouds in a vivid blue daytime sky', pos: '50% 50%', video: 'media/videos/sun.mp4' },
    moon: { src: 'media/photos/moon.webp', alt: 'Glowing full moon shining in a dark night sky', pos: '50% 50%' },
    sunflower: { src: 'media/photos/sunflower.webp', alt: 'Vibrant yellow sunflower blooming against a bright blue sky', pos: '50% 45%' },
    butterfly: { src: 'media/photos/butterfly.webp', alt: 'Orange monarch butterfly with wings spread open', pos: '50% 45%', video: 'media/videos/butterfly.mp4' },
    sky: { src: 'media/photos/sky.webp', alt: 'Open blue sky with white cumulus clouds', pos: '50% 45%' },
    sunglasses: { src: 'media/photos/sunglasses.webp', alt: 'Dark tinted sunglasses with yellow frames', pos: '50% 50%' },
    blacklight: { src: 'media/photos/blacklight.webp', alt: 'Ultraviolet blacklight tube glowing deep purple against a dark background', pos: '50% 50%' },
    nightlight: { src: 'media/photos/nightlight.webp', alt: 'Wall plug-in nightlight glowing softly', pos: '50% 50%' },
    skylight: { src: 'media/photos/skylight.webp', alt: 'Round ceiling skylight window showing daytime blue sky and clouds', pos: '50% 50%' },
    day_night_cycle: { src: 'media/photos/day_night_cycle.webp', alt: 'Split view showing bright daytime sun beside dark night full moon', pos: '50% 50%' },
    youtuber: { src: 'media/photos/youtuber.webp', alt: 'Online video creator speaking into a studio microphone for YouTube', pos: '50% 25%', sfx: 'photo' },
    volleyball: { src: 'media/photos/volleyball.webp', alt: 'Volleyball players spiking a ball over the net on a court', pos: '50% 45%', sfx: 'ball', video: 'media/videos/volleyball.mp4' },
    hockey: { src: 'media/photos/hockey.webp', alt: 'Ice hockey stick blade and black puck on rink ice', pos: '50% 50%', video: 'media/videos/hockey.mp4' },
    baseball: { src: 'media/photos/baseball.webp', alt: 'Baseball pitcher throwing toward batter on green diamond', pos: '50% 40%', sfx: 'ball' },
    golf: { src: 'media/photos/golf.webp', alt: 'Golfer swinging iron shot across a sunlit green golf course', pos: '50% 25%', video: 'media/videos/golf.mp4' },
    tennis: { src: 'media/photos/tennis.webp', alt: 'Tennis player hitting a bright yellow ball on a blue hard court', pos: '50% 35%', sfx: 'tennis', video: 'media/videos/tennis.mp4' },
    ice_hockey: { src: 'media/photos/ice_hockey.webp', alt: 'Ice hockey players skating near the goal crease on an ice rink', pos: '50% 40%' },
    tennis_shoes: { src: 'media/photos/tennis_shoes.webp', alt: 'Pair of clean white athletic tennis shoes', pos: '50% 50%' },
    hockey_net: { src: 'media/photos/hockey_net.webp', alt: 'Red and white ice hockey goal net on the rink ice', pos: '50% 50%' },
    stop_sign: { src: 'media/photos/stop_sign.webp', alt: 'Red octagonal STOP street sign mounted outdoors', pos: '50% 50%' },
    stoplight: { src: 'media/photos/stoplight.webp', alt: 'Street traffic stoplight glowing red at top signal', pos: '50% 45%' },
    come_and_go_come: { src: 'media/photos/come_and_go_come.webp', alt: 'Smiling woman waving warmly to invite someone to come over', pos: '50% 25%' },
    butterfly_net: { src: 'media/photos/butterfly_net.webp', alt: 'Person holding a white mesh butterfly net outdoors in green woods', pos: '50% 40%' },
    color_shades_blue: { src: 'media/photos/color_shades_blue.webp', alt: 'Three circular photographic swatches showing dark blue, bright blue, and light sky blue', pos: '50% 50%' },
    color_sky_blue: { src: 'media/photos/color_sky_blue.webp', alt: 'Delicate pale sky-blue hydrangea blossoms in natural daylight', pos: '50% 50%' },
    sneakers: { src: 'media/photos/sneakers.webp', alt: 'Pair of red and black lace-up high-top sneakers', pos: '50% 50%' },
    fishing_net: { src: 'media/photos/fishing_net.webp', alt: 'Blue mesh fishing net piled with cork floats along shoreline', pos: '50% 50%' },
    work: { src: 'media/photos/work.webp', alt: 'Person working on a laptop computer at an office desk', pos: '50% 25%', video: 'media/videos/work.mp4' },
    school: { src: 'media/photos/school.webp', alt: 'Modern multi-story school building exterior with clean walkway', pos: '50% 45%', sfx: 'school_bell', video: 'media/videos/school.mp4' },
    church: { src: 'media/photos/church.webp', alt: 'Traditional white stone church building with bell steeple surrounded by trees', pos: '50% 45%' },
    home: { src: 'media/photos/home.webp', alt: 'Warm sunlit family living room home interior with wooden beams', pos: '50% 50%' },
    homework: { src: 'media/photos/homework.webp', alt: 'Mother helping a child write homework at a desk at home', pos: '50% 25%', sfx: 'book' },
    schoolwork: { src: 'media/photos/schoolwork.webp', alt: 'Students working together at classroom desks during schoolwork', pos: '50% 25%', sfx: 'school_bell' },
    coloring_book: { src: 'media/photos/coloring_book.webp', alt: 'Child coloring an illustrated page inside a coloring book with pencils', pos: '50% 40%', sfx: 'book' },
    store: { src: 'media/photos/store.webp', alt: 'Grocery store aisles stocked with fresh fruits and vegetables', pos: '50% 50%' },
    bag: { src: 'media/photos/bag.webp', alt: 'Brown kraft paper carryout shopping bag resting flat', pos: '50% 50%' },
    handbag: { src: 'media/photos/handbag.webp', alt: 'Bright pink structured leather handbag with top handles', pos: '50% 50%' },
    popcorn: { src: 'media/photos/popcorn.webp', alt: 'Clear glass bowl overflowing with crisp popped popcorn', pos: '50% 50%' },
    apple_6: { src: 'media/photos/apple_6.webp', alt: 'Six crisp red apples arranged neatly on six photographic tiles', pos: '50% 50%' },
    purse: { src: 'media/photos/purse.webp', alt: 'Woman opening a compact black zipper purse holding cash notes', pos: '50% 45%' },
    coffee_shop: { src: 'media/photos/coffee_shop.webp', alt: 'Cozy neighborhood coffee shop interior with wooden counter and seating', pos: '50% 45%', sfx: 'coffee', video: 'media/videos/coffee_shop.mp4' },
    restaurant: { src: 'media/photos/restaurant.webp', alt: 'Bright restaurant dining room with set wooden tables and pendant lights', pos: '50% 50%', sfx: 'cooking', video: 'media/videos/restaurant.mp4' },
    hotel: { src: 'media/photos/hotel.webp', alt: 'Grand multi-story hotel building facade beside waterfront promenade', pos: '50% 45%' },
    airport: { src: 'media/photos/airport.webp', alt: 'Passenger airliners parked beside airport terminal boarding gates', pos: '50% 50%', video: 'media/videos/airport.mp4' },
    beach: { src: 'media/photos/beach.webp', alt: 'Sunny golden sandy beach with rolling blue ocean surf', pos: '50% 50%', sfx: 'ocean' },
    park: { src: 'media/photos/park.webp', alt: 'Green public park pathway shaded by tall lush trees', pos: '50% 45%', video: 'media/videos/park.mp4' },
    mall: { src: 'media/photos/mall.webp', alt: 'Multi-level indoor shopping mall atrium with storefronts under skylight roof', pos: '50% 45%' },
    field: { src: 'media/photos/field.webp', alt: 'Open green grass field stretching across sunny countryside', pos: '50% 50%' },
    water_park: { src: 'media/photos/water_park.webp', alt: 'Outdoor water park pool and palm trees under sunny blue sky', pos: '50% 50%', sfx: 'ocean' },
    beach_ball: { src: 'media/photos/beach_ball.webp', alt: 'Large glossy striped colorful beach ball in sunlight', pos: '50% 50%', sfx: 'ball' },
    beach_volleyball: { src: 'media/photos/beach_volleyball.webp', alt: 'Beach volleyball players playing across coastal sand nets by the sea', pos: '50% 45%', sfx: 'ball' },
    beach_chair: { src: 'media/photos/beach_chair.webp', alt: 'Comfortable beach lounge chair and umbrella on sand facing turquoise water', pos: '50% 50%' },
    soccer_field: { src: 'media/photos/soccer_field.webp', alt: 'Green soccer field with goal net and players practicing', pos: '50% 50%' },
    football_field: { src: 'media/photos/football_field.webp', alt: 'Aerial view of an American football stadium with marked green turf field', pos: '50% 50%' },
    baseball_field: { src: 'media/photos/baseball_field.webp', alt: 'Sunlit baseball field diamond and green outfield beneath clear blue sky', pos: '50% 50%' },
    inside_vs_outside_inside: { src: 'media/photos/inside_vs_outside_inside.webp', alt: 'Maya framed inside a warm sunlit living room interior', pos: '50% 35%' },
    inside_vs_outside_outside: { src: 'media/photos/inside_vs_outside_outside.webp', alt: 'Sam standing outdoors beside a family house with an outward arrow', pos: '50% 35%' },
    up_vs_down_up: { src: 'media/photos/up_vs_down_up.webp', alt: 'People moving upward up a steep outdoor stairway toward the sky', pos: '50% 35%' },
    up_vs_down_down: { src: 'media/photos/up_vs_down_down.webp', alt: 'Two pedestrians walking downward down an indoor staircase', pos: '50% 35%' },
    jeep: { src: 'media/photos/jeep.webp', alt: 'Rugged green Jeep Wrangler parked outdoors', pos: '50% 50%', sfx: 'car', reel: 'vehicle' },
    eat_in_vs_out_in: { src: 'media/photos/eat_in_vs_out_in.webp', alt: 'Homemade meal served in warm bowls on a home table', pos: '50% 50%', sfx: 'eating' },
    eat_in_vs_out_out: { src: 'media/photos/eat_in_vs_out_out.webp', alt: 'Friends dining together around a restaurant table eating out', pos: '50% 25%', sfx: 'eating' },
    stuff: { src: 'media/photos/stuff.webp', alt: 'Everyday personal items and clothing belongings laid out on a wooden surface', pos: '50% 50%' },
    bread: { src: 'media/photos/bread.webp', alt: 'Fresh sliced crusty whole-grain bread loaf on kitchen counter', pos: '50% 50%', sfx: 'eating', video: 'media/videos/bread.mp4', reel: 'food' },
    rice: { src: 'media/photos/rice.webp', alt: 'Steamed white rice mounded inside a ceramic bowl with chopsticks', pos: '50% 50%' },
    fruit: { src: 'media/photos/fruit.webp', alt: 'Fresh platter of colorful pineapple, strawberries, grapes, cherries, and apples', pos: '50% 50%', reel: 'food' },
    vegetables: { src: 'media/photos/vegetables.webp', alt: 'Fresh colorful vegetables including broccoli, carrots, and cherry tomatoes', pos: '50% 50%', reel: 'food' },
    cheese: { src: 'media/photos/cheese.webp', alt: 'Assorted wedges and slices of yellow cheese arranged on a serving slate', pos: '50% 50%', reel: 'food' },
    hamburger: { src: 'media/photos/hamburger.webp', alt: 'Classic beef hamburger with lettuce and tomato on a sesame bun', pos: '50% 50%', sfx: 'eating', video: 'media/videos/hamburger.mp4', reel: 'food' },
    cheeseburger: { src: 'media/photos/cheeseburger.webp', alt: 'Juicy beef cheeseburger with melted yellow cheddar cheese on sesame bun', pos: '50% 50%', sfx: 'eating', reel: 'food' },
    sandwich: { src: 'media/photos/sandwich.webp', alt: 'Freshly sliced layered deli sandwich on a wooden cutting board', pos: '50% 50%', reel: 'food' },
    cake: { src: 'media/photos/cake.webp', alt: 'White frosted layer cake with a slice cut open revealing fluffy layers', pos: '50% 50%', sfx: 'applause', video: 'media/videos/cake.mp4', reel: 'food' },
    cheesecake: { src: 'media/photos/cheesecake.webp', alt: 'Creamy baked cheesecake slice served with fresh strawberries and blueberries', pos: '50% 50%' },
    cupcake: { src: 'media/photos/cupcake.webp', alt: 'Two frosted cupcakes topped with strawberry and chocolate buttercream swirls', pos: '50% 50%' },
    rice_cake: { src: 'media/photos/rice_cake.webp', alt: 'Stack of crispy round puffed rice cakes on a wooden board', pos: '50% 50%' },
    fruitcake: { src: 'media/photos/fruitcake.webp', alt: 'Richly fruited baked fruitcake sliced on a blue and white platter', pos: '50% 50%' },
    gift: { src: 'media/photos/gift.webp', alt: 'White and bright red wrapped gift boxes tied neatly with ribbons', pos: '50% 50%', video: 'media/videos/gift.mp4' },
    birthday: { src: 'media/photos/birthday.webp', alt: 'Birthday cake glowing with lit golden birthday candles', pos: '50% 50%', sfx: 'applause' },
    give_and_take_give: { src: 'media/photos/give_and_take_give.webp', alt: 'Sam giving a wrapped gift to Lily shown with a green right arrow', pos: '50% 35%' },
    give_and_take_take: { src: 'media/photos/give_and_take_take.webp', alt: 'Lily taking the wrapped gift shown with a blue left return arrow', pos: '50% 35%' },
    birth_celebration: { src: 'media/photos/birth_celebration.webp', alt: 'Warm smiling mother cradling her newborn baby wrapped in a blanket', pos: '50% 25%', sfx: 'baby' },
    takeout: { src: 'media/photos/takeout.webp', alt: 'White paper restaurant takeout food containers ready to carry home', pos: '50% 50%' },
    give_a_ride: { src: 'media/photos/give_a_ride.webp', alt: 'Young child smiling while taking a ride inside the back seat of a car', pos: '50% 25%', sfx: 'car' },
    camera: { src: 'media/photos/camera.webp', alt: 'Black DSLR digital camera with lens resting on a sunlit wooden table', pos: '50% 50%', sfx: 'photo' },
    selfie: { src: 'media/photos/selfie.webp', alt: 'Smiling man extending his arm to snap a close-up selfie photograph', pos: '50% 25%', sfx: 'photo', video: 'media/videos/selfie.mp4' },
    photographer: { src: 'media/photos/photographer.webp', alt: 'Photographer holding a DSLR camera up to his eye to take a picture', pos: '50% 25%', sfx: 'photo' },
    picture: { src: 'media/photos/picture.webp', alt: 'Sunny beach landscape photograph mounted cleanly inside a walnut wooden picture frame', pos: '50% 50%', sfx: 'photo' },
    mouse: { src: 'media/photos/mouse.webp', alt: 'Small single brown house mouse resting calmly in close-up', pos: '50% 50%', sfx: 'mouse', video: 'media/videos/mouse.mp4' },
    mice: { src: 'media/photos/mice.webp', alt: 'Two small pet mice nestled side by side together', pos: '50% 50%', sfx: 'mouse' },
    school_bus: { src: 'media/photos/school_bus.webp', alt: 'Classic bright yellow school bus parked along a sunny street', pos: '50% 50%', sfx: 'bus', reel: 'vehicle' },
    helicopter: { src: 'media/photos/helicopter.webp', alt: 'Yellow helicopter hovering cleanly in flight above green trees', pos: '50% 45%', sfx: 'helicopter' },
    train: { src: 'media/photos/train.webp', alt: 'Red and silver passenger train gliding along tracks through green hills', pos: '50% 50%', sfx: 'train', video: 'media/videos/train.mp4', reel: 'vehicle' },
    pilot: { src: 'media/photos/pilot.webp', alt: 'Aircraft pilot seated inside an airplane cockpit under canopy glass', pos: '50% 25%', sfx: 'airplane' },
    bus: { src: 'media/photos/bus.webp', alt: 'Red double-decker city transit bus driving down an urban road', pos: '50% 50%', sfx: 'bus', video: 'media/videos/bus.mp4', reel: 'vehicle' },
    van: { src: 'media/photos/van.webp', alt: 'Modern silver family minivan parked along a clear city street', pos: '50% 50%', sfx: 'car', reel: 'vehicle' },
    ship: { src: 'media/photos/ship.webp', alt: 'Large white ocean passenger ship docked on calm blue water', pos: '50% 50%', sfx: 'ship', reel: 'vehicle' },
    driver: { src: 'media/photos/driver.webp', alt: 'Hands gripping the steering wheel as a driver operates a car on the road', pos: '50% 45%', sfx: 'car', video: 'media/videos/driver.mp4' },
    trucker: { src: 'media/photos/trucker.webp', alt: 'Commercial tractor-trailer semi truck driven by a highway trucker', pos: '50% 45%', sfx: 'truck' },
    drone: { src: 'media/photos/drone.webp', alt: 'White camera quadcopter drone hovering steadily over sea and sky', pos: '50% 50%', video: 'media/videos/drone.mp4' },
    drivers_seat: { src: 'media/photos/drivers_seat.webp', alt: 'View from inside a car driver seat showing steering wheel and dashboard dials', pos: '50% 50%', sfx: 'car' },
    vehicle: { src: 'media/photos/vehicle.webp', alt: 'Bus, minibus, and cars traveling along a highway together', pos: '50% 50%', sfx: 'car', video: 'media/videos/vehicle_reel.mp4', reel: 'vehicle' },
    story_panel_boat_makers: { src: 'media/photos/story_panel_boat_makers.webp', alt: 'Storybook panel showing Sam and Ben with a wooden boat', pos: '50% 50%', sfx: 'boat' },
    story_panel_house_maker: { src: 'media/photos/story_panel_house_maker.webp', alt: 'Storybook panel showing Grandpa Tom beside a family house', pos: '50% 50%' },
    story_panel_furniture_makers: { src: 'media/photos/story_panel_furniture_makers.webp', alt: 'Storybook panel showing a wooden table, chair, and bedroom bed', pos: '50% 50%' },
    story_panel_dress_makers: { src: 'media/photos/story_panel_dress_makers.webp', alt: 'Storybook panel showing Maya and Sara with a little blue dress', pos: '50% 50%' },
    story_panel_bread_makers: { src: 'media/photos/story_panel_bread_makers.webp', alt: 'Storybook panel showing Grandma Rosa with a very large loaf of bread', pos: '50% 50%' },
    story_panel_maya_day: { src: 'media/photos/story_panel_maya_day.webp', alt: 'Storybook panel showing Maya, dark sunglasses, coffee shop, and frosted cupcakes', pos: '50% 50%' },
    story_panel_vehicles_story: { src: 'media/photos/story_panel_vehicles_story.webp', alt: 'Storybook panel showing a pilot, airplane, helicopter, and semi truck', pos: '50% 50%' },
    // Unit 1 Beth-parity photos (Dec 2026): made by tools/make_unit1_photos.py
    dollar_1: { src: 'media/photos/dollar_1.webp', alt: 'A US one-dollar bill with George Washington', pos: '50% 50%' },
    dollar_5: { src: 'media/photos/dollar_5.webp', alt: 'A US five-dollar bill with Abraham Lincoln', pos: '50% 50%' },
    washington_statue: { src: 'media/photos/washington_statue.webp', alt: 'Statue of George Washington', pos: '50% 30%' },
    lincoln_memorial: { src: 'media/photos/lincoln_memorial.webp', alt: 'The Abraham Lincoln statue at the Lincoln Memorial', pos: '50% 35%' },
    mlk_memorial: { src: 'media/photos/mlk_memorial.webp', alt: 'The Martin Luther King Jr. Memorial statue', pos: '50% 35%' },
    superhero: { src: 'media/photos/superhero.webp', alt: 'A flying superhero in a blue suit and red cape', pos: '50% 40%' },
    man_cape: { src: 'media/photos/man_cape.webp', alt: 'An ordinary man wearing a red blanket as a cape', pos: '50% 35%' },
    superhero_kid: { src: 'media/photos/superhero_kid.webp', alt: 'A little boy in a red cape pretending to fly', pos: '50% 35%' },
    zebra: { src: 'media/photos/zebra.webp', alt: 'A zebra standing in the grass', pos: '50% 50%' },
    baby_zebra: { src: 'media/photos/baby_zebra.webp', alt: 'A baby zebra foal', pos: '50% 50%' },
    baby_girl: { src: 'media/photos/baby_girl.webp', alt: 'A baby girl in a pink outfit', pos: '50% 40%' },
    birdhouse: { src: 'media/photos/birdhouse.webp', alt: 'A wooden birdhouse on a tree', pos: '50% 50%' },
    clothes_men: { src: 'media/photos/clothes_men.webp', alt: 'A rack of men\'s clothes', pos: '50% 50%' },
    clothes_women: { src: 'media/photos/clothes_women.webp', alt: 'A rack of women\'s clothes', pos: '50% 50%' },
    clothes_kids: { src: 'media/photos/clothes_kids.webp', alt: 'Kids\' clothes', pos: '50% 50%' },
    clothes_girls: { src: 'media/photos/clothes_girls.webp', alt: 'Girls\' clothes', pos: '50% 50%' },
    clothes_boys: { src: 'media/photos/clothes_boys.webp', alt: 'Boys\' clothes', pos: '50% 50%' },
    baby_clothes: { src: 'media/photos/baby_clothes.webp', alt: 'Baby clothes', pos: '50% 50%' },
    dog_clothes: { src: 'media/photos/dog_clothes.webp', alt: 'A dog wearing a sweater', pos: '50% 45%' },
    bird_food: { src: 'media/photos/bird_food.webp', alt: 'A bowl of bird seed', pos: '50% 50%' },
    horse_food: { src: 'media/photos/horse_food.webp', alt: 'A horse eating hay', pos: '50% 45%' },
    cat_food: { src: 'media/photos/cat_food.webp', alt: 'A bowl of cat food', pos: '50% 50%' },
    dog_food: { src: 'media/photos/dog_food.webp', alt: 'A bowl of dry dog food', pos: '50% 50%' },
    baby_food: { src: 'media/photos/baby_food.webp', alt: 'Baby food in a small bowl with a spoon', pos: '50% 50%' },
    star_celebrity: { src: 'media/photos/star_celebrity.webp', alt: 'A movie star on a red carpet', pos: '50% 30%' },
    empty_glass: { src: 'media/photos/empty_glass.webp', alt: 'An empty drinking glass', pos: '50% 50%' },
    empty_plate: { src: 'media/photos/empty_plate.webp', alt: 'An empty plate', pos: '50% 50%' },
    empty_wallet: { src: 'media/photos/empty_wallet.webp', alt: 'An empty open wallet', pos: '50% 50%' },
    empty_fridge: { src: 'media/photos/empty_fridge.webp', alt: 'An empty fridge', pos: '50% 50%' },
    girl: { src: 'media/photos/girl.webp', alt: 'A young girl smiling', pos: '50% 30%' },
    girl_alt1: { src: 'media/photos/girl_alt1.webp', alt: 'Another young girl smiling', pos: '50% 30%' },
    boy_alt1: { src: 'media/photos/boy_alt1.webp', alt: 'Another young boy smiling', pos: '50% 30%' },
    boy_alt2: { src: 'media/photos/boy_alt2.webp', alt: 'A third young boy smiling', pos: '50% 30%' },
    gesture_no_headshake: { src: 'media/photos/gesture_no_headshake.webp', alt: 'A man shaking his head no', pos: '50% 30%' },
    gesture_no_finger: { src: 'media/photos/gesture_no_finger.webp', alt: 'A woman wagging her finger no', pos: '50% 30%' },
    gesture_no_crossed_arms: { src: 'media/photos/gesture_no_crossed_arms.webp', alt: 'A person crossing their arms in an X for no', pos: '50% 35%' },
    gesture_no_thumbs_down: { src: 'media/photos/gesture_no_thumbs_down.webp', alt: 'A thumbs down for no', pos: '50% 35%' },
    gesture_yes_nod: { src: 'media/photos/gesture_yes_nod.webp', alt: 'A woman nodding yes', pos: '50% 30%' },
    gesture_yes_thumbs_up: { src: 'media/photos/gesture_yes_thumbs_up.webp', alt: 'A thumbs up for yes', pos: '50% 35%' },
    gesture_yes_ok: { src: 'media/photos/gesture_yes_ok.webp', alt: 'An OK hand sign for yes', pos: '50% 35%' },
    gesture_yes_fist: { src: 'media/photos/gesture_yes_fist.webp', alt: 'A happy fist pump for yes', pos: '50% 35%' },
    empty_closet: { src: 'media/photos/empty_closet.webp', alt: 'An empty closet', pos: '50% 50%' },
    // Unit 2 rebuild (Dec 2026): made by tools/make_unit2_photos.py
    hand_7: { src: 'media/photos/hand_7.webp', alt: 'Two hands showing seven fingers', pos: '50% 50%' },
    hand_8: { src: 'media/photos/hand_8.webp', alt: 'Two hands showing eight fingers', pos: '50% 50%' },
    hand_9: { src: 'media/photos/hand_9.webp', alt: 'Two hands showing nine fingers', pos: '50% 50%' },
    hand_10: { src: 'media/photos/hand_10.webp', alt: 'Two hands showing ten fingers', pos: '50% 50%' },
    lots_people: { src: 'media/photos/lots_people.webp', alt: 'A big crowd of people', pos: '50% 50%' },
    lots_men: { src: 'media/photos/lots_men.webp', alt: 'A lot of men', pos: '50% 50%' },
    lots_women: { src: 'media/photos/lots_women.webp', alt: 'A lot of women', pos: '50% 50%' },
    lots_rocks: { src: 'media/photos/lots_rocks.webp', alt: 'A beach covered in rocks', pos: '50% 50%' },
    lots_zebras: { src: 'media/photos/lots_zebras.webp', alt: 'A big herd of zebras', pos: '50% 50%' },
    lots_eggs: { src: 'media/photos/lots_eggs.webp', alt: 'Hundreds of eggs', pos: '50% 50%' },
    lots_fish: { src: 'media/photos/lots_fish.webp', alt: 'A big school of fish', pos: '50% 50%' },
    lots_houses: { src: 'media/photos/lots_houses.webp', alt: 'A lot of houses', pos: '50% 50%' },
    lots_stars: { src: 'media/photos/lots_stars.webp', alt: 'A sky full of stars', pos: '50% 50%' },
    lots_bikes: { src: 'media/photos/lots_bikes.webp', alt: 'Hundreds of parked bikes', pos: '50% 50%' },
    lots_boats: { src: 'media/photos/lots_boats.webp', alt: 'A harbour full of boats', pos: '50% 50%' },
    lots_beds: { src: 'media/photos/lots_beds.webp', alt: 'Rows of beds', pos: '50% 50%' },
    lots_cars: { src: 'media/photos/lots_cars.webp', alt: 'A full parking lot', pos: '50% 50%' },
    lots_planes: { src: 'media/photos/lots_planes.webp', alt: 'A lot of planes', pos: '50% 50%' },
    lots_clothes: { src: 'media/photos/lots_clothes.webp', alt: 'A big pile of clothes', pos: '50% 50%' },
    lots_books: { src: 'media/photos/lots_books.webp', alt: 'A library full of books', pos: '50% 50%' },
    lots_dogs: { src: 'media/photos/lots_dogs.webp', alt: 'A lot of dogs', pos: '50% 50%' },
    lots_cats: { src: 'media/photos/lots_cats.webp', alt: 'A lot of cats', pos: '50% 50%' },
    lots_food: { src: 'media/photos/lots_food.webp', alt: 'A table full of food', pos: '50% 50%' },
    lots_water: { src: 'media/photos/lots_water.webp', alt: 'A big waterfall', pos: '50% 50%' },
    little_water: { src: 'media/photos/little_water.webp', alt: 'A little water in a glass', pos: '50% 50%' },
    little_food: { src: 'media/photos/little_food.webp', alt: 'A little food on a plate', pos: '50% 50%' },
    ball_pit: { src: 'media/photos/ball_pit.webp', alt: 'A ball pit full of blue balls', pos: '50% 50%' },
    bed_for_dogs: { src: 'media/photos/bed_for_dogs.webp', alt: 'A dog in a dog bed', pos: '50% 50%' },
    bed_for_baby: { src: 'media/photos/bed_for_baby.webp', alt: 'A baby in a crib', pos: '50% 45%' },
    baby_turtle: { src: 'media/photos/baby_turtle.webp', alt: 'A baby turtle', pos: '50% 50%' },
    lots_baby_turtles: { src: 'media/photos/lots_baby_turtles.webp', alt: 'A lot of baby turtles', pos: '50% 50%' },
    private_jet: { src: 'media/photos/private_jet.webp', alt: 'A small private jet', pos: '50% 50%' },
    small_plane: { src: 'media/photos/small_plane.webp', alt: 'A small plane', pos: '50% 50%' },
    little_coffee: { src: 'media/photos/little_coffee.webp', alt: 'A little coffee in a small cup', pos: '50% 50%' },
    lots_cups: { src: 'media/photos/lots_cups.webp', alt: 'A lot of cups', pos: '50% 50%' },
    lots_birds: { src: 'media/photos/lots_birds.webp', alt: 'A big flock of birds', pos: '50% 50%' },
    lots_horses: { src: 'media/photos/lots_horses.webp', alt: 'A herd of horses', pos: '50% 50%' },
    baby_mermaid: { src: 'media/photos/baby_mermaid.webp', alt: 'A baby dressed as a mermaid', pos: '50% 50%' },
    cat_coffee: { src: 'media/photos/cat_coffee.webp', alt: 'A cat with a cup of coffee', pos: '50% 45%' },
    bonsai: { src: 'media/photos/bonsai.webp', alt: 'A small bonsai tree', pos: '50% 50%' },
    big_rock: { src: 'media/photos/big_rock.webp', alt: 'A big rock', pos: '50% 50%' },
    short_glass: { src: 'media/photos/short_glass.webp', alt: 'A small glass of water', pos: '50% 50%' },
    pony: { src: 'media/photos/pony.webp', alt: 'A small pony', pos: '50% 50%' },
    ostrich: { src: 'media/photos/ostrich.webp', alt: 'An ostrich, a big bird', pos: '50% 45%' },
    hummingbird: { src: 'media/photos/hummingbird.webp', alt: 'A hummingbird, a small bird', pos: '50% 50%' },
    ostrich_egg: { src: 'media/photos/ostrich_egg.webp', alt: 'A large ostrich egg', pos: '50% 50%' },
    big_cats: { src: 'media/photos/big_cats.webp', alt: 'Big cats: a tiger and a lion', pos: '50% 50%' },
    man_ostriches: { src: 'media/photos/man_ostriches.webp', alt: 'A man and seven large birds', pos: '50% 45%' },
    old_things: { src: 'media/photos/old_things.webp', alt: 'Old things', pos: '50% 50%' },
    new_things: { src: 'media/photos/new_things.webp', alt: 'New things', pos: '50% 50%' },
    old_shoes: { src: 'media/photos/old_shoes.webp', alt: 'Old shoes', pos: '50% 50%' },
    old_bike: { src: 'media/photos/old_bike.webp', alt: 'An old bicycle', pos: '50% 50%' },
    old_boat: { src: 'media/photos/old_boat.webp', alt: 'An old boat', pos: '50% 50%' },
    old_phone: { src: 'media/photos/old_phone.webp', alt: 'An old phone', pos: '50% 50%' },
    old_photo: { src: 'media/photos/old_photo.webp', alt: 'An old black-and-white photograph', pos: '50% 50%' },
    little_old_house: { src: 'media/photos/little_old_house.webp', alt: 'A little old house', pos: '50% 50%' },
    big_new_house: { src: 'media/photos/big_new_house.webp', alt: 'A big new house', pos: '50% 50%' },
    old_red_plane: { src: 'media/photos/old_red_plane.webp', alt: 'A little old red airplane', pos: '50% 50%' },
    blue_bird: { src: 'media/photos/blue_bird.webp', alt: 'A blue bird', pos: '50% 50%' },
    red_bird: { src: 'media/photos/red_bird.webp', alt: 'A red bird', pos: '50% 50%' },
    blue_eggs: { src: 'media/photos/blue_eggs.webp', alt: 'Blue eggs in a nest', pos: '50% 50%' },
    red_egg: { src: 'media/photos/red_egg.webp', alt: 'One red egg', pos: '50% 50%' },
    fish_eggs: { src: 'media/photos/fish_eggs.webp', alt: 'Fish eggs', pos: '50% 50%' },
    blueberries: { src: 'media/photos/blueberries.webp', alt: 'Blueberries', pos: '50% 50%' },
    baby_shoes: { src: 'media/photos/baby_shoes.webp', alt: 'Baby shoes', pos: '50% 50%' },
    baby_socks: { src: 'media/photos/baby_socks.webp', alt: 'Baby socks', pos: '50% 50%' },
    lots_shoes: { src: 'media/photos/lots_shoes.webp', alt: 'Lots of new shoes', pos: '50% 50%' },
    lots_socks: { src: 'media/photos/lots_socks.webp', alt: 'Lots of socks', pos: '50% 50%' },
    cat_milk: { src: 'media/photos/cat_milk.webp', alt: 'A cat drinking milk', pos: '50% 50%' },
    cracked_phone: { src: 'media/photos/cracked_phone.webp', alt: 'A phone with a broken screen', pos: '50% 50%' },
    red_dress: { src: 'media/photos/red_dress.webp', alt: 'A red dress', pos: '50% 40%' },
    phones_group: { src: 'media/photos/phones_group.webp', alt: 'Phones', pos: '50% 50%' },
    photos_group: { src: 'media/photos/photos_group.webp', alt: 'Photos', pos: '50% 50%' },
    kids_bikes: { src: 'media/photos/kids_bikes.webp', alt: 'Bikes for kids', pos: '50% 50%' },
    four_kids_bikes: { src: 'media/photos/four_kids_bikes.webp', alt: 'Four kids and four bikes', pos: '50% 45%' },
    lots_starfish: { src: 'media/photos/lots_starfish.webp', alt: 'A lot of starfish', pos: '50% 50%' },
    six_little_kids: { src: 'media/photos/six_little_kids.webp', alt: 'Six little kids', pos: '50% 45%' },
    two_coffees: { src: 'media/photos/two_coffees.webp', alt: 'Two cups of coffee', pos: '50% 50%' },
    two_black_coffees: { src: 'media/photos/two_black_coffees.webp', alt: 'Two cups of black coffee', pos: '50% 50%' },
    two_small_dogs: { src: 'media/photos/two_small_dogs.webp', alt: 'Two small dogs', pos: '50% 50%' },
    mermaids_group: { src: 'media/photos/mermaids_group.webp', alt: 'Three mermaids', pos: '50% 45%' },
    red_flowers: { src: 'media/photos/red_flowers.webp', alt: 'Red flowers', pos: '50% 50%' },
    white_flowers: { src: 'media/photos/white_flowers.webp', alt: 'White flowers', pos: '50% 50%' },
    tables_chairs: { src: 'media/photos/tables_chairs.webp', alt: 'Tables and chairs', pos: '50% 50%' },
    table_white_chairs: { src: 'media/photos/table_white_chairs.webp', alt: 'A table and seven white chairs', pos: '50% 50%' },
    table_yellow_chairs: { src: 'media/photos/table_yellow_chairs.webp', alt: 'A table and two yellow chairs', pos: '50% 50%' },
    red_boat: { src: 'media/photos/red_boat.webp', alt: 'A small red boat', pos: '50% 50%' },
    blue_books: { src: 'media/photos/blue_books.webp', alt: 'A little blue book and a big blue book', pos: '50% 50%' },
    blue_glass: { src: 'media/photos/blue_glass.webp', alt: 'A blue glass', pos: '50% 50%' },
    blue_red_cups: { src: 'media/photos/blue_red_cups.webp', alt: 'Blue cups and red cups', pos: '50% 50%' },
    small_blue_cup: { src: 'media/photos/small_blue_cup.webp', alt: 'A small blue cup', pos: '50% 50%' },
    old_blue_book: { src: 'media/photos/old_blue_book.webp', alt: 'An old blue book', pos: '50% 50%' },
    black_clothes: { src: 'media/photos/black_clothes.webp', alt: 'Black clothes', pos: '50% 50%' },
    red_clothes: { src: 'media/photos/red_clothes.webp', alt: 'Red clothes', pos: '50% 50%' },
    girl_red_black_clothes: { src: 'media/photos/girl_red_black_clothes.webp', alt: 'A girl in red and black clothes', pos: '50% 40%' },
    black_laptop: { src: 'media/photos/black_laptop.webp', alt: 'A black computer', pos: '50% 50%' },
    blue_houseboat: { src: 'media/photos/blue_houseboat.webp', alt: 'A blue houseboat', pos: '50% 50%' },
    red_boathouse: { src: 'media/photos/red_boathouse.webp', alt: 'A red boathouse and blue water', pos: '50% 50%' },
    big_black_dog: { src: 'media/photos/big_black_dog.webp', alt: 'A big black dog', pos: '50% 50%' },
    red_birdhouse: { src: 'media/photos/red_birdhouse.webp', alt: 'A little red birdhouse', pos: '50% 50%' },
    black_book: { src: 'media/photos/black_book.webp', alt: 'A black book', pos: '50% 50%' },
    red_toy_plane: { src: 'media/photos/red_toy_plane.webp', alt: 'A little red plane', pos: '50% 50%' },
    black_car: { src: 'media/photos/black_car.webp', alt: 'A new black car', pos: '50% 50%' },
    blue_glasses: { src: 'media/photos/blue_glasses.webp', alt: 'Big blue glasses', pos: '50% 50%' },
    red_bike_small: { src: 'media/photos/red_bike_small.webp', alt: 'A little red bike', pos: '50% 50%' },
    blue_boat: { src: 'media/photos/blue_boat.webp', alt: 'A blue boat', pos: '50% 50%' },
    red_coffee_cup: { src: 'media/photos/red_coffee_cup.webp', alt: 'A red cup of coffee', pos: '50% 50%' },
    blue_star: { src: 'media/photos/blue_star.webp', alt: 'One blue star', pos: '50% 50%' },
    red_glasses: { src: 'media/photos/red_glasses.webp', alt: 'Red glasses', pos: '50% 50%' },
    big_blue_cup: { src: 'media/photos/big_blue_cup.webp', alt: 'A big blue cup', pos: '50% 50%' },
    red_blue_toy_planes: { src: 'media/photos/red_blue_toy_planes.webp', alt: 'A red plane and a blue plane', pos: '50% 50%' },
    blue_fish: { src: 'media/photos/blue_fish.webp', alt: 'A blue fish', pos: '50% 50%' },
    colorful_bird: { src: 'media/photos/colorful_bird.webp', alt: 'A blue, red and black bird', pos: '50% 50%' },
    red_shoes: { src: 'media/photos/red_shoes.webp', alt: 'Red shoes', pos: '50% 50%' },
    blue_shoes: { src: 'media/photos/blue_shoes.webp', alt: 'Blue shoes', pos: '50% 50%' },
    new_black_shoes: { src: 'media/photos/new_black_shoes.webp', alt: 'New black shoes', pos: '50% 50%' },
    black_sock: { src: 'media/photos/black_sock.webp', alt: 'A big black sock', pos: '50% 50%' },
    red_blue_black_socks: { src: 'media/photos/red_blue_black_socks.webp', alt: 'Red socks, blue socks, black socks', pos: '50% 50%' },
    red_socks: { src: 'media/photos/red_socks.webp', alt: 'Red socks', pos: '50% 50%' },
    old_socks: { src: 'media/photos/old_socks.webp', alt: 'Old socks', pos: '50% 50%' },
    white_hen: { src: 'media/photos/white_hen.webp', alt: 'A white hen', pos: '50% 50%' },
    white_duck: { src: 'media/photos/white_duck.webp', alt: 'A white duck', pos: '50% 50%' },
    white_egg: { src: 'media/photos/white_egg.webp', alt: 'A white egg', pos: '50% 50%' },
    white_shoes: { src: 'media/photos/white_shoes.webp', alt: 'White shoes', pos: '50% 50%' },
    bw_shoes: { src: 'media/photos/bw_shoes.webp', alt: 'Black-and-white shoes', pos: '50% 50%' },
    white_house_plain: { src: 'media/photos/white_house_plain.webp', alt: 'A white house', pos: '50% 50%' },
    black_horse: { src: 'media/photos/black_horse.webp', alt: 'A black horse', pos: '50% 50%' },
    red_house_yellow_trees: { src: 'media/photos/red_house_yellow_trees.webp', alt: 'A little red house and yellow trees', pos: '50% 50%' },
    lots_yellow_chairs: { src: 'media/photos/lots_yellow_chairs.webp', alt: 'Lots of yellow chairs', pos: '50% 50%' },
    lots_white_chairs: { src: 'media/photos/lots_white_chairs.webp', alt: 'Lots of white chairs', pos: '50% 50%' },
    old_yellow_chair: { src: 'media/photos/old_yellow_chair.webp', alt: 'An old yellow chair', pos: '50% 50%' },
    white_coffee_table: { src: 'media/photos/white_coffee_table.webp', alt: 'A white coffee table', pos: '50% 60%' },
    red_chair: { src: 'media/photos/red_chair.webp', alt: 'A red chair', pos: '50% 50%' },
    white_cup: { src: 'media/photos/white_cup.webp', alt: 'A white cup', pos: '50% 50%' },
    old_bw_movie: { src: 'media/photos/old_bw_movie.webp', alt: 'An old black-and-white movie', pos: '50% 50%' },
    yellow_bananas: { src: 'media/photos/yellow_bananas.webp', alt: 'Yellow bananas', pos: '50% 50%' },
    drink: { src: 'media/photos/drink.webp', alt: 'A girl drinking a glass of water', pos: '50% 40%' },
    dress: { src: 'media/photos/dress.webp', alt: 'A blue dress', pos: '50% 50%' },
    old_dress: { src: 'media/photos/old_dress.webp', alt: 'An old dress', pos: '50% 50%' },
    black_dress: { src: 'media/photos/black_dress.webp', alt: 'A little black dress', pos: '50% 50%' },
    yellow_dress: { src: 'media/photos/yellow_dress.webp', alt: 'A yellow dress', pos: '50% 35%' },
    kilt_warrior: { src: 'media/photos/kilt_warrior.webp', alt: 'A Scottish man in a kilt', pos: '50% 35%' },
    the_white_house: { src: 'media/photos/the_white_house.webp', alt: 'The White House in Washington', pos: '50% 50%' },
    white_bird: { src: 'media/photos/white_bird.webp', alt: 'A large white bird', pos: '50% 50%' },
    dog_bw: { src: 'media/photos/dog_bw.webp', alt: 'A black-and-white dog', pos: '50% 45%' },
    magpie: { src: 'media/photos/magpie.webp', alt: 'A black-and-white bird', pos: '50% 50%' },
    pinto_horse: { src: 'media/photos/pinto_horse.webp', alt: 'A black-and-white horse', pos: '50% 50%' },
    yellow_shoes: { src: 'media/photos/yellow_shoes.webp', alt: 'Yellow shoes', pos: '50% 50%' },
    yellow_fish: { src: 'media/photos/yellow_fish.webp', alt: 'A yellow fish', pos: '50% 50%' },
    yellow_ball: { src: 'media/photos/yellow_ball.webp', alt: 'A yellow ball', pos: '50% 50%' },
    blue_flowers: { src: 'media/photos/blue_flowers.webp', alt: 'Blue flowers', pos: '50% 50%' },
    red_flower: { src: 'media/photos/red_flower.webp', alt: 'A red flower', pos: '50% 50%' },
    white_flower: { src: 'media/photos/white_flower.webp', alt: 'A white flower', pos: '50% 50%' },
    white_chair: { src: 'media/photos/white_chair.webp', alt: 'A white chair', pos: '50% 50%' },
    yellow_chair: { src: 'media/photos/yellow_chair.webp', alt: 'A yellow chair', pos: '50% 50%' },
    blue_chairs: { src: 'media/photos/blue_chairs.webp', alt: 'Six blue chairs and one yellow chair', pos: '50% 50%' },
    plane_seats: { src: 'media/photos/plane_seats.webp', alt: 'Airplane seats', pos: '50% 50%' },
    kid_in_bed: { src: 'media/photos/kid_in_bed.webp', alt: 'A kid in bed', pos: '50% 45%' },
    kid_on_bed: { src: 'media/photos/kid_on_bed.webp', alt: 'A kid on a bed', pos: '50% 45%' },
    friends_on_car: { src: 'media/photos/friends_on_car.webp', alt: 'People on a car', pos: '50% 45%' },
    people_on_roof: { src: 'media/photos/people_on_roof.webp', alt: 'People on the house', pos: '50% 45%' },
    monkey: { src: 'media/photos/monkey.webp', alt: 'A monkey', pos: '50% 50%' },
    plane_for_kids: { src: 'media/photos/plane_for_kids.webp', alt: 'Lily in a playground airplane', pos: '50% 40%' },
    dlg_l06_few_kids: { src: 'media/photos/dlg_l06_few_kids.webp', alt: 'Sam at a café: I have a few kids', pos: '50% 40%' },
    dlg_l06_six_kids: { src: 'media/photos/dlg_l06_six_kids.webp', alt: 'Sam: Six! Maya is surprised', pos: '50% 40%' },
    dlg_l06_no_plane: { src: 'media/photos/dlg_l06_no_plane.webp', alt: 'Maya and Sam: do we have an airplane? No!', pos: '50% 40%' },
    dlg_l06_lily_bed: { src: 'media/photos/dlg_l06_lily_bed.webp', alt: "Lily has a bed, and Maya doesn't", pos: '50% 40%' },
    dlg_l06_sam_floor: { src: 'media/photos/dlg_l06_sam_floor.webp', alt: "Maya and Lily have a bed, and Sam doesn't", pos: '50% 40%' },
    dlg_l07_maya_coffee: { src: 'media/photos/dlg_l07_maya_coffee.webp', alt: 'Maya drinks coffee and offers Sam some', pos: '50% 40%' },
    dlg_l07_no_thanks: { src: 'media/photos/dlg_l07_no_thanks.webp', alt: "Sam: No thank you, I don't drink coffee", pos: '50% 40%' },
    dlg_l08_maya_coffee_lily: { src: 'media/photos/dlg_l08_maya_coffee_lily.webp', alt: "Maya drinks coffee; Lily doesn't", pos: '50% 40%' },
    dlg_l08_lily_water: { src: 'media/photos/dlg_l08_lily_water.webp', alt: 'Lily drinks water', pos: '50% 40%' },
    dlg_l09_cat: { src: 'media/photos/dlg_l09_cat.webp', alt: "Sam: Cats don't drink coffee! Maya: This cat does!", pos: '50% 40%' },
    dlg_l09_we: { src: 'media/photos/dlg_l09_we.webp', alt: 'Maya and Sam: we', pos: '50% 40%' },
    dlg_l09_you: { src: 'media/photos/dlg_l09_you.webp', alt: 'Maya and Sam point at each other: you', pos: '50% 40%' },
    dlg_l09_shoes_ask: { src: 'media/photos/dlg_l09_shoes_ask.webp', alt: 'Sam asks Maya about her shoes', pos: '50% 40%' },
    dlg_l09_blue_shoes: { src: 'media/photos/dlg_l09_blue_shoes.webp', alt: 'Maya: Yes, I have blue shoes!', pos: '50% 40%' },
    dlg_l09_black_shoes: { src: 'media/photos/dlg_l09_black_shoes.webp', alt: 'Maya: Yes, I have black shoes!', pos: '50% 40%' },
    dlg_l09_no_red_shoes: { src: 'media/photos/dlg_l09_no_red_shoes.webp', alt: "Maya: No, I don't have any red shoes", pos: '50% 40%' },
    dlg_l09_cafe: { src: 'media/photos/dlg_l09_cafe.webp', alt: 'Maya orders a small coffee at a café', pos: '50% 40%' },
    dlg_l09_doctor: { src: 'media/photos/dlg_l09_doctor.webp', alt: 'The doctor: drink a lot of water!', pos: '50% 40%' },
    dlg_l09_sam_mirror: { src: 'media/photos/dlg_l09_sam_mirror.webp', alt: "Sam looks in a mirror: I'm old!", pos: '50% 40%' },
    dlg_l09_comfort: { src: 'media/photos/dlg_l09_comfort.webp', alt: "Maya: No, you're not old!", pos: '50% 40%' },
    dlg_l09_both_mugs: { src: 'media/photos/dlg_l09_both_mugs.webp', alt: 'Maya and Sam each hold a mug of coffee', pos: '50% 40%' },
    dlg_l09_sam_yuck: { src: 'media/photos/dlg_l09_sam_yuck.webp', alt: 'Sam sips the coffee and makes a face', pos: '50% 40%' },
    dlg_l10_white_dress: { src: 'media/photos/dlg_l10_white_dress.webp', alt: 'At the dress shop: we have this white dress', pos: '50% 40%' },
    dlg_l10_coffee_table: { src: 'media/photos/dlg_l10_coffee_table.webp', alt: 'We need a coffee table in here', pos: '50% 40%' },
  };

  const ALIASES = {
    car: 'car_red',
    baby: 'leo',
    man: 'sam',
    woman: 'maya',
    mother: 'maya',
    child: 'lily',
    kid: 'lily',
    grandma: 'rosa',
    grandpa: 'tom',
    granddaughter: 'lily',
    grandson: 'boy',
    single: 'ben',
    boyfriend: 'alex',
    girlfriend: 'sara',
    soccer_ball: 'ball',
    bunny_rabbit: 'rabbit',
    bunny: 'rabbit',
    doggy: 'puppy',
    kitty_cat: 'kitten',
    kitty: 'kitten',
    horsy: 'horse'
  };

  const SOUNDS = {
    dog: { src: 'media/sounds/dog.mp3', label: 'Dog barking', emoji: '🔊' },
    cat: { src: 'media/sounds/cat.mp3', label: 'Cat meowing', emoji: '🔊' },
    phone: { src: 'media/sounds/phone.mp3', label: 'Phone ringing', emoji: '🔊' },
    computer: { src: 'media/sounds/computer.mp3', label: 'Keyboard typing', emoji: '🔊' },
    car: { src: 'media/sounds/car.mp3', label: 'Car horn', emoji: '🔊' },
    bird: { src: 'media/sounds/bird.mp3', label: 'Bird chirping', emoji: '🔊' },
    horse: { src: 'media/sounds/horse.mp3', label: 'Horse neigh', emoji: '🔊' },
    fish: { src: 'media/sounds/fish.mp3', label: 'Water splash', emoji: '🔊' },
    baby: { src: 'media/sounds/baby.mp3', label: 'Baby giggle', emoji: '🔊' },
    photo: { src: 'media/sounds/photo.mp3', label: 'Camera shutter', emoji: '🔊' },
    water: { src: 'media/sounds/water.mp3', label: 'Water pouring', emoji: '🔊' },
    book: { src: 'media/sounds/book.mp3', label: 'Page turning', emoji: '🔊' },
    people: { src: 'media/sounds/people.mp3', label: 'Warm applause', emoji: '🔊' },
    money: { src: 'media/sounds/money.mp3', label: 'Coins clinking', emoji: '🔊' },
    ball: { src: 'media/sounds/ball.mp3', label: 'Ball bounce', emoji: '🔊' },
    egg: { src: 'media/sounds/egg.mp3', label: 'Egg crack', emoji: '🔊' },
    boat: { src: 'media/sounds/boat.mp3', label: 'Lake water', emoji: '🔊' },
    bike: { src: 'media/sounds/bike.mp3', label: 'Bicycle bell', emoji: '🔊' },
    airplane: { src: 'media/sounds/airplane.mp3', label: 'Airplane flying', emoji: '🔊' },
    helicopter: { src: 'media/sounds/helicopter.mp3', label: 'Helicopter blades', emoji: '🔊' },
    train: { src: 'media/sounds/train.mp3', label: 'Train passing', emoji: '🔊' },
    motorcycle: { src: 'media/sounds/motorcycle.mp3', label: 'Motorcycle engine', emoji: '🔊' },
    truck: { src: 'media/sounds/truck.mp3', label: 'Truck horn', emoji: '🔊' },
    bus: { src: 'media/sounds/bus.mp3', label: 'City bus', emoji: '🔊' },
    ship: { src: 'media/sounds/ship.mp3', label: 'Ocean ship horn', emoji: '🔊' },
    cow: { src: 'media/sounds/cow.mp3', label: 'Cow mooing', emoji: '🔊' },
    pig: { src: 'media/sounds/pig.mp3', label: 'Pig oinking', emoji: '🔊' },
    goat: { src: 'media/sounds/goat.mp3', label: 'Goat bleating', emoji: '🔊' },
    sheep: { src: 'media/sounds/sheep.mp3', label: 'Sheep baaing', emoji: '🔊' },
    duck: { src: 'media/sounds/duck.mp3', label: 'Duck quacking', emoji: '🔊' },
    chicken: { src: 'media/sounds/chicken.mp3', label: 'Chicken clucking', emoji: '🔊' },
    elephant: { src: 'media/sounds/elephant.mp3', label: 'Elephant trumpet', emoji: '🔊' },
    mouse: { src: 'media/sounds/mouse.mp3', label: 'Mouse squeak', emoji: '🔊' },
    rain: { src: 'media/sounds/rain.mp3', label: 'Rainfall', emoji: '🔊' },
    ocean: { src: 'media/sounds/ocean.mp3', label: 'Ocean waves', emoji: '🔊' },
    wind: { src: 'media/sounds/wind.mp3', label: 'Wind blowing', emoji: '🔊' },
    coffee: { src: 'media/sounds/coffee.mp3', label: 'Pouring coffee', emoji: '🔊' },
    cooking: { src: 'media/sounds/cooking.mp3', label: 'Cooking sizzle', emoji: '🔊' },
    eating: { src: 'media/sounds/eating.mp3', label: 'Crisp bite', emoji: '🔊' },
    applause: { src: 'media/sounds/applause.mp3', label: 'Crowd applause', emoji: '🔊' },
    laugh: { src: 'media/sounds/laugh.mp3', label: 'Warm laughter', emoji: '🔊' },
    basketball: { src: 'media/sounds/basketball.mp3', label: 'Basketball bounce', emoji: '🔊' },
    tennis: { src: 'media/sounds/tennis.mp3', label: 'Tennis hit', emoji: '🔊' },
    school_bell: { src: 'media/sounds/school_bell.mp3', label: 'School bell', emoji: '🔊' },
    music: { src: 'media/sounds/music.mp3', label: 'Guitar strum', emoji: '🔊' },
    video_game: { src: 'media/sounds/video_game.mp3', label: 'Game sound effect', emoji: '🔊' },
    door: { src: 'media/sounds/door.mp3', label: 'Door knock', emoji: '🔊' }
  };

  const REELS = {
    baby: {
      label: 'Baby',
      video: 'media/videos/baby_reel.mp4',
      shots: [
        { src: 'media/photos/disambig/baby_1.webp', alt: 'The-Power-of-an-Infants-Smile-Maternal-Physiological-Responses-to-Infant-Emotional-Expressions-pone.0129672.s001', caption: 'The-Power-of-an-Infants-Smile-Maternal-Physiological-Respons' },
        { src: 'media/photos/disambig/baby_2.webp', alt: 'The-Power-of-an-Infants-Smile-Maternal-Physiological-Responses-to-Infant-Emotional-Expressions-pone.0129672.s002', caption: 'The-Power-of-an-Infants-Smile-Maternal-Physiological-Respons' },
        { src: 'media/photos/disambig/baby_3.webp', alt: 'Toddler playing with toys', caption: 'Toddler playing with toys' }
      ]
    },
    bird: {
      label: 'Bird',
      video: 'media/videos/bird_reel.mp4',
      shots: [
        { src: 'media/photos/disambig/bird_1.webp', alt: 'Birds flying above the ocean', caption: 'Birds flying above the ocean' },
        { src: 'media/photos/disambig/bird_2.webp', alt: 'Black bird in California', caption: 'Black bird in California' },
        { src: 'media/photos/disambig/bird_3.webp', alt: 'Duck on a rock', caption: 'Duck on a rock' }
      ]
    },
    book: {
      label: 'Book',
      video: 'media/videos/book_reel.mp4',
      shots: [
        { src: 'media/photos/disambig/book_1.webp', alt: 'A man reading a book at home late at night', caption: 'A man reading a book at home late at night' },
        { src: 'media/photos/disambig/book_2.webp', alt: 'Drinking coffee and reading a book in Paris', caption: 'Drinking coffee and reading a book in Paris' },
        { src: 'media/photos/disambig/book_3.webp', alt: 'Woman reading a book and drinking tea', caption: 'Woman reading a book and drinking tea' }
      ]
    },
    boy: {
      label: 'Boy',
      video: 'media/videos/boy_reel.mp4',
      shots: [
        { src: 'media/photos/disambig/boy_1.webp', alt: 'Boy playing with Christmas toys', caption: 'Boy playing with Christmas toys' },
        { src: 'media/photos/disambig/boy_2.webp', alt: 'A teenage boy walking along a street', caption: 'A teenage boy walking along a street' },
        { src: 'media/photos/disambig/boy_3.webp', alt: 'Boy with headphones walks to school', caption: 'Boy with headphones walks to school' },
        { src: 'media/photos/disambig/boy_4.webp', alt: 'Boy in a Santa hat', caption: 'Boy in a Santa hat' }
      ]
    },
    car: {
      label: 'Car',
      video: 'media/videos/car_reel.mp4',
      shots: [
        { src: 'media/photos/disambig/car_1.webp', alt: 'Cars driving on busy street', caption: 'Cars driving on busy street' },
        { src: 'media/photos/disambig/car_2.webp', alt: 'Man driving a car', caption: 'Man driving a car' },
        { src: 'media/photos/disambig/car_3.webp', alt: 'A white car driving on the road', caption: 'A white car driving on the road' }
      ]
    },
    cat: {
      label: 'Cat',
      video: 'media/videos/cat_reel.mp4',
      shots: [
        { src: 'media/photos/disambig/cat_1.webp', alt: 'A grey and white cat licks its lips', caption: 'A grey and white cat licks its lips' },
        { src: 'media/photos/disambig/cat_2.webp', alt: 'Cat in the grass', caption: 'Cat in the grass' },
        { src: 'media/photos/disambig/cat_3.webp', alt: 'A gorgeous black cat sitting on a carpet', caption: 'A gorgeous black cat sitting on a carpet' }
      ]
    },
    clothes: {
      label: 'Clothes',
      video: 'media/videos/clothes_reel.mp4',
      shots: [
        { src: 'media/photos/disambig/clothes_1.webp', alt: 'Woman looking through clothes', caption: 'Woman looking through clothes' },
        { src: 'media/photos/disambig/clothes_2.webp', alt: 'Woman Browses Clothes at Street Market', caption: 'Woman Browses Clothes at Street Market' },
        { src: 'media/photos/disambig/clothes_3.webp', alt: 'Looking through a clothing rack', caption: 'Looking through a clothing rack' }
      ]
    },
    dog: {
      label: 'Dog',
      video: 'media/videos/dog_reel.mp4',
      shots: [
        { src: 'media/photos/disambig/dog_1.webp', alt: 'Golden retriever eating a snack', caption: 'Golden retriever eating a snack' },
        { src: 'media/photos/disambig/dog_2.webp', alt: 'Golden Retriever and Border Collie', caption: 'Golden Retriever and Border Collie' },
        { src: 'media/photos/disambig/dog_3.webp', alt: 'Black dog playing in a garden', caption: 'Black dog playing in a garden' }
      ]
    },
    fish: {
      label: 'Fish',
      video: 'media/videos/fish_reel.mp4',
      shots: [
        { src: 'media/photos/disambig/fish_1.webp', alt: 'Fish Pond', caption: 'Fish Pond' },
        { src: 'media/photos/disambig/fish_2.webp', alt: 'Red fish in a pond', caption: 'Red fish in a pond' },
        { src: 'media/photos/disambig/fish_3.webp', alt: 'Swimming goldfish', caption: 'Swimming goldfish' }
      ]
    },
    flower: {
      label: 'Flower',
      video: 'media/videos/flower_reel.mp4',
      shots: [
        { src: 'media/photos/disambig/flower_1.webp', alt: 'White flowers in the park', caption: 'White flowers in the park' },
        { src: 'media/photos/disambig/flower_2.webp', alt: 'Flowers and bees', caption: 'Flowers and bees' },
        { src: 'media/photos/disambig/flower_3.webp', alt: 'Purple flowers in the grass', caption: 'Purple flowers in the grass' }
      ]
    },
    food: {
      label: 'Food',
      video: 'media/videos/food_reel.mp4',
      shots: [
        { src: 'media/photos/disambig/food_1.webp', alt: 'Breakfast dishes', caption: 'Breakfast dishes' },
        { src: 'media/photos/disambig/food_2.webp', alt: 'Making breakfast whilst camping', caption: 'Making breakfast whilst camping' },
        { src: 'media/photos/disambig/food_3.webp', alt: 'Preparing a meal', caption: 'Preparing a meal' },
        { src: 'media/photos/disambig/food_4.webp', alt: 'Picking up a slice of pizza', caption: 'Picking up a slice of pizza' }
      ]
    },
    girl: {
      label: 'Girl',
      video: 'media/videos/girl_reel.mp4',
      shots: [
        { src: 'media/photos/disambig/girl_1.webp', alt: 'A girl smiling and taking a selfie at a street café', caption: 'A girl smiling and taking a selfie at a street café' },
        { src: 'media/photos/disambig/girl_2.webp', alt: 'An attractive girl smiling at the camera', caption: 'An attractive girl smiling at the camera' },
        { src: 'media/photos/disambig/girl_3.webp', alt: 'Girl smiling in a coffee shop', caption: 'Girl smiling in a coffee shop' },
        { src: 'media/photos/disambig/girl_4.webp', alt: 'A joyful girl smiling and laughing', caption: 'A joyful girl smiling and laughing' }
      ]
    },
    horse: {
      label: 'Horse',
      video: 'media/videos/horse_reel.mp4',
      shots: [
        { src: 'media/photos/disambig/horse_1.webp', alt: 'Horses in a rainforest', caption: 'Horses in a rainforest' },
        { src: 'media/photos/disambig/horse_2.webp', alt: 'Two horses meeting', caption: 'Two horses meeting' },
        { src: 'media/photos/disambig/horse_3.webp', alt: 'Wild horses', caption: 'Wild horses' }
      ]
    },
    house: {
      label: 'House',
      video: 'media/videos/house_reel.mp4',
      shots: [
        { src: 'media/photos/disambig/house_1.webp', alt: 'House on a hill in Alentejo, Portugal', caption: 'House on a hill in Alentejo, Portugal' },
        { src: 'media/photos/disambig/house_2.webp', alt: 'Houses on a mountain', caption: 'Houses on a mountain' },
        { src: 'media/photos/disambig/house_3.webp', alt: 'Dutch houses by the canal', caption: 'Dutch houses by the canal' }
      ]
    },
    kids: {
      label: 'Kids',
      video: 'media/videos/kids_reel.mp4',
      shots: [
        { src: 'media/photos/disambig/kids_1.webp', alt: 'Children looking at Christmas decorations', caption: 'Children looking at Christmas decorations' },
        { src: 'media/photos/disambig/kids_2.webp', alt: 'Children playing on a beach', caption: 'Children playing on a beach' },
        { src: 'media/photos/disambig/kids_3.webp', alt: 'Children on amusement park ride', caption: 'Children on amusement park ride' }
      ]
    },
    man: {
      label: 'Man',
      video: 'media/videos/man_reel.mp4',
      shots: [
        { src: 'media/photos/disambig/man_1.webp', alt: 'An old man talking on his iPhone', caption: 'An old man talking on his iPhone' },
        { src: 'media/photos/disambig/man_2.webp', alt: 'Man poses for camera', caption: 'Man poses for camera' },
        { src: 'media/photos/disambig/man_3.webp', alt: 'Asian man using his a smartphone as a mirror', caption: 'Asian man using his a smartphone as a mirror' },
        { src: 'media/photos/disambig/man_4.webp', alt: 'Men laughing and talking', caption: 'Men laughing and talking' }
      ]
    },
    men: {
      label: 'Men',
      video: 'media/videos/men_reel.mp4',
      shots: [
        { src: 'media/photos/disambig/men_1.webp', alt: 'Men laughing and talking', caption: 'Men laughing and talking' },
        { src: 'media/photos/disambig/men_2.webp', alt: 'Two men cleaning a boat', caption: 'Two men cleaning a boat' },
        { src: 'media/photos/disambig/men_3.webp', alt: 'Men hanging out on mountain top', caption: 'Men hanging out on mountain top' }
      ]
    },
    people: {
      label: 'People',
      video: 'media/videos/people_reel.mp4',
      shots: [
        { src: 'media/photos/disambig/people_1.webp', alt: 'Group of friends hanging out', caption: 'Group of friends hanging out' },
        { src: 'media/photos/disambig/people_2.webp', alt: 'People walking in the city', caption: 'People walking in the city' },
        { src: 'media/photos/disambig/people_3.webp', alt: 'Two people walking downstairs quickly', caption: 'Two people walking downstairs quickly' }
      ]
    },
    person: {
      label: 'Person',
      video: 'media/videos/person_reel.mp4',
      shots: [
        { src: 'media/photos/disambig/person_1.webp', alt: 'A woman smiling', caption: 'A woman smiling' },
        { src: 'media/photos/disambig/person_2.webp', alt: 'Brunette woman smiling', caption: 'Brunette woman smiling' },
        { src: 'media/photos/disambig/person_3.webp', alt: 'Man smiling through plants', caption: 'Man smiling through plants' },
        { src: 'media/photos/disambig/person_4.webp', alt: 'An old man talking on his iPhone', caption: 'An old man talking on his iPhone' }
      ]
    },
    tree: {
      label: 'Tree',
      video: 'media/videos/tree_reel.mp4',
      shots: [
        { src: 'media/photos/disambig/tree_1.webp', alt: 'Young maple trees with yellow leaves surround a road.', caption: 'Young maple trees with yellow leaves surround a road.' },
        { src: 'media/photos/disambig/tree_2.webp', alt: 'Beautiful palm trees blowing in the wind', caption: 'Beautiful palm trees blowing in the wind' },
        { src: 'media/photos/disambig/tree_3.webp', alt: 'Trees in the misty forest', caption: 'Trees in the misty forest' }
      ]
    },
    vehicle: {
      label: 'Vehicle',
      video: 'media/videos/vehicle_reel.mp4',
      shots: [
        { src: 'media/photos/disambig/vehicle_1.webp', alt: 'Man driving a car', caption: 'Man driving a car' },
        { src: 'media/photos/disambig/vehicle_2.webp', alt: 'Man looks at a public transport schedule at a bus stop', caption: 'Man looks at a public transport schedule at a bus stop' },
        { src: 'media/photos/disambig/vehicle_3.webp', alt: 'A moving train', caption: 'A moving train' },
        { src: 'media/photos/disambig/vehicle_4.webp', alt: 'Airplane flying through the clouds', caption: 'Airplane flying through the clouds' }
      ]
    },
    water: {
      label: 'Water',
      video: 'media/videos/water_reel.mp4',
      shots: [
        { src: 'media/photos/disambig/water_1.webp', alt: 'Pouring water in a glass', caption: 'Pouring water in a glass' },
        { src: 'media/photos/disambig/water_2.webp', alt: 'Pouring a glass of water', caption: 'Pouring a glass of water' },
        { src: 'media/photos/disambig/water_3.webp', alt: 'Flowing water', caption: 'Flowing water' }
      ]
    },
    woman: {
      label: 'Woman',
      video: 'media/videos/woman_reel.mp4',
      shots: [
        { src: 'media/photos/disambig/woman_1.webp', alt: 'Young Woman Pulling Smartphone out of Her Pocket Outdoors', caption: 'Young Woman Pulling Smartphone out of Her Pocket Outdoors' },
        { src: 'media/photos/disambig/woman_2.webp', alt: 'Woman reading a book and drinking tea', caption: 'Woman reading a book and drinking tea' },
        { src: 'media/photos/disambig/woman_3.webp', alt: 'Woman on a beach in India', caption: 'Woman on a beach in India' },
        { src: 'media/photos/disambig/woman_4.webp', alt: 'A woman smiling while using her smartphone', caption: 'A woman smiling while using her smartphone' }
      ]
    },
    women: {
      label: 'Women',
      video: 'media/videos/women_reel.mp4',
      shots: [
        { src: 'media/photos/disambig/women_1.webp', alt: 'Women talking at a cafe', caption: 'Women talking at a cafe' },
        { src: 'media/photos/disambig/women_2.webp', alt: 'Women video calling outdoors', caption: 'Women video calling outdoors' },
        { src: 'media/photos/disambig/women_3.webp', alt: 'Women waving sparklers around', caption: 'Women waving sparklers around' }
      ]
    }
  };

  function resolvePhotoKey(s) {
    if (!s || !s.key) return null;
    const k = s.key;
    const cnt = s.count ? Number(s.count) : 0;

    // 1. Specific multi-attribute & Unit 1/2/3/4 variant keys FIRST
    if (k === 'maya' && s.glasses) return 'maya_glasses';
    if (k === 'lily' && s.outfit === 'dress') return 'lily_white_dress';
    if (k === 'lily' && s.outfit === 'coat') return 'lily_coat';
    if (k === 'mashup' && s.relation === 'riding') return 'mashup_lily_riding_horse';
    if (k === 'family_tree' && s.highlight === 'grandparents') return 'family_tree_grandparents';

    if (k === 'phone' && s.pointer === 'this' && cnt <= 1) return 'phone_near';
    if (k === 'phone' && s.color === 'blue' && s.age === 'new' && cnt <= 1) return 'phone_blue_new';
    if (k === 'computer' && s.pointer === 'that' && cnt <= 1) return 'computer_far';

    if (k === 'car' && s.pointer === 'that' && cnt <= 1) return 'car_far';
    if (k === 'car' && s.age === 'old' && cnt <= 1) return 'car_old';
    if (k === 'car' && s.age === 'new' && cnt <= 1) return 'car_new';
    if (k === 'car' && s.color === 'red' && !s.age && cnt <= 1) return 'car_red';
    if (k === 'car' && s.color === 'blue' && !s.age && cnt <= 1) return 'car_blue';

    if (k === 'dog' && s.size === 'big' && cnt <= 1) return 'dog_big';
    if (k === 'dog' && s.size === 'small' && cnt <= 1) return 'dog_small';
    if (k === 'elephant' && s.size === 'big' && cnt <= 1) return 'elephant';
    if (k === 'house' && s.size === 'big' && cnt <= 1) return 'house_big';
    if (k === 'house' && s.size === 'small' && cnt <= 1) return 'house_small';
    if (k === 'ball' && s.color === 'red' && s.size === 'big' && cnt <= 1) return 'ball_red_big';
    if (k === 'ball' && s.color === 'blue' && s.size === 'small' && cnt <= 1) return 'ball_blue_small';
    if (k === 'cat' && s.color === 'black' && cnt <= 1) return 'cat_black';
    if (k === 'book' && s.color === 'red' && s.age === 'old' && cnt <= 1) return 'book_red_old';
    if (k === 'dress' && s.color === 'white' && cnt <= 1) return 'dress_white';
    if (k === 'flower' && s.color === 'yellow' && cnt <= 1) return 'flower_yellow';
    if (k === 'in_vs_on' && (s.mode === 'in' || s.mode === 'on')) return `in_vs_on_${s.mode}`;

    if (k === 'coffee' && s.temp === 'hot' && cnt <= 1) return 'coffee_hot';
    if (k === 'water' && s.temp === 'cold' && cnt <= 1) return 'water_cold';
    if (k === 'sun' && s.bg === 'warm' && cnt <= 1) return 'sun_warm';
    if (k === 'sun' && s.bg === 'bright' && cnt <= 1) return 'sun';
    if (k === 'moon' && s.bg === 'dark' && cnt <= 1) return 'moon';
    if (k === 'come_and_go' && s.mode === 'come') return 'come_and_go_come';
    if (k === 'color_shades' && s.color === 'blue') return 'color_shades_blue';
    if (k === 'inside_vs_outside' && (s.mode === 'inside' || s.mode === 'outside')) return `inside_vs_outside_${s.mode}`;
    if (k === 'up_vs_down' && (s.mode === 'up' || s.mode === 'down')) return `up_vs_down_${s.mode}`;
    if (k === 'eat_in_vs_out' && (s.mode === 'in' || s.mode === 'out')) return `eat_in_vs_out_${s.mode}`;
    if (k === 'give_and_take' && (s.mode === 'give' || s.mode === 'take')) return `give_and_take_${s.mode}`;
    if (k === 'story_panel' && s.story) {
      const sk = `story_panel_${s.story}`;
      if (PHOTOS[sk]) return sk;
    }

    if (k === 'color_swatch' && s.color) {
      const ck = `color_${s.color}`;
      if (PHOTOS[ck]) return ck;
    }
    if (k === 'number_badge' && ['1', '2', '3', '4', '5', '6'].includes(String(s.num))) {
      return `hand_${s.num}`;
    }

    // 2. Exact photographic count variants
    if (cnt > 1) {
      if (k === 'dog' && (cnt === 2 || cnt === 3)) return `dogs_${cnt}`;
      if (k === 'book' && cnt === 2) return 'books_2_near';
      if (k === 'book' && cnt === 6) return 'book_6';
      if (k === 'house' && cnt === 2) return 'houses_2_far';
      if (k === 'apple' && (cnt === 2 || cnt === 3 || cnt === 6)) return `apple_${cnt}`;
      if (k === 'star' && (cnt === 4 || cnt === 5)) return `stars_${cnt}`;
      if (k === 'turtle' && (cnt === 2 || cnt === 6)) return `turtle_${cnt}`;
      if (k === 'money' && cnt === 5) return 'money_5';
      if (k === 'egg' && (cnt === 2 || cnt === 3)) return `egg_${cnt}`;
      if (k === 'shoe' && cnt === 2) return 'shoe_2';
      if (k === 'sock' && cnt === 2) return 'sock_2';
      if (k === 'chocolate' && (cnt === 3 || cnt === 6)) return `chocolate_${cnt}`;
      return null;
    }

    if (k === 'apple') return 'apple_1';

    // 3. Preserve unhandled custom SVG modifiers in later waves (temperature, bg tone, age/size/color, highlight, storybooks)
    if (s.colorSwatchOnly || s.temp || s.bg || s.age || s.size || s.color || s.outfit || s.mode || s.highlight || s.story) {
      return null;
    }

    const direct = PHOTOS[k] ? k : ALIASES[k];
    return direct && PHOTOS[direct] ? direct : null;
  }

  function resolvePhoto(spec) {
    if (!spec) return null;
    const s = typeof spec === 'string' ? { key: spec } : spec;
    const photoKey = resolvePhotoKey(s);
    if (!photoKey) return null;
    const entry = PHOTOS[photoKey];
    return {
      photoKey,
      src: getSrc(entry.src),
      alt: s.alt || entry.alt,
      pos: entry.pos || '50% 50%',
      sfx: entry.sfx || null,
      video: entry.video ? getSrc(entry.video) : null,
      reelKey: entry.reel || null,
      crossed: Boolean(s.crossed),
      pointer: s.pointer || null,
      badge: s.badge || null
    };
  }

  function getSrc(relPath) {
    if (EFZ.MEDIA_INLINE && EFZ.MEDIA_INLINE[relPath]) {
      return EFZ.MEDIA_INLINE[relPath];
    }
    return relPath;
  }

  let activeAudio = null;
  let activeBtn = null;

  function clearActiveBtn() {
    if (activeBtn && activeBtn.classList) {
      activeBtn.classList.remove('is-playing');
    }
    activeBtn = null;
  }

  function playSound(sfxKey, btnEl) {
    if (!sfxKey || !SOUNDS[sfxKey]) return false;
    if (typeof EFZ.isSoundOn === 'function' && !EFZ.isSoundOn()) return false;
    if (typeof global.Audio === 'undefined') return false;

    try {
      if (activeAudio) {
        activeAudio.pause();
        activeAudio.currentTime = 0;
      }
      clearActiveBtn();

      const audio = new global.Audio(getSrc(SOUNDS[sfxKey].src));
      activeAudio = audio;
      activeBtn = btnEl || null;
      if (activeBtn && activeBtn.classList) {
        activeBtn.classList.add('is-playing');
      }
      audio.addEventListener('ended', clearActiveBtn, { once: true });
      audio.addEventListener('error', clearActiveBtn, { once: true });
      const p = audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => clearActiveBtn());
      }
      return true;
    } catch (_) {
      clearActiveBtn();
      return false;
    }
  }

  function collectSlideSounds(slide) {
    if (!slide) return [];
    const specs = [];
    if (slide.art) specs.push(slide.art);
    if (slide.left) specs.push(slide.left);
    if (slide.right) specs.push(slide.right);
    if (slide.result) specs.push(slide.result);
    (slide.heroArts || []).forEach(a => specs.push(a));
    (slide.items || []).forEach(it => it && it.art && specs.push(it.art));
    (slide.panels || []).forEach(p => p && p.art && specs.push(p.art));
    (slide.rows || []).forEach(r => {
      if (Array.isArray(r)) r.forEach(c => c && c.art && specs.push(c.art));
    });

    const seen = new Set();
    const out = [];
    for (const sp of specs) {
      const p = resolvePhoto(sp);
      if (p && p.sfx && SOUNDS[p.sfx] && !seen.has(p.sfx)) {
        seen.add(p.sfx);
        out.push({
          sfxKey: p.sfx,
          label: SOUNDS[p.sfx].label,
          emoji: SOUNDS[p.sfx].emoji || '🔊'
        });
      }
    }
    return out;
  }

  function collectSlideReels(slide) {
    if (!slide) return [];
    const specs = [];
    if (slide.art) specs.push(slide.art);
    if (slide.left) specs.push(slide.left);
    if (slide.right) specs.push(slide.right);
    if (slide.result) specs.push(slide.result);
    (slide.heroArts || []).forEach(a => specs.push(a));
    (slide.items || []).forEach(it => it && it.art && specs.push(it.art));
    (slide.panels || []).forEach(p => p && p.art && specs.push(p.art));
    (slide.rows || []).forEach(r => {
      if (Array.isArray(r)) r.forEach(c => c && c.art && specs.push(c.art));
    });

    const seen = new Set();
    const out = [];
    for (const sp of specs) {
      const p = resolvePhoto(sp);
      if (p && p.reelKey && REELS[p.reelKey] && !seen.has(p.reelKey)) {
        seen.add(p.reelKey);
        const meta = REELS[p.reelKey];
        out.push({
          reelKey: p.reelKey,
          label: meta.label,
          count: Array.isArray(meta.shots) ? meta.shots.length : 0
        });
      }
    }
    return out;
  }

  EFZ.MEDIA = {
    PHOTOS,
    SOUNDS,
    REELS,
    resolvePhoto,
    getSrc,
    playSound,
    collectSlideSounds,
    collectSlideReels
  };
})(window);
