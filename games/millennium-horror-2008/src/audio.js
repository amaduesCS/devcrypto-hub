/**
 * Millennium Archive 2008 (v3.0) — Hybrid WebAudio + Real HTML5 MP3 Audio Engine
 * Combines authentic 2008 Windows XP / QQ / CRT synthesized sounds with real spoken MP3 tapes
 * and seamless nostalgic music-box playback for TTPlayer (千千静听 v5.1).
 */

class RetroAudio {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.volume = 0.82;
    this.crtNode = null;
    this.crtGain = null;

    // Real HTML5 Audio element for TTPlayer MP3 tracks
    this.audioEl = null;
    this.currentTrack = null;
    this.isPlaying = false;
    this.synthTimer = null;
    this.synthElapsed = 0;
    this.synthDuration = 24;
    this.onStateChange = null;
  }

  _ensureAudioEl() {
    if (!this.audioEl) {
      this.audioEl = new Audio();
      this.audioEl.preload = 'auto';
      this.audioEl.volume = this.muted ? 0 : this.volume;
      this.audioEl.addEventListener('timeupdate', () => this._emitState());
      this.audioEl.addEventListener('loadedmetadata', () => this._emitState());
      this.audioEl.addEventListener('ended', () => {
        if (this.currentTrack && this.currentTrack.loop) {
          this.audioEl.currentTime = 0;
          this.audioEl.play().catch(() => {});
        } else {
          this.isPlaying = false;
          this._emitState();
        }
      });
    }
    return this.audioEl;
  }

  _emitState() {
    if (typeof this.onStateChange === 'function') {
      this.onStateChange(this.getPlaybackState());
    }
  }

  ensure() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
    }
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    return this.ctx;
  }

  setMuted(muted) {
    this.muted = !!muted;
    if (this.audioEl) {
      this.audioEl.volume = this.muted ? 0 : this.volume;
    }
    if (this.crtGain && this.ctx) {
      this.crtGain.gain.setTargetAtTime(this.muted ? 0 : 0.008, this.ctx.currentTime, 0.25);
    }
    this._emitState();
  }

  setVolume(vol) {
    this.volume = Math.max(0, Math.min(1, Number(vol) || 0));
    if (this.audioEl && !this.muted) {
      this.audioEl.volume = this.volume;
    }
    this._emitState();
  }

  // Subtle CRT 60Hz hum that deepens as horror stage escalates
  setAmbience(stage = 0) {
    const c = this.ensure();
    if (!c) return;
    if (!this.crtNode) {
      const osc = c.createOscillator();
      const sub = c.createOscillator();
      const gain = c.createGain();
      osc.type = 'sine';
      osc.frequency.value = 60;
      sub.type = 'triangle';
      sub.frequency.value = 42;
      gain.gain.value = 0.003;
      osc.connect(gain);
      sub.connect(gain);
      gain.connect(c.destination);
      osc.start();
      sub.start();
      this.crtNode = { osc, sub };
      this.crtGain = gain;
    }
    const target = this.muted ? 0 : Math.min(0.055, 0.004 + stage * 0.011);
    this.crtGain.gain.setTargetAtTime(target, c.currentTime, 0.45);
  }

  _beep(freq, dur, vol = 0.12, type = 'sine', delay = 0) {
    const c = this.ensure();
    if (!c) return;
    const t = c.currentTime + delay;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol * this.volume, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g).connect(c.destination);
    osc.start(t);
    osc.stop(t + dur + 0.03);
  }

  _noise(dur, vol = 0.08, freq = 1200, delay = 0) {
    const c = this.ensure();
    if (!c) return;
    const t = c.currentTime + delay;
    const buf = c.createBuffer(1, Math.max(1, Math.floor(c.sampleRate * dur)), c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const src = c.createBufferSource();
    src.buffer = buf;
    const flt = c.createBiquadFilter();
    flt.type = 'bandpass';
    flt.frequency.value = freq;
    const g = c.createGain();
    g.gain.setValueAtTime(vol * this.volume, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(flt).connect(g).connect(c.destination);
    src.start(t);
  }

  // Gentle nostalgic Windows XP startup chord (E-flat major 9 shimmer)
  xpStartup() {
    const notes = [
      [311.13, 0.00, 0.45, 0.10],
      [622.25, 0.08, 0.55, 0.09],
      [466.16, 0.22, 0.65, 0.10],
      [415.30, 0.46, 0.85, 0.11],
      [311.13, 0.68, 0.95, 0.08],
      [466.16, 0.68, 1.05, 0.09],
      [587.33, 0.68, 1.10, 0.07],
    ];
    notes.forEach(([f, d, dur, v]) => this._beep(f, dur, v, 'sine', d));
  }

  // BIOS POST single short beep
  biosBeep() {
    this._beep(920, 0.11, 0.09, 'square', 0);
  }

  // Iconic QQ 2008 "Di-Di-Di-Di" message chime
  qqMsg(cursed = false) {
    if (cursed) {
      this._beep(1180, 0.08, 0.13, 'triangle', 0);
      this._beep(1135, 0.09, 0.13, 'triangle', 0.11);
      this._beep(950, 0.18, 0.15, 'sawtooth', 0.24);
      return;
    }
    [0, 0.085, 0.17, 0.255].forEach((d) => this._beep(1396, 0.055, 0.10, 'sine', d));
  }

  // Iconic QQ "Knock-knock" online sound
  qqOnline() {
    this._noise(0.04, 0.16, 420, 0);
    this._beep(190, 0.045, 0.15, 'triangle', 0);
    this._noise(0.04, 0.14, 480, 0.12);
    this._beep(220, 0.045, 0.14, 'triangle', 0.12);
  }

  // QQ Nudge / Window Shake buzz
  qqNudge() {
    for (let i = 0; i < 6; i++) {
      this._beep(130 + (i % 2) * 35, 0.06, 0.16, 'sawtooth', i * 0.055);
    }
    this._noise(0.32, 0.09, 600, 0);
  }

  // Classic Windows XP Critical Error "Ding-Dong"
  xpError() {
    this._beep(415, 0.14, 0.14, 'triangle', 0);
    this._beep(277, 0.34, 0.16, 'triangle', 0.09);
  }

  // Classic Windows XP Click / Menu pop
  xpClick() {
    this._noise(0.022, 0.055, 2800, 0);
  }

  // Camera exposure / slider click
  shutterClick() {
    this._noise(0.035, 0.08, 3400, 0);
    this._beep(680, 0.03, 0.05, 'triangle', 0.01);
  }

  // Retro mechanical keyboard tap
  keyTap() {
    this._noise(0.028, 0.07, 1900 + Math.random() * 500, 0);
    this._beep(280 + Math.random() * 80, 0.02, 0.04, 'triangle', 0);
  }

  // Unsettling low horror sting (sub-bass dread, no harsh loud screech)
  dreadSting() {
    this._beep(68, 1.4, 0.24, 'sawtooth', 0);
    this._beep(71.5, 1.4, 0.20, 'sawtooth', 0.02);
    this._noise(0.65, 0.08, 320, 0.05);
  }

  // BSOD electrical snap & low static burst
  bsodBuzz() {
    this._beep(110, 0.45, 0.20, 'sawtooth', 0);
    this._noise(0.35, 0.15, 900, 0);
  }

  // Urgent QQ Video Call ringtone
  videoCallRing() {
    const notes = [880, 1174, 880, 1174, 659];
    notes.forEach((f, i) => this._beep(f, 0.14, 0.11, 'triangle', i * 0.16));
  }

  // Glitchy short voice static for QQ Voice button
  voiceStatic() {
    this._noise(0.55, 0.12, 850, 0);
    this._beep(420, 0.12, 0.08, 'triangle', 0.12);
    this._beep(385, 0.18, 0.08, 'sawtooth', 0.28);
  }

  /* ===================== TTPLAYER REAL MP3 + SYNTH TRACK ENGINE ===================== */
  stopMusic() {
    if (this.audioEl) {
      this.audioEl.pause();
      try { this.audioEl.currentTime = 0; } catch (_) {}
    }
    if (this.synthTimer) {
      clearInterval(this.synthTimer);
      this.synthTimer = null;
    }
    this.isPlaying = false;
    this.synthElapsed = 0;
    this._emitState();
  }

  pauseMusic() {
    if (!this.currentTrack) return;
    if (this.currentTrack.src && this.audioEl) {
      this.audioEl.pause();
    }
    if (this.synthTimer) {
      clearInterval(this.synthTimer);
      this.synthTimer = null;
    }
    this.isPlaying = false;
    this._emitState();
  }

  resumeMusic() {
    if (!this.currentTrack) return;
    if (this.currentTrack.src) {
      const el = this._ensureAudioEl();
      el.volume = this.muted ? 0 : this.volume;
      this.isPlaying = true;
      el.play().catch(() => {});
      this._emitState();
    } else {
      this._startSynthTrack(this.currentTrack);
    }
  }

  seekTo(ratio) {
    if (!this.currentTrack) return;
    const clamped = Math.max(0, Math.min(1, ratio));
    if (this.currentTrack.src && this.audioEl) {
      const dur = Number.isFinite(this.audioEl.duration) && this.audioEl.duration > 0
        ? this.audioEl.duration
        : (this.currentTrack.duration || 24);
      try { this.audioEl.currentTime = clamped * dur; } catch (_) {}
    } else {
      this.synthElapsed = clamped * this.synthDuration;
    }
    this._emitState();
  }

  playTrack(track) {
    this.stopMusic();
    this.currentTrack = track;
    if (!track) return;

    if (track.src) {
      const el = this._ensureAudioEl();
      el.src = track.src;
      el.loop = !!track.loop;
      el.volume = this.muted ? 0 : this.volume;
      el.currentTime = 0;
      this.isPlaying = true;
      el.play().catch(() => {});
      this._emitState();
    } else {
      this.synthElapsed = 0;
      this.synthDuration = track.duration || 24;
      this._startSynthTrack(track);
    }
  }

  _startSynthTrack(track) {
    if (this.synthTimer) clearInterval(this.synthTimer);
    this.isPlaying = true;
    let tickCount = 0;
    const tick = () => {
      if (!this.isPlaying || this.currentTrack !== track) return;
      this.synthElapsed += 0.5;
      if (this.synthElapsed >= this.synthDuration) {
        if (track.loop) this.synthElapsed = 0;
        else {
          this.stopMusic();
          return;
        }
      }
      if (tickCount % 4 === 0) {
        this._noise(0.8, 0.06, 700, 0);
        this._beep(56, 0.16, 0.16, 'sine', 0.08);
        this._beep(52, 0.14, 0.12, 'sine', 0.30);
      }
      tickCount++;
      this._emitState();
    };
    tick();
    this.synthTimer = setInterval(tick, 500);
    this._emitState();
  }

  getPlaybackState() {
    if (!this.currentTrack) {
      return { track: null, playing: false, currentTime: 0, duration: 0 };
    }
    if (this.currentTrack.src && this.audioEl) {
      const dur = Number.isFinite(this.audioEl.duration) && this.audioEl.duration > 0
        ? this.audioEl.duration
        : (this.currentTrack.duration || 24);
      return {
        track: this.currentTrack,
        playing: this.isPlaying && !this.audioEl.paused,
        currentTime: this.audioEl.currentTime || 0,
        duration: dur,
      };
    }
    return {
      track: this.currentTrack,
      playing: this.isPlaying,
      currentTime: this.synthElapsed,
      duration: this.synthDuration,
    };
  }
}

export const Audio2008 = new RetroAudio();
