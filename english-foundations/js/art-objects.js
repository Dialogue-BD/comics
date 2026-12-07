(function (global) {
  'use strict';
  const A = global.EFZ.ART;
  const { el, getPalette, registerMany } = A;

  function col(s, def) {
    return s && s.color ? getPalette(s.color, s.tone).main : def;
  }

  const OBJ = {
    // ── ANIMALS ───────────────────────────────────────────────────────────────
    dog: (svg, p, s) => {
      const g = el(p, 'g');
      const fur = col(s, '#C88D55');
      el(g, 'ellipse', { cx: 100, cy: 168, rx: 52, ry: 10, fill: 'rgba(16,61,33,0.1)' });
      el(g, 'path', { d: 'M140 120 Q168 96 164 78', fill: 'none', stroke: fur, 'stroke-width': 10, 'stroke-linecap': 'round' });
      el(g, 'ellipse', { cx: 108, cy: 132, rx: 38, ry: 26, fill: fur, stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'rect', { x: 78, y: 146, width: 12, height: 24, rx: 5, fill: fur, stroke: '#14231A', 'stroke-width': 2.2 });
      el(g, 'rect', { x: 122, y: 146, width: 12, height: 24, rx: 5, fill: fur, stroke: '#14231A', 'stroke-width': 2.2 });
      el(g, 'rect', { x: 64, y: 98, width: 32, height: 10, rx: 5, fill: '#D94B3D', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'circle', { cx: 74, cy: 76, r: 30, fill: fur, stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'ellipse', { cx: 98, cy: 74, rx: 10, ry: 22, transform: 'rotate(-16 98 74)', fill: '#7B4B28', stroke: '#14231A', 'stroke-width': 2.2 });
      el(g, 'ellipse', { cx: 48, cy: 84, rx: 14, ry: 11, fill: '#E8C5A0', stroke: '#14231A', 'stroke-width': 2.2 });
      el(g, 'circle', { cx: 40, cy: 80, r: 5.5, fill: '#14231A' });
      el(g, 'circle', { cx: 66, cy: 68, r: 4, fill: '#14231A' });
      el(g, 'circle', { cx: 67, cy: 67, r: 1.5, fill: '#fff' });
      return g;
    },
    puppy: (svg, p, s) => {
      const g = el(p, 'g', { transform: 'translate(22, 30) scale(0.78)' });
      OBJ.dog(svg, g, Object.assign({ color: 'gold' }, s));
      el(g, 'circle', { cx: 66, cy: 68, r: 6, fill: '#14231A' });
      el(g, 'circle', { cx: 68, cy: 66, r: 2.2, fill: '#fff' });
      return g;
    },
    cat: (svg, p, s) => {
      const g = el(p, 'g');
      const fur = col(s, '#7E8C84');
      el(g, 'ellipse', { cx: 100, cy: 170, rx: 48, ry: 9, fill: 'rgba(16,61,33,0.1)' });
      el(g, 'path', { d: 'M132 150 Q168 134 162 94', fill: 'none', stroke: fur, 'stroke-width': 10, 'stroke-linecap': 'round' });
      el(g, 'ellipse', { cx: 104, cy: 136, rx: 32, ry: 30, fill: fur, stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'polygon', { points: '68,62 74,30 92,52', fill: fur, stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'polygon', { points: '132,62 126,30 108,52', fill: fur, stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'circle', { cx: 100, cy: 80, r: 32, fill: fur, stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'circle', { cx: 88, cy: 76, r: 4.5, fill: '#14231A' });
      el(g, 'circle', { cx: 112, cy: 76, r: 4.5, fill: '#14231A' });
      el(g, 'polygon', { points: '96,86 104,86 100,91', fill: '#E26296' });
      el(g, 'path', { d: 'M54 80 L76 82 M54 90 L76 88 M146 80 L124 82 M146 90 L124 88', stroke: '#14231A', 'stroke-width': 2, 'stroke-linecap': 'round' });
      return g;
    },
    kitten: (svg, p, s) => {
      const g = el(p, 'g', { transform: 'translate(22, 32) scale(0.78)' });
      return OBJ.cat(svg, g, Object.assign({ color: 'orange' }, s));
    },
    bird: (svg, p, s) => {
      const g = el(p, 'g');
      const body = col(s, '#3B82C4');
      el(g, 'line', { x1: 90, y1: 142, x2: 84, y2: 170, stroke: '#EA7A24', 'stroke-width': 3.5, 'stroke-linecap': 'round' });
      el(g, 'line', { x1: 110, y1: 142, x2: 114, y2: 170, stroke: '#EA7A24', 'stroke-width': 3.5, 'stroke-linecap': 'round' });
      el(g, 'polygon', { points: '136,112 174,94 166,126', fill: body, stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'ellipse', { cx: 102, cy: 116, rx: 42, ry: 30, fill: body, stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'circle', { cx: 70, cy: 84, r: 22, fill: body, stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'ellipse', { cx: 106, cy: 114, rx: 24, ry: 14, transform: 'rotate(-10 106 114)', fill: '#9BC6F5', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'polygon', { points: '50,82 32,88 50,94', fill: '#EAB308', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'circle', { cx: 64, cy: 80, r: 3.5, fill: '#14231A' });
      return g;
    },
    horse: (svg, p, s) => {
      const g = el(p, 'g');
      const coat = col(s, '#8B5A3C');
      el(g, 'path', { d: 'M144 106 Q172 114 164 152', fill: 'none', stroke: '#231915', 'stroke-width': 8, 'stroke-linecap': 'round' });
      el(g, 'rect', { x: 66, y: 126, width: 12, height: 48, rx: 4, fill: coat, stroke: '#14231A', 'stroke-width': 2.2 });
      el(g, 'rect', { x: 128, y: 126, width: 12, height: 48, rx: 4, fill: coat, stroke: '#14231A', 'stroke-width': 2.2 });
      el(g, 'ellipse', { cx: 104, cy: 116, rx: 46, ry: 24, fill: coat, stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'path', { d: 'M62 114 L46 62 L72 56 L84 108 Z', fill: coat, stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'path', { d: 'M70 58 Q88 76 86 104', fill: 'none', stroke: '#231915', 'stroke-width': 8, 'stroke-linecap': 'round' });
      el(g, 'path', { d: 'M46 58 L28 82 Q24 94 36 96 L64 82 Z', fill: coat, stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'polygon', { points: '52,54 58,36 66,52', fill: coat, stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'circle', { cx: 52, cy: 66, r: 3.5, fill: '#14231A' });
      return g;
    },
    fish: (svg, p, s) => {
      const g = el(p, 'g');
      const c = col(s, '#EA7A24');
      el(g, 'polygon', { points: '132,100 172,66 172,134', fill: c, stroke: '#14231A', 'stroke-width': 2.5, 'stroke-linejoin': 'round' });
      el(g, 'ellipse', { cx: 94, cy: 100, rx: 52, ry: 34, fill: c, stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'path', { d: 'M84 66 Q98 44 118 68', fill: '#FDBA74', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'circle', { cx: 64, cy: 92, r: 6, fill: '#fff', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'circle', { cx: 62, cy: 92, r: 3, fill: '#14231A' });
      el(g, 'path', { d: 'M78 82 Q88 100 78 118', fill: 'none', stroke: '#14231A', 'stroke-width': 2.2 });
      return g;
    },
    starfish: (svg, p, s) => {
      const g = el(p, 'g');
      const c = col(s, '#EA7A24');
      el(g, 'path', {
        d: 'M100 26 L118 76 L172 78 L128 110 L144 164 L100 132 L56 164 L72 110 L28 78 L82 76 Z',
        fill: c, stroke: '#14231A', 'stroke-width': 2.5, 'stroke-linejoin': 'round'
      });
      el(g, 'circle', { cx: 88, cy: 92, r: 3.5, fill: '#14231A' });
      el(g, 'circle', { cx: 112, cy: 92, r: 3.5, fill: '#14231A' });
      el(g, 'path', { d: 'M92 106 Q100 114 108 106', fill: 'none', stroke: '#14231A', 'stroke-width': 2.5, 'stroke-linecap': 'round' });
      return g;
    },
    turtle: (svg, p, s) => {
      const g = el(p, 'g');
      const shell = col(s, '#2D8A4E');
      el(g, 'ellipse', { cx: 68, cy: 144, rx: 14, ry: 12, fill: '#7BB369', stroke: '#14231A', 'stroke-width': 2.2 });
      el(g, 'ellipse', { cx: 126, cy: 144, rx: 14, ry: 12, fill: '#7BB369', stroke: '#14231A', 'stroke-width': 2.2 });
      el(g, 'circle', { cx: 156, cy: 108, r: 18, fill: '#7BB369', stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'circle', { cx: 162, cy: 103, r: 3.5, fill: '#14231A' });
      el(g, 'path', { d: 'M44 134 C44 68, 148 68, 148 134 Z', fill: shell, stroke: '#14231A', 'stroke-width': 2.8 });
      el(g, 'polygon', { points: '96,86 116,102 108,124 84,124 76,102', fill: '#B9924F', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'rect', { x: 40, y: 128, width: 112, height: 12, rx: 6, fill: '#D8D3C2', stroke: '#14231A', 'stroke-width': 2 });
      return g;
    },
    elephant: (svg, p, s) => {
      const g = el(p, 'g');
      const gray = col(s, '#839188');
      el(g, 'rect', { x: 64, y: 130, width: 20, height: 42, rx: 6, fill: gray, stroke: '#14231A', 'stroke-width': 2.4 });
      el(g, 'rect', { x: 118, y: 130, width: 20, height: 42, rx: 6, fill: gray, stroke: '#14231A', 'stroke-width': 2.4 });
      el(g, 'ellipse', { cx: 106, cy: 114, rx: 48, ry: 34, fill: gray, stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'ellipse', { cx: 88, cy: 86, rx: 24, ry: 30, fill: '#9DA9A2', stroke: '#14231A', 'stroke-width': 2.4 });
      el(g, 'circle', { cx: 56, cy: 84, r: 28, fill: gray, stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'path', { d: 'M34 94 C18 112, 18 144, 34 150 C42 152, 46 142, 38 136 C32 132, 34 114, 46 102', fill: gray, stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'circle', { cx: 52, cy: 76, r: 3.5, fill: '#14231A' });
      return g;
    },
    chicken: (svg, p, s) => {
      const g = el(p, 'g');
      const body = col(s, '#FAF8F2');
      el(g, 'line', { x1: 90, y1: 146, x2: 90, y2: 174, stroke: '#EA7A24', 'stroke-width': 4 });
      el(g, 'line', { x1: 112, y1: 146, x2: 112, y2: 174, stroke: '#EA7A24', 'stroke-width': 4 });
      el(g, 'path', { d: 'M62 108 C54 146, 134 154, 152 118 C158 102, 146 82, 132 94 L112 96 C94 64, 68 72, 62 108 Z', fill: body, stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'path', { d: 'M68 62 C66 44, 82 44, 84 56 C88 42, 100 48, 96 64', fill: '#D94B3D', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'polygon', { points: '56,74 38,80 56,86', fill: '#EAB308', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'circle', { cx: 70, cy: 74, r: 3.5, fill: '#14231A' });
      return g;
    },
    chick: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'line', { x1: 92, y1: 146, x2: 92, y2: 168, stroke: '#EA7A24', 'stroke-width': 3.5 });
      el(g, 'line', { x1: 108, y1: 146, x2: 108, y2: 168, stroke: '#EA7A24', 'stroke-width': 3.5 });
      el(g, 'circle', { cx: 100, cy: 120, r: 32, fill: '#FDE68A', stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'circle', { cx: 100, cy: 80, r: 24, fill: '#FDE68A', stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'polygon', { points: '94,84 106,84 100,94', fill: '#EA7A24', stroke: '#14231A', 'stroke-width': 1.8 });
      el(g, 'circle', { cx: 90, cy: 76, r: 3.5, fill: '#14231A' });
      el(g, 'circle', { cx: 110, cy: 76, r: 3.5, fill: '#14231A' });
      return g;
    },
    rabbit: (svg, p, s) => {
      const g = el(p, 'g');
      const fur = col(s, '#FAF8F2');
      el(g, 'ellipse', { cx: 82, cy: 48, rx: 10, ry: 30, transform: 'rotate(-8 82 48)', fill: fur, stroke: '#14231A', 'stroke-width': 2.4 });
      el(g, 'ellipse', { cx: 118, cy: 48, rx: 10, ry: 30, transform: 'rotate(8 118 48)', fill: fur, stroke: '#14231A', 'stroke-width': 2.4 });
      el(g, 'ellipse', { cx: 100, cy: 138, rx: 34, ry: 32, fill: fur, stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'circle', { cx: 100, cy: 90, r: 28, fill: fur, stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'circle', { cx: 88, cy: 86, r: 3.5, fill: '#14231A' });
      el(g, 'circle', { cx: 112, cy: 86, r: 3.5, fill: '#14231A' });
      el(g, 'circle', { cx: 100, cy: 96, r: 4, fill: '#E26296' });
      return g;
    },
    sheep: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 74, y: 140, width: 10, height: 34, rx: 4, fill: '#232825' });
      el(g, 'rect', { x: 120, y: 140, width: 10, height: 34, rx: 4, fill: '#232825' });
      for (const [cx, cy, r] of [[78, 102, 26], [108, 92, 30], [134, 108, 26], [92, 128, 28], [122, 130, 26]]) {
        el(g, 'circle', { cx, cy, r, fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2.2 });
      }
      el(g, 'ellipse', { cx: 60, cy: 96, rx: 22, ry: 18, fill: '#232825', stroke: '#14231A', 'stroke-width': 2.2 });
      el(g, 'circle', { cx: 52, cy: 92, r: 3, fill: '#fff' });
      return g;
    },
    panda: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'circle', { cx: 66, cy: 52, r: 14, fill: '#232825' });
      el(g, 'circle', { cx: 134, cy: 52, r: 14, fill: '#232825' });
      el(g, 'ellipse', { cx: 100, cy: 140, rx: 38, ry: 34, fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'ellipse', { cx: 70, cy: 134, rx: 14, ry: 22, transform: 'rotate(24 70 134)', fill: '#232825' });
      el(g, 'ellipse', { cx: 130, cy: 134, rx: 14, ry: 22, transform: 'rotate(-24 130 134)', fill: '#232825' });
      el(g, 'circle', { cx: 100, cy: 84, r: 34, fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'ellipse', { cx: 84, cy: 82, rx: 10, ry: 12, transform: 'rotate(-16 84 82)', fill: '#232825' });
      el(g, 'ellipse', { cx: 116, cy: 82, rx: 10, ry: 12, transform: 'rotate(16 116 82)', fill: '#232825' });
      el(g, 'circle', { cx: 84, cy: 80, r: 3, fill: '#fff' });
      el(g, 'circle', { cx: 116, cy: 80, r: 3, fill: '#fff' });
      el(g, 'ellipse', { cx: 100, cy: 94, rx: 6, ry: 4, fill: '#232825' });
      return g;
    },
    cow: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 64, y: 132, width: 12, height: 42, rx: 4, fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2.2 });
      el(g, 'rect', { x: 128, y: 132, width: 12, height: 42, rx: 4, fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2.2 });
      el(g, 'ellipse', { cx: 106, cy: 116, rx: 48, ry: 30, fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'ellipse', { cx: 116, cy: 108, rx: 14, ry: 10, fill: '#232825' });
      el(g, 'ellipse', { cx: 88, cy: 124, rx: 10, ry: 8, fill: '#232825' });
      el(g, 'ellipse', { cx: 56, cy: 84, rx: 24, ry: 22, fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'ellipse', { cx: 56, cy: 96, rx: 18, ry: 11, fill: '#FBCFE8', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'path', { d: 'M42 64 Q36 50 48 56 M70 64 Q76 50 64 56', fill: 'none', stroke: '#D6D1C4', 'stroke-width': 5, 'stroke-linecap': 'round' });
      el(g, 'circle', { cx: 48, cy: 78, r: 3.2, fill: '#14231A' });
      el(g, 'circle', { cx: 64, cy: 78, r: 3.2, fill: '#14231A' });
      return g;
    },
    pig: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 66, y: 136, width: 12, height: 34, rx: 4, fill: '#F9A8D4', stroke: '#14231A', 'stroke-width': 2.2 });
      el(g, 'rect', { x: 124, y: 136, width: 12, height: 34, rx: 4, fill: '#F9A8D4', stroke: '#14231A', 'stroke-width': 2.2 });
      el(g, 'ellipse', { cx: 106, cy: 118, rx: 44, ry: 32, fill: '#FBCFE8', stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'circle', { cx: 62, cy: 90, r: 26, fill: '#FBCFE8', stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'ellipse', { cx: 48, cy: 96, rx: 12, ry: 9, fill: '#F472B6', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'circle', { cx: 44, cy: 96, r: 2, fill: '#14231A' });
      el(g, 'circle', { cx: 52, cy: 96, r: 2, fill: '#14231A' });
      el(g, 'circle', { cx: 64, cy: 82, r: 3.5, fill: '#14231A' });
      return g;
    },
    piglet: (svg, p) => {
      const g = el(p, 'g', { transform: 'translate(24, 34) scale(0.75)' });
      return OBJ.pig(svg, g);
    },
    goat: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 68, y: 132, width: 10, height: 40, rx: 4, fill: '#D6D1C4', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'rect', { x: 124, y: 132, width: 10, height: 40, rx: 4, fill: '#D6D1C4', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'ellipse', { cx: 104, cy: 118, rx: 40, ry: 24, fill: '#EDE8DC', stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'ellipse', { cx: 60, cy: 82, rx: 20, ry: 18, fill: '#EDE8DC', stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'path', { d: 'M56 64 Q64 40 80 48 M64 64 Q74 42 86 52', fill: 'none', stroke: '#8B5A3C', 'stroke-width': 5, 'stroke-linecap': 'round' });
      el(g, 'polygon', { points: '50,100 58,118 66,100', fill: '#8B5A3C' });
      el(g, 'circle', { cx: 54, cy: 78, r: 3, fill: '#14231A' });
      return g;
    },
    duck: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'ellipse', { cx: 106, cy: 126, rx: 44, ry: 28, fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'circle', { cx: 68, cy: 80, r: 22, fill: '#2D8A4E', stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'path', { d: 'M50 80 L28 84 Q24 90 48 92 Z', fill: '#EAB308', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'circle', { cx: 64, cy: 76, r: 3.5, fill: '#14231A' });
      el(g, 'line', { x1: 96, y1: 152, x2: 96, y2: 174, stroke: '#EA7A24', 'stroke-width': 4 });
      el(g, 'line', { x1: 116, y1: 152, x2: 116, y2: 174, stroke: '#EA7A24', 'stroke-width': 4 });
      return g;
    },
    duckling: (svg, p) => {
      const g = el(p, 'g', { transform: 'translate(20, 26) scale(0.8)' });
      el(g, 'ellipse', { cx: 106, cy: 126, rx: 38, ry: 26, fill: '#FDE68A', stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'circle', { cx: 70, cy: 82, r: 22, fill: '#FDE68A', stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'path', { d: 'M52 82 L34 86 Q32 92 52 92 Z', fill: '#EA7A24', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'circle', { cx: 66, cy: 78, r: 3.5, fill: '#14231A' });
      return g;
    },
    donkey: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 68, y: 130, width: 11, height: 42, rx: 4, fill: '#839188', stroke: '#14231A', 'stroke-width': 2.2 });
      el(g, 'rect', { x: 124, y: 130, width: 11, height: 42, rx: 4, fill: '#839188', stroke: '#14231A', 'stroke-width': 2.2 });
      el(g, 'ellipse', { cx: 104, cy: 118, rx: 42, ry: 24, fill: '#839188', stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'path', { d: 'M64 114 L48 68 L72 64 L82 108 Z', fill: '#839188', stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'ellipse', { cx: 48, cy: 76, rx: 22, ry: 14, transform: 'rotate(-20 48 76)', fill: '#839188', stroke: '#14231A', 'stroke-width': 2.4 });
      el(g, 'ellipse', { cx: 56, cy: 40, rx: 6, ry: 22, transform: 'rotate(-16 56 40)', fill: '#839188', stroke: '#14231A', 'stroke-width': 2.2 });
      el(g, 'ellipse', { cx: 72, cy: 40, rx: 6, ry: 22, transform: 'rotate(8 72 40)', fill: '#839188', stroke: '#14231A', 'stroke-width': 2.2 });
      el(g, 'circle', { cx: 54, cy: 72, r: 3, fill: '#14231A' });
      return g;
    },
    butterfly: (svg, p, s) => {
      const g = el(p, 'g');
      const wing = col(s, '#EA7A24');
      el(g, 'ellipse', { cx: 66, cy: 78, rx: 32, ry: 26, transform: 'rotate(-18 66 78)', fill: wing, stroke: '#14231A', 'stroke-width': 2.4 });
      el(g, 'ellipse', { cx: 134, cy: 78, rx: 32, ry: 26, transform: 'rotate(18 134 78)', fill: wing, stroke: '#14231A', 'stroke-width': 2.4 });
      el(g, 'ellipse', { cx: 74, cy: 126, rx: 24, ry: 20, transform: 'rotate(12 74 126)', fill: '#EAB308', stroke: '#14231A', 'stroke-width': 2.4 });
      el(g, 'ellipse', { cx: 126, cy: 126, rx: 24, ry: 20, transform: 'rotate(-12 126 126)', fill: '#EAB308', stroke: '#14231A', 'stroke-width': 2.4 });
      el(g, 'rect', { x: 94, y: 64, width: 12, height: 76, rx: 6, fill: '#232825' });
      el(g, 'path', { d: 'M98 64 Q86 42 78 46 M102 64 Q114 42 122 46', fill: 'none', stroke: '#232825', 'stroke-width': 3, 'stroke-linecap': 'round' });
      return g;
    },
    mouse: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'path', { d: 'M140 132 Q178 130 166 96', fill: 'none', stroke: '#E26296', 'stroke-width': 4, 'stroke-linecap': 'round' });
      el(g, 'ellipse', { cx: 102, cy: 124, rx: 40, ry: 24, fill: '#9DA9A2', stroke: '#14231A', 'stroke-width': 2.4 });
      el(g, 'circle', { cx: 64, cy: 102, r: 16, fill: '#9DA9A2', stroke: '#14231A', 'stroke-width': 2.2 });
      el(g, 'circle', { cx: 80, cy: 98, r: 16, fill: '#9DA9A2', stroke: '#14231A', 'stroke-width': 2.2 });
      el(g, 'circle', { cx: 80, cy: 98, r: 9, fill: '#FBCFE8' });
      el(g, 'circle', { cx: 46, cy: 126, r: 4.5, fill: '#E26296' });
      el(g, 'circle', { cx: 64, cy: 116, r: 3.5, fill: '#14231A' });
      return g;
    },
    mice: (svg, p) => {
      const g = el(p, 'g');
      const m1 = el(g, 'g', { transform: 'translate(10, 12) scale(0.55)' });
      const m2 = el(g, 'g', { transform: 'translate(84, 42) scale(0.55)' });
      const m3 = el(g, 'g', { transform: 'translate(34, 86) scale(0.55)' });
      OBJ.mouse(svg, m1); OBJ.mouse(svg, m2); OBJ.mouse(svg, m3);
      return g;
    },
    catfish: (svg, p) => {
      const g = OBJ.fish(svg, p, { color: 'gray' });
      el(g, 'path', { d: 'M46 106 L22 98 M46 112 L22 122 M62 114 L46 134', stroke: '#14231A', 'stroke-width': 3, 'stroke-linecap': 'round' });
      return g;
    },
    mercat: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'path', { d: 'M98 118 Q134 150 154 134 L172 116 L166 150 L132 162 Q94 152 84 120 Z', fill: '#2E9F8B', stroke: '#14231A', 'stroke-width': 2.4 });
      const c = el(g, 'g', { transform: 'translate(16, 8) scale(0.68)' });
      OBJ.cat(svg, c, {});
      return g;
    },

    // ── TECH, HOME & EVERYDAY OBJECTS ─────────────────────────────────────────
    phone: (svg, p, s) => {
      const g = el(p, 'g');
      const frame = col(s, '#232825');
      el(g, 'rect', { x: 64, y: 24, width: 72, height: 152, rx: 14, fill: frame, stroke: '#14231A', 'stroke-width': 3 });
      el(g, 'rect', { x: 71, y: 38, width: 58, height: 116, rx: 6, fill: '#9BC6F5' });
      el(g, 'rect', { x: 88, y: 30, width: 24, height: 4, rx: 2, fill: '#515D55' });
      el(g, 'circle', { cx: 100, cy: 164, r: 6, fill: '#515D55' });
      return g;
    },
    computer: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 34, y: 34, width: 132, height: 90, rx: 8, fill: '#232825', stroke: '#14231A', 'stroke-width': 3 });
      el(g, 'rect', { x: 42, y: 42, width: 116, height: 74, rx: 4, fill: '#DCEFEA' });
      el(g, 'polygon', { points: '34,124 166,124 182,162 18,162', fill: '#839188', stroke: '#14231A', 'stroke-width': 2.5, 'stroke-linejoin': 'round' });
      el(g, 'rect', { x: 80, y: 146, width: 40, height: 10, rx: 3, fill: '#515D55' });
      return g;
    },
    house: (svg, p, s) => {
      const g = el(p, 'g');
      const wall = col(s, '#FAF8F2');
      el(g, 'rect', { x: 42, y: 88, width: 116, height: 86, fill: wall, stroke: '#14231A', 'stroke-width': 2.8 });
      el(g, 'polygon', { points: '28,92 100,32 172,92', fill: '#D94B3D', stroke: '#14231A', 'stroke-width': 2.8, 'stroke-linejoin': 'round' });
      el(g, 'rect', { x: 86, y: 120, width: 28, height: 54, rx: 3, fill: '#8B5A3C', stroke: '#14231A', 'stroke-width': 2.2 });
      el(g, 'rect', { x: 54, y: 106, width: 24, height: 24, fill: '#9BC6F5', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'rect', { x: 122, y: 106, width: 24, height: 24, fill: '#9BC6F5', stroke: '#14231A', 'stroke-width': 2 });
      return g;
    },
    doghouse: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 48, y: 92, width: 104, height: 82, fill: '#C88D55', stroke: '#14231A', 'stroke-width': 2.8 });
      el(g, 'polygon', { points: '34,96 100,40 166,96', fill: '#2B6CB0', stroke: '#14231A', 'stroke-width': 2.8 });
      el(g, 'path', { d: 'M78 174 L78 128 C78 108, 122 108, 122 128 L122 174 Z', fill: '#232825' });
      return g;
    },
    treehouse: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 86, y: 116, width: 28, height: 64, fill: '#8B5A3C', stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'circle', { cx: 66, cy: 96, r: 36, fill: '#2D8A4E' });
      el(g, 'circle', { cx: 134, cy: 96, r: 36, fill: '#2D8A4E' });
      el(g, 'circle', { cx: 100, cy: 66, r: 40, fill: '#2D8A4E' });
      const h = el(g, 'g', { transform: 'translate(54, 34) scale(0.46)' });
      OBJ.house(svg, h, { color: 'yellow' });
      return g;
    },
    houseboat: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'path', { d: 'M24 146 L176 146 L156 172 L44 172 Z', fill: '#2B6CB0', stroke: '#14231A', 'stroke-width': 2.6 });
      const h = el(g, 'g', { transform: 'translate(38, 36) scale(0.62)' });
      OBJ.house(svg, h, {});
      el(g, 'path', { d: 'M18 174 Q48 164 78 174 T138 174 T182 174', fill: 'none', stroke: '#5CAEE8', 'stroke-width': 4 });
      return g;
    },
    boathouse: (svg, p) => {
      const g = el(p, 'g');
      OBJ.house(svg, g, { color: 'white' });
      el(g, 'rect', { x: 66, y: 120, width: 68, height: 54, fill: '#1B4677', stroke: '#14231A', 'stroke-width': 2.2 });
      const b = el(g, 'g', { transform: 'translate(58, 108) scale(0.42)' });
      OBJ.boat(svg, b, {});
      return g;
    },
    playhouse: (svg, p) => OBJ.house(svg, p, { color: 'pink' }),
    greenhouse: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'path', { d: 'M40 172 L40 94 L100 42 L160 94 L160 172 Z', fill: 'rgba(155, 198, 245, 0.55)', stroke: '#2D8A4E', 'stroke-width': 4 });
      el(g, 'line', { x1: 100, y1: 42, x2: 100, y2: 172, stroke: '#2D8A4E', 'stroke-width': 2.5 });
      el(g, 'line', { x1: 40, y1: 108, x2: 160, y2: 108, stroke: '#2D8A4E', 'stroke-width': 2.5 });
      el(g, 'circle', { cx: 70, cy: 148, r: 16, fill: '#2D8A4E' });
      el(g, 'circle', { cx: 130, cy: 148, r: 16, fill: '#2D8A4E' });
      return g;
    },
    lighthouse: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'polygon', { points: '82,56 118,56 132,174 68,174', fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'polygon', { points: '76,104 124,104 128,132 72,132', fill: '#D94B3D' });
      el(g, 'rect', { x: 84, y: 34, width: 32, height: 22, fill: '#FDE68A', stroke: '#14231A', 'stroke-width': 2.2 });
      el(g, 'polygon', { points: '76,34 100,16 124,34', fill: '#D94B3D', stroke: '#14231A', 'stroke-width': 2.2 });
      el(g, 'polygon', { points: '118,42 184,22 184,64', fill: '#FDE68A', opacity: 0.65 });
      return g;
    },
    bed: (svg, p, s) => {
      const g = el(p, 'g');
      const blanket = col(s, '#2B6CB0');
      el(g, 'rect', { x: 26, y: 74, width: 14, height: 96, rx: 4, fill: '#8B5A3C', stroke: '#14231A', 'stroke-width': 2.4 });
      el(g, 'rect', { x: 160, y: 102, width: 14, height: 68, rx: 4, fill: '#8B5A3C', stroke: '#14231A', 'stroke-width': 2.4 });
      el(g, 'rect', { x: 40, y: 112, width: 120, height: 34, rx: 6, fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2.2 });
      el(g, 'rect', { x: 78, y: 112, width: 82, height: 34, rx: 4, fill: blanket, stroke: '#14231A', 'stroke-width': 2.2 });
      el(g, 'rect', { x: 44, y: 98, width: 30, height: 14, rx: 6, fill: '#DCEFEA', stroke: '#14231A', 'stroke-width': 2 });
      return g;
    },
    table: (svg, p, s) => {
      const g = el(p, 'g');
      const wood = col(s, '#A66D45');
      el(g, 'rect', { x: 38, y: 88, width: 12, height: 84, fill: wood, stroke: '#14231A', 'stroke-width': 2.2 });
      el(g, 'rect', { x: 150, y: 88, width: 12, height: 84, fill: wood, stroke: '#14231A', 'stroke-width': 2.2 });
      el(g, 'rect', { x: 24, y: 74, width: 152, height: 16, rx: 5, fill: wood, stroke: '#14231A', 'stroke-width': 2.5 });
      return g;
    },
    coffee_table: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 36, y: 122, width: 128, height: 14, rx: 4, fill: '#8B5A3C', stroke: '#14231A', 'stroke-width': 2.4 });
      el(g, 'rect', { x: 44, y: 136, width: 12, height: 36, fill: '#8B5A3C', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'rect', { x: 144, y: 136, width: 12, height: 36, fill: '#8B5A3C', stroke: '#14231A', 'stroke-width': 2 });
      const c = el(g, 'g', { transform: 'translate(76, 70) scale(0.28)' });
      OBJ.coffee(svg, c);
      return g;
    },
    chair: (svg, p, s) => {
      const g = el(p, 'g');
      const c = col(s, '#A66D45');
      el(g, 'rect', { x: 64, y: 40, width: 12, height: 134, rx: 3, fill: c, stroke: '#14231A', 'stroke-width': 2.2 });
      el(g, 'rect', { x: 64, y: 44, width: 72, height: 42, rx: 6, fill: c, stroke: '#14231A', 'stroke-width': 2.2 });
      el(g, 'rect', { x: 60, y: 108, width: 82, height: 14, rx: 4, fill: c, stroke: '#14231A', 'stroke-width': 2.4 });
      el(g, 'rect', { x: 128, y: 122, width: 12, height: 52, rx: 3, fill: c, stroke: '#14231A', 'stroke-width': 2.2 });
      return g;
    },
    seat: (svg, p, s) => OBJ.chair(svg, p, s),
    car_seat: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'path', { d: 'M62 46 C62 34, 120 34, 120 46 L124 114 L144 128 L144 156 L62 156 Z', fill: '#2B6CB0', stroke: '#14231A', 'stroke-width': 2.8, 'stroke-linejoin': 'round' });
      el(g, 'path', { d: 'M82 64 L96 116 M108 64 L96 116', stroke: '#14231A', 'stroke-width': 5, 'stroke-linecap': 'round' });
      return g;
    },
    drivers_seat: (svg, p) => {
      const g = OBJ.seat(svg, p, { color: 'black' });
      el(g, 'circle', { cx: 142, cy: 96, r: 22, fill: 'none', stroke: '#14231A', 'stroke-width': 5 });
      el(g, 'line', { x1: 120, y1: 96, x2: 164, y2: 96, stroke: '#14231A', 'stroke-width': 4 });
      return g;
    },
    box: (svg, p, s) => {
      const g = el(p, 'g');
      const card = col(s, '#D4A56A');
      el(g, 'rect', { x: 42, y: 74, width: 116, height: 92, rx: 6, fill: card, stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'polygon', { points: '42,74 100,44 158,74 100,98', fill: '#E5BF89', stroke: '#14231A', 'stroke-width': 2.4 });
      el(g, 'line', { x1: 100, y1: 98, x2: 100, y2: 166, stroke: '#14231A', 'stroke-width': 2.2 });
      return g;
    },
    shoebox: (svg, p) => {
      const g = OBJ.box(svg, p, { color: 'blue' });
      const sh = el(g, 'g', { transform: 'translate(74, 102) scale(0.3)' });
      OBJ.shoe(svg, sh, { color: 'white' });
      return g;
    },
    pizza_box: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'polygon', { points: '26,118 100,82 174,118 100,152', fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'rect', { x: 26, y: 118, width: 148, height: 26, fill: '#E8E3D4', stroke: '#14231A', 'stroke-width': 2.2 });
      el(g, 'circle', { cx: 100, cy: 116, r: 22, fill: '#EAB308' });
      return g;
    },
    juice_box: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 70, y: 56, width: 60, height: 110, rx: 6, fill: '#EA7A24', stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'path', { d: 'M110 56 L110 30 L132 24', fill: 'none', stroke: '#FAF8F2', 'stroke-width': 5, 'stroke-linecap': 'round' });
      el(g, 'circle', { cx: 100, cy: 110, r: 16, fill: '#D94B3D', stroke: '#14231A', 'stroke-width': 2 });
      return g;
    },
    planter_box: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 34, y: 110, width: 132, height: 58, rx: 6, fill: '#8B5A3C', stroke: '#14231A', 'stroke-width': 2.6 });
      const fl = el(g, 'g', { transform: 'translate(36, 20) scale(0.45)' });
      const f2 = el(g, 'g', { transform: 'translate(84, 20) scale(0.45)' });
      OBJ.flower(svg, fl, {}); OBJ.flower(svg, f2, { color: 'pink' });
      return g;
    },
    basket: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'path', { d: 'M52 94 C52 38, 148 38, 148 94', fill: 'none', stroke: '#8B5A3C', 'stroke-width': 8, 'stroke-linecap': 'round' });
      el(g, 'polygon', { points: '34,94 166,94 148,166 52,166', fill: '#C99F53', stroke: '#14231A', 'stroke-width': 2.6, 'stroke-linejoin': 'round' });
      el(g, 'line', { x1: 42, y1: 120, x2: 158, y2: 120, stroke: '#8B5A3C', 'stroke-width': 3 });
      el(g, 'line', { x1: 48, y1: 144, x2: 152, y2: 144, stroke: '#8B5A3C', 'stroke-width': 3 });
      return g;
    },
    book: (svg, p, s) => {
      const g = el(p, 'g');
      const cov = col(s, '#103D21');
      el(g, 'rect', { x: 46, y: 34, width: 108, height: 132, rx: 8, fill: cov, stroke: '#14231A', 'stroke-width': 2.8 });
      el(g, 'rect', { x: 46, y: 34, width: 18, height: 132, rx: 4, fill: '#C99F53', stroke: '#14231A', 'stroke-width': 2.2 });
      el(g, 'rect', { x: 76, y: 54, width: 64, height: 32, rx: 4, fill: '#FAF8F2' });
      return g;
    },
    bible: (svg, p) => {
      const g = OBJ.book(svg, p, { color: 'black' });
      el(g, 'rect', { x: 101, y: 52, width: 8, height: 42, fill: '#EAB308' });
      el(g, 'rect', { x: 90, y: 64, width: 30, height: 8, fill: '#EAB308' });
      return g;
    },
    coloring_book: (svg, p) => {
      const g = OBJ.book(svg, p, { color: 'yellow' });
      el(g, 'circle', { cx: 92, cy: 120, r: 10, fill: '#D94B3D' });
      el(g, 'circle', { cx: 112, cy: 120, r: 10, fill: '#2B6CB0' });
      el(g, 'circle', { cx: 132, cy: 120, r: 10, fill: '#2D8A4E' });
      return g;
    },
    photo: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 34, y: 34, width: 132, height: 136, rx: 6, fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2.8 });
      el(g, 'rect', { x: 46, y: 46, width: 108, height: 96, rx: 4, fill: '#DCEFEA', stroke: '#14231A', 'stroke-width': 2 });
      const b = el(g, 'g', { transform: 'translate(54, 48) scale(0.46)' });
      A.drawSingleItem(svg, b, { key: 'baby' });
      return g;
    },
    selfie: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 52, y: 24, width: 96, height: 152, rx: 14, fill: '#232825', stroke: '#14231A', 'stroke-width': 3 });
      el(g, 'rect', { x: 60, y: 36, width: 80, height: 122, rx: 6, fill: '#DCEFEA' });
      const m = el(g, 'g', { transform: 'translate(54, 42) scale(0.45)' });
      A.drawSingleItem(svg, m, { key: 'maya' });
      el(g, 'circle', { cx: 100, cy: 166, r: 6, fill: '#FAF8F2' });
      return g;
    },
    camera: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 64, y: 44, width: 44, height: 18, rx: 4, fill: '#232825' });
      el(g, 'rect', { x: 32, y: 58, width: 136, height: 92, rx: 14, fill: '#2E3532', stroke: '#14231A', 'stroke-width': 3 });
      el(g, 'circle', { cx: 100, cy: 104, r: 32, fill: '#5CAEE8', stroke: '#FAF8F2', 'stroke-width': 5 });
      el(g, 'circle', { cx: 144, cy: 76, r: 7, fill: '#EAB308' });
      return g;
    },
    cup: (svg, p, s) => {
      const g = el(p, 'g');
      const c = col(s, '#FAF8F2');
      el(g, 'path', { d: 'M138 78 C164 78, 164 128, 138 128', fill: 'none', stroke: '#14231A', 'stroke-width': 8 });
      el(g, 'path', { d: 'M54 66 L138 66 L128 154 C126 164, 66 164, 64 154 Z', fill: c, stroke: '#14231A', 'stroke-width': 2.8 });
      el(g, 'ellipse', { cx: 96, cy: 66, rx: 42, ry: 10, fill: '#E8E3D4', stroke: '#14231A', 'stroke-width': 2.2 });
      return g;
    },
    glass: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'polygon', { points: '58,42 142,42 128,164 72,164', fill: 'rgba(155, 198, 245, 0.45)', stroke: '#14231A', 'stroke-width': 2.8 });
      el(g, 'polygon', { points: '64,84 136,84 126,160 74,160', fill: 'rgba(92, 174, 232, 0.55)' });
      return g;
    },
    teacup: (svg, p) => {
      const g = OBJ.cup(svg, p, { color: 'green' });
      el(g, 'ellipse', { cx: 96, cy: 162, rx: 56, ry: 10, fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2.4 });
      return g;
    },
    coffee_maker: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 46, y: 34, width: 108, height: 142, rx: 10, fill: '#232825', stroke: '#14231A', 'stroke-width': 2.8 });
      el(g, 'rect', { x: 64, y: 74, width: 72, height: 74, rx: 4, fill: '#515D55' });
      el(g, 'circle', { cx: 100, cy: 122, r: 24, fill: '#5C3822', stroke: '#FAF8F2', 'stroke-width': 2 });
      el(g, 'circle', { cx: 136, cy: 52, r: 5, fill: '#2D8A4E' });
      return g;
    },
    ice_machine: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 46, y: 32, width: 108, height: 140, rx: 10, fill: '#CBD5CE', stroke: '#14231A', 'stroke-width': 2.8 });
      el(g, 'rect', { x: 66, y: 92, width: 68, height: 52, rx: 6, fill: '#1E2522' });
      el(g, 'rect', { x: 76, y: 112, width: 18, height: 18, rx: 3, fill: '#BAE6FD' });
      el(g, 'rect', { x: 102, y: 116, width: 18, height: 18, rx: 3, fill: '#BAE6FD' });
      return g;
    },
    machine: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 38, y: 44, width: 124, height: 112, rx: 12, fill: '#839188', stroke: '#14231A', 'stroke-width': 2.8 });
      el(g, 'circle', { cx: 80, cy: 100, r: 24, fill: '#C99F53', stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'circle', { cx: 124, cy: 84, r: 16, fill: '#D8D3C2', stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'circle', { cx: 134, cy: 128, r: 8, fill: '#2D8A4E' });
      return g;
    },
    light: (svg, p, s) => {
      const g = el(p, 'g');
      const glow = s && s.off ? '#D6D1C4' : '#FDE68A';
      if (!s || !s.off) el(g, 'circle', { cx: 100, cy: 78, r: 58, fill: '#FDE68A', opacity: 0.4 });
      el(g, 'circle', { cx: 100, cy: 78, r: 36, fill: glow, stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'rect', { x: 84, y: 112, width: 32, height: 24, rx: 4, fill: '#839188', stroke: '#14231A', 'stroke-width': 2.2 });
      el(g, 'rect', { x: 90, y: 136, width: 20, height: 10, rx: 4, fill: '#515D55' });
      return g;
    },
    nightlight: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 14, y: 14, width: 172, height: 172, rx: 22, fill: '#122138' });
      const l = el(g, 'g', { transform: 'translate(35, 35) scale(0.65)' });
      OBJ.light(svg, l, {});
      return g;
    },
    skylight: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'polygon', { points: '34,46 166,46 146,118 54,118', fill: '#5CAEE8', stroke: '#14231A', 'stroke-width': 3 });
      el(g, 'line', { x1: 100, y1: 46, x2: 100, y2: 118, stroke: '#FAF8F2', 'stroke-width': 3 });
      el(g, 'polygon', { points: '54,118 146,118 176,178 24,178', fill: '#FDE68A', opacity: 0.55 });
      return g;
    },
    blacklight: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 14, y: 14, width: 172, height: 172, rx: 22, fill: '#160B28' });
      el(g, 'circle', { cx: 100, cy: 78, r: 36, fill: '#7E4BB8', stroke: '#D8B4FE', 'stroke-width': 3 });
      el(g, 'rect', { x: 84, y: 114, width: 32, height: 22, rx: 4, fill: '#515D55' });
      return g;
    },
    trash: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'polygon', { points: '56,64 144,64 134,168 66,168', fill: '#515D55', stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'rect', { x: 48, y: 50, width: 104, height: 14, rx: 5, fill: '#839188', stroke: '#14231A', 'stroke-width': 2.4 });
      el(g, 'line', { x1: 82, y1: 82, x2: 86, y2: 150, stroke: '#232825', 'stroke-width': 4 });
      el(g, 'line', { x1: 118, y1: 82, x2: 114, y2: 150, stroke: '#232825', 'stroke-width': 4 });
      return g;
    },
    garbage: (svg, p) => OBJ.trash(svg, p),
    stuff: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'circle', { cx: 64, cy: 132, r: 22, fill: '#D94B3D', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'rect', { x: 90, y: 104, width: 44, height: 52, rx: 6, fill: '#2B6CB0', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'polygon', { points: '70,86 112,56 128,94', fill: '#EAB308', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'circle', { cx: 142, cy: 138, r: 16, fill: '#2D8A4E', stroke: '#14231A', 'stroke-width': 2 });
      return g;
    },
    bag: (svg, p, s) => {
      const g = el(p, 'g');
      const c = col(s, '#8B5A3C');
      el(g, 'path', { d: 'M74 68 C74 40, 126 40, 126 68', fill: 'none', stroke: '#14231A', 'stroke-width': 6 });
      el(g, 'rect', { x: 48, y: 68, width: 104, height: 100, rx: 12, fill: c, stroke: '#14231A', 'stroke-width': 2.6 });
      return g;
    },
    handbag: (svg, p) => OBJ.bag(svg, p, { color: 'red' }),
    purse: (svg, p) => OBJ.bag(svg, p, { color: 'pink' }),
    gift: (svg, p, s) => {
      const g = el(p, 'g');
      const c = col(s, '#D94B3D');
      el(g, 'rect', { x: 46, y: 74, width: 108, height: 92, rx: 8, fill: c, stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'rect', { x: 40, y: 58, width: 120, height: 22, rx: 5, fill: c, stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'rect', { x: 92, y: 58, width: 16, height: 108, fill: '#EAB308' });
      el(g, 'ellipse', { cx: 84, cy: 48, rx: 16, ry: 10, fill: '#EAB308', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'ellipse', { cx: 116, cy: 48, rx: 16, ry: 10, fill: '#EAB308', stroke: '#14231A', 'stroke-width': 2 });
      return g;
    },
    present: (svg, p, s) => OBJ.gift(svg, p, s),
    birthday: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 44, y: 100, width: 112, height: 64, rx: 8, fill: '#FBCFE8', stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'rect', { x: 44, y: 100, width: 112, height: 20, rx: 6, fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2 });
      for (const x of [72, 100, 128]) {
        el(g, 'rect', { x: x - 4, y: 68, width: 8, height: 32, fill: '#5CAEE8', stroke: '#14231A', 'stroke-width': 1.8 });
        el(g, 'ellipse', { cx: x, cy: 56, rx: 6, ry: 9, fill: '#EA7A24' });
      }
      return g;
    },
    toy: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 42, y: 110, width: 52, height: 52, rx: 6, fill: '#D94B3D', stroke: '#14231A', 'stroke-width': 2.4 });
      el(g, 'rect', { x: 106, y: 110, width: 52, height: 52, rx: 6, fill: '#2B6CB0', stroke: '#14231A', 'stroke-width': 2.4 });
      el(g, 'rect', { x: 74, y: 54, width: 52, height: 52, rx: 6, fill: '#EAB308', stroke: '#14231A', 'stroke-width': 2.4 });
      el(g, 'text', { x: 100, y: 88, 'text-anchor': 'middle', 'font-size': 24, 'font-weight': 800, fill: '#14231A', text: 'A' });
      return g;
    },
    video_game: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 30, y: 66, width: 140, height: 68, rx: 28, fill: '#232825', stroke: '#14231A', 'stroke-width': 2.8 });
      el(g, 'rect', { x: 54, y: 88, width: 28, height: 10, rx: 2, fill: '#FAF8F2' });
      el(g, 'rect', { x: 63, y: 79, width: 10, height: 28, rx: 2, fill: '#FAF8F2' });
      el(g, 'circle', { cx: 126, cy: 90, r: 7, fill: '#D94B3D' });
      el(g, 'circle', { cx: 142, cy: 104, r: 7, fill: '#5CAEE8' });
      return g;
    },
    game: (svg, p) => OBJ.video_game(svg, p),
    video: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 26, y: 46, width: 148, height: 108, rx: 14, fill: '#1E2522', stroke: '#14231A', 'stroke-width': 2.8 });
      el(g, 'circle', { cx: 100, cy: 100, r: 30, fill: '#D94B3D' });
      el(g, 'polygon', { points: '90,84 90,116 118,100', fill: '#FAF8F2' });
      return g;
    },
    movie: (svg, p) => OBJ.video(svg, p),
    sign: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 94, y: 100, width: 12, height: 74, fill: '#839188', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'rect', { x: 36, y: 40, width: 128, height: 66, rx: 10, fill: '#2D8A4E', stroke: '#FAF8F2', 'stroke-width': 4 });
      el(g, 'path', { d: 'M64 74 L126 74 M114 60 L132 74 L114 88', fill: 'none', stroke: '#FAF8F2', 'stroke-width': 6, 'stroke-linecap': 'round' });
      return g;
    },
    stop_sign: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 94, y: 118, width: 12, height: 58, fill: '#839188', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'polygon', { points: '76,30 124,30 156,62 156,110 124,142 76,142 44,110 44,62', fill: '#D94B3D', stroke: '#FAF8F2', 'stroke-width': 4 });
      el(g, 'text', { x: 100, y: 95, 'text-anchor': 'middle', 'font-size': 26, 'font-weight': 900, fill: '#fff', text: 'STOP' });
      return g;
    },
    stoplight: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 68, y: 24, width: 64, height: 152, rx: 12, fill: '#232825', stroke: '#14231A', 'stroke-width': 2.8 });
      el(g, 'circle', { cx: 100, cy: 56, r: 16, fill: '#D94B3D' });
      el(g, 'circle', { cx: 100, cy: 100, r: 16, fill: '#EAB308' });
      el(g, 'circle', { cx: 100, cy: 144, r: 16, fill: '#2D8A4E' });
      return g;
    },
    net: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'line', { x1: 42, y1: 168, x2: 116, y2: 94, stroke: '#8B5A3C', 'stroke-width': 7, 'stroke-linecap': 'round' });
      el(g, 'ellipse', { cx: 132, cy: 76, rx: 36, ry: 26, transform: 'rotate(-35 132 76)', fill: 'rgba(220,239,234,0.4)', stroke: '#14231A', 'stroke-width': 3 });
      return g;
    },
    fishing_net: (svg, p) => {
      const g = OBJ.net(svg, p);
      const f = el(g, 'g', { transform: 'translate(106, 54) scale(0.32)' });
      OBJ.fish(svg, f, {});
      return g;
    },
    butterfly_net: (svg, p) => {
      const g = OBJ.net(svg, p);
      const b = el(g, 'g', { transform: 'translate(108, 46) scale(0.3)' });
      OBJ.butterfly(svg, b, {});
      return g;
    },
    hockey_net: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'path', { d: 'M36 154 L46 66 L154 66 L164 154', fill: 'rgba(255,255,255,0.6)', stroke: '#D94B3D', 'stroke-width': 7, 'stroke-linejoin': 'round' });
      for (let x = 64; x <= 136; x += 24) el(g, 'line', { x1: x, y1: 68, x2: x, y2: 154, stroke: '#839188', 'stroke-width': 2 });
      return g;
    },
    money: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 26, y: 64, width: 120, height: 66, rx: 6, fill: '#2D8A4E', stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'rect', { x: 40, y: 76, width: 92, height: 42, rx: 4, fill: '#9AE6B4', stroke: '#1B5A31', 'stroke-width': 2 });
      el(g, 'circle', { cx: 86, cy: 97, r: 12, fill: '#2D8A4E' });
      el(g, 'circle', { cx: 146, cy: 130, r: 22, fill: '#EAB308', stroke: '#14231A', 'stroke-width': 2.4 });
      return g;
    },
    ball: (svg, p, s) => {
      const g = el(p, 'g');
      const c = col(s, '#D94B3D');
      el(g, 'circle', { cx: 100, cy: 100, r: 54, fill: c, stroke: '#14231A', 'stroke-width': 2.8 });
      el(g, 'path', { d: 'M58 64 Q100 100 58 136 M142 64 Q100 100 142 136', fill: 'none', stroke: '#FAF8F2', 'stroke-width': 4 });
      return g;
    },
    rock: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'polygon', { points: '34,146 46,84 96,54 152,78 168,146', fill: '#839188', stroke: '#14231A', 'stroke-width': 2.8, 'stroke-linejoin': 'round' });
      el(g, 'polyline', { points: '96,54 106,104 68,146', fill: 'none', stroke: '#515D55', 'stroke-width': 2.5 });
      return g;
    },
    star: (svg, p, s) => {
      const g = el(p, 'g');
      const c = col(s, '#EAB308');
      el(g, 'polygon', {
        points: '100,24 122,74 176,78 134,114 148,168 100,138 52,168 66,114 24,78 78,74',
        fill: c, stroke: '#14231A', 'stroke-width': 2.6, 'stroke-linejoin': 'round'
      });
      return g;
    },
    hand: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'path', {
        d: 'M72 168 L72 114 L52 98 C46 92, 54 80, 62 86 L74 96 L74 44 C74 36, 86 36, 86 44 L86 90 L92 36 C92 28, 104 28, 104 36 L104 90 L110 42 C110 34, 122 34, 122 42 L122 94 L128 56 C128 48, 140 48, 140 56 L140 124 C140 150, 122 168, 100 168 Z',
        fill: '#D69E7A', stroke: '#14231A', 'stroke-width': 2.5, 'stroke-linejoin': 'round'
      });
      return g;
    },
    heart: (svg, p, s) => {
      const g = el(p, 'g');
      const c = col(s, '#D94B3D');
      el(g, 'path', { d: 'M100 164 C100 164, 34 118, 34 72 C34 46, 56 32, 78 32 C92 32, 100 44, 100 44 C100 44, 108 32, 122 32 C144 32, 166 46, 166 72 C166 118, 100 164, 100 164 Z', fill: c, stroke: '#14231A', 'stroke-width': 2.8 });
      return g;
    },
    homework: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 48, y: 36, width: 104, height: 128, rx: 6, fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2.6 });
      for (const y of [66, 92, 118, 144]) el(g, 'line', { x1: 64, y1: y, x2: 136, y2: y, stroke: '#5CAEE8', 'stroke-width': 2.5 });
      el(g, 'polygon', { points: '126,136 164,64 174,70 136,142', fill: '#EAB308', stroke: '#14231A', 'stroke-width': 2 });
      return g;
    },
    schoolwork: (svg, p) => OBJ.homework(svg, p),

    // ── FOOD & DRINK ──────────────────────────────────────────────────────────
    water: (svg, p) => OBJ.glass(svg, p),
    coffee: (svg, p, s) => {
      const g = OBJ.cup(svg, p, { color: 'white' });
      el(g, 'ellipse', { cx: 96, cy: 66, rx: 36, ry: 7, fill: '#4A2C18' });
      if (!s || s.temp !== 'cold') {
        el(g, 'path', { d: 'M82 52 Q76 40 84 28 M104 50 Q98 38 106 26', fill: 'none', stroke: '#839188', 'stroke-width': 3.5, 'stroke-linecap': 'round' });
      }
      return g;
    },
    black_coffee: (svg, p) => OBJ.coffee(svg, p, { temp: 'hot' }),
    iced_coffee: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'polygon', { points: '62,46 138,46 124,166 76,166', fill: '#8B5A3C', stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'rect', { x: 78, y: 66, width: 20, height: 20, rx: 3, fill: '#BAE6FD', stroke: '#14231A', 'stroke-width': 1.5 });
      el(g, 'rect', { x: 102, y: 74, width: 20, height: 20, rx: 3, fill: '#BAE6FD', stroke: '#14231A', 'stroke-width': 1.5 });
      el(g, 'line', { x1: 112, y1: 14, x2: 96, y2: 120, stroke: '#2D8A4E', 'stroke-width': 6, 'stroke-linecap': 'round' });
      return g;
    },
    tea: (svg, p) => OBJ.teacup(svg, p),
    green_tea: (svg, p) => {
      const g = OBJ.cup(svg, p, { color: 'white' });
      el(g, 'ellipse', { cx: 96, cy: 66, rx: 36, ry: 7, fill: '#7BB369' });
      return g;
    },
    black_tea: (svg, p) => {
      const g = OBJ.cup(svg, p, { color: 'white' });
      el(g, 'ellipse', { cx: 96, cy: 66, rx: 36, ry: 7, fill: '#6B2E1E' });
      return g;
    },
    iced_tea: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'polygon', { points: '62,46 138,46 124,166 76,166', fill: '#B45309', stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'rect', { x: 80, y: 64, width: 18, height: 18, rx: 3, fill: '#BAE6FD' });
      el(g, 'circle', { cx: 128, cy: 52, r: 16, fill: '#EAB308', stroke: '#14231A', 'stroke-width': 2 });
      return g;
    },
    milk: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 64, y: 58, width: 72, height: 108, rx: 4, fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'polygon', { points: '64,58 100,30 136,58', fill: '#5CAEE8', stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'rect', { x: 64, y: 94, width: 72, height: 34, fill: '#2B6CB0' });
      return g;
    },
    cow_milk: (svg, p) => OBJ.milk(svg, p),
    juice: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'polygon', { points: '62,50 138,50 124,164 76,164', fill: '#EA7A24', stroke: '#14231A', 'stroke-width': 2.6 });
      return g;
    },
    apple_juice: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'polygon', { points: '62,50 138,50 124,164 76,164', fill: '#EAB308', stroke: '#14231A', 'stroke-width': 2.6 });
      const ap = el(g, 'g', { transform: 'translate(106, 94) scale(0.32)' });
      OBJ.apple(svg, ap, {});
      return g;
    },
    orange_juice: (svg, p) => OBJ.juice(svg, p),
    chocolate: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 54, y: 34, width: 92, height: 132, rx: 8, fill: '#5C3822', stroke: '#14231A', 'stroke-width': 2.8 });
      for (const y of [48, 86, 124]) {
        el(g, 'rect', { x: 66, y, width: 28, height: 28, rx: 4, fill: '#8B5A3C' });
        el(g, 'rect', { x: 106, y, width: 28, height: 28, rx: 4, fill: '#8B5A3C' });
      }
      return g;
    },
    hot_chocolate: (svg, p) => {
      const g = OBJ.cup(svg, p, { color: 'red' });
      el(g, 'ellipse', { cx: 96, cy: 66, rx: 36, ry: 7, fill: '#5C3822' });
      el(g, 'circle', { cx: 88, cy: 60, r: 7, fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 1.5 });
      el(g, 'circle', { cx: 106, cy: 61, r: 7, fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 1.5 });
      return g;
    },
    food: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'circle', { cx: 100, cy: 104, r: 62, fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2.8 });
      el(g, 'circle', { cx: 100, cy: 104, r: 46, fill: 'none', stroke: '#D6D1C4', 'stroke-width': 2 });
      el(g, 'circle', { cx: 82, cy: 96, r: 16, fill: '#D94B3D' });
      el(g, 'circle', { cx: 116, cy: 96, r: 16, fill: '#2D8A4E' });
      el(g, 'ellipse', { cx: 100, cy: 122, rx: 24, ry: 12, fill: '#EAB308' });
      return g;
    },
    egg: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'path', { d: 'M100 32 C136 32, 148 92, 148 122 C148 152, 128 170, 100 170 C72 170, 52 152, 52 122 C52 92, 64 32, 100 32 Z', fill: '#FAF6E8', stroke: '#14231A', 'stroke-width': 2.8 });
      return g;
    },
    apple: (svg, p, s) => {
      const g = el(p, 'g');
      const c = col(s, '#D94B3D');
      el(g, 'path', { d: 'M100 54 L104 34', stroke: '#5C3822', 'stroke-width': 5, 'stroke-linecap': 'round' });
      el(g, 'ellipse', { cx: 118, cy: 40, rx: 14, ry: 8, transform: 'rotate(-20 118 40)', fill: '#2D8A4E', stroke: '#14231A', 'stroke-width': 1.8 });
      el(g, 'path', { d: 'M100 58 C126 42, 158 64, 152 108 C148 144, 124 168, 100 160 C76 168, 52 144, 48 108 C42 64, 74 42, 100 58 Z', fill: c, stroke: '#14231A', 'stroke-width': 2.6 });
      return g;
    },
    pizza: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'polygon', { points: '34,154 100,34 166,154', fill: '#FDE68A', stroke: '#14231A', 'stroke-width': 2.6, 'stroke-linejoin': 'round' });
      el(g, 'path', { d: 'M30 150 Q100 172 170 150 L164 138 Q100 158 36 138 Z', fill: '#C99F53', stroke: '#14231A', 'stroke-width': 2.4 });
      el(g, 'circle', { cx: 100, cy: 84, r: 10, fill: '#D94B3D' });
      el(g, 'circle', { cx: 80, cy: 122, r: 11, fill: '#D94B3D' });
      el(g, 'circle', { cx: 118, cy: 120, r: 10, fill: '#D94B3D' });
      return g;
    },
    hot_dog: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 26, y: 84, width: 148, height: 42, rx: 21, fill: '#E5BF89', stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'rect', { x: 18, y: 92, width: 164, height: 22, rx: 11, fill: '#B0563A', stroke: '#14231A', 'stroke-width': 2.4 });
      el(g, 'path', { d: 'M36 102 Q54 92 72 102 T108 102 T144 102', fill: 'none', stroke: '#EAB308', 'stroke-width': 4, 'stroke-linecap': 'round' });
      return g;
    },
    ice_cream: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'polygon', { points: '70,96 130,96 100,174', fill: '#D4A56A', stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'circle', { cx: 82, cy: 82, r: 24, fill: '#FBCFE8', stroke: '#14231A', 'stroke-width': 2.4 });
      el(g, 'circle', { cx: 118, cy: 82, r: 24, fill: '#9AE6B4', stroke: '#14231A', 'stroke-width': 2.4 });
      el(g, 'circle', { cx: 100, cy: 56, r: 26, fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2.4 });
      el(g, 'circle', { cx: 100, cy: 28, r: 7, fill: '#D94B3D' });
      return g;
    },
    french_fries: (svg, p) => {
      const g = el(p, 'g');
      for (const x of [66, 80, 94, 108, 122]) el(g, 'rect', { x, y: 40 + (x % 14), width: 12, height: 64, rx: 3, fill: '#EAB308', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'polygon', { points: '54,88 146,88 134,166 66,166', fill: '#D94B3D', stroke: '#14231A', 'stroke-width': 2.6 });
      return g;
    },
    bibimbap: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'path', { d: 'M36 96 L164 96 C158 156, 42 156, 36 96 Z', fill: '#232825', stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'circle', { cx: 74, cy: 88, r: 16, fill: '#2D8A4E' });
      el(g, 'circle', { cx: 126, cy: 88, r: 16, fill: '#EA7A24' });
      el(g, 'circle', { cx: 100, cy: 82, r: 18, fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'circle', { cx: 100, cy: 82, r: 8, fill: '#EAB308' });
      return g;
    },
    kimchi: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'path', { d: 'M40 104 L160 104 C154 156, 46 156, 40 104 Z', fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'ellipse', { cx: 100, cy: 96, rx: 46, ry: 20, fill: '#D94B3D', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'path', { d: 'M74 96 L94 86 M106 90 L126 102', stroke: '#9AE6B4', 'stroke-width': 4, 'stroke-linecap': 'round' });
      return g;
    },
    sushi: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 34, y: 118, width: 132, height: 18, rx: 4, fill: '#8B5A3C', stroke: '#14231A', 'stroke-width': 2.2 });
      el(g, 'rect', { x: 46, y: 78, width: 48, height: 40, rx: 10, fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2.4 });
      el(g, 'ellipse', { cx: 70, cy: 80, rx: 28, ry: 12, fill: '#EA7A24', stroke: '#14231A', 'stroke-width': 2.2 });
      el(g, 'rect', { x: 108, y: 74, width: 44, height: 44, rx: 8, fill: '#1E2522', stroke: '#14231A', 'stroke-width': 2.4 });
      el(g, 'circle', { cx: 130, cy: 92, r: 12, fill: '#FAF8F2' });
      el(g, 'circle', { cx: 130, cy: 92, r: 6, fill: '#EA7A24' });
      return g;
    },
    gelato: (svg, p) => OBJ.ice_cream(svg, p),
    arepa: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'circle', { cx: 100, cy: 104, r: 52, fill: '#EAB308', stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'path', { d: 'M60 100 Q100 118 140 100', fill: 'none', stroke: '#FAF8F2', 'stroke-width': 10, 'stroke-linecap': 'round' });
      return g;
    },
    hummus: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'circle', { cx: 100, cy: 104, r: 56, fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2.8 });
      el(g, 'circle', { cx: 100, cy: 104, r: 42, fill: '#E5BF89' });
      el(g, 'circle', { cx: 100, cy: 104, r: 12, fill: '#2D8A4E' });
      return g;
    },
    popcorn: (svg, p) => {
      const g = el(p, 'g');
      for (const [cx, cy] of [[78, 66], [100, 56], [122, 66], [90, 78], [112, 78]]) {
        el(g, 'circle', { cx, cy, r: 16, fill: '#FFF7C2', stroke: '#14231A', 'stroke-width': 2 });
      }
      el(g, 'polygon', { points: '56,80 144,80 132,168 68,168', fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'rect', { x: 76, y: 80, width: 16, height: 88, fill: '#D94B3D' });
      el(g, 'rect', { x: 108, y: 80, width: 16, height: 88, fill: '#D94B3D' });
      return g;
    },
    bread: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'path', { d: 'M34 110 C34 62, 166 62, 166 110 L160 152 L40 152 Z', fill: '#C99F53', stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'path', { d: 'M68 84 L82 98 M98 80 L112 96 M126 84 L138 98', stroke: '#8B5A3C', 'stroke-width': 4, 'stroke-linecap': 'round' });
      return g;
    },
    rice: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'path', { d: 'M48 98 C56 54, 144 54, 152 98 Z', fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2.4 });
      el(g, 'path', { d: 'M38 98 L162 98 C154 156, 46 156, 38 98 Z', fill: '#2B6CB0', stroke: '#14231A', 'stroke-width': 2.6 });
      return g;
    },
    fruit: (svg, p) => {
      const g = el(p, 'g');
      const ap = el(g, 'g', { transform: 'translate(16, 42) scale(0.55)' });
      OBJ.apple(svg, ap);
      el(g, 'path', { d: 'M96 132 C122 146, 156 124, 162 72 C142 98, 118 112, 96 116 Z', fill: '#EAB308', stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'circle', { cx: 144, cy: 132, r: 22, fill: '#EA7A24', stroke: '#14231A', 'stroke-width': 2.4 });
      return g;
    },
    vegetables: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'polygon', { points: '52,146 82,66 106,82', fill: '#EA7A24', stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'circle', { cx: 126, cy: 96, r: 26, fill: '#2D8A4E', stroke: '#14231A', 'stroke-width': 2.4 });
      el(g, 'circle', { cx: 142, cy: 136, r: 22, fill: '#D94B3D', stroke: '#14231A', 'stroke-width': 2.4 });
      return g;
    },
    cheese: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'polygon', { points: '34,138 166,138 166,84 34,114', fill: '#EAB308', stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'polygon', { points: '34,114 166,84 114,54', fill: '#FDE68A', stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'circle', { cx: 96, cy: 122, r: 8, fill: '#B48204' });
      el(g, 'circle', { cx: 134, cy: 114, r: 10, fill: '#B48204' });
      return g;
    },
    cake: (svg, p) => OBJ.birthday(svg, p),
    cheesecake: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'polygon', { points: '40,144 160,144 160,90 40,114', fill: '#FAF6E8', stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'polygon', { points: '40,114 160,90 112,62', fill: '#D94B3D', stroke: '#14231A', 'stroke-width': 2.4 });
      return g;
    },
    cupcake: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'polygon', { points: '64,104 136,104 124,162 76,162', fill: '#C99F53', stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'path', { d: 'M58 104 C58 72, 142 72, 142 104 Z', fill: '#FBCFE8', stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'circle', { cx: 100, cy: 64, r: 10, fill: '#D94B3D' });
      return g;
    },
    rice_cake: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'circle', { cx: 100, cy: 104, r: 46, fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2.6 });
      for (const [x, y] of [[84, 92], [112, 92], [98, 118], [80, 114], [118, 112]]) el(g, 'circle', { cx: x, cy: y, r: 7, fill: '#E8E3D4' });
      return g;
    },
    fruitcake: (svg, p) => {
      const g = OBJ.bread(svg, p);
      el(g, 'circle', { cx: 76, cy: 118, r: 7, fill: '#D94B3D' });
      el(g, 'circle', { cx: 104, cy: 126, r: 7, fill: '#2D8A4E' });
      el(g, 'circle', { cx: 128, cy: 114, r: 7, fill: '#EA7A24' });
      return g;
    },
    hamburger: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'path', { d: 'M40 94 C40 50, 160 50, 160 94 Z', fill: '#D4A56A', stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'rect', { x: 36, y: 94, width: 128, height: 12, rx: 6, fill: '#2D8A4E' });
      el(g, 'rect', { x: 36, y: 106, width: 128, height: 18, rx: 8, fill: '#5C3822', stroke: '#14231A', 'stroke-width': 2.2 });
      el(g, 'rect', { x: 40, y: 124, width: 120, height: 22, rx: 8, fill: '#D4A56A', stroke: '#14231A', 'stroke-width': 2.6 });
      return g;
    },
    cheeseburger: (svg, p) => {
      const g = OBJ.hamburger(svg, p);
      el(g, 'polygon', { points: '44,104 156,104 136,120 74,106', fill: '#EAB308', stroke: '#14231A', 'stroke-width': 1.8 });
      return g;
    },
    sandwich: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'polygon', { points: '34,132 100,56 166,132', fill: '#FAF6E8', stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'rect', { x: 38, y: 120, width: 124, height: 10, fill: '#2D8A4E' });
      el(g, 'rect', { x: 38, y: 130, width: 124, height: 10, fill: '#EAB308' });
      el(g, 'rect', { x: 34, y: 140, width: 132, height: 14, rx: 4, fill: '#C99F53', stroke: '#14231A', 'stroke-width': 2.4 });
      return g;
    },
    takeout: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'path', { d: 'M72 62 C72 34, 128 34, 128 62', fill: 'none', stroke: '#14231A', 'stroke-width': 4 });
      el(g, 'polygon', { points: '54,68 146,68 134,162 66,162', fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'rect', { x: 84, y: 98, width: 32, height: 32, rx: 4, fill: '#D94B3D' });
      return g;
    },

    // ── CLOTHES & ACCESSORIES ─────────────────────────────────────────────────
    clothes: (svg, p) => {
      const g = el(p, 'g');
      const s = el(g, 'g', { transform: 'translate(8, 16) scale(0.55)' });
      const j = el(g, 'g', { transform: 'translate(82, 46) scale(0.55)' });
      OBJ.tshirt(svg, s, { color: 'red' });
      OBJ.jeans(svg, j, {});
      return g;
    },
    shirt: (svg, p, s) => {
      const g = el(p, 'g');
      const c = col(s, '#2B6CB0');
      el(g, 'path', { d: 'M64 46 L30 78 L46 98 L64 84 L64 166 L136 166 L136 84 L154 98 L170 78 L136 46 Z', fill: c, stroke: '#14231A', 'stroke-width': 2.6, 'stroke-linejoin': 'round' });
      el(g, 'polygon', { points: '80,46 100,66 100,46', fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'polygon', { points: '120,46 100,66 100,46', fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2 });
      return g;
    },
    tshirt: (svg, p, s) => {
      const g = el(p, 'g');
      const c = col(s, '#D94B3D');
      el(g, 'path', { d: 'M64 48 L26 76 L44 102 L64 88 L64 166 L136 166 L136 88 L156 102 L174 76 L136 48 Q100 66 64 48 Z', fill: c, stroke: '#14231A', 'stroke-width': 2.6, 'stroke-linejoin': 'round' });
      return g;
    },
    blouse: (svg, p, s) => OBJ.shirt(svg, p, Object.assign({ color: 'pink' }, s)),
    coat: (svg, p, s) => {
      const g = el(p, 'g');
      const c = col(s, '#8B5A3C');
      el(g, 'path', { d: 'M62 42 L26 114 L48 122 L64 84 L60 172 L140 172 L136 84 L152 122 L174 114 L138 42 Z', fill: c, stroke: '#14231A', 'stroke-width': 2.6, 'stroke-linejoin': 'round' });
      el(g, 'line', { x1: 100, y1: 56, x2: 100, y2: 172, stroke: '#14231A', 'stroke-width': 2.5 });
      return g;
    },
    raincoat: (svg, p) => OBJ.coat(svg, p, { color: 'yellow' }),
    dress: (svg, p, s) => {
      const g = el(p, 'g');
      const c = col(s, '#FAF8F2');
      el(g, 'path', { d: 'M74 42 L126 42 L122 88 L156 168 L44 168 L78 88 Z', fill: c, stroke: '#14231A', 'stroke-width': 2.6, 'stroke-linejoin': 'round' });
      el(g, 'path', { d: 'M84 42 Q100 60 116 42', fill: 'none', stroke: '#14231A', 'stroke-width': 2.4 });
      return g;
    },
    jeans: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'path', { d: 'M58 38 L142 38 L146 168 L112 168 L100 94 L88 168 L54 168 Z', fill: '#2B6CB0', stroke: '#14231A', 'stroke-width': 2.6, 'stroke-linejoin': 'round' });
      return g;
    },
    hat: (svg, p, s) => {
      const g = el(p, 'g');
      const c = col(s, '#C99F53');
      el(g, 'path', { d: 'M54 118 C54 64, 146 64, 146 118 Z', fill: c, stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'ellipse', { cx: 100, cy: 120, rx: 66, ry: 14, fill: c, stroke: '#14231A', 'stroke-width': 2.6 });
      return g;
    },
    shoe: (svg, p, s) => {
      const g = el(p, 'g');
      const c = col(s, '#2B6CB0');
      el(g, 'path', { d: 'M46 86 L88 86 L104 114 L154 122 C164 124, 166 144, 152 146 L42 146 Z', fill: c, stroke: '#14231A', 'stroke-width': 2.6, 'stroke-linejoin': 'round' });
      el(g, 'rect', { x: 40, y: 142, width: 122, height: 12, rx: 4, fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2 });
      return g;
    },
    sock: (svg, p, s) => {
      const g = el(p, 'g');
      const c = col(s, '#D94B3D');
      el(g, 'path', { d: 'M68 42 L106 42 L106 116 L142 128 C154 132, 150 156, 134 156 L78 148 C68 146, 68 134, 68 122 Z', fill: c, stroke: '#14231A', 'stroke-width': 2.6 });
      return g;
    },
    sneakers: (svg, p) => OBJ.shoe(svg, p, { color: 'red' }),
    tennis_shoes: (svg, p) => OBJ.shoe(svg, p, { color: 'white' }),
    snowshoes: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'ellipse', { cx: 100, cy: 100, rx: 68, ry: 34, fill: '#C99F53', stroke: '#14231A', 'stroke-width': 3 });
      for (let x = 56; x <= 144; x += 22) el(g, 'line', { x1: x, y1: 72, x2: x, y2: 128, stroke: '#14231A', 'stroke-width': 2.2 });
      return g;
    },
    glasses: (svg, p, s) => {
      const g = el(p, 'g');
      const c = col(s, '#14231A');
      el(g, 'rect', { x: 26, y: 74, width: 62, height: 48, rx: 12, fill: 'rgba(220,239,234,0.55)', stroke: c, 'stroke-width': 6 });
      el(g, 'rect', { x: 112, y: 74, width: 62, height: 48, rx: 12, fill: 'rgba(220,239,234,0.55)', stroke: c, 'stroke-width': 6 });
      el(g, 'line', { x1: 88, y1: 94, x2: 112, y2: 94, stroke: c, 'stroke-width': 6 });
      return g;
    },
    reading_glasses: (svg, p) => OBJ.glasses(svg, p, { color: 'red' }),
    sunglasses: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 26, y: 74, width: 62, height: 46, rx: 12, fill: '#1E2522', stroke: '#14231A', 'stroke-width': 5 });
      el(g, 'rect', { x: 112, y: 74, width: 62, height: 46, rx: 12, fill: '#1E2522', stroke: '#14231A', 'stroke-width': 5 });
      el(g, 'line', { x1: 88, y1: 92, x2: 112, y2: 92, stroke: '#14231A', 'stroke-width': 5 });
      return g;
    },
    makeup: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 56, y: 98, width: 32, height: 64, rx: 4, fill: '#232825', stroke: '#14231A', 'stroke-width': 2.2 });
      el(g, 'path', { d: 'M62 98 L62 56 L82 44 L82 98 Z', fill: '#D94B3D', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'circle', { cx: 130, cy: 130, r: 30, fill: '#E26296', stroke: '#14231A', 'stroke-width': 2.4 });
      return g;
    },

    // ── VEHICLES ──────────────────────────────────────────────────────────────
    car: (svg, p, s) => {
      const g = el(p, 'g');
      const c = col(s, '#D94B3D');
      el(g, 'path', { d: 'M52 104 L74 68 L130 68 L150 104 Z', fill: '#9BC6F5', stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'rect', { x: 24, y: 102, width: 152, height: 40, rx: 12, fill: c, stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'circle', { cx: 56, cy: 144, r: 18, fill: '#232825', stroke: '#14231A', 'stroke-width': 2.4 });
      el(g, 'circle', { cx: 56, cy: 144, r: 7, fill: '#D6D1C4' });
      el(g, 'circle', { cx: 144, cy: 144, r: 18, fill: '#232825', stroke: '#14231A', 'stroke-width': 2.4 });
      el(g, 'circle', { cx: 144, cy: 144, r: 7, fill: '#D6D1C4' });
      return g;
    },
    vehicle: (svg, p, s) => OBJ.car(svg, p, s),
    taxi: (svg, p) => {
      const g = OBJ.car(svg, p, { color: 'yellow' });
      el(g, 'rect', { x: 84, y: 54, width: 32, height: 14, rx: 3, fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2 });
      return g;
    },
    jeep: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 30, y: 82, width: 140, height: 56, rx: 8, fill: '#2D8A4E', stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'rect', { x: 48, y: 56, width: 88, height: 32, fill: '#9BC6F5', stroke: '#14231A', 'stroke-width': 2.4 });
      el(g, 'circle', { cx: 58, cy: 144, r: 22, fill: '#232825' });
      el(g, 'circle', { cx: 142, cy: 144, r: 22, fill: '#232825' });
      return g;
    },
    boat: (svg, p, s) => {
      const g = el(p, 'g');
      const hull = col(s, '#8B5A3C');
      el(g, 'polygon', { points: '96,34 96,116 146,116', fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2.4 });
      el(g, 'path', { d: 'M30 120 L170 120 L146 154 L54 154 Z', fill: hull, stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'path', { d: 'M20 162 Q52 150 84 162 T148 162 T180 162', fill: 'none', stroke: '#5CAEE8', 'stroke-width': 4 });
      return g;
    },
    ship: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 64, y: 66, width: 72, height: 42, fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2.4 });
      el(g, 'rect', { x: 84, y: 40, width: 16, height: 26, fill: '#D94B3D', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'path', { d: 'M22 108 L178 108 L156 156 L44 156 Z', fill: '#1E2522', stroke: '#14231A', 'stroke-width': 2.6 });
      return g;
    },
    bike: (svg, p, s) => {
      const g = el(p, 'g');
      const frame = col(s, '#D94B3D');
      el(g, 'circle', { cx: 54, cy: 132, r: 28, fill: 'none', stroke: '#232825', 'stroke-width': 5 });
      el(g, 'circle', { cx: 146, cy: 132, r: 28, fill: 'none', stroke: '#232825', 'stroke-width': 5 });
      el(g, 'polyline', { points: '54,132 94,88 134,88 146,132 96,132 54,132', fill: 'none', stroke: frame, 'stroke-width': 5, 'stroke-linejoin': 'round' });
      el(g, 'line', { x1: 84, y1: 78, x2: 102, y2: 78, stroke: '#14231A', 'stroke-width': 6, 'stroke-linecap': 'round' });
      return g;
    },
    bicycle: (svg, p, s) => OBJ.bike(svg, p, s),
    motorcycle: (svg, p, s) => {
      const g = el(p, 'g');
      const c = col(s, '#D94B3D');
      el(g, 'circle', { cx: 50, cy: 134, r: 26, fill: 'none', stroke: '#232825', 'stroke-width': 8 });
      el(g, 'circle', { cx: 150, cy: 134, r: 26, fill: 'none', stroke: '#232825', 'stroke-width': 8 });
      el(g, 'path', { d: 'M46 124 L84 86 L124 86 L148 124 Z', fill: c, stroke: '#14231A', 'stroke-width': 2.5 });
      return g;
    },
    truck: (svg, p, s) => {
      const g = el(p, 'g');
      const c = col(s, '#2B6CB0');
      el(g, 'rect', { x: 30, y: 74, width: 92, height: 64, rx: 6, fill: c, stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'path', { d: 'M122 90 L154 90 L168 112 L168 138 L122 138 Z', fill: '#EAB308', stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'circle', { cx: 60, cy: 142, r: 16, fill: '#232825' });
      el(g, 'circle', { cx: 146, cy: 142, r: 16, fill: '#232825' });
      return g;
    },
    semi_truck: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 16, y: 66, width: 110, height: 68, rx: 4, fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'path', { d: 'M130 78 L166 78 L178 106 L178 134 L130 134 Z', fill: '#D94B3D', stroke: '#14231A', 'stroke-width': 2.6 });
      for (const x of [36, 62, 140, 164]) el(g, 'circle', { cx: x, cy: 140, r: 12, fill: '#232825' });
      return g;
    },
    airplane: (svg, p, s) => {
      const g = el(p, 'g');
      const c = col(s, '#FAF8F2');
      el(g, 'polygon', { points: '96,52 130,52 94,100 66,100', fill: '#2B6CB0', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'ellipse', { cx: 100, cy: 104, rx: 68, ry: 18, fill: c, stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'polygon', { points: '150,94 174,64 168,104', fill: '#D94B3D', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'polygon', { points: '86,108 118,108 72,158 54,158', fill: '#5CAEE8', stroke: '#14231A', 'stroke-width': 2.2 });
      return g;
    },
    plane: (svg, p, s) => OBJ.airplane(svg, p, s),
    bus: (svg, p, s) => {
      const g = el(p, 'g');
      const c = col(s, '#2B6CB0');
      el(g, 'rect', { x: 24, y: 66, width: 152, height: 72, rx: 12, fill: c, stroke: '#14231A', 'stroke-width': 2.6 });
      for (const x of [38, 72, 106, 140]) el(g, 'rect', { x, y: 80, width: 24, height: 24, rx: 3, fill: '#DCEFEA' });
      el(g, 'circle', { cx: 56, cy: 142, r: 16, fill: '#232825' });
      el(g, 'circle', { cx: 144, cy: 142, r: 16, fill: '#232825' });
      return g;
    },
    school_bus: (svg, p) => OBJ.bus(svg, p, { color: 'yellow' }),
    van: (svg, p) => OBJ.bus(svg, p, { color: 'green' }),
    helicopter: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'line', { x1: 42, y1: 52, x2: 158, y2: 52, stroke: '#14231A', 'stroke-width': 6, 'stroke-linecap': 'round' });
      el(g, 'line', { x1: 100, y1: 52, x2: 100, y2: 74, stroke: '#14231A', 'stroke-width': 5 });
      el(g, 'rect', { x: 112, y: 92, width: 56, height: 12, rx: 4, fill: '#D94B3D', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'ellipse', { cx: 88, cy: 102, rx: 42, ry: 28, fill: '#D94B3D', stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'path', { d: 'M54 98 C54 78, 92 78, 92 104 L54 104 Z', fill: '#9BC6F5' });
      el(g, 'line', { x1: 54, y1: 144, x2: 126, y2: 144, stroke: '#14231A', 'stroke-width': 5, 'stroke-linecap': 'round' });
      return g;
    },
    train: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 26, y: 74, width: 148, height: 62, rx: 10, fill: '#103D21', stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'rect', { x: 136, y: 50, width: 16, height: 24, fill: '#232825' });
      for (const x of [42, 74, 106, 138]) el(g, 'circle', { cx: x + 8, cy: 142, r: 12, fill: '#232825' });
      el(g, 'rect', { x: 42, y: 88, width: 32, height: 22, fill: '#FDE68A' });
      el(g, 'rect', { x: 86, y: 88, width: 32, height: 22, fill: '#FDE68A' });
      return g;
    },
    drone: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'line', { x1: 42, y1: 72, x2: 158, y2: 72, stroke: '#232825', 'stroke-width': 6 });
      el(g, 'rect', { x: 26, y: 58, width: 40, height: 6, rx: 3, fill: '#5CAEE8' });
      el(g, 'rect', { x: 134, y: 58, width: 40, height: 6, rx: 3, fill: '#5CAEE8' });
      el(g, 'rect', { x: 76, y: 74, width: 48, height: 28, rx: 8, fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'circle', { cx: 100, cy: 108, r: 12, fill: '#232825' });
      return g;
    },

    // ── NATURE, WEATHER, PLACES & SPORTS ──────────────────────────────────────
    tree: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 86, y: 110, width: 28, height: 64, rx: 4, fill: '#8B5A3C', stroke: '#14231A', 'stroke-width': 2.4 });
      el(g, 'circle', { cx: 70, cy: 90, r: 32, fill: '#2D8A4E' });
      el(g, 'circle', { cx: 130, cy: 90, r: 32, fill: '#2D8A4E' });
      el(g, 'circle', { cx: 100, cy: 58, r: 38, fill: '#3B9E5C' });
      return g;
    },
    apple_tree: (svg, p) => {
      const g = OBJ.tree(svg, p);
      for (const [x, y] of [[74, 86], [104, 58], [128, 92], [96, 102]]) el(g, 'circle', { cx: x, cy: y, r: 7, fill: '#D94B3D', stroke: '#14231A', 'stroke-width': 1.5 });
      return g;
    },
    palm_tree: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'path', { d: 'M100 172 Q90 120 108 66', fill: 'none', stroke: '#8B5A3C', 'stroke-width': 14, 'stroke-linecap': 'round' });
      for (const ang of [-50, -15, 25, 65, 145]) {
        el(g, 'ellipse', { cx: 108, cy: 56, rx: 44, ry: 12, transform: `rotate(${ang} 108 64)`, fill: '#2D8A4E', stroke: '#14231A', 'stroke-width': 2 });
      }
      return g;
    },
    flower: (svg, p, s) => {
      const g = el(p, 'g');
      const petal = col(s, '#E26296');
      el(g, 'line', { x1: 100, y1: 94, x2: 100, y2: 174, stroke: '#2D8A4E', 'stroke-width': 6 });
      for (let i = 0; i < 6; i++) {
        const ang = i * 60;
        el(g, 'circle', { cx: 100 + Math.cos(ang * Math.PI / 180) * 26, cy: 74 + Math.sin(ang * Math.PI / 180) * 26, r: 16, fill: petal, stroke: '#14231A', 'stroke-width': 2 });
      }
      el(g, 'circle', { cx: 100, cy: 74, r: 16, fill: '#EAB308', stroke: '#14231A', 'stroke-width': 2 });
      return g;
    },
    sunflower: (svg, p) => OBJ.flower(svg, p, { color: 'yellow' }),
    plant: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'polygon', { points: '68,120 132,120 122,168 78,168', fill: '#B0563A', stroke: '#14231A', 'stroke-width': 2.5 });
      el(g, 'ellipse', { cx: 80, cy: 86, rx: 22, ry: 12, transform: 'rotate(-35 80 86)', fill: '#2D8A4E', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'ellipse', { cx: 120, cy: 86, rx: 22, ry: 12, transform: 'rotate(35 120 86)', fill: '#2D8A4E', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'ellipse', { cx: 100, cy: 68, rx: 14, ry: 26, fill: '#3B9E5C', stroke: '#14231A', 'stroke-width': 2 });
      return g;
    },
    houseplant: (svg, p) => OBJ.plant(svg, p),
    rain: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'path', { d: 'M48 94 C36 94, 34 68, 56 64 C62 42, 102 38, 114 58 C140 54, 158 76, 146 94 Z', fill: '#9DA9A2', stroke: '#14231A', 'stroke-width': 2.4 });
      for (const [x, y] of [[66, 116], [96, 126], [126, 116], [82, 152], [114, 154]]) {
        el(g, 'path', { d: `M${x} ${y} L${x - 6} ${y + 18}`, stroke: '#2B6CB0', 'stroke-width': 5, 'stroke-linecap': 'round' });
      }
      return g;
    },
    snow: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 18, y: 18, width: 164, height: 164, rx: 20, fill: '#DCEFEA' });
      for (const [cx, cy] of [[64, 68], [134, 68], [100, 104], [64, 140], [134, 140]]) {
        el(g, 'line', { x1: cx - 14, y1: cy, x2: cx + 14, y2: cy, stroke: '#2B6CB0', 'stroke-width': 3.5, 'stroke-linecap': 'round' });
        el(g, 'line', { x1: cx, y1: cy - 14, x2: cx, y2: cy + 14, stroke: '#2B6CB0', 'stroke-width': 3.5, 'stroke-linecap': 'round' });
      }
      return g;
    },
    ice: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 46, y: 66, width: 64, height: 64, rx: 10, fill: '#BAE6FD', stroke: '#2B83BA', 'stroke-width': 3 });
      el(g, 'rect', { x: 94, y: 92, width: 62, height: 62, rx: 10, fill: '#9BC6F5', stroke: '#1B4677', 'stroke-width': 3 });
      return g;
    },
    snowman: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'circle', { cx: 100, cy: 138, r: 34, fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2.4 });
      el(g, 'circle', { cx: 100, cy: 86, r: 24, fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2.4 });
      el(g, 'rect', { x: 78, y: 42, width: 44, height: 22, fill: '#232825' });
      el(g, 'rect', { x: 70, y: 60, width: 60, height: 6, fill: '#232825' });
      el(g, 'polygon', { points: '100,86 122,90 100,94', fill: '#EA7A24' });
      return g;
    },
    sun: (svg, p) => {
      const g = el(p, 'g');
      for (let i = 0; i < 8; i++) {
        const a = i * 45 * Math.PI / 180;
        el(g, 'line', { x1: 100 + Math.cos(a) * 46, y1: 100 + Math.sin(a) * 46, x2: 100 + Math.cos(a) * 68, y2: 100 + Math.sin(a) * 68, stroke: '#EAB308', 'stroke-width': 6, 'stroke-linecap': 'round' });
      }
      el(g, 'circle', { cx: 100, cy: 100, r: 36, fill: '#FDE68A', stroke: '#EA7A24', 'stroke-width': 3 });
      return g;
    },
    moon: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 18, y: 18, width: 164, height: 164, rx: 20, fill: '#122138' });
      el(g, 'path', { d: 'M116 46 C82 46, 60 72, 60 104 C60 136, 86 158, 118 158 C94 146, 88 122, 88 102 C88 80, 96 58, 116 46 Z', fill: '#FDE68A' });
      el(g, 'circle', { cx: 144, cy: 62, r: 4, fill: '#FAF8F2' });
      el(g, 'circle', { cx: 152, cy: 120, r: 3, fill: '#FAF8F2' });
      return g;
    },
    sky: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 16, y: 16, width: 168, height: 168, rx: 20, fill: '#63B7F0' });
      el(g, 'circle', { cx: 82, cy: 100, r: 22, fill: '#fff' });
      el(g, 'circle', { cx: 108, cy: 92, r: 26, fill: '#fff' });
      el(g, 'circle', { cx: 132, cy: 102, r: 20, fill: '#fff' });
      return g;
    },
    day: (svg, p) => OBJ.sun(svg, p),
    night: (svg, p) => OBJ.moon(svg, p),
    city: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 30, y: 66, width: 40, height: 106, fill: '#515D55', stroke: '#14231A', 'stroke-width': 2.2 });
      el(g, 'rect', { x: 76, y: 38, width: 48, height: 134, fill: '#2B6CB0', stroke: '#14231A', 'stroke-width': 2.2 });
      el(g, 'rect', { x: 130, y: 80, width: 40, height: 92, fill: '#839188', stroke: '#14231A', 'stroke-width': 2.2 });
      for (const y of [56, 82, 108]) { el(g, 'rect', { x: 86, y, width: 10, height: 12, fill: '#FDE68A' }); el(g, 'rect', { x: 104, y, width: 10, height: 12, fill: '#FDE68A' }); }
      return g;
    },
    countryside: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'path', { d: 'M18 148 Q70 100 182 148 L182 174 L18 174 Z', fill: '#7BB369' });
      const h = el(g, 'g', { transform: 'translate(28, 66) scale(0.42)' });
      const t = el(g, 'g', { transform: 'translate(100, 62) scale(0.45)' });
      OBJ.house(svg, h, { color: 'red' }); OBJ.tree(svg, t);
      return g;
    },
    work: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 42, y: 68, width: 116, height: 90, rx: 12, fill: '#8B5A3C', stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'path', { d: 'M80 68 L80 48 L120 48 L120 68', fill: 'none', stroke: '#14231A', 'stroke-width': 6 });
      el(g, 'rect', { x: 90, y: 104, width: 20, height: 14, rx: 3, fill: '#EAB308' });
      return g;
    },
    school: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 34, y: 86, width: 132, height: 84, fill: '#D94B3D', stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'polygon', { points: '24,88 100,40 176,88', fill: '#8B5A3C', stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'circle', { cx: 100, cy: 66, r: 12, fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'rect', { x: 86, y: 120, width: 28, height: 50, fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2 });
      return g;
    },
    church: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 52, y: 86, width: 96, height: 84, fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'polygon', { points: '42,88 100,42 158,88', fill: '#B0563A', stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'line', { x1: 100, y1: 16, x2: 100, y2: 42, stroke: '#14231A', 'stroke-width': 4 });
      el(g, 'line', { x1: 90, y1: 26, x2: 110, y2: 26, stroke: '#14231A', 'stroke-width': 4 });
      el(g, 'rect', { x: 88, y: 124, width: 24, height: 46, rx: 10, fill: '#8B5A3C' });
      return g;
    },
    home: (svg, p) => {
      const g = OBJ.house(svg, p, {});
      el(g, 'path', { d: 'M100 120 C100 112, 88 112, 88 120 C88 128, 100 136, 100 136 C100 136, 112 128, 112 120 C112 112, 100 112, 100 120 Z', fill: '#D94B3D' });
      return g;
    },
    store: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 34, y: 78, width: 132, height: 92, fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'polygon', { points: '24,78 40,46 160,46 176,78', fill: '#D94B3D', stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'rect', { x: 52, y: 98, width: 46, height: 44, fill: '#9BC6F5', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'rect', { x: 112, y: 98, width: 34, height: 72, fill: '#2B6CB0', stroke: '#14231A', 'stroke-width': 2 });
      return g;
    },
    shop: (svg, p) => OBJ.store(svg, p),
    restaurant: (svg, p) => {
      const g = OBJ.store(svg, p);
      el(g, 'circle', { cx: 100, cy: 62, r: 12, fill: '#FAF8F2' });
      return g;
    },
    hotel: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 48, y: 34, width: 104, height: 138, rx: 6, fill: '#C99F53', stroke: '#14231A', 'stroke-width': 2.6 });
      for (const y of [52, 84, 116]) { el(g, 'rect', { x: 64, y, width: 22, height: 20, fill: '#FDE68A' }); el(g, 'rect', { x: 114, y, width: 22, height: 20, fill: '#FDE68A' }); }
      el(g, 'rect', { x: 86, y: 142, width: 28, height: 30, fill: '#103D21' });
      return g;
    },
    airport: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 26, y: 120, width: 148, height: 48, fill: '#CBD5CE', stroke: '#14231A', 'stroke-width': 2.4 });
      el(g, 'rect', { x: 122, y: 54, width: 22, height: 66, fill: '#839188', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'polygon', { points: '112,54 154,54 148,38 118,38', fill: '#5CAEE8', stroke: '#14231A', 'stroke-width': 2 });
      const pl = el(g, 'g', { transform: 'translate(22, 22) scale(0.45)' });
      OBJ.airplane(svg, pl);
      return g;
    },
    beach: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 16, y: 116, width: 168, height: 30, fill: '#5CAEE8' });
      el(g, 'path', { d: 'M16 140 Q100 124 184 140 L184 178 L16 178 Z', fill: '#FDE68A' });
      const pt = el(g, 'g', { transform: 'translate(86, 26) scale(0.55)' });
      OBJ.palm_tree(svg, pt);
      el(g, 'circle', { cx: 46, cy: 52, r: 18, fill: '#EAB308' });
      return g;
    },
    park: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'path', { d: 'M16 146 Q100 126 184 146 L184 176 L16 176 Z', fill: '#7BB369' });
      const t = el(g, 'g', { transform: 'translate(16, 28) scale(0.62)' });
      OBJ.tree(svg, t);
      el(g, 'rect', { x: 108, y: 126, width: 52, height: 10, fill: '#8B5A3C', stroke: '#14231A', 'stroke-width': 1.8 });
      el(g, 'line', { x1: 116, y1: 136, x2: 116, y2: 152, stroke: '#14231A', 'stroke-width': 4 });
      el(g, 'line', { x1: 152, y1: 136, x2: 152, y2: 152, stroke: '#14231A', 'stroke-width': 4 });
      return g;
    },
    field: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 20, y: 46, width: 160, height: 108, rx: 12, fill: '#2D8A4E', stroke: '#FAF8F2', 'stroke-width': 4 });
      el(g, 'line', { x1: 100, y1: 46, x2: 100, y2: 154, stroke: '#FAF8F2', 'stroke-width': 3 });
      el(g, 'circle', { cx: 100, cy: 100, r: 22, fill: 'none', stroke: '#FAF8F2', 'stroke-width': 3 });
      return g;
    },
    mall: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 24, y: 66, width: 152, height: 102, rx: 8, fill: '#E8E3D4', stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'rect', { x: 40, y: 86, width: 120, height: 34, fill: '#9BC6F5', stroke: '#14231A', 'stroke-width': 2 });
      el(g, 'rect', { x: 76, y: 128, width: 48, height: 40, fill: '#103D21' });
      return g;
    },
    water_park: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 20, y: 120, width: 160, height: 52, rx: 12, fill: '#5CAEE8' });
      el(g, 'path', { d: 'M46 46 Q96 46 112 126', fill: 'none', stroke: '#EA7A24', 'stroke-width': 14, 'stroke-linecap': 'round' });
      return g;
    },
    basketball: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'circle', { cx: 100, cy: 100, r: 54, fill: '#EA7A24', stroke: '#14231A', 'stroke-width': 2.8 });
      el(g, 'line', { x1: 46, y1: 100, x2: 154, y2: 100, stroke: '#14231A', 'stroke-width': 3 });
      el(g, 'line', { x1: 100, y1: 46, x2: 100, y2: 154, stroke: '#14231A', 'stroke-width': 3 });
      el(g, 'path', { d: 'M64 60 Q92 100 64 140 M136 60 Q108 100 136 140', fill: 'none', stroke: '#14231A', 'stroke-width': 3 });
      return g;
    },
    soccer_ball: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'circle', { cx: 100, cy: 100, r: 54, fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2.8 });
      el(g, 'polygon', { points: '100,82 118,96 111,116 89,116 82,96', fill: '#232825' });
      return g;
    },
    football: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'ellipse', { cx: 100, cy: 100, rx: 60, ry: 36, transform: 'rotate(-20 100 100)', fill: '#8B5A3C', stroke: '#14231A', 'stroke-width': 2.8 });
      el(g, 'line', { x1: 78, y1: 108, x2: 122, y2: 92, stroke: '#FAF8F2', 'stroke-width': 4 });
      return g;
    },
    volleyball: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'circle', { cx: 100, cy: 100, r: 54, fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2.8 });
      el(g, 'path', { d: 'M52 80 Q100 108 148 80 M76 148 Q100 100 100 46', fill: 'none', stroke: '#2B6CB0', 'stroke-width': 5 });
      return g;
    },
    hockey: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'path', { d: 'M52 46 L114 148 L156 144', fill: 'none', stroke: '#8B5A3C', 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
      el(g, 'ellipse', { cx: 136, cy: 160, rx: 22, ry: 9, fill: '#232825' });
      return g;
    },
    ice_hockey: (svg, p) => OBJ.hockey(svg, p),
    baseball: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'circle', { cx: 100, cy: 100, r: 52, fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'path', { d: 'M64 64 Q86 100 64 136 M136 64 Q114 100 136 136', fill: 'none', stroke: '#D94B3D', 'stroke-width': 4 });
      return g;
    },
    golf: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 20, y: 128, width: 160, height: 42, rx: 12, fill: '#2D8A4E' });
      el(g, 'line', { x1: 120, y1: 38, x2: 120, y2: 146, stroke: '#FAF8F2', 'stroke-width': 4 });
      el(g, 'polygon', { points: '122,38 162,52 122,66', fill: '#D94B3D' });
      el(g, 'circle', { cx: 68, cy: 136, r: 12, fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2 });
      return g;
    },
    tennis: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'ellipse', { cx: 88, cy: 76, rx: 34, ry: 44, transform: 'rotate(-30 88 76)', fill: '#DCEFEA', stroke: '#2B6CB0', 'stroke-width': 6 });
      el(g, 'line', { x1: 108, y1: 112, x2: 148, y2: 164, stroke: '#14231A', 'stroke-width': 9, 'stroke-linecap': 'round' });
      el(g, 'circle', { cx: 148, cy: 78, r: 16, fill: '#A3E635', stroke: '#14231A', 'stroke-width': 2 });
      return g;
    },
    beach_ball: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'circle', { cx: 100, cy: 100, r: 54, fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 2.6 });
      el(g, 'path', { d: 'M100 46 A54 54 0 0 1 154 100 L100 100 Z', fill: '#D94B3D' });
      el(g, 'path', { d: 'M46 100 A54 54 0 0 1 100 46 L100 100 Z', fill: '#2B6CB0' });
      el(g, 'path', { d: 'M100 154 A54 54 0 0 1 46 100 L100 100 Z', fill: '#EAB308' });
      return g;
    },
    beach_chair: (svg, p) => OBJ.chair(svg, p, { color: 'sky_blue' }),
    beach_volleyball: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'rect', { x: 18, y: 126, width: 164, height: 42, rx: 10, fill: '#FDE68A' });
      const vb = el(g, 'g', { transform: 'translate(46, 20) scale(0.54)' });
      OBJ.volleyball(svg, vb);
      return g;
    },
    soccer_field: (svg, p) => OBJ.field(svg, p),
    football_field: (svg, p) => {
      const g = OBJ.field(svg, p);
      for (const x of [50, 75, 125, 150]) el(g, 'line', { x1: x, y1: 46, x2: x, y2: 154, stroke: '#FAF8F2', 'stroke-width': 2 });
      return g;
    },
    baseball_field: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'path', { d: 'M30 104 A70 70 0 0 1 170 104 L100 166 Z', fill: '#2D8A4E', stroke: '#14231A', 'stroke-width': 2.4 });
      el(g, 'polygon', { points: '100,88 130,118 100,148 70,118', fill: '#D4A56A' });
      return g;
    },
    color_swatch: (svg, p, s) => {
      const g = el(p, 'g');
      const pal = getPalette((s && s.color) || 'blue', s && s.tone);
      el(g, 'circle', { cx: 100, cy: 100, r: 64, fill: pal.main, stroke: '#14231A', 'stroke-width': 3.2 });
      el(g, 'ellipse', { cx: 80, cy: 76, rx: 18, ry: 10, transform: 'rotate(-28 80 76)', fill: '#fff', opacity: 0.35 });
      return g;
    },
    black_and_white: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'path', { d: 'M100 36 A64 64 0 0 0 100 164 Z', fill: '#232825', stroke: '#14231A', 'stroke-width': 3 });
      el(g, 'path', { d: 'M100 36 A64 64 0 0 1 100 164 Z', fill: '#FAF8F2', stroke: '#14231A', 'stroke-width': 3 });
      return g;
    },
    number_badge: (svg, p, s) => {
      const g = el(p, 'g');
      el(g, 'circle', { cx: 100, cy: 100, r: 64, fill: '#103D21', stroke: '#C99F53', 'stroke-width': 5 });
      el(g, 'text', { x: 100, y: 124, 'text-anchor': 'middle', 'font-size': 72, 'font-weight': 900, fill: '#FAF8F2', text: (s && s.num) || '1' });
      return g;
    },
    question: (svg, p) => {
      const g = el(p, 'g');
      el(g, 'circle', { cx: 100, cy: 100, r: 62, fill: '#F3E4BC', stroke: '#103D21', 'stroke-width': 4 });
      el(g, 'text', { x: 100, y: 124, 'text-anchor': 'middle', 'font-size': 76, 'font-weight': 900, fill: '#103D21', text: '?' });
      return g;
    },
    placeholder: (svg, p) => OBJ.question(svg, p)
  };

  OBJ.bunny = OBJ.rabbit;
  OBJ.bunny_rabbit = OBJ.rabbit;
  OBJ.doggy = OBJ.puppy;
  OBJ.puppy_dog = OBJ.puppy;
  OBJ.kitty = OBJ.kitten;
  OBJ.kitty_cat = OBJ.kitten;
  OBJ.horsy = OBJ.horse;
  OBJ.birdy = OBJ.bird;
  OBJ.fishy = OBJ.fish;
  OBJ.veggies = OBJ.vegetables;
  OBJ.burger = OBJ.hamburger;
  OBJ.takeout_food = OBJ.takeout;
  OBJ.picture = OBJ.photo;
  OBJ.coffee_shop = OBJ.store;
  OBJ.cup_of_coffee = OBJ.coffee;
  OBJ.ice_water = OBJ.glass;
  OBJ.drink = OBJ.cup;
  OBJ.animal = OBJ.dog;
  OBJ.thing = OBJ.stuff;
  OBJ.name = OBJ.word;

  registerMany(OBJ);
})(window);
