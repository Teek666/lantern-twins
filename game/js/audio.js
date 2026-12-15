// Tiny WebAudio synth cues — no audio files. Created lazily on first tap
// so browsers allow it; every cue is a short oscillator envelope.
let ctx = null;
let muted = false;

export function setMuted(m) { muted = m; }
export function isMuted() { return muted; }

function ac() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const a = ac();
  if (!a || muted) return;
  const t = a.currentTime + at;
  const osc = a.createOscillator();
  const g = a.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(gain, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(a.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

export const sfx = {
  found() { tone(880, 0, 0.16); tone(1318, 0.09, 0.24); },
  wrong() { tone(196, 0, 0.2, 'triangle', 0.14); tone(147, 0.05, 0.24, 'triangle', 0.12); },
  hint() { tone(1568, 0, 0.14, 'sine', 0.1); tone(2093, 0.1, 0.2, 'sine', 0.08); },
  complete() { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.13, 0.34, 'sine', 0.15)); },
  win() { [523, 659, 784, 1047, 784, 1047, 1318].forEach((f, i) => tone(f, i * 0.15, 0.4, 'sine', 0.15)); },
  tap() { tone(660, 0, 0.07, 'sine', 0.06); },
};
