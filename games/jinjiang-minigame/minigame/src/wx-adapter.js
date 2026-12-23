/* ============================================================================
 * src/wx-adapter.js — 微信小游戏原生能力适配层
 * 兼容微信开发者工具 / 真机微信小游戏运行时 & 浏览器预览 polyfill
 * ============================================================================ */
'use strict';

var SAVE_KEY = 'jinjiang_photo_story_save_v1';
var RECORD_KEY = 'jinjiang_photo_story_records_v1';

function getSysInfo() {
  try {
    if (typeof wx !== 'undefined' && wx.getWindowInfo) {
      return wx.getWindowInfo();
    }
    if (typeof wx !== 'undefined' && wx.getSystemInfoSync) {
      return wx.getSystemInfoSync();
    }
  } catch (_) {}
  return {
    windowWidth: 390,
    windowHeight: 844,
    pixelRatio: 2,
    statusBarHeight: 44,
    safeArea: { top: 44, bottom: 820 }
  };
}

function createDisplay() {
  var canvas = wx.createCanvas();
  var ctx = canvas.getContext('2d');
  var info = getSysInfo();
  var winW = Math.max(320, info.windowWidth || info.screenWidth || 390);
  var winH = Math.max(568, info.windowHeight || info.screenHeight || 844);
  var dpr = Math.min(3, Math.max(1, info.pixelRatio || 2));

  canvas.width = Math.round(winW * dpr);
  canvas.height = Math.round(winH * dpr);

  // 固定逻辑宽度 750，按屏幕比例自适应逻辑高度，避免黑边与裁切
  var W = 750;
  var H = Math.round(W * (winH / winW));
  if (H < 1260) H = 1260;
  if (H > 1760) H = 1760;

  var scaleX = canvas.width / W;
  var scaleY = canvas.height / H;
  var cssToLogicX = W / winW;
  var cssToLogicY = H / winH;

  // 微信胶囊按钮与安全区计算
  var capsule = { top: 48, bottom: 80, left: winW - 97, right: winW - 10, width: 87, height: 32 };
  try {
    if (wx.getMenuButtonBoundingClientRect) {
      var rect = wx.getMenuButtonBoundingClientRect();
      if (rect && rect.bottom) capsule = rect;
    }
  } catch (_) {}

  var safeTopPx = (info.safeArea && info.safeArea.top) || info.statusBarHeight || 24;
  var safeBottomPx = info.safeArea ? Math.max(0, winH - info.safeArea.bottom) : 0;

  var safeTop = Math.max(Math.round(safeTopPx * cssToLogicY), 28);
  var capsuleBottom = Math.round((capsule.bottom + 8) * cssToLogicY);
  var safeBottom = Math.max(Math.round(safeBottomPx * cssToLogicY), 18);

  return {
    canvas: canvas,
    ctx: ctx,
    W: W,
    H: H,
    winW: winW,
    winH: winH,
    dpr: dpr,
    scaleX: scaleX,
    scaleY: scaleY,
    safeTop: safeTop,
    capsuleBottom: Math.max(capsuleBottom, safeTop + 64),
    safeBottom: safeBottom,
    toLogical: function (pt) {
      var cx = pt.clientX !== undefined ? pt.clientX : pt.pageX;
      var cy = pt.clientY !== undefined ? pt.clientY : pt.pageY;
      return {
        x: cx * cssToLogicX,
        y: cy * cssToLogicY
      };
    }
  };
}

function createImageCache() {
  var map = {};
  return {
    load: function (src, onReady) {
      if (map[src]) {
        if (map[src].loaded && onReady) onReady(map[src].img);
        return map[src];
      }
      var img = wx.createImage();
      var entry = { img: img, loaded: false, error: false };
      map[src] = entry;
      img.onload = function () {
        entry.loaded = true;
        if (onReady) onReady(img);
      };
      img.onerror = function () {
        entry.error = true;
      };
      img.src = src;
      return entry;
    },
    get: function (src) {
      return map[src] && map[src].loaded ? map[src].img : null;
    }
  };
}

function createAudioPlayer() {
  var currentCtx = null;
  var currentId = null;
  var isPlaying = false;
  var currentTime = 0;
  var duration = 0;
  var startedAtMs = 0;
  var pausedOffset = 0;
  var loopMode = false;
  var onUpdateCb = null;

  function destroyCurrent() {
    if (currentCtx) {
      try { currentCtx.stop(); } catch (_) {}
      try { currentCtx.destroy(); } catch (_) {}
      currentCtx = null;
    }
    isPlaying = false;
  }

  return {
    setUpdateCallback: function (fn) { onUpdateCb = fn; },
    getState: function () {
      var t = currentTime;
      if (isPlaying && currentCtx) {
        var nativeT = currentCtx.currentTime;
        if (nativeT > 0.05) {
          t = nativeT;
        } else if (startedAtMs > 0 && duration > 0) {
          // 兼容无音频输出或静音环境下的实时字幕同步
          var elapsed = (Date.now() - startedAtMs) / 1000 + pausedOffset;
          t = loopMode ? (elapsed % duration) : Math.min(duration, elapsed);
          if (!loopMode && elapsed >= duration) {
            isPlaying = false;
          }
        }
      }
      return {
        trackId: currentId,
        playing: isPlaying,
        currentTime: t,
        duration: duration
      };
    },
    playTrack: function (track) {
      if (!track) return;
      if (currentId === track.id && currentCtx && !isPlaying) {
        isPlaying = true;
        startedAtMs = Date.now();
        try { currentCtx.play(); } catch (_) {}
        return;
      }
      destroyCurrent();
      currentId = track.id;
      duration = track.durationSec || 28;
      currentTime = 0;
      pausedOffset = 0;
      loopMode = !!track.loop;

      var ac = wx.createInnerAudioContext();
      ac.src = track.src;
      ac.loop = loopMode;
      ac.volume = 0.92;
      ac.onTimeUpdate(function () {
        if (ac.currentTime > 0) currentTime = ac.currentTime;
        if (ac.duration > 0) duration = ac.duration;
        if (onUpdateCb) onUpdateCb();
      });
      ac.onEnded(function () {
        if (!loopMode) {
          isPlaying = false;
          currentTime = duration;
          pausedOffset = 0;
          if (onUpdateCb) onUpdateCb();
        }
      });
      ac.onError(function () {
        // 静音/受限环境仍保持字幕时间轴可读
      });
      currentCtx = ac;
      isPlaying = true;
      startedAtMs = Date.now();
      try { ac.play(); } catch (_) {}
    },
    togglePause: function (track) {
      if (currentId !== track.id || !currentCtx) {
        this.playTrack(track);
        return;
      }
      if (isPlaying) {
        var st = this.getState();
        pausedOffset = st.currentTime;
        currentTime = st.currentTime;
        isPlaying = false;
        try { currentCtx.pause(); } catch (_) {}
      } else {
        isPlaying = true;
        startedAtMs = Date.now();
        try { currentCtx.play(); } catch (_) {}
      }
    },
    seekTo: function (sec) {
      if (!currentCtx) return;
      var clamped = Math.max(0, Math.min(duration || 30, sec));
      currentTime = clamped;
      pausedOffset = clamped;
      startedAtMs = Date.now();
      try { currentCtx.seek(clamped); } catch (_) {}
    },
    stop: function () {
      destroyCurrent();
      currentId = null;
      currentTime = 0;
      pausedOffset = 0;
    }
  };
}

function saveState(payload) {
  try { wx.setStorageSync(SAVE_KEY, payload); } catch (_) {}
}

function loadState() {
  try {
    var d = wx.getStorageSync(SAVE_KEY);
    return d && typeof d === 'object' ? d : null;
  } catch (_) { return null; }
}

function clearState() {
  try { wx.removeStorageSync(SAVE_KEY); } catch (_) {}
}

function saveRecords(rec) {
  try { wx.setStorageSync(RECORD_KEY, rec); } catch (_) {}
}

function loadRecords() {
  try {
    var r = wx.getStorageSync(RECORD_KEY);
    return r && typeof r === 'object' ? r : { endings: [], bestSec: null, shares: 0 };
  } catch (_) {
    return { endings: [], bestSec: null, shares: 0 };
  }
}

function vibrate() {
  try { if (wx.vibrateShort) wx.vibrateShort({ type: 'light' }); } catch (_) {}
}

function setupShare(getSharePayload) {
  try {
    if (wx.showShareMenu) {
      wx.showShareMenu({ withShareTicket: true, menus: ['shareAppMessage', 'shareTimeline'] });
    }
    if (wx.onShareAppMessage) {
      wx.onShareAppMessage(function () {
        return getSharePayload();
      });
    }
  } catch (_) {}
}

function shareClueCard(payload, onDone) {
  try {
    if (wx.shareAppMessage) {
      wx.shareAppMessage({
        title: payload.title,
        imageUrl: payload.imageUrl || 'assets/photos/guming-desk-2005.jpg',
        query: payload.query || 'from=clue_card_race'
      });
    }
  } catch (_) {}
  if (onDone) onDone();
}

function syncFriendRank(bestSec, endingsCount) {
  try {
    if (wx.setUserCloudStorage) {
      wx.setUserCloudStorage({
        KVDataList: [
          { key: 'best_clear_sec', value: String(bestSec || 9999) },
          { key: 'endings_count', value: String(endingsCount || 0) }
        ]
      });
    }
  } catch (_) {}
}

module.exports = {
  createDisplay: createDisplay,
  createImageCache: createImageCache,
  createAudioPlayer: createAudioPlayer,
  saveState: saveState,
  loadState: loadState,
  clearState: clearState,
  saveRecords: saveRecords,
  loadRecords: loadRecords,
  vibrate: vibrate,
  setupShare: setupShare,
  shareClueCard: shareClueCard,
  syncFriendRank: syncFriendRank
};
