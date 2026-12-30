// Dragon Chess: five short puzzles. The other side has just moved; find the best answer.
// The puzzles are real moments from games on Lichess (see data/chess-puzzles.js).
import { el } from './util.js';
import { puzzles } from './data/chess-puzzles.js';
import { read, play, move, movesFrom, isMate, isWhite, inCheck, nameOf } from './chess-rules.js';
import { ROUND, choose, rate, judge } from './chess-logic.js';
import { piece } from './chess-pieces.js';

const NAMES = { P: 'pawn', N: 'knight', B: 'bishop', R: 'rook', Q: 'queen', K: 'king' };
const byId = new Map(puzzles.map((p) => [p.id, p]));

export default {
  id: 'chess', title: 'Dragon Chess', host: 'rook',
  task: "Solve Rook's Dragon Chess",
  intro: 'Every one of these really happened in somebody\'s game of chess, and there was one best move. Can you spot it? Five puzzles, and they get trickier as you get better!',
  about: 'Find the best move in five chess puzzles',
  puzzles: [],
  more: () => ({ key: 'round' }), // the puzzles inside a round are chosen one by one
  create: () => ({ key: 'round', results: [], id: null, step: 0, how: 'clean', misses: 0, hints: 0 }),

  mount(ctx) {
    const { state, body } = ctx, skill = ctx.chess;
    const squares = Array.from({ length: 64 }, (_, sq) => el(`button.sq${(sq + (sq >> 3)) % 2 ? '.dark' : ''}`, { type: 'button', onclick: (e) => { if (e.timeStamp - dropped > 80) press(sq); } }, el('i'), el('i')));
    const grid = el('div.chess-squares'), army = el('div.chess-army', { 'aria-hidden': 'true' }), board = el('div.chess-board', {}, grid, army);
    const line = el('div.sparks.chess-line', { role: 'status' }), buttons = el('div');
    body.append(el('div.fit', {}, board), line, buttons);
    body.classList.add('chess');

    let pos, solution, me, mate, picked = null, last = null, wrong = null, hinted = [], busy = false, solved = false, news = '', stood = [], dropped = -1000, wait;
    // Leaving in the middle takes the board away; nothing should happen after that.
    const later = (ms, then) => { busy = true; clearTimeout(wait); wait = setTimeout(() => { if (!board.isConnected) return; busy = false; then(); }, ms); };
    const spot = (sq) => { const at = me ? sq : 63 - sq; return [at % 8, at >> 3]; };

    // Pieces that stay the same slide to their new square; the rest appear or go.
    const arrange = () => {
      const old = stood, next = pos.board.map((p, sq) => { if (p !== '.' && old[sq]?.p === p) { const o = old[sq]; old[sq] = null; return o; } return null; });
      pos.board.forEach((p, sq) => {
        if (p === '.' || next[sq]) return;
        const from = old.findIndex((o) => o?.p === p);
        next[sq] = from < 0 ? { p, node: el('div.man', {}, piece(p)) } : old[from];
        if (from >= 0) old[from] = null; else army.append(next[sq].node);
      });
      for (const o of old) o?.node.remove();
      next.forEach((o, sq) => { if (o) { const [x, y] = spot(sq); o.node.style.transform = `translate(${x * 100}%,${y * 100}%)`; o.node.classList.remove('held'); } });
      stood = next;
    };
    const draw = () => {
      arrange();
      const to = picked === null ? [] : movesFrom(pos, picked), king = inCheck(pos) ? pos.board.indexOf(pos.white ? 'K' : 'k') : -1;
      squares.forEach((b, sq) => {
        const p = pos.board[sq], marks = { from: sq === picked, moved: last && (sq === last.from || sq === last.to), wrong: wrong === sq, check: sq === king, hinted: hinted.includes(sq), go: to.includes(sq), take: to.includes(sq) && p !== '.' };
        for (const [name, on] of Object.entries(marks)) b.classList.toggle(name, !!on);
        b.setAttribute('aria-label', `${nameOf(sq)}${p === '.' ? '' : `, ${isWhite(p) ? 'white' : 'black'} ${NAMES[p.toUpperCase()]}`}${marks.go ? ', can go here' : ''}`);
      });
      const side = me ? 'White' : 'Black', left = Math.ceil((solution.length - state.step) / 2);
      ctx.goal(solved ? (mate ? 'Checkmate!' : 'That was the best move!') : mate ? `You are ${side}. Checkmate in ${left} ${left === 1 ? 'move' : 'moves'}!` : `You are ${side}. Find the best move!`);
      ctx.progress(`Puzzle ${Math.min(ROUND, state.results.length + (solved ? 0 : 1))} of ${ROUND}`);
      line.replaceChildren(el('span', { role: 'img', 'aria-label': `${state.results.filter((r) => r === 'clean').length} solved on the first try` }, Array.from({ length: ROUND }, (_, i) => el(`b.spark${state.results[i] === 'clean' ? '.lit' : state.results[i] ? '.half' : ''}`))), el('em', {}, news));
    };
    const offer = () => {
      const show = !solved && state.misses >= 2;
      buttons.replaceChildren(solved && state.results.length < ROUND ? el('button.big', { type: 'button', onclick: () => { ctx.sfx.tap(); next(); } }, 'Next puzzle') : el('button.big', { type: 'button', disabled: !show, onclick: () => showMe() }, show ? 'Show me the move' : 'Your move!'));
    };

    // ---------- one puzzle ----------

    const start = () => {
      const { fen, moves } = byId.get(state.id);
      solution = moves.map(move);
      mate = isMate(solution.reduce(play, read(fen)));
      pos = read(fen);
      me = !pos.white;
      picked = last = wrong = null;
      hinted = [];
      solved = false;
      for (const o of stood) o?.node.remove();
      stood = [];
      grid.replaceChildren(...(me ? squares : [...squares].reverse()));
      squares.forEach((b, sq) => {
        const [x, y] = spot(sq);
        b.children[0].textContent = x === 0 ? nameOf(sq)[1] : '';
        b.children[1].textContent = y === 7 ? nameOf(sq)[0] : '';
      });
      const theirs = pos.white ? 'White' : 'Black';
      if (state.step) { // carrying on
        for (const m of solution.slice(0, state.step)) { pos = play(pos, m); last = m; }
        news = 'Tap a piece, then tap where it goes.';
        draw(); offer();
        if (state.step % 2 === 0) later(900, () => { reply(); draw(); });
        return;
      }
      news = `Watch what ${theirs} does...`;
      draw(); offer();
      later(900, () => { reply(); news = state.results.length ? `${theirs} moved. What will you do?` : 'Tap a piece, then tap where it goes.'; draw(); });
    };
    // The other side's move, straight from the solution.
    const reply = () => {
      last = solution[state.step];
      pos = play(pos, last);
      state.step++;
      ctx.sfx.tap();
      ctx.save();
    };
    const next = () => {
      state.id = choose(skill.rating, skill.seen);
      Object.assign(state, { step: 0, how: 'clean', misses: 0, hints: 0 });
      ctx.save();
      start();
    };

    const worse = (how) => { const order = ['clean', 'missed', 'helped', 'shown']; if (order.indexOf(how) > order.indexOf(state.how)) state.how = how; };
    const go = (from, to) => {
      const want = solution[state.step], made = { from, to, into: want.from === from && want.to === to ? want.into : 'q' };
      const right = judge(pos, want, made, state.step === solution.length - 1), before = pos, was = last;
      picked = null;
      hinted = [];
      pos = play(pos, made);
      last = made;
      if (!right) {
        worse('missed');
        state.misses++;
        wrong = to;
        news = 'Not that one...';
        ctx.sfx.soft();
        ctx.save();
        draw();
        later(900, () => { pos = before; last = was; wrong = null; news = state.misses > 1 ? 'Not yet. Look for checks and captures!' : 'There is something better. Try again!'; draw(); offer(); });
        return;
      }
      advance();
    };
    const advance = () => {
      state.step++;
      state.hints = 0;
      state.misses = 0;
      if (state.step >= solution.length) { finished(); return; }
      ctx.sfx.tap(3);
      ctx.save();
      news = 'Yes! Keep going...';
      draw(); offer();
      later(800, () => { reply(); news = 'And now?'; draw(); });
    };
    const finished = () => {
      solved = true;
      skill.rating = rate(skill.rating, state.how);
      skill.seen.push(state.id);
      if (state.how === 'clean') skill.solved++;
      state.results.push(state.how);
      news = { clean: 'Perfect, on the first try!', missed: 'You got there!', helped: 'Solved, with a little hint.', shown: 'Remember that one for next time!' }[state.how];
      draw(); offer();
      if (state.results.length < ROUND) { ctx.sfx.good(); ctx.save(); return; }
      const n = state.results.filter((r) => r === 'clean').length;
      ctx.done(n === ROUND ? 'All five on the very first try! You play like a dragon.' : n ? `You solved ${n} of ${ROUND} on the first try.` : 'You worked your way through all five. That is how champions learn!', true, buttons);
    };
    const showMe = () => {
      if (busy || solved) return;
      worse('shown');
      last = solution[state.step];
      pos = play(pos, last);
      picked = null; hinted = [];
      advance();
    };

    // ---------- fingers ----------

    const ours = (sq) => !busy && !solved && pos.board[sq] !== '.' && isWhite(pos.board[sq]) === me && pos.white === me;
    const press = (sq) => {
      if (busy || solved) return;
      if (picked !== null && picked !== sq && movesFrom(pos, picked).includes(sq)) { go(picked, sq); return; }
      const was = picked;
      picked = ours(sq) && was !== sq ? sq : null;
      if (picked !== null) ctx.sfx.tap();
      draw();
    };
    // Dragging works too: the piece follows the finger, and is dropped where it is let go.
    let grip = null;
    const under = (e) => { const r = board.getBoundingClientRect(), x = Math.floor(((e.clientX - r.left - board.clientLeft) / board.clientWidth) * 8), y = Math.floor(((e.clientY - r.top - board.clientTop) / board.clientHeight) * 8); return x < 0 || x > 7 || y < 0 || y > 7 ? -1 : me ? y * 8 + x : 63 - (y * 8 + x); };
    grid.addEventListener('pointerdown', (e) => {
      const sq = under(e);
      if (!grip && sq >= 0 && ours(sq)) grip = { id: e.pointerId, sq, x: e.clientX, y: e.clientY, on: false };
    });
    grid.addEventListener('pointermove', (e) => {
      if (e.pointerId !== grip?.id) return;
      if (!grip.on) {
        if (Math.hypot(e.clientX - grip.x, e.clientY - grip.y) < 12) return;
        grip.on = true;
        grid.setPointerCapture(e.pointerId);
        picked = grip.sq;
        draw();
        stood[grip.sq].node.classList.add('held');
      }
      const r = army.getBoundingClientRect(), cell = r.width / 8;
      stood[grip.sq].node.style.transform = `translate(${e.clientX - r.left - cell / 2}px,${e.clientY - r.top - cell * 0.75}px) scale(1.25)`;
    });
    const drop = (e) => {
      if (e.pointerId !== grip?.id) return;
      const { on, sq } = grip, to = under(e);
      grip = null;
      if (!on) return;
      dropped = e.timeStamp;
      if (e.type === 'pointerup' && to !== sq && movesFrom(pos, sq).includes(to)) go(sq, to); else draw();
    };
    grid.addEventListener('pointerup', drop);
    grid.addEventListener('pointercancel', drop);

    if (!byId.has(state.id) || state.step >= byId.get(state.id).moves.length) { if (state.results.length < ROUND) next(); } else start();
    return {
      hint() {
        if (busy || solved) return;
        const want = solution[state.step], name = NAMES[pos.board[want.from].toUpperCase()];
        worse('helped');
        state.hints++;
        picked = null;
        hinted = state.hints > 1 ? [want.from, want.to] : [want.from];
        ctx.say(state.hints > 1 ? `Move the ${name} to ${nameOf(want.to)}.` : `Look at your ${name}.`);
        ctx.save();
        draw();
      },
    };
  },
};
