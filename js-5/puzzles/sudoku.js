// Planning: sudoku, from a small 4 by 4 up to the full 9 by 9.
import { el } from '../util.js';

const PLANS = [[4, 2, 2, 6], [6, 3, 2, 12], [6, 3, 2, 18], [9, 3, 3, 40], [9, 3, 3, 46], [9, 3, 3, 50], [9, 3, 3, 54]]; // size, box width, box height, blanks

const peersFor = (n, bw, bh) => Array.from({ length: n * n }, (_, i) => {
  const x = i % n, y = (i - x) / n;
  return [...Array(n * n).keys()].filter((j) => {
    const u = j % n, v = (j - u) / n;
    return j !== i && (u === x || v === y || (Math.floor(u / bw) === Math.floor(x / bw) && Math.floor(v / bh) === Math.floor(y / bh)));
  });
});
const optionsAt = (grid, peers, i, n) => {
  const taken = new Set(peers[i].map((j) => grid[j]));
  return Array.from({ length: n }, (_, k) => k + 1).filter((v) => !taken.has(v));
};
function tightest(grid, peers, n) {
  let best = null;
  grid.forEach((v, i) => {
    if (v) return;
    const o = optionsAt(grid, peers, i, n);
    if (!best || o.length < best.o.length) best = { i, o };
  });
  return best;
}
export function countSolutions(grid, peers, n, limit = 2) {
  const spot = tightest(grid, peers, n);
  if (!spot) return 1;
  let total = 0;
  for (const v of spot.o) {
    grid[spot.i] = v;
    total += countSolutions(grid, peers, n, limit - total);
    grid[spot.i] = 0;
    if (total >= limit) break;
  }
  return total;
}
export function makeSudoku(r, [n, bw, bh, blanks]) {
  const peers = peersFor(n, bw, bh), full = Array(n * n).fill(0);
  const fill = () => {
    const spot = tightest(full, peers, n);
    if (!spot) return true;
    for (const v of r.shuffle(spot.o)) { full[spot.i] = v; if (fill()) return true; }
    full[spot.i] = 0;
    return false;
  };
  fill();
  const given = [...full];
  let left = blanks;
  for (const i of r.shuffle([...full.keys()])) {
    if (!left) break;
    given[i] = 0;
    if (countSolutions([...given], peers, n) > 1) given[i] = full[i]; else left--;
  }
  return { n, bw, bh, full, given };
}

export default {
  id: 'sudoku', title: 'Sudoku', art: 'yuzu', host: 'yuzu', slot: 'words',
  task: 'Do a sudoku with Yuzu',
  intro: 'Numbers day! I have a tidy little sudoku here, and I could use a second pair of eyes.',
  about: 'Fill the grid so no number repeats',

  create(level, r) { const s = makeSudoku(r, PLANS[level]); return { ...s, typed: [...s.given] }; },

  mount(ctx) {
    const { state, body } = ctx, { n, bw, bh, full, given, typed } = state;
    const peers = peersFor(n, bw, bh);
    let at = typed.findIndex((v) => !v);
    const cells = full.map((_, i) => {
      const x = i % n, y = (i - x) / n;
      const edges = `${(x + 1) % bw === 0 && x + 1 < n ? '.edge-r' : ''}${(y + 1) % bh === 0 && y + 1 < n ? '.edge-b' : ''}`;
      return el(`button.cell${edges}`, { type: 'button', onclick: () => { at = i; draw(); } });
    });
    const pad = Array.from({ length: n }, (_, k) => el('button.key', { type: 'button', onclick: () => key(String(k + 1)) }, k + 1));
    body.append(el('div.fit', {}, el('div.grid.sudoku', { style: `--cols:${n};--rows:${n}` }, cells)),
      el('div.pad', { style: `--cols:${n <= 6 ? n : 5}` }, pad, el('button.key.erase', { type: 'button', onclick: () => key('ERASE') }, 'Erase')));
    ctx.goal(`Every row, column and box needs the numbers 1 to ${n}, once each.`);

    const clash = (i) => typed[i] && peers[i].some((j) => typed[j] === typed[i]);
    const draw = () => {
      cells.forEach((cell, i) => {
        const base = cell.className.split(' ').filter((c) => c.startsWith('edge') || c === 'cell');
        if (given[i]) base.push('given');
        if (i === at) base.push('here'); else if (peers[at]?.includes(i)) base.push('word');
        if (typed[i] && i !== at && typed[i] === typed[at]) base.push('same');
        if (!given[i] && clash(i)) base.push('off');
        cell.className = base.join(' ');
        cell.textContent = typed[i] || '';
      });
      const left = typed.filter((v) => !v).length;
      ctx.progress(left ? `${left} left` : 'All filled in');
    };
    const key = (c) => {
      if (at < 0) return;
      if (given[at]) { ctx.say('That number came with the puzzle. Tap an empty square first.'); return; }
      if (c === 'ERASE') typed[at] = 0;
      else if (+c >= 1 && +c <= n) {
        typed[at] = +c;
        if (clash(at)) { ctx.slip(); ctx.sfx.soft(); ctx.say(`There is already a ${c} in that row, column or box.`); }
        else ctx.sfx.tap();
      } else return;
      ctx.save();
      draw();
      if (typed.every((v, i) => v === full[i])) { ctx.done(); return; }
      if (typed.every(Boolean) && !typed.some((_, i) => clash(i))) ctx.done();
    };
    draw();
    return { key, hint() {
      const wrong = typed.findIndex((v, i) => v && v !== full[i]);
      if (wrong >= 0) {
        at = wrong;
        typed[at] = 0;
        ctx.say('This square needs a different number, so I cleared it.', false);
      } else {
        const spot = tightest(typed, peers, n);
        at = spot.i;
        typed[at] = full[at];
        ctx.say(spot.o.length === 1 ? `Only ${full[at]} fits in this square.` : `This square is ${full[at]}.`, false);
      }
      ctx.save();
      draw();
      if (typed.every((v, i) => v === full[i])) ctx.done();
      return true;
    } };
  },
};
