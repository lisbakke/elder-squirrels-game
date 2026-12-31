// What it takes to hatch an egg. She warms one at a time and picks which; the others keep the warmth they have.
import { BABIES } from './roster.js';

// `need` is in flames. A keen player gets about 3.5 a game, so these are roughly 6, 20, 60 and 250 games.
export const RARITIES = [
  { id: 'common', name: 'Common', need: 20 },
  { id: 'rare', name: 'Rare', need: 70 },
  { id: 'epic', name: 'Epic', need: 210 },
  { id: 'legendary', name: 'Legendary', need: 900 },
];
export const rarity = (i) => RARITIES[BABIES[i].rarity];

// Flames for one game, by how it went and the level it was played at. Skill counts for more than speed.
const FLAMES = { tried: [1, 1, 1, 1], good: [1, 2, 2, 3], perfect: [2, 3, 4, 5] };
export const LEVELLESS = 3; // Dragon Chess finds its own level, so it always counts as the top one
export const flames = (how, level) => FLAMES[how][level];

// What perfect means in each game. The games themselves decide; this is how it is said.
export const PERFECT = {
  word: 'Guess a Fire Word in three tries, with no hint',
  trail: 'Finish a Treasure Trail with no hint',
  hoards: 'Sort Dragon Hoards with no mistake and no hint',
  fibs: 'Catch the fibber and the treasure on the first guess, with no hint',
  chess: 'Solve all five chess puzzles on the first try',
  books: 'Dry out a Drowned Book with no hint',
  runes: 'Open all three Rune Doors with no hint and no wrong push',
  sky: 'Fly a Sky Path with no hint',
};

// A Legendary egg also asks for perfect games, played at the Legendary level. Each asks for its own mix.
const QUESTS = [{ hoards: 5, word: 3, chess: 2 }, { trail: 5, fibs: 3, word: 2 }, { fibs: 5, hoards: 3, trail: 2 }, { word: 5, trail: 3, hoards: 2 }, { chess: 4, fibs: 3, hoards: 3 }];
export function questFor(i, list = BABIES) {
  if (list[i].rarity !== 3) return {};
  return list[i].quest ?? QUESTS[list.slice(0, i).filter((b) => b.rarity === 3).length % QUESTS.length];
}
// [{ game, need, done }] for one egg
export const feats = (i, store, list = BABIES) => Object.entries(questFor(i, list)).map(([game, need]) => ({ game, need, done: Math.min(need, store.quests[i]?.[game] ?? 0) }));

export const heat = (i, store) => store.heat[i] ?? 0;
export const flamesLeft = (i, store, list = BABIES) => Math.max(0, RARITIES[list[i].rarity].need - heat(i, store));
export const isReady = (i, store, list = BABIES) => i !== null && !flamesLeft(i, store, list) && feats(i, store, list).every((f) => f.done >= f.need);

// One finished game warms the egg in the nest. Says how many flames it got, and whether it was a feat for the quest.
// `worth` is for the long games in the locked places, which count as more than one.
export function warm(store, game, how, level, list = BABIES, worth = 1) {
  const i = store.egg, got = flames(how, level) * worth;
  if (i === null) return null;
  const quest = feats(i, store, list).find((f) => f.game === game);
  const feat = how === 'perfect' && level === 3 && !!quest && quest.done < quest.need;
  store.heat[i] = Math.min(RARITIES[list[i].rarity].need, heat(i, store) + got);
  if (feat) (store.quests[i] ??= {})[game] = quest.done + 1;
  return { got, how, feat };
}

// The eggs she can pick from: the next three of each kind, every Legendary one, and any that she has already begun to warm.
export const unhatched = (store, list = BABIES) => list.map((_, i) => i).filter((i) => !store.babies.some((b) => b.i === i));
export function offers(store, list = BABIES) {
  const left = unhatched(store, list);
  return RARITIES.map((r, k) => { const all = left.filter((i) => list[i].rarity === k); return { ...r, left: all.length, eggs: all.filter((i, n) => n < 3 || k === 3 || heat(i, store) || i === store.egg) }; }).filter((r) => r.left);
}

// ---------- who lives in the village ----------

export const VILLAGE = 8; // the rest rest in the cave. More than this is slow to draw on a phone
export function pickHome(babies, buddy, ride) {
  const first = (b) => (b.i === buddy ? 4 : b.i === ride ? 3 : b.stage);
  return babies.map((b, n) => [b, n]).sort(([a, n], [b, m]) => first(b) - first(a) || m - n).slice(0, VILLAGE).map(([b]) => b.i);
}

// Saves from when any three different games hatched the next egg in line. An egg she had begun stays
// about as close as it was, whatever kind it turned out to be: what is promised is kept.
export function carryOver(store, warmed) {
  const next = unhatched(store)[0] ?? null;
  Object.assign(store, { egg: null, heat: {}, quests: {}, eggsTold: !store.babies.length, home: pickHome(store.babies, store.buddy, store.ride) });
  if (next === null || (!warmed && store.babies.length)) return;
  store.egg = next;
  if (warmed) store.heat[next] = rarity(next).need - Math.max(0, 3 - warmed) * 3;
}
