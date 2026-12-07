(function (global) {
  'use strict';
  const EFZ = global.EFZ = global.EFZ || {};

  // ── LESSON 6: Lots of Turtles ───────────────────────────────────────────────
  EFZ.registerSlides('L06', [
    {
      type: 'title',
      beat: 'Warm-up',
      heroArts: ['turtle', { key: 'turtle', count: 6 }, 'airplane', 'bed'],
      headline: 'Lots of Turtles',
      subline: 'Six, quantifiers (a few, a lot, lots, many, a little), turtles, planes & beds!',
      script: 'Hold up 6 fingers: "Hi! I’m {teacher}. One, two, three, four, five... SIX! Look! Lots of turtles!"',
      tpr: 'Count 1–5 on left hand + 1 thumb on right hand = 6!',
      check: 'Warm up with 1–5 from Lesson 5.'
    },
    {
      type: 'intro',
      beat: 'New Nouns + Six',
      items: [
        { art: 'turtle', label: 'turtle' },
        { art: 'airplane', label: 'airplane / plane' },
        { art: 'bed', label: 'bed' }
      ],
      script: 'Cup one hand over the other like a round shell: "What’s this? A TURTLE!" Spread both arms wide like wings: "What’s this? An AIRPLANE! Or a PLANE!" Rest cheek on folded hands: "What’s this? A BED! Six turtles, two planes, one bed!"',
      tpr: 'Domed shell hand = turtle; outstretched airplane wings = airplane/plane; hands under tilted cheek = bed.',
      check: 'Act out the 3 gestures and let students point to the matching slide card.'
    },
    {
      type: 'contrast',
      beat: 'Quantifiers: A Few vs. Many / Lots',
      panels: [
        { art: { key: 'turtle', count: 2 }, cue: '2 / 3', label: 'a few turtles' },
        { art: { key: 'turtle', count: 6 }, cue: '6+', label: 'lots of / a lot of / many turtles' }
      ],
      script: 'Count slowly: "One, two, three... a FEW turtles." Now sweep both hands wide over the big cluster: "Six! A LOT of turtles! LOTS of turtles! MANY turtles! Lots of cars, many books, a few dogs."',
      tpr: 'Pinch small cluster for "a few"; spread both arms wide for "a lot / lots / many".',
      check: 'Hold 2 pens ("a few") vs a handful of papers/pens ("many / a lot").'
    },
    {
      type: 'contrast',
      beat: 'Mass Quantity: A Little vs. A Lot',
      panels: [
        { art: 'water', cue: 'A LITTLE', label: 'a little water / money' },
        { art: { key: 'money', count: 5 }, cue: 'A LOT', label: 'a lot of water / money' }
      ],
      script: 'Hold up your water bottle or pinch fingers tightly together: "A LITTLE water. A little money. A little food." Spread arms wide: "A LOT of water! Lots of food!"',
      tpr: 'Tiny pinch between thumb & index finger = "a little"; wide hands = "a lot / lots".',
      check: 'Contrast "a few eggs" (countable) vs "a little water" (uncountable) purely by modeling.'
    },
    {
      type: 'grid',
      beat: 'Where’s the ___?',
      prompt: 'Count & find: Where are lots of ___?',
      items: [
        { art: { key: 'turtle', count: 6 }, label: 'lots of turtles (six)' },
        { art: { key: 'turtle', count: 2 }, label: 'a few turtles' },
        { art: 'airplane', label: 'airplane / plane' },
        { art: 'bed', label: 'bed' },
        { art: { key: 'book', count: 6 }, label: 'many books' },
        { art: { key: 'egg', count: 3 }, label: 'a few eggs' }
      ],
      script: 'Prompt comprehension: "Where are LOTS of turtles? Here! Six turtles! Where are a FEW turtles? Where’s the airplane? Where’s the bed? Where are MANY books?"',
      tpr: 'Hold up 6 fingers whenever "six" appears.',
      check: 'Students point before you highlight the tile.'
    },
    {
      type: 'scene',
      beat: 'Silly Mashup',
      art: { key: 'mashup', items: ['turtle', 'bed', 'airplane'], relation: 'and' },
      label: 'A turtle, a bed, and an airplane!',
      script: 'Tell a mini silly picture: "Look! A turtle, a bed, and an airplane! Does a turtle have a bed? No, a turtle doesn’t have a bed! Do we have an airplane? No, we don’t have a plane!"',
      tpr: 'Shake head playfully with crossed forearms on "doesn’t / don’t".',
      check: 'Recycles Lesson 5 negation naturally.'
    },
    {
      type: 'review',
      beat: 'Lesson 6 Review',
      items: [
        { art: { key: 'number_badge', num: '6' }, label: 'six' },
        { art: 'turtle', label: 'turtle' },
        { art: 'airplane', label: 'airplane / plane' },
        { art: 'bed', label: 'bed' },
        { art: { key: 'egg', count: 2 }, label: 'a few' },
        { art: { key: 'turtle', count: 6 }, label: 'a lot / lots / many' },
        { art: 'water', label: 'a little' }
      ],
      script: 'Quick recap: "Six, turtle, airplane, plane, bed, a few, a lot, lots, many, a little. Bye!"',
      tpr: 'Spread arms wide for lots, pinch tiny for a little, wave goodbye.',
      check: '63 cumulative words mastered!'
    }
  ]);

  // ── LESSON 7: A Cup of Coffee ───────────────────────────────────────────────
  EFZ.registerSlides('L07', [
    {
      type: 'title',
      beat: 'Warm-up',
      heroArts: ['cup', 'coffee', 'mermaid', 'movie'],
      headline: 'A Cup of Coffee',
      subline: 'Drinks, category words (animal, thing, movie) & a playful mermaid!',
      script: 'Hold up your real bottle or cup: "Hi! I’m {teacher}. Today: a cup of coffee, a drink, animals, things, a movie, and a mermaid!"',
      tpr: 'Lift imaginary cup and sip gently.',
      check: 'Recap water & glass from L03.'
    },
    {
      type: 'compound',
      beat: 'Cup + Coffee',
      left: 'cup',
      leftLabel: 'cup',
      right: 'coffee',
      rightLabel: 'coffee',
      result: 'cup_of_coffee',
      resultLabel: 'a cup of coffee',
      script: 'Point to the empty cup: "This is a CUP. A cup." Point to the coffee: "This is COFFEE." Press R to reveal: "This is a CUP OF COFFEE! I have a cup of coffee! A glass of water... a cup of coffee."',
      tpr: 'Hold cupped hand ("cup") → sip & smell ("coffee").',
      check: 'Compare "photo of a baby" (L02), "glass of water" (L03), "cup of coffee" (L07).'
    },
    {
      type: 'contrast',
      beat: 'Drink vs. Food',
      panels: [
        { art: 'cup_of_coffee', cue: 'DRINK', label: 'coffee & water are drinks' },
        { art: 'food', cue: 'FOOD', label: 'eggs & food' }
      ],
      script: 'Mime sipping water/coffee: "Water is a DRINK! Coffee is a DRINK! A drink." Mime biting food: "Not a drink — food! Drink... food."',
      tpr: 'Tilt imaginary cup to mouth ("drink") vs chew ("food").',
      check: 'Point to water bottle in class: "Is water food OR a drink?"'
    },
    {
      type: 'contrast',
      beat: 'Animal vs. Thing',
      panels: [
        { art: 'dog', cue: 'ANIMAL', label: 'A dog is an animal.' },
        { art: 'phone', cue: 'THING', label: 'A phone is a thing.' }
      ],
      script: 'Point to dog, cat, turtle, bird, fish: "A dog is an ANIMAL! A cat is an animal! A turtle is an animal!" Hold up your phone and tap the laptop: "A phone is a THING! A computer is a thing! A book, a ball, a rock — things!"',
      tpr: 'Scratch gently like paws/ears ("animal") vs tap desk/phone ("thing").',
      check: 'Point to horse ("animal?"), then chair/phone ("thing?").'
    },
    {
      type: 'intro',
      beat: 'Movie & Mermaid',
      items: [
        { art: 'movie', label: 'movie' },
        { art: 'mermaid', label: 'mermaid' }
      ],
      script: 'Mime holding popcorn and watching a big screen: "This is a MOVIE! A movie." Point dramatically to the mermaid: "And who is THIS?! A MERMAID! A woman + a fish = a mermaid! Is Lily a mermaid? No! Is this a mermaid? Yes!"',
      tpr: 'Put hand flat on forehead watching screen ("movie"); sweep joined hands like a fish tail behind you ("mermaid").',
      check: 'Have fun with the playful "mercat" joke on the next slide!'
    },
    {
      type: 'scene',
      beat: 'The Mercat Joke!',
      art: 'mercat',
      label: 'A cat or a fish? A mer-cat!',
      script: 'Smile big: "Wait — what is THAT?! Is that a cat... or a fish? Haha! Not a mermaid — a mer-CAT! Cat + fish! A silly animal!"',
      tpr: 'Shrug playfully with wide eyes!',
      check: 'Keeps class laughing while reinforcing "or", "cat", "fish", "mermaid".'
    },
    {
      type: 'grid',
      beat: 'Where’s the ___?',
      prompt: 'Where is the ___?',
      items: [
        { art: 'cup', label: 'cup' },
        { art: 'coffee', label: 'cup of coffee' },
        { art: 'dog', label: 'animal' },
        { art: 'phone', label: 'thing' },
        { art: 'movie', label: 'movie' },
        { art: 'mermaid', label: 'mermaid' }
      ],
      script: 'Ask: "Where’s the mermaid? Where’s a cup of coffee? Where’s a movie? Where’s an animal? Where’s a thing?"',
      tpr: 'Students point silently before tile highlight.',
      check: 'All 8 new words checked in context.'
    },
    {
      type: 'review',
      beat: 'Lesson 7 Review',
      items: [
        { art: 'cup', label: 'cup' },
        { art: 'coffee', label: 'coffee / cup of coffee' },
        { art: 'water', label: 'drink' },
        { art: 'horse', label: 'animal' },
        { art: 'rock', label: 'thing' },
        { art: 'movie', label: 'movie' },
        { art: 'mermaid', label: 'mermaid' }
      ],
      script: 'Rapid spiral: "Cup, coffee, cup of coffee, drink, animal, thing, movie, mermaid. Bye!"',
      tpr: 'Sip cup gesture + wave goodbye.',
      check: '71 cumulative words mastered!'
    }
  ]);

  // ── LESSON 8: First Adjectives ──────────────────────────────────────────────
  EFZ.registerSlides('L08', [
    {
      type: 'title',
      beat: 'Warm-up',
      heroArts: [{ key: 'dog', size: 'big' }, { key: 'dog', size: 'small' }, { key: 'car', color: 'red' }, { key: 'car', color: 'blue' }],
      headline: 'First Adjectives',
      subline: 'Big, large, small, old, new, red, blue, black & "is called"!',
      script: 'Stretch arms wide then pinch tiny: "Hi! I’m {teacher}. Today: BIG, LARGE, SMALL, OLD, NEW, RED, BLUE, BLACK!"',
      tpr: 'Arms stretched wide ("big / large") vs tiny finger gap ("small").',
      check: 'Point to big laptop vs small pen in class.'
    },
    {
      type: 'contrast',
      beat: 'Size: Big / Large vs. Small',
      panels: [
        { art: { key: 'house', size: 'big' }, cue: 'BIG / LARGE', label: 'a big / large house' },
        { art: { key: 'house', size: 'small' }, cue: 'SMALL', label: 'a small house' }
      ],
      script: 'Spread arms wide: "Look at this house! It’s a BIG house! A LARGE house! Big and large." Pinch fingers close: "And look at this one: a SMALL house! Big... small. Large... small."',
      tpr: 'Wide bear-hug arms = big/large; tiny pinch = small.',
      check: 'Hold up a chair ("big!") next to a coin/pen ("small!").'
    },
    {
      type: 'contrast',
      beat: 'Age: Old vs. New',
      panels: [
        { art: { key: 'car', age: 'old', color: 'brown' }, cue: 'OLD', label: 'an old car' },
        { art: { key: 'car', age: 'new', color: 'red' }, cue: 'NEW', label: 'a new car' }
      ],
      script: 'Point to the weathered car and stroke chin slowly: "This is an OLD car. Old. Look — old phone, old book." Point to the sparkling red car: "And this is a NEW car! New! Old... new."',
      tpr: 'Slump slightly with slow cane motion ("old") vs snap fingers brightly ("new!").',
      check: 'Compare a well-used notebook in class ("old") vs a shiny phone ("new").'
    },
    {
      type: 'contrast',
      beat: 'First Colors: Red, Blue, Black',
      panels: [
        { art: { key: 'color_swatch', color: 'red' }, cue: 'RED', label: 'red' },
        { art: { key: 'color_swatch', color: 'blue' }, cue: 'BLUE', label: 'blue' },
        { art: { key: 'color_swatch', color: 'black' }, cue: 'BLACK', label: 'black' }
      ],
      script: 'Point clearly to each swatch AND touch matching clothes/pens in the room! "What color? RED! A red ball, a red car. BLUE! A blue bird, a blue boat. BLACK! A black cat, a black phone!"',
      tpr: 'Touch real red, blue, and black clothes or pens on students/yourself in the room.',
      check: 'Point to your own black/blue/red item: "Is this red OR black?"'
    },
    {
      type: 'intro',
      beat: 'Pattern: "IS CALLED"',
      items: [
        { art: 'mermaid', label: 'This is called a mermaid.' },
        { art: 'doghouse', label: 'This is called a doghouse.' }
      ],
      script: 'Tap the mermaid gently: "What IS this? This IS CALLED a mermaid! Is called." Tap the doghouse: "This is called a doghouse! A house for a dog is called a doghouse!"',
      tpr: 'Cup hands around mouth briefly like calling out a name when saying "is called".',
      check: 'Review "starfish" too: "This is called a starfish!"'
    },
    {
      type: 'grid',
      beat: 'Adjective + Noun Challenge',
      prompt: 'Where is the [big/small/red/blue/black] ___?',
      items: [
        { art: { key: 'ball', color: 'red', size: 'big' }, label: 'big red ball' },
        { art: { key: 'ball', color: 'blue', size: 'small' }, label: 'small blue ball' },
        { art: { key: 'cat', color: 'black' }, label: 'black cat' },
        { art: { key: 'book', color: 'red', age: 'old' }, label: 'old red book' },
        { art: { key: 'phone', color: 'blue', age: 'new' }, label: 'new blue phone' },
        { art: 'mermaid', label: 'mermaid' }
      ],
      script: 'Combine adjectives! "Where’s the SMALL blue ball? Where’s the BIG red ball? Where’s the BLACK cat? Where’s the OLD red book? Where’s the NEW blue phone?"',
      tpr: 'Act size + point color before clicking the tile.',
      check: 'Notice adjective goes BEFORE noun ("red car", "black cat") automatically!'
    },
    {
      type: 'review',
      beat: 'Lesson 8 Review',
      items: [
        { art: { key: 'house', size: 'big' }, label: 'big / large' },
        { art: { key: 'house', size: 'small' }, label: 'small' },
        { art: { key: 'car', age: 'old' }, label: 'old' },
        { art: { key: 'car', age: 'new' }, label: 'new' },
        { art: { key: 'color_swatch', color: 'red' }, label: 'red' },
        { art: { key: 'color_swatch', color: 'blue' }, label: 'blue' },
        { art: { key: 'color_swatch', color: 'black' }, label: 'black' },
        { art: 'mermaid', label: 'is called / mermaid' }
      ],
      script: 'Rapid spiral: "Big, large, small, old, new, red, blue, black, is called, mermaid! Bye!"',
      tpr: 'Wide → tiny → wave goodbye.',
      check: '80 cumulative words mastered!'
    }
  ]);

  // ── LESSON 9: You Need Socks & Shoes ────────────────────────────────────────
  EFZ.registerSlides('L09', [
    {
      type: 'title',
      beat: 'Warm-up',
      heroArts: ['shoe', 'sock', 'milk', 'black_coffee'],
      headline: 'You Need Socks & Shoes',
      subline: 'You / you’re, need, too, milk, shoe, sock & black coffee!',
      script: 'Point directly out toward a smiling student: "Hi! I’m {teacher}... and YOU! You! Today we learn: you, you’re, need, too, socks, and shoes!"',
      tpr: 'Open-hand point forward to students ("you / you’re").',
      check: 'Point to self ("I") vs student ("you").'
    },
    {
      type: 'contrast',
      beat: 'You / You’re & Too',
      panels: [
        { art: 'maya', cue: 'I / I’M', label: "I'm a person." },
        { art: 'sam', cue: 'YOU / YOU’RE', label: "You're a person TOO!" }
      ],
      script: 'Tap chest: "I’m {teacher}. I’m a {teacherGender}. I have a phone." Point kindly to a student: "YOU! You are a person. You’re a person TOO! You have clothes TOO! You are → you’re!"',
      tpr: 'Hold up 2 fingers side-by-side ("also / same!") whenever saying "TOO!".',
      check: 'Point to yourself ("I have a phone") then to a student with a phone/pen ("You have a pen TOO!").'
    },
    {
      type: 'intro',
      beat: 'Socks & Shoes',
      items: [
        { art: 'sock', label: 'sock / socks' },
        { art: 'shoe', label: 'shoe / shoes' }
      ],
      script: 'Lift one foot slightly or point straight down to your real shoes & socks! "Look! This is a SHOE. Two SHOES! Shoes! And here... a SOCK. Two SOCKS! One shoe, two shoes. One sock, two socks."',
      tpr: 'Point right at your own real shoe and sock on the floor.',
      check: 'Ask: "How many shoes do I have? One... two!"'
    },
    {
      type: 'scene',
      beat: 'Pattern: YOU NEED...',
      art: { key: 'mashup', items: ['lily', 'sock', 'shoe'], relation: 'and', bubble: 'Need!' },
      label: 'You need socks and shoes!',
      script: 'Point to bare feet / socks then shoes dramatically: "Do you have shoes? Wait — you NEED socks and shoes! I need water! A baby needs milk! You need food and water!"',
      tpr: 'Beckon earnestly with both hands toward chest for "NEED!"',
      check: 'Hold water bottle: "Do people NEED water? Yes — we need water!"'
    },
    {
      type: 'contrast',
      beat: 'Milk & Black Coffee',
      panels: [
        { art: 'milk', cue: 'MILK', label: 'milk' },
        { art: 'black_coffee', cue: 'BLACK COFFEE', label: 'black coffee (no milk)' }
      ],
      script: 'Point to the milk carton: "This is MILK! Babies drink milk! Cats like milk." Point to the black coffee: "And this is BLACK COFFEE! Coffee with NO milk — black coffee!"',
      tpr: 'Pour imaginary milk into cup ("milk"), then cross arms ("no milk = black coffee!").',
      check: 'Contrast "coffee + milk" vs "black coffee".'
    },
    {
      type: 'grid',
      beat: 'Where’s the ___?',
      prompt: 'Where are the ___? Who needs ___?',
      items: [
        { art: 'shoe', label: 'shoe' },
        { art: { key: 'shoe', count: 2 }, label: 'two shoes' },
        { art: 'sock', label: 'sock' },
        { art: { key: 'sock', count: 2 }, label: 'two socks' },
        { art: 'milk', label: 'milk' },
        { art: 'black_coffee', label: 'black coffee' }
      ],
      script: 'Ask: "Where are two socks? Where’s one shoe? Where’s milk? Where’s black coffee? Who needs milk? A baby needs milk!"',
      tpr: 'Point and hold 1 vs 2 fingers.',
      check: 'Students point before tile clicks.'
    },
    {
      type: 'tpr',
      beat: 'Classroom Check',
      art: 'shoe',
      action: 'Point to your shoes & socks — "You have shoes too!"',
      say: "I have shoes. You have shoes too! We need water!",
      gesture: 'Teacher taps own shoe: "I have black/blue shoes!" Points to 2 students: "You have shoes TOO!"',
      script: 'Walk two steps pointing: "I have two shoes! Do YOU have shoes? Yes — you have shoes TOO! Do we need water? Yes, we need water!"',
      tpr: 'Students tap their own shoes/books gently.',
      check: 'Engages whole room directly.'
    },
    {
      type: 'review',
      beat: 'Lesson 9 Review',
      items: [
        { art: 'maya', label: "you / you're" },
        { art: 'water', label: 'need' },
        { art: { key: 'shoe', count: 2 }, label: 'too / shoes' },
        { art: 'sock', label: 'sock / socks' },
        { art: 'milk', label: 'milk' },
        { art: 'black_coffee', label: 'black coffee' }
      ],
      script: 'Rapid spiral: "You, you’re, need, too, milk, shoe, sock, black coffee! Bye!"',
      tpr: 'Point forward ("you") + wave goodbye.',
      check: '88 cumulative words mastered!'
    }
  ]);

  // ── LESSON 10: Girls in White Dresses ───────────────────────────────────────
  EFZ.registerSlides('L10', [
    {
      type: 'title',
      beat: 'Warm-up',
      heroArts: [{ key: 'lily', outfit: 'dress', color: 'white' }, 'treehouse', 'flower', 'coffee_table'],
      headline: 'Girls in White Dresses',
      subline: 'Lady, guy, white, yellow, black & white, in vs. on, furniture & treehouse!',
      script: 'Smile warmly: "Hi! I’m {teacher}. Today: girls in white dresses, white and yellow, IN and ON, and a treehouse!"',
      tpr: 'Put one hand IN a fist and one hand ON top of the table.',
      check: 'Recap red/blue/black from L08.'
    },
    {
      type: 'intro',
      beat: 'Lady, Guy & New Colors',
      items: [
        { art: 'lady', label: 'lady' },
        { art: 'guy', label: 'guy' }
      ],
      script: 'Point to Sara/Maya: "A woman — a LADY!" Point to Ben/Sam: "A man — a GUY! A nice guy!"',
      tpr: 'Gesture warmly toward women ("lady") and men ("guy").',
      check: 'Contrast "woman/lady" and "man/guy".'
    },
    {
      type: 'contrast',
      beat: 'White, Yellow & Black & White',
      panels: [
        { art: { key: 'color_swatch', color: 'white' }, cue: 'WHITE', label: 'white' },
        { art: { key: 'color_swatch', color: 'yellow' }, cue: 'YELLOW', label: 'yellow' },
        { art: 'black_and_white', cue: 'BLACK & WHITE', label: 'black & white' }
      ],
      script: 'Tap colors: "WHITE! Like milk! YELLOW! Like a star! And BLACK & WHITE! Look at white paper and black shoes in our room."',
      tpr: 'Touch something white (paper/shirt) and yellow in the room.',
      check: 'Review red, blue, black, white, yellow together.'
    },
    {
      type: 'intro',
      beat: 'Dress, Tree & Flower',
      items: [
        { art: { key: 'dress', color: 'white' }, label: 'white dress' },
        { art: 'tree', label: 'tree' },
        { art: 'flower', label: 'flower' }
      ],
      script: 'Introduce clearly: "A DRESS — a white dress! Girls in white dresses! A TREE! A FLOWER — a yellow flower, a red flower!"',
      tpr: 'Trace a flowing dress, stretch tree branches high, cup fingers blooming into a flower.',
      check: 'Ask: "What color is the dress? White!"'
    },
    {
      type: 'intro',
      beat: 'Table, Chair & Seat',
      items: [
        { art: 'table', label: 'table' },
        { art: 'chair', label: 'chair' },
        { art: 'seat', label: 'seat' }
      ],
      script: 'Tap your real classroom furniture! "Tap your desk: This is a TABLE! Tap your chair: This is a CHAIR! Sit down slightly: And this is a SEAT! A seat on a bus or in a car!"',
      tpr: 'Tap the real classroom table and chair right next to you!',
      check: 'Have students tap their own table/chair/seat.'
    },
    {
      type: 'contrast',
      beat: 'Prepositions: IN vs. ON',
      panels: [
        { art: { key: 'in_vs_on', mode: 'in' }, cue: 'IN', label: 'The ball is IN the box.' },
        { art: { key: 'in_vs_on', mode: 'on' }, cue: 'ON', label: 'The ball is ON the table.' },
        { art: { key: 'lily', outfit: 'dress', color: 'white' }, cue: 'IN (clothes)', label: 'A girl IN a white dress!' }
      ],
      script: 'Cup one hand and drop a pen/coin inside it: "IN! The pen is IN my hand! Look at the ball: IN the box." Now place your phone flat on the table: "ON! My phone is ON the table! And for clothes: A girl IN a white dress!"',
      tpr: 'Drop pen INSIDE bag/hand ("IN") vs set phone flat ON top of table ("ON").',
      check: 'Ask: "Is my phone IN the table or ON the table?"'
    },
    {
      type: 'compound',
      beat: 'Compound 1: Treehouse',
      left: 'tree',
      leftLabel: 'tree',
      right: 'house',
      rightLabel: 'house',
      result: 'treehouse',
      resultLabel: 'treehouse',
      script: 'Build the compound: "A TREE + a HOUSE = a HOUSE IN A TREE... a TREEHOUSE!"',
      tpr: 'Mime climbing up into branches + roof peak above head.',
      check: 'Contrast doghouse (L01), boathouse (L05), treehouse (L10)!'
    },
    {
      type: 'compound',
      beat: 'Compounds 2 & 3: Car Seat & Coffee Table',
      left: 'coffee',
      leftLabel: 'coffee',
      right: 'table',
      rightLabel: 'table',
      result: 'coffee_table',
      resultLabel: 'coffee table',
      script: 'Show both compounds: "A car + a seat = a CAR SEAT (a seat IN a car, for a baby!). And coffee + a table = a COFFEE TABLE!"',
      tpr: 'Buckle imaginary baby car seat, then point to coffee table.',
      check: 'Click R to reveal coffee table.'
    },
    {
      type: 'grid',
      beat: 'Where’s the ___?',
      prompt: 'Find the compound or object!',
      items: [
        { art: { key: 'dress', color: 'white' }, label: 'white dress' },
        { art: 'treehouse', label: 'treehouse' },
        { art: 'car_seat', label: 'car seat' },
        { art: 'coffee_table', label: 'coffee table' },
        { art: { key: 'flower', color: 'yellow' }, label: 'yellow flower' },
        { art: 'chair', label: 'chair' }
      ],
      script: 'Prompt: "Where’s the car seat? Where’s the yellow flower? Where’s the treehouse? Where’s the coffee table? Where’s the white dress?"',
      tpr: 'Point clearly to each tile.',
      check: 'All L10 compounds reinforced.'
    },
    {
      type: 'review',
      beat: 'Lesson 10 Review',
      items: [
        { art: 'lady', label: 'lady' },
        { art: 'guy', label: 'guy' },
        { art: { key: 'color_swatch', color: 'white' }, label: 'white' },
        { art: { key: 'color_swatch', color: 'yellow' }, label: 'yellow' },
        { art: 'black_and_white', label: 'black & white' },
        { art: { key: 'dress', color: 'white' }, label: 'dress' },
        { art: 'tree', label: 'tree' },
        { art: 'flower', label: 'flower' },
        { art: 'table', label: 'table' },
        { art: 'chair', label: 'chair / seat' },
        { art: 'treehouse', label: 'treehouse' },
        { art: 'car_seat', label: 'car seat' },
        { art: 'coffee_table', label: 'coffee table' },
        { art: { key: 'in_vs_on', mode: 'in' }, label: 'in / on' }
      ],
      script: 'Recap all 16 words: "Lady, guy, white, yellow, black & white, dress, tree, flower, table, chair, seat, treehouse, car seat, coffee table, in, on. Bye!"',
      tpr: 'Point IN bag, then ON table, then wave!',
      check: 'Unit 2 complete (~104 cumulative words)!'
    }
  ]);
})(window);
