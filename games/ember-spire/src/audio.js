/**
 * Ember Spire — Layered Procedural Combat & UI Sound Design (WebAudio)
 * Crafted for real tactile punch: sub-bass hitstop thumps, metallic blade cuts,
 * shattering ice crystals, snapping arc lightning, harmonic shields, and parchment card foley.
 */

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.noiseBuf = null;
  }

  ensure() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
    }
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    if (!this.noiseBuf) {
      const sr = this.ctx.sampleRate;
      const buf = this.ctx.createBuffer(1, sr * 1.2, sr);
      const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      this.noiseBuf = buf;
    }
    return this.ctx;
  }

  _noise(dur, filterFreq, q, gainPeak, startOffset = 0, type = 'bandpass') {
    const c = this.ensure();
    if (!c) return;
    const t = c.currentTime + startOffset;
    const src = c.createBufferSource();
    src.buffer = this.noiseBuf;
    const flt = c.createBiquadFilter();
    flt.type = type;
    flt.frequency.setValueAtTime(filterFreq, t);
    flt.Q.setValueAtTime(q, t);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gainPeak, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(flt).connect(g).connect(c.destination);
    src.start(t);
    src.stop(t + dur + 0.02);
  }

  _tone(freqStart, freqEnd, dur, gainPeak, wave = 'sine', startOffset = 0) {
    const c = this.ensure();
    if (!c) return;
    const t = c.currentTime + startOffset;
    const osc = c.createOscillator();
    osc.type = wave;
    osc.frequency.setValueAtTime(freqStart, t);
    if (freqEnd !== freqStart) osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gainPeak, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g).connect(c.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  cardHover() {
    this._noise(0.045, 2600, 1.4, 0.035, 0, 'highpass');
  }

  cardPlay() {
    this._noise(0.09, 1400, 0.9, 0.08, 0, 'bandpass');
    this._tone(240, 420, 0.08, 0.05, 'triangle');
  }

  slash(heavy = false) {
    const mul = heavy ? 1.35 : 1.0;
    this._noise(0.18 * mul, heavy ? 950 : 1800, 1.8, 0.22, 0, 'bandpass');
    this._tone(heavy ? 125 : 170, 38, 0.22 * mul, 0.32, 'sine', 0.01);
    this._tone(heavy ? 520 : 780, 180, 0.14 * mul, 0.11, 'sawtooth', 0.015);
  }

  ice() {
    this._noise(0.24, 3800, 2.5, 0.14, 0, 'highpass');
    [1318, 1760, 2349, 2793].forEach((f, i) => this._tone(f, f * 0.96, 0.22, 0.06, 'sine', i * 0.03));
    this._tone(150, 48, 0.26, 0.22, 'triangle', 0.04);
  }

  lightning() {
    this._noise(0.22, 2400, 0.7, 0.24, 0, 'bandpass');
    this._tone(980, 140, 0.18, 0.14, 'sawtooth', 0);
    this._tone(1420, 220, 0.14, 0.1, 'square', 0.04);
    this._tone(110, 36, 0.24, 0.26, 'sine', 0.02);
  }

  fire() {
    this._noise(0.38, 420, 0.8, 0.28, 0, 'lowpass');
    this._tone(110, 32, 0.36, 0.34, 'sine', 0.02);
    this._tone(220, 68, 0.28, 0.14, 'sawtooth', 0.04);
  }

  shield() {
    [440, 659.25, 880, 1318.5].forEach((f, i) => this._tone(f, f * 1.01, 0.32, 0.075, 'sine', i * 0.035));
  }

  heal() {
    [392, 493.88, 587.33, 783.99].forEach((f, i) => this._tone(f, f * 1.02, 0.38, 0.065, 'triangle', i * 0.055));
  }

  enemyHit() {
    this._tone(95, 28, 0.26, 0.36, 'sine', 0);
    this._noise(0.18, 580, 1.1, 0.22, 0, 'lowpass');
  }

  victory() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this._tone(f, f, 0.45, 0.09, 'triangle', i * 0.09));
  }

  defeat() {
    [293.66, 261.63, 220, 164.81].forEach((f, i) => this._tone(f, f * 0.94, 0.5, 0.1, 'sawtooth', i * 0.14));
  }
}

export const SFX = new SoundEngine();
