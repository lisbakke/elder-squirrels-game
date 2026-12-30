// Makes boards for The Fibbing Dragon, right here in the game, so they never run out.
// Two dragons tell the truth every time and one fibs every time. A board is fair when exactly one
// word, with exactly one fibber, fits everything that is said.
import { words } from './data/fib-words.js';
import { solutions, NAMES } from './fibs-logic.js';

const LEXICON = Object.entries(words).map(([word, facts]) => ({ word, facts }));
// A clue gives true, false or null (a maybe) for a word, and sometimes a reason to show at the end.
const known = (id, text) => [id, text, ({ facts }) => { const f = facts[id]; return { is: f === undefined ? false : f === 0 ? null : true, why: typeof f === 'string' ? f : '' }; }];
const spelled = (id, text, test) => [id, text, ({ word }) => ({ is: test(word), why: '' })];

const CLUES = {
  easy: [known('a', 'It can be an animal.'), known('f', 'It can be something you eat.'), known('b', 'It can be a part of your body.'), known('c', 'It can be a color.'), known('w', 'It can be something you wear.'), known('m', 'It can be a musical instrument.'), known('p', 'It can be a plant.'), known('j', 'It can be somebody\'s job.'), known('k', 'It can be a kind of weather.'), known('v', 'It can carry people around.')],
  plain: [
    ...['A', 'E', 'I', 'O', 'R', 'T', 'L', 'N', 'S'].map((c) => spelled('has', `It has ${/[AEIORLNS]/.test(c) ? 'an' : 'a'} ${c} in it.`, (w) => w.includes(c))),
    ...['B', 'C', 'P', 'S', 'T'].map((c) => spelled('starts', `It starts with ${c}.`, (w) => w[0] === c)),
    ...['E', 'R', 'T', 'N'].map((c) => spelled('ends', `It ends with ${c}.`, (w) => w.at(-1) === c)),
    spelled('noE', 'There is no E in it.', (w) => !w.includes('E')),
    spelled('double', 'It has a double letter, like the P\'s in HAPPY.', (w) => /(.)\1/.test(w)),
  ],
  tricky: [
    known('hideA', 'An animal hides in it, like CAT in LOCATE.'),
    known('hideB', 'A body part hides in it, like LEG in ELEGANT.'),
    known('behead', 'Lose its first letter and a word is left.'),
    known('curtail', 'Lose its last letter and a word is left.'),
    known('front', 'Put an S in front and it makes a new word.'),
    known('h', 'It has a sound-alike, as SEA has SEE.'),
    known('mix', 'Mix up all its letters to spell a new word.'),
    spelled('order', 'Its last letter comes before its first in the alphabet.', (w) => w.at(-1) < w[0]),
    spelled('unlike', 'It uses no letter twice.', (w) => new Set(w).size === w.length),
    spelled('vowels', 'Two of A E I O U sit side by side in it.', (w) => /[AEIOU]{2}/.test(w)),
    spelled('double', 'It has a double letter, like the P\'s in HAPPY.', (w) => /(.)\1/.test(w)),
  ],
};
const DULL = ['order', 'unlike', 'vowels', 'has', 'noE', 'starts', 'ends']; // few of these on the hard levels, and one at most on the top one
const PAIRS = [['behead', 'curtail'], ['double', 'unlike'], ['has', 'noE'], ['starts', 'order']]; // never together

// What the dragons say about each other: { who, about, fib }
const fibs = (who, about) => ({ who, about, fib: true }), vouch = (who, about) => ({ who, about, fib: false });
const chats = (r) => {
  const [a, b, c] = r.shuffle([0, 1, 2]);
  return r.pick([[fibs(a, b)], [fibs(a, b), fibs(c, b)], [fibs(a, b)], [vouch(a, b)], [fibs(a, b)], [fibs(a, b), fibs(b, c)]]);
};
// How many clues of each kind a board has. Whatever is left over comes from the tricky ones.
const LEVELS = [
  { size: 12, each: 1, easy: () => 2, plain: 1 },
  { size: 16, each: 1, easy: () => 1, plain: 0 },
  { size: 16, each: 2, easy: () => 2, plain: 1 },
  { size: 16, each: 2, easy: (r) => 1 + r.int(2), plain: 0, talk: true },
];

const looked = new Map();
const look = (clue, e) => { let m = looked.get(clue); if (!m) looked.set(clue, m = new Map()); if (!m.has(e)) m.set(e, clue[2](e)); return m.get(e); };

// One try at a board, starting from the answer: the honest dragons get clues that are true of it, the fibber gets false ones.
function attempt(r, level, avoid) {
  const plan = LEVELS[level], fibber = r.int(3), talk = plan.talk ? chats(r) : [];
  const agrees = (f) => talk.every(({ who, about, fib }) => (who !== f) === ((about === f) === fib));
  if (!agrees(fibber)) return null;
  const answer = r.pick(LEXICON);
  if (avoid.has(answer.word)) return null;
  const own = [[], [], []], clues = [], slots = 3 * plan.each - talk.length;
  const room = (i) => plan.each - talk.filter((t) => t.who === i).length - own[i].length;
  const deal = (from, n) => {
    for (const c of r.shuffle(from)) {
      if (!n) return;
      const { is } = look(c, answer), ids = [...clues.map((x) => x[0]), c[0]];
      if (is === null || new Set(ids).size < ids.length || PAIRS.some(([a, b]) => ids.includes(a) && ids.includes(b))) continue;
      if (level > 1 && ids.filter((id) => DULL.includes(id)).length > (level === 2 ? 2 : 1)) continue;
      const who = r.shuffle([0, 1, 2]).find((i) => (i === fibber) === !is && room(i) > 0);
      if (who === undefined) continue;
      own[who].push(c); clues.push(c); n--;
    }
  };
  const easy = plan.easy(r);
  deal(CLUES.easy, easy); deal(CLUES.plain, plan.plain); deal(CLUES.tricky, slots - easy - plan.plain);
  if (clues.length < slots || own.some((s) => !s.length)) return null;
  const pool = LEXICON.filter((e) => clues.every((c) => look(c, e).is !== null)).map((e) => ({
    e,
    bits: clues.map((c) => look(c, e).is),
    // How many of the things said about the word would be wrong, whoever the fibber is.
    off: [0, 1, 2].map((f) => own.reduce((n, s, i) => n + s.filter((c) => look(c, e).is === (i === f)).length, 0)),
  }));
  const good = (x) => [0, 1, 2].some((f) => agrees(f) && !x.off[f]);
  const rest = r.shuffle(pool.filter((x) => !good(x)));
  if (rest.length < plan.size * 1.5) return null;
  const chosen = [pool.find((x) => x.e === answer)];
  const take = (list, n) => chosen.push(...list.filter((x) => !chosen.includes(x)).slice(0, Math.max(0, n)));
  if (talk.length) take(rest.filter((x) => x.off.includes(0)), 2); // would be right, but for what the dragons say of each other
  if (r() < 0.4) take(rest.filter((x) => x.bits.every(Boolean)), 1); // too good to be true
  clues.forEach((_, i) => take(rest.filter((x) => x.bits[i]), 3 - chosen.filter((x) => x.bits[i]).length)); // no clue gives it away
  for (const f of [0, 1, 2]) take(rest.filter((x) => x.off[f] === 1), 2);
  take(rest.filter((x) => Math.min(...x.off) === 1), plan.size - chosen.length - 3);
  take(rest, plan.size - chosen.length);
  if (chosen.length !== plan.size) return null;
  const share = clues.map((_, i) => chosen.filter((x) => x.bits[i]).length);
  if (share.some((n) => n < 3 || n > plan.size - 3)) return null;
  const says = own.map((s, who) => [
    ...s.map((c) => ({ text: c[1], yes: chosen.filter((x) => look(c, x.e).is).map((x) => x.e.word).sort(), why: look(c, answer).why })),
    ...talk.filter((t) => t.who === who).map(({ about, fib }) => ({ text: `${NAMES[about]} is ${fib ? 'fibbing' : 'telling the truth'}.`, about, fib })),
  ]);
  const board = { level, words: r.shuffle(chosen.map((x) => x.e.word)), answer: answer.word, fibber, says };
  const found = solutions(board);
  if (found.length !== 1 || found[0].word !== board.answer || found[0].fibber !== fibber) return null;
  if (talk.length && solutions(board, false).length < 3) return null; // the gossip has to matter
  const near = chosen.filter((x) => x.e !== answer && Math.min(...x.off) <= 1).length;
  return { board, score: near + Math.min(...share) * 0.8 + (chosen.some((x) => x.bits.every(Boolean)) ? 2 : 0) - Math.max(0, talk.length - 1) };
}

// The best of a few fair boards. `avoid` holds the answers she has had lately.
export function makeBoard(r, level, avoid = new Set(), tries = 6) {
  let best = null;
  for (let n = 0, hits = 0; hits < tries && (n < 3000 || !best); n++) {
    if (n === 20000) avoid = new Set(); // better an old answer than no board
    const got = attempt(r, level, avoid);
    if (got) { hits++; if (!best || got.score > best.score) best = got; }
  }
  return best.board;
}
