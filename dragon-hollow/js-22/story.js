// Which part of the story comes next. The words are in data/tale.js, and main.js shows them.
import { NAME, PAGES, GREAT, MURMURS } from './data/tale.js';
import { rarity, heat } from './eggs.js';

export const freshStory = () => ({ told: [], games: 0, guessed: false }); // `games` finished since Hazel began it
const has = (store, key) => store.story.told.includes(key);

// Every part has a key, kept once she has heard it. The great dragons who have told what they remember, in the order she heard them:
export const heard = (store) => store.story.told.filter((k) => k.startsWith('great')).map((k) => +k.slice(5));
export const letters = (store) => heard(store).map((i) => GREAT[i].letter);
export const finished = (store) => has(store, 'end');

// The next part, or null. `soon` is only what cannot wait for the end of a game: Hazel's opening, a great dragon that has just hatched, and the ending.
export function nextPart(store, soon = false) {
  if (!store.flowers) return null; // one game first, for somebody new
  if (!has(store, 'start')) return { key: 'start' };
  const awake = store.babies.find((b) => GREAT[b.i] && !has(store, 'great' + b.i));
  if (awake) return { key: 'great' + awake.i, i: awake.i };
  if (heard(store).length === Object.keys(GREAT).length && !finished(store)) return { key: 'end' };
  if (soon) return null;
  const i = store.egg;
  if (i !== null && GREAT[i]) {
    const n = MURMURS.findIndex((m, k) => heat(i, store) >= m * rarity(i).need && !has(store, `hum${i}-${k}`));
    if (n >= 0) return { key: `hum${i}-${n}`, i, n };
  }
  const n = PAGES.findIndex((p, k) => store.story.games >= p.after && !has(store, 'page' + k));
  return n >= 0 && !finished(store) ? { key: 'page' + n, n } : null;
}

export const isName = (text) => text.toUpperCase().replace(/[^A-Z]/g, '') === NAME;
// She can have a go at the name once she has half of its letters.
export const canGuess = (store) => letters(store).length >= 3 && !store.story.guessed && !finished(store);
