(function (global) {
  'use strict';
  const EFZ = global.EFZ = global.EFZ || {};

  // ── LESSON 11: Baskets & Boxes ──────────────────────────────────────────────
  EFZ.registerSlides('L11', [
    {
      type: 'title',
      beat: 'Warm-up',
      heroArts: ['box', 'basket', 'shoebox', 'basketball', 'taxi'],
      headline: 'Baskets & Boxes',
      subline: 'Containers, put/putting, drinking, basketball, shoebox, taxi & Texas!',
      script: 'Place a pen on your table: "Hi! I’m {teacher}. Remember IN and ON? Today: PUT it in the box or basket!"',
      tpr: 'Lift pen up and set it gently into your bag or onto the desk.',
      check: 'Warm up with IN and ON from L10.'
    },
    {
      type: 'contrast',
      beat: 'Box vs. Basket',
      panels: [
        { art: 'box', cue: 'BOX', label: 'a box' },
        { art: 'basket', cue: 'BASKET', label: 'a basket' }
      ],
      script: 'Trace a square shape in the air: "This is a BOX! A box. Boxes!" Curve arms like a basket handle: "And this is a BASKET! Baskets! Put food in a basket; put shoes in a box!"',
      tpr: 'Square fingers for "box"; curved handle arc overhead for "basket".',
      check: 'Ask: "Where’s the basket? Where’s the box?"'
    },
    {
      type: 'tpr',
      beat: 'Actions: PUT / PUTTING & DRINKING',
      art: 'mashup',
      action: 'Put the pen IN your bag... Putting! Drinking!',
      say: "I put the pen in the bag. Now I'm putting it on the table! Now I'm drinking water!",
      gesture: 'Pick up your real pen/phone and place it inside your bag while narrating in real time ("I’m PUTTING the phone in the bag!"), then lift your water bottle and sip ("I’m DRINKING water!").',
      script: 'Narrate live action slowly: "Look! I PUT my pen IN the bag. I’m PUTTING my pen on the table! And now... I’m DRINKING water! Drinking!"',
      tpr: 'Students watch your hands move real items in/on bag & sip imaginary cups ("putting... drinking").',
      check: 'Pause mid-motion: "What am I doing? Putting! Drinking!"'
    },
    {
      type: 'compound',
      beat: 'Compound 1: Shoebox',
      left: 'shoe',
      leftLabel: 'shoe',
      right: 'box',
      rightLabel: 'box',
      result: 'shoebox',
      resultLabel: 'shoebox',
      script: 'Build it: "A SHOE + a BOX = a SHOEBOX! You put shoes in a shoebox!"',
      tpr: 'Tap shoe → trace square box → press R!',
      check: 'Review "shoes" (L09) + "box" (L11).'
    },
    {
      type: 'compound',
      beat: 'Compound 2: Basketball',
      left: 'basket',
      leftLabel: 'basket',
      right: 'ball',
      rightLabel: 'ball',
      result: 'basketball',
      resultLabel: 'basketball',
      script: 'Build it: "A BASKET + a BALL = a BASKETBALL! Put the ball in the basket!"',
      tpr: 'Mime dribbling a basketball and shooting a hoop!',
      check: 'Click R to reveal basketball.'
    },
    {
      type: 'intro',
      beat: 'Taxi & Texas',
      items: [
        { art: 'taxi', label: 'taxi' },
        { art: 'flag_texas', label: 'Texas' }
      ],
      script: 'Wave hand at street like hailing a cab: "Look at this yellow car! This is called a TAXI! A taxi!" Point to the lone-star flag: "And this big place in the United States is called TEXAS! Texas! One star on the flag — Texas!"',
      tpr: 'Hail a taxi with raised hand; draw a big wide circle for the state of Texas.',
      check: 'Contrast "car" vs yellow "taxi".'
    },
    {
      type: 'grid',
      beat: 'Where’s the ___?',
      prompt: 'Find the box, basket, compound, or taxi!',
      items: [
        { art: 'box', label: 'box' },
        { art: 'basket', label: 'basket' },
        { art: 'shoebox', label: 'shoebox' },
        { art: 'basketball', label: 'basketball' },
        { art: 'taxi', label: 'taxi' },
        { art: 'flag_texas', label: 'Texas' }
      ],
      script: 'Rapid comprehension check: "Where’s the shoebox? Where’s the basketball? Where’s the taxi? Where’s Texas?"',
      tpr: 'Point and mime dribbling / hailing.',
      check: 'All 9 L11 words checked.'
    },
    {
      type: 'review',
      beat: 'Lesson 11 Review',
      items: [
        { art: 'box', label: 'box / put / putting' },
        { art: 'basket', label: 'basket' },
        { art: 'shoebox', label: 'shoebox' },
        { art: 'basketball', label: 'basketball' },
        { art: 'water', label: 'drinking' },
        { art: 'taxi', label: 'taxi' },
        { art: 'flag_texas', label: 'Texas' }
      ],
      script: 'Recap: "Box, basket, shoebox, basketball, put, putting, drinking, taxi, Texas. Bye!"',
      tpr: 'Sip + dribble + wave.',
      check: '113 cumulative words!'
    }
  ]);

  // ── LESSON 12: Maya's Big News! (I'm Pregnant!) ─────────────────────────────
  EFZ.registerSlides('L12', [
    {
      type: 'title',
      beat: 'Warm-up',
      heroArts: [{ key: 'maya', pregnant: true }, 'apple', 'pizza', 'elephant'],
      headline: "Maya's Big News!",
      subline: 'He, she, it, they · Maya is pregnant! · apple, juice, pizza, eat, watch, shop, ride, elephant',
      script: 'Smile with gentle excitement: "Hi! I’m {teacher}. Today Maya has big news — AND we learn he, she, it, they, apple, pizza, juice, and elephant!"',
      tpr: 'Point gently to a boy/man ("he"), girl/woman ("she"), phone ("it"), and group ("they").',
      check: 'Set a warm, joyful tone for Maya’s cast story beat.'
    },
    {
      type: 'scene',
      beat: 'Cast Story Beat: Pregnant',
      art: 'pregnancy_announcement',
      label: "Maya says: I'm pregnant! She's pregnant!",
      script: 'Tap Maya gently on screen: "Look at Maya! Maya has a baby in there! Maya says: I’M PREGNANT! She is pregnant! She’s pregnant! Now point to Sam: Is Sam pregnant? NO! HE is not pregnant! Am I pregnant? No — I’m NOT pregnant! Maya IS pregnant!"',
      tpr: 'Cradle an imaginary round belly gently ("pregnant"), then shake head smiling at Sam ("He’s NOT pregnant!").',
      check: 'Warm, wholesome contrast makes "pregnant" + "he/she" crystal clear.'
    },
    {
      type: 'contrast',
      beat: 'Pronouns: He / She / It / They',
      panels: [
        { art: 'sam', cue: 'HE / HE’S', label: "Sam → He's a man." },
        { art: 'maya', cue: 'SHE / SHE’S', label: "Maya → She's a woman." },
        { art: 'phone', cue: 'IT / IT’S', label: "Phone → It's a phone." },
        { art: 'people', cue: 'THEY / THEY’RE', label: "People → They're people." }
      ],
      script: 'Point in turn to screen AND real classroom volunteers/objects: "Sam is a man → HE! He is Sam. He’s Sam. Maya is a woman → SHE! She’s Maya. This phone → IT! It’s a phone! Those people → THEY! They’re people!"',
      tpr: 'Tap male student ("he"), female student ("she"), desk/phone ("it"), 2+ students ("they").',
      check: 'Point to your laptop: "He, she, or it?" Point to 2 students: "It or they?"'
    },
    {
      type: 'intro',
      beat: 'Apple, Juice, Pizza & Elephant',
      items: [
        { art: 'apple', label: 'apple' },
        { art: 'juice', label: 'juice' },
        { art: 'pizza', label: 'pizza' },
        { art: 'elephant', label: 'elephant' }
      ],
      script: 'Crunch an imaginary apple: "This is an APPLE!" Drink sweet juice: "This is JUICE!" Hold a triangle slice: "This is PIZZA!" Swing arm down like a trunk: "And what big animal is this? An ELEPHANT!"',
      tpr: 'Bite crisp apple; sip juice; bite triangle pizza slice; swing arm like an elephant trunk!',
      check: 'Mime the elephant trunk and ask: "Is this a dog OR an elephant?"'
    },
    {
      type: 'compound',
      beat: 'Food & Tree Compounds',
      left: 'apple',
      leftLabel: 'apple / juice / pizza',
      right: 'box',
      rightLabel: 'tree / juice / box',
      result: 'apple_tree',
      resultLabel: 'apple tree · apple juice · juice box · pizza box · flowering',
      script: 'Cycle through the visual compound chain: "An APPLE TREE — look, it’s FLOWERING (flowers on the tree!). Apple + juice = APPLE JUICE! A JUICE BOX! And a PIZZA BOX!"',
      tpr: 'Hold box hands for juice box & flat wide box for pizza box; bloom fingers open for "flowering".',
      check: 'Point back to L10 "flower" → now "flowering"!'
    },
    {
      type: 'grid',
      beat: 'Where’s the Compound?',
      prompt: 'Find the apple tree, apple juice, juice box, or pizza box!',
      items: [
        { art: 'apple_tree', label: 'apple tree (flowering)' },
        { art: 'apple_juice', label: 'apple juice' },
        { art: 'juice_box', label: 'juice box' },
        { art: 'pizza_box', label: 'pizza box' },
        { art: 'elephant', label: 'elephant' },
        { art: 'flower', label: 'flower / flowering' }
      ],
      script: 'Prompt: "Where’s the juice box? Where’s the pizza box? Where’s apple juice? Where’s an apple tree? Look — flowers! The tree is flowering!"',
      tpr: 'Bloom hands open for flowering.',
      check: 'All 5 compounds spotted visually.'
    },
    {
      type: 'tpr',
      beat: '4 Action Verbs: Eat, Watch, Shop, Ride',
      art: { key: 'mashup', items: ['lily', 'horse'], relation: 'riding' },
      action: 'Eat! Watch! Shop! Ride!',
      say: 'Eat pizza! Watch a movie! Shop for clothes! Ride a horse or a bike!',
      gesture: '1) Chew food = EAT. 2) Hold hands like binoculars/stare at movie = WATCH. 3) Put clothes on arm & pay money = SHOP. 4) Hold horse/bike handlebars = RIDE!',
      script: 'Lead the whole class in TPR! "Eat! They’re eating pizza! Watch! We’re watching a movie! Shop! She shops for clothes! Ride! Look at Lily — she’s riding a horse! Ride a bike! Ride an elephant!"',
      tpr: 'Whole class acts out EAT, WATCH, SHOP, RIDE in rapid fun order.',
      check: 'Call out "Eat!" / "Ride!" / "Watch!" / "Shop!" in random order as students mime!'
    },
    {
      type: 'review',
      beat: 'Lesson 12 Review',
      items: [
        { art: { key: 'maya', pregnant: true }, label: 'pregnant / she / she’s' },
        { art: 'sam', label: "he / he's" },
        { art: 'phone', label: "it / it's" },
        { art: 'people', label: "they / they're" },
        { art: 'apple_tree', label: 'apple / apple tree / flowering' },
        { art: 'juice_box', label: 'juice / apple juice / juice box' },
        { art: 'pizza_box', label: 'pizza / pizza box' },
        { art: 'elephant', label: 'elephant / eat / watch / shop / ride' }
      ],
      script: 'Recap all 22 Lesson 12 words cleanly and wave goodbye!',
      tpr: 'Wave goodbye!',
      check: '135 cumulative words!'
    }
  ]);

  // ── LESSON 13: Cute Things ──────────────────────────────────────────────────
  EFZ.registerSlides('L13', [
    {
      type: 'title',
      beat: 'Warm-up',
      heroArts: ['kitten', 'puppy', 'chick', 'mother'],
      headline: 'Cute Things',
      subline: 'Cute, pretty, kitten, puppy, chicken, chick, mother, child & love!',
      script: 'Hold hands to cheeks smiling: "Aww! Hi! I’m {teacher}. Today: CUTE things, PRETTY things, baby animals, mother, child, and LOVE!"',
      tpr: 'Press hands softly to cheeks ("Aww, CUTE!") and cross hands over heart ("LOVE!").',
      check: 'Warm up with cat, dog, bird, baby from Unit 1.'
    },
    {
      type: 'contrast',
      beat: 'Mom & Baby Animals',
      panels: [
        { art: 'cat', cue: 'cat', label: 'cat → kitten' },
        { art: 'kitten', cue: 'CUTE!', label: 'kitten (baby cat)' },
        { art: 'dog', cue: 'dog', label: 'dog → puppy' },
        { art: 'puppy', cue: 'CUTE!', label: 'puppy (baby dog)' }
      ],
      script: 'Contrast parent and tiny baby: "This is a big cat. And what’s this small cat? A baby cat is called a KITTEN! Awww, so CUTE! This is a dog... and a baby dog is called a PUPPY! A cute puppy!"',
      tpr: 'Pinch small height + tilt head smiling ("Aww, cute kitten! Cute puppy!").',
      check: 'Ask: "Is a kitten a dog OR a baby cat?"'
    },
    {
      type: 'contrast',
      beat: 'Chicken & Chick + Pretty',
      panels: [
        { art: 'chicken', cue: 'chicken', label: 'chicken' },
        { art: 'chick', cue: 'baby!', label: 'chick (baby chicken)' },
        { art: 'flower', cue: 'PRETTY', label: 'pretty flower!' }
      ],
      script: 'Flap small wings: "What’s this? A CHICKEN! And a baby chicken? A CHICK! A cute little chick! Now tap the flower: This flower is PRETTY! Pretty dress, pretty flower, cute baby!"',
      tpr: 'Tilt head admiringly over open palm ("pretty!") vs cuddly hands to cheek ("cute!").',
      check: 'Point to a flower/color in class: "Pretty!"'
    },
    {
      type: 'scene',
      beat: 'Mother, Child & Love',
      art: { key: 'mashup', items: ['mother', 'heart', 'lily'], relation: 'and' },
      label: 'A mother and her child — LOVE!',
      script: 'Tap Maya holding baby Leo & Lily: "Maya is a MOTHER! And Lily is a CHILD. Baby Leo is a child. A mother and a child! Look at the heart — a mother LOVES her child! I love kittens! I love pizza! We love English!"',
      tpr: 'Cross both palms gently over your heart for "LOVE", or form a heart with your fingers.',
      check: 'Review "I love coffee / chocolate / my phone" playfully.'
    },
    {
      type: 'grid',
      beat: 'Where’s the ___?',
      prompt: 'Find the cute animal, mother, child, or pretty thing!',
      items: [
        { art: 'kitten', label: 'kitten (cute!)' },
        { art: 'puppy', label: 'puppy (cute!)' },
        { art: 'chicken', label: 'chicken' },
        { art: 'chick', label: 'chick' },
        { art: 'mother', label: 'mother' },
        { art: 'child', label: 'child' }
      ],
      script: 'Ask: "Where’s the puppy? Where’s the chick? Where’s the kitten? Where’s the chicken? Where’s the mother? Where’s the child?"',
      tpr: 'Students point and make cute/heart gestures.',
      check: 'All 9 Lesson 13 words checked.'
    },
    {
      type: 'review',
      beat: 'Lesson 13 Review',
      items: [
        { art: 'kitten', label: 'cute / kitten' },
        { art: 'flower', label: 'pretty' },
        { art: 'puppy', label: 'puppy' },
        { art: 'chicken', label: 'chicken' },
        { art: 'chick', label: 'chick' },
        { art: 'mother', label: 'mother' },
        { art: 'child', label: 'child' },
        { art: 'heart', label: 'love' }
      ],
      script: 'Recap: "Cute, pretty, kitten, puppy, chicken, chick, mother, child, love! Bye!"',
      tpr: 'Heart hands + wave!',
      check: '144 cumulative words!'
    }
  ]);

  // ── LESSON 14: What Are You Wearing? ────────────────────────────────────────
  EFZ.registerSlides('L14', [
    {
      type: 'title',
      beat: 'Warm-up',
      heroArts: ['tshirt', 'shirt', 'coat', 'hat', 'jeans'],
      headline: 'What Are You Wearing?',
      subline: 'T-shirt, shirt, coat, hat, jeans, makeup & put on vs. have on vs. wear!',
      script: 'Gesture at your own clothes: "Hi! I’m {teacher}. What are you WEARING?! Today: T-shirt, shirt, coat, hat, jeans, makeup!"',
      tpr: 'Brush hands lightly down front of your clothes ("wear").',
      check: 'Recap "clothes" (L04) and "white dress" (L10).'
    },
    {
      type: 'intro',
      beat: 'Tops & Outerwear',
      items: [
        { art: 'tshirt', label: 'T-shirt' },
        { art: 'shirt', label: 'shirt' },
        { art: 'coat', label: 'coat' }
      ],
      script: 'Point out the difference clearly: "Look! Short sleeves, shaped like a T → a T-SHIRT! Buttons and collar → a SHIRT! Heavy for cold outside → a COAT!" Point to students wearing T-shirts or shirts right in the room!',
      tpr: 'Trace a T across your chest ("T-shirt"), button down center ("shirt"), pull heavy lapels tight ("coat").',
      check: 'Point to your own top: "Am I wearing a T-shirt OR a shirt?"'
    },
    {
      type: 'intro',
      beat: 'Hat, Jeans & Makeup',
      items: [
        { art: 'hat', label: 'hat' },
        { art: 'jeans', label: 'jeans' },
        { art: { key: 'maya', makeup: true }, label: 'makeup' }
      ],
      script: 'Pat top of head: "What’s this? A HAT! A hat." Pat legs (point to denim in room if visible): "These are JEANS! Blue jeans!" Mime putting lipstick/blush on face: "And on her face — MAKEUP! Maya has on makeup!"',
      tpr: 'Place imaginary hat on head ("hat"); pat thighs ("jeans"); swipe lips/cheeks gently ("makeup").',
      check: 'Notice plural "jeans" ("these are jeans", just like "glasses" & "clothes").'
    },
    {
      type: 'contrast',
      beat: 'Put On vs. Have On vs. Wear',
      panels: [
        { art: { key: 'sam', hat: true }, cue: '1. PUT ON (action)', label: 'Sam puts on a hat.' },
        { art: { key: 'maya', glasses: true, makeup: true }, cue: '2. HAVE ON (state)', label: 'Maya has on glasses & makeup.' },
        { art: { key: 'lily', outfit: 'coat' }, cue: '3. WEAR (wearing)', label: 'Lily is wearing a coat.' }
      ],
      script: 'Demonstrate live with real pocket glasses or an imaginary jacket! Slide arms through sleeves slowly: "Look! I’m PUTTING ON a coat! Now... I HAVE ON a coat! I’m WEARING a coat! Put on (motion)... have on / wear (state)!"',
      tpr: 'Mime sliding glasses/hat onto face ("PUT ON") → freeze and point at them on your face ("HAVE ON / WEAR!").',
      check: 'Say "Put on a hat!" and have students mime putting on an invisible hat!'
    },
    {
      type: 'grid',
      beat: 'Where’s the ___?',
      prompt: 'Find the clothing item!',
      items: [
        { art: 'tshirt', label: 'T-shirt' },
        { art: 'shirt', label: 'shirt' },
        { art: 'coat', label: 'coat' },
        { art: 'hat', label: 'hat' },
        { art: 'jeans', label: 'jeans' },
        { art: 'makeup', label: 'makeup' }
      ],
      script: 'Ask: "Where’s the coat? Where are jeans? Where’s the T-shirt? Where’s the hat? Where’s makeup? Where’s the shirt?"',
      tpr: 'Students point + mime putting it on.',
      check: 'All 6 items verified.'
    },
    {
      type: 'tpr',
      beat: 'Classroom Fashion Check',
      art: 'jeans',
      action: 'What are YOU wearing today?',
      say: "I'm wearing a shirt and shoes. Are you wearing jeans? A T-shirt?",
      gesture: 'Point warmly to volunteer students’ outfits: "Look! He’s wearing a blue T-shirt! She has on glasses! Do you have on socks?"',
      script: 'Look around the room kindly: "What am I wearing? I have on a shirt, shoes, socks... What are YOU wearing? Oh, he’s wearing a T-shirt! She’s wearing jeans!"',
      tpr: 'Students touch their own shirt/T-shirt/shoes as you name them.',
      check: '100% live contextual comprehensible input.'
    },
    {
      type: 'review',
      beat: 'Lesson 14 Review',
      items: [
        { art: 'tshirt', label: 'T-shirt' },
        { art: 'shirt', label: 'shirt' },
        { art: 'coat', label: 'coat' },
        { art: 'hat', label: 'hat' },
        { art: 'jeans', label: 'jeans' },
        { art: 'makeup', label: 'makeup' },
        { art: { key: 'sam', hat: true }, label: 'put on / have on / wear' }
      ],
      script: 'Recap: "T-shirt, shirt, coat, hat, jeans, makeup, put on, have on, wear! Bye!"',
      tpr: 'Mime putting on a hat + wave.',
      check: '153 cumulative words!'
    }
  ]);

  // ── LESSON 15: So Much Chocolate! ───────────────────────────────────────────
  EFZ.registerSlides('L15', [
    {
      type: 'title',
      beat: 'Warm-up',
      heroArts: ['chocolate', 'hot_chocolate', { key: 'coffee', temp: 'hot' }, { key: 'water', temp: 'cold' }],
      headline: 'So Much Chocolate!',
      subline: 'Very, really, so, how much, hot vs. cold & hot chocolate!',
      script: 'Rub arms or fan face dramatically: "Hi! I’m {teacher}. Today: HOT, COLD, VERY MUCH, SO MUCH... CHOCOLATE!"',
      tpr: 'Fan face ("It’s hot!") then hug arms shivering ("It’s cold!").',
      check: 'Warm up with "a lot / a little" from L06.'
    },
    {
      type: 'contrast',
      beat: 'Hot vs. Cold',
      panels: [
        { art: { key: 'coffee', temp: 'hot' }, cue: 'HOT!', label: "It's hot!" },
        { art: { key: 'water', temp: 'cold' }, cue: 'COLD!', label: "It's cold!" }
      ],
      script: 'Fan your face and blow lightly on an imaginary cup: "Ooh! HOT! Coffee is hot! Fan yourself for the weather: IT’S HOT!" Now shiver and wrap arms tight: "Brrr! COLD! Water is cold! IT’S COLD! You need a coat when it’s cold!"',
      tpr: 'Fan face ("It’s hot!") vs shiver teeth-chattering ("Brrr, it’s cold!").',
      check: 'Act hot/cold silently — students point to hot or cold panel.'
    },
    {
      type: 'compound',
      beat: 'Hot + Chocolate',
      left: { key: 'sun', bg: 'warm' },
      leftLabel: 'hot',
      right: 'chocolate',
      rightLabel: 'chocolate',
      result: 'hot_chocolate',
      resultLabel: 'hot chocolate',
      script: 'Bite an imaginary square: "Mmm, CHOCOLATE! Chocolate!" Point to the steaming red mug: "Hot + chocolate = HOT CHOCOLATE! A cup of hot chocolate! When it’s cold, we love hot chocolate!"',
      tpr: 'Shiver ("It’s cold!"), then wrap hands warmly around a mug ("Hot chocolate!").',
      check: 'Click R to reveal hot chocolate.'
    },
    {
      type: 'contrast',
      beat: 'Very / Really / So / How Much',
      panels: [
        { art: 'chocolate', cue: 'A LITTLE', label: 'a little chocolate' },
        { art: { key: 'chocolate', count: 3 }, cue: 'VERY / REALLY', label: 'I love it VERY MUCH!' },
        { art: { key: 'chocolate', count: 6 }, cue: 'SO MUCH!', label: 'HOW MUCH?! SO MUCH!' }
      ],
      script: 'Build intensity visually and vocally! "Is this a little chocolate? Or HOW MUCH chocolate?! Look — SO MUCH chocolate! Very big! Really big! So big! Do you love chocolate? YES — I love chocolate VERY MUCH! So much!"',
      tpr: 'Hold out palms questioning ("How much?") → open arms huge ("SO MUCH! VERY MUCH! REALLY big!").',
      check: 'Contrast "a little hot" vs "VERY, REALLY, SO hot!"'
    },
    {
      type: 'grid',
      beat: 'Where’s the ___?',
      prompt: 'Check hot, cold, chocolate, and how much!',
      items: [
        { art: { key: 'chocolate', count: 6 }, label: 'so much chocolate!' },
        { art: 'hot_chocolate', label: 'hot chocolate' },
        { art: { key: 'coffee', temp: 'hot' }, label: "It's hot!" },
        { art: { key: 'water', temp: 'cold' }, label: "It's cold!" },
        { art: { key: 'elephant', size: 'big' }, label: 'very / really big!' },
        { art: 'chocolate', label: 'chocolate' }
      ],
      script: 'Ask: "Where’s SO MUCH chocolate? Where’s hot chocolate? Where is it COLD? Where is it HOT? Which animal is REALLY big?"',
      tpr: 'Fan / shiver / wide arms.',
      check: 'All 12 L15 words checked.'
    },
    {
      type: 'review',
      beat: 'Lesson 15 Review',
      items: [
        { art: { key: 'elephant', size: 'big' }, label: 'very / really / so' },
        { art: { key: 'chocolate', count: 6 }, label: 'how much / very much / so much' },
        { art: { key: 'coffee', temp: 'hot' }, label: "hot / It's hot" },
        { art: { key: 'water', temp: 'cold' }, label: "cold / It's cold" },
        { art: 'chocolate', label: 'chocolate' },
        { art: 'hot_chocolate', label: 'hot chocolate' }
      ],
      script: 'Recap: "Very, really, so, how much, very much, so much, hot, cold, chocolate, hot chocolate, It’s cold, It’s hot! Bye!"',
      tpr: 'Hug arms cold → warm mug → wave!',
      check: '165 cumulative words!'
    }
  ]);

  // ── LESSON 16: Rain, Snow & Ice ─────────────────────────────────────────────
  EFZ.registerSlides('L16', [
    {
      type: 'title',
      beat: 'Warm-up',
      heroArts: ['rain', 'snow', 'ice', 'ice_cream', 'snowman'],
      headline: 'Rain, Snow & Ice',
      subline: "Weather (It's raining / snowing), raincoat, snowman, snowshoes, ice cream & fishing!",
      script: 'Wiggle fingers downward like falling raindrops: "Hi! I’m {teacher}. Today: RAIN, SNOW, and ICE!"',
      tpr: 'Flutter fingers briskly downward for rain; drift palms gently side-to-side for snow.',
      check: 'Link to "It’s cold!" from Lesson 15.'
    },
    {
      type: 'contrast',
      beat: 'Rain vs. Snow vs. Ice',
      panels: [
        { art: 'rain', cue: "IT'S RAINING!", label: "rain / It's raining" },
        { art: 'snow', cue: "IT'S SNOWING!", label: "snow / It's snowing" },
        { art: 'ice', cue: 'COLD ICE!', label: 'ice' }
      ],
      script: 'Flutter fingers fast downward: "Water from up here — RAIN! Look! IT’S RAINING!" Float fingers softly down while shivering: "White and very cold — SNOW! IT’S SNOWING!" Knock knuckles on desk: "Hard, cold water — ICE!"',
      tpr: 'Fast finger drops = raining; soft drifting flakes = snowing; shiver + knock = ice.',
      check: 'Mime snowing silently — ask class: "Is it raining OR snowing?"'
    },
    {
      type: 'compound',
      beat: 'Weather Wear: Raincoat, Snowman, Snowshoes',
      left: 'rain',
      leftLabel: 'rain / snow',
      right: 'coat',
      rightLabel: 'coat / man / shoes',
      result: 'raincoat',
      resultLabel: 'raincoat · snowman · snowshoes',
      script: 'Connect 3 instant compounds! "It’s raining → you need a RAINCOAT! It’s snowing → kids make a SNOWMAN! And big shoes on snow → SNOWSHOES!"',
      tpr: 'Zip imaginary yellow raincoat; stack 3 giant snowballs into a snowman; stomp wide snowshoes!',
      check: 'See next grid for all three compounds visually.'
    },
    {
      type: 'grid',
      beat: 'Cold & Warm Treats + Weather',
      prompt: 'Find the snowman, snowshoes, raincoat, ice cream, hot dog, or iced coffee!',
      items: [
        { art: 'raincoat', label: 'raincoat' },
        { art: 'snowman', label: 'snowman' },
        { art: 'snowshoes', label: 'snowshoes' },
        { art: 'ice_cream', label: 'ice cream' },
        { art: 'iced_coffee', label: 'iced coffee' },
        { art: 'ice_water', label: 'ice water' }
      ],
      script: 'Introduce the cold compounds happily: "ICE CREAM! Very cold, sweet! ICED COFFEE — cold coffee with ice! ICE WATER — water with ice! And in food: a HOT DOG!"',
      tpr: 'Lick imaginary ice cream cone; rattle imaginary ice cubes in cup.',
      check: 'Note "iced coffee" vs "ice water" vs "ice cream" naturally.'
    },
    {
      type: 'contrast',
      beat: 'Hot Dog + Fishing vs. Ice Fishing',
      panels: [
        { art: 'hot_dog', cue: 'NOT a dog!', label: 'hot dog (food!)' },
        { art: 'fishing', cue: 'FISHING', label: 'fishing' },
        { art: 'ice_fishing', cue: 'ICE FISHING', label: 'ice fishing' }
      ],
      script: 'Smile at the funny name: "Is a HOT DOG an animal?! NO! It’s food! Haha, it’s called a hot dog!" Cast an imaginary fishing line: "Look at Grandpa Tom: he’s FISHING! And on cold ice with a hole in the ice → ICE FISHING!"',
      tpr: 'Cast fishing rod overhead ("fishing!") then shiver while casting ("ice fishing!").',
      check: 'Check comprehension: "Is a hot dog a cute puppy? No, it’s food!"'
    },
    {
      type: 'review',
      beat: 'Lesson 16 Review',
      items: [
        { art: 'rain', label: "rain / It's raining" },
        { art: 'snow', label: "snow / It's snowing" },
        { art: 'ice', label: 'ice' },
        { art: 'raincoat', label: 'raincoat' },
        { art: 'snowman', label: 'snowman' },
        { art: 'snowshoes', label: 'snowshoes' },
        { art: 'hot_dog', label: 'hot dog' },
        { art: 'ice_cream', label: 'ice cream' },
        { art: 'iced_coffee', label: 'iced coffee' },
        { art: 'ice_water', label: 'ice water' },
        { art: 'fishing', label: 'fishing' },
        { art: 'ice_fishing', label: 'ice fishing' }
      ],
      script: 'Recap all 14 new words: "Rain, snow, ice, It’s raining, It’s snowing, raincoat, snowman, snowshoes, hot dog, ice cream, iced coffee, ice water, fishing, ice fishing! Bye!"',
      tpr: 'Cast fishing pole + wave goodbye.',
      check: 'Unit 3 complete (~179 cumulative words)!'
    }
  ]);
})(window);
