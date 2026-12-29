// Memory: see where the acorns are, then find them again.
import { el } from '../util.js';

// [leaf piles, acorns, in order?] for each round, so a game builds up as it goes.
const SIZES = [
  [[6, 3], [9, 4], [9, 4]],
  [[9, 4], [12, 5], [12, 6]],
  [[12, 6], [16, 7], [12, 4, true]],
  [[12, 6], [16, 8], [12, 5, true]],
  [[16, 8], [12, 5, true], [16, 6, true]],
  [[16, 9], [16, 6, true], [16, 7, true]],
  [[16, 7, true], [16, 8, true], [16, 9, true]],
];
const SIGNS = ['mushroom', 'flower', 'pine', 'house', 'blueFlower', 'balloon', 'gravy', 'books', 'tree', 'capy', 'biscuit', 'maple', 'hazel', 'walnut', 'yuzu', 'dumpling', 'clover', 'player'];
const ROUNDS = 3;

export default {
  id: 'acorns', title: 'Hidden acorns', art: 'acorn', host: 'hazel', slot: 'memory',
  task: 'Help Hazel find her acorns',
  intro: 'I buried my acorns under the leaves, and now I am not sure where. Will you help me look?',
  about: 'See where the acorns are, then find them',

  create(level, r) {
    return {
      round: 0,
      rounds: SIZES[level].map(([spots, acorns, ordered = false]) => ({
        ordered,
        signs: r.shuffle(SIGNS).slice(0, spots),
        hidden: r.shuffle([...Array(spots).keys()]).slice(0, acorns),
      })),
    };
  },

  mount(ctx) {
    const { state, body, art } = ctx;
    let looking, found, checked, tiles;

    const start = () => {
      const { signs } = state.rounds[state.round];
      found = new Set(); checked = new Set();
      const cols = signs.length <= 12 ? 3 : 4;
      tiles = signs.map((sign, i) => el('button.spot', { type: 'button', onclick: () => pick(i) }));
      body.replaceChildren(el('div.spots', { style: `--cols:${cols};--rows:${signs.length / cols}` }, tiles), el('div.under'));
      ctx.progress(`Round ${state.round + 1} of ${ROUNDS}`);
      look();
    };

    const draw = () => {
      const { signs, hidden, ordered } = state.rounds[state.round];
      tiles.forEach((tile, i) => {
        const has = hidden.includes(i) && (looking || found.has(i));
        tile.className = `spot${has ? ' has' : ''}${checked.has(i) ? ' empty' : ''}`;
        tile.setAttribute('aria-label', `Leaves by the ${signs[i]}${has ? (ordered ? `, acorn number ${hidden.indexOf(i) + 1}` : ', acorn here') : checked.has(i) ? ', nothing here' : ''}`);
        tile.replaceChildren(
          el('img.pile', { src: has ? art.acorn : art.leaves, alt: '' }),
          el('img.sign', { src: art[signs[i]], alt: '' }),
          has && ordered ? el('b.nth', {}, hidden.indexOf(i) + 1) : '',
        );
      });
    };

    const look = () => {
      looking = true;
      const { hidden: { length: n }, ordered } = state.rounds[state.round];
      ctx.goal(ordered ? `Remember the ${n} acorns in order, 1 to ${n}. Take as long as you like.` : `Look where the ${n} acorns are. Take as long as you like.`);
      body.querySelector('.under').replaceChildren(el('button.big', { type: 'button', onclick: hide }, 'I am ready'));
      draw();
    };

    const hide = () => {
      looking = false;
      ctx.sfx.rustle();
      const left = state.rounds[state.round].hidden.length - found.size;
      if (state.rounds[state.round].ordered) ctx.goal('Tap the leaves in order, starting from acorn number 1.');
      else ctx.goal(`Tap the leaves where you saw the ${left === 1 ? 'acorn' : 'acorns'}.`);
      tell();
      draw();
    };
    const tell = () => {
      const n = state.rounds[state.round].hidden.length;
      body.querySelector('.under').replaceChildren(el('p.count', {}, `Found ${found.size} of ${n}`));
    };

    const pick = (i) => {
      if (looking || found.has(i) || checked.has(i)) return;
      const { hidden, ordered } = state.rounds[state.round];
      if (ordered && hidden.includes(i) && hidden[found.size] !== i) {
        ctx.slip();
        ctx.sfx.soft();
        ctx.say(`There is an acorn there, but number ${found.size + 1} comes first.`);
        return;
      }
      if (hidden.includes(i)) {
        found.add(i);
        ctx.sfx.good();
        if (found.size === hidden.length) {
          draw();
          ctx.goal('You found them all!');
          const last = state.round === ROUNDS - 1;
          body.querySelector('.under').replaceChildren(el('button.big', { type: 'button', onclick: () => {
            if (last) return ctx.done();
            state.round++;
            ctx.save();
            start();
          } }, last ? 'Finish' : 'Next round'));
          return;
        }
      } else {
        checked.add(i);
        ctx.slip();
        ctx.sfx.soft();
        ctx.say('Just leaves there. Try another spot.');
      }
      tell();
      draw();
    };

    start();
    return { hint() { if (looking) return ctx.say('The acorns are showing now. Tap "I am ready" when you like.', false); look(); return true; } };
  },
};
