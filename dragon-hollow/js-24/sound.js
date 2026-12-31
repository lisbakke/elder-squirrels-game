// The sound of the hollow: popping embers, ringing crystals, wingbeats and roars.
// It takes the place of the village's sound.js and answers to the same names, so any game can use it.
import { store } from './store.js';
import { chitter, hello as squirrelHello, noise } from './voices.js';
import * as R from './roars.js';

// How many recordings there are of each thing. Taking turns keeps them from sounding mechanical.
export const TAKES = { roar: 3, growl: 2, wing: 1, fire: 1, coins: 2, crack: 2, drip: 1, match: 1, crickets: 1, bubbles: 1 };
const { between } = R;
const SCALE = [523, 587, 659, 784, 880, 1047, 1175, 1319, 1568, 1760]; // no two of these ever clash

let ctx = null, effects, voices, hollow, cave, timer = null;
let playing = false, warmth = 0, lastWing = -1;
const files = {}, takes = {}, last = {}, due = {};

const on = () => !!ctx && store.settings.sound;
const around = () => on() && store.settings.ambience !== false;

// Fetching can start at once, but decoding needs the context, which needs a tap.
if (typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext)) {
  for (const [name, n] of Object.entries(TAKES)) {
    for (let i = 1; i <= n; i++) {
      const id = n > 1 ? `${name}-${i}` : name;
      files[id] = fetch(`sounds/${id}.mp3`).then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).catch(() => null);
    }
  }
}

function build() {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;
  ctx = new Audio();
  const guard = ctx.createDynamicsCompressor(); // keeps a pile-up of sounds from getting loud
  guard.threshold.value = -12;
  guard.ratio.value = 6;
  guard.connect(ctx.destination);
  effects = ctx.createGain();
  voices = ctx.createGain();
  voices.gain.value = 1.45;
  voices.connect(effects);
  hollow = ctx.createGain();
  hollow.gain.value = 0;
  effects.connect(guard);
  hollow.connect(guard);
  // Whatever is played into the cave comes back as a few soft, fading echoes.
  cave = ctx.createGain();
  const wait = ctx.createDelay(1), again = ctx.createGain(), dull = ctx.createBiquadFilter(), wet = ctx.createGain();
  wait.delayTime.value = 0.29;
  again.gain.value = 0.42;
  dull.type = 'lowpass'; dull.frequency.value = 1500;
  wet.gain.value = 0.5;
  cave.connect(hollow);
  cave.connect(wait).connect(dull).connect(wet).connect(hollow);
  dull.connect(again).connect(wait);
  for (const [id, file] of Object.entries(files)) {
    file.then((data) => data && new Promise((done, fail) => ctx.decodeAudioData(data, done, fail)))
      .then((sound) => { if (sound) takes[id] = sound; }).catch(() => {});
  }
  breeze();
}

// Phones only allow sound after a tap, and pause it after a call or a locked screen, so this runs on every tap.
export function wake() {
  if (!store.settings.sound || document.hidden) return;
  if (!ctx) build();
  if (!ctx) return;
  if (ctx.state !== 'running') ctx.resume()?.catch?.(() => {});
  timer ??= setInterval(stir, 1000);
  settle();
}

function rest() {
  clearInterval(timer);
  timer = null;
  if (ctx?.state === 'running') ctx.suspend().catch(() => {});
}

if (typeof document !== 'undefined') {
  for (const what of ['pointerup', 'keydown']) addEventListener(what, wake, { capture: true, passive: true });
  document.addEventListener('visibilitychange', () => { if (document.hidden) rest(); else if (ctx) wake(); });
}

function take(name, { volume = 0.4, rate = 1, at = 0, into = effects } = {}) {
  if (!on()) return;
  let i = 1;
  if (TAKES[name] > 1) do i = 1 + Math.floor(Math.random() * TAKES[name]); while (i === last[name]);
  last[name] = i;
  const sound = takes[TAKES[name] > 1 ? `${name}-${i}` : name];
  if (!sound) return;
  const s = ctx.createBufferSource(), g = ctx.createGain();
  s.buffer = sound;
  s.playbackRate.value = rate;
  g.gain.value = volume;
  s.connect(g).connect(into);
  s.start(ctx.currentTime + at);
}

const voice = (make, at = 0, ...rest) => { if (on()) make(ctx, voices, ctx.currentTime + 0.01 + at, ...rest); };
const ring = (notes, { at = 0, gap = 0.08, volume = 0.11, len = 0.8 } = {}) => notes.forEach((f, i) => voice(R.crystal, at + i * gap, f, volume, len));

// Everything the games can ask for.
export const sfx = {
  // An ember pops. Given a number, a crystal rings instead, one step higher each time.
  tap: (step) => { if (step > 0) ring([SCALE[Math.min(step, SCALE.length) - 1]], { volume: 0.12, len: 0.4 }); else voice(R.ember, 0, between(0.94, 1.08)); },
  good: () => { ring([784, 1047, 1568]); voice(R.baby, 0.24, between(0.95, 1.12), 0.12); },
  soft: () => voice(R.puzzled, 0, between(0.95, 1.08)),
  rustle: () => { take('wing', { volume: 0.4 }); take('wing', { volume: 0.3, at: 0.2, rate: 1.15 }); },
  coins: () => { take('coins', { volume: 0.55, rate: between(0.94, 1.06) }); take('coins', { volume: 0.4, at: 0.16, rate: between(0.94, 1.06) }); },
  flame: () => { take('match', { volume: 0.22 }); voice(R.flame, 0.05, 0.95, 0.4); take('fire', { volume: 0.16, at: 0.15 }); },
  spark: () => { take('match', { volume: 0.2, rate: 1.2 }); ring([1319, 1760], { at: 0.06, gap: 0.07, volume: 0.08 }); },
  gold: () => { ring([659, 784, 988, 1319, 1568, 1976], { gap: 0.07, volume: 0.1, len: 1.2 }); take('coins', { volume: 0.55, at: 0.3 }); take('coins', { volume: 0.4, at: 0.5 }); },
  pat: () => { voice(R.baby, 0, between(1, 1.25)); ring([1568, 2093], { at: 0.5, volume: 0.06 }); },
  wing: () => { if (!on() || ctx.currentTime - lastWing < 0.4) return; lastWing = ctx.currentTime; take('wing', { volume: 0.2, rate: between(0.92, 1.04) }); },
  // Out of guesses: a big, sleepy dragon sigh.
  sigh: () => { voice(R.growl, 0, [250, 215, 150], { len: 0.8, volume: 0.17, rattle: 20, mouth: 620 }); voice(R.puff, 0.6, { len: 0.8, volume: 0.25, from: 380, to: 800 }); },
  // The whole hollow roars, somebody breathes fire, and the treasure rings.
  win: () => {
    ring([523, 659, 784, 1047, 1319, 1568], { at: 0.3, gap: 0.1, volume: 0.12, len: 1.1 });
    take('roar', { volume: 0.5, at: 0.35, rate: between(1.25, 1.4) });
    voice(R.flame, 0.75, 1.1, 0.3);
    voice(R.baby, 1.15, 1, 0.11);
    voice(R.baby, 1.4, 1.25, 0.08);
    take('coins', { volume: 0.4, at: 1 });
  },
  // Something very heavy hits something very solid.
  stomp: () => { voice(R.puff, 0, { len: 0.5, volume: 0.6, from: 90, to: 240, rise: 0.05 }); take('crack', { volume: 0.5, rate: 0.55 }); },
  // A wet page turns, and the drops fall back into the pond.
  page: () => { take('wing', { volume: 0.22, rate: 1.7 }); [0.1, 0.28, 0.42].forEach((at, i) => take('drip', { volume: 0.4 - i * 0.09, at, rate: 1 + i * 0.22 })); ring([1047, 1319], { at: 0.15, volume: 0.08 }); },
  // Saying hello at one of the locked places.
  place: (id) => {
    if (id === 'sky') { take('wing', { volume: 0.3, rate: 0.7 }); ring([880, 1175, 1480, 1760], { at: 0.2, gap: 0.14, volume: 0.06, len: 1.8 }); return; }
    if (id === 'vault') { take('growl', { volume: 0.3, rate: 0.6 }); ring([392, 587, 880], { at: 0.3, gap: 0.16, volume: 0.07, len: 1.6 }); return; }
    take('drip', { volume: 0.5, rate: 0.8 }); take('bubbles', { volume: 0.12 }); ring([1175, 1568], { at: 0.2, volume: 0.06, len: 1.2 }); },
  // Something that has been shut for a hundred winters is not shut anymore.
  opens: () => { take('growl', { volume: 0.4, rate: 0.55 }); take('bubbles', { volume: 0.5, at: 0.5 }); take('growl', { volume: 0.35, rate: 0.45, at: 1.5 }); take('crack', { volume: 0.4, rate: 0.6, at: 1 }); ring([392, 523, 659, 784, 1047, 1319, 1568, 2093], { at: 1.6, gap: 0.3, volume: 0.1, len: 1.6 }); },
  crack: () => { take('crack', { volume: 0.7 }); take('crack', { volume: 0.45, at: 0.45, rate: 1.15 }); },
  // The shell falls open, and there is a very first roar.
  hatch: () => {
    take('crack', { volume: 0.8 }); take('crack', { volume: 0.6, at: 0.12, rate: 0.85 });
    ring([784, 988, 1175, 1568, 1976, 2349], { at: 0.15, gap: 0.09, volume: 0.09, len: 1.3 });
    voice(R.baby, 0.8, 1.1, 0.2);
    voice(R.puff, 1.35, { len: 0.3, volume: 0.2, from: 900, to: 1800 });
  },
  // Crystals climb, wings beat, and the voice that comes out is deeper than it was.
  grow: (stage) => {
    ring([523, 659, 784, 1047, 1319, 1568], { gap: 0.18, volume: 0.09, len: 1 });
    take('wing', { volume: 0.4, at: 1.3 }); take('wing', { volume: 0.4, at: 1.65, rate: 0.9 });
    if (stage < 2) voice(R.baby, 1.9, 0.68, 0.2);
    else { take('roar', { volume: 0.5, at: 1.8, rate: 1.15 }); voice(R.flame, 2.1, 0.9, 0.35); }
  },
  greet: (id, kind, stage = 0) => {
    const own = ((+id.slice(4) * 5) % 9) * 0.05;
    if (id.startsWith('baby') && stage < 2) return voice(R.baby, 0, (stage ? 0.62 : 0.88) + own);
    if (kind !== 'dragon') return voice(squirrelHello, 0, id === 'walnut' ? 0.82 : 0.94);
    voice(R.hello(id));
    take('growl', { volume: 0.16, rate: { moss: 0.9, ember: 1.35, opal: 1.45 }[id] ?? 1.2 }); // a real throat under the made-up one
  },
};

// ---------- the hollow around you ----------

// Quieter while there is thinking to do.
function settle() {
  if (!ctx) return;
  hollow.gain.setTargetAtTime(!around() ? 0 : playing ? 0.35 : 1, ctx.currentTime, 0.4);
  effects.gain.setTargetAtTime(store.settings.sound ? 1 : 0, ctx.currentTime, 0.02);
}
export function setPlaying(yes) { playing = yes; settle(); }
export function soundChanged() { if (store.settings.sound) wake(); settle(); }
export function nearSpring(distance) { warmth = Math.max(0, 1 - distance / 9); } // here the spring is lava

// A warm wind across the mouth of a cave.
function breeze() {
  const air = noise(ctx), hum = ctx.createBiquadFilter(), g = ctx.createGain();
  hum.type = 'bandpass'; hum.frequency.value = 380; hum.Q.value = 1.1;
  g.gain.value = 0.06;
  for (const [speed, amount, what] of [[0.06, 0.022, g.gain], [0.037, 150, hum.frequency]]) {
    const swell = ctx.createOscillator(), depth = ctx.createGain();
    swell.frequency.value = speed;
    depth.gain.value = amount;
    swell.connect(depth).connect(what);
    swell.start();
  }
  air.connect(hum).connect(g).connect(hollow);
  air.start();
}

// Once a second, see whether it is time for something to happen.
function stir() {
  if (!around() || ctx.state !== 'running') return;
  const now = ctx.currentTime, hour = new Date().getHours(), night = hour < 5 || hour >= 20;
  const every = (what, first, lo, hi, make) => {
    due[what] ??= now + first;
    if (now < due[what]) return;
    due[what] = now + between(lo, hi);
    make();
  };
  if (night) every('crickets', 0, 10.4, 10.6, () => take('crickets', { volume: 0.04, into: hollow }));
  // Crystals, stirred by the wind.
  every('crystals', 3, 9, 20, () => {
    const from = Math.floor(Math.random() * 6);
    for (let i = 0, t = now + 0.05; i < 2 + Math.random() * 3; i++, t += between(0.18, 0.5)) R.crystal(ctx, cave, t, SCALE[from + Math.floor(Math.random() * 5)], between(0.02, 0.045), 1.6);
  });
  every('drip', 7, 11, 26, () => take('drip', { volume: 0.09, rate: between(0.85, 1.25), into: cave }));
  // Somebody flies over, and sometimes calls.
  every('flyby', 12, 26, 50, () => {
    for (let i = 0; i < 5; i++) take('wing', { volume: 0.05 * Math.sin(((i + 1) / 6) * Math.PI), rate: 0.8, at: i * 0.5, into: cave });
    if (Math.random() < 0.6) take('roar', { volume: 0.045, rate: between(1.05, 1.3), at: 1, into: cave });
  });
  if (store.babies.length) every('babies', 9, 18, 38, () => R.baby(ctx, hollow, now + 0.05, between(0.95, 1.35), 0.03));
  every('squirrel', 20, 50, 95, () => chitter(ctx, hollow, now + 0.05, between(0.85, 1), { notes: 4, volume: 0.03, lift: 0.01 })); // Hazel and Walnut
  if (warmth > 0.05) {
    every('lava', 0, 5, 5.2, () => take('bubbles', { volume: 0.2 * warmth, rate: 0.62, into: hollow }));
    every('fire', 0, 2.3, 2.5, () => take('fire', { volume: 0.16 * warmth, into: hollow }));
  }
}
