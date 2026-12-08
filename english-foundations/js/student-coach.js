(function (global) {
  'use strict';
  const EFZ = global.EFZ = global.EFZ || {};

  const SPEED_KEY = 'efz_coach_speed_v1';
  const AUTO_KEY = 'efz_coach_auto_v1';
  const STUDENT_PROFILE = { name: 'Maya', gender: 'woman' };
  const SPEED_STEPS = [0.75, 0.88, 1.0];

  function safeGet(key, fallback) {
    try {
      const raw = global.localStorage.getItem(key);
      return raw != null ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function safeSet(key, val) {
    try {
      global.localStorage.setItem(key, JSON.stringify(val));
    } catch (_) { /* ignore */ }
  }

  function interp(str, profile) {
    if (EFZ.RENDER && EFZ.RENDER.interp) {
      return EFZ.RENDER.interp(str, profile || STUDENT_PROFILE);
    }
    return String(str || '');
  }

  // ── Web Audio Gentle Student Feedback Tones ───────────────────────────────
  let audioCtx = null;
  function toneSeq(notes) {
    if (EFZ.isSoundOn && !EFZ.isSoundOn()) return;
    try {
      const Ctx = global.AudioContext || global.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      notes.forEach(([freq, delay, dur, gainPeak, wave]) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = wave || 'sine';
        osc.frequency.setValueAtTime(freq, now + delay);
        gain.gain.setValueAtTime(0.001, now + delay);
        gain.gain.exponentialRampToValueAtTime(gainPeak || 0.08, now + delay + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + delay + (dur || 0.22));
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + delay);
        osc.stop(now + delay + (dur || 0.22) + 0.02);
      });
    } catch (_) { /* ignore audio errors */ }
  }

  function playSuccess() {
    toneSeq([
      [523.25, 0, 0.16, 0.075, 'triangle'],
      [659.25, 0.08, 0.18, 0.08, 'triangle'],
      [783.99, 0.16, 0.26, 0.085, 'triangle']
    ]);
  }

  function playGentleNudge() {
    toneSeq([
      [349.23, 0, 0.14, 0.045, 'sine'],
      [311.13, 0.11, 0.18, 0.04, 'sine']
    ]);
  }

  function playCelebration() {
    toneSeq([
      [523.25, 0, 0.16, 0.08, 'triangle'],
      [659.25, 0.10, 0.16, 0.08, 'triangle'],
      [783.99, 0.20, 0.18, 0.085, 'triangle'],
      [1046.5, 0.31, 0.38, 0.095, 'triangle']
    ]);
  }

  // ── Smart Voice Picker & Studio Clip Manifest ─────────────────────────────
  const PREFERRED_VOICES = [
    'google us english',
    'microsoft aria',
    'microsoft jenny',
    'aria',
    'jenny',
    'ava',
    'samantha',
    'natural'
  ];

  let chosenVoice = null;
  let voicesInitialized = false;

  function pickVoice() {
    const syn = global.speechSynthesis;
    if (!syn || typeof syn.getVoices !== 'function') return null;
    const all = syn.getVoices() || [];
    const en = all.filter(v => /^en[-_]/i.test(v.lang || ''));
    if (!en.length) {
      chosenVoice = all[0] || null;
      return chosenVoice;
    }
    for (const kw of PREFERRED_VOICES) {
      const hit = en.find(v => (v.name || '').toLowerCase().includes(kw));
      if (hit) {
        chosenVoice = hit;
        return chosenVoice;
      }
    }
    const us = en.find(v => /^en[-_]us/i.test(v.lang || ''));
    chosenVoice = us || en[0];
    return chosenVoice;
  }

  function ensureVoices() {
    if (voicesInitialized) return;
    voicesInitialized = true;
    pickVoice();
    const syn = global.speechSynthesis;
    if (syn && typeof syn.addEventListener === 'function') {
      syn.addEventListener('voiceschanged', pickVoice);
    } else if (syn) {
      syn.onvoiceschanged = pickVoice;
    }
  }

  let coachManifest = (global.EFZ && global.EFZ.COACH_MANIFEST) ? global.EFZ.COACH_MANIFEST : null;
  let manifestFetchPromise = null;

  function ensureManifestLoaded() {
    if (coachManifest && coachManifest.clips && Object.keys(coachManifest.clips).length > 0) {
      return Promise.resolve(coachManifest);
    }
    if (global.EFZ && global.EFZ.COACH_MANIFEST && global.EFZ.COACH_MANIFEST.clips && Object.keys(global.EFZ.COACH_MANIFEST.clips).length > 0) {
      coachManifest = global.EFZ.COACH_MANIFEST;
      return Promise.resolve(coachManifest);
    }
    const canFetch = global.location && global.location.protocol !== 'file:' && typeof global.fetch === 'function';
    if (!canFetch || global.EFZ.COACH_MANIFEST_ENABLED === false) {
      return Promise.resolve(null);
    }
    if (!manifestFetchPromise) {
      manifestFetchPromise = global.fetch('media/coach/manifest.json', { cache: 'no-store' })
        .then(r => (r && r.ok ? r.json() : null))
        .then(data => {
          if (data && typeof data === 'object' && data.clips && Object.keys(data.clips).length > 0) {
            coachManifest = data;
            return coachManifest;
          }
          manifestFetchPromise = null;
          return null;
        })
        .catch(() => {
          manifestFetchPromise = null;
          return null;
        });
    }
    return manifestFetchPromise;
  }

  // Trigger background fetch once on load so studio clips are ready immediately
  if (global.location && global.location.protocol !== 'file:' && typeof global.fetch === 'function') {
    ensureManifestLoaded();
  }

  function safeIdPart(id) {
    return String(id || '').replace(/[^A-Za-z0-9_-]/g, '_');
  }

  function slideClipId(lesson, slideIdx, suffix) {
    if (!lesson || slideIdx == null || slideIdx < 0) return '';
    return `${safeIdPart(lesson.id)}_s${slideIdx}_${suffix}`;
  }

  function stripInlineTags(text) {
    return String(text || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function resolveCoachRelativeUrl(relPath) {
    const raw = String(relPath || '');
    if (!raw || /^(?:data:|blob:|https?:|\/)/i.test(raw)) return raw;
    if (global.location && /\/english-foundations$/i.test(global.location.pathname || '')) {
      return `english-foundations/${raw}`;
    }
    return raw;
  }

  function resolveStudioClip(clipId) {
    if (!clipId) return null;
    const inlineMap = global.EFZ && global.EFZ.COACH_INLINE ? global.EFZ.COACH_INLINE : null;
    const manifestRoot = coachManifest || (global.EFZ && global.EFZ.COACH_MANIFEST) || null;
    const manifestMap = (manifestRoot && manifestRoot.clips) || null;
    const meta = manifestMap && manifestMap[clipId] ? manifestMap[clipId] : null;
    const textVal = meta ? (meta.text || meta.t || null) : null;
    const spkVal = (meta && (meta.spk || meta.s)) || 'maya';
    const durVal = meta ? Number(meta.dur || meta.d || 0) : 0;
    if (inlineMap && inlineMap[clipId]) {
      return {
        url: inlineMap[clipId],
        text: textVal,
        dur: durVal,
        spk: spkVal
      };
    }
    const rawPath = meta ? (meta.path || (meta.p ? (meta.p.startsWith('media/') ? meta.p : `media/coach/${meta.p}`) : '')) : '';
    if (rawPath) {
      const ver = manifestRoot && manifestRoot.v && manifestRoot.v !== '0'
        ? `?v=${encodeURIComponent(manifestRoot.v)}`
        : '';
      return {
        url: resolveCoachRelativeUrl(rawPath) + ver,
        text: textVal,
        dur: durVal,
        spk: spkVal
      };
    }
    return null;
  }

  let clipAudioEl = null;
  let activeBlobUrl = null;

  function revokeActiveBlob() {
    if (!activeBlobUrl) return;
    try {
      if (global.URL && typeof global.URL.revokeObjectURL === 'function') {
        global.URL.revokeObjectURL(activeBlobUrl);
      }
    } catch (_) { /* ignore */ }
    activeBlobUrl = null;
  }

  function speedToPlaybackRate(speed) {
    const s = Number(speed) || 0.88;
    if (s <= 0.78) return 0.86;
    if (s >= 0.96) return 1.12;
    return 1.0;
  }

  function applyAudioPitchAndRate(el, speed) {
    if (!el) return;
    try {
      el.preservesPitch = true;
      el.mozPreservesPitch = true;
      el.webkitPreservesPitch = true;
      el.playbackRate = speedToPlaybackRate(speed);
    } catch (_) { /* ignore */ }
  }

  // ── Text Cleaners & Comprehension-Led Prompt Builders ─────────────────────
  function sanitizeSpeechSymbols(raw) {
    return stripInlineTags(
      String(raw || '')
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
    );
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

  function extractQuotedPhrases(script, profile) {
    const resolved = interp(script || '', profile || STUDENT_PROFILE);
    const re = /"([^"]+)"|“([^”]+)”/g;
    const phrases = [];
    let m;
    while ((m = re.exec(resolved)) !== null) {
      const clean = normalizeForSpeech(m[1] || m[2] || '');
      if (clean) phrases.push(clean);
    }
    return phrases;
  }

  function extractQuotedSpeech(script, profile) {
    const phrases = extractQuotedPhrases(script, profile);
    return phrases.length ? phrases.join(' ') : '';
  }

  function stripParensAndCues(label, profile) {
    return interp(label || '', profile || STUDENT_PROFILE)
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '')
      .replace(/\([^)]*\)/g, '')
      .replace(/^[✓✕]\s*/, '')
      .trim();
  }

  function cleanLabelForSpeech(label, profile) {
    const raw = stripParensAndCues(label, profile).replace(/(^|\s)\/[^/\s]{1,8}\/(?=\s|$|[.,!?:;])/g, ' ').trim();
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

  function extractPrimaryWord(label, profile) {
    const raw = stripParensAndCues(label, profile);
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

  function buildWherePrompt(label, profile) {
    const word = extractPrimaryWord(label, profile).replace(/[.!?]+$/, '').trim();
    if (!word) return 'Tap this picture.';
    const lower = word.toLowerCase();
    if (PROPER_NAMES.has(lower)) {
      return `Where is ${word}?`;
    }
    if (/^(no|not|yes)\b/i.test(lower) || /^(me|you|we|they|us|them|him|her)\b/i.test(lower) || FUNCTION_WORDS.has(lower)) {
      return `Tap: ${word}!`;
    }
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

  // ── Coach Session State & Timer Management ────────────────────────────────
  const coachState = {
    speaker: 'maya',
    active: false,
    paused: false,
    speaking: false,
    readyToContinue: false,
    speed: SPEED_STEPS.includes(safeGet(SPEED_KEY, 0.88)) ? safeGet(SPEED_KEY, 0.88) : 0.88,
    autoPlay: safeGet(AUTO_KEY, true) !== false,
    audioSource: 'studio',
    fallbackReason: '',
    statusTag: 'Coach Maya',
    speechText: '',
    quiz: null,
    canPracticeReview: false
  };

  let runCounter = 0;
  let currentTimers = new Set();
  let currentSlide = null;
  let currentLesson = null;
  let currentSlideIdx = -1;
  let currentHooks = {};
  let resolveCurrentSpeak = null;

  function clearTimers() {
    currentTimers.forEach(id => clearTimeout(id));
    currentTimers.clear();
  }

  function addTimer(fn, ms) {
    const id = setTimeout(() => {
      currentTimers.delete(id);
      fn();
    }, ms);
    currentTimers.add(id);
    return id;
  }

  function cancelSpeechOnly() {
    clearTimers();
    if (resolveCurrentSpeak) {
      const done = resolveCurrentSpeak;
      resolveCurrentSpeak = null;
      done(false);
    }
    try {
      if (global.speechSynthesis && typeof global.speechSynthesis.cancel === 'function') {
        global.speechSynthesis.cancel();
      }
    } catch (_) { /* ignore */ }
    if (clipAudioEl) {
      try {
        clipAudioEl.onended = null;
        clipAudioEl.onerror = null;
        clipAudioEl.pause();
        clipAudioEl = null;
      } catch (_) { /* ignore */ }
    }
    revokeActiveBlob();
    coachState.speaking = false;
  }

  function emitState() {
    if (currentHooks && typeof currentHooks.onStateChange === 'function') {
      currentHooks.onStateChange(getState());
    }
  }

  function runWebSpeech(clean, rate, finish) {
    const syn = global.speechSynthesis;
    if (!syn || typeof global.SpeechSynthesisUtterance === 'undefined') return;
    ensureVoices();
    try {
      syn.cancel();
      const u = new global.SpeechSynthesisUtterance(clean);
      if (chosenVoice) u.voice = chosenVoice;
      u.lang = (chosenVoice && chosenVoice.lang) || 'en-US';
      u.rate = rate;
      u.pitch = 1.03;
      u.onend = () => addTimer(() => finish(true), 120);
      u.onerror = () => addTimer(() => finish(true), 120);
      syn.speak(u);
    } catch (_) { /* rely on safety timer */ }
  }

  function speakText(text, myRunId, opts) {
    const o = opts || {};
    const clean = normalizeForSpeech(text);
    if (!clean || myRunId !== runCounter) return Promise.resolve(false);

    if (!o.preserveCaption) coachState.speechText = clean;
    coachState.audioSource = 'speech';
    coachState.speaker = 'maya';
    coachState.fallbackReason = typeof o.reason === 'string' ? o.reason : '';
    coachState.speaking = EFZ.isSoundOn ? EFZ.isSoundOn() : true;
    emitState();

    const rate = o.rate || coachState.speed || 0.88;
    const words = clean.split(/\s+/).filter(Boolean).length;
    const estMs = Math.max(950, Math.min(7500, Math.round(words * (410 / rate) + 350)));

    return new Promise(resolve => {
      if (myRunId !== runCounter) {
        coachState.speaking = false;
        emitState();
        resolve(false);
        return;
      }

      if (EFZ.isSoundOn && !EFZ.isSoundOn()) {
        const readPause = Math.min(2400, Math.max(850, Math.round(words * 240)));
        resolveCurrentSpeak = resolve;
        addTimer(() => {
          if (resolveCurrentSpeak === resolve) resolveCurrentSpeak = null;
          if (myRunId === runCounter) {
            coachState.speaking = false;
            emitState();
          }
          resolve(myRunId === runCounter);
        }, readPause);
        return;
      }

      let settled = false;
      const finish = ok => {
        if (settled) return;
        settled = true;
        if (resolveCurrentSpeak === resolve) resolveCurrentSpeak = null;
        if (myRunId === runCounter) {
          coachState.speaking = false;
          emitState();
        }
        resolve(ok && myRunId === runCounter);
      };
      resolveCurrentSpeak = finish;

      // Safety fallback timer ensures auto-coaching never stalls if speechSynthesis
      // has zero voices or omits onend (common in headless/sandbox browsers)
      addTimer(() => finish(true), estMs);
      runWebSpeech(clean, rate, finish);
    });
  }

  // ── Word-synced TPR beats ("No. No. No. Yes…") ─────────────────────────────
  // Finds where each spoken word starts in the clip itself (energy envelope), so the pictures
  // stay in sync even after the line is re-recorded. Falls back to even spacing.
  const beatOnsetCache = Object.create(null);

  function detectWordOnsets(url, wanted) {
    if (beatOnsetCache[url]) return beatOnsetCache[url];
    const AC = global.AudioContext || global.webkitAudioContext;
    if (!AC || typeof global.fetch !== 'function') return Promise.resolve(null);
    const job = global.fetch(url)
      .then(r => r.arrayBuffer())
      .then(buf => new Promise((resolve, reject) => {
        const ctx = new AC();
        let settled = false;
        const done = audio => {
          if (settled) return;
          settled = true;
          try { const c = ctx.close(); if (c && c.catch) c.catch(() => {}); } catch (_) { /* ignore */ }
          resolve(audio);
        };
        const p = ctx.decodeAudioData(buf, done, reject);
        if (p && typeof p.then === 'function') p.then(done, reject);
      }))
      .then(audio => {
        const data = audio.getChannelData(0);
        const hop = Math.max(1, Math.round(audio.sampleRate * 0.02));
        const rms = [];
        for (let i = 0; i + hop <= data.length; i += hop) {
          let sum = 0;
          for (let j = i; j < i + hop; j++) sum += data[j] * data[j];
          rms.push(Math.sqrt(sum / hop));
        }
        const peak = rms.reduce((m, v) => Math.max(m, v), 0);
        const thr = Math.max(0.02, peak * 0.15);
        let segs = [];
        let start = -1;
        rms.forEach((v, i) => {
          if (v > thr && start < 0) start = i;
          if (v <= thr && start >= 0) { segs.push([start, i]); start = -1; }
        });
        if (start >= 0) segs.push([start, rms.length]);
        segs = segs.filter(sg => (sg[1] - sg[0]) * 0.02 >= 0.06);
        // Merge the closest gaps until there is one segment per word.
        while (segs.length > wanted) {
          let best = 1;
          for (let i = 2; i < segs.length; i++) {
            if (segs[i][0] - segs[i - 1][1] < segs[best][0] - segs[best - 1][1]) best = i;
          }
          segs[best - 1][1] = segs[best][1];
          segs.splice(best, 1);
        }
        return segs.length === wanted ? segs.map(sg => sg[0] * 0.02) : null;
      })
      .catch(() => null);
    beatOnsetCache[url] = job;
    return job;
  }

  function setBeat(idx) {
    if (EFZ.RENDER && typeof EFZ.RENDER.setTprBeat === 'function') EFZ.RENDER.setTprBeat(idx);
  }

  // Drive the beat deck from an <audio> element's clock until the clip ends or the run changes.
  function syncBeatsToAudio(audioEl, url, beats, durHint, myRunId) {
    const n = beats.length;
    let onsets = null;
    detectWordOnsets(url, n).then(t => { onsets = t; });
    setBeat(0);
    const raf = global.requestAnimationFrame || (fn => global.setTimeout(fn, 50));
    const tick = () => {
      if (myRunId !== runCounter || audioEl.ended || clipAudioEl !== audioEl) return;
      const t = audioEl.currentTime || 0;
      let idx = 0;
      if (onsets) {
        for (let i = 0; i < n; i++) if (t >= onsets[i] - 0.06) idx = i;
      } else {
        const d = (audioEl.duration && isFinite(audioEl.duration)) ? audioEl.duration : (durHint || n);
        idx = Math.min(n - 1, Math.floor((t / d) * n));
      }
      setBeat(idx);
      raf(tick);
    };
    raf(tick);
  }

  // No studio audio (speech fallback / sound off): step the beats on an even clock.
  function syncBeatsToClock(beats, totalMs, myRunId) {
    const n = beats.length;
    setBeat(0);
    for (let i = 1; i < n; i++) {
      addTimer(() => { if (myRunId === runCounter) setBeat(i); }, Math.round((totalMs / n) * i));
    }
  }

  function speakClip(clipId, fallbackText, myRunId, opts) {
    const o = opts || {};
    if (myRunId !== runCounter) return Promise.resolve(false);

    const resolved = resolveStudioClip(clipId);
    const caption = normalizeForSpeech((resolved && resolved.text) || fallbackText);
    if (!caption) return Promise.resolve(false);

    const soundEnabled = !(EFZ.isSoundOn && !EFZ.isSoundOn());
    if (!resolved) {
      const reason = (global.EFZ && global.EFZ.COACH_INLINE) ? 'offline-l01-only' : `missing-clip:${clipId}`;
      return speakText(caption, myRunId, { ...o, reason });
    }
    if (!soundEnabled || typeof Audio === 'undefined') {
      return speakText(caption, myRunId, { ...o, reason: !soundEnabled ? 'sound-off' : 'no-audio' });
    }

    if (!o.preserveCaption) coachState.speechText = caption;
    // Who is talking (Maya, Sam, Lily…) so the avatar beside the caption can match the voice.
    coachState.speaker = resolved.spk || 'maya';
    coachState.audioSource = 'studio';
    coachState.fallbackReason = '';
    coachState.speaking = true;
    emitState();

    const rate = speedToPlaybackRate(o.rate || coachState.speed || 0.88);
    const words = caption.split(/\s+/).filter(Boolean).length;
    const expectedMs = resolved.dur
      ? Math.round((resolved.dur / rate) * 1000 + 2500)
      : Math.round(words * (450 / rate) + 1200);
    const safetyMs = Math.max(1800, Math.min(20000, expectedMs));

    return new Promise(resolve => {
      if (myRunId !== runCounter) {
        coachState.speaking = false;
        emitState();
        resolve(false);
        return;
      }

      if (clipAudioEl) {
        try {
          clipAudioEl.onended = null;
          clipAudioEl.onerror = null;
          clipAudioEl.pause();
          clipAudioEl = null;
        } catch (_) { /* ignore */ }
      }
      revokeActiveBlob();

      let el = null;
      let settled = false;
      const finish = ok => {
        if (settled) return;
        settled = true;
        if (resolveCurrentSpeak === finish) resolveCurrentSpeak = null;
        if (el) {
          el.onended = null;
          el.onerror = null;
          // Stop the clip whenever its turn ends (slide change, pause, replay, safety timer).
          // cancelSpeechOnly() calls this before it looks at clipAudioEl, so without this pause
          // the old clip kept playing under the next slide's audio.
          try { if (!el.paused && !el.ended) el.pause(); } catch (_) { /* ignore */ }
          if (clipAudioEl === el) clipAudioEl = null;
        }
        revokeActiveBlob();
        if (myRunId === runCounter) {
          coachState.speaking = false;
          emitState();
        }
        resolve(ok && myRunId === runCounter);
      };
      resolveCurrentSpeak = finish;

      const safetyId = addTimer(() => finish(true), safetyMs);
      let fellBack = false;
      let triedBlobRetry = false;
      let blobRetryInFlight = false;
      const canRetryBlob = !resolved.url.startsWith('data:') &&
        !resolved.url.startsWith('blob:') &&
        typeof global.fetch === 'function' &&
        global.URL && typeof global.URL.createObjectURL === 'function';

      const fallbackToSpeech = reason => {
        if (settled || fellBack || blobRetryInFlight || myRunId !== runCounter) return;
        fellBack = true;
        clearTimeout(safetyId);
        currentTimers.delete(safetyId);
        const msgReason = reason || 'playback-error';
        try {
          if (global.console && typeof global.console.warn === 'function') {
            global.console.warn('[EFZ Coach]', msgReason, resolved.url);
          }
        } catch (_) { /* ignore */ }
        coachState.audioSource = 'speech';
        coachState.fallbackReason = msgReason;
        emitState();
        const speechMs = Math.max(950, Math.min(7500, Math.round(words * (410 / (coachState.speed || 0.88)) + 350)));
        addTimer(() => finish(true), speechMs);
        runWebSpeech(caption, o.rate || coachState.speed || 0.88, finish);
      };

      const startAudioElement = (srcUrl, isBlobRetry) => {
        const audioEl = new global.Audio(srcUrl);
        el = audioEl;
        clipAudioEl = audioEl;
        audioEl.onended = () => {
          if (clipAudioEl === audioEl) addTimer(() => finish(true), 60);
        };
        audioEl.onerror = () => {
          if (clipAudioEl !== audioEl || settled || myRunId !== runCounter) return;
          const code = audioEl.error && audioEl.error.code ? audioEl.error.code : 'err';
          const reason = isBlobRetry ? `blob-media-err-${code}` : `media-err-${code}`;
          if (!isBlobRetry && canRetryBlob) {
            retryViaFetchBlob(reason);
          } else {
            fallbackToSpeech(reason);
          }
        };
        applyAudioPitchAndRate(audioEl, o.rate || coachState.speed || 0.88);
        if (typeof o.onAudio === 'function') {
          try { o.onAudio(audioEl, srcUrl); } catch (_) { /* ignore */ }
        }
        const p = audioEl.play();
        if (p && typeof p.then === 'function') {
          p.then(() => {
            if (clipAudioEl === audioEl && !settled && myRunId === runCounter) {
              coachState.audioSource = 'studio';
              coachState.fallbackReason = '';
            }
          }).catch(err => {
            if (settled || myRunId !== runCounter || clipAudioEl !== audioEl) return;
            if (err && err.name === 'AbortError') return;
            if (err && err.name === 'NotAllowedError') {
              clearTimeout(safetyId);
              currentTimers.delete(safetyId);
              coachState.audioSource = 'blocked';
              coachState.statusTag = 'Tap 🔊 Replay to enable Coach Maya';
              finish(false);
              return;
            }
            const errName = err && err.name ? err.name : 'PlayErr';
            const reason = isBlobRetry ? `blob-play-${errName}` : `play-${errName}`;
            if (!isBlobRetry && canRetryBlob) {
              retryViaFetchBlob(reason);
            } else {
              fallbackToSpeech(reason);
            }
          });
        }
      };

      const retryViaFetchBlob = failReason => {
        if (blobRetryInFlight) return;
        if (settled || fellBack || triedBlobRetry || myRunId !== runCounter || !canRetryBlob) {
          fallbackToSpeech(failReason);
          return;
        }
        triedBlobRetry = true;
        blobRetryInFlight = true;
        if (el) {
          el.onended = null;
          el.onerror = null;
          try { el.pause(); } catch (_) { /* ignore */ }
          if (clipAudioEl === el) clipAudioEl = null;
          el = null;
        }
        global.fetch(resolved.url, { cache: 'no-store' })
          .then(resp => {
            if (!resp || !resp.ok) {
              throw new Error(`http-${resp ? resp.status : 'net'}`);
            }
            return resp.blob();
          })
          .then(blob => {
            blobRetryInFlight = false;
            if (settled || fellBack || myRunId !== runCounter) return;
            const typedBlob = (blob && blob.type && blob.type.startsWith('audio/')) || typeof global.Blob !== 'function'
              ? blob
              : new global.Blob([blob], { type: 'audio/mpeg' });
            const blobUrl = global.URL.createObjectURL(typedBlob);
            activeBlobUrl = blobUrl;
            startAudioElement(blobUrl, true);
          })
          .catch(err => {
            blobRetryInFlight = false;
            const msg = err && err.message && err.message.startsWith('http-') ? err.message : failReason;
            fallbackToSpeech(msg);
          });
      };

      try {
        startAudioElement(resolved.url, false);
      } catch (err) {
        fallbackToSpeech(`audio-${err && err.name ? err.name : 'err'}`);
      }
    });
  }

  async function speakClipChain(steps, fullCaptionText, myRunId, opts) {
    if (myRunId !== runCounter) return false;
    const cleanCaption = normalizeForSpeech(fullCaptionText);
    const hasAnyStudio = steps.some(s => Boolean(resolveStudioClip(s.clipId)));
    if (!hasAnyStudio) {
      return speakText(cleanCaption, myRunId, opts);
    }
    coachState.speechText = cleanCaption;
    emitState();
    for (let i = 0; i < steps.length; i += 1) {
      if (myRunId !== runCounter) return false;
      const step = steps[i];
      await speakClip(step.clipId, step.text, myRunId, { ...(opts || {}), preserveCaption: true });
      if (i < steps.length - 1 && myRunId === runCounter) {
        if (!(await waitMs(110, myRunId))) return false;
      }
    }
    return myRunId === runCounter;
  }

  function waitMs(ms, myRunId) {
    return new Promise(resolve => {
      if (myRunId !== runCounter) return resolve(false);
      addTimer(() => resolve(myRunId === runCounter), ms);
    });
  }

  function tryPlaySfx(sfxKey) {
    if (!sfxKey || !EFZ.MEDIA || !EFZ.MEDIA.playSound) return;
    if (EFZ.isSoundOn && !EFZ.isSoundOn()) return;
    try {
      EFZ.MEDIA.playSound(sfxKey);
    } catch (_) { /* ignore */ }
  }

  function findSfxForSpec(spec) {
    if (!EFZ.MEDIA || !EFZ.MEDIA.resolvePhoto || !spec) return null;
    const resolved = EFZ.MEDIA.resolvePhoto(spec);
    return resolved && resolved.sfx ? resolved.sfx : null;
  }

  function buildShuffledIndices(count, maxRounds) {
    const indices = [];
    for (let i = 0; i < count; i += 1) indices.push(i);
    for (let i = indices.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = indices[i];
      indices[i] = indices[j];
      indices[j] = tmp;
    }
    return indices.slice(0, Math.min(count, maxRounds || 4));
  }

  // ── Slide Choreography Runners ────────────────────────────────────────────
  async function runIntroOrContrast(slide, myRunId) {
    const list = slide.items || slide.panels || [];
    if (!list.length) {
      const line = extractQuotedSpeech(slide.script, STUDENT_PROFILE);
      if (line) {
        await speakClip(slideClipId(currentLesson, currentSlideIdx, 'main'), line, myRunId);
      }
      if (myRunId === runCounter) {
        coachState.readyToContinue = true;
        coachState.statusTag = 'Tap any card to hear again';
        emitState();
      }
      return;
    }

    coachState.statusTag = 'Watch & Listen';
    emitState();

    for (let i = 0; i < list.length; i += 1) {
      if (myRunId !== runCounter) return;
      const entry = list[i];
      if (list.length >= 2 && currentHooks.onHighlight) {
        currentHooks.onHighlight([i]);
      }
      const sfx = findSfxForSpec(entry.art);
      if (sfx) {
        tryPlaySfx(sfx);
        if (!(await waitMs(450, myRunId))) return;
      }
      let spoken = cleanLabelForSpeech(entry.label, STUDENT_PROFILE);
      if (slide.type === 'contrast' && entry.cue) {
        const cueWord = stripParensAndCues(entry.cue, STUDENT_PROFILE);
        if (cueWord && spoken && !/^[\d\s·]+$|·/.test(cueWord) && !spoken.toLowerCase().includes(cueWord.toLowerCase())) {
          spoken = /[.!?]$/.test(cueWord) ? `${cueWord} ${spoken}` : `${cueWord}. ${spoken}`;
        }
      }
      if (!spoken) spoken = `Example ${i + 1}.`;
      await speakClip(slideClipId(currentLesson, currentSlideIdx, `i${i}`), spoken, myRunId);
      if (!(await waitMs(480, myRunId))) return;
    }

    if (myRunId !== runCounter) return;
    if (list.length >= 2 && currentHooks.onHighlight) {
      currentHooks.onHighlight([]);
    }
    coachState.statusTag = list.length >= 2 ? 'Tap any card to hear again' : 'Ready to continue';
    coachState.readyToContinue = true;
    emitState();
  }

  async function runCompound(slide, myRunId) {
    coachState.statusTag = 'Word Builder';
    emitState();
    const leftWord = stripParensAndCues(slide.leftLabel || '', STUDENT_PROFILE);
    const rightWord = stripParensAndCues(slide.rightLabel || '', STUDENT_PROFILE);
    const leftSfx = findSfxForSpec(slide.left);
    const rightSfx = findSfxForSpec(slide.right);

    if (leftSfx) tryPlaySfx(leftSfx);
    const leftLine = leftWord ? `Look! This is ${/^(a|an|the)\b/i.test(leftWord) ? leftWord : 'a ' + leftWord}.` : 'Look at the first picture.';
    await speakClip(slideClipId(currentLesson, currentSlideIdx, 'left'), leftLine, myRunId);
    if (!(await waitMs(380, myRunId))) return;

    if (rightSfx) tryPlaySfx(rightSfx);
    const rightLine = rightWord ? `And this is ${/^(a|an|the)\b/i.test(rightWord) ? rightWord : 'a ' + rightWord}.` : 'And the second picture.';
    await speakClip(slideClipId(currentLesson, currentSlideIdx, 'right'), rightLine, myRunId);
    if (myRunId !== runCounter) return;

    const alreadyRevealed = currentHooks.isRevealed && currentHooks.isRevealed();
    if (alreadyRevealed) {
      await speakCompoundResult(slide, myRunId);
    } else {
      coachState.statusTag = 'Your Turn';
      const promptLine = 'Put them together! Tap the ? box to discover the new word.';
      if (resolveStudioClip('common_tap_discover')) {
        await speakClip('common_tap_discover', promptLine, myRunId);
      } else {
        coachState.speechText = promptLine;
        emitState();
      }
    }
  }

  async function speakCompoundResult(slide, myRunId) {
    const resWord = stripParensAndCues(slide.resultLabel || '', STUDENT_PROFILE);
    const resSfx = findSfxForSpec(slide.result);
    playSuccess();
    if (resSfx) tryPlaySfx(resSfx);
    coachState.statusTag = 'New Word Unlocked!';
    const resLine = resWord ? `Yes! Put them together: ${resWord}!` : 'Great discovery!';
    await speakClip(slideClipId(currentLesson, currentSlideIdx, 'res'), resLine, myRunId);
    if (myRunId === runCounter) {
      coachState.readyToContinue = true;
      emitState();
    }
  }

  function startGridQuiz(slide, lesson, hooks, isQuickReview) {
    const items = (slide && slide.items) || [];
    if (!items.length) return;
    runCounter += 1;
    const myRunId = runCounter;
    cancelSpeechOnly();

    const maxR = isQuickReview ? Math.min(3, items.length) : Math.min(4, items.length);
    const queue = buildShuffledIndices(items.length, maxR);
    coachState.quiz = {
      active: true,
      isQuickReview: Boolean(isQuickReview),
      queue,
      round: 0,
      total: queue.length,
      targetIdx: queue[0],
      targetWord: extractPrimaryWord(items[queue[0]].label, STUDENT_PROFILE),
      promptText: buildWherePrompt(items[queue[0]].label, STUDENT_PROFILE),
      solved: [],
      wrongIdx: null,
      triedWrongThisRound: false,
      firstTryHits: 0,
      hintShown: false,
      done: false
    };
    coachState.readyToContinue = isQuickReview;
    coachState.statusTag = isQuickReview ? 'Quick Listening Check' : 'Listening Check · Tap What You Hear';
    if (hooks && hooks.onQuizChange) hooks.onQuizChange({ ...coachState.quiz });
    if (hooks && hooks.onHighlight) hooks.onHighlight([]);
    emitState();

    speakClip(slideClipId(lesson, currentSlideIdx, `q${queue[0]}`), coachState.quiz.promptText, myRunId);
  }

  async function handleGridTap(idx) {
    const quiz = coachState.quiz;
    const slide = currentSlide;
    if (!quiz || !quiz.active || quiz.done || !slide || !slide.items || !slide.items[idx]) {
      return handleCardTap(idx);
    }

    const myRunId = ++runCounter;
    cancelSpeechOnly();
    const tapped = slide.items[idx];
    const targetItem = slide.items[quiz.targetIdx];

    if (idx === quiz.targetIdx) {
      playSuccess();
      const sfx = findSfxForSpec(tapped.art);
      if (sfx) tryPlaySfx(sfx);

      if (!quiz.solved.includes(idx)) quiz.solved.push(idx);
      if (!quiz.triedWrongThisRound) quiz.firstTryHits += 1;
      quiz.wrongIdx = null;
      quiz.hintShown = false;

      if (currentHooks.onHighlight) currentHooks.onHighlight(quiz.solved.slice());

      const cleanTarget = extractPrimaryWord(targetItem.label, STUDENT_PROFILE);
      const nextRound = quiz.round + 1;
      const okClip = slideClipId(currentLesson, currentSlideIdx, `ok${idx}`);
      const hitLine = quizHitLine(buildWherePrompt(targetItem.label, STUDENT_PROFILE), cleanTarget);

      if (nextRound >= quiz.total) {
        quiz.done = true;
        quiz.active = false;
        coachState.readyToContinue = true;
        coachState.statusTag = `Check Complete · ${quiz.firstTryHits}/${quiz.total} First Try`;
        if (currentHooks.onScore && currentLesson) {
          currentHooks.onScore(currentLesson.id, quiz.firstTryHits, quiz.total);
        }
        if (currentHooks.onQuizChange) currentHooks.onQuizChange({ ...quiz });
        emitState();
        const doneCaption = `${hitLine.replace(/ Good job!$/, '')} Awesome listening — you found all ${quiz.total} pictures!`;
        await speakClipChain(
          [
            { clipId: okClip, text: hitLine },
            { clipId: 'common_quiz_complete', text: `Awesome listening — you found all ${quiz.total} pictures!` }
          ],
          doneCaption,
          myRunId
        );
        return;
      }

      // Advance round/target synchronously so rapid clicks or UI interactions never lose progress
      quiz.round = nextRound;
      quiz.targetIdx = quiz.queue[nextRound];
      quiz.targetWord = extractPrimaryWord(slide.items[quiz.targetIdx].label, STUDENT_PROFILE);
      quiz.promptText = buildWherePrompt(slide.items[quiz.targetIdx].label, STUDENT_PROFILE);
      quiz.triedWrongThisRound = false;
      coachState.statusTag = `Yes! (${quiz.solved.length}/${quiz.total})`;
      if (currentHooks.onQuizChange) currentHooks.onQuizChange({ ...quiz });
      emitState();

      await speakClip(okClip, hitLine, myRunId);
      if (myRunId !== runCounter || quiz.done) return;

      coachState.statusTag = `Listening Check (${nextRound + 1} of ${quiz.total})`;
      emitState();
      await waitMs(180, myRunId);
      if (myRunId !== runCounter || quiz.done) return;
      await speakClip(slideClipId(currentLesson, currentSlideIdx, `q${quiz.targetIdx}`), quiz.promptText, myRunId);
    } else if (quiz.solved.includes(idx)) {
      const cleanTapped = cleanLabelForSpeech(tapped.label, STUDENT_PROFILE);
      const sfx = findSfxForSpec(tapped.art);
      if (sfx) tryPlaySfx(sfx);
      quiz.wrongIdx = null;
      if (currentHooks.onQuizChange) currentHooks.onQuizChange({ ...quiz });
      coachState.statusTag = `Already Found · ${cleanTapped}`;
      emitState();
      await speakClipChain(
        [
          { clipId: slideClipId(currentLesson, currentSlideIdx, `i${idx}`), text: cleanTapped },
          { clipId: slideClipId(currentLesson, currentSlideIdx, `q${quiz.targetIdx}`), text: quiz.promptText }
        ],
        `${cleanTapped}. Now, ${quiz.promptText}`,
        myRunId
      );
    } else {
      playGentleNudge();
      quiz.triedWrongThisRound = true;
      quiz.wrongIdx = idx;
      if (currentHooks.onQuizChange) currentHooks.onQuizChange({ ...quiz });

      const cleanTapped = cleanLabelForSpeech(tapped.label, STUDENT_PROFILE).replace(/[.!?]+$/, '').trim();
      coachState.statusTag = 'Listen Again';
      emitState();
      const tapLine = quizTapLine(buildWherePrompt(tapped.label, STUDENT_PROFILE), cleanTapped);
      const nudgeCaption = `${tapLine} Listen again — ${quiz.promptText}`;
      await speakClipChain(
        [
          { clipId: slideClipId(currentLesson, currentSlideIdx, `tap${idx}`), text: tapLine },
          { clipId: 'common_listen_again', text: 'Listen again.' },
          { clipId: slideClipId(currentLesson, currentSlideIdx, `q${quiz.targetIdx}`), text: quiz.promptText }
        ],
        nudgeCaption,
        myRunId
      );
      if (myRunId === runCounter && coachState.quiz) {
        coachState.quiz.wrongIdx = null;
        if (currentHooks.onQuizChange) currentHooks.onQuizChange({ ...coachState.quiz });
        emitState();
      }
    }
  }

  async function runMatrix(slide, myRunId) {
    const rows = slide.rows || [];
    coachState.statusTag = slide.heading ? interp(slide.heading, STUDENT_PROFILE) : 'Pattern Showcase';
    emitState();

    for (let r = 0; r < rows.length; r += 1) {
      if (myRunId !== runCounter) return;
      const row = rows[r] || [];
      if (rows.length >= 2 && currentHooks.onHighlight) currentHooks.onHighlight([r]);
      const pieces = row.map(cell => {
        if (cell && typeof cell === 'object') return stripParensAndCues(cell.text || '', STUDENT_PROFILE);
        return stripParensAndCues(String(cell || ''), STUDENT_PROFILE);
      }).filter(Boolean);
      await speakClip(slideClipId(currentLesson, currentSlideIdx, `r${r}`), pieces.join('. '), myRunId);
      if (!(await waitMs(420, myRunId))) return;
    }

    if (myRunId !== runCounter) return;
    if (rows.length >= 2 && currentHooks.onHighlight) currentHooks.onHighlight([]);
    coachState.readyToContinue = true;
    coachState.statusTag = 'Tap any row to hear again';
    emitState();
  }

  function formStepSpeech(step) {
    const end = t => (/[.!?…]$/.test(t) ? t : `${t}.`);
    if (step.say) return interp(step.say, STUDENT_PROFILE);
    if (step.from && step.to) return `${end(interp(step.from, STUDENT_PROFILE))} ${end(interp(step.to, STUDENT_PROFILE))}`;
    return end(interp(step.text || '', STUDENT_PROFILE));
  }

  async function runForm(slide, myRunId) {
    const steps = slide.steps || [];
    coachState.statusTag = slide.heading ? interp(slide.heading, STUDENT_PROFILE) : 'Grammar Board';
    emitState();
    for (let k = 0; k < steps.length; k += 1) {
      if (myRunId !== runCounter) return;
      if (steps.length >= 2 && currentHooks.onHighlight) currentHooks.onHighlight([k]);
      await speakClip(slideClipId(currentLesson, currentSlideIdx, `f${k}`), normalizeForSpeech(formStepSpeech(steps[k])), myRunId);
      if (!(await waitMs(520, myRunId))) return;
    }
    if (myRunId !== runCounter) return;
    if (steps.length >= 2 && currentHooks.onHighlight) currentHooks.onHighlight([]);
    coachState.readyToContinue = true;
    coachState.statusTag = 'Tap any line to hear again';
    emitState();
  }

  async function runStorybook(slide, myRunId) {
    const lines = slide.lines || [];
    coachState.statusTag = slide.bookTitle ? `Story · ${interp(slide.bookTitle, STUDENT_PROFILE)}` : 'Storybook Read-Aloud';
    emitState();

    for (let i = 0; i < lines.length; i += 1) {
      if (myRunId !== runCounter) return;
      if (currentHooks.onStoryLine) currentHooks.onStoryLine(i);
      await speakClip(slideClipId(currentLesson, currentSlideIdx, `ln${i}`), interp(lines[i], STUDENT_PROFILE), myRunId);
      if (!(await waitMs(450, myRunId))) return;
    }

    if (myRunId !== runCounter) return;
    coachState.readyToContinue = true;
    coachState.statusTag = 'Tap any story line to hear again';
    emitState();
  }

  async function runSlideSequence(slide, lesson, myRunId) {
    if (!slide) return;
    if (!coachManifest || !coachManifest.clips || !Object.keys(coachManifest.clips).length) {
      await ensureManifestLoaded();
      if (myRunId !== runCounter) return;
    }
    const type = slide.type;

    if (type === 'title') {
      coachState.statusTag = `Lesson ${lesson.playlistIndex} · Welcome`;
      emitState();
      const sounds = EFZ.MEDIA && EFZ.MEDIA.collectSlideSounds ? EFZ.MEDIA.collectSlideSounds(slide) : [];
      if (sounds.length) tryPlaySfx(sounds[0].sfxKey);
      const line = extractQuotedSpeech(slide.script, STUDENT_PROFILE) || interp(slide.headline || lesson.title, STUDENT_PROFILE);
      await speakClip(slideClipId(lesson, currentSlideIdx, 'title'), line, myRunId);
      if (myRunId === runCounter) {
        coachState.readyToContinue = true;
        coachState.statusTag = 'Ready · Press Continue →';
        emitState();
      }
      return;
    }

    if (type === 'intro' || type === 'contrast') {
      await runIntroOrContrast(slide, myRunId);
      return;
    }

    if (type === 'compound') {
      await runCompound(slide, myRunId);
      return;
    }

    if (type === 'grid') {
      startGridQuiz(slide, lesson, currentHooks, false);
      return;
    }

    if (type === 'matrix') {
      await runMatrix(slide, myRunId);
      return;
    }

    if (type === 'form') {
      await runForm(slide, myRunId);
      return;
    }

    if (type === 'storybook') {
      await runStorybook(slide, myRunId);
      return;
    }

    if (type === 'review') {
      coachState.canPracticeReview = Array.isArray(slide.items) && slide.items.length >= 2;
      coachState.statusTag = 'Review · Tap Any Word';
      emitState();
      const speech = extractQuotedSpeech(slide.script, STUDENT_PROFILE) ||
        'Great progress! Tap any picture below to hear it again, or try Quick Practice.';
      await speakClip(slideClipId(lesson, currentSlideIdx, 'intro'), speech, myRunId);
      if (myRunId === runCounter) {
        coachState.readyToContinue = true;
        coachState.statusTag = 'Tap any tile or try Quick Practice';
        emitState();
      }
      return;
    }

    // scene / tpr
    const sounds = EFZ.MEDIA && EFZ.MEDIA.collectSlideSounds ? EFZ.MEDIA.collectSlideSounds(slide) : [];
    if (sounds.length) tryPlaySfx(sounds[0].sfxKey);
    coachState.statusTag = type === 'tpr' ? 'Action Time · Try Along!' : 'Watch & Listen';
    emitState();
    const phrases = extractQuotedPhrases(slide.script, STUDENT_PROFILE);
    const fullText = phrases.length
      ? phrases.join(' ')
      : normalizeForSpeech(interp(slide.action || slide.say || slide.label || '', STUDENT_PROFILE));
    if (fullText) {
      const beats = Array.isArray(slide.beats) && slide.beats.length ? slide.beats : null;
      let gotAudio = false;
      const clipId = slideClipId(lesson, currentSlideIdx, 'main');
      const resolvedClip = beats ? resolveStudioClip(clipId) : null;
      const opts = beats ? {
        onAudio: (audioEl, url) => {
          gotAudio = true;
          syncBeatsToAudio(audioEl, url, beats, resolvedClip && resolvedClip.dur, myRunId);
        }
      } : undefined;
      if (beats) {
        // If no studio clip starts within a moment, run the pictures on an even clock instead.
        addTimer(() => {
          if (!gotAudio && myRunId === runCounter) syncBeatsToClock(beats, beats.length * 1100, myRunId);
        }, 400);
      }
      await speakClip(clipId, fullText, myRunId, opts);
      if (beats && myRunId === runCounter) setBeat(beats.length - 1);
    }
    if (myRunId === runCounter) {
      coachState.readyToContinue = true;
      coachState.statusTag = type === 'tpr' ? 'Try the action, then Continue →' : 'Ready to continue';
      emitState();
    }
  }

  // ── Public API ────────────────────────────────────────────────────────────
  function startSlide(slide, lesson, hooks) {
    stop();
    currentSlide = slide || null;
    currentLesson = lesson || null;
    currentHooks = hooks || {};
    const slidesArr = lesson && EFZ.SLIDES && Array.isArray(EFZ.SLIDES[lesson.id]) ? EFZ.SLIDES[lesson.id] : null;
    currentSlideIdx = typeof currentHooks.slideIdx === 'number'
      ? currentHooks.slideIdx
      : (slidesArr && slide ? slidesArr.indexOf(slide) : -1);

    coachState.active = true;
    coachState.paused = !coachState.autoPlay;
    coachState.audioSource = getAudioMode();
    coachState.fallbackReason = '';
    coachState.readyToContinue = false;
    coachState.quiz = null;
    coachState.canPracticeReview = Boolean(slide && slide.type === 'review' && slide.items && slide.items.length >= 2);
    coachState.speechText = '';
    coachState.statusTag = 'Coach Maya';
    if (currentHooks.onQuizChange) currentHooks.onQuizChange(null);
    emitState();

    if (!slide) return;

    // Even when autoPlay is off, grid slides initialize their interactive quiz silently
    if (!coachState.autoPlay) {
      if (slide.type === 'grid' && slide.items && slide.items.length) {
        const queue = buildShuffledIndices(slide.items.length, Math.min(4, slide.items.length));
        coachState.quiz = {
          active: true,
          isQuickReview: false,
          queue,
          round: 0,
          total: queue.length,
          targetIdx: queue[0],
          targetWord: extractPrimaryWord(slide.items[queue[0]].label, STUDENT_PROFILE),
          promptText: buildWherePrompt(slide.items[queue[0]].label, STUDENT_PROFILE),
          solved: [],
          wrongIdx: null,
          triedWrongThisRound: false,
          firstTryHits: 0,
          hintShown: false,
          done: false
        };
        coachState.speechText = `Press Replay 🔊 to hear the prompt, then tap the matching picture.`;
        if (currentHooks.onQuizChange) currentHooks.onQuizChange({ ...coachState.quiz });
      } else {
        coachState.speechText = 'Auto-coach paused. Tap any picture or press Coach ▶ to listen.';
      }
      coachState.readyToContinue = slide.type !== 'grid';
      emitState();
      return;
    }

    const myRunId = ++runCounter;
    runSlideSequence(slide, lesson, myRunId);
  }

  function stop() {
    runCounter += 1;
    coachState.speaker = 'maya';
    cancelSpeechOnly();
    coachState.active = false;
    coachState.speaking = false;
    coachState.paused = false;
    coachState.quiz = null;
  }

  function pause() {
    if (!coachState.active) return;
    runCounter += 1;
    cancelSpeechOnly();
    coachState.paused = true;
    coachState.statusTag = 'Paused';
    emitState();
  }

  function resume() {
    if (!currentSlide || !currentLesson) return;
    coachState.paused = false;
    if (coachState.quiz && coachState.quiz.active && !coachState.quiz.done) {
      const myRunId = ++runCounter;
      coachState.statusTag = `Listening Check (${coachState.quiz.round + 1} of ${coachState.quiz.total})`;
      emitState();
      speakClip(slideClipId(currentLesson, currentSlideIdx, `q${coachState.quiz.targetIdx}`), coachState.quiz.promptText, myRunId);
      return;
    }
    const myRunId = ++runCounter;
    runSlideSequence(currentSlide, currentLesson, myRunId);
  }

  function replay() {
    if (!currentSlide || !currentLesson) return;
    coachState.paused = false;
    if (coachState.quiz && coachState.quiz.active && !coachState.quiz.done) {
      const myRunId = ++runCounter;
      cancelSpeechOnly();
      coachState.statusTag = `Listening Check (${coachState.quiz.round + 1} of ${coachState.quiz.total})`;
      emitState();
      speakClip(slideClipId(currentLesson, currentSlideIdx, `q${coachState.quiz.targetIdx}`), coachState.quiz.promptText, myRunId);
      return;
    }
    const myRunId = ++runCounter;
    cancelSpeechOnly();
    runSlideSequence(currentSlide, currentLesson, myRunId);
  }

  function speakPhrase(text) {
    const myRunId = ++runCounter;
    cancelSpeechOnly();
    const clean = normalizeForSpeech(text);
    if (/wonderful work/i.test(clean) && resolveStudioClip('common_complete')) {
      return speakClip('common_complete', clean, myRunId);
    }
    return speakText(text, myRunId);
  }

  async function handleCardTap(idx) {
    if (!currentSlide) return;
    const myRunId = ++runCounter;
    cancelSpeechOnly();

    if (currentSlide.type === 'form') {
      const step = (currentSlide.steps || [])[idx];
      if (!step) return;
      if (currentHooks.onHighlight) currentHooks.onHighlight([idx]);
      coachState.statusTag = 'Listening';
      await speakClip(slideClipId(currentLesson, currentSlideIdx, `f${idx}`), normalizeForSpeech(formStepSpeech(step)), myRunId);
      return;
    }

    if (currentSlide.type === 'matrix') {
      const rows = currentSlide.rows || [];
      const row = rows[idx];
      if (!row) return;
      if (currentHooks.onHighlight) currentHooks.onHighlight([idx]);
      const pieces = row.map(c => stripParensAndCues(c && typeof c === 'object' ? c.text : c, STUDENT_PROFILE)).filter(Boolean);
      coachState.statusTag = 'Listening';
      await speakClip(slideClipId(currentLesson, currentSlideIdx, `r${idx}`), pieces.join('. '), myRunId);
      return;
    }

    const list = currentSlide.items || currentSlide.panels || [];
    const entry = list[idx];
    if (!entry) return;
    if (list.length >= 2 && currentHooks.onHighlight) {
      currentHooks.onHighlight([idx]);
    }
    const sfx = findSfxForSpec(entry.art);
    if (sfx) tryPlaySfx(sfx);
    coachState.statusTag = 'Word Focus';
    await speakClip(slideClipId(currentLesson, currentSlideIdx, `i${idx}`), cleanLabelForSpeech(entry.label, STUDENT_PROFILE), myRunId);
  }

  function handleCompoundReveal() {
    if (!currentSlide || currentSlide.type !== 'compound') return;
    const isNowRevealed = currentHooks.isRevealed && currentHooks.isRevealed();
    if (!isNowRevealed) return;
    const myRunId = ++runCounter;
    cancelSpeechOnly();
    speakCompoundResult(currentSlide, myRunId);
  }

  function handleStoryLineTap(idx) {
    if (!currentSlide || !currentSlide.lines || !currentSlide.lines[idx]) return;
    const myRunId = ++runCounter;
    cancelSpeechOnly();
    if (currentHooks.onStoryLine) currentHooks.onStoryLine(idx);
    coachState.statusTag = `Story · Line ${idx + 1}`;
    speakClip(slideClipId(currentLesson, currentSlideIdx, `ln${idx}`), interp(currentSlide.lines[idx], STUDENT_PROFILE), myRunId);
  }

  function startQuickPractice() {
    if (!currentSlide || !currentLesson) return;
    startGridQuiz(currentSlide, currentLesson, currentHooks, true);
  }

  function peekHint() {
    if (!coachState.quiz || !coachState.quiz.active) return;
    coachState.quiz.hintShown = !coachState.quiz.hintShown;
    if (currentHooks.onQuizChange) currentHooks.onQuizChange({ ...coachState.quiz });
    emitState();
  }

  function setSpeed(rate) {
    const val = SPEED_STEPS.includes(Number(rate)) ? Number(rate) : 0.88;
    coachState.speed = val;
    safeSet(SPEED_KEY, val);
    if (clipAudioEl) applyAudioPitchAndRate(clipAudioEl, val);
    emitState();
  }

  function cycleSpeed() {
    const idx = SPEED_STEPS.indexOf(coachState.speed);
    const next = SPEED_STEPS[(idx + 1) % SPEED_STEPS.length];
    setSpeed(next);
    return next;
  }

  function setAutoPlay(flag) {
    coachState.autoPlay = Boolean(flag);
    safeSet(AUTO_KEY, coachState.autoPlay);
    emitState();
  }

  function getAudioMode() {
    const targetId = currentLesson ? currentLesson.id : 'L01';
    const prefix = `${safeIdPart(targetId)}_s`;
    const inlineMap = global.EFZ && global.EFZ.COACH_INLINE ? global.EFZ.COACH_INLINE : null;
    const manifestMap = (coachManifest && coachManifest.clips) ||
      (global.EFZ && global.EFZ.COACH_MANIFEST && global.EFZ.COACH_MANIFEST.clips) ||
      null;
    if (inlineMap && Object.keys(inlineMap).some(k => k.startsWith(prefix))) return 'studio';
    if (manifestMap && Object.keys(manifestMap).some(k => k.startsWith(prefix))) return 'studio';
    return 'speech';
  }

  function getState() {
    const mode = getAudioMode();
    const offlineFallback = mode !== 'studio' && global.EFZ && global.EFZ.COACH_INLINE ? 'offline-l01-only' : '';
    return {
      ...coachState,
      audioMode: mode,
      audioSource: coachState.audioSource === 'blocked'
        ? 'blocked'
        : (mode === 'studio' ? (coachState.audioSource || 'studio') : 'speech'),
      fallbackReason: (mode === 'studio' && coachState.audioSource !== 'speech')
        ? ''
        : (coachState.fallbackReason || offlineFallback),
      quiz: coachState.quiz ? { ...coachState.quiz, solved: coachState.quiz.solved.slice(), queue: coachState.quiz.queue.slice() } : null
    };
  }

  EFZ.COACH = {
    STUDENT_PROFILE,
    SPEED_STEPS,
    slideClipId,
    startSlide,
    stop,
    pause,
    resume,
    replay,
    speakPhrase,
    handleGridTap,
    handleCompoundReveal,
    handleCardTap,
    handleStoryLineTap,
    startQuickPractice,
    peekHint,
    getAudioMode,
    getState,
    setSpeed,
    cycleSpeed,
    setAutoPlay,
    playSuccess,
    playCelebration,
    playGentleNudge,
    cleanLabelForSpeech,
    extractPrimaryWord,
    buildWherePrompt
  };
})(typeof window !== 'undefined' ? window : globalThis);
