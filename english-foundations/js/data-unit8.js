(function (global) {
  'use strict';
  const EFZ = global.EFZ = global.EFZ || {};

  // ── LESSON 37: Something for Everyone! ──────────────────────────────────────
  EFZ.registerSlides('L37', [
    {
      type: 'title',
      beat: 'Warm-up',
      heroArts: ['box', 'people', 'mouse', 'gift'],
      headline: 'Something for Everyone!',
      subline: 'The 4×4 matrix (some-/any-/every-/no- + thing, one/body, where) & mouse!',
      script: 'Hold a pen hidden behind your back or inside your bag: "Hi! I have SOMETHING in my bag! What is it? Something! Everyone, look!"',
      tpr: 'Hide one pen/coin inside closed fist ("SOMETHING!") then open empty palm ("NOTHING!").',
      check: 'Recap "some / any / all / no / thing / person / where".'
    },
    {
      type: 'contrast',
      beat: 'Something vs. Anything vs. Everything vs. Nothing',
      panels: [
        { art: 'gift', cue: 'SOMETHING (+)', label: 'There is something in the box.' },
        { art: 'question', cue: 'ANYTHING (? / −)', label: "Do you have anything? I don't have anything!" },
        { art: 'stuff', cue: 'EVERYTHING (all)', label: 'Everything is here!' },
        { art: { key: 'box', crossed: true }, cue: 'NOTHING (0)', label: 'Nothing in the box!' }
      ],
      script: 'Show 4 boxes live using your bag/pocket! Put a pen in bag: "I have SOMETHING in my bag!" Hold out open empty hands shrugging: "Do you see ANYTHING? No, I don’t have ANYTHING! There is NOTHING here!" Scoop all items on desk: "Look — EVERYTHING! Every single thing!"',
      tpr: 'Closed mysterious hand ("something") → questioning shrug ("anything?") → huge all-scoop ("everything!") → empty open flat palms ("nothing!").',
      check: 'Ask: "What’s inside an empty hand? NOTHING!"'
    },
    {
      type: 'contrast',
      beat: 'Someone / Somebody · Anyone / Anybody · Everyone / Everybody · No One / Nobody',
      panels: [
        { art: 'person', cue: 'SOMEONE / SOMEBODY', label: 'someone = somebody (1 person)' },
        { art: 'people', cue: 'EVERYONE / EVERYBODY', label: 'everyone = everybody (all people)' },
        { art: { key: 'person', crossed: true }, cue: 'NO ONE / NOBODY · ANYONE / ANYBODY', label: 'no one = nobody · anyone = anybody' }
      ],
      script: 'Point warmly around the room! "If one person comes in → SOMEONE, or SOMEBODY! Same thing! Every person in this class → EVERYONE, or EVERYBODY! Hello, everybody! Does ANYONE or ANYBODY want chocolate? Everyone! And in an empty house → NO ONE! NOBODY is here!"',
      tpr: 'Point to 1 door knock ("someone / somebody") → sweep all classmates ("everyone / everybody!") → shrug at empty corner ("no one / nobody").',
      check: 'Reassure students: -one and -body mean the exact same thing!'
    },
    {
      type: 'matrix',
      beat: 'Complete 4×4 Indefinite Matrix + Where',
      alwaysShowText: true,
      heading: 'Some- / Any- / Every- / No- × Thing / One / Body / Where',
      headers: ['Prefix', 'Thing', 'Person (-one / -body)', 'Place (-where)'],
      rows: [
        [{ art: 'gift', text: 'SOME- (+)' }, 'something', 'someone · somebody', 'somewhere'],
        [{ art: 'question', text: 'ANY- (? / −)' }, 'anything', 'anyone · anybody', 'anywhere'],
        [{ art: 'stuff', text: 'EVERY- (all)' }, 'everything', 'everyone · everybody', 'everywhere'],
        [{ art: { key: 'box', crossed: true }, text: 'NO- (0)' }, 'nothing', 'no one · nobody', 'nowhere']
      ],
      script: 'Tap across column 4 ("WHERE"): "One place we don’t know → SOMEWHERE! Anywhere → ANYWHERE! All places → EVERYWHERE! Look — cats are everywhere! Zero places → NOWHERE!" Walk slowly down every cell so the whole pattern clicks visually!',
      tpr: 'Visor-hand searching ("where?") across each row.',
      check: 'Point to any random cell and give a live 1-sentence example ("Is there a mouse somewhere?").'
    },
    {
      type: 'grid',
      beat: 'Where Is Someone / Everything / Nothing?',
      prompt: 'Match the scene to something, everyone, nothing, or anywhere!',
      items: [
        { art: 'gift', label: 'something in the box' },
        { art: 'people', label: 'everyone / everybody' },
        { art: { key: 'box', crossed: true }, label: 'nothing here!' },
        { art: 'world', label: 'everywhere!' },
        { art: 'person', label: 'someone / somebody' },
        { art: 'mouse', label: 'a mouse somewhere!' }
      ],
      script: 'Run a fast comprehension check: "Where is EVERYONE? Where is NOTHING? Where is SOMETHING? Where is a mouse SOMEWHERE?"',
      tpr: 'Students point before you click each tile.',
      check: 'Reinforces all 4 prefix groups visually.'
    },
    {
      type: 'scene',
      beat: 'The Mouse Story!',
      art: { key: 'mashup', items: ['mouse', 'cheese', 'house'], relation: 'and' },
      label: 'A little mouse in the house... Is there a mouse somewhere?',
      script: 'Point playfully to the tiny gray animal: "What’s THIS little animal?! Not a rat, not a cat — a MOUSE! Look! Is there a mouse SOMEWHERE in the house? Is there anything for the mouse to eat? Yes — cheese! Every mouse loves cheese!"',
      tpr: 'Pinch tiny whiskers near nose ("squeak, squeak — a mouse!").',
      check: 'Sets up the irregular plural "mice" in Lesson 38!'
    },
    {
      type: 'review',
      beat: 'Lesson 37 Review',
      items: [
        { art: 'gift', label: 'something / someone / somebody / somewhere' },
        { art: 'question', label: 'anything / anyone / anybody / anywhere' },
        { art: 'stuff', label: 'everything / everyone / everybody / everywhere' },
        { art: { key: 'box', crossed: true }, label: 'nothing / no one / nobody / nowhere' },
        { art: 'mouse', label: 'mouse' }
      ],
      script: 'Recap all 17 words cleanly and wave: "Bye, everybody!"',
      tpr: 'Sweep wave to "everybody!"',
      check: '536 cumulative words!'
    }
  ]);

  // ── LESSON 38: Drive the Bus & Fly the Plane ────────────────────────────────
  EFZ.registerSlides('L38', [
    {
      type: 'title',
      beat: 'Warm-up',
      heroArts: ['mice', 'school_bus', 'helicopter', 'train', 'pilot'],
      headline: 'Drive the Bus & Fly the Plane',
      subline: 'Mice, vehicles (bus, van, train, ship, helicopter, drone), drive vs. fly & pilot/driver/trucker!',
      script: 'Steer an imaginary giant wheel, then stretch wings wide: "Hi! Today: MICE, VEHICLES, DRIVE the bus, FLY the plane, and PILOT / DRIVER / TRUCKER!"',
      tpr: 'Steer wheel ("DRIVE!") vs spread airplane wings ("FLY!").',
      check: 'Recall "mouse" (L37) → "mice" (L38).'
    },
    {
      type: 'contrast',
      beat: 'Mouse vs. Mice & What Is a Vehicle?',
      panels: [
        { art: 'mouse', cue: '1 MOUSE', label: 'one mouse' },
        { art: 'mice', cue: '2+ MICE!', label: 'two, three MICE! (irregular!)' },
        { art: 'car', cue: 'VEHICLE', label: 'cars, buses, trucks, planes = vehicles!' }
      ],
      script: 'Hold up 1 finger, then 3 fingers: "Remember Lesson 37? One MOUSE! Two... three... MICE! Not mouses — MICE! Like man → men, woman → women! Now look at cars, trucks, boats, buses, airplanes: ALL of these are VEHICLES! Things people ride in or drive to go places!"',
      tpr: '1 mouse ear vs 3 fingers scurrying ("mice!"); steer wheel ("vehicles!").',
      check: 'Ask: "One mouse, three ___? Mice!"'
    },
    {
      type: 'grid',
      beat: 'Land, Sea & Air Vehicles',
      prompt: 'Find bus, school bus, van, train, ship, or helicopter!',
      items: [
        { art: 'bus', label: 'bus' },
        { art: 'school_bus', label: 'school bus' },
        { art: 'van', label: 'van' },
        { art: 'train', label: 'train' },
        { art: 'ship', label: 'ship' },
        { art: 'helicopter', label: 'helicopter' }
      ],
      script: 'Point across every vehicle vividly: "A big city car for lots of people → a BUS! Yellow bus for kids going to school → a SCHOOL BUS! Big family car → a VAN! Long cars on rails (*choo-choo!*) → a TRAIN! A huge boat on the ocean → a SHIP! Spinning wings on top → a HELICOPTER!"',
      tpr: 'Choo-choo arm pull ("train"); spin hand blade overhead ("helicopter").',
      check: 'Students point before you click each vehicle.'
    },
    {
      type: 'contrast',
      beat: 'Drive vs. Fly + Driver, Trucker, Pilot, Driver’s Seat',
      panels: [
        { art: 'driver', cue: 'DRIVE · DRIVER', label: 'driver · driver’s seat (car, bus, van, train)' },
        { art: 'trucker', cue: 'TRUCKER', label: 'trucker (drives a truck / semi truck!)' },
        { art: 'pilot', cue: 'FLY · PILOT', label: 'pilot (flies a plane / helicopter!)' },
        { art: 'drone', cue: 'FLY A DRONE', label: 'fly a drone (nobody inside!)' }
      ],
      script: 'Contrast the two verbs and four roles clearly! "On the road, you DRIVE a car, bus, van, or truck! Sit in the DRIVER’S SEAT — you are the DRIVER! A driver of a big truck or semi truck → a TRUCKER! Up in the sky, birds FLY... and a PILOT FLIES a plane or helicopter! And you can FLY a DRONE from the ground!"',
      tpr: 'Steer wheel sitting tall ("driver’s seat / drive a bus"), then spread airplane wings zooming ("pilot / fly a plane!").',
      check: 'Ask: "Does a pilot drive a bus, or fly a plane? Does a trucker drive a semi truck? Yes!"'
    },
    {
      type: 'tpr',
      beat: 'TPR: Drive or Fly?',
      art: 'pilot',
      action: 'Steer the wheel (DRIVE) or spread wings (FLY)!',
      say: 'Drive a school bus! Fly a helicopter! Drive a train! Fly a drone!',
      gesture: 'Call out vehicles randomly! Class steers a wheel for ground vehicles ("bus, van, car, semi truck") and spreads wings for sky vehicles ("airplane, helicopter, drone").',
      script: 'Lead an energizing 30-second game: "School bus — DRIVE! Helicopter — FLY! Van — DRIVE! Airplane — FLY! Drone — FLY! Trucker — DRIVE!"',
      tpr: 'Whole class steers vs flies without speaking required!',
      check: 'Instant visual check of drive vs fly + all 9 vehicles.'
    },
    {
      type: 'scene',
      beat: 'Driver’s Seat Mashup',
      art: { key: 'mashup', items: ['drivers_seat', 'school_bus', 'kids'], relation: 'and' },
      label: "The bus driver sits in the driver's seat and drives the kids to school!",
      script: 'Put it all together in a story beat: "Look! The driver sits in the DRIVER’S SEAT of the yellow school bus! Who rides in the bus? The kids! Where are they going? To school!"',
      tpr: 'Buckle seatbelt + steer bus.',
      check: 'Bridges smoothly into Lesson 39’s reading books!'
    },
    {
      type: 'review',
      beat: 'Lesson 38 Review',
      items: [
        { art: 'mice', label: 'mice' },
        { art: 'vehicle', label: 'vehicle' },
        { art: 'bus', label: 'bus' },
        { art: 'school_bus', label: 'school bus' },
        { art: 'van', label: 'van' },
        { art: 'helicopter', label: 'helicopter' },
        { art: 'train', label: 'train' },
        { art: 'ship', label: 'ship' },
        { art: 'drone', label: 'drone' },
        { art: 'driver', label: "drive / driver / driver's seat" },
        { art: 'trucker', label: 'trucker' },
        { art: 'pilot', label: 'fly / pilot' }
      ],
      script: 'Recap all 15 words: "Mice, vehicle, bus, school bus, van, helicopter, train, ship, drone, fly, drive, driver, trucker, pilot, driver’s seat! Now you know over 550 English words! Bye!"',
      tpr: 'Airplane wings + wave!',
      check: '551 cumulative words — entire vocabulary progression complete!'
    }
  ]);

  // ── LESSON 39 (#43): Let's Read Some Books! ─────────────────────────────────
  EFZ.registerSlides('L39', [
    {
      type: 'title',
      beat: 'Graduation Reader',
      heroArts: ['book', { key: 'story_panel', story: 'boat_makers' }, { key: 'story_panel', story: 'dress_makers' }, { key: 'story_panel', story: 'bread_makers' }],
      headline: "Let's Read Some Books!",
      subline: 'Read 3 illustrated picture books together using EVERY word you learned from Lesson 1 to 38!',
      script: 'Hold a real open book proudly! "Hi everybody! Today: NO new hard words — LET’S READ SOME BOOKS! You understand EVERY sentence!"',
      tpr: 'Open palms like a big storybook.',
      check: 'Click each story line to spotlight it as you read aloud slowly and expressively!'
    },
    {
      type: 'storybook',
      beat: 'Book 1 · Page 1',
      alwaysShowText: true,
      bookTitle: 'Book 1: What Are They Making?',
      art: { key: 'story_panel', story: 'boat_makers' },
      lines: [
        'Look at Sam and Ben!',
        'They have wood and tools.',
        "They're making a boat!",
        'It is a big brown boat.'
      ],
      script: 'Follow a warm read-aloud rhythm! Read slowly line by line, tapping each line to highlight it as students listen and smile: "Look at Sam and Ben! They’re making a boat!"',
      tpr: 'Point to Sam & Ben, mime rowing a boat.',
      check: 'Ask: "Are they making a car or a boat?"'
    },
    {
      type: 'storybook',
      beat: 'Book 1 · Page 2',
      alwaysShowText: true,
      bookTitle: 'Book 1: What Are They Making?',
      art: { key: 'story_panel', story: 'house_maker' },
      lines: [
        'Look at Grandpa Tom.',
        "He's making a house!",
        'It has red on top and white walls.',
        'That is a nice new house!'
      ],
      script: 'Read Page 2 smoothly: "Look at Grandpa Tom. He’s making a house! A house for a family!"',
      tpr: 'Make peaked roof overhead.',
      check: 'Check comprehension: "Who is making a house?"'
    },
    {
      type: 'storybook',
      beat: 'Book 1 · Page 3',
      alwaysShowText: true,
      bookTitle: 'Book 1: What Are They Making?',
      art: { key: 'story_panel', story: 'furniture_makers' },
      lines: [
        'What else are they making?',
        "They're making tables, and chairs, and beds!",
        'A brown table, a brown chair, and a blue bed.',
        'Everything for the new house!'
      ],
      script: 'Read expressively: "And they’re making tables and chairs and beds! Everything for the house!"',
      tpr: 'Tap classroom table and chair as you read them!',
      check: 'Recycles L06, L10, L37 seamlessly.'
    },
    {
      type: 'storybook',
      beat: 'Book 1 · Page 4',
      alwaysShowText: true,
      bookTitle: 'Book 1: What Are They Making?',
      art: { key: 'story_panel', story: 'dress_makers' },
      lines: [
        'Look at Maya and Sara!',
        'These people are making clothes.',
        "They're making little blue dresses!",
        'One, two little blue dresses for Lily!'
      ],
      script: 'Read warmly with a gentle story cadence: "These people are making clothes. They’re making little blue dresses!"',
      tpr: 'Pinch tiny size for "little" and sweep dress shape.',
      check: 'Ask: "What color are the dresses?"'
    },
    {
      type: 'storybook',
      beat: 'Book 1 · Page 5',
      alwaysShowText: true,
      bookTitle: 'Book 1: What Are They Making?',
      art: { key: 'story_panel', story: 'bread_makers' },
      lines: [
        'Look at Grandma Rosa!',
        "She's making bread.",
        'Very, very large bread!',
        'Mmm — good! The end!'
      ],
      script: 'Stretch arms out wide for the joyful punchline: "And these people are making bread! VERY, VERY large bread! The end!"',
      tpr: 'Stretch arms giant wide ("very, very large bread!").',
      check: 'Pause for class applause!'
    },
    {
      type: 'storybook',
      beat: 'Book 2 · Page 1',
      alwaysShowText: true,
      bookTitle: 'Book 2: Maya’s Sunny Morning',
      art: { key: 'story_panel', story: 'maya_day' },
      lines: [
        'It is daytime! The sun is bright.',
        'Maya puts on her sunglasses and walks outside.',
        'She goes into a coffee shop and gets iced coffee.',
        'Lily wants a cupcake and orange juice!'
      ],
      script: 'Read Book 2 Page 1 smoothly: "It is daytime! The sun is bright..."',
      tpr: 'Put on sunglasses, walk outside, sip iced coffee.',
      check: 'Students follow the full paragraph easily without translation!'
    },
    {
      type: 'storybook',
      beat: 'Book 2 · Page 2',
      alwaysShowText: true,
      bookTitle: 'Book 2: Maya’s Sunny Morning',
      art: { key: 'mashup', items: ['maya', 'lily', 'panda', 'camera'], relation: 'and' },
      lines: [
        'After coffee, Maya and Lily go to the park.',
        'Lily sees a cute bunny and a little butterfly.',
        'Maya takes out her camera: "Smile!"',
        'She takes a selfie with Lily! Good day!'
      ],
      script: 'Read Page 2 warmly: "After coffee, Maya and Lily go to the park..."',
      tpr: 'Flutter butterfly fingers, then snap a happy selfie!',
      check: 'Ask: "Who takes a selfie? Maya!"'
    },
    {
      type: 'storybook',
      beat: 'Book 3 · Page 1',
      alwaysShowText: true,
      bookTitle: 'Book 3: Who Drives? Who Flies?',
      art: { key: 'mashup', items: ['school_bus', 'kids', 'school'], relation: 'and' },
      lines: [
        'In the morning, everyone is going somewhere!',
        'A driver sits in the driver’s seat and drives the yellow school bus.',
        'The kids go inside the school with their books and schoolwork.',
        'Have a good day at school!'
      ],
      script: 'Read Book 3 Page 1 clearly: "Everyone is going somewhere! A driver sits in the driver’s seat..."',
      tpr: 'Steer school bus + open book.',
      check: 'Check: "Where are the kids going? To school!"'
    },
    {
      type: 'storybook',
      beat: 'Book 3 · Page 2',
      alwaysShowText: true,
      bookTitle: 'Book 3: Who Drives? Who Flies?',
      art: { key: 'story_panel', story: 'vehicles_story' },
      lines: [
        'Look up in the sky!',
        'At the airport, a pilot flies a big white airplane.',
        'A helicopter flies over the city, and a trucker drives a semi truck.',
        'Where do YOU want to go? The end — bye everybody!'
      ],
      script: 'Read Book 3 Page 2 with huge pride! "Look up in the sky! How MUCH English you understand now! Zero English on Day 1... and NOW you are reading whole books! Bye everybody!"',
      tpr: 'Fly airplane wings → give class a warm round of applause!',
      check: 'Curriculum complete — all 43 cumulative lessons covered!'
    }
  ]);
})(window);
