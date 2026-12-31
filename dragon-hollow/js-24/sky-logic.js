// Sky Paths: a flight from the bottom clouds to the castle at the top, spelling one word after another.
// Clouds stand in rows like honeycomb. Each is flown through once, and only one way gets there with all the stars.
import { skies } from './data/skies.js';

export const COLS = 5;
export const ROWS = [6, 7, 7, 7];
// Odd rows stand half a cloud to the right.
export function around(rows) {
  const out = [];
  for (let y = 0; y < rows; y++) for (let x = 0; x < COLS; x++) {
    const s = y % 2, near = [[x - 1, y], [x + 1, y], [x - 1 + s, y - 1], [x + s, y - 1], [x - 1 + s, y + 1], [x + s, y + 1]];
    out.push(near.filter(([u, v]) => u >= 0 && u < COLS && v >= 0 && v < rows).map(([u, v]) => v * COLS + u));
  }
  return out;
}

const tries = {};
function trie(kind) {
  if (tries[kind]) return tries[kind];
  const root = {};
  for (const w of skies[kind].all) { let n = root; for (const c of w) n = n[c] ??= {}; n.end = w; }
  return (tries[kind] = root);
}
export const fits = (kind, word) => skies[kind].all.includes(word);

// Every word of a kind that can be flown from one of the `starts`, around the clouds already used.
function flights(letters, near, kind, starts, used) {
  const out = [], path = [];
  const go = (c, node) => {
    const next = node[letters[c]];
    if (!next || used.has(c)) return;
    used.add(c); path.push(c);
    if (next.end) out.push([...path]);
    for (const d of near[c]) go(d, next);
    path.pop(); used.delete(c);
  };
  for (const c of starts) go(c, trie(kind));
  return out;
}

// All the ways to the castle, up to `most` of them.
export function routes({ letters, kinds, stars }, most = 2) {
  const rows = letters.length / COLS, near = around(rows), found = [];
  const bottom = Array.from({ length: COLS }, (_, x) => (rows - 1) * COLS + x);
  const go = (k, starts, used, path) => {
    if (found.length >= most) return;
    for (const f of flights(letters, near, kinds[k], starts, used)) {
      const all = [...path, f], seen = new Set([...used, ...f]);
      if (k < kinds.length - 1) go(k + 1, near[f.at(-1)].filter((c) => !seen.has(c)), seen, all);
      else if (f.at(-1) < COLS && stars.every((s) => seen.has(s))) found.push(all);
      if (found.length >= most) return;
    }
  };
  go(0, bottom, new Set(), []);
  return found;
}
// How many ways there are to go wrong: every flight that keeps to the plan for a while.
export function wrongWays({ letters, kinds }) {
  const rows = letters.length / COLS, near = around(rows);
  const go = (k, starts, used) => flights(letters, near, kinds[k], starts, used).reduce((n, f) => {
    if (k === kinds.length - 1) return n + 1;
    const seen = new Set([...used, ...f]);
    return n + 1 + go(k + 1, near[f.at(-1)].filter((c) => !seen.has(c)), seen);
  }, 0);
  return go(0, Array.from({ length: COLS }, (_, x) => (rows - 1) * COLS + x), new Set());
}

const WORDS = [3, 3, 4, 4], DECOYS = [4, 10, 40, 60], LOOKS = [1, 6, 60, 200];
// The best of many skies: the harder the level, the more of them are looked at for tempting wrong turns.
export function makeSky(r, level) {
  let best = null, most = -1;
  for (let i = 0; i < LOOKS[level]; i++) { const sky = oneSky(r, level), n = wrongWays(sky); if (n > most) { best = sky; most = n; } }
  return best;
}

function oneSky(r, level) {
  const rows = ROWS[level], near = around(rows), size = rows * COLS;
  for (;;) {
    const kinds = r.shuffle(Object.keys(skies)).slice(0, WORDS[level]);
    const words = kinds.map((k) => r.pick(skies[k].main.filter((w) => w.length > 3 && w.length < (level < 2 ? 6 : 7))));
    const text = words.join('');
    if (text.length < rows + 4 || text.length > size - 9 || new Set(words).size < words.length) continue;
    // A wandering way up that uses exactly as many clouds as there are letters.
    let steps = 0;
    const path = [], used = new Set();
    const climb = (c) => {
      if (steps++ > 4000) return false;
      used.add(c); path.push(c);
      const left = text.length - path.length, y = Math.floor(c / COLS);
      if (!left) { if (!y) return true; } else if (y <= left) for (const d of r.shuffle(near[c])) if (!used.has(d) && climb(d)) return true;
      path.pop(); used.delete(c);
      return false;
    };
    if (!climb((rows - 1) * COLS + r.int(COLS))) continue;
    const letters = Array(size).fill(null);
    path.forEach((c, i) => { letters[c] = text[i]; });
    // Other words of the same kinds, which share clouds with the true way and lead nowhere.
    const lure = (kind) => {
      const word = r.pick(skies[kind].all.filter((w) => w.length > 2 && w.length < 7 && !words.includes(w)));
      const spot = [], go = (c, i) => {
        if (letters[c] !== null && letters[c] !== word[i]) return false;
        if (spot.includes(c)) return false;
        spot.push(c);
        if (i === word.length - 1 || r.shuffle(near[c]).some((d) => go(d, i + 1))) return true;
        spot.pop();
        return false;
      };
      const from = r.shuffle(letters.map((_, c) => c)).find((c) => go(c, 0));
      if (from !== undefined && spot.some((c) => letters[c] === null)) spot.forEach((c, i) => { letters[c] = word[i]; });
    };
    for (let i = 0; i < DECOYS[level]; i++) lure(kinds[i % kinds.length]);
    letters.forEach((c, i) => { if (c === null) letters[i] = r.pick([...'EEAAIOURSTLNDPCHMBG']); });
    const ends = []; words.reduce((n, w) => { ends.push(n + w.length); return n + w.length; }, 0);
    const stars = r.shuffle(path.slice(1, -1)).slice(0, 3);
    const sky = { letters: letters.join(''), kinds, stars, path, words };
    const found = routes(sky);
    if (found.length !== 1) continue;
    return { ...sky, path: found[0].flat(), ends };
  }
}
