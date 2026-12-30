// Everything Dragon Hollow remembers, in this browser, under its own name.
// Elder Squirrels can live on the same site, so its saves must never be read or touched here.
const KEY = 'dragon-hollow:v1';
const fresh = () => ({
  level: 3,       // 0 Hatchling, 1 Flyer, 2 Fire-breather, 3 Legendary
  coat: 'sky',    // the player's own dragon
  played: {},     // game id -> puzzles already played
  progress: {},   // game id -> the puzzle in hand, so leaving never loses anything
  warm: [],       // games finished for the egg in the nest
  babies: [],     // { i, name }, in hatching order
  flowers: 0,
  caught: 0,      // fibbing dragons found out
  settings: { sound: true, ambience: true },
});

let saved = null;
try { saved = JSON.parse(localStorage.getItem(KEY)); } catch { /* start fresh */ }
export const store = { ...fresh(), ...saved, settings: { ...fresh().settings, ...saved?.settings } };
export function save() {
  try { localStorage.setItem(KEY, JSON.stringify(store)); } catch { /* play on without saving */ }
}

// The next puzzle: a new one at the chosen level if there is one, then a new one at any level.
export function deal(id, puzzles, level) {
  let played = new Set(store.played[id] ?? []);
  if (played.size >= puzzles.length) { store.played[id] = []; played = new Set(); }
  const open = puzzles.filter((p) => !played.has(p.key));
  const near = Math.min(...open.map((p) => Math.abs(p.level - level)));
  return open.find((p) => Math.abs(p.level - level) === near);
}
