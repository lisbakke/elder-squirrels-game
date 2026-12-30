// Memory and deduction: hear each story once, then name the one who fibbed.
import { el } from '../util.js';
import { PEOPLE, opening, face } from './cast.js';

const PLACES = ['the hot spring', 'the bookstall', 'the flower table', 'the duck pond', 'the windmill'];
const LOOT = ['the golden acorn', "Maple's acorn pie", "Hazel's best teapot", 'the village bell'];
const COUNT = ['nobody', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
const SIZES = [4, 5, 5, 6, 7, 8, 9];

// `at` maps each person to a place number; -1 is the scene of the crime.
function holds(s, at) {
  const here = (p) => Object.keys(at).filter((w) => at[w] === p);
  if (s.kind === 'with') return at[s.who] === s.place;
  if (s.kind === 'alone') return here(s.place).length === 1;
  if (s.kind === 'count') return here(s.place).length === s.n;
  if (s.kind === 'saw') return at[s.who] === s.place;
  return here(s.place).length === 0;
}
// Could `thief` be the fibber, with everybody else telling the truth?
export function fits(stories, thief) {
  const at = Object.fromEntries(stories.map((s) => [s.id, s.id === thief ? -1 : s.place]));
  return stories.every((s) => s.id === thief || holds(s.extra, at));
}

function tell(id, at, r) {
  const place = at[id], company = Object.keys(at).filter((w) => w !== id && at[w] === place);
  const options = [];
  if (company.length) options.push({ kind: 'with', who: r.pick(company), place }, { kind: 'count', n: company.length + 1, place });
  else options.push({ kind: 'alone', place });
  const other = r.int(PLACES.length), there = Object.keys(at).filter((w) => at[w] === other);
  if (other !== place) options.push(there.length ? { kind: 'saw', who: r.pick(there), place: other } : { kind: 'empty', place: other });
  return r.pick(options);
}

export function say(s) {
  const e = s.extra, p = PLACES[e.place], who = PEOPLE[e.who];
  const more = { with: `${who} was there with me.`, alone: 'I was the only one there.', count: `There were ${COUNT[e.n]} of us there.`, saw: `On my way, I saw ${who} at ${p}.`, empty: `I passed ${p} too, and nobody was there.` }[e.kind];
  return `I was at ${PLACES[s.place]}. ${more}`;
}

export default {
  id: 'heist', title: 'Great Acorn Heist', art: 'dumpling', host: 'dumpling', slot: 'trial',
  task: "Help Dumpling catch the fibber",
  intro: 'Psst. Somebody has been naughty, and I saw everyone from my roof. Will you help me find out who did it?',
  about: 'Hear each story once, then catch the fibber',

  create(level, r) {
    for (;;) {
      const ids = r.shuffle(Object.keys(PEOPLE)).slice(0, SIZES[level]), thief = r.pick(ids);
      const claimed = Object.fromEntries(ids.map((id) => [id, r.int(PLACES.length)])), truth = { ...claimed, [thief]: -1 };
      const stories = ids.map((id) => ({ id, place: claimed[id], extra: tell(id, id === thief ? claimed : truth, r) }));
      if (ids.filter((id) => fits(stories, id)).join() === thief) return { stories, thief, loot: r.pick(LOOT) };
    }
  },

  mount(ctx) {
    const { body } = ctx, { stories, thief, loot } = ctx.state;
    const heard = new Set();
    let now = null, naming = false, again = false, over = false;
    const cards = stories.map((s) => el('button.who', { type: 'button', onclick: () => tap(s) }, face(ctx, s.id, PEOPLE[s.id])));
    const under = el('div.under');

    const draw = () => {
      cards.forEach((c, i) => {
        const { id } = stories[i];
        c.className = `who${now === id ? ' here' : ''}${heard.has(id) && !again && !naming && now !== id ? ' heard' : ''}`;
      });
      ctx.progress(`Heard ${heard.size} of ${stories.length}`);
      under.replaceChildren(naming
        ? el('button.small', { type: 'button', onclick: () => { naming = false; ask(); } }, 'Not yet')
        : el(`button.big${heard.size < stories.length ? '.plain' : ''}`, { type: 'button', onclick: () => { naming = true; again = false; now = null; ctx.goal('Whose story cannot be true? Tap the culprit.'); draw(); } }, 'I know who did it'));
    };
    const ask = () => {
      now = null;
      ctx.goal(again ? 'Tap anyone to hear their story again.' : heard.size === stories.length ? 'You have heard everyone. Only one of them fibbed.' : 'Tap a villager to hear their story. You only hear it once, so listen well.');
      draw();
    };
    const tap = (s) => {
      if (over) return;
      if (naming) return accuse(s.id);
      if (heard.has(s.id) && !again) { ctx.say(`${PEOPLE[s.id]} has already told you. Use a hint to hear a story again.`); return; }
      again = false;
      heard.add(s.id);
      now = s.id;
      ctx.sfx.tap();
      ctx.goal(`${PEOPLE[s.id]}: "${say(s)}"`);
      draw();
    };
    const accuse = (id) => {
      if (id !== thief) {
        ctx.slip();
        ctx.sfx.soft();
        naming = false;
        again = true;
        ask();
        ctx.say(`${PEOPLE[id]} is telling the truth. You may hear one story again.`);
        return;
      }
      over = true;
      ctx.sfx.good();
      ctx.goal(`Case closed! ${PEOPLE[thief]} took ${loot}, and has promised to give it back.`);
      ctx.progress('Solved');
      // Lay every story out, so the fib can be enjoyed.
      body.replaceChildren(el('div.stories', {}, [...stories].sort((a, b) => (b.id === thief) - (a.id === thief)).map((s) => el(`div.story${s.id === thief ? '.fib' : ''}`, {}, el('img', { src: ctx.art[s.id], alt: '' }), el('p', {}, el('b', {}, PEOPLE[s.id]), ` ${say(s)}`)))),
        el('div.under', {}, el('button.big', { type: 'button', onclick: () => ctx.done() }, 'Case closed')));
    };

    opening(ctx, 'dumpling', [`Someone has taken ${loot}!`, `It happened at the old oak. ${COUNT[stories.length][0].toUpperCase() + COUNT[stories.length].slice(1)} villagers were out and about, and the culprit is pretending to have been somewhere else.`, 'Everyone else is telling the truth. You will hear each story only once.'], 'Start asking', () => {
      body.replaceChildren(el('div.cards.people', { style: `--cols:${stories.length <= 4 ? 2 : 3};--rows:${Math.ceil(stories.length / (stories.length <= 4 ? 2 : 3))}` }, cards), under);
      ask();
    });
    return { hint() {
      if (!cards[0].isConnected || over) return false;
      naming = false;
      again = true;
      ask();
      return true;
    } };
  },
};
