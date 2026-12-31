// Dragon voices, flames and crystals, made from scratch. Each one takes an audio context,
// somewhere to play into, a start time and a pitch (1 is usual), and returns when it ends.
import { noise } from './voices.js';

export const between = (lo, hi) => lo + Math.random() * (hi - lo);
const filter = (ctx, type, freq, q = 0.7) => { const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q; return f; };

// One word of dragon: a throaty note that slides through its points, with a gravelly rattle.
// `points` are pitches in Hz, evenly spread. The mouth opens in the middle and closes again.
export function growl(ctx, out, t, points, { len = 0.4, volume = 0.2, rattle = 28, rough = 0.5, mouth = 900, smoke = 0.2 } = {}) {
  const end = t + len, throat = ctx.createGain(), g = ctx.createGain(), open = filter(ctx, 'lowpass', mouth, 1.4), nose = filter(ctx, 'peaking', mouth * 1.5, 1.2);
  nose.gain.value = 7;
  open.frequency.setValueAtTime(mouth * 0.7, t);
  open.frequency.linearRampToValueAtTime(mouth * 2.2, t + len * 0.45);
  open.frequency.linearRampToValueAtTime(mouth * 0.8, end);
  for (const [times, type, level] of [[1, 'sawtooth', 0.7], [1.007, 'sawtooth', 0.4], [0.5, 'triangle', 0.5]]) {
    const o = ctx.createOscillator(), v = ctx.createGain();
    o.type = type;
    v.gain.value = level;
    points.forEach((f, i) => { const at = t + (len * i) / Math.max(1, points.length - 1); if (i) o.frequency.exponentialRampToValueAtTime(f * times, at); else o.frequency.setValueAtTime(f * times, at); });
    o.connect(v).connect(throat);
    o.start(t); o.stop(end + 0.15);
  }
  throat.gain.value = 1 - rough / 2;
  const wave = ctx.createOscillator(), depth = ctx.createGain();
  wave.type = 'triangle';
  wave.frequency.setValueAtTime(rattle * 1.15, t);
  wave.frequency.linearRampToValueAtTime(rattle * 0.85, end);
  depth.gain.value = rough / 2;
  wave.connect(depth).connect(throat.gain);
  wave.start(t); wave.stop(end + 0.15);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(volume, t + Math.min(0.06, len * 0.25));
  g.gain.setValueAtTime(volume, t + len * 0.6);
  g.gain.linearRampToValueAtTime(0, end);
  throat.connect(nose).connect(open).connect(g).connect(out);
  if (smoke) puff(ctx, out, t, { len: len * 0.9, volume: volume * smoke, from: mouth, to: mouth * 1.6 });
  return end;
}

// Air through a dragon: a soft smoke puff, or a proper whoosh of flame when it is longer.
export function puff(ctx, out, t, { len = 0.35, volume = 0.2, from = 500, to = 1400, rise = 0.25, q = 0.8 } = {}) {
  const air = noise(ctx), f = filter(ctx, 'bandpass', from, q), g = ctx.createGain();
  f.frequency.setValueAtTime(from, t);
  f.frequency.exponentialRampToValueAtTime(to, t + len * 0.4);
  f.frequency.exponentialRampToValueAtTime(from * 0.7, t + len);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(volume, t + len * rise);
  g.gain.linearRampToValueAtTime(0, t + len);
  air.connect(f).connect(g).connect(out);
  air.start(t, Math.random() * 2); air.stop(t + len + 0.05);
  return t + len;
}
export function flame(ctx, out, t, len = 0.9, volume = 0.5) {
  puff(ctx, out, t, { len, volume, from: 320, to: 1500, rise: 0.2, q: 0.6 });
  return puff(ctx, out, t + 0.03, { len: len * 0.8, volume: volume * 0.35, from: 1800, to: 4200, rise: 0.3 });
}

// A crystal, tapped. The upper notes ring glassily and die first.
export function crystal(ctx, out, t, freq, volume = 0.15, ring = 0.7) {
  for (const [times, len, vol] of [[1, ring, 1], [2.76, ring * 0.35, 0.28], [5.4, ring * 0.12, 0.12]]) {
    if (freq * times > 12000) continue;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.value = freq * times;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(volume * vol, t + 0.004);
    g.gain.setTargetAtTime(0, t + 0.004, len / 5);
    o.connect(g).connect(out);
    o.start(t); o.stop(t + len * 1.6);
  }
  return t + 0.1;
}
// An ember popping: the sound under every letter. Short and low, so it never tires the ear.
export function ember(ctx, out, t, pitch = 1, volume = 0.2) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.frequency.setValueAtTime(720 * pitch, t);
  o.frequency.exponentialRampToValueAtTime(390 * pitch, t + 0.045);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(volume, t + 0.003);
  g.gain.setTargetAtTime(0, t + 0.008, 0.018);
  o.connect(g).connect(out);
  o.start(t); o.stop(t + 0.15);
  return puff(ctx, out, t, { len: 0.035, volume: volume * 0.7, from: 2200, to: 3200, rise: 0.1 });
}

// ---------- who says what ----------

const word = (points, how) => (ctx, out, t, p) => growl(ctx, out, t, points.map((f) => f * p), how);

// A baby dragon trying out its roar: "peep... rrawr!"
export function baby(ctx, out, t, pitch = 1, volume = 0.16) {
  t = growl(ctx, out, t, [560 * pitch, 880 * pitch, 760 * pitch], { len: 0.13, volume, rattle: 40, rough: 0.2, mouth: 1700, smoke: 0.1 }) + 0.07;
  return growl(ctx, out, t, [430 * pitch, 700 * pitch, 620 * pitch, 390 * pitch], { len: 0.34, volume, rattle: 34, rough: 0.55, mouth: 1500 });
}
// "Hrrm?" A puzzled dragon, and a puff of smoke. Kind, never a buzzer.
export function puzzled(ctx, out, t, pitch = 1, volume = 0.18) {
  const end = growl(ctx, out, t, [190 * pitch, 165 * pitch, 235 * pitch], { len: 0.42, volume, rattle: 24, rough: 0.45, mouth: 620 });
  puff(ctx, out, end - 0.04, { len: 0.4, volume: 0.22, from: 420, to: 900 });
  return end + 0.36;
}

// Every host has a voice of its own.
export const HELLO = {
  // Ember: bright and quick, and a little flame gets out at the end.
  ember: (ctx, out, t) => {
    t = word([260, 420, 330], { len: 0.2, rattle: 34, mouth: 1200 })(ctx, out, t, 1) + 0.05;
    t = word([300, 520, 470, 300], { len: 0.42, rattle: 32, mouth: 1300 })(ctx, out, t, 1);
    return flame(ctx, out, t - 0.05, 0.6, 0.36);
  },
  // Moss: old, slow and rumbly.
  moss: (ctx, out, t) => {
    t = word([170, 215, 180], { len: 0.55, volume: 0.24, rattle: 19, rough: 0.65, mouth: 720 })(ctx, out, t, 1) + 0.1;
    return word([195, 170, 140], { len: 0.7, volume: 0.22, rattle: 17, rough: 0.65, mouth: 640 })(ctx, out, t, 1);
  },
  // Opal: smooth and grand, with her crystals ringing along.
  opal: (ctx, out, t) => {
    [1175, 1480, 1760].forEach((f, i) => crystal(ctx, out, t + 0.1 + i * 0.13, f, 0.07, 1));
    t = word([330, 440, 415], { len: 0.34, volume: 0.14, rattle: 26, rough: 0.2, mouth: 1300, smoke: 0.08 })(ctx, out, t, 1) + 0.03;
    return word([415, 590, 495, 370], { len: 0.6, volume: 0.14, rattle: 24, rough: 0.2, mouth: 1400, smoke: 0.08 })(ctx, out, t, 1);
  },
  // Rook: a castle guard, in three even, solemn words.
  rook: (ctx, out, t) => {
    for (const f of [205, 205, 275]) t = word([f, f * 1.08, f * 0.94], { len: f > 250 ? 0.46 : 0.22, volume: 0.21, rattle: 23, rough: 0.4, mouth: 880, smoke: 0.12 })(ctx, out, t, 1) + 0.07;
    return t;
  },
  // Fable: a detective with a theory. "Hmm... hmm-hmm?"
  fable: (ctx, out, t) => {
    t = word([230, 205], { len: 0.4, rattle: 22, rough: 0.3, mouth: 600, smoke: 0.08 })(ctx, out, t, 1) + 0.14;
    t = word([225, 240], { len: 0.17, rattle: 22, rough: 0.3, mouth: 700, smoke: 0.08 })(ctx, out, t, 1) + 0.04;
    return word([250, 270, 400], { len: 0.42, rattle: 24, rough: 0.3, mouth: 850, smoke: 0.08 })(ctx, out, t, 1);
  },
  // The rivals. Grudge: a boiler clearing its throat, then steam.
  grudge: (ctx, out, t) => {
    t = word([110, 150, 95], { len: 0.8, volume: 0.28, rattle: 14, rough: 0.8, mouth: 520 })(ctx, out, t, 1) + 0.05;
    return puff(ctx, out, t, { len: 0.7, volume: 0.22, from: 1800, to: 4200, rise: 0.08 });
  },
  // Vesper: a whisper that sinks, with a few small bells.
  vesper: (ctx, out, t) => {
    [1760, 1319, 988].forEach((f, i) => crystal(ctx, out, t + i * 0.2, f, 0.05, 1.4));
    return word([420, 360, 250], { len: 0.9, volume: 0.13, rattle: 22, rough: 0.15, mouth: 1100, smoke: 0.5 })(ctx, out, t, 1);
  },
  // Jinx: a giggle that climbs, and bells.
  jinx: (ctx, out, t) => {
    for (let i = 0; i < 4; i++) { crystal(ctx, out, t, 1568 + i * 260, 0.06, 0.4); t = word([420 + i * 60, 560 + i * 70], { len: 0.11, volume: 0.16, rattle: 36, rough: 0.3, mouth: 1700, smoke: 0 })(ctx, out, t, 1) + 0.04; }
    return word([700, 480, 820], { len: 0.35, volume: 0.15, rattle: 34, rough: 0.3, mouth: 1700, smoke: 0 })(ctx, out, t, 1);
  },
  // Captain Brine: "Arrr!", from under water.
  brine: (ctx, out, t) => {
    for (let i = 0; i < 3; i++) puff(ctx, out, t + i * 0.12, { len: 0.12, volume: 0.2, from: 300 + i * 120, to: 700 + i * 160, q: 4 });
    return word([150, 260, 235, 165], { len: 1.0, volume: 0.25, rattle: 12, rough: 0.7, mouth: 700 })(ctx, out, t + 0.25, 1);
  },
};
// Anybody new says a plain, friendly "rrawr", pitched by name so that no two are quite alike.
export function hello(id) {
  return HELLO[id] ?? ((ctx, out, t) => {
    const p = 0.85 + ([...id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 997, 7) / 997) * 0.4;
    return word([240, 400, 340, 230], { len: 0.5, rattle: 28, mouth: 1000 })(ctx, out, t, p);
  });
}
