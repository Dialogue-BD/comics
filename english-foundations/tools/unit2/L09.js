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
        { art: 'cow_milk', label: "What's this? This is milk. Milk. Milk." },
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
