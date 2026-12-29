// Memory: learn a winding path past landmarks, then walk it once it fades.
import { el, svg } from '../util.js';
import { opening } from './cast.js';

const SIGNS = ['mushroom', 'pine', 'house', 'balloon', 'books', 'flower', 'tree', 'gravy', 'capy', 'biscuit', 'blueFlower', 'yuzu'];
// Columns, rows, then each round: steps, and whether to walk it backward.
const PLANS = [[4, 4, [[6], [7], [7, true]]], [4, 5, [[8], [9], [8, true]]], [5, 5, [[10], [11], [10, true]]], [5, 6, [[12], [14], [13, true]]], [5, 6, [[14], [16], [16, true]]], [6, 6, [[17], [17, true], [19, true]]], [6, 7, [[20], [20, true], [23, true]]]];

export function trail(r, cols, rows, steps) {
  for (;;) {
    const path = [r.int(cols) + cols * (rows - 1)], seen = new Set(path);
    let turns = 0, last = 0;
    while (path.length <= steps) {
      const c = path.at(-1), x = c % cols;
      const next = r.shuffle([x > 0 && c - 1, x < cols - 1 && c + 1, c >= cols && c - cols, c < cols * (rows - 1) && c + cols].filter((v) => v !== false && !seen.has(v)))[0];
      if (next === undefined) break;
      if (next - c !== last) { turns++; last = next - c; }
      path.push(next);
      seen.add(next);
    }
    if (path.length === steps + 1 && turns >= steps * 0.55 && Math.floor(path.at(-1) / cols) < rows / 2) return path;
  }
}

export default {
  id: 'map', title: 'Vanishing map', art: 'scout', host: 'scout', slot: 'trial',
  task: "Follow Scout's vanishing map",
  intro: 'I am off exploring, and I drew a map in disappearing ink. Can you remember the way?',
  about: 'Study a winding path, then walk it from memory',

  create(level, r) {
    const [cols, rows, rounds] = PLANS[level];
    return { cols, rows, rounds: rounds.map(([steps, back = false]) => {
      const spots = r.shuffle([...Array(cols * rows).keys()]);
      return { path: trail(r, cols, rows, steps), back, signs: Object.fromEntries(r.shuffle(SIGNS).slice(0, Math.min(12, Math.round(cols * rows * 0.36))).map((s, i) => [spots[i], s])) };
    }) };
  },

  mount(ctx) {
    const { body, art } = ctx, { cols, rows, rounds } = ctx.state;
    let round = 0, walking = false, at = 0, way = [], peek = false, over = false;

    const draw = () => {
      const { path, signs, back } = rounds[round];
      const seen = walking && !peek ? way.slice(0, at + 1) : path;
      const mid = (c) => `${(c % cols) * 100 + 50} ${Math.floor(c / cols) * 100 + 50}`;
      const lines = svg('svg', { viewBox: `0 0 ${cols * 100} ${rows * 100}`, class: 'trail' },
        svg('path', { d: `M${seen.map(mid).join(' L')}`, class: 'edge' }), svg('path', { d: `M${seen.map(mid).join(' L')}`, class: 'way' }));
      const start = walking ? way[0] : path[0], end = walking ? way.at(-1) : path.at(-1);
      const cells = Array.from({ length: cols * rows }, (_, c) => el(`button.plot${c === start ? '.start' : ''}${c === end ? '.end' : ''}`, { type: 'button', 'aria-label': signs[c] ?? 'Grass', onclick: () => step(c) },
        signs[c] ? el('img', { src: art[signs[c]], alt: '' }) : '',
        c === (walking ? way[at] : start) ? el('img.me', { src: art.player, alt: 'You' }) : '',
        c === start && !(walking && !at) && walking ? el('b', {}, 'Start') : c === end ? el('b', {}, walking && back ? 'Home' : 'End') : ''));
      body.replaceChildren(el('div.fit', {}, el('div.grid.map', { style: `--cols:${cols};--rows:${rows}` }, lines, cells)),
        el('div.under', {}, walking ? el('p.count', {}, `${at} of ${way.length - 1} steps`) : el('button.big', { type: 'button', onclick: go }, 'I know the way')));
      ctx.progress(`Path ${round + 1} of ${rounds.length}`);
    };
    const study = () => {
      walking = false;
      peek = false;
      at = 0;
      const { path, back } = rounds[round];
      way = back ? [...path].reverse() : path;
      ctx.goal(back ? 'Learn this path well. This time you will start at the end and walk it backward.' : 'Learn the path, turn by turn. Then it will fade away.');
      draw();
    };
    const go = () => {
      walking = true;
      ctx.sfx.tap();
      ctx.goal(rounds[round].back ? 'Now walk back home, one square at a time.' : 'Walk the path. Tap the next square, one at a time.');
      draw();
    };
    const step = (c) => {
      if (!walking || over || c === way[at]) return;
      const here = way[at], near = Math.abs((c % cols) - (here % cols)) + Math.abs(Math.floor(c / cols) - Math.floor(here / cols)) === 1;
      if (!near) return ctx.say('One square at a time. Tap a square right beside you.');
      peek = false;
      if (c !== way[at + 1]) { ctx.slip(); ctx.sfx.soft(); ctx.say('Brambles! The path does not go that way.'); return draw(); }
      at++;
      ctx.sfx.step();
      draw();
      if (at < way.length - 1) return;
      ctx.sfx.good();
      if (round === rounds.length - 1) { over = true; return ctx.done('You found your way every time.'); }
      over = true;
      ctx.goal('You made it!');
      setTimeout(() => { if (!body.isConnected) return; over = false; round++; study(); }, 1100);
    };
    opening(ctx, 'scout', ['Scout has drawn you a map in disappearing ink.', 'Study the path as long as you like. When it fades, walk it from memory.', 'The last path is walked backward, all the way home.'], 'Show me the map', study);
    return { hint() {
      if (!walking) { ctx.say('The path is showing now. Take as long as you like.'); return false; }
      peek = true;
      draw();
      ctx.say('The path is back until your next step.', false);
      return true;
    } };
  },
};
