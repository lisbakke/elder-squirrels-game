// Words: make words from seven letters, always using the one in the middle.
import { el, svg, mod } from '../util.js';
import { hives } from '../data/hives.js';

const GOALS = [4, 5, 7, 10, 14, 18, 22];

export default {
  id: 'blossom', title: 'Letter blossom', art: 'flower', host: 'maple', slot: 'words',
  task: "Pick words from Maple's blossom",
  intro: 'A flower with letters on its petals! How many words can you and I pick from it?',
  about: 'Make words from seven letters',

  create(level, r, turn) { return { hive: mod(turn, hives.length), order: r.shuffle([1, 2, 3, 4, 5, 6]), goal: GOALS[level], found: [], typing: '', clue: null }; },

  mount(ctx) {
    const { state, body } = ctx;
    const [letters, easyText, moreText] = hives[state.hive];
    const easy = easyText.split(' '), all = new Set([...easy, ...moreText.split(' ')]);
    const middle = letters[0].toUpperCase();
    const word = el('p.typing'), list = el('p.found-words'), flower = svg('svg', { viewBox: '-105 -108 210 216', class: 'blossom', role: 'group', 'aria-label': 'Letters' });
    const petals = [0, ...state.order];
    const draw = () => {
      word.replaceChildren(...(state.typing ? [...state.typing].map((c) => el(c === middle ? 'b' : 'span', {}, c)) : [el('i', {}, state.clue ? `Try ${state.clue}` : 'Tap letters to make a word')]));
      list.textContent = state.found.length ? state.found.map((w) => w.toUpperCase()).join('   ') : 'Your words will appear here.';
      ctx.progress(`${state.found.length} of ${state.goal} words`);
    };
    const place = () => {
      flower.replaceChildren(...petals.map((at, i) => {
        const a = ((i - 1) * Math.PI) / 3 - Math.PI / 2, x = i ? Math.cos(a) * 66 : 0, y = i ? Math.sin(a) * 66 : 0;
        const c = letters[at].toUpperCase();
        const g = svg('g', { transform: `translate(${x} ${y})`, class: i ? 'petal' : 'petal middle', tabindex: 0, role: 'button', 'aria-label': c },
          svg('circle', { r: i ? 34 : 32 }), svg('text', { y: 11 }));
        g.lastChild.textContent = c;
        g.addEventListener('pointerdown', (e) => { e.preventDefault(); key(c); });
        g.addEventListener('keydown', (e) => { if (e.key === ' ') key(c); });
        return g;
      }));
    };
    body.append(list, word, el('div.fit', {}, flower), el('div.trio', {},
      el('button.small', { type: 'button', onclick: () => key('ERASE') }, 'Erase'),
      el('button.small', { type: 'button', onclick: () => { petals.push(...petals.splice(1, 2)); place(); } }, 'Mix up'),
      el('button.big', { type: 'button', onclick: () => key('ENTER') }, 'Add word')));

    const key = (c) => {
      if (c === 'ERASE') state.typing = state.typing.slice(0, -1);
      else if (c === 'ENTER') {
        const w = state.typing.toLowerCase();
        if (!w) return;
        if (w.length < 4) ctx.say('Words need at least 4 letters. Add a little more.');
        else if (!state.typing.includes(middle)) ctx.say(`Remember to use the middle letter, ${middle}.`);
        else if (state.found.includes(w)) { ctx.say('You already have that one. Good word, though!'); state.typing = ''; }
        else if (!all.has(w)) { ctx.say('That one is not in my dictionary. Try another.'); state.typing = ''; }
        else {
          state.found.push(w);
          state.typing = '';
          state.clue = null;
          ctx.sfx.good();
          ctx.save();
          draw();
          if (state.found.length >= state.goal) return ctx.done(`You picked ${state.found.length} words.`);
          ctx.say(['Lovely!', 'Nice one!', 'Good word!'][state.found.length % 3]);
          return;
        }
      } else if (letters.toUpperCase().includes(c) && state.typing.length < 14) { state.typing += c; ctx.sfx.tap(); }
      ctx.save();
      draw();
    };
    ctx.goal(`Make ${state.goal} words of 4 letters or more. Always use the middle letter, ${middle}.`);
    place();
    draw();
    return { key, hint() {
      const w = easy.filter((x) => !state.found.includes(x)).sort((a, b) => a.length - b.length)[0];
      if (!w) return false;
      const had = state.hinted === w ? state.shown + 1 : 2;
      state.hinted = w;
      state.shown = Math.min(had, w.length);
      state.clue = w.toUpperCase().split('').map((c, i) => (i < state.shown ? c : '_')).join(' ');
      state.typing = '';
      ctx.save();
      draw();
      return true;
    } };
  },
};
