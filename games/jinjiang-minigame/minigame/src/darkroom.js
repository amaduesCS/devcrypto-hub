/* ============================================================================
 * src/darkroom.js — 暗房显影台真实像素级曝光/反差处理引擎
 * 基于离屏 wx.createCanvas() + getImageData + 256 级实时 LUT 查找表
 * 在移动端保持 60fps 流畅拖动手感，真实还原欠曝底片与墨渍遮挡下的隐藏线索。
 * ============================================================================ */
'use strict';

function createDarkroomProcessor() {
  var PROC_W = 480;
  var PROC_H = 360;

  var srcCanvas = wx.createCanvas();
  srcCanvas.width = PROC_W;
  srcCanvas.height = PROC_H;
  var srcCtx = srcCanvas.getContext('2d');

  var outCanvas = wx.createCanvas();
  outCanvas.width = PROC_W;
  outCanvas.height = PROC_H;
  var outCtx = outCanvas.getContext('2d');

  var pixelCache = {};
  var outImgData = null;
  var lastKey = '';

  function ensureSourcePixels(photoId, img) {
    if (pixelCache[photoId]) return pixelCache[photoId];
    if (!img || !img.width || !img.height) return null;
    try {
      srcCtx.clearRect(0, 0, PROC_W, PROC_H);
      srcCtx.drawImage(img, 0, 0, PROC_W, PROC_H);
      var data = srcCtx.getImageData(0, 0, PROC_W, PROC_H);
      pixelCache[photoId] = new Uint8ClampedArray(data.data);
      return pixelCache[photoId];
    } catch (_) {
      return null;
    }
  }

  function buildLut(exposurePct, contrastPct) {
    var lut = new Uint8ClampedArray(256);
    var expFactor = Math.max(0.6, Math.min(4.8, exposurePct / 100));
    var contFactor = Math.max(0.7, Math.min(2.6, contrastPct / 100));
    // 随曝光提升平滑下压暗部 Gamma，模拟真实银盐暗房「暗部提亮显影」效果
    var liftT = Math.max(0, Math.min(1, (exposurePct - 100) / 320));
    var gamma = 1.0 - liftT * 0.54; // 1.00 -> 0.46

    for (var i = 0; i < 256; i++) {
      var n = i / 255;
      // 暗部提亮 + 线性曝光增益
      var v = Math.pow(n, gamma) * expFactor;
      // 反差微调（以 0.42 为暗房中灰锚点，避免高光死白过快）
      v = (v - 0.42) * contFactor + 0.42;
      // 轻微胶片暗房高光柔和滚降
      if (v > 0.92) {
        v = 0.92 + (v - 0.92) * 0.35;
      }
      var c = Math.round(v * 255);
      lut[i] = c < 0 ? 0 : (c > 255 ? 255 : c);
    }
    return lut;
  }

  function renderPhoto(photoId, img, exposurePct, contrastPct) {
    if (!img || !img.width) return null;
    if (exposurePct === 100 && contrastPct === 100) {
      return img;
    }
    var srcPixels = ensureSourcePixels(photoId, img);
    if (!srcPixels) return img;

    var key = photoId + ':' + Math.round(exposurePct) + ':' + Math.round(contrastPct);
    if (key === lastKey && outImgData) {
      return outCanvas;
    }

    if (!outImgData) {
      outImgData = outCtx.createImageData(PROC_W, PROC_H);
    }
    var dst = outImgData.data;
    var lut = buildLut(exposurePct, contrastPct);
    var len = srcPixels.length;
    for (var p = 0; p < len; p += 4) {
      dst[p] = lut[srcPixels[p]];
      dst[p + 1] = lut[srcPixels[p + 1]];
      dst[p + 2] = lut[srcPixels[p + 2]];
      dst[p + 3] = 255;
    }
    outCtx.putImageData(outImgData, 0, 0);
    lastKey = key;
    return outCanvas;
  }

  return {
    renderPhoto: renderPhoto
  };
}

module.exports = {
  createDarkroomProcessor: createDarkroomProcessor
};
