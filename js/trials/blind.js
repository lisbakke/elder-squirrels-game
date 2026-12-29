// Memory and logic: a small sudoku where each number you place goes into hiding.
import { el } from '../util.js';
import { makeSudoku } from '../puzzles/sudoku.js';
import { opening } from './cast.js';

// Size, box width, box height, blanks, and whether the printed numbers hide as well.
const PLANS = [[4, 2, 2, 8], [4, 2, 2, 11], [6, 3, 2, 14], [6, 3, 2, 20], [6, 3, 2, 23], [4, 2, 2, 11, true], [6, 3, 2, 18, true]];

export default {
  id: 'blind', title: 'Blind sudoku', art: 'truffle', host: 'truffle', slot: 'trial',
  task: "Do Truffle's hidden sudoku",
  intro: 'It is dark where I dig, so I do my sudoku from memory. Would you like to try it my way?',
  about: 'Sudoku where your numbers hide under acorns',

  create(level, r) { const [n, bw, bh, blanks, dark = false] = PLANS[level]; return { ...makeSudoku(r, [n, bw, bh, blanks]), dark }; },

  mount(ctx) {
    const { body, art } = ctx, { n, bw, bh, full, given, dark } = ctx.state;
    const typed = [...given];
    let at = typed.indexOf(0), fresh = -1, all = false, studying = dark, over = false;
    const cells = full.map((_, i) => el('button', { type: 'button', onclick: () => { if (studying || over) return; all = false; at = i; draw(); } }));
    const pad = el('div.pad', { style: `--cols:${n}` }, Array.from({ length: n }, (_, k) => el('button.key', { type: 'button', onclick: () => put(k + 1) }, k + 1)));
    const ready = el('button.big', { type: 'button', onclick: () => { studying = false; ready.replaceWith(pad); ask(); draw(); } }, 'I have it in my head');
    const ask = () => ctx.goal(studying ? 'Learn these numbers. They will hide too, once you are ready.' : `Every row, column and box needs 1 to ${n}. Each number hides after you place the next one.`);
    const draw = () => {
      cells.forEach((cell, i) => {
        const x = i % n, y = (i - x) / n, open = over || all || studying || i === fresh || (given[i] && !dark);
        cell.className = `cell${(x + 1) % bw === 0 && x + 1 < n ? ' edge-r' : ''}${(y + 1) % bh === 0 && y + 1 < n ? ' edge-b' : ''}${given[i] ? ' given' : ''}${i === at && !studying ? ' here' : ''}${i === fresh ? ' right' : ''}`;
        cell.setAttribute('aria-label', typed[i] ? (open ? typed[i] : 'Hidden number') : 'Empty');
        cell.replaceChildren(typed[i] ? (open ? String(typed[i]) : el('img', { src: art.acorn, alt: '' })) : '');
      });
      ctx.progress(`${typed.filter((v) => !v).length} left`);
    };
    const put = (v) => {
      if (over || studying) return;
      if (typed[at]) { ctx.say('That square is filled. Tap an empty one.'); return; }
      all = false;
      if (v !== full[at]) { fresh = -1; ctx.slip(); ctx.sfx.soft(); ctx.say(`A ${v} cannot go there. Think about what is hiding.`); return draw(); }
      typed[at] = v;
      fresh = at;
      ctx.sfx.tap();
      if (typed.every(Boolean)) { over = true; draw(); ctx.sfx.good(); return ctx.done('You held the whole board in your head.'); }
      draw();
    };
    opening(ctx, 'truffle', ['This sudoku has a trick up its sleeve.', `Fill the ${n} by ${n} grid as usual. But every number you place soon hides under an acorn, so you have to remember it.`, dark ? 'At this level, the printed numbers hide as well.' : 'The printed numbers stay where you can see them.'], 'Start', () => {
      body.replaceChildren(el('div.fit', {}, el('div.grid.sudoku', { style: `--cols:${n};--rows:${n}` }, cells)), studying ? ready : pad);
      ask();
      draw();
    });
    return { key: (c) => { if (+c >= 1 && +c <= n && pad.isConnected) put(+c); }, hint() {
      if (!cells[0].isConnected || studying || over) return false;
      all = true;
      draw();
      ctx.say('Here is everything, until your next tap.', false);
      return true;
    } };
  },
};
