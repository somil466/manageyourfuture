/**
 * Procedural 7-Second Welcome Song Fanfare
 * Synthesized purely in Web Audio API with zero external audio assets.
 * Duration: Exactly 7 seconds with gentle fade-out.
 */

let activeWelcomeAudioCtx: AudioContext | null = null;
let welcomeTimer: any = null;

export const play7SecondWelcomeSong = (onProgress?: (secondsLeft: number) => void): (() => void) => {
  try {
    // Stop any existing playback
    if (activeWelcomeAudioCtx) {
      activeWelcomeAudioCtx.close();
      activeWelcomeAudioCtx = null;
    }
    if (welcomeTimer) {
      clearInterval(welcomeTimer);
      welcomeTimer = null;
    }

    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return () => {};

    const ctx = new AudioContextClass();
    activeWelcomeAudioCtx = ctx;
    const now = ctx.currentTime;
    const TOTAL_DURATION = 7.0;

    // Master Compressor & Gain
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.7, now);
    masterGain.gain.setValueAtTime(0.7, now + 5.6);
    masterGain.gain.exponentialRampToValueAtTime(0.0001, now + TOTAL_DURATION);

    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-18, now);
    compressor.knee.setValueAtTime(30, now);
    compressor.ratio.setValueAtTime(8, now);
    compressor.attack.setValueAtTime(0.003, now);
    compressor.release.setValueAtTime(0.25, now);

    masterGain.connect(compressor);
    compressor.connect(ctx.destination);

    // Simple Reverb Simulation using Feedback Delay
    const delay = ctx.createDelay();
    delay.delayTime.setValueAtTime(0.28, now);
    const feedback = ctx.createGain();
    feedback.gain.setValueAtTime(0.35, now);
    const delayFilter = ctx.createBiquadFilter();
    delayFilter.type = 'lowpass';
    delayFilter.frequency.setValueAtTime(3200, now);

    delay.connect(feedback);
    feedback.connect(delayFilter);
    delayFilter.connect(delay);
    delay.connect(masterGain);

    // Helper to play a soft warm pad note
    const playPadNote = (freq: number, startTime: number, duration: number, volume: number = 0.12) => {
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const noteGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc1.type = 'sine';
      osc2.type = 'triangle';
      osc1.frequency.setValueAtTime(freq, now + startTime);
      osc2.frequency.setValueAtTime(freq * 1.003, now + startTime); // subtle detune warmth

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(800, now + startTime);
      filter.frequency.linearRampToValueAtTime(2400, now + startTime + duration * 0.4);
      filter.frequency.exponentialRampToValueAtTime(600, now + startTime + duration);

      noteGain.gain.setValueAtTime(0.0001, now + startTime);
      noteGain.gain.linearRampToValueAtTime(volume, now + startTime + 0.3);
      noteGain.gain.setValueAtTime(volume, now + startTime + duration - 0.5);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + startTime + duration);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(noteGain);
      noteGain.connect(masterGain);
      noteGain.connect(delay);

      osc1.start(now + startTime);
      osc2.start(now + startTime);
      osc1.stop(now + startTime + duration);
      osc2.stop(now + startTime + duration);
    };

    // Helper to play a sparkling glass/bell chime
    const playChime = (freq: number, startTime: number, duration: number = 1.2, volume: number = 0.15) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + startTime);

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(freq, now + startTime);
      filter.Q.setValueAtTime(5, now + startTime);

      gain.gain.setValueAtTime(0.0001, now + startTime);
      gain.gain.linearRampToValueAtTime(volume, now + startTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + startTime + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(masterGain);
      gain.connect(delay);

      osc.start(now + startTime);
      osc.stop(now + startTime + duration);
    };

    // Harmonic Chord Progression across the 7 seconds:
    // 0.0s - 2.2s: C Major 9 (C3, G3, E4, B4, D5)
    playPadNote(130.81, 0.0, 3.0, 0.14); // C3
    playPadNote(196.00, 0.0, 3.0, 0.10); // G3
    playPadNote(329.63, 0.1, 2.9, 0.08); // E4
    playPadNote(493.88, 0.2, 2.8, 0.06); // B4

    // Sparkling Chime Arpeggio Intro (0.0s - 1.8s)
    const introArp = [
      { f: 523.25, t: 0.05 }, // C5
      { f: 659.25, t: 0.35 }, // E5
      { f: 783.99, t: 0.65 }, // G5
      { f: 987.77, t: 0.95 }, // B5
      { f: 1046.50, t: 1.25 }, // C6
      { f: 1318.51, t: 1.55 }, // E6
    ];
    introArp.forEach(note => playChime(note.f, note.t, 1.4, 0.12));

    // 2.2s - 4.5s: F Major Add9 -> G Sus4 (F3, C4, A4, G5)
    playPadNote(174.61, 2.2, 2.8, 0.15); // F3
    playPadNote(261.63, 2.2, 2.8, 0.10); // C4
    playPadNote(440.00, 2.3, 2.7, 0.08); // A4
    playPadNote(783.99, 2.4, 2.6, 0.06); // G5

    // Melodic Song Chimes Phrase (2.2s - 4.2s)
    const melodyChimes = [
      { f: 1567.98, t: 2.2 }, // G6
      { f: 1318.51, t: 2.6 }, // E6
      { f: 1174.66, t: 3.0 }, // D6
      { f: 1046.50, t: 3.4 }, // C6
      { f: 1318.51, t: 3.8 }, // E6
      { f: 1567.98, t: 4.2 }, // G6
    ];
    melodyChimes.forEach(note => playChime(note.f, note.t, 1.2, 0.14));

    // 4.5s - 7.0s: Grand Cmaj7 / Resolving Fanfare (C3, G3, C4, E4, G4, B4, C5)
    playPadNote(130.81, 4.5, 2.5, 0.18); // Low C3
    playPadNote(261.63, 4.5, 2.5, 0.12); // C4
    playPadNote(329.63, 4.6, 2.4, 0.10); // E4
    playPadNote(392.00, 4.6, 2.4, 0.10); // G4
    playPadNote(523.25, 4.7, 2.3, 0.08); // C5

    // Grand Finale Chimes (4.5s - 5.8s)
    const finaleChimes = [
      { f: 1046.50, t: 4.5 }, // C6
      { f: 1318.51, t: 4.8 }, // E6
      { f: 1567.98, t: 5.1 }, // G6
      { f: 2093.00, t: 5.4 }, // High C7
    ];
    finaleChimes.forEach(note => playChime(note.f, note.t, 1.6, 0.16));

    // Progress counter for UI notification (7 seconds countdown)
    let elapsed = 0;
    if (onProgress) onProgress(7);

    welcomeTimer = setInterval(() => {
      elapsed += 1;
      const left = Math.max(0, 7 - elapsed);
      if (onProgress) onProgress(left);
      if (left <= 0) {
        clearInterval(welcomeTimer);
        welcomeTimer = null;
      }
    }, 1000);

    // Auto-cleanup at 7.0s
    setTimeout(() => {
      if (activeWelcomeAudioCtx && activeWelcomeAudioCtx.state === 'running') {
        activeWelcomeAudioCtx.close().catch(() => {});
        activeWelcomeAudioCtx = null;
      }
    }, TOTAL_DURATION * 1000);

    return () => {
      if (activeWelcomeAudioCtx) {
        activeWelcomeAudioCtx.close().catch(() => {});
        activeWelcomeAudioCtx = null;
      }
      if (welcomeTimer) {
        clearInterval(welcomeTimer);
        welcomeTimer = null;
      }
    };
  } catch (e) {
    console.warn('Welcome audio error:', e);
    return () => {};
  }
};
