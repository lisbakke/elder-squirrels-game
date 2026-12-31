// The test version starts far along: grown dragons, open places, and one Legendary egg about to hatch.
// This runs before the game reads its save. Nothing here is part of the real game (see tools/build-dragons-test.sh).
import { BABIES } from './roster.js';
import { GROWS_AT, PACE, newborn } from './growing.js';
import { questFor, rarity } from './eggs.js';

export const KEY = 'dragon-hollow-test:v1';
export const id = (name) => BABIES.findIndex((b) => b.name === name);
const LEFT = ['Folio', 'Clover', 'Domino']; // eggs still to hatch, so there are some to pick from
const LITTLE = 'Pip';                       // one game away from full grown

export const nearly = (i) => ({ egg: i, heat: { [i]: rarity(i).need - 1 }, quests: { [i]: questFor(i) } });

export function seed() {
  const babies = BABIES.map((b, i) => ({ ...newborn(i, b.name), games: GROWS_AT[1], stage: 2 })).filter((b) => !LEFT.includes(BABIES[b.i].name));
  Object.assign(babies.find((b) => b.i === id(LITTLE)), { games: GROWS_AT[1] - 1, stage: 1 });
  return {
    pace: PACE, babies, ...nearly(id('Folio')),
    buddy: id(LITTLE), ride: id('Solstice'), rideTold: true, powersTold: true, eggsTold: true, met: true,
    home: ['Pip', 'Nocturne', 'Tempest', 'Majesty', 'Frost'].map(id),
    flowers: 40, perfects: { word: 1, trail: 1, hoards: 1, fibs: 1, chess: 1 }, opened: ['library', 'vault', 'sky'],
    // The Story book is full except for the last great dragon, whose chapter and the ending come when Folio hatches.
    story: { told: ['start', ...[0, 1, 2, 3, 4, 5].map((n) => 'page' + n), ...['Solstice', 'Nocturne', 'Evermist', 'Oldwood', 'Tempest'].map((n) => 'great' + id(n)), ...[0, 1, 2].map((n) => `hum${id('Folio')}-${n}`)], games: 60, guessed: false },
  };
}

if (typeof localStorage !== 'undefined') try { if (!localStorage.getItem(KEY)) localStorage.setItem(KEY, JSON.stringify(seed())); } catch { /* no saves here */ }
