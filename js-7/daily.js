// The daily goal: any three different games. Whichever they are, each brings a golden acorn.
import { mod, dayNumber } from './util.js';

export const GOAL = 3;

// The yellow button goes through this list, three games a day, so neighbors here are different in kind.
export const ROTATION = ['crossword', 'heist', 'cats', 'names', 'secretword', 'acorns', 'remember', 'sudoku', 'cafe', 'blossom', 'map', 'pairs', 'gossip', 'blind'];

// Before any game counted, each day had three fixed slots. Saves from then name the slots.
const SLOTS = { memory: ['acorns', 'pairs'], attention: ['cats'], words: ['crossword', 'sudoku', 'secretword', 'blossom'] };
const inSlot = (name, day) => SLOTS[name][mod(day, SLOTS[name].length)];

export const played = (store, day) => [...new Set((store.days[day] ?? []).map((x) => (x in SLOTS ? inSlot(x, day) : x)))];

// The next game to suggest, or null once the goal is met.
export function suggestion(store, day) {
  const done = played(store, day);
  if (done.length >= GOAL) return null;
  const from = day * GOAL + done.length;
  for (let i = 0; ; i++) {
    const id = ROTATION[mod(from + i, ROTATION.length)];
    if (!done.includes(id)) return id;
  }
}

// From five in the evening Sage calls, until the day has a page in the diary.
// A page from the small hours is about the day before, so it does not count for this one.
export const sageCalls = (pages, now = new Date()) => now.getHours() >= 17
  && !pages.some((p) => p.day === dayNumber(now) && new Date(p.rev).getHours() >= 5);

// Counts a finished game, with its flowers, and the day's new sight on the third.
// False if this game already counted today, or the goal was met before.
export function count(store, day, id) {
  const done = played(store, day);
  if (done.length >= GOAL || done.includes(id)) return false;
  store.days[day] = [...done, id];
  store.flowers++;
  if (store.days[day].length === GOAL) store.landmarks++;
  return true;
}

// Games with a fixed list walk through it in order, so nothing repeats until the list runs out.
// The first turn follows on from the last one the old daily slots dealt.
export function nextTurn(store, day, id) {
  const slot = Object.values(SLOTS).find((list) => list.includes(id));
  store.turns ??= {};
  return (store.turns[id] = (store.turns[id] ?? Math.floor(day / (slot?.length ?? 1))) + 1);
}

// Where an unfinished game is kept. Some were saved under the day they were dealt.
export const progressKey = (store, id) => Object.keys(store.progress).find((k) => /^\d+:/.test(k) && k.endsWith(`:${id}`)) ?? `free:${id}`;
