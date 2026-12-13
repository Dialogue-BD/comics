# Kotha Cards (Bhalo Bhashay) — Native Android

Native Kotlin + Jetpack Compose Android app rebuilt with 1:1 visual and functional parity from [`twinhall/picture-this-bangla`](https://github.com/twinhall/picture-this-bangla), engineered to stay effortlessly synced as the web deck grows toward 10,000+ terms.

## Features
- **Card Browsing & 3D Flip**: Tap or swipe horizontally to flip between the Picture side and Questions side, with landscape **Side by Side** mode, **Themes** filter, **Card N of M** number jumper, and deep-link support (`/kotha-cards/?card=...`, `/c/<edition>/<number>`).
- **Audio & Listening Hints**: Tap title speakers, per-picture **Listening Hints** (with glowing amber label highlights at exact `label-boxes` coordinates), and back-of-card **Discussion Question** speakers.
- **Coach Me! (GPA Listen & Point)**: Dynamic ink-cropped 6-picture grid with Bangla prompts, **🐢 Slower (0.8×)** mode, **Auto voice**, clickable collocation chips, gentle no-penalty recasts, and automatic advance to unseen cards.
- **Audio Match**: 12-tile listening & picture matching game with session history, zero-penalty recasts, and automatic 6-pair deals.
- **Bilingual Word Search**: Instant local search in **English**, **বাংলা**, **Banglish** (`pani`, `bhalo achi`, `ek sho taka`), regional Bangla aliases (`জল` → `পানি`), WordNet related words, and card-mate semantic parallels.
- **Report a Problem & About**: Bilingual (`English` / `বাংলা`) step-by-step wizard with native microphone recording (`MediaRecorder`), offline report queueing, and the full **About Bhalo Bhashay** story screen.

## Keeping Web & Android in Sync

### 1. One-Command Git Sync (for new builds / releases)
Pulls `twinhall/picture-this-bangla` (`main`), parses all 8 `.js` data files into Android JSON assets, refreshes launcher icons/brand art, syncs media, and prints a **Parity Diff Report** (flagging if `index.html`, `search.js`, `report-wizard.js`, or `about.html` changed upstream):

```bash
cd picture-this-bangla-native
./scripts/sync-web.sh
```

### 2. Scaling Past 10,000+ Terms (`--bundle-mode`)
The sync script supports three packaging modes without changing any Kotlin code:
- `--bundle-mode hybrid` *(default)*: Bundles all deck JSON + card art + word & title audio (~105 MB APK), while streaming & disk-caching Coach Me! (`nurturer-audio/`) and Question (`question-audio/`) clips from `bhalo-bhashay.com`.
- `--bundle-mode starter`: Bundles only the first 25 Tier-1 cards' art/audio + full metadata & search index (~15 MB APK forever, even at 10,000+ terms).
- `--bundle-mode full`: Bundles every image and all 15,300+ MP3s into the APK (~360 MB).

### 3. Truly Random Cards + Smart Offline Fallback
- **New card** draws via `java.security.SecureRandom` at runtime (never a fixed seed or repeating order) and prefetches a lookahead queue of 4 upcoming cards so taps feel instant.
- When offline, random draws automatically narrow to locally bundled/cached cards and downloaded theme packs.
- **In-App OTA Sync**: Under `⚑ → Offline packs & Web sync`, users can also pull newly published cards/themes/audio directly from `https://bhalo-bhashay.com/kotha-cards/` without rebuilding the APK.

## Building & Testing
```bash
cd picture-this-bangla-native/android
export JAVA_HOME="/Applications/Android Studio.app/Contents/jbr/Contents/Home"
./gradlew testDebugUnitTest
./gradlew assembleDebug
```
The debug APK is written to `android/app/build/outputs/apk/debug/app-debug.apk`.
