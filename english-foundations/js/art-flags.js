(function (global) {
  'use strict';
  const A = global.EFZ.ART;
  const { el, makeClip, registerMany } = A;

  function flagFrame(svg, parent, drawFn) {
    const g = el(parent, 'g');
    const x = 22, y = 44, w = 156, h = 104, rx = 10;
    // Shadow + border
    el(g, 'rect', { x: x + 3, y: y + 5, width: w, height: h, rx, fill: 'rgba(16,61,33,0.14)' });
    const clipId = makeClip(svg, cp => {
      el(cp, 'rect', { x, y, width: w, height: h, rx });
    });
    const inner = el(g, 'g', { 'clip-path': clipId });
    el(inner, 'rect', { x, y, width: w, height: h, fill: '#FAF8F2' });
    drawFn(inner, x, y, w, h);
    el(g, 'rect', { x, y, width: w, height: h, rx, fill: 'none', stroke: '#14231A', 'stroke-width': 2.6 });
    return g;
  }

  function hStripes(inner, x, y, w, h, cols) {
    const sh = h / cols.length;
    cols.forEach((c, i) => el(inner, 'rect', { x, y: y + i * sh, width: w, height: sh + 0.6, fill: c }));
  }

  function vStripes(inner, x, y, w, h, cols) {
    const sw = w / cols.length;
    cols.forEach((c, i) => el(inner, 'rect', { x: x + i * sw, y, width: sw + 0.6, height: h, fill: c }));
  }

  const FLAGS = {
    us: (inner, x, y, w, h) => {
      const sh = h / 7;
      for (let i = 0; i < 7; i++) el(inner, 'rect', { x, y: y + i * sh, width: w, height: sh + 0.5, fill: i % 2 === 0 ? '#D9383A' : '#FFFFFF' });
      el(inner, 'rect', { x, y, width: w * 0.44, height: h * 0.57, fill: '#1D3E7A' });
      for (const [sx, sy] of [[0.11, 0.14], [0.22, 0.14], [0.33, 0.14], [0.16, 0.28], [0.28, 0.28], [0.11, 0.42], [0.22, 0.42], [0.33, 0.42]]) {
        el(inner, 'circle', { cx: x + w * sx, cy: y + h * sy, r: 2.5, fill: '#FFFFFF' });
      }
    },
    uk: (inner, x, y, w, h) => {
      el(inner, 'rect', { x, y, width: w, height: h, fill: '#1B3E7A' });
      el(inner, 'path', { d: `M${x} ${y} L${x + w} ${y + h} M${x + w} ${y} L${x} ${y + h}`, stroke: '#FFFFFF', 'stroke-width': 18 });
      el(inner, 'path', { d: `M${x} ${y} L${x + w} ${y + h} M${x + w} ${y} L${x} ${y + h}`, stroke: '#C8102E', 'stroke-width': 8 });
      el(inner, 'rect', { x: x + w * 0.41, y, width: w * 0.18, height: h, fill: '#FFFFFF' });
      el(inner, 'rect', { x, y: y + h * 0.37, width: w, height: h * 0.26, fill: '#FFFFFF' });
      el(inner, 'rect', { x: x + w * 0.44, y, width: w * 0.12, height: h, fill: '#C8102E' });
      el(inner, 'rect', { x, y: y + h * 0.41, width: w, height: h * 0.18, fill: '#C8102E' });
    },
    china: (inner, x, y, w, h) => {
      el(inner, 'rect', { x, y, width: w, height: h, fill: '#DE2910' });
      el(inner, 'circle', { cx: x + 32, cy: y + 28, r: 12, fill: '#FFDE00' });
      for (const [dx, dy] of [[52, 16], [58, 26], [58, 38], [50, 46]]) el(inner, 'circle', { cx: x + dx, cy: y + dy, r: 3.5, fill: '#FFDE00' });
    },
    india: (inner, x, y, w, h) => {
      hStripes(inner, x, y, w, h, ['#FF9933', '#FFFFFF', '#138808']);
      el(inner, 'circle', { cx: x + w / 2, cy: y + h / 2, r: 12, fill: 'none', stroke: '#1D3E7A', 'stroke-width': 2.5 });
      el(inner, 'circle', { cx: x + w / 2, cy: y + h / 2, r: 3, fill: '#1D3E7A' });
    },
    mexico: (inner, x, y, w, h) => {
      vStripes(inner, x, y, w, h, ['#006847', '#FFFFFF', '#CE1126']);
      el(inner, 'circle', { cx: x + w / 2, cy: y + h / 2, r: 12, fill: '#8B5A3C' });
    },
    canada: (inner, x, y, w, h) => {
      el(inner, 'rect', { x, y, width: w * 0.26, height: h, fill: '#D80621' });
      el(inner, 'rect', { x: x + w * 0.74, y, width: w * 0.26, height: h, fill: '#D80621' });
      el(inner, 'polygon', {
        points: `${x + 78},${y + 24} ${x + 86},${y + 42} ${x + 100},${y + 38} ${x + 92},${y + 56} ${x + 102},${y + 62} ${x + 81},${y + 68} ${x + 81},${y + 82} ${x + 75},${y + 82} ${x + 75},${y + 68} ${x + 54},${y + 62} ${x + 64},${y + 56} ${x + 56},${y + 38} ${x + 70},${y + 42}`,
        fill: '#D80621'
      });
    },
    brazil: (inner, x, y, w, h) => {
      el(inner, 'rect', { x, y, width: w, height: h, fill: '#009B3A' });
      el(inner, 'polygon', { points: `${x + w / 2},${y + 14} ${x + w - 18},${y + h / 2} ${x + w / 2},${y + h - 14} ${x + 18},${y + h / 2}`, fill: '#FEDF00' });
      el(inner, 'circle', { cx: x + w / 2, cy: y + h / 2, r: 18, fill: '#002776' });
      el(inner, 'path', { d: `M${x + 60} ${y + 52} Q${x + 78} ${y + 44} ${x + 96} ${y + 54}`, fill: 'none', stroke: '#FFFFFF', 'stroke-width': 3 });
    },
    colombia: (inner, x, y, w, h) => {
      el(inner, 'rect', { x, y, width: w, height: h * 0.5, fill: '#FCD116' });
      el(inner, 'rect', { x, y: y + h * 0.5, width: w, height: h * 0.25, fill: '#003893' });
      el(inner, 'rect', { x, y: y + h * 0.75, width: w, height: h * 0.25, fill: '#CE1126' });
    },
    italy: (inner, x, y, w, h) => vStripes(inner, x, y, w, h, ['#009246', '#FFFFFF', '#CE2B37']),
    indonesia: (inner, x, y, w, h) => hStripes(inner, x, y, w, h, ['#CE1126', '#FFFFFF']),
    morocco: (inner, x, y, w, h) => {
      el(inner, 'rect', { x, y, width: w, height: h, fill: '#C1272D' });
      el(inner, 'polygon', {
        points: `${x + 78},${y + 28} ${x + 85},${y + 48} ${x + 105},${y + 48} ${x + 89},${y + 59} ${x + 95},${y + 78} ${x + 78},${y + 66} ${x + 61},${y + 78} ${x + 67},${y + 59} ${x + 51},${y + 48} ${x + 71},${y + 48}`,
        fill: 'none', stroke: '#006233', 'stroke-width': 4
      });
    },
    jordan: (inner, x, y, w, h) => {
      hStripes(inner, x, y, w, h, ['#141414', '#FFFFFF', '#007A3D']);
      el(inner, 'polygon', { points: `${x},${y} ${x + 68},${y + h / 2} ${x},${y + h}`, fill: '#CE1126' });
      el(inner, 'circle', { cx: x + 22, cy: y + h / 2, r: 6, fill: '#FFFFFF' });
    },
    israel: (inner, x, y, w, h) => {
      el(inner, 'rect', { x, y: y + 12, width: w, height: 14, fill: '#0038B8' });
      el(inner, 'rect', { x, y: y + h - 26, width: w, height: 14, fill: '#0038B8' });
      el(inner, 'polygon', { points: `${x + 78},${y + 34} ${x + 94},${y + 62} ${x + 62},${y + 62}`, fill: 'none', stroke: '#0038B8', 'stroke-width': 3 });
      el(inner, 'polygon', { points: `${x + 78},${y + 70} ${x + 94},${y + 42} ${x + 62},${y + 42}`, fill: 'none', stroke: '#0038B8', 'stroke-width': 3 });
    },
    japan: (inner, x, y, w, h) => {
      el(inner, 'circle', { cx: x + w / 2, cy: y + h / 2, r: 26, fill: '#BC002D' });
    },
    russia: (inner, x, y, w, h) => hStripes(inner, x, y, w, h, ['#FFFFFF', '#0039A6', '#D52B1E']),
    korea: (inner, x, y, w, h) => {
      el(inner, 'path', { d: `M${x + 58} ${y + 52} A20 20 0 0 1 ${x + 98} ${y + 52} A10 10 0 0 1 ${x + 78} ${y + 52} A10 10 0 0 0 ${x + 58} ${y + 52} Z`, fill: '#CD2E3A' });
      el(inner, 'path', { d: `M${x + 98} ${y + 52} A20 20 0 0 1 ${x + 58} ${y + 52} A10 10 0 0 0 ${x + 78} ${y + 52} A10 10 0 0 1 ${x + 98} ${y + 52} Z`, fill: '#0047A0' });
      for (const [px, py, rot] of [[32, 24, -40], [124, 24, 40], [32, 80, 40], [124, 80, -40]]) {
        el(inner, 'rect', { x: x + px - 10, y: y + py - 6, width: 20, height: 12, transform: `rotate(${rot} ${x + px} ${y + py})`, fill: '#141414' });
      }
    },
    argentina: (inner, x, y, w, h) => {
      hStripes(inner, x, y, w, h, ['#74ACDF', '#FFFFFF', '#74ACDF']);
      el(inner, 'circle', { cx: x + w / 2, cy: y + h / 2, r: 12, fill: '#F6B40E' });
    },
    chile: (inner, x, y, w, h) => {
      hStripes(inner, x, y, w, h, ['#FFFFFF', '#D52B1E']);
      el(inner, 'rect', { x, y, width: w * 0.35, height: h * 0.5, fill: '#0039A6' });
      el(inner, 'circle', { cx: x + 26, cy: y + 26, r: 9, fill: '#FFFFFF' });
    },
    costa_rica: (inner, x, y, w, h) => {
      hStripes(inner, x, y, w, h, ['#002B7F', '#FFFFFF', '#CE1126', '#CE1126', '#FFFFFF', '#002B7F']);
    },
    spain: (inner, x, y, w, h) => {
      el(inner, 'rect', { x, y, width: w, height: h * 0.25, fill: '#AA151B' });
      el(inner, 'rect', { x, y: y + h * 0.25, width: w, height: h * 0.5, fill: '#F1BF00' });
      el(inner, 'rect', { x, y: y + h * 0.75, width: w, height: h * 0.25, fill: '#AA151B' });
      el(inner, 'rect', { x: x + 36, y: y + 36, width: 20, height: 28, rx: 4, fill: '#AA151B', stroke: '#14231A', 'stroke-width': 1.5 });
    },
    france: (inner, x, y, w, h) => vStripes(inner, x, y, w, h, ['#002395', '#FFFFFF', '#ED2939']),
    germany: (inner, x, y, w, h) => hStripes(inner, x, y, w, h, ['#141414', '#DD0000', '#FFCE00']),
    nigeria: (inner, x, y, w, h) => vStripes(inner, x, y, w, h, ['#008751', '#FFFFFF', '#008751']),
    portugal: (inner, x, y, w, h) => {
      el(inner, 'rect', { x, y, width: w * 0.4, height: h, fill: '#006600' });
      el(inner, 'rect', { x: x + w * 0.4, y, width: w * 0.6, height: h, fill: '#FF0000' });
      el(inner, 'circle', { cx: x + w * 0.4, cy: y + h / 2, r: 16, fill: '#FFCC00', stroke: '#14231A', 'stroke-width': 1.5 });
    },
    australia: (inner, x, y, w, h) => {
      el(inner, 'rect', { x, y, width: w, height: h, fill: '#00008B' });
      el(inner, 'rect', { x, y, width: w * 0.45, height: h * 0.5, fill: '#1B3E7A' });
      el(inner, 'rect', { x: x + 30, y, width: 10, height: h * 0.5, fill: '#FFFFFF' });
      el(inner, 'rect', { x, y: y + 21, width: w * 0.45, height: 10, fill: '#FFFFFF' });
      el(inner, 'rect', { x: x + 32, y, width: 6, height: h * 0.5, fill: '#C8102E' });
      el(inner, 'rect', { x, y: y + 23, width: w * 0.45, height: 6, fill: '#C8102E' });
      for (const [sx, sy] of [[35, 76], [116, 26], [102, 52], [134, 48], [118, 82]]) el(inner, 'circle', { cx: x + sx, cy: y + sy, r: 4, fill: '#FFFFFF' });
    },
    thailand: (inner, x, y, w, h) => hStripes(inner, x, y, w, h, ['#A51931', '#F4F5F8', '#2D2A4A', '#2D2A4A', '#F4F5F8', '#A51931']),
    iceland: (inner, x, y, w, h) => {
      el(inner, 'rect', { x, y, width: w, height: h, fill: '#02529C' });
      el(inner, 'rect', { x: x + 44, y, width: 24, height: h, fill: '#FFFFFF' });
      el(inner, 'rect', { x, y: y + 40, width: w, height: 24, fill: '#FFFFFF' });
      el(inner, 'rect', { x: x + 49, y, width: 14, height: h, fill: '#DC1E35' });
      el(inner, 'rect', { x, y: y + 45, width: w, height: 14, fill: '#DC1E35' });
    },
    somalia: (inner, x, y, w, h) => {
      el(inner, 'rect', { x, y, width: w, height: h, fill: '#4189DD' });
      el(inner, 'polygon', {
        points: `${x + 78},${y + 26} ${x + 84},${y + 44} ${x + 104},${y + 44} ${x + 88},${y + 56} ${x + 94},${y + 76} ${x + 78},${y + 64} ${x + 62},${y + 76} ${x + 68},${y + 56} ${x + 52},${y + 44} ${x + 72},${y + 44}`,
        fill: '#FFFFFF'
      });
    },
    texas: (inner, x, y, w, h) => {
      el(inner, 'rect', { x, y, width: w * 0.34, height: h, fill: '#002868' });
      el(inner, 'rect', { x: x + w * 0.34, y, width: w * 0.66, height: h * 0.5, fill: '#FFFFFF' });
      el(inner, 'rect', { x: x + w * 0.34, y: y + h * 0.5, width: w * 0.66, height: h * 0.5, fill: '#BF0A30' });
      el(inner, 'circle', { cx: x + 26, cy: y + h / 2, r: 10, fill: '#FFFFFF' });
    }
  };

  function drawWorldRegion(svg, parent, region) {
    const g = el(parent, 'g');
    el(g, 'circle', { cx: 100, cy: 100, r: 66, fill: '#5CAEE8', stroke: '#14231A', 'stroke-width': 2.8 });
    // Continents silhouettes
    const col = c => (region === c ? '#EA7A24' : (region === 'world' ? '#2D8A4E' : '#9AE6B4'));
    // Americas
    el(g, 'path', { d: 'M52 54 Q68 48 76 70 Q64 90 78 110 Q84 134 68 148 Q56 128 52 94 Z', fill: col('americas'), stroke: '#14231A', 'stroke-width': 1.5 });
    // Europe
    el(g, 'path', { d: 'M92 52 Q112 46 120 64 Q108 74 92 70 Z', fill: col('europe'), stroke: '#14231A', 'stroke-width': 1.5 });
    // Africa
    el(g, 'path', { d: 'M90 76 Q114 74 122 96 Q116 130 100 138 Q88 118 86 92 Z', fill: col('africa'), stroke: '#14231A', 'stroke-width': 1.5 });
    // Middle East highlight
    if (region === 'middle_east') {
      el(g, 'circle', { cx: 120, cy: 84, r: 16, fill: '#EA7A24', stroke: '#14231A', 'stroke-width': 2 });
    }
    // Asia
    el(g, 'path', { d: 'M120 56 Q152 52 158 84 Q148 112 126 106 Q118 86 120 56 Z', fill: col('asia'), stroke: '#14231A', 'stroke-width': 1.5 });
    return g;
  }

  const MAP = {
    flag: (svg, p, s) => {
      const fn = FLAGS[(s && s.country) || 'us'] || FLAGS.us;
      return flagFrame(svg, p, fn);
    },
    world: (svg, p) => drawWorldRegion(svg, p, 'world'),
    country: (svg, p) => flagFrame(svg, p, FLAGS.us),
    asia: (svg, p) => drawWorldRegion(svg, p, 'asia'),
    africa: (svg, p) => drawWorldRegion(svg, p, 'africa'),
    europe: (svg, p) => drawWorldRegion(svg, p, 'europe'),
    middle_east: (svg, p) => drawWorldRegion(svg, p, 'middle_east'),
    language: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 24, y: 42, width: 92, height: 58, rx: 16, fill: '#2B6CB0', stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'polygon', { points: '42,100 58,100 38,118', fill: '#2B6CB0', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'text', { x: 70, y: 79, 'text-anchor': 'middle', 'font-size': 22, 'font-weight': 800, fill: '#fff', text: 'Aa' });
      el(g, 'rect', { x: 84, y: 98, width: 92, height: 58, rx: 16, fill: '#2D8A4E', stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'text', { x: 130, y: 134, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 800, fill: '#fff', text: 'অ / سلام' });
      return g;
    },
    speak: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'circle', { cx: 74, cy: 108, r: 36, fill: '#D69E7A', stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'circle', { cx: 66, cy: 98, r: 4, fill: '#14231A' });
      el(g, 'path', { d: 'M86 112 Q96 116 86 122', fill: 'none', stroke: '#14231A', 'stroke-width': 3 });
      el(g, 'path', { d: 'M122 86 C136 96, 136 120, 122 130 M138 74 C158 92, 158 126, 138 144', fill: 'none', stroke: '#2D8A4E', 'stroke-width': 5, 'stroke-linecap': 'round' });
      return g;
    },
    word: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 26, y: 66, width: 148, height: 68, rx: 14, fill: '#FAF8F2', stroke: '#103D21', 'stroke-width': 3 });
      el(g, 'text', { x: 100, y: 108, 'text-anchor': 'middle', 'font-size': 28, 'font-weight': 800, fill: '#103D21', text: 'WORD' });
      return g;
    },
    sign_language: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'ellipse', { cx: 70, cy: 106, rx: 24, ry: 32, transform: 'rotate(-14 70 106)', fill: '#D69E7A', stroke: '#14231A', 'stroke-width': 2.4 });
      el(g, 'ellipse', { cx: 130, cy: 98, rx: 24, ry: 32, transform: 'rotate(14 130 98)', fill: '#D69E7A', stroke: '#14231A', 'stroke-width': 2.4 });
      el(g, 'path', { d: 'M52 56 Q70 40 88 56 M112 52 Q130 36 148 52', fill: 'none', stroke: '#2B6CB0', 'stroke-width': 4, 'stroke-linecap': 'round' });
      return g;
    }
  };

  for (const k of Object.keys(FLAGS)) {
    MAP['flag_' + k] = (svg, p) => flagFrame(svg, p, FLAGS[k]);
  }

  registerMany(MAP);
})(window);
