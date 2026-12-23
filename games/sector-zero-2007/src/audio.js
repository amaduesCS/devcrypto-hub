/* ==================== SECTOR ZERO 2007 - AUDIO & FOLEY ENGINE ==================== */
window.SZAudio = (function () {
  let ctx = null;
  let muted = false;
  let masterVol = 0.82;
  let bgRadio = null;
  let activeTrackAudio = null;
  let currentTrackId = 'radio';
  let onTimeCallback = null;
  let onEndedCallback = null;

  function ensureCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        ctx = new AC();
      }
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(function () {});
    }
    return ctx;
  }

  function safePlay(el) {
    if (!el || muted) return;
    try {
      const p = el.play();
      if (p && typeof p.catch === 'function') {
        p.catch(function () {});
      }
    } catch (_) {}
  }

  function initAmbientRadio() {
    if (!bgRadio) {
      bgRadio = new Audio('assets/audio/radio_2007_rain.mp3');
      bgRadio.loop = true;
      bgRadio.volume = muted ? 0 : 0.22 * masterVol;
    }
    if (!muted) {
      safePlay(bgRadio);
    }
  }

  function duckAmbient(isVoicePlaying) {
    if (!bgRadio) return;
    if (muted) {
      bgRadio.volume = 0;
      return;
    }
    bgRadio.volume = isVoicePlaying ? 0.05 * masterVol : 0.22 * masterVol;
  }

  function playTrack(trackObj, onTime, onEnded) {
    onTimeCallback = onTime || null;
    onEndedCallback = onEnded || null;

    if (activeTrackAudio) {
      activeTrackAudio.pause();
      activeTrackAudio.ontimeupdate = null;
      activeTrackAudio.onended = null;
    }

    currentTrackId = trackObj.id;
    const isVoice = trackObj.id !== 'radio';

    if (trackObj.id === 'radio') {
      initAmbientRadio();
      activeTrackAudio = bgRadio;
      bgRadio.volume = muted ? 0 : 0.45 * masterVol;
    } else {
      duckAmbient(true);
      activeTrackAudio = new Audio(trackObj.src);
      activeTrackAudio.loop = false;
      activeTrackAudio.volume = muted ? 0 : 0.95 * masterVol;
    }

    activeTrackAudio.ontimeupdate = function () {
      if (onTimeCallback) {
        onTimeCallback(activeTrackAudio.currentTime, activeTrackAudio.duration || trackObj.durationSec);
      }
    };
    activeTrackAudio.onended = function () {
      duckAmbient(false);
      if (onEndedCallback) onEndedCallback();
    };

    safePlay(activeTrackAudio);
    return activeTrackAudio;
  }

  function togglePlayPause() {
    if (!activeTrackAudio) return false;
    if (activeTrackAudio.paused) {
      if (currentTrackId !== 'radio') duckAmbient(true);
      safePlay(activeTrackAudio);
      return true;
    } else {
      activeTrackAudio.pause();
      if (currentTrackId !== 'radio') duckAmbient(false);
      return false;
    }
  }

  function stopTrack() {
    if (activeTrackAudio) {
      activeTrackAudio.pause();
      try { activeTrackAudio.currentTime = 0; } catch (_) {}
    }
    duckAmbient(false);
  }

  function seekTrack(ratio) {
    if (!activeTrackAudio || !isFinite(activeTrackAudio.duration)) return;
    activeTrackAudio.currentTime = Math.max(0, Math.min(activeTrackAudio.duration, ratio * activeTrackAudio.duration));
  }

  function setVolume(v) {
    masterVol = Math.max(0, Math.min(1, v));
    if (!muted) {
      if (activeTrackAudio && activeTrackAudio !== bgRadio) {
        activeTrackAudio.volume = 0.95 * masterVol;
      }
      if (bgRadio) {
        const isVoice = activeTrackAudio && activeTrackAudio !== bgRadio && !activeTrackAudio.paused;
        bgRadio.volume = (isVoice ? 0.05 : (currentTrackId === 'radio' ? 0.45 : 0.22)) * masterVol;
      }
    }
  }

  function setMuted(flag) {
    muted = !!flag;
    if (bgRadio) {
      bgRadio.volume = muted ? 0 : 0.22 * masterVol;
      if (muted) bgRadio.pause();
      else safePlay(bgRadio);
    }
    if (activeTrackAudio && activeTrackAudio !== bgRadio) {
      activeTrackAudio.volume = muted ? 0 : 0.95 * masterVol;
    }
    return muted;
  }

  function isMuted() {
    return muted;
  }

  function isPlaying() {
    return !!(activeTrackAudio && !activeTrackAudio.paused);
  }

  /* ---- Synthesized 2007 XP & Thriller Foley SFX ---- */
  function playTone(freq, dur, type, gainVal, delaySec) {
    if (muted) return;
    const c = ensureCtx();
    if (!c) return;
    try {
      const now = c.currentTime + (delaySec || 0);
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime((gainVal || 0.12) * masterVol, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    } catch (_) {}
  }

  function playNoiseBurst(dur, filterFreq, gainVal, delaySec) {
    if (muted) return;
    const c = ensureCtx();
    if (!c) return;
    try {
      const now = c.currentTime + (delaySec || 0);
      const bufferSize = Math.floor(c.sampleRate * dur);
      const buffer = c.createBuffer(1, bufferSize, c.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
      }
      const src = c.createBufferSource();
      src.buffer = buffer;
      const filter = c.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(filterFreq || 600, now);
      const gain = c.createGain();
      gain.gain.setValueAtTime((gainVal || 0.22) * masterVol, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(c.destination);
      src.start(now);
    } catch (_) {}
  }

  function playBiosBeep() {
    playTone(880, 0.14, 'square', 0.07, 0);
  }

  function playXpStartup() {
    // Nostalgic warm major-9th boot chime
    playTone(392.0, 0.55, 'triangle', 0.11, 0.00);
    playTone(587.3, 0.55, 'triangle', 0.09, 0.16);
    playTone(739.9, 0.65, 'sine', 0.09, 0.32);
    playTone(987.7, 0.95, 'sine', 0.10, 0.52);
    playTone(493.8, 0.95, 'triangle', 0.07, 0.52);
  }

  function playClick() {
    playTone(1150, 0.03, 'triangle', 0.04, 0);
  }

  function playQqMsg() {
    // Classic 2007 QQ double-chirp "Di-Di!"
    playTone(1380, 0.075, 'sine', 0.11, 0);
    playTone(1760, 0.09, 'sine', 0.11, 0.095);
  }

  function playQqNudge() {
    for (let i = 0; i < 4; i++) {
      playTone(165 + (i % 2) * 35, 0.07, 'sawtooth', 0.06, i * 0.08);
    }
  }

  function playXpWarn() {
    playTone(440, 0.18, 'triangle', 0.11, 0);
    playTone(330, 0.28, 'triangle', 0.10, 0.14);
  }

  function playSuccess() {
    playTone(523.25, 0.16, 'sine', 0.09, 0);
    playTone(659.25, 0.18, 'sine', 0.09, 0.12);
    playTone(783.99, 0.32, 'sine', 0.10, 0.24);
  }

  function playHddSeek() {
    // Mechanical IDE disk head seek clicks
    for (let i = 0; i < 6; i++) {
      playNoiseBurst(0.035, 1900, 0.11, i * 0.095);
      playTone(190 + (i % 3) * 45, 0.025, 'square', 0.03, i * 0.095);
    }
  }

  function playRevealSting() {
    playTone(110, 1.1, 'sawtooth', 0.07, 0);
    playTone(116.5, 1.1, 'sine', 0.08, 0.05);
    playTone(622.25, 0.85, 'triangle', 0.06, 0.18);
  }

  function playThunder() {
    playNoiseBurst(1.6, 280, 0.28, 0);
    playNoiseBurst(1.2, 160, 0.24, 0.35);
    playTone(58, 1.3, 'sine', 0.14, 0.05);
  }

  function playShutterBang() {
    // Heavy metallic roller-shutter bangs + crowbar scrape
    playNoiseBurst(0.28, 820, 0.36, 0.0);
    playTone(92, 0.24, 'sawtooth', 0.16, 0.0);
    playNoiseBurst(0.32, 680, 0.34, 0.42);
    playTone(84, 0.28, 'sawtooth', 0.15, 0.42);
    playNoiseBurst(0.45, 1600, 0.16, 0.86);
  }

  function playDeadboltLock() {
    playNoiseBurst(0.08, 1400, 0.22, 0.0);
    playTone(320, 0.09, 'square', 0.09, 0.03);
    playNoiseBurst(0.11, 950, 0.26, 0.16);
    playTone(210, 0.14, 'triangle', 0.11, 0.18);
  }

  return {
    initAmbientRadio,
    playTrack,
    togglePlayPause,
    stopTrack,
    seekTrack,
    setVolume,
    setMuted,
    isMuted,
    isPlaying,
    playBiosBeep,
    playXpStartup,
    playClick,
    playQqMsg,
    playQqNudge,
    playXpWarn,
    playSuccess,
    playHddSeek,
    playRevealSting,
    playThunder,
    playShutterBang,
    playDeadboltLock
  };
})();
