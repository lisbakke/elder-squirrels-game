// Soft chimes made on the fly, plus reading text aloud where the browser can.
import { store } from './store.js';

let ctx = null;
export function wake() {
  if (!ctx) {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (Audio) ctx = new Audio();
  }
  if (ctx?.state === 'suspended') ctx.resume().catch(() => {});
}

function note(freq, at = 0, length = 0.35, volume = 0.09, type = 'sine') {
  if (!store.settings.sound || !ctx) return;
  const t = ctx.currentTime + at;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(volume, t + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + length + 0.05);
}

export const sfx = {
  tap: () => note(520, 0, 0.09, 0.05, 'triangle'),
  good: () => { note(660, 0, 0.3); note(880, 0.09, 0.4); },
  soft: () => note(330, 0, 0.25, 0.05),
  purr: () => { for (let i = 0; i < 7; i++) note(88 + (i % 2) * 8, i * 0.07, 0.1, 0.07, 'triangle'); },
  win: () => [523, 659, 784, 1047].forEach((f, i) => note(f, i * 0.13, 0.7, 0.08)),
};

export const canSpeak = 'speechSynthesis' in window;
export function speak(text) {
  if (!canSpeak) return;
  speechSynthesis.cancel();
  const line = new SpeechSynthesisUtterance(text);
  line.rate = 0.9;
  speechSynthesis.speak(line);
}
export function hush() { if (canSpeak) speechSynthesis.cancel(); }
