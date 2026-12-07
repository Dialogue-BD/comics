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
      visual.appendChild(makeArt(slide.art || 'hand'));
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
        card.appendChild(h('div', 'tpr-visual-cue', '👆  ✋  😊'));
      }
      wrap.appendChild(card);
      body.appendChild(wrap);
    } else if (slide.type === 'storybook') {
      const wrap = h('div', 'storybook-stage');
      const artBox = h('div', 'storybook-art');
      artBox.appendChild(makeArt(slide.art));
      wrap.appendChild(artBox);
      const textCol = h('div', 'storybook-text');
      if (slide.bookTitle) {
        textCol.appendChild(h('div', 'storybook-title', interp(slide.bookTitle, profile)));
      }
      const linesWrap = h('div', 'storybook-lines');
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
      const btns = root.querySelectorAll('.story-line-btn');
      btns.forEach((btn, idx) => {
        btn.classList.toggle('is-active', activeLine === idx);
      });
      return true;
    }

    if (slide.type === 'title' || slide.type === 'scene' || slide.type === 'tpr') {
      return true;
    }

    return false;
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

    card.appendChild(h('div', 'completion-kicker', isStudent ? 'English Foundations · Lesson Mastered!' : 'Dialogue · Great Class Today!'));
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
    renderCompletionCard
  };
})(window);
