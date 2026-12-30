// Tiny optional Web Audio API 8-bit sound synthesizer.
// Enabled by default; AudioContext initializes lazily on the first user gesture.

let audioCtx: AudioContext | null = null;
let sfxEnabled = true;

export function setSfxEnabled(next: boolean): void {
  sfxEnabled = next;
  if (next && !audioCtx && typeof window !== 'undefined') {
    const AudioCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioCtor) {
      audioCtx = new AudioCtor();
    }
  }
  if (next && audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
}

export function isSfxEnabled(): boolean {
  return sfxEnabled;
}

function playTone(freq: number, endFreq: number, durationMs: number, type: OscillatorType, gainPeak = 0.045): void {
  if (!sfxEnabled || typeof window === 'undefined') return;
  try {
    if (!audioCtx) {
      const AudioCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtor) return;
      audioCtx = new AudioCtor();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + durationMs / 1000);

    gain.gain.setValueAtTime(gainPeak, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + durationMs / 1000);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + durationMs / 1000 + 0.01);
  } catch {
    // Ignore audio errors on restricted browsers
  }
}

export function playBlip(): void {
  playTone(520, 620, 42, 'square', 0.025);
}

export function playSelect(): void {
  playTone(440, 660, 65, 'square', 0.035);
}

export function playConfirm(): void {
  playTone(523.25, 783.99, 85, 'triangle', 0.05);
}
