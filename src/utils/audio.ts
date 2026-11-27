/**
 * Subtle procedural wood-fire kitchen soundscape generator using Web Audio API.
 * Combines warm fireplace rumble, snap-and-crackle embers, and filtered ambient dining chatter.
 * No external media dependencies, zero network latency.
 */
type Listener = (isPlaying: boolean) => void;

class HearthSoundscape {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private masterGain: GainNode | null = null;
  private crackleInterval: number | null = null;
  private clinkInterval: number | null = null;
  private listeners: Set<Listener> = new Set();

  public subscribe(fn: Listener): () => void {
    this.listeners.add(fn);
    fn(this.isPlaying);
    return () => this.listeners.delete(fn);
  }

  private notify() {
    this.listeners.forEach((fn) => fn(this.isPlaying));
  }

  public getStatus(): boolean {
    return this.isPlaying;
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.start();
      return true;
    }
  }

  public start() {
    if (this.isPlaying) return;

    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      // Smooth fade in
      this.masterGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      this.masterGain.gain.exponentialRampToValueAtTime(0.08, this.ctx.currentTime + 1.2);
      this.masterGain.connect(this.ctx.destination);

      // --- 1. Wood Fire Low Hearth Rumble & Draft ---
      const bufferSize = this.ctx.sampleRate * 2;
      const fireBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const fireData = fireBuffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        fireData[i] = (b0 + b1 + b2) * 0.14;
      }

      const fireSource = this.ctx.createBufferSource();
      fireSource.buffer = fireBuffer;
      fireSource.loop = true;

      const fireFilter = this.ctx.createBiquadFilter();
      fireFilter.type = 'lowpass';
      fireFilter.frequency.setValueAtTime(280, this.ctx.currentTime);

      fireSource.connect(fireFilter);
      fireFilter.connect(this.masterGain);
      fireSource.start();

      // --- 2. Ambient Low-Fi Room & Kitchen Murmur (Filtered Crowd Presence) ---
      const roomBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const roomData = roomBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        roomData[i] = (Math.random() * 2 - 1) * 0.04;
      }
      const roomSource = this.ctx.createBufferSource();
      roomSource.buffer = roomBuffer;
      roomSource.loop = true;

      // Bandpass centered at warm conversational vocal range (450Hz - 900Hz) with gentle gain
      const roomBandpass = this.ctx.createBiquadFilter();
      roomBandpass.type = 'bandpass';
      roomBandpass.frequency.setValueAtTime(520, this.ctx.currentTime);
      roomBandpass.Q.setValueAtTime(1.8, this.ctx.currentTime);

      const roomGain = this.ctx.createGain();
      roomGain.gain.setValueAtTime(0.025, this.ctx.currentTime); // gentle background bed

      roomSource.connect(roomBandpass);
      roomBandpass.connect(roomGain);
      roomGain.connect(this.masterGain);
      roomSource.start();

      // --- 3. Crackling Embers & Oak Pops ---
      this.crackleInterval = window.setInterval(() => {
        if (!this.ctx || !this.isPlaying || !this.masterGain) return;
        if (Math.random() > 0.4) {
          const osc = this.ctx.createOscillator();
          const crackleGain = this.ctx.createGain();
          const freq = 900 + Math.random() * 3200;
          osc.type = Math.random() > 0.5 ? 'triangle' : 'sawtooth';
          osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

          const dur = 0.007 + Math.random() * 0.018;
          const vol = 0.015 + Math.random() * 0.045;
          crackleGain.gain.setValueAtTime(vol, this.ctx.currentTime);
          crackleGain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + dur);

          osc.connect(crackleGain);
          crackleGain.connect(this.masterGain);
          osc.start();
          osc.stop(this.ctx.currentTime + dur);
        }
      }, 140);

      // --- 4. Occasional Delicate Glass/Ceramic Dinner Clink (Every ~5-12 seconds) ---
      this.clinkInterval = window.setInterval(() => {
        if (!this.ctx || !this.isPlaying || !this.masterGain) return;
        if (Math.random() > 0.65) {
          const chime = this.ctx.createOscillator();
          const chimeGain = this.ctx.createGain();
          chime.type = 'sine';
          chime.frequency.setValueAtTime(2400 + Math.random() * 800, this.ctx.currentTime);

          const chimeDur = 0.35;
          chimeGain.gain.setValueAtTime(0.008, this.ctx.currentTime);
          chimeGain.gain.exponentialRampToValueAtTime(0.00001, this.ctx.currentTime + chimeDur);

          chime.connect(chimeGain);
          chimeGain.connect(this.masterGain);
          chime.start();
          chime.stop(this.ctx.currentTime + chimeDur);
        }
      }, 3500);

      this.isPlaying = true;
      this.notify();
    } catch {
      this.isPlaying = false;
      this.notify();
    }
  }

  public stop() {
    if (this.crackleInterval) {
      clearInterval(this.crackleInterval);
      this.crackleInterval = null;
    }
    if (this.clinkInterval) {
      clearInterval(this.clinkInterval);
      this.clinkInterval = null;
    }
    if (this.ctx && this.masterGain) {
      try {
        // Soft fade out
        this.masterGain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.5);
        setTimeout(() => {
          this.ctx?.close();
          this.ctx = null;
        }, 550);
      } catch {
        this.ctx = null;
      }
    }
    this.isPlaying = false;
    this.notify();
  }
}

export const hearthAmbience = new HearthSoundscape();
