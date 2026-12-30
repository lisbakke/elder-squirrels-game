// The Sunken Library: every page of a drowned book is a clue, and each answer is what the next page is made of.
import { el } from './util.js';
import { keyboard } from './puzzles/keyboard.js';
import { books } from './data/books.js';
import { change, gold, SEA } from './books-logic.js';

export default {
  id: 'books', title: 'The Drowned Book', host: 'library', place: 'library', keeper: 'Inky the librarian',
  task: 'Dry out a book for Inky',
  intro: 'Shh! These books hold questions, not answers. Solve a page, and the water runs off the next one. The sea has been at the words, so watch what it did to them. Gold letters are for the very end!',
  about: 'A word mystery, one soggy page at a time',
  worth: 2, // a book takes as long as two other games
  aids: { reveal: () => 'Shows the next letters of this page', truth: () => 'Says in plain words what the sea did' },
  puzzles: books.map((b) => ({ key: b.title, level: 3 })),
  create: (key) => ({ key, at: 0, typing: '', shown: 0, plain: false, hints: 0, wrong: [] }),

  mount(ctx) {
    const { state, body } = ctx, book = books.find((b) => b.title === state.key), golden = gold(book), n = book.pages.length;
    // The gold letters in the order the pages gave them, which is not the order they go in.
    const treasure = golden.flatMap((at, p) => at.map((i) => book.pages[p].word[i]));
    const page = () => book.pages[state.at];
    const word = () => page()?.word ?? book.last;
    const easy = ctx.level < 2, letterFree = ctx.level === 0 || ctx.level === 2;
    const given = () => Math.max(state.shown, letterFree && page() ? 1 : 0);
    const shelf = el('div.dried'), card = el('div.soggy'), coins = el('div.coins'), rows = el('div.rows');
    const kb = keyboard((c) => key(c)), go = el('button.big', { type: 'button', onclick: () => key('ENTER') });
    body.classList.add('library');
    body.append(shelf, card, rows, go, kb.node);
    let over = false;

    const inked = (p) => el('span.ink', { 'aria-label': book.pages[p].word }, [...book.pages[p].word].map((c, i) => el(`b${golden[p].includes(i) ? '.gold' : ''}`, {}, c)));
    const clue = () => {
      const p = page();
      if (!p) return [el('p.sea', {}, 'Every page is dry! Only the gold letters are left, and they are all mixed up.'), el('p', {}, book.question)];
      const clue = /[.?!"]$/.test(p.clue) ? p.clue : `${p.clue}.`;
      if (!state.at) return [el('p', {}, clue)];
      const from = book.pages[p.from].word, [sea, plain] = SEA[change(from, p.word, p.mark)];
      return [el('p.sea', {}, sea(from)), (easy || state.plain) && el('p.plainly', {}, plain(from)), el('p', {}, clue)];
    };
    const draw = () => {
      const w = word(), size = w.length;
      shelf.replaceChildren(...book.pages.map((_, p) => (p < state.at || over ? inked(p) : el(`span.ink.wet${p === state.at ? '.now' : ''}`, { 'aria-label': `Page ${p + 1}, still under water` }, `${p + 1}`))), el(`span.ink.wet${state.at === n && !over ? '.now' : ''}`, { 'aria-label': 'The last answer' }, '?'));
      card.replaceChildren(...(over ? [el('p', {}, book.question), el('p.solved', {}, book.last)] : clue()).filter(Boolean));
      if (over) return;
      rows.style.cssText = `--cols:${size};--rows:1`;
      rows.replaceChildren(el('div.row', {}, Array.from({ length: size }, (_, x) => {
        const ghost = !state.typing[x] && x < given();
        return el(`span.tile.live${ghost ? '.ghost' : ''}${golden[state.at]?.includes(x) ? '.golden' : ''}`, {}, ghost ? w[x] : state.typing[x] ?? '');
      })));
      if (!page()) { // no keyboard at the end, only the letters she has earned
        const left = [...state.typing];
        coins.replaceChildren(...treasure.map((c) => { const at = left.indexOf(c), used = at >= 0; if (used) left.splice(at, 1); return el('button.coin', { type: 'button', disabled: used, onclick: () => key(c) }, c); }), el('button.small', { type: 'button', onclick: () => key('ERASE') }, 'Erase'));
        if (kb.node.isConnected) kb.node.replaceWith(coins);
      }
      go.disabled = state.typing.length < size;
      go.textContent = go.disabled ? `${page() ? 'Type' : 'Use all'} ${size} letters` : page() ? 'Read it out' : 'Solve the mystery!';
      ctx.goal(book.title);
      ctx.progress(page() ? `Page ${state.at + 1} of ${n}` : 'The last answer');
    };
    const count = (list, c) => [...list].filter((x) => x === c).length;
    const spare = (c) => count(state.typing, c) < count(treasure, c);
    const turn = () => { state.typing = ''; state.shown = 0; state.plain = false; state.wrong = []; };
    const key = (c) => {
      if (over) return;
      const w = word();
      if (c === 'ERASE') state.typing = state.typing.slice(0, -1);
      else if (c === 'ENTER') {
        if (state.typing.length < w.length) return;
        if (state.typing !== w) {
          const again = state.wrong.includes(state.typing);
          if (!again) state.wrong.push(state.typing);
          ctx.sfx.soft();
          ctx.say(again ? `You tried ${state.typing} already.` : `The ink says no to ${state.typing}.`);
          state.typing = '';
        } else if (page()) {
          state.at++;
          turn();
          ctx.sfx.page();
          ctx.say(state.at === n ? 'The last page is dry!' : ['Yes! The water runs off the next page.', 'That is it! Another page dries out.', 'Right! Drip, drip, drip.'][state.at % 3]);
        } else {
          over = true;
          ctx.save();
          draw();
          rows.remove(); coins.remove();
          body.classList.add('dry');
          ctx.sfx.gold();
          ctx.goal('The book is dry, and the mystery is solved!');
          const end = el('div');
          go.replaceWith(end);
          const h = state.hints;
          ctx.done(`${book.last} it was! ${h ? 'Another book is dry, and safe on its shelf.' : 'And not one hint. Inky is waving all eight arms!'}`, true, end, !h, h > 4);
          return;
        }
      } else if (/^[A-Z]$/.test(c) && state.typing.length < w.length && (page() || spare(c))) { state.typing += c; ctx.sfx.tap(); }
      ctx.save();
      draw();
    };
    // First what the sea did, in plain words, and then one letter after another.
    const plainly = () => {
      const p = page();
      if (!p || !state.at || easy || state.plain) return null;
      state.plain = true;
      return SEA[change(book.pages[p.from].word, p.word, p.mark)][1](book.pages[p.from].word);
    };
    const letters = (k) => {
      const w = word();
      if (given() >= w.length - 1) return null;
      state.shown = Math.min(w.length - 1, given() + k);
      return `It starts with ${w.slice(0, state.shown)}.`;
    };
    const after = (text) => { if (text) { ctx.save(); draw(); } return text; };
    draw();
    return {
      key,
      hint() {
        const text = plainly() ?? letters(1);
        if (!text) { ctx.say('Only one letter to go. You can do it!'); return; }
        state.hints++;
        ctx.say(after(text));
      },
      aid: (verb, k) => (over ? null : after(verb === 'truth' ? plainly() ?? letters(1) : letters(k))),
    };
  },
};
