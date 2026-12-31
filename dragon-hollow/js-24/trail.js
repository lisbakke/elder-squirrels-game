// Treasure Trail: every letter on the board belongs to a hidden word, and all the words share a secret.
import { el, svg, plural } from './util.js';
import { trails } from './data/trails.js';

const W = 6, H = 8;
const at = (c) => [c % W, Math.floor(c / W)];
const touching = (a, b) => { const [x, y] = at(a), [u, v] = at(b); return a !== b && Math.abs(x - u) < 2 && Math.abs(y - v) < 2; };

export default {
  id: 'trail', title: 'Treasure Trail', host: 'moss',
  task: "Follow Moss's Treasure Trail",
  intro: 'I hid a trail of words in the letters. Work out what they have in common, and find the Golden Word!',
  about: 'Trace hidden words that share a secret',
  aids: {
    gather: (n) => `Makes flowers bloom where ${2 * n + 1} hidden words begin.`,
    seek: (n) => (n > 1 ? 'Lights up every letter of the Golden Word.' : 'Shows where the Golden Word begins and ends.'),
    sniff: (n) => `Lights up the letters of ${plural(n, 'hidden word')}.`,
    strike: (n) => `Draws the whole path of ${plural(n, 'hidden word')}.`,
  },
  puzzles: trails.map((t) => ({ key: t.golden, level: t.level })),
  create: (key, level) => ({ key, found: [], extra: [], sparks: level === 3 ? 0 : 3, hinted: null, shown: false }),

  mount(ctx) {
    const { state, body, level, rules = {} } = ctx, t = trails.find((x) => x.golden === state.key);
    const words = Object.keys(t.paths), others = new Set(t.extra.split(' ')), letters = Array(W * H);
    for (const w of words) t.paths[w].forEach((c, i) => { letters[c] = w[i]; });
    const free = level === 0; // the youngest dragons get hints for nothing
    let path = [], dragging = false, moved = false;

    const lines = svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'strings' });
    const cells = letters.map((c) => el('span.gem', {}, c));
    const board = el('div.trail-board', { role: 'img' }, lines, cells);
    const word = el('div.typing'), sparks = el('div.sparks');
    const check = el('button.big', { type: 'button', onclick: () => submit() }, 'Check word');
    const clear = el('button.small', { type: 'button', onclick: () => { path = []; draw(); } }, 'Clear');
    body.append(word, el('div.fit', {}, board), sparks, el('div.pair', {}, clear, check));

    const taken = () => new Set(state.found.flatMap((w) => t.paths[w]));
    const line = (p, kind) => svg('polyline', { points: p.map((c) => at(c).map((v) => v + 0.5).join()).join(' '), class: kind });
    const draw = () => {
      const done = new Map(state.found.flatMap((w) => t.paths[w].map((c) => [c, w === t.golden ? 'gold' : 'got'])));
      const hint = state.hinted && !state.found.includes(state.hinted) ? t.paths[state.hinted] : [];
      // What her dragon did stays until those words are found.
      const missing = (list) => (list ?? []).filter((w) => !state.found.includes(w));
      const glow = missing([...(state.glow ?? []), ...(state.traced ?? [])]).flatMap((w) => t.paths[w]).concat(hint);
      const bloom = missing(state.bloom).map((w) => t.paths[w][0]), ends = missing(state.ends).flatMap((w) => [t.paths[w][0], t.paths[w].at(-1)]);
      cells.forEach((n, c) => { n.className = `gem ${done.get(c) ?? ''} ${path.includes(c) ? 'on' : ''} ${path.at(-1) === c ? 'last' : ''} ${glow.includes(c) ? 'hinted' : ''} ${bloom.includes(c) ? 'bloom' : ''} ${ends.includes(c) ? 'end' : ''}`; });
      lines.replaceChildren(...state.found.map((w) => line(t.paths[w], w === t.golden ? 'gold' : 'got')), ...(state.shown && hint.length ? [line(hint, 'clue')] : []), ...missing(state.traced).map((w) => line(t.paths[w], 'clue')), ...(path.length > 1 ? [line(path, 'on')] : []));
      word.replaceChildren(path.length ? path.map((c) => letters[c]).join('') : el('i', {}, 'Drag or tap through the letters'));
      sparks.replaceChildren(...(free ? ['Tap Hint whenever you like.'] : [el('span', {}, [0, 1, 2].map((i) => el(`b.spark${i < state.sparks ? '.lit' : ''}`))), state.sparks >= 3 ? 'A hint is ready!' : 'Other real words fill this up for a hint.']));
      check.disabled = path.length < 4;
      const wait = rules.clue ? 3 - state.found.length : 0; // a rival can hide the clue for a while
      ctx.goal(wait > 0 ? `The clue is hidden! Find ${wait} more ${wait === 1 ? 'word' : 'words'} to see it.` : `Clue: ${t.clue}`);
      ctx.progress(`${state.found.length} of ${words.length} words`);
      board.setAttribute('aria-label', `Letters, row by row: ${Array.from({ length: H }, (_, y) => letters.slice(y * W, y * W + W).join(' ')).join(', ')}`);
    };

    // A theme word counts however it was traced, and lands on its own letters.
    const submit = () => {
      const w = path.map((c) => letters[c]).join('');
      path = [];
      if (w.length < 4) ctx.say(w.length > 1 ? 'Words need four letters or more.' : '');
      else if (words.includes(w) && !state.found.includes(w)) {
        state.found.push(w);
        if (state.hinted === w) { state.hinted = null; state.shown = false; }
        if (w === t.golden) ctx.sfx.gold(); else ctx.sfx.good();
        ctx.say(w === t.golden ? `The Golden Word: ${w}!` : `${w}! That is on the trail.`);
      } else if (others.has(w)) {
        if (state.extra.includes(w)) ctx.say(`You already found ${w}.`);
        else {
          state.extra.push(w);
          state.sparks = Math.min(3, state.sparks + 1);
          ctx.sfx.spark();
          ctx.say(free || state.sparks >= 3 ? `${w} is a real word, but not on this trail.` : `${w} is a real word. One more spark!`);
        }
      } else { ctx.sfx.soft(); ctx.say(`${w} is not on the trail.`); }
      ctx.save();
      draw();
      if (state.found.length === words.length) ctx.done(`The Golden Word was ${t.golden}, and you found all ${words.length} words.`, true, null, !state.helped);
    };

    const cellAt = (e, slack) => {
      const b = board.getBoundingClientRect(), x = ((e.clientX - b.left) / b.width) * W, y = ((e.clientY - b.top) / b.height) * H;
      const i = Math.floor(x), j = Math.floor(y);
      if (i < 0 || j < 0 || i >= W || j >= H || Math.hypot(x - i - 0.5, y - j - 0.5) > slack) return -1;
      const c = j * W + i;
      return taken().has(c) ? -1 : c;
    };
    const extend = (c) => {
      if (c < 0 || c === path.at(-1)) return false;
      if (c === path.at(-2)) path.pop(); // sliding back undoes the last letter
      else if (path.includes(c) || (path.length && !touching(path.at(-1), c))) return false;
      else path.push(c);
      ctx.sfx.tap(path.length);
      draw();
      return true;
    };
    board.onpointerdown = (e) => {
      const c = cellAt(e, 0.7);
      if (c < 0) return;
      e.preventDefault();
      board.setPointerCapture(e.pointerId);
      dragging = true; moved = false;
      if (path.length > 1 && c === path.at(-1)) { dragging = false; submit(); return; } // tap the last letter again to check
      if (path.length && !extend(c)) { path = [c]; draw(); } else if (!path.length) extend(c);
    };
    board.onpointermove = (e) => { if (dragging && extend(cellAt(e, 0.4))) moved = true; };
    board.onpointerup = () => { if (dragging && moved) submit(); dragging = false; };
    board.onpointercancel = () => { if (moved) path = []; dragging = false; draw(); };
    // The board listens to pointers alone, so the browser's own touch gestures can stay out of it.
    board.addEventListener('touchstart', (e) => { if (e.cancelable) e.preventDefault(); }, { passive: false });
    draw();

    return {
      key(k) { if (k === 'ENTER' && path.length > 3) submit(); if (k === 'ERASE') { path.pop(); draw(); } },
      hint() {
        const again = state.hinted && !state.found.includes(state.hinted);
        if (again && state.shown) { ctx.say('Follow the dotted line!'); return; }
        if (!free && state.sparks < 3) { ctx.say(`Find ${3 - state.sparks} more real ${state.sparks === 2 ? 'word' : 'words'} for a hint.`); return; }
        if (again) state.shown = true;
        else state.hinted = words.filter((w) => w !== t.golden && !state.found.includes(w))[0] ?? t.golden;
        if (!free) state.sparks = 0;
        state.helped = true;
        ctx.say(again ? 'Follow the dotted line!' : 'The glowing letters make a word.');
        ctx.save();
        draw();
      },
      aid(verb, n) {
        const left = words.filter((w) => w !== t.golden && !state.found.includes(w) && w !== state.hinted && ![state.glow, state.traced, state.bloom].some((l) => l?.includes(w)));
        const some = (count) => left.slice(0, count), golden = !state.found.includes(t.golden);
        const said = {
          gather() { state.bloom = some(2 * n + 1); return state.bloom.length ? 'Flowers bloom where hidden words begin!' : null; },
          seek() { if (!golden) return null; if (n > 1) state.glow = [...(state.glow ?? []), t.golden]; else state.ends = [t.golden]; return n > 1 ? 'The Golden Word is glowing!' : 'The Golden Word runs between the two golden letters!'; },
          sniff() { const got = some(n); state.glow = [...(state.glow ?? []), ...got]; return got.length ? `The glowing letters make ${got.length > 1 ? `${got.length} words` : 'a word'}.` : null; },
          strike() { state.traced = some(n); return state.traced.length ? 'Follow the lightning!' : null; },
        }[verb]();
        if (said) { ctx.save(); draw(); }
        return said;
      },
    };
  },
};
