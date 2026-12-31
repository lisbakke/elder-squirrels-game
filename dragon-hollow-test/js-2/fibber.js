// The Fibbing Dragon: three dragons describe one word on the board, and one of them fibs.
import { el, rng, plural } from './util.js';
import { fibs } from './data/fibs.js';
import { makeBoard } from './fib-maker.js';
import { NAMES, SPEAKERS, holds, whyNot } from './fibs-logic.js';

export const GUESSES = 3;
export default {
  id: 'fibs', title: 'The Fibbing Dragon', host: 'fable',
  task: "Catch Fable's Fibbing Dragon",
  intro: 'One word on my board is the real treasure. Ember, Moss and Opal all know which. Two of them tell the truth every time, and one fibs every time! Find the treasure and the fibber.',
  about: 'Find the treasure when one dragon is fibbing',
  aids: {
    burn: (n) => `Burns away ${n * 4} words that are not the treasure.`,
    chance: (n) => `Gives you ${plural(n, 'more guess', 'more guesses')}.`,
    truth: (n) => (n > 1 ? 'Knows who is fibbing!' : 'Tells you one dragon who is truthful.'),
    seek: (n) => `Lights up ${n > 1 ? 'four' : 'six'} words. The treasure is one of them.`,
  },
  puzzles: fibs.map((b, key) => ({ key, level: b.level })),
  // The boards above come first. After them the game makes its own, and steers clear of the latest answers.
  more: (level, played) => {
    const lately = played.slice(-60).map((key) => fibs[key]?.answer ?? String(key).split('-')[0]);
    const board = makeBoard(rng(Math.floor(Math.random() * 2 ** 32)), level, new Set(lately));
    return { key: `${board.answer}-${played.length}`, level, board };
  },
  // A board made here is kept with the game in hand, so leaving and coming back finds the same one.
  create: (key, level, { board }) => ({ key, board, picked: null, who: null, out: [], tried: [], honest: null, hints: 0, news: '' }),

  mount(ctx) {
    const { state, body, rules = {} } = ctx, chances = rules.one ? 1 : GUESSES, b = state.board ?? fibs[state.key], twice = b.says[0].length > 1;
    const tellers = el('div.tellers'), board = el(`div.treasures.board16${b.words.length < 16 ? '.twelve' : ''}`), lamps = el('div.sparks.verdict', { role: 'status' });
    const cross = el('button.small', { type: 'button', onclick: () => crossOut() });
    const go = el('button.big', { type: 'button', onclick: () => submit() });
    const buttons = el('div.fib-buttons', {}, cross, go);
    body.classList.add('fibbing');
    body.append(tellers, board, lamps, buttons);
    let over = false;
    const gone = (w) => state.out.includes(w) || state.tried.includes(w);

    // Once it is over, every clue shows whether it was true, and why.
    const line = (s) => {
      if (!over) return el('span', {}, s.text);
      const ok = holds(s, b.answer, b.fibber);
      return el('span', {}, el(`b.mark${ok ? '' : '.no'}`, {}, ok ? 'True: ' : 'Fib: '), s.text, ok && s.why && el('b', {}, ` ${s.why}`));
    };
    const draw = () => {
      tellers.replaceChildren(...SPEAKERS.map((id, i) => {
        const fibber = over ? i === b.fibber : state.who === i;
        const badge = fibber ? el('span.badge', {}, over ? 'The fibber!' : 'Fibber?') : !over && state.honest === i ? el('span.badge.true', {}, 'Truthful') : null;
        return el(`button.teller${fibber ? '.fibber' : ''}`, { type: 'button', 'aria-pressed': fibber, onclick: () => accuse(i) },
          el('span.teller-id', {}, el('img', { src: ctx.pic(id), alt: '' }), el('b', {}, NAMES[i])), el('span.says', {}, b.says[i].map(line)), badge);
      }));
      board.replaceChildren(...b.words.map((w) => {
        const gold = over && w === b.answer, on = !over && state.picked === w;
        return el(`button.treasure${gold ? '.gold' : ''}${on ? '.on' : ''}${!gold && (over || gone(w)) ? '.gone' : ''}${state.tried.includes(w) ? '.missed' : ''}${!over && !gone(w) && state.lit?.includes(w) ? '.scent' : ''}`, { type: 'button', style: `--n:${Math.max(6, w.length)}`, 'aria-pressed': on, 'aria-label': `${w}${!gold && gone(w) ? ', crossed out' : ''}`, onclick: () => pick(w) }, el('span', {}, w));
      }));
      const all = chances + (state.bonus ?? 0), left = all - state.tried.length;
      lamps.replaceChildren(el('span', { role: 'img', 'aria-label': `${left} of ${all} guesses left` }, Array.from({ length: all }, (_, i) => el(`b.lantern${i < left ? '.lit' : ''}`))), state.news || 'Tap the dragon who is fibbing and the word that is the treasure.');
      cross.disabled = !state.picked;
      cross.textContent = state.out.includes(state.picked) ? 'Put back' : 'Cross out';
      go.disabled = !state.picked || state.who === null || gone(state.picked);
      go.textContent = !state.picked || gone(state.picked) ? 'Pick the treasure' : state.who === null ? 'Who is fibbing?' : 'Solve it!';
      ctx.goal(twice ? 'One dragon fibs both times. Who is it, and which word is the treasure?' : 'One dragon is fibbing. Who is it, and which word is the treasure?');
      ctx.progress(`Guess ${Math.min(all, state.tried.length + 1)} of ${all}`);
    };
    // Redrawing swaps the buttons, so put the keyboard's place back.
    const redraw = () => {
      const all = () => [...body.querySelectorAll('button')], at = all().indexOf(document.activeElement);
      ctx.save();
      draw();
      if (at >= 0) all()[at]?.focus({ preventScroll: true });
    };
    const accuse = (i) => {
      if (over) return;
      state.who = state.who === i ? null : i;
      ctx.sfx.tap();
      redraw();
    };
    const pick = (w) => {
      if (over || state.tried.includes(w)) return;
      state.picked = state.picked === w ? null : w;
      ctx.sfx.tap();
      redraw();
    };
    const crossOut = () => {
      const w = state.picked;
      if (over || !w) return;
      state.out = state.out.includes(w) ? state.out.filter((x) => x !== w) : [...state.out, w];
      state.picked = null;
      ctx.sfx.rustle();
      redraw();
    };
    const submit = () => {
      if (over || go.disabled) return;
      const won = state.picked === b.answer, caught = state.who === b.fibber;
      if (!won) {
        state.tried.push(state.picked);
        state.news = whyNot(b, state.picked);
        state.picked = null;
        ctx.sfx.soft();
        if (state.tried.length < chances + (state.bonus ?? 0)) { redraw(); return; }
      }
      over = true;
      draw();
      const who = NAMES[b.fibber];
      ctx.goal(won ? `${b.answer} is the treasure!` : `The treasure was ${b.answer}. Here is who said what.`);
      lamps.replaceChildren(won ? (caught ? `${b.answer} it is, and you caught ${who} fibbing! A bonus flower blooms in the hollow.` : `${b.answer} is right! But the fibber was ${who}, not ${NAMES[state.who]}.`) : `The treasure was ${b.answer}, and ${who} was the fibber.`);
      buttons.className = 'fib-buttons end';
      if (!won) ctx.done(`The treasure was ${b.answer}, and ${who} was fibbing. Sneaky ${who}!`, false, buttons);
      else if (caught) { const n = ctx.caught(); ctx.done(`You found the treasure and caught ${who} fibbing! ${n === 1 ? 'That is your first fibber' : `That makes ${n} fibbers`} caught.`, true, buttons, !state.tried.length && !state.hints); }
      else ctx.done(`You found the treasure! The fibber was ${who}, so watch out for that one.`, true, buttons);
    };
    draw();
    return {
      key(k) { if (k === 'ENTER') submit(); },
      hint() {
        if (state.hints === 0) {
          state.honest = [0, 1, 2].find((i) => i !== b.fibber && i !== state.who) ?? [0, 1, 2].find((i) => i !== b.fibber);
          if (state.who === state.honest) state.who = null;
          ctx.say(`${NAMES[state.honest]} is telling the truth.`);
        } else if (state.hints === 1) {
          state.out = [...new Set([...state.out.filter((w) => w !== b.answer), ...b.words.filter((w) => w !== b.answer && !gone(w)).slice(0, 5)])];
          if (state.out.includes(state.picked)) state.picked = null;
          ctx.say('I crossed out some words that are not the treasure.');
        } else { ctx.say('Two hints is all I can give. You are nearly there!'); return; }
        state.hints++;
        redraw();
      },
      aid(verb, n) {
        if (over) return null;
        const wrong = rng(b.answer).shuffle(b.words.filter((w) => w !== b.answer && !gone(w)));
        const said = {
          burn() {
            const out = wrong.slice(0, Math.max(0, Math.min(n * 4, wrong.length - 2))); // some thinking is always left
            state.out = [...new Set([...state.out.filter((w) => w !== b.answer), ...out])];
            if (state.out.includes(state.picked)) state.picked = null;
            return out.length ? 'Whoosh! The burned words are not the treasure.' : null;
          },
          chance() { state.bonus = (state.bonus ?? 0) + n; return `You have ${plural(n, 'more guess', 'more guesses')} now.`; },
          truth() {
            if (n > 1) { state.who = b.fibber; return `${NAMES[b.fibber]} is the fibber!`; }
            if (state.honest !== null) return null;
            state.honest = [0, 1, 2].find((i) => i !== b.fibber && i !== state.who) ?? [0, 1, 2].find((i) => i !== b.fibber);
            if (state.who === state.honest) state.who = null;
            return `${NAMES[state.honest]} is telling the truth.`;
          },
          seek() { state.out = state.out.filter((w) => w !== b.answer); state.lit = [b.answer, ...wrong.slice(0, n > 1 ? 3 : 5)]; return 'The treasure is one of the glowing words!'; },
        }[verb]();
        if (said) redraw();
        return said;
      },
    };
  },
};
