/**
 * Moteur d'effets sonores 100 % procédural basé sur la Web Audio API.
 * Fonctionne hors-ligne, sans aucun fichier audio externe, et reste
 * totalement silencieux/sûr dans les environnements Node / Vitest.
 */

const SOUND_STORAGE_KEY = 'maroc-virtuallab-sound';

let memorySoundEnabled = true;
let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;

  const AudioCtxCtor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

  if (!AudioCtxCtor) return null;

  try {
    if (!sharedAudioCtx || sharedAudioCtx.state === 'closed') {
      sharedAudioCtx = new AudioCtxCtor();
    }
    if (sharedAudioCtx.state === 'suspended') {
      void sharedAudioCtx.resume().catch(() => {
        // Ignoré si bloqué par la politique autoplay du navigateur
      });
    }
    return sharedAudioCtx;
  } catch {
    return null;
  }
}

export function isSoundEnabled(): boolean {
  if (typeof window === 'undefined') return memorySoundEnabled;
  try {
    const raw = window.localStorage.getItem(SOUND_STORAGE_KEY);
    if (raw === 'off') {
      memorySoundEnabled = false;
      return false;
    }
    if (raw === 'on') {
      memorySoundEnabled = true;
      return true;
    }
    return memorySoundEnabled;
  } catch {
    return memorySoundEnabled;
  }
}

export function setSoundEnabled(enabled: boolean): void {
  memorySoundEnabled = enabled;
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SOUND_STORAGE_KEY, enabled ? 'on' : 'off');
  } catch {
    // Ignoré en navigation privée / stockage restreint
  }
}

interface ToneOptions {
  freqStart: number;
  freqEnd?: number;
  durationSec: number;
  delaySec?: number;
  type?: OscillatorType;
  peakGain?: number;
}

function playTone(ctx: AudioContext, opts: ToneOptions): void {
  const {
    freqStart,
    freqEnd,
    durationSec,
    delaySec = 0,
    type = 'sine',
    peakGain = 0.09,
  } = opts;

  const now = ctx.currentTime + delaySec;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freqStart, now);
  if (freqEnd !== undefined && freqEnd !== freqStart) {
    osc.frequency.exponentialRampToValueAtTime(freqEnd, now + durationSec);
  }

  const attack = Math.min(0.008, durationSec * 0.25);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(peakGain, now + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + durationSec + 0.01);
}

function runIfReady(fn: (ctx: AudioContext) => void): void {
  if (!isSoundEnabled()) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    fn(ctx);
  } catch {
    // Sécurité silencieuse si l'AudioContext échoue
  }
}

/** Clic doux court (600 Hz, 35 ms). */
export function playClick(): void {
  runIfReady((ctx) => {
    playTone(ctx, {
      freqStart: 600,
      freqEnd: 540,
      durationSec: 0.035,
      type: 'sine',
      peakGain: 0.07,
    });
  });
}

/** Bip cristallin de capture de mesure (880 → 1175 Hz, 80 ms). */
export function playMeasure(): void {
  runIfReady((ctx) => {
    playTone(ctx, {
      freqStart: 880,
      freqEnd: 1175,
      durationSec: 0.08,
      type: 'sine',
      peakGain: 0.09,
    });
  });
}

/** Double note ascendante joyeuse (C5 → E5). */
export function playSuccess(): void {
  runIfReady((ctx) => {
    playTone(ctx, {
      freqStart: 523.25, // C5
      durationSec: 0.11,
      delaySec: 0,
      type: 'triangle',
      peakGain: 0.1,
    });
    playTone(ctx, {
      freqStart: 659.25, // E5
      durationSec: 0.18,
      delaySec: 0.09,
      type: 'triangle',
      peakGain: 0.11,
    });
  });
}

/** Note grave douce d'erreur (220 Hz). */
export function playError(): void {
  runIfReady((ctx) => {
    playTone(ctx, {
      freqStart: 220, // A3
      freqEnd: 196,
      durationSec: 0.18,
      type: 'triangle',
      peakGain: 0.1,
    });
  });
}

/** Accord arpégé joyeux de victoire (C5–E5–G5–C6). */
export function playVictory(): void {
  runIfReady((ctx) => {
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
    notes.forEach((freq, idx) => {
      playTone(ctx, {
        freqStart: freq,
        durationSec: idx === notes.length - 1 ? 0.32 : 0.14,
        delaySec: idx * 0.08,
        type: 'triangle',
        peakGain: 0.1,
      });
    });
  });
}
