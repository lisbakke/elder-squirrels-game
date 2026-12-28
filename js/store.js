// Everything the game remembers lives in this browser, under one key (see keepsafe.js).
// Storage can be missing or refuse to write, so the game also runs without it.
import { clamp } from './util.js';
import { recall, put } from './keepsafe.js';

const KEY = 'elder-squirrels:v1';
const START = 3;

const fresh = () => ({
  days: {},      // day number -> list of finished daily slots
  levels: {},    // game id -> difficulty, 0 to 6
  progress: {},  // unfinished puzzles, so leaving never loses anything
  flowers: 0,    // one patch per finished daily puzzle
  landmarks: 0,  // one new sight per finished day
  freePlays: 0,
  settings: { sound: true, challenge: 0 },
});

let data = fresh();
const saved = recall(KEY);
if (saved && typeof saved === 'object') data = { ...fresh(), ...saved, settings: { ...fresh().settings, ...saved.settings } };

// Puzzles were retuned to be much harder. Lift earlier saves to the new starting point, once.
if ((data.tuned ?? 1) < 2) {
  for (const id of Object.keys(data.levels)) data.levels[id] = Math.max(data.levels[id], START);
  // Half-finished easy puzzles would come back easy, so deal those afresh.
  data.progress = {};
  data.tuned = 2;
}

for (const id of ['jigsaw', 'trios']) delete data.progress[`free:${id}`]; // games that are no longer here

export const store = data;

export function save() {
  put(KEY, data); // if it does not take, play on
}

export function levelFor(id, start = START) {
  const base = data.levels[id] ?? start;
  return clamp(Math.floor(base) + data.settings.challenge, 0, 6);
}

// Difficulty drifts gently: help used brings it down, a smooth solve brings it up,
// and a flawless one skips ahead so nobody is stuck on easy puzzles.
export function recordResult(id, { hints = 0, slips = 0 }, start = START) {
  const trouble = hints + slips / 3;
  const step = trouble === 0 ? 1 : trouble < 1 ? 0.5 : trouble < 3 ? 0 : -0.5;
  data.levels[id] = clamp((data.levels[id] ?? start) + step, 0, 6);
}

export function tooEasy(id) {
  data.levels[id] = clamp((data.levels[id] ?? START) + 1, 0, 6);
  save();
}

export function keepProgress(key, state) {
  data.progress[key] = state;
  save();
}

export function dropOldProgress(day) {
  for (const key of Object.keys(data.progress)) {
    if (/^\d+:/.test(key) && parseInt(key, 10) < day) delete data.progress[key];
  }
}
