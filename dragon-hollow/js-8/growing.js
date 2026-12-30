// How little dragons grow up: every game finished after hatching counts, win or not, for all of them at once.
// An egg hatches every three games. With growth after 4 and 11, most games bring one bit of news, not three together.
export const STAGES = ['Hatchling', 'Youngster', 'Full grown'];
export const GROWS_AT = [4, 11];
const HATCH = 3;

export const stageFor = (games) => GROWS_AT.filter((n) => games >= n).length;
export const gamesToGo = (kid) => (GROWS_AT[stageFor(kid.games)] ?? kid.games) - kid.games;
export const readyToGrow = (list) => list.filter((kid) => stageFor(kid.games) > kid.stage);

// `games` is finished games since hatching; `stage` is the size she has already seen it at.
export const newborn = (i, name) => ({ i, name, games: 0, stage: 0 });

// Dragons saved before they could grow keep their names, and get credit for the games since they hatched.
export function raise(list, warm) {
  return list.map((kid, k) => ({ ...kid, games: kid.games ?? (list.length - 1 - k) * HATCH + warm, stage: kid.stage ?? 0 }));
}
