/* ============================================================================
 * wx-polyfill.js — 1-File WeChat Mini-Game Runtime Polyfill for Browser Preview
 * Executes the EXACT unmodified minigame/game.js & CommonJS modules in browser.
 * ============================================================================ */
(function (global) {
  'use strict';

  var ASSET_BASE = global.__WX_ASSET_BASE__ || 'minigame/';
  var mainCanvasCreated = false;
  var mainCanvasEl = null;

  var touchStartListeners = [];
  var touchMoveListeners = [];
  var touchEndListeners = [];
  var shareAppMessageHandler = null;
  var activePointerDown = false;

  function resolveAssetUrl(src) {
    if (!src || /^https?:|^data:|^blob:/.test(src)) return src;
    var clean = String(src).replace(/^\.\//, '').replace(/^\//, '');
    if (clean.indexOf(ASSET_BASE) === 0) return clean;
    return ASSET_BASE + clean;
  }

  function getViewportMetrics() {
    var w = Math.max(320, global.innerWidth || 390);
    var h = Math.max(568, global.innerHeight || 844);
    var dpr = Math.min(3, Math.max(1, global.devicePixelRatio || 2));
    var isTall = h / w > 1.85;
    var statusBarHeight = isTall ? 44 : 20;
    var safeBottom = isTall ? 24 : 0;
    return {
      screenWidth: w,
      screenHeight: h,
      windowWidth: w,
      windowHeight: h,
      pixelRatio: dpr,
      statusBarHeight: statusBarHeight,
      safeArea: {
        top: statusBarHeight,
        bottom: h - safeBottom,
        left: 0,
        right: w,
        width: w,
        height: h - statusBarHeight - safeBottom
      },
      platform: 'devtools-browser',
      SDKVersion: '3.6.0'
    };
  }

  function mapClientToCanvas(clientX, clientY) {
    if (!mainCanvasEl) return { clientX: clientX, clientY: clientY, pageX: clientX, pageY: clientY, identifier: 0 };
    var rect = mainCanvasEl.getBoundingClientRect();
    var x = clientX - rect.left;
    var y = clientY - rect.top;
    return { clientX: x, clientY: y, pageX: x, pageY: y, identifier: 0 };
  }

  function bindMainCanvasEvents(canvas) {
    function emit(list, pt) {
      var ev = { touches: [pt], changedTouches: [pt], timeStamp: Date.now() };
      for (var i = 0; i < list.length; i++) {
        try { list[i](ev); } catch (e) { console.error('[wx-polyfill touch]', e); }
      }
    }

    canvas.addEventListener('touchstart', function (e) {
      e.preventDefault();
      var t = e.changedTouches[0] || e.touches[0];
      if (t) emit(touchStartListeners, mapClientToCanvas(t.clientX, t.clientY));
    }, { passive: false });

    canvas.addEventListener('touchmove', function (e) {
      e.preventDefault();
      var t = e.changedTouches[0] || e.touches[0];
      if (t) emit(touchMoveListeners, mapClientToCanvas(t.clientX, t.clientY));
    }, { passive: false });

    canvas.addEventListener('touchend', function (e) {
      e.preventDefault();
      var t = e.changedTouches[0] || e.touches[0];
      if (t) emit(touchEndListeners, mapClientToCanvas(t.clientX, t.clientY));
    }, { passive: false });

    canvas.addEventListener('mousedown', function (e) {
      activePointerDown = true;
      emit(touchStartListeners, mapClientToCanvas(e.clientX, e.clientY));
    });

    global.addEventListener('mousemove', function (e) {
      if (!activePointerDown) return;
      emit(touchMoveListeners, mapClientToCanvas(e.clientX, e.clientY));
    });

    global.addEventListener('mouseup', function (e) {
      if (!activePointerDown) return;
      activePointerDown = false;
      emit(touchEndListeners, mapClientToCanvas(e.clientX, e.clientY));
    });

    canvas.addEventListener('wheel', function (e) {
      e.preventDefault();
      var pt = mapClientToCanvas(e.clientX, e.clientY);
      emit(touchStartListeners, pt);
      emit(touchMoveListeners, {
        clientX: pt.clientX,
        clientY: pt.clientY - e.deltaY * 0.6,
        pageX: pt.pageX,
        pageY: pt.pageY - e.deltaY * 0.6,
        identifier: 0
      });
      emit(touchEndListeners, {
        clientX: pt.clientX,
        clientY: pt.clientY - e.deltaY * 0.6,
        pageX: pt.pageX,
        pageY: pt.pageY - e.deltaY * 0.6,
        identifier: 0
      });
    }, { passive: false });
  }

  /* ---- WeChat Mini-Game wx API Polyfill ---- */
  var wx = {
    __IS_POLYFILL__: true,

    getSystemInfoSync: getViewportMetrics,
    getWindowInfo: getViewportMetrics,

    getMenuButtonBoundingClientRect: function () {
      var m = getViewportMetrics();
      return {
        width: 87,
        height: 32,
        top: m.statusBarHeight + 4,
        right: m.windowWidth - 10,
        bottom: m.statusBarHeight + 36,
        left: m.windowWidth - 97
      };
    },

    createCanvas: function () {
      var c = document.createElement('canvas');
      if (!mainCanvasCreated) {
        mainCanvasCreated = true;
        mainCanvasEl = c;
        var m = getViewportMetrics();
        c.id = 'wx-main-canvas';
        c.width = Math.round(m.windowWidth * m.pixelRatio);
        c.height = Math.round(m.windowHeight * m.pixelRatio);
        c.style.width = m.windowWidth + 'px';
        c.style.height = m.windowHeight + 'px';
        c.style.display = 'block';
        c.style.touchAction = 'none';
        c.style.userSelect = 'none';
        var mount = document.getElementById('wx-stage') || document.body;
        mount.innerHTML = '';
        mount.appendChild(c);
        bindMainCanvasEvents(c);
      }
      return c;
    },

    createImage: function () {
      var img = new Image();
      img.crossOrigin = 'anonymous';
      var realSrc = '';
      try {
        Object.defineProperty(img, 'src', {
          get: function () { return realSrc; },
          set: function (val) {
            realSrc = resolveAssetUrl(val);
            HTMLImageElement.prototype.setAttribute.call(img, 'src', realSrc);
          },
          configurable: true
        });
      } catch (_) {}
      return img;
    },

    createInnerAudioContext: function () {
      var audio = new Audio();
      audio.preload = 'metadata';
      var listeners = { play: [], pause: [], stop: [], ended: [], error: [], timeUpdate: [], canplay: [] };
      function fire(name, arg) {
        var arr = listeners[name] || [];
        for (var i = 0; i < arr.length; i++) {
          try { arr[i](arg); } catch (e) {}
        }
      }
      audio.addEventListener('play', function () { fire('play'); });
      audio.addEventListener('pause', function () { fire('pause'); });
      audio.addEventListener('ended', function () { fire('ended'); });
      audio.addEventListener('canplay', function () { fire('canplay'); });
      audio.addEventListener('timeupdate', function () { fire('timeUpdate'); });
      audio.addEventListener('error', function () {
        fire('error', { errMsg: 'audio load/decode error', errCode: -1 });
      });

      var ctx = {
        autoplay: false,
        loop: false,
        volume: 1,
        play: function () {
          audio.loop = !!ctx.loop;
          audio.volume = typeof ctx.volume === 'number' ? ctx.volume : 1;
          var p = audio.play();
          if (p && typeof p.catch === 'function') {
            p.catch(function () {
              // Headless/autoplay restriction gracefully ignored without unhandled rejection
            });
          }
        },
        pause: function () { try { audio.pause(); } catch (_) {} },
        stop: function () {
          try { audio.pause(); audio.currentTime = 0; fire('stop'); } catch (_) {}
        },
        seek: function (sec) {
          try { if (isFinite(sec)) audio.currentTime = Math.max(0, sec); } catch (_) {}
        },
        destroy: function () {
          try { audio.pause(); audio.removeAttribute('src'); audio.load(); } catch (_) {}
        },
        onPlay: function (fn) { listeners.play.push(fn); },
        onPause: function (fn) { listeners.pause.push(fn); },
        onStop: function (fn) { listeners.stop.push(fn); },
        onEnded: function (fn) { listeners.ended.push(fn); },
        onError: function (fn) { listeners.error.push(fn); },
        onTimeUpdate: function (fn) { listeners.timeUpdate.push(fn); },
        onCanplay: function (fn) { listeners.canplay.push(fn); }
      };

      Object.defineProperties(ctx, {
        src: {
          get: function () { return audio.getAttribute('src') || ''; },
          set: function (v) { audio.src = resolveAssetUrl(v); }
        },
        currentTime: {
          get: function () { return audio.currentTime || 0; }
        },
        duration: {
          get: function () { return isFinite(audio.duration) ? audio.duration : 0; }
        },
        paused: {
          get: function () { return audio.paused; }
        }
      });

      return ctx;
    },

    onTouchStart: function (fn) { touchStartListeners.push(fn); },
    onTouchMove: function (fn) { touchMoveListeners.push(fn); },
    onTouchEnd: function (fn) { touchEndListeners.push(fn); },
    onTouchCancel: function (fn) { touchEndListeners.push(fn); },

    setStorageSync: function (key, val) {
      try { localStorage.setItem('wx_mg_' + key, JSON.stringify(val)); } catch (_) {}
    },
    getStorageSync: function (key) {
      try {
        var raw = localStorage.getItem('wx_mg_' + key);
        return raw ? JSON.parse(raw) : '';
      } catch (_) { return ''; }
    },
    removeStorageSync: function (key) {
      try { localStorage.removeItem('wx_mg_' + key); } catch (_) {}
    },

    vibrateShort: function () {},
    showToast: function () {},

    showShareMenu: function () {},
    onShareAppMessage: function (fn) { shareAppMessageHandler = fn; },
    shareAppMessage: function (opts) {
      var payload = opts || (shareAppMessageHandler ? shareAppMessageHandler() : {});
      global.__WX_LAST_SHARE__ = payload;
      if (opts && typeof opts.success === 'function') opts.success({ errMsg: 'shareAppMessage:ok' });
    },

    setUserCloudStorage: function (opts) {
      global.__WX_CLOUD_STORAGE__ = opts && opts.KVDataList ? opts.KVDataList : [];
      if (opts && typeof opts.success === 'function') opts.success({ errMsg: 'setUserCloudStorage:ok' });
    },

    createRewardedVideoAd: function (opts) {
      var onLoadCbs = [], onErrorCbs = [], onCloseCbs = [];
      return {
        adUnitId: opts && opts.adUnitId,
        load: function () {
          onLoadCbs.forEach(function (fn) { fn(); });
          return Promise.resolve();
        },
        show: function () {
          return Promise.reject({ errMsg: 'preview-mode-fallback', errCode: 1004 });
        },
        onLoad: function (fn) { onLoadCbs.push(fn); },
        onError: function (fn) { onErrorCbs.push(fn); },
        onClose: function (fn) { onCloseCbs.push(fn); },
        offClose: function (fn) { onCloseCbs = onCloseCbs.filter(function (x) { return x !== fn; }); }
      };
    },

    createInterstitialAd: function (opts) {
      return {
        adUnitId: opts && opts.adUnitId,
        load: function () { return Promise.resolve(); },
        show: function () { return Promise.resolve(); },
        onLoad: function () {},
        onError: function () {},
        onClose: function () {}
      };
    }
  };

  global.wx = wx;
  global.GameGlobal = global;

  /* ---- CommonJS synchronous loader matching WeChat Mini-Game require() ---- */
  var moduleCache = {};

  function normalizePath(baseDir, reqPath) {
    var parts = (baseDir ? baseDir.split('/') : []).concat(reqPath.split('/'));
    var out = [];
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      if (!p || p === '.') continue;
      if (p === '..') out.pop();
      else out.push(p);
    }
    var joined = out.join('/');
    if (!/\.js$/i.test(joined)) joined += '.js';
    return joined;
  }

  function loadModule(fullPath) {
    if (moduleCache[fullPath]) return moduleCache[fullPath].exports;
    var xhr = new XMLHttpRequest();
    xhr.open('GET', fullPath, false);
    xhr.send(null);
    if (xhr.status !== 200 && xhr.status !== 0) {
      throw new Error('Failed to load module: ' + fullPath + ' (HTTP ' + xhr.status + ')');
    }
    var mod = { exports: {} };
    moduleCache[fullPath] = mod;
    var dir = fullPath.indexOf('/') >= 0 ? fullPath.slice(0, fullPath.lastIndexOf('/')) : '';
    var localRequire = function (rel) {
      return loadModule(normalizePath(dir, rel));
    };
    var fn = new Function('require', 'module', 'exports', xhr.responseText + '\n//# sourceURL=' + fullPath);
    fn(localRequire, mod, mod.exports);
    return mod.exports;
  }

  global.__wxBoot = function (entryPath) {
    loadModule(entryPath || 'minigame/game.js');
  };
})(window);
