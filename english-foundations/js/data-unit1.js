(function (global) {
  'use strict';
  const EFZ = global.EFZ = global.EFZ || {};
  EFZ.SLIDES = EFZ.SLIDES || Object.create(null);
  EFZ.registerSlides = function (id, slides) { EFZ.SLIDES[id] = slides; };

  // ── LESSON 1: Hi, I'm {teacher}! ────────────────────────────────────────────
  EFZ.registerSlides('L01', [
    {
      type: 'title',
      beat: 'Welcome',
      heroArts: ['maya', 'sam', 'dog', 'house'],
      headline: "Hi, I'm {teacher}!",
      subline: 'Your very first 14 minutes in English — zero English needed.',
      script: 'Wave warmly at the class and smile. Place your palm flat on your chest: "Hi! I’m {teacher}. I am {teacher}. I’m {teacher}." Pause, smile, and gesture welcome.',
      tpr: 'Wave both hands gently, then press one open palm to your chest every time you say "I" or "I’m".',
      check: 'Students see zero translation — just warmth, eye contact, and your name.'
    },
    {
      type: 'intro',
      beat: 'Meet the Cast',
      items: [
        { art: 'maya', label: 'Maya · woman' },
        { art: 'sam', label: 'Sam · man' }
      ],
      script: 'Point to yourself first: "I’m {teacher}. I’m a {teacherGender}." Then tap Maya on screen: "This is Maya. Maya is a woman." Tap Sam: "This is Sam. Sam is a man. A woman... a man. This is Maya. This is Sam."',
      tpr: 'Tap chest for "I’m a {teacherGender}". Reach hand clearly toward the slide for "This is..." every single time.',
      check: 'Point back and forth between Maya and Sam slowly 3 times.'
    },
    {
      type: 'contrast',
      beat: 'Question Pattern',
      panels: [
        { art: 'dog', cue: 'What is this?', label: "What's this? → This is a dog." },
        { art: 'cat', cue: "What's this?", label: "What's this? → This is a cat." }
      ],
      script: 'Shrug shoulders with open palms and puzzled eyebrows: "What is this? What’s this?" Point decisively to the dog: "This is a dog! Dog. This is a dog." Shrug again at the cat: "What’s this? This is a cat! Cat." Repeat slowly: "A dog. A cat."',
      tpr: 'Hold palms up + furrow brow for "What is this? / What’s this?", then drop finger onto the picture for "This is a..."',
      check: 'Pause a beat after asking "What’s this?" before answering so learners start predicting mentally.'
    },
    {
      type: 'intro',
      beat: 'Classroom Objects',
      items: [
        { art: 'phone', label: 'phone' },
        { art: 'computer', label: 'computer' }
      ],
      script: 'Hold up your real pocket phone right beside the screen phone! "What’s this? This is a phone! A phone." Touch your laptop keyboard: "What’s this? This is a computer! Computer. A phone... and a computer."',
      tpr: 'Hold your real phone up to your ear briefly, then tap your laptop screen/keyboard clearly.',
      check: 'Point between your real phone/laptop and the slide illustrations.'
    },
    {
      type: 'intro',
      beat: 'Home & Street',
      items: [
        { art: 'car', label: 'car' },
        { art: 'house', label: 'house' }
      ],
      script: 'Mime steering a small wheel: "What’s this? This is a car! Car." Form a peaked triangle roof above your head with both hands: "What’s this? This is a house! House. Car... house."',
      tpr: 'Steer an imaginary wheel for "car"; join fingertips into a roof peak above head for "house".',
      check: 'Review quietly: "A man, a woman, a dog, a cat, a phone, a computer, a car, a house."'
    },
    {
      type: 'grid',
      beat: 'Where’s the ___?',
      prompt: "Where's the ___? → Here!",
      items: [
        { art: 'dog', label: 'dog' },
        { art: 'house', label: 'house' },
        { art: 'cat', label: 'cat' },
        { art: 'car', label: 'car' },
        { art: 'phone', label: 'phone' },
        { art: 'computer', label: 'computer' }
      ],
      script: 'Shade your eyes with one hand and look around dramatically: "Where? Where is the dog? Where’s the dog?" Let students point or look toward Tile 1, then click Tile 1 and point firmly downward: "HERE! Here is the dog! Good!" Repeat for house, cat, car, phone, computer, woman (point to Maya/self), and man (point to Sam/student).',
      tpr: 'Hand visor over eyes searching = "Where? / Where’s...?" Finger jabbing down = "Here!"',
      check: 'Invite a volunteer or whole class to point to the screen/table BEFORE you click each tile.'
    },
    {
      type: 'compound',
      beat: 'Compound Magic',
      left: 'dog',
      leftLabel: 'dog',
      right: 'house',
      rightLabel: 'house',
      result: 'doghouse',
      resultLabel: 'doghouse',
      script: 'Point to the dog: "This is a dog." Point to the house: "And this is a house." Press R or tap the question mark to reveal: "And THIS is a doghouse! A dog... and a house... a doghouse!"',
      tpr: 'Bring both fists gently together in the middle when you say "doghouse!"',
      check: 'Ask "Where’s the doghouse?" and tap the revealed picture.'
    },
    {
      type: 'scene',
      beat: 'Funny Mashups',
      art: 'l01_scene_maya_cat_computer',
      label: 'A woman and a cat and a computer',
      script: 'Build playful chains! Point to each piece as you speak slowly: "A woman... and a cat... and a computer! Maya and a cat and a computer. Wait — what’s this? A dog and a phone? A man and a car?"',
      tpr: 'Touch each picture rhythmically on every "and".',
      check: 'Let learners chuckle at the silly combos — relaxed joy accelerates acquisition.'
    },
    {
      type: 'scene',
      beat: 'Cast Mashup',
      art: 'l01_scene_sam_dog_doghouse_car',
      label: 'A man and a dog and a doghouse and a car',
      script: 'Point across the whole tableau: "Sam is a man. Here is a man and a dog and a doghouse and a car! Where’s the doghouse? Here! Where’s the man? Here!"',
      tpr: 'Sweeping palm across all four items, ending with a cheerful wave.',
      check: 'Close with "Bye! Bye-bye!"'
    },
    {
      type: 'review',
      beat: 'Lesson 1 Review',
      items: [
        { art: 'maya', label: 'I / I’m / woman' },
        { art: 'sam', label: 'this / man' },
        { art: 'dog', label: 'dog' },
        { art: 'cat', label: 'cat' },
        { art: 'phone', label: 'what / what’s / phone' },
        { art: 'computer', label: 'where / where’s / computer' },
        { art: 'car', label: 'here / car' },
        { art: 'house', label: 'house' },
        { art: 'doghouse', label: 'doghouse' }
      ],
      script: 'Tap through each tile rapidly: "This is a woman, a man, a dog, a cat, a phone, a computer, a car, a house, a doghouse. Hi, I’m {teacher}! What’s this? Where’s the dog? Here! Bye!"',
      tpr: 'Rapid-fire pointing as students silently follow or softly echo.',
      check: 'Zero translation used; 17 high-frequency words acquired visually.'
    }
  ]);

  // ── LESSON 2: Photo of a Baby ───────────────────────────────────────────────
  EFZ.registerSlides('L02', [
    {
      type: 'title',
      beat: 'Warm-up',
      heroArts: ['photo', 'baby', 'lily', 'horse'],
      headline: 'Photo of a Baby',
      subline: 'Near vs. far, yes vs. not, who vs. what, and new animals!',
      script: 'Wave cheerfully: "Hi! I’m {teacher}. What’s this? Where’s the dog? Let’s look at new people and animals!"',
      tpr: 'Chest tap for "I’m", quick air roof for "house" as a 15-second warm-up.',
      check: 'Check comprehension of L01 nouns before introducing "not".'
    },
    {
      type: 'contrast',
      beat: 'This vs. That',
      panels: [
        { art: { key: 'phone', pointer: 'this' }, cue: 'THIS (near)', label: 'This is a phone.' },
        { art: { key: 'computer', pointer: 'that' }, cue: 'THAT (far)', label: "That's a computer." }
      ],
      script: 'Hold your real phone right near your chest: "This is a phone. THIS." Now point far across the classroom at the projector/door/wall: "THAT is a computer. That’s a house! That is → that’s. This... here. That... there!"',
      tpr: 'Tap close in front of you for "this"; lean and stretch arm far across the room for "that / that’s".',
      check: 'Alternate touching your phone ("this") and pointing to the back wall ("that").'
    },
    {
      type: 'contrast',
      beat: 'Negation: NOT',
      panels: [
        { art: 'dog', cue: 'dog', cueType: 'good', label: 'This is a dog.' },
        { art: { key: 'cat', crossed: true }, cue: 'NOT a dog', cueType: 'bad', label: 'This is NOT a dog!' }
      ],
      script: 'Point to the dog: "Is this a dog? Yes — this is a dog." Point to the cat and shake your head big and clear while waving one finger side-to-side: "This is NOT a dog! Not a dog. It’s a cat! What’s that? That’s a cat — NOT a dog."',
      tpr: 'Firm side-to-side head shake + crossed forearms in an X whenever saying "NOT".',
      check: 'Point to your real phone and say playfully: "This is NOT a car!" Wait for smiles/shakes.'
    },
    {
      type: 'intro',
      beat: 'New People: Girl & Boy',
      items: [
        { art: 'lily', label: 'Lily · girl' },
        { art: { key: 'boy', role: 'boy' }, label: 'boy' }
      ],
      script: 'Tap Lily: "WHO is this? Not WHAT — WHO! This is Lily. Lily is a girl." Tap the boy: "Who is this? A boy! Boy. A girl... a boy."',
      tpr: 'Touch chin quizzically and look at faces for "Who?" (people) vs shrugging at objects for "What?".',
      check: 'Ask "Who’s this? A boy OR a girl?" pointing back and forth between Lily and the boy.'
    },
    {
      type: 'intro',
      beat: 'Meet Baby Leo',
      items: [
        { art: 'leo', label: 'Leo · baby' }
      ],
      script: 'Tap baby Leo: "Who is that? Look! That’s Leo. Leo is a baby! Baby! Not a man, not a boy — a baby! A girl, a boy, a baby."',
      tpr: 'Cradle both arms gently and rock slightly for "baby".',
      check: 'Ask playfully: "Is Leo a man?" Shake head smiling: "No! Leo is a baby!"'
    },
    {
      type: 'contrast',
      beat: 'Choice Word: OR',
      panels: [
        { art: 'maya', cue: 'woman?', label: 'A woman...' },
        { art: 'sam', cue: 'OR a man?', label: '...OR a man?' }
      ],
      script: 'Hold left palm out for Maya, then right palm out for Sam like balancing scales: "Who is this? A woman... OR a man? Woman OR man? Boy OR girl? Dog OR cat?"',
      tpr: 'Tilt left hand up ("A..."), then right hand up ("...OR B?") like two weighing pans.',
      check: 'Hold up your phone: "Is this a phone OR a house?" Students gesture/shake heads.'
    },
    {
      type: 'intro',
      beat: 'Bird & Horse',
      items: [
        { art: 'bird', label: 'bird' },
        { art: 'horse', label: 'horse' }
      ],
      script: 'Flap arms gently: "What’s this? This is a bird! A blue bird." Mime holding horse reins and bouncing slightly: "What’s that? That’s a horse! Look at the horse. A bird... and a horse!"',
      tpr: 'Flapping hands = bird; holding reins = horse.',
      check: 'Flap or hold reins silently and let students point to the bird or horse.'
    },
    {
      type: 'intro',
      beat: 'Fish',
      items: [
        { art: 'fish', label: 'fish' }
      ],
      script: 'Press palms together and wiggle like swimming: "What’s this? This is a fish! Fish! Bird, horse, fish."',
      tpr: 'Wiggling joined palms forward like swimming = fish.',
      check: 'Do all three animal gestures (flap, reins, swim) silently in mixed order.'
    },
    {
      type: 'compound',
      beat: 'The Word OF',
      left: 'photo',
      leftLabel: 'photo',
      right: 'baby',
      rightLabel: 'baby',
      result: 'photo_of_baby',
      resultLabel: 'photo of a baby',
      script: 'Hold up your phone like snapping a photo (*click!*), then point to the slide: "This is a photo! What is this? A photo OF a baby! This is a photo of baby Leo. A photo of a baby!"',
      tpr: 'Thumb-and-finger camera frame around your eye (*click!*), then cradle arms gently for baby.',
      check: 'Ask: "Is this a photo of a horse OR a photo of a baby?"'
    },
    {
      type: 'grid',
      beat: 'Where’s the ___?',
      prompt: "Where's the ___? Is that a ___ or a ___?",
      items: [
        { art: 'bird', label: 'bird' },
        { art: 'horse', label: 'horse' },
        { art: 'fish', label: 'fish' },
        { art: 'lily', label: 'girl' },
        { art: 'boy', label: 'boy' },
        { art: 'photo_of_baby', label: 'photo of a baby' }
      ],
      script: 'Run a fast comprehension round: "Where’s the horse? Here! Where’s the fish? Here! Who’s that — a girl or a boy? Where’s the photo of a baby?"',
      tpr: 'Visor-hand "Where?" → point clearly → cheer "Good!"',
      check: 'Click tiles only after students point or gesture the animal.'
    },
    {
      type: 'scene',
      beat: 'Cast Mashup',
      art: 'l02_scene_lily_horse_bird',
      label: 'A girl, a horse, and a bird — NOT a fish!',
      script: 'Point across the scene: "Look! Who is this? Lily — a girl. And a horse, and a bird. Is that a fish? No! Not a fish! That’s a bird and a horse."',
      tpr: 'Shake head "NOT" while tapping empty air beside the horse.',
      check: 'Verify students distinguish who (people) vs what (animals/things).'
    },
    {
      type: 'review',
      beat: 'Lesson 2 Review',
      items: [
        { art: { key: 'cat', crossed: true }, label: 'not' },
        { art: { key: 'car', pointer: 'that' }, label: "that / that's" },
        { art: 'lily', label: 'who / girl' },
        { art: 'boy', label: 'boy' },
        { art: 'baby', label: 'baby' },
        { art: 'bird', label: 'bird / or' },
        { art: 'horse', label: 'horse' },
        { art: 'fish', label: 'fish' },
        { art: 'photo', label: 'photo / of' }
      ],
      script: 'Recap every new word briskly: "Not, that, that’s, who, or, of, girl, boy, baby, bird, horse, fish, photo of a baby. Bye!"',
      tpr: 'Wave goodbye cheerfully.',
      check: '13 new words added (30 total!).'
    }
  ]);

  // ── LESSON 3: Plurals and People ────────────────────────────────────────────
  EFZ.registerSlides('L03', [
    {
      type: 'title',
      beat: 'Warm-up',
      heroArts: ['people', 'men', 'women', 'kids'],
      headline: 'Plurals and People',
      subline: '1 vs. 2+: these, those, are, irregular plurals & classroom nouns!',
      script: 'Point around the classroom smiling: "Hi! I’m {teacher}. I’m a person. And look — people! Let’s learn plurals!"',
      tpr: 'Point to yourself (1 finger) then sweep palm across all students in the room (many!).',
      check: 'Warm up with 1 dog vs dogs.'
    },
    {
      type: 'contrast',
      beat: 'Singular vs. Plural',
      panels: [
        { art: 'dog', cue: 'THIS IS', label: 'This is a dog.' },
        { art: { key: 'dog', count: 3 }, cue: 'THESE ARE', label: 'These are dogs.' }
      ],
      script: 'Hold up 1 finger: "This is a dog." Hold up 3 fingers and sweep over the three dogs: "These ARE dogs! Dogs! Not this is — THESE ARE! Cats, cars, houses, birds!"',
      tpr: 'One finger up for "This is"; open spreading hand sweeping across for "These are...".',
      check: 'Contrast "this car" vs "these cars" aloud.'
    },
    {
      type: 'contrast',
      beat: 'These (near) vs. Those (far)',
      panels: [
        { art: { key: 'book', count: 2, pointer: 'this' }, cue: 'THESE (near)', label: 'These are books.' },
        { art: { key: 'house', count: 2, pointer: 'that' }, cue: 'THOSE (far)', label: 'Those are houses.' }
      ],
      script: 'Touch two notebooks/books right in front of you: "THESE are books. These." Now stretch your arm toward the back of the room or distant houses on screen: "THOSE are houses! Those! These are near... those are far."',
      tpr: 'Pat desk close to chest = "these"; point far across the classroom = "those".',
      check: 'Test with students’ pens/books close vs chairs far away.'
    },
    {
      type: 'contrast',
      beat: 'Irregular Plural: Man → Men',
      panels: [
        { art: 'man', cue: '1 man', label: 'man' },
        { art: 'men', cue: '2 men', label: 'men' }
      ],
      script: 'Contrast the vowel carefully and clearly: "One MAN... two MEN! Men! Not mans — men! Look: one man... two men."',
      tpr: 'Hold up 1 finger for "man", 2 fingers for "men".',
      check: 'Point to the two men together: "Is this one man OR two men?"'
    },
    {
      type: 'contrast',
      beat: 'Irregular Plural: Woman → Women',
      panels: [
        { art: 'woman', cue: '1 woman', label: 'woman' },
        { art: 'women', cue: '2 women', label: 'women' }
      ],
      script: 'Now model woman vs women gently: "One WOMAN... two WOMEN! Women! Not womans — women! Say it gently: woman... women."',
      tpr: 'Hold up 1 finger for "woman", 2 fingers for "women".',
      check: 'Point back and forth between the single woman and both women.'
    },
    {
      type: 'contrast',
      beat: 'Person vs. People',
      panels: [
        { art: 'person', cue: '1 person', label: 'a person' },
        { art: 'people', cue: 'many people', label: 'people' }
      ],
      script: 'Point to one person alone: "This is a PERSON. One person. I’m a person." Sweep your open arm across the group (and the whole class!): "These are PEOPLE! Many people! One person... many people!"',
      tpr: 'Tap one shoulder for "person"; sweep open arms toward the entire class for "people".',
      check: 'Ask: "Are we people?" Nod enthusiastically!'
    },
    {
      type: 'contrast',
      beat: 'Kid vs. Kids',
      panels: [
        { art: 'kid', cue: '1 kid', label: 'a kid' },
        { art: 'kids', cue: 'kids', label: 'kids' }
      ],
      script: 'Tap the young child: "Look! A girl or a boy is a KID. One kid!" Tap the group together: "Together: KIDS! Three kids! Kids and adults — all are people!"',
      tpr: 'Hold hand at child height for "kid"; wave across multiple spots for "kids".',
      check: 'Contrast "one kid" vs "kids".'
    },
    {
      type: 'intro',
      beat: 'Water & Glass',
      items: [
        { art: 'water', label: 'water' },
        { art: 'glass', label: 'glass (of water)' }
      ],
      script: 'Hold up your real water bottle/cup: "This is WATER! Water." Point to the glass on slide: "What’s this? A GLASS! A glass OF water. Water in a glass."',
      tpr: 'Pretend to pour and drink cool water from a glass ("water / glass").',
      check: 'Mime pouring water into a cupped-hand "glass".'
    },
    {
      type: 'intro',
      beat: 'Book',
      items: [
        { art: 'book', label: 'book' }
      ],
      script: 'Hold up a real book from your desk/bag right next to the big slide photo: "What’s this? A BOOK! Book. One book — and look at our slide from before: two books! Water, book, glass."',
      tpr: 'Open both palms flat side-by-side like turning book pages ("book").',
      check: 'Hold up your real book: "Is this water OR a book?"'
    },
    {
      type: 'grid',
      beat: 'Comprehension Check',
      prompt: 'Where are the ___? / Where is the ___?',
      items: [
        { art: 'men', label: 'men' },
        { art: 'women', label: 'women' },
        { art: 'people', label: 'people' },
        { art: 'kids', label: 'kids' },
        { art: 'book', label: 'book' },
        { art: 'glass', label: 'glass of water' }
      ],
      script: 'Switch naturally between "Where is..." and "Where are...": "Where are the women? Here! Where are the kids? Here! Where’s the glass of water? Where are the men? Where’s the book?"',
      tpr: 'Students point or hold up 1 finger (singular) vs 2+ fingers (plural).',
      check: 'Notice plural "are" paired automatically with plural nouns.'
    },
    {
      type: 'tpr',
      beat: 'Classroom Pointing Game',
      art: 'people',
      action: 'Point to people, a book, and water in our room!',
      say: 'Where are the people? Here! Where’s a book? Where’s water?',
      gesture: 'Teacher prompts: "Where are the kids / people? Where’s a book? Where’s a phone?" Students point silently around their own classroom!',
      script: 'Bring it right into the room: "Where are the people here? Here! Where’s a book? Point! Where’s a phone? Point! Where’s a man or woman?"',
      tpr: 'Everyone points together at real objects in the classroom.',
      check: '100% physical engagement without forcing early speech.'
    },
    {
      type: 'review',
      beat: 'Lesson 3 Review',
      items: [
        { art: { key: 'dog', count: 2 }, label: 'these / are' },
        { art: { key: 'house', count: 2, pointer: 'that' }, label: 'those' },
        { art: 'men', label: 'men' },
        { art: 'women', label: 'women' },
        { art: 'person', label: 'person' },
        { art: 'people', label: 'people' },
        { art: 'kid', label: 'kid' },
        { art: 'kids', label: 'kids' },
        { art: 'water', label: 'water' },
        { art: 'book', label: 'book' },
        { art: 'glass', label: 'glass' }
      ],
      script: 'Rapid spiral through all 12 new words: "These, those, are, men, women, person, people, kid, kids, water, book, glass. Bye!"',
      tpr: 'Hold up fingers matching plurals as you tap.',
      check: '42 cumulative words mastered!'
    }
  ]);

  // ── LESSON 4: Money and Clothes ─────────────────────────────────────────────
  EFZ.registerSlides('L04', [
    {
      type: 'title',
      beat: 'Warm-up',
      heroArts: ['money', 'clothes', 'ball', 'starfish'],
      headline: 'Money and Clothes',
      subline: 'Counting 1–2–3, uncountable money/food/clothes & Starfish!',
      script: 'Hold up 1, 2, 3 fingers smiling: "Hi! I’m {teacher}. One, two, three! Let’s learn numbers, money, food, and clothes!"',
      tpr: 'Count slowly on your fingers: 1, 2, 3.',
      check: 'Quick check of L03 plurals ("these are books").'
    },
    {
      type: 'contrast',
      beat: 'Numbers 1, 2, 3',
      panels: [
        { art: { key: 'apple', count: 1 }, cue: '1', label: 'one' },
        { art: { key: 'apple', count: 2 }, cue: '2', label: 'two' },
        { art: { key: 'apple', count: 3 }, cue: '3', label: 'three' }
      ],
      script: 'Count aloud holding fingers high: "ONE... one ball, one cat. TWO... two dogs, two books. THREE... three kids, three birds. One, two, three!"',
      tpr: 'Hold up 1, 2, then 3 coins/pens on your palm so students see quantity + word together.',
      check: 'Show 2 pens: "One, two, or three?"'
    },
    {
      type: 'intro',
      beat: 'Money & Food',
      items: [
        { art: 'money', label: 'money' },
        { art: 'food', label: 'food' }
      ],
      script: 'Pull a small coin or bill from your pocket: "What’s this? MONEY! Not moneys — money." Tap the plate: "What’s this? FOOD! Good food!"',
      tpr: 'Rub thumb & fingers together for "money"; bring fingers cheerfully to mouth for "food".',
      check: 'Notice you never say "a money" or "a food" — model natural English!'
    },
    {
      type: 'intro',
      beat: 'Clothes',
      items: [
        { art: 'clothes', label: 'clothes' }
      ],
      script: 'Tug your own sleeve or jacket gently: "What are these? CLOTHES! Clothes. I have clothes. We have clothes! Money, food, clothes."',
      tpr: 'Pinch your sleeve or collar smiling for "clothes".',
      check: 'Notice "clothes" is always plural: "These are clothes!"'
    },
    {
      type: 'intro',
      beat: 'Ball & Rock',
      items: [
        { art: 'ball', label: 'ball' },
        { art: 'rock', label: 'rock' }
      ],
      script: 'Cup both hands into a sphere: "This is a BALL! A ball." Tap knuckles firmly on the desk like something hard: "What’s this? A ROCK! Rock. Soft or hard — ball... rock!"',
      tpr: 'Mime bouncing a round ball; knock gently on the wooden table for "rock".',
      check: 'Mime bouncing ("ball") vs tapping table ("rock") and have students point.'
    },
    {
      type: 'intro',
      beat: 'Egg',
      items: [
        { art: 'egg', label: 'egg' }
      ],
      script: 'Shape a neat small oval with thumb and index finger: "What’s this? An EGG! Egg! One egg. Not a rock — an egg!"',
      tpr: 'Gently pretend to tap and crack an egg on the rim of a bowl ("egg!").',
      check: 'Contrast "rock" (hard knock!) vs "egg" (gentle crack!).'
    },
    {
      type: 'compound',
      beat: 'Compound Magic',
      left: 'star',
      leftLabel: 'star',
      right: 'fish',
      rightLabel: 'fish',
      result: 'starfish',
      resultLabel: 'starfish',
      script: 'Point up and twinkle your fingers: "This is a STAR! One star!" Swim hand like Lesson 2: "And what’s this? A FISH!" Press R to reveal: "A star + a fish = a STARFISH! A starfish!"',
      tpr: 'Twinkle fingers high ("star") + wiggle swimming hand ("fish") → spread all 5 fingers flat ("starfish").',
      check: 'Ask "Is a starfish a bird OR a fish/animal?"'
    },
    {
      type: 'grid',
      beat: 'Where’s the ___?',
      prompt: 'Where is the ___? / Where are the ___?',
      items: [
        { art: 'money', label: 'money' },
        { art: 'food', label: 'food' },
        { art: 'clothes', label: 'clothes' },
        { art: 'ball', label: 'ball' },
        { art: 'rock', label: 'rock' },
        { art: 'egg', label: 'egg' }
      ],
      script: 'Ask briskly: "Where’s the money? Where’s the food? Where are the clothes? Where’s the rock? Where’s the egg? Where’s the ball?"',
      tpr: 'Students point to the tiles and mime the matching action.',
      check: 'Try asking twice on "clothes" ("Where are the clothes?") to reinforce plural agreement.'
    },
    {
      type: 'scene',
      beat: 'Counting Mashup',
      art: 'l04_scene_eggs_starfish',
      label: 'Three eggs and two starfish!',
      script: 'Count aloud together on fingers: "Let’s count! One, two, three eggs! And one, two starfish! Three eggs and two starfish!"',
      tpr: 'Count 1-2-3 on left hand, 1-2 on right hand.',
      check: 'Hold up random fingers (1, 2, or 3) and have students match your fingers.'
    },
    {
      type: 'review',
      beat: 'Lesson 4 Review',
      items: [
        { art: { key: 'number_badge', num: '1' }, label: 'one' },
        { art: { key: 'number_badge', num: '2' }, label: 'two' },
        { art: { key: 'number_badge', num: '3' }, label: 'three' },
        { art: 'money', label: 'money' },
        { art: 'food', label: 'food' },
        { art: 'clothes', label: 'clothes' },
        { art: 'ball', label: 'ball' },
        { art: 'rock', label: 'rock' },
        { art: 'egg', label: 'egg' },
        { art: 'star', label: 'star' },
        { art: 'starfish', label: 'starfish' }
      ],
      script: 'Review all 11 new words: "One, two, three, money, food, clothes, ball, rock, egg, star, starfish! Bye!"',
      tpr: 'Final 1-2-3 finger salute.',
      check: '53 cumulative words mastered!'
    }
  ]);

  // ── LESSON 5: Now I Have Glasses! ───────────────────────────────────────────
  EFZ.registerSlides('L05', [
    {
      type: 'title',
      beat: 'Warm-up',
      heroArts: [{ key: 'maya', glasses: true }, 'glasses', 'boat', 'bike'],
      headline: 'Now I Have Glasses!',
      subline: 'Numbers 4–5, we/we’re, have/has, do/don’t/does/doesn’t/any & boathouse!',
      script: 'Smile and hold up 5 fingers: "Hi! I’m {teacher}. Today: four, five... we have glasses! Look at Maya!"',
      tpr: 'Make circle glasses around your eyes with thumb and index finger.',
      check: 'Count 1–5 briskly with class.'
    },
    {
      type: 'contrast',
      beat: 'Maya + Glasses',
      panels: [
        { art: 'maya', cue: 'Before', label: "Maya doesn't have glasses." },
        { art: { key: 'maya', glasses: true }, cue: 'Now!', label: 'Now Maya has glasses!' }
      ],
      script: 'Point to Maya on the left: "Look at Maya. Does Maya have glasses? No — Maya DOESN’T have glasses." Tap Maya on the right (or put on pocket glasses!): "Now Maya HAS glasses! I have glasses / I don’t have glasses. She has glasses!"',
      tpr: 'Put real or finger-circle glasses onto your face when saying "Now I have glasses!"',
      check: 'Contrast "I have a phone" vs "I don’t have a dog" using your pocket phone.'
    },
    {
      type: 'contrast',
      beat: 'Numbers 4 & 5',
      panels: [
        { art: { key: 'star', count: 4 }, cue: '4', label: 'four stars' },
        { art: { key: 'star', count: 5 }, cue: '5', label: 'five stars' }
      ],
      script: 'Count slowly holding up 4 fingers, then all 5 fingers high: "One, two, three, FOUR! Four stars. And one, two, three, four, FIVE! Five stars! Four... five!"',
      tpr: 'Spread 4 fingers clearly ("four"), then open all 5 fingers wide ("five").',
      check: 'Flash 4 or 5 fingers playfully and let students echo with their fingers.'
    },
    {
      type: 'intro',
      beat: 'We / We’re People',
      items: [
        { art: 'people', label: "we / we're" }
      ],
      script: 'Sweep both arms in a big inclusive circle including yourself AND the class: "WE! We are people. We’re people! We have clothes. We have books. We have five fingers!"',
      tpr: 'Open hug-circle gesture looping from your chest out around all students = "We / We’re".',
      check: 'Point to yourself ("I") vs sweeping everyone ("we").'
    },
    {
      type: 'matrix',
      beat: 'Have / Has / Don’t / Doesn’t / Any',
      alwaysShowText: true,
      heading: 'Have vs. Has · Do vs. Does',
      headers: ['Who', 'Yes (+)', 'No (−) / Any'],
      rows: [
        [{ art: 'maya', text: 'I / We' }, 'I have a phone.', "I don't have ANY money."],
        [{ art: { key: 'maya', glasses: true }, text: 'Maya / Sam' }, 'Maya has glasses.', "Sam doesn't have ANY glasses."],
        [{ art: 'dog', text: 'Do / Does?' }, 'Do we have books?', 'Does Sam have a car?']
      ],
      script: 'Tap row by row gently — never preach grammar rules, just show pattern naturally! "I have a phone. I DON’T have any dog. Does Maya have glasses? Yes, Maya HAS glasses. Does Sam have any glasses? No, Sam DOESN’T have any glasses!"',
      tpr: 'Nod yes on column 2; cross arms/shake head on "don’t / doesn’t / any".',
      check: 'Hold empty open hands out and shrug for "I don’t have ANY..."'
    },
    {
      type: 'intro',
      beat: 'Boat & Bicycle',
      items: [
        { art: 'boat', label: 'boat' },
        { art: 'bike', label: 'bicycle / bike' }
      ],
      script: 'Rock gently side to side like waves: "This is a BOAT! Boat." Pedal hands in circles: "What’s this? This is a BICYCLE — or a BIKE! Bicycle, bike. Boat... bicycle!"',
      tpr: 'Rowing motion = boat; circular hand pedaling = bicycle / bike.',
      check: 'Mime rowing or pedaling silently and have students point to the matching photo.'
    },
    {
      type: 'intro',
      beat: 'Glasses',
      items: [
        { art: 'glasses', label: 'glasses' }
      ],
      script: 'Tap your glasses or frame circle eyes: "What are these? GLASSES! Glasses! Not a glass of water — GLASSES! I have glasses / Maya has glasses."',
      tpr: 'Form two neat circles around your eyes with thumb and index finger = glasses.',
      check: 'Contrast "a glass" (L03) vs "glasses" (L05)!'
    },
    {
      type: 'compound',
      beat: 'Compound Swap 1',
      left: 'house',
      leftLabel: 'house',
      right: 'boat',
      rightLabel: 'boat',
      result: 'houseboat',
      resultLabel: 'houseboat',
      script: 'Notice the magic word order! "A house + a boat = a HOUSEBOAT! Is this a houseboat? Yes — it’s a boat AND a house on water!"',
      tpr: 'Make roof peak ("house") then rocking boat ("boat") → reveal!',
      check: 'Pause before tapping R so students anticipate.'
    },
    {
      type: 'compound',
      beat: 'Compound Swap 2',
      left: 'boat',
      leftLabel: 'boat',
      right: 'house',
      rightLabel: 'house',
      result: 'boathouse',
      resultLabel: 'boathouse',
      script: 'Now flip them! "A boat + a house = a BOATHOUSE! A house FOR a boat! Houseboat... boathouse!"',
      tpr: 'Rocking boat first ("boat"), then roof peak over it ("house").',
      check: 'Ask: "Which one is on water — the houseboat or the boathouse?"'
    },
    {
      type: 'grid',
      beat: 'Which One? THIS ONE!',
      prompt: 'Which one? This one!',
      items: [
        { art: { key: 'car', color: 'red' }, label: 'this one (red car)' },
        { art: { key: 'car', color: 'blue' }, label: 'that one' },
        { art: 'houseboat', label: 'houseboat' },
        { art: 'boathouse', label: 'boathouse' },
        { art: 'bike', label: 'bicycle / bike' },
        { art: 'glasses', label: 'glasses' }
      ],
      script: 'Introduce "this one": "Look! Two cars! Which car? THIS ONE! Tap Tile 1: This one! Where’s the bike? This one! Where’s the boathouse? This one!"',
      tpr: 'Point decisively at one specific option among two choices = "THIS ONE!"',
      check: 'Hold up two pens and tap one: "This one! Not that one — this one!"'
    },
    {
      type: 'review',
      beat: 'Lesson 5 Review',
      items: [
        { art: { key: 'number_badge', num: '4' }, label: 'four' },
        { art: { key: 'number_badge', num: '5' }, label: 'five' },
        { art: 'people', label: "we / we're" },
        { art: { key: 'maya', glasses: true }, label: 'have / has / glasses' },
        { art: { key: 'car', crossed: true }, label: "do / don't / does / doesn't / any" },
        { art: 'boat', label: 'boat / this one' },
        { art: 'bike', label: 'bicycle / bike' },
        { art: 'houseboat', label: 'houseboat' },
        { art: 'boathouse', label: 'boathouse' }
      ],
      script: 'Rapidly review Lesson 5: "Four, five, we, we’re, have, has, do, don’t, does, doesn’t, any, boat, bicycle, bike, glasses, houseboat, boathouse, this one. Bye!"',
      tpr: 'Wave goodbye with 5 fingers.',
      check: 'Unit 1 complete! Over 70 cumulative words taught zero-translation.'
    }
  ]);
})(window);
