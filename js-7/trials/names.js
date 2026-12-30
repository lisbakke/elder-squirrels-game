// Recall: name a famous person or place from hints that get easier.
import { el } from '../util.js';
import { store, save } from '../store.js';
import { people, places } from '../data/famous.js';
import { nameMatch } from '../fuzzy.js';
import { opening } from './cast.js';

const ROUNDS = 5;
const today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
const outline = (name, share) => name.split(' ').map((w) => [...w].map((c, i) => (i < Math.max(1, Math.round(w.length * share)) ? c : '_')).join(' ')).join('    ');

export default {
  id: 'names', title: 'Who and where', art: 'luna', host: 'luna', slot: 'trial',
  task: "Name the famous with Luna",
  intro: 'Whoo is it? And where? I have clues about famous people and places. Can you name them?',
  about: 'Name famous people and places from clues',

  create(level, r) {
    const seen = new Set(store.namesSeen ?? []), back = store.namesBack ?? {};
    const deal = (list, n) => {
      const due = list.filter((x) => back[x.name] <= today());
      const fresh = r.shuffle(list.filter((x) => !seen.has(x.name) && !(x.name in back))), rest = r.shuffle(list.filter((x) => seen.has(x.name) && !due.includes(x)));
      return [...r.shuffle(due).slice(0, 1), ...fresh, ...rest].slice(0, n);
    };
    return { list: r.shuffle([...deal(people, 3), ...deal(places, 2)]).map((x) => x.name), round: 0, shown: level < 3 ? 2 : 1, open: level < 3 ? 2 : 1, full: level > 3, most: level > 4 ? 4 : 6 };
  },

  mount(ctx) {
    const { body, state } = ctx, all = [...people, ...places];
    let one, over = false;
    const input = el('input.answer', { type: 'text', autocomplete: 'off', autocapitalize: 'words', spellcheck: false, placeholder: 'Type the name', 'aria-label': 'Your answer', enterKeyHint: 'done' });
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); check(); } });
    const clues = el('ol.clues');

    const show = () => {
      one = all.find((x) => x.name === state.list[state.round]);
      over = false;
      input.value = '';
      ctx.goal(one.place ? 'Which famous place is this?' : 'Who is this famous person?');
      ctx.progress(`${state.round + 1} of ${ROUNDS}`);
      body.replaceChildren(el('div.asking', {}, input, el('div.duo', {},
        el('button.small', { type: 'button', onclick: hint }, 'Another clue'), el('button.big', { type: 'button', onclick: check }, 'Check')), clues,
      el('button.small.pass', { type: 'button', onclick: () => finish(false) }, 'Tell me the answer')));
      draw();
    };
    // Four clues, then the first letters, then half of the name.
    const draw = () => {
      const lines = one.hints.slice(0, state.shown).map((h) => el('li', {}, h));
      if (state.shown > 4) lines.push(el('li.letters', {}, outline(one.name, state.shown > 5 ? 0.5 : 0)));
      clues.replaceChildren(...lines.reverse());
    };
    const hint = () => {
      if (over) return;
      if (state.shown >= state.most) { ctx.say('That was the last clue. Take a guess, or ask me for the answer.'); return; }
      state.shown++;
      ctx.sfx.tap();
      draw();
      ctx.save();
    };
    const check = () => {
      if (over) return;
      if (!input.value.trim()) return ctx.say('Type a name first. A close spelling is fine.');
      const m = nameMatch(input.value, one);
      if (m === 'yes' || (m === 'last' && !state.full)) return finish(true);
      ctx.sfx.soft();
      if (m === 'last') return ctx.say('Yes, that is the last name! What is the first?');
      if (m === 'first') return ctx.say('Yes, that is the first name! What is the rest?');
      ctx.slip();
      ctx.say('Not that one. Have another guess, or ask for another clue.');
    };
    const finish = (right) => {
      if (over) return;
      over = true;
      input.blur();
      if (right) ctx.sfx.good(); else { ctx.sfx.soft(); ctx.slip(); ctx.slip(); }
      // Names that would not come are asked again another day.
      store.namesSeen = [...(store.namesSeen ?? []).filter((x) => x !== one.name), one.name];
      if (store.namesSeen.length > all.length - 12) store.namesSeen = store.namesSeen.slice(-30);
      store.namesBack ??= {};
      if (right && state.shown < 5) delete store.namesBack[one.name]; else store.namesBack[one.name] = today() + 2;
      const last = state.round === state.list.length - 1;
      ctx.goal(right ? 'Yes, you got it!' : 'Here is the answer. It will come around again.');
      body.replaceChildren(el('div.scene', {}, el('h2', {}, one.name), one.hints.map((h) => el('p', {}, h)),
        el('button.big', { type: 'button', onclick: () => {
          if (last) return ctx.done();
          state.round++;
          state.shown = state.open;
          ctx.save();
          show();
        } }, last ? 'Finish' : 'Next one')));
      save();
    };
    if (state.round || state.shown > state.open) show();
    else opening(ctx, 'luna', ['It is on the tip of my tongue...', 'Name three famous people and two famous places from my clues. They start out sly and get easier.', state.full ? 'I would like first and last names, but spelling does not matter much.' : 'A last name is enough, and spelling does not matter much.'], 'Give me a clue', show);
    return { hint: () => { if (clues.isConnected) hint(); return false; } };
  },
};
