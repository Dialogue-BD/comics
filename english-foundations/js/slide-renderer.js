(function (global) {
  'use strict';
  const EFZ = global.EFZ = global.EFZ || {};

  function h(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = String(text);
    return node;
  }

  function interp(str, profile) {
    if (!str) return '';
    const p = profile || { name: 'Teacher', gender: 'woman' };
    const name = (p.name && p.name.trim()) ? p.name.trim() : 'Teacher';
    const gender = p.gender === 'man' ? 'man' : 'woman';
    const pronoun = gender === 'man' ? 'he' : 'she';
    const poss = gender === 'man' ? 'his' : 'her';
    return String(str)
      .replace(/\{teacher\}/g, name)
      .replace(/\{teacherGender\}/g, gender)
      .replace(/\{teacherPronoun\}/g, pronoun)
      .replace(/\{teacherPoss\}/g, poss);
  }

  function makeArt(spec, opts) {
    const o = typeof opts === 'string' ? { className: opts } : (opts || {});
    return EFZ.ART.render(spec, o);
  }

  // ── Grammar board ("form" slides): tokenised from → to lines ─────────────────
  const FORM_NEG = new Set(['not', 'no', "n't"]);

  function formWords(str) {
    return String(str || '').trim().split(/\s+/).filter(Boolean);
  }

  function normWord(w) {
    return String(w || '').toLowerCase().replace(/[^a-z0-9']/g, '');
  }

  function contractionSplit(fromWords, toWords) {
    // "What is this?" → "What's this?": one to-word with an apostrophe replaces two from-words.
    if (fromWords.length !== toWords.length + 1) return null;
    for (let i = 0; i < toWords.length; i += 1) {
      const t = normWord(toWords[i]);
      const f = normWord(fromWords[i]);
      if (t === f) continue;
      if (!t.includes("'")) return null;
      const merged = (normWord(fromWords[i]) + normWord(fromWords[i + 1])).replace(/'/g, '');
      const target = t.replace(/'/g, '');
      const dropped = [];
      let j = 0;
      for (let k = 0; k < merged.length; k += 1) {
        if (j < target.length && merged[k] === target[j]) j += 1;
        else dropped.push(k - normWord(fromWords[i]).replace(/'/g, '').length);
      }
      if (j !== target.length) return null;
      return { index: i, dropped: dropped.filter(n => n >= 0) };
    }
    return null;
  }

  function tok(text, cls) {
    return h('span', 'form-tok' + (cls ? ' ' + cls : ''), text);
  }

  function starLine(text, cls) {
    // Explicit marking: *word* is highlighted; not / n't words are always red.
    const line = h('div', cls);
    formWords(text).forEach(w => {
      const starred = /^\*.*\*[?.!,]*$/.test(w);
      const bare = w.replace(/\*/g, '');
      const n = normWord(bare);
      const neg = FORM_NEG.has(n.replace(/[?.!,]$/, '')) || /n't$/.test(n);
      line.appendChild(tok(bare, starred ? (neg ? 'tk-neg' : 'tk-b') + (cls.includes('form-to') ? ' tk-new' : '') : ''));
    });
    return line;
  }

  function wordDiffPair(a, b) {
    // Single words: man → men, baby → babies, house → houses. Highlight what changes.
    const fromLine = h('div', 'form-line form-from');
    const toLine = h('div', 'form-line form-to');
    let p = 0;
    while (p < a.length && p < b.length && a[p] === b[p]) p += 1;
    let q = 0;
    while (q < a.length - p && q < b.length - p && a[a.length - 1 - q] === b[b.length - 1 - q]) q += 1;
    const part = (word, cls) => {
      const span = h('span', 'form-tok');
      const mid = word.slice(p, word.length - q);
      span.appendChild(h('span', '', word.slice(0, p)));
      if (mid) span.appendChild(h('span', cls, mid));
      span.appendChild(h('span', '', word.slice(word.length - q)));
      return span;
    };
    fromLine.appendChild(part(a, 'tk-a'));
    if (a === b) {
      toLine.appendChild(tok(b, 'tk-q'));
    } else {
      toLine.appendChild(part(b, 'tk-b tk-suffix'));
    }
    return { fromLine, toLine, kind: a === b ? 'same' : 'word' };
  }

  function renderFormPair(from, to) {
    if (/\*/.test(from) || /\*/.test(to)) {
      return { fromLine: starLine(from, 'form-line form-from'), toLine: starLine(to, 'form-line form-to'), kind: 'marked' };
    }
    const fromLine = h('div', 'form-line form-from');
    const toLine = h('div', 'form-line form-to');
    const fw = formWords(from);
    const tw = formWords(to);
    if (fw.length === 1 && tw.length === 1 && !/'/.test(tw[0])) {
      return wordDiffPair(fw[0], tw[0]);
    }
    const c = contractionSplit(fw, tw);

    if (c) {
      fw.forEach((w, i) => {
        if (i === c.index + 1) {
          const span = h('span', 'form-tok tk-b');
          // letters that drop out are struck through
          let letterIdx = 0;
          for (const ch of w) {
            const isLetter = /[A-Za-z0-9']/.test(ch);
            const drop = isLetter && c.dropped.includes(letterIdx);
            span.appendChild(h('span', drop ? 'tk-drop' : '', ch));
            if (isLetter) letterIdx += 1;
          }
          fromLine.appendChild(span);
        } else {
          fromLine.appendChild(tok(w, i === c.index ? 'tk-a' : ''));
        }
      });
      tw.forEach((w, i) => {
        if (i === c.index) {
          const span = h('span', 'form-tok tk-contracted');
          for (const ch of w) span.appendChild(h('span', ch === "'" || ch === '’' ? 'tk-apos' : '', ch));
          toLine.appendChild(span);
        } else {
          toLine.appendChild(tok(w));
        }
      });
      return { fromLine, toLine, kind: 'contract' };
    }

    // Word order / insertion: colour words that moved, mark words that are new.
    const used = new Array(fw.length).fill(false);
    const map = tw.map(w => {
      const n = normWord(w);
      for (let i = 0; i < fw.length; i += 1) {
        if (!used[i] && normWord(fw[i]) === n) { used[i] = true; return i; }
      }
      return -1;
    });
    const kept = map.filter(i => i >= 0);
    const moved = new Set();
    kept.forEach((fi, k) => {
      const rank = kept.slice().sort((a, b) => a - b).indexOf(fi);
      if (rank !== k) moved.add(fi);
    });
    const palette = ['tk-a', 'tk-b', 'tk-c'];
    const colourOf = new Map();
    Array.from(moved).sort((a, b) => a - b).forEach((fi, n) => colourOf.set(fi, palette[n % palette.length]));

    fw.forEach((w, i) => fromLine.appendChild(tok(w, colourOf.get(i) || '')));
    tw.forEach((w, i) => {
      const fi = map[i];
      if (fi >= 0) {
        const qMark = /\?$/.test(w) && !/\?$/.test(fw[fi]);
        if (qMark) {
          const span = tok(w.replace(/\?$/, ''), (colourOf.get(fi) || '') + (colourOf.has(fi) ? ' tk-moved' : ''));
          toLine.appendChild(span);
          toLine.appendChild(tok('?', 'tk-q'));
        } else {
          toLine.appendChild(tok(w, colourOf.has(fi) ? colourOf.get(fi) + ' tk-moved' : ''));
        }
      } else {
        const bare = w.replace(/[?.!,]$/, '');
        const punct = w.slice(bare.length);
        toLine.appendChild(tok(bare, FORM_NEG.has(normWord(bare)) ? 'tk-neg tk-new' : 'tk-ins tk-new'));
        if (punct) toLine.appendChild(tok(punct, punct === '?' ? 'tk-q' : ''));
      }
    });
    return { fromLine, toLine, kind: 'order' };
  }

  function renderEmphLine(text, emph) {
    const line = h('div', 'form-line form-single');
    const marks = (emph || []).map(normWord);
    formWords(text).forEach(w => {
      const n = normWord(w);
      const cls = marks.includes(n) ? (FORM_NEG.has(n) || /n't$/.test(n) ? 'tk-neg' : 'tk-ins') : '';
      line.appendChild(tok(w, cls));
    });
    return line;
  }


  // Show beat idx on the current TPR word-by-word deck (no-op if the slide has none).
  function setTprBeat(idx) {
    if (typeof document === 'undefined' || !document.querySelectorAll) return;
    document.querySelectorAll('.tpr-beat').forEach(el => {
      const on = Number(el.dataset.beat) === idx;
      if (on && !el.classList.contains('is-active')) {
        el.classList.remove('is-active');
        void el.offsetWidth; // restart the motion animation
      }
      el.classList.toggle('is-active', on);
    });
    document.querySelectorAll('.tpr-beat-chip').forEach(el => {
      const n = Number(el.dataset.beat);
      el.classList.toggle('is-active', n === idx);
      el.classList.toggle('is-done', n < idx);
    });
  }

  EFZ.FORM = { renderFormPair, renderEmphLine, contractionSplit, formWords };

  function renderSlide(slide, lesson, state, callbacks) {
    const profile = state.profile || { name: 'Teacher', gender: 'woman' };
    const showCaptions = Boolean(state.captions) || Boolean(slide.alwaysShowText);
    const revealed = Boolean(state.revealed);
    const highlighted = state.highlighted || [];
    const activeLine = typeof state.activeLine === 'number' ? state.activeLine : 0;
    const cb = callbacks || {};

    const root = h('div', `slide-frame slide-enter slide-type-${slide.type}` + (showCaptions ? ' captions-on' : ''));

    // Top subtle lesson watermark on projector (never loud or distracting)
    const topStrip = h('div', 'slide-top-strip');
    const unitTag = h('span', 'slide-unit-tag', `Dialogue · Unit ${lesson.unit} · ${lesson.id.replace('.', '·')}`);
    topStrip.appendChild(unitTag);
    if (slide.beat) {
      topStrip.appendChild(h('span', 'slide-beat-tag', slide.beat));
    }
    root.appendChild(topStrip);

    const body = h('div', 'slide-body');
    root.appendChild(body);

    if (slide.type === 'title') {
      const hero = h('div', 'slide-title-layout');
      const artWrap = h('div', 'slide-title-art-row');
      const arts = slide.heroArts || (slide.art ? [slide.art] : ['maya', 'sam', 'dog']);
      arts.slice(0, 4).forEach(spec => {
        const card = h('div', 'hero-art-chip');
        card.appendChild(makeArt(spec, { noSoundBtn: true, noZoomBtn: true, staticOnly: true, noReelBtn: true }));
        artWrap.appendChild(card);
      });
      hero.appendChild(artWrap);

      const meta = h('div', 'slide-title-meta');
      meta.appendChild(h('div', 'slide-kicker', `Dialogue · Lesson ${lesson.playlistIndex} of 43 · Comprehension Led English`));
      meta.appendChild(h('h2', 'slide-main-title', interp(slide.headline || lesson.title, profile)));
      meta.appendChild(h('div', 'slide-title-rule'));
      if (slide.subline) {
        meta.appendChild(h('p', 'slide-subline', interp(slide.subline, profile)));
      }
      hero.appendChild(meta);
      body.appendChild(hero);
    } else if (slide.type === 'intro') {
      const items = slide.items || (slide.art ? [{ art: slide.art, label: slide.label, sub: slide.sub }] : []);
      const canSpotlight = items.length >= 2;
      const row = h('div', `intro-row intro-count-${Math.min(items.length, 6)}` + (canSpotlight && highlighted.length ? ' has-spotlight' : ''));
      items.forEach((item, idx) => {
        const isHi = canSpotlight && highlighted.includes(idx);
        const card = canSpotlight
          ? h('button', 'intro-card' + (isHi ? ' is-highlighted' : ''))
          : h('div', 'intro-card');
        if (canSpotlight) {
          card.type = 'button';
          card.setAttribute('aria-label', item.label ? interp(item.label, profile) : `Item ${idx + 1}`);
          card.addEventListener('click', () => cb.onToggleHighlight && cb.onToggleHighlight(idx));
        }
        const artBox = h('div', 'intro-art-box');
        artBox.appendChild(makeArt(item.art));
        card.appendChild(artBox);
        if (item.label) {
          const cap = h('div', 'slide-caption-pill' + (showCaptions ? ' visible' : ''), interp(item.label, profile));
          card.appendChild(cap);
        }
        if (item.sub && showCaptions) {
          card.appendChild(h('div', 'slide-caption-sub', interp(item.sub, profile)));
        }
        row.appendChild(card);
      });
      body.appendChild(row);
    } else if (slide.type === 'contrast') {
      const panels = slide.panels || [];
      const row = h('div', `contrast-row contrast-count-${Math.min(panels.length, 4)}` + (highlighted.length ? ' has-spotlight' : ''));
      panels.forEach((panel, idx) => {
        const isHi = highlighted.includes(idx);
        const card = h('button', 'contrast-card' + (isHi ? ' is-highlighted' : ''));
        card.type = 'button';
        card.setAttribute('aria-label', panel.label ? interp(panel.label, profile) : `Option ${idx + 1}`);
        card.addEventListener('click', () => cb.onToggleHighlight && cb.onToggleHighlight(idx));

        if (panel.cue) {
          let cueText = interp(panel.cue, profile);
          if (!showCaptions && panel.cueType === 'good') cueText = '✓';
          else if (!showCaptions && panel.cueType === 'bad') cueText = '✕';
          const cueBadge = h('span', `contrast-cue cue-${panel.cueType || 'neutral'}`, cueText);
          card.appendChild(cueBadge);
        }
        const artBox = h('div', 'contrast-art-box');
        artBox.appendChild(makeArt(panel.art, { noPtrBadge: Boolean(panel.cue) }));
        card.appendChild(artBox);
        if (panel.label) {
          card.appendChild(h('div', 'slide-caption-pill' + (showCaptions ? ' visible' : ''), interp(panel.label, profile)));
        }
        row.appendChild(card);
      });
      body.appendChild(row);
    } else if (slide.type === 'compound') {
      const wrap = h('div', 'compound-stage');
      const eq = h('div', 'compound-equation');

      const boxA = h('div', 'compound-part');
      const artA = h('div', 'compound-art-box');
      artA.appendChild(makeArt(slide.left));
      boxA.appendChild(artA);
      if (slide.leftLabel) boxA.appendChild(h('div', 'slide-caption-pill' + (showCaptions ? ' visible' : ''), slide.leftLabel));
      eq.appendChild(boxA);

      eq.appendChild(h('div', 'compound-op', '+'));

      const boxB = h('div', 'compound-part');
      const artB = h('div', 'compound-art-box');
      artB.appendChild(makeArt(slide.right));
      boxB.appendChild(artB);
      if (slide.rightLabel) boxB.appendChild(h('div', 'slide-caption-pill' + (showCaptions ? ' visible' : ''), slide.rightLabel));
      eq.appendChild(boxB);

      eq.appendChild(h('div', 'compound-op', '='));

      const boxRes = h('button', 'compound-result' + (revealed ? ' is-revealed' : ''));
      boxRes.type = 'button';
      boxRes.setAttribute('aria-label', revealed ? (slide.resultLabel || 'Compound revealed') : 'Reveal compound word illustration');
      boxRes.addEventListener('click', () => cb.onToggleReveal && cb.onToggleReveal());

      if (revealed) {
        const artRes = h('div', 'compound-art-box');
        artRes.appendChild(makeArt(slide.result));
        boxRes.appendChild(artRes);
        if (slide.resultLabel) {
          boxRes.appendChild(h('div', 'slide-caption-pill' + (showCaptions || slide.revealShowsWord ? ' visible' : ''), interp(slide.resultLabel, profile)));
        }
      } else {
        boxRes.appendChild(h('div', 'compound-mystery-mark', '?'));
        boxRes.appendChild(h('div', 'compound-tap-hint', state.appMode === 'student' ? 'Tap to discover!' : 'Tap or press R'));
      }
      eq.appendChild(boxRes);
      wrap.appendChild(eq);
      body.appendChild(wrap);
    } else if (slide.type === 'grid') {
      const quiz = state.quiz;
      const quizActive = Boolean(quiz && quiz.active);
      const wrap = h('div', 'grid-stage');
      if (slide.prompt && showCaptions && !quizActive) {
        wrap.appendChild(h('div', 'grid-prompt-banner', interp(slide.prompt, profile)));
      }
      const items = slide.items || [];
      const cols = items.length <= 4 ? 2 : (items.length <= 6 ? 3 : 4);
      const grid = h('div', `tile-grid cols-${cols}` + (highlighted.length ? ' has-spotlight' : '') + (quizActive ? ' is-quiz-active' : ''));
      items.forEach((item, idx) => {
        const isSolved = quiz && Array.isArray(quiz.solved) && quiz.solved.includes(idx);
        const isWrong = quiz && quiz.wrongIdx === idx;
        const isHi = highlighted.includes(idx) || isSolved;
        const tile = h('button', 'grid-tile' + (isHi ? ' is-highlighted' : '') + (isSolved ? ' is-quiz-solved' : '') + (isWrong ? ' is-quiz-wrong' : ''));
        tile.type = 'button';
        tile.dataset.tileIdx = String(idx);
        tile.setAttribute('aria-label', item.label ? `Tile ${idx + 1}: ${interp(item.label, profile)}` : `Tile ${idx + 1}`);
        tile.addEventListener('click', () => cb.onToggleHighlight && cb.onToggleHighlight(idx));
        tile.appendChild(h('span', 'tile-num', String(idx + 1)));
        if (isHi) {
          tile.appendChild(h('span', 'tile-check-badge', '✓'));
        }
        const artWrap = h('div', 'tile-art');
        artWrap.appendChild(makeArt(item.art));
        tile.appendChild(artWrap);
        if (item.label) {
          const showTileWord = showCaptions || isSolved;
          tile.appendChild(h('div', 'slide-caption-pill' + (showTileWord ? ' visible' : ''), interp(item.label, profile)));
        }
        grid.appendChild(tile);
      });
      wrap.appendChild(grid);
      body.appendChild(wrap);
    } else if (slide.type === 'scene') {
      const wrap = h('div', 'scene-stage');
      const artBox = h('div', 'scene-art-box');
      artBox.appendChild(makeArt(slide.art));
      wrap.appendChild(artBox);
      if (slide.label) {
        wrap.appendChild(h('div', 'slide-caption-pill large' + (showCaptions ? ' visible' : ''), interp(slide.label, profile)));
      }
      body.appendChild(wrap);
    } else if (slide.type === 'form') {
      const wrap = h('div', 'form-stage' + (slide.art ? ' has-art' : ''));
      if (slide.art) {
        const artBox = h('div', 'form-art');
        artBox.appendChild(makeArt(slide.art, { noZoomBtn: true }));
        wrap.appendChild(artBox);
      }
      const board = h('div', 'form-board' + (highlighted.length ? ' has-spotlight' : ''));
      if (slide.heading) board.appendChild(h('h3', 'form-heading', interp(slide.heading, profile)));
      (slide.steps || []).forEach((step, sIdx) => {
        const row = h('button', 'form-row' + (highlighted.includes(sIdx) ? ' is-highlighted' : ''));
        row.type = 'button';
        row.style.setProperty('--form-delay', `${0.35 + sIdx * 0.55}s`);
        row.addEventListener('click', () => cb.onToggleHighlight && cb.onToggleHighlight(sIdx));
        if (step.from && step.to) {
          const pair = renderFormPair(interp(step.from, profile), interp(step.to, profile));
          row.classList.add('form-kind-' + pair.kind);
          row.appendChild(pair.fromLine);
          row.appendChild(h('span', 'form-arrow', '→'));
          row.appendChild(pair.toLine);
        } else {
          row.classList.add('form-kind-single');
          row.appendChild(renderEmphLine(interp(step.text || '', profile), step.emph));
        }
        if (step.note) row.appendChild(h('span', 'form-note', interp(step.note, profile)));
        board.appendChild(row);
      });
      wrap.appendChild(board);
      body.appendChild(wrap);
    } else if (slide.type === 'matrix') {
      const wrap = h('div', 'matrix-stage');
      if (slide.heading) {
        wrap.appendChild(h('h3', 'matrix-heading', interp(slide.heading, profile)));
      }
      const tbl = h('div', 'matrix-table' + (highlighted.length ? ' has-spotlight' : ''));
      if (slide.headers && slide.headers.length) {
        const hdr = h('div', 'matrix-row matrix-header');
        hdr.style.gridTemplateColumns = `repeat(${slide.headers.length}, minmax(0, 1fr))`;
        slide.headers.forEach(text => hdr.appendChild(h('div', 'matrix-cell', interp(text, profile))));
        tbl.appendChild(hdr);
      }
      (slide.rows || []).forEach((rowCells, rIdx) => {
        const rowEl = h('button', 'matrix-row' + (highlighted.includes(rIdx) ? ' is-highlighted' : ''));
        rowEl.type = 'button';
        rowEl.style.gridTemplateColumns = `repeat(${rowCells.length}, minmax(0, 1fr))`;
        rowEl.addEventListener('click', () => cb.onToggleHighlight && cb.onToggleHighlight(rIdx));
        rowCells.forEach(cell => {
          const cellEl = h('div', 'matrix-cell');
          if (typeof cell === 'object' && cell !== null && cell.art) {
            const mini = h('div', 'matrix-mini-art');
            mini.appendChild(makeArt(cell.art, { noSoundBtn: true, noZoomBtn: true }));
            cellEl.appendChild(mini);
            if (cell.text) cellEl.appendChild(h('span', '', interp(cell.text, profile)));
          } else {
            cellEl.textContent = interp(String(cell), profile);
          }
          rowEl.appendChild(cellEl);
        });
        tbl.appendChild(rowEl);
      });
      wrap.appendChild(tbl);
      body.appendChild(wrap);
    } else if (slide.type === 'tpr') {
      const wrap = h('div', 'tpr-stage');
      const visual = h('div', 'tpr-visual');
      if (Array.isArray(slide.beats) && slide.beats.length) {
        // Word-by-word gesture pictures (e.g. No / Yes): the coach moves the active beat in time
        // with its audio via EFZ.RENDER.setTprBeat(); tapping steps through them by hand.
        visual.classList.add('has-beats');
        const deck = h('div', 'tpr-beats');
        slide.beats.forEach((b, bi) => {
          const card = h('div', 'tpr-beat' + (bi === 0 ? ' is-active' : '') + (b.motion ? ` motion-${b.motion}` : ''));
          card.dataset.beat = String(bi);
          card.dataset.word = String(b.word || '').toLowerCase();
          if (b.symbol) {
            card.appendChild(h('div', `tpr-symbol tpr-symbol-${b.symbol}`, b.symbol === 'check' ? '✓' : '✕'));
          } else if (b.art) {
            const artBox = h('div', 'tpr-beat-art');
            artBox.appendChild(makeArt(b.art, { noSoundBtn: true, noZoomBtn: true }));
            card.appendChild(artBox);
          }
          card.appendChild(h('div', 'tpr-beat-word', b.word || ''));
          if (b.how) card.appendChild(h('div', 'tpr-beat-how', b.how));
          deck.appendChild(card);
        });
        visual.appendChild(deck);
        const strip = h('div', 'tpr-beat-strip');
        slide.beats.forEach((b, bi) => {
          const chip = h('button', 'tpr-beat-chip' + (bi === 0 ? ' is-active' : ''), b.word || '');
          chip.type = 'button';
          chip.dataset.beat = String(bi);
          chip.dataset.word = String(b.word || '').toLowerCase();
          chip.addEventListener('click', ev => { ev.stopPropagation(); setTprBeat(bi); });
          strip.appendChild(chip);
        });
        visual.appendChild(strip);
        deck.addEventListener('click', () => {
          const cur = Number((deck.querySelector('.tpr-beat.is-active') || {}).dataset?.beat || 0);
          setTprBeat((cur + 1) % slide.beats.length);
        });
      } else {
        visual.appendChild(makeArt(slide.art || 'hand'));
      }
      wrap.appendChild(visual);
      const card = h('div', 'tpr-card');
      if (showCaptions) {
        card.appendChild(h('span', 'tpr-pill', state.appMode === 'student' ? 'Action Time · Try Along!' : 'Class Action · TPR'));
        card.appendChild(h('h3', 'tpr-action', interp(slide.action || 'Look & Act Together!', profile)));
        if (slide.say) {
          card.appendChild(h('p', 'tpr-say', interp(slide.say, profile)));
        }
      } else {
        card.appendChild(h('span', 'tpr-pill', state.appMode === 'student' ? '👀 Watch & Try Along!' : '👀 Look & Act!'));
        if (Array.isArray(slide.beats) && slide.beats.length) {
          card.appendChild(h('div', 'tpr-visual-cue tpr-beat-cue', '👍 ✅   ·   👎 ❌'));
        } else {
          card.appendChild(h('div', 'tpr-visual-cue', '👆  ✋  😊'));
        }
      }
      wrap.appendChild(card);
      body.appendChild(wrap);
    } else if (slide.type === 'storybook') {
      const wrap = h('div', 'storybook-stage');
      const artBox = h('div', 'storybook-art');
      // A dialogue can show a picture for each line (slide.lineArt), matching what is said.
      const artIdx = storyArtIndex(slide, activeLine);
      artBox.dataset.artIdx = String(artIdx);
      artBox.appendChild(makeArt(storyArtSpec(slide, artIdx)));
      wrap.appendChild(artBox);
      const textCol = h('div', 'storybook-text');
      if (slide.bookTitle) {
        textCol.appendChild(h('div', 'storybook-title', interp(slide.bookTitle, profile)));
      }
      const linesWrap = h('div', 'storybook-lines' + ((slide.lines || []).length > 6 ? ' is-long' : ''));
      (slide.lines || []).forEach((line, idx) => {
        const btn = h('button', 'story-line-btn' + (activeLine === idx ? ' is-active' : ''));
        btn.type = 'button';
        btn.textContent = interp(line, profile);
        btn.addEventListener('click', () => cb.onSelectLine && cb.onSelectLine(idx));
        linesWrap.appendChild(btn);
      });
      textCol.appendChild(linesWrap);
      wrap.appendChild(textCol);
      body.appendChild(wrap);
    } else if (slide.type === 'review') {
      const quiz = state.quiz;
      const quizActive = Boolean(quiz && quiz.active);
      const wrap = h('div', 'review-stage');
      const items = slide.items || [];
      const cols = items.length <= 4 ? 2 : (items.length <= 9 ? 3 : (items.length <= 12 ? 4 : 5));
      const grid = h('div', `review-grid cols-${cols}` + (highlighted.length ? ' has-spotlight' : '') + (quizActive ? ' is-quiz-active' : ''));
      items.forEach((item, idx) => {
        const isSolved = quiz && Array.isArray(quiz.solved) && quiz.solved.includes(idx);
        const isWrong = quiz && quiz.wrongIdx === idx;
        const isHi = highlighted.includes(idx) || isSolved;
        const tile = h('button', 'review-tile' + (isHi ? ' is-checked' : '') + (isSolved ? ' is-quiz-solved' : '') + (isWrong ? ' is-quiz-wrong' : ''));
        tile.type = 'button';
        tile.dataset.tileIdx = String(idx);
        tile.addEventListener('click', () => cb.onToggleHighlight && cb.onToggleHighlight(idx));
        const artWrap = h('div', 'review-art');
        artWrap.appendChild(makeArt(item.art));
        tile.appendChild(artWrap);
        tile.appendChild(h('span', 'review-word' + (showCaptions || highlighted.includes(idx) || isSolved ? ' visible' : ''), interp(item.label, profile)));
        grid.appendChild(tile);
      });
      wrap.appendChild(grid);
      body.appendChild(wrap);
    }

    return root;
  }

  function patchSlideState(root, slide, state) {
    if (!root || !slide || !root.classList || !root.classList.contains(`slide-type-${slide.type}`)) {
      return false;
    }
    const showCaptions = Boolean(state.captions) || Boolean(slide.alwaysShowText);
    const highlighted = state.highlighted || [];
    const activeLine = typeof state.activeLine === 'number' ? state.activeLine : 0;
    const quiz = state.quiz;
    const quizActive = Boolean(quiz && quiz.active);

    if (slide.type === 'intro') {
      const items = slide.items || (slide.art ? [{ art: slide.art, label: slide.label, sub: slide.sub }] : []);
      if (items.length < 2) return true;
      const row = root.querySelector('.intro-row');
      if (!row) return false;
      row.classList.toggle('has-spotlight', highlighted.length > 0);
      const cards = row.querySelectorAll('.intro-card');
      cards.forEach((card, idx) => {
        card.classList.toggle('is-highlighted', highlighted.includes(idx));
      });
      return true;
    }

    if (slide.type === 'contrast') {
      const row = root.querySelector('.contrast-row');
      if (!row) return false;
      row.classList.toggle('has-spotlight', highlighted.length > 0);
      const cards = row.querySelectorAll('.contrast-card');
      cards.forEach((card, idx) => {
        card.classList.toggle('is-highlighted', highlighted.includes(idx));
      });
      return true;
    }

    if (slide.type === 'grid') {
      const grid = root.querySelector('.tile-grid');
      if (!grid) return false;
      const banner = root.querySelector('.grid-prompt-banner');
      if (slide.prompt && showCaptions && !quizActive && !banner) {
        return false;
      }
      if (banner) {
        banner.hidden = !(slide.prompt && showCaptions && !quizActive);
      }
      grid.classList.toggle('has-spotlight', highlighted.length > 0);
      grid.classList.toggle('is-quiz-active', quizActive);
      const tiles = grid.querySelectorAll('.grid-tile');
      tiles.forEach((tile, idx) => {
        const isSolved = Boolean(quiz && Array.isArray(quiz.solved) && quiz.solved.includes(idx));
        const isWrong = Boolean(quiz && quiz.wrongIdx === idx);
        const isHi = highlighted.includes(idx) || isSolved;
        tile.classList.toggle('is-highlighted', isHi);
        tile.classList.toggle('is-quiz-solved', isSolved);
        tile.classList.toggle('is-quiz-wrong', isWrong);
        let badge = tile.querySelector('.tile-check-badge');
        if (isHi && !badge) {
          badge = h('span', 'tile-check-badge', '✓');
          const artWrap = tile.querySelector('.tile-art');
          if (artWrap) tile.insertBefore(badge, artWrap);
          else tile.appendChild(badge);
        } else if (!isHi && badge) {
          badge.remove();
        }
        const pill = tile.querySelector('.slide-caption-pill');
        if (pill) {
          pill.classList.toggle('visible', showCaptions || isSolved);
        }
      });
      return true;
    }

    if (slide.type === 'review') {
      const grid = root.querySelector('.review-grid');
      if (!grid) return false;
      grid.classList.toggle('has-spotlight', highlighted.length > 0);
      grid.classList.toggle('is-quiz-active', quizActive);
      const tiles = grid.querySelectorAll('.review-tile');
      tiles.forEach((tile, idx) => {
        const isSolved = Boolean(quiz && Array.isArray(quiz.solved) && quiz.solved.includes(idx));
        const isWrong = Boolean(quiz && quiz.wrongIdx === idx);
        const isHi = highlighted.includes(idx) || isSolved;
        tile.classList.toggle('is-checked', isHi);
        tile.classList.toggle('is-quiz-solved', isSolved);
        tile.classList.toggle('is-quiz-wrong', isWrong);
        const wordEl = tile.querySelector('.review-word');
        if (wordEl) {
          wordEl.classList.toggle('visible', showCaptions || isHi);
        }
      });
      return true;
    }

    if (slide.type === 'form') {
      const board = root.querySelector('.form-board');
      if (!board) return false;
      board.classList.toggle('has-spotlight', highlighted.length > 0);
      board.querySelectorAll('button.form-row').forEach((rowEl, rIdx) => {
        rowEl.classList.toggle('is-highlighted', highlighted.includes(rIdx));
      });
      return true;
    }

    if (slide.type === 'matrix') {
      const tbl = root.querySelector('.matrix-table');
      if (!tbl) return false;
      tbl.classList.toggle('has-spotlight', highlighted.length > 0);
      const rows = tbl.querySelectorAll('button.matrix-row');
      rows.forEach((rowEl, rIdx) => {
        rowEl.classList.toggle('is-highlighted', highlighted.includes(rIdx));
      });
      return true;
    }

    if (slide.type === 'storybook') {
      const artBox = root.querySelector('.storybook-art');
      const artIdx = storyArtIndex(slide, activeLine);
      if (artBox && artBox.dataset.artIdx !== String(artIdx)) {
        const prevSpec = JSON.stringify(storyArtSpec(slide, Number(artBox.dataset.artIdx)));
        artBox.dataset.artIdx = String(artIdx);
        if (JSON.stringify(storyArtSpec(slide, artIdx)) !== prevSpec) {
          artBox.innerHTML = '';
          const art = makeArt(storyArtSpec(slide, artIdx));
          art.classList.add('story-art-swap');
          artBox.appendChild(art);
        }
      }
      const btns = root.querySelectorAll('.story-line-btn');
      btns.forEach((btn, idx) => {
        btn.classList.toggle('is-active', activeLine === idx);
      });
      keepActiveLineVisible(root);
      return true;
    }

    if (slide.type === 'title' || slide.type === 'scene' || slide.type === 'tpr') {
      return true;
    }

    return false;
  }

  // Scroll only the dialogue list (never the page) so the spoken line stays in view.
  function keepActiveLineVisible(root) {
    const list = root.querySelector('.storybook-lines');
    const btn = list && list.querySelector('.story-line-btn.is-active');
    if (!list || !btn || list.scrollHeight <= list.clientHeight + 2) return;
    const target = btn.offsetTop - (list.clientHeight - btn.offsetHeight) / 2;
    list.scrollTop = Math.max(0, Math.min(target, list.scrollHeight - list.clientHeight));
  }

  function storyArtIndex(slide, activeLine) {
    if (!Array.isArray(slide.lineArt) || !slide.lineArt.length) return -1;
    const i = (typeof activeLine === 'number' && activeLine >= 0) ? activeLine : 0;
    return Math.min(i, slide.lineArt.length - 1);
  }
  function storyArtSpec(slide, idx) {
    return (idx >= 0 && Array.isArray(slide.lineArt) && slide.lineArt[idx]) || slide.art;
  }

  function renderCompletionCard(lesson, nextLesson, profile, callbacks, opts) {
    const cb = callbacks || {};
    const o = opts || {};
    const isStudent = Boolean(o.studentMode);
    const p = profile || { name: 'Teacher', gender: 'woman' };
    const root = h('div', 'slide-frame slide-enter slide-type-complete');

    const topStrip = h('div', 'slide-top-strip');
    topStrip.appendChild(h('span', 'slide-unit-tag', `Dialogue · Unit ${lesson.unit} · ${lesson.id.replace('.', '·')}`));
    topStrip.appendChild(h('span', 'slide-beat-tag', 'Lesson Complete ✓'));
    root.appendChild(topStrip);

    const body = h('div', 'slide-body');
    const card = h('div', 'completion-card');

    if (EFZ.BRAND && EFZ.BRAND.markSrc) {
      const brandMark = h('div', 'completion-brand-mark');
      brandMark.setAttribute('aria-hidden', 'true');
      const markImg = document.createElement('img');
      markImg.src = EFZ.BRAND.markSrc;
      markImg.alt = '';
      brandMark.appendChild(markImg);
      card.appendChild(brandMark);
    }

    const avatars = h('div', 'completion-avatars');
    ['maya', 'sam'].forEach(key => {
      const box = h('div', 'completion-avatar-chip');
      box.appendChild(makeArt(key, { noSoundBtn: true, noZoomBtn: true, staticOnly: true, noReelBtn: true }));
      avatars.appendChild(box);
    });
    card.appendChild(avatars);

    card.appendChild(h('div', 'completion-kicker', isStudent ? 'Easy English: Foundations · Lesson Mastered!' : 'Dialogue · Great Class Today!'));
    card.appendChild(h('h2', 'completion-title', `${lesson.id.replace('.', '·')}: ${interp(lesson.title, p)} Complete`));

    const totalKnown = EFZ.getKnownWordsIncluding ? EFZ.getKnownWordsIncluding(lesson.id).length : 0;
    const newCount = Array.isArray(lesson.newWords) ? lesson.newWords.length : 0;
    card.appendChild(
      h(
        'p',
        'completion-sub',
        isStudent
          ? `${newCount} new words understood today · ${totalKnown} cumulative words acquired without translation.`
          : `${newCount} new words taught today · ${totalKnown} cumulative words understood without translation.`
      )
    );

    if (isStudent && (o.score || o.streakDays)) {
      const badges = h('div', 'completion-badges');
      if (o.score && o.score.total) {
        badges.appendChild(h('span', 'completion-pill', `🎯 Listening Check: ${o.score.hits}/${o.score.total} First Try`));
      }
      if (o.streakDays) {
        badges.appendChild(h('span', 'completion-pill is-gold', `🔥 Day ${o.streakDays} Streak`));
      }
      card.appendChild(badges);
    }

    const actions = h('div', 'completion-actions');
    if (nextLesson) {
      const nextBtn = h('button', 'btn btn-forest');
      nextBtn.type = 'button';
      nextBtn.id = 'btn-complete-next';
      nextBtn.textContent = `Start ${nextLesson.id.replace('.', '·')}: ${interp(nextLesson.title, p)} →`;
      nextBtn.addEventListener('click', () => cb.onNextLesson && cb.onNextLesson());
      actions.appendChild(nextBtn);
    }
    const hubBtn = h('button', 'btn btn-light');
    hubBtn.type = 'button';
    hubBtn.id = 'btn-complete-hub';
    hubBtn.textContent = isStudent ? '← Back to Learning Path' : '← Back to All 43 Lessons';
    hubBtn.addEventListener('click', () => cb.onBackHub && cb.onBackHub());
    actions.appendChild(hubBtn);

    card.appendChild(actions);
    body.appendChild(card);
    root.appendChild(body);
    return root;
  }

  EFZ.RENDER = {
    interp,
    renderSlide,
    patchSlideState,
    renderCompletionCard,
    setTprBeat
  };
})(window);
