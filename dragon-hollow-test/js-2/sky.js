// Sky Paths: fly from cloud to cloud, spell one word after another, pick up every star and reach the castle.
import { el, svg, rng } from './util.js';
import { skies } from './data/skies.js';
import { COLS, around, makeSky, fits } from './sky-logic.js';

export default {
  id: 'sky', title: 'Sky Paths', host: 'sky', place: 'sky', keeper: 'Cirrus the cloud whale',
  task: 'Fly the Sky Paths with Cirrus',
  intro: 'Fly from the bottom clouds up to the castle! Spell the words on your flight plan, one right after another. A cloud melts once you have flown through it. Many words fit, but only one path picks up all the stars and gets there.',
  about: 'Spell your way up through the clouds to the castle',
  worth: 2,
  aids: { reveal: (n) => `Flies the next ${n === 1 ? 'cloud' : `${n} clouds`} of the true path`, seek: () => 'Finds the cloud where the path begins', truth: () => 'Says how much of your flight is right' },
  puzzles: [],
  more: (level) => ({ key: `s${Math.floor(Math.random() * 2 ** 32).toString(36)}`, level }),
  create: (key, level) => ({ key, sky: makeSky(rng(key), level), path: [], ends: [], hints: 0, begin: level < 2 }),

  mount(ctx) {
    const { state, body } = ctx, { letters, kinds, stars, path: truth, ends: stops } = state.sky, rows = letters.length / COLS, near = around(rows);
    const plan = el('ol.plan'), board = el('div.heaven', { style: `--rows:${rows}` }), lines = svg('svg', { viewBox: `0 0 ${COLS + 0.5} ${rows * 0.86 + 0.14}`, 'aria-hidden': 'true' });
    const at = (c) => { const y = Math.floor(c / COLS); return [(c % COLS) + (y % 2) / 2 + 0.5, y * 0.86 + 0.5]; };
    const clouds = [...letters].map((c, i) => el('button.puff', { type: 'button', style: `--x:${at(i)[0]};--y:${at(i)[1]}`, onclick: (e) => { if (!e.detail) step(i); } }, el('span', {}, c), stars.includes(i) && el('i.starry', {}, '★')));
    const me = el('img.flyer', { src: ctx.me, alt: '' }), castle = el('div.high-castle', { 'aria-hidden': 'true' }, 'CASTLE');
    const back = el('button.small', { type: 'button', onclick: () => undo() }, 'Fly back'), land = el('button.big', { type: 'button', onclick: () => touchDown() }), low = el('div.pair', {}, back, land);
    board.append(castle, lines, ...clouds, me);
    body.classList.add('skyward');
    body.append(plan, el('div.fit', {}, board), low);
    let over = false;
    const from = () => state.ends.at(-1) ?? 0;
    const now = () => state.path.slice(from()).map((c) => letters[c]).join('');
    const spelled = (k) => state.path.slice(state.ends[k - 1] ?? 0, state.ends[k]).map((c) => letters[c]).join('');
    const canGo = (c) => !state.path.includes(c) && state.ends.length < kinds.length && (state.path.length ? near[state.path.at(-1)].includes(c) : c >= (rows - 1) * COLS);
    const sit = (c) => { const [x, y] = c === undefined ? [(COLS + 0.5) / 2, rows * 0.86 + 0.8] : at(c); me.style.setProperty('--x', x); me.style.setProperty('--y', y); };

    const draw = () => {
      const k = state.ends.length, word = now(), ok = k < kinds.length && fits(kinds[k], word);
      plan.replaceChildren(...kinds.map((id, i) => el(`li${i < k ? '.flown' : i === k && !over ? '.now' : ''}`, {}, el('small', {}, skies[id].name), el('b', {}, i < k ? spelled(i) : i === k && word ? word : '\u00a0'))));
      clouds.forEach((b, c) => {
        const i = state.path.indexOf(c), done = i >= 0 && i < from();
        b.className = `puff${done ? ' done' : i >= 0 ? ' on' : ''}${i >= 0 && i === state.path.length - 1 ? ' last' : ''}${canGo(c) && !over ? ' near' : ''}${state.begin && c === truth[0] && !state.path.length ? ' begin' : ''}`;
        b.setAttribute('aria-label', `${letters[c]}${stars.includes(c) ? ', star' : ''}${i >= 0 ? ', flown' : ''}`);
      });
      lines.replaceChildren(...(state.path.length > 1 ? [svg('polyline', { points: state.path.map((c) => at(c).join()).join(' ') })] : []));
      sit(state.path.at(-1));
      const got = stars.filter((s) => state.path.includes(s)).length;
      ctx.progress(`${got} of ${stars.length} stars`);
      back.disabled = !state.path.length;
      land.disabled = !ok;
      land.textContent = ok ? `Land on ${word}!` : word ? `${word}...` : `Next: ${skies[kinds[Math.min(k, kinds.length - 1)]].name}`;
    };
    const redraw = () => { ctx.save(); draw(); };
    const cut = (n) => { state.path.length = n; while ((state.ends.at(-1) ?? 0) > n || (state.ends.length && state.ends.at(-1) === 0)) state.ends.pop(); };
    const step = (c) => {
      if (over) return;
      const i = state.path.indexOf(c);
      if (i >= 0) { if (i === state.path.length - 1) return; cut(i + 1); ctx.sfx.rustle(); } else if (canGo(c)) { state.path.push(c); if (stars.includes(c)) ctx.sfx.spark(); else ctx.sfx.tap(now().length); } else return;
      redraw();
    };
    const undo = () => {
      if (over || !state.path.length) return;
      // After a landing, it goes back into the word that was just flown.
      if (!now() && state.ends.length) state.ends.pop(); else state.path.pop();
      ctx.sfx.rustle();
      redraw();
    };
    const touchDown = () => {
      const k = state.ends.length, word = now();
      if (over || k >= kinds.length || !fits(kinds[k], word)) return;
      if (k === kinds.length - 1) {
        const missed = stars.filter((s) => !state.path.includes(s)).length;
        if (state.path.at(-1) >= COLS) { ctx.sfx.soft(); ctx.say(`${word} fits, but the castle is too far from here. The last cloud must be in the top row.`); return; }
        if (missed) { ctx.sfx.soft(); ctx.say(`You reached the castle, but ${missed === 1 ? 'a star is' : `${missed} stars are`} still out there. Find another path!`); return; }
        state.ends.push(state.path.length);
        arrive();
        return;
      }
      state.ends.push(state.path.length);
      ctx.sfx.good();
      redraw();
    };
    const arrive = () => {
      over = true;
      ctx.save();
      draw();
      ctx.sfx.gold();
      board.classList.add('won');
      const end = el('div'), h = state.hints;
      low.replaceWith(end);
      // One more flight along the whole path, and in through the gate.
      state.path.forEach((c, i) => setTimeout(() => sit(c), i * 110));
      setTimeout(() => { me.style.setProperty('--x', (COLS + 0.5) / 2); me.style.setProperty('--y', -0.25); }, state.path.length * 110);
      ctx.done(`${kinds.map((_, i) => spelled(i)).join(', ')}! You flew all the way up to the castle${h ? '.' : ' without one hint. The clouds are clapping!'}`, true, end, !h, h > 5);
    };

    // A finger can draw the path, or tap cloud by cloud.
    let drag = false;
    const cloudAt = (e, reach) => {
      const box = lines.getBoundingClientRect(), u = box.width / (COLS + 0.5), x = (e.clientX - box.left) / u, y = (e.clientY - box.top) / u;
      let best = -1, d = reach;
      clouds.forEach((_, c) => { const [a, b] = at(c), k = Math.hypot(a - x, b - y); if (k < d) { d = k; best = c; } });
      return best;
    };
    board.onpointerdown = (e) => { const c = cloudAt(e, 0.55); if (c < 0) return; drag = true; board.setPointerCapture(e.pointerId); step(c); };
    board.onpointermove = (e) => { if (!drag) return; const c = cloudAt(e, 0.36), last = state.path.at(-1); if (c < 0 || c === last) return; if (c === state.path.at(-2) && state.path.length > from() + 1) undo(); else if (!state.path.includes(c)) step(c); };
    board.onpointerup = board.onpointercancel = () => { drag = false; };

    // How much of her flight is on the true path.
    const right = () => { let n = 0; while (n < state.path.length && state.path[n] === truth[n]) n++; return n; };
    const forward = (n) => {
      const good = right();
      if (good === truth.length) return null;
      const off = state.path.length > good;
      state.path = truth.slice(0, off ? good : Math.min(truth.length, good + n));
      state.ends = stops.filter((s) => s < state.path.length);
      if (off && !good) state.begin = true;
      redraw();
      return off ? (good ? `The path is right up to ${letters[truth[good - 1]]}. After that it goes another way.` : 'The path begins at another cloud. It is the glowing one.') : `The next cloud is ${letters[state.path.at(-1)]}.`;
    };
    draw();
    return {
      key(k) { if (k === 'ENTER') touchDown(); else if (k === 'ERASE') undo(); else { const c = [...letters].map((_, i) => i).filter((i) => letters[i] === k && canGo(i)); if (c.length === 1) step(c[0]); } },
      hint() {
        const text = forward(1);
        if (!text) { ctx.say('You are on the true path. Land!'); return; }
        state.hints++;
        ctx.save();
        ctx.say(text);
      },
      aid(verb, n) {
        if (over) return null;
        if (verb === 'seek') { if (state.begin || right()) return null; state.begin = true; cut(0); redraw(); return 'The path begins at the glowing cloud.'; }
        if (verb === 'truth') { const good = right(); if (!state.path.length) return null; return good === state.path.length ? 'Every cloud so far is right!' : good ? `The first ${good === 1 ? 'cloud is' : `${good} clouds are`} right. After that it goes another way.` : 'The path begins at another cloud.'; }
        return forward(n);
      },
    };
  },
};
