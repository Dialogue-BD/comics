(function (global) {
  'use strict';
  const EFZ = global.EFZ = global.EFZ || {};

  // ── LESSON 17: Are You a Tea Person? ────────────────────────────────────────
  EFZ.registerSlides('L17', [
    {
      type: 'title',
      beat: 'Warm-up',
      heroArts: ['tea', 'teacup', 'greenhouse', 'iced_tea'],
      headline: 'Are You a Tea Person?',
      subline: 'Know, make, green/greenhouse, tea varieties, name & my/your/our!',
      script: 'Hold an imaginary warm teacup: "Hi! My NAME is {teacher}! Are you a coffee person... or a TEA person?"',
      tpr: 'Tap chest ("My name is {teacher}") then hold saucer & teacup gracefully.',
      check: 'Warm up with "coffee" and "person".'
    },
    {
      type: 'contrast',
      beat: 'My / Your / Our & Name',
      panels: [
        { art: 'maya', cue: 'MY name', label: 'My name is {teacher} / Maya.' },
        { art: 'sam', cue: 'YOUR name', label: "What's your name?" },
        { art: 'people', cue: 'OUR class', label: 'Our books! Our phones!' }
      ],
      script: 'Press palm to chest: "MY name is {teacher}! MY phone, MY shoes!" Gesture warmly toward a student: "YOUR! What is YOUR name? Your book, your shirt!" Loop both arms around the whole room: "OUR! We are people — this is OUR class! Our books, our water!"',
      tpr: 'Palm to chest ("MY") → palm out to one student ("YOUR") → wide circle ("OUR").',
      check: 'Hold your phone: "Is this MY phone or YOUR phone?"'
    },
    {
      type: 'contrast',
      beat: 'Know vs. Make & Green',
      panels: [
        { art: { key: 'color_swatch', color: 'green' }, cue: 'GREEN', label: 'green' },
        { art: 'greenhouse', cue: 'GREENHOUSE', label: 'greenhouse' },
        { art: 'tea', cue: 'MAKE tea', label: 'know & make' }
      ],
      script: 'Point to green swatch and any green tree/plant/shirt: "GREEN! Green!" Tap temple smiling: "I KNOW! Do you KNOW my name? Yes, you know!" Shrug with hands out: "I don’t know!" Then stir cup with hands: "MAKE! We MAKE tea! Make food! Make a snowman!"',
      tpr: 'Tap temple = KNOW (nod) / shrug = don’t know; stir or mold with both hands = MAKE!',
      check: 'Ask: "Do you know Maya’s name? Yes, you KNOW!"'
    },
    {
      type: 'compound',
      beat: 'Compound: Greenhouse',
      left: { key: 'color_swatch', color: 'green' },
      leftLabel: 'green',
      right: 'house',
      rightLabel: 'house',
      result: 'greenhouse',
      resultLabel: 'greenhouse',
      script: 'Notice it isn’t a green-painted house: "Green + house = a GREENHOUSE! A glass house where trees and flowers grow green!"',
      tpr: 'Form roof peak over green leaf hands.',
      check: 'Click R to reveal greenhouse.'
    },
    {
      type: 'grid',
      beat: 'Tea Bar & Drink (Verb)',
      prompt: 'Find green tea, black tea, iced tea, or a teacup!',
      items: [
        { art: 'tea', label: 'tea' },
        { art: 'teacup', label: 'teacup' },
        { art: 'green_tea', label: 'green tea' },
        { art: 'black_tea', label: 'black tea' },
        { art: 'iced_tea', label: 'iced tea' },
        { art: 'coffee', label: 'coffee (not tea!)' }
      ],
      script: 'Compare every tea: "This is TEA! I DRINK tea (action!) and tea is a DRINK (noun!). Look: a TEACUP! GREEN TEA! BLACK TEA! ICED TEA — cold tea with ice! Who drinks tea? Are you a tea person or a coffee person?"',
      tpr: 'Hold saucer & sip tea ("drink tea"); point to cold ice ("iced tea").',
      check: 'Reinforce "drink" as verb ("I drink tea") alongside noun ("a drink").'
    },
    {
      type: 'review',
      beat: 'Lesson 17 Review',
      items: [
        { art: 'maya', label: 'name / my / your / our' },
        { art: 'word', label: 'know' },
        { art: 'food', label: 'make' },
        { art: { key: 'color_swatch', color: 'green' }, label: 'green' },
        { art: 'greenhouse', label: 'greenhouse' },
        { art: 'tea', label: 'tea / drink' },
        { art: 'teacup', label: 'teacup' },
        { art: 'green_tea', label: 'green tea' },
        { art: 'black_tea', label: 'black tea' },
        { art: 'iced_tea', label: 'iced tea' }
      ],
      script: 'Recap: "Know, make, green, greenhouse, tea, iced tea, green tea, black tea, teacup, drink, name, my, your, our! Bye!"',
      tpr: 'Tap temple ("know") + sip teacup + wave!',
      check: '193 cumulative words!'
    }
  ]);

  // ── LESSON 18: Machines, Motorcycles & Possessive Pronouns ──────────────────
  EFZ.registerSlides('L18', [
    {
      type: 'title',
      beat: 'Warm-up',
      heroArts: ['machine', 'coffee_maker', 'motorcycle', 'semi_truck'],
      headline: 'Machines, Motorcycles & Possessives',
      subline: "Machines, hand, motorcycle, truck, semi truck, rabbit & 's / his / her / its / their!",
      script: 'Hold up your hand clearly: "Hi! My name is {teacher}. This is MY HAND! Today: machines, trucks, rabbits, and HIS, HER, ITS, THEIR!"',
      tpr: 'Hold open palm up high ("hand!").',
      check: 'Warm up with "my / your / our" from Lesson 17.'
    },
    {
      type: 'intro',
      beat: 'Machines & Hand',
      items: [
        { art: 'machine', label: 'machine' },
        { art: 'ice_machine', label: 'ice machine' },
        { art: 'coffee_maker', label: 'coffee maker' },
        { art: 'hand', label: 'hand' }
      ],
      script: 'Spin fists like gears: "This is a MACHINE! A machine makes things! Look: an ICE MACHINE — it makes ice! And a COFFEE MAKER — it makes coffee! Not a coffee machine — a coffee MAKER! Now hold up your hand: What’s this? A HAND! Two hands!"',
      tpr: 'Roll fists ("machine"); raise open hand ("hand").',
      check: 'Students hold up 1 hand, then 2 hands!'
    },
    {
      type: 'intro',
      beat: 'Motorcycles, Trucks & Rabbit',
      items: [
        { art: 'motorcycle', label: 'motorcycle' },
        { art: 'truck', label: 'truck' },
        { art: 'semi_truck', label: 'semi truck' },
        { art: 'rabbit', label: 'rabbit' }
      ],
      script: 'Grip wide handlebars: "What’s this? A MOTORCYCLE! Two wheels, fast! A bigger car → a TRUCK! And a REALLY big truck → a SEMI TRUCK! Hop two fingers up by head: And what cute animal is this? A RABBIT!"',
      tpr: 'Rev motorcycle grip; honk big truck horn overhead; make rabbit ears with two fingers behind head!',
      check: 'Contrast "bike" vs "motorcycle" and "truck" vs "semi truck".'
    },
    {
      type: 'matrix',
      beat: "Possessive 's / s' + His, Her, Its, Their",
      alwaysShowText: true,
      heading: "Whose Is It? — 's / s' · His · Her · Its · Their",
      headers: ['Person / Thing', "Name + 's / s'", 'Possessive Word'],
      rows: [
        [{ art: 'sam', text: 'Sam' }, "Sam's truck", 'HIS truck (he → his)'],
        [{ art: 'maya', text: 'Maya' }, "Maya's coffee", 'HER coffee (she → her)'],
        [{ art: 'dog', text: 'the dog' }, "the dog's house", 'ITS house (it → its)'],
        [{ art: 'kids', text: 'the kids' }, "the kids' toys (s')", 'THEIR toys (they → their)']
      ],
      script: 'Teach ownership right in the classroom! Pick up a male student’s pen/book: "Whose pen? HIS pen!" Point to a female student’s bag: "HER bag! Maya’s coffee — HER coffee!" Tap doghouse: "The dog’s house — ITS house!" Sweep over two students’ desks: "The kids’ books (s’!) — THEIR books!"',
      tpr: 'Point to Sam/boy ("HIS"), Maya/girl ("HER"), dog ("ITS"), 2+ people ("THEIR").',
      check: 'Hold your phone: "MY phone." Point to a student’s bag: "HIS bag" or "HER bag"!'
    },
    {
      type: 'grid',
      beat: 'Where’s the ___?',
      prompt: 'Find the machine, vehicle, or rabbit!',
      items: [
        { art: 'coffee_maker', label: 'coffee maker' },
        { art: 'ice_machine', label: 'ice machine' },
        { art: 'motorcycle', label: 'motorcycle' },
        { art: 'truck', label: 'truck' },
        { art: 'semi_truck', label: 'semi truck' },
        { art: 'rabbit', label: 'rabbit' }
      ],
      script: 'Check all 6 visual items rapidly: "Where’s the semi truck? Where’s the rabbit? Where’s the coffee maker? Where’s the ice machine? Where’s the motorcycle?"',
      tpr: 'Rev handlebars / bunny ears / spin gears.',
      check: 'All concrete nouns verified.'
    },
    {
      type: 'review',
      beat: 'Lesson 18 Review',
      items: [
        { art: 'machine', label: 'machine' },
        { art: 'ice_machine', label: 'ice machine' },
        { art: 'coffee_maker', label: 'coffee maker' },
        { art: 'hand', label: 'hand' },
        { art: 'motorcycle', label: 'motorcycle' },
        { art: 'truck', label: 'truck' },
        { art: 'semi_truck', label: 'semi truck' },
        { art: 'rabbit', label: 'rabbit' },
        { art: 'sam', label: "'s / s' / his / her / its / their" }
      ],
      script: 'Recap: "Machine, ice machine, coffee maker, hand, motorcycle, truck, semi truck, rabbit, ’s, s’, his, her, its, their! Bye!"',
      tpr: 'High-five hand + wave goodbye.',
      check: '207 cumulative words!'
    }
  ]);

  // ── LESSON 19: Our Family ───────────────────────────────────────────────────
  EFZ.registerSlides('L19', [
    {
      type: 'title',
      beat: 'Warm-up',
      heroArts: ['maya', 'sam', 'lily', 'leo'],
      headline: 'Our Family',
      subline: 'Family, father, dad, mom, parents, brother, sister, son, daughter, husband & wife!',
      script: 'Sweep arms happily over our recurring cast: "Hi! Today we meet ALL of Maya and Sam’s FAMILY! Look at our family!"',
      tpr: 'Bring both open hands together around an imaginary group ("family!").',
      check: 'Recap Maya, Sam, Lily, and Leo from Lessons 1–2.'
    },
    {
      type: 'scene',
      beat: 'Meet the Whole Family Tree',
      art: 'family_tree',
      label: 'Maya & Sam’s Family',
      script: 'Introduce the family tree slowly and clearly: "Look! This is a FAMILY! Here is Maya, and here is Sam. Here are Maya’s PARENTS (up here: Rosa and Tom), and here are Lily and baby Leo!"',
      tpr: 'Trace the connector lines on screen gently with your pointer/hand.',
      check: 'Students already recognize Maya, Sam, Lily, and Leo!'
    },
    {
      type: 'contrast',
      beat: 'Husband & Wife · Mom, Dad & Parents',
      panels: [
        { art: 'married', cue: 'HUSBAND & WIFE', label: 'Sam is Maya’s husband. Maya is Sam’s wife.' },
        { art: 'parents', cue: 'PARENTS (Mom & Father/Dad)', label: 'Sam is Lily’s father / dad. Maya is her mom.' }
      ],
      script: 'Tap the wedding rings & couple: "Sam and Maya are married! Sam is Maya’s HUSBAND. Maya is Sam’s WIFE! Now look at Lily & Leo: Sam is their FATHER — or DAD! Maya is their MOTHER — or MOM! Together, Sam and Maya are PARENTS!"',
      tpr: 'Tap ring finger ("husband / wife"); point to both Sam & Maya with two fingers ("parents").',
      check: 'Ask: "Who is Lily’s dad? Sam! Who is Lily’s mom? Maya!"'
    },
    {
      type: 'contrast',
      beat: 'Son, Daughter, Brother & Sister',
      panels: [
        { art: 'lily', cue: 'DAUGHTER · SISTER', label: 'Lily is Maya’s daughter & Leo’s sister.' },
        { art: 'leo', cue: 'SON · BROTHER', label: 'Leo is Sam’s son & Lily’s brother.' },
        { art: 'ben', cue: 'BROTHER', label: 'Ben is Maya’s brother.' },
        { art: 'sara', cue: 'SISTER', label: 'Sara is Maya’s sister.' }
      ],
      script: 'Point clearly to each bond: "Lily is Maya and Sam’s DAUGHTER! Baby Leo is their SON! And look: Lily is Leo’s SISTER; Leo is Lily’s BROTHER! And Maya has a BROTHER — his name is Ben! And Maya has a SISTER — her name is Sara!"',
      tpr: 'Hold two hands side-by-side level ("brother / sister"), then step down one level ("son / daughter").',
      check: 'Point to Ben on the family tree: "Is Ben Maya’s husband OR Maya’s brother?"'
    },
    {
      type: 'grid',
      beat: 'Family Tree Quiz',
      prompt: 'Who is the husband / wife / son / daughter / brother / sister?',
      items: [
        { art: 'sam', label: 'husband / father / dad' },
        { art: 'maya', label: 'wife / mom / sister' },
        { art: 'lily', label: 'daughter / sister' },
        { art: 'leo', label: 'son / brother' },
        { art: 'ben', label: 'brother' },
        { art: 'sara', label: 'sister' }
      ],
      script: 'Run a crystal-clear cast check: "Where is Maya’s HUSBAND? Sam! Where is Sam’s DAUGHTER? Lily! Where is Maya’s BROTHER? Ben! Where is Sam’s SON? Leo! Where is Maya’s SISTER? Sara! Where are the PARENTS? Maya and Sam!"',
      tpr: 'Students point to the exact character tile!',
      check: '100% cast clarity — every character stays clearly grounded in our recurring cast!'
    },
    {
      type: 'review',
      beat: 'Lesson 19 Review',
      items: [
        { art: 'family', label: 'family' },
        { art: 'sam', label: 'father / dad / husband' },
        { art: 'maya', label: 'mom / wife' },
        { art: 'parents', label: 'parents' },
        { art: 'ben', label: 'brother' },
        { art: 'sara', label: 'sister' },
        { art: 'leo', label: 'son' },
        { art: 'lily', label: 'daughter' }
      ],
      script: 'Recap all 11 family words: "Family, father, dad, mom, parents, brother, sister, son, daughter, husband, wife! Bye!"',
      tpr: 'Family hug gesture + wave.',
      check: '218 cumulative words!'
    }
  ]);

  // ── LESSON 20: Games & Grandkids ────────────────────────────────────────────
  EFZ.registerSlides('L20', [
    {
      type: 'title',
      beat: 'Warm-up',
      heroArts: ['grandma', 'grandpa', 'grandkids', 'video_game'],
      headline: 'Games & Grandkids',
      subline: 'Grandparents & grandkids, read, play, game, reading glasses, Bible & -er words!',
      script: 'Smile warmly: "Hi! Remember Maya’s family? Today we meet Maya’s MOM and DAD — Lily’s GRANDMA and GRANDPA — plus games, reading, and -ER words!"',
      tpr: 'Mime opening a book ("read") and holding a game controller ("play a game").',
      check: 'Point to top row of the family tree.'
    },
    {
      type: 'scene',
      beat: '3 Generations on the Family Tree',
      art: { key: 'family_tree', highlight: 'grandparents' },
      label: 'Grandma Rosa & Grandpa Tom → Grandchildren!',
      script: 'Tap the top row: "Look up here! Rosa is Maya’s mom — and Lily’s GRANDMOTHER, or GRANDMA! Tom is Maya’s dad — and Lily’s GRANDFATHER, or GRANDPA! Together they are GRANDPARENTS! And down here: Lily is their GRANDDAUGHTER, Leo is their GRANDSON! Together: GRANDKIDS — or GRANDCHILDREN!"',
      tpr: 'Touch top row high ("grandparents"), then sweep down to bottom row ("grandkids / grandchildren").',
      check: 'Highlight grandparents row, then kids row on the tree!'
    },
    {
      type: 'intro',
      beat: 'Video, Play & Video Game',
      items: [
        { art: 'video', label: 'video' },
        { art: 'video_game', label: 'game / video game / play' }
      ],
      script: 'Tap play button: "What’s this? A VIDEO! You are watching a video!" Mime clicking controller thumbs: "Look at Ben: he loves to PLAY a GAME — a VIDEO GAME! Kids play games!"',
      tpr: 'Press imaginary play button ("video"), then click thumbs ("play a video game").',
      check: 'Ask: "Does Ben play a video game? Yes!"'
    },
    {
      type: 'intro',
      beat: 'Read, Reading Glasses & Bible',
      items: [
        { art: 'reader', label: 'read (reader)' },
        { art: 'reading_glasses', label: 'reading glasses' },
        { art: 'bible', label: 'Bible' }
      ],
      script: 'Open a real book in your hands: "READ! Grandma Rosa likes to read! She needs READING GLASSES to read a book... or the BIBLE! A book about God — the Bible."',
      tpr: 'Hold book open and scan eyes across pages ("read"); perch glasses low on nose ("reading glasses").',
      check: 'Contrast "glasses" (L05) vs "reading glasses" (L20) on Grandma Rosa.'
    },
    {
      type: 'contrast',
      beat: 'Magic -ER Ending: Action → Person',
      panels: [
        { art: 'gamer', cue: 'game → GAMER', label: 'Ben plays games → gamer' },
        { art: 'player', cue: 'play → PLAYER', label: 'plays sports → player' },
        { art: 'reader', cue: 'read → READER', label: 'Rosa reads → reader' },
        { art: 'biker', cue: 'bike → BIKER', label: 'rides a bike → biker' }
      ],
      script: 'Show the simple pattern visually! "Play a game → GAMER! Play ball → PLAYER! Read a book → READER! Ride a bike → BIKER! Look: Ben is a GAMER! Grandma Rosa is a READER! Alex is a BIKER!"',
      tpr: 'Act the verb ("read!"), then point to the person ("READ-er!").',
      check: 'Mime pedaling a bike: "What is this person? A BIKER!"'
    },
    {
      type: 'grid',
      beat: 'Where’s the ___?',
      prompt: 'Find the grandparent, grandkid, or -er person!',
      items: [
        { art: 'grandma', label: 'grandma / grandmother' },
        { art: 'grandpa', label: 'grandpa / grandfather' },
        { art: 'grandkids', label: 'grandkids / grandchildren' },
        { art: 'gamer', label: 'gamer / video game' },
        { art: 'reader', label: 'reader / reading glasses' },
        { art: 'bible', label: 'Bible' }
      ],
      script: 'Run comprehension: "Where’s Grandma? Where’s Grandpa? Where are the grandkids? Where’s the gamer? Where are reading glasses? Where’s the Bible?"',
      tpr: 'Point before clicking.',
      check: 'All 20 Lesson 20 words checked!'
    },
    {
      type: 'review',
      beat: 'Lesson 20 Review',
      items: [
        { art: 'grandparents', label: 'grandmother / grandfather / grandma / grandpa / grandparents' },
        { art: 'granddaughter', label: 'granddaughter' },
        { art: 'grandson', label: 'grandson' },
        { art: 'grandkids', label: 'grandkids / grandchildren' },
        { art: 'video', label: 'video' },
        { art: 'video_game', label: 'video game / game / play' },
        { art: 'reading_glasses', label: 'read / reading glasses' },
        { art: 'bible', label: 'Bible' },
        { art: 'gamer', label: 'gamer / player / reader / biker' }
      ],
      script: 'Recap all 20 words warmly and wave goodbye!',
      tpr: 'Open book + thumb game + wave.',
      check: '238 cumulative words!'
    }
  ]);

  // ── LESSON 21: Is That For Real? ────────────────────────────────────────────
  EFZ.registerSlides('L21', [
    {
      type: 'title',
      beat: 'Warm-up',
      heroArts: [{ key: 'catfish', badge: 'real' }, { key: 'mercat', badge: 'fake' }, 'plant', 'toy'],
      headline: 'Is That For Real?',
      subline: 'Real vs. fake, catfish, playhouse, toy, plant, houseplant, planter box, to water & about!',
      script: 'Hold up your real phone, then point to the funny mer-cat: "Hi! My phone is REAL... wait: is a mer-cat REAL or FAKE?!"',
      tpr: 'Thumbs up + firm nod ("REAL!") vs wavy wiggly hands + shake head ("FAKE!").',
      check: 'Link back to L07’s mer-cat joke!'
    },
    {
      type: 'contrast',
      beat: 'Real vs. Fake',
      panels: [
        { art: { key: 'fish', badge: 'real' }, cue: 'REAL ✓', label: 'A fish is REAL.' },
        { art: { key: 'mermaid', badge: 'fake' }, cue: 'FAKE ✗', label: 'A mermaid is FAKE!' },
        { art: { key: 'dog', badge: 'real' }, cue: 'REAL ✓', label: 'A dog is REAL.' },
        { art: { key: 'toy', badge: 'fake' }, cue: 'TOY (not real)', label: 'A toy car / toy dog is FAKE.' }
      ],
      script: 'Tap the real fish & real water bottle in your hand: "This water is REAL! A fish is REAL! A CATFISH is real too (a fish with cat whiskers!)." Tap mermaid & plastic blocks: "Is a mermaid REAL? NO — FAKE! Not real! Look at a TOY — Lily’s toy house is a PLAYHOUSE! A toy is NOT real!"',
      tpr: 'Tap real desk ("REAL") vs wave hands playfully ("FAKE — just a toy!").',
      check: 'Hold up your real phone ("Real or fake?"), then point to mer-cat ("Real or fake?").'
    },
    {
      type: 'intro',
      beat: 'Plants, Watering & Compounds',
      items: [
        { art: 'plant', label: 'plant (noun) / to plant (verb)' },
        { art: 'houseplant', label: 'houseplant' },
        { art: 'planter_box', label: 'planter box' }
      ],
      script: 'Show noun + verb pairs gently! "This green thing is a PLANT! A plant inside a house is a HOUSEPLANT! And a box for plants is a PLANTER BOX! Now watch the actions: Dig dirt and put a flower in → TO PLANT! Pour water on it → TO WATER the plant!"',
      tpr: 'Mime digging soil and tucking in a seed ("to plant"), then tilting an imaginary watering can ("to water!").',
      check: 'Highlight "water" (noun L03) → "to water" (verb L21)!'
    },
    {
      type: 'intro',
      beat: 'The Word ABOUT & Catfish',
      items: [
        { art: 'catfish', label: 'catfish' },
        { art: 'playhouse', label: 'playhouse' },
        { art: 'book', label: 'a book ABOUT dogs / plants' }
      ],
      script: 'Hold up a real book and point to pictures: "This is a book ABOUT plants! Look — a video ABOUT animals! A movie ABOUT a mermaid! And remember: a CATFISH is a real fish!"',
      tpr: 'Sweep hand over book cover ("a book ABOUT...").',
      check: 'Point to Lesson 21 title: "This lesson is ABOUT real and fake!"'
    },
    {
      type: 'grid',
      beat: 'Real, Fake, Plant & Toy Check',
      prompt: 'Where is the catfish / playhouse / planter box / toy / fake?',
      items: [
        { art: 'catfish', label: 'catfish (real!)' },
        { art: 'playhouse', label: 'playhouse' },
        { art: 'toy', label: 'toy' },
        { art: 'houseplant', label: 'houseplant' },
        { art: 'planter_box', label: 'planter box' },
        { art: { key: 'mercat', badge: 'fake' }, label: 'fake!' }
      ],
      script: 'Ask: "Where’s the catfish? Is a catfish fake? No, it’s real! Where’s Lily’s playhouse? Where’s the planter box? Where’s the toy? Where’s something fake?"',
      tpr: 'Real nod vs fake head shake.',
      check: 'All 11 words confirmed visually.'
    },
    {
      type: 'review',
      beat: 'Lesson 21 Review',
      items: [
        { art: 'catfish', label: 'catfish' },
        { art: 'playhouse', label: 'playhouse' },
        { art: 'toy', label: 'toy' },
        { art: 'plant', label: 'plant / to plant / to water' },
        { art: 'houseplant', label: 'houseplant' },
        { art: 'planter_box', label: 'planter box' },
        { art: { key: 'fish', badge: 'real' }, label: 'real / about' },
        { art: { key: 'mermaid', badge: 'fake' }, label: 'fake' }
      ],
      script: 'Recap: "Catfish, playhouse, toy, plant, houseplant, planter box, to plant, to water, real, fake, about! Bye!"',
      tpr: 'Water a plant + wave!',
      check: '249 cumulative words!'
    }
  ]);

  // ── LESSON 22: Single, Dating, or Married? ──────────────────────────────────
  EFZ.registerSlides('L22', [
    {
      type: 'title',
      beat: 'Warm-up',
      heroArts: ['single', 'dating', 'married', 'robot'],
      headline: 'Single, Dating, or Married?',
      subline: 'Couple, friend, boyfriend, girlfriend, single, dating, married, in love, robot & still!',
      script: 'Smile warmly: "Hi! Remember Maya, Sam, Ben, and Sara? Today: SINGLE, DATING, or MARRIED — plus a ROBOT!"',
      tpr: 'Hold up 1 finger ("single"), 2 fingers together ("couple / dating"), tap ring finger ("married").',
      check: 'Use our cast consistently so relationships stay clear & respectful.'
    },
    {
      type: 'contrast',
      beat: 'Single vs. Dating vs. Married',
      panels: [
        { art: 'single', cue: 'SINGLE (1)', label: 'Ben is single.' },
        { art: 'dating', cue: 'DATING / COUPLE', label: 'Sara & Alex are dating!' },
        { art: 'married', cue: 'MARRIED 💍', label: 'Maya & Sam are married!' }
      ],
      script: 'Walk across the 3 cast panels cleanly: "Look at Ben: Ben has no girlfriend, no wife — Ben is SINGLE! Now look at Maya’s sister Sara and Alex: two people together = a COUPLE! Alex is Sara’s BOYFRIEND. Sara is Alex’s GIRLFRIEND. They are DATING — and IN LOVE! Now look at Maya and Sam: husband and wife! They are MARRIED!"',
      tpr: '1 finger alone ("single"), 2 fingers walking side-by-side ("dating / couple"), tap wedding ring finger ("married"), hands on heart ("in love!").',
      check: 'Ask: "Are Maya and Sam dating OR married? Is Ben married OR single?"'
    },
    {
      type: 'contrast',
      beat: 'Friend vs. Single Mom / Single Dad',
      panels: [
        { art: 'friends', cue: 'FRIENDS', label: 'Maya & her friend' },
        { art: 'single_mom', cue: 'SINGLE MOM', label: 'a single mom & child' },
        { art: 'single_dad', cue: 'SINGLE DAD', label: 'a single dad & baby' }
      ],
      script: 'Clarify warmly: "Not boyfriend/girlfriend — just a FRIEND! Friends! And sometimes a mom has no husband → a SINGLE MOM. Or a dad has no wife → a SINGLE DAD."',
      tpr: 'Shake hands cheerfully ("friend!").',
      check: 'Clean, non-awkward visual explanation.'
    },
    {
      type: 'scene',
      beat: 'Robot & STILL',
      art: { key: 'mashup', items: ['robot', 'ben', 'video_game'], relation: 'and' },
      label: 'A fake robot... and Ben is STILL playing!',
      script: 'Walk like stiff robot arms: "What’s THAT?! A ROBOT! Is a robot a real person? No! It’s a machine — not real! And look at Ben: Ben played a video game before... and now look — Ben is STILL playing! STILL single! Is baby Leo STILL a baby? Yes, still!"',
      tpr: 'Stiff elbow robot walk ("robot!"), then freeze wristwatch tap ("STILL! Even now — still!").',
      check: 'Ask: "Are we STILL learning English? YES, STILL!"'
    },
    {
      type: 'grid',
      beat: 'Cast Relationship Check',
      prompt: 'Find single, dating, married, couple, friend, or robot!',
      items: [
        { art: 'single', label: 'single (Ben)' },
        { art: 'couple', label: 'couple / dating / in love' },
        { art: 'married', label: 'married (Maya & Sam)' },
        { art: 'friends', label: 'friend' },
        { art: 'single_mom', label: 'single mom' },
        { art: 'robot', label: 'robot' }
      ],
      script: 'Check every word: "Where’s a married couple? Where’s a couple dating and in love? Who is single? Where’s a single mom? Where’s a friend? Where’s the robot?"',
      tpr: 'Students point before highlight.',
      check: 'All 12 L22 words confirmed!'
    },
    {
      type: 'review',
      beat: 'Lesson 22 Review',
      items: [
        { art: 'couple', label: 'couple / in love' },
        { art: 'friends', label: 'friend' },
        { art: 'boyfriend', label: 'boyfriend' },
        { art: 'girlfriend', label: 'girlfriend' },
        { art: 'single', label: 'single / still' },
        { art: 'dating', label: 'dating' },
        { art: 'married', label: 'married' },
        { art: 'single_mom', label: 'single mom' },
        { art: 'single_dad', label: 'single dad' },
        { art: 'robot', label: 'robot' }
      ],
      script: 'Recap all 12 words: "Couple, friend, girlfriend, boyfriend, single, dating, married, single mom, single dad, in love, robot, still! Bye!"',
      tpr: 'Stiff robot wave goodbye!',
      check: 'Unit 4 complete (~261 cumulative words)!'
    }
  ]);
})(window);
