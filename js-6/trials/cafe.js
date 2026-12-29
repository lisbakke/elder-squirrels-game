// Memory: take orders, survive the changes of mind, and serve from memory.
import { el, svg } from '../util.js';
import { PEOPLE, opening, face } from './cast.js';

const INK = '#3b2622';
const DISHES = ['acorn pie', 'melon', 'soup', 'tea', 'berry cake', 'carrots', 'pancakes', 'cheese'];
const PLANS = [[3, 1], [4, 2], [4, 3], [5, 4], [6, 5], [6, 7], [7, 8]]; // guests, twists

export function dish(i) {
  const s = svg('svg', { viewBox: '0 0 100 84', 'aria-hidden': 'true' });
  const add = (d, fill, extra = {}) => s.append(svg('path', { d, fill, stroke: INK, 'stroke-width': 4, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', ...extra }));
  const dot = (x, y, r, fill) => s.append(svg('circle', { cx: x, cy: y, r, fill, stroke: INK, 'stroke-width': 3 }));
  if (i === 0) { add('M12 46 H88 L78 72 H22 Z', '#d99a5b'); add('M8 48 Q50 0 92 48 Z', '#f0c27a'); add('M36 34 l6 -9 M50 32 v-11 M64 34 l-6 -9', 'none'); }
  if (i === 1) { add('M8 26 A42 42 0 0 0 92 26 Z', '#5fa648'); add('M18 26 A32 32 0 0 0 82 26 Z', '#f2604f'); for (const [x, y] of [[36, 35], [50, 45], [64, 35]]) dot(x, y, 2, INK); }
  if (i === 2) { add('M10 38 H90 Q86 74 50 74 Q14 74 10 38 Z', '#6fc3cf'); add('M10 38 Q50 24 90 38 Q50 52 10 38 Z', '#f08a2e'); add('M38 20 q-6 -7 0 -14 M56 20 q-6 -7 0 -14', 'none'); }
  if (i === 3) { add('M70 34 q24 0 18 18 q-5 12 -22 8', 'none', { 'stroke-width': 7 }); add('M16 28 H72 Q72 68 54 70 H34 Q16 68 16 28 Z', '#ffffff'); add('M18 30 H70 V40 H19 Z', '#b9793f'); add('M38 18 q-6 -6 0 -13', 'none'); }
  if (i === 4) { add('M14 36 H86 V72 H14 Z', '#fff0d2'); add('M14 36 Q50 16 86 36 V46 Q74 56 62 46 Q50 56 38 46 Q26 56 14 46 Z', '#f59bb4'); for (const x of [34, 50, 66]) dot(x, 23, 7, '#7a4fb0'); }
  if (i === 5) for (const [x, t] of [[26, -10], [50, 0], [74, 10]]) { add(`M${x - 5} 24 L${x - 9 + t / 2} 6 M${x} 24 L${x} 4 M${x + 5} 24 L${x + 9 + t / 2} 6`, 'none', { stroke: '#4c9a45', 'stroke-width': 6 }); add(`M${x - 11} 24 H${x + 11} L${x} 78 Z`, '#ff9336'); }
  if (i === 6) { for (const y of [60, 46, 32]) add(`M12 ${y} Q12 ${y - 9} 50 ${y - 9} Q88 ${y - 9} 88 ${y} V${y + 5} Q88 ${y + 14} 50 ${y + 14} Q12 ${y + 14} 12 ${y + 5} Z`, '#f0bd6b'); add('M40 20 H60 V32 H40 Z', '#ffe98a'); }
  if (i === 7) { add('M8 48 L84 14 Q94 28 92 48 V72 H8 Z', '#ffd23e'); add('M8 48 H92', 'none'); dot(32, 60, 6, '#e6a81e'); dot(62, 62, 5, '#e6a81e'); dot(70, 34, 5, '#e6a81e'); }
  return s;
}

export function service(r, seats, twists) {
  const guests = r.shuffle(Object.keys(PEOPLE)), table = guests.splice(0, seats), order = {}, steps = [], fixed = new Set();
  const cap = (t) => t[0].toUpperCase() + t.slice(1);
  const push = (who, text) => steps.push({ who, text, table: [...table] });
  for (const id of r.shuffle(table)) {
    const elder = Object.keys(order).filter((x) => !fixed.has(x));
    if (elder.length > 1 && r() < 0.25) {
      const like = r.pick(elder);
      order[id] = order[like];
      fixed.add(like).add(id);
      push([id], `${PEOPLE[id]}: "I will have the same as ${PEOPLE[like]}, please."`);
    } else {
      order[id] = r.int(DISHES.length);
      push([id], `${PEOPLE[id]}: "${cap(DISHES[order[id]])} for me, please."`);
    }
  }
  let last = '';
  for (let i = 0; i < twists; i++) {
    const kinds = ['swap', 'change', seats > 4 ? 'leave' : 'swap'].filter((k) => k !== last || k === 'swap');
    const kind = r.pick(kinds);
    last = kind;
    if (kind === 'swap') {
      const [a, b] = r.shuffle([...table.keys()]);
      [table[a], table[b]] = [table[b], table[a]];
      push([table[a], table[b]], `${PEOPLE[table[a]]} and ${PEOPLE[table[b]]} swap seats.`);
    } else if (kind === 'change') {
      const id = r.pick(table), next = r.pick([...DISHES.keys()].filter((d) => d !== order[id]));
      order[id] = next;
      push([id], `${PEOPLE[id]}: "On second thought, make mine ${DISHES[next]}."`);
    } else if (guests.length) {
      const a = r.int(seats), old = table[a], id = guests.shift();
      table[a] = id;
      order[id] = r.int(DISHES.length);
      push([id], `${PEOPLE[old]} heads home. ${PEOPLE[id]} takes that seat: "${cap(DISHES[order[id]])}, please."`);
    }
  }
  return { steps, want: table.map((id) => order[id]), table };
}

export default {
  id: 'cafe', title: 'Hot Springs Café', art: 'mochi', host: 'mochi', slot: 'trial',
  task: "Wait on Mochi's café tables",
  intro: 'I run the café by the hot spring, and I am too comfortable to get up. Would you wait on the tables for me?',
  about: 'Take the orders, then serve everyone from memory',

  create(level, r) { return service(r, ...PLANS[level]); },

  mount(ctx) {
    const { body } = ctx, { steps, want, table } = ctx.state, n = table.length;
    const cols = n <= 4 ? 2 : 3;
    let step = 0, seat = 0, wrong = [], peek = false, peeked = false, over = false;
    const plates = Array(n).fill(null);
    const room = (tiles) => el('div.cards.people', { style: `--cols:${cols};--rows:${Math.ceil(n / cols)}` }, tiles);

    const listen = () => {
      const s = steps[step];
      ctx.goal(s.text);
      ctx.progress(`Orders, ${step + 1} of ${steps.length}`);
      body.replaceChildren(room(s.table.map((id) => el(`div.who${s.who.includes(id) ? '.here' : ''}`, {}, face(ctx, id, PEOPLE[id])))),
        el('div.under', {}, el('button.big', { type: 'button', onclick: () => {
          ctx.sfx.tap();
          if (++step < steps.length) return listen();
          ctx.say('Whoosh! Steam fills the café. You can only see the seats.');
          serve();
        } }, step === steps.length - 1 ? 'Bring out the food' : 'Got it')));
    };
    const serve = () => {
      ctx.goal('Put the right dish at every seat. Tap a seat, then a dish.');
      ctx.progress(`${plates.filter((p) => p !== null).length} of ${n} served`);
      const full = plates.every((p) => p !== null);
      body.replaceChildren(
        room(plates.map((p, i) => el(`button.who.seat${i === seat ? '.here' : ''}${wrong.includes(i) ? '.off' : ''}`, { type: 'button', onclick: () => { seat = i; serve(); } },
          peek || over ? face(ctx, table[i], PEOPLE[table[i]]) : [p === null ? el('i', {}, '?') : dish(p), el('span', {}, `Seat ${i + 1}`)]))),
        el('div.menu', {}, DISHES.map((name, d) => el('button.dish', { type: 'button', onclick: () => put(d) }, dish(d), el('span', {}, name)))),
        el('button.big', { type: 'button', disabled: !full, onclick: check }, full ? 'Serve everyone' : 'Fill every seat'));
    };
    const put = (d) => {
      if (over) return;
      peek = false;
      plates[seat] = d;
      wrong = wrong.filter((w) => w !== seat);
      ctx.sfx.tap();
      const next = [...Array(n).keys()].map((k) => (seat + k + 1) % n).find((k) => plates[k] === null || wrong.includes(k));
      if (next !== undefined) seat = next;
      serve();
    };
    const check = () => {
      if (over) return;
      wrong = plates.flatMap((p, i) => (p === want[i] ? [] : [i]));
      if (!wrong.length) { over = true; serve(); ctx.goal('Compliments to the waiter! Everyone got exactly what they wanted.'); return ctx.done(); }
      ctx.slip();
      ctx.sfx.soft();
      seat = wrong[0];
      serve();
      ctx.say(wrong.length === 1 ? 'One guest is staring at the wrong dish.' : `${wrong.length} guests are staring at the wrong dish.`);
    };
    opening(ctx, 'mochi', ['You are the waiter today, and you forgot your notepad.', `${n} guests will order, one at a time. Then they will change their minds, because they always do.`, 'When the food is ready, steam fills the room. Serve the right dish to every seat.'], 'Take the first order', listen);
    // First hint clears the steam. After that, one plate is set right.
    return { hint() {
      if (step < steps.length || over) { ctx.say('Listen to the orders first. Take as long as you like on each one.'); return false; }
      if (!peeked) { peek = peeked = true; serve(); ctx.say('The steam clears for a moment.', false); return true; }
      peek = false;
      const i = plates.findIndex((p, k) => p !== want[k]);
      if (i < 0) return false;
      plates[i] = want[i];
      wrong = wrong.filter((w) => w !== i);
      serve();
      ctx.say(`Seat ${i + 1} wanted ${DISHES[want[i]]}.`, false);
      return true;
    } };
  },
};
