// Web Audio API synthetic sound effects — no external MP3 files required

let audioCtx = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      audioCtx = new AudioCtx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone({ freq, endFreq, duration = 0.12, type = 'sine', volume = 0.18, delay = 0 }) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq) {
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
  }

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playClick(isMuted = false) {
  if (isMuted) return;
  playTone({ freq: 520, endFreq: 740, duration: 0.08, type: 'sine', volume: 0.14 });
}

export function playCorrect(isMuted = false) {
  if (isMuted) return;
  const notes = [523.25, 659.25, 783.99]; // C5, E5, G5
  notes.forEach((freq, idx) => {
    playTone({
      freq,
      duration: 0.18,
      type: 'triangle',
      volume: 0.2,
      delay: idx * 0.09,
    });
  });
}

export function playGentleNudge(isMuted = false) {
  if (isMuted) return;
  // Soft, warm two-note nudge (never a harsh buzzer)
  playTone({ freq: 330, endFreq: 294, duration: 0.14, type: 'sine', volume: 0.12, delay: 0 });
}

export function playFanfare(isMuted = false) {
  if (isMuted) return;
  const melody = [
    { freq: 523.25, delay: 0, duration: 0.14 },     // C5
    { freq: 659.25, delay: 0.12, duration: 0.14 },  // E5
    { freq: 783.99, delay: 0.24, duration: 0.14 },  // G5
    { freq: 1046.5, delay: 0.38, duration: 0.45 },  // C6
  ];
  melody.forEach((n) => {
    playTone({
      freq: n.freq,
      duration: n.duration,
      type: 'triangle',
      volume: 0.2,
      delay: n.delay,
    });
  });
  // Warm harmony on final note
  playTone({ freq: 659.25, duration: 0.45, type: 'sine', volume: 0.12, delay: 0.38 });
  playTone({ freq: 783.99, duration: 0.45, type: 'sine', volume: 0.12, delay: 0.38 });
}

export function playBubblePop(isMuted = false) {
  if (isMuted) return;
  playTone({ freq: 380, endFreq: 860, duration: 0.12, type: 'sine', volume: 0.15 });
}

export function playBreathChime(isMuted = false) {
  if (isMuted) return;
  playTone({ freq: 440, endFreq: 523.25, duration: 0.45, type: 'sine', volume: 0.12 });
}

