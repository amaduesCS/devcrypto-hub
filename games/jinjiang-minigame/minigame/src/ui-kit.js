/* ============================================================================
 * src/ui-kit.js — 中式复古胶片暗房 Canvas 2D UI 基础绘制与交互命中库
 * ============================================================================ */
'use strict';

var FONT_SANS = '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif';
var FONT_MONO = '"Menlo", "Monaco", "Courier New", monospace';

var PALETTE = {
  bg: '#13100E',
  bgPanel: '#1D1815',
  bgCard: '#241E1A',
  bgTerminal: '#0C1711',
  paper: '#EFE5D3',
  paperDeep: '#E2D4BC',
  paperBorder: '#BFA988',
  ink: '#211B16',
  inkMuted: '#655647',
  ivory: '#F6EDE0',
  textMuted: '#B3A492',
  textDim: '#7C6E60',
  gold: '#DFAB4B',
  goldDark: '#9A6E24',
  crimson: '#B8332A',
  crimsonBright: '#D9453A',
  green: '#55D185',
  greenDark: '#1F5A38',
  blue: '#5BA3D6',
  border: '#3A3027',
  borderGold: '#6D5533'
};

function font(size, weight, isMono) {
  return (weight || 'normal') + ' ' + Math.round(size) + 'px ' + (isMono ? FONT_MONO : FONT_SANS);
}

function roundRectPath(ctx, x, y, w, h, r) {
  var rad = Math.min(r || 0, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function fillRoundRect(ctx, x, y, w, h, r, fill, stroke, lineWidth) {
  roundRectPath(ctx, x, y, w, h, r);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth || 1.5;
    ctx.stroke();
  }
}

var NO_LINE_START = '。，、；：！？）》】」』.,;:!?)';

function wrapLines(ctx, text, maxWidth, fontSpec) {
  if (!text) return [''];
  if (fontSpec) ctx.font = fontSpec;
  var paragraphs = String(text).split('\n');
  var lines = [];
  for (var p = 0; p < paragraphs.length; p++) {
    var para = paragraphs[p];
    if (!para) {
      lines.push('');
      continue;
    }
    var cur = '';
    for (var i = 0; i < para.length; i++) {
      var ch = para[i];
      var next = cur + ch;
      if (ctx.measureText(next).width > maxWidth && cur.length > 0) {
        if (NO_LINE_START.indexOf(ch) >= 0) {
          lines.push(next);
          cur = '';
        } else {
          lines.push(cur);
          cur = ch;
        }
      } else {
        cur = next;
      }
    }
    if (cur) lines.push(cur);
  }
  return lines;
}

function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight, color, fontSpec, align, maxLines) {
  if (fontSpec) ctx.font = fontSpec;
  ctx.fillStyle = color || PALETTE.ivory;
  ctx.textAlign = align || 'left';
  ctx.textBaseline = 'top';
  var lines = wrapLines(ctx, text, maxWidth);
  var count = maxLines ? Math.min(lines.length, maxLines) : lines.length;
  for (var i = 0; i < count; i++) {
    var line = lines[i];
    if (maxLines && i === count - 1 && lines.length > maxLines && line.length > 2) {
      line = line.slice(0, line.length - 1) + '…';
    }
    ctx.fillText(line, x, y + i * lineHeight);
  }
  return count * lineHeight;
}

function drawStamp(ctx, text, cx, cy, color, angleRad) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angleRad || -0.14);
  ctx.font = font(20, 'bold');
  var tw = ctx.measureText(text).width + 24;
  var th = 34;
  roundRectPath(ctx, -tw / 2, -th / 2, tw, th, 6);
  ctx.fillStyle = 'rgba(184, 51, 42, 0.14)';
  ctx.fill();
  ctx.strokeStyle = color || PALETTE.crimson;
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.fillStyle = color || PALETTE.crimson;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 0, 1);
  ctx.restore();
}

function drawFilmSprockets(ctx, x, y, w, h) {
  ctx.fillStyle = '#0B0908';
  ctx.fillRect(x, y, 22, h);
  ctx.fillRect(x + w - 22, y, 22, h);
  ctx.fillStyle = '#2B241E';
  var holeH = 16;
  var gap = 28;
  for (var sy = y + 12; sy + holeH < y + h - 8; sy += gap) {
    roundRectPath(ctx, x + 5, sy, 12, holeH, 3);
    ctx.fill();
    roundRectPath(ctx, x + w - 17, sy, 12, holeH, 3);
    ctx.fill();
  }
}

function drawButton(ctx, rect, label, opts) {
  var o = opts || {};
  var bg = o.bg || PALETTE.crimson;
  var border = o.border || PALETTE.gold;
  var color = o.color || PALETTE.ivory;
  var r = o.radius !== undefined ? o.radius : 14;
  var fSize = o.fontSize || 28;

  if (o.shadow) {
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 5;
    fillRoundRect(ctx, rect.x, rect.y, rect.w, rect.h, r, bg, border, o.lineWidth || 2);
    ctx.restore();
  } else {
    fillRoundRect(ctx, rect.x, rect.y, rect.w, rect.h, r, bg, border, o.lineWidth || 1.5);
  }

  ctx.fillStyle = color;
  ctx.font = font(fSize, o.weight || 'bold', o.mono);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  if (o.subLabel) {
    ctx.fillText(label, rect.x + rect.w / 2, rect.y + rect.h / 2 - 12);
    ctx.font = font(Math.max(18, fSize - 8), 'normal');
    ctx.fillStyle = o.subColor || 'rgba(246, 237, 224, 0.8)';
    ctx.fillText(o.subLabel, rect.x + rect.w / 2, rect.y + rect.h / 2 + 16);
  } else {
    ctx.fillText(label, rect.x + rect.w / 2, rect.y + rect.h / 2 + 1);
  }
}

function drawTabIcon(ctx, type, cx, cy, active) {
  ctx.save();
  ctx.strokeStyle = active ? PALETTE.gold : PALETTE.textMuted;
  ctx.fillStyle = active ? PALETTE.gold : PALETTE.textMuted;
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (type === 'desk') {
    // 卷宗夹图标
    roundRectPath(ctx, cx - 16, cy - 13, 32, 26, 4);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 10, cy - 4);
    ctx.lineTo(cx + 10, cy - 4);
    ctx.moveTo(cx - 10, cy + 4);
    ctx.lineTo(cx + 6, cy + 4);
    ctx.stroke();
  } else if (type === 'darkroom') {
    // 胶片暗房相机镜头图标
    roundRectPath(ctx, cx - 17, cy - 12, 34, 24, 5);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, 7.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx + 10, cy - 6, 2, 0, Math.PI * 2);
    ctx.fill();
  } else if (type === 'tape') {
    // 录音磁带双轮图标
    roundRectPath(ctx, cx - 18, cy - 12, 36, 24, 4);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx - 7, cy, 4.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx + 7, cy, 4.5, 0, Math.PI * 2);
    ctx.stroke();
  } else if (type === 'decode') {
    // 坏道密码锁/终端图标
    roundRectPath(ctx, cx - 15, cy - 6, 30, 20, 4);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy - 6, 8, Math.PI, 0);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy + 4, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawCircularAvatar(ctx, img, cx, cy, r, fallbackChar) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.closePath();
  ctx.fillStyle = '#332922';
  ctx.fill();
  ctx.clip();
  if (img && img.width) {
    ctx.drawImage(img, cx - r, cy - r, r * 2, r * 2);
  } else {
    ctx.fillStyle = PALETTE.gold;
    ctx.font = font(r * 0.9, 'bold');
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(fallbackChar || '查', cx, cy + 1);
  }
  ctx.restore();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.strokeStyle = PALETTE.borderGold;
  ctx.lineWidth = 2;
  ctx.stroke();
}

function drawSlider(ctx, opts) {
  var x = opts.x;
  var y = opts.y;
  var w = opts.w;
  var min = opts.min;
  var max = opts.max;
  var val = opts.value;
  var ratio = Math.max(0, Math.min(1, (val - min) / (max - min)));
  var knobX = x + ratio * w;

  // 标签与数值（严守与 r=22 触控旋钮的安全间距）
  ctx.font = font(22, 'bold');
  ctx.fillStyle = PALETTE.ivory;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'bottom';
  ctx.fillText(opts.label, x, y - 28);

  ctx.font = font(24, 'bold', true);
  ctx.fillStyle = opts.highlight ? PALETTE.gold : PALETTE.ivory;
  ctx.textAlign = 'right';
  ctx.fillText(Math.round(val) + '%', x + w, y - 28);

  // 滑轨背景
  fillRoundRect(ctx, x, y - 6, w, 12, 6, '#2E2620', '#4A3D31', 1);

  // 已填充滑轨
  var fillColor = opts.highlight ? PALETTE.crimsonBright : PALETTE.gold;
  fillRoundRect(ctx, x, y - 6, Math.max(12, ratio * w), 12, 6, fillColor);

  // 阈值刻度线 (如 320% 显影线)
  if (opts.threshold && opts.threshold > min && opts.threshold < max) {
    var tx = x + ((opts.threshold - min) / (max - min)) * w;
    ctx.strokeStyle = '#F5C45E';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(tx, y - 13);
    ctx.lineTo(tx, y + 13);
    ctx.stroke();
    ctx.font = font(17, 'normal');
    ctx.fillStyle = '#E6B85C';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('显影线 ' + opts.threshold + '%', tx, y + 20);
  }

  // 触控大滑块旋钮
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
  ctx.shadowBlur = 10;
  ctx.beginPath();
  ctx.arc(knobX, y, 22, 0, Math.PI * 2);
  ctx.fillStyle = '#F6EDE0';
  ctx.fill();
  ctx.strokeStyle = opts.highlight ? PALETTE.crimson : PALETTE.gold;
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.restore();

  ctx.beginPath();
  ctx.arc(knobX, y, 7, 0, Math.PI * 2);
  ctx.fillStyle = opts.highlight ? PALETTE.crimson : PALETTE.goldDark;
  ctx.fill();
}

function formatTime(sec) {
  var s = Math.max(0, Math.floor(sec || 0));
  var m = Math.floor(s / 60);
  var r = s % 60;
  return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r;
}

function formatChineseDuration(sec) {
  var s = Math.max(1, Math.floor(sec || 0));
  var m = Math.floor(s / 60);
  var r = s % 60;
  return m + '分' + (r < 10 ? '0' : '') + r + '秒';
}

function createHitRegistry() {
  var items = [];
  return {
    clear: function () { items.length = 0; },
    add: function (id, x, y, w, h, handler, extra) {
      items.push({ id: id, x: x, y: y, w: w, h: h, handler: handler, extra: extra });
    },
    hit: function (px, py) {
      // 后绘覆盖先绘（支持弹窗优先响应）
      for (var i = items.length - 1; i >= 0; i--) {
        var it = items[i];
        if (px >= it.x && px <= it.x + it.w && py >= it.y && py <= it.y + it.h) {
          return it;
        }
      }
      return null;
    },
    list: function () { return items.slice(); }
  };
}

module.exports = {
  PALETTE: PALETTE,
  font: font,
  roundRectPath: roundRectPath,
  fillRoundRect: fillRoundRect,
  wrapLines: wrapLines,
  drawWrappedText: drawWrappedText,
  drawStamp: drawStamp,
  drawFilmSprockets: drawFilmSprockets,
  drawButton: drawButton,
  drawTabIcon: drawTabIcon,
  drawCircularAvatar: drawCircularAvatar,
  drawSlider: drawSlider,
  formatTime: formatTime,
  formatChineseDuration: formatChineseDuration,
  createHitRegistry: createHitRegistry
};
