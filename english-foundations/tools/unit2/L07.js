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
