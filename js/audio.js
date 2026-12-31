/**
 * NEW YEAR 2027 — AUDIO ENGINE
 * Procedural Web Audio API sound generator & Celebration Music
 * Zero external audio dependencies - 100% reliable, zero CORS, instant loading.
 */

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.isMuted = false;
    this.volume = 0.6;
    this.isPlayingMusic = false;
    this.musicTimer = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.currentStep = 0;
    this.bpm = 108;
    this.initialized = false;
  }

  init() {
    if (this.initialized) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) {
      console.warn("Web Audio API not supported in this browser.");
      return;
    }
    this.ctx = new AudioContext();
    
    // Master FX gain
    this.sfxGain = this.ctx.createGain();
    this.sfxGain.gain.setValueAtTime(this.isMuted ? 0 : this.volume, this.ctx.currentTime);
    this.sfxGain.connect(this.ctx.destination);

    // Music gain
    this.musicGain = this.ctx.createGain();
    this.musicGain.gain.setValueAtTime(this.isMuted ? 0 : this.volume * 0.45, this.ctx.currentTime);
    this.musicGain.connect(this.ctx.destination);

    this.initialized = true;
  }

  ensureContext() {
    if (!this.initialized) this.init();
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, parseFloat(val)));
    if (!this.ctx) return;
    const currentT = this.ctx.currentTime;
    if (this.sfxGain) {
      this.sfxGain.gain.cancelScheduledValues(currentT);
      this.sfxGain.gain.setValueAtTime(this.isMuted ? 0 : this.volume, currentT);
    }
    if (this.musicGain) {
      this.musicGain.gain.cancelScheduledValues(currentT);
      this.musicGain.gain.setValueAtTime(this.isMuted ? 0 : this.volume * 0.45, currentT);
    }
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    this.setVolume(this.volume);
    return this.isMuted;
  }

  // --- SOUND EFFECTS ---
  playLaunchSound() {
    if (this.isMuted) return;
    this.ensureContext();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(250, now);
      osc.frequency.exponentialRampToValueAtTime(1100, now + 0.35);

      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

      osc.connect(gain);
      gain.connect(this.sfxGain);

      osc.start(now);
      osc.stop(now + 0.36);
    } catch (e) {
      // Audio fallback silent
    }
  }

  playExplosion(type = "normal") {
    if (this.isMuted) return;
    this.ensureContext();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      // White noise buffer for firework boom
      const bufferSize = this.ctx.sampleRate * (type === "grand" ? 1.4 : 0.8);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      const whiteNoise = this.ctx.createBufferSource();
      whiteNoise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(type === "grand" ? 600 : 450, now);
      filter.frequency.exponentialRampToValueAtTime(50, now + (type === "grand" ? 1.2 : 0.7));

      const gain = this.ctx.createGain();
      const initialGain = type === "grand" ? 0.6 : 0.35;
      gain.gain.setValueAtTime(initialGain, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + (type === "grand" ? 1.3 : 0.75));

      whiteNoise.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxGain);

      whiteNoise.start(now);

      // Add a sub-bass thump
      const sub = this.ctx.createOscillator();
      const subGain = this.ctx.createGain();
      sub.type = "triangle";
      sub.frequency.setValueAtTime(type === "grand" ? 120 : 90, now);
      sub.frequency.exponentialRampToValueAtTime(28, now + 0.4);

      subGain.gain.setValueAtTime(0.4, now);
      subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);

      sub.connect(subGain);
      subGain.connect(this.sfxGain);

      sub.start(now);
      sub.stop(now + 0.42);

      // Crackles if golden or grand
      if (type === "golden" || type === "grand") {
        this.playCrackles(now + 0.25, type === "grand" ? 14 : 7);
      }
    } catch (e) {
      // Audio fallback
    }
  }

  playCrackles(startTime, count = 8) {
    if (!this.ctx || this.isMuted) return;
    for (let i = 0; i < count; i++) {
      const delay = startTime + (Math.random() * 0.45);
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(1400 + Math.random() * 1800, delay);
      gain.gain.setValueAtTime(0.06, delay);
      gain.gain.exponentialRampToValueAtTime(0.0001, delay + 0.04);

      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(delay);
      osc.stop(delay + 0.05);
    }
  }

  playChime(freq = 523.25, timeOffset = 0) {
    if (this.isMuted || !this.ctx) return;
    const now = this.ctx.currentTime + timeOffset;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);

    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 1.25);
  }

  playCelebrationFanfare() {
    this.ensureContext();
    // Chime sequence: C5, E5, G5, C6 in arpeggio
    const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51];
    notes.forEach((freq, idx) => {
      this.playChime(freq, idx * 0.15);
    });
  }

  // --- CELEBRATION AMBIENT BGM ---
  // Beautiful generative festive chord arpeggios (Auld Lang Syne / New Year theme)
  toggleMusic() {
    this.ensureContext();
    if (this.isPlayingMusic) {
      this.stopMusic();
      return false;
    } else {
      this.startMusic();
      return true;
    }
  }

  startMusic() {
    this.ensureContext();
    if (this.isPlayingMusic || !this.ctx) return;
    this.isPlayingMusic = true;
    this.currentStep = 0;
    this.scheduleNextBar();
  }

  stopMusic() {
    this.isPlayingMusic = false;
    if (this.musicTimer) {
      clearTimeout(this.musicTimer);
      this.musicTimer = null;
    }
  }

  scheduleNextBar() {
    if (!this.isPlayingMusic || !this.ctx) return;

    // Peaceful, uplifting New Year celebratory chord progressions:
    // F - C/E - Dm - C - Bb - F/A - Gm7 - C
    const chordProgressions = [
      [349.23, 440.00, 523.25, 698.46], // F major
      [329.63, 392.00, 523.25, 659.25], // C/E
      [293.66, 349.23, 440.00, 587.33], // D minor
      [261.63, 329.63, 392.00, 523.25], // C major
      [233.08, 349.23, 466.16, 587.33], // Bb major
      [220.00, 349.23, 440.00, 523.25], // F/A
      [196.00, 293.66, 349.23, 440.00], // Gm7
      [261.63, 392.00, 523.25, 783.99]  // C sus / res
    ];

    const chord = chordProgressions[this.currentStep % chordProgressions.length];
    const now = this.ctx.currentTime;
    const noteDuration = 0.6;

    // Play gentle warm pad
    chord.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = idx === 0 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.06 / chord.length, now + 0.3);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 2.3);

      osc.connect(gain);
      gain.connect(this.musicGain);

      osc.start(now);
      osc.stop(now + 2.4);
    });

    // Play sparkling chime arpeggios
    chord.forEach((freq, idx) => {
      const chimeTime = now + (idx * 0.55);
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq * (idx % 2 === 0 ? 2 : 1), chimeTime);

      gain.gain.setValueAtTime(0.001, chimeTime);
      gain.gain.linearRampToValueAtTime(0.045, chimeTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, chimeTime + 0.9);

      osc.connect(gain);
      gain.connect(this.musicGain);

      osc.start(chimeTime);
      osc.stop(chimeTime + 0.95);
    });

    this.currentStep++;
    // Schedule next chord in ~2.4 seconds
    this.musicTimer = setTimeout(() => {
      this.scheduleNextBar();
    }, 2350);
  }
}

// Global audio engine singleton
window.soundEngine = new SoundEngine();

