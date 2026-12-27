// Words: a small crossword, freshly laid out each time from the word bank.
import { el } from '../util.js';
import { words } from '../data/words.js';
import { tricky } from '../data/tricky-words.js';
import { keyboard } from './keyboard.js';

const PLANS = [[4, 7, 5, 5], [5, 7, 6, 6], [6, 8, 7, 6], [8, 9, 7, 7], [9, 9, 7, 7], [11, 9, 7, 8], [13, 9, 7, 8]]; // words, columns, longest word, rows

export function layout(r, count, span, longest, tall, source = words) {
  const bank = source.filter((w) => w.word.length <= longest);
  let best = null;
  for (let attempt = 0; attempt < 40; attempt++) {
    const pool = r.shuffle(bank), grid = new Map(), placed = [];
    const at = (x, y) => grid.get(`${x},${y}`);
    let x0 = 0, x1 = 0, y0 = 0, y1 = 0;
    const put = (entry, x, y, down) => {
      [...entry.word].forEach((c, i) => grid.set(`${x + (down ? 0 : i)},${y + (down ? i : 0)}`, c));
      placed.push({ ...entry, x, y, down });
      const n = entry.word.length - 1;
      x0 = Math.min(x0, x); y0 = Math.min(y0, y);
      x1 = Math.max(x1, x + (down ? 0 : n)); y1 = Math.max(y1, y + (down ? n : 0));
    };
    const fits = (word, x, y, down) => {
      const n = word.length - 1, ex = x + (down ? 0 : n), ey = y + (down ? n : 0);
      if (Math.max(x1, ex) - Math.min(x0, x) >= span || Math.max(y1, ey) - Math.min(y0, y) >= tall) return 0;
      if (down ? at(x, y - 1) || at(x, ey + 1) : at(x - 1, y) || at(ex + 1, y)) return 0;
      // Never lay a word along another one, such as SNOWMAN over SNOW.
      if (placed.some((p) => p.down === down && (down ? p.x === x && p.y <= ey && y < p.y + p.word.length : p.y === y && p.x <= ex && x < p.x + p.word.length))) return 0;
      let crossings = 0;
      for (let i = 0; i <= n; i++) {
        const cx = x + (down ? 0 : i), cy = y + (down ? i : 0), c = at(cx, cy);
        if (c) { if (c !== word[i]) return 0; crossings++; }
        else if (down ? at(cx - 1, cy) || at(cx + 1, cy) : at(cx, cy - 1) || at(cx, cy + 1)) return 0;
      }
      return crossings;
    };
    put(pool.find((w) => w.word.length >= 5), 0, 0, false);
    for (const entry of pool) {
      if (placed.length === count) break;
      if (placed.some((p) => p.word === entry.word)) continue;
      let spot = null;
      for (const [k, c] of grid) for (let i = 0; i < entry.word.length; i++) {
        if (entry.word[i] !== c) continue;
        const [x, y] = k.split(',').map(Number);
        for (const down of [true, false]) {
          const sx = x - (down ? 0 : i), sy = y - (down ? i : 0), score = fits(entry.word, sx, sy, down);
          if (score && (!spot || score > spot.score)) spot = { score, sx, sy, down };
        }
      }
      if (spot) put(entry, spot.sx, spot.sy, spot.down);
    }
    for (const p of placed) { p.x -= x0; p.y -= y0; }
    if (!best || placed.length > best.placed.length) best = { placed, w: x1 - x0 + 1, h: y1 - y0 + 1 };
    if (best.placed.length === count) break;
  }
  const starts = [...new Set(best.placed.map((p) => p.y * 100 + p.x))].sort((a, b) => a - b);
  best.placed.forEach((p) => { p.n = starts.indexOf(p.y * 100 + p.x) + 1; });
  best.placed.sort((a, b) => a.down - b.down || a.n - b.n);
  return { list: best.placed, w: best.w, h: best.h };
}

export default {
  id: 'crossword', title: 'Little crossword', art: 'walnut', host: 'walnut', slot: 'words',
  task: 'Do a little crossword with Walnut',
  intro: 'I saved you a crossword! Just a small one, and we can take our time over it.',
  about: 'Read the clue and fill in the word',

  create(level, r) { return { ...layout(r, ...PLANS[level], level < 2 ? words : level === 2 ? [...words, ...tricky] : tricky), typed: {} }; },

  mount(ctx) {
    const { state, body } = ctx;
    const answer = {}, cells = {};
    const cellsOf = (p) => [...p.word].map((_, i) => `${p.x + (p.down ? 0 : i)},${p.y + (p.down ? i : 0)}`);
    state.list.forEach((p) => cellsOf(p).forEach((k, i) => { answer[k] = p.word[i]; }));
    const solved = (p) => cellsOf(p).every((k) => state.typed[k] === answer[k]);
    const locked = (k) => state.list.some((p) => solved(p) && cellsOf(p).includes(k));
    let current = Math.max(0, state.list.findIndex((p) => !solved(p))), at = 0;

    const grid = el('div.grid.cross', { style: `--cols:${state.w};--rows:${state.h}` });
    for (let y = 0; y < state.h; y++) for (let x = 0; x < state.w; x++) {
      const k = `${x},${y}`;
      if (!answer[k]) { grid.append(el('span')); continue; }
      const first = state.list.find((p) => p.x === x && p.y === y);
      cells[k] = el('button.cell', { type: 'button', onclick: () => choose(k) }, first ? el('small', {}, first.n) : '', el('b'));
      grid.append(cells[k]);
    }
    const kb = keyboard((c) => key(c));
    const step = (d) => { current = (current + d + state.list.length) % state.list.length; begin(); };
    body.append(el('div.fit', {}, grid), el('div.stepper', {},
      el('button.small', { type: 'button', onclick: () => step(-1) }, 'Last clue'), el('span.which'),
      el('button.small', { type: 'button', onclick: () => step(1) }, 'Next clue')), kb.node);

    const begin = () => {
      const ks = cellsOf(state.list[current]), empty = ks.findIndex((k) => state.typed[k] !== answer[k]);
      at = empty < 0 ? 0 : empty;
      draw();
    };
    const choose = (k) => {
      const here = state.list.map((p, i) => [p, i]).filter(([p]) => cellsOf(p).includes(k));
      const others = here.filter(([, i]) => i !== current);
      const inCurrent = here.length > others.length, same = inCurrent && cellsOf(state.list[current])[at] === k;
      if (!inCurrent || (same && others.length)) current = others[0][1];
      at = cellsOf(state.list[current]).indexOf(k);
      draw();
    };
    const draw = () => {
      const p = state.list[current], ks = cellsOf(p);
      for (const [k, cell] of Object.entries(cells)) {
        const t = state.typed[k];
        cell.lastChild.textContent = t ?? '';
        cell.className = `cell${locked(k) ? ' right' : ''}${ks.includes(k) ? ' word' : ''}${ks[at] === k ? ' here' : ''}`;
      }
      const wrong = ks.every((k) => state.typed[k]) && !solved(p);
      if (wrong) ks.forEach((k) => { if (state.typed[k] !== answer[k]) cells[k].classList.add('off'); });
      ctx.goal(`${p.clue}. (${p.word.length} letters)`);
      body.querySelector('.which').textContent = `${p.n} ${p.down ? 'down' : 'across'}`;
      ctx.progress(`${state.list.filter(solved).length} of ${state.list.length} words`);
    };
    const enter = (c) => {
      const p = state.list[current], ks = cellsOf(p), before = state.list.filter(solved).length;
      if (!locked(ks[at])) state.typed[ks[at]] = c;
      const next = ks.findIndex((k, i) => i > at && !locked(k));
      if (next >= 0) at = next;
      ctx.save();
      const now = state.list.filter(solved).length;
      if (now === state.list.length) { draw(); return ctx.done(); }
      if (now > before) {
        ctx.sfx.good();
        if (solved(p)) { current = state.list.findIndex((q) => !solved(q)); return begin(); }
      } else {
        ctx.sfx.tap();
        if (ks.every((k) => state.typed[k])) { ctx.slip(); ctx.say('So close! The orange letters need another look.'); at = ks.findIndex((k) => state.typed[k] !== answer[k]); }
      }
      draw();
    };
    const key = (c) => {
      const ks = cellsOf(state.list[current]);
      if (c === 'ERASE') {
        if (!state.typed[ks[at]] || locked(ks[at])) at = Math.max(0, at - 1);
        if (!locked(ks[at])) delete state.typed[ks[at]];
        ctx.save();
        return draw();
      }
      if (/^[A-Z]$/.test(c)) enter(c);
    };
    begin();
    return { key, hint() {
      const ks = cellsOf(state.list[current]);
      if (state.typed[ks[at]] === answer[ks[at]]) at = Math.max(0, ks.findIndex((k) => state.typed[k] !== answer[k]));
      ctx.say(`Here is a letter for you: ${answer[ks[at]]}.`, false);
      enter(answer[ks[at]]);
      return true;
    } };
  },
};
