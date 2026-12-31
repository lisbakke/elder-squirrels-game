// Everything Dragon Hollow remembers, in this browser, under its own name.
// Elder Squirrels can live on the same site, so its saves must never be read or touched here.
import { raise, repace, PACE } from './growing.js';
import { carryOver } from './eggs.js';
import { countPerfects, PLACES } from './places.js';
import { freshStory } from './story.js';
import { START } from './chess-logic.js';
import { noBattle } from './battle.js';

const KEY = 'dragon-hollow-test:v1';
const fresh = () => ({
  level: 3,       // 0 Hatchling, 1 Flyer, 2 Fire-breather, 3 Legendary
  coat: 'sky',    // the player's own dragon
  buddy: null,    // the dragon that comes along and grows, by its `i`
  ride: null,     // the full-grown dragon she flies on instead, by its `i`
  rideTold: false, // has she heard that full-grown dragons can be ridden?
  played: {},     // game id -> puzzles already played
  progress: {},   // game id -> the puzzle in hand, so leaving never loses anything
  egg: 0,         // the egg in the nest, by its `i`, or null until she picks one
  heat: {},       // egg -> flames so far. An egg she leaves for another keeps its warmth
  quests: {},     // Legendary egg -> { game id: perfect games so far }
  eggsTold: true, // has she heard about rare eggs and the cave?
  home: [],       // the dragons that live in the village, by `i`. The rest are in the cave
  powers: {},     // full-grown dragon -> the day it last used its power (see powers.js)
  powersTold: false, // has she heard about powers?
  helper: null,   // the full-grown dragon she last took along to a game, by its `i`
  babies: [],     // { i, name, games, stage }, in hatching order (see growing.js)
  flowers: 0,
  caught: 0,      // fibbing dragons found out
  perfects: {},   // game id -> perfect games ever, for the deeds that open the locked places
  opened: [],     // the locked places that have opened, by id (see places.js)
  placesTold: PLACES.length, // how many of the locked places she has been told about, in order
  chess: { rating: START, solved: 0, seen: [], met: {} }, // how good she is getting, the puzzles she has had, and how often she met each idea
  battle: noBattle(), // the rival who is here, the battle under way, and the trophies (see battle.js)
  story: freshStory(), // how much of the hollow's story she has heard (see story.js)
  settings: { sound: true, ambience: true },
});

let saved = null;
try { saved = JSON.parse(localStorage.getItem(KEY)); } catch { /* start fresh */ }
export const store = { ...fresh(), ...saved, settings: { ...fresh().settings, ...saved?.settings }, story: { ...freshStory(), ...saved?.story }, battle: { ...noBattle(), ...saved?.battle } };
// The first chess puzzles started too high for a beginner, and did not explain themselves.
if (!store.chess.met) Object.assign(store.chess, { rating: Math.min(store.chess.rating, START + 60), met: {} });
// Somebody whose dragons hatched before they could grow deserves to be told.
export const growingIsNews = store.babies.some((b) => b.games === undefined);
store.babies = raise(store.babies, saved?.warm?.length ?? 0);
if (saved && saved.pace !== PACE) store.babies = repace(store.babies);
store.pace = PACE;
if (saved && !saved.heat) carryOver(store, saved.warm?.length ?? 0);
delete store.warm;
if (saved && !saved.perfects) Object.assign(store, { perfects: countPerfects(saved.quests), placesTold: saved.met ? 0 : PLACES.length });
if (saved?.placesTold === true) store.placesTold = 1; // from when there was only one
if (saved?.placesTold === false) store.placesTold = 0;
export function save() {
  try { localStorage.setItem(KEY, JSON.stringify(store)); } catch { /* play on without saving */ }
}

// The next puzzle: a new one at the chosen level if there is one, then a new one at any level.
// A game with `more` makes its own new ones once the ready-made ones at this level are gone, so it never runs out.
export function deal({ id, puzzles, more }, level) {
  const open = () => { const played = new Set(store.played[id] ?? []); return puzzles.filter((p) => !played.has(p.key)); };
  if (more) return open().find((p) => p.level === level) ?? more(level, store.played[id] ?? []);
  let left = open();
  if (!left.length) { store.played[id] = []; left = puzzles; }
  const near = Math.min(...left.map((p) => Math.abs(p.level - level)));
  return left.find((p) => Math.abs(p.level - level) === near);
}
