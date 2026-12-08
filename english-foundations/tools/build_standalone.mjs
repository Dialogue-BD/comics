import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';

const BASE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REPO_ROOT = path.resolve(BASE, '..');
const BRAND_SOURCE = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, 'brand', 'source.json'), 'utf8'));
const SHORT_COMMIT = String(BRAND_SOURCE.bundledCommit || 'a53d061').slice(0, 7);

function svgToDataUri(filePath) {
  const b64 = fs.readFileSync(filePath).toString('base64');
  return `data:image/svg+xml;base64,${b64}`;
}

const BRAND_DATA = {
  logoDataUri: svgToDataUri(path.join(REPO_ROOT, 'brand', 'dialogue-logo.svg')),
  markDataUri: svgToDataUri(path.join(REPO_ROOT, 'brand', 'dialogue-logomark-d.svg')),
  faviconDataUri: svgToDataUri(path.join(REPO_ROOT, 'brand', 'favicon.svg'))
};

const JS_FILES = [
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
  'js/pdf-export.js',
  'js/print.js',
  'js/student-coach.js',
  'js/app.js'
];

function buildBrandFragments(standalone) {
  const logoSrc = standalone ? BRAND_DATA.logoDataUri : `../brand/dialogue-logo.png?v=${SHORT_COMMIT}`;
  const markSrc = standalone ? BRAND_DATA.markDataUri : `../brand/dialogue-logomark-d.svg?v=${SHORT_COMMIT}`;
  const faviconSrc = standalone ? BRAND_DATA.faviconDataUri : `../favicon.svg?v=${SHORT_COMMIT}`;

  const faviconLinks = standalone
    ? `<link rel="icon" type="image/svg+xml" href="${faviconSrc}">`
    : `<link rel="icon" type="image/svg+xml" href="../favicon.svg?v=${SHORT_COMMIT}">\n  <link rel="icon" type="image/png" href="../favicon.png?v=${SHORT_COMMIT}">\n  <link rel="apple-touch-icon" href="../apple-touch-icon.png?v=${SHORT_COMMIT}">`;

  const logoChip = standalone
    ? `<a class="logo-chip" href="#hub" data-standalone="true" aria-label="Dialogue — Curriculum Home">
          <img src="${logoSrc}" alt="Dialogue — English &amp; Skills Center" decoding="async" onerror="this.style.display='none';if(this.nextElementSibling)this.nextElementSibling.style.display='inline';">
          <span class="logo-fallback">Dialogue</span>
        </a>`
    : `<a class="logo-chip" href="../" aria-label="Dialogue — All Activities">
          <img src="${logoSrc}" alt="Dialogue — English &amp; Skills Center" decoding="async" onerror="this.style.display='none';if(this.nextElementSibling)this.nextElementSibling.style.display='inline';">
          <span class="logo-fallback">Dialogue</span>
        </a>`;

  const heroLogo = `<div class="hub-hero-brand-card">
            <img src="${logoSrc}" alt="Dialogue — English &amp; Skills Center" decoding="async">
          </div>`;

  const blackoutEmblem = `<div class="blackout-emblem" aria-hidden="true">
              <img src="${logoSrc}" alt="Dialogue" decoding="async">
            </div>`;

  const stageBezelMark = `<div class="stage-bezel-mark">
          <img src="${markSrc}" alt="Dialogue" decoding="async">
        </div>`;

  const guideLogo = `<div class="guide-brand-chip">
            <img src="${logoSrc}" alt="Dialogue" decoding="async">
          </div>`;

  const footerLogo = `<div class="dialogue-footer-medallion">
            <img src="${logoSrc}" alt="Dialogue — English &amp; Skills Center" decoding="async">
          </div>`;

  const brandPayload = {
    name: 'Dialogue',
    fullName: 'Dialogue — English & Skills Center',
    program: 'Dialogue Professional Skills Development Program (PSDP)',
    address: 'Ward No. 26, Rajshahi City Corporation, Rajshahi, Bangladesh',
    email: 'bd.dialogue@simbd.org',
    web: 'dialogue-bd.com',
    logoSrc,
    markSrc,
    faviconSrc
  };

  const brandVarsScript = `<script>
window.EFZ = window.EFZ || {};
window.EFZ.BRAND = ${JSON.stringify(brandPayload)};
  </script>`;

  return {
    faviconLinks,
    logoChip,
    heroLogo,
    blackoutEmblem,
    stageBezelMark,
    guideLogo,
    footerLogo,
    brandVarsScript
  };
}

function parseArgs(argv) {
  let artifactPath = null;
  let embedMedia = false;
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--artifact' && argv[i + 1]) {
      artifactPath = path.resolve(argv[i + 1]);
      i += 1;
    } else if (argv[i] === '--embed-media') {
      embedMedia = true;
    }
  }
  return { artifactPath, embedMedia };
}

function escapeStyle(css) {
  return css.replace(/<\/style/gi, () => '<\\/style');
}

function escapeScript(js) {
  return js.replace(/<\/script/gi, () => '<\\/script');
}

function buildEmbeddedMediaJson() {
  const pyCode = `
import base64, io, json, os, subprocess
from PIL import Image

base = ${JSON.stringify(BASE)}
scratch_root = '/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/12ba704e-b513-4a39-b354-c8dd50e0084b/scratch'
video_cache_dir = os.path.join(scratch_root, 'video_embed_cache')
sound_cache_dir = os.path.join(scratch_root, 'sound_embed_cache')
os.makedirs(video_cache_dir, exist_ok=True)
os.makedirs(sound_cache_dir, exist_ok=True)
out = {}

def add_webp_dir(dirpath, prefix, tw, quality):
    if not os.path.isdir(dirpath):
        return
    for fn in sorted(os.listdir(dirpath)):
        if not fn.endswith('.webp'):
            continue
        with Image.open(os.path.join(dirpath, fn)) as im:
            im = im.convert('RGB')
            w, h = im.size
            th = max(1, round(h * (tw / w)))
            buf = io.BytesIO()
            im.resize((tw, th), Image.Resampling.LANCZOS).save(buf, 'WEBP', quality=quality, method=6)
            b64 = base64.b64encode(buf.getvalue()).decode('ascii')
            out[f'{prefix}/{fn}'] = f'data:image/webp;base64,{b64}'

add_webp_dir(os.path.join(base, 'media', 'photos'), 'media/photos', 320, 60)
add_webp_dir(os.path.join(base, 'media', 'photos', 'disambig'), 'media/photos/disambig', 260, 56)

sounds_dir = os.path.join(base, 'media', 'sounds')
if os.path.isdir(sounds_dir):
    for fn in sorted(os.listdir(sounds_dir)):
        if not fn.endswith('.mp3'):
            continue
        src_p = os.path.join(sounds_dir, fn)
        st = os.stat(src_p)
        tag = f'{int(st.st_mtime)}_{st.st_size}_22k_32k_3s'
        cached_p = os.path.join(sound_cache_dir, fn)
        meta_p = os.path.join(sound_cache_dir, fn + '.tag')
        need_build = True
        if os.path.exists(cached_p) and os.path.exists(meta_p):
            try:
                if open(meta_p).read().strip() == tag and os.path.getsize(cached_p) > 400:
                    need_build = False
            except Exception:
                need_build = True
        if need_build:
            subprocess.run([
                'ffmpeg', '-y', '-i', src_p,
                '-t', '3.0', '-ac', '1', '-ar', '22050', '-b:a', '32k',
                cached_p
            ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            with open(meta_p, 'w') as mf:
                mf.write(tag)
        raw = open(cached_p, 'rb').read()
        b64 = base64.b64encode(raw).decode('ascii')
        out[f'media/sounds/{fn}'] = f'data:audio/mpeg;base64,{b64}'

videos_dir = os.path.join(base, 'media', 'videos')
if os.path.isdir(videos_dir):
    for fn in sorted(os.listdir(videos_dir)):
        if not fn.endswith('.mp4'):
            continue
        src_p = os.path.join(videos_dir, fn)
        st = os.stat(src_p)
        tag = f'{int(st.st_mtime)}_{st.st_size}_240x180_fps14_crf34'
        cached_p = os.path.join(video_cache_dir, fn)
        meta_p = os.path.join(video_cache_dir, fn + '.tag')
        need_build = True
        if os.path.exists(cached_p) and os.path.exists(meta_p):
            try:
                if open(meta_p).read().strip() == tag and os.path.getsize(cached_p) > 1200:
                    need_build = False
            except Exception:
                need_build = True
        if need_build:
            subprocess.run([
                'ffmpeg', '-y', '-i', src_p,
                '-vf', 'scale=240:180:force_original_aspect_ratio=increase,crop=240:180,fps=14',
                '-c:v', 'libx264', '-profile:v', 'baseline', '-level', '3.0',
                '-pix_fmt', 'yuv420p', '-crf', '34', '-an', '-movflags', '+faststart',
                cached_p
            ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            with open(meta_p, 'w') as mf:
                mf.write(tag)
        raw = open(cached_p, 'rb').read()
        b64 = base64.b64encode(raw).decode('ascii')
        out[f'media/videos/{fn}'] = f'data:video/mp4;base64,{b64}'

print(json.dumps(out, separators=(',', ':')))
`;
  return execFileSync('python3', ['-c', pyCode], { maxBuffer: 64 * 1024 * 1024 }).toString('utf8').trim();
}

function buildEmbeddedCoachPayload() {
  const manifestPath = path.join(BASE, 'media', 'coach', 'manifest.json');
  let rawManifest = { v: '0', voice: '', model: '', clips: {} };
  if (fs.existsSync(manifestPath)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
      if (parsed && typeof parsed === 'object' && parsed.clips) {
        rawManifest = parsed;
      }
    } catch (_) { /* keep empty */ }
  }
  const pyCode = `
import base64, json, os, subprocess

base = ${JSON.stringify(BASE)}
manifest_path = ${JSON.stringify(manifestPath)}
manifest = {'v': '0', 'voice': '', 'model': '', 'clips': {}}
if os.path.exists(manifest_path):
    try:
        manifest = json.load(open(manifest_path, encoding='utf-8'))
    except Exception:
        pass

scratch_root = '/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/12ba704e-b513-4a39-b354-c8dd50e0084b/scratch'
cache_dir = os.path.join(scratch_root, 'coach_embed_cache')
os.makedirs(cache_dir, exist_ok=True)

entries = list((manifest.get('clips') or {}).items())
prioritized = (
    [e for e in entries if e[0].startswith('common_')]
    + [e for e in entries if e[0].startswith('L01_')]
)

MAX_RAW_BYTES = 700 * 1024
total_raw = 0
embedded_clips = {}
inline_audio = {}
data_uri_by_file = {}
skipped_after_budget = 0

for cid, meta in prioritized:
    if not meta or not meta.get('path'):
        continue
    abs_path = os.path.join(base, meta['path'])
    if not os.path.exists(abs_path):
        continue
    if abs_path not in data_uri_by_file:
        if not (cid.startswith('common_') or cid.startswith('L01_')) and total_raw + 2000 > MAX_RAW_BYTES:
            skipped_after_budget += 1
            if skipped_after_budget > 20:
                break
            continue
        st = os.stat(abs_path)
        tag = f'{int(st.st_mtime)}_{st.st_size}_22k_24k'
        safe_name = meta['path'].replace('/', '__')
        cached_p = os.path.join(cache_dir, safe_name)
        meta_p = os.path.join(cache_dir, safe_name + '.tag')
        need_build = True
        if os.path.exists(cached_p) and os.path.exists(meta_p):
            try:
                if open(meta_p).read().strip() == tag and os.path.getsize(cached_p) > 300:
                    need_build = False
            except Exception:
                need_build = True
        if need_build:
            subprocess.run([
                'ffmpeg', '-y', '-hide_banner', '-loglevel', 'error', '-i', abs_path,
                '-ac', '1', '-ar', '22050', '-codec:a', 'libmp3lame', '-b:a', '24k', '-f', 'mp3',
                cached_p
            ], check=True)
            with open(meta_p, 'w') as mf:
                mf.write(tag)
        raw = open(cached_p, 'rb').read()
        if total_raw + len(raw) > MAX_RAW_BYTES:
            skipped_after_budget += 1
            continue
        total_raw += len(raw)
        b64 = base64.b64encode(raw).decode('ascii')
        data_uri_by_file[abs_path] = f'data:audio/mpeg;base64,{b64}'
    inline_audio[cid] = data_uri_by_file[abs_path]
    embedded_clips[cid] = meta

print(json.dumps({
    'manifest': {
        'v': manifest.get('v', '0'),
        'voice': manifest.get('voice', ''),
        'model': manifest.get('model', ''),
        'clips': embedded_clips,
    },
    'inline': inline_audio,
}, separators=(',', ':')))
`;
  const parsedOut = JSON.parse(execFileSync('python3', ['-c', pyCode], { maxBuffer: 64 * 1024 * 1024 }).toString('utf8').trim());
  return {
    manifestJson: JSON.stringify(parsedOut.manifest),
    inlineJson: JSON.stringify(parsedOut.inline)
  };
}

function buildInlineManifestJson() {
  const manifestPath = path.join(BASE, 'media', 'coach', 'manifest.json');
  if (!fs.existsSync(manifestPath)) return null;
  try {
    const parsed = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    const clips = parsed && parsed.clips ? parsed.clips : null;
    if (!clips || !Object.keys(clips).length) return null;
    const compactClips = {};
    for (const [cid, meta] of Object.entries(clips)) {
      if (!meta || !meta.path) continue;
      compactClips[cid] = {
        p: String(meta.path).replace(/^media\/coach\//, ''),
        t: meta.text || '',
        d: meta.dur || 0
      };
      if (meta.spk && meta.spk !== 'maya') compactClips[cid].s = meta.spk;
    }
    if (!Object.keys(compactClips).length) return null;
    return JSON.stringify({
      v: parsed.v || '0',
      voice: parsed.voice || '',
      model: parsed.model || '',
      clips: compactClips
    });
  } catch (_) {
    return null;
  }
}

function buildHtml({ standalone = false, embedMedia = false } = {}) {
  const template = fs.readFileSync(path.join(BASE, 'src-template.html'), 'utf8');
  const css = escapeStyle(fs.readFileSync(path.join(BASE, 'styles.css'), 'utf8'));
  const brand = buildBrandFragments(standalone);

  const inlineCss = `<style>\n${css}\n  </style>`;
  const scriptBlocks = JS_FILES.map(rel => {
    const raw = fs.readFileSync(path.join(BASE, rel), 'utf8');
    const safe = escapeScript(raw).trimEnd();
    return `  <script>\n/* === ${rel} === */\n${safe}\n  </script>`;
  });

  if (embedMedia) {
    const mediaJson = buildEmbeddedMediaJson();
    const coach = buildEmbeddedCoachPayload();
    const embedBlock = `  <script>\nwindow.EFZ = window.EFZ || {};\nwindow.EFZ.MEDIA_INLINE = ${mediaJson};\nwindow.EFZ.COACH_MANIFEST = ${coach.manifestJson};\nwindow.EFZ.COACH_INLINE = ${coach.inlineJson};\n  </script>`;
    scriptBlocks.splice(1, 0, embedBlock);
  } else {
    const inlineManifestJson = buildInlineManifestJson();
    if (inlineManifestJson) {
      const manifestBlock = `  <script>\nwindow.EFZ = window.EFZ || {};\nwindow.EFZ.COACH_MANIFEST = ${inlineManifestJson};\n  </script>`;
      scriptBlocks.splice(1, 0, manifestBlock);
    }
  }

  const out = template
    .replace('<!-- EFZ_FAVICON_LINKS -->', () => brand.faviconLinks)
    .replace('<!-- EFZ_INLINE_CSS -->', () => inlineCss)
    .replace('<!-- EFZ_LOGO_CHIP -->', () => brand.logoChip)
    .replace('<!-- EFZ_HERO_LOGO -->', () => brand.heroLogo)
    .replace('<!-- EFZ_STUDENT_HERO_LOGO -->', () => brand.heroLogo)
    .replace('<!-- EFZ_FOOTER_LOGO -->', () => brand.footerLogo)
    .replace('<!-- EFZ_BLACKOUT_EMBLEM -->', () => brand.blackoutEmblem)
    .replace('<!-- EFZ_STAGE_BEZEL_MARK -->', () => brand.stageBezelMark)
    .replace('<!-- EFZ_GUIDE_LOGO -->', () => brand.guideLogo)
    .replace('<!-- EFZ_BRAND_VARS -->', () => brand.brandVarsScript)
    .replace('<!-- EFZ_INLINE_SCRIPTS -->', () => scriptBlocks.join('\n'));

  const expectedPlaceholders = [
    'EFZ_FAVICON_LINKS',
    'EFZ_INLINE_CSS',
    'EFZ_LOGO_CHIP',
    'EFZ_HERO_LOGO',
    'EFZ_STUDENT_HERO_LOGO',
    'EFZ_FOOTER_LOGO',
    'EFZ_BLACKOUT_EMBLEM',
    'EFZ_STAGE_BEZEL_MARK',
    'EFZ_GUIDE_LOGO',
    'EFZ_BRAND_VARS',
    'EFZ_INLINE_SCRIPTS'
  ];
  for (const key of expectedPlaceholders) {
    assert.ok(!out.includes(key), `${key} placeholder remained`);
  }

  return out;
}

const { artifactPath, embedMedia } = parseArgs(process.argv.slice(2));

const repoHtml = buildHtml({ standalone: false, embedMedia: false });
const repoOutPath = path.join(BASE, 'index.html');
fs.writeFileSync(repoOutPath, repoHtml, 'utf8');
console.log(`Built repo bundle: ${repoOutPath} (${Buffer.byteLength(repoHtml, 'utf8')} bytes)`);

if (artifactPath) {
  const artifactHtml = buildHtml({ standalone: true, embedMedia });
  fs.mkdirSync(path.dirname(artifactPath), { recursive: true });
  fs.writeFileSync(artifactPath, artifactHtml, 'utf8');
  console.log(`Built standalone artifact: ${artifactPath} (${Buffer.byteLength(artifactHtml, 'utf8')} bytes)`);
}
