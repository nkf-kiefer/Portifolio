/**
 * Sons sintéticos estilo 8-bit — sem samples oficiais.
 * Tudo passa por um master gain para permitir fade-out na transição.
 */

let ctx: AudioContext | null = null;
let masterGain: GainNode | null = null;

/**
 * Fecha o AudioContext e zera estado — use no início de cada intro (F5 / remount)
 * para não reutilizar master gain em 0 ou contexto suspenso de execução anterior.
 */
export function disposePlatformAudio(): void {
  stopIntroAmbientMusic();
  try {
    const c = ctx;
    if (c && c.state !== "closed") {
      void c.close();
    }
  } catch {
    /* ignore */
  }
  ctx = null;
  masterGain = null;
}

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) ctx = new AudioContext();
  return ctx;
}

/** Destino único: master → speakers (para fade global). */
function getMasterOut(c: AudioContext): GainNode {
  if (!masterGain || masterGain.context !== c) {
    masterGain = c.createGain();
    masterGain.gain.value = 1;
    masterGain.connect(c.destination);
  }
  return masterGain;
}

export function resumePlatformAudio(): void {
  const c = getCtx();
  if (c?.state === "suspended") c.resume().catch(() => {});
}

/** Reduz o volume de todo o áudio da intro até silêncio (SFX + música ambiente). */
export function fadeOutPlatformAudio(durationSec = 1.25): void {
  stopIntroAmbientMusic();
  const c = getCtx();
  if (!c) return;
  const out = getMasterOut(c);
  const now = c.currentTime;
  const g = out.gain.value;
  out.gain.cancelScheduledValues(now);
  out.gain.setValueAtTime(g, now);
  out.gain.linearRampToValueAtTime(0.0001, now + durationSec);
}

function beep(
  freq: number,
  start: number,
  dur: number,
  type: OscillatorType = "square",
  gain = 0.07,
) {
  const c = getCtx();
  if (!c) return;
  const t0 = c.currentTime + start;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(gain, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  osc.connect(g);
  g.connect(getMasterOut(c));
  osc.start(t0);
  osc.stop(t0 + dur + 0.04);
}

/** Pulo curto ascendente. */
export function playJumpSound(): void {
  resumePlatformAudio();
  const c = getCtx();
  if (!c) return;
  const t0 = c.currentTime;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = "square";
  osc.frequency.setValueAtTime(180, t0);
  osc.frequency.exponentialRampToValueAtTime(420, t0 + 0.08);
  g.gain.setValueAtTime(0.06, t0);
  g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.1);
  osc.connect(g);
  g.connect(getMasterOut(c));
  osc.start(t0);
  osc.stop(t0 + 0.12);
}

/** Moeda — dois tons rápidos. */
export function playCoinSound(): void {
  resumePlatformAudio();
  beep(988, 0, 0.04, "square", 0.055);
  beep(1318, 0.05, 0.06, "square", 0.05);
}

/** Bloco / bump. */
export function playBumpSound(): void {
  resumePlatformAudio();
  beep(220, 0, 0.06, "triangle", 0.08);
}

/** Power-up / brilho. */
export function playPowerUpSound(): void {
  resumePlatformAudio();
  beep(392, 0, 0.08, "square", 0.05);
  beep(523, 0.08, 0.1, "square", 0.055);
  beep(659, 0.18, 0.12, "square", 0.045);
}

/** Fase concluída — arpejo ascendente. */
export function playLevelCompleteSound(): void {
  resumePlatformAudio();
  beep(523, 0, 0.1, "square", 0.05);
  beep(659, 0.1, 0.1, "square", 0.05);
  beep(784, 0.2, 0.12, "square", 0.045);
  beep(1046, 0.32, 0.2, "square", 0.04);
}

let musicIntervalId: ReturnType<typeof setInterval> | null = null;
let bassOsc: OscillatorNode | null = null;
let bassGainNode: GainNode | null = null;

/** Loop ambiente bem baixo (bass + arpejos) — “música” da intro. */
export function startIntroAmbientMusic(): void {
  const c = getCtx();
  if (!c) return;
  resumePlatformAudio();
  stopIntroAmbientMusic();

  bassOsc = c.createOscillator();
  bassGainNode = c.createGain();
  bassOsc.type = "triangle";
  bassOsc.frequency.value = 65.41;
  bassGainNode.gain.value = 0.026;
  bassOsc.connect(bassGainNode);
  bassGainNode.connect(getMasterOut(c));
  bassOsc.start();

  const pent = [261.63, 293.66, 329.63, 392.0, 440.0];
  let step = 0;
  musicIntervalId = setInterval(() => {
    const note = pent[step % pent.length];
    step++;
    beep(note, 0, 0.14, "square", 0.018);
  }, 720);
}

export function stopIntroAmbientMusic(): void {
  if (musicIntervalId != null) {
    clearInterval(musicIntervalId);
    musicIntervalId = null;
  }
  if (bassOsc) {
    try {
      bassOsc.stop();
    } catch {
      /* already stopped */
    }
    bassOsc.disconnect();
    bassOsc = null;
  }
  if (bassGainNode) {
    bassGainNode.disconnect();
    bassGainNode = null;
  }
}
