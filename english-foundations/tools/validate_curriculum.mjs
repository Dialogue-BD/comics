import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const BASE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// Minimal DOM mock sufficient to run SVG & slide rendering in Node
function makeMockElement(tag, ns) {
  const attrs = Object.create(null);
  const children = [];
  let _text = '';
  const el = {
    tagName: tag,
    namespaceURI: ns || 'http://www.w3.org/1999/xhtml',
    dataset: Object.create(null),
    style: Object.assign(Object.create(null), { setProperty(k, v) { this[k] = v; } }),
    classList: {
      add() {}, remove() {}, toggle() {}
    },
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
  return el;
}

const sandbox = {
  console,
  Math,
  JSON,
  Object,
  Array,
  String,
  Number,
  Boolean,
  Set,
  Map,
  RegExp,
  Date,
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
  'js/data-unit8.js',
  'js/student-coach.js'
];

for (const f of FILES) {
  const code = fs.readFileSync(path.join(BASE, f), 'utf8');
  vm.runInContext(code, sandbox, { filename: f });
}

const EFZ = sandbox.EFZ;
assert.ok(EFZ, 'EFZ global exists');
assert.ok(EFZ.COACH, 'EFZ.COACH exists');
assert.equal(EFZ.LESSONS.length, 43, `Expected 43 lessons, got ${EFZ.LESSONS.length}`);

// Check units map 1-to-1 to all 43 lessons
const unitLessonIds = EFZ.UNITS.flatMap(u => u.lessonIds);
assert.equal(unitLessonIds.length, 43, 'Units must cover all 43 lessons');
assert.deepEqual(unitLessonIds, EFZ.LESSONS.map(l => l.id), 'Unit lesson order must match LESSONS');

function norm(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"');
}

function collectArtSpecs(spec, out) {
  if (!spec) return;
  out.push(spec);
  if (typeof spec === 'object' && Array.isArray(spec.items)) {
    for (const sub of spec.items) collectArtSpecs(sub, out);
  }
}

function countVisuals(node) {
  let n = (node.tagName === 'svg' || node.tagName === 'img') ? 1 : 0;
  for (const ch of node.children || []) n += countVisuals(ch);
  return n;
}

const VALID_TYPES = new Set([
  'title', 'intro', 'contrast', 'compound', 'grid',
  'scene', 'matrix', 'tpr', 'storybook', 'review', 'form'
]);

const missingArt = [];
const missingVocab = [];
let totalSlides = 0;

for (const lesson of EFZ.LESSONS) {
  const slides = EFZ.SLIDES[lesson.id];
  assert.ok(Array.isArray(slides) && slides.length >= 4, `${lesson.id} must have >= 4 slides`);
  assert.ok(Array.isArray(lesson.props) && lesson.props.length >= 1, `${lesson.id} must list props`);

  let lessonTextCorpus = '';

  slides.forEach((slide, idx) => {
    totalSlides++;
    assert.ok(VALID_TYPES.has(slide.type), `${lesson.id} slide ${idx + 1} invalid type: ${slide.type}`);
    assert.ok(slide.script && slide.script.trim().length > 10, `${lesson.id} slide ${idx + 1} missing script`);
    assert.ok(slide.tpr && slide.tpr.trim().length > 5, `${lesson.id} slide ${idx + 1} missing tpr`);

    // Gather all art specs on slide
    const specs = [];
    if (slide.art) collectArtSpecs(slide.art, specs);
    if (Array.isArray(slide.lineArt)) slide.lineArt.forEach(a => a && collectArtSpecs(a, specs));
    if (Array.isArray(slide.beats)) slide.beats.forEach(b => b.art && collectArtSpecs(b.art, specs));
    if (Array.isArray(slide.heroArts)) slide.heroArts.forEach(a => collectArtSpecs(a, specs));
    if (slide.left) collectArtSpecs(slide.left, specs);
    if (slide.right) collectArtSpecs(slide.right, specs);
    if (slide.result) collectArtSpecs(slide.result, specs);
    if (Array.isArray(slide.items)) slide.items.forEach(it => collectArtSpecs(it.art || it, specs));
    if (Array.isArray(slide.panels)) slide.panels.forEach(pa => collectArtSpecs(pa.art, specs));
    if (Array.isArray(slide.rows)) {
      slide.rows.forEach(row => row.forEach(cell => {
        if (cell && typeof cell === 'object' && cell.art) collectArtSpecs(cell.art, specs);
      }));
    }

    for (const sp of specs) {
      if (!EFZ.ART.has(sp)) {
        missingArt.push(`${lesson.id}#${idx + 1}: ${JSON.stringify(sp)}`);
      }
    }

    // Collect searchable text on slide
    lessonTextCorpus += ' ' + JSON.stringify(slide);

    // Render slide in mock DOM to ensure no runtime exceptions and visuals present
    let rendered; try { rendered = EFZ.RENDER.renderSlide(slide, lesson, {
      profile: { name: 'Nadia', gender: 'woman' },
      captions: false,
      revealed: slide.type === 'compound',
      highlighted: [0],
      activeLine: 0
    }, {}); } catch (e) { throw new Error(`${lesson.id} slide ${idx + 1} (${slide.type} "${slide.beat}") failed to render: ${e.message}`); }
    if ((slide.type !== 'matrix' && slide.type !== 'form') || (slide.type === 'form' && slide.art) || (slide.rows && slide.rows.some(r => r.some(c => c && c.art)))) {
      assert.ok(countVisuals(rendered) >= 1, `${lesson.id} slide ${idx + 1} (${slide.type}) rendered 0 visuals`);
    }
  });

  const normCorpus = norm(lessonTextCorpus);
  for (const w of lesson.newWords) {
    const nw = norm(w).replace(/[!?.,]/g, '');
    if (!normCorpus.includes(nw)) {
      missingVocab.push(`${lesson.id}: "${w}"`);
    }
  }
}

assert.equal(missingArt.length, 0, `Unregistered visual keys:\n  ${missingArt.join('\n  ')}`);
assert.equal(missingVocab.length, 0, `Missing vocabulary in lesson slides/scripts:\n  ${missingVocab.join('\n  ')}`);

// Verify all declared photos, videos, reels, and sounds exist on disk and are non-empty
const verifyAsset = (label, relPath) => {
  const fp = path.join(BASE, relPath);
  assert.ok(fs.existsSync(fp), `Missing asset on disk for ${label}: ${relPath}`);
  assert.ok(fs.statSync(fp).size > 0, `Empty asset on disk for ${label}: ${relPath}`);
};

const photoEntries = Object.entries(EFZ.MEDIA.PHOTOS);
const declaredVideos = new Set();
for (const [k, meta] of photoEntries) {
  verifyAsset(`PHOTOS.${k}.src`, meta.src);
  if (meta.video) {
    verifyAsset(`PHOTOS.${k}.video`, meta.video);
    declaredVideos.add(meta.video);
  }
  if (meta.reel) {
    assert.ok(EFZ.MEDIA.REELS && EFZ.MEDIA.REELS[meta.reel], `Unknown reel "${meta.reel}" referenced by PHOTOS.${k}`);
  }
}

const reelEntries = Object.entries((EFZ.MEDIA && EFZ.MEDIA.REELS) || {});
let totalReelShots = 0;
for (const [rk, rmeta] of reelEntries) {
  assert.ok(rmeta && rmeta.video, `REELS.${rk} missing video`);
  verifyAsset(`REELS.${rk}.video`, rmeta.video);
  declaredVideos.add(rmeta.video);
  assert.ok(Array.isArray(rmeta.shots) && rmeta.shots.length >= 2, `REELS.${rk} must have >= 2 shots`);
  rmeta.shots.forEach((sh, i) => {
    totalReelShots++;
    verifyAsset(`REELS.${rk}.shots[${i}]`, sh.src);
  });
}

const soundEntries = Object.entries(EFZ.MEDIA.SOUNDS);
for (const [k, meta] of soundEntries) {
  verifyAsset(`SOUNDS.${k}`, meta.src);
}

console.log(`PASS: Verified ${EFZ.LESSONS.length} lessons, ${totalSlides} slides, ${EFZ.getTotalWordCount()} cumulative vocabulary items, ${photoEntries.length} photos, ${declaredVideos.size} videos, ${reelEntries.length} reels (${totalReelShots} shots), ${soundEntries.length} sounds, and 100% visual resolution.`);
