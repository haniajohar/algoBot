// Audio synthesizer using Web Audio API to avoid external asset loading issues
class SoundEffects {
  constructor() {
    this.ctx = null;
  }

  init() {
    if (this.ctx) return;
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    } catch (e) {
      console.warn('Web Audio API not supported', e);
    }
  }

  resume() {
    this.init();
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  createOscillator(type, freq, duration, gainStart, gainEnd) {
    if (!this.ctx) return null;
    this.resume();

    const osc = this.ctx.createOscillator();
    const gainNode = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    
    gainNode.gain.setValueAtTime(gainStart, this.ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(gainEnd || 0.001, this.ctx.currentTime + duration);

    osc.connect(gainNode);
    gainNode.connect(this.ctx.destination);

    return { osc, gain: gainNode };
  }

  playClick() {
    this.resume();
    const sound = this.createOscillator('triangle', 600, 0.08, 0.15);
    if (!sound) return;
    sound.osc.frequency.exponentialRampToValueAtTime(100, this.ctx.currentTime + 0.08);
    sound.osc.start();
    sound.osc.stop(this.ctx.currentTime + 0.08);
  }

  playSelect() {
    this.resume();
    const sound = this.createOscillator('sine', 350, 0.15, 0.2);
    if (!sound) return;
    sound.osc.frequency.exponentialRampToValueAtTime(500, this.ctx.currentTime + 0.15);
    sound.osc.start();
    sound.osc.stop(this.ctx.currentTime + 0.15);
  }

  playMove() {
    this.resume();
    const sound = this.createOscillator('triangle', 180, 0.15, 0.25);
    if (!sound) return;
    sound.osc.frequency.exponentialRampToValueAtTime(360, this.ctx.currentTime + 0.15);
    sound.osc.start();
    sound.osc.stop(this.ctx.currentTime + 0.15);
  }

  playTurn() {
    this.resume();
    const sound = this.createOscillator('sine', 400, 0.1, 0.15);
    if (!sound) return;
    sound.osc.frequency.exponentialRampToValueAtTime(200, this.ctx.currentTime + 0.1);
    sound.osc.start();
    sound.osc.stop(this.ctx.currentTime + 0.1);
  }

  playCollect() {
    this.resume();
    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6 (sparkling arpeggio)
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        const sound = this.createOscillator('sine', freq, 0.2, 0.15);
        if (sound) {
          sound.osc.start();
          sound.osc.stop(this.ctx.currentTime + 0.2);
        }
      }, idx * 50);
    });
  }

  playCrash() {
    this.resume();
    const sound = this.createOscillator('sawtooth', 180, 0.4, 0.3);
    if (!sound) return;
    sound.osc.frequency.exponentialRampToValueAtTime(40, this.ctx.currentTime + 0.4);
    sound.osc.start();
    sound.osc.stop(this.ctx.currentTime + 0.4);

    // Add noise crunch
    try {
      const bufferSize = this.ctx.sampleRate * 0.4;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;
      const noiseFilter = this.ctx.createBiquadFilter();
      noiseFilter.type = 'lowpass';
      noiseFilter.frequency.setValueAtTime(600, this.ctx.currentTime);
      noiseFilter.frequency.exponentialRampToValueAtTime(50, this.ctx.currentTime + 0.4);

      const noiseGain = this.ctx.createGain();
      noiseGain.gain.setValueAtTime(0.15, this.ctx.currentTime);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.4);

      noise.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(this.ctx.destination);
      
      noise.start();
      noise.stop(this.ctx.currentTime + 0.4);
    } catch (e) {
      console.warn(e);
    }
  }

  playWin() {
    this.resume();
    const baseNotes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50]; // Upward progression
    baseNotes.forEach((freq, idx) => {
      setTimeout(() => {
        const sound = this.createOscillator('triangle', freq, 0.3, 0.15);
        if (sound) {
          sound.osc.start();
          sound.osc.stop(this.ctx.currentTime + 0.3);
        }
      }, idx * 80);
    });
  }

  playError() {
    this.resume();
    const sound = this.createOscillator('sawtooth', 130, 0.25, 0.2);
    if (!sound) return;
    sound.osc.frequency.setValueAtTime(130, this.ctx.currentTime);
    sound.osc.frequency.setValueAtTime(100, this.ctx.currentTime + 0.1);
    sound.osc.start();
    sound.osc.stop(this.ctx.currentTime + 0.25);
  }
}

window.sfx = new SoundEffects();

