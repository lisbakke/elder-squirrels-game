// Dragon Chess: five short puzzles. The other side has just moved; find the best answer.
// Every one says why its answer works, and why another move does not (chess-why.js).
// The puzzles are real moments from games on Lichess (see data/chess-puzzles.js).
import { el, plural } from './util.js';
import { puzzles } from './data/chess-puzzles.js';
import { read, play, move, movesFrom, isMate, isWhite, inCheck, nameOf } from './chess-rules.js';
import { ROUND, choose, rate, judge, isNew } from './chess-logic.js';
import { explain, whyNot, IDEAS, NAMES } from './chess-why.js';
import { piece } from './chess-pieces.js';

const byId = new Map(puzzles.map((p) => [p.id, p]));

export default {
  id: 'chess', title: 'Dragon Chess', host: 'rook',
  task: "Solve Rook's Dragon Chess",
  intro: 'Every one of these really happened in somebody\'s game of chess, and there was one best move. Can you spot it? I will show you the tricks that good players use!',
  about: 'Find the best move in five chess puzzles',
  aids: {
    chance: (n) => `Forgives ${plural(n, 'wrong move')}.`,
    strike: () => 'Strikes the square to go to.',
    truth: () => 'Tells you which trick to look for.',
    reveal: (n) => (n > 1 ? 'Shows the piece to move, and where it goes.' : 'Shows the piece to move.'),
  },
  puzzles: [],
  more: () => ({ key: 'round' }), // the puzzles inside a round are chosen one by one
  create: () => ({ key: 'round', results: [], kinds: [], id: null, step: 0, how: 'clean', misses: 0, hints: 0 }),

  mount(ctx) {
    const { state, body } = ctx, skill = ctx.chess;
    state.kinds ??= [];
    const squares = Array.from({ length: 64 }, (_, sq) => el(`button.sq${(sq + (sq >> 3)) % 2 ? '.dark' : ''}`, { type: 'button', onclick: (e) => { if (e.timeStamp - dropped > 80) press(sq); } }, el('i'), el('i')));
    const grid = el('div.chess-squares'), army = el('div.chess-army', { 'aria-hidden': 'true' }), board = el('div.chess-board', {}, grid, army);
    const eggs = el('span.sparks', { role: 'img' }), title = el('b'), words = el('p'), buttons = el('div.chess-buttons');
    body.append(el('div.fit', {}, board), el('div.chess-says', { role: 'status' }, el('div', {}, title, eggs), words), buttons);
    body.classList.add('chess');

    let start0, pos, solution, why, me, picked = null, last = null, wrong = null, marked = [], hinted = [], busy = false, solved = false, news = '', stood = [], dropped = -1000, wait, soon = null, cheer = '';
    // Leaving in the middle takes the board away; nothing should happen after that.
    // While there is something to read, a tap on the board moves things along.
    const later = (ms, then, skip = false) => {
      busy = true;
      clearTimeout(wait);
      const go = () => { clearTimeout(wait); soon = null; if (!board.isConnected) return; busy = false; then(); };
      soon = skip ? go : null;
      wait = setTimeout(go, ms);
    };
    const reading = (text) => 1400 + text.length * 32;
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
    const heading = () => {
      const side = me ? 'White' : 'Black', left = Math.ceil((solution.length - state.step) / 2), idea = IDEAS[why.kind];
      if (solved || cheer) return cheer || why.title;
      if (why.kind === 'mate' || why.kind === 'mates') return `You are ${side}. Checkmate in ${left} ${left === 1 ? 'move' : 'moves'}!`;
      return `You are ${side}. ${idea.look && isNew(why.kind, skill.met) && state.step < 2 ? idea.look : 'Find the best move!'}`;
    };
    // What her dragon showed her stays for as long as it is about this very move.
    const lit = () => (state.lit?.at === `${state.id} ${state.step}` ? state.lit : null);
    const draw = () => {
      arrange();
      const to = picked === null ? [] : movesFrom(pos, picked), king = inCheck(pos) ? pos.board.indexOf(pos.white ? 'K' : 'k') : -1;
      squares.forEach((b, sq) => {
        const p = pos.board[sq], marks = { from: sq === picked, moved: last && (sq === last.from || sq === last.to), wrong: wrong === sq, check: sq === king, hinted: hinted.includes(sq) || (!busy && lit()?.squares.includes(sq)), marked: marked.includes(sq), go: to.includes(sq), take: to.includes(sq) && p !== '.' };
        for (const [name, on] of Object.entries(marks)) b.classList.toggle(name, !!on);
        b.setAttribute('aria-label', `${nameOf(sq)}${p === '.' ? '' : `, ${isWhite(p) ? 'white' : 'black'} ${NAMES[p.toUpperCase()]}`}${marks.go ? ', can go here' : ''}`);
      });
      title.textContent = heading();
      words.textContent = news;
      ctx.progress(`Puzzle ${Math.min(ROUND, state.results.length + (solved ? 0 : 1))} of ${ROUND}`);
      eggs.setAttribute('aria-label', `${state.results.filter((r) => r === 'clean').length} solved on the first try`);
      eggs.replaceChildren(...Array.from({ length: ROUND }, (_, i) => el(`b.spark${state.results[i] === 'clean' ? '.lit' : state.results[i] ? '.half' : ''}`)));
    };
    const again = () => el('button.small', { type: 'button', onclick: () => { ctx.sfx.tap(); replay(); } }, 'See it again');
    const offer = () => {
      const show = !solved && state.misses >= 2;
      buttons.classList.toggle('two', solved);
      if (solved) buttons.replaceChildren(again(), el('button.big', { type: 'button', onclick: () => { ctx.sfx.tap(); next(); } }, 'Next puzzle'));
      else buttons.replaceChildren(el('button.big', { type: 'button', disabled: !show, onclick: () => showMe() }, show ? 'Show me the move' : 'Your move!'));
    };

    // ---------- one puzzle ----------

    const ask = () => lit()?.text || (isNew(why.kind, skill.met) && IDEAS[why.kind].tip) || 'Tap a piece, then tap where it goes.';
    const start = () => {
      const { fen, moves } = byId.get(state.id);
      solution = moves.map(move);
      start0 = pos = read(fen);
      why = explain(pos, solution);
      me = !pos.white;
      picked = last = wrong = null;
      cheer = '';
      marked = [];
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
      for (const m of solution.slice(0, state.step)) { pos = play(pos, m); last = m; } // carrying on
      const theirs = state.step % 2 === 0;
      news = theirs ? `Watch what ${me ? 'Black' : 'White'} does...` : ask();
      draw(); offer();
      if (theirs) later(900, () => { reply(); news = ask(); draw(); });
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
      state.id = choose(skill.rating + (ctx.rules?.hard ? 120 : 0), skill.seen, state.kinds);
      Object.assign(state, { step: 0, how: 'clean', misses: 0, hints: 0, eased: false });
      ctx.save();
      start();
    };

    const worse = (how) => { const order = ['clean', 'missed', 'helped', 'shown']; if (order.indexOf(how) > order.indexOf(state.how)) state.how = how; };
    const go = (from, to) => {
      const want = solution[state.step], made = { from, to, into: want.from === from && want.to === to ? want.into : 'q' };
      const final = state.step === solution.length - 1, right = judge(pos, want, made, final), before = pos, was = last;
      picked = null;
      hinted = [];
      last = made;
      if (!right) {
        const no = whyNot(pos, made, want, final && why.kind.startsWith('mate'));
        pos = play(pos, made);
        if (state.shield) { state.shield--; state.eased = true; } else worse('missed');
        state.misses++;
        wrong = to;
        marked = no.marks;
        news = no.plain && state.step < 2 && IDEAS[why.kind].tip ? `You can do better than that. ${IDEAS[why.kind].tip}` : no.text;
        ctx.sfx.soft();
        ctx.save();
        draw();
        later(reading(news), () => { pos = before; last = was; wrong = null; marked = []; draw(); offer(); }, true);
        return;
      }
      if (made.from !== want.from || made.to !== want.to) { solution = [...solution.slice(0, -1), made]; why = explain(start0, solution); } // another checkmate
      pos = play(pos, made);
      advance();
    };
    const advance = () => {
      const said = why.steps[state.step];
      state.step++;
      state.hints = 0;
      state.misses = 0;
      if (state.step >= solution.length) { finished(); return; }
      ctx.sfx.tap(3);
      ctx.save();
      cheer = state.step === 2 && !/mate|plan/.test(why.kind) ? why.title : 'Yes!';
      news = said.text;
      marked = said.marks;
      draw(); offer();
      later(reading(news), () => { cheer = ''; marked = []; reply(); news = 'And now?'; draw(); }, true);
    };
    // The idea once more, and what came of it. For a checkmate, why the king is caught.
    const lesson = () => (why.kind.startsWith('mate') ? why.steps.at(-1).text : [why.steps[1].text, why.total].filter(Boolean).join(' '));
    const finished = () => {
      solved = true;
      skill.rating = rate(skill.rating, state.eased && state.how === 'clean' ? 'missed' : state.how); // help from a dragon is no reason for harder puzzles
      skill.seen.push(state.id);
      skill.met[why.kind] = (skill.met[why.kind] ?? 0) + 1;
      if (state.how === 'clean' && !state.eased) skill.solved++;
      state.results.push(state.how);
      state.kinds.push(why.kind);
      news = lesson();
      marked = why.steps.at(-1).marks;
      draw(); offer();
      if (state.results.length < ROUND) { ctx.sfx.good(); ctx.save(); return; }
      const n = state.results.filter((r) => r === 'clean').length;
      ctx.done(n === ROUND ? 'All five on the very first try! You play like a dragon.' : n ? `You solved ${n} of ${ROUND} on the first try.` : 'You worked your way through all five. That is how champions learn!', true, buttons, n === ROUND, n < 2);
      buttons.prepend(again());
    };
    // Plays the whole thing through again, with a word about each of her moves.
    const replay = () => {
      const show = (i) => {
        if (i > solution.length) { news = lesson(); draw(); return; }
        last = i ? solution[i - 1] : null;
        pos = solution.slice(0, i).reduce(play, start0);
        const hers = i && i % 2 === 0, said = hers && why.steps[i - 1];
        marked = said ? said.marks : [];
        news = said ? said.text : i ? `${me ? 'Black' : 'White'} moved here.` : `Watch what ${me ? 'Black' : 'White'} does...`;
        if (i) ctx.sfx.tap(hers ? 3 : 0);
        draw();
        later(said ? reading(news) : 1300, () => show(i + 1), true);
      };
      show(0);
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
      if (soon) { soon(); return; }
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
        const want = solution[state.step], name = NAMES[pos.board[want.from].toUpperCase()], { tip } = IDEAS[why.kind];
        worse('helped');
        state.hints++;
        picked = null;
        hinted = state.hints > 1 ? [want.from, want.to] : [want.from];
        news = state.hints > 1 ? `Move the ${name} to ${nameOf(want.to)}.` : `${state.step < 2 && tip ? `${tip} ` : ''}Look at your ${name}.`;
        ctx.save();
        draw();
      },
      aid(verb, n) {
        if (busy || solved) return null;
        const want = solution[state.step], { tip } = IDEAS[why.kind], name = NAMES[pos.board[want.from].toUpperCase()];
        const shine = (squares, text) => { state.lit = { at: `${state.id} ${state.step}`, squares: [...(lit()?.squares ?? []), ...squares], text: [lit()?.text, text].filter(Boolean).join(' ') }; state.eased = true; return text; };
        const said = {
          chance() {
            state.shield = (state.shield ?? 0) + n;
            if (state.how === 'missed') { state.how = 'clean'; state.shield--; state.eased = true; return `Your mistake is forgiven!${state.shield ? ` And so ${state.shield > 1 ? `are the next ${state.shield}` : 'is the next one'}.` : ''}`; }
            return n > 1 ? `Your next ${n} wrong moves will not count.` : 'Your next wrong move will not count.';
          },
          strike: () => shine([want.to], 'Move something to the glowing square!'),
          truth: () => (tip && !lit()?.text ? shine([], `The trick is: ${why.title} ${tip}`) : null),
          reveal: () => shine(n > 1 ? [want.from, want.to] : [want.from], n > 1 ? `Move the ${name} to ${nameOf(want.to)}.` : `Your ${name} is the one to move.`),
        }[verb]();
        news = lit()?.text ?? said;
        ctx.save();
        draw();
        return said;
      },
    };
  },
};
