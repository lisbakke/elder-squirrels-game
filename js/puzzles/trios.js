// Attention: find three cards that are all alike or all different in every way.
// A card is [number, animal, color, pattern], each 0 to 2.
import { el, svg } from '../util.js';
import { store, save } from '../store.js';

const INK = '#3b2622';
const COLORS = ['#f2604f', '#5aa9f0', '#ffd23e'];
const NAMES = [
  ['1 animal', '2 animals', '3 animals'],
  ['squirrels', 'capybaras', 'tomcats'],
  ['red scarves', 'blue scarves', 'yellow scarves'],
  ['plain scarves', 'striped scarves', 'dotted scarves'],
];
// Cards on the table, trios among them, and whether scarves have patterns.
const PLANS = [[9, 2, false], [9, 3, false], [12, 3, true], [12, 4, true], [12, 5, true], [12, 6, true], [15, 8, true]];

export const isTrio = (a, b, c) => a.every((_, k) => (a[k] + b[k] + c[k]) % 3 === 0);
export function triosIn(cards) {
  const out = [];
  for (let i = 0; i < cards.length; i++) for (let j = i + 1; j < cards.length; j++) for (let k = j + 1; k < cards.length; k++) {
    if (isTrio(cards[i], cards[j], cards[k])) out.push([i, j, k]);
  }
  return out;
}

const line = { stroke: INK, 'stroke-width': 4, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' };
function animal([, kind, color, pattern]) {
  const g = svg('g');
  const add = (tag, a) => g.append(svg(tag, { ...line, ...a }));
  const both = (tag, make) => { for (const s of [-1, 1]) add(tag, make(s)); };
  if (kind === 0) {
    both('path', (s) => ({ d: `M${50 + s * 34} 40 L${50 + s * 30} 3 L${50 + s * 9} 22 Z`, fill: '#cf7a3c' }));
    add('ellipse', { cx: 50, cy: 47, rx: 36, ry: 32, fill: '#cf7a3c' });
    add('ellipse', { cx: 50, cy: 61, rx: 23, ry: 15, fill: '#fff0d2', stroke: 'none' });
    add('path', { d: 'M41 62 q4.5 6 9 0 q4.5 6 9 0', fill: 'none', 'stroke-width': 3 });
    both('circle', (s) => ({ cx: 50 + s * 27, cy: 57, r: 5, fill: '#f0958c', stroke: 'none' }));
  } else if (kind === 1) {
    both('circle', (s) => ({ cx: 50 + s * 26, cy: 17, r: 9, fill: '#9a6a48' }));
    add('rect', { x: 15, y: 14, width: 70, height: 66, rx: 26, fill: '#9a6a48' });
    add('rect', { x: 21, y: 46, width: 58, height: 34, rx: 13, fill: '#6f4730', stroke: 'none' });
    both('ellipse', (s) => ({ cx: 50 + s * 10, cy: 55, rx: 3, ry: 4, fill: INK, stroke: 'none' }));
  } else {
    both('path', (s) => ({ d: `M${50 + s * 40} 38 L${50 + s * 38} 7 L${50 + s * 14} 22 Z`, fill: '#a3a9b5' }));
    add('ellipse', { cx: 50, cy: 48, rx: 43, ry: 31, fill: '#a3a9b5' });
    for (const x of [40, 50, 60]) add('path', { d: `M${x} 20 v9`, 'stroke-width': 4 });
    add('ellipse', { cx: 50, cy: 61, rx: 20, ry: 12, fill: '#ffffff', stroke: 'none' });
    both('path', (s) => ({ d: `M${50 + s * 26} 58 l${s * 20} -4 M${50 + s * 26} 64 l${s * 20} 3`, 'stroke-width': 2.5, fill: 'none' }));
  }
  both('circle', (s) => ({ cx: 50 + s * (kind === 1 ? 21 : 17), cy: kind === 1 ? 37 : 45, r: 5, fill: INK, stroke: 'none' }));
  if (kind !== 1) add('ellipse', { cx: 50, cy: 55, rx: 5, ry: 3.5, fill: kind ? '#f0958c' : INK, stroke: 'none' });
  // The scarf is oversized on purpose: it carries two of the four clues.
  add('rect', { x: 7, y: 76, width: 86, height: 42, rx: 14, fill: COLORS[color] });
  if (pattern === 1) for (const x of [22, 36, 50, 64, 78]) add('path', { d: `M${x} 81 V113`, 'stroke-width': 6.5, 'stroke-linecap': 'butt' });
  if (pattern === 2) for (const [x, y] of [[20, 88], [40, 88], [60, 88], [80, 88], [30, 106], [50, 106], [70, 106]]) add('circle', { cx: x, cy: y, r: 5.2, fill: INK, stroke: 'none' });
  return g;
}

function picture(card) {
  const n = card[0] + 1, s = svg('svg', { viewBox: '0 0 320 122', 'aria-hidden': 'true' });
  for (let i = 0; i < n; i++) {
    const g = animal(card);
    g.setAttribute('transform', `translate(${160 - n * 53 + i * 106 + 3} 1)`);
    s.append(g);
  }
  return s;
}
const spoken = (c, patterned) => `${c[0] + 1} ${NAMES[1][c[1]]}, ${patterned ? NAMES[3][c[3]].split(' ')[0] + ' ' : ''}${NAMES[2][c[2]]}`;

export default {
  id: 'trios', title: 'Village trios', art: 'bramble', host: 'bramble', slot: 'attention',
  task: 'Find the trios with Bramble',
  intro: 'I knitted a scarf for everyone in the village, and some of them make perfect trios. Can you help me spot them?',
  about: 'Find three cards that are all alike or all different',

  create(level, r) {
    const [size, trios, patterned] = PLANS[level];
    const deck = Array.from({ length: patterned ? 81 : 27 }, (_, i) => [i % 3, Math.floor(i / 3) % 3, Math.floor(i / 9) % 3, Math.floor(i / 27)]);
    let cards;
    do cards = r.shuffle(deck).slice(0, size); while (triosIn(cards).length !== trios);
    return { cards, patterned, found: [], given: 0 };
  },

  mount(ctx) {
    const { state, body } = ctx, { cards, patterned } = state;
    const all = triosIn(cards), features = patterned ? 4 : 3;
    let picked = [], pausing = false;
    const same = (a, b) => a.join() === b.join();
    const left = () => all.filter((t) => !state.found.some((f) => same(f, t)));
    const ask = () => ctx.goal(`Find 3 cards. Number, animal, color${patterned ? ' and pattern' : ''} must each be all the same or all different.`.replace('animal, color must', 'animal and color must'));

    const tiles = cards.map((c, i) => el('button.trio-card', { type: 'button', 'aria-label': spoken(c, patterned), onclick: () => pick(i) }, picture(c)));
    const table = el('div.cards.trios', { style: `--cols:${cards.length === 12 ? 2 : 3};--rows:${cards.length === 12 ? 6 : cards.length / 3}` }, tiles);
    const shelf = el('div.found-trios');
    const how = el('button.small', { type: 'button', onclick: () => explain() }, 'How it works');
    const foot = el('div.trio-foot', {}, shelf, how);
    body.append(table, foot);

    const draw = () => {
      tiles.forEach((t, i) => { t.classList.toggle('picked', picked.includes(i)); t.setAttribute('aria-pressed', picked.includes(i)); });
      shelf.replaceChildren(...all.map((_, i) => el(`span.nut${state.found[i] ? '.got' : ''}`, {}, el('img', { src: ctx.art.goldAcorn, alt: '' }))));
      ctx.progress(`Found ${state.found.length} of ${all.length}`);
    };

    // Say exactly which clue breaks the match.
    const reason = (trio) => {
      for (let k = 0; k < features; k++) {
        const v = trio.map((c) => c[k]);
        if (new Set(v).size !== 2) continue;
        const twice = v.find((x) => v.filter((y) => y === x).length === 2), once = v.find((x) => x !== twice);
        return `Not quite. Two cards have ${NAMES[k][twice]}, but one has ${NAMES[k][once]}.`;
      }
      return '';
    };

    const pick = (i) => {
      if (pausing) return;
      if (picked.length === 3) { picked = []; ask(); }
      picked = picked.includes(i) ? picked.filter((x) => x !== i) : [...picked, i];
      ctx.sfx.tap();
      if (picked.length === 3) {
        const trio = [...picked].sort((a, b) => a - b);
        if (!isTrio(...trio.map((k) => cards[k]))) { ctx.slip(); ctx.sfx.soft(); ctx.goal(reason(trio.map((k) => cards[k]))); }
        else if (state.found.some((f) => same(f, trio))) ctx.goal('You already found that trio. Look for a new one.');
        else return win(trio);
      }
      draw();
    };

    const win = (trio) => {
      state.found.push(trio);
      state.given = 0;
      picked = trio;
      pausing = true;
      draw();
      ctx.save();
      ctx.sfx.good();
      trio.forEach((k) => tiles[k].classList.add('found'));
      if (state.found.length === all.length) return ctx.done(`You found all ${all.length} trios.`);
      ctx.goal('Yes, that is a trio!');
      setTimeout(() => {
        pausing = false;
        picked = [];
        tiles.forEach((t) => t.classList.remove('found', 'glow'));
        ask();
        draw();
      }, 1100);
    };

    const explain = () => {
      if (body.querySelector('.lesson')) return;
      const row = (list) => el('div.example', {}, list.map((c) => el('span.trio-card', {}, picture(c))));
      const p = patterned ? 1 : 0;
      const close = () => { lesson.remove(); table.hidden = false; foot.hidden = false; };
      const lesson = el('div.lesson', {},
        el('p', {}, el('b', {}, 'A trio. '), `The animal is the same on all three. The number, color${patterned ? ' and pattern' : ''} are all different.`),
        row([[0, 2, 0, 0], [1, 2, 1, p], [2, 2, 2, p * 2]]),
        el('p', {}, el('b', {}, 'Not a trio. '), 'Two scarves are blue, but one is red.'),
        row([[1, 0, 1, 0], [1, 1, 1, 0], [1, 2, 0, 0]]),
        el('button.big', { type: 'button', onclick: close }, 'Show me the cards'));
      table.hidden = foot.hidden = true;
      body.prepend(lesson);
    };

    ask();
    draw();
    if (!store.knowsTrios) { store.knowsTrios = true; save(); explain(); }

    // First one card, then a second, then the trio itself.
    return { hint() {
      if (pausing) return false;
      if (body.querySelector('.lesson')) { ctx.say('Tap "Show me the cards" first.', false); return false; }
      const trio = left()[0];
      state.given++;
      if (state.given >= 3) { ctx.say('Here is the whole trio.', false); win(trio); return true; }
      picked = [];
      ask();
      draw();
      trio.slice(0, state.given).forEach((k) => tiles[k].classList.add('glow'));
      ctx.say(state.given === 1 ? 'The glowing card is part of a trio.' : 'These two belong together. Which card completes them?', false);
      ctx.save();
      return true;
    } };
  },
};
