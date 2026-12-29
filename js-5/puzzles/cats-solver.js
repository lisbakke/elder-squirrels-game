// Shortest way to roll the cart out, by breadth-first search.
// A piece is [row, column, length, down?]. A move is [piece, steps].
const SIZE = 6;

export function occupied(pieces, except = -1) {
  const grid = new Int8Array(SIZE * SIZE).fill(-1);
  pieces.forEach(([y, x, n, d], k) => {
    if (k !== except) for (let i = 0; i < n; i++) grid[d ? (y + i) * SIZE + x : y * SIZE + x + i] = k;
  });
  return grid;
}

// How far a piece can slide: [backward, forward].
export function room(pieces, k) {
  const [y, x, n, d] = pieces[k], grid = occupied(pieces, k), at = d ? y : x;
  const free = (i) => i >= 0 && i < SIZE && grid[d ? i * SIZE + x : y * SIZE + i] < 0;
  let back = 0, on = 0;
  while (free(at - back - 1)) back++;
  while (free(at + n + on)) on++;
  return [back, on];
}

export const moved = (pieces, k, by) => pieces.map((p, i) => (i !== k ? p : p[3] ? [p[0] + by, p[1], p[2], p[3]] : [p[0], p[1] + by, p[2], p[3]]));
export const isOut = (pieces) => pieces[0][1] + pieces[0][2] === SIZE;

// `limit` gives up on yards with too many positions to explore.
export function solve(start, limit = Infinity) {
  const key = (ps) => ps.map((p) => (p[3] ? p[0] : p[1])).join('');
  const seen = new Map([[key(start), null]]);
  let layer = [start];
  while (layer.length && seen.size < limit) {
    const next = [];
    for (const ps of layer) {
      if (isOut(ps)) {
        const path = [];
        for (let k = key(ps); seen.get(k); k = seen.get(k).from) path.unshift(seen.get(k).move);
        return path;
      }
      for (let k = 0; k < ps.length; k++) {
        const [back, on] = room(ps, k);
        for (let by = -back; by <= on; by++) {
          if (!by) continue;
          const to = moved(ps, k, by), id = key(to);
          if (seen.has(id)) continue;
          seen.set(id, { from: key(ps), move: [k, by] });
          next.push(to);
        }
      }
    }
    layer = next;
  }
  return null;
}
