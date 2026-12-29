// The sound of the village: acorn knocks, rustling leaves, chattering squirrels and birdsong,
// plus reading text aloud where the browser can.
import { store } from './store.js';
import * as V from './voices.js';

// How many recordings there are of each thing. Taking turns keeps them from sounding mechanical.
export const TAKES = { knock: 5, grass: 5, snow: 5, leaves: 3, bird: 4, crickets: 1, owl: 1, bubbles: 1 };
const PITCH = { hazel: 0.94, walnut: 0.82, maple: 1.1, biscuit: 1, gravy: 0.88, dumpling: 1.12, yuzu: 1, mochi: 0.88, clover: 1.12, truffle: 0.8 };

let ctx = null, effects, voices, village, timer = null;
let playing = false, speaking = false, warmth = 0;
const files = {}, takes = {}, last = {}, due = {};

const between = (lo, hi) => lo + Math.random() * (hi - lo);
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
  village = ctx.createGain();
  village.gain.value = 0;
  effects.connect(guard);
  village.connect(guard);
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
const knock = (volume = 0.4, at = 0, rate = between(0.94, 1.12)) => take('knock', { volume, at, rate });
const tune = (notes, gap, volume) => notes.forEach((f, i) => voice(V.wood, i * gap, f, volume / 1.45));

// Everything the games can ask for.
export const sfx = {
  tap: () => knock(0.38), // an acorn on a branch
  good: () => { knock(0.4); tune([784, 1047], 0.09, 0.17); voice(V.chitter, 0.2, between(0.95, 1.1), { notes: 4 }); },
  soft: () => { take('leaves', { volume: 0.22, rate: between(0.95, 1.1) }); voice(V.mumble, 0.08, between(0.95, 1.05)); },
  rustle: () => { take('leaves', { volume: 0.32 }); take('leaves', { volume: 0.24, at: 0.22, rate: 1.15 }); },
  purr: () => voice(V.purr),
  mrrp: () => voice(V.mrrp, 0, between(0.9, 1.15)),
  step: (snow) => take(snow ? 'snow' : 'grass', { volume: 0.13, rate: between(1.15, 1.35) }), // small feet
  // Acorns tumble down, a tune, and the whole tree cheers.
  win: () => {
    [0, 0.13, 0.23, 0.31, 0.37].forEach((at, i) => knock(0.42 - i * 0.05, at, 1 + i * 0.07));
    tune([523, 659, 784, 1047, 1319], 0.12, 0.17);
    voice(V.chitter, 0.62, 1, { notes: 7 });
    voice(V.chitter, 0.8, 1.22, { notes: 6, volume: 0.13 });
    voice(V.chitter, 1.12, 0.86, { notes: 6, volume: 0.13 });
  },
  bloom: () => { take('leaves', { volume: 0.14 }); tune([659, 784, 988, 1175], 0.11, 0.14); },
  yoohoo: () => { voice(V.hum, 0, 1.3); voice(V.hum, 0.6, 1.02); }, // Sage, calling from across the village
  greet: (id, kind) => {
    const p = PITCH[id] ?? 1;
    if (kind === 'owl') take('owl', { volume: 0.2 });
    else voice({ squirrel: V.hello, tomcat: V.purr, capybara: V.capybara, fox: V.yip, tortoise: V.hum }[kind] ?? V.snuffle, 0, p);
  },
};

// ---------- the village around you ----------

// Quieter while there is thinking to do, and nearly gone while somebody is reading aloud.
function settle() {
  if (!ctx) return;
  const level = !around() ? 0 : speaking ? 0.12 : playing ? 0.35 : 1;
  village.gain.setTargetAtTime(level, ctx.currentTime, 0.4);
  effects.gain.setTargetAtTime(store.settings.sound ? 1 : 0, ctx.currentTime, 0.02);
}
export function setPlaying(yes) { playing = yes; settle(); }
export function soundChanged() { if (store.settings.sound) wake(); settle(); }
export function nearSpring(distance) { warmth = Math.max(0, 1 - distance / 8); }

// A soft wind that swells and fades.
function breeze() {
  const air = V.noise(ctx), low = ctx.createBiquadFilter(), high = ctx.createBiquadFilter(), g = ctx.createGain();
  low.type = 'lowpass'; low.frequency.value = 650;
  high.type = 'highpass'; high.frequency.value = 180;
  g.gain.value = 0.022;
  for (const [speed, amount, what] of [[0.07, 0.012, g.gain], [0.043, 220, low.frequency]]) {
    const swell = ctx.createOscillator(), depth = ctx.createGain();
    swell.frequency.value = speed;
    depth.gain.value = amount;
    swell.connect(depth).connect(what);
    swell.start();
  }
  air.connect(low).connect(high).connect(g).connect(village);
  air.start();
}

// Once a second, see whether it is time for somebody to pipe up.
function stir() {
  if (!around() || ctx.state !== 'running') return;
  const now = ctx.currentTime, hour = new Date().getHours(), night = hour < 5 || hour >= 20;
  const every = (what, first, lo, hi, make) => {
    due[what] ??= now + first;
    if (now < due[what]) return;
    due[what] = now + between(lo, hi);
    make();
  };
  const far = (name, volume, rate = 1) => take(name, { volume, rate, into: village });
  if (night) {
    every('crickets', 0, 10.4, 10.6, () => far('crickets', 0.045));
    every('owl', 14, 35, 70, () => far('owl', 0.09));
  } else {
    every('bird', 1, 6, 14, () => far('bird', between(0.06, 0.13), between(0.94, 1.06)));
  }
  every('leaves', 6, 12, 26, () => far('leaves', between(0.04, 0.08), 0.85));
  every('squirrel', 10, 22, 45, () => V.chitter(ctx, village, now + 0.05, between(0.85, 1.2), { notes: 4 + Math.floor(Math.random() * 5), volume: 0.045, lift: 0.01 }));
  if (warmth > 0.05) every('bubbles', 0, 3.7, 3.9, () => far('bubbles', 0.16 * warmth));
}

// ---------- reading aloud ----------

export const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;
let line = null;
export function speak(text) {
  if (!canSpeak) return;
  speechSynthesis.cancel();
  const mine = line = new SpeechSynthesisUtterance(text);
  line.rate = 0.9;
  line.onend = line.onerror = () => { if (line === mine) { speaking = false; settle(); } };
  speaking = true;
  settle();
  speechSynthesis.speak(line);
}
export function hush() { if (canSpeak) speechSynthesis.cancel(); speaking = false; settle(); }
