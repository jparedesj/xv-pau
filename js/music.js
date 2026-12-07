/**
 * ============================================================================
 *  CAJA DE MÚSICA CELESTIAL · MOTOR DE AUDIO DE CUENTO DE HADAS
 * ============================================================================
 *  - Si config.musica.usarAudioPersonalizado === true, reproduce el MP3 indicado.
 *  - Por defecto, sintetiza en tiempo real un delicado vals de celesta / arpa
 *    de cristal en 3/4 con Web Audio API (sin dependencias ni enlaces rotos).
 * ============================================================================
 */

(function () {
  class FairytaleMusicEngine {
    constructor(config) {
      this.config = config || {};
      this.isPlaying = false;
      this.audioEl = null;
      this.ctx = null;
      this.masterGain = null;
      this.schedulerId = null;
      this.stepIndex = 0;

      if (this.config.usarAudioPersonalizado && this.config.archivoMp3) {
        this.initAudioEl();
      }

      // Notas de un vals original de caja de música en Re mayor / Si menor etéreo (3/4)
      // Frecuencias en Hz: melodía cristalina + acompañamiento suave de arpa
      this.sequence = [
        { melody: 587.33, bass: 146.83, chord: [293.66, 369.99, 440.0] }, // D5 | D3
        { melody: 739.99, bass: null, chord: [440.0, 587.33] },          // F#5
        { melody: 880.0, bass: null, chord: [369.99, 587.33] },          // A5
        { melody: 1174.66, bass: 196.0, chord: [392.0, 493.88, 587.33] },// D6 | G3
        { melody: 987.77, bass: null, chord: [493.88, 739.99] },         // B5
        { melody: 880.0, bass: null, chord: [392.0, 587.33] },           // A5

        { melody: 739.99, bass: 123.47, chord: [246.94, 369.99, 493.88] },// F#5 | B2
        { melody: 659.25, bass: null, chord: [369.99, 493.88] },         // E5
        { melody: 739.99, bass: null, chord: [293.66, 493.88] },         // F#5
        { melody: 880.0, bass: 110.0, chord: [220.0, 329.63, 440.0] },   // A5 | A2
        { melody: 659.25, bass: null, chord: [329.63, 554.37] },         // E5
        { melody: 554.37, bass: null, chord: [329.63, 440.0] },          // C#5

        { melody: 587.33, bass: 146.83, chord: [293.66, 369.99, 440.0] },// D5 | D3
        { melody: 880.0, bass: null, chord: [440.0, 587.33] },           // A5
        { melody: 1108.73, bass: null, chord: [554.37, 739.99] },        // C#6
        { melody: 1174.66, bass: 196.0, chord: [392.0, 493.88, 587.33] },// D6 | G3
        { melody: 1318.51, bass: null, chord: [493.88, 783.99] },        // E6
        { melody: 1174.66, bass: null, chord: [392.0, 739.99] },         // D6

        { melody: 987.77, bass: 164.81, chord: [329.63, 493.88, 587.33] },// B5 | E3
        { melody: 880.0, bass: null, chord: [440.0, 659.25] },           // A5
        { melody: 739.99, bass: null, chord: [369.99, 587.33] },         // F#5
        { melody: 659.25, bass: 110.0, chord: [220.0, 329.63, 440.0] },  // E5 | A2
        { melody: 554.37, bass: null, chord: [329.63, 440.0] },          // C#5
        { melody: 587.33, bass: 146.83, chord: [293.66, 369.99, 587.33] }// D5 | D3
      ];
    }

    initAudioEl() {
      if (this.audioEl) return;
      this.audioEl = new Audio(this.config.archivoMp3);
      this.audioEl.preload = 'metadata';
      this.audioEl.loop = true;
      this.audioEl.volume = 0.65;
    }

    initSynth() {
      const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextCtor) return false;
      if (!this.ctx) {
        this.ctx = new AudioContextCtor();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
        this.masterGain.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      return true;
    }

    playCrystalTone(freq, startTime, duration, volume, type) {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const overtone = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const overGain = this.ctx.createGain();

      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, startTime);

      // Armónico cristalino suave (2x frecuencia) tipo celesta / caja de música
      overtone.type = 'triangle';
      overtone.frequency.setValueAtTime(freq * 2, startTime);

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      overGain.gain.setValueAtTime(0.0001, startTime);
      overGain.gain.exponentialRampToValueAtTime(volume * 0.16, startTime + 0.02);
      overGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 0.55);

      osc.connect(gain);
      overtone.connect(overGain);
      overGain.connect(gain);
      gain.connect(this.masterGain);

      osc.start(startTime);
      overtone.start(startTime);
      osc.stop(startTime + duration + 0.06);
      overtone.stop(startTime + duration + 0.06);
    }

    scheduleTick() {
      if (!this.isPlaying || !this.ctx) return;
      const step = this.sequence[this.stepIndex % this.sequence.length];
      const now = this.ctx.currentTime + 0.04;

      if (step.melody) {
        this.playCrystalTone(step.melody, now, 1.9, 0.16, 'sine');
      }
      if (step.bass) {
        this.playCrystalTone(step.bass, now, 2.3, 0.09, 'sine');
      }
      if (step.chord) {
        step.chord.forEach((n, idx) => {
          this.playCrystalTone(n, now + idx * 0.045, 1.5, 0.045, 'sine');
        });
      }

      this.stepIndex += 1;
    }

    async play() {
      if (this.isPlaying) return true;

      if (this.config.usarAudioPersonalizado && this.config.archivoMp3) {
        try {
          this.initAudioEl();
          await this.audioEl.play();
          this.isPlaying = true;
          return true;
        } catch (err) {
          // Respaldo elegante a la caja de música sintetizada si no existe el MP3
          console.info('Usando caja de música celestial de respaldo.');
        }
      }

      if (!this.initSynth()) return false;
      this.isPlaying = true;

      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.65, now + 0.8);

      this.scheduleTick();
      this.schedulerId = window.setInterval(() => this.scheduleTick(), 640);
      return true;
    }

    pause() {
      if (!this.isPlaying) return;
      this.isPlaying = false;

      if (this.audioEl) {
        this.audioEl.pause();
      }
      if (this.schedulerId) {
        window.clearInterval(this.schedulerId);
        this.schedulerId = null;
      }
      if (this.ctx && this.masterGain) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
        this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
      }
    }

    async toggle() {
      if (this.isPlaying) {
        this.pause();
        return false;
      }
      return this.play();
    }
  }

  window.FairytaleMusicEngine = FairytaleMusicEngine;
})();
