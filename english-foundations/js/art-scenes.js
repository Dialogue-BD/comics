(function (global) {
  'use strict';
  const A = global.EFZ.ART;
  const { el, makeGrad, getPalette, drawSingleItem, normalizeSpec, registerMany } = A;

  function placeItem(svg, parent, spec, cx, cy, scale) {
    const s = normalizeSpec(spec);
    const g = el(parent, 'g', {
      transform: `translate(${cx - 100 * scale}, ${cy - 100 * scale}) scale(${scale})`
    });
    drawSingleItem(svg, g, s);
    return g;
  }

  function drawBubble(parent, x, y, text, isThought) {
    const g = el(parent, 'g');
    const w = Math.max(82, text.length * 10.5 + 24);
    el(g, 'rect', { x: x - w / 2, y: y - 22, width: w, height: 38, rx: 14, fill: '#FFFDF8', stroke: '#103D21', 'stroke-width': 2.5 });
    if (isThought) {
      el(g, 'circle', { cx: x - 10, cy: y + 23, r: 5, fill: '#FFFDF8', stroke: '#103D21', 'stroke-width': 2 });
      el(g, 'circle', { cx: x - 18, cy: y + 32, r: 3.5, fill: '#FFFDF8', stroke: '#103D21', 'stroke-width': 1.8 });
    } else {
      el(g, 'polygon', { points: `${x - 8},${y + 16} ${x + 6},${y + 16} ${x - 10},${y + 30}`, fill: '#FFFDF8', stroke: '#103D21', 'stroke-width': 2.2 });
    }
    el(g, 'text', { x, y: y + 3, 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 800, fill: '#103D21', text });
    return g;
  }

  const SCENES = {
    mashup: (svg, p, s) => {
      const g = el(p, 'g');
      const items = (s && s.items) || ['cat', 'dog'];
      const rel = (s && s.relation) || 'and';
      el(g, 'rect', { x: 8, y: 8, width: 344, height: 204, rx: 22, fill: makeGrad(svg, [['0%', '#FAF6EC'], ['100%', '#EDE6D4']]), stroke: 'rgba(16,61,33,0.14)', 'stroke-width': 2 });
      el(g, 'ellipse', { cx: 180, cy: 192, rx: 146, ry: 12, fill: 'rgba(16,61,33,0.08)' });

      if (rel === 'in') {
        placeItem(svg, g, items[1] || 'box', 180, 126, 0.85);
        placeItem(svg, g, items[0] || 'cat', 180, 92, 0.56);
      } else if (rel === 'on') {
        placeItem(svg, g, items[1] || 'table', 180, 140, 0.86);
        placeItem(svg, g, items[0] || 'cup', 180, 74, 0.52);
      } else if (rel === 'riding') {
        placeItem(svg, g, items[1] || 'horse', 188, 128, 0.88);
        placeItem(svg, g, items[0] || 'lily', 166, 70, 0.52);
      } else if (rel === 'give' || rel === 'take') {
        placeItem(svg, g, items[0] || 'sam', 90, 118, 0.72);
        placeItem(svg, g, items[1] || 'gift', 180, 118, 0.44);
        placeItem(svg, g, items[2] || 'lily', 270, 118, 0.72);
        el(g, 'path', { d: rel === 'give' ? 'M144 64 L216 64 M204 54 L218 64 L204 74' : 'M216 64 L144 64 M156 54 L142 64 L156 74', fill: 'none', stroke: '#D94B3D', 'stroke-width': 4.5, 'stroke-linecap': 'round' });
      } else {
        const n = items.length;
        const coords = n === 1
          ? [[180, 110, 0.9]]
          : n === 2
            ? [[106, 114, 0.74], [254, 114, 0.74]]
            : n === 3
              ? [[74, 118, 0.6], [180, 118, 0.6], [286, 118, 0.6]]
              : [[54, 118, 0.5], [138, 118, 0.5], [222, 118, 0.5], [306, 118, 0.5]];
        items.slice(0, 4).forEach((it, i) => {
          const [cx, cy, sc] = coords[i];
          placeItem(svg, g, it, cx, cy, sc);
        });
      }
      if (s && s.bubble) drawBubble(g, s.bubbleX || 236, s.bubbleY || 42, s.bubble, s.thought);
      return g;
    },

    family_tree: (svg, p, s) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 8, y: 8, width: 344, height: 204, rx: 22, fill: '#FFFDF8', stroke: 'rgba(16,61,33,0.16)', 'stroke-width': 2 });
      // Grandparents marriage -> trunk -> Maya/Ben/Sara sibling bar
      el(g, 'path', {
        d: 'M152 46 L208 46 M180 46 L180 72 M128 72 L292 72 M128 72 L128 92 M222 72 L222 92 M292 72 L292 92 M80 116 L110 116 M95 116 L95 148 M66 148 L128 148 M66 148 L66 164 M128 148 L128 164',
        fill: 'none', stroke: '#C99F53', 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
      });
      // Marriage node between Sam & Maya
      el(g, 'circle', { cx: 95, cy: 116, r: 4.5, fill: '#EAB308', stroke: '#103D21', 'stroke-width': 1.5 });
      // Row 1: Grandparents
      placeItem(svg, g, { key: 'rosa', reading_glasses: true }, 134, 44, 0.32);
      placeItem(svg, g, 'tom', 226, 44, 0.32);
      // Row 2: Sam (spouse) + Maya + Ben + Sara (+ optional Alex)
      placeItem(svg, g, 'sam', 62, 114, 0.32);
      placeItem(svg, g, 'maya', 128, 114, 0.32);
      placeItem(svg, g, 'ben', 222, 114, 0.32);
      placeItem(svg, g, 'sara', 292, 114, 0.32);
      if (s && s.showAlex) placeItem(svg, g, 'alex', 332, 114, 0.28);
      // Row 3: Lily + Leo under Sam & Maya
      placeItem(svg, g, 'lily', 66, 174, 0.3);
      placeItem(svg, g, 'leo', 128, 174, 0.28);
      if (s && s.highlight) {
        const hi = {
          grandparents: [180, 44, 140, 62],
          parents: [95, 114, 114, 62],
          kids: [97, 174, 112, 58],
          siblings: [210, 114, 210, 62]
        }[s.highlight];
        if (hi) el(g, 'rect', { x: hi[0] - hi[2] / 2, y: hi[1] - hi[3] / 2, width: hi[2], height: hi[3], rx: 14, fill: 'none', stroke: '#D94B3D', 'stroke-width': 3.5, 'stroke-dasharray': '6 4' });
      }
      return g;
    },

    pregnancy_announcement: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 8, y: 8, width: 344, height: 204, rx: 22, fill: '#FBF5EC', stroke: 'rgba(16,61,33,0.14)', 'stroke-width': 2 });
      placeItem(svg, g, { key: 'maya', pregnant: true }, 122, 122, 0.84);
      placeItem(svg, g, 'sam', 246, 124, 0.78);
      // Thought bubble with baby icon (wordless CI!)
      el(g, 'ellipse', { cx: 184, cy: 52, rx: 46, ry: 32, fill: '#FFFDF8', stroke: '#103D21', 'stroke-width': 2.5 });
      el(g, 'circle', { cx: 148, cy: 84, r: 6, fill: '#FFFDF8', stroke: '#103D21', 'stroke-width': 2 });
      placeItem(svg, g, 'baby', 184, 52, 0.28);
      return g;
    },

    birth_celebration: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 8, y: 8, width: 344, height: 204, rx: 22, fill: '#FDF6EC', stroke: 'rgba(16,61,33,0.14)', 'stroke-width': 2 });
      placeItem(svg, g, { key: 'maya', holding: 'baby' }, 132, 122, 0.82);
      placeItem(svg, g, 'sam', 236, 122, 0.78);
      placeItem(svg, g, 'heart', 184, 54, 0.24);
      placeItem(svg, g, 'gift', 298, 148, 0.42);
      return g;
    },

    in_vs_on: (svg, p, s) => {
      const g = el(p, 'g');
      const mode = (s && s.mode) || 'in';
      if (mode === 'in') {
        placeItem(svg, g, 'box', 100, 120, 0.85);
        placeItem(svg, g, 'ball', 100, 74, 0.36);
      } else {
        placeItem(svg, g, 'table', 100, 134, 0.84);
        placeItem(svg, g, 'ball', 100, 68, 0.38);
      }
      return g;
    },

    inside_vs_outside: (svg, p, s) => {
      const g = el(p, 'g');
      const mode = (s && s.mode) || 'inside';
      placeItem(svg, g, 'house', 100, 108, 0.82);
      if (mode === 'inside') {
        el(g, 'rect', { x: 76, y: 98, width: 48, height: 64, rx: 6, fill: '#DCEFEA', stroke: '#103D21', 'stroke-width': 2 });
        placeItem(svg, g, 'maya', 100, 130, 0.34);
      } else {
        placeItem(svg, g, 'sam', 164, 132, 0.48);
      }
      return g;
    },

    up_vs_down: (svg, p, s) => {
      const g = el(p, 'g');
      const dir = (s && s.mode) || 'up';
      el(g, 'polyline', { points: '34,158 76,158 76,126 118,126 118,94 166,94', fill: 'none', stroke: '#8B5A3C', 'stroke-width': 10, 'stroke-linejoin': 'round' });
      if (dir === 'up') {
        el(g, 'path', { d: 'M56 120 L144 48', stroke: '#2D8A4E', 'stroke-width': 9, 'stroke-linecap': 'round' });
        el(g, 'polygon', { points: '156,38 128,44 146,66', fill: '#2D8A4E' });
      } else {
        el(g, 'path', { d: 'M144 48 L56 120', stroke: '#D94B3D', 'stroke-width': 9, 'stroke-linecap': 'round' });
        el(g, 'polygon', { points: '44,130 72,124 54,102', fill: '#D94B3D' });
      }
      return g;
    },

    come_and_go: (svg, p, s) => {
      const g = el(p, 'g');
      const mode = (s && s.mode) || 'come';
      placeItem(svg, g, 'maya', mode === 'come' ? 62 : 138, 114, 0.56);
      if (mode === 'come') {
        el(g, 'path', { d: 'M162 114 L106 114 M120 98 L102 114 L120 130', fill: 'none', stroke: '#2D8A4E', 'stroke-width': 8, 'stroke-linecap': 'round' });
      } else {
        el(g, 'path', { d: 'M38 114 L94 114 M80 98 L98 114 L80 130', fill: 'none', stroke: '#D94B3D', 'stroke-width': 8, 'stroke-linecap': 'round' });
      }
      return g;
    },

    give_and_take: (svg, p, s) => {
      const g = el(p, 'g');
      const mode = (s && s.mode) || 'give';
      placeItem(svg, g, 'sam', 56, 118, 0.5);
      placeItem(svg, g, 'gift', 100, 128, 0.34);
      placeItem(svg, g, 'lily', 148, 122, 0.46);
      el(g, 'path', {
        d: mode === 'give' ? 'M76 58 L128 58 M116 46 L132 58 L116 70' : 'M128 58 L76 58 M88 46 L72 58 L88 70',
        fill: 'none', stroke: mode === 'give' ? '#2D8A4E' : '#2B6CB0', 'stroke-width': 6, 'stroke-linecap': 'round'
      });
      return g;
    },

    give_a_ride: (svg, p) => {
      const g = el(p, 'g');
      placeItem(svg, g, 'car', 100, 120, 0.85);
      placeItem(svg, g, 'sam', 84, 72, 0.34);
      placeItem(svg, g, 'lily', 120, 76, 0.3);
      return g;
    },

    eat_in_vs_out: (svg, p, s) => {
      const g = el(p, 'g');
      const mode = (s && s.mode) || 'in';
      placeItem(svg, g, mode === 'in' ? 'home' : 'restaurant', 100, 96, 0.72);
      placeItem(svg, g, 'food', 100, 146, 0.42);
      return g;
    },

    milking: (svg, p) => {
      const g = el(p, 'g');
      placeItem(svg, g, 'cow', 92, 92, 0.75);
      placeItem(svg, g, 'milk', 146, 144, 0.38);
      return g;
    },

    fishing: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 18, y: 122, width: 164, height: 52, rx: 14, fill: '#5CAEE8' });
      placeItem(svg, g, 'fisherman', 78, 86, 0.62);
      placeItem(svg, g, 'fish', 142, 148, 0.34);
      return g;
    },

    ice_fishing: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 18, y: 112, width: 164, height: 62, rx: 14, fill: '#DCEFEA', stroke: '#2B83BA', 'stroke-width': 2.5 });
      el(g, 'ellipse', { cx: 138, cy: 138, rx: 24, ry: 12, fill: '#1B4677' });
      placeItem(svg, g, 'fisherman', 74, 82, 0.6);
      placeItem(svg, g, 'fish', 138, 152, 0.28);
      return g;
    },

    color_shades: (svg, p, s) => {
      const g = el(p, 'g');
      const base = (s && s.color) || 'blue';
      const tones = ['dark', 'bright', 'light'];
      tones.forEach((t, i) => {
        const pal = getPalette(base, t);
        el(g, 'circle', { cx: 46 + i * 54, cy: 100, r: 26, fill: pal.main, stroke: '#14231A', 'stroke-width': 2.6 });
      });
      return g;
    },

    day_night_cycle: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'path', { d: 'M18 30 L100 30 L100 170 L18 170 Z', fill: '#CBEBFB', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'path', { d: 'M100 30 L182 30 L182 170 L100 170 Z', fill: '#122138', stroke: '#14231A', 'stroke-width': 2 });
      placeItem(svg, g, 'sun', 59, 100, 0.42);
      placeItem(svg, g, 'moon', 141, 100, 0.42);
      return g;
    },

    story_panel: (svg, p, s) => {
      const g = el(p, 'g');
      const kind = (s && s.story) || 'boat_makers';
      el(g, 'rect', { x: 8, y: 8, width: 344, height: 204, rx: 22, fill: '#FFFDF8', stroke: '#C99F53', 'stroke-width': 3 });
      if (kind === 'boat_makers') {
        placeItem(svg, g, 'sam', 88, 118, 0.64);
        placeItem(svg, g, 'ben', 152, 118, 0.64);
        placeItem(svg, g, 'boat', 260, 116, 0.72);
      } else if (kind === 'house_maker') {
        placeItem(svg, g, 'tom', 94, 120, 0.68);
        placeItem(svg, g, 'house', 246, 112, 0.8);
      } else if (kind === 'furniture_makers') {
        placeItem(svg, g, 'table', 90, 118, 0.62);
        placeItem(svg, g, 'chair', 180, 118, 0.62);
        placeItem(svg, g, 'bed', 274, 118, 0.62);
      } else if (kind === 'dress_makers') {
        placeItem(svg, g, 'maya', 84, 120, 0.62);
        placeItem(svg, g, 'sara', 148, 120, 0.62);
        placeItem(svg, g, { key: 'dress', color: 'blue', size: 'small' }, 252, 118, 0.62);
        placeItem(svg, g, { key: 'dress', color: 'blue', size: 'small' }, 306, 118, 0.62);
      } else if (kind === 'bread_makers') {
        placeItem(svg, g, 'rosa', 82, 122, 0.6);
        placeItem(svg, g, { key: 'bread', size: 'big' }, 240, 112, 0.96);
      } else if (kind === 'maya_day') {
        placeItem(svg, g, { key: 'maya', sunglasses: true, holding: 'cup' }, 94, 118, 0.68);
        placeItem(svg, g, 'coffee_shop' in SCENES ? 'store' : 'store', 252, 114, 0.76);
      } else if (kind === 'vehicles_story') {
        placeItem(svg, g, 'school_bus', 90, 122, 0.64);
        placeItem(svg, g, 'airplane', 256, 86, 0.64);
        placeItem(svg, g, 'pilot', 260, 152, 0.44);
    } else {
        placeItem(svg, g, 'maya', 96, 118, 0.66);
        placeItem(svg, g, 'book', 250, 114, 0.74);
      }
      return g;
    },

    max_mimi: (svg, p) => {
      const g = el(p, 'g');
      placeItem(svg, g, 'dog', 66, 112, 0.72);
      placeItem(svg, g, 'cat', 140, 118, 0.66);
      return g;
    },

    photo_of_baby: (svg, p) => {
      const g = el(p, 'g');
      placeItem(svg, g, 'photo', 100, 100, 0.9);
      return g;
    },

    l01_scene_maya_cat_computer: (svg, p) => {
      const g = el(p, 'g');
      return SCENES.mashup(svg, p, { items: ['maya', 'cat', 'computer'], relation: 'and' });
    },

    l01_scene_sam_dog_doghouse_car: (svg, p) => {
      const g = el(p, 'g');
      return SCENES.mashup(svg, p, { items: ['sam', 'dog', 'doghouse', 'car'], relation: 'and' });
    },

    l02_scene_lily_horse_bird: (svg, p) => {
      const g = el(p, 'g');
      return SCENES.mashup(svg, p, { items: ['lily', 'horse', 'bird'], relation: 'and' });
    },

    l04_scene_eggs_starfish: (svg, p) => {
      const g = el(p, 'g');
      return SCENES.mashup(svg, p, { items: [{ key: 'egg', count: 3 }, { key: 'starfish', count: 2 }], relation: 'and' });
    }
  };

  registerMany(SCENES);
})(window);
