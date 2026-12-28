// Calm ambient sound, made live in the browser with the Web Audio API.
//
// Why generated, not an audio file: there is nothing to license, nothing to download, it works offline,
// and it never has to loop with an audible seam. The sound is original: a slow, soft chord pad that drifts
// through four chords, with a gentle bell note now and then, through a low-pass filter and a soft reverb.
//
// It is quiet by design (the loudest it can get is a low background level), starts and stops with a fade,
// and only runs after the student turns it on (browsers do not allow sound before a click or tap).

// Four chords, each 5 notes (Hz). C -> Am -> F -> G, a warm, familiar and unhurried loop.
const CHORDS: number[][] = [
  [130.81, 196.0, 261.63, 329.63, 493.88], // C  (C3 G3 C4 E4 B4)
  [110.0, 164.81, 261.63, 329.63, 440.0], //  Am (A2 E3 C4 E4 A4)
  [87.31, 174.61, 261.63, 349.23, 440.0], //  F  (F2 F3 C4 F4 A4)
  [98.0, 196.0, 293.66, 392.0, 493.88], //    G  (G2 G3 D4 G4 B4)
];
const BELLS = [523.25, 587.33, 659.25, 783.99, 880.0]; // C major pentatonic, so any note sounds fine over any chord

const CHORD_SECONDS = 20; // how long each chord lasts
const GLIDE = 3.5; // seconds: how softly one chord melts into the next (a time constant)
const FADE_IN = 3; // seconds
const FADE_OUT = 1.4; // seconds
const MAX_LEVEL = 0.25; // loudest master level, reached only with the volume slider at 100%

const rand = (min: number, max: number) => min + Math.random() * (max - min);

/** A soft, long reverb tail made from fading stereo noise. */
function makeReverbImpulse(ctx: AudioContext, seconds = 3.4, decay = 2.6): AudioBuffer {
  const rate = ctx.sampleRate;
  const length = Math.floor(rate * seconds);
  const buffer = ctx.createBuffer(2, length, rate);
  for (let ch = 0; ch < 2; ch++) {
    const data = buffer.getChannelData(ch);
    for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay);
  }
  return buffer;
}

export class AmbientSound {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private bellBus: GainNode | null = null;
  private slots: OscillatorNode[][] = []; // for each of the 5 notes, two slightly detuned oscillators
  private chordTimer: number | null = null;
  private bellTimer: number | null = null;
  private suspendTimer: number | null = null;
  private chordIndex = 0;
  private running = false;
  private paused = false; // true while the tab is hidden

  get isRunning() {
    return this.running;
  }

  /** Starts (or resumes) the sound. Must be called from a click or tap. Throws if the browser can't play audio. */
  async start(volume: number): Promise<void> {
    if (this.running) return;
    const Ctor: typeof AudioContext | undefined =
      window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) throw new Error("Web Audio is not supported in this browser");

    if (!this.ctx) this.build(new Ctor());
    const ctx = this.ctx as AudioContext;
    if (this.suspendTimer !== null) {
      window.clearTimeout(this.suspendTimer);
      this.suspendTimer = null;
    }
    await ctx.resume();

    this.running = true;
    this.paused = false;
    this.fadeTo(volume * MAX_LEVEL, FADE_IN);
    this.scheduleChords();
    this.scheduleBells();
  }

  /** Fades out, then frees the processor. The sound graph is kept so starting again is instant. */
  stop(): void {
    if (!this.running) return;
    this.running = false;
    this.clearTimers();
    this.fadeTo(0, FADE_OUT);
    this.suspendTimer = window.setTimeout(() => {
      this.suspendTimer = null;
      if (!this.running) void this.ctx?.suspend();
    }, FADE_OUT * 1000 + 150);
  }

  /** Changes the volume (0 to 1) smoothly while playing. */
  setVolume(volume: number): void {
    if (!this.running || !this.ctx || !this.master) return;
    this.master.gain.setTargetAtTime(volume * MAX_LEVEL, this.ctx.currentTime, 0.15);
  }

  /** Pauses while the tab is hidden, so it never plays in the background of another tab. */
  pause(): void {
    if (!this.running || this.paused) return;
    this.paused = true;
    void this.ctx?.suspend();
  }

  resume(): void {
    if (!this.running || !this.paused) return;
    this.paused = false;
    void this.ctx?.resume();
  }

  /** Releases everything. Call when the app unmounts. */
  destroy(): void {
    this.running = false;
    this.clearTimers();
    if (this.suspendTimer !== null) window.clearTimeout(this.suspendTimer);
    for (const pair of this.slots) for (const osc of pair) {
      try {
        osc.stop();
      } catch {
        // already stopped
      }
    }
    void this.ctx?.close();
    this.ctx = null;
    this.master = null;
    this.bellBus = null;
    this.slots = [];
  }

  // ---- building the sound ----

  private build(ctx: AudioContext) {
    this.ctx = ctx;

    const master = ctx.createGain();
    master.gain.value = 0; // silent until faded in
    master.connect(ctx.destination);
    this.master = master;

    // Soft reverb, mixed in quietly.
    const reverb = ctx.createConvolver();
    reverb.buffer = makeReverbImpulse(ctx);
    const wet = ctx.createGain();
    wet.gain.value = 0.55;
    reverb.connect(wet).connect(master);

    // Warm the pad: cut the brighter overtones.
    const warm = ctx.createBiquadFilter();
    warm.type = "lowpass";
    warm.frequency.value = 900;
    warm.Q.value = 0.3;
    const dry = ctx.createGain();
    dry.gain.value = 0.8;
    warm.connect(dry).connect(master);
    warm.connect(reverb);

    // Bells share one bus so they also reach the reverb.
    const bellBus = ctx.createGain();
    bellBus.gain.value = 1;
    bellBus.connect(master);
    bellBus.connect(reverb);
    this.bellBus = bellBus;

    // The pad: 5 notes, each made of two sine waves a few cents apart (a gentle shimmer),
    // whose loudness drifts slowly up and down at its own pace so the chord seems to breathe.
    CHORDS[0].forEach((freq, i) => {
      const voice = ctx.createGain();
      voice.gain.value = 0.1;
      voice.connect(warm);

      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.05 + i * 0.017;
      const lfoDepth = ctx.createGain();
      lfoDepth.gain.value = 0.04;
      lfo.connect(lfoDepth).connect(voice.gain);
      lfo.start();

      const pair = [-5, 5].map((cents) => {
        const osc = ctx.createOscillator();
        osc.type = "sine";
        osc.frequency.value = freq;
        osc.detune.value = cents;
        osc.connect(voice);
        osc.start();
        return osc;
      });
      this.slots.push(pair);
    });
  }

  private fadeTo(level: number, seconds: number) {
    if (!this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    const gain = this.master.gain;
    gain.cancelScheduledValues(now);
    gain.setValueAtTime(gain.value, now);
    gain.linearRampToValueAtTime(level, now + seconds);
  }

  private scheduleChords() {
    const next = () => {
      this.chordTimer = window.setTimeout(() => {
        if (!this.running) return;
        this.chordIndex = (this.chordIndex + 1) % CHORDS.length;
        this.glideTo(CHORDS[this.chordIndex]);
        next();
      }, CHORD_SECONDS * 1000);
    };
    // Resume on the chord we stopped on.
    this.glideTo(CHORDS[this.chordIndex]);
    next();
  }

  private glideTo(notes: number[]) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    notes.forEach((freq, i) => {
      for (const osc of this.slots[i]) osc.frequency.setTargetAtTime(freq, now, GLIDE);
    });
  }

  private scheduleBells() {
    const next = () => {
      this.bellTimer = window.setTimeout(() => {
        if (!this.running) return;
        if (!this.paused && Math.random() < 0.8) this.ringBell();
        next();
      }, rand(8, 16) * 1000);
    };
    next();
  }

  /** One soft, high note that rings out slowly. */
  private ringBell() {
    if (!this.ctx || !this.bellBus) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.value = BELLS[Math.floor(Math.random() * BELLS.length)];
    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(0.07, t + 0.04);
    env.gain.exponentialRampToValueAtTime(0.0001, t + 4.5);
    osc.connect(env).connect(this.bellBus);
    osc.start(t);
    osc.stop(t + 4.6);
  }

  private clearTimers() {
    if (this.chordTimer !== null) window.clearTimeout(this.chordTimer);
    if (this.bellTimer !== null) window.clearTimeout(this.bellTimer);
    this.chordTimer = null;
    this.bellTimer = null;
  }
}
