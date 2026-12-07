(function (global) {
  'use strict';
  const EFZ = global.EFZ = global.EFZ || {};

  // ── LESSON 29: Day & Night ──────────────────────────────────────────────────
  EFZ.registerSlides('L29', [
    {
      type: 'title',
      beat: 'Warm-up',
      heroArts: ['sun', 'moon', 'sunflower', 'butterfly'],
      headline: 'Day & Night',
      subline: 'YouTuber, sky, sun, moon, bright vs. dark, compounds & Goodnight / Have a good day!',
      script: 'Shield eyes as if squinting at bright sunshine, then cup hands dark: "Hi! Today: DAY and NIGHT, SUN and MOON, BRIGHT and DARK!"',
      tpr: 'Spread bright star fingers overhead ("DAY / SUN"), then tuck head on folded hands ("NIGHT / MOON").',
      check: 'Recap "light" (L28) right at the start.'
    },
    {
      type: 'contrast',
      beat: 'Sky, Sun & Moon · Day vs. Night',
      panels: [
        { art: 'sky', cue: 'SKY', label: 'sky' },
        { art: 'sun', cue: 'DAY · SUNLIGHT', label: 'sun / day / daytime / during the day' },
        { art: 'moon', cue: 'NIGHT · MOONLIGHT', label: 'moon / night / nighttime / at night' }
      ],
      script: 'Point high at ceiling/window: "Up there is the SKY! In the daytime — DURING THE DAY — we see the SUN! The sun gives SUNLIGHT! It is DAY — DAYTIME! Then the sun goes down... AT NIGHT, in the NIGHTTIME, we see the MOON! The moon gives MOONLIGHT!"',
      tpr: 'Sweep wide sky arc ("sky"); form glowing sun circle ("sun / daytime / during the day"); curve C-moon ("moon / nighttime / at night").',
      check: 'Contrast "during the day" vs "at night" using lights!'
    },
    {
      type: 'contrast',
      beat: 'Bright vs. Dark + Greetings',
      panels: [
        { art: { key: 'sun', bg: 'bright' }, cue: 'BRIGHT! 😎', label: 'bright · Have a good day!' },
        { art: { key: 'moon', bg: 'dark' }, cue: 'DARK! 🌙', label: 'dark · Goodnight!' }
      ],
      script: 'Squint from brightness (or flicker classroom light switch if convenient!): "Ooh, the sun is BRIGHT! Bright! And when it’s night and lights are off → DARK! So dark! In the daytime we say: HAVE A GOOD DAY! And at night before bed: GOODNIGHT!"',
      tpr: 'Shield squinting eyes ("BRIGHT!"); cover eyes with hands ("DARK!"); wave warmly ("Have a good day! / Goodnight!").',
      check: 'Have students respond waving when you say "Have a good day!" and resting hands on cheek for "Goodnight!"'
    },
    {
      type: 'grid',
      beat: 'Day, Night & Light Compounds + YouTuber',
      prompt: 'Find sunflowers, sunglasses, butterfly, blacklight, nightlight, or skylight!',
      items: [
        { art: 'sunflower', label: 'sunflowers' },
        { art: 'sunglasses', label: 'sunglasses' },
        { art: 'butterfly', label: 'butterfly' },
        { art: 'blacklight', label: 'blacklight' },
        { art: 'nightlight', label: 'nightlight' },
        { art: 'skylight', label: 'skylight' }
      ],
      script: 'Unlock all 6 visual compounds + YouTuber! "Sun + flower = SUNFLOWERS! Sun + glasses = SUNGLASSES (for bright sun!). A flying yellow insect = BUTTERFLY! Dark room + small light for kids = NIGHTLIGHT! Window in the ceiling to the sky = SKYLIGHT! Purple glowing bulb = BLACKLIGHT! And a person who makes videos on YouTube (point to screen/YouTube) → a YOUTUBER!"',
      tpr: 'Slide cool sunglasses on ("sunglasses"), flutter thumbs hooked together ("butterfly").',
      check: 'Also display YouTuber in review slide so all 22 words shine.'
    },
    {
      type: 'scene',
      beat: 'Daytime vs. Nighttime Cycle',
      art: 'day_night_cycle',
      label: 'During the day: sunlight! At night: moonlight!',
      script: 'Point across left & right halves: "During the day, the sun is in the sky! We have SUNLIGHT! At night, the moon is in the sky! We have MOONLIGHT! Goodnight!"',
      tpr: 'Stretch sunny circle ("during the day") → rest cheek on hands ("at night, goodnight!").',
      check: 'Check: "When do we see the moon — during the day OR at night?"'
    },
    {
      type: 'tpr',
      beat: 'TPR: Day vs. Night · Bright vs. Dark',
      art: 'sun',
      action: 'Sunny daytime (stretch wide!) vs. dark nighttime (rest & whisper Goodnight!)',
      say: 'Have a good day! Sunlight! Now it’s dark — Goodnight!',
      gesture: 'Teacher switches classroom light or squints vs covers eyes: class waves "Have a good day!" for day, or folds hands under cheek for "Goodnight!"',
      script: 'Play a fast 30-second game: "The sun is bright — DAYTIME! Have a good day! Now moon and stars — NIGHTTIME! Goodnight!"',
      tpr: 'Whole class alternates bright morning stretch and cozy goodnight rest.',
      check: 'All 22 L29 words actively felt with body cues.'
    },
    {
      type: 'review',
      beat: 'Lesson 29 Review',
      items: [
        { art: 'youtuber', label: 'YouTuber' },
        { art: 'sky', label: 'sky' },
        { art: 'sun', label: 'sun / sunlight / day / daytime / during the day / Have a good day!' },
        { art: 'moon', label: 'moon / moonlight / night / nighttime / at night / Goodnight!' },
        { art: { key: 'sun', bg: 'bright' }, label: 'bright' },
        { art: { key: 'moon', bg: 'dark' }, label: 'dark' },
        { art: 'sunflower', label: 'sunflowers' },
        { art: 'sunglasses', label: 'sunglasses' },
        { art: 'butterfly', label: 'butterfly' },
        { art: 'blacklight', label: 'blacklight' },
        { art: 'nightlight', label: 'nightlight' },
        { art: 'skylight', label: 'skylight' }
      ],
      script: 'Recap all 22 Lesson 29 words cleanly and wave: "Goodnight! Have a good day! Bye!"',
      tpr: 'Flutter butterfly + wave.',
      check: '409 cumulative words!'
    }
  ]);

  // ── LESSON 29.1: 7 Sports (7 in 7) ──────────────────────────────────────────
  EFZ.registerSlides('L29.1', [
    {
      type: 'title',
      beat: '7-in-7 Drill',
      heroArts: ['volleyball', 'hockey', 'baseball', 'golf', 'tennis'],
      headline: '7 Sports (7 in 7)',
      subline: 'Fast 7-minute comprehensible drill: volleyball, hockey, baseball, golf, tennis, net & tennis shoes!',
      script: 'Bring high energy! "Hi! 7 minutes of sports! Volleyball, hockey, ice hockey, baseball, golf, tennis, net, and tennis shoes!"',
      tpr: 'Mime swinging a tennis racket then tossing a ball.',
      check: 'Links directly to L20 "player" and L23 "soccer/football".'
    },
    {
      type: 'intro',
      beat: 'Volleyball, Hockey & Baseball',
      items: [
        { art: 'volleyball', label: 'volleyball' },
        { art: 'ice_hockey', label: 'hockey / ice hockey' },
        { art: 'baseball', label: 'baseball' }
      ],
      script: 'Act out every sport clearly! Bump ball overhead with both hands: "VOLLEYBALL! Over a net!" Hold stick low sweeping left-right: "HOCKEY — on cold ice: ICE HOCKEY!" Hold bat over shoulder & swing: "BASEBALL! Swing!"',
      tpr: 'Overhead volleyball set; low hockey stick sweep; big baseball bat swing!',
      check: 'Act one silently and ask: "Baseball or volleyball?"'
    },
    {
      type: 'intro',
      beat: 'Golf, Tennis, Tennis Shoes & Net',
      items: [
        { art: 'golf', label: 'golf · golfer · golfing' },
        { art: 'tennis', label: 'tennis' },
        { art: 'tennis_shoes', label: 'tennis shoes' },
        { art: 'hockey_net', label: 'net' }
      ],
      script: 'Putt gently downward toward floor: "GOLF! Grandpa Tom is GOLFING — he’s a GOLFER!" Swing forehand racket: "TENNIS! And comfortable shoes for running and playing → TENNIS SHOES! Look at the white strings in hockey, volleyball, and tennis → a NET!"',
      tpr: 'Gentle golf swing ("golfing"), crisp tennis forehand ("tennis"), tap real sneakers/shoes ("tennis shoes"), cross fingers like mesh ("net").',
      check: 'Run the Lesson 29.1 quiz ending: hockey player, tennis shoes, tennis player, golfer, volleyball player!'
    },
    {
      type: 'grid',
      beat: 'Fast 7-in-7 Check!',
      prompt: "Where's the volleyball / hockey / baseball / golf / tennis / net?",
      items: [
        { art: 'volleyball', label: 'volleyball' },
        { art: 'hockey', label: 'ice hockey' },
        { art: 'baseball', label: 'baseball' },
        { art: 'golf', label: 'golf / golfer / golfing' },
        { art: 'tennis', label: 'tennis' },
        { art: 'tennis_shoes', label: 'tennis shoes (and net!)' }
      ],
      script: 'Run a rapid-fire listening drill: "Where’s the golfer? Where are the tennis shoes? Where’s ice hockey? Where’s baseball? Where’s tennis? Where’s volleyball?"',
      tpr: 'Whole class acts the sport as each tile is clicked!',
      check: 'All 10 words verified.'
    },
    {
      type: 'review',
      beat: '7-in-7 Sports Review',
      items: [
        { art: 'volleyball', label: 'volleyball' },
        { art: 'ice_hockey', label: 'hockey / ice hockey' },
        { art: 'baseball', label: 'baseball' },
        { art: 'golf', label: 'golf / golfer / golfing' },
        { art: 'tennis', label: 'tennis' },
        { art: 'tennis_shoes', label: 'tennis shoes' },
        { art: 'hockey_net', label: 'net' }
      ],
      script: 'Recap briskly: "Volleyball, hockey, ice hockey, baseball, golf, tennis, tennis shoes, net, golfer, golfing! Bye!"',
      tpr: 'Golf swing + wave.',
      check: '419 cumulative words!'
    }
  ]);

  // ── LESSON 30: Come & Go! ───────────────────────────────────────────────────
  EFZ.registerSlides('L30', [
    {
      type: 'title',
      beat: 'Warm-up',
      heroArts: ['stop_sign', 'stoplight', { key: 'come_and_go', mode: 'come' }, 'butterfly_net'],
      headline: 'Come & Go!',
      subline: 'Stop, go, come, stoplight, stop sign, color tones, sky blue, sneakers, nets & O-vowel phonics!',
      script: 'Beckon warmly toward yourself then wave outward: "Hi! COME! GO! STOP! Today we move, check lights and colors, and hear how O sounds!"',
      tpr: 'Beckon toward chest ("come!"), point away ("go!"), palm up flat like a wall ("stop!").',
      check: 'Warm up with Lesson 29 "bright / dark" and Lesson 29.1 "tennis shoes / net".'
    },
    {
      type: 'tpr',
      beat: 'Stop, Go, Come + Stoplight & Stop Sign',
      art: 'stoplight',
      action: 'Green = GO! · Red = STOP! · Beckon = COME!',
      say: 'Red light: STOP! Green light: GO! Come here! Go there!',
      gesture: 'Stand in front of class: walk slowly away ("GO!"), slam flat hand out ("STOP!"), wave student 2 steps toward you ("COME here! Good!").',
      script: 'Demonstrate with your whole body! "This is a STOPLIGHT! Red means STOP! Green means GO! And this red octagon is a STOP SIGN! Stop! Now watch me: COME! Come here! GO! Go there! Stop, go, come!"',
      tpr: 'Students stand in place or step/freeze on "GO!", "STOP!", "COME!".',
      check: 'Play a 20-second Red Light / Green Light TPR game!'
    },
    {
      type: 'contrast',
      beat: 'Color Shades + Sky Blue',
      panels: [
        { art: { key: 'color_shades', color: 'blue' }, cue: 'DARK · BRIGHT · LIGHT', label: 'dark colors · bright colors · light colors' },
        { art: { key: 'color_swatch', color: 'sky_blue' }, cue: 'SKY BLUE', label: 'sky blue' },
        { art: 'sneakers', cue: 'SNEAKERS', label: 'tennis shoes = sneakers' }
      ],
      script: 'Tap the three blue circles left to right: "Look at blue! DARK blue (dark colors), BRIGHT blue (bright colors!), and LIGHT blue (light colors)! And the color of the daytime sky → SKY BLUE! Also in the US, tennis shoes are also called SNEAKERS!"',
      tpr: 'Squint on bright, whisper softly on light, press low on dark.',
      check: 'Point to dark vs light shirts/bags in the classroom!'
    },
    {
      type: 'contrast',
      beat: 'More Nets: Fishing Net & Butterfly Net',
      panels: [
        { art: 'fishing_net', cue: 'FISH + NET', label: 'fishing net' },
        { art: 'butterfly_net', cue: 'BUTTERFLY + NET', label: 'butterfly net' },
        { art: 'hockey_net', cue: 'HOCKEY + NET', label: 'hockey net' }
      ],
      script: 'Show how one word unlocks three tools! "Fisherman uses a FISHING NET! Kid catching butterflies uses a BUTTERFLY NET! Hockey player shoots into a HOCKEY NET!"',
      tpr: 'Scoop water ("fishing net"), swoop air ("butterfly net").',
      check: 'All three nets distinguished clearly.'
    },
    {
      type: 'matrix',
      beat: 'The O-Vowel Sound Showcase',
      alwaysShowText: true,
      heading: 'Same Letter "O" — 4 Sounds in Words You Know!',
      headers: ['Sound', 'Anchor Word', 'More Words You Know'],
      rows: [
        [{ art: 'stop_sign', text: '/ɑ/ (ah)' }, 'STOP', 'not · hockey · hot · box · dog'],
        [{ art: 'stoplight', text: '/oʊ/ (oh)' }, 'GO', "don't · no · cold · old · phone"],
        [{ art: { key: 'come_and_go', mode: 'come' }, text: '/ʌ/ (uh)' }, 'COME', 'sun · does · color · mother · love'],
        [{ art: 'shoe', text: '/uː/ (oo)' }, 'DO', 'two · shoe · too · who · food']
      ],
      script: 'Walk through the Lesson 30 mini-phonics highlight! "Listen to the O! STOP — ah, ah: not, hockey! GO — oh, oh: don’t, no! COME — uh, uh: sun, does, color! And DO — oo, oo: two, too, shoe!"',
      tpr: 'Drop jaw open for "ah" (stop), round lips "oh" (go), relax chin "uh" (come), kiss-shape "oo" (do).',
      check: '100% aligned with the Lesson 30 vowel showcase!'
    },
    {
      type: 'review',
      beat: 'Lesson 30 Review',
      items: [
        { art: 'stop_sign', label: 'stop / stop sign' },
        { art: 'stoplight', label: 'go / stoplight' },
        { art: { key: 'come_and_go', mode: 'come' }, label: 'come' },
        { art: { key: 'color_shades', color: 'blue' }, label: 'dark / bright / light colors' },
        { art: { key: 'color_swatch', color: 'sky_blue' }, label: 'sky blue' },
        { art: 'sneakers', label: 'sneakers' },
        { art: 'fishing_net', label: 'fishing net' },
        { art: 'butterfly_net', label: 'butterfly net' }
      ],
      script: 'Recap all 12 words: "Dark colors, bright colors, light colors, sky blue, sneakers, fishing net, butterfly net, stop, go, come, stoplight, stop sign! Bye!"',
      tpr: 'Beckon ("come") + wave!',
      check: '431 cumulative words!'
    }
  ]);

  // ── LESSON 31: Work, School, Home ───────────────────────────────────────────
  EFZ.registerSlides('L31', [
    {
      type: 'title',
      beat: 'Warm-up',
      heroArts: ['work', 'school', 'church', 'home'],
      headline: 'Work, School, Home',
      subline: 'See, place, work, church, school, home, schoolwork & homework!',
      script: 'Point gently below both eyes outward toward class: "Hi! I SEE you! Today: PLACES we go — WORK, SCHOOL, CHURCH, HOME — plus schoolwork and homework!"',
      tpr: 'Two fingers from eyes forward ("see!").',
      check: 'Link to "Where are you going? I’m going to..."'
    },
    {
      type: 'intro',
      beat: 'See & Place: Work vs. School',
      items: [
        { art: 'work', label: 'work (place / job)' },
        { art: 'school', label: 'school (place)' }
      ],
      script: 'Point from eyes outward: "What do you SEE? I SEE a cat! I SEE two PLACES! Sam goes to WORK! Lily goes to SCHOOL!"',
      tpr: 'Two fingers from eyes ("SEE!") → tap desk ("SCHOOL!") → carry briefcase ("WORK!").',
      check: 'Ask: "Where are WE right now? At SCHOOL!"'
    },
    {
      type: 'intro',
      beat: 'Church & Home',
      items: [
        { art: 'church', label: 'church (place)' },
        { art: 'home', label: 'home (place)' }
      ],
      script: 'Show two more places: "Look at these places: people go to CHURCH... and everyone comes HOME! I love my home!"',
      tpr: 'Draw roof over heart ("HOME").',
      check: 'Contrast "house" (building) vs "home" (your cozy place!).'
    },
    {
      type: 'compound',
      beat: 'Schoolwork vs. Homework',
      left: 'school',
      leftLabel: 'school / home',
      right: 'homework',
      rightLabel: 'work',
      result: 'homework',
      resultLabel: 'schoolwork (at school) · homework (at home)',
      script: 'Show a student’s notebook right here in class! "Work that kids do FOR/AT school → SCHOOLWORK! And schoolwork that kids take HOME and do AT home → HOMEWORK!"',
      tpr: 'Write on desk ("schoolwork") → walk arms home & write ("homework!").',
      check: 'Contrast "work" (job), "schoolwork", "homework".'
    },
    {
      type: 'grid',
      beat: 'Where Are You Going?',
      prompt: "Where's Sam / Lily going? (work, school, church, home, homework)",
      items: [
        { art: 'work', label: 'work' },
        { art: 'school', label: 'school' },
        { art: 'church', label: 'church' },
        { art: 'home', label: 'home' },
        { art: 'schoolwork', label: 'schoolwork / homework' },
        { art: 'coloring_book', label: 'coloring book (see!)' }
      ],
      script: 'Run a natural dialogue check: "Where’s Sam going? To work! Where’s Lily going? To school! Where do we do homework? At home! What do you SEE in Tile 6? A coloring book!"',
      tpr: 'Students point and wave "See you!"',
      check: 'All 8 Lesson 31 words verified.'
    },
    {
      type: 'tpr',
      beat: 'TPR: Where Are We? What Do You See?',
      art: 'school',
      action: 'Point around our classroom: "I see a book! We are at school!"',
      say: 'What do you see? I see people, chairs, and schoolwork! Bye — see you!',
      gesture: 'Teacher prompts: "I see something blue! What do you see?" Students point to blue things, books, and notebooks (schoolwork) in the room!',
      script: 'Look around together: "Do you SEE my phone? Yes! Do you SEE schoolwork on your desk? Yes! And after school... go HOME and do homework! Bye — see you!"',
      tpr: 'Point from eyes ("see") + wave ("see you!").',
      check: 'Natural spoken wrap-up.'
    },
    {
      type: 'review',
      beat: 'Lesson 31 Review',
      items: [
        { art: { key: 'maya', glasses: true }, label: 'see' },
        { art: 'city', label: 'place' },
        { art: 'work', label: 'work' },
        { art: 'church', label: 'church' },
        { art: 'school', label: 'school' },
        { art: 'home', label: 'home' },
        { art: 'schoolwork', label: 'schoolwork / homework' }
      ],
      script: 'Recap: "See, place, work, church, school, home, schoolwork, homework! Bye, see you!"',
      tpr: 'Two fingers from eyes ("see you!") + wave.',
      check: '439 cumulative words!'
    }
  ]);

  // ── LESSON 32: Stores & Shops ───────────────────────────────────────────────
  EFZ.registerSlides('L32', [
    {
      type: 'title',
      beat: 'Warm-up',
      heroArts: ['store', 'bag', 'handbag', 'popcorn'],
      headline: 'Stores & Shops',
      subline: 'Some vs. all, bag, handbag, purse, popcorn, easy vs. hard, store & shop!',
      script: 'Hold up your real backpack/bag: "Hi! What’s IN my BAG? Today: SOME vs ALL, handbag, purse, popcorn, EASY vs HARD, and STORE / SHOP!"',
      tpr: 'Hold bag open; gather half ("some") vs sweep all ("all").',
      check: 'Link to L12 "shop" (verb) → L32 "shop" (noun place!).'
    },
    {
      type: 'contrast',
      beat: 'Some vs. All',
      panels: [
        { art: { key: 'apple', count: 2 }, cue: 'SOME', label: 'some apples (not all)' },
        { art: { key: 'apple', count: 6 }, cue: 'ALL', label: 'ALL the apples!' }
      ],
      script: 'Hold 4–5 pens/coins on the desk: pick up 2 ("SOME pens!"), then scoop every single one ("ALL the pens!"). "Not one, not all — SOME! Every single one — ALL! Some people like coffee; ALL people need water!"',
      tpr: 'Scoop partial pile ("some") vs huge wide circle scooping everything ("all!").',
      check: 'Test with students: "Are ALL people here? Or SOME?"'
    },
    {
      type: 'intro',
      beat: 'Bags, Purse, Popcorn & Store / Shop',
      items: [
        { art: 'bag', label: 'bag' },
        { art: 'handbag', label: 'handbag / purse' },
        { art: 'popcorn', label: 'popcorn' },
        { art: 'store', label: 'store / shop' }
      ],
      script: 'Tap your bag: "A BAG! Small bag a woman carries in her hand or on her shoulder → a HANDBAG, or a PURSE! Pop fingers open like kernels popping: POPCORN! When you watch a movie, you eat popcorn! And a place where you shop and buy clothes/food → a STORE, or a SHOP!"',
      tpr: 'Sling purse over shoulder ("handbag / purse"); pop fists open fast ("popcorn!").',
      check: 'Remind: "shop" can be a verb (go shopping) AND a place (a coffee shop, a clothes shop!).'
    },
    {
      type: 'contrast',
      beat: 'Easy vs. Hard',
      panels: [
        { art: { key: 'number_badge', num: '1' }, cue: 'EASY! 😊', cueType: 'good', label: '1 + 1 = 2 → EASY!' },
        { art: 'rock', cue: 'HARD! 🪨', cueType: 'bad', label: 'Big rock / tough work → HARD!' }
      ],
      script: 'Breeze fingers lightly: "1 + 1? EASY! Saying ’cat’? EASY!" Knock knuckles on the desk and strain arms lifting an imaginary boulder: "HARD! A rock is HARD (not soft)! And difficult math/work is HARD! Learning English with pictures is EASY — NOT hard!"',
      tpr: 'Breezy wave ("Easy!") vs furrowed-brow heavy lifting ("Hard!").',
      check: 'Smile: "Is Lesson 1 easy or hard now? EASY!"'
    },
    {
      type: 'grid',
      beat: 'Where’s the ___?',
      prompt: 'Find the store, bag, purse, popcorn, or some vs all!',
      items: [
        { art: 'bag', label: 'bag' },
        { art: 'handbag', label: 'handbag' },
        { art: 'purse', label: 'purse' },
        { art: 'popcorn', label: 'popcorn' },
        { art: 'store', label: 'store / shop' },
        { art: 'coffee_shop', label: 'coffee shop' }
      ],
      script: 'Check every item briskly: "Where’s the popcorn? Where’s the purse? Where’s the store? Where’s the bag?"',
      tpr: 'Pop fingers for popcorn; sling purse.',
      check: 'All 10 Lesson 32 words covered.'
    },
    {
      type: 'review',
      beat: 'Lesson 32 Review',
      items: [
        { art: { key: 'apple', count: 2 }, label: 'some' },
        { art: { key: 'apple', count: 6 }, label: 'all' },
        { art: 'bag', label: 'bag' },
        { art: 'handbag', label: 'handbag' },
        { art: 'purse', label: 'purse' },
        { art: 'popcorn', label: 'popcorn' },
        { art: { key: 'number_badge', num: '1' }, label: 'easy' },
        { art: 'rock', label: 'hard' },
        { art: 'store', label: 'store / shop' }
      ],
      script: 'Recap: "Some, all, bag, handbag, purse, popcorn, easy, hard, store, shop! Bye!"',
      tpr: 'Breezy easy wave goodbye!',
      check: '449 cumulative words!'
    }
  ]);

  // ── LESSON 32.1: 7 Places (7 in 7) ──────────────────────────────────────────
  EFZ.registerSlides('L32.1', [
    {
      type: 'title',
      beat: '7-in-7 Places',
      heroArts: ['restaurant', 'hotel', 'airport', 'beach', 'park'],
      headline: '7 Places (7 in 7)',
      subline: 'Restaurant, hotel, airport, beach, park, field, mall + beach & field compounds!',
      script: 'Energize! "Hi! 7 new PLACES! Restaurant, hotel, airport, beach, park, field, and mall — let’s go!"',
      tpr: 'Point across horizon like visiting 7 exciting spots.',
      check: 'Links "place" (L31) → 7 specific public places.'
    },
    {
      type: 'intro',
      beat: 'Restaurant, Hotel, Airport, Mall',
      items: [
        { art: 'restaurant', label: 'restaurant' },
        { art: 'hotel', label: 'hotel' },
        { art: 'airport', label: 'airport' },
        { art: 'mall', label: 'mall' }
      ],
      script: 'Introduce clearly: "A place where you eat food (not home!) → a RESTAURANT! A big house where you sleep in a bed on a trip → a HOTEL! Where airplanes come and go → an AIRPORT! A huge building with LOTS of stores inside → a MALL!"',
      tpr: 'Eat politely ("restaurant"), sleep on hands ("hotel"), airplane wings ("airport"), carry shopping bags ("mall").',
      check: 'Ask: "Where do we see airplanes — hotel OR airport?"'
    },
    {
      type: 'intro',
      beat: 'Beach, Park & Field',
      items: [
        { art: 'beach', label: 'beach' },
        { art: 'park', label: 'park' },
        { art: 'field', label: 'field' },
        { art: 'water_park', label: 'water park' }
      ],
      script: 'Show outdoor places: "Sand, sun, water, palm trees → a BEACH! Green trees, grass, bench, kids playing → a PARK! A park with water slides → a WATER PARK! Big open green grass for sports → a FIELD!"',
      tpr: 'Swim/sunbathe ("beach"), swing on park swing ("park"), kick across open field ("field").',
      check: 'Lead directly into the beach & sports field compounds!'
    },
    {
      type: 'grid',
      beat: 'Beach & Field Compounds',
      prompt: 'Find beach ball, beach volleyball, beach chair, soccer field, football field, or baseball field!',
      items: [
        { art: 'beach_ball', label: 'beach ball' },
        { art: 'beach_volleyball', label: 'beach volleyball' },
        { art: 'beach_chair', label: 'beach chair' },
        { art: 'soccer_field', label: 'soccer field' },
        { art: 'football_field', label: 'football field' },
        { art: 'baseball_field', label: 'baseball field' }
      ],
      script: 'Connect prior words smoothly! "At the beach: a BEACH BALL, BEACH VOLLEYBALL, a BEACH CHAIR! On a field: a SOCCER FIELD, a FOOTBALL FIELD, a BASEBALL FIELD!"',
      tpr: 'Tap ball / spike volleyball / kick / swing bat.',
      check: '14 words total mastered effortlessly through compounds!'
    },
    {
      type: 'review',
      beat: '7 Places Review',
      items: [
        { art: 'restaurant', label: 'restaurant' },
        { art: 'hotel', label: 'hotel' },
        { art: 'airport', label: 'airport' },
        { art: 'beach', label: 'beach / beach ball / beach volleyball / beach chair' },
        { art: 'park', label: 'park / water park' },
        { art: 'field', label: 'field / soccer field / football field / baseball field' },
        { art: 'mall', label: 'mall' }
      ],
      script: 'Recap all 7 places & compounds and wave goodbye!',
      tpr: 'Airplane wings + wave!',
      check: 'Unit 6 complete (~463 cumulative words)!'
    }
  ]);
})(window);
