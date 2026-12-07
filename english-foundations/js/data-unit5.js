(function (global) {
  'use strict';
  const EFZ = global.EFZ = global.EFZ || {};

  // ── LESSON 23: What Do We Say in the US? ────────────────────────────────────
  EFZ.registerSlides('L23', [
    {
      type: 'title',
      beat: 'Warm-up',
      heroArts: ['flag_us', 'flag_uk', 'soccer_ball', 'football'],
      headline: 'What Do We Say in the US?',
      subline: 'Say/says, cute -y animal names, 8 countries, flags, soccer & football!',
      script: 'Touch fingers to lips and open outward: "Hi! Today: What do people SAY in the United States vs the UK? Plus cute words and FLAGS!"',
      tpr: 'Tap chin/lips outward ("say / says") and wave an imaginary flag.',
      check: 'Recap "rabbit, puppy, kitty, horse, bird, fish, dad, mom".'
    },
    {
      type: 'contrast',
      beat: 'Say / Says & Cute -y Words',
      panels: [
        { art: 'bunny_rabbit', cue: 'bunny / bunny rabbit', label: 'Kids say: bunny / bunny rabbit!' },
        { art: 'doggy', cue: 'doggy / puppy dog', label: 'doggy · puppy dog' },
        { art: 'kitty_cat', cue: 'kitty / kitty cat', label: 'kitty · kitty cat' },
        { art: 'horsy', cue: 'horsy · birdy · fishy', label: 'horsy · birdy · fishy · mommy · daddy' }
      ],
      script: 'Speak gently like talking to Lily & baby Leo: "Kids SAY cute words! Mom says... Dad says... Little kids say MOMMY and DADDY! Look at a rabbit → a BUNNY, or BUNNY RABBIT! Dog → DOGGY, PUPPY DOG! Cat → KITTY, KITTY CAT! Horse → HORSY! Bird → BIRDY! Fish → FISHY!"',
      tpr: 'Tap mouth ("say / says"), then pat cheeks gently for cute "-y" words!',
      check: 'Ask: "Does a big man say horsy, or does a little kid say horsy?"'
    },
    {
      type: 'intro',
      beat: 'Countries & Flags (Part 1)',
      items: [
        { art: 'world', label: 'country / countries' },
        { art: 'flag_us', label: 'flag · United States (US)' },
        { art: 'flag_uk', label: 'the UK' }
      ],
      script: 'Tap the globe & flags: "This is the world! Many COUNTRIES — one COUNTRY, many countries! Each country has a FLAG! This flag is the UNITED STATES — the US! And this flag is THE UK!"',
      tpr: 'Wave imaginary flag overhead ("flag!").',
      check: 'Contrast "United States" and "the UK" clearly.'
    },
    {
      type: 'grid',
      beat: '6 More Countries & Flags',
      prompt: 'Find China, India, Mexico, Canada, Brazil, or Colombia!',
      items: [
        { art: 'flag_china', label: 'China' },
        { art: 'flag_india', label: 'India' },
        { art: 'flag_mexico', label: 'Mexico' },
        { art: 'flag_canada', label: 'Canada' },
        { art: 'flag_brazil', label: 'Brazil' },
        { art: 'flag_colombia', label: 'Colombia' }
      ],
      script: 'Point slowly around the flags: "Look at these countries and flags! CHINA! INDIA! MEXICO! CANADA! BRAZIL! COLOMBIA! Where’s Brazil? Where’s India? Where’s Mexico? Where’s Canada? Where’s China? Where’s Colombia?"',
      tpr: 'Students point to each flag as you call the country name.',
      check: 'Pause for pointing before clicking each flag.'
    },
    {
      type: 'contrast',
      beat: 'Soccer Ball vs. Football (US vs. UK)',
      panels: [
        { art: 'flag_us', cue: 'In the US:', label: 'In the US, people say SOCCER (soccer ball)!' },
        { art: 'soccer_ball', cue: '⚽', label: 'US: soccer · UK: football' },
        { art: 'football', cue: '🏈', label: 'In the US, THIS is football!' }
      ],
      script: 'Kick foot lightly: "In the US, people say SOCCER — a SOCCER BALL! In the UK (and Brazil, Mexico, India!), people call THIS a FOOTBALL! And in the US, THIS brown ball (throw pass!) is called FOOTBALL!"',
      tpr: 'Mime kicking ("soccer / football") vs throwing an American football pass!',
      check: 'Neutral cultural framing: "In the US people say..."'
    },
    {
      type: 'review',
      beat: 'Lesson 23 Review',
      items: [
        { art: 'speak', label: 'say / says' },
        { art: 'bunny', label: 'bunny / bunny rabbit' },
        { art: 'doggy', label: 'doggy / puppy dog' },
        { art: 'kitty', label: 'kitty / kitty cat' },
        { art: 'horsy', label: 'horsy / birdy / fishy' },
        { art: 'parents', label: 'daddy / mommy' },
        { art: 'flag_us', label: 'country / flag / United States / the UK' },
        { art: 'flag_india', label: 'China / India / Mexico / Canada / Brazil / Colombia' },
        { art: 'soccer_ball', label: 'soccer / soccer ball / football' }
      ],
      script: 'Recap all 26 Lesson 23 words and wave goodbye!',
      tpr: 'Wave flag + kick soccer ball + wave bye!',
      check: '287 cumulative words!'
    }
  ]);

  // ── LESSON 24: Where Are You From? ──────────────────────────────────────────
  EFZ.registerSlides('L24', [
    {
      type: 'title',
      beat: 'Warm-up',
      heroArts: ['flag_japan', 'flag_italy', 'city', 'countryside'],
      headline: 'Where Are You From?',
      subline: 'From, also, sign, city vs. state vs. in the country & 6 new countries!',
      script: 'Point from a flag back toward Maya: "Hi! Where are you FROM? I’m from... Let’s learn 6 more countries, city, state, also, and sign!"',
      tpr: 'Sweep hand from a distant point back to your chest ("I am FROM...").',
      check: 'Warm up with Lesson 23 countries.'
    },
    {
      type: 'contrast',
      beat: 'From, Also & Sign',
      panels: [
        { art: 'flag_japan', cue: 'FROM', label: 'Where are you from? From Japan!' },
        { art: 'sign', cue: 'SIGN', label: 'sign (and ALSO!)' }
      ],
      script: 'Draw hand from map back to chest: "I’m FROM... Where are you FROM? Maya is from the US. Sam’s parents are FROM Colombia! ALSO — Sam is ALSO from Texas! Like TOO: also! And look on the street — a SIGN!"',
      tpr: 'Pull hand from far toward heart ("from"), tap two fingers together ("also"), hold flat rectangular sign ("sign").',
      check: 'Ask students: "Where are you from? Are you from [local city]?"'
    },
    {
      type: 'grid',
      beat: '6 More Countries',
      prompt: 'Find Italy, Indonesia, Morocco, Jordan, Israel, or Japan!',
      items: [
        { art: 'flag_italy', label: 'Italy' },
        { art: 'flag_indonesia', label: 'Indonesia' },
        { art: 'flag_morocco', label: 'Morocco' },
        { art: 'flag_jordan', label: 'Jordan' },
        { art: 'flag_israel', label: 'Israel' },
        { art: 'flag_japan', label: 'Japan' }
      ],
      script: 'Teach each flag cleanly: "ITALY! INDONESIA! MOROCCO! JORDAN! ISRAEL! JAPAN! Where’s Japan? Where’s Morocco? Where’s Indonesia? Where’s Jordan? Where’s Italy? Where’s Israel?"',
      tpr: 'Students point to each flag as named.',
      check: 'Check all 6 countries silently.'
    },
    {
      type: 'contrast',
      beat: 'In the City vs. State vs. In the Country',
      panels: [
        { art: 'city', cue: 'IN THE CITY', label: 'city / in the city' },
        { art: 'flag_texas', cue: 'STATE', label: 'state (e.g., Texas)' },
        { art: 'countryside', cue: 'IN THE COUNTRY', label: 'in the country' }
      ],
      script: 'Contrast clearly! "Lots of tall houses, cars, people → a CITY! Maya lives IN THE CITY! A big part of a country like Texas → a STATE! Now look: trees, grass, cows, horses, few houses → IN THE COUNTRY! Not city — IN THE COUNTRY!"',
      tpr: 'Stack hands tall ("in the city") vs sweep wide quiet flat horizon ("in the country").',
      check: 'Ask: "Do we live in the city or in the country?"'
    },
    {
      type: 'scene',
      beat: 'Cast Backstories: From + Also',
      art: { key: 'mashup', items: ['maya', 'flag_us', 'flag_mexico'], relation: 'and', bubble: 'From!' },
      label: 'Maya is from the US. Rosa is from Mexico — also from Texas!',
      script: 'Connect cast members with flags! "Look at Maya: she is FROM the US! Look at Grandma Rosa: she’s from Mexico, and she ALSO lives in Texas! Where are YOU from?"',
      tpr: 'Pull hand from flag back to chest ("from"), tap two fingers together ("also").',
      check: 'Invite 2–3 volunteers to point to their city/country gesture.'
    },
    {
      type: 'tpr',
      beat: 'TPR: City vs. In the Country',
      art: 'city',
      action: 'Stand tall (IN THE CITY) or spread quiet fields (IN THE COUNTRY)!',
      say: 'Where are horses and cows? In the country! Where are taxis and tall houses? In the city!',
      gesture: 'Teacher calls out clues ("taxis, tall houses" vs "horses, big trees, quiet"): class raises tall skyscraper hands for "city" or sweeps flat arms wide for "in the country"!',
      script: 'Play a quick TPR round: "Lots of taxis! IN THE CITY! Lots of horses and trees! IN THE COUNTRY! A sign on the street! SIGN!"',
      tpr: 'Whole class acts tall buildings vs wide fields.',
      check: 'Instant non-verbal check of city vs in the country.'
    },
    {
      type: 'review',
      beat: 'Lesson 24 Review',
      items: [
        { art: 'sign', label: 'sign' },
        { art: 'flag_italy', label: 'Italy' },
        { art: 'flag_indonesia', label: 'Indonesia' },
        { art: 'flag_morocco', label: 'Morocco' },
        { art: 'flag_jordan', label: 'Jordan' },
        { art: 'flag_israel', label: 'Israel' },
        { art: 'flag_japan', label: 'Japan' },
        { art: 'city', label: 'city / in the city / state' },
        { art: 'countryside', label: 'in the country / also / from' }
      ],
      script: 'Recap all 13 words: "Sign, Italy, Indonesia, Morocco, Jordan, Israel, Japan, city, state, in the country, in the city, also, from! Bye!"',
      tpr: 'Tall city hands → flat country hands → wave.',
      check: '300 cumulative words!'
    }
  ]);

  // ── LESSON 25: Do You Like This? ────────────────────────────────────────────
  EFZ.registerSlides('L25', [
    {
      type: 'title',
      beat: 'Warm-up',
      heroArts: ['panda', 'sheep', 'palm_tree', 'heart'],
      headline: 'Do You Like This?',
      subline: 'Good, bad, like / don’t like, else, sheep, panda bear & palm tree!',
      script: 'Show giant thumbs-up, then thumbs-down: "Hi! GOOD! BAD! Do you LIKE pandas? Let’s see what Lily loves!"',
      tpr: 'Thumbs up ("good / I like it!") vs thumbs down ("bad / I don’t like it!").',
      check: 'Warm up with "love" (L13).'
    },
    {
      type: 'contrast',
      beat: 'Good vs. Bad & Like',
      panels: [
        { art: 'pizza', cue: 'GOOD · I LIKE IT! 👍', cueType: 'good', label: 'good · I like this!' },
        { art: { key: 'apple', crossed: true }, cue: 'BAD · I DON’T LIKE IT 👎', cueType: 'bad', label: "bad · I don't like this!" }
      ],
      script: 'Smile with big thumbs-up: "GOOD! Mmm, good! I LIKE this! Do you like pizza? I like it!" Wrinkle nose with thumbs-down: "Yuck — BAD! I DON’T like this! Good for you... bad for you!"',
      tpr: 'Big smile + thumbs up ("good / like"); squint nose + thumbs down ("bad / don’t like").',
      check: 'Hold up chocolate/coffee vs trash: "Is this good OR bad?"'
    },
    {
      type: 'intro',
      beat: 'Sheep, Panda Bear & Palm Tree',
      items: [
        { art: 'sheep', label: 'sheep (1 sheep, 2 sheep!)' },
        { art: 'panda', label: 'panda bear' },
        { art: 'palm_tree', label: 'palm tree' }
      ],
      script: 'Point to Lily’s favorite things: "Look! What does Lily love? SHEEP! One sheep, two sheep! A PANDA BEAR! Black and white panda bear! And a PALM TREE! Do we have palm trees in our country? Yes!"',
      tpr: 'Fluffy arms ("sheep"), circles around eyes ("panda bear"), swaying tall arms ("palm tree").',
      check: 'Notice plural "sheep" stays "sheep"!'
    },
    {
      type: 'scene',
      beat: 'What ELSE? (The Word ELSE)',
      art: { key: 'mashup', items: ['lily', 'panda', 'sheep', 'palm_tree'], relation: 'and', bubble: 'What else?' },
      label: 'Lily likes pandas, sheep... what ELSE? Palm trees!',
      script: 'Model "else" effortlessly! "Lily likes panda bears... she likes sheep... what ELSE does Lily like? Oh — palm trees! What ELSE do you like? Tea, coffee, or what ELSE?"',
      tpr: 'Hold out one extra finger and tilt head ("What ELSE?").',
      check: 'Ask class: "I like dogs and cats — what ELSE?"'
    },
    {
      type: 'grid',
      beat: 'Do You Like This?',
      prompt: 'Thumbs up (like!) or thumbs down (don’t like!)',
      items: [
        { art: 'panda', label: 'panda bear' },
        { art: 'sheep', label: 'sheep' },
        { art: 'palm_tree', label: 'palm tree' },
        { art: 'chocolate', label: 'chocolate' },
        { art: 'ice_cream', label: 'ice cream' },
        { art: 'hot_dog', label: 'hot dog' }
      ],
      script: 'Let students vote with real thumbs up / thumbs down as you click each tile! "Do you like panda bears? Do you like ice cream? Do you like sheep?"',
      tpr: 'Whole class gives live 👍 or 👎!',
      check: 'Silent-period interactive polling!'
    },
    {
      type: 'review',
      beat: 'Lesson 25 Review',
      items: [
        { art: 'sheep', label: 'sheep' },
        { art: 'panda', label: 'panda bear' },
        { art: 'palm_tree', label: 'palm tree' },
        { art: 'pizza', label: 'good / like' },
        { art: { key: 'trash', crossed: true }, label: 'bad' },
        { art: 'question', label: 'else' }
      ],
      script: 'Recap: "Sheep, panda bear, palm tree, else, good, bad, like! Bye!"',
      tpr: 'Thumbs up + wave!',
      check: '307 cumulative words!'
    }
  ]);

  // ── LESSON 26: Nationalities & World Foods ──────────────────────────────────
  EFZ.registerSlides('L26', [
    {
      type: 'title',
      beat: 'Warm-up',
      heroArts: ['asia', 'africa', 'europe', 'sushi'],
      headline: 'Nationalities & World Foods',
      subline: '3 continents, 11 countries, 19 nationality adjectives, blouse, fries & world dishes!',
      script: 'Spin arms around a big circle: "Hi! Today we travel ALL around the world — Asia, Africa, Europe — countries, nationalities, and FOOD!"',
      tpr: 'Draw a big globe in the air.',
      check: 'Recap L23–24 countries first.'
    },
    {
      type: 'contrast',
      beat: 'Continents: Asia, Africa, Europe',
      panels: [
        { art: 'asia', cue: 'ASIA → ASIAN', label: 'Asia / Asian' },
        { art: 'africa', cue: 'AFRICA → AFRICAN', label: 'Africa / African' },
        { art: 'europe', cue: 'EUROPE → EUROPEAN', label: 'Europe / European' }
      ],
      script: 'Tap each highlighted world region clearly: "Look at the big world! Here is ASIA! People and food from Asia are ASIAN! Here is AFRICA → AFRICAN! Here is EUROPE → EUROPEAN!"',
      tpr: 'Point across each region on screen clearly.',
      check: 'Check: "Is Japan in Asia or Europe? Asia — Japanese, Asian!"'
    },
    {
      type: 'grid',
      beat: '11 New Countries (Part 1)',
      prompt: 'Find Russia, Korea, Argentina, Chile, Costa Rica, or Spain!',
      items: [
        { art: 'flag_russia', label: 'Russia → Russian' },
        { art: 'flag_korea', label: 'Korea → Korean' },
        { art: 'flag_argentina', label: 'Argentina → Argentinian' },
        { art: 'flag_chile', label: 'Chile → Chilean' },
        { art: 'flag_costa_rica', label: 'Costa Rica → Costa Rican' },
        { art: 'flag_spain', label: 'Spain → Spanish' }
      ],
      script: 'Point country + nationality smoothly: "RUSSIA → Russian! KOREA → Korean! ARGENTINA → Argentinian! CHILE → Chilean! COSTA RICA → Costa Rican! SPAIN → Spanish!"',
      tpr: 'Point to flag ("Country"), then pull gently to chest/person ("Nationality").',
      check: 'Students point to each flag on command.'
    },
    {
      type: 'grid',
      beat: '11 New Countries (Part 2) & Blouse',
      prompt: 'Find France, Germany, Nigeria, Portugal, Australia, or blouse!',
      items: [
        { art: 'flag_france', label: 'France → French' },
        { art: 'flag_germany', label: 'Germany → German' },
        { art: 'flag_nigeria', label: 'Nigeria → Nigerian' },
        { art: 'flag_portugal', label: 'Portugal → Portuguese' },
        { art: 'flag_australia', label: 'Australia → Australian' },
        { art: 'blouse', label: 'blouse' }
      ],
      script: 'Continue smoothly: "FRANCE → French! GERMANY → German! NIGERIA → Nigerian! PORTUGAL → Portuguese! AUSTRALIA → Australian! And look at clothes: a woman’s pretty shirt is called a BLOUSE!"',
      tpr: 'Touch shirt collar ("shirt vs blouse").',
      check: 'Point out French fries coming next!'
    },
    {
      type: 'grid',
      beat: 'World Foods & Nationalities',
      prompt: 'Match the food to the country!',
      items: [
        { art: 'bibimbap', label: 'bibimbap (Korean)' },
        { art: 'kimchi', label: 'kimchi (Korean)' },
        { art: 'sushi', label: 'sushi (Japanese)' },
        { art: 'gelato', label: 'gelato (Italian)' },
        { art: 'arepa', label: 'arepa (Colombian)' },
        { art: 'french_fries', label: 'french fries' }
      ],
      script: 'Mime eating delicious foods! "Look! From Korea: BIBIMBAP and KIMCHI — Korean food! From Japan: SUSHI — Japanese food! From Italy: GELATO — Italian ice cream! From Colombia: AREPA — Colombian food! And crispy potato sticks: FRENCH FRIES!"',
      tpr: 'Mime chopsticks ("sushi / bibimbap"), licking gelato ("gelato"), picking fries ("french fries").',
      check: 'Ask: "Is sushi Italian OR Japanese?"'
    },
    {
      type: 'matrix',
      beat: 'Complete Nationality Pattern Chart',
      alwaysShowText: true,
      heading: 'Country → Nationality Ending (-an / -ese / Special)',
      headers: ['Group', 'Countries → Nationalities'],
      rows: [
        [{ art: 'flag_us', text: '-an / -ian' }, 'American, Mexican, Canadian, Colombian, Italian, Korean, Russian, Argentinian, Chilean, Costa Rican, Nigerian, Australian'],
        [{ art: 'flag_china', text: '-ese' }, 'Chinese, Japanese, Portuguese'],
        [{ art: 'flag_uk', text: 'Special' }, 'French, German, Spanish, British']
      ],
      script: 'Walk slowly down all 19 nationalities so students hear every single one in rhythm! "America → American, Mexico → Mexican, Canada → Canadian, Colombia → Colombian, Italy → Italian... China → Chinese, Japan → Japanese, Portugal → Portuguese... France → French, Germany → German, Spain → Spanish, UK → British!"',
      tpr: 'Tap rhythm lightly on hand for "-an", "-ese", and special endings.',
      check: 'All 19 nationality adjectives explicitly modeled.'
    },
    {
      type: 'review',
      beat: 'Lesson 26 Review',
      items: [
        { art: 'blouse', label: 'blouse' },
        { art: 'french_fries', label: 'french fries' },
        { art: 'asia', label: 'Asia / Asian' },
        { art: 'africa', label: 'Africa / African' },
        { art: 'europe', label: 'Europe / European' },
        { art: 'bibimbap', label: 'bibimbap / kimchi' },
        { art: 'sushi', label: 'sushi' },
        { art: 'gelato', label: 'gelato' },
        { art: 'arepa', label: 'arepa' }
      ],
      script: 'Celebrate completing all countries, continents, foods, and 19 nationalities! Bye!',
      tpr: 'Wave goodbye!',
      check: '350 cumulative words!'
    }
  ]);

  // ── LESSON 27: Languages & Words ────────────────────────────────────────────
  EFZ.registerSlides('L27', [
    {
      type: 'title',
      beat: 'Warm-up',
      heroArts: ['language', 'word', 'speak', 'hummus'],
      headline: 'Languages & Words',
      subline: 'Word, language, speak, speaker, isn’t, 5 languages & Middle Eastern hummus!',
      script: 'Point to your mouth speaking smoothly: "Hi! I’m {teacher}. I SPEAK English! Today: WORD, LANGUAGE, SPEAK, SPEAKER, ISN’T, and HUMMUS!"',
      tpr: 'Make rippling sound waves out from mouth ("speak!").',
      check: 'Link nationalities (L26) → languages (L27).'
    },
    {
      type: 'contrast',
      beat: 'Word, Language, Speak & Isn’t',
      panels: [
        { art: 'word', cue: '1 WORD', label: 'dog = one word · cat = one word' },
        { art: 'language', cue: 'LANGUAGE', label: 'English is a language.' },
        { art: 'speak', cue: 'SPEAK / SPEAKER', label: 'I speak English. English speaker.' },
        { art: { key: 'apple', crossed: true }, cue: "IS NOT → ISN'T", label: "An apple isn't an animal!" }
      ],
      script: 'Hold up 1 finger: "Dog = one WORD! Cat = one WORD! Many words together = a LANGUAGE! I SPEAK English — I’m an English SPEAKER! And remember IS NOT → ISN’T! English ISN’T French! A cat ISN’T a dog!"',
      tpr: 'Hold 1 finger ("word"), wave 5 fingers together ("language"), wave from lips ("speak"), cross arms ("isn’t").',
      check: 'Ask: "How many words is ’blue sky’? One... two words!"'
    },
    {
      type: 'matrix',
      beat: '5 World Languages',
      alwaysShowText: true,
      heading: 'Languages People Speak',
      headers: ['Language', 'Example Script', 'Where Spoken'],
      rows: [
        [{ art: 'flag_us', text: 'English' }, 'Hello! How are you?', 'US, UK, Canada, Australia...'],
        [{ art: 'flag_jordan', text: 'Arabic' }, 'مرحبا (Marhaba)', 'Jordan, Morocco, Middle East'],
        [{ art: 'flag_israel', text: 'Hebrew' }, 'שלום (Shalom)', 'Israel'],
        [{ art: 'flag_india', text: 'Hindi' }, 'नमस्ते (Namaste)', 'India'],
        [{ art: 'middle_east', text: 'Persian' }, 'سلام (Salam)', 'Iran / Persian speakers']
      ],
      script: 'Point warmly across each row: "People in the US speak ENGLISH! In Jordan and Morocco, people speak ARABIC! In Israel, HEBREW! In India, HINDI! And PERSIAN! What language do YOU speak?"',
      tpr: 'Touch mouth and point gently to each flag/region.',
      check: 'Note: "Arabic isn’t Hindi; English isn’t Persian."'
    },
    {
      type: 'scene',
      beat: 'Middle East & Hummus',
      art: { key: 'mashup', items: ['middle_east', 'hummus'], relation: 'and' },
      label: 'Middle East → Middle Eastern food: hummus!',
      script: 'Point to the map highlight and tasty bowl: "Look here — this region is the MIDDLE EAST! Food from the Middle East is MIDDLE EASTERN! And look at this delicious food — HUMMUS! Hummus is a Middle Eastern food!"',
      tpr: 'Dip an imaginary chip/bread into hummus bowl!',
      check: 'Ask: "Is sushi Middle Eastern OR Japanese? Is hummus Middle Eastern? Yes!"'
    },
    {
      type: 'grid',
      beat: 'Where’s the Language / Food?',
      prompt: "Match the country/region to the language or food (isn't!)!",
      items: [
        { art: 'flag_india', label: 'Hindi (India)' },
        { art: 'flag_jordan', label: 'Arabic (Middle East)' },
        { art: 'flag_israel', label: 'Hebrew' },
        { art: 'hummus', label: 'hummus (Middle Eastern)' },
        { art: 'word', label: 'word / speak' },
        { art: { key: 'sushi', crossed: true }, label: "Sushi isn't Middle Eastern!" }
      ],
      script: 'Run a fast check: "Where’s Hindi? Where’s Arabic? Where’s Middle Eastern food? Look at Tile 6 — sushi ISN’T Middle Eastern!"',
      tpr: 'Students point before highlight.',
      check: 'All 13 L27 words checked interactively.'
    },
    {
      type: 'tpr',
      beat: 'Classroom Language Check',
      art: 'speak',
      action: 'Yes or No? "An apple isn’t a dog!"',
      say: "I'm a {teacherGender}. I speak English. An apple isn't a dog!",
      gesture: 'Teacher makes silly "isn’t" claims ("A cat ISN’T a phone!", "Hummus ISN’T Japanese!"): students nod YES or shake head NO!',
      script: 'Play with ISN’T naturally: "A horse ISN’T a fish! Right! Hindi ISN’T French! Wait — is a dog a bird? No, a dog ISN’T a bird!"',
      tpr: 'Class nods or crosses arms ("isn’t").',
      check: 'Tests comprehension of "isn’t" and "language".'
    },
    {
      type: 'review',
      beat: 'Lesson 27 Review',
      items: [
        { art: 'word', label: 'word' },
        { art: 'language', label: 'language / English / Arabic / Hebrew / Hindi / Persian' },
        { art: 'speak', label: 'speak / speaker' },
        { art: { key: 'cat', crossed: true }, label: "isn't" },
        { art: 'middle_east', label: 'Middle East / Middle Eastern' },
        { art: 'hummus', label: 'hummus' }
      ],
      script: 'Recap all 13 words: "Word, language, speak, speaker, isn’t, English, Arabic, Hebrew, Hindi, Persian, Middle East, Middle Eastern, hummus! Bye!"',
      tpr: 'Speak gesture + wave.',
      check: '363 cumulative words!'
    }
  ]);

  // ── LESSON 28: Light & Colors! ──────────────────────────────────────────────
  EFZ.registerSlides('L28', [
    {
      type: 'title',
      beat: 'Warm-up',
      heroArts: ['light', 'lighthouse', { key: 'color_swatch', color: 'orange' }, { key: 'color_swatch', color: 'purple' }, { key: 'color_swatch', color: 'pink' }],
      headline: 'Light & Colors!',
      subline: 'Sign language, orange, purple, pink, orange juice, light, lighthouse & Thailand/Iceland/Somalia!',
      script: 'Point up toward the ceiling lights or switch lights off/on briefly if helpful: "Hi! Look — LIGHT! And look — COLORS! Orange, purple, pink!"',
      tpr: 'Flick fingers open like a bright bulb ("LIGHT!") and wiggle hands gently ("SIGNING!").',
      check: 'Recap red, blue, black, white, yellow, green!'
    },
    {
      type: 'intro',
      beat: 'Orange, Purple, Pink & Color',
      items: [
        { art: { key: 'color_swatch', color: 'orange' }, label: 'color · orange' },
        { art: { key: 'color_swatch', color: 'purple' }, label: 'purple' },
        { art: { key: 'color_swatch', color: 'pink' }, label: 'pink' }
      ],
      script: 'Point to each bright color: "What COLOR? Red, blue, yellow, green — those are COLORS! New colors: ORANGE! PURPLE! PINK!"',
      tpr: 'Point to any orange/purple/pink items on slides or students’ bags/shirts.',
      check: 'Review all 9 colors learned so far!'
    },
    {
      type: 'compound',
      beat: 'Compound 1: Orange + Juice',
      left: { key: 'color_swatch', color: 'orange' },
      leftLabel: 'orange',
      right: 'juice',
      rightLabel: 'juice',
      result: 'orange_juice',
      resultLabel: 'orange juice',
      script: 'Build it: "An orange fruit (and the color orange!) + juice = ORANGE JUICE! Good morning drink!"',
      tpr: 'Squeeze an orange, then sip juice.',
      check: 'Click R to reveal orange juice.'
    },
    {
      type: 'contrast',
      beat: 'Sign Language / Signing & Light / Lighthouse',
      panels: [
        { art: 'sign_language', cue: 'SIGNING', label: 'sign language / signing' },
        { art: 'light', cue: 'LIGHT', label: 'light' },
        { art: 'lighthouse', cue: 'LIGHTHOUSE', label: 'lighthouse' }
      ],
      script: 'Move hands smoothly like signing: "Remember ’language’? Speaking with your HANDS is SIGN LANGUAGE — SIGNING! Now tap the bulb (or room light!): LIGHT! And a house/tower with a big light for boats → a LIGHTHOUSE!"',
      tpr: 'Sign hands gently ("sign language / signing"); blink fingers like lighthouse beam!',
      check: 'Contrast "sign" (street sign L24) vs "sign language / signing" (L28).'
    },
    {
      type: 'grid',
      beat: 'Thailand, Iceland, Somalia & Languages',
      prompt: 'Find Thailand, Iceland, Somalia, Icelandic, Somali, or Hmong!',
      items: [
        { art: 'flag_thailand', label: 'Thailand' },
        { art: 'flag_iceland', label: 'Iceland → Icelandic' },
        { art: 'flag_somalia', label: 'Somalia → Somali' },
        { art: 'language', label: 'Hmong (language)' },
        { art: 'lighthouse', label: 'lighthouse' },
        { art: 'orange_juice', label: 'orange juice' }
      ],
      script: 'Teach the final country-language set cleanly: "Look! THAILAND! ICELAND — very cold, lots of ice! People speak ICELANDIC! SOMALIA — people speak SOMALI! And another Asian language: HMONG!"',
      tpr: 'Shiver playfully for "Iceland"!',
      check: 'All 15 Lesson 28 words covered clearly.'
    },
    {
      type: 'tpr',
      beat: 'TPR: Find the Color in Class!',
      art: { key: 'color_swatch', color: 'purple' },
      action: 'Point to something ORANGE, PURPLE, PINK, or a LIGHT!',
      say: 'Where is a light? Where is pink? Where is orange?',
      gesture: 'Call out colors + "light": students point to real lights in the ceiling and clothes/bags/notebooks matching orange, purple, pink, red, blue, green!',
      script: 'Look around the room: "Where is a LIGHT? Point up! Where is PINK? Where is BLUE? Where is BLACK?"',
      tpr: 'Students point silently around their own classroom.',
      check: 'Zero-bag live color drill.'
    },
    {
      type: 'review',
      beat: 'Lesson 28 Review',
      items: [
        { art: 'sign_language', label: 'sign language / signing' },
        { art: { key: 'color_swatch', color: 'orange' }, label: 'color / orange' },
        { art: { key: 'color_swatch', color: 'purple' }, label: 'purple' },
        { art: { key: 'color_swatch', color: 'pink' }, label: 'pink' },
        { art: 'orange_juice', label: 'orange juice' },
        { art: 'light', label: 'light' },
        { art: 'lighthouse', label: 'lighthouse' },
        { art: 'flag_thailand', label: 'Thailand / Hmong' },
        { art: 'flag_iceland', label: 'Iceland / Icelandic' },
        { art: 'flag_somalia', label: 'Somalia / Somali' }
      ],
      script: 'Recap all 15 words cleanly and wave goodbye!',
      tpr: 'Signing hands + wave!',
      check: '378 cumulative words!'
    }
  ]);

  // ── LESSON 28.1: 7 Farm Animals (7 in 7) ────────────────────────────────────
  EFZ.registerSlides('L28.1', [
    {
      type: 'title',
      beat: '7-in-7 Drill',
      heroArts: ['cow', 'pig', 'goat', 'duck', 'donkey'],
      headline: '7 Farm Animals (7 in 7)',
      subline: 'Fast, joyful 7-minute comprehensible drill: cow, pig, piglet, goat, duck, duckling, donkey & milking!',
      script: 'Energize the pace! "Hi! 7 minutes, 7 animals! Cow, pig, piglet, goat, duck, duckling, donkey — let’s go!"',
      tpr: 'Quick animal ears/horns/beaks warm-up.',
      check: 'Keep energy upbeat and fast-paced through this 7-animal review!'
    },
    {
      type: 'intro',
      beat: 'Cow, Pig & Piglet',
      items: [
        { art: 'cow', label: 'cow' },
        { art: 'pig', label: 'pig' },
        { art: 'piglet', label: 'piglet (baby pig!)' }
      ],
      script: 'Make small curved cow horns on head: "COW! Cows say moo! Black and white cow!" Push nose up gently like a snout: "PIG! Pink pig! Oink oink! And a cute baby pig is called a PIGLET! Pig... piglet!"',
      tpr: 'Curved horns ("cow"); pig snout ("pig"); tiny pinch snout ("piglet").',
      check: 'Compare kitten/puppy/chick (L13) → piglet (L28.1)!'
    },
    {
      type: 'intro',
      beat: 'Goat, Duck, Duckling & Donkey',
      items: [
        { art: 'goat', label: 'goat' },
        { art: 'duck', label: 'duck' },
        { art: 'duckling', label: 'duckling (baby duck!)' },
        { art: 'donkey', label: 'donkey' }
      ],
      script: 'Touch chin for little goat beard: "GOAT! Baa!" Make flat duck bill with hand: "DUCK! Quack quack! And a baby duck → a DUCKLING!" Put two long floppy ears up: "And long ears like a small horse → a DONKEY! Hee-haw!"',
      tpr: 'Chin beard ("goat"); quacking hand bill ("duck / duckling"); tall floppy donkey ears ("donkey").',
      check: 'Contrast "horse" vs "donkey"!'
    },
    {
      type: 'scene',
      beat: 'Milking & Cow Milk',
      art: 'milking',
      label: 'Milking a cow → cow milk!',
      script: 'Mime pulling gently downward with both hands into a bucket: "Look! We get MILK from a cow — COW MILK! What is she doing? MILKING! Milking a cow gives us cow milk!"',
      tpr: 'Alternating gentle downward milking motion into an imaginary pail.',
      check: 'Connect "milk" (L09) → "cow milk / milking" (L28.1).'
    },
    {
      type: 'grid',
      beat: 'Fast 7-in-7 Check!',
      prompt: "Where's the cow / pig / piglet / goat / duck / duckling / donkey?",
      items: [
        { art: 'donkey', label: 'donkey' },
        { art: 'duck', label: 'duck' },
        { art: 'cow', label: 'cow' },
        { art: 'pig', label: 'pig' },
        { art: 'duckling', label: 'duckling' },
        { art: 'goat', label: 'goat' }
      ],
      script: 'Run a rapid-fire pointing drill: "Where’s the donkey? Here! Where’s the duck? Here! Where’s the cow? Where’s the pig? Where’s the duckling? Where’s the goat? Good job!"',
      tpr: 'Fast pointing + animal sound!',
      check: 'Students point instantaneously.'
    },
    {
      type: 'review',
      beat: '7-in-7 Review',
      items: [
        { art: 'cow', label: 'cow / cow milk / milking' },
        { art: 'pig', label: 'pig' },
        { art: 'piglet', label: 'piglet' },
        { art: 'goat', label: 'goat' },
        { art: 'duck', label: 'duck' },
        { art: 'duckling', label: 'duckling' },
        { art: 'donkey', label: 'donkey' }
      ],
      script: 'Rapid finale: "Cow, pig, piglet, goat, duck, duckling, donkey, cow milk, milking! Bye-bye!"',
      tpr: 'Wave goodbye!',
      check: 'Unit 5 complete (~387 cumulative words)!'
    }
  ]);
})(window);
