// Which chess puzzle comes next, and what counts as solving it.
import { puzzles } from './data/chess-puzzles.js';
import { play, isMate } from './chess-rules.js';

export const ROUND = 5; // puzzles in one game

// It begins with the easiest there are, whatever level she plays the word games at, and climbs slowly from there.
export const START = 340, LOWEST = 300, HIGHEST = 2300;
export function rate(skill, how) {
  const step = { clean: 12, missed: -8, helped: -10, shown: -20 }[how];
  return Math.max(LOWEST, Math.min(HIGHEST, skill + step));
}
// One she has not had, close to her level. Among the nearest dozen any will do. `round` is the kinds
// she has had in this game, and no kind comes more than twice, so that there is always something else to spot.
export function choose(skill, seen, round = [], random = Math.random) {
  const had = new Set(seen), tired = (p) => round.filter((k) => k === p.kind).length > 1;
  let left = puzzles.filter((p) => !had.has(p.id));
  if (!left.length) left = puzzles;
  const other = left.filter((p) => !tired(p));
  left = (other.length ? other : left).map((p) => [Math.abs(p.rating - skill), p]).sort((a, b) => a[0] - b[0]).slice(0, 12);
  return left[Math.floor(random() * left.length)][1].id;
}
// An idea is named beforehand the first few times she meets it. After that she has to spot it.
export const isNew = (kind, met) => (met[kind] ?? 0) < 3;
// A move is right if it is the one Lichess found, or if it is checkmate at the end of a checkmate puzzle.
export function judge(pos, want, made, last) {
  if (made.from === want.from && made.to === want.to) return true;
  return last && isMate(play(pos, want)) && isMate(play(pos, made));
}
