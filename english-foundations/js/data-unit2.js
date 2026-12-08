(function (global) {
  'use strict';
  const EFZ = global.EFZ = global.EFZ || {};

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

  // ── LESSON 7: A Cup of Coffee ───────────────────────────────────────────────
  // Rebuilt Dec 2026 from Beth's Lesson 7 video: seven, many/a few people have, coffee, drink,
  // I drink / I don't drink / he doesn't, cup, a cup of / a glass of, movie, people · animals · things,
  // It's not a …, it's a …, What am I? Am I a … or a …?, mermaid, mercat.
  EFZ.registerSlides('L07', [
    {
      type: 'title',
      beat: 'Lesson 7 · Hello!',
      heroArts: ['cup_of_coffee', 'movie', 'mermaid', { key: 'mashup', items: ['elephant', 'zebra', 'cow', 'duck', 'horse', 'rabbit'] }],
      headline: 'A Cup of Coffee',
      subline: '7 · coffee · drink · cup · a cup of · movie · people · animals · things · mermaid',
      script: 'Hold up seven fingers: "Lesson seven." Count: "One, two, three, four, five, six, seven. This is lesson seven."',
      tpr: 'Five fingers and two fingers: seven.',
      check: 'Quick look back: six.'
    },
    {
      type: 'form',
      beat: 'Seven',
      art: 'hand_7',
      heading: 'seven',
      steps: [
        { text: 'one, two, three, four, five, six, seven', emph: ['seven'], say: 'One, two, three, four, five, six, seven.' },
        { text: 'seven · 7', emph: ['seven'], say: 'Seven. This is lesson seven.' }
      ],
      script: 'Count slowly on your fingers: "One, two, three, four, five, six, seven." Nod: "This is lesson seven."',
      tpr: 'Count on your fingers.',
      check: 'seven: two syllables, SEV-en.'
    },
    {
      type: 'storybook',
      beat: 'Many people have kids',
      art: { key: 'mashup', items: ['maya', 'sam'] },
      bookTitle: 'Maya and Sam: what do we have?',
      lines: [
        "Maya: Hello, I'm Maya.",
        "Sam: And I'm Sam.",
        'Maya: Many people have kids.',
        'Sam: We have a kid.',
        'Maya: We do have a kid. Lily.',
        "Maya: Lots of people have kids, and lots of people don't have kids."
      ],
      lineArt: [{ key: 'mashup', items: ['maya', 'sam'] }, { key: 'mashup', items: ['maya', 'sam'] }, { key: 'mashup', items: ['maya', 'sam'] }, { key: 'mashup', items: ['maya', 'sam', 'lily'] }, { key: 'mashup', items: ['maya', 'sam', 'lily'] }, { key: 'mashup', items: ['maya', 'sam'] }],
      script: 'Sit beside a student: "Hello, I\'m {teacher}." Student: "And I\'m ___." You: "Many people have kids." Student: "We have a kid." You: "We do have a kid." Then: "Lots of people have kids, and lots of people don\'t have kids."',
      tpr: 'Wave; thumb to chest; circle the two of you.',
      check: '"We do have" = a strong yes, from Lesson 5.'
    },
    {
      type: 'intro',
      beat: 'Lots of people have dogs',
      items: [
        { art: { key: 'dog', count: 6 }, label: 'Lots of people have dogs,' },
        { art: { key: 'cat', count: 5 }, label: 'or cats,' },
        { art: { key: 'bird', count: 3 }, label: 'or birds.' },
        { art: { key: 'turtle', count: 3 }, label: 'A few people have turtles.', voice: 'sam' },
        { art: { key: 'mashup', items: ['maya', 'sam'] }, label: 'Right.' }
      ],
      script: 'Point to each group: "Lots of people have dogs, or cats, or birds." A student: "A few people have turtles." You nod: "Right."',
      tpr: 'Wide arms for lots; pinch for a few.',
      check: 'lots of people have ↔ a few people have.'
    },
    {
      type: 'intro',
      beat: "We don't have a dog",
      items: [
        { art: { key: 'dog', crossed: true }, label: "We don't have a dog," },
        { art: { key: 'cat', crossed: true }, label: 'or a cat,' },
        { art: { key: 'turtle', crossed: true }, label: 'or a turtle.' },
        { art: 'horse', label: 'A few people have horses.' },
        { art: { key: 'horse', crossed: true }, label: "But we don't have a horse.", voice: 'sam' },
        { art: { key: 'mashup', items: ['maya', 'sam'] }, label: "No. No, we don't." }
      ],
      script: 'Shake your head at each: "We don\'t have a dog, or a cat, or a turtle." Then: "A few people have horses." Student: "But we don\'t have a horse." You: "No. No, we don\'t."',
      tpr: 'Shake your head on every "don\'t".',
      check: "We don't have a dog, or a cat: \"or\" in a negative list."
    },
    {
      type: 'intro',
      beat: 'Many people have cars',
      items: [
        { art: 'car_red', label: 'Many people have cars. We have a car.' },
        { art: { key: 'bike', crossed: true }, label: "Many people have bikes, but we don't have bikes.", voice: 'sam' },
        { art: { key: 'mashup', items: ['maya', 'sam'] }, label: "No, we don't." },
        { art: { key: 'boat', crossed: true }, label: "A few people have a boat. We don't have a boat.", voice: 'sam' },
        { art: { key: 'airplane', crossed: true }, label: 'A few people have a plane, but we do not have a plane.' },
        { art: { key: 'mashup', items: ['maya', 'sam'] }, label: 'No plane.', voice: 'sam' }
      ],
      script: 'Thumbs up: "Many people have cars. We have a car." Student: "Many people have bikes, but we don\'t have bikes." You: "No, we don\'t." Pinch: "A few people have a boat." Student: "We don\'t have a boat." You, slowly: "A few people have a plane, but we do not have a plane." Student: "No plane."',
      tpr: 'Thumbs up for have; shake your head for don\'t.',
      check: 'Ask the class: "Do we have a car? Do we have a boat?"'
    },
    {
      type: 'intro',
      beat: "What's this? Coffee",
      items: [
        { art: 'coffee_maker', label: "What's this? This is coffee. Coffee. This is coffee." },
        { art: 'coffee_hot', label: 'Mmm. Coffee. This is coffee.' },
        { art: 'cup_of_coffee', label: 'Coffee. Coffee.' },
        { art: 'little_coffee', label: 'Coffee. Coffee.' }
      ],
      script: 'Pour from a jug into a mug: "What\'s this?" Wait. "This is coffee. Coffee. This is coffee." Smell it: "Mmm. Coffee." Then: "Coffee. Coffee."',
      tpr: 'Sniff a cup: mmm!',
      check: 'coffee: stress the first part, COF-fee.'
    },
    {
      type: 'contrast',
      beat: 'A little coffee · a lot of coffee',
      panels: [
        { art: 'little_coffee', cue: 'a little', label: 'A little coffee. A little coffee.' },
        { art: 'coffee', cue: 'a lot', label: 'A lot of coffee. Lots of coffee. Lots of coffee.' }
      ],
      script: '"A little coffee. A little coffee. A lot of coffee. Lots of coffee."',
      tpr: 'Pinch; wide arms.',
      check: 'Coffee is like water: a little coffee, not a few.'
    },
    {
      type: 'intro',
      beat: 'Drink',
      items: [
        { art: 'drink', label: 'Drink. Drink.' },
        { art: { key: 'mashup', items: ['girl', 'juice'] }, label: 'Drink. Drink.' },
        { art: { key: 'mashup', items: ['man', 'water'] }, label: 'Drink.' },
        { art: 'drink', label: 'Drink.' }
      ],
      script: 'Mime drinking each time: "Drink. Drink. Drink. Drink."',
      tpr: 'Lift a cup to your mouth.',
      check: 'Students mime "drink" when you say it.'
    },
    {
      type: 'storybook',
      beat: "I drink coffee, but Sam doesn't",
      art: { key: 'mashup', items: ['maya', 'cup_of_coffee', 'sam'] },
      bookTitle: 'Coffee, Sam?',
      lines: [
        'Maya: Many people drink coffee. Many people drink coffee.',
        'Maya: I drink coffee. I drink coffee.',
        'Maya: Sam, coffee?',
        "Sam: Mm, no thank you. I don't drink coffee.",
        "Maya: Sam doesn't drink coffee. I drink coffee, but Sam doesn't."
      ],
      lineArt: ['dlg_l07_maya_coffee', 'dlg_l07_maya_coffee', 'dlg_l07_maya_coffee', 'dlg_l07_no_thanks', 'dlg_l07_no_thanks'],
      script: 'Hold a mug: "Many people drink coffee. I drink coffee." Sip. Offer it to a student: "Coffee?" Student waves no: "Mm, no thank you. I don\'t drink coffee." To the class: "___ doesn\'t drink coffee. I drink coffee, but ___ doesn\'t."',
      tpr: 'Sip; wave your hand for "no thank you".',
      check: "I drink ↔ I don't drink ↔ he doesn't drink."
    },
    {
      type: 'form',
      beat: "I drink · I don't drink",
      heading: "drink · don't drink · doesn't drink",
      steps: [
        { text: 'I drink coffee.', emph: ['drink'] },
        { from: 'I drink coffee.', to: "I don't drink coffee.", say: "I drink coffee. I don't drink coffee." },
        { from: "Sam doesn't drink coffee.", to: "I drink coffee, but Sam doesn't.", say: "Sam doesn't drink coffee. I drink coffee, but Sam doesn't." },
        { text: 'Many people drink coffee.', emph: ['Many', 'drink'] }
      ],
      script: 'Point to each line: "I drink coffee. I don\'t drink coffee. Sam doesn\'t drink coffee. I drink coffee, but Sam doesn\'t. Many people drink coffee."',
      tpr: 'Nod for drink; shake your head for don\'t.',
      check: "Same as have: I don't have, he doesn't have."
    },
    {
      type: 'intro',
      beat: 'This is a cup',
      items: [
        { art: 'cup', label: "What's this? This is a cup. Cup. Cup." },
        { art: 'cup', label: 'Cup. Cup.' },
        { art: 'teacup', label: 'Cup. Cup.' },
        { art: { key: 'mashup', items: ['woman', 'cup'] }, label: 'Cup. Cup.' },
        { art: 'lots_cups', label: 'Lots of cups. Lots of cups.' }
      ],
      script: 'Hold up a cup: "What\'s this?" Wait. "This is a cup. Cup. Cup." Point to each: "Cup. Cup." Then: "Lots of cups."',
      tpr: 'Hold a cup by the handle.',
      check: 'cup: short u, like "up".'
    },
    {
      type: 'contrast',
      beat: 'A cup · a glass',
      panels: [
        { art: { key: 'cup', count: 2 }, cue: 'cup', label: 'This is a cup, and this is a cup.' },
        { art: 'glass', cue: 'glass', label: 'And this is a glass. This is a glass.' }
      ],
      script: 'Hold up two cups: "This is a cup, and this is a cup." Then a glass: "And this is a glass. This is a glass."',
      tpr: 'Tap the cup; tap the glass.',
      check: 'A glass is clear. A cup is not.'
    },
    {
      type: 'contrast',
      beat: 'A cup of water · a glass of water',
      panels: [
        { art: { key: 'mashup', items: ['cup', 'water'] }, cue: 'cup of', label: 'This is a cup of water,' },
        { art: 'glass', cue: 'glass of', label: 'and this is a glass of water. A cup of water, a glass of water.' }
      ],
      script: 'Hold one in each hand: "This is a cup of water, and this is a glass of water. A cup of water, a glass of water."',
      tpr: 'Lift each one as you name it.',
      check: 'a glass of water, from Lesson 3.'
    },
    {
      type: 'contrast',
      beat: 'A cup of water · a cup of coffee',
      panels: [
        { art: { key: 'mashup', items: ['cup', 'water'] }, cue: 'water', label: 'This is a cup of water,' },
        { art: 'cup_of_coffee', cue: 'coffee', label: 'and this is a cup of coffee. A cup of water, a cup of coffee.' }
      ],
      script: '"This is a cup of water, and this is a cup of coffee. A cup of water, a cup of coffee."',
      tpr: 'Lift each one.',
      check: 'a cup of ___: what is in the cup?'
    },
    {
      type: 'form',
      beat: 'a cup of coffee',
      heading: 'a cup of · two cups of',
      steps: [
        { from: '*cup* + *coffee*', to: 'a *cup of coffee*', say: 'A cup of coffee. A cup of coffee.' },
        { from: 'a cup of coffee', to: 'two *cups* of coffee', say: 'Two cups of coffee. Two cups of coffee.' },
        { text: 'a glass of water · a cup of coffee · a photo of a baby', emph: ['of'] }
      ],
      script: 'Hold one mug: "A cup of coffee." Hold two: "Two cups of coffee." Then point to the last line: "A glass of water. A cup of coffee. A photo of a baby."',
      tpr: 'One finger, then two.',
      check: 'cups gets the s, not coffee.'
    },
    {
      type: 'intro',
      beat: 'These women have cups of coffee',
      items: [
        { art: 'cup_of_coffee', label: 'A cup of coffee. A cup of coffee.' },
        { art: { key: 'cup_of_coffee', count: 2 }, label: 'Two cups of coffee. Two cups of coffee.' },
        { art: { key: 'mashup', items: ['women', 'cup_of_coffee', 'food'] }, label: 'These women have cups of coffee and food.' },
        { art: { key: 'mashup', items: ['woman_glasses', 'cup_of_coffee'] }, label: 'This woman has glasses and a cup of coffee.' },
        { art: { key: 'mashup', items: ['woman', 'phone', 'cup_of_coffee'] }, label: 'This woman has a phone and a cup of coffee.' }
      ],
      script: 'Point to each: "A cup of coffee. Two cups of coffee. These women have cups of coffee and food. This woman has glasses and a cup of coffee. This woman has a phone and a cup of coffee."',
      tpr: 'Sip from a cup.',
      check: 'has or have?'
    },
    {
      type: 'intro',
      beat: 'Lily has lots of cups',
      items: [
        { art: { key: 'mashup', items: ['computer', 'book', 'cup_of_coffee'] }, label: 'A computer, and a book, and a cup of coffee.' },
        { art: { key: 'mashup', items: ['lily', 'lots_cups'] }, label: 'Lily has a lot of cups. Lily has lots of cups.' }
      ],
      script: '"A computer, and a book, and a cup of coffee." Then: "Lily has a lot of cups. Lily has lots of cups."',
      tpr: 'Stack cups with your hands.',
      check: 'Students list what they see with "and".'
    },
    {
      type: 'intro',
      beat: 'This is a movie',
      items: [
        { art: 'movie', label: "What's this? This is a movie. Movie." },
        { art: { key: 'mashup', items: ['family', 'movie'] }, label: 'Movie. Movie.' },
        { art: { key: 'mashup', items: ['people', 'popcorn', 'movie'] }, label: 'Movie. Movie.' },
        { art: { key: 'mashup', items: ['friends', 'popcorn'] }, label: 'Movie. Movie. Movie.' }
      ],
      script: 'Point to the screen: "What\'s this?" Wait. "This is a movie. Movie." Point to the o: "Movie. The o says ooh. Movie." Then: "Movie. Movie."',
      tpr: 'Eat popcorn and watch.',
      check: 'movie: the o says [u], MOO-vee.'
    },
    {
      type: 'contrast',
      beat: 'A book · a movie',
      panels: [
        { art: 'book', cue: 'book', label: 'A book,' },
        { art: 'movie', cue: 'movie', label: 'a movie. Book, movie. Book, movie.' }
      ],
      script: 'Hold up a book, then point to a screen: "A book, a movie. Book, movie. Book, movie." Ask: "Is it a book or a movie?"',
      tpr: 'Open a book; eat popcorn.',
      check: 'Many stories are a book and a movie.'
    },
    {
      type: 'intro',
      beat: 'Coffee · cup · drink · movie',
      items: [
        { art: 'cup_of_coffee', label: 'Coffee.' },
        { art: 'cup', label: 'Cup.' },
        { art: 'drink', label: 'Drink.' },
        { art: 'movie', label: 'Movie. Movie.' }
      ],
      script: 'Review fast: "Coffee. Cup. Drink. Movie. Movie."',
      tpr: 'Act out each one.',
      check: 'Students say the word before you.'
    },
    {
      type: 'intro',
      beat: 'These are people',
      items: [
        { art: { key: 'mashup', items: ['girl', 'man', 'boy', 'woman', 'baby'] }, label: 'A girl, a man, a boy, a woman, a baby. These are people. People.' },
        { art: { key: 'mashup', items: ['horse', 'cat', 'dog', 'fish', 'turtle', 'bird', 'zebra'] }, label: 'A horse, a cat, a dog, a fish, a turtle, a bird, a zebra. These are animals. Animals. Animals. Animals.' },
        { art: { key: 'mashup', items: ['elephant', 'zebra', 'cow', 'duck', 'horse', 'rabbit'] }, label: 'Animals. Animals. Animals. Animals.' }
      ],
      script: 'Point to each picture: "A girl, a man, a boy, a woman, a baby. These are people. People." Then: "A horse, a cat, a dog, a fish, a turtle, a bird, a zebra. These are animals. Animals."',
      tpr: 'Circle for people; make animal noises for animals.',
      check: 'animals: three syllables, AN-i-mals.'
    },
    {
      type: 'intro',
      beat: 'These are things',
      items: [
        { art: { key: 'mashup', items: ['boat', 'house', 'car', 'phone', 'computer', 'cup'] }, label: 'A boat, a house, a car, a phone, a computer, a cup,' },
        { art: { key: 'mashup', items: ['glasses', 'bike', 'airplane', 'bed', 'rock', 'photo'] }, label: 'glasses, a bicycle, a plane, a bed, a rock, a photo. These are things. Things. Things.' },
        { art: 'stuff', label: 'Things. Things.' }
      ],
      script: 'Point to each: "A boat, a house, a car, a phone, a computer, a cup, glasses, a bicycle, a plane, a bed, a rock, a photo. These are things. Things. Things."',
      tpr: 'Pick up things from your desk.',
      check: 'things: put your tongue between your teeth for th.'
    },
    {
      type: 'contrast',
      beat: 'Animals · things',
      panels: [
        { art: { key: 'mashup', items: ['elephant', 'zebra', 'cow', 'duck', 'horse', 'rabbit'] }, cue: 'animals', label: 'Animals.' },
        { art: { key: 'mashup', items: ['phone', 'computer', 'cup', 'book', 'glasses'] }, cue: 'things', label: 'Things.' }
      ],
      script: 'Point left and right, faster and faster: "Animals. Things. Animals. Things. Things. Animals. Things. Things."',
      tpr: 'Left hand animals, right hand things.',
      check: 'Students call out animals or things.'
    },
    {
      type: 'intro',
      beat: 'Lily has lots of animals',
      items: [
        { art: { key: 'mashup', items: ['lily', 'toy'] }, label: 'Lily has lots of animals. Lily has many animals.' }
      ],
      script: 'Point: "Lily has lots of animals. Lily has many animals." Ask: "Are they real animals?" Laugh.',
      tpr: 'Hug a toy.',
      check: 'Toy animals: things or animals? A fun question.'
    },
    {
      type: 'form',
      beat: "It's not a person, it's a thing",
      heading: 'person · animal · thing',
      steps: [
        { text: 'A cup is a thing.', emph: ['thing'], say: 'A cup is a thing. A cup is a thing.' },
        { text: "It's not a person, it's not an animal,", emph: ['not'], note: '✗ person ✗ animal' },
        { text: "it's a thing. A thing.", emph: ['thing'], note: '✓ thing' },
        { text: 'A turtle is an animal.', emph: ['animal'], say: 'A turtle is an animal.' },
        { text: "It's not a thing, it's not a person, it's an animal.", emph: ['not', 'animal'], say: "It's not a thing, it's not a person, it's an animal. A turtle is an animal." }
      ],
      script: 'Hold up a cup: "A cup is a thing. It\'s not a person, it\'s not an animal, it\'s a thing." Then a turtle picture: "A turtle is an animal. It\'s not a thing, it\'s not a person, it\'s an animal."',
      tpr: 'Wag your finger for "not"; nod for the answer.',
      check: "it's not = it is not, from Lesson 2."
    },
    {
      type: 'intro',
      beat: 'A phone, two balls, money',
      items: [
        { art: 'stuff', label: 'Things. Things.' },
        { art: 'phone', label: 'A phone,' },
        { art: { key: 'ball', count: 2 }, label: 'two balls,' },
        { art: 'money', label: 'money,' },
        { art: 'sunglasses', label: 'glasses,' },
        { art: 'coffee', label: 'coffee.' }
      ],
      script: 'Point around a busy desk: "Things. Things. A phone, two balls, money, glasses, coffee."',
      tpr: 'Point to things in the room.',
      check: 'Students name the things on your desk.'
    },
    {
      type: 'intro',
      beat: 'People and things',
      items: [
        { art: { key: 'mashup', items: ['phone', 'computer', 'cup', 'book', 'glasses'] }, label: 'Things. Things.' },
        { art: { key: 'mashup', items: ['people', 'stuff'] }, label: 'People and things.' },
        { art: { key: 'mashup', items: [{ key: 'person', count: 3 }, 'stuff'] }, label: 'A few people and lots of things. A few people and lots of things.' },
        { art: { key: 'mashup', items: ['handbag', 'makeup', 'purse'] }, label: 'Things for women. Things for women.' }
      ],
      script: '"Things. People and things. A few people and lots of things. Things for women."',
      tpr: 'Pinch for a few; wide arms for lots.',
      check: 'Things for kids? Things for men? Students make their own.'
    },
    {
      type: 'intro',
      beat: 'Animals · things · movies',
      items: [
        { art: 'cup_of_coffee', label: 'Cup of coffee.' },
        { art: 'iced_coffee', label: 'Drink.' },
        { art: { key: 'mashup', items: ['elephant', 'zebra'] }, label: 'Animals.' },
        { art: { key: 'mashup', items: ['camera', 'sunglasses', 'phone'] }, label: 'Things.' },
        { art: { key: 'movie', count: 3 }, label: 'Movies. Movies.' },
        { art: { key: 'mashup', items: ['glasses', 'sunglasses', 'reading_glasses'] }, label: 'Lots of glasses. Lots of glasses.' }
      ],
      script: 'Review: "Cup of coffee. Drink. Animals. Things. Movies. Lots of glasses."',
      tpr: 'Act out each one.',
      check: 'movie → movies.'
    },
    {
      type: 'intro',
      beat: 'How many birds?',
      items: [
        { art: { key: 'bird', count: 5 }, label: 'A few birds. How many birds? One, two, three, four, five. Five birds.' },
        { art: 'lots_birds', label: 'Many birds. Lots of birds. A lot of birds.' },
        { art: { key: 'horse', count: 4 }, label: 'A few horses. How many horses? One, two, three, four. Four horses. A few horses.' },
        { art: 'lots_horses', label: 'Lots of horses. Many horses.' }
      ],
      script: 'Ask and wait: "A few birds. How many birds?" Count together: "One, two, three, four, five. Five birds. Many birds. Lots of birds." Then: "A few horses. How many horses? Four horses. Lots of horses."',
      tpr: 'Count on your fingers.',
      check: 'How many? → a number.'
    },
    {
      type: 'intro',
      beat: 'We drink coffee',
      items: [
        { art: { key: 'mashup', items: ['man', 'cup_of_coffee'] }, label: 'I drink coffee. I drink coffee.', as: 'a friendly older man' },
        { art: { key: 'mashup', items: ['couple', { key: 'cup_of_coffee', count: 2 }] }, label: 'We drink coffee. We drink coffee.', as: 'a friendly older woman' }
      ],
      script: 'Speak for each: "I drink coffee. I drink coffee." Clink two mugs: "We drink coffee. We drink coffee."',
      tpr: 'Clink cups with a partner.',
      check: 'I drink → we drink.'
    },
    {
      type: 'intro',
      beat: 'We are animals!',
      items: [
        { art: { key: 'mashup', items: ['rabbit', 'duck', 'horse'] }, label: 'We are animals! We are animals!', as: 'a cheerful cartoon deer' },
        { art: { key: 'mashup', items: ['elephant', 'duck', 'zebra'] }, label: "We're animals! We're animals!", as: 'a cheerful cartoon bird' },
        { art: { key: 'mashup', items: ['dog', 'cat'] }, label: "I'm a dog, and I'm a cat. We're animals!", as: 'a cheerful cartoon dog' },
        { art: 'dogs_3', label: "We're dogs and we're animals! We're dogs and we're animals!", as: 'a cheerful cartoon dog' },
        { art: { key: 'cat', count: 3 }, label: "We're cats and we're animals! We're cats and we're animals!", as: 'a cheerful cartoon cat' }
      ],
      script: 'Speak for the animals in funny voices: "We are animals! We\'re animals! I\'m a dog, and I\'m a cat. We\'re animals! We\'re dogs and we\'re animals! We\'re cats and we\'re animals!"',
      tpr: 'Paws up; circle for we.',
      check: "We are → we're."
    },
    {
      type: 'intro',
      beat: "I'm a baby turtle, and I have an egg",
      items: [
        { art: { key: 'mashup', items: ['baby_turtle', 'egg'] }, label: "I'm a baby turtle, and I have an egg. I'm a baby turtle, and I have an egg.", as: 'a tiny cartoon baby turtle' },
        { art: { key: 'mashup', items: ['cat', 'bed'] }, label: "I'm a cat and I have a bed. I'm a cat and I have a bed.", as: 'a sleepy cartoon cat' },
        { art: 'turtle', label: "I'm a turtle, and I'm an animal. I'm a turtle, and I'm an animal.", as: 'a happy cartoon turtle' }
      ],
      script: 'Speak for each: "I\'m a baby turtle, and I have an egg. I\'m a cat and I have a bed. I\'m a turtle, and I\'m an animal."',
      tpr: 'Thumb to chest for I\'m; hold up the thing for I have.',
      check: "I'm (be) ↔ I have (have)."
    },
    {
      type: 'intro',
      beat: 'We have two animals!',
      items: [
        { art: { key: 'mashup', items: ['couple', 'dog', 'cat'] }, label: 'We have two animals! We have two animals!', as: 'a happy young woman' },
        { art: { key: 'mashup', items: ['rabbit', 'boat'] }, label: "We're animals and we have a boat! We're animals and we have a boat!", as: 'a cheerful cartoon bunny' },
        { art: { key: 'mashup', items: ['rabbit', 'clothes', 'food'] }, label: "We're animals and we have clothes and food! We're animals and we have clothes and food!", as: 'a cheerful cartoon bunny' },
        { art: { key: 'mashup', items: ['woman', 'book', 'cup_of_coffee'] }, label: 'I have a book and a cup of coffee. I have a book and a cup of coffee.' }
      ],
      script: 'Speak for each: "We have two animals! We\'re animals and we have a boat! We\'re animals and we have clothes and food! I have a book and a cup of coffee."',
      tpr: 'Row; hug a scarf; sip.',
      check: "we're ↔ we have."
    },
    {
      type: 'storybook',
      beat: 'What am I?',
      art: 'mermaid',
      bookTitle: 'What am I?',
      lines: [
        'Mermaid: What am I?',
        'Mermaid: Am I a woman?',
        'Mermaid: Or am I a fish?',
        "Mermaid: I'm not a woman,",
        "Mermaid: and I'm not a fish!",
        "Mermaid: I'm a mermaid!"
      ],
      lineArt: ['mermaid', 'woman', 'fish', { key: 'woman', crossed: true }, { key: 'fish', crossed: true }, 'mermaid'],
      script: 'Speak for the mermaid: "What am I?" Wait. "Am I a woman? Or am I a fish?" Let students guess. "I\'m not a woman, and I\'m not a fish! I\'m a mermaid!"',
      tpr: 'Swish a tail with your hands.',
      check: 'Am I …? The question swap again: I am → Am I.'
    },
    {
      type: 'form',
      beat: 'I am → Am I?',
      heading: 'What am I?',
      steps: [
        { from: 'I am a woman.', to: 'Am I a woman?', say: 'I am a woman. Am I a woman?' },
        { text: 'Am I a woman, or am I a fish?', emph: ['Am I', 'or'], say: 'Am I a woman? Or am I a fish?' },
        { text: "I'm not a woman, and I'm not a fish. I'm a mermaid!", emph: ['not', 'mermaid'] }
      ],
      script: 'Swap the words with your hands: "I am a woman. Am I a woman?" Then: "Am I a woman, or am I a fish? I\'m not a woman, and I\'m not a fish. I\'m a mermaid!"',
      tpr: 'Swap your hands for the question.',
      check: 'Like "This is → Is this?" in Lesson 2.'
    },
    {
      type: 'intro',
      beat: "We're mermaids!",
      items: [
        { art: 'mermaid', label: "What am I? I'm a mermaid! I'm a mermaid!", as: 'a cheerful cartoon mermaid' },
        { art: { key: 'mermaid', count: 3 }, label: "We're mermaids! We're mermaids!", as: 'a cheerful cartoon mermaid' }
      ],
      script: 'Speak for each: "What am I? I\'m a mermaid! I\'m a mermaid!" Then: "We\'re mermaids! We\'re mermaids!"',
      tpr: 'Swim with a tail.',
      check: 'mermaid → mermaids.'
    },
    {
      type: 'intro',
      beat: 'A baby girl or a mermaid?',
      items: [
        { art: 'baby_mermaid', label: 'Is this a baby girl or a mermaid?' },
        { art: 'baby_mermaid', label: 'Is this a baby girl or a mermaid?' }
      ],
      script: 'Ask and wait: "Is this a baby girl or a mermaid?" Let students answer. Laugh: "A baby girl! A baby girl in mermaid clothes."',
      tpr: 'Point: baby or mermaid?',
      check: 'Is this a ___ or a ___? Students answer with one.'
    },
    {
      type: 'storybook',
      beat: "It's a mercat!",
      art: 'mercat',
      bookTitle: "What's that?",
      lines: [
        "Maya: What's that?",
        'Maya: Is that a cat? Or a fish?',
        "Maya: It's a mercat!"
      ],
      lineArt: ['mercat', 'mercat', 'mercat'],
      script: 'Point far away: "What\'s that?" Wait. "Is that a cat? Or a fish?" Laugh: "It\'s a mercat!" Wave: "Bye!"',
      tpr: 'Paws, then a tail.',
      check: 'mer + cat = mercat. Students invent their own: merdog? merbird?'
    },
    {
      type: 'grid',
      beat: 'Person, animal or thing?',
      prompt: "Where's the ___?",
      items: [
        { art: 'cup_of_coffee', label: 'cup of coffee' },
        { art: 'cup', label: 'cup' },
        { art: 'glass', label: 'glass' },
        { art: 'movie', label: 'movie' },
        { art: 'turtle', label: 'turtle' },
        { art: 'mermaid', label: 'mermaid' },
        { art: 'mercat', label: 'mercat' },
        { art: 'horse', label: 'horse' },
        { art: 'phone', label: 'phone' }
      ],
      script: '"Where\'s the cup of coffee? Where\'s the glass? Where\'s the movie? Where\'s the mermaid?" Then point and ask: "Is it a person, an animal, or a thing?"',
      tpr: 'Students point.',
      check: 'It\'s not a ___, it\'s a ___.'
    },
    {
      type: 'review',
      beat: 'Lesson 7 Review',
      items: [
        { art: 'hand_7', label: 'seven' },
        { art: 'coffee_hot', label: 'coffee' },
        { art: 'drink', label: 'drink' },
        { art: 'cup', label: 'cup' },
        { art: 'cup_of_coffee', label: 'a cup of coffee' },
        { art: 'movie', label: 'movie' },
        { art: { key: 'person', count: 3 }, label: 'people' },
        { art: { key: 'mashup', items: ['elephant', 'zebra', 'cow', 'duck', 'horse', 'rabbit'] }, label: 'animals' },
        { art: { key: 'mashup', items: ['phone', 'computer', 'cup', 'book', 'glasses'] }, label: 'things' },
        { art: 'mermaid', label: 'mermaid' }
      ],
      script: 'Tap through every tile: "Seven. Coffee. Drink. Cup. A cup of coffee. Movie. People, animals, things. Mermaid." Then: "I drink coffee. Do you drink coffee?" Wave: "Bye!"',
      tpr: 'Wave goodbye.',
      check: "Grammar check: I drink / I don't drink / he doesn't; It's not a ___, it's a ___; Am I …?"
    }
  ]);

  // ── LESSON 8: First Adjectives ──────────────────────────────────────────────
  // Rebuilt Dec 2026 from Beth's Lesson 8 video: eight, big/large ↔ small/little, old ↔ new,
  // a ↔ an (consonant / vowel), red · blue · black, "This ___ is red / These ___ are blue",
  // stacked adjectives (a little old red airplane), "This book is called ___".
  // Beth's branded characters, film posters and copyrighted picture books are left out.
  EFZ.registerSlides('L08', [
    {
      type: 'title',
      beat: 'Lesson 8 · Hi!',
      heroArts: ['elephant', 'mouse', 'car_old', 'color_red'],
      headline: 'First Adjectives',
      subline: '8 · big · large · small · little · old · new · a / an · red · blue · black',
      script: 'Hold up eight fingers: "Lesson eight. Eight. One, two, three, four, five, six, seven, eight. Eight." Wave: "Hi, I\'m {teacher}."',
      tpr: 'Five fingers and three fingers: eight.',
      check: 'Quick look back: six, seven.'
    },
    {
      type: 'form',
      beat: 'Eight',
      art: 'hand_8',
      heading: 'eight',
      steps: [
        { text: 'one, two, three, four, five, six, seven, eight', emph: ['eight'], say: 'One, two, three, four, five, six, seven, eight. Eight.' },
        { text: 'eight · 8', emph: ['eight'], note: 'sounds like "ate"', say: 'Eight. Eight.' }
      ],
      script: 'Count on your fingers: "One, two, three, four, five, six, seven, eight. Eight."',
      tpr: 'Count on your fingers.',
      check: 'eight: the gh is silent.'
    },
    {
      type: 'contrast',
      beat: 'Big, large · small, little',
      panels: [
        { art: 'elephant', cue: 'big · large', label: 'Big. Large.' },
        { art: 'mouse', cue: 'small · little', label: 'Small. Little.' }
      ],
      script: 'Arms wide: "Big. Large." Pinch your fingers: "Small. Little."',
      tpr: 'Wide arms for big; pinch for small.',
      check: 'Two words for each: big = large, small = little.'
    },
    {
      type: 'contrast',
      beat: 'A big tree · a small tree',
      panels: [
        { art: 'tree', cue: 'big · large', label: 'Big, or large. Big, large.' },
        { art: 'bonsai', cue: 'small · little', label: 'Small, or little. Small, little.' }
      ],
      script: '"Big, or large. Big, large. Small, or little. Small, little." Then fast: "Big, large, small, little."',
      tpr: 'Wide arms; pinch.',
      check: 'Students show big or small with their hands.'
    },
    {
      type: 'form',
      beat: 'A big book · a small book',
      heading: 'a big book · a small book',
      steps: [
        { text: 'This is a big book, or a large book.', emph: ['big', 'large'] },
        { text: 'And this is a small book, or a little book.', emph: ['small', 'little'] },
        { text: 'a big book · a large book · a small book · a little book', emph: ['big', 'large', 'small', 'little'], say: 'A big book, a large book, a small book, a little book.' }
      ],
      script: 'Hold up a big book: "This is a big book, or a large book." A small book: "And this is a small book, or a little book." Then: "A big book, a large book, a small book, a little book."',
      tpr: 'Lift each book as you name it.',
      check: 'The describing word goes before the thing: a BIG book.'
    },
    {
      type: 'contrast',
      beat: 'A big rock · a small cup',
      panels: [
        { art: 'big_rock', cue: 'big', label: 'This is a big rock,' },
        { art: 'rock', cue: 'small', label: 'and this is a small rock.' },
        { art: 'teacup', cue: 'small', label: 'This is a small cup. A small cup.' }
      ],
      script: 'Hands wide, then pinch: "This is a big rock, and this is a small rock." Hold up a tiny cup: "This is a small cup."',
      tpr: 'Wide; pinch; pinch.',
      check: 'Point to things in the room: big or small?'
    },
    {
      type: 'contrast',
      beat: 'A big glass of water',
      panels: [
        { art: 'glass', cue: 'big · large', label: 'A big glass, or a large glass. A big glass of water,' },
        { art: 'short_glass', cue: 'small · little', label: 'a small glass, or a little glass. A small glass of water.' }
      ],
      script: 'Hold up two glasses: "A big glass, or a large glass. A small glass, or a little glass. A big glass of water, a small glass of water."',
      tpr: 'Lift each glass.',
      check: 'a big glass of water: big goes before glass.'
    },
    {
      type: 'contrast',
      beat: 'Balls · coffee · horses',
      panels: [
        { art: 'beach_ball', cue: 'big', label: 'A big ball,' },
        { art: 'ball_blue_small', cue: 'small', label: 'and a small ball.' },
        { art: 'iced_coffee', cue: 'large', label: 'A large cup of coffee,' },
        { art: 'little_coffee', cue: 'small', label: 'a small cup of coffee.' }
      ],
      script: '"A big ball, and a small ball. A large cup of coffee, a small cup of coffee."',
      tpr: 'Wide; pinch.',
      check: 'Large and small are common for coffee.'
    },
    {
      type: 'contrast',
      beat: 'A big horse · a little horse',
      panels: [
        { art: 'horse', cue: 'big · large', label: 'A big horse, or a large horse,' },
        { art: 'pony', cue: 'small · little', label: 'a small horse, or a little horse.' },
        { art: 'ostrich', cue: 'big', label: 'This is a big bird,' },
        { art: 'hummingbird', cue: 'small', label: 'and this is a small bird.' }
      ],
      script: '"A big horse, or a large horse, a small horse, or a little horse. This is a big bird, and this is a small bird."',
      tpr: 'Gallop big; gallop small.',
      check: 'Students finish: "a small horse, or a…"'
    },
    {
      type: 'contrast',
      beat: 'A large boat · a small boat',
      panels: [
        { art: 'beach_ball', cue: 'large', label: 'A large ball.' },
        { art: 'ball_blue_small', cue: 'small', label: 'A small ball.' },
        { art: 'ship', cue: 'large', label: 'A large boat.' },
        { art: 'boat', cue: 'small', label: 'A small boat.' }
      ],
      script: '"A large ball. A small ball. A large boat. A small boat."',
      tpr: 'Wide; pinch.',
      check: 'large and small go together; big and little go together. Both are fine.'
    },
    {
      type: 'contrast',
      beat: 'Water and big rocks',
      panels: [
        { art: { key: 'mashup', items: ['water', 'big_rock'] }, cue: 'big rocks', label: 'Water and big rocks.' },
        { art: { key: 'mashup', items: ['water', 'rock'] }, cue: 'small rocks', label: 'Water and small rocks.' }
      ],
      script: '"Water and big rocks. Water and small rocks." Then hold up a pebble and point at a big stone: "This is a small rock. And this is a big rock. Small rock, big rock."',
      tpr: 'Pinch a pebble; stamp on a boulder.',
      check: 'small rock ↔ big rock.'
    },
    {
      type: 'contrast',
      beat: 'Coffee · birds · turtles',
      panels: [
        { art: 'little_coffee', cue: 'small', label: 'A small cup of coffee,' },
        { art: 'iced_coffee', cue: 'big', label: 'a big cup of coffee.' },
        { art: 'ostrich', cue: 'big', label: 'A big bird,' },
        { art: 'hummingbird', cue: 'small', label: 'a small bird.' }
      ],
      script: '"A small cup of coffee, a big cup of coffee." Sigh happily. "A big bird, a small bird."',
      tpr: 'Hold a giant mug with both hands.',
      check: 'An ostrich is a big bird!'
    },
    {
      type: 'intro',
      beat: 'One big turtle and one little turtle',
      items: [
        { art: { key: 'mashup', items: ['turtle', 'baby_turtle'] }, label: 'One big turtle and one little turtle.' },
        { art: { key: 'mashup', items: ['boy', 'ostrich_egg'] }, label: 'This boy has a large egg. This boy has a large egg.' },
        { art: 'big_cats', label: 'These are big cats. Big cats. Big cats.' },
        { art: { key: 'mashup', items: ['baby', 'dog_small'] }, label: 'A baby boy and a small dog.' },
        { art: 'man_ostriches', label: 'A man and seven large birds.' }
      ],
      script: 'Point to each: "One big turtle and one little turtle. This boy has a large egg. These are big cats. A baby boy and a small dog. A man and seven large birds."',
      tpr: 'Wide or pinch for every adjective.',
      check: 'Big cats: tigers and lions. Count the large birds: seven.'
    },
    {
      type: 'intro',
      beat: 'Little kids',
      items: [
        { art: 'kids', label: 'These are little kids. Little kids.' },
        { art: { key: 'kid', count: 6 }, label: 'How many little kids? One, two, three, four, five, six. Six little kids. Six little kids.' }
      ],
      script: '"These are little kids. Little kids." Ask: "How many little kids?" Count together: "One, two, three, four, five, six. Six little kids."',
      tpr: 'Pat a small head.',
      check: 'six little kids: number + adjective + thing.'
    },
    {
      type: 'storybook',
      beat: 'Little kids don\'t drink coffee',
      art: { key: 'mashup', items: ['maya', 'lily'] },
      bookTitle: 'Maya and Lily',
      lines: [
        "Maya: I drink coffee. Lily doesn't. Lily doesn't drink coffee.",
        "Maya: Lily is a little kid, and little kids don't drink coffee.",
        'Maya: Here, take a drink.',
        'Lily: I want more.',
        'Maya: There you go. Lily drinks water.'
      ],
      lineArt: ['dlg_l08_maya_coffee_lily', 'dlg_l08_maya_coffee_lily', 'dlg_l08_lily_water', 'dlg_l08_lily_water', 'dlg_l08_lily_water'],
      script: 'Hold your mug: "I drink coffee. Lily doesn\'t. Lily is a little kid, and little kids don\'t drink coffee." Hand a water bottle to a "child": "Here, take a drink." "I want more." "There you go. Lily drinks water."',
      tpr: 'Shake your head at the coffee; hand over water.',
      check: "doesn't drink ↔ drinks (one person: + s)."
    },
    {
      type: 'intro',
      beat: 'A big kid and a little bike',
      items: [
        { art: { key: 'mashup', items: ['boy', 'bike'] }, label: 'A big kid and a little bike.' },
        { art: 'woman_glasses', label: 'This woman has big glasses.' },
        { art: { key: 'mashup', items: ['woman', { key: 'dog_small', count: 3 }] }, label: 'This woman has three small dogs.' },
        { art: { key: 'ostrich', count: 2 }, label: 'Two large birds.' },
        { art: { key: 'hummingbird', count: 4 }, label: 'Four small birds.' },
        { art: 'small_plane', label: 'A small plane.' }
      ],
      script: '"A big kid and a little bike. This woman has big glasses. This woman has three small dogs. Two large birds. Four small birds. A small plane."',
      tpr: 'Wide or pinch.',
      check: 'Students describe with big / small first.'
    },
    {
      type: 'form',
      beat: 'This bird is called…',
      heading: 'is called',
      steps: [
        { text: 'Who is this? This is Kiwi.', emph: ['Kiwi'], say: 'Who is this? This is Kiwi.' },
        { text: 'This bird is called Kiwi.', emph: ['is called'], say: 'This bird is called Kiwi. This is Kiwi.' }
      ],
      art: 'bird',
      script: 'Point to Kiwi the parrot: "Who is this?" Wait. "This is Kiwi. This bird is called Kiwi."',
      tpr: 'Flap your wings.',
      check: 'is called = the name is.'
    },
    {
      type: 'intro',
      beat: 'Lily and a little house for kids',
      items: [
        { art: { key: 'mashup', items: ['lily', 'playhouse'] }, label: 'Lily and a little house for kids. Lily and a little house for kids.' },
        { art: { key: 'mashup', items: ['lily', 'playhouse'] }, label: 'Hello!', voice: 'lily' },
        { art: { key: 'mashup', items: ['lily', 'dog_small'] }, label: 'Lily and a small dog. Lily and a small dog.' },
        { art: { key: 'mashup', items: ['lily', { key: 'dog_big', count: 2 }] }, label: 'Lily and two big dogs. Lily and two big dogs.' },
        { art: { key: 'mashup', items: ['lily', 'teacup'] }, label: 'Lily has a little cup. Lily has a little cup.' }
      ],
      script: 'Point to each: "Lily and a little house for kids." Wave: "Hello!" Then: "Lily and a small dog. Lily and two big dogs. Lily has a little cup."',
      tpr: 'Wave from a little door.',
      check: 'playhouse, from Lesson 4.'
    },
    {
      type: 'contrast',
      beat: 'Old and new',
      panels: [
        { art: 'little_old_house', cue: 'old', label: 'Old' },
        { art: 'big_new_house', cue: 'new', label: 'and new. Old and new.' }
      ],
      script: 'Bend over like an old person, then stand up tall and fresh: "Old and new. Old and new."',
      tpr: 'Bent and slow for old; bright and quick for new.',
      check: 'old ↔ new.'
    },
    {
      type: 'contrast',
      beat: 'Old keys · new keys',
      panels: [
        { art: 'old_things', cue: 'old', label: 'Old,' },
        { art: 'new_things', cue: 'new', label: 'new.' },
        { art: 'old_shoes', cue: 'old', label: 'Old,' },
        { art: 'sneakers', cue: 'new', label: 'new.' }
      ],
      script: '"Old, new. Old, new."',
      tpr: 'Point left, then right.',
      check: 'Students say old or new.'
    },
    {
      type: 'contrast',
      beat: 'An old book · a new book',
      panels: [
        { art: 'book_red_old', cue: 'old', label: 'This is an old book. An old book. This is an old book.' },
        { art: 'book', cue: 'new', label: 'This is a new book. A new book. An old book, a new book.' }
      ],
      script: 'Hold up a worn book: "This is an old book. An old book." A new one: "This is a new book. A new book. An old book, a new book."',
      tpr: 'Lift each book.',
      check: 'AN old book, A new book. Why? See the a / an board.'
    },
    {
      type: 'contrast',
      beat: 'Bicycles · cars · boats',
      panels: [
        { art: 'old_bike', cue: 'old', label: 'An old bicycle,' },
        { art: 'bike', cue: 'new', label: 'a new bicycle.' },
        { art: 'car_old', cue: 'old', label: 'An old car,' },
        { art: 'car_new', cue: 'new', label: 'a new car.' }
      ],
      script: '"An old bicycle, a new bicycle. An old car, a new car."',
      tpr: 'Point left, then right.',
      check: 'an old / a new.'
    },
    {
      type: 'contrast',
      beat: 'Boats · phones · photos',
      panels: [
        { art: 'old_boat', cue: 'old', label: 'An old boat,' },
        { art: 'ship', cue: 'new', label: 'a new boat.' },
        { art: 'old_phone', cue: 'old', label: 'Old phone,' },
        { art: 'phone_blue_new', cue: 'new', label: 'new phone.' }
      ],
      script: '"An old boat, a new boat. Old phone, new phone." Then: "Old photo, new photo."',
      tpr: 'Dial an old phone; swipe a new one.',
      check: 'Students name more old and new things.'
    },
    {
      type: 'intro',
      beat: 'An old house · a new house',
      items: [
        { art: 'old_photo', label: 'Old photo, new photo.' },
        { art: 'little_old_house', label: 'An old house. An old house.' },
        { art: 'big_new_house', label: 'A new house. A new house.' },
        { art: 'baby_girl', label: 'A new baby.' },
        { art: 'old_things', label: 'Old clothes.' },
        { art: 'clothes', label: 'New clothes.' }
      ],
      script: '"Old photo, new photo. An old house. A new house. A new baby. Old clothes. New clothes."',
      tpr: 'Bent for old; bright for new.',
      check: 'A new baby = just born.'
    },
    {
      type: 'intro',
      beat: 'An old computer',
      items: [
        { art: 'old_things', label: 'An old computer.' },
        { art: 'car_old', label: 'An old car.' },
        { art: 'car_new', label: 'A new car.' }
      ],
      script: '"An old computer. An old car. A new car."',
      tpr: 'Type slowly on an old computer.',
      check: 'an old computer: AN.'
    },
    {
      type: 'form',
      beat: 'a cup · an egg',
      heading: 'a + consonant · an + vowel',
      steps: [
        { text: 'a cup · a bed · a plane · a dollar', emph: ['a'], note: 'consonant: b c d p…', say: 'A cup, a bed, a plane, a dollar.' },
        { from: 'a egg ✗', to: 'an egg ✓', say: 'A egg? No. An egg. An egg. An egg.' },
        { from: 'a animal ✗', to: 'an animal ✓', say: 'A animal? No, an animal. An egg, an animal.' },
        { from: 'a airplane ✗', to: 'an airplane ✓', say: 'A airplane? No, an airplane.' },
        { from: 'a old photo ✗', to: 'an old photo ✓', say: 'A old photo? No. An old photo. An egg, an animal, an airplane, an old photo.' },
        { text: 'a before a consonant · an before a vowel (a e i o u)', emph: ['a', 'an'], say: 'A before a consonant, an before a vowel.' }
      ],
      script: 'Build the two lists. Say "a egg" and frown, wag your finger: "No. An egg." Do the same with animal, airplane, old photo. Then: "A before a consonant, an before a vowel."',
      tpr: 'Wag your finger at "a egg"; nod at "an egg".',
      check: 'It is the SOUND that counts: an old book, a new book.'
    },
    {
      type: 'intro',
      beat: 'An old bed · a new bed',
      items: [
        { art: 'old_things', label: 'An old bed.' },
        { art: 'bed', label: 'A new bed.' },
        { art: 'old_phone', label: 'An old phone. An old telephone.' },
        { art: 'old_things', label: 'These are old things. Old things.' },
        { art: 'old_photo', label: 'Old photos. Old photos.' },
        { art: 'book_red_old', label: 'Old books.' },
        { art: 'old_photo', label: 'An old movie. An old movie.' }
      ],
      script: '"An old bed. A new bed. An old phone. An old telephone. These are old things. Old photos. Old books. An old movie."',
      tpr: 'Bent and slow.',
      check: 'Students say a or an before you.'
    },
    {
      type: 'intro',
      beat: 'A big new house',
      items: [
        { art: 'big_new_house', label: 'A big new house. A big new house.' },
        { art: 'house_big', label: 'A big old house. A big old house.' },
        { art: 'little_old_house', label: 'A little old house. A little old house.' }
      ],
      script: 'Point to each: "A big new house. A big old house. A little old house."',
      tpr: 'Wide or pinch; then bent or bright.',
      check: 'Size first, then old/new: a big old house (not an old big house).'
    },
    {
      type: 'intro',
      beat: 'Red, blue, black',
      items: [
        { art: 'color_red', label: 'Red.' },
        { art: 'color_blue', label: 'Blue.' },
        { art: 'color_black', label: 'Black. Red, blue, black. Red, blue, black.' }
      ],
      script: 'Point to each color: "Red, blue, black. Red, blue, black. Red, blue, black."',
      tpr: 'Point to something red, blue, black in the room.',
      check: 'black: bl + short a. blue: bl + oo.'
    },
    {
      type: 'form',
      beat: 'This turtle is red',
      heading: 'is red · a red turtle',
      steps: [
        { text: 'This turtle is red, and this turtle is blue.', emph: ['red', 'blue'] },
        { from: 'This turtle is red.', to: 'a red turtle', say: 'A red turtle, a blue turtle.' },
        { text: 'This turtle is small and red.', emph: ['small', 'red'], say: 'This turtle is small and red. This turtle is small and red.' }
      ],
      script: 'Hold up a red thing and a blue thing: "This turtle is red, and this turtle is blue. A red turtle, a blue turtle." Then: "This turtle is small and red."',
      tpr: 'Point to the color.',
      check: 'Two ways: The turtle is red. / a red turtle.'
    },
    {
      type: 'form',
      beat: 'These cars are blue',
      heading: 'This car is · These cars are',
      steps: [
        { text: 'This car is blue.', emph: ['This', 'is'], say: 'This car is blue. This car is blue.' },
        { from: 'This car is blue.', to: 'These cars are blue.', say: 'These cars are blue. These cars are blue.' },
        { text: 'These are small and blue. These are little blue cars.', emph: ['small', 'blue', 'little'], say: 'These are small and blue. These are little blue cars. Little blue cars.' }
      ],
      script: 'One toy car: "This car is blue." Two: "These cars are blue. These are small and blue. These are little blue cars."',
      tpr: 'One finger; two fingers.',
      check: 'this … is / these … are, from Lesson 3.'
    },
    {
      type: 'intro',
      beat: 'This book is red',
      items: [
        { art: { key: 'mashup', items: ['book_red_old', 'color_blue', 'color_black'] }, label: 'This book is red, and this book is blue, and this book is black. Red, blue, black.' },
        { art: { key: 'mashup', items: ['blue_bird', 'red_bird'] }, label: 'A blue bird and a red bird. A blue bird and a red bird.' },
        { art: { key: 'mashup', items: ['blue_bird', 'hummingbird'] }, label: 'A small blue bird and a big blue bird. A small blue bird and a big blue bird.' },
        { art: { key: 'mashup', items: ['book', 'book_6'] }, label: 'A little blue book and a large blue book. A little blue book or a small blue book, and a large blue book or a big blue book.' }
      ],
      script: 'Hold up three books: "This book is red, and this book is blue, and this book is black." Then: "A blue bird and a red bird. A small blue bird and a big blue bird. A little blue book and a large blue book."',
      tpr: 'Point to each color.',
      check: 'size + color + thing: a small blue bird.'
    },
    {
      type: 'intro',
      beat: 'Blue cups and red cups',
      items: [
        { art: 'glass', label: 'This is a blue glass. A blue glass. A blue glass.' },
        { art: { key: 'mashup', items: ['cup', 'cup'] }, label: 'These are blue cups, and these are red cups. Blue cups and red cups.' },
        { art: 'teacup', label: 'This is a small blue cup. A little blue cup.' },
        { art: 'book_red_old', label: 'This is an old blue book. An old blue book.' },
        { art: 'book_red_old', label: 'This is a big red book. A big red book.' }
      ],
      script: '"This is a blue glass. These are blue cups, and these are red cups. This is a small blue cup. This is an old blue book. This is a big red book."',
      tpr: 'Lift each thing.',
      check: 'AN old blue book: an before old.'
    },
    {
      type: 'intro',
      beat: 'Black things · red clothes',
      items: [
        { art: { key: 'mashup', items: ['phone', 'cat_black', 'color_black'] }, label: 'Black things. Black things.' },
        { art: 'clothes_men', label: 'Black clothes.' },
        { art: 'jeans', label: 'Blue clothes.' },
        { art: 'clothes_women', label: 'Red clothes.' },
        { art: { key: 'mashup', items: ['ball_red_big', 'car_red', 'color_red'] }, label: 'Red things.' }
      ],
      script: '"Black things. Black clothes. Blue clothes. Red clothes. Red things."',
      tpr: 'Point to clothes in the room.',
      check: 'Who has black clothes today? Red clothes?'
    },
    {
      type: 'intro',
      beat: 'A red boathouse and blue water',
      items: [
        { art: 'computer', label: 'A black computer.' },
        { art: 'red_bird', label: 'A red bird.' },
        { art: 'houseboat', label: 'A blue houseboat.' },
        { art: 'boathouse', label: 'A red boathouse and blue water.' },
        { art: { key: 'mashup', items: ['girl', 'horse'] }, label: 'This girl has a black horse. This girl has a black horse.' },
        { art: 'dog_big', label: 'A big black dog. A big black dog.' }
      ],
      script: '"A black computer. A red bird. A blue houseboat. A red boathouse and blue water. This girl has a black horse. A big black dog."',
      tpr: 'Point to the color.',
      check: 'Houseboat and boathouse, from Lesson 5!'
    },
    {
      type: 'intro',
      beat: 'An old red car',
      items: [
        { art: 'car_old', label: 'An old red car.' },
        { art: 'birdhouse', label: 'A little red birdhouse.' },
        { art: 'cat_black', label: 'A black cat.' },
        { art: 'bike', label: 'A new blue bike.' },
        { art: 'book', label: 'A black book.' },
        { art: { key: 'mashup', items: ['boy', 'ball_pit'] }, label: 'This boy has lots of blue balls. This boy has lots of little blue balls.' }
      ],
      script: '"An old red car. A little red birdhouse. A black cat. A new blue bike. A black book. This boy has lots of little blue balls."',
      tpr: 'Point to the color.',
      check: 'an OLD red car / a NEW blue bike.'
    },
    {
      type: 'form',
      beat: 'A little old red airplane',
      art: 'old_red_plane',
      heading: 'a little old red airplane',
      steps: [
        { text: 'a little old red airplane', emph: ['little', 'old', 'red'], note: 'size · old/new · color', say: 'A little old red airplane. A little old red airplane.' },
        { text: 'a big new house · a big black dog · a new blue bike', emph: ['big', 'new', 'black', 'blue'] }
      ],
      script: 'Point to each word: "A little, old, red, airplane. A little old red airplane." Then: "A big new house. A big black dog. A new blue bike."',
      tpr: 'Pinch, bend, point to red, fly.',
      check: 'Order: size, then old/new, then color, then the thing.'
    },
    {
      type: 'intro',
      beat: 'This boy has a blue plane',
      items: [
        { art: { key: 'mashup', items: ['boy', 'airplane'] }, label: 'This boy has a blue plane.' },
        { art: { key: 'mashup', items: ['girl', 'airplane'] }, label: 'This girl has a red plane.' },
        { art: 'car_new', label: 'A new black car.' },
        { art: 'starfish', label: 'A red starfish.' },
        { art: { key: 'mashup', items: ['boy', 'glasses'] }, label: 'This kid has big blue glasses.' },
        { art: { key: 'mashup', items: ['boy', 'bike'] }, label: 'A big kid and a little red bike.' }
      ],
      script: '"This boy has a blue plane. This girl has a red plane. A new black car. A red starfish. This kid has big blue glasses. A big kid and a little red bike."',
      tpr: 'Fly a plane.',
      check: 'Students describe one thing in the room with two adjectives.'
    },
    {
      type: 'intro',
      beat: 'These eggs are red',
      items: [
        { art: { key: 'mashup', items: ['red_egg', 'blue_eggs'] }, label: 'These eggs are red, and these eggs are blue.' },
        { art: 'red_egg', label: 'One red egg.' },
        { art: 'blue_eggs', label: 'These are blue eggs. How many blue eggs? One, two, three, four, five, six. Six blue eggs.' },
        { art: { key: 'mashup', items: ['blue_bird', 'blue_eggs'] }, label: 'This bird has four blue eggs. Four blue eggs.' }
      ],
      script: '"These eggs are red, and these eggs are blue. One red egg." Ask: "These are blue eggs. How many blue eggs?" Count: "Six blue eggs." Then: "This bird has four blue eggs."',
      tpr: 'Count on your fingers.',
      check: 'Blue eggs are real! Robins have blue eggs.'
    },
    {
      type: 'intro',
      beat: 'Are fish eggs food?',
      items: [
        { art: 'fish_eggs', label: 'These are fish eggs. Fish eggs. These are red fish eggs.' },
        { art: 'fish_eggs', label: 'And these are black fish eggs.' },
        { art: { key: 'mashup', items: ['fish_eggs', 'food'] }, label: 'Are fish eggs food? Yes! Fish eggs are food!' }
      ],
      script: '"These are fish eggs. These are red fish eggs. And these are black fish eggs." Ask: "Are fish eggs food?" Wait. "Yes! Fish eggs are food!"',
      tpr: 'Scoop with a tiny spoon.',
      check: 'In Bangladesh: ilish fish eggs!'
    },
    {
      type: 'contrast',
      beat: 'Big animals · small animals',
      panels: [
        { art: { key: 'mashup', items: ['elephant', 'horse', 'cow'] }, cue: 'big · large', label: 'These are big animals. Big animals, or large animals.' },
        { art: { key: 'mashup', items: ['mouse', 'kitten', 'rabbit'] }, cue: 'small · little', label: 'And these are small animals. Small animals, or little animals.' }
      ],
      script: 'Review: "These are big animals. Big animals, or large animals. And these are small animals. Small animals, or little animals."',
      tpr: 'Wide; pinch.',
      check: 'Students name one big animal and one small animal.'
    },
    {
      type: 'contrast',
      beat: 'Old things · new things',
      panels: [
        { art: 'old_things', cue: 'old', label: 'These are old things,' },
        { art: 'new_things', cue: 'new', label: 'and these are new things.' }
      ],
      script: '"These are old things, and these are new things."',
      tpr: 'Bent; bright.',
      check: 'Old or new? Point to things in the room.'
    },
    {
      type: 'intro',
      beat: 'Red animals · blue animals',
      items: [
        { art: { key: 'mashup', items: ['red_bird', 'starfish'] }, label: 'These are red animals,' },
        { art: { key: 'mashup', items: ['blue_bird', 'fish'] }, label: 'and these are blue animals,' },
        { art: { key: 'mashup', items: ['cat_black', 'dog_big'] }, label: 'and these are black animals.' },
        { art: { key: 'mashup', items: ['ball_red_big', 'car_red', 'color_red'] }, label: 'These are red things,' },
        { art: { key: 'mashup', items: ['car_blue', 'ball_blue_small', 'jeans'] }, label: 'and these are blue things,' },
        { art: { key: 'mashup', items: ['phone', 'cat_black', 'color_black'] }, label: 'and these are black things.' }
      ],
      script: '"These are red animals, and these are blue animals, and these are black animals. These are red things, and these are blue things, and these are black things."',
      tpr: 'Point to each color.',
      check: 'animals ↔ things, from Lesson 7.'
    },
    {
      type: 'intro',
      beat: 'Large things · small things',
      items: [
        { art: { key: 'mashup', items: ['airplane', 'ship', 'house_big'] }, label: 'These are large things,' },
        { art: { key: 'mashup', items: ['egg', 'ball_blue_small', 'teacup'] }, label: 'and these are small things.' },
        { art: 'black_coffee', label: 'Black food.' },
        { art: 'blueberries', label: 'Blue food.' },
        { art: { key: 'mashup', items: ['apple_1', 'pizza'] }, label: 'Red food.' }
      ],
      script: '"These are large things, and these are small things. Black food. Blue food. Red food."',
      tpr: 'Wide; pinch.',
      check: 'Is there blue food? Blueberries!'
    },
    {
      type: 'intro',
      beat: 'I have a blue boat',
      items: [
        { art: { key: 'mashup', items: ['woman', 'clothes_women'] }, label: 'This woman has red clothes. This woman has red clothes.' },
        { art: { key: 'mashup', items: ['woman', 'clothes_women'] }, label: 'This girl has red and black clothes.' },
        { art: 'boat', label: 'I have a blue boat. I have a blue boat.' },
        { art: { key: 'mashup', items: ['sam', 'car_old'] }, label: 'Hmm. I have an old blue car. I have an old blue car.', voice: 'sam' },
        { art: 'cup_of_coffee', label: 'A red cup of coffee.' }
      ],
      script: '"This woman has red clothes. This girl has red and black clothes." Relax: "I have a blue boat." Scratch your head: "Hmm. I have an old blue car." Then: "A red cup of coffee."',
      tpr: 'Feet up on a boat; scratch your head.',
      check: 'I have AN old blue car.'
    },
    {
      type: 'intro',
      beat: "We're small and red",
      items: [
        { art: { key: 'fish', count: 2 }, label: "Two small red fish. We're small and red.", as: 'two little goldfish' },
        { art: 'star', label: 'One blue star.' },
        { art: { key: 'mashup', items: ['boy', 'glasses'] }, label: 'I have red glasses! I have red glasses! I have red glasses, Mom!', as: 'a giggling little boy' },
        { art: { key: 'mashup', items: ['lily', 'teacup', 'cup'] }, label: 'Lily has two cups. One is small, and one is big and blue.' },
        { art: { key: 'mashup', items: ['lily', 'lots_cups'] }, label: 'Lily has lots of big red cups. Lily has lots of big red cups.' },
        { art: { key: 'airplane', count: 2 }, label: 'Two planes. This one is red, and this one is blue.' }
      ],
      script: 'Speak for the fish: "We\'re small and red." Then: "One blue star." Speak for the giggling boy: "I have red glasses, Mom!" Then: "Lily has two cups. One is small, and one is big and blue. Lily has lots of big red cups. Two planes. This one is red, and this one is blue."',
      tpr: 'Swim; put on glasses.',
      check: 'This one is red, and this one is blue.'
    },
    {
      type: 'intro',
      beat: "I'm a black cat",
      items: [
        { art: 'cat_black', label: "I'm a black cat.", as: 'a cartoon black cat' },
        { art: 'fish', label: "I'm a blue fish. Hi! I'm a blue fish.", as: 'a cartoon blue fish' },
        { art: 'fish', label: "Hi! I'm a red fish.", as: 'a cartoon red fish' },
        { art: 'red_bird', label: "Hello! I'm a red bird!", as: 'a cartoon red bird' },
        { art: 'cat_black', label: "Hi! I'm a little black cat.", as: 'a tiny cartoon black cat' }
      ],
      script: 'Speak for each animal in a funny voice: "I\'m a black cat. Hi! I\'m a blue fish. Hi! I\'m a red fish. Hello! I\'m a red bird! Hi! I\'m a little black cat."',
      tpr: 'Act out each animal.',
      check: 'Students pick an animal and color: "I\'m a ___ ___."'
    },
    {
      type: 'intro',
      beat: "I'm blue! I'm red!",
      items: [
        { art: 'color_blue', label: "I'm blue!", as: 'a fluffy blue monster' },
        { art: 'color_red', label: "I'm red!", as: 'a fluffy red monster' },
        { art: 'chicken', label: "I'm a blue, red and black bird.", as: 'a funny cartoon turkey' },
        { art: 'rosa', label: "I'm old! I'm old!", as: 'an older woman' },
        { art: 'baby', label: "I'm not old! I'm not old!", as: 'a happy baby' }
      ],
      script: 'Speak for each: "I\'m blue! I\'m red! I\'m a blue, red and black bird." Look in a mirror and sigh: "I\'m old! I\'m old!" Then, happy: "I\'m not old!"',
      tpr: 'Look in a mirror.',
      check: "I'm old ↔ I'm not old."
    },
    {
      type: 'intro',
      beat: 'This book is called Little Women',
      items: [
        { art: 'book_red_old', label: 'This book is called Little Women, by Louisa May Alcott. This book is called Little Women.' },
        { art: 'book', label: 'This book is called Little Men, by Louisa May Alcott. Little Men. This book is called Little Men.' },
        { art: { key: 'mashup', items: ['old_photo', 'movie'] }, label: 'This is an old movie, and this is a new movie.' }
      ],
      script: 'Hold up a book: "This book is called Little Women, by Louisa May Alcott." Then: "This book is called Little Men." Point: "This is an old movie, and this is a new movie."',
      tpr: 'Hold up the book.',
      check: 'Little Women is a very old book, from 1868!'
    },
    {
      type: 'intro',
      beat: 'Baby fish · big fish',
      items: [
        { art: 'book', label: 'This book is called Animal Babies. This book is for little kids. Animal babies.' },
        { art: 'fish_eggs', label: 'These are fish eggs,' },
        { art: 'fish', label: 'and these are baby fish.' },
        { art: 'catfish', label: 'And these are big fish. Big fish, baby fish.' }
      ],
      script: '"This book is called Animal Babies. This book is for little kids." Point: "These are fish eggs, and these are baby fish. And these are big fish. Big fish, baby fish."',
      tpr: 'Pinch for eggs; small hand for baby fish; wide for big fish.',
      check: 'egg → baby → big.'
    },
    {
      type: 'grid',
      beat: 'Where\'s the red bird?',
      prompt: "Where's the ___?",
      items: [
        { art: 'red_bird', label: 'red bird' },
        { art: 'blue_bird', label: 'blue bird' },
        { art: 'cat_black', label: 'black cat' },
        { art: 'car_old', label: 'old car' },
        { art: 'car_new', label: 'new car' },
        { art: 'elephant', label: 'big animal' },
        { art: 'mouse', label: 'small animal' },
        { art: 'old_red_plane', label: 'little old red airplane' },
        { art: 'houseboat', label: 'blue houseboat' }
      ],
      script: '"Where\'s the red bird? Where\'s the blue bird? Where\'s the black cat? Where\'s the old car? Where\'s the new car? Where\'s the little old red airplane?"',
      tpr: 'Students point.',
      check: 'Then students ask: "Where\'s the ___?"'
    },
    {
      type: 'review',
      beat: 'Lesson 8 Review',
      items: [
        { art: 'hand_8', label: 'eight' },
        { art: 'elephant', label: 'big / large' },
        { art: 'mouse', label: 'small / little' },
        { art: 'car_old', label: 'old' },
        { art: 'car_new', label: 'new' },
        { art: 'egg', label: 'an egg' },
        { art: 'color_red', label: 'red' },
        { art: 'color_blue', label: 'blue' },
        { art: 'color_black', label: 'black' },
        { art: 'old_red_plane', label: 'a little old red airplane' }
      ],
      script: 'Tap through every tile: "Eight. Big, large. Small, little. Old. New. An egg. Red, blue, black. A little old red airplane." Then: "This car is blue. These cars are blue." Wave: "Bye-bye!"',
      tpr: 'Wave goodbye.',
      check: 'Grammar check: a / an; This ___ is red / These ___ are blue; size · old/new · color.'
    }
  ]);

  // ── LESSON 9: You Need Socks & Shoes ────────────────────────────────────────
  // Rebuilt Dec 2026 from Beth's Lesson 9 video (worked out from its transcript): nine, old man /
  // old woman, milk, a glass / cup of milk, Who drinks milk?, black coffee (no milk, no sugar),
  // shoes [ʃ] ↔ [s], socks, too / me too (two ↔ too), you, Do you have …? Yes, I do / No, I don't,
  // you are → you're, do/does table, need / needs, What do people need?
  EFZ.registerSlides('L09', [
    {
      type: 'title',
      beat: 'Lesson 9 · Hi!',
      heroArts: ['shoe_2', 'sock_2', 'milk', 'black_coffee'],
      headline: 'You Need Socks & Shoes',
      subline: '9 · milk · black coffee · shoes · socks · too · you · you\'re · Do you…? · need',
      script: 'Hold up nine fingers: "Lesson nine. Lesson nine." Wave: "Hi! I\'m {teacher}."',
      tpr: 'Five fingers and four fingers: nine.',
      check: 'Quick look back: seven, eight.'
    },
    {
      type: 'intro',
      beat: 'Nine · seven blue eggs',
      items: [
        { art: 'hand_9', label: 'Lesson nine. One, two, three, four, five, six, seven, eight, nine.' },
        { art: 'blue_eggs', label: 'These are blue eggs. How many blue eggs? One, two, three, four, five, six, seven. Seven blue eggs.' },
        { art: { key: 'mashup', items: ['lily', 'red_egg', 'blue_eggs'] }, label: 'Lily has two eggs. One egg is blue, and one egg is red. Lily has one blue egg and one red egg.' }
      ],
      script: 'Count to nine on your fingers. Then: "These are blue eggs. How many blue eggs?" Count: "Seven blue eggs." Then: "Lily has two eggs. One egg is blue, and one egg is red."',
      tpr: 'Count on your fingers.',
      check: 'one blue egg and one red egg: colors from Lesson 8.'
    },
    {
      type: 'intro',
      beat: 'An old man · an old woman',
      items: [
        { art: 'tom', label: 'This is an old man. Old man. Old man.' },
        { art: 'rosa', label: 'Old woman. Old woman.' },
        { art: { key: 'mashup', items: ['grandparents', 'computer'] }, label: 'Old people and new computers. Old people and new computers.' }
      ],
      script: 'Bend over, walk slowly: "This is an old man. Old man." Then: "Old woman. Old woman. Old people and new computers."',
      tpr: 'Walk with a cane.',
      check: 'AN old man, from Lesson 8.'
    },
    {
      type: 'intro',
      beat: 'I drink lots of coffee!',
      items: [
        { art: { key: 'mashup', items: ['sam', 'cup_of_coffee'] }, label: 'I drink lots of coffee! I drink lots of coffee.', voice: 'sam' },
        { art: { key: 'mashup', items: ['lily', 'glass'] }, label: 'Lily has a little glass. Lily has a little glass.' }
      ],
      script: 'Pour and sip, happy: "I drink lots of coffee!" Then: "Lily has a little glass."',
      tpr: 'Sip, sip, sip!',
      check: 'drink lots of coffee: a lot of, from Lesson 6.'
    },
    {
      type: 'storybook',
      beat: "Cats don't drink coffee",
      art: 'cat_coffee',
      bookTitle: 'This cat has a cup of coffee',
      lines: [
        'Maya: This cat has a cup of coffee.',
        "Sam: What? Cats don't drink coffee.",
        'Maya: This cat does!'
      ],
      lineArt: ['cat_coffee', 'dlg_l09_cat', 'dlg_l09_cat'],
      script: 'Point at the cat: "This cat has a cup of coffee." A student, hand on chin: "What? Cats don\'t drink coffee." You, thumb at the cat: "This cat does!"',
      tpr: 'Hand on chin; thumb at the cat.',
      check: "cats don't ↔ this cat does."
    },
    {
      type: 'intro',
      beat: 'This is milk',
      items: [
        { art: 'milk', label: "What's this? This is milk. Milk. Milk." },
        { art: { key: 'mashup', items: ['maya', 'milk'] }, label: 'This is milk. Milk. I have a glass of milk. I drink milk.' },
        { art: 'milk', label: 'Milk. Milk.' }
      ],
      script: 'Hold up a glass of milk: "What\'s this?" Wait. "This is milk. Milk. I have a glass of milk. I drink milk." Sip.',
      tpr: 'Sip; wipe a milk mustache.',
      check: 'milk: like water, a little milk, not a few.'
    },
    {
      type: 'contrast',
      beat: 'A glass of milk · a cup of milk',
      panels: [
        { art: 'milk', cue: 'glass of', label: 'A glass of milk. A glass of milk.' },
        { art: { key: 'mashup', items: ['cup', 'milk'] }, cue: 'cup of', label: 'A cup of milk. A cup of milk.' }
      ],
      script: '"A glass of milk. A glass of milk. A cup of milk. A cup of milk."',
      tpr: 'Lift the glass; lift the cup.',
      check: 'a glass of water, a cup of coffee, a glass of milk.'
    },
    {
      type: 'intro',
      beat: 'Who drinks milk?',
      items: [
        { art: { key: 'mashup', items: ['mother', 'baby'] }, label: 'Who drinks milk? Babies drink milk.' },
        { art: { key: 'mashup', items: ['piglet', 'kitten', 'puppy'] }, label: 'Baby animals drink milk.' },
        { art: { key: 'mashup', items: ['boy', 'milk'] }, label: 'Kids drink milk.' },
        { art: { key: 'mashup', items: ['rosa', 'milk'] }, label: 'Lots of people drink milk.' }
      ],
      script: 'Shrug: "Who drinks milk?" Wait. Point to each: "Babies drink milk. Baby animals drink milk. Kids drink milk. Lots of people drink milk."',
      tpr: 'Shrug for "who?"; sip for drink.',
      check: 'Who drinks? (one) ↔ babies drink (many).'
    },
    {
      type: 'form',
      beat: 'Black coffee',
      art: 'black_coffee',
      heading: 'black coffee',
      steps: [
        { text: 'This is black coffee. Black coffee.', emph: ['black coffee'] },
        { text: 'Black coffee has no milk and no sugar.', emph: ['no milk', 'no sugar'], say: 'Black coffee has no milk and no sugar. Black coffee: no milk and no sugar.' },
        { text: "This coffee is black. Oh, now it's not black. This is not black coffee.", emph: ['not'], say: "This coffee is black. Oh, now it's not black. Now it's not black coffee. This is not black coffee." }
      ],
      script: 'Show a cup of black coffee: "This is black coffee. Black coffee has no milk and no sugar." Pour in a little milk: "Oh, now it\'s not black. This is not black coffee."',
      tpr: 'Cross your hands for "no milk, no sugar".',
      check: 'Black coffee is dark brown, but we call it black!'
    },
    {
      type: 'contrast',
      beat: 'A black cup · black coffee',
      panels: [
        { art: 'black_coffee', cue: 'black cup', label: 'This is a black cup of coffee.' },
        { art: 'black_coffee', cue: 'black coffee', label: 'And this is a cup of black coffee.' },
        { art: { key: 'mashup', items: ['maya', 'coffee_hot', 'milk'] }, cue: 'with milk', label: "I drink coffee, but I don't drink black coffee. I drink coffee with milk, not black coffee." }
      ],
      script: 'Hold up a black mug: "This is a black cup of coffee." Then a white mug of black coffee: "And this is a cup of black coffee." Then: "I drink coffee, but I don\'t drink black coffee. I drink coffee with milk, not black coffee."',
      tpr: 'Tap the cup; tap the coffee.',
      check: 'What is black: the cup or the coffee? Word order tells you.'
    },
    {
      type: 'intro',
      beat: 'These are shoes',
      items: [
        { art: 'shoe_2', label: 'What are these? These are shoes. Shoes.' },
        { art: { key: 'mashup', items: ['shoe', 'shoe_2'] }, label: 'One shoe, two shoes. Shoes. These are shoes.' }
      ],
      script: 'Hold up a pair of shoes: "What are these?" Wait. "These are shoes. Shoes." Hold one in each hand: "One shoe, two shoes. Shoes."',
      tpr: 'Tap your shoes.',
      check: 'What are these? (more than one) ↔ What\'s this?'
    },
    {
      type: 'form',
      beat: 's · sh',
      heading: 's [s] · sh [ʃ]',
      steps: [
        { text: 's', emph: ['s'], note: '[s]: teeth together, smile', say: 'Sss, sss.' },
        { text: 'sh', emph: ['sh'], note: '[ʃ]: round lips', say: 'Shhh, shhh. Sss, shhh.' },
        { text: 'shoe', emph: ['sh'], note: 'sh + oo', say: 'Shoe, shoe, shoe.' },
        { text: 'fish · shoe · fish', emph: ['sh'], say: 'Fish. Shoe. Fish.' }
      ],
      script: 'Smile and hiss: "Sss, sss." Round your lips: "Shhh, shhh. Sss, shhh." Then: "Shoe, shoe, shoe. Fish. Shoe. Fish."',
      tpr: 'Smile for s; push your lips out for sh.',
      check: 'Many students say "soo" for shoe. Round the lips!'
    },
    {
      type: 'intro',
      beat: 'Red shoes · blue shoes',
      items: [
        { art: 'sneakers', label: 'Shoes. Shoes.' },
        { art: 'shoe', label: 'Shoes.' },
        { art: 'lots_shoes', label: 'Lots of new shoes. Lots of new shoes.' },
        { art: 'shoe_2', label: 'These are red shoes. Red shoes.' },
        { art: 'sneakers', label: 'New black shoes. New black shoes.' },
        { art: 'shoe', label: 'Blue shoes. Blue shoes.' }
      ],
      script: '"Shoes. Shoes. Lots of new shoes. These are red shoes. New black shoes. Blue shoes."',
      tpr: 'Point to your own shoes.',
      check: 'Who has black shoes today?'
    },
    {
      type: 'intro',
      beat: 'Big shoes, small shoes',
      items: [
        { art: { key: 'mashup', items: ['shoe_2', 'baby_shoes'] }, label: 'Big shoes, small shoes.' },
        { art: 'baby_shoes', label: 'These are baby shoes. Shoes for babies.' },
        { art: 'dog_clothes', label: 'This little dog has clothes and four little shoes. What? Shoes for a dog? Poor little dog.' }
      ],
      script: 'Hold up big shoes and tiny shoes: "Big shoes, small shoes. These are baby shoes. Shoes for babies." Laugh: "This little dog has clothes and four little shoes. What? Shoes for a dog? Poor little dog."',
      tpr: 'Wide; pinch.',
      check: 'shoes for babies: "for" again.'
    },
    {
      type: 'intro',
      beat: 'These are socks',
      items: [
        { art: 'sock_2', label: 'What are these? These are socks. Socks. Socks.' },
        { art: { key: 'mashup', items: ['sock', 'sock_2'] }, label: 'One sock, two socks. Socks.' },
        { art: 'sock', label: 'These are socks. Socks.' },
        { art: 'baby_socks', label: 'Small socks. Baby socks.' },
        { art: 'baby_socks', label: 'Three blue socks for babies.' }
      ],
      script: 'Hold up socks: "What are these?" Wait. "These are socks. Socks." One in each hand: "One sock, two socks." Then: "Small socks. Baby socks. Three blue socks for babies."',
      tpr: 'Pull on a sock.',
      check: 'socks: s at both ends!'
    },
    {
      type: 'intro',
      beat: 'Lots of socks',
      items: [
        { art: 'lots_socks', label: 'Lots of socks.' },
        { art: 'lots_socks', label: 'Lots of new socks.' },
        { art: { key: 'mashup', items: ['sock', 'baby_socks'] }, label: 'This is a big black sock, and this is a small blue sock. A big black sock and a small blue sock.' },
        { art: { key: 'mashup', items: ['shoe_2', 'sock_2'] }, label: 'Shoes and socks.' }
      ],
      script: '"Lots of socks. Lots of new socks." Hold up two socks: "This is a big black sock, and this is a small blue sock." Then: "Shoes and socks."',
      tpr: 'Wide arms; pinch.',
      check: 'size + color + thing, from Lesson 8.'
    },
    {
      type: 'contrast',
      beat: 'Old shoes · new shoes',
      panels: [
        { art: 'old_shoes', cue: 'old', label: 'Old shoes,' },
        { art: 'sneakers', cue: 'new', label: 'new shoes.' },
        { art: 'old_shoes', cue: 'old', label: 'Old socks,' },
        { art: 'sock_2', cue: 'new', label: 'new socks.' }
      ],
      script: '"Old shoes, new shoes. Old socks, new socks." Then: "Red socks, blue socks, black socks."',
      tpr: 'Bent for old; bright for new.',
      check: 'Students say old or new.'
    },
    {
      type: 'intro',
      beat: 'This dog has socks',
      items: [
        { art: { key: 'mashup', items: ['sock', 'sock_2', 'sock'] }, label: 'Red socks, blue socks, black socks.' },
        { art: 'shoe_2', label: 'This person has black shoes and no socks.' },
        { art: 'dog_clothes', label: 'This dog has socks. This dog has socks.' },
        { art: { key: 'mashup', items: ['girl', 'sock'] }, label: 'This little girl has little socks.' },
        { art: 'lots_socks', label: 'We have socks!' }
      ],
      script: '"Red socks, blue socks, black socks. This person has black shoes and no socks. This dog has socks! This little girl has little socks." Then all together: "We have socks!"',
      tpr: 'Point to your feet.',
      check: 'has … and no …'
    },
    {
      type: 'form',
      beat: 'too · me too',
      heading: 'too · me too',
      steps: [
        { text: 'too', emph: ['too'], say: 'Too. Too.' },
        { text: "I'm a baby turtle! I'm a baby turtle too!", emph: ['too'] },
        { text: "I'm a small bird. Me too! I'm a small bird too!", emph: ['Me too', 'too'] },
        { text: "We're small birds. Yes, we are!", emph: ["We're", 'we are'] }
      ],
      script: 'Point to yourself and a student who is like you: "I\'m a teacher." The student: "Me too!" Then: "I\'m a baby turtle! I\'m a baby turtle too! I\'m a small bird. Me too! I\'m a small bird too! We\'re small birds. Yes, we are!"',
      tpr: 'Point to yourself, then to your partner for "too".',
      check: 'too goes at the end: I\'m a bird too.'
    },
    {
      type: 'contrast',
      beat: 'two · too',
      panels: [
        { art: { key: 'number_badge', num: '2' }, cue: 't-w-o', label: 'Two.' },
        { art: { key: 'mashup', items: ['maya', 'sam'] }, cue: 't-o-o', label: "Too. They sound the same: two, too. But they're not written the same. Two: t-w-o. Too: t-o-o." }
      ],
      script: 'Two fingers: "Two." Point to a partner: "Too. They sound the same: two, too. But they\'re not written the same. Two: t-w-o. Too: t-o-o."',
      tpr: 'Two fingers; point to a partner.',
      check: 'Same sound, different spelling and meaning.'
    },
    {
      type: 'intro',
      beat: 'We have eggs too!',
      items: [
        { art: { key: 'mashup', items: ['girl', { key: 'egg', count: 3 }] }, label: 'I have eggs!', as: 'a happy little girl' },
        { art: { key: 'mashup', items: ['grandparents', 'girl', { key: 'egg', count: 3 }] }, label: 'We have eggs too!', as: 'a cheerful grandmother' },
        { art: { key: 'mashup', items: ['mother', 'baby', 'woman', 'baby_girl'] }, label: 'I have one little kid. I have one little kid too.', as: 'a young mother' },
        { art: { key: 'mashup', items: ['boy', 'airplane'] }, label: 'I have a little red plane!', as: 'a happy little child' },
        { art: { key: 'mashup', items: ['boy_alt1', 'airplane'] }, label: 'Me too!', voice: 'sam' }
      ],
      script: 'Speak for each picture: "I have eggs! We have eggs too! I have one little kid. I have one little kid too. I have a little red plane! Me too!"',
      tpr: 'Point to your partner for "too".',
      check: 'Students make their own: "I have a phone." "Me too!"'
    },
    {
      type: 'intro',
      beat: 'I drink coffee too',
      items: [
        { art: { key: 'mashup', items: ['women', { key: 'cup_of_coffee', count: 2 }] }, label: 'I drink coffee. Me too. I drink coffee too.' },
        { art: { key: 'black_coffee', count: 2 }, label: 'I have a cup of black coffee. Me too!' },
        { art: { key: 'mashup', items: ['girl', 'boy', 'shoe_2'] }, label: 'I have socks and shoes.', as: 'a confident girl' },
        { art: { key: 'mashup', items: ['girl', 'boy', 'shoe_2'] }, label: 'Me too! I have socks and shoes too!', voice: 'sam' },
        { art: { key: 'mashup', items: [{ key: 'girl', count: 2 }, 'milk'] }, label: 'I drink milk. I drink milk too!' },
        { art: { key: 'mashup', items: ['men', { key: 'dog_small', count: 2 }] }, label: 'I have a small dog. Me too, I have a small dog too.', voice: 'sam' }
      ],
      script: 'Speak for each pair: "I drink coffee. Me too. I drink coffee too. I have a cup of black coffee. Me too! I have socks and shoes. Me too! I drink milk. I drink milk too! I have a small dog. Me too."',
      tpr: 'Point to your partner for "too".',
      check: 'Pairs: one student says a fact, the other says "Me too!"'
    },
    {
      type: 'intro',
      beat: 'Cats drink milk too',
      items: [
        { art: { key: 'mashup', items: ['baby', 'milk'] }, label: 'Babies drink milk.' },
        { art: 'cat_milk', label: 'Cats drink milk too.' }
      ],
      script: '"Babies drink milk. Cats drink milk too."',
      tpr: 'Lap like a cat.',
      check: 'Who drinks milk? Babies, kids, cats…'
    },
    {
      type: 'storybook',
      beat: 'I · we · you',
      art: { key: 'mashup', items: ['maya', 'sam'] },
      bookTitle: 'I, we, you',
      lines: ['Maya: I.', 'Sam: I.', 'Maya: We.', 'Sam: We.', 'Maya: You.', 'Sam: You.'],
      lineArt: ['maya', 'sam', 'dlg_l09_we', 'dlg_l09_we', 'dlg_l09_you', 'dlg_l09_you'],
      script: 'With a partner: thumb to your chest, "I." Partner does the same. Point between you: "We." Point at your partner: "You." Partner points back: "You." Then both point at the class: "You!"',
      tpr: 'Thumb to chest; between; point out.',
      check: 'you = the person I talk to.'
    },
    {
      type: 'intro',
      beat: 'You: to a man, to a woman',
      items: [
        { art: 'man', label: 'You. To a man: you.' },
        { art: 'woman', label: 'To a woman: you.' },
        { art: 'couple', label: 'To a man and a woman: you.' },
        { art: 'men', label: 'To men: you. To women: you.' },
        { art: 'kid', label: 'To a kid: you.' },
        { art: 'grandpa', label: 'To an old person: you.' }
      ],
      script: 'Point at different students: "You. To a man: you. To a woman: you. To a man and a woman: you. To men: you. To women: you. To a kid: you. To an old person: you."',
      tpr: 'Point at one; point at a group.',
      check: 'One word for everyone: you. One person or many.'
    },
    {
      type: 'storybook',
      beat: 'Do you have blue shoes?',
      art: { key: 'mashup', items: ['sam', 'maya'] },
      bookTitle: 'Do you have red shoes?',
      lines: [
        'Sam: Maya, do you have blue shoes?',
        'Maya: Yes, I do!',
        'Sam: Oh. Do you have black shoes?',
        'Maya: Yes, I do!',
        'Sam: Do you have red shoes?',
        "Maya: No, I don't have any red shoes."
      ],
      lineArt: ['dlg_l09_shoes_ask', 'dlg_l09_blue_shoes', 'dlg_l09_shoes_ask', 'dlg_l09_black_shoes', 'dlg_l09_shoes_ask', 'dlg_l09_no_red_shoes'],
      script: 'A student asks you: "Do you have blue shoes?" Hold up shoes: "Yes, I do!" "Do you have black shoes?" "Yes, I do!" "Do you have red shoes?" Shake your head: "No, I don\'t have any red shoes."',
      tpr: 'Hold up your things; shake your head for no.',
      check: 'Do you have …? Yes, I do. / No, I don\'t.'
    },
    {
      type: 'form',
      beat: 'Do you have…?',
      heading: 'Do you have …?',
      steps: [
        { from: 'You have blue shoes.', to: 'Do you have blue shoes?', say: 'You have blue shoes. Do you have blue shoes?' },
        { text: 'Yes, I do!', emph: ['Yes', 'do'] },
        { text: "No, I don't. No, I don't have any red shoes.", emph: ['No', "don't", 'any'], say: "No, I don't. No, I don't have any red shoes." }
      ],
      script: 'Build it: "You have blue shoes. Do you have blue shoes?" Short answers: "Yes, I do! No, I don\'t. No, I don\'t have any red shoes."',
      tpr: 'Put "Do" at the front with your hand.',
      check: 'Like "Do I have?" and "Do we have?" from Lessons 5 and 6.'
    },
    {
      type: 'intro',
      beat: 'What do you have?',
      items: [
        { art: { key: 'mashup', items: ['boy', 'sock'] }, label: 'You have red socks!', as: 'a smiling grandmother' },
        { art: { key: 'mashup', items: ['lily', 'sunglasses'] }, label: 'Lily, what do you have? What do you have? Glasses? Lily, what do you have? You have glasses!' }
      ],
      script: 'Point at a student\'s socks: "You have red socks!" Then to a child in sunglasses: "Lily, what do you have? What do you have? Glasses? You have glasses!"',
      tpr: 'Point at the thing.',
      check: 'What do you have? → I have …'
    },
    {
      type: 'storybook',
      beat: 'Do you have coffee?',
      art: 'coffee_shop',
      bookTitle: 'At the café',
      lines: [
        'Maya: Hi, do you have coffee?',
        'Sam: Yes, we do.',
        'Maya: Okay, one small coffee please.'
      ],
      lineArt: ['dlg_l09_cafe', 'dlg_l09_cafe', 'dlg_l09_cafe'],
      script: 'A student is the café worker: "Hi, do you have coffee?" "Yes, we do." "Okay, one small coffee please."',
      tpr: 'Hold up one finger for "one small coffee".',
      check: 'Do you have …? to a shop = "you" for a group: Yes, we do.'
    },
    {
      type: 'storybook',
      beat: 'Do you drink coffee?',
      art: 'dlg_l09_doctor',
      bookTitle: 'At the doctor',
      lines: [
        'Maya: Do you drink coffee?',
        'Sam: Yes, I drink a lot of coffee.',
        "Maya: Okay, don't drink coffee, and don't drink milk. Drink a lot of water!"
      ],
      lineArt: ['dlg_l09_doctor', 'dlg_l09_doctor', 'dlg_l09_doctor'],
      script: 'Be the doctor with a clipboard: "Do you drink coffee?" A student: "Yes, I drink a lot of coffee." Wag your pen: "Okay, don\'t drink coffee, and don\'t drink milk. Drink a lot of water!"',
      tpr: 'Wag your finger: don\'t!',
      check: "Don't drink! Drink! = telling someone what to do."
    },
    {
      type: 'form',
      beat: 'you are → you\'re',
      heading: "I'm · we're · you're",
      steps: [
        { text: 'I am · we are · you are · a person is · people are', emph: ['am', 'are', 'is'], say: 'I am, we are, you are, a person is, people are.' },
        { from: 'You are', to: "You're", note: 'sounds like "your"', say: "You are: you're, or you're. You're, or you're." },
        { from: 'I am', to: "I'm", say: "I am: I'm." },
        { from: 'We are', to: "We're", say: "We are: we're, or we're." },
        { text: "I'm a blue cat, and you're a red cat.", emph: ["I'm", "you're"] }
      ],
      script: 'Build the list: "I am, we are, you are, a person is, people are." Squeeze the contractions: "You are: you\'re. I am: I\'m. We are: we\'re." Then: "I\'m a blue cat, and you\'re a red cat."',
      tpr: 'Fist squeeze for every contraction.',
      check: "you're sounds like \"your\" or \"yer\". Both are fine."
    },
    {
      type: 'intro',
      beat: "You're a big girl!",
      items: [
        { art: { key: 'cat', count: 2 }, label: "I'm a blue cat, and you're a red cat.", as: 'a cartoon blue cat' },
        { art: 'lily', label: "Lily, you're a big girl! You're not a little baby. You're a big girl!" },
        { art: 'lily', label: 'Are you a little baby?' },
        { art: 'lily', label: 'No.', voice: 'lily' },
        { art: 'lily', label: "No, you're a big girl! You're a big girl." },
        { art: { key: 'mashup', items: ['lily', 'sock'] }, label: 'You have socks! Mama has socks too! I have socks too!' }
      ],
      script: 'Speak for the cats: "I\'m a blue cat, and you\'re a red cat." Then, to a "child": "You\'re a big girl! You\'re not a little baby." Ask: "Are you a little baby?" "No." "No, you\'re a big girl!" Point at socks: "You have socks! I have socks too!"',
      tpr: 'Point: you\'re …',
      check: "Are you …? ↔ You're …"
    },
    {
      type: 'storybook',
      beat: "I'm old! No, you're not!",
      art: { key: 'mashup', items: ['sam', 'maya'] },
      bookTitle: "I'm old!",
      lines: [
        "Sam: I'm old!",
        "Maya: No, you're not. You're not old.",
        'Sam: Yes, I am.',
        "Maya: No, you're not!",
        'Sam: Yes, I am.',
        "Maya: No, you're not! If you're old, then I'm old too.",
        "Sam: Yes, we're old.",
        "Maya: No, we're not! I'm not old! I'm not old!"
      ],
      lineArt: ['dlg_l09_sam_mirror', 'dlg_l09_comfort', 'dlg_l09_sam_mirror', 'dlg_l09_comfort', 'dlg_l09_sam_mirror', 'dlg_l09_comfort', 'dlg_l09_sam_mirror', 'dlg_l09_comfort'],
      script: 'A student looks sadly in a mirror: "I\'m old!" You: "No, you\'re not. You\'re not old." "Yes, I am." "No, you\'re not! If you\'re old, then I\'m old too." "Yes, we\'re old." You, alarmed: "No, we\'re not! I\'m not old!"',
      tpr: 'Look in a mirror; shake your head fast.',
      check: "Short answers: Yes, I am. / No, you're not."
    },
    {
      type: 'matrix',
      beat: "do · don't",
      alwaysShowText: true,
      heading: "do · don't",
      headers: ['Who?', '✓', '✗'],
      rows: [
        [{ art: 'maya', text: 'I' }, 'I do', "I don't"],
        [{ art: 'parents', text: 'we' }, 'we do', "we don't"],
        [{ art: 'sam', text: 'you' }, 'you do', "you don't"],
        [{ art: 'person', text: 'a person' }, 'a person does', "a person doesn't"],
        [{ art: 'people', text: 'people' }, 'people do', "people don't"]
      ],
      script: 'Read across each row: "I do, I don\'t. We do, we don\'t. You do, you don\'t. A person does, a person doesn\'t. People do, people don\'t."',
      tpr: 'Nod for do; shake for don\'t.',
      check: 'Only one person (he, she, a person) gets does / doesn\'t.'
    },
    {
      type: 'storybook',
      beat: "No, you don't!",
      art: { key: 'mashup', items: ['maya', 'cup_of_coffee', 'sam'] },
      bookTitle: 'I drink coffee too!',
      lines: [
        'Maya: I drink coffee!',
        'Sam: I drink coffee too!',
        "Maya: No, you don't!",
        'Sam: Yes, I do!',
        "Maya: No, you don't!",
        'Sam: Yes, I do!',
        'Maya: Okay, drink the coffee now!',
        "Maya: Ha! See? You don't drink coffee! Sam doesn't drink coffee!"
      ],
      lineArt: ['dlg_l09_both_mugs', 'dlg_l09_both_mugs', 'dlg_l09_both_mugs', 'dlg_l09_both_mugs', 'dlg_l09_both_mugs', 'dlg_l09_both_mugs', 'dlg_l09_sam_yuck', 'dlg_l09_sam_yuck'],
      script: 'Both hold mugs. You: "I drink coffee!" Student: "I drink coffee too!" "No, you don\'t!" "Yes, I do!" "Okay, drink the coffee now!" The student sips and makes a face. "Ha! See? You don\'t drink coffee!"',
      tpr: 'Point; then pull a yucky face.',
      check: "No, you don't! / Yes, I do!: short answers with do."
    },
    {
      type: 'intro',
      beat: 'Need',
      items: [
        { art: 'hand', label: 'Need. Need.' },
        { art: { key: 'mashup', items: ['man', 'money'] }, label: 'I need money.', voice: 'sam' },
        { art: { key: 'mashup', items: ['woman', 'car'] }, label: 'I need a car.', as: 'a tired young woman' },
        { art: { key: 'mashup', items: ['girl', 'computer'] }, label: 'I need a computer.', as: 'a teenage student' }
      ],
      script: 'Hold out open hands: "Need. Need." Speak for each: "I need money. I need a car. I need a computer."',
      tpr: 'Open hands, palms up.',
      check: 'need = must have.'
    },
    {
      type: 'form',
      beat: 'I need · a person needs',
      heading: 'need · needs',
      steps: [
        { text: 'I need · we need · you need · a person needs · people need', emph: ['needs'], say: 'I need, we need, you need, a person needs, people need.' },
        { text: 'This man needs a house and money.', emph: ['needs'] },
        { text: 'This animal needs food.', emph: ['needs'] }
      ],
      script: 'Read the list: "I need, we need, you need, a person needs, people need." Point at the s: "A person needs. This man needs a house and money. This animal needs food."',
      tpr: 'One finger for "a person needs".',
      check: 'one person: + s (needs, drinks, has, does).'
    },
    {
      type: 'intro',
      beat: 'I need a new phone',
      items: [
        { art: { key: 'mashup', items: ['woman', 'car_old'] }, label: 'Uh, I need a new car.', as: 'a stressed young woman' },
        { art: 'cracked_phone', label: 'I need a new phone.', as: 'an unhappy young woman' },
        { art: { key: 'mashup', items: ['sam', 'bed', 'cup_of_coffee'] }, label: 'I need coffee!', voice: 'sam' },
        { art: { key: 'mashup', items: ['sam', 'bed', 'cup_of_coffee'] }, label: 'Here is a cup of coffee for you.' },
        { art: { key: 'mashup', items: ['rosa', 'money'] }, label: 'This old woman needs money. This old woman needs money.' }
      ],
      script: 'Hold your head at a broken car: "Uh, I need a new car." Hold up a cracked phone: "I need a new phone." Reach out from under a blanket: "I need coffee!" Hand it over: "Here is a cup of coffee for you."',
      tpr: 'Reach out a sleepy hand.',
      check: 'Here is … for you: giving.'
    },
    {
      type: 'intro',
      beat: 'I need food!',
      items: [
        { art: { key: 'mashup', items: ['woman', 'cup_of_coffee'] }, label: 'I need coffee! Here, have some coffee.' },
        { art: { key: 'mashup', items: ['girl', 'empty_plate'] }, label: 'I need food! I need food! I need food!', as: 'an impatient little girl' },
        { art: { key: 'mashup', items: ['man', 'food', 'water'] }, label: 'This man needs food and water. This man needs food and water.' },
        { art: { key: 'mashup', items: ['woman', 'food'] }, label: 'I need food now! This woman needs food.', as: 'a hungry pregnant woman' }
      ],
      script: '"I need coffee! Here, have some coffee." Bang a fork: "I need food! I need food!" Then: "This man needs food and water. I need food now! This woman needs food."',
      tpr: 'Bang a fork and knife on the table.',
      check: 'I need → this woman needs.'
    },
    {
      type: 'form',
      beat: 'What do people need?',
      heading: 'What do people need?',
      art: 'people',
      steps: [
        { text: 'What do people need?', emph: ['What', 'need'] },
        { text: 'People need food, and water, and clothes, and money, and people! (And houses!)', emph: ['food', 'water', 'clothes', 'money', 'people', 'houses'] },
        { text: 'What do animals need? Animals need food and water.', emph: ['food', 'water'] },
        { text: "Do animals need clothes? No, animals don't need clothes.", emph: ["don't"] },
        { text: "Do animals need money? No, animals don't need money.", emph: ["don't"] }
      ],
      script: 'Ask: "What do people need?" Wait, then list: "People need food, and water, and clothes, and money, and people!" Then: "What do animals need? Food and water. Do animals need clothes?" Wait. "No, animals don\'t need clothes. Do animals need money? No!"',
      tpr: 'Count on your fingers.',
      check: 'Ask students: what do YOU need?'
    },
    {
      type: 'intro',
      beat: 'I need lots of money',
      items: [
        { art: { key: 'mashup', items: ['girl', 'mother', 'money'] }, label: 'I need money. Five dollars? No, I need lots of money.' },
        { art: { key: 'mashup', items: ['man', 'baby'] }, label: 'I need milk!', as: 'a crying baby' },
        { art: { key: 'mashup', items: ['man', 'baby'] }, label: "Sorry, baby, I don't have any milk! I'm a man!", voice: 'sam' },
        { art: { key: 'mashup', items: ['woman', 'money'] }, label: 'Please, please, I need money! Please!' },
        { art: { key: 'mashup', items: ['maya', 'money_5'] }, label: 'Thank you! Now I have money! Thank you!' }
      ],
      script: '"I need money." "Five dollars?" "No, I need lots of money." Cry like a baby: "I need milk!" Speak for the dad: "Sorry, baby, I don\'t have any milk! I\'m a man!" Hands together: "Please, please, I need money!" Then: "Thank you! Now I have money!"',
      tpr: 'Hands together for please; catch the money.',
      check: 'Now I have …, from Lesson 5.'
    },
    {
      type: 'intro',
      beat: 'I need new socks',
      items: [
        { art: 'old_shoes', label: 'I need new socks.', voice: 'sam' },
        { art: 'old_shoes', label: 'I need new shoes.', voice: 'sam' },
        { art: { key: 'mashup', items: ['girl', 'mother', 'shoe_2'] }, label: "I need those shoes! No, baby, you have lots of shoes! You don't need new shoes now. I don't have red shoes! Those shoes are red! You don't need red shoes." }
      ],
      script: 'Wiggle your toes through a hole: "I need new socks. I need new shoes." Then act out the shop window: "I need those shoes!" "No, baby, you have lots of shoes! You don\'t need new shoes now."',
      tpr: 'Wiggle your toes.',
      check: "you need ↔ you don't need."
    },
    {
      type: 'intro',
      beat: 'I need water too',
      items: [
        { art: { key: 'mashup', items: ['man', 'water'] }, label: 'I need water!', voice: 'sam' },
        { art: { key: 'mashup', items: ['man', 'empty_glass'] }, label: "Ugh! I don't have any water! I need water.", voice: 'sam' },
        { art: 'houseplant', label: 'I need water too.', as: 'a thirsty houseplant' },
        { art: { key: 'mashup', items: ['man', 'cracked_phone'] }, label: 'I need a new phone. I need a new phone too.', voice: 'sam' },
        { art: { key: 'mashup', items: ['men', 'boat'] }, label: 'I need a boat. Me too, I need a boat too. We need a boat.', voice: 'sam' }
      ],
      script: 'Crawl, thirsty: "I need water!" Shake an empty bottle: "Ugh! I don\'t have any water!" Droop like a plant: "I need water too." Then: "I need a new phone. I need a new phone too. I need a boat. Me too. We need a boat."',
      tpr: 'Droop like a thirsty plant.',
      check: 'I need → we need.'
    },
    {
      type: 'storybook',
      beat: 'Cats need coffee?',
      art: 'cat_coffee',
      bookTitle: 'I need coffee too',
      lines: [
        'Maya: I need coffee.',
        'Cat: Meow! I need coffee too.',
        "Sam: No, you don't! You're a cat! Cats don't drink coffee!",
        'Cat: Yes, we do.'
      ],
      lineArt: [{ key: 'mashup', items: ['woman', 'cup_of_coffee'] }, 'cat_coffee', 'dlg_l09_cat', 'cat_coffee'],
      script: 'Sleepy: "I need coffee." Meow: "I need coffee too." A student points: "No, you don\'t! You\'re a cat! Cats don\'t drink coffee!" The coffee cat: "Yes, we do." Wave: "Bye!"',
      tpr: 'Paws; then point.',
      check: "Yes, we do: the cat answers for all cats!"
    },
    {
      type: 'grid',
      beat: "Where are the socks?",
      prompt: "Where's the ___? / Where are the ___?",
      items: [
        { art: 'milk', label: 'milk' },
        { art: 'black_coffee', label: 'black coffee' },
        { art: 'shoe_2', label: 'shoes' },
        { art: 'sock_2', label: 'socks' },
        { art: 'baby_shoes', label: 'baby shoes' },
        { art: 'shoe_2', label: 'red shoes' },
        { art: 'dog_clothes', label: 'dog with socks' },
        { art: 'tom', label: 'old man' },
        { art: 'rosa', label: 'old woman' }
      ],
      script: '"Where\'s the milk? Where\'s the black coffee? Where are the shoes? Where are the socks? Where are the baby shoes? Where are the red shoes?"',
      tpr: 'Students point.',
      check: 'Then: "Do you have red shoes?"'
    },
    {
      type: 'review',
      beat: 'Lesson 9 Review',
      items: [
        { art: 'hand_9', label: 'nine' },
        { art: 'milk', label: 'milk' },
        { art: 'black_coffee', label: 'black coffee' },
        { art: 'shoe_2', label: 'shoes' },
        { art: 'sock_2', label: 'socks' },
        { art: { key: 'mashup', items: ['maya', 'sam'] }, label: 'me too' },
        { art: 'sam', label: "you · you're" },
        { art: 'hand', label: 'need' }
      ],
      script: 'Tap every tile: "Nine. Milk. Black coffee. Shoes. Socks. Me too! You, you\'re. Need." Then ask: "Do you have socks? Do you need a new phone?" Wave: "Bye!"',
      tpr: 'Wave goodbye.',
      check: "Grammar check: Do you have …? Yes, I do / No, I don't; you're; a person needs; too."
    }
  ]);

  // ── LESSON 10: Girls in White Dresses ───────────────────────────────────────
  // Rebuilt Dec 2026 from Beth's Lesson 10 video: ten, guy / lady, baby → babies, lady → ladies,
  // dress, white, the White House / red, white and blue / fifty stars, black-and-white, yellow,
  // flower(s), tree, three ↔ tree, treehouse, chair, th · ph · sh · ch, seat, table, coffee table,
  // in ↔ on (people in a car / on a car …), on the phone, What's on the table?
  EFZ.registerSlides('L10', [
    {
      type: 'title',
      beat: 'Lesson 10 · Hi!',
      heroArts: ['lily_white_dress', 'flower_yellow', 'treehouse', 'coffee_table'],
      headline: 'Girls in White Dresses',
      subline: '10 · guy · lady · dress · white · yellow · flower · tree · chair · seat · table · in · on',
      script: 'Hold up ten fingers: "Lesson ten. One, two, three, four, five, six, seven, eight, nine, ten. Lesson ten."',
      tpr: 'All ten fingers; wiggle them.',
      check: 'Quick look back: eight, nine.'
    },
    {
      type: 'form',
      beat: 'Ten',
      art: 'hand_10',
      heading: 'one … ten',
      steps: [
        { text: 'one · two · three · four · five', emph: ['five'], say: 'One, two, three, four, five,' },
        { text: 'six · seven · eight · nine · ten', emph: ['ten'], say: 'six, seven, eight, nine, ten. Lesson ten.' }
      ],
      script: 'Count on your fingers: "One, two, three, four, five, six, seven, eight, nine, ten."',
      tpr: 'Count on your fingers.',
      check: 'Students count to ten without help.'
    },
    {
      type: 'contrast',
      beat: 'man → guy · woman → lady',
      panels: [
        { art: { key: 'mashup', items: ['guy', 'phone', 'cup_of_coffee'] }, cue: 'man · guy', label: 'This man has a phone and a cup of coffee. Or, this guy has a phone and a cup of coffee. Guy. Guy.' },
        { art: { key: 'mashup', items: ['lady', 'milk'] }, cue: 'woman · lady', label: 'This woman has a glass of milk. Or, this lady has a glass of milk. Lady. Lady.' }
      ],
      script: 'Point: "This man has a phone and a cup of coffee. Or, this guy has a phone and a cup of coffee. Guy. Guy." Then: "This woman has a glass of milk. Or, this lady has a glass of milk. Lady. Lady."',
      tpr: 'Thumb up for guy; a little bow for lady.',
      check: 'guy = man (friendly). lady = woman (polite).'
    },
    {
      type: 'intro',
      beat: 'Guy · lady',
      items: [
        { art: 'guy', label: 'Guy.' },
        { art: 'man', label: 'Guy.' },
        { art: 'lady', label: 'Lady.' },
        { art: 'rosa', label: 'Lady.' }
      ],
      script: 'Point to each: "Guy. Guy. Lady. Lady."',
      tpr: 'Students say guy or lady.',
      check: 'An old man can be a guy too.'
    },
    {
      type: 'form',
      beat: 'baby → babies · lady → ladies',
      art: { key: 'mashup', items: [{ key: 'woman', count: 2 }, { key: 'baby', count: 2 }] },
      heading: 'y → ies',
      steps: [
        { from: 'baby', to: 'babies', say: 'Baby, babies.' },
        { from: 'lady', to: 'ladies', say: 'Lady, ladies.' },
        { text: 'Two ladies and two babies.', emph: ['ladies', 'babies'] }
      ],
      script: 'Point to the y: "Baby, babies. Lady, ladies." Then: "Two ladies and two babies."',
      tpr: 'One finger, then two.',
      check: 'y → ies: one baby, two babies.'
    },
    {
      type: 'intro',
      beat: "I'm an old guy",
      items: [
        { art: { key: 'mashup', items: ['tom', 'boy'] }, label: "You're a little boy, and I'm an old guy.", as: 'a kind grandfather' },
        { art: { key: 'mashup', items: ['rosa', 'dog_small'] }, label: 'An old lady and a little dog.' },
        { art: 'rosa', label: "I'm a little old lady!", as: 'a cheerful little old lady' }
      ],
      script: 'Speak for the grandpa: "You\'re a little boy, and I\'m an old guy." Point: "An old lady and a little dog." Then, in a funny voice: "I\'m a little old lady!"',
      tpr: 'Walk with a walker.',
      check: "you're ↔ I'm, from Lesson 9."
    },
    {
      type: 'intro',
      beat: 'This is a dress',
      items: [
        { art: 'dress', label: "What's this? This is a dress. Dress. Dress. Dress." },
        { art: { key: 'mashup', items: ['dress', 'dress_white', 'black_dress'] }, label: 'Dresses.' },
        { art: 'clothes_women', label: 'Dresses. Dresses are for girls and women.' }
      ],
      script: 'Hold up a dress or a picture: "What\'s this?" Wait. "This is a dress. Dress. Dress." Then: "Dresses. Dresses are for girls and women."',
      tpr: 'Swish a skirt.',
      check: 'dress → dresses: + es after s.'
    },
    {
      type: 'intro',
      beat: 'An old dress · a red dress',
      items: [
        { art: 'old_dress', label: 'An old dress. An old dress.' },
        { art: 'red_dress', label: 'This lady has a red dress.' },
        { art: { key: 'mashup', items: [{ key: 'girl', count: 2 }, 'dress', 'shoe_2'] }, label: 'These two girls have socks and shoes and dresses.' },
        { art: { key: 'mashup', items: ['woman', 'black_dress'] }, label: 'Hmmm, I need a little black dress.', as: 'a thoughtful young woman' }
      ],
      script: '"An old dress. This lady has a red dress. These two girls have socks and shoes and dresses." In a shop, thinking: "Hmmm, I need a little black dress."',
      tpr: 'Tap your chin: hmmm.',
      check: 'a little black dress: size + color + thing.'
    },
    {
      type: 'storybook',
      beat: 'This is not a dress!',
      art: 'kilt_warrior',
      bookTitle: 'You have a dress!',
      lines: [
        'Sam: Ha! You have a dress!',
        'Warrior: This is not a dress.'
      ],
      lineArt: [{ key: 'mashup', items: ['man', 'kilt_warrior'] }, 'kilt_warrior'],
      script: 'A student laughs and points: "Ha! You have a dress!" You, in a deep, proud voice: "This is not a dress." Explain: it\'s a kilt, from Scotland.',
      tpr: 'Point and laugh; then stand tall.',
      check: 'is not, with a strong NOT.'
    },
    {
      type: 'intro',
      beat: 'White',
      items: [
        { art: { key: 'mashup', items: ['color_black', 'color_blue', 'color_red', 'color_white'] }, label: 'Black, blue, red, white. White.' },
        { art: 'color_white', label: 'White.' },
        { art: { key: 'mashup', items: ['sheep', 'white_hen', 'white_duck'] }, label: 'White animals. White animals.' },
        { art: { key: 'mashup', items: ['milk', 'rice', 'white_egg'] }, label: 'White food. White food.' },
        { art: { key: 'mashup', items: ['dress_white', 'white_shoes', 'teacup'] }, label: 'White things. White things.' }
      ],
      script: 'Point to the colors: "Black, blue, red, white. White." Then: "White animals. White food. White things."',
      tpr: 'Point to something white.',
      check: 'white: the h is silent, wite.'
    },
    {
      type: 'intro',
      beat: 'White shoes · white dresses',
      items: [
        { art: 'white_bird', label: 'A large white bird.' },
        { art: { key: 'mashup', items: ['couple', 'white_shoes', 'dress_white'] }, label: 'This guy and this lady have white shoes, and the lady has a white dress.' },
        { art: { key: 'dress_white', count: 3 }, label: 'These are white dresses. White dresses.' }
      ],
      script: '"A large white bird. This guy and this lady have white shoes, and the lady has a white dress. These are white dresses."',
      tpr: 'Point to white things.',
      check: 'have ↔ has in one sentence.'
    },
    {
      type: 'form',
      beat: 'What things are white?',
      heading: 'What things are white?',
      steps: [
        { text: 'What things are white? Hmm.', emph: ['white'] },
        { text: 'Milk is white.', emph: ['is'] },
        { text: 'Many eggs are white.', emph: ['are'] },
        { text: 'Many socks and shoes are white, too.', emph: ['are', 'too'] },
        { text: 'And many houses are white.', emph: ['are'] }
      ],
      art: 'milk',
      script: 'Tap your chin: "What things are white? Hmm." Then: "Milk is white. Many eggs are white. Many socks and shoes are white, too. And many houses are white."',
      tpr: 'Tap your chin.',
      check: 'milk IS (one) ↔ eggs ARE (many).'
    },
    {
      type: 'contrast',
      beat: 'a white house · the White House',
      panels: [
        { art: 'white_house_plain', cue: 'a white house', label: 'A white house. A white house.' },
        { art: 'the_white_house', cue: 'the White House', label: 'This is the White House. The White House.' }
      ],
      script: '"A white house. A white house." Then: "This is the White House. The White House." Point back and forth: "A white house, and the White House."',
      tpr: 'Draw a roof; then salute.',
      check: 'There are many white houses, but only one White House, in Washington.'
    },
    {
      type: 'intro',
      beat: 'Fifty stars for fifty states',
      items: [
        { art: 'flag_us', label: 'The red, white, and blue. The red, white, and blue.' },
        { art: 'flag_us', label: 'Lots of white stars. How many stars?' },
        { art: 'flag_us', label: 'Fifty stars. Fifty stars. For fifty states. Fifty stars for fifty states.' }
      ],
      script: 'Point to the flag: "The red, white, and blue. Lots of white stars. How many stars?" Wait. "Fifty stars. For fifty states. Fifty stars for fifty states."',
      tpr: 'Wave a flag.',
      check: 'Students name the colors of the Bangladesh flag: green and red.'
    },
    {
      type: 'intro',
      beat: 'I have a white dress. Me too!',
      items: [
        { art: { key: 'mashup', items: ['women', 'dress_white'] }, label: 'This girl has a white dress. This girl does, too.' },
        { art: { key: 'mashup', items: ['women', 'dress_white'] }, label: 'I have a white dress.', as: 'a happy young woman' },
        { art: { key: 'mashup', items: ['women', 'dress_white'] }, label: 'Me too!', as: 'another happy young woman' },
        { art: { key: 'mashup', items: ['maya', 'dress_white', 'black_dress', { key: 'dress', count: 2 }] }, label: 'I have a white dress, and a black dress, and two blue dresses.' }
      ],
      script: '"This girl has a white dress. This girl does, too." Speak for them: "I have a white dress." "Me too!" Then: "I have a white dress, and a black dress, and two blue dresses."',
      tpr: 'Hold up a dress on a hanger.',
      check: 'This girl does, too = this girl has a white dress, too.'
    },
    {
      type: 'intro',
      beat: 'Black-and-white',
      items: [
        { art: 'black_and_white', label: 'Black, and white.' },
        { art: 'dog_bw', label: 'A black-and-white dog.' },
        { art: 'magpie', label: 'A black-and-white bird.' },
        { art: 'zebra', label: 'Zebras are black-and-white, too!' }
      ],
      script: '"Black, and white. A black-and-white dog. A black-and-white bird. Zebras are black-and-white, too!"',
      tpr: 'Point to black, then white.',
      check: 'black-and-white = one color word.'
    },
    {
      type: 'intro',
      beat: 'An old black-and-white photograph',
      items: [
        { art: 'old_photo', label: 'This is an old black-and-white photograph. An old black-and-white photograph.' },
        { art: 'old_bw_movie', label: 'And this is an old black-and-white movie. An old black-and-white movie.' }
      ],
      script: '"This is an old black-and-white photograph. And this is an old black-and-white movie." Then: "Black people, white people: all people!"',
      tpr: 'Hold up an old photo.',
      check: 'photograph = photo.'
    },
    {
      type: 'intro',
      beat: 'Maya and a black horse',
      items: [
        { art: { key: 'mashup', items: ['maya', 'black_horse'] }, label: 'Me and a black horse. Me and a big old black horse.' },
        { art: { key: 'mashup', items: ['maya', 'pinto_horse'] }, label: 'Me and a black-and-white horse. Me and a black-and-white horse.' },
        { art: { key: 'mashup', items: ['maya', 'lily', 'black_horse'] }, label: 'Lily, this is a horse. This is a horse. This horse is black. This horse is black.' },
        { art: { key: 'mashup', items: ['maya', 'lily', 'pinto_horse'] }, label: 'Hi, horse! This horse is white and black. White and black. Black and white.' }
      ],
      script: 'Point to each photo: "Me and a black horse. Me and a big old black horse. Me and a black-and-white horse." Then, to a child: "Lily, this is a horse. This horse is black. Hi, horse! This horse is white and black."',
      tpr: 'Pat a horse.',
      check: 'a big old black horse: size, old, color.'
    },
    {
      type: 'storybook',
      beat: 'I need a new dress',
      art: 'clothes_women',
      bookTitle: 'At the dress shop',
      lines: [
        'Maya: Hi, I need a new dress.',
        'Lady: Sure, we have this white dress here.',
        "Maya: Yeah, but I already have a white dress. I don't need two white dresses. Do you have any blue dresses?"
      ],
      lineArt: ['dlg_l10_white_dress', 'dlg_l10_white_dress', 'dlg_l10_white_dress'],
      script: 'A student is the shop worker. You: "Hi, I need a new dress." Student holds up something white: "Sure, we have this white dress here." You: "Yeah, but I already have a white dress. I don\'t need two white dresses. Do you have any blue dresses?"',
      tpr: 'Shake your head at the white dress.',
      check: 'need, have, do you have any: from Lesson 9.'
    },
    {
      type: 'intro',
      beat: 'Yellow',
      items: [
        { art: 'color_yellow', label: 'White, yellow. Yellow. Yellow.' },
        { art: 'color_yellow', label: 'Yellow. Yellow.' },
        { art: { key: 'mashup', items: ['duckling', 'chick', 'butterfly'] }, label: 'Yellow animals.' },
        { art: { key: 'mashup', items: ['cheese', 'color_yellow', 'yellow_bananas'] }, label: 'Yellow food.' },
        { art: { key: 'mashup', items: ['raincoat', 'flower_yellow', 'sunflower'] }, label: 'Yellow things.' }
      ],
      script: '"White, yellow. Yellow. Yellow. Yellow animals. Yellow food. Yellow things."',
      tpr: 'Point to something yellow.',
      check: 'yellow: y like yes, YEL-low.'
    },
    {
      type: 'intro',
      beat: "I'm a yellow fish",
      items: [
        { art: { key: 'mashup', items: ['boy', 'yellow_shoes'] }, label: 'This kid has yellow shoes.' },
        { art: { key: 'mashup', items: ['women', 'yellow_dress'] }, label: 'This girl has a yellow dress. This girl does, too.' },
        { art: { key: 'mashup', items: ['women', 'yellow_dress'] }, label: 'I have a yellow dress.', as: 'a happy young woman' },
        { art: { key: 'mashup', items: ['women', 'yellow_dress'] }, label: 'Me too!', as: 'another happy young woman' },
        { art: 'yellow_fish', label: "Doo doo doo doo doo, I'm a yellow fish. I'm a yellow fish.", as: 'a silly singing yellow fish' }
      ],
      script: '"This kid has yellow shoes. This girl has a yellow dress. This girl does, too." "I have a yellow dress." "Me too!" Then sing: "Doo doo doo doo doo, I\'m a yellow fish!"',
      tpr: 'Swim and sing.',
      check: 'Students sing their own: "I\'m a ___ fish."'
    },
    {
      type: 'intro',
      beat: 'A yellow ball',
      items: [
        { art: { key: 'mashup', items: ['lady', 'bw_shoes'] }, label: 'This lady has black-and-white shoes and yellow socks.' },
        { art: { key: 'mashup', items: ['lily', 'yellow_ball'] }, label: 'Lily and a yellow ball. Lily and a yellow ball.' }
      ],
      script: '"This lady has black-and-white shoes and yellow socks. Lily and a yellow ball."',
      tpr: 'Jump rope; push a ball.',
      check: 'shoes and socks, from Lesson 9.'
    },
    {
      type: 'intro',
      beat: 'These are flowers',
      items: [
        { art: { key: 'flower', count: 4 }, label: 'What are these? These are flowers. Flowers. Flowers.' },
        { art: 'flower', label: 'One flower,' },
        { art: { key: 'flower', count: 4 }, label: 'many flowers. Flowers.' },
        { art: { key: 'flower', count: 4 }, label: 'Flowers. Flowers. Flowers.' },
        { art: { key: 'mashup', items: ['lady', 'blue_flowers'] }, label: 'This lady has blue flowers. This lady has blue flowers.' }
      ],
      script: 'Hold up flowers: "What are these?" Wait. "These are flowers. Flowers." Then: "One flower, many flowers." Point: "This lady has blue flowers."',
      tpr: 'Smell a flower.',
      check: 'flower: two syllables, FLOW-er.'
    },
    {
      type: 'intro',
      beat: 'A red flower, a white flower',
      items: [
        { art: 'red_flower', label: 'A red flower,' },
        { art: 'white_flower', label: 'a white flower,' },
        { art: 'flower_yellow', label: 'a yellow flower.' },
        { art: { key: 'red_flower', count: 3 }, label: 'Red flowers,' },
        { art: { key: 'white_flower', count: 3 }, label: 'white flowers,' },
        { art: 'sunflower', label: 'lots and lots of yellow flowers.' }
      ],
      script: '"A red flower, a white flower, a yellow flower. Red flowers, white flowers, lots and lots of yellow flowers."',
      tpr: 'Point to each color.',
      check: 'Sunflowers: big yellow flowers.'
    },
    {
      type: 'intro',
      beat: 'This guy has yellow flowers',
      items: [
        { art: { key: 'mashup', items: ['rosa', 'white_flower', 'red_flower'] }, label: 'This little old lady has white flowers and one red flower.' },
        { art: { key: 'mashup', items: ['guy', 'flower_yellow'] }, label: 'This guy has yellow flowers.' },
        { art: { key: 'mashup', items: ['girl', 'yellow_dress', 'flower_yellow'] }, label: 'This girl has a yellow dress and yellow flowers.' },
        { art: 'blue_flowers', label: 'How many are there? Can you count the blue flowers? One, two, three, four! Good job!' }
      ],
      script: '"This little old lady has white flowers and one red flower. This guy has yellow flowers. This girl has a yellow dress and yellow flowers." Then: "Can you count the blue flowers?" Count together: "One, two, three, four! Good job!"',
      tpr: 'Count on your fingers.',
      check: 'Good job! = well done.'
    },
    {
      type: 'intro',
      beat: "Where's your yellow flower?",
      items: [
        { art: { key: 'mashup', items: ['lily', 'blue_flowers', 'flower_yellow'] }, label: "You have two flowers! A blue flower and a yellow flower! Lily has two flowers! Where's your yellow flower? Yeah! Where's your blue flower? Yeah!" }
      ],
      script: 'Give a student a yellow and a blue paper flower: "You have two flowers! A blue flower and a yellow flower! Where\'s your yellow flower?" The student lifts it. "Yeah! Where\'s your blue flower?"',
      tpr: 'Lift the flower you hear.',
      check: 'your = belonging to you.'
    },
    {
      type: 'intro',
      beat: 'These flowers are for you!',
      items: [
        { art: { key: 'mashup', items: ['girl', 'mother', { key: 'flower', count: 4 }] }, label: 'Here are flowers for you!', as: 'a sweet little girl' },
        { art: { key: 'mashup', items: ['girl', 'mother', { key: 'flower', count: 4 }] }, label: 'Thank you!' },
        { art: { key: 'mashup', items: ['boy', 'mother', 'red_flower'] }, label: 'These flowers are for you!', as: 'an excited little boy' },
        { art: { key: 'mashup', items: ['boy', 'mother', 'red_flower'] }, label: 'Thank you! Thank you for the flowers!' }
      ],
      script: 'Hand flowers to a student: "Here are flowers for you!" "Thank you!" Then: "These flowers are for you!" "Thank you! Thank you for the flowers!"',
      tpr: 'Give with two hands; hug.',
      check: 'for you; thank you for the …'
    },
    {
      type: 'intro',
      beat: 'Lily has a white dress with flowers',
      items: [
        { art: { key: 'mashup', items: ['lily', 'dress'] }, label: 'Lily has a blue dress.' },
        { art: { key: 'mashup', items: ['lily', 'yellow_dress'] }, label: 'Lily has a yellow dress, too.' },
        { art: 'lily_white_dress', label: 'Lily has a white dress, a white dress with flowers. Lily has a white dress with flowers.' },
        { art: { key: 'mashup', items: ['lily', 'red_dress'] }, label: 'Lily has a red dress with yellow flowers, too.' }
      ],
      script: 'Point to each: "Lily has a blue dress. Lily has a yellow dress, too. Lily has a white dress, a white dress with flowers. Lily has a red dress with yellow flowers, too."',
      tpr: 'Spin in a dress.',
      check: 'with flowers = it has flowers on it.'
    },
    {
      type: 'intro',
      beat: 'This is a tree',
      items: [
        { art: 'tree', label: "What's this? This is a tree. Tree. Tree." },
        { art: 'tree', label: 'Tree. Tree. Tree.' },
        { art: { key: 'tree', count: 3 }, label: 'Trees. Trees.' },
        { art: { key: 'tree', count: 3 }, label: 'Many trees.' }
      ],
      script: 'Arms up like branches: "What\'s this?" Wait. "This is a tree. Tree. Tree." Then: "Trees. Trees. Many trees."',
      tpr: 'Arms up like branches.',
      check: 'tree: tr together, like train.'
    },
    {
      type: 'form',
      beat: 'three · tree',
      heading: 'three [θ] · tree [t]',
      steps: [
        { text: 'three · 3', emph: ['th'], note: '[θ]: tongue between the teeth', say: 'Three.' },
        { text: 'tree', emph: ['t'], note: '[t]: tongue behind the teeth', say: 'Tree.' },
        { text: 'three, tree · three, tree · three, tree', emph: ['three', 'tree'], say: 'Three, tree. Three, tree. Three, tree.' },
        { text: 'three trees', emph: ['three', 'trees'], say: 'Three trees. Three trees.' }
      ],
      script: 'Show your tongue between your teeth: "Three." Tongue behind your teeth: "Tree." Then: "Three, tree. Three, tree. Three trees."',
      tpr: 'Tongue out for three; tongue in for tree.',
      check: 'Many students say "tree" for three. Show the tongue!'
    },
    {
      type: 'intro',
      beat: 'This is a treehouse',
      items: [
        { art: 'red_house_yellow_trees', label: 'A little red house and yellow trees. A little red house and yellow trees.' },
        { art: 'treehouse', label: 'This is a treehouse. A treehouse. Treehouse. Treehouse.' },
        { art: { key: 'mashup', items: ['dress', 'flower', 'tree', 'treehouse'] }, label: 'Dress, flower, tree, treehouse.' }
      ],
      script: '"A little red house and yellow trees." Climb a ladder: "This is a treehouse. A treehouse." Review: "Dress, flower, tree, treehouse."',
      tpr: 'Climb a ladder.',
      check: 'tree + house = treehouse, like doghouse and boathouse.'
    },
    {
      type: 'intro',
      beat: 'This is a chair',
      items: [
        { art: 'chair', label: "What's this? This is a chair. Chair. Chair. This is a chair." },
        { art: 'seat', label: 'Chair. Chair.' }
      ],
      script: 'Touch a chair: "What\'s this?" Wait. "This is a chair. Chair. Chair. This is a chair."',
      tpr: 'Sit down on a chair.',
      check: 'chair: ch like "cheese".'
    },
    {
      type: 'form',
      beat: 'th · ph · sh · ch',
      heading: 'th · ph · sh · ch',
      steps: [
        { text: 'th', emph: ['th'], note: '[θ] three · [ð] this', say: 't-h. th, th.' },
        { text: 'ph', emph: ['ph'], note: '[f] photo', say: 'p-h. f.' },
        { text: 'sh', emph: ['sh'], note: '[ʃ] shoe', say: 's-h. sh.' },
        { text: 'ch', emph: ['ch'], note: '[tʃ] chair', say: 'c-h. ch, ch, ch. Chair. Chair.' }
      ],
      script: 'Point to each pair of letters and show your mouth: "t-h, th. p-h, f. s-h, sh. c-h, ch, ch, ch. Chair."',
      tpr: 'Show the mouth for each sound.',
      check: 'Two letters, one sound: three, photo, shoe, chair.'
    },
    {
      type: 'intro',
      beat: 'One white chair',
      items: [
        { art: 'white_chair', label: 'One white chair. One white chair.' },
        { art: 'lots_yellow_chairs', label: 'Lots of yellow chairs.' },
        { art: 'lots_white_chairs', label: 'Lots of white chairs.' },
        { art: { key: 'mashup', items: ['old_yellow_chair', 'yellow_chair'] }, label: 'An old yellow chair and a new yellow chair.' },
        { art: 'blue_chairs', label: 'One yellow chair and… how many blue chairs? One, two, three, four, five, six. Six blue chairs.' }
      ],
      script: '"One white chair. Lots of yellow chairs. Lots of white chairs. An old yellow chair and a new yellow chair." Then: "One yellow chair and… how many blue chairs?" Count: "Six blue chairs."',
      tpr: 'Count on your fingers.',
      check: 'AN old yellow chair, A new yellow chair.'
    },
    {
      type: 'intro',
      beat: 'This is a seat',
      items: [
        { art: 'seat', label: "What's this? Is this a chair? No, it's not a chair. This is a seat. Seat. The seat of a car. The seat of a car." },
        { art: 'bus', label: 'Seats. Seats.' },
        { art: 'plane_seats', label: 'Airplane seats. Airplane seats.' },
        { art: 'movie', label: 'Lots of red seats. Red seats in a movie theater.' },
        { art: 'drivers_seat', label: 'Old seats in a car.' }
      ],
      script: 'Point to a car seat: "What\'s this? Is this a chair?" Wait. "No, it\'s not a chair. This is a seat. The seat of a car." Then: "Seats. Airplane seats. Lots of red seats in a movie theater. Old seats in a car."',
      tpr: 'Sit and hold a steering wheel.',
      check: 'A chair can move. A seat is part of a car, a bus, a plane.'
    },
    {
      type: 'intro',
      beat: 'A car has a few seats',
      items: [
        { art: 'drivers_seat', label: 'A car has a few seats.' },
        { art: 'plane_seats', label: 'A big airplane has lots of seats.' },
        { art: 'bike', label: 'This is a bicycle seat. Bicycle seat.' },
        { art: 'bike', label: 'This bicycle needs a new seat.' },
        { art: 'car_seat', label: 'This is a car seat. Car seats are for babies and little kids.' }
      ],
      script: '"A car has a few seats. A big airplane has lots of seats. This is a bicycle seat. This bicycle needs a new seat. This is a car seat. Car seats are for babies and little kids."',
      tpr: 'Pinch for a few; wide arms for lots.',
      check: 'a car seat (for a baby) ↔ the seat of a car.'
    },
    {
      type: 'intro',
      beat: 'This is a table',
      items: [
        { art: 'table', label: "What's this? This is a table. Table. Table." },
        { art: { key: 'mashup', items: ['table', 'chair'] }, label: 'A table and a chair. A table and a chair.' },
        { art: { key: 'mashup', items: ['table', { key: 'chair', count: 3 }] }, label: 'Tables and chairs. Tables and chairs.' },
        { art: { key: 'mashup', items: ['table', { key: 'white_chair', count: 6 }] }, label: 'A table and seven white chairs.' },
        { art: { key: 'mashup', items: ['table', { key: 'yellow_chair', count: 2 }] }, label: 'A table and two yellow chairs.' }
      ],
      script: 'Tap a table: "What\'s this?" Wait. "This is a table. A table and a chair. Tables and chairs. A table and seven white chairs. A table and two yellow chairs."',
      tpr: 'Tap the table; sit on the chair.',
      check: 'Count the chairs.'
    },
    {
      type: 'intro',
      beat: 'This is a coffee table',
      items: [
        { art: 'coffee_table', label: 'This is a coffee table. Coffee table.' },
        { art: 'white_coffee_table', label: 'This is a coffee table, a white coffee table.' },
        { art: 'coffee_table', label: 'Coffee table.' },
        { art: { key: 'mashup', items: ['dress', 'flower', 'tree', 'treehouse', 'chair', 'table', 'coffee_table', 'seat', 'car_seat'] }, label: 'Dress, flower, tree, treehouse, chair, table, coffee table, seat, car seat.' }
      ],
      script: '"This is a coffee table. A white coffee table. Coffee table." Review: "Dress, flower, tree, treehouse, chair, table, coffee table, seat, car seat."',
      tpr: 'Put a cup on a low table.',
      check: 'coffee + table = coffee table (two words).'
    },
    {
      type: 'contrast',
      beat: 'In · on',
      panels: [
        { art: 'in_vs_on_in', cue: 'in', label: 'In.' },
        { art: 'in_vs_on_on', cue: 'on', label: 'On. In and on. In, and on. In, on.' }
      ],
      script: 'Put a pen in a box: "In." On the box: "On. In and on. In, on."',
      tpr: 'One hand in a cup shape; the other hand on top.',
      check: 'Students put a pen in or on their bag.'
    },
    {
      type: 'contrast',
      beat: 'People in a car · on a car',
      panels: [
        { art: { key: 'mashup', items: ['family', 'car'] }, cue: 'in', label: 'People in a car.' },
        { art: 'friends_on_car', cue: 'on', label: 'People on a car.' },
        { art: 'fish', cue: 'in', label: 'Fish in the water.' },
        { art: 'boat', cue: 'on', label: 'A boat on the water.' }
      ],
      script: '"People in a car. People on a car. Fish in the water. A boat on the water."',
      tpr: 'In: hands round. On: hand flat on top.',
      check: 'People ON a car? Silly!'
    },
    {
      type: 'contrast',
      beat: 'A kid in bed · on a bed',
      panels: [
        { art: { key: 'mashup', items: ['friends', 'house'] }, cue: 'in', label: 'People in the house.' },
        { art: 'people_on_roof', cue: 'on', label: 'People on the house.' },
        { art: 'kid_in_bed', cue: 'in', label: 'A kid in bed.' },
        { art: 'kid_on_bed', cue: 'on', label: 'A kid on a bed.' }
      ],
      script: '"People in the house. People on the house. A kid in bed. A kid on a bed."',
      tpr: 'Sleep for in bed; jump for on a bed.',
      check: 'in bed = sleeping, under the blanket.'
    },
    {
      type: 'intro',
      beat: "Lily's in the house!",
      items: [
        { art: { key: 'mashup', items: ['lily', 'playhouse'] }, label: "Lily's in the house! Lily is in a little house for kids. Lily is in the house." },
        { art: { key: 'mashup', items: ['lily', 'drivers_seat'] }, label: 'Lily is in the car, on the seat. Lily is in the car, on the seat.' },
        { art: { key: 'mashup', items: ['guy', 'chair'] }, label: 'A guy in a chair, or a guy on a chair.' }
      ],
      script: '"Lily\'s in the house! Lily is in a little house for kids. Lily is in the car, on the seat. A guy in a chair, or a guy on a chair."',
      tpr: 'In: hands round; on: hand flat.',
      check: "Lily's = Lily is."
    },
    {
      type: 'intro',
      beat: 'Coffee in a white cup',
      items: [
        { art: { key: 'mashup', items: ['dog', 'sunglasses', 'plane_seats'] }, label: 'A dog with glasses in an airplane seat.' },
        { art: { key: 'mashup', items: ['baby', 'car_seat'] }, label: 'A new baby in a new car seat.' },
        { art: 'cup_of_coffee', label: 'Coffee in a white cup.' },
        { art: { key: 'mashup', items: ['food', 'table'] }, label: 'Food on a table.' },
        { art: { key: 'mashup', items: [{ key: 'flower', count: 4 }, 'glass'] }, label: 'Flowers in a glass.' },
        { art: { key: 'mashup', items: ['cup', 'bike'] }, label: 'A cup on a bicycle seat.' }
      ],
      script: '"A dog with glasses in an airplane seat. A new baby in a new car seat. Coffee in a white cup. Food on a table. Flowers in a glass. A cup on a bicycle seat."',
      tpr: 'In: hands round; on: hand flat.',
      check: 'Students say in or on before you.'
    },
    {
      type: 'intro',
      beat: 'Kids in a treehouse',
      items: [
        { art: { key: 'mashup', items: ['kids', 'treehouse'] }, label: 'Kids in a treehouse.' },
        { art: { key: 'mashup', items: ['puppy', 'red_chair'] }, label: 'A little dog on a red chair.' },
        { art: { key: 'mashup', items: ['boy', 'car_seat'] }, label: 'A little boy in a car seat.' },
        { art: { key: 'mashup', items: ['girl', 'bike'] }, label: 'A girl on a bike.' },
        { art: { key: 'mashup', items: ['kids', 'tree'] }, label: 'Kids in a tree.' },
        { art: { key: 'mashup', items: ['monkey', 'tree'] }, label: 'An animal in a tree.' },
        { art: 'birdhouse', label: 'A birdhouse in a tree.' }
      ],
      script: '"Kids in a treehouse. A little dog on a red chair. A little boy in a car seat. A girl on a bike. Kids in a tree. An animal in a tree. A birdhouse in a tree."',
      tpr: 'In or on with your hands.',
      check: 'ON a bike, ON a horse, but IN a car.'
    },
    {
      type: 'form',
      beat: 'The girl is in a red dress',
      heading: 'in a dress · on the girl',
      art: 'red_dress',
      steps: [
        { text: 'The girl is in a red dress.', emph: ['in'] },
        { text: 'The red dress is on the girl.', emph: ['on'] },
        { text: 'The man is in white shoes. The white shoes are on the man.', emph: ['in', 'on'] }
      ],
      script: 'Point: "The girl is in a red dress. The red dress is on the girl." Then: "The man is in white shoes. The white shoes are on the man."',
      tpr: 'Point to the person, then the clothes.',
      check: 'A person is IN clothes. Clothes are ON a person.'
    },
    {
      type: 'contrast',
      beat: 'In a small boat · on a big boat',
      panels: [
        { art: { key: 'mashup', items: ['family', 'boat'] }, cue: 'in', label: 'People in a small boat.' },
        { art: { key: 'mashup', items: ['men', 'ship'] }, cue: 'on', label: 'People on a big boat.' },
        { art: 'pilot', cue: 'in', label: 'A guy in a small plane.' },
        { art: { key: 'mashup', items: ['people', 'plane_seats'] }, cue: 'on', label: 'People on a big plane.' }
      ],
      script: '"A lady in a white dress on a horse." Then: "People in a small boat. People on a big boat. A guy in a small plane. People on a big plane."',
      tpr: 'Small: in. Big: on.',
      check: 'Small boat or car: in. Big boat, plane, bus: on.'
    },
    {
      type: 'intro',
      beat: "I'm on the plane now",
      items: [
        { art: { key: 'mashup', items: ['lady', 'dress_white', 'horse'] }, label: 'A lady in a white dress on a horse.' },
        { art: { key: 'mashup', items: ['man', 'phone', 'plane_seats'] }, label: "I'm on the plane now." },
        { art: { key: 'mashup', items: ['lady', 'red_dress', 'plane_seats'] }, label: 'A lady in a red dress on a plane.' }
      ],
      script: '"A lady in a white dress on a horse." Type on a phone: "I\'m on the plane now." Then: "A lady in a red dress on a plane."',
      tpr: 'Type a message.',
      check: 'in a dress, on a horse, on a plane.'
    },
    {
      type: 'intro',
      beat: 'This guy is on the phone',
      items: [
        { art: { key: 'mashup', items: ['guy', 'phone'] }, label: 'This guy is on the phone. This guy is on the phone.' },
        { art: { key: 'mashup', items: ['lady', 'phone'] }, label: 'This lady is on the phone, too.' },
        { art: { key: 'mashup', items: ['sam', 'phone'] }, label: "Sorry, babe, I'm on the phone.", voice: 'sam' }
      ],
      script: 'Hold a phone to your ear: "This guy is on the phone. This lady is on the phone, too." Hold up a hand: "Sorry, babe, I\'m on the phone."',
      tpr: 'Phone to your ear.',
      check: 'on the phone = talking on the phone.'
    },
    {
      type: 'form',
      beat: "What's on the table?",
      heading: "What's on the table?",
      art: { key: 'mashup', items: ['table', 'chair', 'food', 'glass'] },
      steps: [
        { text: 'The water is in the glass, and the glass is on the table.', emph: ['in', 'on'] },
        { text: "An old table and an old chair. What's on the table?", emph: ['on'] },
        { text: 'Food and a glass of water are on the table.', emph: ['on'] }
      ],
      script: 'Pour water: "The water is in the glass, and the glass is on the table." Point: "An old table and an old chair. What\'s on the table?" Wait. "Food and a glass of water are on the table."',
      tpr: 'In: hands round. On: hand flat.',
      check: 'What\'s on your desk? Students answer.'
    },
    {
      type: 'intro',
      beat: "What's on the coffee table?",
      items: [
        { art: { key: 'mashup', items: ['coffee_table', { key: 'white_cup', count: 2 }, 'flower_yellow'] }, label: "What's on the coffee table? Two white cups and yellow flowers. Two white cups and yellow flowers are on the table." },
        { art: { key: 'mashup', items: ['coffee_table', { key: 'cup_of_coffee', count: 2 }, 'food', { key: 'flower', count: 4 }] }, label: 'What are on these coffee tables? Two cups of coffee, and food, and flowers.' },
        { art: { key: 'mashup', items: ['guy', 'boat'] }, label: 'This guy is in a small red boat on the water. This guy is in a small red boat on the water.' },
        { art: { key: 'mashup', items: ['girl', 'phone', 'yellow_chair'] }, label: 'This girl is on the phone, in a yellow chair.' }
      ],
      script: 'Ask: "What\'s on the coffee table?" Wait. "Two white cups and yellow flowers." Then: "This guy is in a small red boat on the water. This girl is on the phone, in a yellow chair."',
      tpr: 'In or on with your hands.',
      check: 'in a boat on the water: both!'
    },
    {
      type: 'storybook',
      beat: 'Here, have a seat!',
      art: { key: 'mashup', items: ['rosa', 'bus'] },
      bookTitle: 'We need …',
      lines: [
        'Maya: We need a coffee table in here.',
        'Sam: Yes, we do!',
        'Maya: This old lady needs a seat.',
        'Maya: Here, have a seat!',
        'Lady: Thank you!'
      ],
      lineArt: ['dlg_l10_coffee_table', 'dlg_l10_coffee_table', { key: 'mashup', items: ['rosa', 'bus'] }, { key: 'mashup', items: ['rosa', 'bus'] }, { key: 'mashup', items: ['rosa', 'bus'] }],
      script: 'Sit on the floor with a student, eating: "We need a coffee table in here." "Yes, we do!" Then stand and offer your chair to a student: "Here, have a seat!" "Thank you!"',
      tpr: 'Stand and offer your chair.',
      check: 'Have a seat = please sit down.'
    },
    {
      type: 'intro',
      beat: "We're in the house!",
      items: [
        { art: { key: 'mashup', items: ['maya', 'lily', 'playhouse'] }, label: "Here we are! We're in the house! We're in the house, sitting on chairs. Lily's on the blue chair. Lily is in the little house, on the blue chair." }
      ],
      script: 'Sit with a student in a corner "house": "Here we are! We\'re in the house, sitting on chairs. ___ is on the blue chair." Wave: "Bye!"',
      tpr: 'Sit on a chair together.',
      check: 'in the house, on the chair.'
    },
    {
      type: 'grid',
      beat: 'In or on?',
      prompt: "Where's the ___?",
      items: [
        { art: 'fish', label: 'fish in the water' },
        { art: 'boat', label: 'boat on the water' },
        { art: 'kid_in_bed', label: 'kid in bed' },
        { art: 'kid_on_bed', label: 'kid on a bed' },
        { art: { key: 'mashup', items: [{ key: 'flower', count: 4 }, 'glass'] }, label: 'flowers in a glass' },
        { art: { key: 'mashup', items: ['food', 'table'] }, label: 'food on a table' },
        { art: 'treehouse', label: 'treehouse' },
        { art: 'coffee_table', label: 'coffee table' },
        { art: 'car_seat', label: 'car seat' }
      ],
      script: '"Where are the fish in the water? Where\'s the boat on the water? Where\'s the kid in bed? Where\'s the kid on a bed? Where are the flowers in a glass?"',
      tpr: 'Students point.',
      check: 'Then ask: in or on?'
    },
    {
      type: 'review',
      beat: 'Lesson 10 Review',
      items: [
        { art: 'hand_10', label: 'ten' },
        { art: 'guy', label: 'guy' },
        { art: 'lady', label: 'lady' },
        { art: 'dress_white', label: 'white dress' },
        { art: 'color_yellow', label: 'yellow' },
        { art: 'flower', label: 'flower' },
        { art: 'tree', label: 'tree' },
        { art: 'treehouse', label: 'treehouse' },
        { art: 'chair', label: 'chair' },
        { art: 'seat', label: 'seat' },
        { art: 'table', label: 'table' },
        { art: 'coffee_table', label: 'coffee table' },
        { art: 'in_vs_on_in', label: 'in' },
        { art: 'in_vs_on_on', label: 'on' }
      ],
      script: 'Tap every tile: "Ten. Guy, lady. White dress. Yellow. Flower, tree, treehouse. Chair, seat, table, coffee table. In, on." Then: "What\'s on the table?" Wave: "Bye!"',
      tpr: 'Wave goodbye.',
      check: 'Unit 2 done! Grammar check: baby → babies; a white house / the White House; in ↔ on.'
    }
  ]);

})(window);
