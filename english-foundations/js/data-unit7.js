(function (global) {
  'use strict';
  const EFZ = global.EFZ = global.EFZ || {};

  // ── LESSON 33: Inside, Outside, Up & Down ───────────────────────────────────
  EFZ.registerSlides('L33', [
    {
      type: 'title',
      beat: 'Warm-up',
      heroArts: [{ key: 'inside_vs_outside', mode: 'inside' }, { key: 'inside_vs_outside', mode: 'outside' }, { key: 'up_vs_down', mode: 'up' }, 'jeep'],
      headline: 'Inside, Outside, Up & Down',
      subline: 'Out, up, down, inside, outside, go in/out/up/down, eat in/out/up, drink up & jeep!',
      script: 'Point up at ceiling then down at floor: "Hi! UP... DOWN! Inside... outside! Today we move and eat in, eat out, eat up, and drink up!"',
      tpr: 'Stand tall on tiptoes ("UP!"), crouch slightly ("DOWN!"), point at room vs window ("INSIDE / OUTSIDE!").',
      check: 'Recap "in" (L10) and "go" (L30).'
    },
    {
      type: 'contrast',
      beat: 'Inside / Outside & Go In / Go Out',
      panels: [
        { art: { key: 'inside_vs_outside', mode: 'inside' }, cue: 'IN / INSIDE', label: 'Maya is INSIDE the house. Go in!' },
        { art: { key: 'inside_vs_outside', mode: 'outside' }, cue: 'OUT / OUTSIDE', label: 'Sam is OUTSIDE the house. Go out!' }
      ],
      script: 'Point right around your classroom walls: "We are INSIDE the school! Maya is INSIDE the house! Step one foot toward the door: Sam is OUTSIDE! OUT! Go IN the house... go OUT of the house!"',
      tpr: 'Tuck pen inside bag ("IN / INSIDE") vs pull pen out outside bag ("OUT / OUTSIDE").',
      check: 'Point to the open doorway: "Is outside in there or out there?"'
    },
    {
      type: 'contrast',
      beat: 'Up / Down & Go Up / Go Down',
      panels: [
        { art: { key: 'up_vs_down', mode: 'up' }, cue: 'UP · GO UP ⬆️', label: 'up / go up' },
        { art: { key: 'up_vs_down', mode: 'down' }, cue: 'DOWN · GO DOWN ⬇️', label: 'down / go down' },
        { art: 'jeep', cue: 'JEEP', label: 'jeep' }
      ],
      script: 'Stand up from your chair smoothly: "UP! Stand UP! Climb stairs: GO UP!" Sit back down smoothly: "DOWN! Sit DOWN! Go DOWN!" Tap the rugged green vehicle: "And what car is this? A JEEP! Drive a jeep up the hill and down!"',
      tpr: 'Whole class stands UP ("Go up!") and sits DOWN ("Go down!") 2 times — pure TPR gold!',
      check: 'Check "jeep" vs "car" vs "truck".'
    },
    {
      type: 'contrast',
      beat: 'Eat In vs. Eat Out · Eat Up vs. Drink Up',
      panels: [
        { art: { key: 'eat_in_vs_out', mode: 'in' }, cue: 'EAT IN (home)', label: 'eating in = eating at home' },
        { art: { key: 'eat_in_vs_out', mode: 'out' }, cue: 'EAT OUT (restaurant)', label: 'eating out = eating at a restaurant' },
        { art: 'food', cue: 'EAT UP · DRINK UP', label: 'eat it all · drink it all!' }
      ],
      script: 'Teach the contrast clearly! "Eating AT HOME → EAT IN! Eating IN! Eating AT A RESTAURANT → EAT OUT! Eating OUT! And Mom says to Lily: EAT UP! Eat it all — nothing left! DRINK UP! Drink ALL your milk/water!"',
      tpr: 'Roof peak + eat ("eat in"); point to restaurant/outside + eat ("eat out"); scoop plate clean ("eat up!"); tilt glass all the way empty ("drink up!").',
      check: 'Ask: "Does eating out mean eating in your garden, or eating at a restaurant? At a restaurant!"'
    },
    {
      type: 'tpr',
      beat: 'TPR: Stand Up, Sit Down, Go In, Go Out!',
      art: { key: 'up_vs_down', mode: 'up' },
      action: 'Stand UP · Sit DOWN · Pen IN bag · Pen OUT!',
      say: 'Stand up! Sit down! Put the pen inside! Take it outside!',
      gesture: 'Teacher leads fast commands: "Go UP!" (stand) → "Go DOWN!" (sit) → "Put pen INSIDE your book!" → "Take it OUTSIDE!" → "Eat up! Drink up!"',
      script: 'Run a lively 30-second TPR round: "Stand UP! Sit DOWN! Pen INSIDE! Pen OUT! Eat up! Drink up! Good job!"',
      tpr: 'Whole class acts every spatial direction in real time.',
      check: '100% physical check of up/down/in/out.'
    },
    {
      type: 'grid',
      beat: 'Where’s the ___?',
      prompt: 'Find inside, outside, up, down, eat in, or eat out!',
      items: [
        { art: { key: 'inside_vs_outside', mode: 'inside' }, label: 'inside / go in' },
        { art: { key: 'inside_vs_outside', mode: 'outside' }, label: 'outside / go out' },
        { art: { key: 'up_vs_down', mode: 'up' }, label: 'up / go up' },
        { art: { key: 'up_vs_down', mode: 'down' }, label: 'down / go down' },
        { art: { key: 'eat_in_vs_out', mode: 'out' }, label: 'eat out' },
        { art: 'jeep', label: 'jeep' }
      ],
      script: 'Check every visual card briskly before closing L33!',
      tpr: 'Students point before tile highlight.',
      check: 'All 14 words checked.'
    },
    {
      type: 'review',
      beat: 'Lesson 33 Review',
      items: [
        { art: { key: 'inside_vs_outside', mode: 'inside' }, label: 'inside / go in' },
        { art: { key: 'inside_vs_outside', mode: 'outside' }, label: 'out / outside / go out' },
        { art: { key: 'up_vs_down', mode: 'up' }, label: 'up / go up' },
        { art: { key: 'up_vs_down', mode: 'down' }, label: 'down / go down' },
        { art: { key: 'eat_in_vs_out', mode: 'in' }, label: 'eat in' },
        { art: { key: 'eat_in_vs_out', mode: 'out' }, label: 'eat out' },
        { art: 'food', label: 'eat up / drink up' },
        { art: 'jeep', label: 'jeep' }
      ],
      script: 'Recap all 14 words cleanly: "Out, up, down, inside, outside, go up, go down, go out, go in, eat out, eat in, eat up, drink up, jeep! Bye!"',
      tpr: 'Up → down → drink up → wave!',
      check: '477 cumulative words!'
    }
  ]);

  // ── LESSON 34: Stuff & Garbage ──────────────────────────────────────────────
  EFZ.registerSlides('L34', [
    {
      type: 'title',
      beat: 'Warm-up',
      heroArts: ['stuff', 'trash', 'maya', 'sam'],
      headline: 'Stuff & Garbage',
      subline: 'Object pronouns (her, him, us, them), either, neither, stuff, trash & garbage!',
      script: 'Point to your own bag of everyday things and the classroom trash bin: "Hi! Today: STUFF, TRASH, GARBAGE — and HER, HIM, US, THEM, EITHER, NEITHER!"',
      tpr: 'Gesture to a bag full of items ("stuff!") vs toss crumbled paper toward trash bin ("trash / garbage!").',
      check: 'Links "he/she/we/they" (subject) → "him/her/us/them" (object).'
    },
    {
      type: 'matrix',
      beat: 'Object Pronouns: Him, Her, Us, Them',
      alwaysShowText: true,
      heading: 'I see ___ / Look at ___ / For ___',
      headers: ['Before Verb', 'After Verb (Object)', 'Classroom Example'],
      rows: [
        [{ art: 'sam', text: 'he (Sam)' }, 'HIM', 'Look at Sam → I see HIM!'],
        [{ art: 'maya', text: 'she (Maya)' }, 'HER', 'Look at Maya → I see HER!'],
        [{ art: 'people', text: 'we (all of us)' }, 'US', 'Maya sees US! For US!'],
        [{ art: 'kids', text: 'they (kids)' }, 'THEM', 'I see Lily & Leo → I see THEM!']
      ],
      script: 'Point dynamically around the room! "Sam is here: I see HIM! Speak to HIM! Maya is here: I see HER! Look at HER! We are here: Look at US! Teach US! And those students / those kids: I see THEM! Talk to THEM!"',
      tpr: 'Two fingers from eyes ("I see...") pointing directly to a boy ("HIM"), girl ("HER"), group loop ("US"), two students ("THEM").',
      check: 'Say: "Look at me — do you see he or HIM? Do you see she or HER?"'
    },
    {
      type: 'contrast',
      beat: 'Stuff vs. Trash / Garbage',
      panels: [
        { art: 'stuff', cue: 'STUFF (things)', label: 'stuff (my things / stuff in a bag)' },
        { art: 'trash', cue: 'TRASH / GARBAGE 🗑️', label: 'trash / garbage (old/bad things)' }
      ],
      script: 'Point to pens, phone, keys, book on your desk: "What are ALL these things together? STUFF! Look at all my stuff! Stuff in my bag! Now drop an imaginary old wrapper into the classroom trash bin: And bad/old stuff we throw out → TRASH! Or GARBAGE! Put trash in the garbage!"',
      tpr: 'Gather good items close ("my stuff") vs pinch nose & drop into bin ("trash / garbage!").',
      check: 'Point to your phone & laptop: "Is this garbage OR stuff?"'
    },
    {
      type: 'contrast',
      beat: 'Either vs. Neither',
      panels: [
        { art: { key: 'tea', badge: 'real' }, cue: 'EITHER (this OR that ✓)', label: 'Tea or coffee? EITHER one is good!' },
        { art: { key: 'trash', crossed: true }, cue: 'NEITHER (NOT A, NOT B ✗)', label: 'Not this, not that → NEITHER!' }
      ],
      script: 'Model clearly with coffee vs tea! "Do you want coffee OR tea? Oh — I like coffee AND tea! EITHER one! Either is good! Now make a sour face at two yucky/bad options: Do I want hot dog ice cream or trash? NO! Not this, not that — NEITHER! Me NEITHER!"',
      tpr: 'Open palms alternating happily ("EITHER one!") vs shaking head + crossing both palms flat down ("NEITHER!").',
      check: 'Offer left hand pen or right hand pen: "Either!" Offer empty/bad vs bad: "Neither!"'
    },
    {
      type: 'tpr',
      beat: 'Classroom Pronoun Game',
      art: 'people',
      action: 'Point to HIM, HER, US, or THEM!',
      say: 'I see him! I see her! Look at us! Look at them!',
      gesture: 'Teacher taps eyes ("I see...") and names a person in class or on the screen: class points together toward him, her, us (self+class loop), or them!',
      script: 'Practice live around the room: "Where is Sam? Look at HIM! Where is Maya? Look at HER! Where are our pens and books? All our STUFF!"',
      tpr: 'Whole class points cleanly without speaking required.',
      check: 'Confirms object pronouns + stuff/garbage.'
    },
    {
      type: 'grid',
      beat: 'Where’s the ___?',
      prompt: 'Find her, him, us, them, stuff, or trash/garbage!',
      items: [
        { art: 'maya', label: 'her (Maya)' },
        { art: 'sam', label: 'him (Sam)' },
        { art: 'people', label: 'us' },
        { art: 'kids', label: 'them' },
        { art: 'stuff', label: 'stuff' },
        { art: 'trash', label: 'trash / garbage' }
      ],
      script: 'Check every tile: "Look at HER! Look at HIM! Where’s the TRASH / GARBAGE? Where’s all the STUFF?"',
      tpr: 'Students point before tile highlight.',
      check: 'All 9 L34 words checked.'
    },
    {
      type: 'review',
      beat: 'Lesson 34 Review',
      items: [
        { art: 'maya', label: 'her' },
        { art: 'sam', label: 'him' },
        { art: 'people', label: 'us' },
        { art: 'kids', label: 'them' },
        { art: 'tea', label: 'either' },
        { art: { key: 'apple', crossed: true }, label: 'neither' },
        { art: 'stuff', label: 'stuff' },
        { art: 'trash', label: 'trash / garbage' }
      ],
      script: 'Recap: "Her, him, us, them, either, neither, stuff, trash, garbage! Bye!"',
      tpr: 'Point him/her/us/them + wave.',
      check: '486 cumulative words!'
    }
  ]);

  // ── LESSON 34.1: Fruits, Veggies & Hamburgers ───────────────────────────────
  EFZ.registerSlides('L34.1', [
    {
      type: 'title',
      beat: '7-in-7 Foods',
      heroArts: ['bread', 'rice', 'fruit', 'vegetables', 'cheeseburger'],
      headline: 'Fruits, Veggies & Hamburgers',
      subline: 'Bread, rice, fruit, vegetables/veggies, cheese, cakes, burgers, sandwich & vegetarian!',
      script: 'Rub tummy smiling: "Hi! Today: ALL kinds of FOOD! Bread, rice, fruit, veggies, cheese, cakes, burgers, and vegetarian!"',
      tpr: 'Rub stomach warmly ("Mmm, food!").',
      check: 'Recap apple, pizza, egg, hot dog, ice cream.'
    },
    {
      type: 'intro',
      beat: 'Staple Foods: Bread, Rice & Cheese',
      items: [
        { art: 'bread', label: 'bread' },
        { art: 'rice', label: 'rice' },
        { art: 'cheese', label: 'cheese' }
      ],
      script: 'Teach each food vividly: "BREAD! You make a sandwich with bread! RICE! Little white rice in a bowl! And yellow CHEESE! Mice love cheese!"',
      tpr: 'Slice bread; scoop rice bowl; nibble cheese.',
      check: 'Connect "cheese" back to L37 mouse!'
    },
    {
      type: 'intro',
      beat: 'Fresh Produce: Fruit & Vegetables / Veggies',
      items: [
        { art: 'fruit', label: 'fruit' },
        { art: 'vegetables', label: 'vegetables / veggies' }
      ],
      script: 'Show sweet fruit vs crisp veggies: "FRUIT — apples, oranges, sweet fruit! VEGETABLES — or short: VEGGIES! Green veggies, carrots! Fruit and veggies are very good for you!"',
      tpr: 'Crunch a crisp veggie; peel an orange fruit.',
      check: 'Ask: "Is an apple fruit OR a vegetable? Fruit!"'
    },
    {
      type: 'contrast',
      beat: 'Burgers, Sandwich & Vegetarian',
      panels: [
        { art: 'hamburger', cue: 'HAMBURGER / BURGER', label: 'hamburger / burger' },
        { art: 'cheeseburger', cue: 'CHEESEBURGER', label: 'cheeseburger (with cheese!)' },
        { art: 'sandwich', cue: 'SANDWICH', label: 'sandwich' },
        { art: 'vegetables', cue: 'VEGETARIAN', label: 'vegetarian (no meat — veggies & fruit!)' }
      ],
      script: 'Build the burgers! "Meat in bread → a HAMBURGER, or BURGER! Burger + cheese → a CHEESEBURGER! Food between two pieces of bread → a SANDWICH! And a person who eats NO animal meat — only fruit, veggies, rice, bread, cheese → a VEGETARIAN!"',
      tpr: 'Hold tall two-handed burger bite; cross arms at meat & point happily to veggies ("vegetarian!").',
      check: 'Ask: "Does a vegetarian eat a hamburger? No! Veggies and fruit!"'
    },
    {
      type: 'grid',
      beat: 'Cake Shop! (5 Cakes)',
      prompt: 'Find cake, cheesecake, cupcake, rice cake, or fruitcake!',
      items: [
        { art: 'cake', label: 'cake' },
        { art: 'cheesecake', label: 'cheesecake' },
        { art: 'cupcake', label: 'cupcake' },
        { art: 'rice_cake', label: 'rice cake' },
        { art: 'fruitcake', label: 'fruitcake' },
        { art: 'sandwich', label: 'sandwich' }
      ],
      script: 'Show how 1 word makes 5 cakes! "Big sweet birthday CAKE! Cake with cheese → CHEESECAKE! Small cake in a little cup → CUPCAKE! Crispy puffed rice → RICE CAKE! Cake with lots of fruit inside → FRUITCAKE!"',
      tpr: 'Blow candles on cake; pinch tiny cupcake.',
      check: 'All 16 Lesson 34.1 food words checked!'
    },
    {
      type: 'review',
      beat: 'Foods Review',
      items: [
        { art: 'bread', label: 'bread' },
        { art: 'rice', label: 'rice' },
        { art: 'fruit', label: 'fruit' },
        { art: 'vegetables', label: 'vegetables / veggies / vegetarian' },
        { art: 'cheese', label: 'cheese' },
        { art: 'cheeseburger', label: 'hamburger / burger / cheeseburger' },
        { art: 'sandwich', label: 'sandwich' },
        { art: 'cheesecake', label: 'cake / cheesecake / cupcake / rice cake / fruitcake' }
      ],
      script: 'Recap all 16 words warmly and wave goodbye!',
      tpr: 'Rub belly + wave!',
      check: '502 cumulative words!'
    }
  ]);

  // ── LESSON 35: Give & Take ──────────────────────────────────────────────────
  EFZ.registerSlides('L35', [
    {
      type: 'title',
      beat: 'Warm-up',
      heroArts: ['gift', 'birthday', { key: 'give_and_take', mode: 'give' }, 'birth_celebration'],
      headline: 'Give & Take',
      subline: 'Gift, present, birthday, give, take, takeout food, give/take a ride & Maya gives birth!',
      script: 'Hand a pen gently toward a student: "Hi! GIVE! Now take it back: TAKE! Today: GIFT, PRESENT, BIRTHDAY, GIVE, TAKE, and baby Leo arrives!"',
      tpr: 'Extend object outward ("GIVE") → pull object gently back toward chest ("TAKE").',
      check: 'Ties back to L12 Maya’s pregnancy!'
    },
    {
      type: 'contrast',
      beat: 'Give vs. Take · Gift / Present & Birthday',
      panels: [
        { art: { key: 'give_and_take', mode: 'give' }, cue: 'GIVE →', label: 'Sam GIVES a gift / present to Lily!' },
        { art: { key: 'give_and_take', mode: 'take' }, cue: '← TAKE', label: 'Lily TAKES the gift / present!' },
        { art: 'birthday', cue: 'BIRTHDAY 🎂', label: 'Happy birthday!' }
      ],
      script: 'Use a real pen/book right in class! Hand it to a volunteer: "I GIVE my pen to you! You TAKE it! Now look at Sam and Lily: Sam gives a GIFT — or a PRESENT — to Lily! Why? It’s Lily’s BIRTHDAY! Happy birthday! We give gifts and presents on a birthday!"',
      tpr: 'Pass pen out ("GIVE") → student receives ("TAKE") → blow out birthday candles ("BIRTHDAY!").',
      check: 'Clarify "gift" = "present" (two words, same thing!).'
    },
    {
      type: 'scene',
      beat: 'Cast Story Beat: Maya Gives Birth!',
      art: 'birth_celebration',
      label: 'Maya gives birth to baby Leo!',
      script: 'Smile with warmth and joy! "Remember Lesson 12? Maya was pregnant! Now look — Baby Leo is HERE! Maya GIVES BIRTH! Give birth! A baby is born! Look at Sam and Maya — they love baby Leo so much!"',
      tpr: 'Cradle newborn gently in both arms with a big warm smile ("give birth — baby Leo is here!").',
      check: 'Completes the L12 → L35 story arc cleanly.'
    },
    {
      type: 'contrast',
      beat: 'Take Out / Takeout Food & Give / Take a Ride',
      panels: [
        { art: 'takeout', cue: 'TAKE OUT / TAKEOUT FOOD', label: 'take out / takeout food' },
        { art: 'give_a_ride', cue: 'GIVE A RIDE · TAKE A RIDE', label: 'Sam gives a ride; Lily takes a ride!' }
      ],
      script: 'Contrast two super common phrases! "Go to a restaurant, buy food in a bag, and TAKE it OUT to eat at home → TAKE OUT! TAKEOUT FOOD! And look at Sam’s car: Sam drives Lily to school — Sam GIVES Lily A RIDE! And Lily TAKES A RIDE in Sam’s car!"',
      tpr: 'Lift takeout bag out ("take out food"); steer wheel ("give a ride") vs sit happily in passenger seat ("take a ride").',
      check: 'Also mention softly: "am, is, are come from TO BE / BEING."'
    },
    {
      type: 'tpr',
      beat: 'TPR: Live Give & Take Pass!',
      art: 'gift',
      action: 'Give your pen to a friend → Take it back!',
      say: 'I give a gift to you! You take the gift! Thank you!',
      gesture: 'Teacher hands a pen/book to a student ("I GIVE it to you!") and receives it back ("I TAKE it!"). Two students mirror passing a pencil back and forth.',
      script: 'Practice live: "Give! Take! Give me the pen... now take the pen! Who wants takeout food? Me!"',
      tpr: 'Students pass real pencils/books gently ("give → take").',
      check: 'Instant hands-on comprehension check.'
    },
    {
      type: 'grid',
      beat: 'Where’s the ___?',
      prompt: 'Find gift, birthday, takeout food, give a ride, or give birth!',
      items: [
        { art: 'gift', label: 'gift / present' },
        { art: 'birthday', label: 'birthday' },
        { art: 'takeout', label: 'take out / takeout food' },
        { art: 'give_a_ride', label: 'give a ride / take a ride' },
        { art: 'birth_celebration', label: 'give birth (baby Leo!)' },
        { art: { key: 'give_and_take', mode: 'give' }, label: 'give & take' }
      ],
      script: 'Check every expression: "Where’s takeout food? Where’s a birthday? Where does Maya give birth? Where’s Sam giving Lily a ride?"',
      tpr: 'Students point before tile highlight.',
      check: 'All 10 Lesson 35 words confirmed.'
    },
    {
      type: 'review',
      beat: 'Lesson 35 Review',
      items: [
        { art: 'gift', label: 'gift / present' },
        { art: 'birthday', label: 'birthday' },
        { art: { key: 'give_and_take', mode: 'give' }, label: 'give' },
        { art: { key: 'give_and_take', mode: 'take' }, label: 'take' },
        { art: 'birth_celebration', label: 'give birth' },
        { art: 'takeout', label: 'take out / takeout food' },
        { art: 'give_a_ride', label: 'give a ride / take a ride' }
      ],
      script: 'Recap all 10 Lesson 35 words: "Gift, present, birthday, give, take, give birth, take out, takeout food, take a ride, give a ride! Bye!"',
      tpr: 'Pass gift outward + pull back + wave!',
      check: '512 cumulative words!'
    }
  ]);

  // ── LESSON 36: I Want to Take a Picture! ────────────────────────────────────
  EFZ.registerSlides('L36', [
    {
      type: 'title',
      beat: 'Warm-up',
      heroArts: ['camera', 'selfie', 'photographer', 'picture'],
      headline: 'I Want to Take a Picture!',
      subline: 'Picture, selfie, photographer, camera, take a picture, take a photo & WANT!',
      script: 'Hold up your phone like snapping a photo: "Hi! Look at my phone CAMERA! I WANT to take a picture! Today: picture, selfie, photographer, camera, and WANT!"',
      tpr: 'Frame camera rectangle with thumbs & fingers and press shutter ("*click!*").',
      check: 'Links "photo" (L02) and "take" (L35) → "take a photo / take a picture"!'
    },
    {
      type: 'intro',
      beat: 'Camera & Photographer',
      items: [
        { art: 'camera', label: 'camera' },
        { art: 'photographer', label: 'photographer' }
      ],
      script: 'Snap imaginary camera clicks! "This is a CAMERA! A person who takes pictures with a camera → a PHOTOGRAPHER! Look at Sam taking photos with his camera!"',
      tpr: 'Hold imaginary camera up to eye and press click button twice.',
      check: 'Compare "phone camera" vs big "camera".'
    },
    {
      type: 'intro',
      beat: 'Take a Picture / Take a Photo & Selfie',
      items: [
        { art: 'picture', label: 'picture · take a picture / photo' },
        { art: 'selfie', label: 'selfie' }
      ],
      script: 'Hold up your phone: "Remember photo? Photo or PICTURE! You TAKE A PICTURE — or TAKE A PHOTO! And when Maya turns her phone around and takes a picture of HERSELF → a SELFIE!"',
      tpr: 'Hold phone out at arm’s length smiling & snap ("SELFIE!").',
      check: 'Students mime taking a selfie!'
    },
    {
      type: 'contrast',
      beat: 'The Verb WANT (and WANT SOMEONE TO)',
      panels: [
        { art: { key: 'mashup', items: ['lily', 'ice_cream'], relation: 'and', bubble: 'I want ice cream!' }, cue: 'I WANT...', label: 'Lily wants ice cream!' },
        { art: { key: 'mashup', items: ['maya', 'camera', 'rosa'], relation: 'and', bubble: 'Want you here!' }, cue: 'I WANT YOU TO...', label: 'Maya wants Sam & Grandma Rosa to be at the birth!' }
      ],
      script: 'Reach both hands earnestly toward something good: "WANT! I WANT coffee! Lily WANTS ice cream! I WANT TO take a picture! Do you WANT to see this? Look at Maya: Maya WANTS her husband and mom to be with baby Leo! And for things we don’t like: I DON’T WANT that!"',
      tpr: 'Pull open hands warmly toward chest ("I WANT!") vs push gently away ("I DON’T want!").',
      check: 'Hold out a chocolate / pen: "Who WANTS this? I want it!"'
    },
    {
      type: 'grid',
      beat: 'Where’s the ___?',
      prompt: 'Find camera, photographer, selfie, picture, or want!',
      items: [
        { art: 'camera', label: 'camera' },
        { art: 'photographer', label: 'photographer' },
        { art: 'selfie', label: 'selfie' },
        { art: 'picture', label: 'picture / take a picture / take a photo' },
        { art: 'popcorn', label: 'want popcorn!' },
        { art: 'birth_celebration', label: 'Maya wants them here!' }
      ],
      script: 'Run a natural comprehension check: "Where’s the photographer? Where’s the selfie? Where’s the camera? Who wants popcorn while watching a movie?"',
      tpr: 'Snap photo + reach hands for "want".',
      check: 'All 7 Lesson 36 words verified.'
    },
    {
      type: 'tpr',
      beat: 'TPR: Pose for a Class Photo / Selfie!',
      art: 'selfie',
      action: 'Teacher holds phone: "I want to take a selfie! Smile!"',
      say: "I want to take a picture! Do you want to see? Yes, I want to see!",
      gesture: 'Hold your real phone (screen-side or back-side) and pretend to snap a photo ("One, two, three — smile!"). Students wave and smile!',
      script: 'Have fun together: "I WANT to take a picture of our class! Wait — I DON’T want you to see this... haha, do you WANT to see it?!"',
      tpr: 'Everyone poses happily for an imaginary class selfie!',
      check: 'Playful closing wrapping up Lesson 36!'
    },
    {
      type: 'review',
      beat: 'Lesson 36 Review',
      items: [
        { art: 'picture', label: 'picture / take a picture / take a photo' },
        { art: 'selfie', label: 'selfie' },
        { art: 'photographer', label: 'photographer' },
        { art: 'camera', label: 'camera' },
        { art: 'ice_cream', label: 'want' }
      ],
      script: 'Recap: "Picture, selfie, photographer, camera, take a picture, take a photo, want! Bye guys, see you!"',
      tpr: 'Snap selfie + wave!',
      check: 'Unit 7 complete (~519 cumulative words)!'
    }
  ]);
})(window);
