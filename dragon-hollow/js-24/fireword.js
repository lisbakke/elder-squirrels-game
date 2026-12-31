// Fire Word: guess the secret word in six tries, with colors to steer by.
import { el, plural, rng } from './util.js';
import { keyboard } from './puzzles/keyboard.js';
import { secrets } from './data/secrets.js';
import { real } from './data/real-words.js';

export const TRIES = 6;
export function score(guess, word) {
  const out = Array(word.length).fill('no'), left = [...word];
  [...guess].forEach((c, i) => { if (c === word[i]) { out[i] = 'yes'; left[i] = null; } });
  [...guess].forEach((c, i) => {
    const k = left.indexOf(c);
    if (out[i] !== 'yes' && k >= 0) { out[i] = 'near'; left[k] = null; }
  });
  return out;
}
const known = (w) => real.has(w) || secrets.some((list) => list.includes(w));

export default {
  id: 'word', title: 'Fire Word', host: 'ember',
  task: "Guess Ember's Fire Word",
  intro: 'I am thinking of a word. You get six guesses, and I will breathe colors on the letters to help you.',
  about: 'Guess the secret word in six tries',
  // What the dragon she brings along can do here (see powers.js).
  aids: {
    burn: (n) => `Burns ${n * 5} letters that are not in the word off the keyboard.`,
    chance: (n) => `Gives you ${plural(Math.min(2, n), 'more guess', 'more guesses')}.`,
    sniff: (n) => `Sniffs out ${plural(n, 'letter')} in the word, but not where.`,
    reveal: (n) => `Shows ${plural(n, 'letter')} in the right place.`,
    truth: (n) => `Tells you how many vowels there are, and if a letter comes twice.${n > 1 ? ' And how the word ends.' : ''}`,
  },
  // Shuffled once, the same way for everybody, so the words do not come in the order of the list.
  puzzles: secrets.flatMap((list, level) => list.map((key) => ({ key, level, mix: [...key].reduce((h, c) => (h * 33 + c.charCodeAt(0)) % 9973, 7) })).sort((a, b) => a.mix - b.mix || (a.key < b.key ? -1 : 1))),
  create: (key) => ({ key, guesses: [], typing: '', shown: [] }),

  mount(ctx) {
    const { state, body, rules = {} } = ctx, word = state.key, n = word.length, most = rules.five ? TRIES - 1 : TRIES; // `rules` are a rival's tricks, in a boss battle
    const rows = el('div.rows'), kb = keyboard((c) => key(c));
    const go = el('button.big', { type: 'button', onclick: () => key('ENTER') }, 'Guess');
    body.append(el('div.fit', {}, rows), go, kb.node);
    const tries = () => most + (state.bonus ?? 0);
    const draw = () => {
      rows.style.cssText = `--cols:${n};--rows:${tries()}`;
      rows.replaceChildren(...Array.from({ length: tries() }, (_, y) => {
        const guess = state.guesses[y], live = y === state.guesses.length, marks = guess && score(guess, word);
        return el(`div.row${guess && y === state.guesses.length - 1 ? '.newest' : ''}`, {}, Array.from({ length: n }, (_, x) => {
          const hint = live && !state.typing[x] && state.shown.includes(x);
          return el(`span.tile${marks ? '.' + marks[x] : ''}${live ? '.live' : ''}${hint ? '.ghost' : ''}`, { style: `--i:${x}` }, hint ? word[x] : guess?.[x] ?? (live ? state.typing[x] : '') ?? '');
        }));
      }));
      const best = {}, rank = { no: 1, near: 2, yes: 3 };
      state.guesses.forEach((g) => score(g, word).forEach((m, i) => { if ((rank[best[g[i]]] ?? 0) < rank[m]) best[g[i]] = m; }));
      for (const [c, b] of Object.entries(kb.keys)) b.className = `key ${(!rules.dark && best[c]) || (state.burnt?.includes(c) ? 'no' : state.smelt?.includes(c) ? 'near' : '')}`;
      go.disabled = state.typing.length < n;
      go.textContent = state.typing.length < n ? `Type ${n} letters` : 'Guess this word';
      ctx.goal(state.told ? state.told : state.guesses.length ? 'Green: right place. Yellow: in the word, but somewhere else.' : `Guess the secret word. It has ${n} letters.`);
      ctx.progress(`Guess ${Math.min(tries(), state.guesses.length + 1)} of ${tries()}`);
    };
    const key = (c) => {
      if (state.guesses.length >= tries() || state.guesses.includes(word)) return;
      if (c === 'ERASE') state.typing = state.typing.slice(0, -1);
      else if (c === 'ENTER') {
        if (state.typing.length < n) return;
        if (!known(state.typing)) { ctx.sfx.soft(); ctx.say(`${state.typing} is not in my dragon dictionary.`); return; }
        if (state.guesses.includes(state.typing)) { ctx.say('You tried that one already.'); return; }
        state.guesses.push(state.typing);
        state.typing = '';
        ctx.save();
        draw();
        const took = state.guesses.length;
        if (state.guesses.at(-1) === word) { ctx.sfx.flame(); ctx.done(took === 1 ? `${word} on your very first guess! Are you a wizard?` : `The word was ${word}, and it took you ${took} guesses.`, true, null, took < 4 && !state.shown.length); }
        else if (took >= tries()) ctx.done(`The word was ${word}. That was a tough one!`, false);
        else ctx.sfx.flame();
        return;
      } else if (/^[A-Z]$/.test(c) && state.typing.length < n) { state.typing += c; ctx.sfx.tap(); }
      ctx.save();
      draw();
    };
    const used = () => new Set([...state.guesses.join(''), ...(state.burnt ?? []), ...(state.smelt ?? [])]);
    const open = () => [...word].map((_, k) => k).filter((k) => !state.shown.includes(k) && !state.guesses.some((g) => g[k] === word[k]));
    const powers = {
      burn(n) {
        const left = mixed([...'ETAOINSRLHDCUMFPGWYBVKXJQZ'].filter((c) => !word.includes(c) && !used().has(c)).slice(0, n * 5 + 3)).slice(0, n * 5);
        if (!left.length) return null;
        state.burnt = [...(state.burnt ?? []), ...left];
        return `${left.join(', ')}: burned away! None of them is in the word.`;
      },
      chance(most) { const n = Math.min(2, most); state.bonus = (state.bonus ?? 0) + n; // more rows than that get too small to read
        return `You have ${plural(n, 'more guess', 'more guesses')} now.`; },
      sniff(n) {
        const left = mixed([...new Set(word)].filter((c) => !used().has(c) && ![...state.shown].some((k) => word[k] === c))).slice(0, n);
        if (!left.length) return null;
        state.smelt = [...(state.smelt ?? []), ...left];
        return `Sniff, sniff... There is ${left.map((c) => `${'AEFHILMNORSX'.includes(c) ? 'an' : 'a'} ${c}`).join(' and ')} in the word!`;
      },
      reveal(n) {
        const left = mixed(open()).slice(0, n);
        if (!left.length) return null;
        state.shown.push(...left);
        state.gift = (state.gift ?? 0) + left.length; // her own hints are still hers
        return left.map((k) => `Letter number ${k + 1} is ${word[k]}.`).join(' ');
      },
      truth(n) {
        if (state.told) return null;
        const vowels = [...word].filter((c) => 'AEIOU'.includes(c)).length;
        state.told = `${vowels ? plural(vowels, 'vowel') : 'No vowels'} (A E I O U), and ${new Set(word).size < word.length ? 'a letter that comes twice' : 'no letter twice'}.${n > 1 ? ` It ends with ${word.at(-1)}.` : ''}`;
        return state.told;
      },
    };
    const mixed = (list) => rng(word).shuffle(list);
    draw();
    return { key, hint() {
      const i = [...word].findIndex((_, k) => !state.shown.includes(k) && !state.guesses.some((g) => g[k] === word[k]));
      if (i < 0 || state.shown.length - (state.gift ?? 0) >= 2) { ctx.say('Two hints is all I can give. You are nearly there!'); return; }
      state.shown.push(i);
      ctx.say(`Letter number ${i + 1} is ${word[i]}.`);
      ctx.save();
      draw();
    }, aid(verb, n) {
      const said = powers[verb](n);
      if (said) { ctx.save(); draw(); }
      return said;
    } };
  },
};
