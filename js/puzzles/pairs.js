// Memory: matching pairs. Cards stay up until the next tap, so there is no rush.
import { el } from '../util.js';

const FACES = ['hazel', 'walnut', 'maple', 'yuzu', 'mochi', 'clover', 'biscuit', 'gravy', 'dumpling', 'acorn', 'mushroom', 'house', 'balloon', 'flower'];
const LOOKALIKES = ['yuzu', 'capy', 'capyTowel', 'capyFlower', 'capySleepy', 'biscuit', 'biscuitAwake', 'gravy', 'gravyAwake', 'dumpling', 'dumplingAwake', 'acorn', 'goldAcorn', 'flower', 'blueFlower'];
const PAIRS = [4, 6, 8, 10, 10, 12, 12];

export default {
  id: 'pairs', title: 'Photo pairs', art: 'maple', host: 'hazel', slot: 'memory',
  task: "Match Hazel's photos",
  intro: 'My photo album came apart! Every picture has a twin. Will you help me match them up?',
  about: 'Turn over cards and find the matching pictures',

  create(level, r) {
    const faces = r.shuffle(level < 4 ? FACES : LOOKALIKES).slice(0, PAIRS[level]);
    return { deck: r.shuffle([...faces, ...faces]), matched: [] };
  },

  mount(ctx) {
    const { state, body, art } = ctx;
    let up = [], misses = 0, peeking = false;
    const n = state.deck.length, cols = n <= 8 ? 2 : n <= 12 ? 3 : 4;
    const cards = state.deck.map((_, i) => el('button.card', { type: 'button', onclick: () => flip(i) }));
    body.append(el('div.cards', { style: `--cols:${cols};--rows:${Math.ceil(n / cols)}` }, cards));

    const draw = () => {
      cards.forEach((card, i) => {
        const done = state.matched.includes(i), shown = peeking || done || up.includes(i);
        card.className = `card${shown ? ' up' : ''}${done ? ' done' : ''}`;
        card.setAttribute('aria-label', shown ? state.deck[i] : 'Face-down card');
        card.replaceChildren(shown ? el('img', { src: art[state.deck[i]], alt: '' }) : el('span.back'));
      });
      ctx.progress(`${state.matched.length / 2} of ${n / 2} pairs`);
    };
    const ask = () => ctx.goal(up.length === 1 ? 'Now find the card that matches.' : 'Tap two cards to find a matching pair.');

    const flip = (i) => {
      if (peeking) { peeking = false; ask(); draw(); return; }
      if (state.matched.includes(i) || (up.length === 1 && up[0] === i)) return;
      if (up.length === 2) up = [];
      up.push(i);
      ctx.sfx.tap();
      if (up.length === 2) {
        if (state.deck[up[0]] === state.deck[up[1]]) {
          state.matched.push(...up);
          up = [];
          ctx.sfx.good();
          ctx.save();
          draw();
          if (state.matched.length === n) return ctx.done();
        } else {
          if (++misses > n / 2) ctx.slip();
          ctx.goal('Not a pair. Have a good look, then tap another card.');
          draw();
          return;
        }
      }
      ask();
      draw();
    };
    ask();
    draw();
    return { hint() { peeking = true; up = []; ctx.goal('Here they all are. Tap any card to turn them back over.'); draw(); return true; } };
  },
};
