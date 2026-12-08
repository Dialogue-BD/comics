(function (global) {
  'use strict';
  const EFZ = global.EFZ = global.EFZ || {};
  EFZ.SLIDES = EFZ.SLIDES || Object.create(null);
  EFZ.registerSlides = function (id, slides) { EFZ.SLIDES[id] = slides; };

  // ── LESSON 1: Hi, I'm {teacher}! ────────────────────────────────────────────
  // Rebuilt Dec 2026 to follow Beth's Lesson 1 beat by beat
  // (tools/beth-analysis/L01.transcript.md). Spine: I am → I'm, What is → What's,
  // Where is → Where's, and the noun routine What's this? → This is a ___ → photos → review.
  EFZ.registerSlides('L01', [
    {
      type: 'title',
      beat: 'Lesson 1 · Hi!',
      heroArts: ['maya', 'sam', 'lily', 'dog'],
      headline: "Hi, I'm {teacher}!",
      subline: 'I am → I’m · What’s this? · Where’s the dog? · 9 first words',
      script: 'Hold up one finger: "Lesson one." Wave, tap your chest, then point to your name: "Hi! I\'m {teacher}. I\'m {teacher}. I\'m {teacher}."',
      tpr: 'Wave on "Hi", thumb to chest on "I’m", point to a name tag (or write your name on the board) on your name. Same three moves every time.',
      check: 'Say your name three times, slowly. Students only watch and listen. No translation.'
    },
    {
      type: 'form',
      beat: 'I am → I’m',
      art: 'hand',
      heading: 'I am → I’m',
      steps: [
        { from: 'I am', to: "I'm", say: "I am. I'm." },
        { text: "Hi, I'm {teacher}.", emph: ["I'm"] }
      ],
      script: 'Thumb to chest: "I am... I\'m." Point at the board as the A drops out and the apostrophe pops in. Then wave: "Hi, I\'m {teacher}."',
      tpr: 'Two fingers together for "I am", squeeze them into one fist for "I’m".',
      check: 'Beth shows this change three times in her lesson. This is the first. Do not explain it, just show it.'
    },
    {
      type: 'contrast',
      beat: 'Hi! Hello!',
      panels: [
        { art: 'maya', cue: 'Hi!', label: "Hi, I'm Maya." },
        { art: 'sam', cue: 'Hello!', label: "Hello. I'm Sam.", voice: 'sam' }
      ],
      script: 'Point to Maya and wave: "Hi, I\'m Maya." Point to Sam and wave: "Hello. I\'m Sam." Shake hands with the air.',
      tpr: 'Wave for "Hi" and "Hello"; thumb to chest for "I’m".',
      check: 'Wave at a student and say "Hi!" Let them wave back.'
    },
    {
      type: 'intro',
      beat: 'This is Sam. This is Lily.',
      items: [
        { art: 'sam', label: "I'm Maya, and this is Sam." },
        { art: 'lily', label: "I'm Maya, and this is Lily. This is Lily." }
      ],
      script: 'Tap your chest, then open your palm toward Sam: "I\'m Maya, and this is Sam." Then toward Lily: "And this is Lily. This is Lily."',
      tpr: 'Thumb to chest for "I’m", open palm toward the person for "this is".',
      check: 'Open your palm toward a student: "This is Rafi." Students hear "this is" for a person.'
    },
    {
      type: 'form',
      beat: 'This · th [ð]',
      art: { key: 'phone', pointer: 'this' },
      heading: 'this · th [ð]',
      steps: [
        { text: 'this · this · this · this', emph: ['this'], say: 'This, this, this, this.' },
        { text: 'th · th · this', emph: ['th', 'this'], note: 'Tongue between your teeth. Turn your voice on.', say: 'Th... th... this. This.' }
      ],
      script: 'Touch seven things on your desk one by one: "This, this, this, this, this, this, this." Then show your mouth: tongue between your teeth: "Th... th... this."',
      tpr: 'Touch an object on every "this". Show your tongue between your teeth for "th".',
      check: 'Let students whisper "th" with you. A buzz on the lips is good.'
    },
    {
      type: 'form',
      beat: 'What is → What’s',
      art: { key: 'question' },
      heading: 'What is this? → What’s this?',
      steps: [
        { from: 'What is this?', to: "What's this?", say: "What is this? What's this?" },
        { from: 'I am', to: "I'm", say: "I am. I'm." },
        { from: 'What is', to: "What's", say: "What is. What's." },
        { text: "What's this? What is this? What's this?", emph: ["What's"] }
      ],
      script: 'Hold up a strange object, shrug, puzzled face: "What is this? What is this?" Then show the change: "What is... What\'s. I am... I\'m. What is... What\'s. What\'s this?"',
      tpr: 'Palms up and shrug for "What?". Squeeze two fingers into a fist for every contraction.',
      check: 'Beth pairs What’s with I’m on purpose. Point back to the I am → I’m line.'
    },
    {
      type: 'intro',
      beat: 'What’s this? A man',
      items: [
        { art: 'sam', label: "What's this? This is a man." },
        { art: 'tom', label: 'Man. Man.' },
        { art: 'ben', label: 'Man. Man.' }
      ],
      script: 'Shrug at the first photo: "What\'s this?" Wait two seconds. "This is a man. This is a man. Man. Man." Then point to the next photos: "Man. Man. Man. Man."',
      tpr: 'Shrug for "What’s this?", then point firmly for "This is a man".',
      check: 'Always pause two seconds after "What’s this?" so students can think of the word.'
    },
    {
      type: 'scene',
      beat: 'I’m a man',
      art: 'sam',
      voice: 'sam',
      label: "Sam: I'm a man. I'm a man.",
      script: 'Point to Sam, then use a man\'s voice and both thumbs to the chest: "I\'m a man. I\'m a man."',
      tpr: 'Both thumbs to your chest for "I’m a man".',
      check: 'A male student can say "I’m a man" if he wants to. Do not force speaking.'
    },
    {
      type: 'intro',
      beat: 'What’s this? A woman',
      items: [
        { art: 'maya', label: "What's this? This is a woman." },
        { art: 'rosa', label: 'Woman. Woman.' },
        { art: 'sara', label: 'Woman. Woman.' }
      ],
      script: 'Shrug: "What\'s this?" Pause. "This is a woman. This is a woman. Woman. Woman." Then: "Woman. Woman. Woman. Woman."',
      tpr: 'Shrug for the question, point for the answer.',
      check: 'Point back and forth: "Man. Woman. Man. Woman."'
    },
    {
      type: 'contrast',
      beat: 'Sam is a man. Maya is a woman.',
      panels: [
        { art: 'sam', cue: 'man', label: 'This is Sam. Sam is a man.' },
        { art: 'maya', cue: 'woman', label: "This is Maya. Maya is a woman. I'm a woman." }
      ],
      script: 'Open palm toward Sam: "This is Sam. Sam is a man." Toward Maya: "This is Maya. Maya is a woman." Thumb to your own chest: "I\'m a {teacherGender}."',
      tpr: 'Open palm for "this is"; thumb to chest for "I’m".',
      check: 'Point to a student: "Is he a man?" Nods are enough.'
    },
    {
      type: 'intro',
      beat: 'What’s this? A dog',
      items: [
        { art: 'dog', label: "What's this? This is a dog." },
        { art: { key: 'dog', size: 'big' }, label: 'Dog. Dog.' },
        { art: 'puppy', label: 'Dog. Dog.' }
      ],
      script: 'Shrug: "What\'s this?" Pause. "This is a dog. Dog. Dog. This is a dog. Dog." Then the photos: "Dog. Dog."',
      tpr: 'Shrug, then point. Add a small "woof" if the class enjoys it.',
      check: 'Same routine every word: question, pause, answer, photos, review.'
    },
    {
      type: 'intro',
      beat: 'Review: woman, man, dog',
      items: [
        { art: 'maya', label: 'woman' },
        { art: 'sam', label: 'man' },
        { art: 'dog', label: 'dog' }
      ],
      script: 'Point to each one, slowly: "Woman. Man. Dog."',
      tpr: 'Point and say. Students point with you.',
      check: 'This review grows by one word after every new noun, just like Beth’s table.'
    },
    {
      type: 'intro',
      beat: 'What’s this? A cat',
      items: [
        { art: 'cat', label: "What's this? This is a cat." },
        { art: { key: 'cat', color: 'black' }, label: 'Cat. Cat.' },
        { art: 'kitten', label: 'Cat. Cat.' }
      ],
      script: 'Shrug: "What\'s this?" Pause. "This is a cat. This is a cat. Cat. Cat. This is a cat." Then: "Cat. Cat."',
      tpr: 'Shrug, then point. A soft "meow" helps.',
      check: 'Pause two seconds before the answer.'
    },
    {
      type: 'intro',
      beat: 'Review: dog, man, woman, cat',
      items: [
        { art: 'dog', label: 'dog' },
        { art: 'sam', label: 'man' },
        { art: 'maya', label: 'woman' },
        { art: 'cat', label: 'cat' }
      ],
      script: 'Point and say: "Dog. Man. Woman. Cat."',
      tpr: 'Point and say together.',
      check: 'Mixed order on purpose, as Beth does.'
    },
    {
      type: 'intro',
      beat: 'What’s this? A car',
      items: [
        { art: { key: 'car', color: 'red' }, label: "What's this? This is a car." },
        { art: { key: 'car', color: 'blue' }, label: 'Car. Car.' },
        { art: { key: 'car', age: 'old' }, label: 'Car. Car.' }
      ],
      script: 'Shrug: "What\'s this? What\'s this?" Pause. "This is a car. Car. Car. This is a car." Then: "Car. Car."',
      tpr: 'Shrug, point, then steer a small wheel.',
      check: 'Let students steer with you.'
    },
    {
      type: 'intro',
      beat: 'Review: cat, woman, man, dog, car',
      items: [
        { art: 'cat', label: 'cat' },
        { art: 'maya', label: 'woman' },
        { art: 'sam', label: 'man' },
        { art: 'dog', label: 'dog' },
        { art: { key: 'car', color: 'red' }, label: 'car' }
      ],
      script: 'Point and say: "Cat. Woman. Man. Dog. Car."',
      tpr: 'Point and say together.',
      check: 'Five words now.'
    },
    {
      type: 'intro',
      beat: 'What’s this? A house',
      items: [
        { art: 'house', label: "What's this? This is a house." },
        { art: { key: 'house', size: 'big' }, label: 'House. House.' },
        { art: { key: 'house', size: 'small' }, label: 'House. House.' }
      ],
      script: 'Shrug: "What\'s this?" Pause. "This is a house. House. House. This is a house." Then: "House. House."',
      tpr: 'Shrug, point, then make a roof with your hands.',
      check: 'Roof hands for every "house".'
    },
    {
      type: 'intro',
      beat: 'Review: six words',
      items: [
        { art: 'dog', label: 'dog' },
        { art: 'sam', label: 'man' },
        { art: 'maya', label: 'woman' },
        { art: { key: 'car', color: 'red' }, label: 'car' },
        { art: 'house', label: 'house' },
        { art: 'cat', label: 'cat' }
      ],
      script: 'Point and say: "Dog. Man. Woman. Car. House. Cat."',
      tpr: 'Point and say together.',
      check: 'Six words.'
    },
    {
      type: 'intro',
      beat: 'What’s this? A phone',
      items: [
        { art: 'phone', label: "What's this? This is a phone." },
        { art: { key: 'phone', pointer: 'this' }, label: 'Telephone, or phone.' },
        { art: { key: 'phone', color: 'blue', age: 'new' }, label: 'Phone. Phone.' }
      ],
      script: 'Hold up your real phone: "What\'s this? What\'s this?" Pause. "This is a phone. This is a phone. Phone. Phone." Then: "Telephone, or phone. Phone. Phone."',
      tpr: 'Hold your phone to your ear.',
      check: 'Phone and telephone are the same thing. Write both on the board.'
    },
    {
      type: 'intro',
      beat: 'Review: seven words',
      items: [
        { art: 'cat', label: 'cat' },
        { art: 'house', label: 'house' },
        { art: { key: 'car', color: 'red' }, label: 'car' },
        { art: 'maya', label: 'woman' },
        { art: 'sam', label: 'man' },
        { art: 'dog', label: 'dog' },
        { art: 'phone', label: 'phone' }
      ],
      script: 'Point and say: "Cat. House. Car. Woman. Man. Dog. Phone."',
      tpr: 'Point and say together.',
      check: 'Seven words.'
    },
    {
      type: 'intro',
      beat: 'What’s this? A computer',
      items: [
        { art: 'computer', label: "What's this? This is a computer." },
        { art: { key: 'computer', pointer: 'that' }, label: 'Computer. Computer.' },
        { art: 'robot', label: 'I am a computer. I am a computer.' }
      ],
      script: 'Open your laptop: "What\'s this? What\'s this?" Pause. "This is a computer. Computer. Computer. This is a computer." Then do a robot voice for the last picture: "I am a computer. I am a computer."',
      tpr: 'Type in the air for "computer". Robot arms for the joke.',
      check: 'Let them laugh at the robot. Laughing helps them remember.'
    },
    {
      type: 'intro',
      beat: 'Review: eight words',
      items: [
        { art: 'dog', label: 'dog' },
        { art: 'phone', label: 'phone' },
        { art: 'sam', label: 'man' },
        { art: { key: 'car', color: 'red' }, label: 'car' },
        { art: 'maya', label: 'woman' },
        { art: 'house', label: 'house' },
        { art: 'cat', label: 'cat' },
        { art: 'computer', label: 'computer' }
      ],
      script: 'Point and say: "Dog. Phone. Man. Car. Woman. House. Cat. Computer."',
      tpr: 'Point and say together.',
      check: 'All eight nouns.'
    },
    {
      type: 'form',
      beat: 'Where is → Where’s',
      art: 'dog',
      heading: 'Where is the dog? → Where’s the dog?',
      steps: [
        { from: 'Where is', to: "Where's", say: "Where is. Where's." },
        { from: 'I am', to: "I'm", say: "I am. I'm." },
        { from: 'What is', to: "What's", say: "What is. What's." },
        { from: 'Where is the dog?', to: "Where's the dog?", say: "Where is the dog? Where's the dog?" }
      ],
      script: 'Look around, hand over your eyes: "Where? Where? Where\'s the dog?" Then show all three changes: "Where is... Where\'s. I am... I\'m. What is... What\'s. Where is... Where\'s. Where\'s the dog?"',
      tpr: 'Hand over your eyes for "Where?". Fist squeeze on each contraction.',
      check: 'All three contractions of the lesson on one board. Beth reviews them together here.'
    },
    {
      type: 'grid',
      beat: 'Where’s the ___? Here!',
      prompt: "Where's the ___? → Here!",
      items: [
        { art: 'dog', label: 'dog' },
        { art: 'house', label: 'house' },
        { art: 'cat', label: 'cat' },
        { art: { key: 'car', color: 'red' }, label: 'car' },
        { art: 'computer', label: 'computer' },
        { art: 'maya', label: 'woman' },
        { art: 'phone', label: 'phone' },
        { art: 'sam', label: 'man' }
      ],
      script: 'Ask, then wait for a student to point: "Where\'s the dog?" "Here!" "Good!" Go through all eight: "Where\'s the house? Where\'s the cat? Where\'s the car? Where\'s the computer? Where\'s the woman? Where\'s the phone? Where\'s the man?"',
      tpr: 'Students point to the picture. Finger down on the tile for "Here!".',
      check: 'Say "Good!" or "Right!" after every point, as Beth does.'
    },
    {
      type: 'storybook',
      beat: 'I’m the man!',
      art: 'sam',
      bookTitle: 'Where’s the man?',
      lines: [
        "Maya: Where's the man?",
        "Sam: I'm the man!",
        'Maya: Right! Sam is a man.'
      ],
      lineArt: [
        'dlg_l01_where_man',
        'dlg_l01_im_the_man',
        { key: 'mashup', items: ['maya', 'sam'] }
      ],
      script: 'Ask Sam: "Where\'s the man?" Then in Sam\'s voice, both thumbs to the chest: "I\'m the man!" Laugh: "Right! Sam is a man."',
      tpr: 'Both thumbs to your chest for "I’m the man!".',
      check: 'Ask a male student "Where’s the man?" He can point to himself.'
    },
    {
      type: 'compound',
      beat: 'Doghouse',
      left: 'dog',
      leftLabel: 'dog',
      right: 'house',
      rightLabel: 'house',
      result: 'doghouse',
      resultLabel: 'doghouse',
      script: 'Palm under the dog: "This is a dog." Under the house: "And this is a house." Reveal: "And this is a doghouse. Doghouse. This is a doghouse."',
      tpr: 'Bring two fists together on "doghouse".',
      check: 'Ask "Where’s the doghouse?" and let a student point.'
    },
    {
      type: 'form',
      beat: 'and',
      art: { key: 'mashup', items: ['dog', 'cat'] },
      heading: 'and',
      steps: [
        { text: 'This is a dog, and this is a cat.', emph: ['and'] },
        { text: 'a dog and a cat', emph: ['and'], say: 'A dog and a cat. A dog and a cat.' }
      ],
      script: 'Hold up one thing in each hand: "This is a dog, and this is a cat. A dog and a cat. A dog and a cat."',
      tpr: 'Lift the right hand, then the left hand on "and".',
      check: 'Beth shows "and" in pink on screen. Point to it on the board.'
    },
    {
      type: 'intro',
      beat: 'A ___ and a ___',
      items: [
        { art: { key: 'mashup', items: ['house', 'car_red'] }, label: 'A house and a car.' },
        { art: { key: 'mashup', items: ['phone', 'computer'] }, label: 'A phone and a computer.' },
        { art: { key: 'mashup', items: ['sam', 'maya'] }, label: 'A man and a woman.' }
      ],
      script: 'Lift each pair: "A house and a car. A house and a car. A phone and a computer. A phone and a computer. A man and a woman. A man and a woman."',
      tpr: 'Lift one hand, then the other.',
      check: 'Say each pair twice.'
    },
    {
      type: 'intro',
      beat: 'Photos: people and things',
      items: [
        { art: { key: 'mashup', items: ['lily', 'cat'] }, label: 'Lily and a cat.' },
        { art: { key: 'mashup', items: ['sam', 'lily'] }, label: 'Sam and Lily.' },
        { art: { key: 'mashup', items: ['maya', 'lily'] }, label: 'Maya and Lily.' },
        { art: { key: 'mashup', items: ['sam', 'maya', 'lily'] }, label: 'Sam and Maya and Lily.' }
      ],
      script: 'Point to each picture: "Lily and a cat. Sam and Lily. Maya and Lily. Sam and Maya and Lily."',
      tpr: 'Touch each person on every "and".',
      check: 'Names join with "and" just like nouns.'
    },
    {
      type: 'intro',
      beat: 'Photos: a man and a dog',
      items: [
        { art: { key: 'mashup', items: ['dog', 'computer'] }, label: 'A dog and a computer.' },
        { art: { key: 'mashup', items: ['sam', 'dog'] }, label: 'A man and a dog.' },
        { art: { key: 'mashup', items: ['maya', 'dog'] }, label: 'A woman and a dog.' },
        { art: { key: 'mashup', items: ['sam', 'phone'] }, label: 'A man and a phone.' }
      ],
      script: 'Point to each picture: "A dog and a computer. A man and a dog. A woman and a dog. A man and a phone."',
      tpr: 'Touch each thing on every "and".',
      check: 'Let students say the second word with you.'
    },
    {
      type: 'intro',
      beat: 'Photos: a cat and a computer',
      items: [
        { art: { key: 'mashup', items: ['cat', 'computer'] }, label: 'A cat and a computer.' },
        { art: { key: 'mashup', items: ['maya', 'phone'] }, label: 'A woman and a phone.' },
        { art: { key: 'mashup', items: ['sam', 'house'] }, label: 'A man and a house.' },
        { art: { key: 'mashup', items: ['dog', 'doghouse'] }, label: 'A dog and a doghouse.' }
      ],
      script: 'Point to each picture: "A cat and a computer. A woman and a phone. A man and a house. A dog and a doghouse. A dog and a doghouse."',
      tpr: 'Touch each thing on every "and".',
      check: 'Students can call out the words before you.'
    },
    {
      type: 'scene',
      beat: 'Long chains',
      art: 'l01_scene_sam_dog_doghouse_car',
      label: 'A man and a dog and a doghouse and a car.',
      script: 'Touch each thing in the photo: "A man and a dog and a doghouse and a car."',
      tpr: 'Touch each thing on every "and".',
      check: 'Four nouns joined with "and".'
    },
    {
      type: 'scene',
      beat: 'A woman and a cat and a computer',
      art: 'l01_scene_maya_cat_computer',
      label: 'A woman and a cat and a computer.',
      script: 'Touch each thing in the photo: "A woman and a cat and a computer."',
      tpr: 'Touch each thing on every "and".',
      check: 'Ask "Where’s the cat?" for a last check.'
    },
    {
      type: 'scene',
      beat: 'Where’s Lily? Bye!',
      art: 'lily',
      label: "Hey! Where's Lily? Bye!",
      script: 'Hum, look around, then smile: "Hey! Where\'s Lily? Hey! Where\'s Lily?" Wave: "Bye! Bye-bye!"',
      tpr: 'Hand over your eyes for "Where’s Lily?", then wave goodbye.',
      check: 'Wave goodbye together.'
    },
    {
      type: 'review',
      beat: 'Lesson 1 Review',
      items: [
        { art: 'sam', label: 'man' },
        { art: 'maya', label: 'woman' },
        { art: 'dog', label: 'dog' },
        { art: 'cat', label: 'cat' },
        { art: { key: 'car', color: 'red' }, label: 'car' },
        { art: 'house', label: 'house' },
        { art: 'phone', label: 'phone' },
        { art: 'computer', label: 'computer' },
        { art: 'doghouse', label: 'doghouse' }
      ],
      script: 'Tap through every tile: "I\'m, what\'s, where\'s. Man, woman, dog, cat, car, house, phone, computer, doghouse. Bye!"',
      tpr: 'Point and say together.',
      check: 'Three contractions and nine nouns, with no translation.'
    }
  ]);

  // ── LESSON 2: Photo of a Baby ───────────────────────────────────────────────
  // Rebuilt Dec 2026 from Beth's Lesson 2 (tools/beth-analysis/L02.transcript.md).
  // Spine: statement → question by swapping words (This is → Is this, Sam is → Is Sam,
  // I am → Am I), yes / no, not, then who / what / where, That is → That's, and "a photo of".
  EFZ.registerSlides('L02', [
    {
      type: 'title',
      beat: 'Lesson 2 · Hi!',
      heroArts: ['photo_of_baby', 'leo', 'lily', 'horse'],
      headline: 'Photo of a Baby',
      subline: 'Is this a dog? · yes / no / not · who · that’s · a photo of',
      script: 'Hold up two fingers: "Lesson two." Wave and tap your chest: "Hi. I\'m {teacher}."',
      tpr: 'Two fingers up, wave, thumb to chest.',
      check: 'Quick warm-up: point to a phone and a computer, "What’s this?"'
    },
    {
      type: 'form',
      beat: 'This is → Is this?',
      art: 'cat',
      heading: 'This is a dog. → Is this a dog?',
      steps: [
        { from: 'This is a dog.', to: 'Is this a dog?', say: 'This is a dog. Is this a dog?' },
        { text: 'Is this a dog?', emph: ['Is'], say: 'Is this a dog? Is this a dog?' }
      ],
      script: 'Hold up a toy cat (or the cat picture) and ask, puzzled: "Is this a dog?" Wait. Then show the board: "This is a dog. Is this a dog?" The two words swap places and a question mark appears.',
      tpr: 'Cross your two hands to show the words changing places.',
      check: 'This swap is the main grammar of Lesson 2. Beth builds it on a chalkboard three times.'
    },
    {
      type: 'intro',
      beat: 'Is this a dog? No!',
      items: [
        { art: 'cat', label: 'Is this a dog? No! This is not a dog. This is a cat.' },
        { art: 'house', label: 'Is this a car? No. This is not a car. This is a house.' },
        { art: 'maya', label: 'Is this a phone? No! This is not a phone. This is a woman.' },
        { art: 'sam', label: 'Is this a computer? No. This is not a computer. This is a man.' }
      ],
      script: 'Do each trick slowly. Hold the cat: "Is this a dog?" Wait two seconds. Shake your head: "No! This is not a dog. This is a cat. Not a dog." Then the house: "Is this a car? No. This is not a car. This is a house." Hold a toy person to your ear: "Hello? Is this a phone? No! This is not a phone. This is a woman."',
      tpr: 'Shake your head and wag one finger on "No" and "not".',
      check: 'Make it funny. Beth answers a toy woman like a phone.'
    },
    {
      type: 'form',
      beat: 'not',
      art: { key: 'dog', crossed: true },
      heading: 'not',
      steps: [
        { from: 'This is a dog.', to: 'This is not a dog.', say: 'This is a dog. This is not a dog.' },
        { from: 'This is a car.', to: 'This is not a car.', say: 'This is a car. This is not a car.' }
      ],
      script: 'Point to the board: "This is a dog. This is NOT a dog." "Not" slides in after "is". Then: "This is a car. This is not a car."',
      tpr: 'Wag a finger every time you say "not".',
      check: '"not" always comes right after "is".'
    },
    {
      type: 'form',
      beat: 'Sam is → Is Sam?',
      art: 'sam',
      heading: 'Sam is a cat. → Is Sam a cat?',
      steps: [
        { from: 'Sam is a cat.', to: 'Is Sam a cat?', say: 'Sam is a cat. Is Sam a cat?' },
        { from: 'Sam is a cat.', to: 'Sam is not a cat.', say: 'Is Sam a cat? No. Sam is not a cat.' },
        { text: 'Sam is a man.', emph: ['man'] }
      ],
      script: 'Point to Sam: "This is Sam. Is Sam a cat?" Shrug, then show the board: "Sam is a cat. Is Sam a cat?" Wait. "No. Sam is not a cat. Sam is a man. Not a cat."',
      tpr: 'Same hand swap as before; wag a finger on "not".',
      check: 'The same swap works with a name: Sam is → Is Sam.'
    },
    {
      type: 'intro',
      beat: 'I’m not a cat!',
      items: [
        { art: 'sam', label: "I'm a man.", voice: 'sam' },
        { art: { key: 'cat', crossed: true }, label: "I'm not a cat.", voice: 'sam' },
        { art: { key: 'dog', crossed: true }, label: "I'm not a dog.", voice: 'sam' },
        { art: { key: 'computer', crossed: true }, label: "I'm not a computer. I'm a man.", voice: 'sam' }
      ],
      script: 'Be Sam: thumb to chest, "I\'m a man." Then wag a finger at each crossed picture: "I\'m not a cat. I\'m not a dog. I\'m not a computer. I\'m a man."',
      tpr: 'Thumb to chest for "I’m"; wag a finger for "not".',
      check: 'Hear "I’m not" four times.'
    },
    {
      type: 'contrast',
      beat: 'Yes / No',
      panels: [
        { art: 'dog', cue: 'Yes!', cueType: 'good', label: 'Is this a dog? Yes! Yes, this is a dog.' },
        { art: { key: 'cat', crossed: true }, cue: 'No!', cueType: 'bad', label: 'Is this a dog? No. This is not a dog.' }
      ],
      script: 'Hold the dog: "Is this a dog?" Wait. Nod big: "Yes! Yes, this is a dog." Then the cat: "Is this a dog? No. This is not a dog."',
      tpr: 'Nod and thumbs up for "yes"; shake your head and cross your arms for "no".',
      check: 'Students can nod or shake their heads to answer.'
    },
    {
      type: 'tpr',
      beat: 'Yes! No!',
      art: 'hand',
      action: 'Nod for YES. Shake your head for NO.',
      say: 'No. No. No. Yes. Yes. Yes. No. No. Yes. Yes.',
      // One picture per spoken word, switched in time with the coach's audio (word onsets are
      // found in the clip itself, so a re-recording stays in sync).
      beats: [
        { word: 'No', art: 'gesture_no_headshake', motion: 'shake', how: 'shake your head' },
        { word: 'No', art: 'gesture_no_finger', motion: 'wag', how: 'wag your finger' },
        { word: 'No', symbol: 'cross', how: 'a red X' },
        { word: 'Yes', art: 'gesture_yes_nod', motion: 'nod', how: 'nod your head' },
        { word: 'Yes', art: 'gesture_yes_thumbs_up', motion: 'pop', how: 'thumbs up' },
        { word: 'Yes', symbol: 'check', how: 'a green check' },
        { word: 'No', art: 'gesture_no_crossed_arms', motion: 'pop', how: 'cross your arms' },
        { word: 'No', art: 'gesture_no_thumbs_down', motion: 'pop', how: 'thumbs down' },
        { word: 'Yes', art: 'gesture_yes_ok', motion: 'pop', how: 'OK sign' },
        { word: 'Yes', art: 'gesture_yes_fist', motion: 'pump', how: 'fist pump' }
      ],
      gesture: 'Thumbs up and nod for yes; wag a finger, shake your head, or cross your arms for no.',
      script: 'Do the gestures with big energy and let the class copy: "No. No. No. Yes. Yes. Yes. No. No. Yes. Yes."',
      tpr: 'Thumbs up for yes, crossed arms for no.',
      check: 'Everyone moves. Nobody has to speak.'
    },
    {
      type: 'form',
      beat: 'I am → Am I?',
      heading: 'I am a {teacherGender}. → Am I a {teacherGender}?',
      steps: [
        { from: 'I am a {teacherGender}.', to: 'Am I a {teacherGender}?', say: 'I am a {teacherGender}. Am I a {teacherGender}?' },
        { text: "Yes! Yes, I'm a {teacherGender}.", emph: ['Yes'] },
        { from: 'I am a car.', to: 'Am I a car?', say: 'Am I a car?' },
        { text: "No, I'm not a car.", emph: ['No', 'not'] }
      ],
      script: 'Thumb to chest: "Am I a {teacherGender}?" Wait. Show the board: "I am a {teacherGender}. Am I a {teacherGender}?" Then: "Yes! Yes, I\'m a {teacherGender}. Am I a car?" Wait. "No, I\'m not a car. I\'m a {teacherGender}."',
      tpr: 'Thumb to chest for "I"; nod for yes, wag a finger for no.',
      check: 'Third time the same swap: I am → Am I.'
    },
    {
      type: 'contrast',
      beat: 'Is Lily a woman?',
      panels: [
        { art: 'maya', cue: 'woman', label: "I'm a woman." },
        { art: 'lily', cue: 'girl', label: 'Is Lily a woman? No. Lily is not a woman. Lily is a girl.' }
      ],
      script: 'Point to Lily: "This is Lily. Is Lily a woman?" Wait. "No, Lily is not a woman. Lily is a girl. Girl. Maya is a woman, and Lily is a girl."',
      tpr: 'Hand high for woman, hand low for girl.',
      check: 'New word: girl.'
    },
    {
      type: 'intro',
      beat: 'What’s this? A girl',
      items: [
        { art: 'lily', label: 'This is a girl. Girl.' },
        { art: { key: 'lily', outfit: 'dress' }, label: 'Girl. Girl.' },
        { art: { key: 'lily', outfit: 'coat' }, label: "I'm a girl. I'm a girl.", voice: 'lily' }
      ],
      script: 'Point: "This is a girl. Girl. This is a girl. Girl." Then: "Girl. Girl." For the last picture use a child\'s voice: "I\'m a girl. I\'m a girl."',
      tpr: 'Hand at child height for girl.',
      check: 'Pause two seconds between "Girl" and "Girl".'
    },
    {
      type: 'intro',
      beat: 'What’s this? A boy',
      items: [
        { art: 'boy', label: "What is this? This is a boy. Boy. Boy." },
        { art: 'boy_alt1', label: "I'm a boy! I'm a boy!", as: 'a proud little boy' }
      ],
      script: 'Shrug: "What is this?" Pause. "This is a boy. This is a boy. Boy. Boy. Boy." Then a child\'s voice: "I\'m a boy! I\'m a boy!"',
      tpr: 'Hand at child height for boy.',
      check: 'Press E on the boy photo to show more boys.'
    },
    {
      type: 'intro',
      beat: 'Review: man, woman, girl, boy',
      items: [
        { art: 'sam', label: 'man' },
        { art: 'maya', label: 'woman' },
        { art: 'lily', label: 'girl' },
        { art: 'boy', label: 'boy' }
      ],
      script: 'Point and say: "Man. Woman. Girl. Boy."',
      tpr: 'Point and say together.',
      check: 'Four people words.'
    },
    {
      type: 'intro',
      beat: 'What’s this? A baby',
      items: [
        { art: 'leo', label: "What's this? This is a baby. Baby. Baby." }
      ],
      script: 'Shrug: "What\'s this?" Pause. "This is a baby. This is a baby. Baby. Baby." Press E for more babies: "Baby. Baby."',
      tpr: 'Rock a baby in your arms.',
      check: 'Rocking arms every time you say "baby".'
    },
    {
      type: 'intro',
      beat: 'Review: boy, girl, baby',
      items: [
        { art: 'boy', label: 'boy' },
        { art: 'lily', label: 'girl' },
        { art: 'leo', label: 'baby' }
      ],
      script: 'Point and say: "Boy. Girl. Baby."',
      tpr: 'Point and say together.',
      check: 'Three young people.'
    },
    {
      type: 'contrast',
      beat: 'Baby boy · baby girl',
      panels: [
        { art: 'leo', cue: 'baby boy', label: 'This is a baby boy.' },
        { art: 'baby_girl', cue: 'baby girl', label: 'This is a baby girl.' }
      ],
      script: 'Point: "Baby boy. Baby boy. This is a baby boy." Then: "Baby girl. Baby girl. This is a baby girl."',
      tpr: 'Rock a baby, then point to the label.',
      check: 'Two old words make a new one: baby + boy.'
    },
    {
      type: 'scene',
      beat: 'Girl or boy?',
      art: 'pregnancy_announcement',
      label: 'Is the baby a girl or a boy?',
      script: 'Point to the mother: "Girl or boy? Girl or boy? Is the baby a girl or a boy? Is the baby a girl or a boy?" Then surprise: "It\'s a boy! It\'s a boy! It\'s a girl! It\'s a girl!"',
      tpr: 'Left hand for girl, right hand for boy, then throw both hands up for "It’s a ___!".',
      check: 'Let students guess with a hand: girl or boy.'
    },
    {
      type: 'storybook',
      beat: 'Who is Kiwi?',
      art: 'bird',
      bookTitle: 'What is Kiwi?',
      lines: [
        'This is Kiwi. What is Kiwi?',
        'Is Kiwi a man? No, Kiwi is not a man.',
        'Is Kiwi a boy? No.',
        'Is Kiwi a cat? No, Kiwi is not a cat!',
        'What is Kiwi? Kiwi is a bird!'
      ],
      lineArt: [
        'bird',
        { key: 'mashup', items: ['bird', 'sam'] },
        { key: 'mashup', items: ['bird', 'boy'] },
        { key: 'mashup', items: ['bird', 'cat'] },
        'bird'
      ],
      script: 'Read like a riddle. Cover the picture if you can. "This is Kiwi. What is Kiwi? Is Kiwi a man? No, Kiwi is not a man. Is Kiwi a boy? No. Is Kiwi a cat? No, Kiwi is not a cat! What is Kiwi? Kiwi is a bird!"',
      tpr: 'Shake your head on every "No".',
      check: 'Kiwi is our family bird, like Beth’s parrot Zed.'
    },
    {
      type: 'intro',
      beat: 'What’s this? A bird',
      items: [
        { art: 'bird', label: 'This is a bird. Bird. Bird.' },
        { art: 'duck', label: 'Bird. Bird.' },
        { art: 'chick', label: 'Aww, a baby bird! A baby bird.' }
      ],
      script: 'Point: "This is a bird. Bird. Bird. Bird." Then: "Bird. Bird." For the chick, soft voice: "Aww, a baby bird! A baby bird."',
      tpr: 'Flap your hands for bird.',
      check: 'Baby + bird = baby bird. Same pattern as baby boy.'
    },
    {
      type: 'intro',
      beat: 'Review: girl, boy, baby, bird',
      items: [
        { art: 'lily', label: 'girl' },
        { art: 'boy', label: 'boy' },
        { art: 'leo', label: 'baby' },
        { art: 'bird', label: 'bird' }
      ],
      script: 'Point and say: "Girl. Boy. Baby. Bird."',
      tpr: 'Point and say together.',
      check: 'Four words.'
    },
    {
      type: 'intro',
      beat: 'What’s this? A horse',
      items: [
        { art: 'horse', label: "What's this? This is a horse. Horse. Horse." },
        { art: { key: 'mashup', relation: 'riding' }, label: 'Lily, this is a horse. Hi, horse.' }
      ],
      script: 'Shrug: "What\'s this?" Pause. "This is a horse. Horse. Horse. Horse." Then the photo with Lily: "Lily, this is a horse. This is a horse. Hi, horse."',
      tpr: 'Hold the reins and bounce a little.',
      check: 'Press E for more horses.'
    },
    {
      type: 'form',
      beat: 'house · horse',
      heading: 'house · horse',
      steps: [
        { text: 'house · horse · house · horse', emph: ['house', 'horse'], say: 'House. Horse. House. Horse.' },
        { text: 'ou · or', emph: ['ou', 'or'], note: 'house: ow · horse: or', say: 'Ow. Or. House, horse.' }
      ],
      script: 'Palm left for house, palm right for horse: "House. Horse. House. Horse. Ow... or. House, horse."',
      tpr: 'Left palm, right palm.',
      check: 'These two words sound close. Let students hear the difference, not say it yet.'
    },
    {
      type: 'intro',
      beat: 'Review: boy, girl, bird, baby, horse',
      items: [
        { art: 'boy', label: 'boy' },
        { art: 'lily', label: 'girl' },
        { art: 'bird', label: 'bird' },
        { art: 'leo', label: 'baby' },
        { art: 'horse', label: 'horse' }
      ],
      script: 'Point and say: "Boy. Girl. Bird. Baby. Horse."',
      tpr: 'Point and say together.',
      check: 'Five words.'
    },
    {
      type: 'intro',
      beat: 'What’s this? A fish',
      items: [
        { art: 'fish', label: "What's this? This is a fish. Fish. Fish." },
        { art: 'catfish', label: 'Fish. Fish.' },
        { art: { key: 'mashup', items: ['boy', 'fish'] }, label: 'A boy and a fish. A boy and a fish.' }
      ],
      script: 'Shrug: "What\'s this?" Pause. "This is a fish. Fish. Fish. Fish." Then: "Fish. Fish. A boy and a fish. A boy and a fish."',
      tpr: 'Palms together, swim like a fish.',
      check: 'Swim hands for fish.'
    },
    {
      type: 'intro',
      beat: 'Review: six words',
      items: [
        { art: 'horse', label: 'horse' },
        { art: 'leo', label: 'baby' },
        { art: 'lily', label: 'girl' },
        { art: 'bird', label: 'bird' },
        { art: 'boy', label: 'boy' },
        { art: 'fish', label: 'fish' }
      ],
      script: 'Point and say: "Horse. Baby. Girl. Bird. Boy. Fish."',
      tpr: 'Point and say together.',
      check: 'Six words.'
    },
    {
      type: 'intro',
      beat: 'What’s this? A photo',
      items: [
        { art: 'photo', label: "What's this? This is a photo. Photo." },
        { art: 'picture', label: 'Photograph, or photo. Photo.' }
      ],
      script: 'Hold up a printed photo, or a photo on your phone: "What\'s this?" Pause. "This is a photo. Photo. Photo. Photograph, or photo. Photo."',
      tpr: 'Click a camera with your fingers.',
      check: 'Photo is the short word for photograph.'
    },
    {
      type: 'form',
      beat: 'ph = f',
      art: 'camera',
      heading: 'ph sounds like f',
      steps: [
        { text: 'phone · photo · photograph', emph: ['phone', 'photo', 'photograph'], say: 'Phone. Photo. Photograph.' },
        { text: 'ph = f', emph: ['ph', 'f'], say: 'Fff. Fff. Photo.' }
      ],
      script: 'Point to each word: "Phone. Photo. Photograph. Fff... fff." Top teeth on your bottom lip.',
      tpr: 'Top teeth on bottom lip, blow: fff.',
      check: 'Spelling help for later: ph says f.'
    },
    {
      type: 'intro',
      beat: 'Is this a baby? No!',
      items: [
        { art: 'fish', label: 'Is this a baby? No! This is not a baby. This is a fish.' },
        { art: 'bird', label: 'Is this a bird? Yes! This is a bird.' }
      ],
      script: 'Rock the fish like a baby: "Is this a baby?" Wait. "No! This is not a baby. This is a fish. Not a baby." Then the bird: "Is this a bird? Yes! This is a bird."',
      tpr: 'Shake your head for no; nod for yes.',
      check: 'Mix yes and no so students really listen.'
    },
    {
      type: 'contrast',
      beat: 'This · That',
      panels: [
        { art: { key: 'phone', pointer: 'this' }, cue: 'this', label: 'This phone. This is a phone.' },
        { art: { key: 'computer', pointer: 'that' }, cue: 'that', label: 'That computer. That is a computer.' }
      ],
      script: 'Touch things near you: "This, this, this, this, this." Point far away: "That, that, that, that, that." Then pairs: "This photo, that photo. This horse, that horse. This man, that man. This girl, that girl. This fish, that fish."',
      tpr: 'Touch your desk for "this"; reach your arm far for "that".',
      check: 'Near = this. Far = that.'
    },
    {
      type: 'form',
      beat: 'this · that · th [ð]',
      heading: 'this · that',
      steps: [
        { text: 'this · that', emph: ['this', 'that'], note: 'th [ð]: tongue between your teeth', say: 'This, that. Th, th. This, that.' }
      ],
      script: 'Show your mouth: "This, that. Th... th... This, that."',
      tpr: 'Tongue between your teeth.',
      check: 'Same th sound as Lesson 1.'
    },
    {
      type: 'contrast',
      beat: 'This is a horse, that is a boy',
      panels: [
        { art: { key: 'horse', pointer: 'this' }, cue: 'this', label: 'This is a horse.' },
        { art: { key: 'boy', pointer: 'that' }, cue: 'that', label: 'That is a boy.' }
      ],
      script: 'Touch the near picture, point to the far one: "This is a horse, that is a boy."',
      tpr: 'Touch near, point far.',
      check: 'Let students point near and far with you.'
    },
    {
      type: 'contrast',
      beat: 'This is a baby, that is a bird',
      panels: [
        { art: { key: 'leo', pointer: 'this' }, cue: 'this', label: 'This is a baby.' },
        { art: { key: 'bird', pointer: 'that' }, cue: 'that', label: 'That is a bird.' }
      ],
      script: 'Touch near, point far: "This is a baby, that is a bird. This is a fish, that is a girl. This is a computer, and that is a car."',
      tpr: 'Touch near, point far.',
      check: 'Use real things in your room for more pairs.'
    },
    {
      type: 'matrix',
      beat: 'What? Where? Who?',
      alwaysShowText: true,
      heading: 'What? · Where? · Who?',
      headers: ['Question', 'Sam', 'Lily'],
      rows: [
        [{ art: 'question', text: 'Who?' }, 'Who is this? This is Sam.', 'Who is this? This is Lily.'],
        [{ art: 'dog', text: 'What?' }, 'What is Sam? Sam is a man.', 'What is Lily? Lily is a girl.'],
        [{ art: 'house', text: 'Where?' }, 'Where is Sam? Here!', "Where is Lily? Where's Lily? Here!"]
      ],
      script: 'Point to the three question words first: "What? Where? Who? Who?" Then row by row: "Who is this? This is Sam. What is Sam? Sam is a man. Where is Sam? Here!" Do the same for Lily.',
      tpr: 'Who: point at a face. What: shrug at a thing. Where: hand over your eyes.',
      check: 'Who = a person. What = a thing. Where = a place.'
    },
    {
      type: 'storybook',
      beat: 'Who is this? Kiwi',
      art: 'bird',
      bookTitle: 'Who is this?',
      lines: [
        'Who is this? Who is this?',
        'This is Kiwi.',
        'What is Kiwi? Kiwi is a bird.',
        'Kiwi is a bird.'
      ],
      script: 'Point to Kiwi: "Who is this? Who is this? This is Kiwi. What is Kiwi? Kiwi is a bird. Kiwi is a bird."',
      tpr: 'Point at Kiwi for who; shrug for what.',
      check: 'A pet has a name, so Beth asks "Who?".'
    },
    {
      type: 'intro',
      beat: 'Who is this? George Washington',
      items: [
        { art: 'dollar_1', label: 'Who is this? Who is this? This is George Washington.' }
      ],
      script: 'Hold up a one-dollar bill (or show the picture) and point to the face: "Who is this? Who is this? This is George Washington. This is George Washington."',
      tpr: 'Point at the face for "Who?".',
      check: 'A famous person: we ask "Who?", not "What?".'
    },
    {
      type: 'form',
      beat: 'That is → That’s',
      art: { key: 'sam', pointer: 'that' },
      heading: 'Who is that? That’s Sam.',
      steps: [
        { from: 'That is Sam.', to: "That's Sam.", say: "Who is that? That is Sam. That's Sam." },
        { from: 'That is', to: "That's", say: "That is. That's." }
      ],
      script: 'Point far away: "Who is that? Who is that? That is Sam. That\'s Sam. That\'s Sam. Who is that? That\'s Sam."',
      tpr: 'Point far; squeeze two fingers into a fist for "That’s".',
      check: 'One more contraction, like I’m, what’s and where’s.'
    },
    {
      type: 'intro',
      beat: 'Who is that? That’s …',
      items: [
        { art: { key: 'lily', pointer: 'that' }, label: "Who is that? That's Lily. That's Lily." },
        { art: 'washington_statue', label: "Who is that? That's George Washington." },
        { art: 'lincoln_memorial', label: "Who is that? That's Abraham Lincoln." },
        { art: 'mlk_memorial', label: "Who is that? That's Martin Luther King Jr." }
      ],
      script: 'Point far each time: "Who is that? That\'s Lily. That\'s Lily. Who is that? That\'s George Washington. Who is that? That\'s Abraham Lincoln. Who is that? Who is that? That\'s Martin Luther King Jr."',
      tpr: 'Point far for "that".',
      check: 'Big statues far away: Beth points at them from a distance, so it is "that". Point across the room too: "Who is that? That’s Rafi."'
    },
    {
      type: 'intro',
      beat: 'house · doghouse · birdhouse',
      items: [
        { art: 'house', label: 'This is a house.' },
        { art: 'doghouse', label: 'And this is a doghouse.' },
        { art: 'birdhouse', label: 'And this is a birdhouse. Birdhouse. Birdhouse.' }
      ],
      script: 'Palm under each picture: "This is a house, and this is a doghouse, and this is a birdhouse. Birdhouse. Birdhouse. Birdhouse."',
      tpr: 'Roof hands; then flap for bird and make the roof again.',
      check: 'bird + house = birdhouse, like dog + house.'
    },
    {
      type: 'form',
      beat: 'a photo of …',
      art: 'photo_of_baby',
      heading: 'a photo of …',
      steps: [
        { text: 'This is a photo. A photo of who?', emph: ['of'], say: "What's this? This is a photo. A photo of who? Who is this?" },
        { text: 'This is a photo of Leo.', emph: ['of'], say: 'This is Leo. This is a photo of Leo. Baby Leo.' },
        { text: 'This is a photo of baby Leo.', emph: ['of'] }
      ],
      script: 'Hold up a photo: "What\'s this? This is a photo. A photo of who? Who is this?" Then: "This is Leo. This is a photo of Leo. Baby Leo. This is a photo of baby Leo."',
      tpr: 'Draw a square in the air for photo; point inside it for "of".',
      check: 'Beth colours "of" pink on screen. Point to it every time.'
    },
    {
      type: 'intro',
      beat: 'A photo of me',
      items: [
        { art: { key: 'mashup', items: ['sam', 'leo'] }, label: 'This is a photo of Sam and Leo.' },
        { art: 'maya', label: 'Who is this? This is me. This is a photo of me.' },
        { art: { key: 'mashup', items: ['maya', 'leo'] }, label: 'This is a photo of me and baby Leo.' },
        { art: { key: 'mashup', items: ['sam', 'maya'] }, label: 'This is a photo of Sam and me.' }
      ],
      script: 'Flip through photos. Teachers: show a real photo of yourself on your phone for "me". "This is a photo of Sam and Leo. Who is this? This is me. This is a photo of me. This is a photo of me and baby Leo. This is a photo of Sam and me."',
      tpr: 'Thumb to chest for "me".',
      check: 'New word: me.'
    },
    {
      type: 'intro',
      beat: 'A photo of Kiwi',
      items: [
        { art: 'bird', label: 'Who is this? This is Kiwi. Kiwi is a bird. This is a photo of Kiwi.' },
        { art: 'chick', label: 'And this is baby Kiwi. Aww. Baby Kiwi.' },
        { art: { key: 'mashup', items: ['sam', 'bird'] }, label: 'This is a photo of Sam and Kiwi.' },
        { art: { key: 'mashup', items: ['sam', 'maya', 'leo', 'bird'] }, label: 'This is a photo of Sam and me and baby Leo and Kiwi.' }
      ],
      script: 'Keep flipping: "Who is this? This is Kiwi. Kiwi is a bird. This is a photo of Kiwi. And this is baby Kiwi. Aww. This is a photo of Sam and Kiwi. And this is a photo of Sam and me and baby Leo and Kiwi."',
      tpr: 'Touch each face on every "and".',
      check: 'The long family photo joins four names with "and".'
    },
    {
      type: 'intro',
      beat: 'Photos: a girl and a cat',
      items: [
        { art: { key: 'mashup', items: ['lily', 'cat'] }, label: 'A girl and a cat.' },
        { art: { key: 'mashup', items: ['boy', 'dog'] }, label: 'A boy and a dog.' },
        { art: { key: 'mashup', items: ['lily', 'phone'] }, label: 'A girl and a phone.' },
        { art: 'chick', label: 'A baby bird.' }
      ],
      script: 'Point to each picture, twice each: "A girl and a cat. A girl and a cat. A boy and a dog. A girl and a phone. A baby bird."',
      tpr: 'Touch each thing on every "and".',
      check: 'Say each one twice, as Beth does.'
    },
    {
      type: 'intro',
      beat: 'Photos: a girl and a horse',
      items: [
        { art: { key: 'mashup', items: ['boy', 'car_red'] }, label: 'A boy and a car.' },
        { art: { key: 'mashup', items: ['boy', 'phone'] }, label: 'A boy and a phone.' },
        { art: { key: 'mashup', relation: 'riding' }, label: 'A girl and a horse.' },
        { art: { key: 'mashup', items: ['bird', 'cat'] }, label: 'A bird and a cat.' },
        { art: { key: 'mashup', items: ['bird', 'birdhouse'] }, label: 'A bird and a birdhouse.' }
      ],
      script: 'Point to each picture, twice each: "A boy and a car. A boy and a phone. A girl and a horse. A bird and a cat. A bird and a birdhouse."',
      tpr: 'Touch each thing on every "and".',
      check: 'Students can say the second word with you.'
    },
    {
      type: 'grid',
      beat: 'Where’s the ___?',
      prompt: "Where's the ___? → Here!",
      items: [
        { art: 'leo', label: 'baby' },
        { art: 'lily', label: 'girl' },
        { art: 'photo', label: 'photo' },
        { art: 'fish', label: 'fish' },
        { art: 'boy', label: 'boy' },
        { art: 'horse', label: 'horse' },
        { art: 'bird', label: 'bird' }
      ],
      script: 'Ask and wait for students to point: "Where\'s the baby? Yeah, good. Where\'s the girl? Good job! Where\'s the photo? Where\'s the fish? Where\'s the boy? Where\'s the horse? Where\'s the bird?"',
      tpr: 'Students point; you say "Good!" or "That’s right!".',
      check: 'When a student points, say "That’s the girl." Beth uses that’s here too.'
    },
    {
      type: 'review',
      beat: 'Lesson 2 Review',
      items: [
        { art: 'lily', label: 'girl' },
        { art: 'boy', label: 'boy' },
        { art: 'leo', label: 'baby' },
        { art: 'bird', label: 'bird' },
        { art: 'horse', label: 'horse' },
        { art: 'fish', label: 'fish' },
        { art: 'photo', label: 'photo' },
        { art: 'birdhouse', label: 'birdhouse' },
        { art: { key: 'cat', crossed: true }, label: 'not' }
      ],
      script: 'Tap through every tile: "Girl, boy, baby, bird, horse, fish, photo, birdhouse. Is this a dog? No, this is not a dog! Bye!"',
      tpr: 'Wave goodbye.',
      check: 'Grammar check: can students hear the difference between "This is a dog." and "Is this a dog?"'
    }
  ]);

  // ── LESSON 3: Plurals and People ────────────────────────────────────────────
  // Rebuilt Dec 2026 from Beth's Lesson 3 (tools/beth-analysis/L03.transcript.md).
  // Spine: 15 singular → plural pairs (man → men, baby → babies, fish → fish), person → people,
  // kid → kids, this / that / these / those, and 1 is · 2+ are, drilled as a two-person Q&A.
  EFZ.registerSlides('L03', [
    {
      type: 'title',
      beat: 'Lesson 3 · Hello!',
      heroArts: ['people', 'men', 'women', 'kids'],
      headline: 'Plurals and People',
      subline: 'one → two: men · women · people · kids · these / those · is / are',
      script: 'Hold up three fingers: "Lesson three." Wave: "Hello!" Thumb to chest with a puzzled face: "Who am I?" Smile: "I\'m {teacher}!"',
      tpr: 'Three fingers, wave, thumb to chest.',
      check: '"Who am I?" uses the question swap from Lesson 2: I am → Am I.'
    },
    {
      type: 'intro',
      beat: 'Who is this? Superman',
      items: [
        { art: 'superhero', label: 'Who is this? Who is this? This is Superman. Superman.' }
      ],
      script: 'Show the flying hero: "Who is this? Who is this?" Wait. "This is Superman. Superman."',
      tpr: 'One fist forward, fly!',
      check: 'Who = a person, even a famous one.'
    },
    {
      type: 'intro',
      beat: 'Is that Superman? No!',
      items: [
        { art: { key: 'man_cape', pointer: 'that' }, label: "Who's that? Is that Superman? No, that's not Superman." },
        { art: { key: 'zebra', pointer: 'that' }, label: "What's that? Is that a horse? No, no, that's not a horse. That's a zebra." },
        { art: 'baby_zebra', label: "Aw, a baby zebra. It's a baby zebra." }
      ],
      script: 'Point far away, excited: "Who\'s that? Is that Superman?" Wait three seconds. Disappointed: "Oh. Mm, no, that\'s not Superman." Then: "What\'s that? What\'s that? Is that a horse?" Wait. "No, no, that\'s not a horse. That\'s a zebra, not a horse. Aw, a baby zebra."',
      tpr: 'Point far for "that"; shake your head for "not".',
      check: 'Review of Lesson 2: Is that…? No, that’s not…'
    },
    {
      type: 'intro',
      beat: 'What’s this? A book',
      items: [
        { art: 'book', label: "What's this? What's this? This is a book. Book." },
        { art: { key: 'book', color: 'red', age: 'old' }, label: 'Book. Book.' },
        { art: 'coloring_book', label: 'Book. Book.' }
      ],
      script: 'Hold up a real book, flip the pages: "What\'s this? What\'s this?" Pause. "This is a book. Book. This is a book." Hug it. Then: "Book. Book."',
      tpr: 'Open your hands like a book.',
      check: 'Use a real book from your bag.'
    },
    {
      type: 'intro',
      beat: 'A boy or a girl?',
      items: [
        { art: 'boy', label: "What's this? Is this a boy or a girl? A boy. This is a boy." },
        { art: 'bird', label: 'Is this a fish or a bird? A bird. This is a bird, not a fish.' },
        { art: 'leo', label: 'This is a baby. Is this a baby girl or a baby boy?' },
        { art: 'baby_girl', label: 'This is a baby girl. A baby girl.' }
      ],
      script: 'Hold up each one: "What\'s this? Is this a boy or a girl?" Wait. "A boy. This is a boy." "Is this a fish or a bird?" Wait. "A bird. This is a bird, not a fish." "This is a baby. Is this a baby girl or a baby boy?"',
      tpr: 'Left hand, right hand for the two choices.',
      check: 'Students answer with one word. That is enough.'
    },
    {
      type: 'intro',
      beat: 'What’s this? Water',
      items: [
        { art: 'water', label: "What's this? This is water. Water. This is water." },
        { art: 'glass', label: 'This is a glass of water. A glass of water.' }
      ],
      script: 'Dip a finger into a glass of water: "What\'s this? What\'s this?" Pause. "This is water. Water. This is water." Tap the glass: "This is a glass of water. A glass of water." Take a sip: "Mm, water."',
      tpr: 'Wiggle your fingers like water; tap the glass.',
      check: 'Bring a real glass or bottle of water.'
    },
    {
      type: 'form',
      beat: 'a glass of water',
      art: 'glass',
      heading: 'a glass of water',
      steps: [
        { text: 'a glass of water', emph: ['of'], say: 'A glass of water. This is a glass of water.' },
        { text: 'a photo of Kiwi and me', emph: ['of'], say: 'A photo of Kiwi and me.' },
        { text: 'a photo of a glass of water', emph: ['of'], say: 'This is a photo of a glass of water.' }
      ],
      script: 'Point to "of" each time: "A glass of water. A photo of Kiwi and me. A glass of water. This is a glass of water." Then: "This is a photo of a glass of water."',
      tpr: 'Draw a square for photo, a cup shape for glass, point inside for "of".',
      check: '"of" from Lesson 2 comes back with a new word.'
    },
    {
      type: 'intro',
      beat: 'Water, water',
      items: [
        { art: 'beach', label: 'Water. Water.' },
        { art: 'ice_water', label: 'Glass. Glass of water.' },
        { art: { key: 'water', temp: 'cold' }, label: 'This is water. Oh, the water is cold! Ooh!' }
      ],
      script: 'Point: "Water. Water. Glass. Glass of water." Then put a hand in cold water and shiver: "This is water. Water. Oh, the water is cold! Ooh!"',
      tpr: 'Shiver for "cold".',
      check: 'Let the class shiver with you.'
    },
    {
      type: 'form',
      beat: 'Plurals: man → men',
      art: 'men',
      heading: 'PLURALS · one → two',
      steps: [
        { from: 'man', to: 'men', note: 'a [æ] → e [ɛ]', say: 'Man. Men. Man, men. Man, men.' },
        { from: 'woman', to: 'women', note: 'o [ʊ] → o [ɪ]: wu-man → wi-men', say: 'Woman. Women. Woman, women. Woman, women.' }
      ],
      script: 'One figure in your right hand, three in your left: "Man. Man. Men. Men. Man, men." Show the vowel: "A... e. Man, men." Then: "Woman. Women. Uh... ih. Woman, women."',
      tpr: 'One finger for one, three fingers for many.',
      check: 'Beth spends almost a minute on these two. Go slowly.'
    },
    {
      type: 'contrast',
      beat: 'man · men · woman · women',
      panels: [
        { art: 'man', cue: 'man', label: 'man' },
        { art: 'men', cue: 'men', label: 'men' }
      ],
      script: 'Point: "Man. Men. Man, men." Then use the women photos from the review: "Woman, women."',
      tpr: 'One finger, then three.',
      check: 'Not "mans". Men.'
    },
    {
      type: 'form',
      beat: 'Plurals: + s',
      art: { key: 'houses_2_far' },
      heading: 'one → two: + s',
      steps: [
        { from: 'house', to: 'houses', say: 'House. Houses. House. Houses.' },
        { from: 'photo', to: 'photos', say: 'Photo. Photos. Photo. Photos.' },
        { from: 'car', to: 'cars', say: 'Car. Cars. Car. Cars.' },
        { from: 'girl', to: 'girls', say: 'Girl. Girls. Girls.' },
        { from: 'boy', to: 'boys', say: 'Boy. Boys. Boys.' }
      ],
      script: 'One in one hand, two or more in the other: "House. Houses. Photo. Photos. Car. Cars. Girl. Girls. Boy. Boys."',
      tpr: 'One finger, then a handful.',
      check: 'The s pops up in pink on Beth’s screen. Here it pops in blue.'
    },
    {
      type: 'form',
      beat: 'Plurals: books, horses, glasses',
      art: { key: 'book', count: 2 },
      heading: 'one → two: + s · + es',
      steps: [
        { from: 'book', to: 'books', say: 'Book. Books. Book. Books.' },
        { from: 'horse', to: 'horses', say: 'Horse. Horses. Horse, horses.' },
        { from: 'phone', to: 'phones', say: 'Phone. Phones. Phones.' },
        { from: 'glass', to: 'glasses', say: 'Glass. Glass. Glasses. Glasses.' },
        { from: 'dog', to: 'dogs', say: 'Dog. Dogs. Dogs.' }
      ],
      script: '"Book. Books. Horse. Horses. Phone. Phones." Clink two glasses: "Glass. Glasses. Glasses." Then: "Dog. Dogs."',
      tpr: 'One finger, then a handful.',
      check: 'glass + es = glasses: an extra sound.'
    },
    {
      type: 'form',
      beat: 'Plurals: babies · fish',
      art: { key: 'fish', count: 4 },
      heading: 'one → two',
      steps: [
        { from: 'cat', to: 'cats', say: 'Cat. Cats. Cats.' },
        { from: 'baby', to: 'babies', say: 'Baby. Babies. Babies.' },
        { from: 'computer', to: 'computers', say: 'Computer. Computers.' },
        { from: 'bird', to: 'birds', say: 'Bird. Birds. Birds.' },
        { from: 'fish', to: 'fish', note: 'one fish · two fish: no change!', say: 'Fish. Fish. Fish. Fish. One fish, two fish.' }
      ],
      script: '"Cat. Cats. Baby. Babies. Computer. Computers. Bird. Birds." Then hold one fish, then four: "Fish. Fish. Fish, fish." Shrug and smile: it does not change.',
      tpr: 'For fish: shrug and smile, same word!',
      check: 'Fish stays fish. Babies changes y to ies.'
    },
    {
      type: 'intro',
      beat: 'Men and women',
      items: [
        { art: 'men', label: 'Men. Men. Men.' },
        { art: 'women', label: 'Women. Women. Women.' },
        { art: { key: 'mashup', items: ['men', 'women'] }, label: 'Men and women. Men and women.' }
      ],
      script: 'Point: "Men. Men. Men. Women. Women. Women. Men and women. Men and women."',
      tpr: 'Point and say.',
      check: 'Real photos for the plurals.'
    },
    {
      type: 'intro',
      beat: 'Houses, cars, books',
      items: [
        { art: { key: 'house', count: 2 }, label: 'Houses. Houses.' },
        { art: { key: 'car', count: 3 }, label: 'Cars. Cars.' },
        { art: { key: 'phone', count: 3 }, label: 'Phones. Phones.' },
        { art: { key: 'book', count: 6 }, label: 'Books. Books.' },
        { art: { key: 'fish', count: 5 }, label: 'Fish. Fish.' },
        { art: { key: 'photo', count: 3 }, label: 'Photos. Photos.' }
      ],
      script: 'Point to each: "Houses. Houses. Houses. Cars. Cars. Phones. Phones. Books. Books. Fish. Fish. Photos. Photos."',
      tpr: 'Sweep your hand over many things.',
      check: 'Say each plural three times, like Beth.'
    },
    {
      type: 'intro',
      beat: 'A man is a person',
      items: [
        { art: 'sam', label: 'A man is a person.' },
        { art: 'maya', label: 'A woman is a person.' },
        { art: 'boy', label: 'A boy is a person.' },
        { art: 'lily', label: 'A girl is a person.' },
        { art: 'leo', label: 'A baby is a person.' }
      ],
      script: 'Point to each: "A man is a person. A woman is a person. A boy is a person. A girl is a person. A baby is a person. Person, person, person, person, person."',
      tpr: 'Tap each picture: one person.',
      check: 'Next slide: all of them together are people.'
    },
    {
      type: 'form',
      beat: 'person → people',
      art: 'people',
      heading: 'one person → two people',
      steps: [
        { from: 'person', to: 'people', note: 'a new word, not "persons"', say: 'Person, person, person, person, person. People. People. People.' }
      ],
      script: 'Point to five people one by one: "Person, person, person, person, person." Circle your hand over all of them: "People. People. People."',
      tpr: 'One finger for person; big circle for people.',
      check: 'Like man → men, a new word.'
    },
    {
      type: 'intro',
      beat: 'People and phones',
      items: [
        { art: 'people', label: 'People. People.' },
        { art: { key: 'mashup', items: ['people', 'phone'] }, label: 'People and phones. People and phones.' },
        { art: { key: 'mashup', items: ['people', 'computer'] }, label: 'People and computers. People and computers.' }
      ],
      script: 'Point: "People. People. People and phones. People and phones. People and computers."',
      tpr: 'Circle hand for people.',
      check: 'Plural nouns joined with "and".'
    },
    {
      type: 'intro',
      beat: 'Who is this person?',
      items: [
        { art: 'dollar_5', label: "Who is this person? Who's this person? Who's this man? This is Abraham Lincoln." },
        { art: { key: 'sam', pointer: 'that' }, label: "Who is that person? Who's that person? That's Sam." }
      ],
      script: 'Hold up a five-dollar bill and point to the face: "Who is this person? Who\'s this person? Who\'s this man?" Wait. "This is Abraham Lincoln. Abraham Lincoln." Then point far: "Who is that person? Who\'s that person? That\'s Sam."',
      tpr: 'Point near for this, far for that.',
      check: 'Who is → Who’s comes next.'
    },
    {
      type: 'contrast',
      beat: 'kid → kids',
      panels: [
        { art: { key: 'mashup', items: ['boy', 'lily', 'boy_alt1', 'girl'] }, cue: 'kid', label: 'Boy, girl, boy, girl. Kid, kid, kid, kid.' },
        { art: 'kids', cue: 'kids', label: 'Kids. Kids. Kids.' }
      ],
      script: 'Point to four children: "Boy, girl, boy, girl." Then one by one: "Kid, kid, kid, kid." Circle: "Kids. Kids. Kids. Girls and boys, or kids."',
      tpr: 'Hand at child height for kid; circle for kids.',
      check: 'kid = a boy or a girl.'
    },
    {
      type: 'intro',
      beat: 'Kids',
      items: [
        { art: { key: 'mashup', items: ['kids', 'chick'] }, label: 'Kids and a baby bird. A baby bird and kids.' },
        { art: 'kids', label: 'Girls and boys, or kids. Kids.' }
      ],
      script: 'Point: "Kids and a baby bird. A baby bird and kids. Girls and boys, or kids. Kids. Kids."',
      tpr: 'Circle hand for kids.',
      check: 'girls and boys = kids.'
    },
    {
      type: 'form',
      beat: 'Who is → Who’s',
      art: { key: 'lily', pointer: 'that' },
      heading: "Who's that kid?",
      steps: [
        { from: 'Who is that kid?', to: "Who's that kid?", say: "Who's that kid? Who is... Who's that kid?" },
        { text: "That's Lily. That kid is Lily.", emph: ["That's"] },
        { from: 'Lily is a girl.', to: 'Is Lily a girl?', say: 'Lily is a kid. Is Lily a boy or a girl? A girl! Lily is a girl, not a boy.' }
      ],
      script: 'Point far: "Who\'s that kid? Who\'s that kid? Who is... Who\'s that kid? That\'s Lily. That kid is Lily." Then: "Lily is a kid. Is Lily a boy or a girl?" Wait. "A girl! Lily is a girl, not a boy."',
      tpr: 'Fist squeeze for the contraction; point far for that.',
      check: 'Fifth contraction of the course: I’m, what’s, where’s, that’s, who’s.'
    },
    {
      type: 'intro',
      beat: 'for: a house for kids',
      items: [
        { art: 'playhouse', label: 'This is a house for kids. A house for kids.' },
        { art: 'toy', label: 'This is a car for kids. A car for kids.' }
      ],
      script: 'Point to the playhouse: "This is a house for kids. A house for kids. A house for kids." Then the toy car: "This is a car for kids. A car for kids."',
      tpr: 'Point to the thing, then to a child-height hand for "for kids".',
      check: '"for" comes back in Lesson 4 a lot. This is the first taste.'
    },
    {
      type: 'contrast',
      beat: 'this · that · these · those',
      panels: [
        { art: { key: 'bird', pointer: 'this' }, cue: 'this · these', label: 'This is a bird. These are birds.' },
        { art: { key: 'fish', pointer: 'that' }, cue: 'that · those', label: "That's a fish. Those are fish." }
      ],
      script: 'Bird near you, fish far away: "This. That. This is a bird, that\'s a fish." Three things near: "This, this, this. These. These." Three things far: "That, that, that. Those. Those. These, those."',
      tpr: 'Touch near; point far. One finger for this/that; a handful for these/those.',
      check: 'Use real things in the classroom: these pens, those chairs.'
    },
    {
      type: 'form',
      beat: 'this → these · that → those',
      heading: 'one → two (near · far)',
      steps: [
        { from: 'this', to: 'these', note: 'near', say: 'This, this, this. These. These.' },
        { from: 'that', to: 'those', note: 'far', say: 'That, that, that. Those. Those.' },
        { text: 'th · these · those', emph: ['th'], note: 'th [ð]: tongue between your teeth', say: 'This, that, these, those. Th, th. These, those.' }
      ],
      script: 'Tongue between your teeth: "This, that, these, those. Th... th... These, those."',
      tpr: 'Touch near, point far.',
      check: 'All four have the same th sound.'
    },
    {
      type: 'contrast',
      beat: 'This man · these men',
      panels: [
        { art: { key: 'man', pointer: 'this' }, cue: 'this man · that man', label: 'This man, that man.' },
        { art: { key: 'men', pointer: 'that' }, cue: 'these men · those men', label: 'These men, those men.' }
      ],
      script: 'One near, one far: "This man, that man." Add one more to each group: "These men, those men. These men, those men." Then: "This woman, that woman. These women, those women. These horses, those horses."',
      tpr: 'Touch near, point far.',
      check: 'Plural nouns go with these and those.'
    },
    {
      type: 'form',
      beat: '1 is · 2+ are',
      heading: '1 → is · 2+ → are',
      steps: [
        { from: '*This* *is* a *girl.*', to: '*These* *are* *girls.*', say: 'This is a girl. This is a girl. These are girls. These are girls.' },
        { from: '*That* *is* a *boy.*', to: '*Those* *are* *boys.*', say: 'That is a boy. Those are boys. Those are boys.' },
        { text: '1 is · 2+ are', emph: ['is', 'are'], say: 'Is, are. Is, are. These are girls, those are boys.' }
      ],
      script: 'One girl near, one boy far: "This is a girl. That is a boy. Is, is." Two of each: "These are girls. Those are boys. Are. Is, are. Is, are. These are girls, those are boys."',
      tpr: 'One finger for "is"; two fingers for "are".',
      check: 'Beth draws "1 is" and "2+ are" with stick people. This is the key grammar of the lesson.'
    },
    {
      type: 'contrast',
      beat: 'These are houses. Those are men.',
      panels: [
        { art: { key: 'house', count: 2, pointer: 'this' }, cue: 'these', label: 'These are houses.' },
        { art: { key: 'men', pointer: 'that' }, cue: 'those', label: 'Those are men.' }
      ],
      script: 'Touch near, point far: "These are houses. Those are men. These are houses, those are men."',
      tpr: 'Touch near, point far.',
      check: 'are, are: two plurals.'
    },
    {
      type: 'contrast',
      beat: 'These are dogs. Those are women.',
      panels: [
        { art: { key: 'dog', count: 2, pointer: 'this' }, cue: 'these', label: 'These are dogs.' },
        { art: { key: 'women', pointer: 'that' }, cue: 'those', label: 'Those are women.' }
      ],
      script: 'Touch near, point far: "These are dogs. These are dogs. Those are women. Those are women."',
      tpr: 'Touch near, point far.',
      check: 'Keep the rhythm.'
    },
    {
      type: 'contrast',
      beat: 'These are kids. Those are books.',
      panels: [
        { art: { key: 'kids', pointer: 'this' }, cue: 'these', label: 'These are kids.' },
        { art: { key: 'book', count: 2, pointer: 'that' }, cue: 'those', label: 'Those are books.' }
      ],
      script: 'Touch near, point far: "These are phones. Those are photos. These are kids. Those are books. These are fish. Those are people."',
      tpr: 'Touch near, point far.',
      check: 'Let students point near and far as you say each one.'
    },
    {
      type: 'storybook',
      beat: 'What are these? (Maya asks)',
      art: { key: 'mashup', items: ['maya', 'sam'] },
      bookTitle: 'Maya and Sam: what are these?',
      lines: [
        'Maya: Sam, what are these?',
        'Sam: Those are people.',
        'Maya: What are those?',
        'Sam: These are houses.',
        "Maya: What's this?",
        "Sam: That's a baby.",
        "Maya: And what's that?",
        'Sam: This is a glass.',
        'Maya: What are these?',
        'Sam: Those are men.',
        'Maya: What are those?',
        'Sam: These are women.'
      ],
      lineArt: [
        'people',
        'people',
        'houses_2_far',
        'houses_2_far',
        'leo',
        'leo',
        'glass',
        'glass',
        'men',
        'men',
        'women',
        'women'
      ],
      script: 'Read both parts, or invite a student to be Sam. Put things near you and near the student, then ask across the desk: "Sam, what are these?" "Those are people." The person far away says "those"; the person near says "these".',
      tpr: 'The asker points to things near themselves; the answerer points across.',
      check: 'This is the big practice of the lesson. Beth and Andrew do it across a table.'
    },
    {
      type: 'storybook',
      beat: 'What are these? (Sam asks)',
      art: { key: 'mashup', items: ['sam', 'maya'] },
      bookTitle: 'Sam and Maya: what are those?',
      lines: [
        'Sam: Maya, what are these?',
        'Maya: Those are kids.',
        'Sam: What are those?',
        'Maya: These are fish.',
        'Sam: What are these?',
        'Maya: Those are books.',
        "Sam: What's that?",
        'Maya: This is a glass of water.',
        'Sam: Maya, what are these?',
        'Maya: Those are horses.',
        'Sam: What are those?',
        'Maya: These are glasses of water.',
        'Sam: And those?',
        'Maya: These are birds.'
      ],
      lineArt: [
        'kids',
        'kids',
        { key: 'fish', count: 3 },
        { key: 'fish', count: 3 },
        'books_2_near',
        'books_2_near',
        'glass',
        'glass',
        { key: 'horse', count: 2 },
        { key: 'horse', count: 2 },
        { key: 'glass', count: 2 },
        { key: 'glass', count: 2 },
        { key: 'bird', count: 3 },
        { key: 'bird', count: 3 }
      ],
      script: 'Swap roles. Now Sam asks. Put real classroom things near you and near a student, and do it for real across a desk.',
      tpr: 'Point near and across.',
      check: 'Pairs of students can do this with their own pens, books and bags.'
    },
    {
      type: 'intro',
      beat: 'Who are those people?',
      items: [
        { art: { key: 'mashup', items: ['sam', 'lily'] }, label: "Who are those people? That's Sam and Lily. Sam and Lily." },
        { art: 'superhero_kid', label: "I'm Superman! I'm Superman!", as: 'a little boy playing superhero' }
      ],
      script: 'Point far: "Who are those people? Who are those people? That\'s Sam and Lily. Sam and Lily." Then a child\'s voice for the boy in the cape: "I\'m Superman! I\'m Superman!"',
      tpr: 'Point far; then fly!',
      check: 'Let the class fly too.'
    },
    {
      type: 'intro',
      beat: 'Photos: kids and water',
      items: [
        { art: { key: 'mashup', items: ['bird', 'water'] }, label: 'A bird and water. Who is this bird? This is Kiwi.' },
        { art: { key: 'mashup', items: ['lily', 'water'] }, label: 'Lily and water. Lily and water.' },
        { art: { key: 'mashup', items: ['women', 'horse', 'water'] }, label: 'Women and horses and water.' },
        { art: { key: 'mashup', items: ['lily', 'book'] }, label: 'A girl and a book. A girl and a book.' }
      ],
      script: 'Point to each, twice: "A bird and water. Who is this bird? This is Kiwi. Kiwi is a bird. Lily and water. Women and horses and water. A girl and a book."',
      tpr: 'Touch each thing on every "and".',
      check: 'Plural and singular nouns mixed.'
    },
    {
      type: 'intro',
      beat: 'Photos: people and horses',
      items: [
        { art: { key: 'mashup', items: ['people', 'horse'] }, label: 'People and horses. People and horses.' },
        { art: { key: 'mashup', items: ['boy', 'glass'] }, label: 'A boy and a glass of water.' },
        { art: { key: 'mashup', items: ['people', 'car_red'] }, label: 'People and cars. People and cars.' },
        { art: { key: 'mashup', items: ['men', 'glass'] }, label: 'Men and glasses of water.' }
      ],
      script: 'Point to each, twice: "People and horses. A boy and a glass of water. People and cars. Men and glasses of water."',
      tpr: 'Touch each thing on every "and".',
      check: 'Students can finish each one.'
    },
    {
      type: 'intro',
      beat: 'Photos: kids and books',
      items: [
        { art: { key: 'mashup', items: ['kids', 'phone'] }, label: 'Kids and phones. Kids and phones.' },
        { art: { key: 'mashup', items: ['kids', 'book'] }, label: 'Kids and books. Kids and books.' },
        { art: { key: 'mashup', items: ['lily', 'leo', 'book'] }, label: 'A girl and a baby and a book.' },
        { art: { key: 'mashup', items: ['kids', 'horse'] }, label: 'Kids and horses. Kids and horses.' }
      ],
      script: 'Point to each, twice: "Kids and phones. Kids and books. People and water. A girl and a baby and a book. Kids and water. Kids and horses."',
      tpr: 'Touch each thing on every "and".',
      check: 'Last photo run of the lesson.'
    },
    {
      type: 'grid',
      beat: 'Where are the ___?',
      prompt: "Where are the ___? / Where's the ___?",
      items: [
        { art: 'men', label: 'men' },
        { art: 'women', label: 'women' },
        { art: 'people', label: 'people' },
        { art: 'kids', label: 'kids' },
        { art: 'book', label: 'book' },
        { art: 'glass', label: 'glass of water' },
        { art: 'zebra', label: 'zebra' },
        { art: 'person', label: 'person' }
      ],
      script: 'Mix "is" and "are": "Where are the men? Where are the women? Where are the people? Where are the kids? Where\'s the book? Where\'s the glass of water? Where\'s the zebra? Where\'s the person?"',
      tpr: 'Students point; one finger for one, a handful for many.',
      check: 'Do students hear "Where are" for plurals?'
    },
    {
      type: 'review',
      beat: 'Lesson 3 Review',
      items: [
        { art: 'men', label: 'men' },
        { art: 'women', label: 'women' },
        { art: 'person', label: 'person' },
        { art: 'people', label: 'people' },
        { art: 'lily', label: 'kid' },
        { art: 'kids', label: 'kids' },
        { art: 'book', label: 'book' },
        { art: 'water', label: 'water' },
        { art: 'glass', label: 'glass' },
        { art: 'zebra', label: 'zebra' },
        { art: { key: 'dog', count: 2, pointer: 'this' }, label: 'dogs' },
        { art: { key: 'house', count: 2, pointer: 'that' }, label: 'houses' }
      ],
      script: 'Tap through every tile: "Men, women, person, people, kid, kids, book, water, glass, zebra. These are dogs. Those are houses. Bye!"',
      tpr: 'Wave goodbye.',
      check: 'Grammar check: one is, two are.'
    }
  ]);

  // ── LESSON 4: One, Two, Three ───────────────────────────────────────────────
  // Rebuilt Dec 2026 from Beth's Lesson 4 (tools/beth-analysis/L04.transcript.md).
  // Spine: counting 1–3 with 14 nouns, th [θ] vs th [ð], money · food · clothes (no "a"),
  // a ball / an egg, This is / These are, negatives and yes/no questions, star + fish = starfish,
  // and "for": food for cats → cat food.
  EFZ.registerSlides('L04', [
    {
      type: 'title',
      beat: 'Lesson 4 · Hello!',
      heroArts: ['money', 'food', 'clothes', 'starfish'],
      headline: 'One, Two, Three',
      subline: '1 · 2 · 3 · money · food · clothes · ball · rock · egg · star · for',
      script: 'Hold up four fingers: "Lesson four." Wave: "Hello!" Then one, two, three fingers: "One. Two. Three. One, two, three. One, two, three."',
      tpr: 'Count on your fingers with the class.',
      check: 'Quick look back: Lesson 1, Lesson 2, Lesson 3.'
    },
    {
      type: 'contrast',
      beat: '1 · 2 · 3',
      panels: [
        { art: 'hand_1', cue: '1', label: 'One.' },
        { art: 'hand_2', cue: '2', label: 'Two.' },
        { art: 'hand_3', cue: '3', label: 'Three.' }
      ],
      script: 'Fingers up, one at a time: "One. Two. Three." Then fast: "One, two, three. One, two, three."',
      tpr: 'Fingers up with every number.',
      check: 'Students show the number with fingers before they say it.'
    },
    {
      type: 'form',
      beat: 'th [θ] · th [ð]',
      heading: 'th · th',
      steps: [
        { text: 'three · Beth', emph: ['th'], note: 'th [θ]: tongue between your teeth, no voice', say: 'Three. Three. Th, th. Three.' },
        { text: 'this · that · these · those · the', emph: ['th'], note: 'th [ð]: tongue between your teeth, with voice', say: 'This, that, these, those, the. Th, th.' },
        { text: 'three · this', emph: ['th'], say: 'Three. This. Th, th. Three, this.' }
      ],
      script: 'Show your tongue between your teeth: "Three. Three. Th... th..." Then add your voice: "Th... th... This, that, these, those, the." Back and forth: "Three. This. Th, th."',
      tpr: 'Touch your throat: no buzz for three, buzz for this.',
      check: 'Beth zooms in on her mouth here. Let students see yours.'
    },
    {
      type: 'contrast',
      beat: 'one man · two men · three men',
      panels: [
        { art: 'man', cue: '1', label: 'One man.' },
        { art: { key: 'man', count: 2 }, cue: '2', label: 'Two men.' },
        { art: { key: 'man', count: 3 }, cue: '3', label: 'Three men.' }
      ],
      script: 'Fingers up: "One man, two men, three men." Again: "One woman, two women, three women."',
      tpr: 'Fingers up with every number.',
      check: 'Plurals from Lesson 3 come back with numbers.'
    },
    {
      type: 'contrast',
      beat: 'one woman · two women · three women',
      panels: [
        { art: 'woman', cue: '1', label: 'One woman.' },
        { art: { key: 'woman', count: 2 }, cue: '2', label: 'Two women.' },
        { art: { key: 'woman', count: 3 }, cue: '3', label: 'Three women.' }
      ],
      script: '"One woman, two women, three women."',
      tpr: 'Fingers up with every number.',
      check: 'woman [ʊ] → women [ɪ].'
    },
    {
      type: 'contrast',
      beat: 'one boy · two boys · three boys',
      panels: [
        { art: 'boy', cue: '1', label: 'One boy.' },
        { art: { key: 'boy', count: 2 }, cue: '2', label: 'Two boys.' },
        { art: { key: 'boy', count: 3 }, cue: '3', label: 'Three boys.' }
      ],
      script: '"One boy, two boys, three boys." Then: "One kid, two kids, three kids."',
      tpr: 'Fingers up with every number.',
      check: 'Listen for the s.'
    },
    {
      type: 'contrast',
      beat: 'one kid · two kids · three kids',
      panels: [
        { art: 'lily', cue: '1', label: 'One kid.' },
        { art: { key: 'mashup', items: ['lily', 'boy'] }, cue: '2', label: 'Two kids.' },
        { art: { key: 'mashup', items: ['lily', 'boy', 'girl'] }, cue: '3', label: 'Three kids.' }
      ],
      script: '"One kid, two kids, three kids."',
      tpr: 'Fingers up with every number.',
      check: 'kid = a boy or a girl.'
    },
    {
      type: 'contrast',
      beat: 'one fish · two fish · three fish',
      panels: [
        { art: 'fish', cue: '1', label: 'One fish.' },
        { art: { key: 'fish', count: 2 }, cue: '2', label: 'Two fish.' },
        { art: { key: 'fish', count: 3 }, cue: '3', label: 'Three fish.' }
      ],
      script: '"One fish, two fish, three fish." Shrug and smile: no s!',
      tpr: 'Swim your hand like a fish.',
      check: 'fish → fish: no change.'
    },
    {
      type: 'contrast',
      beat: 'one book · two books · three books',
      panels: [
        { art: 'book', cue: '1', label: 'One book.' },
        { art: { key: 'book', count: 2 }, cue: '2', label: 'Two books.' },
        { art: { key: 'book', count: 3 }, cue: '3', label: 'Three books.' }
      ],
      script: 'Stack real books: "One book, two books, three books." Then: "One photo, two photos, three photos."',
      tpr: 'Stack books, or stack your hands.',
      check: 'Use real books from your bag.'
    },
    {
      type: 'contrast',
      beat: 'one photo · two photos · three photos',
      panels: [
        { art: 'photo', cue: '1', label: 'One photo.' },
        { art: { key: 'photo', count: 2 }, cue: '2', label: 'Two photos.' },
        { art: { key: 'photo', count: 3 }, cue: '3', label: 'Three photos.' }
      ],
      script: '"One photo, two photos, three photos." Click an imaginary camera on each one.',
      tpr: 'Click a camera.',
      check: 'Keep the rhythm: one, two, three.'
    },
    {
      type: 'contrast',
      beat: 'one computer · two computers · three computers',
      panels: [
        { art: 'computer', cue: '1', label: 'One computer.' },
        { art: { key: 'computer', count: 2 }, cue: '2', label: 'Two computers.' },
        { art: { key: 'computer', count: 3 }, cue: '3', label: 'Three computers.' }
      ],
      script: '"One computer, two computers, three computers." Type on the desk.',
      tpr: 'Type with your fingers.',
      check: 'Stress: com-PU-ter, com-PU-ters.'
    },
    {
      type: 'contrast',
      beat: 'one zebra · two zebras · three zebras',
      panels: [
        { art: 'zebra', cue: '1', label: 'One zebra.' },
        { art: { key: 'zebra', count: 2 }, cue: '2', label: 'Two zebras.' },
        { art: { key: 'zebra', count: 3 }, cue: '3', label: 'Three zebras.' }
      ],
      script: '"One zebra, two zebras, three zebras." Then: "One house, two houses, three houses."',
      tpr: 'Fingers up with every number.',
      check: 'Zebra from Lesson 3 comes back.'
    },
    {
      type: 'contrast',
      beat: 'one house · two houses · three houses',
      panels: [
        { art: 'house', cue: '1', label: 'One house.' },
        { art: { key: 'house', count: 2 }, cue: '2', label: 'Two houses.' },
        { art: { key: 'house', count: 3 }, cue: '3', label: 'Three houses.' }
      ],
      script: '"One house, two houses, three houses."',
      tpr: 'Draw a roof with your hands.',
      check: 'houses: an extra sound, like glasses.'
    },
    {
      type: 'intro',
      beat: 'Two dogs and one doghouse',
      items: [
        { art: { key: 'mashup', items: ['boy', 'boy', 'fish'] }, label: 'Two boys and one fish. Two boys and one fish.' },
        { art: { key: 'mashup', items: ['dogs_2', 'doghouse'] }, label: 'Two dogs and one doghouse. Two dogs and one doghouse.' },
        { art: { key: 'mashup', items: ['kids', 'water'] }, label: 'Three kids and water. Three kids and water.' },
        { art: { key: 'mashup', items: ['lily', 'dogs_2'] }, label: 'Lily and two dogs. Lily and two dogs.' }
      ],
      script: 'Point and count on each photo, twice: "Two boys and one fish. Two dogs and one doghouse. Three kids and water. Lily and two dogs."',
      tpr: 'Fingers up for every number.',
      check: 'Numbers and "and" together.'
    },
    {
      type: 'intro',
      beat: 'Two women and one car',
      items: [
        { art: { key: 'mashup', items: ['lily', 'cat', 'kitten'] }, label: 'Lily and two cats. Lily and two cats.' },
        { art: { key: 'mashup', items: ['kids', 'dog'] }, label: 'Three kids and one dog. Three kids and one dog.' },
        { art: { key: 'mashup', items: ['women', 'car_red'] }, label: 'Two women and one car. Two women and one car.' },
        { art: { key: 'mashup', items: ['bird', 'bird', 'birdhouse'] }, label: 'A photo of two birds and one birdhouse.' }
      ],
      script: 'Point and count, twice: "Lily and two cats. Three kids and one dog. Two women and one car." Click a camera: "A photo of two birds and one birdhouse."',
      tpr: 'Fingers up for every number.',
      check: 'Students say the number before you do.'
    },
    {
      type: 'intro',
      beat: 'This is one dollar',
      items: [
        { art: 'dollar_1', label: 'This is one dollar. One dollar. One dollar.' },
        { art: { key: 'dollar_1', pointer: 'this' }, label: 'Who is this on the dollar? Who is this? This is George Washington.' },
        { art: { key: 'dollar_1', count: 3 }, label: 'One dollar, two dollars, three dollars. Three George Washingtons.' }
      ],
      script: 'Hold up a one-dollar bill: "This is one dollar. One dollar." Point to the face: "Who is this on the dollar? Who is this?" Wait. "This is George Washington." Lay down three bills: "One dollar, two dollars, three dollars. Three dollars. Three George Washingtons!"',
      tpr: 'Rub your thumb and fingers together for money.',
      check: 'Any banknote works. Show a taka note too: "This is ten taka."'
    },
    {
      type: 'intro',
      beat: 'What’s this? Money',
      items: [
        { art: 'money', label: "What's this? What's this? This is money. Money. Money." },
        { art: { key: 'money', count: 5 }, label: 'Money. Money. Dollars. Dollars. Money.' }
      ],
      script: 'Fan out some notes: "What\'s this? What\'s this? This is money. Money. Money. This is money." Point: "Dollars. Dollars. Money. Money."',
      tpr: 'Rub your thumb and fingers together.',
      check: 'Not "a money" and not "moneys". Just money.'
    },
    {
      type: 'intro',
      beat: 'What is this? Food',
      items: [
        { art: 'food', label: 'What is this? This is food. Food. Food.' },
        { art: 'glass', label: 'And this is a glass of water.' },
        { art: { key: 'mashup', items: ['food', 'water'] }, label: 'Food. Water. Food, food, food. Mmm, food.' }
      ],
      script: 'Take a bite of something: "What is this? This is food. Food. Food." Sip water: "And this is a glass of water." Then: "Food. Food. Mmm, food. Money, food."',
      tpr: 'Fingers to your mouth for food.',
      check: 'Like money and water: no "a".'
    },
    {
      type: 'intro',
      beat: 'What are these? Clothes',
      items: [
        { art: 'clothes', label: 'What are these? These are clothes. Clothes.' },
        { art: 'shirt', label: 'Clothes. Clothes. These are clothes.' },
        { art: 'jeans', label: 'Clothes. Clothes.' },
        { art: 'dress_white', label: 'Clothes. Clothes. Money, food, clothes.' }
      ],
      script: 'Hold up a shirt, then more clothes: "What are these? These are clothes. Clothes. These are clothes." Point to each: "Clothes. Clothes. Clothes." Then: "Money, food, clothes."',
      tpr: 'Pinch your sleeve for clothes.',
      check: 'Always "these are clothes". Not "a clothes".'
    },
    {
      type: 'form',
      beat: 'clothes · clothes',
      art: 'clothes',
      heading: 'money · food · clothes',
      steps: [
        { text: 'This is money.', emph: ['money'], note: 'no "a"', say: 'This is money. Money.' },
        { text: 'This is food.', emph: ['food'], note: 'no "a"', say: 'This is food. Food.' },
        { text: 'These are clothes.', emph: ['These', 'are', 'clothes'], note: 'clothes [ð] or "clo\'s": both are OK', say: 'These are clothes. Clothes, or clothes.' }
      ],
      script: 'Point to each: "This is money. This is food. These are clothes." Say clothes both ways: "Clothes... or clo\'s. Both are OK."',
      tpr: 'One finger for "this is"; a handful for "these are".',
      check: 'Money and food: is. Clothes: are.'
    },
    {
      type: 'contrast',
      beat: 'a ball · balls',
      panels: [
        { art: 'ball', cue: 'a ball', label: "What's this? This is a ball. This is a ball." },
        { art: { key: 'ball', count: 2 }, cue: 'balls', label: 'These are balls. These are balls.' }
      ],
      script: 'Hold up one ball: "What\'s this? This is a ball." Add a second ball: "These are balls. Ball, ball, balls." Then: "Food, money, clothes, ball."',
      tpr: 'Bounce a ball.',
      check: 'This is a ball → These are balls.'
    },
    {
      type: 'contrast',
      beat: 'a rock · rocks',
      panels: [
        { art: { key: 'rock', count: 2 }, cue: 'rocks', label: 'What are these? These are rocks. Rocks.' },
        { art: 'rock', cue: 'a rock', label: 'This is a rock. This is a rock.' }
      ],
      script: 'Hold two rocks: "What are these? These are rocks." Drop one: "This is a rock. This is a rock. These are rocks. Rock, rock."',
      tpr: 'Knock on the desk: hard!',
      check: 'Beth goes from two to one here: These are → This is.'
    },
    {
      type: 'intro',
      beat: 'A rock and water',
      items: [
        { art: { key: 'mashup', items: ['rock', 'water'] }, label: 'A rock and water. A rock and water.' },
        { art: { key: 'mashup', items: ['bird', 'rock'] }, label: 'A bird and a rock. A bird and a rock.' },
        { art: { key: 'mashup', items: ['lily', 'rock'] }, label: 'Lily and a rock. Lily and a rock.' }
      ],
      script: 'Point, twice each: "A rock and water. A bird and a rock. Lily and a rock." Then: "Money, food, rock, clothes, ball."',
      tpr: 'Touch each thing on "and".',
      check: 'a rock: count it. water: no "a".'
    },
    {
      type: 'contrast',
      beat: 'an egg · eggs',
      panels: [
        { art: 'egg', cue: 'an egg', label: "What's this? This is an egg. This is an egg." },
        { art: { key: 'egg', count: 2 }, cue: 'eggs', label: 'These are eggs. Eggs.' }
      ],
      script: 'Hold up one egg: "What\'s this? This is an egg. This is an egg." Two eggs: "These are eggs. Eggs." Then: "Egg, egg, egg. Eggs, eggs."',
      tpr: 'Crack an egg.',
      check: 'an egg, not "a egg".'
    },
    {
      type: 'form',
      beat: 'a ball · an egg',
      heading: 'a · an',
      steps: [
        { text: 'a ball · a rock · a star', emph: ['a'], say: 'A ball. A rock. A star.' },
        { text: 'an egg', emph: ['an'], note: 'egg starts with a vowel sound → an', say: 'An egg. An egg. This is an egg.' }
      ],
      script: 'Point to each: "A ball. A rock. A star." Then hold the egg: "An egg. An egg." Link it: "a-negg".',
      tpr: 'Clap once for "a", twice for "an egg".',
      check: 'Beth only models "an egg". No rule needed yet.'
    },
    {
      type: 'contrast',
      beat: 'a star · stars',
      panels: [
        { art: 'star', cue: 'a star', label: "What's this? This is a star. Star. Star." },
        { art: { key: 'star', count: 5 }, cue: 'stars', label: 'Stars. Stars. Stars. Stars.' }
      ],
      script: 'Hold up a paper star: "What\'s this? This is a star. Star. Star." Point to the sky: "Stars. Stars." Then: "Ball, clothes, money, egg, food, star, rock."',
      tpr: 'Open and close your hands: twinkle.',
      check: 'Seven new words. Can students name all seven?'
    },
    {
      type: 'contrast',
      beat: 'one rock · two rocks · three rocks',
      panels: [
        { art: 'rock', cue: '1', label: 'One rock.' },
        { art: { key: 'rock', count: 2 }, cue: '2', label: 'Two rocks.' },
        { art: { key: 'rock', count: 3 }, cue: '3', label: 'Three rocks.' }
      ],
      script: '"One rock, two rocks, three rocks." Then: "One ball, two balls, three balls."',
      tpr: 'Fingers up with every number.',
      check: 'Counting with the new words.'
    },
    {
      type: 'contrast',
      beat: 'one ball · two balls · three balls',
      panels: [
        { art: 'ball', cue: '1', label: 'One ball.' },
        { art: { key: 'ball', count: 2 }, cue: '2', label: 'Two balls.' },
        { art: { key: 'ball', count: 3 }, cue: '3', label: 'Three balls.' }
      ],
      script: '"One ball, two balls, three balls."',
      tpr: 'Bounce, bounce, bounce.',
      check: 'Keep the rhythm.'
    },
    {
      type: 'contrast',
      beat: 'one star · two stars · three stars',
      panels: [
        { art: 'star', cue: '1', label: 'One star.' },
        { art: { key: 'star', count: 2 }, cue: '2', label: 'Two stars.' },
        { art: { key: 'star', count: 3 }, cue: '3', label: 'Three stars.' }
      ],
      script: '"One star, two stars, three stars."',
      tpr: 'Twinkle with your fingers.',
      check: 'Keep the rhythm.'
    },
    {
      type: 'contrast',
      beat: 'one egg · two eggs · three eggs',
      panels: [
        { art: 'egg', cue: '1', label: 'One egg.' },
        { art: { key: 'egg', count: 2 }, cue: '2', label: 'Two eggs.' },
        { art: { key: 'egg', count: 3 }, cue: '3', label: 'Three eggs.' }
      ],
      script: '"One egg, two eggs, three eggs."',
      tpr: 'Crack, crack, crack.',
      check: 'an egg, two eggs.'
    },
    {
      type: 'form',
      beat: 'Is this food?',
      art: 'rock',
      heading: 'Is this food?',
      steps: [
        { from: 'This is food.', to: 'Is this food?', say: 'Is this food? Is this food?' },
        { text: 'No, this is not food. This is a rock.', emph: ['not'], say: 'No, this is not food. This is a rock.' },
        { text: 'A rock is not food.', emph: ['not'], say: 'A rock is not food.' }
      ],
      script: 'Hold up a rock and pretend to bite it: "Is this food? Is this food?" Wait. "No! This is not food. This is a rock. A rock is not food."',
      tpr: 'Pretend to bite; shake your head.',
      check: 'Same swap as Lesson 2: This is → Is this.'
    },
    {
      type: 'form',
      beat: 'Are these rocks?',
      art: { key: 'egg', count: 3 },
      heading: 'Are these rocks?',
      steps: [
        { from: 'These are rocks.', to: 'Are these rocks?', say: 'Are these rocks?' },
        { from: 'These are rocks.', to: 'These are not rocks.', say: 'No, these are not rocks. These are not rocks.' },
        { text: 'What are these? These are eggs.', emph: ['are'], say: 'What are these? These are eggs. Eggs.' }
      ],
      script: 'Hold up the eggs: "Are these rocks?" Wait. "No, these are not rocks. These are not rocks." "What are these?" "These are eggs. Eggs."',
      tpr: 'Shake your head on "not".',
      check: 'are moves to the front for the question. not goes after are.'
    },
    {
      type: 'form',
      beat: 'Are eggs food?',
      art: 'egg',
      heading: 'Are eggs food?',
      steps: [
        { from: 'Eggs are food.', to: 'Are eggs food?', say: 'Are eggs food? Are eggs food?' },
        { text: 'Yes, eggs are food.', emph: ['Yes'], say: 'Yes, eggs are food. Eggs are food. Eggs are food.' }
      ],
      script: 'Mime cooking an egg: "Are eggs food? Are eggs food?" Nod: "Yes! Eggs are food. Eggs are food. Eggs are food."',
      tpr: 'Nod big for yes.',
      check: 'Ask the class: "Are rocks food?" "Are balls food?"'
    },
    {
      type: 'intro',
      beat: 'No, baby, that’s not food',
      items: [
        { art: 'leo', label: 'Who is this? This is baby Leo. Baby Leo.' },
        { art: { key: 'mashup', items: ['leo', 'fish'] }, label: "No, baby, that's not food." },
        { art: { key: 'mashup', items: ['leo', 'man'] }, label: "Here's a man. No, baby, that's not food." },
        { art: { key: 'mashup', items: ['leo', 'dog'] }, label: "Here's a dog. No, baby, that's not food." }
      ],
      script: 'Act out a baby putting toys in his mouth. Take each away gently: "No, baby, that\'s not food." "Here\'s a man." "No, baby, that\'s not food!" "Here\'s a dog." "No, baby, that\'s not food!"',
      tpr: 'Mime taking a toy out of a baby’s mouth.',
      check: 'Babies put everything in their mouths. Students love this one.'
    },
    {
      type: 'contrast',
      beat: 'That’s not a ball!',
      panels: [
        { art: 'ball', cue: 'ball?', label: 'A ball?' },
        { art: 'egg', cue: 'egg!', label: "No, no, no, that's not a ball! That's an egg! That's an egg!" }
      ],
      script: 'Pretend a student is about to kick or hit an egg: "No, no, no, that\'s not a ball! That\'s an egg! That\'s an egg!"',
      tpr: 'Hands up: stop!',
      check: 'that’s not + that’s.'
    },
    {
      type: 'form',
      beat: 'star + fish = starfish',
      art: 'starfish',
      heading: 'star + fish',
      steps: [
        { text: 'This is a star.', emph: ['star'] },
        { text: 'And this is a fish.', emph: ['fish'] },
        { text: 'And this is a starfish.', emph: ['starfish'], say: 'And this is a starfish. Starfish. Starfish. This is a starfish.' }
      ],
      script: 'Hold out your palm: "This is a star, and this is a fish, and this is a starfish. Starfish. Starfish."',
      tpr: 'Twinkle for star, swim for fish, then both together.',
      check: 'Like dog + house = doghouse in Lesson 1.'
    },
    {
      type: 'intro',
      beat: 'Two girls and one ball',
      items: [
        { art: { key: 'mashup', items: ['girl', 'lily', 'ball'] }, label: 'Two girls and one ball. Two girls and one ball.' },
        { art: { key: 'lily', pointer: 'this' }, label: 'Who is this girl? Lily. This is Lily.' },
        { art: { key: 'mashup', items: ['women', 'clothes'] }, label: 'Two women and clothes. Two women and clothes.' },
        { art: { key: 'mashup', items: ['people', 'food'] }, label: 'People and food. People and food.' }
      ],
      script: 'Point and count, twice each: "Two girls and one ball. Who is this girl? Lily. This is Lily. Two women and clothes. People and food."',
      tpr: 'Touch each thing on "and".',
      check: 'Numbers with "and".'
    },
    {
      type: 'intro',
      beat: 'Three kids and three balls',
      items: [
        { art: { key: 'mashup', items: ['kids', { key: 'ball', count: 3 }] }, label: 'Three kids and three balls. Three kids and three balls.' },
        { art: { key: 'mashup', items: ['starfish', 'rock', 'water'] }, label: 'A starfish and a rock and water.' },
        { art: { key: 'mashup', items: ['lily', 'cat', 'rock'] }, label: 'Lily and a cat and two rocks.' },
        { art: { key: 'mashup', items: ['boy', 'ball'] }, label: 'A boy and a ball. A boy and a ball.' }
      ],
      script: 'Point, twice each: "Three kids and three balls. A starfish and a rock and water. Lily and a cat and two rocks. A boy and a ball."',
      tpr: 'Touch each thing on "and".',
      check: 'Students count before you do.'
    },
    {
      type: 'intro',
      beat: 'One woman and three babies',
      items: [
        { art: { key: 'mashup', items: ['woman', { key: 'star', count: 4 }] }, label: 'A woman and stars. A woman and stars.' },
        { art: { key: 'mashup', items: ['starfish', 'rock'] }, label: 'A starfish and rocks. A starfish and rocks.' },
        { art: { key: 'mashup', items: ['money', 'computer'] }, label: 'Money and a computer. Money and a computer.' },
        { art: { key: 'mashup', items: ['maya', 'leo', 'leo', 'leo'] }, label: 'One woman and three babies. One woman and three babies.' }
      ],
      script: 'Point, twice each: "A woman and stars. A starfish and rocks. Money and a computer. One woman and three babies!"',
      tpr: 'Touch each thing on "and".',
      check: 'Three babies: Beth’s photo is a mom feeding triplets.'
    },
    {
      type: 'intro',
      beat: 'I’m a starfish!',
      items: [
        { art: 'starfish', label: "I'm a starfish! I'm a starfish!", as: 'a squeaky cartoon starfish' },
        { art: { key: 'starfish', count: 3 }, label: 'Three starfish and water. Three starfish and water.' }
      ],
      script: 'Spread your arms and legs, squeaky voice: "I\'m a starfish! I\'m a starfish!" Then point: "Three starfish and water." Like fish: no s.',
      tpr: 'Make a starfish shape with your body.',
      check: 'starfish → starfish, like fish → fish.'
    },
    {
      type: 'intro',
      beat: 'Who are these for?',
      items: [
        { art: 'toy', label: 'Who is this car for? For kids! This is a car for kids.' },
        { art: { key: 'mashup', items: ['kids', 'book'] }, label: 'These are books for kids. Books for kids.' }
      ],
      script: 'Point to the little car: "Wow! Lily is in a car for kids. A car for kids." Point to the kids’ books: "These are books for kids. Books for kids."',
      tpr: 'Point to the thing, then a hand at child height for "for kids".',
      check: '"for" from Lesson 3 comes back big.'
    },
    {
      type: 'intro',
      beat: 'Who are these clothes for?',
      items: [
        { art: 'clothes_men', label: 'Who are these clothes for? For men! These are clothes for men.' },
        { art: 'clothes_women', label: 'Who are these clothes for? For women! These are clothes for women.' },
        { art: 'clothes_kids', label: 'Who are these clothes for? For kids! These are clothes for kids.' }
      ],
      script: 'Point to each rack: "Who are these clothes for?" Wait. "For men! These are clothes for men." Same for women and kids.',
      tpr: 'Point: man, woman, child height.',
      check: 'Who are these clothes for? For ___.'
    },
    {
      type: 'contrast',
      beat: 'Clothes for girls · clothes for boys',
      panels: [
        { art: 'clothes_girls', cue: 'for girls', label: 'Well, clothes for girls. These are not clothes for boys.' },
        { art: 'clothes_boys', cue: 'for boys', label: 'These are clothes for boys. These are clothes for boys.' }
      ],
      script: 'Point to the pink dresses: "Well, clothes for girls. These are not clothes for boys." Then the other rack: "These are clothes for boys."',
      tpr: 'Shake your head on "not".',
      check: 'These are not… from earlier in the lesson.'
    },
    {
      type: 'intro',
      beat: 'Baby clothes',
      items: [
        { art: 'baby_clothes', label: 'Who are these clothes for? For babies! These are clothes for babies. These are baby clothes.' },
        { art: 'dog_clothes', label: 'These are clothes for dogs. What? Clothes for dogs?' }
      ],
      script: 'Hold up tiny clothes: "Who are these clothes for? For babies! These are clothes for babies. These are baby clothes. Baby clothes. Aww, baby clothes." Then the dog in a sweater, surprised: "These are clothes for dogs. What? Clothes for dogs?"',
      tpr: 'Rock a baby; then a surprised face.',
      check: 'clothes for babies → baby clothes.'
    },
    {
      type: 'form',
      beat: 'clothes for babies → baby clothes',
      art: 'baby_clothes',
      heading: 'X for Y → Y X',
      steps: [
        { from: '*clothes* for *babies*', to: '*baby* *clothes*', say: 'Clothes for babies. Baby clothes. Baby clothes.' },
        { from: '*food* for *cats*', to: '*cat* *food*', say: 'Food for cats. Cat food. Cat food.' },
        { from: '*food* for *dogs*', to: '*dog* *food*', say: 'Food for dogs. Dog food. Dog food.' }
      ],
      script: 'Point to each part: "Clothes for babies... baby clothes. Food for cats... cat food. Food for dogs... dog food." The "for" goes away and the "s" goes away.',
      tpr: 'Swap your hands: the second word jumps to the front.',
      check: 'Like doghouse: the first word tells you who it is for.'
    },
    {
      type: 'intro',
      beat: 'Are these clothes for me?',
      items: [
        { art: { key: 'mashup', items: ['maya', 'baby_clothes'] }, label: "Are these clothes for me? No, these are baby clothes. I'm not a baby." },
        { art: { key: 'mashup', items: ['leo', 'baby_clothes'] }, label: 'Who is a baby? Leo is a baby. These are clothes for Leo.' }
      ],
      script: 'Hold the baby clothes up to yourself: "Who are these clothes for? Are these clothes for me?" Laugh: "No, these are baby clothes. Baby clothes. I\'m not a baby. Who is a baby? Leo is a baby. These are clothes for Leo."',
      tpr: 'Hold clothes up to yourself; shake your head.',
      check: 'I’m not a… from Lesson 2.'
    },
    {
      type: 'intro',
      beat: 'Who is this food for?',
      items: [
        { art: { key: 'mashup', items: ['bird', 'bird_food'] }, label: 'Who is this food for? For Kiwi! This food is for Kiwi.' },
        { art: 'bird_food', label: 'This is food for birds. Food for birds.' },
        { art: 'horse_food', label: 'And this is food for horses. Food for horses.' }
      ],
      script: 'Point to the little bowl: "Who is this food for?" Wait. "For Kiwi! This food is for Kiwi." Then: "This is food for birds. Food for birds. And this is food for horses. Food for horses."',
      tpr: 'Flap for bird, gallop for horse.',
      check: 'Who is this food for? For ___.'
    },
    {
      type: 'intro',
      beat: 'Cat food · dog food · baby food',
      items: [
        { art: 'cat_food', label: 'And this is food for cats, or cat food. Cat food.' },
        { art: { key: 'mashup', items: ['cat', 'cat_food'] }, label: 'A cat and cat food. A cat and cat food.' },
        { art: 'dog_food', label: 'This is food for dogs, or dog food. Dog food.' },
        { art: { key: 'mashup', items: ['dog', 'dog_food'] }, label: 'A dog and dog food.' },
        { art: 'baby_food', label: 'This is baby food. Baby food. Baby food.' }
      ],
      script: 'Point to each: "This is food for cats, or cat food. Cat food. A cat and cat food. This is food for dogs, or dog food. A dog and dog food. This is baby food. Baby food."',
      tpr: 'Meow, woof, rock a baby.',
      check: 'Students say the short form: cat food, dog food, baby food.'
    },
    {
      type: 'contrast',
      beat: 'People food · dog food',
      panels: [
        { art: 'food', cue: 'people food', label: 'People food.' },
        { art: 'dog_food', cue: 'dog food', label: 'Dog food.' }
      ],
      script: 'Point back and forth, faster and faster: "People food. Dog food. People food. Dog food."',
      tpr: 'Point back and forth.',
      check: 'Ask: "Is this people food or dog food?"'
    },
    {
      type: 'grid',
      beat: 'Where’s the food?',
      prompt: "Where's the ___? / Where are the ___?",
      items: [
        { art: 'food', label: 'food' },
        { art: 'clothes', label: 'clothes' },
        { art: 'glass', label: 'glass of water' },
        { art: 'rock', label: 'rock' },
        { art: { key: 'egg', count: 3 }, label: 'eggs' },
        { art: 'money', label: 'money' },
        { art: 'ball', label: 'ball' },
        { art: 'star', label: 'star' },
        { art: 'chick', label: 'baby bird' }
      ],
      script: 'Like Beth with baby Naomi: "Where\'s the food? Where are the clothes? Where\'s the glass of water? Where\'s the rock? Where are the eggs? Where\'s the money? Where\'s the ball? Where\'s the star? Where\'s the baby bird?" Cheer every answer: "Right! Good!"',
      tpr: 'Students point; cheer every answer.',
      check: 'Do students hear "where are" for clothes and eggs?'
    },
    {
      type: 'review',
      beat: 'Lesson 4 Review',
      items: [
        { art: { key: 'ball', count: 3 }, label: 'three balls' },
        { art: 'dollar_1', label: 'dollar' },
        { art: 'money', label: 'money' },
        { art: 'food', label: 'food' },
        { art: 'clothes', label: 'clothes' },
        { art: 'ball', label: 'ball' },
        { art: 'rock', label: 'rock' },
        { art: 'egg', label: 'egg' },
        { art: 'star', label: 'star' },
        { art: 'starfish', label: 'starfish' },
        { art: 'baby_clothes', label: 'baby clothes' },
        { art: 'cat_food', label: 'cat food' }
      ],
      script: 'Tap through every tile: "One, two, three. Dollar, money, food, clothes, ball, rock, egg, star, starfish, baby clothes, cat food. Bye!"',
      tpr: 'Wave goodbye.',
      check: 'Grammar check: Is this food? Are these rocks? Who is this for?'
    }
  ]);

  // ── LESSON 5: I Have, We Have ───────────────────────────────────────────────
  // Rebuilt Dec 2026 from Beth's Lesson 5 (tools/beth-analysis/L05.transcript.md).
  // Spine: counting to 5, bike / boat / glasses (two kinds), boathouse vs houseboat,
  // I have → a person has → people have, do / does / don't / doesn't built step by step on the board,
  // we are → we're, we have / we don't have, and "I don't have any ___ … Now I have ___. Thank you for the ___!"
  EFZ.registerSlides('L05', [
    {
      type: 'title',
      beat: 'Lesson 5 · Hi!',
      heroArts: ['bike', 'boat', 'glasses', 'houseboat'],
      headline: 'Now I Have Glasses!',
      subline: '4 · 5 · bike · boat · glasses · have / has · don’t / doesn’t · we',
      script: 'Hold up five fingers: "Lesson five." Wave: "Hi, {teacher} here."',
      tpr: 'Five fingers, wave.',
      check: 'Quick look back: one, two, three.'
    },
    {
      type: 'contrast',
      beat: '4 · 5',
      panels: [
        { art: 'hand_3', cue: '1 2 3', label: 'One, two, three.' },
        { art: 'hand_4', cue: '4', label: 'Four. Four.' },
        { art: 'hand_5', cue: '5', label: 'Five. Five.' }
      ],
      script: 'Count on your fingers: "One, two, three, four, five. Five." Then: "One, two, three. Four. Four. Five. Five. Four, five."',
      tpr: 'Fingers up with every number.',
      check: 'Students show four and five before saying them.'
    },
    {
      type: 'contrast',
      beat: 'One egg … five eggs',
      panels: [
        { art: 'egg', cue: '1', label: 'One egg.' },
        { art: { key: 'egg', count: 3 }, cue: '3', label: 'Two eggs, three eggs.' },
        { art: { key: 'egg', count: 5 }, cue: '5', label: 'Four eggs, five eggs.' }
      ],
      script: 'Drop eggs into your palm, one by one: "One egg, two eggs, three eggs, four eggs, five eggs."',
      tpr: 'Count on your fingers.',
      check: 'Then: one rock … five rocks.'
    },
    {
      type: 'contrast',
      beat: 'One person … five people',
      panels: [
        { art: 'person', cue: '1', label: 'One person.' },
        { art: { key: 'person', count: 3 }, cue: '3', label: 'Two people, three people.' },
        { art: { key: 'person', count: 5 }, cue: '5', label: 'Four people, five people.' }
      ],
      script: '"One rock, two rocks, three rocks, four rocks, five rocks." Then: "One person, two people, three people, four people, five people."',
      tpr: 'One finger for person; a handful for people.',
      check: 'person → people, from Lesson 3.'
    },
    {
      type: 'contrast',
      beat: 'Five stars',
      panels: [
        { art: 'star', cue: '1', label: 'One star.' },
        { art: { key: 'star', count: 5 }, cue: '5', label: 'Two, three, four, five stars. Five stars. Five stars.' }
      ],
      script: 'Tap the stars one by one: "One star, two, three, four, five stars. Five stars. Five stars."',
      tpr: 'Twinkle with five fingers.',
      check: 'Five stars = very good!'
    },
    {
      type: 'intro',
      beat: 'Bicycle, or bike',
      items: [
        { art: 'bike', label: "What's this? This is a bicycle. Bicycle. Bicycle, or bike. Bike." },
        { art: 'biker', label: 'Bicycle. Bicycle. Bike. Bike.' },
        { art: { key: 'bike', count: 3 }, label: 'Bikes for kids. Bikes for kids.' },
        { art: { key: 'mashup', items: ['kids', { key: 'bike', count: 4 }] }, label: 'Four kids and four bikes. Four kids and four bikes.' }
      ],
      script: 'Hold up the picture: "What\'s this? This is a bicycle. Bicycle. Bicycle, or bike. Bike." Pedal with your hands: "Bicycle, or bike." Then: "Bikes for kids. Four kids and four bikes."',
      tpr: 'Pedal with your hands; ring a bell.',
      check: 'Two words, one thing: bicycle = bike.'
    },
    {
      type: 'intro',
      beat: 'This is a boat',
      items: [
        { art: 'boat', label: "What's this? This is a boat. Boat. Boat. Boat." },
        { art: { key: 'mashup', items: ['boat', 'water'] }, label: 'A boat and water. A boat and water.' },
        { art: { key: 'mashup', items: ['boat', 'water', { key: 'star', count: 4 }] }, label: 'A boat and water and stars.' },
        { art: { key: 'mashup', items: ['sam', 'lily', 'boat'] }, label: 'Sam and Lily and a boat. Sam and Lily and a boat.' }
      ],
      script: 'Hold up the boat: "What\'s this? This is a boat. Boat. Boat." Point: "A boat and water. A boat and water and stars. Sam and Lily and a boat." Then: "Bicycle, or bike. Boat."',
      tpr: 'Row a boat.',
      check: 'Review: bike, boat.'
    },
    {
      type: 'contrast',
      beat: 'Glasses and glasses',
      panels: [
        { art: { key: 'glass', count: 3 }, cue: 'glasses for water', label: 'These are glasses. These glasses are for water.' },
        { art: 'glasses', cue: 'glasses for seeing', label: 'And these are also glasses. These glasses are for seeing.' }
      ],
      script: 'Hold up eyeglasses: "What are these? These are glasses. Glasses." Point to drinking glasses: "These are glasses, and these are also glasses. These glasses are for water, and these glasses are for seeing." Make circles around your eyes and blink.',
      tpr: 'Drink for one; circles around your eyes for the other.',
      check: 'Same word, two things. "for" from Lesson 4.'
    },
    {
      type: 'intro',
      beat: 'Glasses for kids',
      items: [
        { art: 'maya_glasses', label: 'Glasses. Glasses. Glasses.' },
        { art: 'reading_glasses', label: 'Glasses. Glasses.' },
        { art: 'sunglasses', label: 'These are glasses for kids. These are glasses for kids.' }
      ],
      script: 'Point to each: "Glasses. Glasses. Glasses." Hold up the colourful pair: "These are glasses for kids." Then: "Bicycle, or bike. Boat. Glasses."',
      tpr: 'Circles around your eyes.',
      check: 'Always plural: these are glasses.'
    },
    {
      type: 'intro',
      beat: 'Five kids. Five birds.',
      items: [
        { art: 'kids', label: 'Five kids. One, two, three, four, five. Five kids.' },
        { art: { key: 'bird', count: 5 }, label: 'Five birds. Five birds.' },
        { art: { key: 'mashup', items: ['people', { key: 'bike', count: 4 }] }, label: 'Four people and four bikes.' },
        { art: { key: 'mashup', items: [{ key: 'book', count: 3 }, 'money'] }, label: 'Three books and money.' }
      ],
      script: 'Point and count: "Five kids. One, two, three, four, five. Five kids. Five birds. Four people and four bikes. Three books and money."',
      tpr: 'Count on your fingers.',
      check: 'Students count out loud with you.'
    },
    {
      type: 'intro',
      beat: 'I’m a dog. I’m a star.',
      items: [
        { art: { key: 'mashup', items: ['couple', 'bike'] }, label: 'Two people and one bicycle.' },
        { art: { key: 'mashup', items: ['dog'], bubble: "I'm a dog." }, label: "Ruff! I'm a dog.", as: 'a friendly cartoon dog' },
        { art: 'star_celebrity', label: "I'm a star. I'm a star.", as: 'a glamorous movie star' }
      ],
      script: 'Point: "Two people and one bicycle." Then bark: "Ruff! I\'m a dog." Then pose for cameras: "I\'m a star. I\'m a star."',
      tpr: 'Pose like a movie star.',
      check: 'A star in the sky, and a star in the movies.'
    },
    {
      type: 'intro',
      beat: 'Boathouse · houseboat',
      items: [
        { art: 'boat', label: 'This is a boat.' },
        { art: 'house', label: 'And this is a house.' },
        { art: 'boathouse', label: 'And this is a boathouse. A house for boats. A boathouse.' },
        { art: 'houseboat', label: 'And this is a houseboat. A houseboat. The boat is a house for people.' }
      ],
      script: 'Point to each: "This is a boat, and this is a house. And this is a boathouse. A house for boats. A boathouse." Then: "And this is a houseboat. The boat is a house for people. A houseboat."',
      tpr: 'Row a boat; draw a roof.',
      check: 'The last word is the thing: a boathouse is a house; a houseboat is a boat.'
    },
    {
      type: 'form',
      beat: 'boat + house · house + boat',
      heading: 'boathouse · houseboat',
      steps: [
        { from: '*boat* + *house*', to: '*boathouse*', note: 'a house for boats', say: 'Boathouse. A house for boats.' },
        { from: '*house* + *boat*', to: '*houseboat*', note: 'a boat, and a house for people', say: 'Houseboat. The boat is a house for people.' },
        { text: 'These are houseboats. Two boats and a boathouse.', emph: ['houseboats', 'boathouse'], say: 'Houseboats. These are houseboats. Two boats and a boathouse.' }
      ],
      script: 'Swap your hands: "Boat, house: boathouse. House, boat: houseboat." Then: "Boathouse. This is a boathouse. Houseboats. These are houseboats. Two boats and a boathouse."',
      tpr: 'Swap your hands.',
      check: 'Like doghouse (Lesson 1) and starfish (Lesson 4).'
    },
    {
      type: 'intro',
      beat: 'What do I have?',
      items: [
        { art: { key: 'mashup', items: [{ key: 'egg', count: 2 }, 'star'] }, label: 'Have. Have. I have two eggs and one star. I have.' },
        { art: { key: 'mashup', items: ['computer', { key: 'rock', count: 4 }] }, label: 'What do I have? I have one computer and four rocks.' },
        { art: { key: 'mashup', items: [{ key: 'book', count: 5 }, 'glass'] }, label: 'What do I have? I have five books and a glass of water.' }
      ],
      script: 'Hold real things in your hands: "Have. Have. I have two eggs and one star. I have." Swap things: "What do I have? I have one computer and four rocks." "What do I have? I have five books and a glass of water."',
      tpr: 'Hold things up in both hands for "I have".',
      check: 'Use whatever is on your desk.'
    },
    {
      type: 'intro',
      beat: 'I have a fish!',
      items: [
        { art: { key: 'mashup', items: ['boy', 'fish'] }, label: 'I have a fish! I have a fish.', as: 'an excited little boy' },
        { art: { key: 'mashup', items: ['woman', 'dogs_2'] }, label: 'I have two dogs. I have two dogs.' },
        { art: { key: 'mashup', items: ['sam', 'boat'] }, label: 'I have a boat! I have a boat.', voice: 'sam' },
        { art: { key: 'mashup', items: ['lily', 'bike'] }, label: 'I have a bike! I have a bike.', voice: 'lily' },
        { art: { key: 'mashup', items: ['maya', 'girl', 'lily'] }, label: 'I have two girls. I have two girls.' }
      ],
      script: 'Speak for each person, happy and proud: "I have a fish! I have two dogs. I have a boat! I have a bike! I have two girls."',
      tpr: 'Hug the thing you have.',
      check: 'Every speech bubble starts with "I have".'
    },
    {
      type: 'storybook',
      beat: 'I have · Sam has',
      art: { key: 'mashup', items: ['maya', 'sam'] },
      bookTitle: 'Maya and Sam: I have, Sam has',
      lines: [
        'Maya: I have an egg. Sam has clothes.',
        'Sam: I have clothes. Maya has an egg.',
        'Maya: I have a glass of water. Sam has a rock.',
        'Sam: I have a rock. Maya has a glass of water.',
        'Maya: I have baby food. Sam has a phone.',
        'Sam: I have a phone. Maya has baby food.',
        'Maya: I have a ball. Sam has money.',
        'Sam: I have money. Maya has a ball.'
      ],
      lineArt: [
        'dlg_l05_egg_clothes',
        'dlg_l05_egg_clothes',
        'dlg_l05_water_rock',
        'dlg_l05_water_rock',
        'dlg_l05_babyfood_phone',
        'dlg_l05_babyfood_phone',
        'dlg_l05_ball_money',
        'dlg_l05_ball_money'
      ],
      script: 'Do it with a student and real things. You hold one thing, the student holds another: "I have an egg. Sam has clothes." The student: "I have clothes. Maya has an egg."',
      tpr: 'Hold up your thing for "I have"; point to your partner for "has".',
      check: 'Pairs of students can swap things and do it again.'
    },
    {
      type: 'form',
      beat: 'I have · a person has',
      heading: 'have · has',
      steps: [
        { from: 'I have', to: 'A person has', say: 'I have. A person has. I have. A person has.' },
        { text: 'Maya has an egg. Sam has clothes.', emph: ['has'] },
        { text: 'I have. A person has. People have.', emph: ['have', 'has'], say: 'I have. A person has. People have.' }
      ],
      script: 'Thumb to chest: "I have." Point to one student: "A person has." Point to a group: "People have."',
      tpr: 'Thumb to chest for I; one finger for a person; circle for people.',
      check: 'one person → has; I and people → have.'
    },
    {
      type: 'intro',
      beat: 'This woman has a cat',
      items: [
        { art: { key: 'mashup', items: ['woman', 'cat'] }, label: 'This woman has a cat.' },
        { art: { key: 'mashup', items: ['rosa', 'dogs_3'] }, label: 'This woman has three dogs.' },
        { art: { key: 'mashup', items: ['man', 'dog'] }, label: 'This man has one dog.' },
        { art: { key: 'mashup', items: ['girl', 'glasses', { key: 'book', count: 2 }] }, label: 'This girl has glasses and two books.' },
        { art: { key: 'mashup', items: ['lily', 'sunglasses'] }, label: 'Lily has glasses. Lily has glasses.' },
        { art: { key: 'mashup', items: ['lily', 'bird'] }, label: 'Lily has a bird.' }
      ],
      script: 'Point to each, and say it twice: "This woman has a cat. This woman has three dogs. This man has one dog. This girl has glasses and two books. Lily has glasses. Lily has a bird."',
      tpr: 'One finger: one person has.',
      check: 'All of these are one person, so: has.'
    },
    {
      type: 'intro',
      beat: 'These people have…',
      items: [
        { art: { key: 'mashup', items: ['men', 'boat'] }, label: 'These men have a boat.' },
        { art: 'biker', label: 'This man has a bicycle.' },
        { art: { key: 'mashup', items: ['parents', 'lily'] }, label: 'These people have one kid.' },
        { art: 'family', label: 'These people have two kids.' },
        { art: { key: 'mashup', items: ['parents', 'kids'] }, label: 'These people have three kids. Four kids! And these people have five kids. Five kids.' }
      ],
      script: 'Point and count the children: "These men have a boat. This man has a bicycle. These people have one kid. These people have two kids. Three kids. Four kids. And these people have five kids! Five kids."',
      tpr: 'Circle for people: have.',
      check: 'One person has. People have.'
    },
    {
      type: 'intro',
      beat: 'This dog has glasses',
      items: [
        { art: { key: 'mashup', items: ['boy', 'ball'] }, label: 'This boy has a ball.' },
        { art: { key: 'mashup', items: ['girl', 'horse'] }, label: 'This girl has a horse.' },
        { art: { key: 'mashup', items: ['dog', 'sunglasses'] }, label: 'This dog has glasses. Glasses for a dog.' },
        { art: 'dog_clothes', label: 'This dog has clothes.' }
      ],
      script: 'Point to each: "This boy has a ball. This girl has a horse." Laugh: "This dog has glasses. Glasses for a dog! This dog has clothes."',
      tpr: 'Circles round your eyes for the dog’s glasses.',
      check: 'has, has, has: one each.'
    },
    {
      type: 'intro',
      beat: 'These people have two kids and a house',
      items: [
        { art: { key: 'mashup', items: ['family', 'house'] }, label: 'These people have two kids and a house.' },
        { art: { key: 'mashup', items: ['couple', 'dogs_2', 'car_red'] }, label: 'These people have two dogs and a car.' },
        { art: { key: 'mashup', items: ['boy', 'glasses', 'phone'] }, label: 'This kid has glasses and a phone.' },
        { art: { key: 'mashup', items: ['people', { key: 'bike', count: 4 }] }, label: 'These four people have bikes.' },
        { art: { key: 'mashup', items: ['girl', 'glasses', 'dog', 'book'] }, label: 'This girl has glasses and a dog and a book.' }
      ],
      script: 'Point to each: "These people have two kids and a house. These people have two dogs and a car. This kid has glasses and a phone. These four people have bikes. This girl has glasses and a dog and a book."',
      tpr: 'One finger for has; circle for have.',
      check: 'Students say have or has before you do.'
    },
    {
      type: 'form',
      beat: 'I have → Do I have?',
      art: { key: 'bike', crossed: true },
      heading: 'Do I have a bike?',
      steps: [
        { from: 'I have a bike.', to: 'I do have a bike.', say: 'I have a bike. I do have a bike.' },
        { from: 'I do have a bike.', to: 'Do I have a bike?', say: 'Do I have a bike? Do I have a bike?' },
        { from: 'I do have a bike.', to: 'I do not have a bike.', say: 'No, I do not have a bike. I do not have a bike.' }
      ],
      script: 'Build it on the board, like Beth: "I have a bike. I do have a bike." Move "do" to the front: "Do I have a bike?" Then add "not": "No, I do not have a bike."',
      tpr: 'Move your hand to the front for "Do"; shake your head for "not".',
      check: 'Beth’s biggest grammar board of the lesson. Go slowly.'
    },
    {
      type: 'form',
      beat: 'do not → don’t',
      art: { key: 'bike', crossed: true },
      heading: "don't",
      steps: [
        { from: 'do not', to: "don't", say: "Do not. Don't. Don't." },
        { from: 'I do not have a bike.', to: "I don't have a bike.", say: "I don't have a bike. I don't have a bike." },
        { text: "I have books, but I don't have a bike.", emph: ['have', "don't"] }
      ],
      script: 'Squeeze your fist on the contraction: "Do not. Don\'t. Don\'t. I don\'t have a bike." Hold up books: "I have books, but I don\'t have a bike."',
      tpr: 'Fist squeeze for the contraction.',
      check: 'The o in not becomes an apostrophe, like I’m and what’s.'
    },
    {
      type: 'intro',
      beat: 'I don’t have a dog',
      items: [
        { art: { key: 'dog', crossed: true }, label: "I don't have a dog." },
        { art: { key: 'cat', crossed: true }, label: "I don't have a cat." },
        { art: { key: 'mashup', items: ['maya', 'lily'] }, label: 'I do have a girl! Lily. I do have a girl.' },
        { art: 'ball', label: 'I have a ball. I have a ball.' },
        { art: { key: 'boat', crossed: true }, label: "I don't have a boat. I don't have a boat." }
      ],
      script: 'Shake your head: "I don\'t have a dog. I don\'t have a cat." Show a family photo, proud: "I do have a girl! Lily. I do have a girl." Bounce a ball: "I have a ball." Shake your head: "I don\'t have a boat."',
      tpr: 'Nod for have; shake your head for don’t have.',
      check: '"I do have" = a strong yes.'
    },
    {
      type: 'intro',
      beat: 'Sam has food, and I don’t',
      items: [
        { art: { key: 'mashup', items: ['sam', 'photo'] }, label: "Sam has a photo and I don't have a photo. I don't have a photo." },
        { art: { key: 'mashup', items: ['sam', 'food'] }, label: "Sam has food and I don't have food. Sam has food and I don't." },
        { art: { key: 'mashup', items: ['sam', { key: 'book', count: 2 }] }, label: "Sam has books and I don't have books. Sam has books and I don't." },
        { art: { key: 'mashup', items: ['sam', 'computer'] }, label: "Sam has a computer and I don't. No computer." }
      ],
      script: 'Act sad, pointing to a student with things: "Sam has a photo and I don\'t have a photo. Sam has food and I don\'t have food. Sam has food and I don\'t." Shorter each time: "Sam has books and I don\'t. Sam has a computer and I don\'t. No computer."',
      tpr: 'Point to Sam; then a sad thumb to your chest.',
      check: '"and I don’t" is a whole short answer.'
    },
    {
      type: 'form',
      beat: 'I do · a person does',
      heading: 'do · does',
      steps: [
        { from: 'I do', to: 'A person does', say: 'I do. We do. A person does. People do.' },
        { from: 'does not', to: "doesn't", say: "Does not. Doesn't. Doesn't." },
        { text: "Sam has a photo and Maya doesn't have a photo.", emph: ['has', "doesn't"], say: "Sam has a photo and Maya doesn't have a photo." },
        { text: "Maya has a phone and Sam doesn't.", emph: ['has', "doesn't"] }
      ],
      script: 'Like have and has: "I do. We do. A person does. People do." Then the contraction: "Does not. Doesn\'t." Then: "Sam has a photo and Maya doesn\'t have a photo. Maya has a phone and Sam doesn\'t."',
      tpr: 'One finger: a person does / doesn’t.',
      check: 'I have → a person has. I do → a person does.'
    },
    {
      type: 'form',
      beat: 'do · does · doesn’t · don’t',
      heading: 'do [u] · does [ʌ] · don’t [o]',
      steps: [
        { text: 'do', emph: ['do'], note: '[u]: ooh', say: 'Do. Ooh.' },
        { text: "does · doesn't", emph: ['does', "doesn't"], note: '[ʌ]: uh', say: "Does, doesn't. Uh." },
        { text: "don't", emph: ["don't"], note: '[o]: oh', say: "Don't. Oh." },
        { text: "do · does · doesn't · don't", emph: ['do', 'does', "doesn't", "don't"], say: "Do, does, doesn't, don't. Ooh, uh, oh. Do, does, doesn't, don't." }
      ],
      script: 'Show your mouth: "Do. Ooh. Does, doesn\'t. Uh. Don\'t. Oh." Then: "Do, does, doesn\'t, don\'t. Ooh, uh, oh."',
      tpr: 'Round lips for ooh, open for uh, round for oh.',
      check: 'Three different vowels. Many students say "dose" for does.'
    },
    {
      type: 'storybook',
      beat: 'I have a fish, and Maya doesn’t!',
      art: { key: 'mashup', items: ['maya', 'fish', 'sam'] },
      bookTitle: 'The fish',
      lines: [
        "Maya: I have a fish, and Sam doesn't.",
        "Maya: I have a fish, and Sam doesn't.",
        'Sam: Maya, a bird!',
        "Maya: Where? Where's the bird?",
        "Sam: I have a fish, and Maya doesn't!",
        'Maya: Hey!',
        "Sam: I have a fish, and Maya doesn't."
      ],
      lineArt: [
        'dlg_l05_maya_fish',
        'dlg_l05_maya_fish',
        'dlg_l05_sam_bird',
        'dlg_l05_maya_looks',
        'dlg_l05_sam_fish',
        'dlg_l05_sam_fish',
        'dlg_l05_sam_fish'
      ],
      script: 'Act it out with a student and a toy (or a paper) fish. Show off the fish. The student points away: "Maya, a bird!" You look away; the student grabs the fish: "I have a fish, and Maya doesn\'t!" "Hey!"',
      tpr: 'Point away for "a bird!"; grab the fish.',
      check: 'Students love the trick. Let pairs act it out.'
    },
    {
      type: 'contrast',
      beat: 'This one has glasses, and this one doesn’t',
      panels: [
        { art: 'maya_glasses', cue: 'has', label: 'Two people. This one has glasses,' },
        { art: 'sam', cue: "doesn't", label: "and this one doesn't." }
      ],
      script: 'Point to each half: "Two people. This one has glasses, and this one doesn\'t." Then: "Two men. This one has glasses, and this one doesn\'t."',
      tpr: 'Point left, then right.',
      check: 'has … and this one doesn’t.'
    },
    {
      type: 'contrast',
      beat: 'The boy has a bike, and the man doesn’t',
      panels: [
        { art: { key: 'mashup', items: ['boy', 'bike'] }, cue: 'has', label: 'Two people. The boy has a bike,' },
        { art: 'man', cue: "doesn't", label: "and the man doesn't." }
      ],
      script: '"Two people. The boy has a bike, and the man doesn\'t."',
      tpr: 'Point left, then right.',
      check: 'Students finish it: "and the man…"'
    },
    {
      type: 'contrast',
      beat: 'This one has a bird, and this one doesn’t',
      panels: [
        { art: { key: 'mashup', items: ['woman', 'bird'] }, cue: 'has', label: 'Two women. This one has a bird,' },
        { art: 'rosa', cue: "doesn't", label: "and this one doesn't." }
      ],
      script: '"Two women. This one has a bird, and this one doesn\'t." Then: "Two kids. This one has a bike, and this one doesn\'t."',
      tpr: 'Point left, then right.',
      check: 'Point to two students: one with a pen, one without.'
    },
    {
      type: 'intro',
      beat: 'We',
      items: [
        { art: 'friends', label: 'We. We.' },
        { art: 'maya', label: "I'm a person." },
        { art: 'sam', label: "And I'm a person.", voice: 'sam' },
        { art: 'parents', label: 'We are people. We.' }
      ],
      script: 'Point to yourself: "I." Point to yourself and a student together: "We. We." Then with a partner: "I\'m a person." "And I\'m a person." Together: "We are people. We."',
      tpr: 'Thumb to chest for I; circle yourself and a partner for we.',
      check: 'we = me and you, or me and other people.'
    },
    {
      type: 'form',
      beat: 'We are → We’re',
      art: 'parents',
      heading: "We're",
      steps: [
        { from: 'We are', to: "We're", note: "we're sounds like \"were\"", say: "We. We are. We're, or were. We're people." },
        { from: 'We are people.', to: 'Are we people?', say: 'We are people. Are we people?' },
        { text: "Are we kids? No, we're not kids.", emph: ['Are', 'not'], say: "Are we kids? No, we're not kids." },
        { text: "Are we fish? No, we're not fish. We're people.", emph: ['Are', 'not'], say: "Are we fish? No, we're not fish. We're people. We're people." }
      ],
      script: 'Circle yourself and a partner: "We. We are. We\'re, or were. We\'re people. We are people." Then the question swap: "Are we kids?" Laugh: "No, we\'re not kids. Are we fish? No, we\'re not fish. We\'re people."',
      tpr: 'Fist squeeze for the contraction.',
      check: 'Same swap as Lesson 2: We are → Are we.'
    },
    {
      type: 'matrix',
      beat: 'I am · we are · I have · we have',
      alwaysShowText: true,
      heading: 'be · have',
      headers: ['Who?', 'be', 'have'],
      rows: [
        [{ art: 'maya', text: 'I' }, 'I am', 'I have'],
        [{ art: 'parents', text: 'we' }, 'we are', 'we have'],
        [{ art: 'person', text: 'a person' }, 'a person is', 'a person has'],
        [{ art: 'people', text: 'people' }, 'people are', 'people have']
      ],
      script: 'Read down each column: "I am. We are. A person is. People are." Then: "I have. We have. A person has. People have."',
      tpr: 'Thumb to chest; circle; one finger; big circle.',
      check: 'One person: is, has. People and we: are, have.'
    },
    {
      type: 'intro',
      beat: 'We are boys!',
      items: [
        { art: { key: 'boy', count: 2 }, label: 'We are boys. We are boys.' },
        { art: 'dogs_2', label: 'We are dogs.' },
        { art: { key: 'cat', count: 2 }, label: "We're cats." },
        { art: { key: 'bird', count: 2 }, label: 'We are birds.' },
        { art: 'kids', label: "We're kids." }
      ],
      script: 'Speak for each group: "We are boys. We are boys. We are dogs. We\'re cats. We are birds. We\'re kids."',
      tpr: 'Circle the group for we.',
      check: 'Students speak for the pictures.'
    },
    {
      type: 'intro',
      beat: 'We have two kids',
      items: [
        { art: 'family', label: 'We have two kids. One girl, Lily, and one boy, Leo.' },
        { art: { key: 'cat', crossed: true }, label: "We don't have a cat. We don't have a cat." },
        { art: { key: 'dog', crossed: true }, label: "We don't have a dog." },
        { art: { key: 'zebra', crossed: true }, label: "We don't have a zebra. No, no zebra." }
      ],
      script: 'Speak for Maya and Sam with the family photo: "We have two kids. One girl, Lily, and one boy, Leo." Shake your head: "We don\'t have a cat. We don\'t have a dog. We don\'t have a zebra. No, no zebra."',
      tpr: 'Nod for have; shake your head for don’t have.',
      check: 'we have / we don’t have.'
    },
    {
      type: 'intro',
      beat: 'We have one car',
      items: [
        { art: 'car_red', label: 'We have one car.' },
        { art: { key: 'computer', count: 2 }, label: 'We have two computers.' },
        { art: { key: 'phone', count: 2 }, label: 'We have two phones.' },
        { art: { key: 'boat', crossed: true }, label: "We don't have a boat." },
        { art: { key: 'bike', crossed: true }, label: "We don't have bicycles. No bikes." }
      ],
      script: '"We have one car. We have two computers. We have two phones." Shake your head: "We don\'t have a boat. We don\'t have bicycles. No bikes."',
      tpr: 'Nod; then shake your head.',
      check: 'Ask the class: "Do we have a boat?"'
    },
    {
      type: 'intro',
      beat: 'We have a baby!',
      items: [
        { art: 'pregnancy_announcement', label: 'We have a baby! We have a baby.' },
        { art: 'single_mom', label: 'We have one girl.' },
        { art: 'grandkids', label: 'We have two kids, one boy and one girl.' },
        { art: { key: 'mashup', items: ['parents', 'kids'] }, label: 'We have four kids! We have five kids!' },
        { art: { key: 'mashup', items: ['couple', 'dogs_2'] }, label: 'We have two dogs and no kids.' }
      ],
      script: 'Speak for each family, happy: "We have a baby! We have one girl. We have two kids, one boy and one girl. We have four kids! We have five kids!" Then: "We have two dogs and no kids."',
      tpr: 'Count kids on your fingers.',
      check: 'Students make up their own: "We have…"'
    },
    {
      type: 'intro',
      beat: 'Now I have glasses!',
      items: [
        { art: { key: 'mashup', items: ['woman_glasses', 'maya'] }, label: "This woman has glasses. I don't have glasses." },
        { art: { key: 'mashup', items: ['sam', 'glasses'] }, label: 'Here are some glasses!', voice: 'sam' },
        { art: 'maya_glasses', label: 'Oh, thank you! Now I have glasses! Thank you for the glasses!' }
      ],
      script: 'Point to a photo: "This woman has glasses. I don\'t have glasses." A student hands you glasses: "Here are some glasses!" "Oh, thank you! Now I have glasses! Thank you for the glasses!"',
      tpr: 'Take the glasses with two hands; smile.',
      check: 'Thank you for the ___ — "for" again.'
    },
    {
      type: 'intro',
      beat: 'Now I have some water!',
      items: [
        { art: 'empty_glass', label: "I don't have any water. I have a glass, but no water. I don't have any water." },
        { art: { key: 'mashup', items: ['sam', 'glass'] }, label: 'Here, have some water!', voice: 'sam' },
        { art: 'glass', label: 'Oh, thank you! Now I have some water! Thank you for the water!' }
      ],
      script: 'Hold an empty glass, sad: "I don\'t have any water. I have a glass, but no water." A student pours: "Here, have some water!" "Oh, thank you! Now I have some water! Mmm. Thank you for the water!"',
      tpr: 'Hold out an empty glass; then drink.',
      check: 'don’t have any → have some.'
    },
    {
      type: 'intro',
      beat: 'Now I have food!',
      items: [
        { art: 'empty_plate', label: "I don't have any food. No food. I don't have any food." },
        { art: { key: 'mashup', items: ['sam', 'food'] }, label: 'Here is some food!', voice: 'sam' },
        { art: 'food', label: 'Oh, thank you! Now I have food. Thank you for the food! Mmm.' }
      ],
      script: 'Hold an empty plate: "I don\'t have any food. No food." A student gives food: "Here is some food!" "Oh, thank you! Now I have food. Thank you for the food! Mmm."',
      tpr: 'Hold out an empty plate; then eat.',
      check: 'Students act it out in pairs.'
    },
    {
      type: 'intro',
      beat: 'Now I have money!',
      items: [
        { art: 'empty_wallet', label: "I don't have any money. I have no money. I don't have any money." },
        { art: { key: 'mashup', items: ['sam', 'dollar_1'] }, label: 'Here, have some money!', voice: 'sam' },
        { art: { key: 'dollar_1', count: 4 }, label: 'Oh, thank you! Now I have money. One, two, three, four. Four dollars. I have four dollars. Thank you for the money!' }
      ],
      script: 'Open an empty wallet: "I don\'t have any money. I have no money." A student hands you notes: "Here, have some money!" Count them: "One, two, three, four. Four dollars. I have four dollars. I have some money now. Thank you for the money!"',
      tpr: 'Open an empty wallet; count the notes.',
      check: 'don’t have any = have no.'
    },
    {
      type: 'form',
      beat: 'don’t have any · have no · have some',
      heading: "don't have any · have no · have some",
      steps: [
        { text: "I don't have any money.", emph: ["don't", 'any'] },
        { text: 'I have no money.', emph: ['no'], note: 'same meaning' },
        { text: 'Now I have some money!', emph: ['some'], say: 'Now I have some money! Thank you for the money!' }
      ],
      script: 'Point to each line: "I don\'t have any money. I have no money. Same! Now I have some money! Thank you for the money!"',
      tpr: 'Empty hands; then full hands.',
      check: 'don’t … any = no.'
    },
    {
      type: 'intro',
      beat: 'We don’t have any food',
      items: [
        { art: 'empty_fridge', label: "Ooh, we don't have any food. What? We don't have any food. Ugh." },
        { art: 'empty_closet', label: "I don't have any clothes!" },
        { art: 'empty_wallet', label: "Oh, I don't have any money. I don't have any money." },
        { art: 'empty_fridge', label: "I don't have any food. Ugh. No food." },
        { art: { key: 'mashup', items: ['empty_fridge', 'egg'] }, label: "I don't have any food. Oh, wait, I have one egg." }
      ],
      script: 'Act out each one: open an empty fridge, "Ooh, we don\'t have any food. What? Ugh." An empty closet: "I don\'t have any clothes!" An empty wallet: "Oh, I don\'t have any money." Then, happy: "I don\'t have any food. Oh, wait, I have one egg."',
      tpr: 'Open an empty fridge, closet, wallet.',
      check: 'Students act out their own: "I don’t have any ___."'
    },
    {
      type: 'grid',
      beat: 'Where’s the bike?',
      prompt: "Where's the ___? / Where are the ___?",
      items: [
        { art: 'bike', label: 'bike' },
        { art: 'boat', label: 'boat' },
        { art: 'glasses', label: 'glasses' },
        { art: 'boathouse', label: 'boathouse' },
        { art: 'houseboat', label: 'houseboat' },
        { art: { key: 'egg', count: 5 }, label: 'eggs' },
        { art: 'family', label: 'people' },
        { art: 'starfish', label: 'starfish' }
      ],
      script: '"Where\'s the bike? Where\'s the boat? Where are the glasses? Where\'s the boathouse? Where\'s the houseboat? Where are the eggs? Where are the people? Where\'s the starfish?"',
      tpr: 'Students point.',
      check: 'Is it a boathouse or a houseboat?'
    },
    {
      type: 'review',
      beat: 'Lesson 5 Review',
      items: [
        { art: { key: 'egg', count: 5 }, label: 'five eggs' },
        { art: 'bike', label: 'bike' },
        { art: 'boat', label: 'boat' },
        { art: 'glasses', label: 'glasses' },
        { art: 'boathouse', label: 'boathouse' },
        { art: 'houseboat', label: 'houseboat' },
        { art: 'people', label: 'people' },
        { art: 'kids', label: 'kids' },
        { art: 'empty_wallet', label: 'wallet' },
        { art: 'empty_fridge', label: 'fridge' },
        { art: 'water', label: 'water' },
        { art: 'food', label: 'food' }
      ],
      script: 'Tap through every tile: "Five eggs. Bike, boat, glasses, boathouse, houseboat. People, kids, wallet, fridge, water, food." Then ask: "Do I have a bike? No, I don\'t have a bike. Does Sam have a boat? No, he doesn\'t." Point to Maya and Sam: "We have two kids." Wave: "Bye-bye!"',
      tpr: 'Wave goodbye.',
      check: 'Grammar check: Do I have…? I don’t have… A person doesn’t…'
    }
  ]);

})(window);
