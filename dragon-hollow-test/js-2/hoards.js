// Dragon Hoards: sort sixteen treasures into four hoards of four that belong together.
import { el, rng, plural } from './util.js';
import { hoards } from './data/hoards.js';

export default {
  id: 'hoards', title: 'Dragon Hoards', host: 'opal',
  task: "Sort Opal's Dragon Hoards",
  intro: 'My treasures are all jumbled up! Can you sort them into four hoards of four? Watch out, some of them are sneaky.',
  about: 'Find four groups of four that belong together',
  aids: {
    gather: (n) => (n > 1 ? `Makes flowers bloom on ${n} pairs that belong together.` : 'Makes flowers bloom on two treasures that belong together.'),
    truth: (n) => `Tells you what ${n > 1 ? `${n} hoards are` : 'one hoard is'}, sneakiest first.`,
    chance: (n) => `Lights ${n > 1 ? `${n} more lanterns` : 'one more lantern'}.`,
    strike: () => 'Strikes one treasure from every hoard, so you know those do not go together.',
  },
  puzzles: hoards.map((_, i) => ({ key: i, level: Math.min(3, Math.floor(i / 8)) })),
  create: (key) => ({ key, order: rng(`hoard${key}`).shuffle(hoards[key].flatMap((g) => g.words)), picked: [], solved: [], tried: [], lanterns: 4, told: [] }),

  mount(ctx) {
    const { state, body, rules = {} } = ctx, groups = hoards[state.key], most = rules.two ? 2 : 4; // a rival may take two lanterns away
    state.most ??= state.lanterns = Math.min(state.lanterns, most); // once, because a dragon's power can add some
    const board = el('div.treasures'), lamps = el('div.sparks');
    const mix = el('button.small', { type: 'button', onclick: () => { state.order = rng(Math.floor(Math.random() * 1e9)).shuffle(state.order); ctx.sfx.coins(); ctx.save(); draw(); } }, 'Shuffle');
    const none = el('button.small', { type: 'button', onclick: () => { state.picked = []; draw(); } }, 'Clear');
    const go = el('button.big', { type: 'button', onclick: () => submit() }, 'Make a hoard');
    const buttons = el('div.three', {}, mix, none, go);
    body.append(board, lamps, buttons);
    const has = (g, w) => groups[g].words.includes(w);

    const mark = (w) => { const p = (state.pairs ?? []).findIndex((l) => l.includes(w)); return `${p < 0 ? '' : `.bloom${p}`}${state.struck?.includes(w) ? '.struck' : ''}`; };
    const draw = () => {
      const left = state.order.filter((w) => !state.solved.some((g) => has(g, w)));
      board.replaceChildren(
        ...state.solved.map((g) => el(`div.hoard.h${g}`, {}, el('b', {}, groups[g].name), el('span', {}, groups[g].words.join(', ')))),
        ...left.map((w) => el(`button.treasure${state.picked.includes(w) ? '.on' : ''}${mark(w)}`, { type: 'button', style: `--n:${Math.max(6, w.length)}`, 'aria-pressed': state.picked.includes(w), onclick: () => pick(w) }, el('span', {}, w))),
      );
      lamps.replaceChildren(el('span', { role: 'img', 'aria-label': `${plural(state.lanterns, 'lantern')} left` }, Array.from({ length: Math.max(most, state.lanterns) }, (_, i) => el(`b.lantern${i < state.lanterns ? '.lit' : ''}`))), state.told.length ? `${state.told.length > 1 ? 'Hoards:' : 'One hoard is:'} ${state.told.map((g) => groups[g].name).join(', and ')}` : 'A wrong hoard puts out a lantern.');
      go.disabled = state.picked.length !== 4;
      ctx.goal('Choose four that belong together.');
      ctx.progress(`${state.solved.length} of 4 hoards`);
    };
    const pick = (w) => {
      if (state.picked.includes(w)) state.picked = state.picked.filter((x) => x !== w);
      else if (state.picked.length < 4) state.picked.push(w);
      else return;
      ctx.sfx.tap();
      const at = [...board.querySelectorAll('.treasure')].findIndex((b) => b === document.activeElement);
      draw();
      if (at >= 0) board.querySelectorAll('.treasure')[at]?.focus({ preventScroll: true });
    };
    const submit = () => {
      if (state.picked.length !== 4) return;
      const key = [...state.picked].sort().join(), counts = groups.map((_, g) => state.picked.filter((w) => has(g, w)).length);
      const g = counts.indexOf(4);
      if (g < 0 && state.tried.includes(key)) { ctx.say('You tried those four already.'); return; }
      if (g >= 0) {
        state.solved.push(g);
        state.picked = [];
        state.told = state.told.filter((x) => x !== g);
        ctx.sfx.good(); ctx.sfx.coins();
        ctx.say(`${groups[g].name}!`);
      } else {
        state.tried.push(key);
        state.lanterns--;
        ctx.sfx.soft();
        if (state.lanterns) ctx.say(rules.quiet ? 'Not a hoard.' : counts.includes(3) ? 'So close! Three of those belong together.' : 'Not a hoard. Try another mix.');
      }
      const over = !state.lanterns;
      if (over) { groups.forEach((_, i) => { if (!state.solved.includes(i)) state.solved.push(i); }); state.picked = []; }
      ctx.save();
      draw();
      if (over || state.solved.length === 4) { ctx.goal(over ? 'The lanterns went out. Here is how the treasure sorts.' : 'Every treasure is in its hoard!'); lamps.replaceChildren(); buttons.className = ''; }
      if (over) ctx.done('The lanterns went out this time. Sneaky treasures!', false, buttons);
      else if (state.solved.length === 4) ctx.done(!state.tried.length ? 'You sorted every treasure without one mistake!' : 'You sorted every treasure.', true, buttons, !state.tried.length && !state.helped);
    };
    draw();
    return {
      key(k) { if (k === 'ENTER') submit(); },
      hint() {
        const g = groups.findIndex((_, i) => !state.solved.includes(i) && !state.told.includes(i));
        if (g < 0) { ctx.say('You know what every hoard is now. You can do it!'); return; }
        state.told.push(g);
        state.helped = true;
        ctx.say(`One hoard is: ${groups[g].name}`);
        ctx.save();
        draw();
      },
      aid(verb, n) {
        const open = [3, 2, 1, 0].filter((g) => !state.solved.includes(g)); // the sneakiest first
        const said = {
          gather() {
            if (open.length < 2) return null;
            state.pairs = open.slice(0, n).map((g) => rng(`pair${state.key}-${g}`).shuffle(groups[g].words).slice(0, 2));
            return n > 1 ? 'Flowers of the same color belong together!' : `${state.pairs[0].join(' and ')} belong together!`;
          },
          truth() {
            const news = open.filter((g) => !state.told.includes(g)).slice(0, n);
            state.told.push(...news);
            return news.length ? `${news.length > 1 ? 'Two hoards are' : 'One hoard is'}: ${news.map((g) => groups[g].name).join(', and ')}.` : null;
          },
          chance() { state.lanterns += n; return n > 1 ? 'More lanterns are lit!' : 'One more lantern is lit!'; },
          strike() {
            if (open.length < 2) return null;
            state.struck = open.map((g) => rng(`bolt${state.key}-${g}`).shuffle(groups[g].words)[3]);
            return 'No two of the struck treasures belong together!';
          },
        }[verb]();
        if (said) { ctx.save(); draw(); }
        return said;
      },
    };
  },
};
