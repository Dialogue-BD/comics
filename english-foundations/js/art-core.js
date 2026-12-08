(function (global) {
  'use strict';
  const EFZ = global.EFZ = global.EFZ || {};
  const NS = 'http://www.w3.org/2000/svg';
  let globalUid = 0;

  const COLORS = {
    red: { main: '#D94B3D', dark: '#9B2B21', light: '#F8B4AC' },
    blue: { main: '#2B6CB0', dark: '#1B4677', light: '#9BC6F5' },
    sky_blue: { main: '#5CAEE8', dark: '#2E78B0', light: '#CBE8FA' },
    black: { main: '#232825', dark: '#101412', light: '#4E5752' },
    white: { main: '#FAF8F2', dark: '#D6D1C4', light: '#FFFFFF' },
    yellow: { main: '#EAB308', dark: '#B48204', light: '#FDE68A' },
    green: { main: '#2D8A4E', dark: '#1B5A31', light: '#9AE6B4' },
    orange: { main: '#EA7A24', dark: '#B45309', light: '#FDBA74' },
    purple: { main: '#7E4BB8', dark: '#542B87', light: '#D8B4FE' },
    pink: { main: '#E26296', dark: '#AA3565', light: '#FBCFE8' },
    brown: { main: '#8B5A3C', dark: '#5C3822', light: '#C49A7B' },
    gold: { main: '#C99F53', dark: '#8C6A2A', light: '#F2DDA8' },
    gray: { main: '#839188', dark: '#515D55', light: '#CBD5CE' }
  };

  function el(parent, tag, attrs) {
    const node = document.createElementNS(NS, tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v == null) continue;
        if (k === 'text') node.textContent = String(v);
        else node.setAttribute(k, String(v));
      }
    }
    if (parent) parent.appendChild(node);
    return node;
  }

  function ensureSvgContext(svg) {
    if (!svg.__efzUid) {
      svg.__efzUid = ++globalUid;
      svg.__efzDefs = el(svg, 'defs');
      svg.insertBefore(svg.__efzDefs, svg.firstChild);
      svg.__efzGradCache = Object.create(null);
      svg.__efzClipCounter = 0;
    }
    return svg;
  }

  function makeGrad(svg, stops, opts) {
    ensureSvgContext(svg);
    const key = JSON.stringify([stops, opts || {}]);
    if (svg.__efzGradCache[key]) return svg.__efzGradCache[key];
    const id = 'efz-g-' + svg.__efzUid + '-' + Object.keys(svg.__efzGradCache).length;
    const o = opts || {};
    const g = el(svg.__efzDefs, o.radial ? 'radialGradient' : 'linearGradient', o.radial
      ? { id, cx: o.cx || '40%', cy: o.cy || '35%', r: o.r || '70%' }
      : { id, x1: o.x1 != null ? o.x1 : '0%', y1: o.y1 != null ? o.y1 : '0%', x2: o.x2 != null ? o.x2 : '0%', y2: o.y2 != null ? o.y2 : '100%' });
    for (const s of stops) {
      el(g, 'stop', {
        offset: s[0],
        'stop-color': s[1],
        'stop-opacity': s[2] != null ? s[2] : 1
      });
    }
    const ref = 'url(#' + id + ')';
    svg.__efzGradCache[key] = ref;
    return ref;
  }

  function makeClip(svg, builderFn) {
    ensureSvgContext(svg);
    const id = 'efz-c-' + svg.__efzUid + '-' + (++svg.__efzClipCounter);
    const cp = el(svg.__efzDefs, 'clipPath', { id });
    builderFn(cp);
    return 'url(#' + id + ')';
  }

  function getPalette(colorName, tone) {
    const base = COLORS[colorName] || COLORS.blue;
    if (!tone) return base;
    if (tone === 'dark') return { main: base.dark, dark: '#101613', light: base.main };
    if (tone === 'light') return { main: base.light, dark: base.main, light: '#FFFFFF' };
    if (tone === 'bright') return { main: base.light, dark: base.main, light: '#FFFBEB' };
    return base;
  }

  const REGISTRY = Object.create(null);

  function register(key, fn) {
    REGISTRY[key] = fn;
  }

  function registerMany(map) {
    for (const [k, fn] of Object.entries(map)) {
      REGISTRY[k] = fn;
    }
  }

  function normalizeSpec(spec) {
    if (!spec) return { key: 'placeholder' };
    if (typeof spec === 'string') return { key: spec };
    return Object.assign({}, spec);
  }

  // Photos for one art spec: [photo] when it resolves directly; for a count with no dedicated
  // count photo, N photos (distinct reel shots where the key has a reel, else the base photo repeated).
  function photoList(spec) {
    if (!EFZ.MEDIA) return null;
    const direct = EFZ.MEDIA.resolvePhoto(spec);
    if (direct) return [direct];
    const s = normalizeSpec(spec);
    const n = Math.min(Number(s.count) || 0, 6);
    if (n < 2 || s.key === 'mashup') return null;
    const base = EFZ.MEDIA.resolvePhoto(Object.assign({}, s, { count: 0, pointer: null }));
    if (!base) return null;
    // Prefer hand-picked look-alikes (boy_alt1, boy_alt2…), then reel shots, then the base photo again.
    const P = EFZ.MEDIA.PHOTOS || {};
    const alts = [];
    for (let i = 1; P[base.photoKey + '_alt' + i]; i++) alts.push(EFZ.MEDIA.resolvePhoto(base.photoKey + '_alt' + i));
    const reel = !alts.length && EFZ.MEDIA.REELS && (EFZ.MEDIA.REELS[s.key] || EFZ.MEDIA.REELS[base.photoKey]);
    const shots = alts.length ? alts : (reel && Array.isArray(reel.shots) && !s.sameShot
      ? reel.shots.map(sh => ({ src: EFZ.MEDIA.getSrc(sh.src), alt: sh.alt, pos: sh.pos || '50% 50%' }))
      : []);
    const out = [];
    for (let i = 0; i < n; i++) out.push(i === 0 ? base : (shots[i - 1] || base));
    return out;
  }

  function has(spec) {
    if (photoList(spec)) return true;
    const s0 = normalizeSpec(spec);
    if (s0.key === 'mashup' && s0.relation !== 'riding' && Array.isArray(s0.items) && s0.items.length) {
      // Every item of a photo mashup must have a photo (or a drawing) of its own.
      return s0.items.every(it => has(it));
    }
    const s = normalizeSpec(spec);
    if (s.key && s.key.startsWith('flag:')) return Boolean(REGISTRY['flag'] || REGISTRY[s.key]);
    if (s.key === 'mashup') return Boolean(REGISTRY['mashup']);
    return Boolean(REGISTRY[s.key]);
  }

  function drawSingleItem(svg, parent, spec) {
    const fn = REGISTRY[spec.key];
    if (fn) {
      fn(svg, parent, spec);
      return;
    }
    if (spec.key && spec.key.startsWith('flag:') && REGISTRY['flag']) {
      REGISTRY['flag'](svg, parent, Object.assign({}, spec, { country: spec.key.slice(5) }));
      return;
    }
    // Clean visual fallback badge if ever missing
    el(parent, 'circle', { cx: 100, cy: 100, r: 58, fill: '#E8E3D4', stroke: '#103D21', 'stroke-width': 3 });
    el(parent, 'text', {
      x: 100, y: 106, 'text-anchor': 'middle',
      'font-size': 18, 'font-weight': 700, fill: '#103D21'
    }).textContent = spec.key || '?';
  }

  function drawModifiersBefore(svg, root, s) {
    if (s.bg) {
      const bgColors = {
        day: ['#CBEBFB', '#EBF7FD'],
        night: ['#0E223A', '#1B3A5C'],
        dark: ['#141C18', '#25312B'],
        bright: ['#FFF7C2', '#FFE875'],
        light: ['#FAF9F2', '#EEF3EE'],
        sky_blue: ['#63B7F0', '#BCE4FC'],
        warm: ['#FDE6CC', '#FFF5E8'],
        cold: ['#D7EEF9', '#EFF9FD']
      };
      const pair = bgColors[s.bg] || ['#F3EFE4', '#FAF7F0'];
      el(root, 'rect', {
        x: 6, y: 6, width: 188, height: 188, rx: 24,
        fill: makeGrad(svg, [['0%', pair[0]], ['100%', pair[1]]])
      });
    }
    if (s.colorSwatchOnly) return;
  }

  function drawModifiersAfter(svg, root, s) {
    if (s.temp === 'hot') {
      const g = el(root, 'g', { stroke: '#D9533F', 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round', opacity: 0.85 });
      el(g, 'path', { d: 'M72 34 C66 24, 78 18, 72 8' });
      el(g, 'path', { d: 'M100 30 C94 20, 106 14, 100 4' });
      el(g, 'path', { d: 'M128 34 C122 24, 134 18, 128 8' });
    } else if (s.temp === 'cold') {
      const g = el(root, 'g', { stroke: '#2B83BA', 'stroke-width': 3, 'stroke-linecap': 'round' });
      for (const [cx, cy] of [[32, 34], [168, 34], [164, 162]]) {
        el(g, 'line', { x1: cx - 8, y1: cy, x2: cx + 8, y2: cy });
        el(g, 'line', { x1: cx, y1: cy - 8, x2: cx, y2: cy + 8 });
        el(g, 'line', { x1: cx - 5, y1: cy - 5, x2: cx + 5, y2: cy + 5 });
        el(g, 'line', { x1: cx - 5, y1: cy + 5, x2: cx + 5, y2: cy - 5 });
      }
    }
    if (s.age === 'new') {
      const g = el(root, 'g', { fill: '#EAB308' });
      for (const [cx, cy, r] of [[162, 32, 10], [34, 42, 7]]) {
        el(g, 'path', {
          d: `M${cx} ${cy - r} L${cx + r * 0.28} ${cy - r * 0.28} L${cx + r} ${cy} L${cx + r * 0.28} ${cy + r * 0.28} L${cx} ${cy + r} L${cx - r * 0.28} ${cy + r * 0.28} L${cx - r} ${cy} L${cx - r * 0.28} ${cy - r * 0.28} Z`
        });
      }
    } else if (s.age === 'old') {
      // Subtle patched/weathered corner marks
      const g = el(root, 'g', { stroke: '#8B5A3C', 'stroke-width': 2.5, fill: 'none', opacity: 0.75 });
      el(g, 'path', { d: 'M24 166 L38 152 M24 156 L34 166' });
      el(g, 'circle', { cx: 168, cy: 162, r: 9, 'stroke-dasharray': '3 3' });
    }
    if (s.badge === 'fake') {
      const g = el(root, 'g');
      el(g, 'rect', { x: 14, y: 14, width: 172, height: 172, rx: 22, fill: 'none', stroke: '#D9533F', 'stroke-width': 3, 'stroke-dasharray': '8 6' });
      el(g, 'rect', { x: 120, y: 14, width: 62, height: 26, rx: 10, fill: '#D9533F' });
      el(g, 'text', { x: 151, y: 31, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 800, fill: '#fff', text: 'FAKE' });
    } else if (s.badge === 'real') {
      const g = el(root, 'g');
      el(g, 'circle', { cx: 166, cy: 32, r: 16, fill: '#2D8A4E' });
      el(g, 'path', { d: 'M158 32 L164 38 L175 25', fill: 'none', stroke: '#fff', 'stroke-width': 3.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    }
    if (s.pointer === 'this') {
      const g = el(root, 'g', { transform: 'translate(14, 144)' });
      el(g, 'circle', { cx: 16, cy: 16, r: 16, fill: '#103D21' });
      el(g, 'path', { d: 'M10 18 L22 10 L18 22 Z', fill: '#F3E4BC' });
    } else if (s.pointer === 'that') {
      const g = el(root, 'g', { transform: 'translate(132, 14)' });
      el(g, 'path', { d: 'M4 26 L44 6', stroke: '#D9533F', 'stroke-width': 4, 'stroke-dasharray': '5 4', 'stroke-linecap': 'round' });
      el(g, 'polygon', { points: '48,4 36,4 42,14', fill: '#D9533F' });
    }
    if (s.crossed) {
      const g = el(root, 'g');
      el(g, 'circle', { cx: 100, cy: 100, r: 82, fill: 'none', stroke: '#D94B3D', 'stroke-width': 10, opacity: 0.9 });
      el(g, 'line', { x1: 42, y1: 42, x2: 158, y2: 158, stroke: '#D94B3D', 'stroke-width': 10, 'stroke-linecap': 'round', opacity: 0.9 });
    }
  }

  function renderPhoto(photo, o, spec) {
    const wrap = document.createElement('div');
    wrap.className = 'efz-photo-wrap' + (o.className ? ' ' + o.className : '');

    const img = document.createElement('img');
    img.className = 'efz-photo';
    img.src = photo.src;
    img.alt = o.ariaLabel || photo.alt || '';
    img.loading = 'eager';
    img.decoding = 'async';
    if (!img.complete) {
      img.classList.add('is-loading');
      const revealImg = () => img.classList.remove('is-loading');
      img.addEventListener('load', revealImg, { once: true });
      img.addEventListener('error', revealImg, { once: true });
    }
    if (photo.pos) img.style.objectPosition = photo.pos;
    if (spec) {
      img.addEventListener('error', () => {
        if (!wrap.dataset || wrap.dataset.fallbackApplied || !wrap.parentNode) return;
        wrap.dataset.fallbackApplied = '1';
        const oldVid = wrap.querySelector('.efz-video');
        if (oldVid) oldVid.remove();
        try {
          const fallbackSvg = renderSvg(spec, o);
          if (fallbackSvg) wrap.replaceChild(fallbackSvg, img);
        } catch (_) { /* ignore fallback errors */ }
      });
    }
    wrap.appendChild(img);

    if (photo.video && !o.staticOnly && (!EFZ.isVideoOn || EFZ.isVideoOn())) {
      const vid = document.createElement('video');
      vid.className = 'efz-video';
      vid.src = photo.video;
      vid.poster = photo.src;
      vid.autoplay = true;
      vid.loop = true;
      vid.muted = true;
      vid.defaultMuted = true;
      vid.playsInline = true;
      vid.preload = 'auto';
      vid.setAttribute('aria-hidden', 'true');
      vid.setAttribute('muted', '');
      vid.setAttribute('playsinline', '');
      vid.setAttribute('autoplay', '');
      vid.setAttribute('loop', '');
      if (photo.pos) vid.style.objectPosition = photo.pos;
      const markPlaying = () => vid.classList.add('is-playing');
      vid.addEventListener('loadeddata', markPlaying, { once: true });
      vid.addEventListener('playing', markPlaying);
      vid.addEventListener('error', () => {
        vid.classList.remove('is-playing');
        if (vid.parentNode) vid.remove();
      });
      wrap.appendChild(vid);
      try {
        const playPromise = vid.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {});
        }
      } catch (_) { /* ignore headless autoplay errors */ }
    }

    if (photo.crossed) {
      const ov = document.createElement('div');
      ov.className = 'efz-photo-not-overlay';
      ov.setAttribute('aria-hidden', 'true');
      const mark = document.createElement('span');
      mark.className = 'not-mark';
      mark.textContent = '✕';
      const word = document.createElement('span');
      word.className = 'not-word';
      word.textContent = 'NOT';
      ov.appendChild(mark);
      ov.appendChild(word);
      wrap.appendChild(ov);
    }

    if (photo.badge === 'real' || photo.badge === 'fake') {
      const bdg = document.createElement('span');
      bdg.className = 'efz-photo-badge ' + (photo.badge === 'real' ? 'is-real' : 'is-fake');
      bdg.setAttribute('aria-hidden', 'true');
      const bm = document.createElement('span');
      bm.className = 'badge-mark';
      bm.textContent = photo.badge === 'real' ? '✓' : '✕';
      const bw = document.createElement('span');
      bw.className = 'badge-word';
      bw.textContent = photo.badge === 'real' ? 'REAL' : 'FAKE';
      bdg.appendChild(bm);
      bdg.appendChild(bw);
      wrap.appendChild(bdg);
    }

    if (!o.noPtrBadge && (photo.pointer === 'this' || photo.pointer === 'that')) {
      const ptr = document.createElement('span');
      ptr.className = 'efz-photo-ptr ' + (photo.pointer === 'this' ? 'is-this' : 'is-that');
      ptr.setAttribute('aria-hidden', 'true');
      ptr.textContent = photo.pointer === 'this' ? 'THIS ●' : 'THAT ↗';
      wrap.appendChild(ptr);
    }

    if (photo.reelKey && !o.noReelBtn && EFZ.MEDIA && EFZ.MEDIA.REELS && EFZ.MEDIA.REELS[photo.reelKey]) {
      const rMeta = EFZ.MEDIA.REELS[photo.reelKey];
      const rLabel = (rMeta && rMeta.label) ? rMeta.label : photo.reelKey;
      const rbtn = document.createElement('button');
      rbtn.type = 'button';
      rbtn.className = 'efz-reel-btn';
      rbtn.dataset.reel = photo.reelKey;
      rbtn.setAttribute('aria-label', 'Show more examples: ' + rLabel + ' (E)');
      rbtn.title = 'More examples: ' + rLabel + ' (E)';
      rbtn.textContent = '⇄';
      rbtn.addEventListener('click', e => {
        e.stopPropagation();
        e.preventDefault();
        if (EFZ.toggleReel) EFZ.toggleReel(photo.reelKey);
      });
      wrap.appendChild(rbtn);
    }

    if (!o.noZoomBtn) {
      const zbtn = document.createElement('button');
      zbtn.type = 'button';
      zbtn.className = 'efz-zoom-btn';
      zbtn.setAttribute('aria-label', 'Enlarge photo (Z)');
      zbtn.title = 'Spotlight photo full-stage (Z)';
      zbtn.textContent = '⤢';
      zbtn.addEventListener('click', e => {
        e.stopPropagation();
        e.preventDefault();
        if (EFZ.toggleZoom) EFZ.toggleZoom(photo);
      });
      wrap.appendChild(zbtn);
      wrap.addEventListener('dblclick', e => {
        e.stopPropagation();
        if (EFZ.toggleZoom) EFZ.toggleZoom(photo);
      });
    }

    if (photo.sfx && !o.noSoundBtn && EFZ.MEDIA && EFZ.MEDIA.SOUNDS && EFZ.MEDIA.SOUNDS[photo.sfx]) {
      const sMeta = EFZ.MEDIA.SOUNDS[photo.sfx];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'efz-sfx-btn';
      btn.dataset.sfx = photo.sfx;
      btn.setAttribute('aria-label', 'Play real sound: ' + sMeta.label);
      btn.title = 'Play sound: ' + sMeta.label;
      btn.textContent = sMeta.emoji || '🔊';
      btn.addEventListener('click', e => {
        e.stopPropagation();
        e.preventDefault();
        EFZ.MEDIA.playSound(photo.sfx, btn);
      });
      wrap.appendChild(btn);
    }

    return wrap;
  }

  function renderPhotoMashup(spec, itemsPhotos, o) {
    const wrap = document.createElement('div');
    wrap.className = 'efz-photo-wrap efz-photo-mashup' + (spec.bubble ? ' has-bubble' : '') + (o.className ? ' ' + o.className : '');
    wrap.setAttribute('role', 'img');
    wrap.setAttribute('aria-label', o.ariaLabel || spec.alt || itemsPhotos.map(p => p.alt).join(', '));

    if (spec.bubble) {
      const bubble = document.createElement('div');
      bubble.className = 'efz-mashup-bubble';
      bubble.textContent = spec.bubble;
      wrap.appendChild(bubble);
    }

    const grid = document.createElement('div');
    grid.className = 'efz-mashup-grid';
    // Whole 4:3 photos tiled in the grid that makes them biggest for the frame (2 × 2 for four,
    // 3 × 2 for six on a wide frame, one column on a tall phone frame), never thin cropped strips.
    const n = Math.max(1, itemsPhotos.length);
    const firstCols = n <= 3 ? n : n === 4 ? 2 : n <= 9 ? 3 : 4;
    grid.style.gridTemplateColumns = `repeat(${firstCols}, minmax(0, 1fr))`;
    const fitTiles = () => {
      const W = grid.clientWidth, H = grid.clientHeight;
      if (!W || !H) return;
      const gap = parseFloat(getComputedStyle(grid).columnGap) || 0;
      let best = { w: 0, cols: firstCols };
      for (let cols = 1; cols <= n; cols++) {
        const rows = Math.ceil(n / cols);
        const w = Math.min((W - gap * (cols - 1)) / cols, ((H - gap * (rows - 1)) / rows) * 4 / 3);
        if (w > best.w + 0.5) best = { w, cols };
      }
      grid.style.gridTemplateColumns = `repeat(${best.cols}, ${Math.floor(best.w)}px)`;
    };
    if (n > 1 && typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(fitTiles).observe(grid);
    }

    itemsPhotos.forEach(itemPhoto => {
      const tile = document.createElement('div');
      tile.className = 'efz-mashup-tile';
      const img = document.createElement('img');
      img.className = 'efz-photo';
      img.src = itemPhoto.src;
      img.alt = itemPhoto.alt || '';
      img.loading = 'eager';
      img.decoding = 'async';
      if (!img.complete) {
        img.classList.add('is-loading');
        const revealImg = () => img.classList.remove('is-loading');
        img.addEventListener('load', revealImg, { once: true });
        img.addEventListener('error', revealImg, { once: true });
      }
      if (itemPhoto.pos) img.style.objectPosition = itemPhoto.pos;
      tile.appendChild(img);
      grid.appendChild(tile);
    });

    wrap.appendChild(grid);
    return wrap;
  }

  function renderSvg(spec, o) {
    const s = normalizeSpec(spec);
    const wideKeys = ['mashup', 'family_tree', 'pregnancy_announcement', 'birth_celebration', 'story_panel'];
    const vb = s.viewBox || (wideKeys.includes(s.key) ? '0 0 360 220' : '0 0 200 200');
    const svg = el(null, 'svg', {
      viewBox: vb,
      class: 'efz-art ' + (o.className || ''),
      role: 'img',
      'aria-label': o.ariaLabel || s.alt || s.key || 'illustration'
    });
    ensureSvgContext(svg);
    drawModifiersBefore(svg, svg, s);

    const count = s.count;
    if (count && count > 1 && !s.customMulti) {
      const n = Math.min(Number(count), 6);
      const layouts = {
        2: [[55, 100, 0.56], [145, 100, 0.56]],
        3: [[100, 56, 0.46], [56, 138, 0.46], [144, 138, 0.46]],
        4: [[58, 58, 0.44], [142, 58, 0.44], [58, 142, 0.44], [142, 142, 0.44]],
        5: [[52, 52, 0.37], [148, 52, 0.37], [100, 100, 0.37], [52, 148, 0.37], [148, 148, 0.37]],
        6: [[46, 56, 0.34], [100, 56, 0.34], [154, 56, 0.34], [46, 138, 0.34], [100, 138, 0.34], [154, 138, 0.34]]
      };
      const pts = layouts[n] || layouts[6];
      for (const [cx, cy, sc] of pts) {
        const g = el(svg, 'g', { transform: `translate(${cx - 100 * sc}, ${cy - 100 * sc}) scale(${sc})` });
        drawSingleItem(svg, g, s);
      }
    } else {
      let scale = 1;
      if (s.size === 'small') scale = 0.58;
      else if (s.size === 'big' || s.size === 'large') scale = 1.14;
      const g = scale === 1
        ? el(svg, 'g')
        : el(svg, 'g', { transform: `translate(${100 - 100 * scale}, ${100 - 100 * scale}) scale(${scale})` });
      drawSingleItem(svg, g, s);
    }

    drawModifiersAfter(svg, svg, s);
    return svg;
  }

  function render(spec, opts) {
    const o = opts || {};
    const s = normalizeSpec(spec);
    if (EFZ.MEDIA && typeof document !== 'undefined' && document.createElement) {
      if (s.key === 'mashup' && s.relation !== 'riding') {
        const rawItems = Array.isArray(s.items) && s.items.length ? s.items : ['cat', 'dog'];
        // A key that repeats ("two boys and one fish" → boy, boy, fish) gets a different photo each time.
        const seenKeys = Object.create(null);
        const lists = rawItems.map(it => {
          const k = typeof it === 'string' ? it : (it && !it.count ? it.key : null);
          if (!k) return photoList(it);
          const nth = seenKeys[k] = (seenKeys[k] || 0) + 1;
          if (nth === 1) return photoList(it);
          const many = photoList(Object.assign({}, typeof it === 'string' ? { key: it } : it, { count: nth }));
          return many && many[nth - 1] ? [many[nth - 1]] : photoList(it);
        });
        if (lists.length && lists.every(Boolean)) {
          return renderPhotoMashup(s, [].concat(...lists), o);
        }
      }
      const photo = EFZ.MEDIA.resolvePhoto(spec);
      if (photo) {
        return renderPhoto(photo, o, spec);
      }
      // Counting ("two men", "three eggs") with no dedicated count photo: N real photos side by side.
      if (Number(s.count) > 1 && s.key !== 'mashup') {
        const many = photoList(s);
        if (many) {
          return renderPhotoMashup(Object.assign({}, s, { alt: s.alt || (many.length + ' × ' + many[0].alt) }), many,
            Object.assign({}, o, { className: ((o.className || '') + ' efz-photo-count').trim() }));
        }
      }
    }
    return renderSvg(spec, o);
  }

  EFZ.ART = {
    COLORS,
    el,
    makeGrad,
    makeClip,
    getPalette,
    register,
    registerMany,
    normalizeSpec,
    has,
    drawSingleItem,
    render
  };
})(window);
