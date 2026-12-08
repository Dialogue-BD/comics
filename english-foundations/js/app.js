(function (global) {
  'use strict';
  const EFZ = global.EFZ = global.EFZ || {};

  const STORAGE_KEYS = {
    PROFILE: 'efz_profile_v1',
    DONE: 'efz_done_v1',
    LAST: 'efz_last_v1',
    SYNC: 'efz_stage_sync_v1',
    SCRIPT_SIZE: 'efz_script_large_v1',
    VIDEO: 'efz_video_on_v1',
    APP_MODE: 'efz_app_mode_v1',
    STUDENT: 'efz_student_v1'
  };

  function safeGet(key, fallback) {
    try {
      const raw = global.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function safeSet(key, val) {
    try {
      global.localStorage.setItem(key, JSON.stringify(val));
    } catch (_) { /* ignore storage restrictions */ }
  }

  let params;
  try {
    params = new URLSearchParams(global.location && global.location.search ? global.location.search : '');
  } catch (_) {
    params = new URLSearchParams('');
  }
  const rawModeParam = params.get('mode');
  const IS_STAGE_MODE = rawModeParam === 'stage';
  const storedMode = safeGet(STORAGE_KEYS.APP_MODE, 'student');
  const initialAppMode = IS_STAGE_MODE
    ? 'teacher'
    : (rawModeParam === 'teacher'
      ? 'teacher'
      : (rawModeParam === 'student' ? 'student' : (storedMode === 'teacher' ? 'teacher' : 'student')));

  function loadStudentState() {
    const raw = safeGet(STORAGE_KEYS.STUDENT, null) || {};
    return {
      name: typeof raw.name === 'string' ? raw.name : '',
      done: Array.isArray(raw.done) ? raw.done.slice() : [],
      scores: raw.scores && typeof raw.scores === 'object' ? { ...raw.scores } : {},
      streakDays: Math.max(1, parseInt(raw.streakDays || '1', 10) || 1),
      lastDate: raw.lastDate || null,
      lastLessonId: raw.lastLessonId || null,
      lastSlideIdx: Math.max(0, parseInt(raw.lastSlideIdx || '0', 10) || 0)
    };
  }

  const state = {
    appMode: initialAppMode,
    view: IS_STAGE_MODE || params.get('lesson') ? 'workspace' : 'hub',
    lessonId: params.get('lesson') || 'L01',
    slideIdx: Math.max(0, parseInt(params.get('slide') || '0', 10) || 0),
    captions: false,
    drawerOpen: true,
    revealed: false,
    highlighted: [],
    activeLine: 0,
    quiz: null,
    soundOn: true,
    videoOn: safeGet(STORAGE_KEYS.VIDEO, true) !== false,
    searchQuery: '',
    unitFilter: 'all',
    zoomPhoto: null,
    activeReel: null,
    reelShotIdx: -1,
    blackout: false,
    scriptLarge: Boolean(safeGet(STORAGE_KEYS.SCRIPT_SIZE, false)),
    completedSplash: false,
    timerRunning: false,
    timerSeconds: 0,
    timerInterval: null,
    timerUserTouched: false,
    profile: safeGet(STORAGE_KEYS.PROFILE, { name: 'Teacher', gender: 'woman' }),
    done: new Set(safeGet(STORAGE_KEYS.DONE, [])),
    student: loadStudentState(),
    stageWin: null
  };

  function getActiveProfile() {
    if (state.appMode === 'student' && !IS_STAGE_MODE) {
      return (EFZ.COACH && EFZ.COACH.STUDENT_PROFILE) || { name: 'Maya', gender: 'woman' };
    }
    return state.profile;
  }

  function saveStudentState() {
    safeSet(STORAGE_KEYS.STUDENT, state.student);
  }

  function recordStudentScore(lessonId, hits, total) {
    if (!lessonId || !total) return;
    const prev = state.student.scores[lessonId];
    const pct = hits / total;
    if (!prev || pct >= (prev.hits / Math.max(1, prev.total))) {
      state.student.scores[lessonId] = { hits, total };
      saveStudentState();
    }
  }

  function recordStudentCompletion(lessonId) {
    if (!state.student.done.includes(lessonId)) {
      state.student.done.push(lessonId);
    }
    const today = new Date().toISOString().slice(0, 10);
    if (!state.student.lastDate) {
      state.student.streakDays = Math.max(1, state.student.streakDays || 1);
    } else if (state.student.lastDate !== today) {
      const prevMs = Date.parse(state.student.lastDate + 'T00:00:00Z');
      const nowMs = Date.parse(today + 'T00:00:00Z');
      const diffDays = Math.round((nowMs - prevMs) / 86400000);
      state.student.streakDays = diffDays === 1 ? (state.student.streakDays || 1) + 1 : 1;
    }
    state.student.lastDate = today;
    saveStudentState();
  }

  // ── Web Audio Gentle Classroom Chime ──────────────────────────────────────
  let audioCtx = null;
  function playChime(freqA, freqB) {
    if (!state.soundOn || IS_STAGE_MODE) return;
    try {
      const Ctx = global.AudioContext || global.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      [[freqA || 523.25, 0], [freqB || 659.25, 0.08]].forEach(([freq, delay]) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + delay);
        gain.gain.setValueAtTime(0.001, now + delay);
        gain.gain.exponentialRampToValueAtTime(0.08, now + delay + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.22);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + delay);
        osc.stop(now + delay + 0.24);
      });
    } catch (_) { /* ignore audio errors in headless environments */ }
  }

  // ── Dual-Screen Projector Sync ────────────────────────────────────────────
  let bc = null;
  try {
    if (typeof BroadcastChannel !== 'undefined') {
      bc = new BroadcastChannel('efz-stage-sync');
    }
  } catch (_) { bc = null; }

  function buildSyncPayload() {
    return {
      type: 'EFZ_SYNC_STATE',
      ts: Date.now(),
      lessonId: state.lessonId,
      slideIdx: state.slideIdx,
      captions: state.captions,
      revealed: state.revealed,
      highlighted: state.highlighted,
      activeLine: state.activeLine,
      zoomPhoto: state.zoomPhoto,
      activeReel: state.activeReel,
      reelShotIdx: state.reelShotIdx,
      videoOn: state.videoOn,
      blackout: state.blackout,
      completedSplash: state.completedSplash,
      profile: state.profile
    };
  }

  function pushSyncToStage() {
    if (IS_STAGE_MODE) return;
    const payload = buildSyncPayload();
    if (bc) {
      try { bc.postMessage(payload); } catch (_) { /* noop */ }
    }
    if (state.stageWin && !state.stageWin.closed) {
      try { state.stageWin.postMessage(payload, '*'); } catch (_) { /* noop */ }
    }
    safeSet(STORAGE_KEYS.SYNC, payload);
    updatePresenterBanner();
  }

  function applyRemoteState(msg) {
    if (!msg || msg.type !== 'EFZ_SYNC_STATE') return;
    state.lessonId = msg.lessonId || state.lessonId;
    state.slideIdx = typeof msg.slideIdx === 'number' ? msg.slideIdx : state.slideIdx;
    state.captions = Boolean(msg.captions);
    state.revealed = Boolean(msg.revealed);
    state.highlighted = Array.isArray(msg.highlighted) ? msg.highlighted : [];
    state.activeLine = typeof msg.activeLine === 'number' ? msg.activeLine : 0;
    state.zoomPhoto = msg.zoomPhoto || null;
    state.activeReel = msg.activeReel || null;
    state.reelShotIdx = typeof msg.reelShotIdx === 'number' ? msg.reelShotIdx : -1;
    if (typeof msg.videoOn === 'boolean') state.videoOn = msg.videoOn;
    state.blackout = Boolean(msg.blackout);
    state.completedSplash = Boolean(msg.completedSplash);
    if (msg.profile) state.profile = msg.profile;
    renderStageOnly();
    renderZoomOverlay();
    renderReelOverlay();
  }

  if (bc) {
    bc.onmessage = e => {
      if (IS_STAGE_MODE && e.data && e.data.type === 'EFZ_SYNC_STATE') {
        applyRemoteState(e.data);
      } else if (!IS_STAGE_MODE && e.data && e.data.type === 'EFZ_STAGE_READY') {
        pushSyncToStage();
      }
    };
  }

  global.addEventListener('message', e => {
    if (IS_STAGE_MODE && e.data && e.data.type === 'EFZ_SYNC_STATE') {
      applyRemoteState(e.data);
    } else if (!IS_STAGE_MODE && e.data && e.data.type === 'EFZ_STAGE_READY') {
      pushSyncToStage();
    }
  });

  global.addEventListener('storage', e => {
    if (IS_STAGE_MODE && e.key === STORAGE_KEYS.SYNC && e.newValue) {
      try { applyRemoteState(JSON.parse(e.newValue)); } catch (_) { /* noop */ }
    }
  });

  function updatePresenterBanner() {
    const banner = document.getElementById('presenter-status-banner');
    const openBtn = document.getElementById('btn-open-projector');
    const isConnected = Boolean(state.stageWin && !state.stageWin.closed);
    if (banner) banner.hidden = !isConnected;
    if (openBtn) {
      openBtn.textContent = isConnected ? 'Projector Live ✓' : 'Projector (P)';
      openBtn.setAttribute('aria-pressed', String(isConnected));
    }
  }

  // ── DOM References ────────────────────────────────────────────────────────
  let els = {};
  function collectEls() {
    els = {
      hubView: document.getElementById('hub-view'),
      workspaceView: document.getElementById('workspace-view'),
      headerTitle: document.getElementById('header-title'),
      headerSub: document.getElementById('header-sub'),
      modeSwitcher: document.getElementById('mode-switcher'),
      btnModeStudent: document.getElementById('btn-mode-student'),
      btnModeTeacher: document.getElementById('btn-mode-teacher'),
      studentHero: document.getElementById('student-hero'),
      teacherHero: document.getElementById('teacher-hero'),
      studentStatWords: document.getElementById('student-stat-words'),
      studentStatDone: document.getElementById('student-stat-done'),
      studentStatStreak: document.getElementById('student-stat-streak'),
      studentProgressFill: document.getElementById('student-progress-fill'),
      studentProgressText: document.getElementById('student-progress-text'),
      inputStudentName: document.getElementById('input-student-name'),
      selectStudentSpeed: document.getElementById('select-student-speed'),
      btnStudentStart: document.getElementById('btn-student-start'),
      btnStudentResume: document.getElementById('btn-student-resume'),
      studentResumeLabel: document.getElementById('student-resume-label'),
      btnOpenStudentGuide: document.getElementById('btn-open-student-guide'),
      studentGuideModal: document.getElementById('student-guide-modal'),
      btnCloseStudentGuide: document.getElementById('btn-close-student-guide'),
      studentGuideBrand: document.getElementById('student-guide-brand'),
      btnHubHome: document.getElementById('btn-hub-home'),
      btnHubPlans: document.getElementById('btn-hub-plans'),
      btnCaptions: document.getElementById('btn-toggle-captions'),
      btnDrawer: document.getElementById('btn-toggle-drawer'),
      btnProjector: document.getElementById('btn-open-projector'),
      moreMenuWrap: document.getElementById('more-menu-wrap'),
      btnMoreMenu: document.getElementById('btn-more-menu'),
      moreMenuPanel: document.getElementById('more-menu-panel'),
      btnBlackoutMenu: document.getElementById('btn-blackout-menu'),
      btnToggleVideo: document.getElementById('btn-toggle-video'),
      btnFullscreen: document.getElementById('btn-fullscreen'),
      btnPrintLesson: document.getElementById('btn-print-lesson'),
      btnOpenGuideMenu: document.getElementById('btn-open-guide-menu'),
      statDone: document.getElementById('stat-done'),
      statLessons: document.getElementById('stat-lessons'),
      statWords: document.getElementById('stat-words'),
      hubProgressFill: document.getElementById('hub-progress-fill'),
      hubProgressText: document.getElementById('hub-progress-text'),
      inputName: document.getElementById('input-teacher-name'),
      selectGender: document.getElementById('select-teacher-gender'),
      btnStartL1: document.getElementById('btn-start-lesson1'),
      btnResume: document.getElementById('btn-resume-lesson'),
      resumeLabel: document.getElementById('resume-label'),
      castStrip: document.getElementById('cast-strip'),
      unitFilterBar: document.getElementById('unit-filter-bar'),
      inputSearch: document.getElementById('input-hub-search'),
      unitsContainer: document.getElementById('units-container'),
      stageControls: document.querySelector('.stage-controls'),
      studentLessonProgress: document.getElementById('student-lesson-progress'),
      studentLessonFill: document.getElementById('student-lesson-fill'),
      studentStepLabel: document.getElementById('student-step-label'),
      studentQuizBadge: document.getElementById('student-quiz-badge'),
      studentCoachBar: document.getElementById('student-coach-bar'),
      coachAvatarWrap: document.getElementById('coach-avatar-wrap'),
      coachAvatarSlot: document.getElementById('coach-avatar-slot'),
      coachStatusTag: document.getElementById('coach-status-tag'),
      coachVoicePill: document.getElementById('coach-voice-pill'),
      coachQuizDots: document.getElementById('coach-quiz-dots'),
      btnCoachHint: document.getElementById('btn-coach-hint'),
      coachSpeechText: document.getElementById('coach-speech-text'),
      btnCoachPlay: document.getElementById('btn-coach-play'),
      btnCoachReplay: document.getElementById('btn-coach-replay'),
      btnCoachSpeed: document.getElementById('btn-coach-speed'),
      btnCoachReel: document.getElementById('btn-coach-reel'),
      btnCoachQuiz: document.getElementById('btn-coach-quiz'),
      btnStudentPrev: document.getElementById('btn-student-prev'),
      btnStudentNext: document.getElementById('btn-student-next'),
      stageSurface: document.getElementById('stage-surface'),
      stageZoomOverlay: document.getElementById('stage-zoom-overlay'),
      stageReelOverlay: document.getElementById('stage-reel-overlay'),
      stageBlackoutOverlay: document.getElementById('stage-blackout-overlay'),
      teacherDrawer: document.getElementById('teacher-drawer'),
      slideCounter: document.getElementById('slide-counter'),
      slideJumpWrap: document.getElementById('slide-jump-wrap'),
      slideJumpPopover: document.getElementById('slide-jump-popover'),
      slideDots: document.getElementById('slide-dots'),
      btnPrevSlide: document.getElementById('btn-prev-slide'),
      btnNextSlide: document.getElementById('btn-next-slide'),
      btnMarkDone: document.getElementById('btn-mark-done'),
      btnSoundFx: document.getElementById('btn-sound-fx'),
      paceTimerBar: document.getElementById('pace-timer-bar'),
      btnPaceTimer: document.getElementById('btn-pace-timer'),
      paceClock: document.getElementById('pace-clock'),
      paceTarget: document.getElementById('pace-target'),
      btnPaceReset: document.getElementById('btn-pace-reset'),
      btnBlackoutStage: document.getElementById('btn-blackout-stage'),
      btnScriptSize: document.getElementById('btn-script-size'),
      drawerPrepDetails: document.getElementById('drawer-prep-details'),
      drawerPrepSummary: document.getElementById('drawer-prep-summary'),
      drawerScript: document.getElementById('drawer-script'),
      drawerTpr: document.getElementById('drawer-tpr'),
      drawerCheckWrap: document.getElementById('drawer-check-wrap'),
      drawerCheck: document.getElementById('drawer-check'),
      drawerRemoteWrap: document.getElementById('drawer-remote-wrap'),
      drawerRemoteActions: document.getElementById('drawer-remote-actions'),
      drawerProps: document.getElementById('drawer-props'),
      drawerNewWords: document.getElementById('drawer-new-words'),
      drawerKnownWords: document.getElementById('drawer-known-words'),
      newWordCount: document.getElementById('new-word-count'),
      knownWordCount: document.getElementById('known-word-count'),
      knownWordCountSummary: document.getElementById('known-word-count-summary'),
      drawerUpNext: document.getElementById('drawer-up-next'),
      btnPrevLesson: document.getElementById('btn-prev-lesson'),
      btnNextLesson: document.getElementById('btn-next-lesson'),
      guideModal: document.getElementById('guide-modal'),
      btnOpenGuide: document.getElementById('btn-open-guide'),
      btnCloseGuide: document.getElementById('btn-close-guide'),
      logoChip: document.querySelector('.logo-chip')
    };
  }

  // ── Hub Rendering ─────────────────────────────────────────────────────────
  function renderCastStrip() {
    if (!els.castStrip) return; // Tim (Dec 8): the cast isn't shown on the course page
    els.castStrip.innerHTML = '';
    EFZ.CAST.forEach(c => {
      const pill = document.createElement('div');
      pill.className = 'cast-pill';
      pill.title = `${c.name} (${c.role}) — ${c.summary}`;
      const av = document.createElement('div');
      av.className = 'cast-avatar';
      av.appendChild(EFZ.ART.render(c.art, { noSoundBtn: true, noZoomBtn: true, staticOnly: true, noReelBtn: true }));
      const label = document.createElement('span');
      label.textContent = `${c.name} · ${c.role.split('·')[0].trim()}`;
      pill.appendChild(av);
      pill.appendChild(label);
      els.castStrip.appendChild(pill);
    });
  }

  function collectCardThumbs(lessonId) {
    if (!EFZ.MEDIA || !EFZ.MEDIA.resolvePhoto) return [];
    const slides = (EFZ.SLIDES && EFZ.SLIDES[lessonId]) || [];
    const seen = new Set();
    const out = [];
    const pushSpec = spec => {
      if (out.length >= 3 || !spec) return;
      if (typeof spec === 'object' && spec.crossed) return;
      const p = EFZ.MEDIA.resolvePhoto(spec);
      if (!p || !p.photoKey || seen.has(p.photoKey)) return;
      if (p.photoKey.startsWith('hand_')) return;
      seen.add(p.photoKey);
      out.push(p);
    };
    slides.forEach(s => {
      (s.heroArts || []).forEach(pushSpec);
      pushSpec(s.art);
      (s.items || []).forEach(it => it && pushSpec(it.art));
      (s.panels || []).forEach(pa => pa && pushSpec(pa.art));
      pushSpec(s.result);
    });
    return out;
  }

  function renderUnitFilters() {
    if (!els.unitFilterBar) return;
    els.unitFilterBar.innerHTML = '';
    const mkBtn = (id, label) => {
      const b = document.createElement('button');
      b.type = 'button';
      const active = String(state.unitFilter) === String(id);
      b.className = 'unit-filter-pill' + (active ? ' is-active' : '');
      b.dataset.unit = String(id);
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', String(active));
      b.textContent = label;
      b.addEventListener('click', () => {
        state.unitFilter = String(id);
        renderHub();
      });
      return b;
    };
    els.unitFilterBar.appendChild(mkBtn('all', 'All 8 Units'));
    EFZ.UNITS.forEach(u => {
      const suffix = u.mediaStatus === 'photo' ? ' ★' : '';
      els.unitFilterBar.appendChild(mkBtn(u.id, `Unit ${u.id}${suffix}`));
    });
  }

  function formatDurationMMSS(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  }

  function parseTargetSec(durationStr) {
    const m = String(durationStr || '').match(/(\d+)/);
    return m ? parseInt(m[1], 10) * 60 : 0;
  }

  function updateTimerUI() {
    if (els.paceClock) els.paceClock.textContent = formatDurationMMSS(state.timerSeconds);
    if (els.btnPaceTimer) {
      els.btnPaceTimer.classList.toggle('is-running', state.timerRunning);
      els.btnPaceTimer.setAttribute('aria-pressed', String(state.timerRunning));
    }
    if (els.paceTimerBar) {
      const lesson = state.lessonId ? EFZ.getLesson(state.lessonId) : null;
      const targetSec = lesson ? parseTargetSec(lesson.duration) : 0;
      els.paceTimerBar.classList.toggle('is-overtime', targetSec > 0 && state.timerSeconds > targetSec);
    }
  }

  function resetTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
    state.timerRunning = false;
    state.timerSeconds = 0;
    updateTimerUI();
  }

  function toggleTimer() {
    if (state.timerRunning) {
      if (state.timerInterval) {
        clearInterval(state.timerInterval);
        state.timerInterval = null;
      }
      state.timerRunning = false;
    } else {
      state.timerRunning = true;
      state.timerInterval = setInterval(() => {
        state.timerSeconds += 1;
        updateTimerUI();
      }, 1000);
    }
    updateTimerUI();
  }

  function renderHub() {
    const isStudent = state.appMode === 'student';
    const activeProf = getActiveProfile();
    const doneSet = isStudent ? new Set(state.student.done) : state.done;
    const learned = new Set();
    EFZ.LESSONS.forEach(l => {
      if (doneSet.has(l.id)) (l.newWords || []).forEach(w => learned.add(w));
    });
    const doneCount = doneSet.size;
    const pct = Math.round((doneCount / EFZ.LESSONS.length) * 100);
    const nextUpLesson = doneCount > 0 ? EFZ.LESSONS.find(l => !doneSet.has(l.id)) : EFZ.LESSONS[0];

    if (isStudent) {
      if (els.studentStatWords) els.studentStatWords.textContent = String(learned.size);
      if (els.studentStatDone) els.studentStatDone.textContent = String(doneCount);
      if (els.studentStatStreak) els.studentStatStreak.textContent = `Day ${state.student.streakDays || 1}`;
      if (els.studentProgressFill && els.studentProgressText) {
        els.studentProgressFill.style.width = `${pct}%`;
        els.studentProgressText.textContent = doneCount === 0
          ? 'Start with Lesson 1. It takes about 15 minutes.'
          : `${pct}% of the course done. Keep going!`;
        const ring = document.getElementById('student-progress-ring');
        if (ring) ring.style.setProperty('--p', String(pct));
      }
      if (els.inputStudentName && els.inputStudentName.value !== (state.student.name || '')) {
        els.inputStudentName.value = state.student.name || '';
      }
      if (els.selectStudentSpeed && EFZ.COACH) {
        els.selectStudentSpeed.value = String(EFZ.COACH.getState().speed);
      }
      if (els.btnStudentStart) {
        els.btnStudentStart.textContent = nextUpLesson && nextUpLesson.id !== 'L01'
          ? `Next: ${nextUpLesson.id.replace('.', '·')} ${EFZ.RENDER.interp(nextUpLesson.title, activeProf)} →`
          : 'Start Lesson 1 →';
      }
      if (els.btnStudentResume) {
        if (state.student.lastLessonId) {
          const ll = EFZ.getLesson(state.student.lastLessonId);
          els.btnStudentResume.hidden = false;
          if (els.studentResumeLabel) {
            els.studentResumeLabel.textContent = `${ll.id.replace('.', '·')}: ${EFZ.RENDER.interp(ll.title, activeProf)}`;
          }
        } else {
          els.btnStudentResume.hidden = true;
        }
      }
    } else {
      els.statLessons.textContent = String(EFZ.LESSONS.length);
      els.statWords.textContent = String(EFZ.getTotalWordCount());
      els.statDone.textContent = String(doneCount);

      if (els.hubProgressFill && els.hubProgressText) {
        els.hubProgressFill.style.width = `${pct}%`;
        els.hubProgressText.textContent = doneCount === 0
          ? `0 of ${EFZ.LESSONS.length} lessons complete · Ready for Lesson 1`
          : `${doneCount} of ${EFZ.LESSONS.length} lessons complete (${pct}%) · ${learned.size} words taught`;
      }

      const last = safeGet(STORAGE_KEYS.LAST, null);
      if (last && last.lessonId) {
        const l = EFZ.getLesson(last.lessonId);
        els.btnResume.hidden = false;
        els.resumeLabel.textContent = `${l.id.replace('.', '·')}: ${EFZ.RENDER.interp(l.title, activeProf)}`;
      } else {
        els.btnResume.hidden = true;
      }
    }

    const highlightNext = doneCount > 0 ? EFZ.LESSONS.find(l => !doneSet.has(l.id)) : (isStudent ? EFZ.LESSONS[0] : null);

    renderUnitFilters();

    const q = state.searchQuery.trim().toLowerCase();
    els.unitsContainer.innerHTML = '';

    EFZ.UNITS.forEach(unit => {
      if (!q && state.unitFilter !== 'all' && String(unit.id) !== String(state.unitFilter)) {
        return;
      }

      const matchingLessons = unit.lessonIds
        .map(id => EFZ.getLesson(id))
        .filter(l => {
          if (!q) return true;
          const title = EFZ.RENDER.interp(l.title, activeProf).toLowerCase();
          const hay = [
            l.id.toLowerCase(),
            title,
            l.originalTitle.toLowerCase(),
            l.focus.toLowerCase(),
            l.newWords.join(' ').toLowerCase(),
            unit.title.toLowerCase()
          ].join(' ');
          return hay.includes(q);
        });

      if (!matchingLessons.length) return;

      const sec = document.createElement('section');
      sec.className = 'unit-section';

      const head = document.createElement('div');
      head.className = 'unit-head';
      const headLeft = document.createElement('div');
      const isPhotoUnit = unit.mediaStatus === 'photo';
      headLeft.innerHTML = `
        <div class="unit-kicker">Unit ${unit.id} of ${EFZ.UNITS.length} <span class="unit-media-badge ${isPhotoUnit ? 'is-photo' : 'is-draft'}">${isPhotoUnit ? 'Real-world photos · Audio ready' : 'Photo Upgrade Next'}</span></div>
        <h2 class="unit-title">${unit.title}</h2>
        <p class="unit-sub">${unit.subtitle}</p>
      `;
      if (isStudent) {
        const total = unit.lessonIds.length;
        const doneHere = unit.lessonIds.filter(id => doneSet.has(id)).length;
        const up = document.createElement('div');
        up.className = 'sl-unit-progress';
        up.innerHTML = `<span>${doneHere} / ${total} lessons</span><div class="sl-unit-bar"><i style="width:${Math.round(doneHere / total * 100)}%"></i></div>`;
        headLeft.appendChild(up);
      }
      head.appendChild(headLeft);
      if (!isStudent) {
        const printUnitBtn = document.createElement('button');
        printUnitBtn.type = 'button';
        printUnitBtn.className = 'btn btn-light';
        printUnitBtn.textContent = `Unit ${unit.id} Plans (PDF)`;
        printUnitBtn.addEventListener('click', () => EFZ.PRINT.printUnit(unit, state.profile));
        head.appendChild(printUnitBtn);
      }
      sec.appendChild(head);

      const grid = document.createElement('div');
      grid.className = 'lesson-grid';

      matchingLessons.forEach(l => {
        const isDone = doneSet.has(l.id);
        const isNextUp = highlightNext && highlightNext.id === l.id;
        const slides = (EFZ.SLIDES && EFZ.SLIDES[l.id]) || [];
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'lesson-card' + (isDone ? ' is-done' : '') + (isNextUp ? ' is-next-up' : '');
        card.dataset.lessonId = l.id;
        card.addEventListener('click', () => openLesson(l.id, 0));

        const topWrap = document.createElement('div');

        const cardTop = document.createElement('div');
        cardTop.className = 'lesson-card-top';
        const badge = document.createElement('span');
        badge.className = 'lesson-num-badge';
        badge.textContent = `#${l.playlistIndex} · ${l.id.replace('.', '·')}${isDone ? ' ✓' : ''}`;
        cardTop.appendChild(badge);
        if (isNextUp) {
          const nxt = document.createElement('span');
          nxt.className = 'lesson-next-tag';
          nxt.textContent = 'Up Next';
          cardTop.appendChild(nxt);
        }
        const mini = document.createElement('span');
        mini.className = 'lesson-meta-mini';
        mini.textContent = `${l.duration} · ${slides.length} slides`;
        cardTop.appendChild(mini);
        topWrap.appendChild(cardTop);

        if (isPhotoUnit) {
          const thumbs = collectCardThumbs(l.id);
          if (thumbs.length) {
            const strip = document.createElement('div');
            strip.className = 'lesson-card-thumbs';
            thumbs.forEach(tp => {
              const tbox = document.createElement('div');
              tbox.className = 'lesson-card-thumb';
              const im = document.createElement('img');
              im.src = tp.src;
              im.alt = tp.alt || '';
              im.loading = 'eager';
              im.decoding = 'sync';
              if (tp.pos) im.style.objectPosition = tp.pos;
              tbox.appendChild(im);
              strip.appendChild(tbox);
            });
            topWrap.appendChild(strip);
          }
        }

        const titleEl = document.createElement('h3');
        titleEl.className = 'lesson-card-title';
        titleEl.textContent = EFZ.RENDER.interp(l.title, activeProf);
        topWrap.appendChild(titleEl);

        const focusEl = document.createElement('p');
        focusEl.className = 'lesson-card-focus';
        focusEl.textContent = l.focus;
        topWrap.appendChild(focusEl);

        if (!isStudent) {
          const propsArr = (l.props || []).slice(0, 2);
          if (propsArr.length) {
            const propsEl = document.createElement('div');
            propsEl.className = 'lesson-card-props';
            propsEl.textContent = `Pocket props: ${propsArr.join(' · ')}`;
            topWrap.appendChild(propsEl);
          }
        }

        const cumCount = EFZ.getKnownWordsIncluding(l.id).length;
        const wordCountText = l.newWords.length
          ? `+${l.newWords.length} new (${cumCount} total)`
          : `All ${cumCount} words · Finale`;

        const foot = document.createElement('div');
        foot.className = 'lesson-card-foot';
        const wSpan = document.createElement('span');
        wSpan.textContent = wordCountText;
        const openSpan = document.createElement('span');
        if (isStudent && state.student.scores[l.id]) {
          const sc = state.student.scores[l.id];
          const scoreEl = document.createElement('span');
          scoreEl.className = 'student-score-badge';
          scoreEl.textContent = `🎯 ${sc.hits}/${sc.total}`;
          foot.appendChild(scoreEl);
        } else {
          foot.appendChild(wSpan);
        }
        openSpan.textContent = isStudent ? (isDone ? 'Review →' : 'Learn →') : 'Start →';
        foot.appendChild(openSpan);

        card.appendChild(topWrap);
        card.appendChild(foot);
        grid.appendChild(card);
      });

      sec.appendChild(grid);
      els.unitsContainer.appendChild(sec);
    });

    if (!els.unitsContainer.children.length) {
      const empty = document.createElement('div');
      empty.className = 'unit-section';
      empty.innerHTML = '<p style="margin:0;color:var(--muted);">No lessons or vocabulary words matched that search.</p>';
      els.unitsContainer.appendChild(empty);
    }
  }

  // ── Slide & Workspace Rendering ───────────────────────────────────────────
  function getCurrentSlides() {
    return (EFZ.SLIDES && EFZ.SLIDES[state.lessonId]) || [];
  }

  function updateUrl() {
    if (IS_STAGE_MODE) return;
    try {
      const url = new URL(global.location.href);
      if (state.appMode === 'teacher') url.searchParams.set('mode', 'teacher');
      else url.searchParams.delete('mode');

      if (state.view === 'hub') {
        url.searchParams.delete('lesson');
        url.searchParams.delete('slide');
      } else {
        url.searchParams.set('lesson', state.lessonId);
        url.searchParams.set('slide', String(state.slideIdx));
      }
      global.history.replaceState(null, '', url.toString());
    } catch (_) { /* ignore on restricted file:// environments */ }
  }

  function renderFormattedScript(el, text) {
    el.innerHTML = '';
    const str = String(text || '');
    const re = /("[^"]+"|“[^”]+”)/g;
    let last = 0;
    let m;
    while ((m = re.exec(str)) !== null) {
      if (m.index > last) {
        const cue = document.createElement('span');
        cue.className = 'script-cue';
        cue.textContent = str.slice(last, m.index);
        el.appendChild(cue);
      }
      const quote = document.createElement('strong');
      quote.className = 'script-quote';
      quote.textContent = m[0];
      el.appendChild(quote);
      last = re.lastIndex;
    }
    if (last < str.length) {
      const tail = document.createElement('span');
      tail.className = 'script-cue';
      tail.textContent = str.slice(last);
      el.appendChild(tail);
    }
  }

  function renderZoomOverlay() {
    const ov = els.stageZoomOverlay;
    if (!ov) return;
    if (!state.zoomPhoto) {
      ov.hidden = true;
      ov.innerHTML = '';
      return;
    }
    ov.hidden = false;
    ov.innerHTML = '';
    const card = document.createElement('div');
    card.className = 'stage-zoom-card';
    const im = document.createElement('img');
    im.src = state.zoomPhoto.src;
    im.alt = state.zoomPhoto.alt || '';
    if (state.zoomPhoto.pos) im.style.objectPosition = state.zoomPhoto.pos;
    card.appendChild(im);

    if (state.zoomPhoto.video && state.videoOn) {
      const zv = document.createElement('video');
      zv.className = 'stage-zoom-video';
      zv.src = state.zoomPhoto.video;
      zv.poster = state.zoomPhoto.src;
      zv.autoplay = true;
      zv.loop = true;
      zv.muted = true;
      zv.defaultMuted = true;
      zv.playsInline = true;
      zv.preload = 'auto';
      zv.setAttribute('aria-hidden', 'true');
      zv.setAttribute('muted', '');
      zv.setAttribute('playsinline', '');
      zv.setAttribute('autoplay', '');
      zv.setAttribute('loop', '');
      const markPlaying = () => zv.classList.add('is-playing');
      zv.addEventListener('loadeddata', markPlaying, { once: true });
      zv.addEventListener('playing', markPlaying);
      zv.addEventListener('error', () => zv.remove());
      card.appendChild(zv);
      try {
        const p = zv.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      } catch (_) { /* ignore */ }
    }

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'stage-zoom-close';
    closeBtn.setAttribute('aria-label', 'Close zoomed view');
    closeBtn.textContent = '✕ Close (Z)';
    closeBtn.addEventListener('click', e => {
      e.stopPropagation();
      toggleZoom(null);
    });
    card.appendChild(closeBtn);
    ov.appendChild(card);
  }

  function renderReelOverlay() {
    const ov = els.stageReelOverlay;
    if (!ov) return;
    const reels = EFZ.MEDIA && EFZ.MEDIA.REELS ? EFZ.MEDIA.REELS : null;
    const rMeta = (state.activeReel && reels) ? reels[state.activeReel] : null;
    if (!rMeta) {
      ov.hidden = true;
      ov.innerHTML = '';
      return;
    }

    const shots = Array.isArray(rMeta.shots) ? rMeta.shots : [];
    const shotIdx = (typeof state.reelShotIdx === 'number' && state.reelShotIdx >= 0 && state.reelShotIdx < shots.length)
      ? state.reelShotIdx
      : -1;
    const activeShot = shotIdx >= 0 ? shots[shotIdx] : null;

    ov.hidden = false;
    ov.innerHTML = '';
    const card = document.createElement('div');
    card.className = 'stage-reel-card';
    card.addEventListener('click', e => e.stopPropagation());

    const header = document.createElement('div');
    const hideTextOnProjector = IS_STAGE_MODE && !state.captions;
    header.className = 'stage-reel-header' + (hideTextOnProjector ? ' slide-reel-header-hidden' : '');

    const titleWrap = document.createElement('div');
    titleWrap.className = 'stage-reel-title-wrap';
    const kicker = document.createElement('span');
    kicker.className = 'stage-reel-kicker';
    kicker.textContent = `${shots.length} Real-World Examples`;
    titleWrap.appendChild(kicker);

    if (!IS_STAGE_MODE || state.captions) {
      const ttl = document.createElement('h3');
      ttl.className = 'stage-reel-title';
      ttl.textContent = activeShot ? `${rMeta.label} · Example ${shotIdx + 1}` : rMeta.label;
      titleWrap.appendChild(ttl);
    }

    const sub = document.createElement('span');
    sub.className = 'stage-reel-sub';
    sub.textContent = activeShot ? 'Click example again for full reel' : 'Tap any photo to focus · Press E to close';
    titleWrap.appendChild(sub);
    header.appendChild(titleWrap);

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'stage-reel-close';
    closeBtn.setAttribute('aria-label', 'Close more examples');
    closeBtn.textContent = '✕ Close (E)';
    closeBtn.addEventListener('click', e => {
      e.stopPropagation();
      toggleReel(null);
    });
    header.appendChild(closeBtn);
    if (!hideTextOnProjector || !IS_STAGE_MODE) {
      card.appendChild(header);
    }

    const body = document.createElement('div');
    body.className = 'stage-reel-body';

    const hero = document.createElement('div');
    hero.className = 'stage-reel-hero';
    const heroImg = document.createElement('img');
    heroImg.className = 'stage-reel-hero-img';
    heroImg.src = activeShot ? EFZ.MEDIA.getSrc(activeShot.src) : (shots[0] ? EFZ.MEDIA.getSrc(shots[0].src) : '');
    heroImg.alt = activeShot ? (activeShot.alt || rMeta.label) : rMeta.label;
    hero.appendChild(heroImg);

    if (!activeShot && rMeta.video && state.videoOn) {
      const hv = document.createElement('video');
      hv.className = 'stage-reel-hero-vid';
      hv.src = EFZ.MEDIA.getSrc(rMeta.video);
      hv.poster = heroImg.src;
      hv.autoplay = true;
      hv.loop = true;
      hv.muted = true;
      hv.defaultMuted = true;
      hv.playsInline = true;
      hv.preload = 'auto';
      hv.setAttribute('aria-hidden', 'true');
      hv.setAttribute('muted', '');
      hv.setAttribute('playsinline', '');
      hv.setAttribute('autoplay', '');
      hv.setAttribute('loop', '');
      const markPlaying = () => hv.classList.add('is-playing');
      hv.addEventListener('loadeddata', markPlaying, { once: true });
      hv.addEventListener('playing', markPlaying);
      hv.addEventListener('error', () => hv.remove());
      hero.appendChild(hv);
      try {
        const p = hv.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      } catch (_) { /* ignore */ }
    }
    body.appendChild(hero);

    const grid = document.createElement('div');
    grid.className = 'stage-reel-grid';
    shots.forEach((sh, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'stage-reel-shot' + (shotIdx === idx ? ' is-active' : '');
      btn.setAttribute('aria-label', `${rMeta.label} example ${idx + 1}: ${sh.alt || ''}`);
      btn.setAttribute('aria-pressed', String(shotIdx === idx));
      const sim = document.createElement('img');
      sim.src = EFZ.MEDIA.getSrc(sh.src);
      sim.alt = sh.alt || `${rMeta.label} example ${idx + 1}`;
      btn.appendChild(sim);
      const badge = document.createElement('span');
      badge.className = 'stage-reel-shot-badge';
      badge.textContent = String(idx + 1);
      btn.appendChild(badge);
      if (state.captions && sh.caption) {
        const cap = document.createElement('span');
        cap.className = 'stage-reel-shot-cap';
        cap.textContent = sh.caption;
        btn.appendChild(cap);
      }
      btn.addEventListener('click', e => {
        e.stopPropagation();
        setReelShot(idx);
      });
      grid.appendChild(btn);
    });
    body.appendChild(grid);

    card.appendChild(body);
    ov.appendChild(card);
  }

  function renderBlackoutOverlay() {
    const ov = els.stageBlackoutOverlay;
    if (!ov) return;
    ov.hidden = !state.blackout;
    if (els.btnBlackoutStage) {
      els.btnBlackoutStage.setAttribute('aria-pressed', String(state.blackout));
      els.btnBlackoutStage.textContent = state.blackout ? 'Resume (B)' : 'Pause (B)';
    }
    if (els.btnBlackoutMenu) {
      els.btnBlackoutMenu.textContent = state.blackout ? 'Resume Student Screen (B)' : 'Pause Screen / Eyes on Teacher (B)';
    }
  }

  function toggleBlackout(forceVal) {
    state.blackout = typeof forceVal === 'boolean' ? forceVal : !state.blackout;
    renderBlackoutOverlay();
    pushSyncToStage();
  }

  function toggleZoom(photo) {
    if (!photo || (state.zoomPhoto && state.zoomPhoto.src === photo.src)) {
      state.zoomPhoto = null;
    } else {
      state.activeReel = null;
      state.reelShotIdx = -1;
      state.zoomPhoto = {
        src: photo.src,
        video: photo.video || null,
        alt: photo.alt || '',
        pos: photo.pos || '50% 50%'
      };
    }
    renderReelOverlay();
    renderZoomOverlay();
    pushSyncToStage();
  }

  function toggleReel(reelKey) {
    if (!reelKey || state.activeReel === reelKey) {
      state.activeReel = null;
      state.reelShotIdx = -1;
    } else {
      state.zoomPhoto = null;
      state.activeReel = reelKey;
      state.reelShotIdx = -1;
    }
    renderZoomOverlay();
    renderReelOverlay();
    if (!IS_STAGE_MODE && state.view === 'workspace') {
      const sl = getCurrentSlides()[state.slideIdx];
      if (sl) renderRemoteButtons(sl);
    }
    pushSyncToStage();
  }

  function setReelShot(idx) {
    if (!state.activeReel) return;
    state.reelShotIdx = state.reelShotIdx === idx ? -1 : idx;
    renderReelOverlay();
    pushSyncToStage();
  }

  function toggleVideo() {
    state.videoOn = !state.videoOn;
    safeSet(STORAGE_KEYS.VIDEO, state.videoOn);
    if (els.btnToggleVideo) {
      els.btnToggleVideo.setAttribute('aria-pressed', String(state.videoOn));
      els.btnToggleVideo.textContent = state.videoOn ? 'Video Clips: On (V)' : 'Video Clips: Off (V)';
    }
    if (state.view === 'workspace') {
      renderWorkspace();
    } else {
      pushSyncToStage();
    }
  }

  function findPrimarySlideReel(slide) {
    if (!slide || !EFZ.MEDIA || !EFZ.MEDIA.resolvePhoto) return null;
    const list = slide.items || slide.panels;
    if (list && state.highlighted.length) {
      const hi = list[state.highlighted[0]];
      const resolved = hi && EFZ.MEDIA.resolvePhoto(hi.art || hi);
      if (resolved && resolved.reelKey) return resolved.reelKey;
    }
    if (EFZ.MEDIA.collectSlideReels) {
      const reels = EFZ.MEDIA.collectSlideReels(slide);
      if (reels && reels.length) return reels[0].reelKey;
    }
    return null;
  }

  function findPrimarySlidePhoto(slide) {
    if (!slide || !EFZ.MEDIA || !EFZ.MEDIA.resolvePhoto) return null;
    const list = slide.items || slide.panels;
    if (list && state.highlighted.length) {
      const hi = list[state.highlighted[0]];
      const resolved = hi && EFZ.MEDIA.resolvePhoto(hi.art || hi);
      if (resolved) return resolved;
    }
    const candidates = [
      slide.art,
      slide.result,
      ...(slide.items || []).map(x => x && x.art),
      ...(slide.panels || []).map(x => x && x.art),
      ...(slide.heroArts || []),
      slide.left,
      slide.right
    ];
    for (const c of candidates) {
      const r = EFZ.MEDIA.resolvePhoto(c);
      if (r) return r;
    }
    return null;
  }

  let renderedStageKey = '';
  const preloadedUrls = new Set();

  function preloadSlideMedia(slide) {
    if (!slide || !EFZ.MEDIA || !EFZ.MEDIA.resolvePhoto) return;
    const specs = [];
    if (slide.art) specs.push(slide.art);
    if (slide.left) specs.push(slide.left);
    if (slide.right) specs.push(slide.right);
    if (slide.result) specs.push(slide.result);
    (slide.heroArts || []).forEach(a => specs.push(a));
    (slide.items || []).forEach(it => it && it.art && specs.push(it.art));
    (slide.panels || []).forEach(p => p && p.art && specs.push(p.art));
    (slide.rows || []).forEach(r => {
      if (Array.isArray(r)) r.forEach(c => c && c.art && specs.push(c.art));
    });
    specs.forEach(spec => {
      const resolved = EFZ.MEDIA.resolvePhoto(spec);
      const url = resolved && resolved.src ? String(resolved.src) : '';
      if (!url || url.startsWith('data:') || preloadedUrls.has(url)) return;
      preloadedUrls.add(url);
      if (typeof global.Image === 'function') {
        const pre = new global.Image();
        pre.src = url;
      }
    });
  }

  function renderStageOnly() {
    const lesson = EFZ.getLesson(state.lessonId);
    const slides = getCurrentSlides();
    if (!slides.length) return;
    if (state.slideIdx >= slides.length) state.slideIdx = slides.length - 1;
    if (state.slideIdx < 0) state.slideIdx = 0;

    const isStudent = state.appMode === 'student' && !IS_STAGE_MODE;
    const activeProf = getActiveProfile();
    const slide = slides[state.slideIdx];
    const stageKey = [
      lesson.id,
      state.slideIdx,
      state.completedSplash ? 1 : 0,
      state.captions ? 1 : 0,
      state.revealed ? 1 : 0,
      state.videoOn ? 1 : 0,
      state.appMode,
      activeProf.name || '',
      activeProf.gender || ''
    ].join('|');

    if (
      !state.completedSplash &&
      stageKey === renderedStageKey &&
      els.stageSurface.firstElementChild &&
      EFZ.RENDER.patchSlideState &&
      EFZ.RENDER.patchSlideState(els.stageSurface.firstElementChild, slide, { ...state, profile: activeProf })
    ) {
      renderZoomOverlay();
      renderReelOverlay();
      renderBlackoutOverlay();
      return;
    }

    renderedStageKey = stageKey;
    els.stageSurface.innerHTML = '';
    if (state.completedSplash && EFZ.RENDER.renderCompletionCard) {
      const nextLesson = lesson.order < EFZ.LESSONS.length - 1 ? EFZ.LESSONS[lesson.order + 1] : null;
      els.stageSurface.appendChild(
        EFZ.RENDER.renderCompletionCard(
          lesson,
          nextLesson,
          activeProf,
          {
            onNextLesson: () => nextLesson && openLesson(nextLesson.id, 0),
            onBackHub: () => {
              if (EFZ.COACH) EFZ.COACH.stop();
              renderedStageKey = '';
              state.completedSplash = false;
              state.blackout = false;
              state.quiz = null;
              state.view = 'hub';
              renderApp();
            }
          },
          isStudent
            ? {
                studentMode: true,
                score: state.student.scores[lesson.id] || null,
                streakDays: state.student.streakDays || 1
              }
            : null
        )
      );
      renderZoomOverlay();
      renderReelOverlay();
      renderBlackoutOverlay();
      return;
    }

    const renderState = {
      ...state,
      profile: activeProf
    };
    els.stageSurface.appendChild(EFZ.RENDER.renderSlide(slide, lesson, renderState, {
      onToggleHighlight: idx => {
        if (isStudent && EFZ.COACH) {
          if (state.quiz && state.quiz.active && !state.quiz.done) {
            EFZ.COACH.handleGridTap(idx);
          } else {
            EFZ.COACH.handleCardTap(idx);
          }
          return;
        }
        toggleHighlight(idx);
      },
      onToggleReveal: () => {
        toggleReveal();
        if (isStudent && state.revealed && EFZ.COACH) {
          EFZ.COACH.handleCompoundReveal();
        }
      },
      onSelectLine: idx => {
        if (isStudent && EFZ.COACH) {
          EFZ.COACH.handleStoryLineTap(idx);
          return;
        }
        selectStoryLine(idx);
      }
    }));
    renderZoomOverlay();
    renderReelOverlay();
    renderBlackoutOverlay();
  }

  function renderSlideJumpPopover(slides) {
    const pop = els.slideJumpPopover;
    if (!pop) return;
    pop.innerHTML = '';
    slides.forEach((sl, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const isCur = !state.completedSplash && idx === state.slideIdx;
      btn.className = 'slide-jump-item' + (isCur ? ' is-active' : '');
      btn.setAttribute('role', 'option');
      btn.setAttribute('aria-selected', String(isCur));
      btn.textContent = `${idx + 1}. ${sl.beat || sl.type}`;
      btn.addEventListener('click', e => {
        e.stopPropagation();
        pop.hidden = true;
        if (els.slideCounter) els.slideCounter.setAttribute('aria-expanded', 'false');
        state.completedSplash = false;
        goToSlide(idx);
      });
      pop.appendChild(btn);
    });
    pop.hidden = true;
    if (els.slideCounter) els.slideCounter.setAttribute('aria-expanded', 'false');
  }

  function renderRemoteButtons(slide) {
    els.drawerRemoteActions.innerHTML = '';
    let hasRemote = false;

    if (slide.type === 'compound') {
      hasRemote = true;
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn btn-forest';
      b.textContent = state.revealed ? 'Hide Compound (R)' : 'Reveal Compound (R)';
      b.addEventListener('click', toggleReveal);
      els.drawerRemoteActions.appendChild(b);
    } else if (
      ((slide.type === 'grid' || slide.type === 'contrast' || slide.type === 'review') && (slide.items || slide.panels)) ||
      (slide.type === 'intro' && (slide.items || []).length >= 2) ||
      (slide.type === 'matrix' && (slide.rows || []).length >= 2) ||
      (slide.type === 'form' && (slide.steps || []).length >= 2)
    ) {
      hasRemote = true;
      const list = slide.type === 'matrix' ? slide.rows : (slide.type === 'form' ? slide.steps : (slide.items || slide.panels));
      list.forEach((it, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'btn btn-light';
        const isHi = state.highlighted.includes(idx);
        b.setAttribute('aria-pressed', String(isHi));
        let txt;
        if (slide.type === 'form') {
          txt = EFZ.RENDER.interp(it.to || it.text || it.from || `Line ${idx + 1}`, state.profile);
        } else if (slide.type === 'matrix') {
          const c0 = it && it[0];
          const raw = (c0 && typeof c0 === 'object') ? (c0.text || '') : String(c0 || '');
          txt = raw ? EFZ.RENDER.interp(raw, state.profile) : `Row ${idx + 1}`;
        } else {
          txt = it.label ? EFZ.RENDER.interp(it.label, state.profile) : `Tile ${idx + 1}`;
        }
        b.textContent = `${idx + 1}. ${txt.slice(0, 26)}`;
        b.addEventListener('click', () => toggleHighlight(idx));
        els.drawerRemoteActions.appendChild(b);
      });
      if (state.highlighted.length) {
        const clearBtn = document.createElement('button');
        clearBtn.type = 'button';
        clearBtn.id = 'btn-clear-spotlight';
        clearBtn.className = 'btn btn-light';
        clearBtn.textContent = 'Clear Spotlight (0)';
        clearBtn.addEventListener('click', clearHighlights);
        els.drawerRemoteActions.appendChild(clearBtn);
      }
    } else if (slide.type === 'storybook' && slide.lines) {
      hasRemote = true;
      slide.lines.forEach((ln, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'btn btn-light';
        b.setAttribute('aria-pressed', String(state.activeLine === idx));
        b.textContent = `Line ${idx + 1}`;
        b.addEventListener('click', () => selectStoryLine(idx));
        els.drawerRemoteActions.appendChild(b);
      });
    }

    const slideSounds = EFZ.MEDIA && EFZ.MEDIA.collectSlideSounds ? EFZ.MEDIA.collectSlideSounds(slide) : [];
    if (slideSounds.length) {
      hasRemote = true;
      const soundRow = document.createElement('div');
      soundRow.className = 'remote-sounds-row';
      const lbl = document.createElement('span');
      lbl.className = 'remote-sounds-label';
      lbl.textContent = 'Real-World Sounds (S):';
      soundRow.appendChild(lbl);
      slideSounds.forEach(snd => {
        const sb = document.createElement('button');
        sb.type = 'button';
        sb.className = 'btn btn-light btn-sound-chip';
        sb.dataset.sfx = snd.sfxKey;
        sb.textContent = `${snd.emoji} ${snd.label}`;
        sb.addEventListener('click', () => EFZ.MEDIA.playSound(snd.sfxKey, sb));
        soundRow.appendChild(sb);
      });
      els.drawerRemoteActions.appendChild(soundRow);
    }

    const slideReels = EFZ.MEDIA && EFZ.MEDIA.collectSlideReels ? EFZ.MEDIA.collectSlideReels(slide) : [];
    if (slideReels.length) {
      hasRemote = true;
      const reelRow = document.createElement('div');
      reelRow.className = 'remote-reels-row';
      const lbl = document.createElement('span');
      lbl.className = 'remote-reels-label';
      lbl.textContent = 'More Examples (E):';
      reelRow.appendChild(lbl);
      slideReels.forEach(rl => {
        const rb = document.createElement('button');
        rb.type = 'button';
        rb.className = 'btn btn-light btn-reel-chip';
        rb.dataset.reel = rl.reelKey;
        rb.setAttribute('aria-pressed', String(state.activeReel === rl.reelKey));
        rb.textContent = `⇄ ${rl.label} (${rl.count})`;
        rb.addEventListener('click', () => toggleReel(rl.reelKey));
        reelRow.appendChild(rb);
      });
      els.drawerRemoteActions.appendChild(reelRow);
    }

    els.drawerRemoteWrap.hidden = !hasRemote;
  }

  function syncCoachUI(coachSt) {
    if (IS_STAGE_MODE || state.appMode !== 'student' || state.view !== 'workspace') return;
    const st = coachSt || (EFZ.COACH ? EFZ.COACH.getState() : null);
    const slides = getCurrentSlides();
    const slide = slides[state.slideIdx];
    const totalSlides = Math.max(1, slides.length);

    // The avatar beside the caption shows whoever is speaking: Coach Maya, or Sam / Lily in their own voices.
    const speakerKey = (st && st.speaker && ['maya', 'sam', 'lily'].includes(st.speaker)) ? st.speaker : 'maya';
    if (els.coachAvatarSlot && els.coachAvatarSlot.dataset.speaker !== speakerKey) {
      els.coachAvatarSlot.innerHTML = '';
      els.coachAvatarSlot.dataset.speaker = speakerKey;
      els.coachAvatarSlot.appendChild(EFZ.ART.render(speakerKey, { noSoundBtn: true, noZoomBtn: true, staticOnly: true, noReelBtn: true }));
    }

    if (els.studentLessonProgress) {
      const doneSteps = state.completedSplash ? totalSlides : state.slideIdx + 1;
      const pct = Math.round((doneSteps / totalSlides) * 100);
      if (els.studentLessonFill) els.studentLessonFill.style.width = `${pct}%`;
      if (els.studentStepLabel) {
        els.studentStepLabel.textContent = state.completedSplash
          ? `Lesson Complete (${totalSlides} of ${totalSlides})`
          : `Step ${state.slideIdx + 1} of ${totalSlides} · ${slide && slide.beat ? slide.beat : ''}`;
      }
      if (els.studentQuizBadge) {
        if (st && st.quiz && st.quiz.active && !st.quiz.done) {
          els.studentQuizBadge.hidden = false;
          els.studentQuizBadge.textContent = `Listening Check: ${st.quiz.round + 1} / ${st.quiz.total}`;
        } else {
          els.studentQuizBadge.hidden = true;
        }
      }
    }

    if (!st) return;
    if (els.coachAvatarWrap) {
      els.coachAvatarWrap.classList.toggle('is-speaking', Boolean(st.speaking));
    }
    if (els.coachStatusTag) {
      const speakerName = { sam: 'Sam', lily: 'Lily' }[speakerKey];
      els.coachStatusTag.textContent = state.completedSplash
        ? 'Lesson Complete!'
        : (speakerName && st.speaking ? speakerName : (st.statusTag || 'Coach Maya'));
    }
    if (els.coachVoicePill) {
      if (state.completedSplash) {
        els.coachVoicePill.hidden = true;
      } else {
        els.coachVoicePill.hidden = false;
        els.coachVoicePill.classList.remove('is-studio', 'is-speech', 'is-blocked');
        if (st.audioSource === 'blocked') {
          els.coachVoicePill.textContent = '🔇 Tap Replay';
          els.coachVoicePill.classList.add('is-blocked');
          els.coachVoicePill.title = 'Browser paused autoplay — click Replay for Studio Coach Maya';
        } else if (st.audioMode === 'studio' && st.audioSource !== 'speech') {
          els.coachVoicePill.textContent = '🎙 Studio Voice';
          els.coachVoicePill.classList.add('is-studio');
          els.coachVoicePill.title = 'Video-directed Coach Maya Studio Audio (Gemini 3.8 Flash TTS)';
        } else {
          if (st.fallbackReason === 'offline-l01-only') {
            els.coachVoicePill.textContent = 'Browser Voice · Offline L02+';
            els.coachVoicePill.title = 'Offline HTML file only embeds Lesson 1 studio audio; open the live Curriculum link for all 43 studio lessons';
          } else if (st.fallbackReason) {
            els.coachVoicePill.textContent = `Browser Voice (${st.fallbackReason})`;
            els.coachVoicePill.title = `Fallback reason: ${st.fallbackReason}`;
          } else {
            els.coachVoicePill.textContent = 'Browser Voice';
            els.coachVoicePill.title = 'Offline HTML snapshot embeds Lesson 1 studio audio; open the live app for all 43 studio lessons';
          }
          els.coachVoicePill.classList.add('is-speech');
        }
      }
    }
    if (els.coachSpeechText) {
      if (state.completedSplash) {
        els.coachSpeechText.textContent = 'Wonderful work! Continue to the next lesson or return to your Learning Path.';
      } else if (st.quiz && st.quiz.active && !st.quiz.done && st.quiz.hintShown) {
        els.coachSpeechText.textContent = `Hint: Listen for "${st.quiz.targetWord}" and tap the matching picture.`;
      } else {
        els.coachSpeechText.textContent = st.speechText || 'Tap any picture or press Replay to hear Coach Maya.';
      }
    }
    if (els.coachQuizDots) {
      if (st.quiz && (st.quiz.active || st.quiz.done)) {
        els.coachQuizDots.hidden = false;
        els.coachQuizDots.innerHTML = '';
        for (let r = 0; r < st.quiz.total; r += 1) {
          const d = document.createElement('span');
          const isSolvedRound = st.quiz.done || r < st.quiz.round;
          const isCurRound = !st.quiz.done && r === st.quiz.round;
          d.className = 'coach-quiz-dot' + (isSolvedRound ? ' is-done' : '') + (isCurRound ? ' is-current' : '');
          d.textContent = isSolvedRound ? '✓' : String(r + 1);
          els.coachQuizDots.appendChild(d);
        }
      } else {
        els.coachQuizDots.hidden = true;
      }
    }
    if (els.btnCoachHint) {
      els.btnCoachHint.hidden = !(st.quiz && st.quiz.active && !st.quiz.done && !state.completedSplash);
      els.btnCoachHint.textContent = st.quiz && st.quiz.hintShown ? 'Hide hint' : 'Need a hint?';
    }
    if (els.btnCoachPlay) {
      const isPaused = Boolean(st.paused);
      els.btnCoachPlay.textContent = isPaused ? '▶ Coach' : '⏸ Pause';
      els.btnCoachPlay.setAttribute('aria-pressed', String(!isPaused));
      els.btnCoachPlay.disabled = state.completedSplash;
    }
    if (els.btnCoachReplay) {
      els.btnCoachReplay.disabled = state.completedSplash;
    }
    if (els.btnCoachSpeed) {
      els.btnCoachSpeed.textContent = `${st.speed}× Speed`;
    }
    if (els.btnCoachReel) {
      const reelKey = findPrimarySlideReel(slide);
      els.btnCoachReel.hidden = !reelKey || state.completedSplash;
      if (reelKey) {
        els.btnCoachReel.dataset.reel = reelKey;
      }
    }
    if (els.btnCoachQuiz) {
      els.btnCoachQuiz.hidden = !st.canPracticeReview || state.completedSplash || Boolean(st.quiz && st.quiz.active);
    }
    if (els.btnStudentPrev) {
      els.btnStudentPrev.disabled = !state.completedSplash && state.slideIdx === 0;
    }
    if (els.btnStudentNext) {
      els.btnStudentNext.hidden = state.completedSplash;
      els.btnStudentNext.textContent = state.slideIdx === slides.length - 1 ? 'Finish Lesson ✓' : 'Continue →';
      els.btnStudentNext.classList.toggle('is-ready', Boolean(st.readyToContinue));
    }
  }

  function startCoachForCurrentSlide() {
    if (IS_STAGE_MODE || state.appMode !== 'student' || state.view !== 'workspace' || !EFZ.COACH) return;
    if (state.completedSplash) {
      EFZ.COACH.stop();
      syncCoachUI();
      return;
    }
    const lesson = EFZ.getLesson(state.lessonId);
    const slides = getCurrentSlides();
    const slide = slides[state.slideIdx];
    if (!slide) return;
    EFZ.COACH.startSlide(slide, lesson, {
      onHighlight: indices => {
        state.highlighted = Array.isArray(indices) ? indices.slice() : [];
        renderStageOnly();
      },
      onStoryLine: lineIdx => {
        state.activeLine = lineIdx;
        renderStageOnly();
      },
      onQuizChange: quiz => {
        state.quiz = quiz;
        renderStageOnly();
      },
      onScore: (lessonId, hits, total) => {
        recordStudentScore(lessonId, hits, total);
      },
      onStateChange: st => syncCoachUI(st),
      isRevealed: () => state.revealed
    });
  }

  let lastPrepSlideKey = '';

  function renderWorkspace() {
    const lesson = EFZ.getLesson(state.lessonId);
    const slides = getCurrentSlides();
    if (!slides.length) return;
    if (state.slideIdx >= slides.length) state.slideIdx = slides.length - 1;
    if (state.slideIdx < 0) state.slideIdx = 0;

    const isStudent = state.appMode === 'student' && !IS_STAGE_MODE;
    const slide = slides[state.slideIdx];
    const interp = s => EFZ.RENDER.interp(s, getActiveProfile());

    els.headerTitle.textContent = `${lesson.id.replace('.', '·')}: ${interp(lesson.title)}`;
    els.headerSub.textContent = isStudent
      ? `Easy English: Foundations · Step ${Math.min(state.slideIdx + 1, slides.length)} of ${slides.length}`
      : `Unit ${lesson.unit} · Playlist #${lesson.playlistIndex} of 43 · ${lesson.duration}`;

    renderStageOnly();
    if (slides[state.slideIdx + 1]) {
      preloadSlideMedia(slides[state.slideIdx + 1]);
    }

    if (isStudent) {
      els.btnCaptions.setAttribute('aria-pressed', String(state.captions));
      els.btnCaptions.textContent = state.captions ? 'Words: Shown' : 'Words: Off';
      state.student.lastLessonId = state.lessonId;
      state.student.lastSlideIdx = state.slideIdx;
      saveStudentState();
      syncCoachUI();
      updateUrl();
      return;
    }

    // Teacher workspace controls & dots
    els.slideCounter.textContent = state.completedSplash ? 'Complete ✓' : `${state.slideIdx + 1} / ${slides.length} ▾`;
    renderSlideJumpPopover(slides);
    els.btnPrevSlide.disabled = !state.completedSplash && state.slideIdx === 0;
    els.btnNextSlide.disabled = state.completedSplash;
    els.btnNextSlide.textContent = state.completedSplash
      ? 'Completed ✓'
      : (state.slideIdx === slides.length - 1 ? 'Finish Lesson ✓' : 'Next Slide →');

    els.slideDots.innerHTML = '';
    slides.forEach((sl, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'slide-dot' + (!state.completedSplash && idx === state.slideIdx ? ' is-active' : '');
      dot.setAttribute('aria-label', `Slide ${idx + 1}: ${sl.beat || sl.type}`);
      dot.title = `Slide ${idx + 1}: ${sl.beat || sl.type}`;
      dot.addEventListener('click', () => {
        state.completedSplash = false;
        goToSlide(idx);
      });
      els.slideDots.appendChild(dot);
    });

    const isDone = state.done.has(lesson.id);
    els.btnMarkDone.setAttribute('aria-pressed', String(isDone));
    els.btnMarkDone.textContent = isDone ? 'Completed ✓' : 'Mark Lesson Done ✓';

    if (els.paceTarget) els.paceTarget.textContent = `/ ${lesson.duration}`;
    updateTimerUI();

    if (els.teacherDrawer) els.teacherDrawer.classList.toggle('is-large-script', state.scriptLarge);
    if (els.btnScriptSize) els.btnScriptSize.setAttribute('aria-pressed', String(state.scriptLarge));

    const prepKey = `${lesson.id}:${state.slideIdx}`;
    if (els.drawerPrepDetails && lastPrepSlideKey !== prepKey) {
      els.drawerPrepDetails.open = state.slideIdx === 0;
      lastPrepSlideKey = prepKey;
    }
    if (els.drawerPrepSummary) {
      els.drawerPrepSummary.textContent = `30s Prep · Props & ${lesson.newWords.length} Words`;
    }

    // Teleprompter drawer
    renderFormattedScript(els.drawerScript, interp(slide.script));
    els.drawerTpr.textContent = interp(slide.tpr);
    if (slide.check) {
      els.drawerCheckWrap.hidden = false;
      els.drawerCheck.textContent = interp(slide.check);
    } else {
      els.drawerCheckWrap.hidden = true;
    }

    renderRemoteButtons(slide);

    els.drawerProps.innerHTML = '';
    (lesson.props || ['None — all visuals on slides']).forEach(p => {
      const li = document.createElement('li');
      li.textContent = p;
      els.drawerProps.appendChild(li);
    });

    const knownPrior = EFZ.getKnownWordsBefore(lesson.id);
    els.newWordCount.textContent = String(lesson.newWords.length);
    els.knownWordCount.textContent = String(knownPrior.length);
    els.knownWordCountSummary.textContent = String(knownPrior.length);

    els.drawerNewWords.innerHTML = '';
    if (!lesson.newWords.length) {
      const span = document.createElement('span');
      span.className = 'word-pill is-new';
      span.textContent = 'Cumulative story reading — zero new isolated words';
      els.drawerNewWords.appendChild(span);
    } else {
      lesson.newWords.forEach(w => {
        const span = document.createElement('span');
        span.className = 'word-pill is-new';
        span.textContent = w;
        els.drawerNewWords.appendChild(span);
      });
    }

    els.drawerKnownWords.innerHTML = '';
    knownPrior.forEach(w => {
      const span = document.createElement('span');
      span.className = 'word-pill';
      span.textContent = w;
      els.drawerKnownWords.appendChild(span);
    });

    if (els.drawerUpNext) {
      if (state.completedSplash) {
        const nxt = lesson.order < EFZ.LESSONS.length - 1 ? EFZ.LESSONS[lesson.order + 1] : null;
        els.drawerUpNext.textContent = nxt
          ? `Lesson complete! Ready for ${nxt.id.replace('.', '·')}: ${interp(nxt.title)}`
          : 'All 43 lessons finished — congratulations!';
      } else if (state.slideIdx < slides.length - 1) {
        const nxtSlide = slides[state.slideIdx + 1];
        els.drawerUpNext.textContent = `Up next → Slide ${state.slideIdx + 2}: ${nxtSlide.beat || nxtSlide.type}`;
      } else {
        els.drawerUpNext.textContent = 'Final slide → Click Finish Lesson ✓ when ready';
      }
    }

    els.btnPrevLesson.disabled = lesson.order === 0;
    els.btnNextLesson.disabled = lesson.order === EFZ.LESSONS.length - 1;

    els.btnCaptions.setAttribute('aria-pressed', String(state.captions));
    els.btnCaptions.textContent = state.captions ? 'Words: Shown (C)' : 'Words: Off (C)';
    if (els.btnToggleVideo) {
      els.btnToggleVideo.setAttribute('aria-pressed', String(state.videoOn));
      els.btnToggleVideo.textContent = state.videoOn ? 'Video Clips: On (V)' : 'Video Clips: Off (V)';
    }
    els.btnDrawer.setAttribute('aria-pressed', String(state.drawerOpen));
    els.workspaceView.classList.toggle('drawer-collapsed', !state.drawerOpen);

    safeSet(STORAGE_KEYS.LAST, { lessonId: state.lessonId, slideIdx: state.slideIdx });
    updateUrl();
    pushSyncToStage();
  }

  function renderApp() {
    const isHub = state.view === 'hub' && !IS_STAGE_MODE;
    const isStudent = state.appMode === 'student' && !IS_STAGE_MODE;
    document.body.classList.toggle('is-workspace-open', !isHub && !IS_STAGE_MODE);
    document.body.classList.toggle('mode-student', isStudent);
    document.body.classList.toggle('mode-teacher', !isStudent);

    if (els.modeSwitcher) els.modeSwitcher.hidden = IS_STAGE_MODE;
    if (els.btnModeStudent) {
      els.btnModeStudent.classList.toggle('is-active', isStudent);
      els.btnModeStudent.setAttribute('aria-pressed', String(isStudent));
    }
    if (els.btnModeTeacher) {
      els.btnModeTeacher.classList.toggle('is-active', !isStudent);
      els.btnModeTeacher.setAttribute('aria-pressed', String(!isStudent));
    }

    els.hubView.hidden = !isHub;
    els.workspaceView.hidden = isHub;
    if (els.studentHero) els.studentHero.hidden = !isHub || !isStudent;
    if (els.teacherHero) els.teacherHero.hidden = !isHub || isStudent;

    if (els.studentGuideBrand && !els.studentGuideBrand.hasChildNodes() && EFZ.BRAND && EFZ.BRAND.logoSrc) {
      const gim = document.createElement('img');
      gim.src = EFZ.BRAND.logoSrc;
      gim.alt = 'Dialogue';
      els.studentGuideBrand.appendChild(gim);
    }

    els.btnHubHome.hidden = isHub;
    els.btnHubHome.textContent = isStudent ? '← Path' : '← Lessons';
    if (els.btnHubPlans) els.btnHubPlans.hidden = !isHub || isStudent;
    if (els.btnOpenStudentGuide) els.btnOpenStudentGuide.hidden = !isHub || !isStudent;
    els.btnOpenGuide.hidden = !isHub || isStudent;

    els.btnCaptions.hidden = isHub;
    els.btnDrawer.hidden = isHub || isStudent;
    els.btnProjector.hidden = isHub || isStudent;
    if (els.moreMenuWrap) els.moreMenuWrap.hidden = isHub || isStudent;
    if (els.moreMenuPanel) els.moreMenuPanel.hidden = true;
    if (els.btnMoreMenu) els.btnMoreMenu.setAttribute('aria-expanded', 'false');
    els.btnFullscreen.hidden = isHub || isStudent;
    els.btnPrintLesson.hidden = isHub || isStudent;

    if (els.teacherDrawer) els.teacherDrawer.hidden = isHub || isStudent;
    if (els.stageControls) els.stageControls.hidden = isHub || isStudent;
    if (els.studentLessonProgress) els.studentLessonProgress.hidden = isHub || !isStudent;
    if (els.studentCoachBar) els.studentCoachBar.hidden = isHub || !isStudent;

    if (isHub) {
      renderedStageKey = '';
      if (EFZ.COACH) EFZ.COACH.stop();
      els.headerTitle.textContent = 'Easy English: Foundations';
      els.headerSub.textContent = isStudent
        ? 'Self-Paced Comprehension Led English · Coach Maya'
        : 'Dialogue English & Skills Center · A Comprehension Led English Course';
      updateUrl();
      renderHub();
    } else {
      renderWorkspace();
      if (isStudent) startCoachForCurrentSlide();
    }
  }

  function setAppMode(nextMode) {
    const mode = nextMode === 'teacher' ? 'teacher' : 'student';
    if (state.appMode === mode) return;
    if (EFZ.COACH) EFZ.COACH.stop();
    state.appMode = mode;
    state.quiz = null;
    state.highlighted = [];
    safeSet(STORAGE_KEYS.APP_MODE, mode);
    renderApp();
  }

  // ── Actions & Navigation ──────────────────────────────────────────────────
  function openLesson(id, slideIdx) {
    if (EFZ.COACH) EFZ.COACH.stop();
    state.lessonId = EFZ.getLesson(id).id;
    state.slideIdx = slideIdx || 0;
    state.view = 'workspace';
    state.revealed = false;
    state.highlighted = [];
    state.activeLine = 0;
    state.quiz = null;
    state.zoomPhoto = null;
    state.activeReel = null;
    state.reelShotIdx = -1;
    state.blackout = false;
    state.completedSplash = false;
    state.timerUserTouched = false;
    resetTimer();
    renderApp();
    try {
      global.scrollTo({ top: 0 });
    } catch (_) {
      try { global.scrollTo(0, 0); } catch (__) { /* noop */ }
    }
  }

  function clearHighlights() {
    if (!state.highlighted.length) return;
    state.highlighted = [];
    renderWorkspace();
  }

  function goToSlide(idx) {
    const slides = getCurrentSlides();
    state.zoomPhoto = null;
    state.activeReel = null;
    state.reelShotIdx = -1;
    state.blackout = false;
    state.quiz = null;
    if (EFZ.COACH) EFZ.COACH.stop();

    if (idx >= slides.length) {
      state.completedSplash = true;
      if (state.appMode === 'student' && !IS_STAGE_MODE) {
        recordStudentCompletion(state.lessonId);
        if (EFZ.COACH) EFZ.COACH.playCelebration();
        renderWorkspace();
        syncCoachUI();
      } else {
        markLessonDone(true);
      }
      return;
    }
    state.completedSplash = false;
    state.slideIdx = Math.max(0, Math.min(slides.length - 1, idx));
    state.revealed = false;
    state.highlighted = [];
    state.activeLine = 0;
    if (state.appMode === 'teacher' && state.slideIdx > 0 && !state.timerRunning && !state.timerUserTouched) {
      toggleTimer();
    }
    renderWorkspace();
    if (state.appMode === 'student') {
      startCoachForCurrentSlide();
    }
  }

  function toggleHighlight(idx) {
    const pos = state.highlighted.indexOf(idx);
    if (pos >= 0) state.highlighted.splice(pos, 1);
    else state.highlighted.push(idx);
    playChime(587.33, 783.99);
    renderWorkspace();
  }

  function toggleReveal() {
    state.revealed = !state.revealed;
    if (state.revealed) playChime(523.25, 783.99);
    renderWorkspace();
  }

  function selectStoryLine(idx) {
    state.activeLine = idx;
    playChime(440, 554.37);
    renderWorkspace();
  }

  function markLessonDone(forceTrue) {
    const id = state.lessonId;
    if (forceTrue === true || !state.done.has(id)) state.done.add(id);
    else state.done.delete(id);
    safeSet(STORAGE_KEYS.DONE, Array.from(state.done));
    playChime(659.25, 880);
    renderWorkspace();
  }

  function openProjectorStage() {
    const canOpenUrl = global.location && /^(https?|file):$/i.test(global.location.protocol);
    if (canOpenUrl) {
      try {
        const url = new URL(global.location.href);
        url.searchParams.set('mode', 'stage');
        url.searchParams.set('lesson', state.lessonId);
        url.searchParams.set('slide', String(state.slideIdx));
        state.stageWin = global.open(url.toString(), 'efzProjectorStage', 'width=1280,height=720');
      } catch (_) {
        state.stageWin = null;
      }
    } else {
      state.stageWin = null;
    }

    if (state.stageWin) {
      setTimeout(pushSyncToStage, 350);
      setTimeout(pushSyncToStage, 900);
      return;
    }

    // Fallback when popups are blocked or running inside single-file/srcdoc preview
    state.drawerOpen = false;
    renderWorkspace();
    if (!document.fullscreenElement) {
      toggleFullscreen();
    }
    if (els.btnProjector) {
      els.btnProjector.textContent = 'Stage Mode (Press T for Script)';
    }
  }

  function toggleFullscreen() {
    try {
      if (!document.fullscreenElement) {
        if (document.documentElement.requestFullscreen) {
          Promise.resolve(document.documentElement.requestFullscreen()).catch(() => {});
        }
      } else if (document.exitFullscreen) {
        Promise.resolve(document.exitFullscreen()).catch(() => {});
      }
    } catch (_) { /* ignore in sandboxed frames */ }
  }

  // ── Wire Events ───────────────────────────────────────────────────────────
  function bindEvents() {
    if (els.btnModeStudent) {
      els.btnModeStudent.addEventListener('click', () => setAppMode('student'));
    }
    if (els.btnModeTeacher) {
      els.btnModeTeacher.addEventListener('click', () => setAppMode('teacher'));
    }

    if (els.logoChip && (els.logoChip.dataset.standalone === 'true' || els.logoChip.getAttribute('href') === '#hub')) {
      els.logoChip.addEventListener('click', e => {
        e.preventDefault();
        if (EFZ.COACH) EFZ.COACH.stop();
        state.quiz = null;
        state.view = 'hub';
        renderApp();
      });
    }

    els.inputName.value = state.profile.name === 'Teacher' ? '' : (state.profile.name || '');
    els.selectGender.value = state.profile.gender || 'woman';

    const saveProfile = () => {
      state.profile = {
        name: els.inputName.value.trim() || 'Teacher',
        gender: els.selectGender.value === 'man' ? 'man' : 'woman'
      };
      safeSet(STORAGE_KEYS.PROFILE, state.profile);
      if (state.view === 'hub') renderHub();
      else renderWorkspace();
    };
    els.inputName.addEventListener('input', saveProfile);
    els.selectGender.addEventListener('change', saveProfile);

    if (els.inputStudentName) {
      els.inputStudentName.value = state.student.name || '';
      els.inputStudentName.addEventListener('input', () => {
        state.student.name = els.inputStudentName.value.trim();
        saveStudentState();
      });
    }
    if (els.selectStudentSpeed && EFZ.COACH) {
      els.selectStudentSpeed.value = String(EFZ.COACH.getState().speed);
      els.selectStudentSpeed.addEventListener('change', () => {
        EFZ.COACH.setSpeed(els.selectStudentSpeed.value);
      });
    }
    if (els.btnStudentStart) {
      els.btnStudentStart.addEventListener('click', () => {
        const doneSet = new Set(state.student.done);
        const nxt = EFZ.LESSONS.find(l => !doneSet.has(l.id)) || EFZ.LESSONS[0];
        openLesson(nxt.id, 0);
      });
    }
    if (els.btnStudentResume) {
      els.btnStudentResume.addEventListener('click', () => {
        if (state.student.lastLessonId) {
          openLesson(state.student.lastLessonId, state.student.lastSlideIdx || 0);
        }
      });
    }

    if (els.btnStartL1) els.btnStartL1.addEventListener('click', () => openLesson('L01', 0));
    if (els.btnResume) {
      els.btnResume.addEventListener('click', () => {
        const last = safeGet(STORAGE_KEYS.LAST, null);
        if (last && last.lessonId) openLesson(last.lessonId, last.slideIdx || 0);
      });
    }

    els.inputSearch.addEventListener('input', () => {
      state.searchQuery = els.inputSearch.value;
      renderHub();
    });

    els.btnHubHome.addEventListener('click', () => {
      if (EFZ.COACH) EFZ.COACH.stop();
      state.completedSplash = false;
      state.quiz = null;
      state.zoomPhoto = null;
      state.activeReel = null;
      state.reelShotIdx = -1;
      state.blackout = false;
      resetTimer();
      state.view = 'hub';
      renderApp();
    });

    if (els.btnCoachPlay) {
      els.btnCoachPlay.addEventListener('click', () => {
        if (!EFZ.COACH) return;
        const st = EFZ.COACH.getState();
        if (st.paused) {
          EFZ.COACH.setAutoPlay(true);
          EFZ.COACH.resume();
        } else {
          EFZ.COACH.setAutoPlay(false);
          EFZ.COACH.pause();
        }
      });
    }
    if (els.btnCoachReplay) {
      els.btnCoachReplay.addEventListener('click', () => {
        if (EFZ.COACH) {
          EFZ.COACH.setAutoPlay(true);
          EFZ.COACH.replay();
        }
      });
    }
    if (els.btnCoachSpeed) {
      els.btnCoachSpeed.addEventListener('click', () => {
        if (EFZ.COACH) EFZ.COACH.cycleSpeed();
      });
    }
    if (els.btnCoachReel) {
      els.btnCoachReel.addEventListener('click', () => {
        const rk = els.btnCoachReel.dataset.reel || findPrimarySlideReel(getCurrentSlides()[state.slideIdx]);
        if (rk) toggleReel(rk);
      });
    }
    if (els.btnCoachQuiz) {
      els.btnCoachQuiz.addEventListener('click', () => {
        if (EFZ.COACH) EFZ.COACH.startQuickPractice();
      });
    }
    if (els.btnCoachHint) {
      els.btnCoachHint.addEventListener('click', () => {
        if (EFZ.COACH) EFZ.COACH.peekHint();
      });
    }
    if (els.btnStudentPrev) {
      els.btnStudentPrev.addEventListener('click', () => {
        if (state.completedSplash) {
          state.completedSplash = false;
          renderWorkspace();
          startCoachForCurrentSlide();
        } else {
          goToSlide(state.slideIdx - 1);
        }
      });
    }
    if (els.btnStudentNext) {
      els.btnStudentNext.addEventListener('click', () => goToSlide(state.slideIdx + 1));
    }

    els.btnPrevSlide.addEventListener('click', () => {
      if (state.completedSplash) {
        state.completedSplash = false;
        renderWorkspace();
      } else {
        goToSlide(state.slideIdx - 1);
      }
    });
    els.btnNextSlide.addEventListener('click', () => goToSlide(state.slideIdx + 1));
    els.btnMarkDone.addEventListener('click', () => markLessonDone());
    els.btnSoundFx.addEventListener('click', () => {
      state.soundOn = !state.soundOn;
      els.btnSoundFx.setAttribute('aria-pressed', String(state.soundOn));
      els.btnSoundFx.textContent = state.soundOn ? 'Sound: On' : 'Sound: Off';
    });

    if (els.btnPaceTimer) {
      els.btnPaceTimer.addEventListener('click', () => {
        state.timerUserTouched = true;
        toggleTimer();
      });
    }
    if (els.btnPaceReset) {
      els.btnPaceReset.addEventListener('click', () => {
        state.timerUserTouched = true;
        resetTimer();
      });
    }

    if (els.stageZoomOverlay) {
      els.stageZoomOverlay.addEventListener('click', () => toggleZoom(null));
    }
    if (els.stageReelOverlay) {
      els.stageReelOverlay.addEventListener('click', () => toggleReel(null));
    }
    if (els.stageBlackoutOverlay) {
      els.stageBlackoutOverlay.addEventListener('click', () => toggleBlackout(false));
    }
    if (els.btnBlackoutStage) {
      els.btnBlackoutStage.addEventListener('click', () => toggleBlackout());
    }
    if (els.btnScriptSize) {
      els.btnScriptSize.addEventListener('click', () => {
        state.scriptLarge = !state.scriptLarge;
        safeSet(STORAGE_KEYS.SCRIPT_SIZE, state.scriptLarge);
        renderWorkspace();
      });
    }

    const closeJumpPopover = () => {
      if (els.slideJumpPopover) els.slideJumpPopover.hidden = true;
      if (els.slideCounter) els.slideCounter.setAttribute('aria-expanded', 'false');
    };
    if (els.slideCounter && els.slideJumpPopover) {
      els.slideCounter.addEventListener('click', e => {
        e.stopPropagation();
        if (state.completedSplash) return;
        const willOpen = els.slideJumpPopover.hidden;
        els.slideJumpPopover.hidden = !willOpen;
        els.slideCounter.setAttribute('aria-expanded', String(willOpen));
      });
    }

    const closeMoreMenu = () => {
      if (els.moreMenuPanel) els.moreMenuPanel.hidden = true;
      if (els.btnMoreMenu) els.btnMoreMenu.setAttribute('aria-expanded', 'false');
    };
    if (els.btnMoreMenu && els.moreMenuPanel) {
      els.btnMoreMenu.addEventListener('click', e => {
        e.stopPropagation();
        const open = els.moreMenuPanel.hidden;
        els.moreMenuPanel.hidden = !open;
        els.btnMoreMenu.setAttribute('aria-expanded', String(open));
      });
    }
    document.addEventListener('click', e => {
      if (els.moreMenuPanel && !els.moreMenuPanel.hidden && els.moreMenuWrap && !els.moreMenuWrap.contains(e.target)) {
        closeMoreMenu();
      }
      if (els.slideJumpPopover && !els.slideJumpPopover.hidden && els.slideJumpWrap && !els.slideJumpWrap.contains(e.target)) {
        closeJumpPopover();
      }
    });

    if (els.btnBlackoutMenu) {
      els.btnBlackoutMenu.addEventListener('click', () => {
        closeMoreMenu();
        toggleBlackout();
      });
    }
    if (els.btnToggleVideo) {
      els.btnToggleVideo.addEventListener('click', () => {
        closeMoreMenu();
        toggleVideo();
      });
    }
    els.btnCaptions.addEventListener('click', () => {
      state.captions = !state.captions;
      renderWorkspace();
    });
    els.btnDrawer.addEventListener('click', () => {
      state.drawerOpen = !state.drawerOpen;
      renderWorkspace();
    });
    els.btnProjector.addEventListener('click', openProjectorStage);
    els.btnFullscreen.addEventListener('click', () => {
      closeMoreMenu();
      toggleFullscreen();
    });
    els.btnPrintLesson.addEventListener('click', () => {
      closeMoreMenu();
      EFZ.PRINT.printLesson(EFZ.getLesson(state.lessonId), state.profile);
    });
    if (els.btnOpenGuideMenu) {
      els.btnOpenGuideMenu.addEventListener('click', () => {
        closeMoreMenu();
        els.guideModal.hidden = false;
      });
    }

    els.btnPrevLesson.addEventListener('click', () => {
      const curr = EFZ.getLesson(state.lessonId);
      if (curr.order > 0) openLesson(EFZ.LESSONS[curr.order - 1].id, 0);
    });
    els.btnNextLesson.addEventListener('click', () => {
      const curr = EFZ.getLesson(state.lessonId);
      if (curr.order < EFZ.LESSONS.length - 1) openLesson(EFZ.LESSONS[curr.order + 1].id, 0);
    });

    if (els.btnHubPlans) {
      els.btnHubPlans.addEventListener('click', () => EFZ.PRINT.openUnit(EFZ.UNITS[0], state.profile));
    }
    els.btnOpenGuide.addEventListener('click', () => { els.guideModal.hidden = false; });
    els.btnCloseGuide.addEventListener('click', () => { els.guideModal.hidden = true; });
    els.guideModal.addEventListener('click', e => {
      if (e.target === els.guideModal) els.guideModal.hidden = true;
    });

    if (els.btnOpenStudentGuide && els.studentGuideModal) {
      els.btnOpenStudentGuide.addEventListener('click', () => { els.studentGuideModal.hidden = false; });
    }
    if (els.btnCloseStudentGuide && els.studentGuideModal) {
      els.btnCloseStudentGuide.addEventListener('click', () => { els.studentGuideModal.hidden = true; });
    }
    if (els.studentGuideModal) {
      els.studentGuideModal.addEventListener('click', e => {
        if (e.target === els.studentGuideModal) els.studentGuideModal.hidden = true;
      });
    }

    document.addEventListener('keydown', e => {
      if (EFZ.PRINT && EFZ.PRINT.isOpen && EFZ.PRINT.isOpen()) {
        if (e.key === 'Escape') {
          EFZ.PRINT.closeModal();
        }
        return;
      }
      if (e.target && /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
      if (e.key === 'Escape') {
        if (state.activeReel) {
          toggleReel(null);
          return;
        }
        if (state.zoomPhoto) {
          toggleZoom(null);
          return;
        }
        if (state.blackout) {
          toggleBlackout(false);
          return;
        }
        if (els.slideJumpPopover && !els.slideJumpPopover.hidden) {
          closeJumpPopover();
          return;
        }
        if (els.moreMenuPanel && !els.moreMenuPanel.hidden) {
          closeMoreMenu();
          return;
        }
        if (els.studentGuideModal && !els.studentGuideModal.hidden) {
          els.studentGuideModal.hidden = true;
          return;
        }
        if (els.guideModal && !els.guideModal.hidden) {
          els.guideModal.hidden = true;
          return;
        }
      }
      if (e.key === '?' && !IS_STAGE_MODE) {
        if (state.appMode === 'student' && els.studentGuideModal) {
          els.studentGuideModal.hidden = !els.studentGuideModal.hidden;
        } else if (els.guideModal) {
          els.guideModal.hidden = !els.guideModal.hidden;
        }
        return;
      }
      if (state.view !== 'workspace' || IS_STAGE_MODE) return;

      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        if (!state.completedSplash) goToSlide(state.slideIdx + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (state.completedSplash) {
          state.completedSplash = false;
          renderWorkspace();
          if (state.appMode === 'student') startCoachForCurrentSlide();
        } else {
          goToSlide(state.slideIdx - 1);
        }
      } else if (e.key.toLowerCase() === 'c') {
        state.captions = !state.captions;
        renderWorkspace();
      } else if (e.key.toLowerCase() === 't' && state.appMode === 'teacher') {
        state.drawerOpen = !state.drawerOpen;
        renderWorkspace();
      } else if (e.key.toLowerCase() === 'b' && state.appMode === 'teacher') {
        toggleBlackout();
      } else if (e.key.toLowerCase() === 'r') {
        const sl = getCurrentSlides()[state.slideIdx];
        if (sl && sl.type === 'compound') {
          toggleReveal();
          if (state.appMode === 'student' && state.revealed && EFZ.COACH) {
            EFZ.COACH.handleCompoundReveal();
          }
        }
      } else if (e.key.toLowerCase() === 'p' && state.appMode === 'teacher') {
        openProjectorStage();
      } else if (e.key.toLowerCase() === 'f') {
        toggleFullscreen();
      } else if (e.key.toLowerCase() === 'z') {
        if (state.zoomPhoto) toggleZoom(null);
        else {
          const p = findPrimarySlidePhoto(getCurrentSlides()[state.slideIdx]);
          if (p) toggleZoom(p);
        }
      } else if (e.key.toLowerCase() === 'e') {
        if (state.activeReel) toggleReel(null);
        else {
          const rk = findPrimarySlideReel(getCurrentSlides()[state.slideIdx]);
          if (rk) toggleReel(rk);
        }
      } else if (e.key.toLowerCase() === 'v') {
        toggleVideo();
      } else if (e.key.toLowerCase() === 's') {
        const sl = getCurrentSlides()[state.slideIdx];
        const sounds = EFZ.MEDIA && EFZ.MEDIA.collectSlideSounds ? EFZ.MEDIA.collectSlideSounds(sl) : [];
        if (sounds.length) EFZ.MEDIA.playSound(sounds[0].sfxKey);
      } else if (e.key === '0' && state.appMode === 'teacher') {
        clearHighlights();
      } else if (/^[1-9]$/.test(e.key) && state.appMode === 'teacher') {
        const idx = parseInt(e.key, 10) - 1;
        const sl = getCurrentSlides()[state.slideIdx];
        const list = (sl && sl.type === 'matrix') ? sl.rows : (sl && sl.type === 'form') ? sl.steps : (sl && (sl.items || sl.panels));
        const minLen = (sl && sl.type === 'intro') ? 2 : 1;
        if (list && list.length >= minLen && idx < list.length) {
          toggleHighlight(idx);
        }
      }
    });

    setInterval(updatePresenterBanner, 1500);
  }

  EFZ.openLesson = openLesson;
  EFZ.goToSlide = goToSlide;
  EFZ.setAppMode = setAppMode;
  EFZ.isSoundOn = () => state.soundOn;
  EFZ.isVideoOn = () => state.videoOn;
  EFZ.toggleZoom = toggleZoom;
  EFZ.toggleReel = toggleReel;

  let booted = false;
  function boot() {
    if (booted) return;
    collectEls();
    if (!els.hubView || !els.workspaceView) return;
    booted = true;

    if (IS_STAGE_MODE) {
      if (document.body) document.body.classList.add('is-stage-mode');
      els.hubView.hidden = true;
      els.workspaceView.hidden = false;
      const saved = safeGet(STORAGE_KEYS.SYNC, null);
      if (saved && saved.lessonId === state.lessonId) {
        applyRemoteState(saved);
      } else {
        renderStageOnly();
      }
      if (bc) bc.postMessage({ type: 'EFZ_STAGE_READY' });
      if (global.opener && !global.opener.closed) {
        try { global.opener.postMessage({ type: 'EFZ_STAGE_READY' }, '*'); } catch (_) { /* noop */ }
      }
      return;
    }

    renderCastStrip();
    bindEvents();
    renderApp();
  }

  EFZ.boot = boot;
  if (document.readyState !== 'loading') {
    boot();
  } else {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  }
})(window);
