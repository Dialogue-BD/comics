#!/usr/bin/env node
/**
 * Extract all spoken Coach Maya clips across the 43 English Foundations lessons
 * into a deterministic manifest (tools/coach_clips_base.json) whose clip IDs
 * match js/student-coach.js 1-to-1.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const BASE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function makeMockElement(tag, ns) {
  const attrs = Object.create(null);
  const children = [];
  let _text = '';
  return {
    tagName: tag,
    namespaceURI: ns || 'http://www.w3.org/1999/xhtml',
    dataset: Object.create(null),
    style: Object.create(null),
    classList: { add() {}, remove() {}, toggle() {} },
    setAttribute(k, v) { attrs[k] = String(v); },
    getAttribute(k) { return attrs[k]; },
    appendChild(c) { children.push(c); return c; },
    insertBefore(c, ref) {
      const i = children.indexOf(ref);
      if (i >= 0) children.splice(i, 0, c);
      else children.unshift(c);
      return c;
    },
    addEventListener() {},
    get firstChild() { return children[0] || null; },
    get children() { return children; },
    set textContent(v) { _text = String(v); },
    get textContent() { return _text; },
    set innerHTML(v) { if (v === '') children.length = 0; },
    set className(v) { attrs.class = String(v); },
    get className() { return attrs.class || ''; },
    _attrs: attrs
  };
}

const sandbox = {
  console, Math, JSON, Object, Array, String, Number, Boolean,
  Set, Map, RegExp, Date, Promise, setTimeout, clearTimeout,
  document: {
    createElement: tag => makeMockElement(tag, 'http://www.w3.org/1999/xhtml'),
    createElementNS: (ns, tag) => makeMockElement(tag, ns)
  }
};
sandbox.window = sandbox;
vm.createContext(sandbox);

const FILES = [
  'js/vocab-registry.js',
  'js/media-manifest.js',
  'js/art-core.js',
  'js/art-people.js',
  'js/art-objects.js',
  'js/art-flags.js',
  'js/art-scenes.js',
  'js/slide-renderer.js',
  'js/data-unit1.js',
  'js/data-unit2.js',
  'js/data-unit3.js',
  'js/data-unit4.js',
  'js/data-unit5.js',
  'js/data-unit6.js',
  'js/data-unit7.js',
  'js/data-unit8.js'
];

for (const f of FILES) {
  vm.runInContext(fs.readFileSync(path.join(BASE, f), 'utf8'), sandbox, { filename: f });
}

const EFZ = sandbox.EFZ;
const STUDENT_PROFILE = { name: 'Maya', gender: 'woman' };

function interp(str) {
  return EFZ.RENDER.interp(str || '', STUDENT_PROFILE);
}

function safeIdPart(id) {
  return String(id || '').replace(/[^A-Za-z0-9_-]/g, '_');
}

function sanitizeSpeechSymbols(raw) {
  return String(raw || '')
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '')
    .replace(/(^|\s)\/[^/\s]{1,8}\/(?=\s|$|[.,!?:;])/g, ' ')
    .replace(/(\d+)\s*\+\s*(\d+)\s*=\s*(\d+)/g, '$1 plus $2 equals $3')
    .replace(/(\d+)\+/g, '$1 or more')
    .replace(/\s*\+\s*/g, ' plus ')
    .replace(/(\S)\s*=\s*(\S)/g, '$1 means $2')
    .replace(/→/g, ', ')
    .replace(/—/g, ', ')
    .replace(/·/g, ', ')
    .replace(/\s+,/g, ',')
    .replace(/\.{4,}/g, '...')
    .replace(/(?<!\.)\.\.(?!\.)/g, '.')
    .replace(/\?\s*\./g, '?')
    .replace(/!\s*\./g, '!')
    .replace(/\s+/g, ' ')
    .trim();
}

const FUNCTION_WORDS = new Set([
  'i', "i'm", 'i’m', 'this', 'that', "that's", 'that’s', 'these', 'those',
  'what', "what's", 'what’s', 'where', "where's", 'where’s', 'who', "who's", 'who’s',
  'here', 'there', 'is', 'are', 'am', 'do', "don't", 'don’t', 'does', "doesn't", 'doesn’t',
  'any', 'some', 'all', 'we', "we're", 'we’re', 'you', "you're", 'you’re',
  'he', "he's", 'he’s', 'she', "she's", 'she’s', 'it', "it's", 'it’s',
  'they', "they're", 'they’re', 'have', 'has', 'or', 'and', 'of', 'in', 'on', 'to',
  'a', 'an', 'the', 'too', 'not', 'no', 'yes', 'is called', 'a lot', 'lots', 'many',
  'very', 'really', 'this one'
]);

const NON_NOUN_PROMPTS = new Set([
  'big', 'large', 'small', 'little', 'hot', 'cold', 'old', 'new', 'happy', 'sad',
  'pregnant', 'inside', 'outside', 'up', 'down', 'everyone', 'everybody',
  'someone', 'somebody', 'nobody', 'nothing', 'fast', 'slow', 'easy', 'hard',
  'heavy', 'light', 'wet', 'dry', 'tall', 'short', 'long', 'clean', 'dirty',
  'open', 'closed', 'full', 'empty', 'right', 'left', 'near', 'far', 'good',
  'bad', 'nice', 'angry', 'tired', 'hungry', 'thirsty', 'sick', 'scared',
  'excited', 'ready', 'same', 'different'
]);

function expandSlashes(text) {
  const cleaned = String(text || '').replace(/(^|\s)\/[^/\s]{1,8}\/(?=\s|$|[.,!?:;])/g, ' ').trim();
  if (!cleaned.includes('/')) return cleaned;
  const parts = cleaned.split('/').map(p => p.trim()).filter(Boolean);
  if (parts.length <= 1) return parts[0] || '';
  const hasFn = parts.some(p => FUNCTION_WORDS.has(p.toLowerCase()));
  if (parts.length === 2 && !hasFn) return `${parts[0]} or ${parts[1]}`;
  return parts.join(', ');
}

function normalizeForSpeech(raw) {
  return sanitizeSpeechSymbols(
    expandSlashes(
      String(raw || '')
        .replace(/\[[^\]]*\]/g, ' ')
        .replace(/\([^)]*\)/g, ' ')
    )
  );
}

function extractQuotedPhrases(script) {
  const resolved = interp(script || '');
  const re = /"([^"]+)"|“([^”]+)”/g;
  const phrases = [];
  let m;
  while ((m = re.exec(resolved)) !== null) {
    const clean = normalizeForSpeech(m[1] || m[2] || '');
    if (clean) phrases.push(clean);
  }
  return phrases;
}

function extractQuotedSpeech(script) {
  return extractQuotedPhrases(script).join(' ');
}

function stripParensAndCues(label) {
  return interp(label || '')
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '')
    .replace(/\([^)]*\)/g, '')
    .replace(/^[✓✕]\s*/, '')
    .trim();
}

function cleanLabelForSpeech(label) {
  const raw = stripParensAndCues(label).replace(/(^|\s)\/[^/\s]{1,8}\/(?=\s|$|[.,!?:;])/g, ' ').trim();
  if (!raw) return '';
  if (raw.includes('·')) {
    const parts = raw.split('·').map(p => sanitizeSpeechSymbols(expandSlashes(p))).filter(Boolean);
    if (parts.length === 2 && /^(woman|man|girl|boy|baby|mom|dad|mother|father|sister|brother|daughter|son|grandmother|grandfather)$/i.test(parts[1])) {
      return `This is ${parts[0]}. ${parts[0]} is a ${parts[1]}.`;
    }
    return sanitizeSpeechSymbols(parts.map(p => (/[.!?…]$/.test(p) ? p : `${p}.`)).join(' '));
  }
  if (raw.includes('→')) {
    const parts = raw.split('→').map(p => sanitizeSpeechSymbols(expandSlashes(p))).filter(Boolean);
    return sanitizeSpeechSymbols(parts.map(p => (/[.!?…]$/.test(p) ? p : `${p}.`)).join(' '));
  }
  return sanitizeSpeechSymbols(expandSlashes(raw));
}

function extractPrimaryWord(label) {
  const raw = stripParensAndCues(label);
  if (!raw) return '';
  let candidate = raw.trim();
  if (candidate.includes('·')) candidate = candidate.split('·')[0].trim();
  if (candidate.includes('→')) candidate = candidate.split('→').pop().trim();
  if (candidate.includes('/')) {
    const parts = candidate.split('/').map(p => p.trim()).filter(Boolean);
    const concrete = parts.filter(p => !FUNCTION_WORDS.has(p.toLowerCase()));
    return concrete.length ? concrete[0] : (parts[0] || '');
  }
  return candidate;
}

const PROPER_NAMES = new Set([
  'maya', 'sam', 'lily', 'leo', 'ben', 'sara', 'alex', 'grandma rosa', 'grandpa tom',
  'rosa', 'tom', 'max', 'mimi', 'texas', 'california', 'florida', 'america',
  'bangladesh', 'india', 'japan', 'china', 'france', 'brazil', 'canada', 'mexico',
  'egypt', 'kenya', 'australia', 'russia', 'london', 'paris', 'new york', 'dhaka',
  'rajshahi', 'english', 'spanish', 'bangla', 'bengali'
]);

const IRREGULAR_PLURALS = new Set([
  'men', 'women', 'children', 'people', 'mice', 'sheep', 'feet', 'teeth',
  'clothes', 'glasses', 'shoes', 'tennis shoes', 'socks', 'pants', 'jeans',
  'eyes', 'ears', 'hands', 'legs', 'arms'
]);

const SINGULAR_S = new Set([
  'bus', 'grass', 'dress', 'glass', 'class', 'yes', 'this', 'tennis', 'texas', 'princess', 'waitress', 'chess'
]);

// Quiz replies that are real English: "Here's the dog!" / "That's the dog." (not "Here! dog!").
function quizHitLine(prompt, target) {
  let m;
  if ((m = /^Where's the (.+)\?$/.exec(prompt))) return `Here's the ${m[1]}! Good job!`;
  if ((m = /^Where are the (.+)\?$/.exec(prompt))) return `Here are the ${m[1]}! Good job!`;
  if ((m = /^Where is (.+)\?$/.exec(prompt))) return `Here's ${m[1]}! Good job!`;
  if ((m = /^Show me (.+)!$/.exec(prompt))) return `Yes! That's ${m[1]}! Good job!`;
  return `Yes! ${target}! Good job!`;
}
function quizTapLine(tappedPrompt, tapped) {
  let m;
  if (!tapped) return 'Good try.';
  if ((m = /^Where's the (.+)\?$/.exec(tappedPrompt))) return `That's the ${m[1]}.`;
  if ((m = /^Where are the (.+)\?$/.exec(tappedPrompt))) return `Those are the ${m[1]}.`;
  if ((m = /^Where is (.+)\?$/.exec(tappedPrompt))) return `That's ${m[1]}.`;
  if ((m = /^Show me (.+)!$/.exec(tappedPrompt))) return `That's ${m[1]}.`;
  return 'Not that one.';
}

function buildWherePrompt(label) {
  const word = extractPrimaryWord(label).replace(/[.!?]+$/, '').trim();
  if (!word) return 'Tap this picture.';
  const lower = word.toLowerCase();
  if (PROPER_NAMES.has(lower)) return `Where is ${word}?`;
  if (/^(no|not|yes)\b/i.test(lower) || /^(me|you|we|they|us|them|him|her)\b/i.test(lower) || FUNCTION_WORDS.has(lower)) return `Tap: ${word}!`;
  if (
    NON_NOUN_PROMPTS.has(lower) ||
    /\b[a-z]+ing\b/i.test(lower) ||
    /^(eat|drink|run|walk|jump|sit|stand|sleep|read|write|swim|play|fly|drive|cook|stop|go|come|take|give|put|speak)\b/i.test(lower) ||
    /^(very|really)\s+/i.test(lower)
  ) {
    return `Find: ${word}!`;
  }
  // Quantities are not things to point at: "Show me a few eggs!" (not "Where are the a few eggs?").
  if (/^(a few|a lot of|lots of|a little|many|some)\s/i.test(lower)) return `Show me ${word}!`;
  const hasContraction = lower.includes("'") || lower.includes('’');
  if (IRREGULAR_PLURALS.has(lower) || (!hasContraction && lower.endsWith('s') && !lower.endsWith('ss') && !SINGULAR_S.has(lower))) {
    return `Where are the ${word}?`;
  }
  return `Where's the ${word}?`;
}

function formStepSpeech(step, interpFn) {
  const end = t => (/[.!?…]$/.test(t) ? t : `${t}.`);
  if (step.say) return interpFn(step.say);
  if (step.from && step.to) return `${end(interpFn(step.from))} ${end(interpFn(step.to))}`;
  return end(interpFn(step.text || ''));
}

function defaultStyleForRole(role, slideType, beat) {
  switch (role) {
    case 'title':
      return 'Warm, welcoming beginner ESL teacher smiling gently, open inviting pitch, clear articulation with natural brief pauses.';
    case 'intro_item':
    case 'contrast_item':
      return slideType === 'contrast'
        ? 'Expressive TPR teacher voice: curious rising inflection on questions or clear firm contrast on key differences, beginner-friendly pace.'
        : 'Clear, friendly ESL teacher pointing to a visual example; emphasize the target word warmly without sounding robotic.';
    case 'compound_left':
    case 'compound_right':
      return 'Playful, curious ESL teacher pointing out each building-block picture clearly so beginners lock onto the word.';
    case 'compound_result':
      return 'Delighted discovery! Warm enthusiasm as the two words snap together into the new compound word.';
    case 'quiz_prompt':
    case 'review_quiz_prompt':
      return 'Playful searching tone: gentle upward lift on the question, warm and unhurried so the learner can scan and tap.';
    case 'quiz_hit':
    case 'review_quiz_hit':
      return 'Bright, genuine affirmation with a warm smile, affirming the word clearly right away.';
    case 'quiz_tap':
    case 'review_quiz_tap':
      return 'Gentle, matter-of-fact identification — zero disappointment, helping the learner connect what they tapped.';
    case 'form_step':
      return 'Clear, deliberate grammar-board teacher voice: say the first form, a short pause, then the changed form with gentle stress on the word that moved, dropped letters, or the new word; questions rise naturally.';
    case 'matrix_row':
      return 'Steady, rhythmic pattern-showcase reading with clean pauses between each column so the grammar pattern feels effortless.';
    case 'story_line':
      return 'Warm storybook narrator telling an engaging picture story at an unhurried beginner pace, with lively character feeling.';
    case 'tpr':
      return 'Energetic, physical-action TPR coaching voice that invites movement, clear stressed action verbs, warm smile.';
    case 'review_intro':
      return 'Encouraging recap tone celebrating what the learner now understands.';
    default:
      return `Expressive, warm Comprehension-Led ESL teacher for "${beat || slideType}", speaking clearly for absolute beginners.`;
  }
}

// Recurring cast with their own designed voices (see SPEAKERS in generate_coach_audio.py).
const SPEAKER_DEFAULT_STYLES = {
  sam: 'Sam: a friendly, relaxed man in his early 30s talking naturally with Maya across a table. Clear, unhurried beginner pace, warm and easygoing, a little playful.',
  lily: 'Lily: a cheerful, confident eight-year-old girl, bright and proud, speaking clearly and a little slowly for beginners.'
};
// One-off characters: Coach Maya does the voice, like a teacher acting it out.
const playAsStyle = who => `Coach Maya playfully pretending to be ${who}: put on a fun character voice for ${who}, still clear and slow for absolute beginners.`;

const clips = [];

function pushCommon(id, spoken, displayText, style, notes) {
  clips.push({
    id,
    lessonId: 'common',
    unit: 0,
    youtubeId: null,
    slideIdx: -1,
    slideType: 'common',
    beat: 'Coach Maya Common Prompt',
    role: 'common',
    defaultText: spoken,
    displayText: displayText || spoken.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(),
    teacherScript: '',
    tprNote: notes || '',
    defaultStyle: style
  });
}

pushCommon(
  'common_listen_again',
  'Listen again.',
  'Listen again —',
  'Gentle, encouraging ESL teacher inviting the learner to listen once more with warmth and patience.',
  'Gentle cup-hand-to-ear cue on wrong tap.'
);
pushCommon(
  'common_try_again',
  'Almost! Try again.',
  'Almost! Try again.',
  'Warm, encouraging nudge without any negativity.',
  'Soft smile.'
);
pushCommon(
  'common_great_job',
  'Great job!',
  'Great job!',
  'Warm, bright approval with natural sincerity.',
  'Small nod and thumbs up.'
);
pushCommon(
  'common_tap_discover',
  'Put them together! <short pause> Tap the question mark box to discover the new word.',
  'Put them together! Tap the ? box to discover the new word.',
  'Playful curiosity like revealing a surprise, speaking clearly at a beginner pace.',
  'Bring both hands together toward the mystery card.'
);
pushCommon(
  'common_quiz_complete',
  'Awesome listening! <short pause> You found them all.',
  'Awesome listening! You found them all.',
  'Warm, proud celebration with genuine energy.',
  'Big encouraging smile.'
);
pushCommon(
  'common_review_intro',
  'Great progress! <short pause> Tap any picture below to hear it again, or try Quick Practice.',
  'Great progress! Tap any picture below to hear it again, or try Quick Practice.',
  'Warm, affirming teacher voice inviting exploration.',
  'Open palm gesture toward the review grid.'
);
pushCommon(
  'common_complete',
  'Wonderful work! <short pause> Continue to the next lesson or return to your Learning Path.',
  'Wonderful work! Continue to the next lesson or return to your Learning Path.',
  'Warm, proud, relaxed closing tone celebrating completion.',
  'Warm closing wave.'
);

for (const L of EFZ.LESSONS) {
  const lid = safeIdPart(L.id);
  const slides = EFZ.SLIDES[L.id] || [];
  slides.forEach((slide, si) => {
    const type = slide.type;
    const beat = slide.beat || '';
    const script = interp(slide.script || '');
    const tpr = interp(slide.tpr || '');

    // speaker: undefined = Coach Maya; 'sam' = Sam's own designed voice (tools/sam_voice.json).
    const addClip = (suffix, role, defaultText, displayText, speaker, actingAs) => {
      const cleanDefault = String(defaultText || '').replace(/\s+/g, ' ').trim();
      if (!cleanDefault) return;
      clips.push({
        id: `${lid}_s${si}_${suffix}`,
        lessonId: L.id,
        unit: L.unit,
        youtubeId: L.youtubeId || null,
        slideIdx: si,
        slideType: type,
        beat,
        role,
        defaultText: cleanDefault,
        displayText: (displayText || cleanDefault).replace(/\s+/g, ' ').trim(),
        teacherScript: script,
        tprNote: tpr,
        defaultStyle: (speaker && SPEAKER_DEFAULT_STYLES[speaker]) || (actingAs ? playAsStyle(actingAs) : defaultStyleForRole(role, type, beat)),
        ...(speaker ? { speaker } : {}),
        ...(actingAs ? { actingAs } : {})
      });
    };

    if (type === 'title') {
      const line = extractQuotedSpeech(slide.script) || interp(slide.headline || L.title);
      addClip('title', 'title', line, line);
      return;
    }

    if (type === 'intro' || type === 'contrast') {
      const list = slide.items || slide.panels || [];
      if (!list.length) {
        const line = extractQuotedSpeech(slide.script);
        if (line) addClip('main', type, line, line);
        return;
      }
      list.forEach((entry, i) => {
        let spoken = cleanLabelForSpeech(entry.label);
        if (type === 'contrast' && entry.cue) {
          const cueWord = sanitizeSpeechSymbols(expandSlashes(stripParensAndCues(entry.cue)));
          if (cueWord && spoken && !/^[\d\s·]+$|·/.test(cueWord) && !spoken.toLowerCase().includes(cueWord.toLowerCase())) {
            spoken = /[.!?]$/.test(cueWord) ? `${cueWord} ${spoken}` : `${cueWord}. ${spoken}`;
          }
        }
        if (!spoken) spoken = `Example ${i + 1}.`;
        addClip(`i${i}`, `${type}_item`, spoken, spoken, entry.voice, entry.as);
      });
      return;
    }

    if (type === 'compound') {
      const lw = sanitizeSpeechSymbols(stripParensAndCues(slide.leftLabel || ''));
      const rw = sanitizeSpeechSymbols(stripParensAndCues(slide.rightLabel || ''));
      const res = cleanLabelForSpeech(slide.resultLabel || '');
      const fmtCompound = (w, fallback, prefix) => {
        if (!w) return fallback;
        if (w.includes('/')) return `${prefix} ${sanitizeSpeechSymbols(expandSlashes(w))}.`;
        const art = /^(a|an|the)\b/i.test(w)
          ? ''
          : (/^[aeiou]/i.test(w) && !/^(uni|use|one|euro)/i.test(w) ? 'an ' : 'a ');
        return `${prefix} ${/[.!?]$/.test(prefix) ? 'This' : 'this'} is ${art}${w}.`;
      };
      addClip('left', 'compound_left', fmtCompound(lw, 'Look at the first picture.', 'Look!'));
      addClip('right', 'compound_right', fmtCompound(rw, 'And the second picture.', 'And'));
      addClip('res', 'compound_result', res ? `Yes! Put them together: ${res}!` : 'Great discovery!');
      return;
    }

    if (type === 'grid') {
      (slide.items || []).forEach((item, i) => {
        const promptText = buildWherePrompt(item.label);
        const target = sanitizeSpeechSymbols(extractPrimaryWord(item.label));
        const rawLabel = stripParensAndCues(item.label);
        const tappedSource = rawLabel.includes('/') ? target : cleanLabelForSpeech(item.label);
        const tapped = tappedSource.replace(/[.!?]+$/, '').trim();
        addClip(`q${i}`, 'quiz_prompt', promptText, promptText);
        addClip(`ok${i}`, 'quiz_hit', quizHitLine(promptText, target), quizHitLine(promptText, target));
        addClip(`tap${i}`, 'quiz_tap', quizTapLine(promptText, tapped), quizTapLine(promptText, tapped));
        addClip(`i${i}`, 'intro_item', cleanLabelForSpeech(item.label), cleanLabelForSpeech(item.label));
      });
      return;
    }

    if (type === 'review') {
      const introLine = extractQuotedSpeech(slide.script) || 'Great progress! Tap any picture below to hear it again, or try Quick Practice.';
      addClip('intro', 'review_intro', introLine, introLine);
      (slide.items || []).forEach((item, i) => {
        const cleanItem = cleanLabelForSpeech(item.label);
        const promptText = buildWherePrompt(item.label);
        const target = sanitizeSpeechSymbols(extractPrimaryWord(item.label));
        const rawLabel = stripParensAndCues(item.label);
        const tappedSource = rawLabel.includes('/') ? target : cleanItem;
        const tapped = tappedSource.replace(/[.!?]+$/, '').trim();
        addClip(`i${i}`, 'review_item', cleanItem, cleanItem);
        addClip(`q${i}`, 'review_quiz_prompt', promptText, promptText);
        addClip(`ok${i}`, 'review_quiz_hit', quizHitLine(promptText, target), quizHitLine(promptText, target));
        addClip(`tap${i}`, 'review_quiz_tap', quizTapLine(promptText, tapped), quizTapLine(promptText, tapped));
      });
      return;
    }

    if (type === 'matrix') {
      (slide.rows || []).forEach((row, r) => {
        const pieces = (row || []).map(cell => {
          const rawCell = cell && typeof cell === 'object' ? (cell.text || '') : String(cell || '');
          return cleanLabelForSpeech(rawCell);
        }).filter(Boolean);
        const line = sanitizeSpeechSymbols(pieces.map(p => (/[.!?…]$/.test(p) ? p : `${p}.`)).join(' '));
        if (line) addClip(`r${r}`, 'matrix_row', line, line);
      });
      return;
    }

    if (type === 'form') {
      (slide.steps || []).forEach((step, k) => {
        const line = sanitizeSpeechSymbols(formStepSpeech(step, interp));
        if (line) addClip(`f${k}`, 'form_step', line, line);
      });
      return;
    }

    if (type === 'storybook') {
      (slide.lines || []).forEach((ln, i) => {
        const line = sanitizeSpeechSymbols(expandSlashes(interp(ln)));
        if (!line) return;
        // "Sam: …" lines are spoken by Sam in his own voice; "Maya: …" lines by Coach Maya.
        // The name label stays on screen but is not read aloud.
        const m = line.match(/^(Sam|Maya|Lily):\s*(.+)$/);
        if (m) addClip(`ln${i}`, 'story_line', m[2], line, m[1] === 'Maya' ? undefined : m[1].toLowerCase());
        else {
          // A one-off character ("Mermaid: …") is Maya acting the part; the label is not read aloud.
          const o = line.match(/^([A-Z][a-z]+):\s*(.+)$/);
          if (o) addClip(`ln${i}`, 'story_line', o[2], line, undefined, `a ${o[1].toLowerCase()}`);
          else addClip(`ln${i}`, 'story_line', line, line);
        }
      });
      return;
    }

    // scene / tpr
    const phrases = extractQuotedPhrases(slide.script);
    const fullText = phrases.length
      ? sanitizeSpeechSymbols(phrases.join(' '))
      : normalizeForSpeech(interp(slide.action || slide.say || slide.label || ''));
    if (fullText) addClip('main', type, fullText, fullText, slide.voice);
  });
}

const outPath = path.join(BASE, 'tools', 'coach_clips_base.json');
const totalWords = clips.reduce((acc, c) => acc + c.defaultText.replace(/<[^>]+>/g, ' ').trim().split(/\s+/).filter(Boolean).length, 0);
const totalChars = clips.reduce((acc, c) => acc + c.defaultText.length, 0);
const byLesson = {};
for (const c of clips) {
  byLesson[c.lessonId] = (byLesson[c.lessonId] || 0) + 1;
}

const payload = {
  generatedAt: new Date().toISOString(),
  lessonCount: EFZ.LESSONS.length,
  clipCount: clips.length,
  totalWords,
  totalChars,
  byLesson,
  clips
};

fs.writeFileSync(outPath, JSON.stringify(payload, null, 2) + '\n', 'utf8');
console.log(`Extracted ${clips.length} clips across ${EFZ.LESSONS.length} lessons (+common) -> ${outPath}`);
console.log(`Words: ${totalWords}, Chars: ${totalChars}, L01 clips: ${byLesson.L01}, common clips: ${byLesson.common}`);
