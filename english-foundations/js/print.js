(function (global) {
  'use strict';
  const EFZ = global.EFZ = global.EFZ || {};

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatSpokenHtml(text) {
    const raw = String(text || '');
    const re = /(["“][^"”]+["”])/g;
    let out = '';
    let last = 0;
    let m;
    while ((m = re.exec(raw)) !== null) {
      if (m.index > last) out += esc(raw.slice(last, m.index));
      out += `<span class="print-quote">${esc(m[0])}</span>`;
      last = m.index + m[0].length;
    }
    if (last < raw.length) out += esc(raw.slice(last));
    return out;
  }

  function safeResolve(spec) {
    return (EFZ.MEDIA && EFZ.MEDIA.resolvePhoto) ? EFZ.MEDIA.resolvePhoto(spec) : null;
  }

  function extractSlidePlan(slide, idx, lesson, profile) {
    const interp = (EFZ.RENDER && EFZ.RENDER.interp) ? EFZ.RENDER.interp : s => String(s || '');
    const sounds = (EFZ.MEDIA && EFZ.MEDIA.collectSlideSounds) ? EFZ.MEDIA.collectSlideSounds(slide) : [];
    const type = slide.type || 'intro';

    const layoutLabels = {
      title: 'Title Opening',
      intro: 'Photo Showcase',
      contrast: 'Contrast Cards',
      grid: 'Pointing Grid',
      compound: 'Compound Reveal',
      scene: 'Scene Photo',
      review: 'Review Mosaic',
      tpr: 'TPR Action',
      matrix: 'Matrix Chart',
      form: 'Grammar Board',
      storybook: 'Storybook Page'
    };

    const plan = {
      slideNum: idx + 1,
      type,
      beat: slide.beat || type,
      layoutLabel: layoutLabels[type] || type,
      titleLine: '',
      subline: '',
      thumbs: [],
      compound: null,
      matrix: null,
      storyLines: [],
      sounds,
      script: interp(slide.script || '', profile),
      sayAlt: slide.say ? interp(slide.say, profile) : '',
      tpr: interp(slide.tpr || '', profile),
      gesture: slide.gesture ? interp(slide.gesture, profile) : '',
      check: interp(slide.check || '', profile),
      controls: ''
    };

    const ctrlParts = [];

    if (type === 'title') {
      plan.titleLine = interp(slide.headline || lesson.title, profile);
      plan.subline = slide.subline ? interp(slide.subline, profile) : '';
      const arts = slide.heroArts || (slide.art ? [slide.art] : ['maya', 'sam', 'dog']);
      plan.thumbs = arts.slice(0, 4).map(sp => {
        const photo = safeResolve(sp);
        return { photo, label: '' };
      });
    } else if (type === 'intro') {
      const items = slide.items || (slide.art ? [{ art: slide.art, label: slide.label, sub: slide.sub }] : []);
      plan.thumbs = items.map(it => ({
        photo: safeResolve(it.art),
        label: it.label ? interp(it.label, profile) : '',
        wide: items.length === 1
      }));
      if (items.length >= 2) ctrlParts.push(`Keys 1-${Math.min(items.length, 9)} spotlight`);
    } else if (type === 'contrast') {
      const panels = slide.panels || [];
      plan.thumbs = panels.map(p => ({
        photo: safeResolve(p.art),
        label: p.label ? interp(p.label, profile) : '',
        cue: p.cue ? interp(p.cue, profile) : '',
        cueType: p.cueType || 'neutral',
        wide: panels.length === 1
      }));
      if (panels.length >= 2) ctrlParts.push(`Keys 1-${Math.min(panels.length, 9)} spotlight`);
    } else if (type === 'compound') {
      plan.compound = {
        left: { photo: safeResolve(slide.left), label: slide.leftLabel ? interp(slide.leftLabel, profile) : '' },
        right: { photo: safeResolve(slide.right), label: slide.rightLabel ? interp(slide.rightLabel, profile) : '' },
        result: { photo: safeResolve(slide.result), label: slide.resultLabel ? interp(slide.resultLabel, profile) : '' }
      };
      ctrlParts.push('Press R or tap ? to reveal result');
    } else if (type === 'grid') {
      plan.subline = slide.prompt ? interp(slide.prompt, profile) : '';
      const items = slide.items || [];
      plan.thumbs = items.map((it, i) => ({
        photo: safeResolve(it.art),
        label: it.label ? interp(it.label, profile) : '',
        num: i + 1
      }));
      if (items.length >= 2) ctrlParts.push(`Keys 1-${Math.min(items.length, 9)} check/spotlight · 0 clear`);
    } else if (type === 'scene') {
      plan.thumbs = [{
        photo: safeResolve(slide.art),
        label: slide.label ? interp(slide.label, profile) : '',
        wide: true
      }];
      ctrlParts.push('Z zoom scene');
    } else if (type === 'review') {
      const items = slide.items || [];
      plan.thumbs = items.map(it => ({
        photo: safeResolve(it.art),
        label: it.label ? interp(it.label, profile) : ''
      }));
      if (items.length >= 2) ctrlParts.push('Click tile to check off · C show words');
    } else if (type === 'tpr') {
      plan.subline = slide.action ? interp(slide.action, profile) : '';
      plan.thumbs = [{
        photo: safeResolve(slide.art || 'hand'),
        label: slide.gesture ? interp(slide.gesture, profile) : '',
        wide: true
      }];
      ctrlParts.push('Class stands / moves together');
    } else if (type === 'matrix') {
      plan.titleLine = slide.heading ? interp(slide.heading, profile) : '';
      plan.matrix = {
        headers: (slide.headers || []).map(h => interp(h, profile)),
        rows: (slide.rows || []).map(r => r.map(cell => {
          if (typeof cell === 'object' && cell !== null && cell.art) {
            const p = safeResolve(cell.art);
            return { text: cell.text ? interp(cell.text, profile) : '', alt: p ? p.alt : '' };
          }
          return { text: interp(String(cell || ''), profile), alt: '' };
        }))
      };
      ctrlParts.push('Click row to highlight');
    } else if (type === 'form') {
      plan.titleLine = slide.heading ? interp(slide.heading, profile) : '';
      plan.matrix = {
        headers: ['Say', 'Then change it to'],
        rows: (slide.steps || []).map(st => (st.from && st.to)
          ? [{ text: interp(st.from, profile) }, { text: interp(st.to, profile) }]
          : [{ text: interp(st.text || '', profile) }, { text: st.note ? interp(st.note, profile) : '' }])
      };
      if (slide.art) plan.thumbs = [{ photo: safeResolve(slide.art), label: '', wide: false }];
      ctrlParts.push('Click a line to spotlight it · keys 1-9');
    } else if (type === 'storybook') {
      plan.titleLine = slide.bookTitle ? interp(slide.bookTitle, profile) : '';
      plan.storyLines = (slide.lines || []).map(ln => interp(ln, profile));
      plan.thumbs = [{
        photo: safeResolve(slide.art),
        label: '',
        wide: true
      }];
      ctrlParts.push('Click sentence to highlight active line');
    }

    if (sounds.length) {
      ctrlParts.push(`Press S: ${sounds.map(s => s.label).join(', ')}`);
    }
    plan.controls = ctrlParts.join(' · ');
    return plan;
  }

  function extractLessonPlan(lesson, profile) {
    const slides = (EFZ.SLIDES && EFZ.SLIDES[lesson.id]) || [];
    const interp = (EFZ.RENDER && EFZ.RENDER.interp) ? EFZ.RENDER.interp : s => String(s || '');
    const knownCount = EFZ.getKnownWordsIncluding ? EFZ.getKnownWordsIncluding(lesson.id).length : 0;
    return {
      lessonId: lesson.id,
      unit: lesson.unit,
      playlistIndex: lesson.playlistIndex,
      duration: lesson.duration,
      title: interp(lesson.title, profile),
      props: lesson.props || ['None'],
      newWords: lesson.newWords || [],
      knownCount,
      slides: slides.map((s, idx) => extractSlidePlan(s, idx, lesson, profile))
    };
  }

  function renderThumbHtml(item) {
    const p = item && item.photo;
    let overlayHtml = '';
    if (item && item.num) {
      overlayHtml += `<span class="print-thumb-num">${esc(item.num)}</span>`;
    }
    if (item && item.cue) {
      overlayHtml += `<span class="print-thumb-cue cue-${esc(item.cueType || 'neutral')}">${esc(item.cue)}</span>`;
    }
    if (p && p.pointer) {
      overlayHtml += `<span class="print-pointer-pill">${esc(String(p.pointer).toUpperCase())}</span>`;
    }
    if (p && p.crossed) {
      overlayHtml += `<span class="print-crossed-mark" aria-label="Not / excluded">&#10005;</span>`;
    }

    const media = p && p.src
      ? `<img src="${esc(p.src)}" alt="${esc(p.alt || item.label || '')}" style="object-position:${esc(p.pos || '50% 50%')};">`
      : `<div class="print-thumb-fallback">${esc((item && item.label) || '')}</div>`;

    const cap = item && item.label
      ? `<div class="print-thumb-cap">${esc(item.label)}</div>`
      : '';

    return `<div class="print-thumb-card${p && p.crossed ? ' is-crossed' : ''}">
      <div class="print-thumb-frame">${media}${overlayHtml}</div>
      ${cap}
    </div>`;
  }

  function renderOnScreenCell(sp) {
    let html = `<div class="print-slide-head-row">
      <span class="print-slide-head"><span class="print-bullet" aria-hidden="true">&#9632;</span>Slide ${sp.slideNum} &middot; ${esc(sp.beat)}</span>
      <span class="print-layout-badge">${esc(sp.layoutLabel)}</span>
    </div>`;

    if (sp.titleLine) {
      html += `<div class="print-screen-title">${esc(sp.titleLine)}</div>`;
    }
    if (sp.subline) {
      html += `<div class="print-screen-sub">${esc(sp.subline)}</div>`;
    }

    if (sp.compound) {
      html += `<div class="print-compound-eq">
        <div class="print-comp-slot">${renderThumbHtml(sp.compound.left)}</div>
        <span class="print-comp-op">+</span>
        <div class="print-comp-slot">${renderThumbHtml(sp.compound.right)}</div>
        <span class="print-comp-op">=</span>
        <div class="print-comp-slot is-result">${renderThumbHtml(sp.compound.result)}</div>
      </div>
      <div class="print-comp-note">Shows <strong>?</strong> until you tap or press <kbd>R</kbd></div>`;
    } else if (sp.matrix && sp.matrix.rows.length) {
      html += `<table class="print-matrix">`;
      if (sp.matrix.headers && sp.matrix.headers.length) {
        html += `<thead><tr>${sp.matrix.headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>`;
      }
      html += `<tbody>${sp.matrix.rows.map(r => `<tr>${r.map(c => `<td>${esc(c.text || c.alt)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    } else if (sp.type === 'storybook') {
      if (sp.thumbs.length) {
        html += `<div class="print-thumb-grid is-single">${renderThumbHtml(sp.thumbs[0])}</div>`;
      }
      if (sp.storyLines.length) {
        html += `<ol class="print-story-lines">${sp.storyLines.map(ln => `<li>${esc(ln)}</li>`).join('')}</ol>`;
      }
    } else if (sp.thumbs.length) {
      const count = sp.thumbs.length;
      const cls = (count === 1 && sp.thumbs[0].wide)
        ? 'is-single'
        : (count <= 4 ? 'cols-2' : (count <= 9 ? 'cols-3' : 'cols-4'));
      html += `<div class="print-thumb-grid ${cls}">${sp.thumbs.map(renderThumbHtml).join('')}</div>`;
    }

    if (sp.sounds && sp.sounds.length) {
      html += `<div class="print-sound-strip">${sp.sounds.map(s => `<span class="print-sound-chip">&#128266; Sound [S]: ${esc(s.label)}</span>`).join(' ')}</div>`;
    }
    return html;
  }

  function buildLessonHtml(lesson, profile) {
    const plan = extractLessonPlan(lesson, profile);
    const brand = EFZ.BRAND || {};
    const logoSrc = brand.logoSrc || '../brand/dialogue-logo.png';
    const program = brand.program || 'Dialogue Professional Skills Development Program (PSDP)';
    const address = brand.address || 'Ward No. 26, Rajshahi City Corporation, Rajshahi, Bangladesh';
    const email = brand.email || 'bd.dialogue@simbd.org';
    const web = brand.web || 'dialogue-bd.com';

    let html = `<article class="print-lesson" data-lesson-id="${esc(plan.lessonId)}">`;
    html += `<div class="print-running-header">
      <span>${esc(brand.fullName || 'Dialogue — English & Skills Center')} &middot; Easy English: Foundations</span>
      <span>Lesson ${plan.playlistIndex} of 43 &middot; Simultaneous Teaching Script</span>
    </div>`;

    html += `<header class="print-header print-masthead">
      <div class="print-masthead-left">
        <div class="print-logo-box"><img class="print-logo" src="${esc(logoSrc)}" alt="Dialogue — English &amp; Skills Center"></div>
        <div>
          <div class="print-kicker">Dialogue &middot; Easy English: Foundations &middot; Comprehension Led Visual Script</div>
          <h1>${esc(plan.lessonId.replace('.', '·'))}: ${esc(plan.title)}</h1>
          <div class="print-subline">Unit ${plan.unit} &middot; Playlist #${plan.playlistIndex} (${esc(plan.duration)}) &middot; Zero-Bag Classroom Plan</div>
        </div>
      </div>
      <div class="print-word-badge"><strong>${plan.knownCount}</strong><span>cumulative words</span></div>
    </header>`;

    html += `<div class="print-fact-panel print-meta-grid">
      <div><strong>Pocket / Classroom Props:</strong><br>${esc(plan.props.join(' · '))}</div>
      <div><strong>New Words (${plan.newWords.length}):</strong><br>${esc(plan.newWords.length ? plan.newWords.join(', ') : 'Cumulative story reading review')}</div>
      <div class="print-shortcuts-note"><strong>Stage Controls:</strong> Next Slide <kbd>Space</kbd>/<kbd>&rarr;</kbd> &middot; Spotlight <kbd>1</kbd>–<kbd>9</kbd> &middot; Compound <kbd>R</kbd> &middot; Sound <kbd>S</kbd> &middot; Words <kbd>C</kbd> &middot; Pause <kbd>B</kbd></div>
    </div>`;

    html += `<div class="print-script-table" role="table" aria-label="Simultaneous teaching script for ${esc(plan.lessonId)}">`;
    html += `<div class="print-table-head" role="row">
      <div role="columnheader">On Screen (Slide Visuals &amp; Sound)</div>
      <div role="columnheader">Say (Spoken Script)</div>
      <div role="columnheader">Do (TPR Gesture &amp; Check)</div>
    </div>`;

    plan.slides.forEach(sp => {
      html += `<div class="print-slide-row" role="row">
        <div class="print-col-screen" role="cell">${renderOnScreenCell(sp)}</div>
        <div class="print-col-say" role="cell">
          <p class="print-say-text">${formatSpokenHtml(sp.script)}</p>
          ${sp.sayAlt ? `<div class="print-say-extra"><strong>Slide text:</strong> ${esc(sp.sayAlt)}</div>` : ''}
        </div>
        <div class="print-col-do" role="cell">
          ${sp.tpr ? `<div class="print-do-block"><span class="print-do-label">Do (TPR)</span><p>${esc(sp.tpr)}</p></div>` : ''}
          ${sp.gesture ? `<div class="print-do-block"><span class="print-do-label">Action Key</span><p>${esc(sp.gesture)}</p></div>` : ''}
          ${sp.check ? `<div class="print-do-block is-check"><span class="print-do-label">Check</span><p>${esc(sp.check)}</p></div>` : ''}
          ${sp.controls ? `<div class="print-do-controls"><span>${esc(sp.controls)}</span></div>` : ''}
        </div>
      </div>`;
    });

    html += `</div>`;

    html += `<footer class="print-footer">
      <div><strong>${esc(program)}</strong> &middot; ${esc(address)}</div>
      <div>${esc(email)} &middot; ${esc(web)} &middot; Adapted from the English with Beth <a href="https://www.youtube.com/@AmericanEnglishwithBeth" target="_blank" rel="noopener">YouTube channel</a></div>
    </footer>`;

    html += `</article>`;
    return html;
  }

  // ── Interactive Preview Modal + Direct PDF Export Controller ──────────────
  let activeProfile = { name: 'Teacher', gender: 'woman' };
  let activeScope = 'lesson:L01';
  let activeLessons = [];
  let scopePopulated = false;
  let lastPdfUrl = null;
  let els = null;

  function getEls() {
    if (!els) {
      els = {
        modal: document.getElementById('plan-modal'),
        scopeSelect: document.getElementById('plan-scope-select'),
        btnDownloadPdf: document.getElementById('btn-plan-download-pdf'),
        btnPrint: document.getElementById('btn-plan-print'),
        btnClose: document.getElementById('btn-close-plan'),
        statusBar: document.getElementById('plan-status'),
        previewBody: document.getElementById('plan-preview-body'),
        printRoot: document.getElementById('print-root')
      };
    }
    return els;
  }

  function populateScopeOptions() {
    const dom = getEls();
    if (!dom.scopeSelect || !EFZ.UNITS || !EFZ.LESSONS) return;
    const interp = (EFZ.RENDER && EFZ.RENDER.interp) ? EFZ.RENDER.interp : s => String(s || '');
    dom.scopeSelect.innerHTML = '';

    const gUnits = document.createElement('optgroup');
    gUnits.label = 'Units & Curriculum';
    const optAll = document.createElement('option');
    optAll.value = 'all';
    optAll.textContent = `All ${EFZ.LESSONS.length} Lessons (Complete Book)`;
    gUnits.appendChild(optAll);

    EFZ.UNITS.forEach(u => {
      const opt = document.createElement('option');
      opt.value = `unit:${u.id}`;
      opt.textContent = `Unit ${u.id}: ${u.title} (${u.lessonIds.length} lessons)`;
      gUnits.appendChild(opt);
    });
    dom.scopeSelect.appendChild(gUnits);

    const gLessons = document.createElement('optgroup');
    gLessons.label = 'Single Lessons';
    EFZ.LESSONS.forEach(l => {
      const opt = document.createElement('option');
      opt.value = `lesson:${l.id}`;
      opt.textContent = `${l.id} (#${l.playlistIndex}) — ${interp(l.title, activeProfile)}`;
      gLessons.appendChild(opt);
    });
    dom.scopeSelect.appendChild(gLessons);
    scopePopulated = true;
  }

  function resolveScope(scope) {
    if (scope === 'all') {
      return { lessons: EFZ.LESSONS.slice(), filename: 'Dialogue-English-Foundations-All-43-Lessons.pdf' };
    }
    if (scope.startsWith('unit:')) {
      const uid = Number(scope.slice(5));
      const unit = (EFZ.UNITS || []).find(u => u.id === uid) || EFZ.UNITS[0];
      const lessons = (unit.lessonIds || []).map(id => EFZ.getLesson(id)).filter(Boolean);
      return { lessons, filename: `Dialogue-English-Foundations-Unit-${unit.id}-Lesson-Plans.pdf` };
    }
    const lid = scope.startsWith('lesson:') ? scope.slice(7) : scope;
    const lesson = EFZ.getLesson ? EFZ.getLesson(lid) : EFZ.LESSONS[0];
    return { lessons: lesson ? [lesson] : [], filename: `Dialogue-English-Foundations-${(lesson && lesson.id) || 'Lesson'}-Lesson-Plan.pdf` };
  }

  function setStatus(htmlOrText, isHtml) {
    const dom = getEls();
    if (!dom.statusBar) return;
    if (!htmlOrText) {
      dom.statusBar.hidden = true;
      dom.statusBar.innerHTML = '';
      return;
    }
    dom.statusBar.hidden = false;
    if (isHtml) dom.statusBar.innerHTML = htmlOrText;
    else dom.statusBar.textContent = htmlOrText;
  }

  function revokePdfUrl() {
    if (lastPdfUrl) {
      try { URL.revokeObjectURL(lastPdfUrl); } catch (_) {}
      lastPdfUrl = null;
    }
  }

  function renderScope(scope) {
    const dom = getEls();
    activeScope = scope;
    const resolved = resolveScope(scope);
    activeLessons = resolved.lessons;
    const html = activeLessons.map(l => buildLessonHtml(l, activeProfile)).join('\n');
    if (dom.previewBody) {
      dom.previewBody.innerHTML = html;
      dom.previewBody.scrollTop = 0;
    }
    if (dom.printRoot) {
      dom.printRoot.innerHTML = html;
    }
    if (dom.scopeSelect && dom.scopeSelect.value !== scope) {
      dom.scopeSelect.value = scope;
    }
    revokePdfUrl();
    setStatus('');
  }

  function waitForImagesReady(container, timeoutMs) {
    if (!container) return Promise.resolve();
    const imgs = [...container.querySelectorAll('img')];
    if (!imgs.length) return Promise.resolve();
    const waitOne = img => {
      if (img.complete && img.naturalWidth > 0) {
        return typeof img.decode === 'function' ? img.decode().catch(() => {}) : Promise.resolve();
      }
      return new Promise(res => {
        const done = () => res();
        img.addEventListener('load', done, { once: true });
        img.addEventListener('error', done, { once: true });
      });
    };
    const timeout = new Promise(res => setTimeout(res, timeoutMs || 2500));
    return Promise.race([Promise.all(imgs.map(waitOne)), timeout]);
  }

  async function handlePrintClick() {
    const dom = getEls();
    setStatus('Preparing visual images for print...');
    await waitForImagesReady(dom.printRoot, 2500);
    setStatus('');

    let beforePrintFired = false;
    const onBeforePrint = () => { beforePrintFired = true; };
    global.addEventListener('beforeprint', onBeforePrint, { once: true });

    try {
      global.print();
    } catch (_) {}

    setTimeout(() => {
      global.removeEventListener('beforeprint', onBeforePrint);
      if (!beforePrintFired && dom.modal && !dom.modal.hidden) {
        setStatus(
          'Browser print dialog was blocked here (common in embedded previews) — click <strong>Download PDF</strong> to save the full visual script.',
          true
        );
      }
    }, 120);
  }

  async function handleDownloadPdfClick() {
    const dom = getEls();
    if (!EFZ.PDF || !EFZ.PDF.downloadLessonsPdf) {
      setStatus('PDF exporter module is still loading. Try Print / Save PDF instead.');
      return;
    }
    if (dom.btnDownloadPdf) dom.btnDownloadPdf.disabled = true;
    revokePdfUrl();
    try {
      const resolved = resolveScope(activeScope);
      const res = await EFZ.PDF.downloadLessonsPdf(
        resolved.lessons,
        activeProfile,
        resolved.filename,
        msg => setStatus(msg)
      );
      lastPdfUrl = res.url;
      const kb = Math.max(1, Math.round(res.blob.size / 1024));
      setStatus(
        `PDF ready: <strong>${esc(res.filename)}</strong> (${kb} KB) &mdash; <a href="${esc(res.url)}" download="${esc(res.filename)}" target="_blank" rel="noopener">Save / Open PDF</a>`,
        true
      );
    } catch (err) {
      setStatus(`Could not build PDF: ${esc(err && err.message ? err.message : String(err))}`);
    } finally {
      if (dom.btnDownloadPdf) dom.btnDownloadPdf.disabled = false;
    }
  }

  function openScope(scope, profile) {
    if (profile) activeProfile = profile;
    const dom = getEls();
    populateScopeOptions();
    renderScope(scope);
    if (dom.modal) {
      dom.modal.hidden = false;
      if (dom.btnDownloadPdf) dom.btnDownloadPdf.focus();
    } else if (dom.printRoot) {
      global.print();
    }
  }

  function closeModal() {
    const dom = getEls();
    if (dom.modal) dom.modal.hidden = true;
    revokePdfUrl();
    setStatus('');
  }

  function isOpen() {
    const dom = getEls();
    return Boolean(dom.modal && !dom.modal.hidden);
  }

  function initControls() {
    const dom = getEls();
    if (!dom.modal) return;
    populateScopeOptions();
    if (dom.scopeSelect) {
      dom.scopeSelect.addEventListener('change', () => renderScope(dom.scopeSelect.value));
    }
    if (dom.btnPrint) {
      dom.btnPrint.addEventListener('click', handlePrintClick);
    }
    if (dom.btnDownloadPdf) {
      dom.btnDownloadPdf.addEventListener('click', handleDownloadPdfClick);
    }
    if (dom.btnClose) {
      dom.btnClose.addEventListener('click', closeModal);
    }
    dom.modal.addEventListener('click', e => {
      if (e.target === dom.modal) closeModal();
    });
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initControls);
    } else {
      initControls();
    }
  }

  EFZ.PRINT = {
    extractSlidePlan,
    extractLessonPlan,
    buildLessonHtml,
    openLesson: (lesson, profile) => openScope(`lesson:${(lesson && lesson.id) || 'L01'}`, profile),
    openUnit: (unit, profile) => openScope(`unit:${(unit && unit.id) || 1}`, profile),
    openAll: profile => openScope('all', profile),
    printLesson: (lesson, profile) => openScope(`lesson:${(lesson && lesson.id) || 'L01'}`, profile),
    printUnit: (unit, profile) => openScope(`unit:${(unit && unit.id) || 1}`, profile),
    closeModal,
    isOpen
  };
})(window);
