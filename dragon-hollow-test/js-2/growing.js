// How little dragons grow up. One comes along with her at a time, and only that one grows:
// every game she finishes counts, win or not, and its favorite game counts twice.
export const STAGES = ['Hatchling', 'Youngster', 'Full grown'];
export const GROWS_AT = [10, 30];
export const PACE = 2; // goes up whenever GROWS_AT changes, so that saves can be carried over
const HATCH = 3;

export const stageFor = (games) => GROWS_AT.filter((n) => games >= n).length;
export const gamesToGo = (kid) => (GROWS_AT[stageFor(kid.games)] ?? kid.games) - kid.games;
export const readyToGrow = (list) => list.filter((kid) => stageFor(kid.games) > kid.stage);

// Each has a favorite game, always the same one. Chess came later, so only a few of the last to hatch love that.
const GAME_IDS = ['word', 'trail', 'hoards', 'fibs'], CHESS_FANS = [18, 20, 23];
export const favorite = (i) => CHESS_FANS.includes(i) || (i > 23 && i % 5 === 0) ? 'chess' : GAME_IDS[(i + Math.floor(i / 4)) % 4];
export const worth = (kid, game) => (favorite(kid.i) === game ? 2 : 1);
export const stillGrowing = (list) => list.filter((kid) => kid.stage < 2);

// `games` is how many games it has grown from, with favorites counted twice; `stage` is the size she has already seen it at.
export const newborn = (i, name) => ({ i, name, games: 0, stage: 0 });

// Dragons saved before they could grow keep their names, and get credit for the games since they hatched.
export function raise(list, warm) {
  return list.map((kid, k) => ({ ...kid, games: kid.games ?? (list.length - 1 - k) * HATCH + warm, stage: kid.stage ?? 0 }));
}

// It took 4 and 11 games at first, which was over too soon. Dragons raised at that pace keep their size,
// and are just as far along to the next one as they were.
export function repace(list) {
  const [a, b] = [4, 11], [A, B] = GROWS_AT;
  return list.map((kid) => ({ ...kid, games: Math.floor(kid.games < a ? (kid.games * A) / a : kid.games < b ? A + ((kid.games - a) * (B - A)) / (b - a) : B) }));
}
