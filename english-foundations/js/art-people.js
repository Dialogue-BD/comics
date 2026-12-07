(function (global) {
  'use strict';
  const A = global.EFZ.ART;
  const { el, makeGrad, getPalette, registerMany } = A;

  const PRESETS = {
    maya: {
      skin: '#D69E7A', hair: '#2B1F1A', hairStyle: 'wavy',
      top: '#2D7D53', topType: 'blouse', gender: 'woman', age: 'adult', eyeColor: '#2B1F1A'
    },
    sam: {
      skin: '#A56C4A', hair: '#1E1916', hairStyle: 'short_beard',
      top: '#2B6CB0', topType: 'shirt', gender: 'man', age: 'adult', eyeColor: '#1E1916'
    },
    lily: {
      skin: '#C48862', hair: '#231915', hairStyle: 'pigtails',
      top: '#EAB308', topType: 'dress', gender: 'girl', age: 'child', eyeColor: '#231915'
    },
    leo: {
      skin: '#CE926B', hair: '#3B2820', hairStyle: 'baby_curl',
      top: '#5CAEE8', topType: 'onesie', gender: 'boy', age: 'baby', eyeColor: '#231915'
    },
    rosa: {
      skin: '#C68C69', hair: '#CFD6D2', hairStyle: 'bun',
      top: '#7E4BB8', topType: 'cardigan', gender: 'woman', age: 'elder', eyeColor: '#2B1F1A'
    },
    tom: {
      skin: '#D49E7B', hair: '#C8CECA', hairStyle: 'mustache',
      top: '#4A6B5D', topType: 'shirt', gender: 'man', age: 'elder', eyeColor: '#2B1F1A'
    },
    ben: {
      skin: '#D29A76', hair: '#2C211B', hairStyle: 'messy',
      top: '#2D8A4E', topType: 'hoodie', gender: 'man', age: 'young', eyeColor: '#2B1F1A'
    },
    sara: {
      skin: '#D59D79', hair: '#35251D', hairStyle: 'bob',
      top: '#E26296', topType: 'blouse', gender: 'woman', age: 'young', eyeColor: '#2B1F1A'
    },
    alex: {
      skin: '#ECC19C', hair: '#6E472B', hairStyle: 'short',
      top: '#2E5E8C', topType: 'jacket', gender: 'man', age: 'young', eyeColor: '#2E5E8C'
    }
  };

  function drawCharacter(svg, parent, presetKey, spec) {
    const base = PRESETS[presetKey] || PRESETS.maya;
    const s = spec || {};
    const topPal = s.color ? getPalette(s.color, s.tone) : { main: base.top, dark: '#1B3A29', light: '#FFFFFF' };
    const topColor = s.dressColor ? getPalette(s.dressColor).main : topPal.main;
    const skin = s.skin || base.skin;
    const hair = s.hair || base.hair;
    const g = el(parent, 'g');

    if (base.age === 'baby' || s.role === 'baby') {
      // Cute seated baby portrait
      el(g, 'ellipse', { cx: 100, cy: 175, rx: 44, ry: 12, fill: 'rgba(16,61,33,0.1)' });
      el(g, 'path', {
        d: 'M62 146 C62 116, 138 116, 138 146 L142 172 C142 180, 58 180, 58 172 Z',
        fill: topColor, stroke: '#14231A', 'stroke-width': 2.5
      });
      // Pacifier / collar detail
      el(g, 'circle', { cx: 100, cy: 130, r: 10, fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2 });
      // Chubby arms
      el(g, 'ellipse', { cx: 56, cy: 146, rx: 14, ry: 9, transform: 'rotate(-22 56 146)', fill: skin, stroke: '#14231A', 'stroke-width': 2.2 });
      el(g, 'ellipse', { cx: 144, cy: 146, rx: 14, ry: 9, transform: 'rotate(22 144 146)', fill: skin, stroke: '#14231A', 'stroke-width': 2.2 });
      // Baby head
      el(g, 'circle', { cx: 63, cy: 90, r: 9, fill: skin, stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'circle', { cx: 137, cy: 90, r: 9, fill: skin, stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'circle', { cx: 100, cy: 86, r: 38, fill: skin, stroke: '#14231A', 'stroke-width': 2.5 });
      // Baby curl
      el(g, 'path', { d: 'M94 50 C96 36, 112 36, 108 50 C105 56, 98 52, 102 47', fill: 'none', stroke: hair, 'stroke-width': 4, 'stroke-linecap': 'round' });
      // Rosy cheeks + eyes + smile
      el(g, 'circle', { cx: 80, cy: 96, r: 6.5, fill: '#E8857A', opacity: 0.45 });
      el(g, 'circle', { cx: 120, cy: 96, r: 6.5, fill: '#E8857A', opacity: 0.45 });
      el(g, 'circle', { cx: 85, cy: 83, r: 4.5, fill: '#14231A' });
      el(g, 'circle', { cx: 115, cy: 83, r: 4.5, fill: '#14231A' });
      el(g, 'circle', { cx: 86.5, cy: 81.5, r: 1.6, fill: '#fff' });
      el(g, 'circle', { cx: 116.5, cy: 81.5, r: 1.6, fill: '#fff' });
      el(g, 'path', { d: 'M88 100 Q100 112 112 100', fill: 'none', stroke: '#14231A', 'stroke-width': 3, 'stroke-linecap': 'round' });
      return g;
    }

    const isChild = base.age === 'child' || s.role === 'girl' || s.role === 'boy';
    const scaleY = isChild ? 0.88 : 1;
    const offsetY = isChild ? 20 : 0;
    const body = el(g, 'g', { transform: `translate(0, ${offsetY}) scale(1, ${scaleY})` });

    // Back hair layer
    if (base.hairStyle === 'wavy') {
      el(body, 'path', {
        d: 'M60 72 C52 105, 56 135, 68 148 L132 148 C144 135, 148 105, 140 72 C136 42, 64 42, 60 72 Z',
        fill: hair, stroke: '#14231A', 'stroke-width': 2.2
      });
    } else if (base.hairStyle === 'bob') {
      el(body, 'path', {
        d: 'M62 72 C56 98, 58 122, 68 130 L132 130 C142 122, 144 98, 138 72 C134 42, 66 42, 62 72 Z',
        fill: hair, stroke: '#14231A', 'stroke-width': 2.2
      });
    } else if (base.hairStyle === 'pigtails') {
      el(body, 'ellipse', { cx: 52, cy: 96, rx: 14, ry: 22, transform: 'rotate(14 52 96)', fill: hair, stroke: '#14231A', 'stroke-width': 2.2 });
      el(body, 'ellipse', { cx: 148, cy: 96, rx: 14, ry: 22, transform: 'rotate(-14 148 96)', fill: hair, stroke: '#14231A', 'stroke-width': 2.2 });
      // Yellow ribbons
      el(body, 'circle', { cx: 61, cy: 76, r: 6, fill: '#EAB308', stroke: '#14231A', 'stroke-width': 1.8 });
      el(body, 'circle', { cx: 139, cy: 76, r: 6, fill: '#EAB308', stroke: '#14231A', 'stroke-width': 1.8 });
    } else if (base.hairStyle === 'bun') {
      el(body, 'circle', { cx: 100, cy: 36, r: 16, fill: hair, stroke: '#14231A', 'stroke-width': 2.2 });
    }

    // Ground shadow
    el(body, 'ellipse', { cx: 100, cy: 184, rx: 52, ry: 10, fill: 'rgba(16,61,33,0.1)' });

    // Torso / outfit
    const isDress = s.outfit === 'dress' || s.dress || base.topType === 'dress';
    const isCoat = s.outfit === 'coat' || s.coat;
    const isRaincoat = s.outfit === 'raincoat';
    const torsoColor = isRaincoat ? '#EAB308' : (isCoat ? (s.coatColor ? getPalette(s.coatColor).main : '#8B5A3C') : topColor);

    if (s.pregnant) {
      // Clear side-three-quarter pregnant silhouette for Maya
      el(body, 'path', {
        d: 'M62 182 L64 128 C64 114, 134 114, 136 130 C152 142, 152 168, 136 182 Z',
        fill: torsoColor, stroke: '#14231A', 'stroke-width': 2.5
      });
      // Loving hands cradling belly
      el(body, 'path', { d: 'M72 136 Q96 164 122 152', fill: 'none', stroke: skin, 'stroke-width': 10, 'stroke-linecap': 'round' });
      el(body, 'path', { d: 'M72 136 Q96 164 122 152', fill: 'none', stroke: '#14231A', 'stroke-width': 2, 'stroke-linecap': 'round' });
    } else if (isDress) {
      el(body, 'path', {
        d: 'M72 118 L128 118 L148 182 L52 182 Z',
        fill: torsoColor, stroke: '#14231A', 'stroke-width': 2.5, 'stroke-linejoin': 'round'
      });
      el(body, 'path', { d: 'M84 118 Q100 130 116 118', fill: 'none', stroke: '#14231A', 'stroke-width': 2 });
    } else {
      el(body, 'path', {
        d: 'M56 182 L62 128 C64 114, 136 114, 138 128 L144 182 Z',
        fill: torsoColor, stroke: '#14231A', 'stroke-width': 2.5, 'stroke-linejoin': 'round'
      });
      if (isCoat || isRaincoat) {
        el(body, 'line', { x1: 100, y1: 120, x2: 100, y2: 182, stroke: '#14231A', 'stroke-width': 2.5 });
        el(body, 'circle', { cx: 93, cy: 142, r: 3, fill: '#14231A' });
        el(body, 'circle', { cx: 93, cy: 162, r: 3, fill: '#14231A' });
      }
      if (s.outfit === 'shirt' || base.topType === 'shirt') {
        el(body, 'polygon', { points: '86,118 100,132 100,118', fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 1.8 });
        el(body, 'polygon', { points: '114,118 100,132 100,118', fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 1.8 });
      }
    }

    // Neck + head
    el(body, 'rect', { x: 91, y: 103, width: 18, height: 18, rx: 6, fill: skin, stroke: '#14231A', 'stroke-width': 2 });
    el(body, 'circle', { cx: 66, cy: 84, r: 7, fill: skin, stroke: '#14231A', 'stroke-width': 2 });
    el(body, 'circle', { cx: 134, cy: 84, r: 7, fill: skin, stroke: '#14231A', 'stroke-width': 2 });
    el(body, 'ellipse', { cx: 100, cy: 80, rx: 33, ry: 36, fill: skin, stroke: '#14231A', 'stroke-width': 2.5 });

    // Front hair styles
    if (base.hairStyle === 'wavy' || base.hairStyle === 'bob' || base.hairStyle === 'pigtails' || base.hairStyle === 'bun') {
      el(body, 'path', {
        d: 'M66 76 C68 44, 132 44, 134 76 C122 58, 104 54, 100 62 C92 54, 76 58, 66 76 Z',
        fill: hair, stroke: '#14231A', 'stroke-width': 2.2
      });
    } else if (base.hairStyle === 'short' || base.hairStyle === 'short_beard' || base.hairStyle === 'mustache') {
      el(body, 'path', {
        d: 'M66 74 C66 42, 134 42, 134 74 C124 58, 76 58, 66 74 Z',
        fill: hair, stroke: '#14231A', 'stroke-width': 2.2
      });
      if (base.hairStyle === 'short_beard') {
        el(body, 'path', {
          d: 'M72 92 C76 116, 124 116, 128 92 C122 104, 110 108, 100 108 C90 108, 78 104, 72 92 Z',
          fill: hair, opacity: 0.78
        });
      }
      if (base.hairStyle === 'mustache') {
        el(body, 'path', { d: 'M86 96 Q100 90 114 96', fill: 'none', stroke: hair, 'stroke-width': 5, 'stroke-linecap': 'round' });
      }
    } else if (base.hairStyle === 'messy') {
      el(body, 'path', {
        d: 'M65 74 C64 46, 86 36, 102 42 C116 34, 136 48, 134 74 C122 58, 78 60, 65 74 Z',
        fill: hair, stroke: '#14231A', 'stroke-width': 2.2
      });
    }

    // Face features
    el(body, 'circle', { cx: 86, cy: 79, r: 4, fill: '#14231A' });
    el(body, 'circle', { cx: 114, cy: 79, r: 4, fill: '#14231A' });
    el(body, 'path', { d: 'M80 71 Q86 68 92 71', fill: 'none', stroke: '#14231A', 'stroke-width': 2, 'stroke-linecap': 'round' });
    el(body, 'path', { d: 'M108 71 Q114 68 120 71', fill: 'none', stroke: '#14231A', 'stroke-width': 2, 'stroke-linecap': 'round' });
    // Makeup (lipstick / blush) if requested
    if (s.makeup) {
      el(body, 'circle', { cx: 77, cy: 89, r: 6, fill: '#E26296', opacity: 0.55 });
      el(body, 'circle', { cx: 123, cy: 89, r: 6, fill: '#E26296', opacity: 0.55 });
      el(body, 'path', { d: 'M89 96 Q100 105 111 96 Q100 100 89 96 Z', fill: '#D94B3D', stroke: '#9B2B21', 'stroke-width': 1.8 });
    } else {
      el(body, 'path', { d: 'M89 96 Q100 105 111 96', fill: 'none', stroke: '#14231A', 'stroke-width': 2.6, 'stroke-linecap': 'round' });
    }

    // Glasses / reading glasses / sunglasses
    if (s.glasses || s.reading_glasses || s.sunglasses) {
      const glassFill = s.sunglasses ? '#1E2522' : 'rgba(220,239,234,0.35)';
      const frameColor = s.reading_glasses ? '#8B2E2E' : '#14231A';
      const gy = s.reading_glasses ? 82 : 79;
      el(body, 'rect', { x: 73, y: gy - 8, width: 22, height: 15, rx: 5, fill: glassFill, stroke: frameColor, 'stroke-width': 2.6 });
      el(body, 'rect', { x: 105, y: gy - 8, width: 22, height: 15, rx: 5, fill: glassFill, stroke: frameColor, 'stroke-width': 2.6 });
      el(body, 'line', { x1: 95, y1: gy - 1, x2: 105, y2: gy - 1, stroke: frameColor, 'stroke-width': 2.6 });
    }

    // Hat
    if (s.hat) {
      const hatCol = s.hatColor ? getPalette(s.hatColor).main : '#C99F53';
      el(body, 'path', { d: 'M68 54 C72 30, 128 30, 132 54 Z', fill: hatCol, stroke: '#14231A', 'stroke-width': 2.4 });
      el(body, 'ellipse', { cx: 100, cy: 54, rx: 46, ry: 7, fill: hatCol, stroke: '#14231A', 'stroke-width': 2.4 });
    }

    // Props held in hand
    if (s.holding === 'baby') {
      el(body, 'ellipse', { cx: 120, cy: 152, rx: 22, ry: 15, fill: '#DCEFEA', stroke: '#14231A', 'stroke-width': 2.2 });
      el(body, 'circle', { cx: 108, cy: 138, r: 14, fill: '#CE926B', stroke: '#14231A', 'stroke-width': 2.2 });
      el(body, 'circle', { cx: 104, cy: 137, r: 2, fill: '#14231A' });
      el(body, 'circle', { cx: 112, cy: 137, r: 2, fill: '#14231A' });
    } else if (s.holding === 'camera') {
      el(body, 'rect', { x: 76, y: 128, width: 48, height: 32, rx: 6, fill: '#2B302C', stroke: '#14231A', 'stroke-width': 2.2 });
      el(body, 'circle', { cx: 100, cy: 144, r: 10, fill: '#5CAEE8', stroke: '#FAF8F2', 'stroke-width': 2 });
    } else if (s.holding === 'book') {
      el(body, 'rect', { x: 68, y: 130, width: 64, height: 42, rx: 4, fill: '#FAF8F2', stroke: '#103D21', 'stroke-width': 2.5 });
      el(body, 'line', { x1: 100, y1: 130, x2: 100, y2: 172, stroke: '#103D21', 'stroke-width': 2 });
    } else if (s.holding === 'cup') {
      el(body, 'rect', { x: 128, y: 132, width: 22, height: 24, rx: 4, fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2 });
      el(body, 'path', { d: 'M150 137 C158 137, 158 151, 150 151', fill: 'none', stroke: '#14231A', 'stroke-width': 2 });
    } else if (s.holding === 'phone') {
      el(body, 'rect', { x: 130, y: 116, width: 22, height: 36, rx: 4, fill: '#1E2522', stroke: '#14231A', 'stroke-width': 2 });
      el(body, 'rect', { x: 133, y: 120, width: 16, height: 26, rx: 2, fill: '#9BC6F5' });
    }
    return g;
  }

  function drawPairOrGroup(svg, parent, items, spec) {
    const g = el(parent, 'g');
    const n = items.length;
    items.forEach((item, idx) => {
      const sc = n === 2 ? 0.66 : 0.52;
      const x = n === 2 ? (idx === 0 ? 4 : 70) : (idx === 0 ? -4 : idx === 1 ? 52 : 108);
      const y = n === 2 ? 32 : 52;
      const sub = el(g, 'g', { transform: `translate(${x}, ${y}) scale(${sc})` });
      drawCharacter(svg, sub, item.preset, Object.assign({}, item, spec));
    });
    return g;
  }

  const PEOPLE_MAP = {
    maya: (svg, p, s) => drawCharacter(svg, p, 'maya', s),
    sam: (svg, p, s) => drawCharacter(svg, p, 'sam', s),
    lily: (svg, p, s) => drawCharacter(svg, p, 'lily', s),
    leo: (svg, p, s) => drawCharacter(svg, p, 'leo', s),
    rosa: (svg, p, s) => drawCharacter(svg, p, 'rosa', s),
    tom: (svg, p, s) => drawCharacter(svg, p, 'tom', s),
    ben: (svg, p, s) => drawCharacter(svg, p, 'ben', s),
    sara: (svg, p, s) => drawCharacter(svg, p, 'sara', s),
    alex: (svg, p, s) => drawCharacter(svg, p, 'alex', s),

    // Generic aliases aligned with cast so world stays cohesive
    woman: (svg, p, s) => drawCharacter(svg, p, 'maya', s),
    lady: (svg, p, s) => drawCharacter(svg, p, 'sara', s),
    mother: (svg, p, s) => drawCharacter(svg, p, 'maya', Object.assign({ holding: 'baby' }, s)),
    mom: (svg, p, s) => drawCharacter(svg, p, 'maya', Object.assign({ holding: 'baby' }, s)),
    mommy: (svg, p, s) => drawCharacter(svg, p, 'maya', Object.assign({ holding: 'baby' }, s)),
    man: (svg, p, s) => drawCharacter(svg, p, 'sam', s),
    guy: (svg, p, s) => drawCharacter(svg, p, 'ben', s),
    father: (svg, p, s) => drawCharacter(svg, p, 'sam', s),
    dad: (svg, p, s) => drawCharacter(svg, p, 'sam', s),
    daddy: (svg, p, s) => drawCharacter(svg, p, 'sam', s),
    girl: (svg, p, s) => drawCharacter(svg, p, 'lily', s),
    daughter: (svg, p, s) => drawCharacter(svg, p, 'lily', s),
    boy: (svg, p, s) => drawCharacter(svg, p, 'ben', Object.assign({ role: 'boy' }, s)),
    son: (svg, p, s) => drawCharacter(svg, p, 'leo', s),
    baby: (svg, p, s) => drawCharacter(svg, p, 'leo', Object.assign({ role: 'baby' }, s)),
    child: (svg, p, s) => drawCharacter(svg, p, 'lily', s),
    kid: (svg, p, s) => drawCharacter(svg, p, 'lily', s),
    person: (svg, p, s) => drawCharacter(svg, p, 'sam', s),
    grandmother: (svg, p, s) => drawCharacter(svg, p, 'rosa', Object.assign({ reading_glasses: true }, s)),
    grandma: (svg, p, s) => drawCharacter(svg, p, 'rosa', Object.assign({ reading_glasses: true }, s)),
    grandfather: (svg, p, s) => drawCharacter(svg, p, 'tom', s),
    grandpa: (svg, p, s) => drawCharacter(svg, p, 'tom', s),
    granddaughter: (svg, p, s) => drawCharacter(svg, p, 'lily', s),
    grandson: (svg, p, s) => drawCharacter(svg, p, 'leo', s),
    brother: (svg, p, s) => drawCharacter(svg, p, 'ben', s),
    sister: (svg, p, s) => drawCharacter(svg, p, 'sara', s),
    husband: (svg, p, s) => drawCharacter(svg, p, 'sam', s),
    wife: (svg, p, s) => drawCharacter(svg, p, 'maya', s),

    men: (svg, p, s) => drawPairOrGroup(svg, p, [{ preset: 'sam' }, { preset: 'ben' }], s),
    women: (svg, p, s) => drawPairOrGroup(svg, p, [{ preset: 'maya' }, { preset: 'sara' }], s),
    kids: (svg, p, s) => drawPairOrGroup(svg, p, [{ preset: 'lily' }, { preset: 'ben', role: 'boy' }], s),
    grandchildren: (svg, p, s) => drawPairOrGroup(svg, p, [{ preset: 'lily' }, { preset: 'leo' }], s),
    grandkids: (svg, p, s) => drawPairOrGroup(svg, p, [{ preset: 'lily' }, { preset: 'leo' }], s),
    grandparents: (svg, p, s) => drawPairOrGroup(svg, p, [{ preset: 'rosa', reading_glasses: true }, { preset: 'tom' }], s),
    parents: (svg, p, s) => drawPairOrGroup(svg, p, [{ preset: 'maya' }, { preset: 'sam' }], s),
    people: (svg, p, s) => drawPairOrGroup(svg, p, [{ preset: 'maya' }, { preset: 'sam' }, { preset: 'lily' }], s),

    couple: (svg, p, s) => {
      const g = drawPairOrGroup(svg, p, [{ preset: 'sara' }, { preset: 'alex' }], s);
      el(g, 'path', { d: 'M100 44 C100 32, 82 32, 82 44 C82 54, 100 66, 100 66 C100 66, 118 54, 118 44 C118 32, 100 32, 100 44 Z', fill: '#E26296', stroke: '#14231A', 'stroke-width': 2 });
      return g;
    },
    married: (svg, p, s) => {
      const g = drawPairOrGroup(svg, p, [{ preset: 'maya' }, { preset: 'sam' }], s);
      // Two gold wedding rings at top center
      el(g, 'circle', { cx: 92, cy: 42, r: 10, fill: 'none', stroke: '#EAB308', 'stroke-width': 4 });
      el(g, 'circle', { cx: 108, cy: 42, r: 10, fill: 'none', stroke: '#EAB308', 'stroke-width': 4 });
      return g;
    },
    dating: (svg, p, s) => PEOPLE_MAP.couple(svg, p, s),
    in_love: (svg, p, s) => {
      const g = PEOPLE_MAP.couple(svg, p, s);
      el(g, 'path', { d: 'M52 24 C52 18, 42 18, 42 24 C42 30, 52 36, 52 36 C52 36, 62 30, 62 24 C62 18, 52 18, 52 24 Z', fill: '#D94B3D' });
      el(g, 'path', { d: 'M148 24 C148 18, 138 18, 138 24 C138 30, 148 36, 148 36 C148 36, 158 30, 158 24 C158 18, 148 18, 148 24 Z', fill: '#D94B3D' });
      return g;
    },
    single: (svg, p, s) => drawCharacter(svg, p, 'ben', s),
    single_mom: (svg, p, s) => drawPairOrGroup(svg, p, [{ preset: 'maya' }, { preset: 'lily' }], s),
    single_dad: (svg, p, s) => drawPairOrGroup(svg, p, [{ preset: 'sam' }, { preset: 'leo' }], s),
    friends: (svg, p, s) => drawPairOrGroup(svg, p, [{ preset: 'lily' }, { preset: 'sara' }], s),
    friend: (svg, p, s) => drawPairOrGroup(svg, p, [{ preset: 'maya' }, { preset: 'sara' }], s),
    boyfriend: (svg, p, s) => drawCharacter(svg, p, 'alex', s),
    girlfriend: (svg, p, s) => drawCharacter(svg, p, 'sara', s),
    family: (svg, p, s) => drawPairOrGroup(svg, p, [{ preset: 'maya' }, { preset: 'sam' }, { preset: 'lily' }], s),

    // Roles & special characters
    mermaid: (svg, p, s) => {
      const g = el(p, 'g');
      const tailColor = s.color ? getPalette(s.color).main : '#2E9F8B';
      // Tail
      el(g, 'path', { d: 'M82 114 Q74 150 106 164 Q124 170 132 152 Q112 146 116 114 Z', fill: tailColor, stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'path', { d: 'M130 154 L158 140 L146 164 L162 178 L128 164 Z', fill: '#5CAEE8', stroke: '#14231A', 'stroke-width': 2 });
      // Upper body
      el(g, 'path', { d: 'M58 68 C54 96, 58 124, 68 134 L132 134 C142 124, 144 96, 140 68 C134 38, 64 38, 58 68 Z', fill: '#D94B3D', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'ellipse', { cx: 100, cy: 70, rx: 28, ry: 30, fill: '#ECC19C', stroke: '#14231A', 'stroke-width': 2.2 });
      el(g, 'path', { d: 'M72 68 C74 42, 126 42, 128 68 C114 54, 86 54, 72 68 Z', fill: '#D94B3D', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'path', { d: 'M84 98 L116 98 L114 116 L86 116 Z', fill: '#7E4BB8', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'circle', { cx: 88, cy: 69, r: 3.5, fill: '#14231A' });
      el(g, 'circle', { cx: 112, cy: 69, r: 3.5, fill: '#14231A' });
      el(g, 'path', { d: 'M90 84 Q100 91 110 84', fill: 'none', stroke: '#14231A', 'stroke-width': 2.5, 'stroke-linecap': 'round' });
      return g;
    },
    robot: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'line', { x1: 100, y1: 18, x2: 100, y2: 36, stroke: '#14231A', 'stroke-width': 4 });
      el(g, 'circle', { cx: 100, cy: 16, r: 7, fill: '#EAB308', stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'rect', { x: 64, y: 36, width: 72, height: 52, rx: 12, fill: '#B5C4BC', stroke: '#14231A', 'stroke-width': 3 });
      el(g, 'circle', { cx: 84, cy: 58, r: 7, fill: '#5CAEE8', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'circle', { cx: 116, cy: 58, r: 7, fill: '#5CAEE8', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'rect', { x: 82, y: 74, width: 36, height: 6, rx: 3, fill: '#14231A' });
      el(g, 'rect', { x: 56, y: 94, width: 88, height: 64, rx: 12, fill: '#839188', stroke: '#14231A', 'stroke-width': 3 });
      el(g, 'circle', { cx: 100, cy: 124, r: 14, fill: '#EAB308', stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'rect', { x: 70, y: 158, width: 20, height: 26, rx: 5, fill: '#515D55', stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'rect', { x: 110, y: 158, width: 20, height: 26, rx: 5, fill: '#515D55', stroke: '#14231A', 'stroke-width': 2.5 });
      return g;
    },
    photographer: (svg, p, s) => drawCharacter(svg, p, 'sam', Object.assign({ holding: 'camera' }, s)),
    reader: (svg, p, s) => drawCharacter(svg, p, 'rosa', Object.assign({ reading_glasses: true, holding: 'book' }, s)),
    gamer: (svg, p, s) => {
      const g = drawCharacter(svg, p, 'ben', s);
      el(g, 'rect', { x: 70, y: 144, width: 60, height: 26, rx: 12, fill: '#232825', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'circle', { cx: 114, cy: 154, r: 4, fill: '#D94B3D' });
      el(g, 'circle', { cx: 122, cy: 160, r: 4, fill: '#5CAEE8' });
      return g;
    },
    player: (svg, p, s) => {
      const g = drawCharacter(svg, p, 'ben', Object.assign({ color: 'red' }, s));
      el(g, 'circle', { cx: 146, cy: 156, r: 18, fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'polygon', { points: '146,144 154,151 151,161 141,161 138,151', fill: '#14231A' });
      return g;
    },
    biker: (svg, p, s) => drawCharacter(svg, p, 'alex', Object.assign({ hat: true, hatColor: 'red' }, s)),
    golfer: (svg, p, s) => {
      const g = drawCharacter(svg, p, 'tom', Object.assign({ hat: true, hatColor: 'white' }, s));
      el(g, 'line', { x1: 146, y1: 108, x2: 146, y2: 176, stroke: '#515D55', 'stroke-width': 4 });
      el(g, 'ellipse', { cx: 154, cy: 176, rx: 10, ry: 5, fill: '#14231A' });
      return g;
    },
    fisherman: (svg, p, s) => {
      const g = drawCharacter(svg, p, 'tom', Object.assign({ hat: true, hatColor: 'green' }, s));
      el(g, 'path', { d: 'M134 150 L170 86', stroke: '#8B5A3C', 'stroke-width': 4, 'stroke-linecap': 'round' });
      el(g, 'line', { x1: 170, y1: 86, x2: 170, y2: 160, stroke: '#5CAEE8', 'stroke-width': 2 });
      el(g, 'ellipse', { cx: 170, cy: 168, rx: 10, ry: 6, fill: '#EA7A24', stroke: '#14231A', 'stroke-width': 1.8 });
      return g;
    },
    pilot: (svg, p, s) => {
      const g = drawCharacter(svg, p, 'sam', Object.assign({ color: 'black' }, s));
      el(g, 'path', { d: 'M66 52 L134 52 L126 32 L74 32 Z', fill: '#1B4677', stroke: '#14231A', 'stroke-width': 2.2 });
      el(g, 'rect', { x: 64, y: 50, width: 72, height: 7, rx: 3, fill: '#14231A' });
      el(g, 'circle', { cx: 100, cy: 42, r: 5, fill: '#EAB308' });
      return g;
    },
    driver: (svg, p, s) => {
      const g = drawCharacter(svg, p, 'maya', s);
      el(g, 'circle', { cx: 100, cy: 154, r: 22, fill: 'none', stroke: '#14231A', 'stroke-width': 6 });
      el(g, 'line', { x1: 78, y1: 154, x2: 122, y2: 154, stroke: '#14231A', 'stroke-width': 4 });
      return g;
    },
    trucker: (svg, p, s) => {
      const g = drawCharacter(svg, p, 'tom', Object.assign({ hat: true, hatColor: 'red' }, s));
      el(g, 'circle', { cx: 100, cy: 156, r: 22, fill: 'none', stroke: '#14231A', 'stroke-width': 6 });
      return g;
    },
    youtuber: (svg, p, s) => {
      const g = drawCharacter(svg, p, 'maya', Object.assign({ holding: 'phone' }, s));
      el(g, 'rect', { x: 132, y: 24, width: 44, height: 30, rx: 8, fill: '#D94B3D', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'polygon', { points: '149,32 149,46 162,39', fill: '#fff' });
      return g;
    },
    signer: (svg, p, s) => {
      const g = drawCharacter(svg, p, 'sara', s);
      el(g, 'ellipse', { cx: 64, cy: 144, rx: 12, ry: 16, fill: '#D59D79', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'ellipse', { cx: 136, cy: 144, rx: 12, ry: 16, fill: '#D59D79', stroke: '#14231A', 'stroke-width': 2 });
      return g;
    }
  };

  registerMany(PEOPLE_MAP);
})(window);
