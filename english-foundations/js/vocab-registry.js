(function (global) {
  'use strict';
  const EFZ = global.EFZ = global.EFZ || {};

  const CAST = [
    {
      id: 'maya',
      name: 'Maya',
      role: 'Mom · Woman',
      introLesson: 'L01',
      summary: 'Warm, expressive storyteller who introduces clothes, pregnancy news, family tree, and everyday actions.',
      art: 'maya'
    },
    {
      id: 'sam',
      name: 'Sam',
      role: 'Dad · Man',
      introLesson: 'L01',
      summary: 'Maya’s husband. Helps contrast man/woman, he/she, glasses, vehicles, and family relationships.',
      art: 'sam'
    },
    {
      id: 'lily',
      name: 'Lily',
      role: 'Daughter · Girl',
      introLesson: 'L02',
      summary: 'Maya & Sam’s curious daughter (pigtails & yellow bows). Loves pandas, sheep, palm trees, and coloring books.',
      art: 'lily'
    },
    {
      id: 'leo',
      name: 'Leo',
      role: 'Son · Baby',
      introLesson: 'L02',
      summary: 'Starts as a baby photo, arrives in Maya’s pregnancy/birth arc (L12 & L35), and grows across the series.',
      art: 'leo'
    },
    {
      id: 'rosa',
      name: 'Grandma Rosa',
      role: 'Grandmother · Reader',
      introLesson: 'L19',
      summary: 'Maya’s mom. Models grandma, grandparents, reading glasses, and reading books.',
      art: 'rosa'
    },
    {
      id: 'tom',
      name: 'Grandpa Tom',
      role: 'Grandfather',
      introLesson: 'L19',
      summary: 'Maya’s dad. Models grandfather, fishing, and driving.',
      art: 'tom'
    },
    {
      id: 'ben',
      name: 'Ben',
      role: 'Brother · Gamer · Single',
      introLesson: 'L19',
      summary: 'Maya’s younger brother. Models brother, video games, motorcycle, and single.',
      art: 'ben'
    },
    {
      id: 'sara',
      name: 'Sara',
      role: 'Sister · Dating',
      introLesson: 'L19',
      summary: 'Maya’s sister. Together with Alex, models dating, girlfriend, boyfriend, couple, and in love.',
      art: 'sara'
    },
    {
      id: 'alex',
      name: 'Alex',
      role: 'Sara’s Boyfriend',
      introLesson: 'L22',
      summary: 'Sara’s partner for couple/dating/in love contrasts alongside Ben (single) and Maya & Sam (married).',
      art: 'alex'
    },
    {
      id: 'max',
      name: 'Max & Mimi',
      role: 'Family Dog & Cat',
      introLesson: 'L01',
      summary: 'Recurring pets appearing from Lesson 1 through Lesson 39 mashups and storybooks.',
      art: 'max_mimi'
    }
  ];

  const UNITS = [
    {
      id: 1,
      title: 'Naming Your World',
      subtitle: 'Lessons 1–5 · Identity, people, animals, numbers 1–5, plurals & have/do',
      mediaStatus: 'photo',
      lessonIds: ['L01', 'L02', 'L03', 'L04', 'L05']
    },
    {
      id: 2,
      title: 'Describing & Placing Things',
      subtitle: 'Lessons 6–10 · Quantities, cups & drinks, adjectives, need/too & colors in/on',
      mediaStatus: 'photo',
      lessonIds: ['L06', 'L07', 'L08', 'L09', 'L10']
    },
    {
      id: 3,
      title: 'Actions, Clothes & Weather',
      subtitle: 'Lessons 11–16 · Putting, he/she/it/they, cute babies, clothing, hot/cold & weather',
      mediaStatus: 'photo',
      lessonIds: ['L11', 'L12', 'L13', 'L14', 'L15', 'L16']
    },
    {
      id: 4,
      title: 'Knowing, Making & Family',
      subtitle: 'Lessons 17–22 · Tea & my/your/our, possessives, family tree, games, real/fake & relationships',
      mediaStatus: 'photo',
      lessonIds: ['L17', 'L18', 'L19', 'L20', 'L21', 'L22']
    },
    {
      id: 5,
      title: 'Countries, Languages & Colors',
      subtitle: 'Lessons 23–28.1 · US vs UK, world maps, likes, nationalities, languages & farm animals',
      mediaStatus: 'photo',
      lessonIds: ['L23', 'L24', 'L25', 'L26', 'L27', 'L28', 'L28.1']
    },
    {
      id: 6,
      title: 'Day, Night, Sports & Places',
      subtitle: 'Lessons 29–32.1 · Sky & sun/moon, 7 sports, come/go/stop, daily places & 7 destinations',
      mediaStatus: 'photo',
      lessonIds: ['L29', 'L29.1', 'L30', 'L31', 'L32', 'L32.1']
    },
    {
      id: 7,
      title: 'Direction, Food, Giving & Wanting',
      subtitle: 'Lessons 33–36 · Inside/outside/up/down, object pronouns, foods, give/take & cameras',
      mediaStatus: 'photo',
      lessonIds: ['L33', 'L34', 'L34.1', 'L35', 'L36']
    },
    {
      id: 8,
      title: 'Everything, Vehicles & Storybooks',
      subtitle: 'Lessons 37–39 · Indefinite pronouns, driving & flying vehicles, and cumulative storybooks',
      mediaStatus: 'photo',
      lessonIds: ['L37', 'L38', 'L39']
    }
  ];

  // Exact 43 videos from playlist PLoQjhQuO0mXktEK_Cbemz2x19chABBTaO in exact order,
  // paired 1-to-1 with the official cumulative vocabulary list.
  const LESSONS = [
    {
      id: 'L01',
      playlistIndex: 1,
      unit: 1,
      youtubeId: 'IwM7h9QFvas',
      title: "Hi, I'm {teacher}!",
      originalTitle: "Hi, I'm Maya! - Comprehension Led English Lesson 1",
      duration: '14 min',
      focus: 'Contractions from day one (I am → I’m, What is → What’s, Where is → Where’s), th [ð], 8 nouns with 3 photos each, and, doghouse',
      props: ['Your phone', 'This laptop (computer)', 'A toy or photo of a dog and a cat'],
      newWords: [
        'hi', 'hello', 'I', "I'm", 'this', 'what', "what's", 'where', "where's", 'here', 'and', 'bye',
        'man', 'woman', 'dog', 'cat', 'phone', 'computer', 'car', 'house', 'doghouse'
      ]
    },
    {
      id: 'L02',
      playlistIndex: 2,
      unit: 1,
      youtubeId: 'jOuNG7ev8VE',
      title: 'Photo of a Baby',
      originalTitle: 'Photo of a Baby - Easy English Lesson 2',
      duration: '21 min',
      focus: 'Statement → question (This is → Is this?, Sam is → Is Sam?, I am → Am I?), not, yes/no, that/that’s, who, or, of, ph = f',
      props: ['Phone & laptop (contrast this vs that)', 'A one-dollar bill', 'A photo on your phone'],
      newWords: [
        'not', 'yes', 'no', 'that', "that's", 'who', 'or', 'of',
        'girl', 'boy', 'baby', 'bird', 'horse', 'fish', 'photo'
      ]
    },
    {
      id: 'L03',
      playlistIndex: 3,
      unit: 1,
      youtubeId: 'VxhXtgkEkNE',
      title: 'Plurals and People',
      originalTitle: 'Plurals and People - Easy English Lesson 3',
      duration: '22 min',
      focus: '15 plural pairs (man → men, baby → babies, fish → fish), person → people, who’s, this/that/these/those, 1 is · 2+ are, a glass of water',
      props: ['A glass of water', 'A book', 'A five-dollar bill', 'Classroom things near and far'],
      newWords: [
        'these', 'those', 'are', 'men', 'women', "who's",
        'person', 'people', 'kid', 'kids', 'water', 'book', 'glass', 'zebra', 'for'
      ]
    },
    {
      id: 'L04',
      playlistIndex: 4,
      unit: 1,
      youtubeId: 'bpfH_z9deO0',
      title: 'Money and Clothes',
      originalTitle: 'Money and Clothes - Easy English Lesson 4',
      duration: '20 min',
      focus: 'Counting 1–3, th [θ]/[ð], money/food/clothes (no “a”), a/an, Is this…? Are these…?, starfish, for: food for cats → cat food',
      props: ['Three one-dollar bills or taka notes', 'A ball, a rock, eggs, a paper star', 'Some clothes and some food'],
      newWords: [
        'one', 'two', 'three', 'dollar', 'money', 'food', 'clothes', 'ball', 'rock', 'egg', 'an', 'star', 'starfish'
      ]
    },
    {
      id: 'L05',
      playlistIndex: 5,
      unit: 1,
      youtubeId: 'LvqQzvgYcwg',
      title: 'Now I Have Glasses!',
      originalTitle: 'Now I have glasses! - Easy English Lesson 5',
      duration: '25 min',
      focus: 'Numbers 4–5, we/we’re, have/has, do/don’t/does/doesn’t/any, vehicles & boathouse/houseboat',
      props: ['Glasses (to wear) and a drinking glass', 'An empty wallet and four notes', 'A toy or paper fish'],
      newWords: [
        'four', 'five', 'we', "we're", 'have', 'has', 'do', "don't", 'does', "doesn't", 'any', 'now', 'thank you',
        'boat', 'bicycle', 'bike', 'glasses', 'houseboat', 'boathouse', 'this one'
      ]
    },
    {
      id: 'L06',
      playlistIndex: 6,
      unit: 2,
      youtubeId: 'ZCY2J-la0pQ',
      title: 'Lots of Turtles',
      originalTitle: 'Lots of Turtles - Easy English Lesson 6',
      duration: '20 min',
      focus: 'Six; a few vs a lot of / lots of / many; a little (money, food, water); How many?; turtles, planes & beds',
      props: ['1–6 pens or coins on the table', 'Water bottle (a little vs a lot of water)'],
      newWords: [
        'turtle', 'airplane', 'plane', 'bed', 'six', 'pilot',
        'a few', 'a lot', 'lots', 'many', 'a little', 'how many'
      ]
    },
    {
      id: 'L07',
      playlistIndex: 7,
      unit: 2,
      youtubeId: '2xSecbDcf3M',
      title: 'A Cup of Coffee',
      originalTitle: 'A Cup of Coffee - Easy English Lesson 7',
      duration: '16 min',
      focus: 'Seven; I drink / I don\u2019t drink / he doesn\u2019t; a cup of; people, animals & things; It\u2019s not a ___; What am I?',
      props: ['A cup or water bottle (for drink)'],
      newWords: [
        'seven', 'cup', 'coffee', 'cup of coffee', 'drink', 'people', 'animal', 'thing', 'movie', 'mermaid', 'mercat'
      ]
    },
    {
      id: 'L08',
      playlistIndex: 8,
      unit: 2,
      youtubeId: 's-BxgWlLnUo',
      title: 'First Adjectives',
      originalTitle: 'First Adjectives - Easy English Lesson 8',
      duration: '26 min',
      focus: 'Eight; big/large vs small/little; old vs new; a vs an; red, blue, black; This car is blue / These cars are blue',
      props: ['Something big vs small in the room (chair vs pen)', 'Red/blue/black objects or clothes in class'],
      newWords: [
        'eight', 'big', 'large', 'small', 'little', 'old', 'new', 'red', 'blue', 'black', 'is called', 'an'
      ]
    },
    {
      id: 'L09',
      playlistIndex: 9,
      unit: 2,
      youtubeId: 'QjB-2MyWMmA',
      title: 'You Need Socks & Shoes',
      originalTitle: 'You Need Socks & Shoes - Easy English Lesson 9',
      duration: '20 min',
      focus: 'Nine; you / you’re; Do you have …? Yes, I do; need / needs; too & me too; milk, shoes, socks & black coffee',
      props: ['Point to your shoes & socks', 'Point to students (you / you’re)'],
      newWords: [
        'nine', 'you', "you're", 'need', 'too', 'me too', 'milk', 'shoe', 'sock', 'black coffee'
      ]
    },
    {
      id: 'L10',
      playlistIndex: 10,
      unit: 2,
      youtubeId: '633kdTFRzV8',
      title: 'Girls in White Dresses',
      originalTitle: 'Girls in White Dresses - Easy English Lesson 10',
      duration: '26 min',
      focus: 'Prepositions in & on, white/yellow/black & white, furniture, trees, flowers & compounds',
      props: ['Classroom table & chair (put book ON table, hand IN bag)', 'Something white in class'],
      newWords: [
        'ten', 'lady', 'guy', 'white', 'yellow', 'black-and-white',
        'dress', 'tree', 'flower', 'table', 'chair', 'seat', 'treehouse', 'car seat', 'coffee table',
        'in', 'on'
      ]
    },
    {
      id: 'L11',
      playlistIndex: 11,
      unit: 3,
      youtubeId: 'zyy6f0OKiks',
      title: 'Baskets & Boxes',
      originalTitle: 'Baskets & Boxes - Easy English Lesson 11',
      duration: '23 min',
      focus: 'Containers, putting/drinking actions, compounds (shoebox, basketball), taxi & Texas',
      props: ['Your bag or a pencil box + pen (put IN / ON)', 'Water bottle (drinking)'],
      newWords: [
        'box', 'basket', 'shoebox', 'basketball', 'put', 'putting', 'drinking', 'taxi', 'Texas'
      ]
    },
    {
      id: 'L12',
      playlistIndex: 12,
      unit: 3,
      youtubeId: '19m-7cw3_Xk',
      title: "Maya's Big News!",
      originalTitle: "I'm Pregnant! - Easy English Lesson 12",
      duration: '26 min',
      focus: 'Subject pronouns (he/she/it/they), pregnant story beat, food/drink compounds & actions',
      props: ['Point to students for he / she / they', 'Phone/laptop for it'],
      newWords: [
        'pregnant', 'he', 'she', 'it', 'they', "he's", "she's", "it's", "they're",
        'juice', 'apple', 'pizza', 'apple tree', 'apple juice', 'juice box', 'pizza box', 'flowering',
        'eat', 'watch', 'shop', 'ride', 'elephant'
      ]
    },
    {
      id: 'L13',
      playlistIndex: 13,
      unit: 3,
      youtubeId: '_2VpVN0FuKA',
      title: 'Cute Things',
      originalTitle: 'Cute Things - Easy English Lesson 13',
      duration: '24 min',
      focus: 'cute & pretty, baby animals (kitten, puppy, chicken, chick), mother, child & love',
      props: ['Heart hand gesture for love', 'All baby animals & scenes on slide'],
      newWords: [
        'cute', 'pretty', 'kitten', 'puppy', 'chicken', 'chick', 'mother', 'child', 'love'
      ]
    },
    {
      id: 'L14',
      playlistIndex: 14,
      unit: 3,
      youtubeId: 'Y2Wv4tS4WYA',
      title: 'What Are You Wearing?',
      originalTitle: 'What are You Wearing??? - Easy English Lesson 14',
      duration: '25 min',
      focus: 'Clothing items + action contrast: put on vs have on vs wear',
      props: ['Teacher’s & students’ shirt, T-shirt, jeans, jacket/coat, glasses'],
      newWords: [
        'T-shirt', 'shirt', 'coat', 'hat', 'jeans', 'makeup', 'put on', 'have on', 'wear'
      ]
    },
    {
      id: 'L15',
      playlistIndex: 15,
      unit: 3,
      youtubeId: '29T4HxfBWqE',
      title: 'So Much Chocolate!',
      originalTitle: 'So Much Chocolate! - Easy English Lesson 15',
      duration: '24 min',
      focus: 'Intensifiers (very, really, so, how much, very much, so much), hot/cold & hot chocolate',
      props: ['TPR fan yourself (hot) & shiver/hug arms (cold)'],
      newWords: [
        'very', 'really', 'so', 'how much', 'very much', 'so much',
        'hot', 'cold', 'chocolate', 'hot chocolate', "It's cold", "It's hot"
      ]
    },
    {
      id: 'L16',
      playlistIndex: 16,
      unit: 3,
      youtubeId: 'Yr2GEfkjU1k',
      title: 'Rain, Snow & Ice',
      originalTitle: 'Rain, Snow & Ice - Easy English Lesson 16',
      duration: '24 min',
      focus: 'Weather (rain, snow, ice) + summer/winter compound treats & fishing',
      props: ['TPR fluttering rain fingers, falling snow, shivering on ice'],
      newWords: [
        'rain', 'snow', 'ice', "It's raining", "It's snowing",
        'raincoat', 'snowman', 'snowshoes', 'hot dog', 'ice cream', 'iced coffee', 'ice water',
        'fishing', 'ice fishing'
      ]
    },
    {
      id: 'L17',
      playlistIndex: 17,
      unit: 4,
      youtubeId: 'oArqml5p_QA',
      title: 'Are You a Tea Person?',
      originalTitle: 'Are You a Tea Person? - Easy English Lesson 17',
      duration: '25 min',
      focus: 'know, make, green/greenhouse, tea varieties, name & my/your/our',
      props: ['Point to self (my), student (your), whole class (our)', 'Name tag / laptop'],
      newWords: [
        'know', 'make', 'green', 'greenhouse', 'tea', 'iced tea', 'green tea', 'black tea',
        'teacup', 'drink', 'name', 'my', 'your', 'our'
      ]
    },
    {
      id: 'L18',
      playlistIndex: 18,
      unit: 4,
      youtubeId: 'jCJHg-K7vXw',
      title: 'Machines, Motorcycles & Possessives',
      originalTitle: 'Machines & Motorcycles & Possessive Pronouns - Easy English Lesson 18',
      duration: '27 min',
      focus: 'Machines, heavy vehicles, rabbit, possessive ’s / s’ and his/her/its/their',
      props: ['Hold up your hand (hand), student’s pen/bag (his/her/their)'],
      newWords: [
        'machine', 'ice machine', 'coffee maker', 'hand', 'motorcycle', 'truck', 'semi truck', 'rabbit',
        "'s", "s'", 'his', 'her', 'its', 'their'
      ]
    },
    {
      id: 'L19',
      playlistIndex: 19,
      unit: 4,
      youtubeId: '3_aLe1aLf8s',
      title: 'Our Family',
      originalTitle: 'Our Family - Easy English Lesson 19',
      duration: '21 min',
      focus: 'Complete nuclear & sibling family roles on Maya & Sam’s family tree',
      props: ['None — full interactive Maya & Sam Family Tree on slide'],
      newWords: [
        'family', 'father', 'dad', 'mom', 'parents',
        'brother', 'sister', 'son', 'daughter', 'husband', 'wife'
      ]
    },
    {
      id: 'L20',
      playlistIndex: 20,
      unit: 4,
      youtubeId: '8Am1TIB7EZg',
      title: 'Games & Grandkids',
      originalTitle: 'Games & Grandkids - Easy English Lesson 20',
      duration: '29 min',
      focus: 'Grandparents & grandkids, read/play, -er agent nouns (gamer, player, reader, biker)',
      props: ['A book (read)', 'Your phone (video)'],
      newWords: [
        'grandmother', 'grandfather', 'grandma', 'grandpa', 'grandparents',
        'granddaughter', 'grandson', 'grandkids', 'grandchildren',
        'video', 'video game', 'read', 'play', 'game', 'reading glasses', 'Bible',
        'gamer', 'player', 'reader', 'biker'
      ]
    },
    {
      id: 'L21',
      playlistIndex: 21,
      unit: 4,
      youtubeId: 'AVV7wM3lmZA',
      title: 'Is That For Real?',
      originalTitle: 'Is That For Real? - Easy English Lesson 21',
      duration: '24 min',
      focus: 'real vs fake, plants & watering, toys, catfish & "about"',
      props: ['Real pen/water vs imaginary/drawn item on slide', 'Optional classroom plant'],
      newWords: [
        'catfish', 'playhouse', 'toy', 'plant', 'houseplant', 'planter box',
        'to plant', 'to water', 'real', 'fake', 'about'
      ]
    },
    {
      id: 'L22',
      playlistIndex: 22,
      unit: 4,
      youtubeId: 'EiYDyawCp4w',
      title: 'Single, Dating, or Married?',
      originalTitle: 'Single, Dating, or Married? - Easy English Lesson 22',
      duration: '22 min',
      focus: 'Relationship status (single, dating, married, couple, in love), friend, robot & still',
      props: ['Mime wedding ring finger vs single/couple with cast slides'],
      newWords: [
        'couple', 'friend', 'girlfriend', 'boyfriend', 'single', 'dating', 'married',
        'single mom', 'single dad', 'in love', 'robot', 'still'
      ]
    },
    {
      id: 'L23',
      playlistIndex: 23,
      unit: 5,
      youtubeId: 'X1NjoFicqnE',
      title: 'What Do We Say in the US?',
      originalTitle: 'What Do We Say in the US? - Easy English Lesson 23',
      duration: '24 min',
      focus: 'say/says, diminutive animal/family names (-y), countries, flags & US vs UK football/soccer',
      props: ['Speech-bubble gesture at mouth for say / says'],
      newWords: [
        'say', 'says', 'bunny', 'bunny rabbit', 'doggy', 'puppy dog', 'kitty', 'kitty cat',
        'horsy', 'birdy', 'fishy', 'daddy', 'mommy', 'country', 'flag',
        'United States', 'the UK', 'China', 'India', 'Mexico', 'Canada', 'Brazil', 'Colombia',
        'soccer', 'soccer ball', 'football'
      ]
    },
    {
      id: 'L24',
      playlistIndex: 24,
      unit: 5,
      youtubeId: '9XDGzaBBUaw',
      title: 'Where Are You From?',
      originalTitle: 'Where Are You From? - Easy English Lesson 24',
      duration: '22 min',
      focus: 'from, also, sign, city vs state vs country, 6 more countries (Italy, Indonesia, Morocco, Jordan, Israel, Japan)',
      props: ['Local city/country gestures ("I’m from...")'],
      newWords: [
        'sign', 'Italy', 'Indonesia', 'Morocco', 'Jordan', 'Israel', 'Japan',
        'city', 'state', 'in the country', 'in the city', 'also', 'from'
      ]
    },
    {
      id: 'L25',
      playlistIndex: 25,
      unit: 5,
      youtubeId: 'J9N2DdNNmEc',
      title: 'Do You Like This?',
      originalTitle: 'Do You Like This? - Easy English Lesson 25',
      duration: '21 min',
      focus: 'like / don’t like, good / bad, else, plus sheep, panda bear & palm tree',
      props: ['Thumbs up (good / like) & thumbs down (bad / don’t like)'],
      newWords: [
        'sheep', 'panda bear', 'palm tree', 'else', 'good', 'bad', 'like'
      ]
    },
    {
      id: 'L26',
      playlistIndex: 26,
      unit: 5,
      youtubeId: 'Dd89NZkz2xI',
      title: 'Nationalities & World Foods',
      originalTitle: 'Nationalities - Easy English Lesson 26',
      duration: '25 min',
      focus: 'Continents, 11 new countries, 19 nationality adjectives, blouse & world foods',
      props: ['Interactive flags & food cards on slides'],
      newWords: [
        'blouse', 'french fries',
        'Russia', 'Korea', 'Argentina', 'Chile', 'Costa Rica', 'Spain', 'France', 'Germany', 'Nigeria', 'Portugal', 'Australia',
        'Asia', 'Asian', 'Africa', 'African', 'Europe', 'European',
        'bibimbap', 'kimchi', 'sushi', 'gelato', 'arepa',
        'American', 'Mexican', 'Canadian', 'Colombian', 'Italian', 'Korean', 'Russian',
        'Argentinian', 'Chilean', 'Costa Rican', 'Nigerian', 'Australian',
        'Chinese', 'Japanese', 'Portuguese', 'French', 'German', 'Spanish', 'British'
      ]
    },
    {
      id: 'L27',
      playlistIndex: 27,
      unit: 5,
      youtubeId: 'jfFZFUa6TxI',
      title: 'Languages & Words',
      originalTitle: 'Languages & Words - Easy English Lesson 27',
      duration: '24 min',
      focus: 'word, language, speak, speaker, isn’t, 5 languages & Middle East / hummus',
      props: ['Count words on fingers; gesture speaking mouth'],
      newWords: [
        'word', 'language', 'speak', 'speaker', "isn't",
        'English', 'Arabic', 'Hebrew', 'Hindi', 'Persian',
        'Middle East', 'Middle Eastern', 'hummus'
      ]
    },
    {
      id: 'L28',
      playlistIndex: 28,
      unit: 5,
      youtubeId: 'KRrvO30CitE',
      title: 'Light & Colors!',
      originalTitle: 'Light & Colors! - Easy English Lesson 28',
      duration: '22 min',
      focus: 'sign language / signing, orange, purple, pink, light, lighthouse, Thailand/Iceland/Somalia & languages',
      props: ['Classroom light switch (light on/off)', 'Orange/purple/pink items in class'],
      newWords: [
        'sign language', 'signing', 'color', 'orange', 'purple', 'pink', 'orange juice',
        'light', 'lighthouse', 'Thailand', 'Iceland', 'Somalia', 'Icelandic', 'Somali', 'Hmong'
      ]
    },
    {
      id: 'L28.1',
      playlistIndex: 29,
      unit: 5,
      youtubeId: 'Hs4xRHEyeWA',
      title: '7 Farm Animals (7 in 7)',
      originalTitle: 'Farm Animals in English - Beginner English Class',
      duration: '7 min',
      focus: 'Fast-paced 7-minute comprehensible drill on 7 farm animals + baby animals & milking',
      props: ['TPR animal sounds & milking gesture'],
      newWords: [
        'cow', 'pig', 'piglet', 'goat', 'duck', 'duckling', 'donkey', 'cow milk', 'milking'
      ]
    },
    {
      id: 'L29',
      playlistIndex: 30,
      unit: 6,
      youtubeId: 'POjHEkIdaRQ',
      title: 'Day & Night',
      originalTitle: 'Day & Night - Easy English Lesson 29',
      duration: '21 min',
      focus: 'sky, sun, moon, day/night, bright/dark, compounds & Goodnight / Have a good day!',
      props: ['Classroom lights on (bright) vs dim/hands over eyes (dark/night)'],
      newWords: [
        'YouTuber', 'sky', 'sun', 'moon', 'sunlight', 'moonlight',
        'day', 'night', 'daytime', 'nighttime', 'during the day', 'at night',
        'bright', 'dark', 'sunflowers', 'sunglasses', 'butterfly', 'blacklight', 'nightlight', 'skylight',
        'Goodnight!', 'Have a good day!'
      ]
    },
    {
      id: 'L29.1',
      playlistIndex: 31,
      unit: 6,
      youtubeId: 'QYfJD3iQnHo',
      title: '7 Sports (7 in 7)',
      originalTitle: 'Sports Vocabulary - Beginner English Class',
      duration: '8 min',
      focus: 'Fast-paced 7-minute comprehensible drill on 5 core sports, tennis shoes, net & golf',
      props: ['TPR mime swinging golf club, tennis racket, volleyball spike, hockey stick'],
      newWords: [
        'volleyball', 'hockey', 'ice hockey', 'baseball', 'golf', 'tennis',
        'tennis shoes', 'net', 'golfer', 'golfing'
      ]
    },
    {
      id: 'L30',
      playlistIndex: 32,
      unit: 6,
      youtubeId: 'NEkJzL09taw',
      title: 'Come & Go!',
      originalTitle: 'Come & Go! - Easy English Lesson 30',
      duration: '23 min',
      focus: 'stop/go/come + O-vowel phonics, dark/bright/light colors, sky blue, sneakers & nets',
      props: ['Teacher & volunteer students step forward (come!), walk away (go!), freeze (stop!)'],
      newWords: [
        'dark colors', 'bright colors', 'light colors', 'sky blue', 'sneakers',
        'fishing net', 'butterfly net', 'stop', 'go', 'come', 'stoplight', 'stop sign'
      ]
    },
    {
      id: 'L31',
      playlistIndex: 33,
      unit: 6,
      youtubeId: 'rueuUuKjdWs',
      title: 'Work, School, Home',
      originalTitle: 'Work, School, Home - Easy English Lesson 31',
      duration: '25 min',
      focus: 'see, place, work/school/church/home, schoolwork & homework (+ coloring book)',
      props: ['Notebook & pen in class (schoolwork vs homework)', 'Point to eyes (see)'],
      newWords: [
        'see', 'place', 'work', 'church', 'school', 'home', 'schoolwork', 'homework'
      ]
    },
    {
      id: 'L32',
      playlistIndex: 34,
      unit: 6,
      youtubeId: 'CoP7bVKsnWc',
      title: 'Stores & Shops',
      originalTitle: 'Stores & Shops - Easy English Lesson 32',
      duration: '25 min',
      focus: 'some vs all, bag/handbag/purse, popcorn, easy vs hard, store & shop',
      props: ['Your bag/backpack (some things vs all things)', 'Easy vs hard physical mime'],
      newWords: [
        'some', 'all', 'bag', 'handbag', 'purse', 'popcorn', 'easy', 'hard', 'store', 'shop'
      ]
    },
    {
      id: 'L32.1',
      playlistIndex: 35,
      unit: 6,
      youtubeId: 'EErChV5rOrs',
      title: '7 Places (7 in 7)',
      originalTitle: 'Beach, Airport, Park & More - Beginner English Class',
      duration: '10 min',
      focus: '7 everyday destinations + beach & sports field compounds',
      props: ['None — rich illustrated destination scenes & compounds on slide'],
      newWords: [
        'restaurant', 'hotel', 'airport', 'beach', 'park', 'field', 'mall',
        'beach ball', 'beach volleyball', 'beach chair', 'water park',
        'soccer field', 'football field', 'baseball field'
      ]
    },
    {
      id: 'L33',
      playlistIndex: 36,
      unit: 7,
      youtubeId: 'ivRLOa5K4yg',
      title: 'Inside, Outside, Up & Down',
      originalTitle: 'Inside, Outside, Up & Down - Easy English Lesson 33',
      duration: '24 min',
      focus: 'Spatial & phrasal verbs: inside/outside, up/down, go in/out/up/down, eat in/out/up, drink up & jeep',
      props: ['Classroom door (inside/outside)', 'Stand up / sit down', 'Pen inside/outside bag'],
      newWords: [
        'out', 'up', 'down', 'inside', 'outside',
        'go up', 'go down', 'go out', 'go in', 'eat out', 'eat in', 'eat up', 'drink up', 'jeep'
      ]
    },
    {
      id: 'L34',
      playlistIndex: 37,
      unit: 7,
      youtubeId: 'Z4YbFleYylE',
      title: 'Stuff & Garbage',
      originalTitle: 'Stuff & Garbage - Easy English Lesson 34',
      duration: '19 min',
      focus: 'Object pronouns (her/him/us/them), either/neither & stuff/trash/garbage',
      props: ['Classroom trash bin', 'Bag of random classroom stuff (keys, pens, paper)', 'Point to him/her/us/them'],
      newWords: [
        'her', 'him', 'us', 'them', 'either', 'neither', 'stuff', 'trash', 'garbage'
      ]
    },
    {
      id: 'L34.1',
      playlistIndex: 38,
      unit: 7,
      youtubeId: '2I2WIJd8VUk',
      title: 'Fruits, Veggies & Hamburgers',
      originalTitle: 'Fruits & Veggies & Hamburgers - Beginner English Class',
      duration: '17 min',
      focus: 'Core food vocabulary, cake compounds, burger variants & vegetarian',
      props: ['None — full menu & food compound slides'],
      newWords: [
        'bread', 'rice', 'fruit', 'vegetables', 'veggies', 'cheese', 'cake',
        'hamburger', 'burger', 'cheeseburger', 'sandwich',
        'cheesecake', 'cupcake', 'rice cake', 'fruitcake', 'vegetarian'
      ]
    },
    {
      id: 'L35',
      playlistIndex: 39,
      unit: 7,
      youtubeId: 'pCJa1hXB84Q',
      title: 'Give & Take',
      originalTitle: 'Give & Take - Easy English Lesson 35',
      duration: '25 min',
      focus: 'give & take, gift/present, birthday, takeout food, give birth (baby Leo!) & give/take a ride',
      props: ['Hand a pen to a student (give) & take it back (take)'],
      newWords: [
        'gift', 'present', 'birthday', 'give', 'take',
        'give birth', 'take out', 'takeout food', 'take a ride', 'give a ride'
      ]
    },
    {
      id: 'L36',
      playlistIndex: 40,
      unit: 7,
      youtubeId: 'iZ1BKZIavhw',
      title: 'I Want to Take a Picture!',
      originalTitle: 'I Want to Take a Picture! - Easy English Lesson 36',
      duration: '23 min',
      focus: 'want (+ want to / want someone to), picture, selfie, photographer, camera & take a photo',
      props: ['Your phone camera (mime take a picture / take a selfie!)'],
      newWords: [
        'picture', 'selfie', 'photographer', 'camera', 'take a picture', 'take a photo', 'want'
      ]
    },
    {
      id: 'L37',
      playlistIndex: 41,
      unit: 8,
      youtubeId: 'LcX6W5Z5kYQ',
      title: 'Something for Everyone!',
      originalTitle: 'Something for Everyone! - Easy English Lesson 37',
      duration: '30 min',
      focus: 'Complete 4×4 indefinite pronoun matrix (some-/any-/every-/no-) + mouse',
      props: ['Hide a pen in your hand/bag (something vs nothing)', 'Point to everyone in class'],
      newWords: [
        'something', 'someone', 'somebody', 'somewhere',
        'anything', 'anyone', 'anybody', 'anywhere',
        'everything', 'everyone', 'everybody', 'everywhere',
        'nothing', 'no one', 'nobody', 'nowhere',
        'mouse'
      ]
    },
    {
      id: 'L38',
      playlistIndex: 42,
      unit: 8,
      youtubeId: 'z5L7rATRRJ4',
      title: 'Drive the Bus & Fly the Plane',
      originalTitle: 'Drive the Bus & Fly the Plane - Easy English Lesson 38',
      duration: '26 min',
      focus: 'mice (irregular plural), vehicles (bus, van, helicopter, train, ship, drone), drive vs fly & driver/trucker/pilot',
      props: ['TPR steering wheel (drive) vs outstretched airplane wings (fly)'],
      newWords: [
        'mice', 'vehicle', 'bus', 'school bus', 'van', 'helicopter', 'train', 'ship', 'drone',
        'fly', 'drive', 'driver', 'trucker', 'pilot', "driver's seat"
      ]
    },
    {
      id: 'L39',
      playlistIndex: 43,
      unit: 8,
      youtubeId: '4AwseM0-8Zg',
      title: "Let's Read Some Books!",
      originalTitle: "Let's Read Some Books! - Easy English Lesson",
      duration: '16 min',
      focus: 'Cumulative Storybook Finale: read 3 illustrated picture books built purely from Lessons 1–38!',
      props: ['Hold a real book open like reading a story to the class'],
      newWords: []
    }
  ];

  const LESSON_MAP = Object.create(null);
  LESSONS.forEach((l, idx) => {
    l.order = idx;
    LESSON_MAP[l.id] = l;
  });

  function getLesson(id) {
    return LESSON_MAP[id] || LESSONS[0];
  }

  function getKnownWordsBefore(id) {
    const idx = LESSONS.findIndex(l => l.id === id);
    if (idx <= 0) return [];
    const seen = new Set();
    const out = [];
    for (let i = 0; i < idx; i++) {
      for (const w of LESSONS[i].newWords) {
        const key = w.toLowerCase();
        if (!seen.has(key)) {
          seen.add(key);
          out.push(w);
        }
      }
    }
    return out;
  }

  function getKnownWordsIncluding(id) {
    const idx = LESSONS.findIndex(l => l.id === id);
    if (idx < 0) return [];
    const seen = new Set();
    const out = [];
    for (let i = 0; i <= idx; i++) {
      for (const w of LESSONS[i].newWords) {
        const key = w.toLowerCase();
        if (!seen.has(key)) {
          seen.add(key);
          out.push(w);
        }
      }
    }
    return out;
  }

  function getTotalWordCount() {
    const seen = new Set();
    for (const l of LESSONS) {
      for (const w of l.newWords) seen.add(w.toLowerCase());
    }
    return seen.size;
  }

  EFZ.CAST = CAST;
  EFZ.UNITS = UNITS;
  EFZ.LESSONS = LESSONS;
  EFZ.getLesson = getLesson;
  EFZ.getKnownWordsBefore = getKnownWordsBefore;
  EFZ.getKnownWordsIncluding = getKnownWordsIncluding;
  EFZ.getTotalWordCount = getTotalWordCount;
})(window);
