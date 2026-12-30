// Which chess puzzle comes next, and what counts as solving it.
import { puzzles } from './data/chess-puzzles.js';
import { play, isMate } from './chess-rules.js';

export const ROUND = 5; // puzzles in one game

// It begins easy, whatever level she plays the word games at, and finds hers from how each puzzle goes.
export const START = 450, LOWEST = 400, HIGHEST = 2300;
export function rate(skill, how) {
  const step = { clean: skill < 1000 ? 30 : 20, missed: -15, helped: -20, shown: -40 }[how];
  return Math.max(LOWEST, Math.min(HIGHEST, skill + step));
}
// One she has not had, close to her level. Among the nearest dozen any will do, so the kinds stay mixed.
export function choose(skill, seen, random = Math.random) {
  const had = new Set(seen);
  let left = puzzles.filter((p) => !had.has(p.id));
  if (!left.length) left = puzzles;
  left = left.map((p) => [Math.abs(p.rating - skill), p]).sort((a, b) => a[0] - b[0]).slice(0, 12);
  return left[Math.floor(random() * left.length)][1].id;
}
// A move is right if it is the one Lichess found, or if it is checkmate at the end of a checkmate puzzle.
export function judge(pos, want, made, last) {
  if (made.from === want.from && made.to === want.to) return true;
  return last && isMate(play(pos, want)) && isMate(play(pos, made));
}
