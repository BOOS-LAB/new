const Audio = {
  ctx: null,
  musicOn: false,
  musicTimer: null,
  melodyNotes: [261.63, 329.63, 392.00, 523.25, 392.00, 329.63, 261.63, 329.63],
  melodyIdx: 0,

  init() {
    if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
  },

  playFireworkSound() {
    if (!this.ctx || !this.musicOn) return;
    if (this.ctx.state === 'suspended') this.ctx.resume();
    const bufferSize = this.ctx.sampleRate * 0.3;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 3);
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.3);
    noise.connect(gain);
    gain.connect(this.ctx.destination);
    noise.start();
  },

  playChime() {
    if (!this.ctx || !this.musicOn) return;
    if (this.ctx.state === 'suspended') this.ctx.resume();
    [523, 659, 784, 1047].forEach((f, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = f;
      gain.gain.setValueAtTime(0.05, this.ctx.currentTime + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + i * 0.08 + 0.3);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(this.ctx.currentTime + i * 0.08);
      osc.stop(this.ctx.currentTime + i * 0.08 + 0.3);
    });
  },

  playMelodyNote() {
    if (!this.musicOn || !this.ctx) return;
    if (this.ctx.state === 'suspended') this.ctx.resume();
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = this.melodyNotes[this.melodyIdx % this.melodyNotes.length];
    gain.gain.setValueAtTime(0.05, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 1.2);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 1.2);
    this.melodyIdx++;
    this.musicTimer = setTimeout(() => this.playMelodyNote(), 800);
  },

  toggleMusic() {
    this.init();
    if (this.ctx.state === 'suspended') this.ctx.resume();
    this.musicOn = !this.musicOn;
    if (this.musicOn) {
      this.playMelodyNote();
    } else {
      clearTimeout(this.musicTimer);
    }
    return this.musicOn;
  },

  startMusic() {
    this.init();
    if (this.ctx.state === 'suspended') this.ctx.resume();
    this.musicOn = true;
    this.playMelodyNote();
  }
};