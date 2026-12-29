// Words: guess the secret word from colored letters. Guess as often as you like.
import { el, mod, rng } from '../util.js';
import { words } from '../data/words.js';
import { tricky } from '../data/tricky-words.js';
import { keyboard } from './keyboard.js';

export function score(guess, word) {
  const out = Array(word.length).fill('no'), left = [...word];
  [...guess].forEach((c, i) => { if (c === word[i]) { out[i] = 'yes'; left[i] = null; } });
  [...guess].forEach((c, i) => {
    if (out[i] === 'yes') return;
    const k = left.indexOf(c);
    if (k >= 0) { out[i] = 'near'; left[k] = null; }
  });
  return out;
}

export default {
  id: 'secretword', title: 'Secret word', art: 'books', host: 'bramble', slot: 'words',
  task: "Guess Bramble's secret word",
  intro: 'I am thinking of a word. Guess as many times as you like, and the colors will guide you.',
  about: 'Guess the word, with colors to guide you',

  create(level, r, turn) {
    const n = level === 0 ? 4 : 5;
    const list = rng('secret' + n).shuffle((level < 3 ? words : tricky).filter((w) => w.word.length === n));
    return { ...list[mod(turn, list.length)], guesses: [], typing: '', shown: [], clued: level < 2 };
  },

  mount(ctx) {
    const { state, body } = ctx, n = state.word.length;
    const rows = el('div.rows'), help = el('p.clue');
    const kb = keyboard((c) => key(c));
    const go = el('button.big', { type: 'button', onclick: () => key('ENTER') }, 'Guess this word');
    body.append(help, el('div.fit.top', {}, rows), go, kb.node);
    const legend = 'Green: right place. Yellow: in the word, but in another place.';

    const draw = () => {
      const total = Math.max(4, state.guesses.length + 1);
      rows.style.cssText = `--cols:${n};--rows:${total}`;
      rows.replaceChildren(...Array.from({ length: total }, (_, y) => {
        const guess = state.guesses[y], live = y === state.guesses.length, marks = guess && score(guess, state.word);
        return el('div.row', {}, Array.from({ length: n }, (_, x) => {
          const hint = live && !state.typing[x] && state.shown.includes(x);
          const c = guess?.[x] ?? (live ? state.typing[x] : '') ?? '';
          return el(`span.tile${marks ? '.' + marks[x] : ''}${live ? '.live' : ''}${hint ? '.ghost' : ''}`, {}, hint ? state.word[x] : c);
        }));
      }));
      const best = {}, rank = { no: 1, near: 2, yes: 3 };
      state.guesses.forEach((g) => score(g, state.word).forEach((m, i) => { if ((rank[best[g[i]]] ?? 0) < rank[m]) best[g[i]] = m; }));
      for (const [c, b] of Object.entries(kb.keys)) b.className = `key ${best[c] ?? ''}`;
      help.textContent = state.guesses.length ? legend : 'Any word will do for a first guess.';
      go.disabled = state.typing.length < n;
      go.textContent = state.typing.length < n ? `Type ${n} letters` : 'Guess this word';
      ctx.goal(state.clued ? `${state.clue}. (${n} letters)` : `Guess the secret word. It has ${n} letters.`);
      ctx.progress(state.guesses.length ? `Guess ${state.guesses.length + 1}` : 'First guess');
      rows.lastChild && state.guesses.length > 3 && rows.children[state.guesses.length].scrollIntoView({ block: 'nearest' });
    };
    const key = (c) => {
      if (c === 'ERASE') state.typing = state.typing.slice(0, -1);
      else if (c === 'ENTER') {
        if (state.typing.length < n) return;
        state.guesses.push(state.typing);
        state.typing = '';
        ctx.save();
        draw();
        if (state.guesses.at(-1) === state.word) { ctx.sfx.good(); return ctx.done(`The word was ${state.word}.`); }
        if (state.guesses.length > 6) ctx.slip();
        ctx.sfx.soft();
        return;
      } else if (/^[A-Z]$/.test(c) && state.typing.length < n) { state.typing += c; ctx.sfx.tap(); }
      draw();
    };
    draw();
    return { key, hint() {
      if (!state.clued) state.clued = true;
      else {
        const solved = (i) => state.shown.includes(i) || state.guesses.some((g) => g[i] === state.word[i]);
        const i = [...state.word].findIndex((_, k) => !solved(k));
        if (i < 0) { ctx.say(`The word is ${state.word}.`, false); return true; }
        state.shown.push(i);
        ctx.say(`Letter number ${i + 1} is ${state.word[i]}.`, false);
      }
      ctx.save();
      draw();
      return true;
    } };
  },
};
