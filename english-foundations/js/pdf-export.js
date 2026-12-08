(function (global) {
  'use strict';
  const EFZ = global.EFZ = global.EFZ || {};

  // Letter size in points (612 x 792 pt)
  const PAGE_W = 612;
  const PAGE_H = 792;
  const MARGIN_L = 34;
  const MARGIN_R = 34;
  const MARGIN_T = 30;
  const CONTENT_W = PAGE_W - MARGIN_L - MARGIN_R; // 544 pt
  const MAX_BODY_Y = PAGE_H - 46; // Reserve bottom 46pt for institutional footer + page num

  // Simultaneous 3-Column Table widths (sum = 544 pt)
  const COL_SCREEN_W = 194;
  const COL_SAY_W = 196;
  const COL_DO_W = 154;

  // Brand Book Edition 1 Print Colors (RGB 0..1)
  const C = {
    forest: [0x13 / 255, 0x42 / 255, 0x19 / 255],     // #134219
    forestDeep: [0x0C / 255, 0x33 / 255, 0x19 / 255], // #0C3319
    gold: [0xC3 / 255, 0xB0 / 255, 0x6B / 255],       // #C3B06B
    goldInk: [0x8A / 255, 0x6D / 255, 0x2C / 255],    // #8A6D2C
    goldSoft: [0xF6 / 255, 0xEF / 255, 0xD8 / 255],   // #F6EFD8
    mist: [0xF4 / 255, 0xF6 / 255, 0xF0 / 255],       // #F4F6F0
    rowAlt: [0xFA / 255, 0xFB / 255, 0xF7 / 255],     // #FAFBF7
    line: [0xD8 / 255, 0xD3 / 255, 0xC2 / 255],       // #D8D3C2
    ink: [0x1D / 255, 0x21 / 255, 0x1C / 255],        // #1D211C
    muted: [0x5F / 255, 0x6A / 255, 0x5C / 255],      // #5F6A5C
    clay: [0xB0 / 255, 0x56 / 255, 0x3A / 255],       // #B0563A
    white: [1, 1, 1],
    paper: [0xFB / 255, 0xF9 / 255, 0xF3 / 255]
  };

  function fmtNum(n) {
    return Number(n).toFixed(2).replace(/\.00$/, '').replace(/(\.\d)0$/, '$1');
  }

  function rgbFill(col) {
    return `${fmtNum(col[0])} ${fmtNum(col[1])} ${fmtNum(col[2])} rg`;
  }

  function rgbStroke(col) {
    return `${fmtNum(col[0])} ${fmtNum(col[1])} ${fmtNum(col[2])} RG`;
  }

  function pdfY(topY) {
    return PAGE_H - topY;
  }

  // Normalize text and encode into PDF WinAnsi literal bytes
  function normalizeDisplayText(str) {
    return String(str || '')
      .replace(/→/g, '->')
      .replace(/←/g, '<-')
      .replace(/✓/g, '[OK]')
      .replace(/✕/g, '[X]')
      .replace(/★/g, '*')
      .replace(/🔊/g, '[Sound]')
      .replace(/▶/g, '>')
      .replace(/⏱/g, '')
      .replace(/■/g, '\u2022')
      .replace(/…/g, '...')
      .replace(/\s+/g, ' ')
      .trim();
  }

  const WIN_ANSI_EXTRA = {
    0x2018: 0o221, // left single quote
    0x2019: 0o222, // right single quote
    0x201C: 0o223, // left double quote
    0x201D: 0o224, // right double quote
    0x2022: 0o225, // bullet
    0x2013: 0o226, // en dash
    0x2014: 0o227, // em dash
    0x00B7: 0o267, // middle dot
    0x00D7: 0o327  // multiplication sign
  };

  function encodePdfText(str) {
    const clean = normalizeDisplayText(str);
    let out = '(';
    for (let i = 0; i < clean.length; i += 1) {
      const code = clean.charCodeAt(i);
      if (code === 0x28 || code === 0x29 || code === 0x5C) {
        out += '\\' + clean[i];
      } else if (code >= 0x20 && code <= 0x7E) {
        out += clean[i];
      } else if (WIN_ANSI_EXTRA[code] !== undefined) {
        const oct = WIN_ANSI_EXTRA[code].toString(8).padStart(3, '0');
        out += '\\' + oct;
      } else if (code >= 0xA0 && code <= 0xFF) {
        out += '\\' + code.toString(8).padStart(3, '0');
      }
      // Drop any unsupported high Unicode characters gracefully
    }
    out += ')';
    return out;
  }

  // Standard Type 1 Helvetica / Helvetica-Bold width approximations (in em)
  function charWidthEm(ch, bold) {
    if (ch === ' ') return 0.28;
    if ('ilI.,;:\'"|!1jt'.includes(ch)) return bold ? 0.32 : 0.28;
    if ('‘’'.includes(ch)) return bold ? 0.34 : 0.29;
    if ('frtz-/()[]{}\\·'.includes(ch)) return bold ? 0.42 : 0.37;
    if ('“”'.includes(ch)) return bold ? 0.52 : 0.45;
    if ('mwMW@#%&_'.includes(ch)) return bold ? 0.89 : 0.82;
    if ('—'.includes(ch)) return 0.96;
    if ('–•'.includes(ch)) return 0.56;
    if (ch >= 'A' && ch <= 'Z') return bold ? 0.74 : 0.68;
    if (ch >= '0' && ch <= '9') return 0.58;
    return bold ? 0.61 : 0.56;
  }

  function measureText(str, fontSize, bold) {
    const clean = normalizeDisplayText(str);
    let w = 0;
    for (let i = 0; i < clean.length; i += 1) {
      w += charWidthEm(clean[i], bold);
    }
    return w * fontSize * 1.04;
  }

  function wrapText(text, fontSize, maxWidth, bold) {
    const clean = normalizeDisplayText(text);
    if (!clean) return [];
    const words = clean.split(' ');
    const lines = [];
    let current = '';

    const pushLongToken = tok => {
      let chunk = '';
      for (let i = 0; i < tok.length; i += 1) {
        const test = chunk + tok[i];
        if (chunk && measureText(test, fontSize, bold) > maxWidth) {
          lines.push(chunk);
          chunk = tok[i];
        } else {
          chunk = test;
        }
      }
      return chunk;
    };

    for (let i = 0; i < words.length; i += 1) {
      const w = words[i];
      const candidate = current ? `${current} ${w}` : w;
      if (measureText(candidate, fontSize, bold) <= maxWidth) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        if (measureText(w, fontSize, bold) > maxWidth) {
          current = pushLongToken(w);
        } else {
          current = w;
        }
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  // Parse quoted English segments vs stage cues into word tokens for rich rendering
  function parseSpokenSegments(text) {
    const src = String(text || '').trim();
    if (!src) return [];
    const parts = [];
    const re = /(["“][^"”]+["”])/g;
    let last = 0;
    let m;
    while ((m = re.exec(src)) !== null) {
      if (m.index > last) {
        parts.push({ text: src.slice(last, m.index), bold: false });
      }
      parts.push({ text: m[0], bold: true });
      last = m.index + m[0].length;
    }
    if (last < src.length) {
      parts.push({ text: src.slice(last), bold: false });
    }
    return parts;
  }

  function wrapSpokenLines(text, fontSize, maxWidth) {
    const segs = parseSpokenSegments(text);
    if (!segs.length) return [];
    const tokens = [];
    segs.forEach(seg => {
      const norm = normalizeDisplayText(seg.text);
      if (!norm) return;
      const words = norm.split(' ');
      words.forEach((w, idx) => {
        if (!w) return;
        tokens.push({ word: w, bold: seg.bold, spaceBefore: idx > 0 || tokens.length > 0 });
      });
    });

    const lines = [];
    let line = [];
    let lineW = 0;
    const spW = charWidthEm(' ', false) * fontSize * 1.03;

    tokens.forEach(tok => {
      const wW = measureText(tok.word, fontSize, tok.bold);
      const addSpace = line.length > 0 ? spW : 0;
      if (line.length > 0 && lineW + addSpace + wW > maxWidth) {
        lines.push(line);
        line = [{ word: tok.word, bold: tok.bold }];
        lineW = wW;
      } else {
        line.push({ word: tok.word, bold: tok.bold });
        lineW += addSpace + wW;
      }
    });
    if (line.length > 0) lines.push(line);
    return lines;
  }

  // ── Image Loading & Canvas -> JPEG XObject Cache ─────────────────────────
  function loadHtmlImage(src) {
    return new Promise(resolve => {
      if (!src || typeof Image === 'undefined') {
        resolve(null);
        return;
      }
      const img = new Image();
      let done = false;
      const timer = setTimeout(() => {
        if (!done) {
          done = true;
          resolve(null);
        }
      }, 6000);

      img.onload = () => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        resolve(img.naturalWidth > 0 ? img : null);
      };
      img.onerror = () => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        resolve(null);
      };
      img.src = src;
    });
  }

  function parseObjectPos(posStr) {
    const parts = String(posStr || '50% 50%').trim().split(/\s+/);
    const pct = s => {
      const v = parseFloat(s);
      return Number.isFinite(v) ? Math.max(0, Math.min(100, v)) / 100 : 0.5;
    };
    return { x: pct(parts[0]), y: pct(parts[1] || '50%') };
  }

  function dataUrlToUint8(dataUrl) {
    const idx = dataUrl.indexOf(',');
    if (idx < 0) return null;
    const bin = atob(dataUrl.slice(idx + 1));
    const arr = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i += 1) {
      arr[i] = bin.charCodeAt(i);
    }
    return arr;
  }

  function renderLogoJpeg(img) {
    if (!img || typeof document === 'undefined') return null;
    try {
      const w = 360;
      const h = 215;
      const cv = document.createElement('canvas');
      cv.width = w;
      cv.height = h;
      const ctx = cv.getContext('2d');
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, w, h);
      const iw = img.naturalWidth || w;
      const ih = img.naturalHeight || h;
      const scale = Math.min(w / iw, h / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
      const bytes = dataUrlToUint8(cv.toDataURL('image/jpeg', 0.90));
      return bytes ? { bytes, width: w, height: h } : null;
    } catch (_) {
      return null;
    }
  }

  function drawRoundedRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function renderThumbJpeg(img, photo, itemOverlay, wide) {
    if (!img || typeof document === 'undefined') return null;
    try {
      const w = wide ? 300 : 216;
      const h = wide ? 225 : 162;
      const cv = document.createElement('canvas');
      cv.width = w;
      cv.height = h;
      const ctx = cv.getContext('2d');
      ctx.fillStyle = '#F8F5EB';
      ctx.fillRect(0, 0, w, h);

      // Cover crop respecting photo.pos
      const iw = img.naturalWidth || w;
      const ih = img.naturalHeight || h;
      const scale = Math.max(w / iw, h / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const pos = parseObjectPos(photo && photo.pos);
      const dx = (w - dw) * pos.x;
      const dy = (h - dh) * pos.y;
      ctx.drawImage(img, dx, dy, dw, dh);

      // Crossed (NOT) overlay
      if (photo && photo.crossed) {
        ctx.fillStyle = 'rgba(255, 253, 247, 0.25)';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#B0563A';
        ctx.lineWidth = Math.round(w * 0.065);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.16, h * 0.16);
        ctx.lineTo(w * 0.84, h * 0.84);
        ctx.moveTo(w * 0.84, h * 0.16);
        ctx.lineTo(w * 0.16, h * 0.84);
        ctx.stroke();
      }

      // Numbered grid badge (top-left Forest circle)
      if (itemOverlay && itemOverlay.num) {
        const r = Math.round(w * 0.088);
        const cx = r + Math.round(w * 0.045);
        const cy = r + Math.round(w * 0.045);
        ctx.fillStyle = '#134219';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = '#FFFDF7';
        ctx.font = `bold ${Math.round(r * 1.15)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(itemOverlay.num), cx, cy + 1);
      }

      // Pointer pill (THIS / THAT)
      if (photo && photo.pointer) {
        const label = String(photo.pointer).toUpperCase();
        const padX = 10;
        ctx.font = `bold ${Math.round(w * 0.075)}px sans-serif`;
        const tw = ctx.measureText(label).width;
        const bw = tw + padX * 2;
        const bh = Math.round(w * 0.125);
        const bx = 8;
        const by = 8;
        ctx.fillStyle = label === 'THAT' ? '#8A6D2C' : '#134219';
        drawRoundedRectPath(ctx, bx, by, bw, bh, bh / 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, bx + bw / 2, by + bh / 2 + 1);
      }

      // Cue pill (good / bad / text)
      if (itemOverlay && itemOverlay.cue) {
        let cue = normalizeDisplayText(itemOverlay.cue);
        if (cue.length > 16) cue = cue.slice(0, 15) + '...';
        ctx.font = `bold ${Math.round(w * 0.07)}px sans-serif`;
        const tw = ctx.measureText(cue).width;
        const bw = tw + 18;
        const bh = Math.round(w * 0.12);
        const bx = w - bw - 8;
        const by = 8;
        ctx.fillStyle = itemOverlay.cueType === 'bad'
          ? '#B0563A'
          : (itemOverlay.cueType === 'good' ? '#134219' : '#2C3A2B');
        drawRoundedRectPath(ctx, bx, by, bw, bh, bh / 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(cue, bx + bw / 2, by + bh / 2 + 1);
      }

      const bytes = dataUrlToUint8(cv.toDataURL('image/jpeg', 0.82));
      return bytes ? { bytes, width: w, height: h } : null;
    } catch (_) {
      return null;
    }
  }

  // ── Page Drawing Helpers ──────────────────────────────────────────────────
  function createPage(ops) {
    return { ops: ops || [], images: new Set() };
  }

  function addOp(page, cmd) {
    page.ops.push(cmd);
  }

  function fillRect(page, x, topY, w, h, col) {
    addOp(page, `${rgbFill(col)} ${fmtNum(x)} ${fmtNum(pdfY(topY + h))} ${fmtNum(w)} ${fmtNum(h)} re f`);
  }

  function strokeRect(page, x, topY, w, h, col, lineW) {
    addOp(page, `${fmtNum(lineW || 0.7)} w ${rgbStroke(col)} ${fmtNum(x)} ${fmtNum(pdfY(topY + h))} ${fmtNum(w)} ${fmtNum(h)} re S`);
  }

  function drawLine(page, x1, topY1, x2, topY2, col, lineW) {
    addOp(page, `${fmtNum(lineW || 0.7)} w ${rgbStroke(col)} ${fmtNum(x1)} ${fmtNum(pdfY(topY1))} m ${fmtNum(x2)} ${fmtNum(pdfY(topY2))} l S`);
  }

  function drawText(page, fontKey, fontSize, col, x, baselineTopY, text) {
    const lit = encodePdfText(text);
    addOp(page, `BT ${fontKey} ${fmtNum(fontSize)} Tf ${rgbFill(col)} 1 0 0 1 ${fmtNum(x)} ${fmtNum(pdfY(baselineTopY))} Tm ${lit} Tj ET`);
  }

  function drawSpokenLine(page, tokens, fontSize, x, baselineTopY) {
    if (!tokens || !tokens.length) return;
    const runs = [];
    tokens.forEach(tok => {
      if (!runs.length || runs[runs.length - 1].bold !== tok.bold) {
        runs.push({ bold: tok.bold, words: [tok.word] });
      } else {
        runs[runs.length - 1].words.push(tok.word);
      }
    });

    let cx = x;
    const spW = charWidthEm(' ', false) * fontSize * 1.04;
    for (let i = 0; i < runs.length; i += 1) {
      const r = runs[i];
      const text = r.words.join(' ');
      const fontKey = r.bold ? '/F2' : '/F1';
      const col = r.bold ? C.forest : C.ink;
      drawText(page, fontKey, fontSize, col, cx, baselineTopY, text);
      cx += measureText(text, fontSize, r.bold) + spW;
    }
  }

  function drawImageXObject(page, imgName, x, topY, w, h) {
    page.images.add(imgName);
    addOp(page, `q ${fmtNum(w)} 0 0 ${fmtNum(h)} ${fmtNum(x)} ${fmtNum(pdfY(topY + h))} cm /${imgName} Do Q`);
  }

  // ── Visual Row Measure + Render (Strict Sync Between Screen, Say, Do) ─────
  function computeVisualLayout(slidePlan, innerW) {
    const headerLines = [];
    if (slidePlan.titleLine) {
      headerLines.push({ text: slidePlan.titleLine, bold: true, size: 8.6, lines: wrapText(slidePlan.titleLine, 8.6, innerW, true) });
    }
    if (slidePlan.subline) {
      headerLines.push({ text: slidePlan.subline, bold: false, size: 7.4, lines: wrapText(slidePlan.subline, 7.4, innerW, false) });
    }

    const layout = { headerLines, kind: 'thumbs', height: 18 };
    let h = 15; // Slide N · Beat chip line
    headerLines.forEach(hl => { h += hl.lines.length * (hl.size + 2) + 2; });

    if (slidePlan.compound) {
      layout.kind = 'compound';
      const slotW = 50;
      const slotH = 38;
      const labelLines = [
        wrapText(slidePlan.compound.left.label || '', 6.8, slotW + 4, false),
        wrapText(slidePlan.compound.right.label || '', 6.8, slotW + 4, false),
        wrapText(slidePlan.compound.result.label || '', 6.8, slotW + 4, true)
      ];
      const maxLab = Math.max(1, labelLines[0].length, labelLines[1].length, labelLines[2].length);
      layout.slotW = slotW;
      layout.slotH = slotH;
      layout.labelLines = labelLines;
      h += slotH + maxLab * 8.5 + 14;
    } else if (slidePlan.matrix && slidePlan.matrix.rows.length) {
      layout.kind = 'matrix';
      const cols = Math.max(1, (slidePlan.matrix.headers || []).length || slidePlan.matrix.rows[0].length);
      const colW = innerW / cols;
      const mRows = [];
      if (slidePlan.matrix.headers && slidePlan.matrix.headers.length) {
        const hdrWrapped = slidePlan.matrix.headers.map(txt => wrapText(txt, 6.7, colW - 6, true));
        const maxH = Math.max(1, ...hdrWrapped.map(l => l.length));
        layout.headerRow = { cells: hdrWrapped, h: maxH * 8.2 + 6 };
        h += layout.headerRow.h;
      }
      slidePlan.matrix.rows.forEach(r => {
        const wrapped = r.map(c => wrapText(c.text || c.alt || '', 6.7, colW - 6, false));
        const maxR = Math.max(1, ...wrapped.map(l => l.length));
        const rh = maxR * 8.2 + 5;
        mRows.push({ cells: wrapped, h: rh });
        h += rh;
      });
      layout.colW = colW;
      layout.rows = mRows;
      h += 4;
    } else if (slidePlan.type === 'storybook') {
      layout.kind = 'storybook';
      const tw = 148;
      const th = 96;
      const lineBlocks = (slidePlan.storyLines || []).map((ln, idx) =>
        wrapText(`${idx + 1}. ${ln}`, 7.1, innerW - 4, false)
      );
      layout.thumbW = tw;
      layout.thumbH = th;
      layout.lineBlocks = lineBlocks;
      h += th + 5;
      lineBlocks.forEach(lb => { h += lb.length * 9 + 1.5; });
    } else {
      const thumbs = slidePlan.thumbs || [];
      const count = thumbs.length;
      if (count === 1 && thumbs[0].wide) {
        const tw = 152;
        const th = 114;
        const capLines = thumbs[0].label ? wrapText(thumbs[0].label, 7.4, innerW, false) : [];
        layout.kind = 'single';
        layout.thumbW = tw;
        layout.thumbH = th;
        layout.capLines = capLines;
        h += th + (capLines.length ? capLines.length * 9.5 + 3 : 2);
      } else if (count > 0) {
        const cols = count <= 4 ? 2 : (count <= 9 ? 3 : 4);
        const gap = cols === 2 ? 7 : (cols === 3 ? 5 : 4);
        const tw = (innerW - gap * (cols - 1)) / cols;
        const th = Math.round(tw * 0.75 * 10) / 10;
        const rows = [];
        for (let i = 0; i < count; i += cols) {
          const slice = thumbs.slice(i, i + cols);
          const caps = slice.map(it => it.label ? wrapText(it.label, cols >= 4 ? 6.2 : 6.8, tw, false) : []);
          const maxCap = Math.max(0, ...caps.map(c => c.length));
          const rowH = th + (maxCap ? maxCap * 8 + 4 : 4);
          rows.push({ items: slice, caps, h: rowH });
          h += rowH;
        }
        layout.kind = 'grid';
        layout.cols = cols;
        layout.gap = gap;
        layout.thumbW = tw;
        layout.thumbH = th;
        layout.rows = rows;
      }
    }

    if (slidePlan.sounds && slidePlan.sounds.length) {
      const sText = `Sound [S]: ${slidePlan.sounds.map(s => s.label).join(', ')}`;
      layout.soundLines = wrapText(sText, 7.2, innerW - 6, true);
      h += layout.soundLines.length * 9.2 + 6;
    } else {
      layout.soundLines = [];
    }

    layout.height = h;
    return layout;
  }

  function measureSlideRow(slidePlan, imageLookup) {
    const visual = computeVisualLayout(slidePlan, COL_SCREEN_W - 12);
    const sayW = COL_SAY_W - 14;
    const doW = COL_DO_W - 14;

    const sayLines = wrapSpokenLines(slidePlan.script, 8.3, sayW);
    const sayAltLines = slidePlan.sayAlt ? wrapText(`On-screen text: ${slidePlan.sayAlt}`, 7.6, sayW, false) : [];
    let sayH = sayLines.length * 10.8 + (sayAltLines.length ? sayAltLines.length * 9.6 + 5 : 0);

    const tprText = slidePlan.gesture ? `${slidePlan.tpr} (${slidePlan.gesture})` : slidePlan.tpr;
    const tprLines = wrapText(tprText, 7.9, doW, false);
    const checkLines = slidePlan.check ? wrapText(slidePlan.check, 7.8, doW, false) : [];
    const ctrlLines = slidePlan.controls ? wrapText(slidePlan.controls, 7.2, doW, false) : [];

    let doH = (tprLines.length ? 10 + tprLines.length * 10 : 0)
      + (checkLines.length ? 13 + checkLines.length * 9.8 : 0)
      + (ctrlLines.length ? 12 + ctrlLines.length * 9 : 0);

    const rowH = Math.max(visual.height, sayH, doH, 42) + 14;
    return { visual, sayLines, sayAltLines, tprLines, checkLines, ctrlLines, rowH, imageLookup };
  }

  function drawSlideRow(page, slidePlan, m, x, topY, rowIdx, imgMap) {
    const h = m.rowH;
    if (rowIdx % 2 === 1) {
      fillRect(page, x, topY, CONTENT_W, h, C.rowAlt);
    } else {
      fillRect(page, x, topY, CONTENT_W, h, C.white);
    }
    strokeRect(page, x, topY, CONTENT_W, h, C.line, 0.6);
    drawLine(page, x + COL_SCREEN_W, topY, x + COL_SCREEN_W, topY + h, C.line, 0.5);
    drawLine(page, x + COL_SCREEN_W + COL_SAY_W, topY, x + COL_SCREEN_W + COL_SAY_W, topY + h, C.line, 0.5);

    // ── Col 1: ON SCREEN ────────────────────────────────────────────────────
    const sx = x + 6;
    let sy = topY + 7;
    const sTag = `Slide ${slidePlan.slideNum} · ${normalizeDisplayText(slidePlan.beat)}`;
    drawText(page, '/F2', 7.6, C.forest, sx, sy + 7.5, sTag);
    const layoutChip = normalizeDisplayText(slidePlan.layoutLabel);
    const chipW = measureText(layoutChip, 6.4, false);
    drawText(page, '/F1', 6.4, C.goldInk, x + COL_SCREEN_W - 7 - chipW, sy + 7.5, layoutChip);
    sy += 13.5;

    const vis = m.visual;
    vis.headerLines.forEach(hl => {
      hl.lines.forEach(ln => {
        drawText(page, hl.bold ? '/F2' : '/F1', hl.size, hl.bold ? C.forest : C.muted, sx, sy + hl.size, ln);
        sy += hl.size + 2;
      });
      sy += 1.5;
    });

    const drawThumbOrBox = (item, tx, ty, tw, th, key) => {
      const pdfImgName = key && imgMap.get(key);
      if (pdfImgName) {
        drawImageXObject(page, pdfImgName, tx, ty, tw, th);
        strokeRect(page, tx, ty, tw, th, C.line, 0.45);
      } else {
        fillRect(page, tx, ty, tw, th, C.mist);
        strokeRect(page, tx, ty, tw, th, C.line, 0.5);
        if (item && item.label) {
          const fl = wrapText(item.label, 6.5, tw - 4, true).slice(0, 2);
          fl.forEach((l, li) => drawText(page, '/F2', 6.5, C.forest, tx + 3, ty + 11 + li * 8, l));
        }
      }
    };

    if (vis.kind === 'compound') {
      const c = slidePlan.compound;
      const slotW = vis.slotW;
      const slotH = vis.slotH;
      const gap = 16;
      const x1 = sx;
      const x2 = x1 + slotW + gap;
      const x3 = x2 + slotW + gap;
      drawThumbOrBox(c.left, x1, sy, slotW, slotH, slidePlan._keys.compound[0]);
      drawText(page, '/F2', 11, C.goldInk, x1 + slotW + 4.5, sy + slotH / 2 + 3.5, '+');
      drawThumbOrBox(c.right, x2, sy, slotW, slotH, slidePlan._keys.compound[1]);
      drawText(page, '/F2', 11, C.goldInk, x2 + slotW + 4.5, sy + slotH / 2 + 3.5, '=');
      drawThumbOrBox(c.result, x3, sy, slotW, slotH, slidePlan._keys.compound[2]);
      strokeRect(page, x3, sy, slotW, slotH, C.gold, 1.0);
      sy += slotH + 2;
      const xs = [x1, x2, x3];
      for (let i = 0; i < 3; i += 1) {
        let ly = sy;
        vis.labelLines[i].forEach(ln => {
          drawText(page, i === 2 ? '/F2' : '/F1', 6.6, i === 2 ? C.forest : C.muted, xs[i], ly + 6.5, ln);
          ly += 8.2;
        });
      }
      const maxLab = Math.max(1, vis.labelLines[0].length, vis.labelLines[1].length, vis.labelLines[2].length);
      sy += maxLab * 8.2 + 3;
      drawText(page, '/F1', 6.6, C.goldInk, sx, sy + 6, 'Initially "?" on slide (press R to reveal)');
      sy += 10;
    } else if (vis.kind === 'matrix') {
      const colW = vis.colW;
      if (vis.headerRow) {
        fillRect(page, sx, sy, COL_SCREEN_W - 12, vis.headerRow.h, C.forest);
        vis.headerRow.cells.forEach((lines, ci) => {
          let ly = sy + 2.5;
          lines.forEach(ln => {
            drawText(page, '/F2', 6.7, C.white, sx + ci * colW + 3, ly + 6.5, ln);
            ly += 8;
          });
        });
        sy += vis.headerRow.h;
      }
      vis.rows.forEach((r, ri) => {
        if (ri % 2 === 1) fillRect(page, sx, sy, COL_SCREEN_W - 12, r.h, C.mist);
        strokeRect(page, sx, sy, COL_SCREEN_W - 12, r.h, C.line, 0.45);
        r.cells.forEach((lines, ci) => {
          if (ci > 0) drawLine(page, sx + ci * colW, sy, sx + ci * colW, sy + r.h, C.line, 0.4);
          let ly = sy + 2;
          lines.forEach(ln => {
            drawText(page, '/F1', 6.6, C.ink, sx + ci * colW + 3, ly + 6.3, ln);
            ly += 8;
          });
        });
        sy += r.h;
      });
      sy += 3;
    } else if (vis.kind === 'storybook') {
      const ix = sx + ((COL_SCREEN_W - 12) - vis.thumbW) / 2;
      drawThumbOrBox(slidePlan.thumbs[0], ix, sy, vis.thumbW, vis.thumbH, slidePlan._keys.thumbs[0]);
      sy += vis.thumbH + 5;
      vis.lineBlocks.forEach(lb => {
        lb.forEach(ln => {
          drawText(page, '/F1', 7.1, C.ink, sx + 1, sy + 6.8, ln);
          sy += 8.8;
        });
        sy += 1.5;
      });
    } else if (vis.kind === 'single') {
      const ix = sx + ((COL_SCREEN_W - 12) - vis.thumbW) / 2;
      drawThumbOrBox(slidePlan.thumbs[0], ix, sy, vis.thumbW, vis.thumbH, slidePlan._keys.thumbs[0]);
      sy += vis.thumbH + 3;
      vis.capLines.forEach(ln => {
        const lw = measureText(ln, 7.2, false);
        drawText(page, '/F1', 7.2, C.ink, sx + Math.max(0, ((COL_SCREEN_W - 12) - lw) / 2), sy + 6.8, ln);
        sy += 9;
      });
    } else if (vis.kind === 'grid') {
      let itemGlobalIdx = 0;
      vis.rows.forEach(r => {
        r.items.forEach((it, ci) => {
          const tx = sx + ci * (vis.thumbW + vis.gap);
          const key = slidePlan._keys.thumbs[itemGlobalIdx++];
          drawThumbOrBox(it, tx, sy, vis.thumbW, vis.thumbH, key);
          const cap = r.caps[ci] || [];
          let cy = sy + vis.thumbH + 2;
          cap.forEach(ln => {
            drawText(page, '/F1', vis.cols >= 4 ? 6.1 : 6.7, C.ink, tx + 1, cy + 6, ln);
            cy += 7.8;
          });
        });
        sy += r.h;
      });
    }

    if (vis.soundLines.length) {
      const sh = vis.soundLines.length * 9 + 4;
      fillRect(page, sx, sy, COL_SCREEN_W - 12, sh, C.goldSoft);
      strokeRect(page, sx, sy, COL_SCREEN_W - 12, sh, C.gold, 0.5);
      let ssy = sy + 2;
      vis.soundLines.forEach(ln => {
        drawText(page, '/F2', 7.0, C.goldInk, sx + 4, ssy + 6.8, ln);
        ssy += 8.8;
      });
    }

    // ── Col 2: SAY ──────────────────────────────────────────────────────────
    const mx = x + COL_SCREEN_W + 7;
    let my = topY + 8;
    m.sayLines.forEach(tokens => {
      drawSpokenLine(page, tokens, 8.3, mx, my + 7.8);
      my += 10.8;
    });
    if (m.sayAltLines.length) {
      my += 3;
      m.sayAltLines.forEach(ln => {
        drawText(page, '/F1', 7.5, C.muted, mx, my + 7, ln);
        my += 9.5;
      });
    }

    // ── Col 3: DO (TPR Gesture & Check) ─────────────────────────────────────
    const dx = x + COL_SCREEN_W + COL_SAY_W + 7;
    let dy = topY + 8;
    if (m.tprLines.length) {
      drawText(page, '/F2', 7.0, C.forest, dx, dy + 6.5, 'DO (TPR):');
      dy += 10;
      m.tprLines.forEach(ln => {
        drawText(page, '/F1', 7.8, C.ink, dx, dy + 7.2, ln);
        dy += 9.9;
      });
    }
    if (m.checkLines.length) {
      dy += 3;
      drawText(page, '/F2', 7.0, C.goldInk, dx, dy + 6.5, 'CHECK:');
      dy += 10;
      m.checkLines.forEach(ln => {
        drawText(page, '/F1', 7.7, C.muted, dx, dy + 7, ln);
        dy += 9.7;
      });
    }
    if (m.ctrlLines.length) {
      dy += 3;
      drawText(page, '/F2', 6.8, C.muted, dx, dy + 6.3, 'SCREEN KEYS:');
      dy += 9.2;
      m.ctrlLines.forEach(ln => {
        drawText(page, '/F1', 7.1, C.muted, dx, dy + 6.5, ln);
        dy += 8.8;
      });
    }
  }

  function drawTableHeader(page, topY) {
    const h = 19;
    fillRect(page, MARGIN_L, topY, CONTENT_W, h, C.forest);
    drawText(page, '/F2', 7.6, C.white, MARGIN_L + 7, topY + 12.5, 'ON SCREEN (SLIDE VISUALS & SOUND)');
    drawText(page, '/F2', 7.6, C.white, MARGIN_L + COL_SCREEN_W + 7, topY + 12.5, 'SAY (SPOKEN SCRIPT)');
    drawText(page, '/F2', 7.6, C.white, MARGIN_L + COL_SCREEN_W + COL_SAY_W + 7, topY + 12.5, 'DO (TPR GESTURE & CHECK)');
    drawLine(page, MARGIN_L + COL_SCREEN_W, topY + 2, MARGIN_L + COL_SCREEN_W, topY + h - 2, C.gold, 0.6);
    drawLine(page, MARGIN_L + COL_SCREEN_W + COL_SAY_W, topY + 2, MARGIN_L + COL_SCREEN_W + COL_SAY_W, topY + h - 2, C.gold, 0.6);
    return topY + h;
  }

  function drawRunningAndFooter(page, meta, pageIdx, totalPages) {
    const rTop = 18;
    const hdrL = `${meta.fullName || 'Dialogue - English & Skills Center'}  ·  Easy English: Foundations`;
    const hdrR = `${meta.runningRight}  ·  Page ${pageIdx + 1} of ${totalPages}`;
    drawText(page, '/F2', 6.6, C.muted, MARGIN_L, rTop, hdrL);
    const rw = measureText(hdrR, 6.6, true);
    drawText(page, '/F2', 6.6, C.muted, PAGE_W - MARGIN_R - rw, rTop, hdrR);
    drawLine(page, MARGIN_L, rTop + 4, PAGE_W - MARGIN_R, rTop + 4, C.line, 0.5);

    const fy = PAGE_H - 36;
    drawLine(page, MARGIN_L, fy, PAGE_W - MARGIN_R, fy, C.forest, 0.9);
    const f1 = `${meta.program}  ·  ${meta.address}`;
    const f2 = `${meta.email}  ·  ${meta.web}  ·  Adapted from the English with Beth YouTube channel (youtube.com/@AmericanEnglishwithBeth)`;
    drawText(page, '/F2', 6.7, C.forest, MARGIN_L, fy + 10, f1);
    drawText(page, '/F1', 6.1, C.muted, MARGIN_L, fy + 19, f2);
    const pStr = `Page ${pageIdx + 1} / ${totalPages}`;
    const pw = measureText(pStr, 6.7, true);
    drawText(page, '/F2', 6.7, C.forest, PAGE_W - MARGIN_R - pw, fy + 10, pStr);
  }

  function drawLessonMasthead(page, plan, logoImgName) {
    let y = MARGIN_T;
    const mhH = 54;
    if (logoImgName) {
      fillRect(page, MARGIN_L, y, 86, 51, C.white);
      drawImageXObject(page, logoImgName, MARGIN_L, y, 86, 51);
    }
    const tx = logoImgName ? MARGIN_L + 96 : MARGIN_L;
    drawText(page, '/F2', 7.2, C.goldInk, tx, y + 9, 'DIALOGUE  ·  ENGLISH FOUNDATIONS  ·  COMPREHENSION LED VISUAL SCRIPT');
    drawText(page, '/F3', 16.5, C.forest, tx, y + 27, `${plan.lessonId.replace('.', '·')}: ${plan.title}`);
    drawText(
      page,
      '/F1',
      8.6,
      C.muted,
      tx,
      y + 41,
      `Unit ${plan.unit}  ·  Lesson #${plan.playlistIndex} of 43 (${plan.duration})  ·  Zero-Bag Classroom Plan`
    );

    // Cumulative word badge on right
    const badgeW = 92;
    const badgeH = 44;
    const bx = PAGE_W - MARGIN_R - badgeW;
    fillRect(page, bx, y + 2, badgeW, badgeH, C.mist);
    strokeRect(page, bx, y + 2, badgeW, badgeH, C.line, 0.6);
    fillRect(page, bx, y + 2, 3, badgeH, C.gold);
    const numStr = String(plan.knownCount);
    const nw = measureText(numStr, 15, true);
    drawText(page, '/F3', 15, C.forest, bx + badgeW - 8 - nw, y + 20, numStr);
    const lblStr = 'CUMULATIVE WORDS';
    const lw = measureText(lblStr, 5.8, true);
    drawText(page, '/F2', 5.8, C.muted, bx + badgeW - 8 - lw, y + 34, lblStr);

    y += mhH;
    fillRect(page, MARGIN_L, y, CONTENT_W, 3.2, C.forest);
    y += 9;

    // 30s Prep Fact Panel (Mist + 3pt Gold left rule)
    const halfW = (CONTENT_W - 14) / 2;
    const propsLines = wrapText((plan.props || ['None']).join(' · '), 8.0, halfW - 10, false);
    const wordsStr = plan.newWords.length ? plan.newWords.join(', ') : 'Cumulative story reading review';
    const wordsLines = wrapText(wordsStr, 8.0, halfW - 10, false);
    const factInnerH = Math.max(propsLines.length, wordsLines.length) * 10 + 18;
    const panelH = factInnerH + 14;

    fillRect(page, MARGIN_L, y, CONTENT_W, panelH, C.mist);
    strokeRect(page, MARGIN_L, y, CONTENT_W, panelH, C.line, 0.6);
    fillRect(page, MARGIN_L, y, 3, panelH, C.gold);

    const lx = MARGIN_L + 10;
    const rx = MARGIN_L + halfW + 10;
    drawText(page, '/F2', 7.4, C.forest, lx, y + 12, 'POCKET / CLASSROOM PROPS:');
    propsLines.forEach((ln, idx) => drawText(page, '/F1', 8.0, C.ink, lx, y + 23 + idx * 10, ln));

    drawText(page, '/F2', 7.4, C.forest, rx, y + 12, `NEW WORDS (${plan.newWords.length}):`);
    wordsLines.forEach((ln, idx) => drawText(page, '/F1', 8.0, C.ink, rx, y + 23 + idx * 10, ln));

    drawText(
      page,
      '/F4',
      7.4,
      C.muted,
      lx,
      y + panelH - 5,
      'Keys: [Space / ->] Next  |  [1-9] Spotlight  |  [R] Reveal compound  |  [S] Sound  |  [C] Show/hide words  |  [B] Pause screen'
    );

    return y + panelH + 8;
  }

  // ── Binary PDF 1.4 Serializer (Uint8Array chunks) ─────────────────────────
  function serializePdf(pages, xobjects) {
    const encoder = new TextEncoder();
    const parts = [];
    let byteLen = 0;
    const offsets = [0]; // index 0 is free object

    const pushBytes = u8 => {
      parts.push(u8);
      byteLen += u8.byteLength;
    };
    const pushStr = s => pushBytes(encoder.encode(s));

    const startObj = objNum => {
      offsets[objNum] = byteLen;
      pushStr(`${objNum} 0 obj\n`);
    };
    const endObj = () => pushStr('\nendobj\n');

    pushStr('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');

    // Objects 1..2: Catalog & Pages root (IDs assigned cleanly up front)
    // Fonts: 3 (/F1 Helvetica), 4 (/F2 Helvetica-Bold), 5 (/F3 Times-Bold), 6 (/F4 Times-Italic)
    // XObjects: 7 .. 7 + xobjects.length - 1
    // Pages + Page Content pairs follow sequentially
    const xobjIds = {};
    let nextId = 7;
    xobjects.forEach(xo => {
      xobjIds[xo.name] = nextId++;
    });

    const pageEntries = pages.map(pg => ({
      pg,
      pageObjId: nextId++,
      contentObjId: nextId++
    }));
    const totalObjs = nextId - 1;

    // 1: Catalog
    startObj(1);
    pushStr('<< /Type /Catalog /Pages 2 0 R >>');
    endObj();

    // 2: Pages
    startObj(2);
    pushStr(`<< /Type /Pages /Count ${pageEntries.length} /Kids [ ${pageEntries.map(e => `${e.pageObjId} 0 R`).join(' ')} ] >>`);
    endObj();

    // 3..6: Built-in Type 1 fonts
    const fonts = [
      [3, '/F1', 'Helvetica'],
      [4, '/F2', 'Helvetica-Bold'],
      [5, '/F3', 'Times-Bold'],
      [6, '/F4', 'Times-Italic']
    ];
    fonts.forEach(([id, , base]) => {
      startObj(id);
      pushStr(`<< /Type /Font /Subtype /Type1 /BaseFont /${base} /Encoding /WinAnsiEncoding >>`);
      endObj();
    });

    // Image XObjects
    xobjects.forEach(xo => {
      const id = xobjIds[xo.name];
      startObj(id);
      pushStr(
        `<< /Type /XObject /Subtype /Image /Width ${xo.width} /Height ${xo.height} ` +
        `/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${xo.bytes.byteLength} >>\nstream\n`
      );
      pushBytes(xo.bytes);
      pushStr('\nendstream');
      endObj();
    });

    // Pages + Streams
    pageEntries.forEach(entry => {
      const xRefs = [...entry.pg.images].map(nm => `/${nm} ${xobjIds[nm]} 0 R`).join(' ');
      const xRes = xRefs ? ` /XObject << ${xRefs} >>` : '';
      startObj(entry.pageObjId);
      pushStr(
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] ` +
        `/Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R /F4 6 0 R >>${xRes} >> ` +
        `/Contents ${entry.contentObjId} 0 R >>`
      );
      endObj();

      const streamBytes = encoder.encode(entry.pg.ops.join('\n') + '\n');
      startObj(entry.contentObjId);
      pushStr(`<< /Length ${streamBytes.byteLength} >>\nstream\n`);
      pushBytes(streamBytes);
      pushStr('endstream');
      endObj();
    });

    // Cross-reference table
    const xrefOffset = byteLen;
    pushStr(`xref\n0 ${totalObjs + 1}\n0000000000 65535 f \n`);
    for (let id = 1; id <= totalObjs; id += 1) {
      pushStr(`${String(offsets[id]).padStart(10, '0')} 00000 n \n`);
    }
    pushStr(`trailer\n<< /Size ${totalObjs + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`);

    return new Blob(parts, { type: 'application/pdf' });
  }

  // ── Public Async Builder & Downloader ─────────────────────────────────────
  async function buildLessonsPdfBlob(lessons, profile, onProgress) {
    if (!EFZ.PRINT || !EFZ.PRINT.extractLessonPlan) {
      throw new Error('Lesson plan extractor unavailable');
    }

    const brand = EFZ.BRAND || {};
    const meta = {
      fullName: brand.fullName || 'Dialogue - English & Skills Center',
      program: brand.program || 'Dialogue Professional Skills Development Program (PSDP)',
      address: brand.address || 'Ward No. 26, Rajshahi City Corporation, Rajshahi, Bangladesh',
      email: brand.email || 'bd.dialogue@simbd.org',
      web: brand.web || 'dialogue-bd.com'
    };

    if (onProgress) onProgress('Preparing lesson plans & images...');
    const plans = lessons.map(l => EFZ.PRINT.extractLessonPlan(l, profile));

    // Collect unique raw image sources so we load each URL/dataURI only once
    const uniqueSrcs = new Set();
    if (brand.logoSrc) uniqueSrcs.add(brand.logoSrc);
    plans.forEach(plan => {
      plan.slides.forEach(sp => {
        if (sp.compound) {
          if (sp.compound.left.photo) uniqueSrcs.add(sp.compound.left.photo.src);
          if (sp.compound.right.photo) uniqueSrcs.add(sp.compound.right.photo.src);
          if (sp.compound.result.photo) uniqueSrcs.add(sp.compound.result.photo.src);
        }
        (sp.thumbs || []).forEach(t => {
          if (t.photo && t.photo.src) uniqueSrcs.add(t.photo.src);
        });
      });
    });

    const loadedImgs = new Map();
    await Promise.all([...uniqueSrcs].map(async src => {
      loadedImgs.set(src, await loadHtmlImage(src));
    }));

    const xobjects = [];
    const imgNameBySignature = new Map();
    let xIdx = 1;

    const registerThumb = (photo, overlay, wide) => {
      if (!photo || !photo.src) return null;
      const sig = JSON.stringify([
        photo.src,
        photo.pos || '',
        Boolean(photo.crossed),
        photo.pointer || '',
        overlay && overlay.num ? overlay.num : 0,
        overlay && overlay.cue ? overlay.cue : '',
        overlay && overlay.cueType ? overlay.cueType : '',
        Boolean(wide)
      ]);
      if (imgNameBySignature.has(sig)) return sig;
      const htmlImg = loadedImgs.get(photo.src);
      const jpeg = renderThumbJpeg(htmlImg, photo, overlay, wide);
      if (!jpeg) return null;
      const name = `Im${xIdx++}`;
      xobjects.push({ name, ...jpeg });
      imgNameBySignature.set(sig, name);
      return sig;
    };

    let logoImgName = null;
    if (brand.logoSrc && loadedImgs.get(brand.logoSrc)) {
      const logoJpeg = renderLogoJpeg(loadedImgs.get(brand.logoSrc));
      if (logoJpeg) {
        logoImgName = `Im${xIdx++}`;
        xobjects.push({ name: logoImgName, ...logoJpeg });
      }
    }

    // Annotate each slide plan with XObject signature keys
    plans.forEach(plan => {
      plan.slides.forEach(sp => {
        sp._keys = { thumbs: [], compound: [] };
        if (sp.compound) {
          sp._keys.compound = [
            registerThumb(sp.compound.left.photo, null, false),
            registerThumb(sp.compound.right.photo, null, false),
            registerThumb(sp.compound.result.photo, null, false)
          ];
        } else {
          sp._keys.thumbs = (sp.thumbs || []).map(it =>
            registerThumb(it.photo, { num: it.num, cue: it.cue, cueType: it.cueType }, Boolean(it.wide))
          );
        }
      });
    });

    const allPages = [];
    const pageMetas = [];

    plans.forEach((plan, pIdx) => {
      if (onProgress && plans.length > 1) {
        onProgress(`Laying out PDF (${pIdx + 1}/${plans.length}): ${plan.lessonId}...`);
      }

      let page = createPage();
      allPages.push(page);
      const runLabel = `${plan.lessonId.replace('.', '·')} · ${plan.title}`;
      pageMetas.push({ ...meta, runningRight: runLabel });

      let cursorY = drawLessonMasthead(page, plan, logoImgName);
      cursorY = drawTableHeader(page, cursorY);

      plan.slides.forEach((sp, sIdx) => {
        const measured = measureSlideRow(sp, imgNameBySignature);
        if (cursorY + measured.rowH > MAX_BODY_Y) {
          page = createPage();
          allPages.push(page);
          pageMetas.push({ ...meta, runningRight: runLabel });
          cursorY = MARGIN_T;
          drawText(
            page,
            '/F2',
            8.4,
            C.forest,
            MARGIN_L,
            cursorY + 8,
            `${plan.lessonId.replace('.', '·')}: ${plan.title}  (continued)`
          );
          cursorY += 15;
          cursorY = drawTableHeader(page, cursorY);
        }
        drawSlideRow(page, sp, measured, MARGIN_L, cursorY, sIdx, imgNameBySignature);
        cursorY += measured.rowH;
      });
    });

    allPages.forEach((pg, idx) => {
      drawRunningAndFooter(pg, pageMetas[idx], idx, allPages.length);
    });

    if (onProgress) onProgress('Encoding PDF document...');
    return serializePdf(allPages, xobjects);
  }

  async function downloadLessonsPdf(lessons, profile, filename, onProgress) {
    const blob = await buildLessonsPdfBlob(lessons, profile, onProgress);
    const url = URL.createObjectURL(blob);
    const safeName = filename || 'Dialogue-English-Foundations-Lesson-Plan.pdf';
    const a = document.createElement('a');
    a.href = url;
    a.download = safeName;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    a.remove();
    return { blob, url, filename: safeName };
  }

  EFZ.PDF = {
    buildLessonsPdfBlob,
    downloadLessonsPdf
  };
})(window);
