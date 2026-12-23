/**
 * Millennium Archive 2008 — Authentic Windows XP / QQ 2008 / CRT / Dial-up Audio Synthesizer
 * Zero external MP3 dependencies: synthesizes iconic 2008 PC & psychological horror acoustics via WebAudio.
 */

class RetroAudio {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.crtNode = null;
    this.crtGain = null;
    this.musicTimer = null;
    this.currentTrack = -1;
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

  // Subtle CRT 15kHz / 60Hz hum that intensifies as horror stage rises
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
      gain.gain.value = 0.004;
      osc.connect(gain);
      sub.connect(gain);
      gain.connect(c.destination);
      osc.start();
      sub.start();
      this.crtNode = { osc, sub };
      this.crtGain = gain;
    }
    const target = this.muted ? 0 : Math.min(0.06, 0.005 + stage * 0.012);
    this.crtGain.gain.setTargetAtTime(target, c.currentTime, 0.5);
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
    g.gain.linearRampToValueAtTime(vol, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g).connect(c.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  _noise(dur, vol = 0.08, freq = 1200, delay = 0) {
    const c = this.ensure();
    if (!c) return;
    const t = c.currentTime + delay;
    const buf = c.createBuffer(1, Math.floor(c.sampleRate * dur), c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const src = c.createBufferSource();
    src.buffer = buf;
    const flt = c.createBiquadFilter();
    flt.type = 'bandpass';
    flt.frequency.value = freq;
    const g = c.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(flt).connect(g).connect(c.destination);
    src.start(t);
  }

  // Iconic QQ 2008 "Di-Di-Di-Di" message chime
  qqMsg(cursed = false) {
    if (cursed) {
      // Slightly detuned, slower, haunting version!
      this._beep(1180, 0.08, 0.14, 'triangle', 0);
      this._beep(1145, 0.09, 0.14, 'triangle', 0.11);
      this._beep(980, 0.16, 0.16, 'sawtooth', 0.24);
      return;
    }
    [0, 0.085, 0.17, 0.255].forEach((d) => this._beep(1396, 0.055, 0.11, 'sine', d));
  }

  // Iconic QQ "Knock-knock" online sound
  qqOnline() {
    this._noise(0.04, 0.18, 420, 0);
    this._beep(190, 0.045, 0.16, 'triangle', 0);
    this._noise(0.04, 0.16, 480, 0.12);
    this._beep(220, 0.045, 0.15, 'triangle', 0.12);
  }

  // QQ Nudge / Window Shake buzz
  qqNudge() {
    for (let i = 0; i < 6; i++) {
      this._beep(130 + (i % 2) * 35, 0.06, 0.18, 'sawtooth', i * 0.055);
    }
    this._noise(0.32, 0.1, 600, 0);
  }

  // Classic Windows XP Critical Error "Ding-Dong"
  xpError() {
    this._beep(415, 0.14, 0.15, 'triangle', 0);
    this._beep(277, 0.34, 0.18, 'triangle', 0.09);
  }

  // Classic Windows XP Click / Menu pop
  xpClick() {
    this._noise(0.022, 0.06, 2800, 0);
  }

  // Retro mechanical keyboard tap
  keyTap() {
    this._noise(0.028, 0.075, 1900 + Math.random() * 500, 0);
    this._beep(280 + Math.random() * 80, 0.02, 0.04, 'triangle', 0);
  }

  // Unsettling low horror sting (no cheap loud screech — pure dread sub-bass)
  dreadSting() {
    this._beep(68, 1.4, 0.26, 'sawtooth', 0);
    this._beep(71.5, 1.4, 0.22, 'sawtooth', 0.02); // dissonant beating!
    this._noise(0.65, 0.09, 320, 0.05);
  }

  // Urgent QQ Video Call ringtone (2008 nostalgic turned terrifying)
  videoCallRing() {
    const notes = [880, 1174, 880, 1174, 659];
    notes.forEach((f, i) => this._beep(f, 0.14, 0.12, 'triangle', i * 0.16));
  }

  // TTPlayer (千千静听) tracks: 0 = 2008 melancholy piano/musicbox, 1 = Cursed 03:14 tape recording
  stopMusic() {
    if (this.musicTimer) { clearInterval(this.musicTimer); this.musicTimer = null; }
    this.currentTrack = -1;
  }

  playTrack(trackIdx, onTapeSubtitle, customTapeLines = null) {
    this.stopMusic();
    this.currentTrack = trackIdx;
    if (trackIdx === 0) {
      // Melancholic 2008/2009 late-night Mandopop-style music box loop
      const melody = [523.25, 659.25, 783.99, 659.25, 587.33, 659.25, 493.88, 392.0, 440.0, 523.25, 659.25, 587.33];
      let step = 0;
      const playNote = () => {
        if (this.currentTrack !== 0) return;
        this._beep(melody[step % melody.length], 0.42, 0.06, 'sine', 0);
        this._beep(melody[step % melody.length] * 0.5, 0.5, 0.03, 'triangle', 0.02);
        step++;
      };
      playNote();
      this.musicTimer = setInterval(playNote, 560);
    } else if (trackIdx === 1) {
      // Cursed tape recording: static hiss + heartbeat + broken dial tone + whispered log lines
      const lines = customTapeLines || [
        '[00:01] （沙沙磁带底噪……老旧公交站风声）',
        '[00:04] ……滴……滴……2008年11月18日，凌晨三点十四分……',
        '[00:08] （急促脚步声）“404路末班车怎么停在这不动了？”',
        '[00:12] （刺耳电流杂音）“别回头……屏幕里的不是你……”',
        '[00:16] （低沉重复）“密码……零、三、一、四……零、三、一、四……”',
        '[00:20] （磁带卡死循环：滴—滴—滴—对方已离线……）',
      ];
      let idx = 0;
      const pulse = () => {
        if (this.currentTrack !== 1) return;
        this._noise(0.9, 0.08, 700, 0);
        this._beep(56, 0.16, 0.2, 'sine', 0.1);
        this._beep(52, 0.14, 0.16, 'sine', 0.34);
        if (idx % 2 === 1) this._beep(1420, 0.09, 0.05, 'square', 0.55);
        if (onTapeSubtitle) onTapeSubtitle(lines[idx % lines.length]);
        idx++;
      };
      pulse();
      this.musicTimer = setInterval(pulse, 2600);
    }
  }
}

export const Audio2008 = new RetroAudio();
