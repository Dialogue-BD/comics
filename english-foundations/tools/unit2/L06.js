  // ── LESSON 6: Lots of Turtles ───────────────────────────────────────────────
  // Rebuilt Dec 2026 from Beth's Lesson 6 video: six, airplane/plane, bed, a few vs a lot of /
  // lots of / many, how many?, a little vs a lot (money, food, water), have/has with quantities.
  EFZ.registerSlides('L06', [
    {
      type: 'title',
      beat: 'Lesson 6 · Hi!',
      heroArts: ['airplane', 'bed', 'lots_people', 'turtle'],
      headline: 'Lots of Turtles',
      subline: '6 · airplane · plane · bed · a few · a lot of · lots of · many · how many? · a little',
      script: 'Hold up six fingers: "Lesson six." Wave: "Hi there. I\'m {teacher}, and this is lesson six."',
      tpr: 'Five fingers on one hand, a thumb on the other: six.',
      check: 'Quick look back: one to five.'
    },
    {
      type: 'form',
      beat: 'Six',
      art: 'hand_6',
      heading: 'six [ks]',
      steps: [
        { text: 'one, two, three, four, five, six', emph: ['six'], say: 'One, two, three, four, five, six.' },
        { text: 'six', emph: ['x'], note: 'x says [ks]', say: 'Six. Six. Six.' }
      ],
      script: 'Count on your fingers: "One, two, three, four, five, six." Point to the x: "Six. The x says ks. Six."',
      tpr: 'Count on your fingers.',
      check: 'Many students say "sik". Stretch the ks.'
    },
    {
      type: 'intro',
      beat: 'Airplane, or plane',
      items: [
        { art: 'airplane', label: "What's this? This is an airplane. Airplane, or plane. Airplane, or plane. This is a plane." },
        { art: 'small_plane', label: 'Plane. Plane.' },
        { art: 'airplane', label: 'Airplane, or plane.' }
      ],
      script: 'Fly your hand through the air: "What\'s this?" Wait. "This is an airplane. Airplane, or plane. Airplane, or plane. This is a plane." Point to each: "Plane. Plane. Airplane, or plane."',
      tpr: 'Arms out like wings.',
      check: 'Two words, one thing: airplane = plane (like bicycle = bike).'
    },
    {
      type: 'intro',
      beat: 'One plane … six planes',
      items: [
        { art: 'airplane', label: 'One plane.' },
        { art: { key: 'airplane', count: 2 }, label: 'Two planes.' },
        { art: { key: 'airplane', count: 3 }, label: 'Three planes.' },
        { art: { key: 'airplane', count: 4 }, label: 'Four planes.' },
        { art: { key: 'airplane', count: 5 }, label: 'Five planes.' },
        { art: { key: 'airplane', count: 6 }, label: 'One, two, three, four, five, six planes. Six planes.' }
      ],
      script: 'Count the planes: "One plane. Two planes. Three planes. Four planes. Five planes. One, two, three, four, five, six planes. Six planes."',
      tpr: 'A finger up for each plane.',
      check: 'plane → planes: add s.'
    },
    {
      type: 'intro',
      beat: 'A plane for kids',
      items: [
        { art: { key: 'mashup', items: ['maya', 'lily', 'airplane'] }, label: 'Lily, this is an airplane. This is an airplane. Airplane. Plane.' },
        { art: 'plane_for_kids', label: 'Lily, and a plane for kids. This is a plane for kids. Lily is a pilot. You\'re a pilot, Lily.' }
      ],
      script: 'Point to the plane, like a parent with a child: "Lily, this is an airplane. Airplane. Plane." Then the playground plane: "This is a plane for kids. Lily is a pilot. You\'re a pilot, Lily."',
      tpr: 'Steer a wheel: pilot!',
      check: 'pilot: the person who flies the plane. "for kids" again.'
    },
    {
      type: 'intro',
      beat: 'This is a bed',
      items: [
        { art: 'bed', label: "What's this? This is a bed. Bed. Bed." },
        { art: 'bed', label: 'Bed. Ah, bed.' },
        { art: { key: 'mashup', items: ['girl', 'bed'] }, label: 'A girl and a bed. A girl and a bed.' }
      ],
      script: 'Rest your head on your hands: "What\'s this?" Wait. "This is a bed. Bed. Bed." Flop down, happy: "Ah, bed." Then: "A girl and a bed."',
      tpr: 'Hands under your cheek, eyes closed.',
      check: 'Students say "bed" with a short e.'
    },
    {
      type: 'intro',
      beat: 'A bed for dogs',
      items: [
        { art: 'bed_for_dogs', label: 'This is a bed for dogs. A bed for dogs.' },
        { art: { key: 'mashup', items: ['bed', 'boy'] }, label: 'This is a bed for a kid. A bed for a kid.' },
        { art: 'bed_for_baby', label: 'This is a bed for a baby. A bed for a baby.' }
      ],
      script: 'Point to each: "This is a bed for dogs. A bed for dogs. This is a bed for a kid. This is a bed for a baby." Then review: "Airplane, or plane. Bed."',
      tpr: 'Big bed, small bed, tiny bed with your hands.',
      check: 'Who is it for? "for" from Lesson 4.'
    },
    {
      type: 'contrast',
      beat: 'A few · a lot',
      panels: [
        { art: { key: 'person', count: 4 }, cue: 'a few', label: 'A few.' },
        { art: 'lots_people', cue: 'a lot', label: 'A lot.' }
      ],
      script: 'Hold out one hand, then both hands wide: "A few. A lot. A few. A lot. A few. A lot."',
      tpr: 'One small hand for a few; both arms wide for a lot.',
      check: 'Students show a few or a lot with their hands.'
    },
    {
      type: 'form',
      beat: 'a lot of · lots of · many',
      heading: 'a few ↔ a lot of · lots of · many',
      steps: [
        { from: 'a few people', to: 'a lot of people', say: 'A few people. A lot of people. A lot of people.' },
        { text: 'lots of people', emph: ['lots', 'of'], note: 'same as a lot of', say: 'Or, lots of people.' },
        { text: 'many people', emph: ['many'], note: 'same as a lot of', say: 'Or, many people.' },
        { text: 'a few · a lot · lots · many', emph: ['a few', 'a lot', 'lots', 'many'], say: 'A few. A lot, or lots, or many.' }
      ],
      script: 'One hand: "A few people." Both hands wide: "A lot of people. Or, lots of people. Or, many people." Then fast: "A few. A lot, or lots, or many."',
      tpr: 'Small hand; then wide arms three times.',
      check: 'a lot OF people, lots OF people, but many people (no "of").'
    },
    {
      type: 'contrast',
      beat: 'A few men · a lot of men',
      panels: [
        { art: { key: 'man', count: 3 }, cue: 'a few', label: 'A few men.' },
        { art: 'lots_men', cue: 'a lot', label: 'A lot of men. Lots of men. Many men.' }
      ],
      script: '"A few men. A lot of men. Lots of men. Many men."',
      tpr: 'Small hand; wide arms.',
      check: 'man → men from Lesson 3.'
    },
    {
      type: 'contrast',
      beat: 'A few women · a lot of women',
      panels: [
        { art: { key: 'woman', count: 3 }, cue: 'a few', label: 'A few women.' },
        { art: 'lots_women', cue: 'a lot', label: 'A lot of women. Lots of women. Many women.' }
      ],
      script: '"A few women. A lot of women. Lots of women. Many women."',
      tpr: 'Small hand; wide arms.',
      check: 'woman → women: the first sound changes, wimmin.'
    },
    {
      type: 'contrast',
      beat: 'A few rocks · a lot of rocks',
      panels: [
        { art: { key: 'rock', count: 4 }, cue: 'a few', label: 'A few rocks.' },
        { art: 'lots_rocks', cue: 'a lot', label: 'A lot of rocks. Lots of rocks. Many rocks.' }
      ],
      script: '"A few rocks. A lot of rocks. Lots of rocks. Many rocks."',
      tpr: 'Cup your hands for a few.',
      check: 'Students say it before you do.'
    },
    {
      type: 'contrast',
      beat: 'Zebras · eggs · fish',
      panels: [
        { art: { key: 'zebra', count: 3 }, cue: 'a few', label: 'A few zebras.' },
        { art: 'lots_zebras', cue: 'a lot', label: 'A lot of zebras. A lot of zebras.' },
        { art: { key: 'egg', count: 3 }, cue: 'a few', label: 'A few eggs.' },
        { art: 'lots_eggs', cue: 'a lot', label: 'A lot of eggs.' }
      ],
      script: '"A few zebras. A lot of zebras. A few eggs. A lot of eggs."',
      tpr: 'Small hand; wide arms.',
      check: 'Point left or right: students say a few or a lot.'
    },
    {
      type: 'contrast',
      beat: 'A lot of fish · a few people',
      panels: [
        { art: 'lots_fish', cue: 'a lot', label: 'A lot of fish.' },
        { art: { key: 'person', count: 4 }, cue: 'a few', label: 'A few people.' },
        { art: 'lots_people', cue: 'a lot', label: 'A lot of people, or lots of people, or many people. Many, many people.' }
      ],
      script: '"A lot of fish. A few people. A lot of people, or lots of people, or many people. Many, many people."',
      tpr: 'Swim with your hand; then wide arms.',
      check: 'fish: one fish, a lot of fish (no s).'
    },
    {
      type: 'contrast',
      beat: 'Houses · stars · bikes',
      panels: [
        { art: { key: 'house', count: 3 }, cue: 'a few', label: 'A few houses.' },
        { art: 'lots_houses', cue: 'a lot', label: 'A lot of houses.' },
        { art: { key: 'star', count: 3 }, cue: 'a few', label: 'A few stars.' },
        { art: 'lots_stars', cue: 'a lot', label: 'A lot of stars.' }
      ],
      script: '"A few houses. A lot of houses. A few stars. A lot of stars."',
      tpr: 'Draw a roof; twinkle your fingers.',
      check: 'houses: two syllables, how-zez.'
    },
    {
      type: 'contrast',
      beat: 'Bikes · boats',
      panels: [
        { art: { key: 'bike', count: 3 }, cue: 'a few', label: 'A few bikes.' },
        { art: 'lots_bikes', cue: 'a lot', label: 'A lot of bikes, or lots of bikes.' },
        { art: { key: 'boat', count: 3 }, cue: 'a few', label: 'A few boats.' },
        { art: 'lots_boats', cue: 'a lot', label: 'Lots of boats. Wow, a lot of boats. Many boats.' }
      ],
      script: '"A few bikes. A lot of bikes, or lots of bikes. A few boats. Lots of boats. Wow, a lot of boats. Many boats."',
      tpr: 'Pedal; row.',
      check: 'Bikes and boats from Lesson 5.'
    },
    {
      type: 'contrast',
      beat: 'Beds · cars · planes',
      panels: [
        { art: 'lots_beds', cue: 'a lot', label: 'Lots of beds.' },
        { art: { key: 'car', count: 3 }, cue: 'a few', label: 'A few cars.' },
        { art: 'lots_cars', cue: 'a lot', label: 'Lots of cars. A lot of cars. Many cars.' },
        { art: 'lots_planes', cue: 'a lot', label: 'A few planes. A lot of planes. Lots of planes. Many planes.' }
      ],
      script: '"Lots of beds. A few cars. Lots of cars. A lot of cars. Many cars. A few planes. A lot of planes. Lots of planes. Many planes."',
      tpr: 'Whistle at the parking lot, like Beth!',
      check: 'Point to the class: "A lot of people!"'
    },
    {
      type: 'contrast',
      beat: 'Clothes · books',
      panels: [
        { art: 'clothes', cue: 'a few', label: 'A few clothes.' },
        { art: 'lots_clothes', cue: 'a lot', label: 'A lot of clothes.' },
        { art: 'lots_books', cue: 'a lot', label: 'A lot of books. A lot of books.' }
      ],
      script: '"A few clothes. A lot of clothes. A lot of books. A lot of books."',
      tpr: 'Hold up one shirt; then pile your arms high.',
      check: 'clothes is always plural.'
    },
    {
      type: 'form',
      beat: 'How many?',
      heading: 'what? · where? · who? · how many?',
      steps: [
        { text: 'A few books. How many books?', emph: ['How many'], say: 'A few books. How many books?' },
        { text: 'One, two, three, four. Four books.', emph: ['Four'], say: 'One, two, three, four. Four books.' },
        { text: 'what? · where? · who? · how many?', emph: ['what?', 'where?', 'who?', 'how many?'], say: 'What? Where? Who? How many? How many? How many?' }
      ],
      script: 'Stack four books: "A few books. How many books?" Wait. Count: "One, two, three, four. Four books." Then list the question words: "What? Where? Who? How many? How many? How many?"',
      tpr: 'Open hands and shrug for every question word.',
      check: 'how many → a number.'
    },
    {
      type: 'intro',
      beat: 'How many dogs?',
      items: [
        { art: { key: 'dog', count: 5 }, label: 'A few dogs. How many dogs? One, two, three, four, five. Five dogs. Five dogs. A few dogs.' },
        { art: 'lots_dogs', label: 'A lot of dogs. A lot of dogs.' },
        { art: { key: 'cat', count: 3 }, label: 'A few cats. How many cats? One, two, three. Three cats. A few cats.' },
        { art: 'lots_cats', label: 'Lots of cats.' }
      ],
      script: 'Ask each time and wait: "A few dogs. How many dogs?" Count together: "One, two, three, four, five. Five dogs. A few dogs. A lot of dogs." Then: "A few cats. How many cats? One, two, three. Three cats. Lots of cats."',
      tpr: 'Count on your fingers.',
      check: 'Students answer "how many" before you count.'
    },
    {
      type: 'storybook',
      beat: 'I have a few kids',
      art: { key: 'mashup', items: ['sam', 'maya'] },
      bookTitle: 'Sam and Maya: How many kids?',
      lines: [
        'Sam: I have a few kids.',
        'Maya: Oh? How many? How many kids?',
        'Sam: Six! I have six kids!',
        "Maya: Six? That's a lot! That's a lot of kids!"
      ],
      lineArt: ['dlg_l06_few_kids', 'dlg_l06_few_kids', 'dlg_l06_six_kids', 'dlg_l06_six_kids'],
      script: 'Act it out with a student at a café table. Student: "I have a few kids." You: "Oh? How many? How many kids?" Student, holding up six fingers: "Six! I have six kids!" You, shocked: "Six? That\'s a lot! That\'s a lot of kids!"',
      tpr: 'Six fingers; big surprised eyes.',
      check: 'Is six a few or a lot? Students decide!'
    },
    {
      type: 'intro',
      beat: 'This girl has a lot of books',
      items: [
        { art: 'clothes', label: 'A few clothes.' },
        { art: { key: 'mashup', items: ['people', 'lots_clothes'] }, label: 'A lot of clothes. A lot of clothes, and a lot of people.' },
        { art: { key: 'mashup', items: ['woman', 'girl', 'ball_pit'] }, label: 'A woman and a girl, and a lot of balls.' },
        { art: { key: 'mashup', items: ['girl', 'lots_books'] }, label: 'This girl has a lot of books. This girl has a lot of books.' },
        { art: { key: 'mashup', items: ['person', { key: 'starfish', count: 6 }] }, label: 'One person, and a lot of starfish. One person and a lot of starfish.' }
      ],
      script: 'Point to each picture and say it twice: "A few clothes. A lot of clothes, and a lot of people. A woman and a girl, and a lot of balls. This girl has a lot of books. One person, and a lot of starfish."',
      tpr: 'Wide arms for every "a lot".',
      check: 'No words on screen? Students say a few or a lot.'
    },
    {
      type: 'intro',
      beat: 'This boy has lots of balls',
      items: [
        { art: { key: 'mashup', items: ['girl', 'lots_cats'] }, label: 'This girl has a lot of cats. This girl has a lot of cats.' },
        { art: { key: 'mashup', items: ['boy', 'ball_pit'] }, label: 'This boy has lots of balls. This boy has many balls.' },
        { art: { key: 'mashup', items: ['bed', 'lots_clothes'] }, label: 'A bed, and lots of clothes. One bed, and lots of clothes.' },
        { art: { key: 'mashup', items: ['man', 'glasses', 'lots_books'] }, label: 'This man has glasses, and lots of books. This man has glasses and lots of books.' }
      ],
      script: '"This girl has a lot of cats. This boy has lots of balls. This boy has many balls. A bed, and lots of clothes. This man has glasses, and lots of books."',
      tpr: 'One finger: has.',
      check: 'has + a lot of: "This girl has a lot of ___."'
    },
    {
      type: 'intro',
      beat: 'Five kids, and lots of balls',
      items: [
        { art: { key: 'mashup', items: ['man', { key: 'boy', count: 2 }, 'bed'] }, label: 'One man, and two boys, and a bed. One man and two boys and a bed.' },
        { art: { key: 'mashup', items: ['kids', 'ball_pit'] }, label: 'Five kids, and lots of balls. Five kids and lots of balls.' },
        { art: { key: 'mashup', items: ['baby', 'lots_fish'] }, label: 'A baby and many fish. A baby and many fish.' }
      ],
      script: 'Point and count: "One man, and two boys, and a bed. Five kids, and lots of balls. A baby and many fish."',
      tpr: 'Count on your fingers.',
      check: 'and … and … and: list everything you see.'
    },
    {
      type: 'intro',
      beat: "What's that? A turtle!",
      items: [
        { art: 'lots_rocks', label: "Lots of rocks, and… oh! What's that? That's a turtle! A baby turtle!" },
        { art: 'turtle', label: 'A turtle. This is a turtle. Turtle.' },
        { art: 'turtle', label: 'This is a turtle. Turtle. A turtle, and water.' },
        { art: { key: 'mashup', items: ['turtle', 'rock', 'water'] }, label: 'A turtle, and rocks, and water.' }
      ],
      script: 'Point at the rocks, then gasp: "Lots of rocks, and… oh! What\'s that?" Wait. "That\'s a turtle! A baby turtle!" Then: "This is a turtle. Turtle. A turtle, and water. A turtle, and rocks, and water."',
      tpr: 'One hand flat on the other: a shell. Pop your head out.',
      check: 'turtle: the t in the middle sounds soft, tur-dl.'
    },
    {
      type: 'intro',
      beat: 'Baby turtles',
      items: [
        { art: 'baby_turtle', label: 'Aw, a baby turtle.' },
        { art: 'lots_baby_turtles', label: 'Lots of baby turtles. Lots of baby turtles.' },
        { art: { key: 'turtle', count: 6 }, label: 'A few turtles. A few turtles, and water.' }
      ],
      script: 'Soft voice: "Aw, a baby turtle. Lots of baby turtles. Lots of baby turtles." Then: "A few turtles. A few turtles, and water."',
      tpr: 'Crawl your hand across the desk.',
      check: 'a baby turtle → lots of baby turtles.'
    },
    {
      type: 'intro',
      beat: "I'm a turtle!",
      items: [
        { art: 'turtle', label: "I'm a turtle! I'm a turtle!", as: 'a happy cartoon turtle' },
        { art: { key: 'turtle', count: 2 }, label: 'We are turtles.', as: 'two happy cartoon turtles' },
        { art: { key: 'turtle', count: 3 }, label: "We're turtles! We're turtles!", as: 'three happy cartoon turtles' }
      ],
      script: 'Speak for the turtles, in a funny voice: "I\'m a turtle! I\'m a turtle!" Then for two: "We are turtles." Then: "We\'re turtles! We\'re turtles!"',
      tpr: 'Thumb to chest for I; circle for we.',
      check: 'We are → we\'re, from Lesson 5.'
    },
    {
      type: 'intro',
      beat: "I'm a turtle, and I have glasses",
      items: [
        { art: { key: 'mashup', items: ['turtle', 'glasses'] }, label: "I'm a turtle, and I have glasses.", as: 'a happy cartoon turtle' },
        { art: { key: 'mashup', items: ['turtle', 'clothes'] }, label: "I'm a turtle, and I have clothes.", as: 'a happy cartoon turtle' },
        { art: { key: 'mashup', items: ['turtle', 'book_6'] }, label: "I'm a turtle, and I have books.", as: 'a happy cartoon turtle' }
      ],
      script: 'Speak for each turtle: "I\'m a turtle, and I have glasses. I\'m a turtle, and I have clothes. I\'m a turtle, and I have books."',
      tpr: 'Circles round your eyes; pull on a coat; hold books.',
      check: "I'm … and I have …: be and have together."
    },
    {
      type: 'intro',
      beat: 'Lots of turtles',
      items: [
        { art: { key: 'mashup', items: ['woman', 'turtle_6', 'lots_fish'] }, label: 'This woman has lots of turtles, and lots of fish.' },
        { art: { key: 'mashup', items: [{ key: 'bird', count: 3 }, 'turtle_6'] }, label: 'Three birds, and many turtles. Three birds and many turtles.' }
      ],
      script: 'Point: "This woman has lots of turtles, and lots of fish." Count the birds: "Three birds, and many turtles."',
      tpr: 'Shell hands; wide arms.',
      check: 'How many birds? How many turtles? A lot!'
    },
    {
      type: 'contrast',
      beat: 'A little · a lot',
      panels: [
        { art: 'little_water', cue: 'a little', label: 'A little.' },
        { art: 'lots_water', cue: 'a lot', label: 'A lot.' }
      ],
      script: 'Pinch your fingers, then open your arms: "A little. A lot. A little. A lot. Little. Little. A little. A lot."',
      tpr: 'Tiny pinch for a little; wide arms for a lot.',
      check: 'little: the tt sounds like a soft d, lid-dl.'
    },
    {
      type: 'form',
      beat: 'A few money? No!',
      heading: 'a few ✗ · a little ✓',
      steps: [
        { text: 'a few money?', emph: ['few'], note: '✗ No', say: 'A few money? No.' },
        { text: 'a little money', emph: ['a little'], say: 'A little money. A little money.' },
        { from: 'a little money', to: 'a lot of money · lots of money', say: 'A lot of money. Or, lots of money.' }
      ],
      script: 'Hold up a note and ask: "A few money?" Wait, then buzz: "No. A little money. A little money. A lot of money. Or, lots of money."',
      tpr: 'Thumbs down for "a few money"; pinch for a little.',
      check: 'We count eggs and books: a few. We don\'t count money, food and water: a little.'
    },
    {
      type: 'contrast',
      beat: 'A little money · a lot of money',
      panels: [
        { art: 'dollar_1', cue: 'a little', label: 'A little money.' },
        { art: 'money_5', cue: 'a lot', label: 'A lot of money. Lots of money.' }
      ],
      script: '"A little money. A lot of money. Lots of money. A little money. A lot of money. Lots of money."',
      tpr: 'Pinch; wide arms.',
      check: 'Students point: a little or a lot?'
    },
    {
      type: 'contrast',
      beat: 'A little food · a lot of food',
      panels: [
        { art: 'little_food', cue: 'a little', label: 'A little food.' },
        { art: 'lots_food', cue: 'a lot', label: 'A lot of food.' }
      ],
      script: '"A little food. A lot of food. A little food. A lot of food."',
      tpr: 'Pinch; wide arms.',
      check: 'Not "a few food".'
    },
    {
      type: 'contrast',
      beat: 'A little water · a lot of water',
      panels: [
        { art: 'little_water', cue: 'a little', label: 'A little water.' },
        { art: 'lots_water', cue: 'a lot', label: 'A lot of water.' }
      ],
      script: '"A little water. A lot of water. A little water. A lot of water."',
      tpr: 'Drip with one finger; pour with both hands.',
      check: 'Not "a few water".'
    },
    {
      type: 'matrix',
      beat: 'a few · a little · a lot of',
      alwaysShowText: true,
      heading: 'a few · a little · a lot of',
      headers: ['', 'a few / a little', 'a lot of · lots of'],
      rows: [
        [{ art: 'book', text: 'books' }, 'a few books', 'a lot of books'],
        [{ art: 'person', text: 'people' }, 'a few people', 'lots of people · many people'],
        [{ art: 'money', text: 'money' }, 'a little money', 'a lot of money'],
        [{ art: 'food', text: 'food' }, 'a little food', 'lots of food'],
        [{ art: 'water', text: 'water' }, 'a little water', 'a lot of water']
      ],
      script: 'Read across each row: "A few books. A lot of books. A few people. Lots of people, many people. A little money. A lot of money. A little food. Lots of food. A little water. A lot of water."',
      tpr: 'Small hand; wide arms.',
      check: 'books, people: a few. money, food, water: a little. a lot of: both!'
    },
    {
      type: 'intro',
      beat: 'I have a lot of money!',
      items: [
        { art: { key: 'mashup', items: ['maya', 'dollar_1'] }, label: 'I have a little money. I have a little money.' },
        { art: { key: 'mashup', items: ['maya', 'money_5'] }, label: 'I have a lot of money! Woo! I have a lot of money!' },
        { art: 'little_food', label: 'A little food. A little food.' },
        { art: 'lots_food', label: 'A lot of food. A lot of food.' },
        { art: 'money_5', label: 'A lot of money. This is a lot of money.' }
      ],
      script: 'Fan a few notes: "I have a little money." Throw paper notes in the air: "I have a lot of money! Woo!" Then: "A little food. A lot of food. A lot of money. This is a lot of money."',
      tpr: 'Throw the money up!',
      check: 'Students love the money rain. Let them try.'
    },
    {
      type: 'storybook',
      beat: 'Do we have an airplane?',
      art: { key: 'mashup', items: ['maya', 'sam'] },
      bookTitle: 'Maya and Sam: an airplane?',
      lines: [
        'Maya: Sam, do we have an airplane?',
        "Sam: No, we don't have an airplane. We have a little money, but we don't have money for a plane.",
        "Maya: That's a lot of money."
      ],
      lineArt: ['dlg_l06_no_plane', 'dlg_l06_no_plane', 'dlg_l06_no_plane'],
      script: 'Sit beside a student. Point to the two of you: "Do we have an airplane?" The student shakes their head: "No, we don\'t have an airplane. We have a little money, but we don\'t have money for a plane." Nod: "That\'s a lot of money."',
      tpr: 'Circle the two of you for "we"; shake your head.',
      check: 'Do we have …? No, we don\'t have …'
    },
    {
      type: 'intro',
      beat: 'Lily and a little water',
      items: [
        { art: { key: 'mashup', items: ['lily', 'little_water'] }, label: 'Lily and a little water. Lily and a little water.' },
        { art: { key: 'mashup', items: ['boy', 'bed'] }, label: 'I have a bed. I have a bed.', as: 'a sleepy little boy' },
        { art: { key: 'mashup', items: [{ key: 'boy', count: 2 }, { key: 'airplane', count: 2 }] }, label: 'These boys have planes. These boys have planes. We have planes! We have planes!' }
      ],
      script: 'Point: "Lily and a little water." Speak for the boy: "I have a bed." Then: "These boys have planes. We have planes! We have planes!"',
      tpr: 'Fly a toy plane out of a car window.',
      check: 'These boys have → we have.'
    },
    {
      type: 'intro',
      beat: 'This baby has a little water',
      items: [
        { art: { key: 'mashup', items: ['baby', 'little_water'] }, label: 'This baby boy has a little water. This baby boy has a little water.' },
        { art: { key: 'mashup', items: ['woman', 'lots_water'] }, label: 'This woman has a lot of water. This woman has a lot of water.' },
        { art: { key: 'mashup', items: ['girl', 'little_food'] }, label: 'This kid has a little food. This kid has a little food.' },
        { art: { key: 'mashup', items: [{ key: 'girl', count: 2 }, 'lots_food'] }, label: 'These girls have a lot of food. These girls have a lot of food.' }
      ],
      script: 'Point to each, and say it twice: "This baby boy has a little water. This woman has a lot of water. This kid has a little food. These girls have a lot of food."',
      tpr: 'Pinch or wide arms.',
      check: 'has or have? a little or a lot?'
    },
    {
      type: 'intro',
      beat: 'A lot of fish, and a lot of water',
      items: [
        { art: { key: 'mashup', items: ['people', 'lots_fish'] }, label: 'A few people, and a lot of fish, and a lot of water. A few people and a lot of fish and a lot of water.' },
        { art: { key: 'mashup', items: ['maya', 'lily', 'lots_water'] }, label: 'A photo of Maya and Lily, and a lot of water. A photo of Maya and Lily and a lot of water.' }
      ],
      script: '"A few people, and a lot of fish, and a lot of water." Hold up a photo: "A photo of Maya and Lily, and a lot of water."',
      tpr: 'Swim with your arms.',
      check: 'a photo of …, from Lesson 2.'
    },
    {
      type: 'storybook',
      beat: "Lily has a bed, and I don't",
      art: { key: 'mashup', items: ['maya', 'lily', 'bed'] },
      bookTitle: 'Who has a bed?',
      lines: [
        "Maya: Lily has a bed, and I don't.",
        "Maya: Lily has a bed, and I don't.",
        "Maya: We have a bed, and Sam doesn't.",
        "Maya: We have a bed, and Sam doesn't."
      ],
      lineArt: ['dlg_l06_lily_bed', 'dlg_l06_lily_bed', 'dlg_l06_sam_floor', 'dlg_l06_sam_floor'],
      script: 'Sit on the floor and point up to a student on a chair: "Lily has a bed, and I don\'t." Then sit on the chair with the student and point down to another on the floor: "We have a bed, and Sam doesn\'t."',
      tpr: 'Point up, then to yourself; point to us, then down.',
      check: "and I don't / and Sam doesn't, from Lesson 5."
    },
    {
      type: 'intro',
      beat: 'These people have phones',
      items: [
        { art: { key: 'mashup', items: ['kids', { key: 'airplane', count: 2 }] }, label: 'These kids have planes. These two kids have planes.' },
        { art: { key: 'mashup', items: ['woman', 'bed'] }, label: 'Ah, I have a bed.' },
        { art: { key: 'mashup', items: ['parents', 'phone', 'boy', 'bed'] }, label: 'These people have phones, and a kid, and a bed. These people have phones and a kid and a bed.' },
        { art: 'lots_clothes', label: 'I have a lot of clothes. I have a lot of clothes.' }
      ],
      script: '"These kids have planes. These two kids have planes." Lie down, happy: "Ah, I have a bed." Then: "These people have phones, and a kid, and a bed." Open a cupboard: "I have a lot of clothes."',
      tpr: 'Open a closet door wide.',
      check: 'Students tell you what they have a lot of.'
    },
    {
      type: 'intro',
      beat: 'This man has a plane!',
      items: [
        { art: { key: 'mashup', items: ['man', 'private_jet'] }, label: 'This man has a plane! This man has a plane.' },
        { art: { key: 'mashup', items: ['sam', 'private_jet'] }, label: 'I have an airplane. I have a plane. I have a plane.', voice: 'sam' },
        { art: { key: 'mashup', items: ['couple', 'money_5', 'private_jet'] }, label: 'We have a lot of money, and we have a plane.', voice: 'sam' },
        { art: { key: 'mashup', items: ['couple', 'money_5', 'private_jet'] }, label: 'Yes, we have a plane.' },
        { art: { key: 'mashup', items: ['man', 'money_5', 'private_jet'] }, label: 'This man has a lot of money, and a plane. This man has lots of money, and an airplane.' }
      ],
      script: 'Wave from the top of the steps: "This man has a plane!" Then speak for him, with a bored sigh: "I have an airplane. I have a plane." For the couple: "We have a lot of money, and we have a plane." "Yes, we have a plane." Then: "This man has lots of money, and an airplane."',
      tpr: 'Wave like a rich person.',
      check: 'Who has a plane? Do we have a plane?'
    },
    {
      type: 'intro',
      beat: "I don't have any money",
      items: [
        { art: { key: 'mashup', items: ['woman', 'money_5'] }, label: 'I have lots of money. I have lots of money.', as: 'a rich older woman' },
        { art: 'empty_wallet', label: "Uh, I don't have any money. I don't have any money.", voice: 'sam' },
        { art: 'empty_fridge', label: "Uh, I don't have any food!", voice: 'sam' }
      ],
      script: 'Fan your notes, proud: "I have lots of money." Turn an empty wallet upside down: "Uh, I don\'t have any money." Open an empty fridge: "Uh, I don\'t have any food!"',
      tpr: 'Shake an empty wallet; throw your hands up.',
      check: "lots of money ↔ don't have any money."
    },
    {
      type: 'intro',
      beat: 'This man has a few fish',
      items: [
        { art: { key: 'mashup', items: ['man', { key: 'fish', count: 4 }] }, label: 'This man has a few fish.' },
        { art: { key: 'mashup', items: ['people', 'lots_fish'] }, label: 'These people have many fish. These people have a lot of fish.' }
      ],
      script: 'Hold two "fish" in each hand: "This man has a few fish." Pull a big net: "These people have many fish. These people have a lot of fish." Wave: "Bye!"',
      tpr: 'Pull a heavy net together.',
      check: 'a few fish ↔ a lot of fish.'
    },
    {
      type: 'grid',
      beat: 'A few or a lot?',
      prompt: "Where's ___?",
      items: [
        { art: { key: 'egg', count: 3 }, label: 'a few eggs' },
        { art: 'lots_eggs', label: 'a lot of eggs' },
        { art: 'dollar_1', label: 'a little money' },
        { art: 'money_5', label: 'a lot of money' },
        { art: 'little_water', label: 'a little water' },
        { art: 'lots_water', label: 'a lot of water' },
        { art: 'airplane', label: 'airplane' },
        { art: 'bed', label: 'bed' },
        { art: 'turtle', label: 'turtle' }
      ],
      script: '"Where are a few eggs? Where are a lot of eggs? Where\'s a little money? Where\'s a lot of money? Where\'s a little water? Where\'s the airplane? Where\'s the bed? Where\'s the turtle?"',
      tpr: 'Students point.',
      check: 'Then ask "how many?" about the few eggs.'
    },
    {
      type: 'review',
      beat: 'Lesson 6 Review',
      items: [
        { art: 'hand_6', label: 'six' },
        { art: 'airplane', label: 'airplane / plane' },
        { art: 'bed', label: 'bed' },
        { art: 'turtle', label: 'turtle' },
        { art: { key: 'person', count: 4 }, label: 'a few people' },
        { art: 'lots_people', label: 'a lot of / lots of / many people' },
        { art: 'little_water', label: 'a little water' },
        { art: 'money_5', label: 'a lot of money' },
        { art: { key: 'book', count: 4 }, label: 'How many books? Four books.' }
      ],
      script: 'Tap through every tile: "Six. Airplane, or plane. Bed. Turtle. A few people. A lot of people, lots of people, many people. A little water. A lot of money." Then: "How many books? Four books." Wave: "Bye!"',
      tpr: 'Wave goodbye.',
      check: 'Grammar check: a few + books/people; a little + money/food/water; a lot of + all.'
    }
  ]);
